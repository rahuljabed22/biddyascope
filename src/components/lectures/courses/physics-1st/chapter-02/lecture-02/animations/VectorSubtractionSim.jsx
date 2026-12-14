"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.8, dashed = false) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 4) return;
  const a = Math.atan2(dy, dx);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  if (dashed) ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
  const h = 10;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - h * Math.cos(a - 0.38), y2 - h * Math.sin(a - 0.38));
  ctx.lineTo(x2 - h * Math.cos(a + 0.38), y2 - h * Math.sin(a + 0.38));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function VectorSubtractionSim({ isDark }) {
  const [alphaDeg, setAlphaDeg] = useState(60);
  const [mode, setMode] = useState('para');
  const canvasRef = useRef(null);

  const A = 5;
  const B = 4;
  const rad = (alphaDeg * Math.PI) / 180;
  const dMag = Math.sqrt(A * A + B * B - 2 * A * B * Math.cos(rad));
  const sMag = Math.sqrt(A * A + B * B + 2 * A * B * Math.cos(rad));

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = 220;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const fg = isDark ? '#f1f5f9' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#475569';
      const aCol = '#3b82f6';
      const bCol = '#f59e0b';
      const negBCol = '#a855f7';
      const diffCol = '#ef4444';
      const sumCol = 'rgba(16,185,129,0.45)';

      const scale = Math.min(w * 0.072, h * 0.105, 24);
      const ox = w * 0.42;
      const oy = h * 0.50;

      const ax = A * scale;
      const bx = B * scale * Math.cos(rad);
      const by = -B * scale * Math.sin(rad);

      drawArrow(ctx, ox, oy, ox + ax, oy, aCol, 3.2);
      drawArrow(ctx, ox, oy, ox + bx, oy + by, bCol, 2.8);
      drawArrow(ctx, ox, oy, ox + ax + bx, oy + by, sumCol, 1.8, true);

      if (mode === 'para') {
        const nbx = -bx;
        const nby = -by;
        drawArrow(ctx, ox, oy, ox + nbx, oy + nby, negBCol, 2.8);
        ctx.save();
        ctx.strokeStyle = muted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(ox + ax, oy); ctx.lineTo(ox + ax + nbx, oy + nby); ctx.lineTo(ox + nbx, oy + nby); ctx.stroke();
        ctx.restore();
        drawArrow(ctx, ox, oy, ox + ax + nbx, oy + nby, diffCol, 3.6);

        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = negBCol; ctx.textAlign = 'right';
        ctx.fillText('−B⃗ (উল্টো)', ox + nbx - 7, oy + nby + 6);
        ctx.fillStyle = diffCol; ctx.textAlign = 'left';
        ctx.fillText('A⃗ − B⃗', ox + ax + nbx + 7, oy + nby + 6);
      } else {
        const headAx = ox + ax;
        const endX = headAx - bx;
        const endY = oy - by;
        drawArrow(ctx, headAx, oy, endX, endY, negBCol, 2.8);
        drawArrow(ctx, ox, oy, endX, endY, diffCol, 3.6);

        ctx.font = 'bold 12px sans-serif';
        ctx.fillStyle = negBCol; ctx.textAlign = 'left';
        ctx.fillText('−B⃗', (headAx + endX) / 2 + 8, (oy + endY) / 2 + 8);
        ctx.fillStyle = diffCol; ctx.textAlign = 'right';
        ctx.fillText('A⃗ − B⃗', (ox + endX) / 2 - 8, (oy + endY) / 2 + 12);
      }

      ctx.font = 'bold 12px sans-serif';
      ctx.fillStyle = fg; ctx.textAlign = 'right'; ctx.fillText('O', ox - 8, oy + 4);
      ctx.fillStyle = aCol; ctx.textAlign = 'center'; ctx.fillText(`A⃗=${A}`, ox + ax * 0.55, oy - 8);
      ctx.fillStyle = bCol; ctx.textAlign = 'right'; ctx.fillText(`B⃗=${B}`, ox + bx * 0.65 - 7, oy + by * 0.65 - 6);
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [alphaDeg, mode, isDark, rad]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <label className="flex items-center gap-2 text-xs sm:text-sm text-[var(--muted)]">
          <span className="font-semibold text-[var(--fg)]">কোণ α:</span>
          <input
            type="range"
            min="25"
            max="150"
            step="5"
            value={alphaDeg}
            onChange={(e) => setAlphaDeg(Number(e.target.value))}
            className="w-24 sm:w-32 accent-[var(--primary)] cursor-pointer"
          />
          <span className="font-mono font-bold text-[var(--fg)]">{alphaDeg}°</span>
        </label>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('para')}
            className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === 'para'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            সামান্তরিক পদ্ধতি
          </button>
          <button
            type="button"
            onClick={() => setMode('tri')}
            className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === 'tri'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            ত্রিভুজ পদ্ধতি
          </button>
        </div>
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 220 }} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="font-bold text-[var(--danger)]">|A⃗ − B⃗| = √(A² + B² − 2AB cos{alphaDeg}°) = {dMag.toFixed(2)}</span>
        <span className="text-[var(--success)]">|A⃗ + B⃗| = {sMag.toFixed(2)} (তুলনা)</span>
      </div>
    </div>
  );
}
