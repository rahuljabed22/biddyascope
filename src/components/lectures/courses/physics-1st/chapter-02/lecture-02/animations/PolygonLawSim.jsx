"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.8, dashed = false) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 5) return;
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

export default function PolygonLawSim({ isDark }) {
  const [stepN, setStepN] = useState(5);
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

      const fg = isDark ? '#f1f5f9' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#475569';
      const dash = isDark ? 'rgba(148,163,184,0.45)' : 'rgba(100,116,139,0.45)';
      const sideCol = '#3b82f6';
      const resCol = '#10b981';
      const closedCol = '#ef4444';

      if (stepN === 0) {
        const pts = [
          { x: w * 0.28, y: h * 0.78 },
          { x: w * 0.62, y: h * 0.78 },
          { x: w * 0.72, y: h * 0.24 },
          { x: w * 0.38, y: h * 0.24 },
        ];
        const lbls = ['P⃗', 'Q⃗', 'R⃗', 'S⃗'];
        for (let i = 0; i < 4; i++) {
          const p1 = pts[i];
          const p2 = pts[(i + 1) % 4];
          drawArrow(ctx, p1.x, p1.y, p2.x, p2.y, i === 3 ? closedCol : sideCol, 3);
          ctx.fillStyle = i === 3 ? closedCol : sideCol;
          ctx.font = 'bold 13px sans-serif';
          ctx.textAlign = 'center';
          const mx = (p1.x + p2.x) / 2 + (i === 1 ? 16 : i === 3 ? -16 : 0);
          const my = (p1.y + p2.y) / 2 + (i === 0 ? 18 : i === 2 ? -12 : 4);
          ctx.fillText(lbls[i], mx, my);
        }
        ctx.fillStyle = closedCol;
        ctx.beginPath(); ctx.arc(pts[0].x, pts[0].y, 6, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('শুরু = শেষ (0⃗)', pts[0].x - 8, pts[0].y + 4);
        return;
      }

      const cx = w * 0.5;
      const sx = Math.min(w * 0.36, 170);
      const pts = [
        { x: cx - sx * 0.66, y: h * 0.80 },
        { x: cx + sx * 0.12, y: h * 0.80 },
        { x: cx + sx * 0.68, y: h * 0.58 },
        { x: cx + sx * 0.62, y: h * 0.24 },
        { x: cx - sx * 0.05, y: h * 0.14 },
        { x: cx - sx * 0.70, y: h * 0.34 },
      ];
      const vNames = ['A⃗', 'B⃗', 'C⃗', 'D⃗', 'E⃗'];
      const intNames = ['', '', 'P⃗', 'Q⃗', 'R⃗', 'F⃗'];

      for (let i = 0; i < stepN; i++) {
        const p1 = pts[i];
        const p2 = pts[i + 1];
        drawArrow(ctx, p1.x, p1.y, p2.x, p2.y, sideCol, 2.8);
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const len = Math.hypot(dx, dy) || 1;
        ctx.fillStyle = sideCol;
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(vNames[i], (p1.x + p2.x) / 2 + (dy / len) * 15, (p1.y + p2.y) / 2 - (dx / len) * 15 + 4);
      }

      for (let k = 2; k < stepN; k++) {
        drawArrow(ctx, pts[0].x, pts[0].y, pts[k].x, pts[k].y, dash, 1.6, true);
        ctx.fillStyle = muted;
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(intNames[k], (pts[0].x + pts[k].x) / 2 + 6, (pts[0].y + pts[k].y) / 2 + 12);
      }

      drawArrow(ctx, pts[0].x, pts[0].y, pts[stepN].x, pts[stepN].y, resCol, 3.6);
      ctx.fillStyle = resCol;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`${intNames[stepN]} (লব্ধি)`, (pts[0].x + pts[stepN].x) / 2 - 8, (pts[0].y + pts[stepN].y) / 2 - 4);

      ctx.fillStyle = fg;
      ctx.beginPath(); ctx.arc(pts[0].x, pts[0].y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('O', pts[0].x - 8, pts[0].y + 10);
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [stepN, isDark]);

  const eqText =
    stepN === 0
      ? 'P⃗ + Q⃗ + R⃗ + S⃗ = 0⃗'
      : `${['', '', 'P⃗', 'Q⃗', 'R⃗', 'F⃗'][stepN]} = ${['A⃗', 'B⃗', 'C⃗', 'D⃗', 'E⃗'].slice(0, stepN).join(' + ')}`;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { n: 2, lbl: '২টি' },
            { n: 3, lbl: '৩টি' },
            { n: 4, lbl: '৪টি' },
            { n: 5, lbl: '৫টি (পূর্ণ)' },
            { n: 0, lbl: 'বদ্ধ চতুর্ভুজ (0⃗)' },
          ].map((b) => (
            <button
              key={b.n}
              type="button"
              onClick={() => setStepN(b.n)}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                stepN === b.n
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {b.lbl}
            </button>
          ))}
        </div>
        <span className={`font-mono text-xs font-bold ${stepN === 0 ? 'text-[var(--danger)]' : 'text-[var(--success)]'}`}>
          {eqText}
        </span>
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 215 }} />

      <p className="text-xs text-[var(--muted)]">
        {stepN === 0
          ? '৪টি ভেক্টর মিলে একটি বদ্ধ চতুর্ভুজ তৈরি করলে শেষ মাথা আবার শুরুতে ফিরে আসে → লব্ধি শূন্য ভেক্টর (0⃗)!'
          : 'ড্যাশ রেখাগুলো দেখাচ্ছে কীভাবে ধাপে ধাপে ত্রিভুজ সূত্র জুড়ে বহুভুজ সূত্র তৈরি হয়!'}
      </p>
    </div>
  );
}
