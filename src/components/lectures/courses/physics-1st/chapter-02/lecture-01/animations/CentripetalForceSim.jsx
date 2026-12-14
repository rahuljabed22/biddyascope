"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.6) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 4) return;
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
  const h = 9;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - h * Math.cos(a - 0.4), y2 - h * Math.sin(a - 0.4));
  ctx.lineTo(x2 - h * Math.cos(a + 0.4), y2 - h * Math.sin(a + 0.4));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function CentripetalForceSim({ isDark }) {
  const [isCut, setIsCut] = useState(false);
  const canvasRef = useRef(null);
  const stateRef = useRef({ theta: 0.6, bx: 0, by: 0, vx: 0, vy: 0, trail: [] });
  const isCutRef = useRef(false);

  const handleCut = () => {
    const canvas = canvasRef.current;
    if (!canvas || isCutRef.current) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(260, rect.width);
    const h = 215;
    const cx = w * 0.5;
    const cy = h * 0.52;
    const R = Math.min(w * 0.24, h * 0.34);
    const s = stateRef.current;
    s.bx = cx + R * Math.cos(s.theta);
    s.by = cy + R * Math.sin(s.theta);
    const speed = R * 0.032;
    s.vx = speed * Math.sin(s.theta);
    s.vy = -speed * Math.cos(s.theta);
    s.trail = [{ x: s.bx, y: s.by }];
    isCutRef.current = true;
    setIsCut(true);
  };

  const handleReset = () => {
    stateRef.current.trail = [];
    isCutRef.current = false;
    setIsCut(false);
  };

  useEffect(() => {
    let rafId;
    const step = () => {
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
      const orbit = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.16)';
      const strCol = isDark ? '#94a3b8' : '#475569';
      const velCol = '#10b981';
      const fcCol = '#ef4444';
      const ballCol = '#3b82f6';

      const cx = w * 0.5;
      const cy = h * 0.52;
      const R = Math.min(w * 0.24, h * 0.34);

      ctx.save();
      ctx.strokeStyle = orbit;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = muted;
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('কেন্দ্র O', cx, cy + 17);

      const s = stateRef.current;
      if (!isCutRef.current) {
        s.theta -= 0.032;
        s.bx = cx + R * Math.cos(s.theta);
        s.by = cy + R * Math.sin(s.theta);

        ctx.strokeStyle = strCol;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(s.bx, s.by);
        ctx.stroke();

        const ux = (cx - s.bx) / R;
        const uy = (cy - s.by) / R;
        const fcLen = R * 0.62;
        drawArrow(ctx, s.bx, s.by, s.bx + ux * fcLen, s.by + uy * fcLen, fcCol, 2.8);
        ctx.fillStyle = fcCol;
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('F⃗c', s.bx + ux * (fcLen * 0.55) + 12, s.by + uy * (fcLen * 0.55) - 6);

        const tx = Math.sin(s.theta);
        const ty = -Math.cos(s.theta);
        const vLen = 50;
        drawArrow(ctx, s.bx, s.by, s.bx + tx * vLen, s.by + ty * vLen, velCol, 2.8);
        ctx.fillStyle = velCol;
        ctx.fillText('v⃗', s.bx + tx * (vLen + 11), s.by + ty * (vLen + 11) + 4);
      } else {
        s.bx += s.vx;
        s.by += s.vy;
        s.trail.push({ x: s.bx, y: s.by });
        if (s.trail.length > 75) s.trail.shift();

        ctx.save();
        ctx.strokeStyle = velCol;
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        s.trail.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.stroke();
        ctx.restore();

        const spd = Math.hypot(s.vx, s.vy) || 1;
        drawArrow(ctx, s.bx, s.by, s.bx + (s.vx / spd) * 46, s.by + (s.vy / spd) * 46, velCol, 2.8);

        if (s.bx < -36 || s.bx > w + 36 || s.by < -36 || s.by > h + 36) {
          handleReset();
        }
      }

      ctx.fillStyle = ballCol;
      ctx.beginPath();
      ctx.arc(s.bx, s.by, 8, 0, Math.PI * 2);
      ctx.fill();

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={isCut}
            onClick={handleCut}
            className="min-h-[38px] px-3 rounded-lg text-xs font-bold text-white bg-[var(--danger)] disabled:opacity-50 cursor-pointer"
          >
            সুতা ছিঁড়ে দাও!
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[38px] px-3 rounded-lg text-xs font-semibold border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
          >
            পুনরায় ঘোরাও
          </button>
        </div>
        <span className="text-xs text-[var(--muted)]">
          {isCut ? 'সুতা ছিঁড়ে গেছে → স্পর্শক বরাবর সোজা ছিটকে যাচ্ছে!' : 'কেন্দ্রমুখী বল পাথরকে বৃত্তপথে ধরে রেখেছে'}
        </span>
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 215 }} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <span><strong className="text-[var(--success)]">সবুজ তীর:</strong> তাৎক্ষণিক বেগ v⃗ (স্পর্শক বরাবর)</span>
        <span><strong className="text-[var(--danger)]">লাল তীর:</strong> কেন্দ্রমুখী বল F⃗c (সবসময় কেন্দ্রের দিকে)</span>
      </div>
    </div>
  );
}
