"use client";

import React, { useEffect, useRef, useState } from 'react';
import { drawCanvasPill } from '../../components/canvasLabel.js';

function intersect(A1, B1, C1, A2, B2, C2) {
  const det = A1 * B2 - A2 * B1;
  if (Math.abs(det) < 1e-6) return null;
  return [(B1 * C2 - B2 * C1) / det, (C1 * A2 - C2 * A1) / det];
}

export default function ConcurrencySim({ isDark }) {
  const canvasRef = useRef(null);
  const [a, setA] = useState(3);

  const det = 3 - a;
  const isConc = Math.abs(det) < 0.01;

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
      const cx = w * 0.62;
      const cy = h * 0.6;
      const sc = Math.min(w / 6.5, h / 4.5);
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

      const drawLine = (A, B, C, col, wl) => {
        const r = Math.hypot(A, B);
        const nx = (-A * C) / (r * r);
        const ny = (-B * C) / (r * r);
        const tx = -B / r;
        const ty = A / r;
        ctx.strokeStyle = col;
        ctx.lineWidth = wl;
        ctx.beginPath();
        ctx.moveTo(toX(nx - tx * 15), toY(ny - ty * 15));
        ctx.lineTo(toX(nx + tx * 15), toY(ny + ty * 15));
        ctx.stroke();
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -4; i <= 3; i++) {
        ctx.beginPath(); ctx.moveTo(toX(i), 8); ctx.lineTo(toX(i), h - 8); ctx.stroke();
      }
      for (let j = -2; j <= 3; j++) {
        ctx.beginPath(); ctx.moveTo(8, toY(j)); ctx.lineTo(w - 8, toY(j)); ctx.stroke();
      }

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(8, cy); ctx.lineTo(w - 8, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 8); ctx.lineTo(cx, h - 8); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 16, cy - 5);
      ctx.fillText('Y', cx + 6, 18);
      ctx.fillText('O', cx + 5, cy + 14);

      const p12 = intersect(1, -3, 2, 1, -6, 3);
      const p13 = intersect(1, -3, 2, 1, a, 0);
      const p23 = intersect(1, -6, 3, 1, a, 0);

      if (!isConc && p12 && p13 && p23) {
        ctx.fillStyle = isDark ? 'rgba(251,191,36,0.22)' : 'rgba(217,119,6,0.20)';
        ctx.beginPath();
        ctx.moveTo(toX(p12[0]), toY(p12[1]));
        ctx.lineTo(toX(p13[0]), toY(p13[1]));
        ctx.lineTo(toX(p23[0]), toY(p23[1]));
        ctx.closePath();
        ctx.fill();
      }

      drawLine(1, -3, 2, pal.primary, 2.3);
      drawLine(1, -6, 3, pal.success, 2.3);
      drawLine(1, a, 0, pal.danger, 2.6);

      ctx.fillStyle = isConc ? pal.success : pal.warning;
      ctx.beginPath(); ctx.arc(toX(p12[0]), toY(p12[1]), isConc ? 6.5 : 4.5, 0, Math.PI * 2); ctx.fill();
      if (isConc) {
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
      }

      drawCanvasPill(ctx, '(−1, ⅓)', toX(p12[0]), toY(p12[1]) - 14, {
        fg: pal.fg,
        bg: pal.cardBg,
        border: isConc ? pal.success : pal.warning,
        align: 'center',
        maxW: w,
        maxH: h,
      });
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [a, isConc, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ সমবিন্দুতা যাচাই: নির্ণায়ক D = 0 ⇒ তিনটি রেখা এক বিন্দুতে</div>
        <div className={`font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--card-border)] ${isConc ? 'text-[var(--success)]' : 'text-[var(--warning)]'}`}>
          {isConc ? 'a = 3 ⇒ সমবিন্দু! (D = 0)' : `সমবিন্দু নয় (D = ${det.toFixed(1)} ≠ 0)`}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 225, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2">
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">৩য় রেখার সহগ a (x + ay = 0)</span>
              <span className="font-mono font-bold text-[var(--danger)]">a = {a.toFixed(1)}</span>
            </div>
            <input type="range" min="-2" max="6" step="0.5" value={a} onChange={(e) => setA(parseFloat(e.target.value))} />
            <div className="flex flex-wrap gap-1.5">
              {[
                { l: 'a = 3 (সমবিন্দু)', v: 3 },
                { l: 'a = 0.5 (ত্রিভুজ)', v: 0.5 },
                { l: 'a = −1.5', v: -1.5 },
              ].map((bItem) => (
                <button
                  key={bItem.l}
                  type="button"
                  onClick={() => setA(bItem.v)}
                  className="min-h-[38px] px-2.5 rounded-lg border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] cursor-pointer"
                >
                  {bItem.l}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            <div className="text-[var(--primary)]">L₁: x − 3y + 2 = 0</div>
            <div className="text-[var(--success)]">L₂: x − 6y + 3 = 0</div>
            <div className="text-[var(--danger)]">L₃: x + {a}y = 0</div>
            <div className="pt-1 border-t border-[var(--card-border)]">নির্ণায়ক D = 3 − a = <strong>{det.toFixed(1)}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}
