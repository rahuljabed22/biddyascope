"use client";

import React, { useEffect, useRef, useState } from 'react';
import { drawCanvasPill } from '../../components/canvasLabel.js';

export default function PointDistSim({ isDark }) {
  const canvasRef = useRef(null);
  const [px, setPx] = useState(1.5);
  const [py, setPy] = useState(1.0);

  // Line: 3x + 4y - 12 = 0
  const A = 3;
  const B = 4;
  const C = -12;
  const val = A * px + B * py + C;
  const inside = val < 0;
  const dist = Math.abs(val) / 5;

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
      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        cardBg: isDark ? '#0f172a' : '#ffffff',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#60a5fa' : '#2563eb',
        success: isDark ? '#34d399' : '#059669',
        danger: isDark ? '#f87171' : '#dc2626',
        warning: isDark ? '#fbbf24' : '#d97706',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
        triFill: isDark ? 'rgba(96,165,250,0.12)' : 'rgba(37,99,235,0.10)',
        apbFill: isDark ? 'rgba(248,113,113,0.16)' : 'rgba(220,38,38,0.13)',
      };

      const ox = 46;
      const oy = h - 34;
      const sc = Math.min((w - 68) / 6.2, (h - 52) / 4.8);
      const toX = (x) => ox + x * sc;
      const toY = (y) => oy - y * sc;

      const dx = px - (A * val) / 25;
      const dy = py - (B * val) / 25;

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = 0; i <= 6; i++) {
        ctx.beginPath(); ctx.moveTo(toX(i), 10); ctx.lineTo(toX(i), h - 10); ctx.stroke();
      }
      for (let j = 0; j <= 5; j++) {
        ctx.beginPath(); ctx.moveTo(10, toY(j)); ctx.lineTo(w - 10, toY(j)); ctx.stroke();
      }

      ctx.fillStyle = pal.triFill;
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(0));
      ctx.lineTo(toX(4), toY(0));
      ctx.lineTo(toX(0), toY(3));
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = pal.apbFill;
      ctx.beginPath();
      ctx.moveTo(toX(4), toY(0));
      ctx.lineTo(toX(0), toY(3));
      ctx.lineTo(toX(px), toY(py));
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(12, oy); ctx.lineTo(w - 10, oy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox, h - 10); ctx.lineTo(ox, 10); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = 'bold 11.5px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 18, oy - 5);
      ctx.fillText('Y', ox + 6, 17);
      ctx.fillText('O', ox - 14, oy + 14);

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.1;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(toX(0), toY(0)); ctx.lineTo(toX(px), toY(py)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(toX(4), toY(0)); ctx.lineTo(toX(px), toY(py)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(toX(0), toY(3)); ctx.lineTo(toX(px), toY(py)); ctx.stroke();
      ctx.strokeStyle = pal.success;
      ctx.beginPath(); ctx.moveTo(toX(px), toY(py)); ctx.lineTo(toX(px), toY(0)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(toX(px), toY(py)); ctx.lineTo(toX(0), toY(py)); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(toX(-0.5), toY((12 - 3 * -0.5) / 4));
      ctx.lineTo(toX(4.8), toY((12 - 3 * 4.8) / 4));
      ctx.stroke();

      ctx.strokeStyle = pal.danger;
      ctx.lineWidth = 2.7;
      ctx.beginPath(); ctx.moveTo(toX(px), toY(py)); ctx.lineTo(toX(dx), toY(dy)); ctx.stroke();

      if (dist > 0.15) {
        const vx = toX(px) - toX(dx);
        const vy = toY(py) - toY(dy);
        const vn = Math.hypot(vx, vy) || 1;
        const ux = (vx / vn) * 8;
        const uy = (vy / vn) * 8;
        const tx = -uy;
        const ty = ux;
        ctx.strokeStyle = pal.danger;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(toX(dx) + ux, toY(dy) + uy);
        ctx.lineTo(toX(dx) + ux + tx, toY(dy) + uy + ty);
        ctx.lineTo(toX(dx) + tx, toY(dy) + ty);
        ctx.stroke();
      }

      [[4, 0, pal.primary, 4.2], [0, 3, pal.primary, 4.2], [dx, dy, pal.danger, 4.4], [px, py, pal.warning, 5.4]].forEach(([x, y, col, r]) => {
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(toX(x), toY(y), r, 0, Math.PI * 2); ctx.fill();
      });

      drawCanvasPill(ctx, 'A(−c/a, 0)', toX(4), oy + 18, { fg: pal.primary, bg: pal.cardBg, border: pal.primary, align: 'center', maxW: w, maxH: h });
      drawCanvasPill(ctx, 'B(0, −c/b)', ox + 10, toY(3) - 6, { fg: pal.primary, bg: pal.cardBg, border: pal.primary, maxW: w, maxH: h });
      drawCanvasPill(ctx, `P(${px}, ${py})`, toX(px) + 10, toY(py) - 8, { fg: pal.warning, bg: pal.cardBg, border: pal.warning, maxW: w, maxH: h });
      drawCanvasPill(ctx, `PD = ${dist.toFixed(2)}`, (toX(px) + toX(dx)) / 2 + 10, (toY(py) + toY(dy)) / 2 + 12, { fg: pal.danger, bg: pal.cardBg, border: pal.danger, maxW: w, maxH: h });
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [px, py, val, dist, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ ত্রিভুজ ক্ষেত্রফল প্রমাণ ও লম্ব দূরত্ব (3x + 4y − 12 = 0)</div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => { setPx(1.5); setPy(1.0); }}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border cursor-pointer ${
              inside ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            চিত্র-১: P ভেতরে
          </button>
          <button
            type="button"
            onClick={() => { setPx(3.5); setPy(2.5); }}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border cursor-pointer ${
              !inside ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            চিত্র-২: P বাইরে
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 245, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2.5">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[var(--muted)]">বিন্দু P-এর ভুজ (x₁)</span>
                <span className="font-mono font-bold text-[var(--primary)]">{px.toFixed(1)}</span>
              </div>
              <input type="range" min="0.5" max="5.5" step="0.5" value={px} onChange={(e) => setPx(parseFloat(e.target.value))} />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[var(--muted)]">বিন্দু P-এর কোটি (y₁)</span>
                <span className="font-mono font-bold text-[var(--primary)]">{py.toFixed(1)}</span>
              </div>
              <input type="range" min="0.5" max="4.5" step="0.5" value={py} onChange={(e) => setPy(parseFloat(e.target.value))} />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            <div className="font-sans text-[var(--muted)]">
              {inside ? 'ΔAOB = ΔAOP + ΔBOP + ΔAPB' : 'ΔAOB = ΔAOP + ΔBOP − ΔAPB'}
            </div>
            <div>ax₁ + by₁ + c = <strong>{val.toFixed(1)}</strong></div>
            <div>√(a² + b²) = √(3² + 4²) = <strong>5</strong></div>
            <div className="pt-1 border-t border-[var(--card-border)] text-[var(--danger)] font-bold">
              PD = |{val.toFixed(1)}| / 5 = {dist.toFixed(2)} একক
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
