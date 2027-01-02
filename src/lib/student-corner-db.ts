import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { getPgPool, hasPgConnection } from "./db";
import { hashPassword, verifyPasswordHash } from "./auth";
import { DEFAULT_HSC_CHAPTERS } from "./hsc-curriculum";
import { BUILTIN_LECTURE_MODULES } from "./lecture-modules-meta";
import type {
  CornerChapter,
  CornerSubjectKey,
  InteractiveSlide,
  LectureMaterial,
  MaterialCategory,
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
  students: StoredStudentRecord[];
  access: Record<string, string[]>;
  seededDefaultLectures?: boolean;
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

function buildSeededLectures(): LectureMaterial[] {
  const now = new Date().toISOString();
  return BUILTIN_LECTURE_MODULES.map((m) => ({
    id: `lec-${m.key}`,
    chapterId: m.defaultChapterId,
    category: normalizeMaterialCategory(m.category),
    lectureNo: m.defaultLectureNo,
    title: m.title,
    description: m.summary,
    materialType: "nextjs" as MaterialType,
    componentKey: m.key,
    slides: [],
    customCode: "",
    active: true,
    createdAt: now,
    updatedAt: now,
  }));
}

function parseSlidesJson(raw: unknown): InteractiveSlide[] {
  if (Array.isArray(raw)) return normalizeSlides(raw);
  if (typeof raw !== "string" || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? normalizeSlides(parsed) : [];
  } catch {
    return [];
  }
}

export function normalizeSlides(input: unknown[]): InteractiveSlide[] {
  const out: InteractiveSlide[] = [];
  for (let i = 0; i < input.length; i++) {
    const item = input[i] as Record<string, unknown> | null;
    if (!item || typeof item !== "object") continue;
    const title = String(item.title || "").trim();
    const concept = String(item.concept || "").trim();
    if (!title && !concept) continue;

    const bulletPoints = Array.isArray(item.bulletPoints)
      ? item.bulletPoints.map((b) => String(b || "").trim()).filter(Boolean)
      : [];

    let quiz: InteractiveSlide["quiz"] = undefined;
    if (item.quiz && typeof item.quiz === "object") {
      const q = item.quiz as Record<string, unknown>;
      const question = String(q.question || "").trim();
      const options = Array.isArray(q.options)
        ? q.options.map((o) => String(o || "").trim()).filter(Boolean)
        : [];
      if (question && options.length >= 2) {
        const rawIdx = Number(q.correctIndex ?? 0);
        const correctIndex =
          Number.isFinite(rawIdx) && rawIdx >= 0 && rawIdx < options.length
            ? Math.floor(rawIdx)
            : 0;
        quiz = {
          question,
          options,
          correctIndex,
          explanation: String(q.explanation || "").trim(),
        };
      }
    }

    out.push({
      id: String(item.id || `slide-${i + 1}`),
      title: title || `Step ${i + 1}`,
      subtitle: String(item.subtitle || "").trim() || undefined,
      concept,
      formula: String(item.formula || "").trim() || undefined,
      bulletPoints,
      callout: String(item.callout || "").trim() || undefined,
      quiz,
    });
  }
  return out;
}

function normalizeMaterialType(raw: unknown): MaterialType {
  const mt = String(raw || "nextjs");
  if (mt === "slides" || mt === "code" || mt === "nextjs") return mt;
  return "slides";
}

function normalizeMaterialCategory(raw: unknown): MaterialCategory {
  return String(raw || "") === "math_problem" ? "math_problem" : "lecture";
}

function normalizeStoredMaterial(
  raw: Record<string, unknown>
): LectureMaterial {
  const materialType = normalizeMaterialType(raw.materialType ?? raw.material_type);
  const slides = parseSlidesJson(raw.slides ?? raw.slides_json);
  const legacyNote = String(raw.noteContent ?? raw.note_content ?? "").trim();
  const normalizedSlides =
    materialType === "slides" && slides.length === 0 && legacyNote
      ? [
          {
            id: "slide-1",
            title: String(raw.title || "Overview"),
            concept: legacyNote,
            bulletPoints: [],
          },
        ]
      : slides;

  return {
    id: String(raw.id),
    chapterId: String(raw.chapterId ?? raw.chapter_id ?? ""),
    category: normalizeMaterialCategory(raw.category),
    lectureNo: Number(raw.lectureNo ?? raw.lecture_no ?? 1),
    title: String(raw.title || ""),
    description: String(raw.description || ""),
    materialType,
    componentKey: String(raw.componentKey ?? raw.component_key ?? ""),
    slides: normalizedSlides,
    customCode: String(raw.customCode ?? raw.custom_code ?? ""),
    active: raw.active !== false,
    createdAt: raw.createdAt
      ? String(raw.createdAt)
      : raw.created_at
      ? new Date(String(raw.created_at)).toISOString()
      : new Date().toISOString(),
    updatedAt: raw.updatedAt
      ? String(raw.updatedAt)
      : raw.updated_at
      ? new Date(String(raw.updated_at)).toISOString()
      : new Date().toISOString(),
  };
}

async function readCornerLocalStore(): Promise<CornerStoreShape> {
  const filePath = getCornerFilePath();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<CornerStoreShape>;
    const chapters =
      Array.isArray(parsed.chapters) && parsed.chapters.length > 0
        ? parsed.chapters
        : buildSeededChapters();
    const materials = Array.isArray(parsed.materials)
      ? parsed.materials.map((m) =>
          normalizeStoredMaterial(m as unknown as Record<string, unknown>)
        )
      : [];
    const seededDefaultLectures = Boolean(parsed.seededDefaultLectures);
    return {
      chapters,
      materials:
        materials.length === 0 && !seededDefaultLectures
          ? buildSeededLectures()
          : materials,
      students: Array.isArray(parsed.students) ? parsed.students : [],
      access:
        parsed.access && typeof parsed.access === "object" ? parsed.access : {},
      seededDefaultLectures: true,
    };
  } catch {
    const initial: CornerStoreShape = {
      chapters: buildSeededChapters(),
      materials: buildSeededLectures(),
      students: [],
      access: {},
      seededDefaultLectures: true,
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
          category TEXT NOT NULL DEFAULT 'lecture',
          lecture_no INTEGER NOT NULL DEFAULT 1,
          title TEXT NOT NULL,
          description TEXT NOT NULL DEFAULT '',
          material_type TEXT NOT NULL DEFAULT 'nextjs',
          component_key TEXT NOT NULL DEFAULT '',
          slides_json TEXT NOT NULL DEFAULT '[]',
          custom_code TEXT NOT NULL DEFAULT '',
          external_url TEXT NOT NULL DEFAULT '',
          file_name TEXT NOT NULL DEFAULT '',
          file_mime TEXT NOT NULL DEFAULT '',
          file_size INTEGER NOT NULL DEFAULT 0,
          note_content TEXT NOT NULL DEFAULT '',
          active BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        ALTER TABLE bs_materials ADD COLUMN IF NOT EXISTS category TEXT NOT NULL DEFAULT 'lecture';
        ALTER TABLE bs_materials ADD COLUMN IF NOT EXISTS component_key TEXT NOT NULL DEFAULT '';
        ALTER TABLE bs_materials ADD COLUMN IF NOT EXISTS slides_json TEXT NOT NULL DEFAULT '[]';
        ALTER TABLE bs_materials ADD COLUMN IF NOT EXISTS custom_code TEXT NOT NULL DEFAULT '';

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

      const matCount = await pool.query(
        "SELECT COUNT(*)::int AS cnt FROM bs_materials"
      );
      const seeded = buildSeededLectures();
      if ((matCount.rows[0]?.cnt ?? 0) === 0) {
        for (const m of seeded) {
          await pool.query(
            `INSERT INTO bs_materials
             (id, chapter_id, category, lecture_no, title, description, material_type, component_key, slides_json, custom_code, active, created_at, updated_at)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
             ON CONFLICT (id) DO NOTHING`,
            [
              m.id,
              m.chapterId,
              m.category,
              m.lectureNo,
              m.title,
              m.description,
              m.materialType,
              m.componentKey,
              JSON.stringify(m.slides),
              m.customCode,
              m.active,
              m.createdAt,
              m.updatedAt,
            ]
          );
        }
      } else {
        // Ensure featured interactive course lectures are available in existing DBs
        const featuredKeys = new Set([
          "chem-1-ch02-qual-lec01",
          "chem-1-ch02-qual-lec02",
          "chem-1-ch03-periodic-part1",
          "chem-1-ch03-sblock-lec02",
          "chem-2-ch01-env-lec01",
          "chem-2-ch01-env-lec02",
          "chem-2-ch01-env-lec03",
          "chem-2-ch01-env-lec04",
          "phy-1-ch02-vec-lec01",
          "phy-1-ch02-vec-lec02",
          "phy-1-ch02-vec-lec03",
          "phy-2-ch01-thermo-lec01",
          "phy-2-ch01-thermo-lec02",
          "phy-2-ch01-thermo-lec03",
          "phy-2-ch01-thermo-lec04",
          "phy-2-ch01-thermo-num01",
          "math-1-ch03-straight-lec01",
          "math-1-ch03-straight-lec02",
          "math-1-ch03-straight-lec03",
          "math-1-ch03-straight-lec04",
          "math-1-ch03-straight-lec05",
          "math-1-ch03-straight-lec06",
          "math-1-ch03-straight-lec07",
          "math-1-ch03-straight-lec08",
          "math-1-ch03-straight-lec09",
          "math-1-ch03-straight-sol3a",
          "math-1-ch03-straight-sol3b",
          "math-1-ch03-straight-sol3c",
          "math-1-ch03-straight-sol3d",
          "math-1-ch03-straight-sol3e",
          "math-1-ch03-straight-sol3f",
          "math-1-ch03-straight-sol3g",
          "math-1-ch07-trig-lec01",
          "math-1-ch07-trig-lec02",
          "math-1-ch07-trig-sol01",
          "math-1-ch07-trig-sol02",
        ]);
        for (const featured of seeded.filter((m) =>
          featuredKeys.has(m.componentKey)
        )) {
          await pool.query(
            `INSERT INTO bs_materials
             (id, chapter_id, category, lecture_no, title, description, material_type, component_key, slides_json, custom_code, active, created_at, updated_at)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
             ON CONFLICT (id) DO UPDATE SET
               category = EXCLUDED.category,
               lecture_no = EXCLUDED.lecture_no,
               title = CASE WHEN bs_materials.title LIKE '%অনুচ্ছেদ ৩.১%' OR bs_materials.title LIKE '%৭-প্যাটার্ন এক্স-রে সিস্টেম%' THEN EXCLUDED.title ELSE bs_materials.title END,
               description = CASE WHEN bs_materials.description LIKE '%মূল বই%' OR bs_materials.description LIKE '%অনুচ্ছেদ%' OR bs_materials.description LIKE '%৭-প্যাটার্ন এক্স-রে সিস্টেম%' THEN EXCLUDED.description ELSE bs_materials.description END`,
            [
              featured.id,
              featured.chapterId,
              featured.category,
              featured.lectureNo,
              featured.title,
              featured.description,
              featured.materialType,
              featured.componentKey,
              JSON.stringify(featured.slides),
              featured.customCode,
              featured.active,
              featured.createdAt,
              featured.updatedAt,
            ]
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
  return normalizeStoredMaterial(r);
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

export async function getChapterById(id: string): Promise<CornerChapter | null> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "SELECT * FROM bs_chapters WHERE id = $1",
      [id]
    );
    if (res.rowCount === 0) return null;
    return mapChapterRow(res.rows[0]);
  }
  const store = await readCornerLocalStore();
  return store.chapters.find((c) => c.id === id) || null;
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
    for (const sid of Object.keys(store.access)) {
      store.access[sid] = (store.access[sid] || []).filter(
        (mid) => !removedMatIds.has(mid)
      );
    }
    await writeCornerLocalStore(store);
    return true;
  });
}

// ---------------- DYNAMIC LECTURE MATERIALS ----------------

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

export async function createMaterial(
  input: Omit<LectureMaterial, "id" | "createdAt" | "updatedAt">
): Promise<LectureMaterial> {
  const now = new Date().toISOString();
  const category = normalizeMaterialCategory(input.category);
  const material: LectureMaterial = {
    id: `${category === "math_problem" ? "mathp" : "lec"}-${crypto.randomUUID().slice(0, 10)}`,
    chapterId: input.chapterId,
    category,
    lectureNo: Math.max(1, Math.floor(input.lectureNo || 1)),
    title: input.title.trim(),
    description: input.description.trim(),
    materialType: normalizeMaterialType(input.materialType),
    componentKey: String(input.componentKey || "").trim(),
    slides: normalizeSlides(input.slides || []),
    customCode: String(input.customCode || ""),
    active: input.active !== false,
    createdAt: now,
    updatedAt: now,
  };

  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const pool = getPgPool();
    await pool.query(
      `INSERT INTO bs_materials
       (id, chapter_id, category, lecture_no, title, description, material_type, component_key, slides_json, custom_code, active, created_at, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
      [
        material.id,
        material.chapterId,
        material.category,
        material.lectureNo,
        material.title,
        material.description,
        material.materialType,
        material.componentKey,
        JSON.stringify(material.slides),
        material.customCode,
        material.active,
        material.createdAt,
        material.updatedAt,
      ]
    );
    return material;
  }

  return withCornerFileLock(async () => {
    const store = await readCornerLocalStore();
    store.materials.push(material);
    await writeCornerLocalStore(store);
    return material;
  });
}

export async function updateMaterial(
  id: string,
  patch: Partial<Omit<LectureMaterial, "id" | "createdAt" | "updatedAt">>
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
      category: patch.category
        ? normalizeMaterialCategory(patch.category)
        : cur.category,
      lectureNo:
        typeof patch.lectureNo === "number"
          ? Math.max(1, Math.floor(patch.lectureNo))
          : cur.lectureNo,
      materialType: patch.materialType
        ? normalizeMaterialType(patch.materialType)
        : cur.materialType,
      slides: Array.isArray(patch.slides)
        ? normalizeSlides(patch.slides)
        : cur.slides,
      updatedAt,
    };
    await pool.query(
      `UPDATE bs_materials
       SET chapter_id=$2, category=$3, lecture_no=$4, title=$5, description=$6, material_type=$7,
           component_key=$8, slides_json=$9, custom_code=$10, active=$11, updated_at=$12
       WHERE id=$1`,
      [
        id,
        next.chapterId,
        next.category,
        next.lectureNo,
        next.title,
        next.description,
        next.materialType,
        next.componentKey,
        JSON.stringify(next.slides),
        next.customCode,
        next.active,
        updatedAt,
      ]
    );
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
      category: patch.category
        ? normalizeMaterialCategory(patch.category)
        : cur.category,
      lectureNo:
        typeof patch.lectureNo === "number"
          ? Math.max(1, Math.floor(patch.lectureNo))
          : cur.lectureNo,
      materialType: patch.materialType
        ? normalizeMaterialType(patch.materialType)
        : cur.materialType,
      slides: Array.isArray(patch.slides)
        ? normalizeSlides(patch.slides)
        : cur.slides,
      updatedAt,
    };
    store.materials[idx] = next;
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
    for (const sid of Object.keys(store.access)) {
      store.access[sid] = (store.access[sid] || []).filter((mid) => mid !== id);
    }
    await writeCornerLocalStore(store);
    return true;
  });
}

// ---------------- STUDENTS ----------------

function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, "");
}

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

export async function createStudent(input: {
  username: string;
  password: string;
  fullName: string;
  phone?: string;
  hscBatch?: string;
  active?: boolean;
}): Promise<
  { ok: true; student: StudentAccount } | { ok: false; error: string; status: number }
> {
  const username = normalizeUsername(input.username);
  if (username.length < 3 || !/^[a-z0-9._-]+$/.test(username)) {
    return {
      ok: false,
      error:
        "User ID must be at least 3 characters (letters, numbers, dot, underscore, hyphen).",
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
  const fullName = input.fullName.trim();
  if (!fullName) {
    return { ok: false, error: "Student full name is required.", status: 400 };
  }

  const now = new Date().toISOString();
  const record: StoredStudentRecord = {
    id: `stu-${crypto.randomUUID().slice(0, 10)}`,
    username,
    passwordHash: hashPassword(input.password),
    fullName,
    phone: String(input.phone || "").trim(),
    hscBatch: String(input.hscBatch || "HSC 1st Year").trim(),
    active: input.active !== false,
    createdAt: now,
    updatedAt: now,
  };

  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const pool = getPgPool();
    const dup = await pool.query(
      "SELECT id FROM bs_students WHERE username = $1",
      [username]
    );
    if ((dup.rowCount ?? 0) > 0) {
      return {
        ok: false,
        error: "This User ID already exists. Choose a different User ID.",
        status: 409,
      };
    }
    await pool.query(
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
    if (store.students.some((s) => s.username === username)) {
      return {
        ok: false,
        error: "This User ID already exists. Choose a different User ID.",
        status: 409,
      };
    }
    store.students.push(record);
    await writeCornerLocalStore(store);
    return { ok: true, student: stripPasswordHash(record) };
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

  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const pool = getPgPool();
    const existing = await pool.query(
      "SELECT * FROM bs_students WHERE id = $1",
      [id]
    );
    if (existing.rowCount === 0) return null;
    const row = existing.rows[0];
    const fullName =
      typeof patch.fullName === "string" && patch.fullName.trim()
        ? patch.fullName.trim()
        : String(row.full_name);
    const phone =
      typeof patch.phone === "string" ? patch.phone.trim() : String(row.phone);
    const hscBatch =
      typeof patch.hscBatch === "string"
        ? patch.hscBatch.trim()
        : String(row.hsc_batch);
    const active =
      typeof patch.active === "boolean" ? patch.active : Boolean(row.active);
    const passwordHash =
      typeof patch.newPassword === "string" && patch.newPassword.length >= 4
        ? hashPassword(patch.newPassword)
        : String(row.password_hash);

    await pool.query(
      `UPDATE bs_students
       SET full_name=$2, phone=$3, hsc_batch=$4, active=$5, password_hash=$6, updated_at=$7
       WHERE id=$1`,
      [id, fullName, phone, hscBatch, active, passwordHash, updatedAt]
    );
    return {
      id,
      username: String(row.username),
      fullName,
      phone,
      hscBatch,
      active,
      createdAt: new Date(String(row.created_at)).toISOString(),
      updatedAt,
    };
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
      phone: typeof patch.phone === "string" ? patch.phone.trim() : cur.phone,
      hscBatch:
        typeof patch.hscBatch === "string"
          ? patch.hscBatch.trim()
          : cur.hscBatch,
      active: typeof patch.active === "boolean" ? patch.active : cur.active,
      passwordHash:
        typeof patch.newPassword === "string" && patch.newPassword.length >= 4
          ? hashPassword(patch.newPassword)
          : cur.passwordHash,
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

export async function verifyStudentCredentials(
  rawUsername: string,
  password: string
): Promise<{ student: StudentAccount; active: boolean } | null> {
  const username = normalizeUsername(rawUsername);
  if (!username || !password) return null;

  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "SELECT * FROM bs_students WHERE username = $1",
      [username]
    );
    if (res.rowCount === 0) return null;
    const row = res.rows[0];
    if (!verifyPasswordHash(password, String(row.password_hash))) {
      return null;
    }
    return { student: mapStudentRow(row), active: Boolean(row.active) };
  }

  const store = await readCornerLocalStore();
  const found = store.students.find((s) => s.username === username);
  if (!found) return null;
  if (!verifyPasswordHash(password, found.passwordHash)) return null;
  return { student: stripPasswordHash(found), active: found.active };
}

// ---------------- ACCESS CONTROL ----------------

export async function getAllAccessMap(): Promise<Record<string, string[]>> {
  if (hasPgConnection()) {
    await ensureCornerPgReady();
    const res = await getPgPool().query(
      "SELECT student_id, material_id FROM bs_student_access"
    );
    const map: Record<string, string[]> = {};
    for (const row of res.rows) {
      const sid = String(row.student_id);
      const mid = String(row.material_id);
      if (!map[sid]) map[sid] = [];
      map[sid].push(mid);
    }
    return map;
  }
  const store = await readCornerLocalStore();
  return store.access;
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
  return Array.isArray(store.access[studentId]) ? store.access[studentId] : [];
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
 * Return ONLY active chapters & dynamic lectures explicitly granted to an active student.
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
  const materials = allMaterials
    .filter((m) => grantedSet.has(m.id))
    .map((m) => ({
      ...m,
      // Keep portal listing payload lightweight; full code/slides load on /student-corner/lecture/[id]
      customCode: "",
    }));
  const chapterIdSet = new Set(materials.map((m) => m.chapterId));
  const chapters = allChapters.filter((c) => chapterIdSet.has(c.id));

  return { student, chapters, materials };
}
