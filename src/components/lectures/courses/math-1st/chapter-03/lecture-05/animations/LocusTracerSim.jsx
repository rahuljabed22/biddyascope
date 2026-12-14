"use client";

import React, { useEffect, useRef, useState } from 'react';

const LOCI = [
  {
    id: 'circle',
    btn: 'PA = 3 (বৃত্ত)',
    title: 'শর্ত: A(1, 0) থেকে সর্বদা PA = 3',
    eq: '(x − 1)² + y² = 9',
    A: { x: 1, y: 0 },
    B: null,
    pt: (t) => {
      const a = t * Math.PI * 2;
      return { x: 1 + 3 * Math.cos(a), y: 3 * Math.sin(a) };
    },
    check: (p) => `PA = ${Math.hypot(p.x - 1, p.y).toFixed(2)} (সর্বদা 3.00)`,
  },
  {
    id: 'bisector',
    btn: 'PA = PB (সরলরেখা)',
    title: 'শর্ত: A(−2, 0) ও B(2, 2) হতে PA = PB',
    eq: '2x + y = 1',
    A: { x: -2, y: 0 },
    B: { x: 2, y: 2 },
    pt: (t) => {
      const s = (t - 0.5) * 4.4;
      return { x: s * 0.5, y: 1 - s };
    },
    check: (p) => `PA = ${Math.hypot(p.x + 2, p.y).toFixed(2)} · PB = ${Math.hypot(p.x - 2, p.y - 2).toFixed(2)}`,
  },
  {
    id: 'right',
    btn: '∠APB = 90° (বৃত্ত)',
    title: 'শর্ত: A(−2.5, 0), B(2.5, 0)-এ ∠APB = 90°',
    eq: 'x² + y² = 6.25',
    A: { x: -2.5, y: 0 },
    B: { x: 2.5, y: 0 },
    pt: (t) => {
      const a = t * Math.PI * 2;
      return { x: 2.5 * Math.cos(a), y: 2.5 * Math.sin(a) };
    },
    check: (p) => {
      const sum = (p.x + 2.5) ** 2 + p.y ** 2 + (p.x - 2.5) ** 2 + p.y ** 2;
      return `PA² + PB² = ${sum.toFixed(2)} = AB² (25.00)`;
    },
  },
  {
    id: 'ratio',
    btn: 'PA : PB = 1 : 2',
    title: 'শর্ত: A(−1, 0), B(2, 0)-এ PA : PB = 1 : 2',
    eq: '(x + 2)² + y² = 4',
    A: { x: -1, y: 0 },
    B: { x: 2, y: 0 },
    pt: (t) => {
      const a = t * Math.PI * 2;
      return { x: -2 + 2 * Math.cos(a), y: 2 * Math.sin(a) };
    },
    check: (p) => {
      const pa = Math.hypot(p.x + 1, p.y);
      const pb = Math.hypot(p.x - 2, p.y);
      return `PA=${pa.toFixed(2)}, PB=${pb.toFixed(2)} ⇒ PA/PB=${(pa / pb).toFixed(2)}`;
    },
  },
];

export default function LocusTracerSim({ isDark }) {
  const canvasRef = useRef(null);
  const [idx, setIdx] = useState(0);
  const [uVal, setUVal] = useState(18);
  const [playing, setPlaying] = useState(false);

  const L = LOCI[idx];
  const P = L.pt(uVal / 100);

  useEffect(() => {
    if (!playing) return undefined;
    let rafId = 0;
    let last = 0;
    const step = (ts) => {
      if (ts - last > 45) {
        last = ts;
        setUVal((v) => (v + 1) % 101);
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;
      const sc = Math.min(w, h) / 9.8;
      const toC = (pt) => ({ x: cx + pt.x * sc, y: cy - pt.y * sc });

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        c2: isDark ? '#34d399' : '#059669',
        c3: isDark ? '#fbbf24' : '#d97706',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath(); ctx.moveTo(cx + i * sc, 0); ctx.lineTo(cx + i * sc, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, cy - i * sc); ctx.lineTo(w, cy - i * sc); ctx.stroke();
      }
      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(8, cy); ctx.lineTo(w - 8, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 8); ctx.lineTo(cx, h - 8); ctx.stroke();

      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.4;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const c = toC(L.pt(i / 120));
        if (i === 0) ctx.moveTo(c.x, c.y);
        else ctx.lineTo(c.x, c.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      const cP = toC(P);
      const cA = toC(L.A);
      ctx.strokeStyle = pal.c3;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(cA.x, cA.y); ctx.lineTo(cP.x, cP.y); ctx.stroke();

      if (L.B) {
        const cB = toC(L.B);
        ctx.strokeStyle = pal.c2;
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(cB.x, cB.y); ctx.lineTo(cP.x, cP.y); ctx.stroke();
        ctx.fillStyle = pal.c2;
        ctx.beginPath(); ctx.arc(cB.x, cB.y, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('B', cB.x + 8, cB.y + 14);
      }

      ctx.fillStyle = pal.fg;
      ctx.beginPath(); ctx.arc(cA.x, cA.y, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('A', cA.x - 14, cA.y + 14);

      ctx.fillStyle = pal.c3;
      ctx.beginPath(); ctx.arc(cP.x, cP.y, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = pal.fg;
      ctx.fillText('P(x, y)', Math.max(6, Math.min(w - 46, cP.x + 9)), Math.max(15, Math.min(h - 6, cP.y - 8)));
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [idx, uVal, L, P.x, P.y, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 border-b border-[var(--card-border)] whitespace-nowrap">
        {LOCI.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border shrink-0 cursor-pointer ${
              i === idx
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            {item.btn}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 260, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
              <div className="font-bold text-[var(--primary)]">{L.title}</div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--muted)]">সঞ্চারপথ:</span>
                <span className="font-mono font-bold">{L.eq}</span>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">চলমান বিন্দু P(x, y)</span>
                <span className="font-mono font-semibold">({P.x.toFixed(2)}, {P.y.toFixed(2)})</span>
              </div>
              <div className="font-mono text-[var(--muted)]">{L.check(P)}</div>
              <div className="font-semibold text-[var(--success)]">✓ শর্ত সর্বদা সিদ্ধ হচ্ছে</div>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[var(--muted)]">বিন্দু P চালান</span>
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] cursor-pointer"
              >
                {playing ? '⏸ থামান' : '▶ চালান'}
              </button>
            </div>
            <input type="range" min="0" max="100" step="1" value={uVal} onChange={(e) => setUVal(parseInt(e.target.value, 10))} />
          </div>
        </div>
      </div>
    </div>
  );
}
