import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { getPgPool, hasPgConnection } from "./db";
import { hashPassword, verifyPasswordHash } from "./auth";
import { DEFAULT_HSC_CHAPTERS } from "./hsc-curriculum";
import type {
  CornerChapter,
  CornerSubjectKey,
  LectureMaterial,
  MaterialType,
  PaperNumber,
  StudentAccount,
} from "./student-corner-types";

interface StoredStudentRecord extends StudentAccount {
  passwordHash: string;
}

interface CornerStoreShape {
  chapters: CornerChapter[];
  materials: LectureMaterial[];
  files: Record<string, string>;
  students: StoredStudentRecord[];
  access: Record<string, string[]>;
}

let cornerPgInitPromise: Promise<void> | null = null;
let cornerFileLock: Promise<void> = Promise.resolve();

function getCornerFilePath(): string {
  if (process.env.VERCEL === "1") {
    return "/tmp/biddyascope-student-corner.json";
  }
  return path.join(process.cwd(), ".data", "student-corner.json");
}

function withCornerFileLock<T>(fn: () => Promise<T>): Promise<T> {
  const next = cornerFileLock.then(fn, fn);
  cornerFileLock = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

function buildSeededChapters(): CornerChapter[] {
  const now = new Date().toISOString();
  return DEFAULT_HSC_CHAPTERS.map((c) => ({ ...c, createdAt: now }));
}

async function readCornerLocalStore(): Promise<CornerStoreShape> {
  const filePath = getCornerFilePath();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<CornerStoreShape>;
    return {
      chapters:
        Array.isArray(parsed.chapters) && parsed.chapters.length > 0
          ? parsed.chapters
          : buildSeededChapters(),
      materials: Array.isArray(parsed.materials) ? parsed.materials : [],
      files:
        parsed.files && typeof parsed.files === "object" ? parsed.files : {},
      students: Array.isArray(parsed.students) ? parsed.students : [],
      access:
        parsed.access && typeof parsed.access === "object" ? parsed.access : {},
    };
  } catch {
    const initial: CornerStoreShape = {
      chapters: buildSeededChapters(),
      materials: [],
      files: {},
      students: [],
      access: {},
    };
    await writeCornerLocalStore(initial);
    return initial;
  }
}

async function writeCornerLocalStore(data: CornerStoreShape): Promise<void> {
  const filePath = getCornerFilePath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

async function ensureCornerPgReady(): Promise<void> {
  if (!hasPgConnection()) return;
  if (!cornerPgInitPromise) {
    cornerPgInitPromise = (async () => {
      const pool = getPgPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS bs_chapters (
          id TEXT PRIMARY KEY,
          subject_key TEXT NOT NULL,
          paper INTEGER NOT NULL,
          chapter_no INTEGER NOT NULL DEFAULT 1,
          title TEXT NOT NULL,
          title_bn TEXT NOT NULL DEFAULT '',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS bs_materials (
          id TEXT PRIMARY KEY,
          chapter_id TEXT NOT NULL REFERENCES bs_chapters(id) ON DELETE CASCADE,
          lecture_no INTEGER NOT NULL DEFAULT 1,
          title TEXT NOT NULL,
          description TEXT NOT NULL DEFAULT '',
          material_type TEXT NOT NULL DEFAULT 'file',
          external_url TEXT NOT NULL DEFAULT '',
          file_name TEXT NOT NULL DEFAULT '',
          file_mime TEXT NOT NULL DEFAULT '',
          file_size INTEGER NOT NULL DEFAULT 0,
          note_content TEXT NOT NULL DEFAULT '',
          active BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS bs_material_files (
          material_id TEXT PRIMARY KEY REFERENCES bs_materials(id) ON DELETE CASCADE,
          file_data TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS bs_students (
          id TEXT PRIMARY KEY,
          username TEXT UNIQUE NOT NULL,
          password_hash TEXT NOT NULL,
          full_name TEXT NOT NULL,
          phone TEXT NOT NULL DEFAULT '',
          hsc_batch TEXT NOT NULL DEFAULT '',
          active BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS bs_student_access (
          student_id TEXT NOT NULL REFERENCES bs_students(id) ON DELETE CASCADE,
          material_id TEXT NOT NULL REFERENCES bs_materials(id) ON DELETE CASCADE,
          granted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (student_id, material_id)
        );

        CREATE INDEX IF NOT EXISTS idx_bs_chapters_subject_paper ON bs_chapters(subject_key, paper, chapter_no);
        CREATE INDEX IF NOT EXISTS idx_bs_materials_chapter ON bs_materials(chapter_id, lecture_no);
        CREATE INDEX IF NOT EXISTS idx_bs_student_access_student ON bs_student_access(student_id);
      `);

      const chCount = await pool.query(
        "SELECT COUNT(*)::int AS cnt FROM bs_chapters"
      );
      if ((chCount.rows[0]?.cnt ?? 0) === 0) {
        const now = new Date().toISOString();
        for (const c of DEFAULT_HSC_CHAPTERS) {
          await pool.query(
            `INSERT INTO bs_chapters (id, subject_key, paper, chapter_no, title, title_bn, created_at)
             VALUES ($1, $2, $3, $4, $5, $6, $7)
             ON CONFLICT (id) DO NOTHING`,
            [c.id, c.subjectKey, c.paper, c.chapterNo, c.title, c.titleBn, now]
          );
        }
      }
    })().catch((err) => {
      cornerPgInitPromise = null;
      throw err;
    });
  }
  await cornerPgInitPromise;
}

function mapChapterRow(r: Record<string, unknown>): CornerChapter {
  return {
    id: String(r.id),
    subjectKey: String(r.subject_key) as CornerSubjectKey,
    paper: Number(r.paper) === 2 ? 2 : 1,
    chapterNo: Number(r.chapter_no ?? 1),
    title: String(r.title || ""),
    titleBn: String(r.title_bn || ""),
    createdAt: r.created_at
      ? new Date(String(r.created_at)).toISOString()
      : new Date().toISOString(),
  };
}

function mapMaterialRow(r: Record<string, unknown>): LectureMaterial {
  const mt = String(r.material_type || "file");
  const materialType: MaterialType =
    mt === "link" || mt === "note" ? mt : "file";
  return {
    id: String(r.id),
    chapterId: String(r.chapter_id),
    lectureNo: Number(r.lecture_no ?? 1),
    title: String(r.title || ""),
    description: String(r.description || ""),
    materialType,
    externalUrl: String(r.external_url || ""),
    fileName: String(r.file_name || ""),
    fileMime: String(r.file_mime || ""),
    fileSize: Number(r.file_size ?? 0),
    noteContent: String(r.note_content || ""),
    active: Boolean(r.active),
    createdAt: r.created_at
      ? new Date(String(r.created_at)).toISOString()
      : new Date().toISOString(),
    updatedAt: r.updated_at
      ? new Date(String(r.updated_at)).toISOString()
      : new Date().toISOString(),
  };
}

function mapStudentRow(r: Record<string, unknown>): StudentAccount {
  return {
    id: String(r.id),
    username: String(r.username || ""),
    fullName: String(r.full_name || ""),
    phone: String(r.phone || ""),
    hscBatch: String(r.hsc_batch || ""),
    active: Boolean(r.active),
    createdAt: r.created_at
      ? new Date(String(r.created_at)).toISOString()
      : new Date().toISOString(),
    updatedAt: r.updated_at
      ? new Date(String(r.updated_at)).toISOString()
      : new Date().toISOString(),
  };
}

function stripPasswordHash(s: StoredStudentRecord): StudentAccount {
  return {
    id: s.id,
    username: s.username,
    fullName: s.fullName,
    phone: s.phone,
    hscBatch: s.hscBatch,
    active: s.active,
    createdAt: s.createdAt,
    updatedAt: s.updatedAt,
  };
}

function sortChapters(list: CornerChapter[]): CornerChapter[] {
  const order: Record<CornerSubjectKey, number> = {
    physics: 1,
    chemistry: 2,
    math: 3,
    biology: 4,
  };
  return [...list].sort(
    (a, b) =>
      (order[a.subjectKey] || 99) - (order[b.subjectKey] || 99) ||
      a.paper - b.paper ||
      a.chapterNo - b.chapterNo
  );
}

function sortMaterials(list: LectureMaterial[]): LectureMaterial[] {
  return [...list].sort(
    (a, b) =>
      a.lectureNo - b.lectureNo || a.createdAt.localeCompare(b.createdAt)
  );
}

// ---------------- CHAPTERS ----------------

export async function listChapters(): Promise<CornerChapter[]> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "SELECT * FROM bs_chapters ORDER BY subject_key ASC, paper ASC, chapter_no ASC, created_at ASC"
    );
    return sortChapters(res.rows.map(mapChapterRow));
  }
  const store = await readCornerLocalStore();
  return sortChapters(store.chapters);
}

export async function createChapter(input: {
  subjectKey: CornerSubjectKey;
  paper: PaperNumber;
  chapterNo: number;
  title: string;
  titleBn: string;
}): Promise<CornerChapter> {
  const chapter: CornerChapter = {
    id: `ch-${crypto.randomUUID().slice(0, 8)}`,
    subjectKey: input.subjectKey,
    paper: input.paper,
    chapterNo: Math.max(1, Math.floor(input.chapterNo || 1)),
    title: input.title.trim(),
    titleBn: input.titleBn.trim(),
    createdAt: new Date().toISOString(),
  };

  if (hasPgConnection()) {
    await ensureCornerPgReady();
    await getPgPool().query(
      `INSERT INTO bs_chapters (id, subject_key, paper, chapter_no, title, title_bn, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        chapter.id,
        chapter.subjectKey,
        chapter.paper,
        chapter.chapterNo,
        chapter.title,
        chapter.titleBn,
        chapter.createdAt,
      ]
    );
    return chapter;
  }

  return withCornerFileLock(async () => {
    const store = await readCornerLocalStore();
    store.chapters.push(chapter);
    await writeCornerLocalStore(store);
    return chapter;
  });
}

export async function updateChapter(
  id: string,
  patch: Partial<Pick<CornerChapter, "chapterNo" | "title" | "titleBn">>
): Promise<CornerChapter | null> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const existing = await getPgPool().query(
      "SELECT * FROM bs_chapters WHERE id = $1",
      [id]
    );
    if (existing.rowCount === 0) return null;
    const cur = mapChapterRow(existing.rows[0]);
    const next: CornerChapter = {
      ...cur,
      chapterNo:
        typeof patch.chapterNo === "number"
          ? Math.max(1, Math.floor(patch.chapterNo))
          : cur.chapterNo,
      title:
        typeof patch.title === "string" && patch.title.trim()
          ? patch.title.trim()
          : cur.title,
      titleBn:
        typeof patch.titleBn === "string" ? patch.titleBn.trim() : cur.titleBn,
    };
    await getPgPool().query(
      `UPDATE bs_chapters SET chapter_no = $2, title = $3, title_bn = $4 WHERE id = $1`,
      [id, next.chapterNo, next.title, next.titleBn]
    );
    return next;
  }

  return withCornerFileLock(async () => {
    const store = await readCornerLocalStore();
    const idx = store.chapters.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    const cur = store.chapters[idx];
    const next: CornerChapter = {
      ...cur,
      chapterNo:
        typeof patch.chapterNo === "number"
          ? Math.max(1, Math.floor(patch.chapterNo))
          : cur.chapterNo,
      title:
        typeof patch.title === "string" && patch.title.trim()
          ? patch.title.trim()
          : cur.title,
      titleBn:
        typeof patch.titleBn === "string" ? patch.titleBn.trim() : cur.titleBn,
    };
    store.chapters[idx] = next;
    await writeCornerLocalStore(store);
    return next;
  });
}

export async function deleteChapter(id: string): Promise<boolean> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "DELETE FROM bs_chapters WHERE id = $1",
      [id]
    );
    return (res.rowCount ?? 0) > 0;
  }

  return withCornerFileLock(async () => {
    const store = await readCornerLocalStore();
    const before = store.chapters.length;
    store.chapters = store.chapters.filter((c) => c.id !== id);
    if (store.chapters.length === before) return false;

    const removedMatIds = new Set(
      store.materials.filter((m) => m.chapterId === id).map((m) => m.id)
    );
    store.materials = store.materials.filter((m) => m.chapterId !== id);
    for (const mid of removedMatIds) {
      delete store.files[mid];
    }
    for (const sid of Object.keys(store.access)) {
      store.access[sid] = (store.access[sid] || []).filter(
        (mid) => !removedMatIds.has(mid)
      );
    }
    await writeCornerLocalStore(store);
    return true;
  });
}

// ---------------- MATERIALS ----------------

export async function listMaterials(
  onlyActive = false
): Promise<LectureMaterial[]> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const query = onlyActive
      ? "SELECT * FROM bs_materials WHERE active = TRUE ORDER BY lecture_no ASC, created_at ASC"
      : "SELECT * FROM bs_materials ORDER BY lecture_no ASC, created_at ASC";
    const res = await getPgPool().query(query);
    return sortMaterials(res.rows.map(mapMaterialRow));
  }
  const store = await readCornerLocalStore();
  const list = onlyActive
    ? store.materials.filter((m) => m.active)
    : store.materials;
  return sortMaterials(list);
}

export async function getMaterialById(
  id: string
): Promise<LectureMaterial | null> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "SELECT * FROM bs_materials WHERE id = $1",
      [id]
    );
    if (res.rowCount === 0) return null;
    return mapMaterialRow(res.rows[0]);
  }
  const store = await readCornerLocalStore();
  return store.materials.find((m) => m.id === id) || null;
}

export async function getMaterialFileData(
  materialId: string
): Promise<string | null> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "SELECT file_data FROM bs_material_files WHERE material_id = $1",
      [materialId]
    );
    return typeof res.rows[0]?.file_data === "string"
      ? res.rows[0].file_data
      : null;
  }
  const store = await readCornerLocalStore();
  return typeof store.files[materialId] === "string"
    ? store.files[materialId]
    : null;
}

export async function createMaterial(
  input: Omit<LectureMaterial, "id" | "createdAt" | "updatedAt">,
  fileBase64?: string | null
): Promise<LectureMaterial> {
  const now = new Date().toISOString();
  const material: LectureMaterial = {
    ...input,
    id: `mat-${crypto.randomUUID().slice(0, 10)}`,
    lectureNo: Math.max(1, Math.floor(input.lectureNo || 1)),
    createdAt: now,
    updatedAt: now,
  };

  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const pool = getPgPool();
    await pool.query(
      `INSERT INTO bs_materials
       (id, chapter_id, lecture_no, title, description, material_type, external_url, file_name, file_mime, file_size, note_content, active, created_at, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
      [
        material.id,
        material.chapterId,
        material.lectureNo,
        material.title,
        material.description,
        material.materialType,
        material.externalUrl,
        material.fileName,
        material.fileMime,
        material.fileSize,
        material.noteContent,
        material.active,
        material.createdAt,
        material.updatedAt,
      ]
    );
    if (fileBase64 && material.materialType === "file") {
      await pool.query(
        `INSERT INTO bs_material_files (material_id, file_data) VALUES ($1, $2)
         ON CONFLICT (material_id) DO UPDATE SET file_data = EXCLUDED.file_data`,
        [material.id, fileBase64]
      );
    }
    return material;
  }

  return withCornerFileLock(async () => {
    const store = await readCornerLocalStore();
    store.materials.push(material);
    if (fileBase64 && material.materialType === "file") {
      store.files[material.id] = fileBase64;
    }
    await writeCornerLocalStore(store);
    return material;
  });
}

export async function updateMaterial(
  id: string,
  patch: Partial<Omit<LectureMaterial, "id" | "createdAt" | "updatedAt">>,
  fileBase64?: string | null
): Promise<LectureMaterial | null> {
  const updatedAt = new Date().toISOString();

  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const pool = getPgPool();
    const cur = await getMaterialById(id);
    if (!cur) return null;
    const next: LectureMaterial = {
      ...cur,
      ...patch,
      id,
      lectureNo:
        typeof patch.lectureNo === "number"
          ? Math.max(1, Math.floor(patch.lectureNo))
          : cur.lectureNo,
      updatedAt,
    };
    await pool.query(
      `UPDATE bs_materials
       SET chapter_id=$2, lecture_no=$3, title=$4, description=$5, material_type=$6,
           external_url=$7, file_name=$8, file_mime=$9, file_size=$10, note_content=$11,
           active=$12, updated_at=$13
       WHERE id=$1`,
      [
        id,
        next.chapterId,
        next.lectureNo,
        next.title,
        next.description,
        next.materialType,
        next.externalUrl,
        next.fileName,
        next.fileMime,
        next.fileSize,
        next.noteContent,
        next.active,
        updatedAt,
      ]
    );
    if (fileBase64 && next.materialType === "file") {
      await pool.query(
        `INSERT INTO bs_material_files (material_id, file_data) VALUES ($1, $2)
         ON CONFLICT (material_id) DO UPDATE SET file_data = EXCLUDED.file_data`,
        [id, fileBase64]
      );
    } else if (next.materialType !== "file") {
      await pool.query("DELETE FROM bs_material_files WHERE material_id = $1", [
        id,
      ]);
    }
    return next;
  }

  return withCornerFileLock(async () => {
    const store = await readCornerLocalStore();
    const idx = store.materials.findIndex((m) => m.id === id);
    if (idx === -1) return null;
    const cur = store.materials[idx];
    const next: LectureMaterial = {
      ...cur,
      ...patch,
      id,
      lectureNo:
        typeof patch.lectureNo === "number"
          ? Math.max(1, Math.floor(patch.lectureNo))
          : cur.lectureNo,
      updatedAt,
    };
    store.materials[idx] = next;
    if (fileBase64 && next.materialType === "file") {
      store.files[id] = fileBase64;
    } else if (next.materialType !== "file") {
      delete store.files[id];
    }
    await writeCornerLocalStore(store);
    return next;
  });
}

export async function deleteMaterial(id: string): Promise<boolean> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "DELETE FROM bs_materials WHERE id = $1",
      [id]
    );
    return (res.rowCount ?? 0) > 0;
  }

  return withCornerFileLock(async () => {
    const store = await readCornerLocalStore();
    const before = store.materials.length;
    store.materials = store.materials.filter((m) => m.id !== id);
    if (store.materials.length === before) return false;
    delete store.files[id];
    for (const sid of Object.keys(store.access)) {
      store.access[sid] = (store.access[sid] || []).filter((mid) => mid !== id);
    }
    await writeCornerLocalStore(store);
    return true;
  });
}

// ---------------- STUDENTS ----------------

export async function listStudents(): Promise<StudentAccount[]> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "SELECT id, username, full_name, phone, hsc_batch, active, created_at, updated_at FROM bs_students ORDER BY created_at DESC"
    );
    return res.rows.map(mapStudentRow);
  }
  const store = await readCornerLocalStore();
  return [...store.students]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map(stripPasswordHash);
}

export async function getStudentById(
  id: string
): Promise<StudentAccount | null> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "SELECT id, username, full_name, phone, hsc_batch, active, created_at, updated_at FROM bs_students WHERE id = $1",
      [id]
    );
    if (res.rowCount === 0) return null;
    return mapStudentRow(res.rows[0]);
  }
  const store = await readCornerLocalStore();
  const found = store.students.find((s) => s.id === id);
  return found ? stripPasswordHash(found) : null;
}

export async function verifyStudentCredentials(
  username: string,
  password: string
): Promise<{ student: StudentAccount; active: boolean } | null> {
  const normalizedUser = username.trim().toLowerCase();
  if (!normalizedUser || !password) return null;

  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "SELECT * FROM bs_students WHERE LOWER(username) = $1",
      [normalizedUser]
    );
    if (res.rowCount === 0) return null;
    const row = res.rows[0];
    if (!verifyPasswordHash(password, String(row.password_hash || ""))) {
      return null;
    }
    const student = mapStudentRow(row);
    return { student, active: student.active };
  }

  const store = await readCornerLocalStore();
  const found = store.students.find(
    (s) => s.username.toLowerCase() === normalizedUser
  );
  if (!found || !verifyPasswordHash(password, found.passwordHash)) {
    return null;
  }
  return { student: stripPasswordHash(found), active: found.active };
}

export async function createStudent(input: {
  username: string;
  password: string;
  fullName: string;
  phone?: string;
  hscBatch?: string;
  active?: boolean;
}): Promise<{ ok: true; student: StudentAccount } | { ok: false; error: string; status: number }> {
  const username = input.username.trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,32}$/.test(username)) {
    return {
      ok: false,
      error:
        "User ID must be 3–32 characters (letters, numbers, dot, dash, or underscore).",
      status: 400,
    };
  }
  if (!input.password || input.password.length < 4) {
    return {
      ok: false,
      error: "Password must be at least 4 characters.",
      status: 400,
    };
  }
  if (!input.fullName || input.fullName.trim().length < 2) {
    return { ok: false, error: "Student full name is required.", status: 400 };
  }

  const now = new Date().toISOString();
  const passwordHash = hashPassword(input.password);
  const record: StoredStudentRecord = {
    id: `stu-${crypto.randomUUID().slice(0, 10)}`,
    username,
    passwordHash,
    fullName: input.fullName.trim(),
    phone: (input.phone || "").trim(),
    hscBatch: (input.hscBatch || "HSC 1st Year").trim(),
    active: input.active ?? true,
    createdAt: now,
    updatedAt: now,
  };

  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const dup = await getPgPool().query(
      "SELECT id FROM bs_students WHERE LOWER(username) = $1",
      [username]
    );
    if ((dup.rowCount ?? 0) > 0) {
      return {
        ok: false,
        error: `User ID "${username}" is already taken.`,
        status: 409,
      };
    }
    await getPgPool().query(
      `INSERT INTO bs_students (id, username, password_hash, full_name, phone, hsc_batch, active, created_at, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [
        record.id,
        record.username,
        record.passwordHash,
        record.fullName,
        record.phone,
        record.hscBatch,
        record.active,
        record.createdAt,
        record.updatedAt,
      ]
    );
    return { ok: true, student: stripPasswordHash(record) };
  }

  return withCornerFileLock(async () => {
    const store = await readCornerLocalStore();
    if (store.students.some((s) => s.username.toLowerCase() === username)) {
      return {
        ok: false as const,
        error: `User ID "${username}" is already taken.`,
        status: 409,
      };
    }
    store.students.push(record);
    await writeCornerLocalStore(store);
    return { ok: true as const, student: stripPasswordHash(record) };
  });
}

export async function updateStudent(
  id: string,
  patch: {
    fullName?: string;
    phone?: string;
    hscBatch?: string;
    active?: boolean;
    newPassword?: string;
  }
): Promise<StudentAccount | null> {
  const updatedAt = new Date().toISOString();
  const nextPasswordHash =
    patch.newPassword && patch.newPassword.length >= 4
      ? hashPassword(patch.newPassword)
      : null;

  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const cur = await getStudentById(id);
    if (!cur) return null;
    const next: StudentAccount = {
      ...cur,
      fullName:
        typeof patch.fullName === "string" && patch.fullName.trim()
          ? patch.fullName.trim()
          : cur.fullName,
      phone:
        typeof patch.phone === "string" ? patch.phone.trim() : cur.phone,
      hscBatch:
        typeof patch.hscBatch === "string"
          ? patch.hscBatch.trim()
          : cur.hscBatch,
      active: typeof patch.active === "boolean" ? patch.active : cur.active,
      updatedAt,
    };

    if (nextPasswordHash) {
      await getPgPool().query(
        `UPDATE bs_students
         SET full_name=$2, phone=$3, hsc_batch=$4, active=$5, password_hash=$6, updated_at=$7
         WHERE id=$1`,
        [
          id,
          next.fullName,
          next.phone,
          next.hscBatch,
          next.active,
          nextPasswordHash,
          updatedAt,
        ]
      );
    } else {
      await getPgPool().query(
        `UPDATE bs_students
         SET full_name=$2, phone=$3, hsc_batch=$4, active=$5, updated_at=$6
         WHERE id=$1`,
        [id, next.fullName, next.phone, next.hscBatch, next.active, updatedAt]
      );
    }
    return next;
  }

  return withCornerFileLock(async () => {
    const store = await readCornerLocalStore();
    const idx = store.students.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    const cur = store.students[idx];
    const next: StoredStudentRecord = {
      ...cur,
      fullName:
        typeof patch.fullName === "string" && patch.fullName.trim()
          ? patch.fullName.trim()
          : cur.fullName,
      phone:
        typeof patch.phone === "string" ? patch.phone.trim() : cur.phone,
      hscBatch:
        typeof patch.hscBatch === "string"
          ? patch.hscBatch.trim()
          : cur.hscBatch,
      active: typeof patch.active === "boolean" ? patch.active : cur.active,
      passwordHash: nextPasswordHash || cur.passwordHash,
      updatedAt,
    };
    store.students[idx] = next;
    await writeCornerLocalStore(store);
    return stripPasswordHash(next);
  });
}

export async function deleteStudent(id: string): Promise<boolean> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "DELETE FROM bs_students WHERE id = $1",
      [id]
    );
    return (res.rowCount ?? 0) > 0;
  }

  return withCornerFileLock(async () => {
    const store = await readCornerLocalStore();
    const before = store.students.length;
    store.students = store.students.filter((s) => s.id !== id);
    if (store.students.length === before) return false;
    delete store.access[id];
    await writeCornerLocalStore(store);
    return true;
  });
}

// ---------------- ACCESS CONTROL ----------------

export async function getAllAccessMap(): Promise<Record<string, string[]>> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "SELECT student_id, material_id FROM bs_student_access"
    );
    const map: Record<string, string[]> = {};
    for (const r of res.rows) {
      const sid = String(r.student_id);
      const mid = String(r.material_id);
      if (!map[sid]) map[sid] = [];
      map[sid].push(mid);
    }
    return map;
  }
  const store = await readCornerLocalStore();
  return { ...store.access };
}

export async function getStudentMaterialIds(
  studentId: string
): Promise<string[]> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "SELECT material_id FROM bs_student_access WHERE student_id = $1",
      [studentId]
    );
    return res.rows.map((r) => String(r.material_id));
  }
  const store = await readCornerLocalStore();
  return Array.isArray(store.access[studentId])
    ? [...store.access[studentId]]
    : [];
}

export async function setStudentMaterialAccess(
  studentId: string,
  materialIds: string[]
): Promise<string[]> {
  const uniqueIds = Array.from(
    new Set(materialIds.map((id) => String(id).trim()).filter(Boolean))
  );

  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const pool = getPgPool();
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query(
        "DELETE FROM bs_student_access WHERE student_id = $1",
        [studentId]
      );
      if (uniqueIds.length > 0) {
        const validMats = await client.query(
          "SELECT id FROM bs_materials WHERE id = ANY($1::text[])",
          [uniqueIds]
        );
        const validSet = validMats.rows.map((r) => String(r.id));
        for (const mid of validSet) {
          await client.query(
            `INSERT INTO bs_student_access (student_id, material_id)
             VALUES ($1, $2) ON CONFLICT DO NOTHING`,
            [studentId, mid]
          );
        }
        await client.query("COMMIT");
        return validSet;
      }
      await client.query("COMMIT");
      return [];
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  }

  return withCornerFileLock(async () => {
    const store = await readCornerLocalStore();
    const existingMatIds = new Set(store.materials.map((m) => m.id));
    const valid = uniqueIds.filter((id) => existingMatIds.has(id));
    store.access[studentId] = valid;
    await writeCornerLocalStore(store);
    return valid;
  });
}

export async function studentHasMaterialAccess(
  studentId: string,
  materialId: string
): Promise<boolean> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      `SELECT 1 FROM bs_student_access a
       JOIN bs_materials m ON m.id = a.material_id
       WHERE a.student_id = $1 AND a.material_id = $2 AND m.active = TRUE
       LIMIT 1`,
      [studentId, materialId]
    );
    return (res.rowCount ?? 0) > 0;
  }
  const store = await readCornerLocalStore();
  const granted = store.access[studentId] || [];
  if (!granted.includes(materialId)) return false;
  const mat = store.materials.find((m) => m.id === materialId);
  return Boolean(mat && mat.active);
}

/**
 * Return ONLY active chapters & lecture sheets explicitly granted to an active student.
 */
export async function getAuthorizedStudentPortalData(studentId: string): Promise<{
  student: StudentAccount;
  chapters: CornerChapter[];
  materials: LectureMaterial[];
} | null> {
  const student = await getStudentById(studentId);
  if (!student || !student.active) return null;

  const [grantedIds, allMaterials, allChapters] = await Promise.all([
    getStudentMaterialIds(studentId),
    listMaterials(true),
    listChapters(),
  ]);

  const grantedSet = new Set(grantedIds);
  const materials = allMaterials.filter((m) => grantedSet.has(m.id));
  const chapterIdSet = new Set(materials.map((m) => m.chapterId));
  const chapters = allChapters.filter((c) => chapterIdSet.has(c.id));

  return { student, chapters, materials };
}
