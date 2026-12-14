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

export default function RiverAngleExplorerSim({ isDark }) {
  const [alphaDeg, setAlphaDeg] = useState(90);
  const canvasRef = useRef(null);

  const d = 100;
  const v = 5;
  const u = 3;
  const rad = (alphaDeg * Math.PI) / 180;
  const vx = v * Math.cos(rad);
  const vy = v * Math.sin(rad);
  const wx = u + vx;
  const tCross = d / vy;
  const xDrift = wx * tCross;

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
      const water = isDark ? 'rgba(14,165,233,0.14)' : 'rgba(14,165,233,0.10)';
      const vCol = '#3b82f6';
      const uCol = '#f59e0b';
      const wCol = '#10b981';
      const vyCol = '#a855f7';

      const topY = 24;
      const botY = h - 28;
      const riverH = botY - topY;
      const ax = w * 0.44;

      ctx.fillStyle = water;
      ctx.fillRect(0, topY, w, riverH);
      ctx.strokeStyle = muted; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, topY); ctx.lineTo(w, topY); ctx.moveTo(0, botY); ctx.lineTo(w, botY); ctx.stroke();

      ctx.save();
      ctx.strokeStyle = muted; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(ax, botY); ctx.lineTo(ax, topY); ctx.stroke();
      ctx.restore();

      const pxPerM = riverH / d;
      const cx = Math.max(18, Math.min(w - 18, ax + xDrift * pxPerM));

      drawArrow(ctx, ax, botY, cx, topY, wCol, 3.4);

      const vScale = riverH * 0.145;
      drawArrow(ctx, ax, botY, ax + u * vScale, botY, uCol, 2.8);
      drawArrow(ctx, ax, botY, ax + vx * vScale, botY - vy * vScale, vCol, 2.8);
      drawArrow(ctx, ax, botY, ax, botY - vy * vScale, vyCol, 2.2, true);

      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = fg; ctx.textAlign = 'center';
      ctx.fillText('A', ax, h - 10);
      ctx.fillStyle = muted; ctx.fillText('B (সোজাসুজি)', ax, 16);

      if (Math.abs(cx - ax) > 22) {
        ctx.fillStyle = wCol;
        ctx.fillText(`C (x=${xDrift.toFixed(0)}m)`, Math.max(52, Math.min(w - 52, cx)), 16);
      }

      ctx.fillStyle = vCol; ctx.textAlign = vx < 0 ? 'right' : 'left';
      ctx.fillText('নৌকা v⃗', ax + vx * vScale + (vx < 0 ? -7 : 7), botY - vy * vScale);
      ctx.fillStyle = uCol; ctx.textAlign = 'left';
      ctx.fillText('স্রোত u⃗', ax + u * vScale + 5, botY - 6);
      ctx.fillStyle = wCol; ctx.textAlign = 'left';
      ctx.fillText('লব্ধি w⃗', (ax + cx) / 2 + 8, (botY + topY) / 2);
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [alphaDeg, isDark, vx, vy, xDrift]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <label className="flex items-center gap-2 text-xs sm:text-sm text-[var(--muted)]">
          <span className="font-semibold text-[var(--fg)]">নৌকার কোণ α:</span>
          <input
            type="range"
            min="35"
            max="145"
            step="1"
            value={alphaDeg}
            onChange={(e) => setAlphaDeg(Number(e.target.value))}
            className="w-28 sm:w-40 accent-[var(--primary)] cursor-pointer"
          />
          <span className="font-mono font-bold text-[var(--fg)]">{alphaDeg}°</span>
        </label>
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { a: 90, lbl: '90° (ন্যূনতম সময়)' },
            { a: 127, lbl: '127° (সোজাসুজি)' },
          ].map((b) => (
            <button
              key={b.a}
              type="button"
              onClick={() => setAlphaDeg(b.a)}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                alphaDeg === b.a
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {b.lbl}
            </button>
          ))}
        </div>
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 210 }} />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
        <div className="px-2.5 py-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-[var(--success)]">
          পারাপার বেগ v sinα = {vy.toFixed(2)} m/s
        </div>
        <div className="px-2.5 py-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)] font-bold text-[var(--fg)]">
          সময় t = {tCross.toFixed(1)} s
        </div>
        <div className="px-2.5 py-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-[var(--warning)]">
          {Math.abs(xDrift) < 2
            ? 'সরণ x ≈ 0 m (সোজাসুজি!)'
            : `তীর বরাবর সরণ x = ${xDrift >= 0 ? '+' : ''}${xDrift.toFixed(1)} m`}
        </div>
      </div>
    </div>
  );
}
