"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function ParametricLineSim({ isDark }) {
  const canvasRef = useRef(null);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);

  const x = t - 3;
  const y = 4 * t + 1;

  useEffect(() => {
    if (!playing) return undefined;
    let rafId = 0;
    let dir = 1;
    let val = t;
    let last = 0;
    const step = (ts) => {
      if (ts - last > 35) {
        last = ts;
        val += 0.08 * dir;
        if (val >= 2.5) { val = 2.5; dir = -1; }
        if (val <= -2.5) { val = -2.5; dir = 1; }
        setT(parseFloat(val.toFixed(2)));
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
      const toX = (xv) => ((xv + 7) / 9) * (w - 30) + 15;
      const toY = (yv) => h - 16 - ((yv + 11) / 25) * (h - 32);

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        warning: isDark ? '#fbbf24' : '#d97706',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let gx = -6; gx <= 1; gx++) {
        ctx.beginPath(); ctx.moveTo(toX(gx), 8); ctx.lineTo(toX(gx), h - 8); ctx.stroke();
      }
      for (let gy = -10; gy <= 12; gy += 4) {
        ctx.beginPath(); ctx.moveTo(8, toY(gy)); ctx.lineTo(w - 8, toY(gy)); ctx.stroke();
      }

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(8, toY(0)); ctx.lineTo(w - 8, toY(0)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(toX(0), 8); ctx.lineTo(toX(0), h - 8); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 18, toY(0) - 5);
      ctx.fillText('Y', toX(0) + 5, 18);

      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(toX(-6), toY(-11));
      ctx.lineTo(toX(0.25), toY(14));
      ctx.stroke();

      for (let ti = -2; ti <= 2; ti++) {
        ctx.fillStyle = pal.muted;
        ctx.beginPath(); ctx.arc(toX(ti - 3), toY(4 * ti + 1), 3, 0, Math.PI * 2); ctx.fill();
      }

      ctx.strokeStyle = pal.warning;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(toX(x), toY(0)); ctx.lineTo(toX(x), toY(y)); ctx.lineTo(toX(0), toY(y)); ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = pal.warning;
      ctx.beginPath(); ctx.arc(toX(x), toY(y), 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();

      ctx.fillStyle = pal.fg;
      ctx.fillText(`P(${x.toFixed(1)}, ${y.toFixed(1)})`, Math.min(w - 86, toX(x) + 8), Math.max(16, toY(y) + 4));
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [x, y, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ পরামিতিক বিন্দু: x = t − 3, y = 4t + 1 → y = 4x + 13</div>
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="min-h-[38px] px-3 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-fg)] cursor-pointer"
        >
          {playing ? '⏸ থামান' : '▶ চালান'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 215, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">পরামিতি (t)-এর মান</span>
              <span className="font-mono font-bold text-[var(--warning)]">t = {t.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="-2.5"
              max="2.5"
              step="0.1"
              value={t}
              onChange={(e) => { setPlaying(false); setT(parseFloat(e.target.value)); }}
            />
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            <div>x = t − 3 = <strong className="text-[var(--primary)]">{x.toFixed(1)}</strong></div>
            <div>y = 4t + 1 = <strong className="text-[var(--success)]">{y.toFixed(1)}</strong></div>
            <div className="pt-1 border-t border-[var(--card-border)] text-[var(--primary)] font-bold">
              যাচাই: 4x + 13 = {(4 * x + 13).toFixed(1)} ✓
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
