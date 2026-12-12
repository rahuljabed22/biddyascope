"use client";

import React, { useState, useRef, useEffect } from 'react';

const ELEMENTS = [
  null,
  { s: 'H', bn: 'হাইড্রোজেন' },
  { s: 'He', bn: 'হিলিয়াম' },
  { s: 'Li', bn: 'লিথিয়াম' },
  { s: 'Be', bn: 'বেরিলিয়াম' },
  { s: 'B', bn: 'বোরন' },
  { s: 'C', bn: 'কার্বন' },
  { s: 'N', bn: 'নাইট্রোজেন' },
  { s: 'O', bn: 'অক্সিজেন' },
  { s: 'F', bn: 'ফ্লোরিন' },
  { s: 'Ne', bn: 'নিয়ন' },
  { s: 'Na', bn: 'সোডিয়াম' },
  { s: 'Mg', bn: 'ম্যাগনেসিয়াম' },
];

const PRESETS = [
  { label: 'H', p: 1, n: 0, e: 1 },
  { label: 'He', p: 2, n: 2, e: 2 },
  { label: 'C', p: 6, n: 6, e: 6 },
  { label: 'Na⁺', p: 11, n: 12, e: 10 },
  { label: 'O²⁻', p: 8, n: 8, e: 10 },
];

function formatCharge(q) {
  if (q === 0) return '';
  if (q === 1) return '+';
  if (q === -1) return '−';
  return q > 0 ? `${q}+` : `${Math.abs(q)}−`;
}

export default function AtomBuilderSim({ isDark }) {
  const [p, setP] = useState(6);
  const [n, setN] = useState(6);
  const [e, setE] = useState(6);
  const canvasRef = useRef(null);
  const stateRef = useRef({ p: 6, n: 6, e: 6 });

  useEffect(() => {
    stateRef.current = { p, n, e };
  }, [p, n, e]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let angle = 0;

    const getVar = (name, fb) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb;

    const draw = () => {
      const { p: P, n: N, e: E } = stateRef.current;
      const W = 230;
      const H = 200;
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== W * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2 - 4;

      const borderCol = getVar('--border', '#94a3b8');
      const pCol = getVar('--danger', '#dc2626');
      const nCol = getVar('--muted', '#64748b');
      const eCol = getVar('--primary', '#2563eb');
      const fgCol = getVar('--fg', '#0f172a');

      const shells = [];
      let rem = E;
      const caps = [2, 8, 8];
      const radii = [40, 63, 84];
      for (let i = 0; i < caps.length && rem > 0; i++) {
        const count = Math.min(rem, caps[i]);
        shells.push({ r: radii[i], count });
        rem -= count;
      }
      if (shells.length === 0) shells.push({ r: 40, count: 0 });

      shells.forEach((sh) => {
        ctx.beginPath();
        ctx.arc(cx, cy, sh.r, 0, Math.PI * 2);
        ctx.strokeStyle = borderCol;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      const totalNuc = P + N;
      const nucleons = [];
      let pAdded = 0;
      let nAdded = 0;
      for (let i = 0; i < totalNuc; i++) {
        const isP = (i % 2 === 0 && pAdded < P) || nAdded >= N;
        if (isP) pAdded++;
        else nAdded++;
        nucleons.push(isP);
      }
      nucleons.forEach((isP, idx) => {
        const rad = idx === 0 ? 0 : Math.min(18, 4.6 * Math.sqrt(idx));
        const th = idx * 2.39996;
        const x = cx + rad * Math.cos(th);
        const y = cy + rad * Math.sin(th);
        ctx.beginPath();
        ctx.arc(x, y, 4.4, 0, Math.PI * 2);
        ctx.fillStyle = isP ? pCol : nCol;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.22)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
      });

      shells.forEach((sh, sIdx) => {
        for (let i = 0; i < sh.count; i++) {
          const th = angle * (sIdx % 2 === 0 ? 1 : -0.75) + (i * Math.PI * 2) / sh.count;
          const ex = cx + sh.r * Math.cos(th);
          const ey = cy + sh.r * Math.sin(th);
          ctx.beginPath();
          ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = eCol;
          ctx.fill();
        }
      });

      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = pCol;
      ctx.fillText('● p⁺', 8, H - 5);
      ctx.fillStyle = nCol;
      ctx.fillText('● n⁰', 48, H - 5);
      ctx.fillStyle = eCol;
      ctx.fillText('● e⁻', 88, H - 5);
      ctx.fillStyle = fgCol;
      ctx.fillText('নিউক্লিয়াস কেন্দ্রে', 128, H - 5);

      angle += 0.022;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isDark]);

  const A = p + n;
  const Q = p - e;
  const el = ELEMENTS[p];

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <span className="text-sm font-bold text-[var(--fg)]">লাইভ পরমাণু নির্মাতা</span>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((pr) => (
            <button
              key={pr.label}
              type="button"
              onClick={() => {
                setP(pr.p);
                setN(pr.n);
                setE(pr.e);
              }}
              className="min-h-[38px] px-2.5 rounded-lg text-xs font-mono font-bold border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
            >
              {pr.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-5 flex justify-center">
          <canvas ref={canvasRef} className="w-[230px] h-[200px]" />
        </div>

        <div className="sm:col-span-7 space-y-3 text-xs sm:text-sm">
          <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
            <div className="flex items-center gap-1 font-mono">
              <div className="flex flex-col text-right leading-tight text-sm font-bold">
                <span className="text-[var(--warning)]">{A}</span>
                <span className="text-[var(--danger)]">{p}</span>
              </div>
              <span className="text-3xl font-extrabold text-[var(--fg)]">{el.s}</span>
              <span className="self-start text-sm font-bold text-[var(--primary)]">{formatCharge(Q)}</span>
            </div>
            <div className="text-right">
              <div className="font-bold text-[var(--fg)]">
                {el.bn} ({el.s})
              </div>
              <div
                className="text-xs font-medium"
                style={{
                  color: Q === 0 ? 'var(--success)' : Q > 0 ? 'var(--warning)' : 'var(--primary)',
                }}
              >
                {Q === 0
                  ? 'নিরপেক্ষ পরমাণু (p = e)'
                  : Q > 0
                  ? `ক্যাটায়ন (${Q}টি e⁻ কম)`
                  : `অ্যানায়ন (${Math.abs(Q)}টি e⁻ বেশি)`}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2.5">
              <span className="w-24 shrink-0 text-[var(--muted)]">
                প্রোটন (<strong className="text-[var(--danger)]">p⁺</strong>)
              </span>
              <input type="range" min="1" max="12" value={p} onChange={(ev) => setP(+ev.target.value)} />
              <span className="font-mono font-bold w-6 text-right">{p}</span>
            </label>
            <label className="flex items-center gap-2.5">
              <span className="w-24 shrink-0 text-[var(--muted)]">
                নিউট্রন (<strong>n⁰</strong>)
              </span>
              <input type="range" min="0" max="14" value={n} onChange={(ev) => setN(+ev.target.value)} />
              <span className="font-mono font-bold w-6 text-right">{n}</span>
            </label>
            <label className="flex items-center gap-2.5">
              <span className="w-24 shrink-0 text-[var(--muted)]">
                ইলেকট্রন (<strong className="text-[var(--primary)]">e⁻</strong>)
              </span>
              <input type="range" min="0" max="14" value={e} onChange={(ev) => setE(+ev.target.value)} />
              <span className="font-mono font-bold w-6 text-right">{e}</span>
            </label>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
              <div className="text-[11px] text-[var(--muted)]">পারমাণবিক Z</div>
              <div className="font-mono font-bold text-sm text-[var(--danger)]">{p}</div>
            </div>
            <div className="p-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
              <div className="text-[11px] text-[var(--muted)]">ভরসংখ্যা A</div>
              <div className="font-mono font-bold text-sm text-[var(--warning)]">{A}</div>
            </div>
            <div className="p-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
              <div className="text-[11px] text-[var(--muted)]">চার্জ (p−e)</div>
              <div className="font-mono font-bold text-sm text-[var(--primary)]">
                {Q > 0 ? `+${Q}` : Q}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
