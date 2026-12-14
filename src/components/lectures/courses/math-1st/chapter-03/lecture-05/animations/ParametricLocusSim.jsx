"use client";

import React, { useEffect, useRef, useState } from 'react';

const MODELS = [
  {
    id: 'parabola',
    btn: '(t², 2t) পরাবৃত্ত',
    name: 'পরাবৃত্ত (a = 1)',
    param: '(t², 2t)',
    cart: 'y² = 4x',
    tRange: [-2.1, 2.1],
    fn: (t) => ({ x: t * t, y: 2 * t }),
    verify: (p) => `y² − 4x = ${(p.y * p.y - 4 * p.x).toFixed(2)} ✓`,
  },
  {
    id: 'circle',
    btn: '(3cos t, 3sin t) বৃত্ত',
    name: 'বৃত্ত (a = 3)',
    param: '(3 cos t, 3 sin t)',
    cart: 'x² + y² = 9',
    tRange: [0, Math.PI * 2],
    fn: (t) => ({ x: 3 * Math.cos(t), y: 3 * Math.sin(t) }),
    verify: (p) => `x² + y² = ${(p.x * p.x + p.y * p.y).toFixed(2)} (= 9) ✓`,
  },
  {
    id: 'ellipse',
    btn: '(3.5cos t, 2sin t) উপবৃত্ত',
    name: 'উপবৃত্ত (a=3.5, b=2)',
    param: '(3.5 cos t, 2 sin t)',
    cart: 'x²/12.25 + y²/4 = 1',
    tRange: [0, Math.PI * 2],
    fn: (t) => ({ x: 3.5 * Math.cos(t), y: 2 * Math.sin(t) }),
    verify: (p) => `x²/a² + y²/b² = ${(p.x * p.x / 12.25 + p.y * p.y / 4).toFixed(2)} (= 1) ✓`,
  },
  {
    id: 'hyperbola',
    btn: 'আয়তাকার অধিবৃত্ত',
    name: 'আয়তাকার অধিবৃত্ত (a = 1.5)',
    param: '(a(1+t²)/(1−t²), 2at/(1−t²))',
    cart: 'x² − y² = a² (2.25)',
    tRange: [-0.68, 0.68],
    fn: (t) => ({ x: (1.5 * (1 + t * t)) / (1 - t * t), y: (3 * t) / (1 - t * t) }),
    verify: (p) => `x² − y² = ${(p.x * p.x - p.y * p.y).toFixed(2)} (= 2.25) ✓`,
  },
  {
    id: 'line',
    btn: '(t−1, 2t+1) সরলরেখা',
    name: 'সরলরেখা',
    param: '(t − 1, 2t + 1)',
    cart: '2x − y + 3 = 0',
    tRange: [-2.2, 1.5],
    fn: (t) => ({ x: t - 1, y: 2 * t + 1 }),
    verify: (p) => `2x − y + 3 = ${(2 * p.x - p.y + 3).toFixed(2)} ✓`,
  },
];

export default function ParametricLocusSim({ isDark }) {
  const canvasRef = useRef(null);
  const [idx, setIdx] = useState(3);
  const [uVal, setUVal] = useState(68);
  const [playing, setPlaying] = useState(false);

  const M = MODELS[idx];
  const [t0, t1] = M.tRange;
  const tNow = t0 + (t1 - t0) * (uVal / 100);
  const P = M.fn(tNow);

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
      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const tv = t0 + (t1 - t0) * (i / 140);
        const c = toC(M.fn(tv));
        if (i === 0) ctx.moveTo(c.x, c.y);
        else ctx.lineTo(c.x, c.y);
      }
      ctx.stroke();

      if (M.id === 'hyperbola') {
        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
          const tv = t0 + (t1 - t0) * (i / 100);
          const pt = M.fn(tv);
          const c = toC({ x: -pt.x, y: pt.y });
          if (i === 0) ctx.moveTo(c.x, c.y);
          else ctx.lineTo(c.x, c.y);
        }
        ctx.stroke();
      }

      const cP = toC(P);
      ctx.fillStyle = pal.c3;
      ctx.beginPath(); ctx.arc(cP.x, cP.y, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = pal.fg;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('P(t)', Math.max(6, Math.min(w - 30, cP.x + 9)), Math.max(15, Math.min(h - 6, cP.y - 8)));
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [idx, uVal, M, t0, t1, P.x, P.y, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 border-b border-[var(--card-border)] whitespace-nowrap">
        {MODELS.map((item, i) => (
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
          <canvas ref={canvasRef} className="w-full block" style={{ height: 255, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
              <div className="font-bold text-[var(--primary)]">{M.name}</div>
              <div className="flex justify-between gap-2"><span className="text-[var(--muted)]">পরামিতিক:</span><span className="font-mono font-semibold">{M.param}</span></div>
              <div className="flex justify-between gap-2"><span className="text-[var(--muted)]">কার্তেসীয়:</span><span className="font-mono font-bold">{M.cart}</span></div>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
              <div className="flex justify-between"><span className="text-[var(--muted)]">পরামিতি t</span><span className="font-mono font-bold">{tNow.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-[var(--muted)]">বিন্দু P(x, y)</span><span className="font-mono font-semibold">({P.x.toFixed(2)}, {P.y.toFixed(2)})</span></div>
              <div className="pt-1 border-t border-[var(--card-border)] font-mono font-semibold text-[var(--success)]">{M.verify(P)}</div>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[var(--muted)]">পরামিতি t বদলান</span>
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
