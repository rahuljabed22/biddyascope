"use client";

import React, { useEffect, useRef, useState } from 'react';
import { drawCanvasPill } from '../../components/canvasLabel.js';

export default function PencilLinesSim({ isDark }) {
  const canvasRef = useRef(null);
  const [k, setK] = useState(-4);

  const A = 4 + k;
  const B = 3 - 2 * k;
  const C = -6 - 7 * k;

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
      const cx = w * 0.35;
      const cy = h * 0.44;
      const sc = Math.min(w / 12, h / 9.5);
      const toX = (x) => cx + x * sc;
      const toY = (y) => cy - y * sc;

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        cardBg: isDark ? '#0f172a' : '#ffffff',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        success: isDark ? '#34d399' : '#059669',
        warning: isDark ? '#fbbf24' : '#d97706',
        danger: isDark ? '#f87171' : '#dc2626',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      const drawLineABC = (la, lb, lc, col, width, dash) => {
        const r = Math.hypot(la, lb);
        if (r < 1e-6) return;
        const nx = (-la * lc) / (r * r);
        const ny = (-lb * lc) / (r * r);
        const tx = -lb / r;
        const ty = la / r;
        ctx.strokeStyle = col;
        ctx.lineWidth = width;
        ctx.setLineDash(dash || []);
        ctx.beginPath();
        ctx.moveTo(toX(nx - tx * 16), toY(ny - ty * 16));
        ctx.lineTo(toX(nx + tx * 16), toY(ny + ty * 16));
        ctx.stroke();
        ctx.setLineDash([]);
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -5; i <= 8; i++) {
        ctx.beginPath(); ctx.moveTo(toX(i), 8); ctx.lineTo(toX(i), h - 8); ctx.stroke();
      }
      for (let j = -5; j <= 5; j++) {
        ctx.beginPath(); ctx.moveTo(8, toY(j)); ctx.lineTo(w - 8, toY(j)); ctx.stroke();
      }

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(8, cy); ctx.lineTo(w - 8, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 8); ctx.lineTo(cx, h - 8); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 18, cy - 5);
      ctx.fillText('Y', cx + 6, 18);
      ctx.fillText('O', cx - 14, cy + 14);

      drawLineABC(4, 3, -6, pal.primary, 2.2, [5, 3]);
      drawLineABC(1, -2, -7, pal.success, 2.2, [5, 3]);
      drawLineABC(A, B, C, pal.danger, 3, []);

      ctx.fillStyle = pal.warning;
      ctx.beginPath(); ctx.arc(toX(3), toY(-2), 5.8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.stroke();

      drawCanvasPill(ctx, 'P(3, −2)', toX(3) + 12, toY(-2) - 10, {
        fg: pal.fg,
        bg: pal.cardBg,
        border: pal.warning,
        maxW: w,
        maxH: h,
      });
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [A, B, C, isDark]);

  const badge = Math.abs(A) < 0.08
    ? 'y + 2 = 0 (x-অক্ষের সমান্তরাল)'
    : Math.abs(B) < 0.08
      ? 'x − 3 = 0 (y-অক্ষের সমান্তরাল)'
      : Math.abs(C) < 0.15
        ? '2x + 3y = 0 (মূলবিন্দুগামী)'
        : `k = ${k.toFixed(1)} · সর্বদা P(3, −2) বিন্দুগামী`;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ ছেদবিন্দুগামী রেখা পরিবার: L₁ + k·L₂ = 0</div>
        <div className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-[var(--danger)]">
          {badge}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 whitespace-nowrap">
        {[
          { l: 'k = −4 (x-অক্ষের সমান্তরাল)', v: -4 },
          { l: 'k = 1.5 (y-অক্ষের সমান্তরাল)', v: 1.5 },
          { l: 'k = −6/7 (মূলবিন্দুগামী)', v: -0.86 },
          { l: 'k = 1 (L₁ + L₂ = 0)', v: 1 },
        ].map((p) => (
          <button
            key={p.l}
            type="button"
            onClick={() => setK(p.v)}
            className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] shrink-0 cursor-pointer"
          >
            {p.l}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 235, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">ইচ্ছামূলক ধ্রুবক k</span>
              <span className="font-mono font-bold text-[var(--danger)]">k = {k.toFixed(2)}</span>
            </div>
            <input type="range" min="-6" max="4" step="0.1" value={k} onChange={(e) => setK(parseFloat(e.target.value))} />
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            <div className="text-[var(--primary)]">L₁: 4x + 3y − 6 = 0</div>
            <div className="text-[var(--success)]">L₂: x − 2y − 7 = 0</div>
            <div className="pt-1 border-t border-[var(--card-border)] font-bold">
              স্থির ছেদবিন্দু: <span className="text-[var(--warning)]">P(3, −2)</span>
            </div>
            <div className="text-[var(--danger)] font-bold">
              {A.toFixed(1)}x {B >= 0 ? `+ ${B.toFixed(1)}y` : `− ${Math.abs(B).toFixed(1)}y`} {C >= 0 ? `+ ${C.toFixed(1)}` : `− ${Math.abs(C).toFixed(1)}`} = 0
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
