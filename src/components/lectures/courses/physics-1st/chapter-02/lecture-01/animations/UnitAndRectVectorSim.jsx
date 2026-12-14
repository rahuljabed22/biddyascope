"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.6, head = 9) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 2) return;
  const a = Math.atan2(dy, dx);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(a - 0.4), y2 - head * Math.sin(a - 0.4));
  ctx.lineTo(x2 - head * Math.cos(a + 0.4), y2 - head * Math.sin(a + 0.4));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function UnitAndRectVectorSim({ isDark }) {
  const [mag, setMag] = useState(4);
  const [angDeg, setAngDeg] = useState(35);
  const canvasRef = useRef(null);

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = 215;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const muted = isDark ? '#94a3b8' : '#475569';
      const grid = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
      const axis = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(0,0,0,0.28)';
      const vecA = '#3b82f6';
      const unitA = '#10b981';
      const rectIJ = '#f59e0b';
      const nullC = '#ef4444';

      const ox = w * 0.44;
      const oy = h * 0.56;
      const unit = Math.min(w * 0.082, h * 0.16);

      ctx.strokeStyle = grid;
      ctx.lineWidth = 1;
      for (let x = ox % unit; x < w; x += unit) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = oy % unit; y < h; y += unit) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      ctx.strokeStyle = axis;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(14, oy); ctx.lineTo(w - 14, oy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox, 12); ctx.lineTo(ox, h - 12); ctx.stroke();

      ctx.fillStyle = muted;
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('+X', w - 16, oy - 6);
      ctx.textAlign = 'left';
      ctx.fillText('+Y', ox + 6, 20);

      ctx.strokeStyle = rectIJ;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(ox, oy - 11, 11, 11);

      drawArrow(ctx, ox, oy, ox + unit, oy, rectIJ, 2.8, 8);
      drawArrow(ctx, ox, oy, ox, oy - unit, rectIJ, 2.8, 8);
      ctx.fillStyle = rectIJ;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('î (মান=1)', ox + unit * 0.65, oy + 17);
      ctx.textAlign = 'right';
      ctx.fillText('ĵ (মান=1)', ox - 8, oy - unit * 0.65);

      if (mag === 0) {
        ctx.fillStyle = nullC;
        ctx.beginPath(); ctx.arc(ox, oy, 7, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = nullC;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(ox, oy, 14, 0, Math.PI * 2); ctx.stroke();
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('0⃗ (শূন্য ভেক্টর: মান ০, নির্দিষ্ট দিক নেই!)', w / 2, 24);
      } else {
        const rad = (angDeg * Math.PI) / 180;
        const dx = Math.cos(rad);
        const dy = -Math.sin(rad);
        const nx = -dy;
        const ny = dx;

        const ax = ox + mag * unit * dx;
        const ay = oy + mag * unit * dy;
        drawArrow(ctx, ox, oy, ax, ay, vecA, 3.2, 11);

        const off = 15;
        for (let k = 0; k < mag; k++) {
          drawArrow(
            ctx,
            ox + k * unit * dx + nx * off,
            oy + k * unit * dy + ny * off,
            ox + (k + 1) * unit * dx + nx * off,
            oy + (k + 1) * unit * dy + ny * off,
            unitA,
            2.2,
            7
          );
        }

        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = vecA;
        ctx.textAlign = 'center';
        ctx.fillText(
          `A⃗ = ${mag}â`,
          Math.max(46, Math.min(w - 46, ox + mag * unit * 0.55 * dx - nx * 16)),
          Math.max(18, Math.min(h - 10, oy + mag * unit * 0.55 * dy - ny * 16))
        );
        ctx.fillStyle = unitA;
        ctx.fillText(
          'â (মান=1)',
          Math.max(46, Math.min(w - 46, ox + unit * 0.5 * dx + nx * (off + 14))),
          Math.max(18, Math.min(h - 10, oy + unit * 0.5 * dy + ny * (off + 14)))
        );
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [mag, angDeg, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)] text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1.5 text-[var(--muted)]">
            <span>মান |A⃗|:</span>
            <input
              type="range"
              min="0"
              max="5"
              step="1"
              value={mag}
              onChange={(e) => setMag(Number(e.target.value))}
              className="w-24 accent-[var(--primary)] cursor-pointer"
            />
            <span className="font-mono font-bold text-[var(--fg)]">{mag}</span>
          </label>
          <label className="flex items-center gap-1.5 text-[var(--muted)]">
            <span>কোণ θ:</span>
            <input
              type="range"
              min="0"
              max="355"
              step="5"
              value={angDeg}
              onChange={(e) => setAngDeg(Number(e.target.value))}
              className="w-24 accent-[var(--primary)] cursor-pointer"
            />
            <span className="font-mono font-bold text-[var(--fg)]">{angDeg}°</span>
          </label>
        </div>
        <span
          className={`font-mono font-bold text-xs sm:text-sm ${
            mag === 0 ? 'text-[var(--danger)]' : mag === 1 ? 'text-[var(--success)]' : 'text-[var(--primary)]'
          }`}
        >
          {mag === 0 ? '0⃗ (শূন্য ভেক্টর — দিক নেই!)' : mag === 1 ? 'A⃗ = 1â (একক ভেক্টর!)' : `A⃗ = ${mag}â (সঠিক ভেক্টর)`}
        </span>
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 215 }} />

      <p className="text-xs text-[var(--muted)]">
        {mag === 0
          ? 'মান 0 হলে আদিবিন্দু ও শেষবিন্দু মিলে একটি বিন্দু হয় → তাই শূন্য ভেক্টরের কোনো নির্দিষ্ট দিক নেই।'
          : 'A⃗ ঘোরালে একক ভেক্টর â ঘুরে যায়, কিন্তু আয়ত একক ভেক্টর î ও ĵ অক্ষের সাথে সবসময় 90° কোণে স্থির থাকে!'}
      </p>
    </div>
  );
}
