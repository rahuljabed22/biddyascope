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
  const h = 9;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - h * Math.cos(a - 0.38), y2 - h * Math.sin(a - 0.38));
  ctx.lineTo(x2 - h * Math.cos(a + 0.38), y2 - h * Math.sin(a + 0.38));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function RelativeVelocitySim({ isDark }) {
  const [alpha, setAlpha] = useState(60);
  const canvasRef = useRef(null);

  const vA = 10;
  const vB = 6;
  const rad = (alpha * Math.PI) / 180;
  const vabMag = Math.sqrt(vA * vA + vB * vB - 2 * vA * vB * Math.cos(rad));

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = 210;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const fg = isDark ? '#f1f5f9' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#475569';
      const vaCol = '#3b82f6';
      const vbCol = '#f59e0b';
      const negVbCol = '#a855f7';
      const vabCol = '#10b981';

      const scale = Math.min(w * 0.025, h * 0.048, 10.5);
      const ox = w * 0.44;
      const oy = h * 0.56;

      const vbx = vB * scale;
      const nvbx = -vbx;
      const vax = vA * scale * Math.cos(rad);
      const vay = -vA * scale * Math.sin(rad);
      const rx = vax + nvbx;
      const ry = vay;

      if (alpha > 5 && alpha < 175) {
        ctx.save();
        ctx.strokeStyle = muted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(ox + vax, oy + vay); ctx.lineTo(ox + rx, oy + ry); ctx.lineTo(ox + nvbx, oy); ctx.stroke();
        ctx.restore();
      }

      drawArrow(ctx, ox, oy, ox + vbx, oy, vbCol, 2.5, true);
      drawArrow(ctx, ox, oy, ox + nvbx, oy, negVbCol, 2.8);
      drawArrow(ctx, ox, oy, ox + vax, oy + vay, vaCol, 3.0);
      drawArrow(ctx, ox, oy, ox + rx, oy + ry, vabCol, 3.6);

      ctx.fillStyle = fg;
      ctx.beginPath(); ctx.arc(ox, oy, 4, 0, Math.PI * 2); ctx.fill();

      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = vbCol; ctx.textAlign = 'center';
      ctx.fillText('v⃗B=6', ox + vbx * 0.6, oy + 18);
      ctx.fillStyle = negVbCol;
      ctx.fillText('−v⃗B (উল্টো)', ox + nvbx * 0.65, oy + 18);

      ctx.fillStyle = vaCol; ctx.textAlign = 'left';
      const lax = Math.max(8, Math.min(w - 58, ox + vax + (Math.cos(rad) >= 0 ? 8 : -54)));
      const lay = Math.max(16, oy + vay + (alpha === 0 || alpha === 180 ? -12 : -6));
      ctx.fillText('v⃗A=10', lax, lay);

      ctx.fillStyle = vabCol; ctx.textAlign = 'center';
      ctx.fillText(
        `v⃗AB=${vabMag.toFixed(1)}`,
        Math.max(48, Math.min(w - 48, ox + rx * 0.72 - 12)),
        Math.max(18, oy + ry * 0.72 - 12)
      );

      ctx.fillStyle = muted; ctx.font = '12px "Noto Sans Bengali", sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('নিয়ম: v⃗AB = v⃗A + (−v⃗B)', 10, 18);
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [alpha, isDark, rad, vabMag]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <label className="flex items-center gap-2 text-xs sm:text-sm text-[var(--muted)]">
          <span className="font-semibold text-[var(--fg)]">কোণ α:</span>
          <input
            type="range"
            min="0"
            max="180"
            step="5"
            value={alpha}
            onChange={(e) => setAlpha(Number(e.target.value))}
            className="w-24 sm:w-32 accent-[var(--primary)] cursor-pointer"
          />
          <span className="font-mono font-bold text-[var(--fg)]">{alpha}°</span>
        </label>
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { a: 0, lbl: 'একই দিক (0°)' },
            { a: 90, lbl: 'লম্ব (90°)' },
            { a: 180, lbl: 'বিপরীত (180°)' },
          ].map((p) => (
            <button
              key={p.a}
              type="button"
              onClick={() => setAlpha(p.a)}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                alpha === p.a
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {p.lbl}
            </button>
          ))}
        </div>
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 210 }} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-[var(--muted)]">vA = 10 m/s, vB = 6 m/s (B-এর সাপেক্ষে A)</span>
        <span className="font-bold text-[var(--success)]">
          vAB = {vabMag.toFixed(2)} m/s
          {alpha === 0 ? ' (vA − vB = 4)' : alpha === 180 ? ' (vA + vB = 16)' : alpha === 90 ? ' (√(10²+6²))' : ''}
        </span>
      </div>
    </div>
  );
}
