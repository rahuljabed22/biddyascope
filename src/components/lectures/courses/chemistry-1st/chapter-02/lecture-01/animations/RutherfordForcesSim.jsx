"use client";

import React, { useState, useRef, useEffect } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 7 * Math.cos(ang - 0.45), y2 - 7 * Math.sin(ang - 0.45));
  ctx.lineTo(x2 - 7 * Math.cos(ang + 0.45), y2 - 7 * Math.sin(ang + 0.45));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export default function RutherfordForcesSim({ isDark }) {
  const [radius, setRadius] = useState(64);
  const rRef = useRef(64);
  const canvasRef = useRef(null);

  useEffect(() => {
    rRef.current = radius;
  }, [radius]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let th = 0.4;

    const getVar = (n, fb) =>
      getComputedStyle(document.documentElement).getPropertyValue(n).trim() || fb;

    const render = () => {
      const W = 230;
      const H = 205;
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== W * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2;
      const cy = H / 2 - 4;
      const R = rRef.current;

      const cBorder = getVar('--border', '#94a3b8');
      const cDanger = getVar('--danger', '#dc2626');
      const cPri = getVar('--primary', '#2563eb');
      const cOk = getVar('--success', '#059669');

      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = cBorder;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fillStyle = cDanger;
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('+', cx, cy + 4.5);

      const ex = cx + R * Math.cos(th);
      const ey = cy + R * Math.sin(th);
      const ux = Math.cos(th);
      const uy = Math.sin(th);
      const arrowLen = Math.max(22, 40 - (R - 48) * 0.45);

      drawArrow(ctx, ex, ey, ex - ux * arrowLen, ey - uy * arrowLen, cDanger);
      drawArrow(ctx, ex, ey, ex + ux * arrowLen, ey + uy * arrowLen, cPri);
      drawArrow(ctx, ex, ey, ex - uy * 24, ey + ux * 24, cOk);

      ctx.beginPath();
      ctx.arc(ex, ey, 6, 0, Math.PI * 2);
      ctx.fillStyle = cPri;
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('−', ex, ey + 4);

      ctx.textAlign = 'left';
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = cDanger;
      ctx.fillText('● কেন্দ্রমুখী', 6, H - 5);
      ctx.fillStyle = cPri;
      ctx.fillText('● কেন্দ্রবিমুখী', 82, H - 5);
      ctx.fillStyle = cOk;
      ctx.fillText('● বেগ', 172, H - 5);

      th += 0.025 * (64 / R);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <span className="font-bold text-[var(--fg)]">রাদারফোর্ডের দুই বলের ভারসাম্য</span>
        <label className="flex items-center gap-2">
          <span className="text-xs text-[var(--muted)]">কক্ষপথ ব্যাসার্ধ (r):</span>
          <input
            type="range"
            min="48"
            max="76"
            value={radius}
            onChange={(ev) => setRadius(+ev.target.value)}
            className="w-28"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-5 flex justify-center">
          <canvas ref={canvasRef} className="w-[230px] h-[205px]" />
        </div>
        <div className="sm:col-span-7 space-y-2 text-xs sm:text-sm">
          <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
            <div className="font-bold text-[var(--danger)]">← কেন্দ্রমুখী বল (Centripetal Force)</div>
            <div className="text-[var(--muted)] mt-0.5">
              নিউক্লিয়াস (+) ও ইলেকট্রনের (−) ভেতরের দিকের স্থির তড়িৎ আকর্ষণ বল।
            </div>
          </div>
          <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
            <div className="font-bold text-[var(--primary)]">→ কেন্দ্রবিমুখী বল (Centrifugal Force)</div>
            <div className="text-[var(--muted)] mt-0.5">
              বৃত্তাকার পথে ঘোরার ফলে বাইরের দিকে ছিটকে যাওয়ার প্রবণতা।
            </div>
          </div>
          <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]">
            <strong className="text-[var(--success)]">ভারসাম্য:</strong> দুটি বল সমান ও বিপরীতমুখী হওয়ায় ইলেকট্রন নির্দিষ্ট বৃত্তাকার পথে ঘুরতে থাকে।
          </div>
        </div>
      </div>
    </div>
  );
}
