"use client";

import React, { useEffect, useRef, useState } from 'react';

const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sup = (n) => String(n).split('').map((c) => SUP[c] || c).join('');

const SYM = ['Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br'];
const MASS = [20.18, 22.99, 24.31, 26.98, 28.09, 30.97, 32.06, 35.45, 39.95, 39.1, 40.08, 44.96, 47.87, 50.94, 52.0, 54.94, 55.85, 58.93, 58.69, 63.55, 65.38, 69.72, 72.63, 74.92, 78.97, 79.9];
const nuOf = (z) => 0.497 * (z - 1);

const LANTH_NAMES = ['Ce', 'Pr', 'Nd', 'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu'];
const ACT_NAMES = ['Th', 'Pa', 'U', 'Np', 'Pu', 'Am', 'Cm', 'Bk', 'Cf', 'Es', 'Fm', 'Md', 'No', 'Lr'];

const NIJE_KORO = [
  { sym: 'Li', z: 3, cfg: '1s² 2s¹', core: '[He]', sub: [['2s', 1, 1]], per: 2, blk: 's', grp: 'গ্রুপ 1 (ns¹ → 1)', note: 'শেষ ইলেকট্রন 2s-এ → s-ব্লক, ক্ষার ধাতু।' },
  { sym: 'O', z: 8, cfg: '1s² 2s² 2p⁴', core: '[He]', sub: [['2s', 1, 2], ['2p', 3, 4]], per: 2, blk: 'p', grp: '10+2+4 = গ্রুপ 16', note: 'চ্যালকোজেন গ্রুপ।' },
  { sym: 'P', z: 15, cfg: '[Ne] 3s² 3p³', core: '[Ne]', sub: [['3s', 1, 2], ['3p', 3, 3]], per: 3, blk: 'p', grp: '10+2+3 = গ্রুপ 15', note: 'নিক্টোজেন গ্রুপ।' },
  { sym: 'Ag', z: 47, cfg: '[Kr] 4d¹⁰ 5s¹', core: '[Kr]', sub: [['4d', 5, 10], ['5s', 1, 1]], per: 5, blk: 'd', grp: '10+1 = গ্রুপ 11', note: 'ব্যতিক্রম: 4d পূর্ণ হয়ে স্থিতিশীল; ns¹ থাকলেও d-ব্লক।' },
  { sym: 'Zn', z: 30, cfg: '[Ar] 3d¹⁰ 4s²', core: '[Ar]', sub: [['3d', 5, 10], ['4s', 1, 2]], per: 4, blk: 'd', grp: '10+2 = গ্রুপ 12', note: 'd-ব্লক, কিন্তু অবস্থান্তর মৌল নয় (Zn²⁺: 3d¹⁰)।' },
  { sym: 'Br', z: 35, cfg: '[Ar] 3d¹⁰ 4s² 4p⁵', core: '[Ar]', sub: [['3d', 5, 10], ['4s', 1, 2], ['4p', 3, 5]], per: 4, blk: 'p', grp: '10+2+5 = গ্রুপ 17', note: 'হ্যালোজেন; 3d ভেতরের, সর্বোচ্চ n=4।' },
  { sym: 'Rb', z: 37, cfg: '[Kr] 5s¹', core: '[Kr]', sub: [['5s', 1, 1]], per: 5, blk: 's', grp: 'গ্রুপ 1', note: 'ক্ষার ধাতু।' },
  { sym: 'La', z: 57, cfg: '[Xe] 5d¹ 6s²', core: '[Xe]', sub: [['5d', 5, 1], ['6s', 1, 2]], per: 6, blk: 'd', grp: '1+2 = গ্রুপ 3', note: 'শেষ ইলেকট্রন 5d-তে → d-ব্লক (4f-এ নয়)।' },
  { sym: 'Xe', z: 54, cfg: '[Kr] 4d¹⁰ 5s² 5p⁶', core: '[Kr]', sub: [['4d', 5, 10], ['5s', 1, 2], ['5p', 3, 6]], per: 5, blk: 'p', grp: '10+2+6 = গ্রুপ 18', note: 'নিষ্ক্রিয় গ্যাস।' },
  { sym: 'Fr', z: 87, cfg: '[Rn] 7s¹', core: '[Rn]', sub: [['7s', 1, 1]], per: 7, blk: 's', grp: 'গ্রুপ 1', note: '৭ম পর্যায়ের ক্ষার ধাতু।' },
];

export default function MainBookDeepDiveSim({ isDark, defaultTab = 1 }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState(defaultTab);
  const [playing, setPlaying] = useState(false);
  const [t1Z, setT1Z] = useState(20);
  const [t1Mode, setT1Mode] = useState('Z');
  const [t2Series, setT2Series] = useState('L');
  const [t2K, setT2K] = useState(1);
  const [t3I, setT3I] = useState(2);

  const animRef = useRef({ phase: 0, timer: 0 });
  const stateRef = useRef({ tab, playing, t1Z, t1Mode, t2Series, t2K, t3I, isDark });
  stateRef.current = { tab, playing, t1Z, t1Mode, t2Series, t2K, t3I, isDark };

  const resetSim = () => {
    setPlaying(false);
    if (tab === 1) {
      setT1Mode('Z');
      setT1Z(20);
    } else if (tab === 2) {
      setT2Series('L');
      setT2K(1);
    } else {
      setT3I(2);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = 0;

    const getPal = (dark) => ({
      light: !dark,
      fg: dark ? '#f8fafc' : '#0f172a',
      muted: dark ? '#94a3b8' : '#475569',
      border: dark ? '#334155' : '#cbd5e1',
      s: dark ? '#60a5fa' : '#2563eb',
      p: dark ? '#34d399' : '#059669',
      d: dark ? '#fbbf24' : '#d97706',
      f: dark ? '#a78bfa' : '#7c3aed',
      bad: dark ? '#f87171' : '#dc2626',
      ring: dark ? 'rgba(148,163,184,0.3)' : 'rgba(100,116,139,0.35)',
    });

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const st = stateRef.current;
      const P = getPal(st.isDark);
      ctx.clearRect(0, 0, w, h);

      if (st.tab === 1) {
        const L = 46, R = 16, T = 22, B = 34;
        const pw = w - L - R, ph = h - T - B;
        const modeA = st.t1Mode === 'A';
        const xMin = modeA ? 15 : 3, xMax = modeA ? 85 : 18;
        const yMin = 8, yMax = 37;
        const X = (v) => L + ((v - xMin) / (xMax - xMin)) * pw;
        const Y = (v) => T + ph - ((v - yMin) / (yMax - yMin)) * ph;

        ctx.strokeStyle = P.border;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(L, T);
        ctx.lineTo(L, T + ph);
        ctx.lineTo(L + pw, T + ph);
        ctx.stroke();

        ctx.fillStyle = P.muted;
        ctx.font = '10px monospace';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        [10, 15, 20, 25, 30, 35].forEach((v) => {
          ctx.fillText(String(v), L - 6, Y(v));
          ctx.strokeStyle = P.border;
          ctx.globalAlpha = 0.4;
          ctx.beginPath();
          ctx.moveTo(L, Y(v));
          ctx.lineTo(L + pw, Y(v));
          ctx.stroke();
          ctx.globalAlpha = 1;
        });

        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        (modeA ? [20, 40, 60, 80] : [4, 8, 12, 16]).forEach((v) => ctx.fillText(String(v), X(v), T + ph + 5));

        ctx.fillStyle = P.fg;
        ctx.font = '11px sans-serif';
        ctx.fillText(modeA ? 'পারমাণবিক ভর (A)' : '√ν (×10⁸ √Hz)', L + pw / 2, T + ph + 19);

        ctx.save();
        ctx.translate(12, T + ph / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.textBaseline = 'middle';
        ctx.fillText('Z', 0, 0);
        ctx.restore();

        if (!modeA) {
          ctx.strokeStyle = P.s;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(X(nuOf(yMin)), Y(yMin));
          ctx.lineTo(X(nuOf(yMax)), Y(yMax));
          ctx.stroke();
        }

        for (let z = 10; z <= 35; z++) {
          const i = z - 10;
          const xv = modeA ? MASS[i] : nuOf(z);
          const bad = modeA && (z === 18 || z === 19 || z === 27 || z === 28);
          ctx.fillStyle = bad ? P.bad : P.d;
          ctx.beginPath();
          ctx.arc(X(xv), Y(z), z === st.t1Z ? 6 : 3.2, 0, Math.PI * 2);
          ctx.fill();

          if (z === st.t1Z) {
            ctx.strokeStyle = P.fg;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(X(xv), Y(z), 8.5 + Math.sin(animRef.current.phase * 6), 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = P.fg;
            ctx.font = 'bold 11px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'bottom';
            ctx.fillText(SYM[i], X(xv) + 10, Y(z) - 4);
          }
        }

        const wx = L + 12, wy = T + 24, ww = 84;
        ctx.strokeStyle = P.p;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        const cyc = nuOf(st.t1Z) * 0.9;
        for (let i = 0; i <= ww; i++) {
          const yy = wy + Math.sin((i / ww) * cyc * Math.PI * 2 - animRef.current.phase * 8) * 7;
          if (i === 0) ctx.moveTo(wx + i, yy);
          else ctx.lineTo(wx + i, yy);
        }
        ctx.stroke();
        ctx.fillStyle = P.muted;
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('X-ray (Z বাড়লে কম্পাঙ্ক বাড়ে)', wx, wy + 12);
      } else if (st.tab === 2) {
        const L = st.t2Series === 'L';
        const nShells = L ? 6 : 7;
        const counts = L ? [2, 8, 18, 18 + st.t2K, 9, 2] : [2, 8, 18, 32, 18 + st.t2K, 9, 2];
        const cx = w * 0.36;
        const cy = h * 0.5;
        const maxR = Math.min(cx - 12, cy - 10);
        const step = (maxR - 18) / (nShells - 1);
        const fIdx = L ? 3 : 4;

        for (let n = 0; n < nShells; n++) {
          const r = 18 + n * step;
          const isF = n === fIdx;
          const isOut = n === nShells - 1;
          ctx.strokeStyle = isF ? P.f : isOut ? P.s : P.ring;
          ctx.lineWidth = isF ? 2.5 : isOut ? 2 : 1;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();

          const cnt = counts[n];
          for (let k = 0; k < cnt; k++) {
            const ang = (k / cnt) * Math.PI * 2 + animRef.current.phase * (0.5 - n * 0.05);
            const isNew = isF && k >= cnt - st.t2K;
            ctx.fillStyle = isNew ? P.f : isOut ? P.s : P.muted;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, isNew ? 3.4 : 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.fillStyle = P.fg;
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('নিউক্লিয়াস', cx, cy);

        const tx = w * 0.68;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = P.f;
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(`ভেতরের ${L ? 'n=4' : 'n=5'} ঘরে ${L ? '4f' : '5f'}${sup(st.t2K)}`, tx - 8, 36);
        ctx.fillStyle = P.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText('ভরছে (বেগুনি রিং)', tx - 8, 54);

        ctx.fillStyle = P.s;
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(`বাইরের কক্ষ ${L ? '6s²' : '7s²'}`, tx - 8, 112);
        ctx.fillStyle = P.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText('অপরিবর্তিত (নীল রিং)', tx - 8, 130);

        ctx.fillStyle = P.fg;
        ctx.font = '12px sans-serif';
        ctx.fillText('→ একই ধর্ম, যোজ্যতা +3,', tx - 8, 182);
        ctx.fillText('   তাই সবাই গ্রুপ ৩-এ', tx - 8, 200);
      } else {
        const e = NIJE_KORO[st.t3I];
        ctx.fillStyle = P.fg;
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`${e.sym} (Z = ${e.z})`, 14, 12);
        ctx.fillStyle = P.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText(`কোর: ${e.core} (পূর্ণ, ভেতরের কক্ষ)`, 14, 34);

        const bs = 26, gap = 3, gs = 18;
        const total = e.sub.reduce((a, s) => a + s[1] * (bs + gap), 0) + (e.sub.length - 1) * gs;
        let x = Math.max(12, (w - total) / 2);
        const y = 92;
        const lastSub = e.sub[e.sub.length - 1];

        e.sub.forEach((s) => {
          const [name, boxes, el] = s;
          const col = P[name[1]];
          ctx.fillStyle = col;
          ctx.font = 'bold 12px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(name + sup(el), x + (boxes * (bs + gap) - gap) / 2, y - 6);

          for (let b = 0; b < boxes; b++) {
            const bx = x + b * (bs + gap);
            ctx.strokeStyle = col;
            ctx.lineWidth = 1.5;
            ctx.strokeRect(bx, y, bs, bs + 6);
            const up = b < Math.min(el, boxes);
            const down = el > boxes && b < el - boxes;
            ctx.fillStyle = P.fg;
            ctx.font = 'bold 13px sans-serif';
            ctx.textBaseline = 'middle';
            const txt = (up ? '↑' : '') + (down ? '↓' : '');
            if (txt) ctx.fillText(txt, bx + bs / 2, y + (bs + 6) / 2);
          }
          x += boxes * (bs + gap) - gap + gs;
        });

        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = P.fg;
        ctx.font = '12px sans-serif';
        ctx.fillText(`① সর্বোচ্চ n = ${e.per}  →  পর্যায় ${e.per}`, 14, 160);
        ctx.fillText(`② শেষ ইলেকট্রন ঢুকেছে ${lastSub[0]}-তে  →  ${e.blk}-ব্লক`, 14, 184);
        ctx.fillText(`③ গ্রুপ: ${e.grp}`, 14, 208);
        ctx.fillStyle = P.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText(e.note, 14, 236);
      }
    };

    const loop = (ts) => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      animRef.current.phase += dt;

      const st = stateRef.current;
      if (st.playing) {
        animRef.current.timer += dt;
        const lim = st.tab === 3 ? 1.5 : 0.7;
        if (animRef.current.timer >= lim) {
          animRef.current.timer = 0;
          if (st.tab === 1) setT1Z((z) => (z >= 35 ? 10 : z + 1));
          else if (st.tab === 2) setT2K((k) => (k >= 14 ? 1 : k + 1));
          else setT3I((i) => (i + 1) % NIJE_KORO.length);
        }
      }
      draw();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(rafId);
  }, []);

  const idx = t1Z - 10;
  let t1Note = 'Z বাড়লে √ν সমান হারে বাড়ে → নিখুঁত সরলরেখা! প্রতি ১ ধাপ Z-এ √ν সমান লাফ দেয়।';
  if (t1Mode === 'A') {
    if (t1Z === 18 || t1Z === 19) t1Note = 'Ar(39.95) ভারী, K(39.10) হালকা! ভর ধরলে K আগে বসত, কিন্তু Z ধরলে Ar(18) আগে।';
    else if (t1Z === 27 || t1Z === 28) t1Note = 'Co(58.93) ভারী, Ni(58.69) হালকা! ভরের ক্রম উল্টে গেছে, কিন্তু Z-এর ক্রম একদম ঠিক।';
    else t1Note = 'ভর (A) বনাম Z গ্রাফ সমান লাফে বাড়ে না; লাল বিন্দুগুলো ভরের উল্টো ক্রম (Ar–K, Co–Ni)।';
  }

  const isL = t2Series === 'L';
  const t2ElName = (isL ? LANTH_NAMES : ACT_NAMES)[t2K - 1];
  const t2ElZ = (isL ? 57 : 89) + t2K;
  const curNK = NIJE_KORO[t3I];

  const tabCls = (active) =>
    `px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
      active
        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
        : 'border-[var(--border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)]'
    }`;

  return (
    <div className="my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-4 shadow-sm space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist">
          <button type="button" onClick={() => { setTab(1); setPlaying(false); }} className={tabCls(tab === 1)}>
            ১. মোসলের লেখচিত্র
          </button>
          <button type="button" onClick={() => { setTab(2); setPlaying(false); }} className={tabCls(tab === 2)}>
            ২. ল্যান্থানাইড ও অ্যাক্টিনাইড
          </button>
          <button type="button" onClick={() => { setTab(3); setPlaying(false); }} className={tabCls(tab === 3)}>
            ৩. নিজে কর ৩.১ (১০টি মৌল)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[var(--border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
          >
            {playing ? '⏸ থামাও' : '▶ অ্যানিমেট'}
          </button>
          <button
            type="button"
            onClick={resetSim}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
          >
            ↺ রিসেট
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7">
          <canvas
            ref={canvasRef}
            className="w-full h-[295px] block rounded-xl bg-[var(--card)] border border-[var(--card-border)]"
          />
        </div>

        <div className="lg:col-span-5 space-y-2.5 text-xs">
          {tab === 1 && (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-1.5">
                <button type="button" onClick={() => setT1Mode('Z')} className={tabCls(t1Mode === 'Z')}>
                  √ν বনাম Z
                </button>
                <button type="button" onClick={() => setT1Mode('A')} className={tabCls(t1Mode === 'A')}>
                  ভর (A) বনাম Z
                </button>
              </div>
              <label className="block">
                <div className="flex justify-between text-[var(--muted)] mb-1">
                  <span>পারমাণবিক সংখ্যা (Z)</span>
                  <span className="font-mono font-semibold text-[var(--fg)]">
                    Z = {t1Z} ({SYM[idx]})
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="35"
                  step="1"
                  value={t1Z}
                  onChange={(e) => setT1Z(parseInt(e.target.value, 10))}
                  className="w-full accent-[var(--primary)]"
                />
              </label>

              <div className="space-y-1.5">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">মৌল</span>
                  <span className="font-mono font-semibold">{SYM[idx]} (Z={t1Z})</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">√ν (×10⁸ √Hz)</span>
                  <span className="font-mono font-semibold">{nuOf(t1Z).toFixed(2)}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">পারমাণবিক ভর (A)</span>
                  <span className="font-mono font-semibold">{MASS[idx].toFixed(2)}</span>
                </div>
                <div className="p-2.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] leading-relaxed text-[var(--muted)]">
                  {t1Note}
                </div>
              </div>
            </div>
          )}

          {tab === 2 && (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-1.5">
                <button type="button" onClick={() => setT2Series('L')} className={tabCls(isL)}>
                  ল্যান্থানাইড (4f)
                </button>
                <button type="button" onClick={() => setT2Series('A')} className={tabCls(!isL)}>
                  অ্যাক্টিনাইড (5f)
                </button>
              </div>
              <label className="block">
                <div className="flex justify-between text-[var(--muted)] mb-1">
                  <span>f-তে ইলেকট্রন (k)</span>
                  <span className="font-mono font-semibold text-[var(--fg)]">k = {t2K}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="14"
                  step="1"
                  value={t2K}
                  onChange={(e) => setT2K(parseInt(e.target.value, 10))}
                  className="w-full accent-[var(--primary)]"
                />
              </label>

              <div className="space-y-1.5">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">মৌল</span>
                  <span className="font-mono font-semibold">{t2ElName} (Z={t2ElZ})</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">ভেতরের f-উপকক্ষ</span>
                  <span className="font-mono font-semibold">{isL ? '4f' : '5f'}{sup(t2K)} (ভেতরে)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">বাইরের কক্ষ</span>
                  <span className="font-mono font-semibold">{isL ? '6s²' : '7s²'} (অপরিবর্তিত)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">গ্রুপ</span>
                  <span className="font-semibold">সবাই গ্রুপ ৩</span>
                </div>
                <div className="p-2.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] leading-relaxed text-[var(--muted)]">
                  মূল কথা: নতুন ইলেকট্রন ভেতরের {isL ? '4f' : '5f'}-এ ঢোকে, বাইরের কক্ষ একই থাকে—তাই সবার ধর্ম ও যোজ্যতা (+3) প্রায় এক!
                </div>
              </div>
            </div>
          )}

          {tab === 3 && (
            <div className="space-y-2">
              <div className="grid grid-cols-5 gap-1">
                {NIJE_KORO.map((e, i) => (
                  <button
                    key={e.sym}
                    type="button"
                    onClick={() => setT3I(i)}
                    className={`py-1 rounded-md border text-[11px] font-mono font-semibold cursor-pointer ${
                      i === t3I
                        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                        : 'border-[var(--border)] bg-[var(--card)] text-[var(--fg)]'
                    }`}
                  >
                    {e.sym}({e.z})
                  </button>
                ))}
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between gap-2 py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)] shrink-0">বিন্যাস</span>
                  <span className="font-mono text-right font-semibold">{curNK.cfg}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">পর্যায়</span>
                  <span className="font-mono font-semibold">সর্বোচ্চ n = {curNK.per} → পর্যায় {curNK.per}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">ব্লক</span>
                  <span className="font-mono font-semibold">{curNK.blk}-ব্লক</span>
                </div>
                <div className="flex justify-between gap-2 py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)] shrink-0">গ্রুপ</span>
                  <span className="font-mono text-right font-semibold">{curNK.grp}</span>
                </div>
                <div className="p-2.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] leading-relaxed text-[var(--muted)]">
                  {curNK.note}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
