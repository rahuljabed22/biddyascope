"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 3) {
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
  const h = 10;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - h * Math.cos(a - 0.36), y2 - h * Math.sin(a - 0.36));
  ctx.lineTo(x2 - h * Math.cos(a + 0.36), y2 - h * Math.sin(a + 0.36));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function SpecialCasesSim({ isDark }) {
  const [alphaDeg, setAlphaDeg] = useState(120);
  const [isEqual, setIsEqual] = useState(true);
  const canvasRef = useRef(null);

  const P = isEqual ? 5 : 6;
  const Q = isEqual ? 5 : 4;
  const rad = (alphaDeg * Math.PI) / 180;
  const qx = Q * Math.cos(rad);
  const qy = Q * Math.sin(rad);
  const R = Math.sqrt(Math.max(0, P * P + Q * Q + 2 * P * Q * Math.cos(rad)));
  const Rmax = P + Q;
  const Rmin = Math.abs(P - Q);
  const thetaDeg = R < 0.001 ? 0 : (Math.atan2(qy, P + qx) * 180) / Math.PI;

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
      const border = isDark ? '#334155' : '#cbd5e1';
      const fill = isDark ? 'rgba(59,130,246,0.12)' : 'rgba(59,130,246,0.08)';
      const pCol = '#3b82f6';
      const qCol = '#f59e0b';
      const rCol = '#10b981';
      const errCol = '#ef4444';

      const drawW = w * 0.66;
      const minX = Math.min(0, qx);
      const maxX = Math.max(P, P + qx);
      const spanX = Math.max(6, maxX - minX);
      const spanY = Math.max(4, qy);
      const scale = Math.min((drawW - 55) / spanX, (h - 70) / spanY, 24);

      const ox = (drawW - spanX * scale) / 2 - minX * scale + 8;
      const oy = alphaDeg === 0 || alphaDeg === 180 ? h * 0.56 : h - 38;

      if (alphaDeg === 0) {
        drawArrow(ctx, ox, oy - 16, ox + P * scale, oy - 16, pCol, 3);
        drawArrow(ctx, ox, oy - 2, ox + Q * scale, oy - 2, qCol, 3);
        drawArrow(ctx, ox, oy + 16, ox + R * scale, oy + 16, rCol, 3.6);
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = pCol; ctx.fillText(`P=${P}`, ox + (P * scale) / 2, oy - 24);
        ctx.fillStyle = qCol; ctx.fillText(`Q=${Q}`, ox + (Q * scale) / 2, oy - 10);
        ctx.fillStyle = rCol; ctx.fillText(`Rmax=${R}`, ox + (R * scale) / 2, oy + 34);
      } else if (alphaDeg === 180) {
        const midX = drawW * 0.52;
        drawArrow(ctx, midX, oy - 14, midX + P * scale * 0.72, oy - 14, pCol, 3);
        drawArrow(ctx, midX, oy + 4, midX - Q * scale * 0.72, oy + 4, qCol, 3);
        if (R > 0.01) {
          drawArrow(ctx, midX, oy + 24, midX + R * scale * 0.72, oy + 24, rCol, 3.6);
          ctx.fillStyle = rCol; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(`Rmin=${R}`, midX + R * scale * 0.4, oy + 42);
        } else {
          ctx.fillStyle = errCol;
          ctx.beginPath(); ctx.arc(midX, oy + 24, 6, 0, Math.PI * 2); ctx.fill();
          ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('Rmin = 0 (শূন্য ভেক্টর!)', midX, oy + 44);
        }
        ctx.font = 'bold 12px sans-serif';
        ctx.fillStyle = pCol; ctx.textAlign = 'center'; ctx.fillText(`P=${P}`, midX + P * scale * 0.36, oy - 24);
        ctx.fillStyle = qCol; ctx.fillText(`Q=${Q}`, midX - Q * scale * 0.36, oy - 4);
      } else {
        const O = { x: ox, y: oy };
        const A = { x: ox + P * scale, y: oy };
        const B = { x: ox + qx * scale, y: oy - qy * scale };
        const C = { x: ox + (P + qx) * scale, y: oy - qy * scale };

        ctx.fillStyle = fill;
        ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(A.x, A.y); ctx.lineTo(C.x, C.y); ctx.lineTo(B.x, B.y); ctx.closePath(); ctx.fill();

        ctx.save();
        ctx.strokeStyle = muted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(C.x, C.y); ctx.lineTo(B.x, B.y); ctx.stroke();
        ctx.restore();

        if (alphaDeg === 90) {
          ctx.strokeStyle = muted; ctx.lineWidth = 1.3;
          ctx.strokeRect(O.x, O.y - 11, 11, 11);
        }

        drawArrow(ctx, O.x, O.y, A.x, A.y, pCol, 3);
        drawArrow(ctx, O.x, O.y, B.x, B.y, qCol, 3);
        drawArrow(ctx, O.x, O.y, C.x, C.y, rCol, 3.6);

        ctx.font = 'bold 12px sans-serif';
        ctx.fillStyle = pCol; ctx.textAlign = 'center'; ctx.fillText(`P=${P}`, (O.x + A.x) / 2, O.y + 18);
        ctx.fillStyle = qCol; ctx.textAlign = 'right'; ctx.fillText(`Q=${Q}`, (O.x + B.x) / 2 - 7, (O.y + B.y) / 2);
        ctx.fillStyle = rCol; ctx.textAlign = 'left'; ctx.fillText(`R=${R.toFixed(1)}`, (O.x + C.x) / 2 + 7, (O.y + C.y) / 2 - 4);
      }

      const gx = w * 0.70;
      const gw = w * 0.27;
      ctx.strokeStyle = border; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(gx - 8, 12); ctx.lineTo(gx - 8, h - 12); ctx.stroke();

      ctx.fillStyle = fg; ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('লব্ধির সীমা:', gx, 28);
      ctx.font = '12px monospace'; ctx.fillStyle = muted;
      ctx.fillText(`Rmax = ${Rmax}`, gx, 50);
      ctx.fillText(`Rmin = ${Rmin}`, gx, 70);
      ctx.fillStyle = R < 0.01 ? errCol : rCol; ctx.font = 'bold 13px monospace';
      ctx.fillText(`R = ${R.toFixed(2)}`, gx, 96);
      ctx.fillStyle = muted; ctx.font = '12px monospace';
      ctx.fillText(`θ = ${thetaDeg.toFixed(1)}°`, gx, 116);

      const barY = 134;
      const barW = Math.max(52, gw - 6);
      ctx.strokeStyle = border; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(gx, barY, barW, 14, 4); ctx.stroke();
      const frac = Rmax > Rmin ? (R - Rmin) / (Rmax - Rmin) : 0;
      ctx.fillStyle = R < 0.01 ? errCol : rCol;
      ctx.beginPath(); ctx.roundRect(gx + 1, barY + 1, Math.max(4, (barW - 2) * frac), 12, 3); ctx.fill();

      ctx.fillStyle = muted; ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillText(isEqual ? 'কোণের সমদ্বিখণ্ডক' : 'বড় বলের কাছে', gx, 170);
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [alphaDeg, isEqual, isDark, P, Q, qx, qy, R, Rmax, Rmin, thetaDeg]);

  const shape =
    alphaDeg === 0 || alphaDeg === 180
      ? 'একই সরলরেখা'
      : alphaDeg === 90
      ? isEqual ? 'বর্গক্ষেত্র' : 'আয়তক্ষেত্র'
      : isEqual ? 'রম্বস' : 'সামান্তরিক';

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap items-center gap-1">
          {[0, 30, 45, 60, 90, 120, 180].map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAlphaDeg(a)}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                alphaDeg === a
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {a}°
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsEqual(true)}
            className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              isEqual
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            P = Q (5, 5)
          </button>
          <button
            type="button"
            onClick={() => setIsEqual(false)}
            className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              !isEqual
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            P ≠ Q (6, 4)
          </button>
        </div>
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 215 }} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[var(--fg)]">জ্যামিতিক আকার: {shape}</span>
        <span className={`font-mono font-bold ${R < 0.01 ? 'text-[var(--danger)]' : 'text-[var(--success)]'}`}>
          R = {R.toFixed(2)}, θ = {thetaDeg.toFixed(1)}°
        </span>
      </div>
    </div>
  );
}
