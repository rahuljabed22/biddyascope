"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.6) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 4) return;
  const ang = Math.atan2(dy, dx);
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
  ctx.lineTo(x2 - h * Math.cos(ang - 0.38), y2 - h * Math.sin(ang - 0.38));
  ctx.lineTo(x2 - h * Math.cos(ang + 0.38), y2 - h * Math.sin(ang + 0.38));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function HangingFrameSim({ isDark }) {
  const [x, setX] = useState(1.50);
  const canvasRef = useRef(null);

  const W = 20;
  const a = 1.0;
  const hVert = Math.sqrt(x * x - a * a);
  const cosA = hVert / x;
  const alphaDeg = (Math.acos(cosA) * 180) / Math.PI;
  const T = W / (2 * cosA);

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = 225;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const fg = isDark ? '#f1f5f9' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#475569';
      const border = isDark ? '#334155' : '#cbd5e1';
      const frameBg = isDark ? '#1e293b' : '#e2e8f0';
      const primary = '#3b82f6';
      const danger = '#ef4444';
      const warn = '#f59e0b';
      const safe = '#10b981';
      const tCol = T > 22 ? danger : T > 15 ? warn : safe;

      const narrow = w < 420;
      const cx = narrow ? w * 0.34 : w * 0.34;
      const nailY = 24;
      const halfW = Math.min(54, w * 0.14);
      const dropY = Math.min(82, Math.max(18, hVert * 34));
      const topY = nailY + dropY;
      const frameH = 66;

      ctx.save();
      ctx.strokeStyle = muted;
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cx, nailY); ctx.lineTo(cx, topY + frameH / 2); ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = tCol;
      ctx.lineWidth = Math.min(4.5, 1.8 + T / 14);
      ctx.beginPath();
      ctx.moveTo(cx - halfW, topY);
      ctx.lineTo(cx, nailY);
      ctx.lineTo(cx + halfW, topY);
      ctx.stroke();

      drawArrow(ctx, cx - halfW, topY, cx - halfW * 0.45, topY - dropY * 0.55, tCol, 2.5);
      drawArrow(ctx, cx + halfW, topY, cx + halfW * 0.45, topY - dropY * 0.55, tCol, 2.5);

      ctx.fillStyle = fg;
      ctx.beginPath(); ctx.arc(cx, nailY, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('L (পেরেক)', cx, nailY - 8);

      ctx.fillStyle = frameBg;
      ctx.strokeStyle = border;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - halfW, topY, halfW * 2, frameH, 4);
      ctx.fill();
      ctx.stroke();

      const oy = topY + frameH / 2;
      drawArrow(ctx, cx, oy, cx, Math.min(h - 14, oy + 52), primary, 2.8);
      ctx.fillStyle = primary;
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('W=20N', cx + 7, Math.min(h - 10, oy + 44));

      ctx.fillStyle = fg;
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'right'; ctx.fillText('A', cx - halfW - 6, topY + 6);
      ctx.textAlign = 'left'; ctx.fillText('B', cx + halfW + 6, topY + 6);

      const rx = w * 0.60;
      const rw = w * 0.36;
      ctx.fillStyle = fg;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('লাইভ বিশ্লেষণ:', rx, 32);

      ctx.font = '12px monospace';
      ctx.fillStyle = muted;
      ctx.fillText(`α = ${alphaDeg.toFixed(1)}°`, rx, 56);
      ctx.fillText(`cos α = ${cosA.toFixed(3)}`, rx, 76);
      ctx.fillText('T = W/(2 cos α)', rx, 98);
      ctx.fillStyle = tCol;
      ctx.font = 'bold 13px monospace';
      ctx.fillText(`T = ${T.toFixed(2)} N`, rx, 122);

      const barY = 140;
      const barW = Math.max(70, rw - 8);
      ctx.fillStyle = frameBg;
      ctx.strokeStyle = border;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(rx, barY, barW, 18, 5); ctx.fill(); ctx.stroke();

      ctx.fillStyle = tCol;
      ctx.beginPath();
      ctx.roundRect(rx + 1, barY + 1, Math.max(4, (barW - 2) * Math.min(1, T / 35)), 16, 4);
      ctx.fill();

      ctx.fillStyle = muted;
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('ন্যূনতম: 10 N (W/2)', rx, 178);
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [x, isDark, hVert, cosA, alphaDeg, T]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)] text-xs sm:text-sm">
        <label className="flex items-center gap-2 text-[var(--muted)]">
          <span className="font-semibold text-[var(--fg)]">অর্ধ-সুতার দৈর্ঘ্য (x):</span>
          <input
            type="range"
            min="1.08"
            max="2.60"
            step="0.02"
            value={x}
            onChange={(e) => setX(Number(e.target.value))}
            className="w-28 sm:w-40 accent-[var(--primary)] cursor-pointer"
          />
          <span className="font-mono font-bold text-[var(--fg)]">{x.toFixed(2)} m</span>
        </label>
        <span
          className={`font-mono font-bold text-xs sm:text-sm ${
            T > 22 ? 'text-[var(--danger)]' : T > 15 ? 'text-[var(--warning)]' : 'text-[var(--success)]'
          }`}
        >
          সুতার টান T = {T.toFixed(2)} N
        </span>
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 225 }} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <span>ওজন <strong className="text-[var(--fg)]">W = 20 N</strong>, অর্ধ-প্রস্থ <strong className="text-[var(--fg)]">a = 1.0 m</strong></span>
        <span>
          {T > 22
            ? 'সতর্কতা! সুতা খুব ছোট ও টানটান → টান অনেক বেশি, ছিঁড়ে যাওয়ার ঝুঁকি!'
            : T > 15
            ? 'মাঝারি টান — সুতা আরেকটু লম্বা করলে টান আরও কমবে।'
            : 'লম্বা সুতা → কোণ α ছোট → টান কম (ছবি নিরাপদ!)'}
        </span>
      </div>
    </div>
  );
}
