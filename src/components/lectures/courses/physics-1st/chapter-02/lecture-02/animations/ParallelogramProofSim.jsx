"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.8, dashed = false) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 4) return;
  const ang = Math.atan2(dy, dx);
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
  ctx.lineTo(x2 - h * Math.cos(ang - 0.36), y2 - h * Math.sin(ang - 0.36));
  ctx.lineTo(x2 - h * Math.cos(ang + 0.36), y2 - h * Math.sin(ang + 0.36));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function ParallelogramProofSim({ isDark }) {
  const [P, setP] = useState(5);
  const [Q, setQ] = useState(4);
  const [alphaDeg, setAlphaDeg] = useState(60);
  const canvasRef = useRef(null);

  const rad = (alphaDeg * Math.PI) / 180;
  const qCos = Q * Math.cos(rad);
  const qSin = Q * Math.sin(rad);
  const R = Math.sqrt(P * P + Q * Q + 2 * P * Q * Math.cos(rad));
  const thetaRad = Math.atan2(qSin, P + qCos);
  const thetaDeg = (thetaRad * 180) / Math.PI;

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = 230;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const fg = isDark ? '#f1f5f9' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#475569';
      const triFill = isDark ? 'rgba(245,158,11,0.18)' : 'rgba(245,158,11,0.15)';
      const paraFill = isDark ? 'rgba(59,130,246,0.10)' : 'rgba(59,130,246,0.06)';
      const pCol = '#3b82f6';
      const qCol = '#f59e0b';
      const rCol = '#10b981';
      const perpCol = '#a855f7';

      const minX = Math.min(0, qCos);
      const maxX = Math.max(P, P + qCos);
      const spanX = Math.max(6, maxX - minX);
      const spanY = Math.max(3.5, qSin);
      const scale = Math.min((w - 105) / spanX, (h - 75) / spanY, 34);

      const ox = (w - spanX * scale) / 2 - minX * scale;
      const oy = h - 42;

      const O = { x: ox, y: oy };
      const A = { x: ox + P * scale, y: oy };
      const B = { x: ox + qCos * scale, y: oy - qSin * scale };
      const C = { x: ox + (P + qCos) * scale, y: oy - qSin * scale };
      const D = { x: C.x, y: oy };

      ctx.fillStyle = paraFill;
      ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(A.x, A.y); ctx.lineTo(C.x, C.y); ctx.lineTo(B.x, B.y); ctx.closePath(); ctx.fill();

      ctx.fillStyle = triFill;
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(D.x, D.y); ctx.lineTo(C.x, C.y); ctx.closePath(); ctx.fill();

      ctx.save();
      ctx.strokeStyle = muted; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = perpCol; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(D.x, D.y); ctx.lineTo(C.x, C.y); ctx.stroke();
      ctx.restore();

      const sq = 9;
      const dirX = A.x <= D.x ? -1 : 1;
      ctx.strokeStyle = perpCol; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(D.x + dirX * sq, D.y); ctx.lineTo(D.x + dirX * sq, D.y - sq); ctx.lineTo(D.x, D.y - sq); ctx.stroke();

      ctx.strokeStyle = qCol; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(O.x, O.y, 26, -rad, 0); ctx.stroke();
      ctx.strokeStyle = rCol; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(O.x, O.y, 17, -thetaRad, 0); ctx.stroke();

      if (alphaDeg <= 90) {
        ctx.strokeStyle = qCol; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(A.x, A.y, 18, -rad, 0); ctx.stroke();
        ctx.fillStyle = qCol; ctx.font = '12px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('α', A.x + 20 * Math.cos(rad / 2), A.y - 20 * Math.sin(rad / 2) + 4);
      }

      drawArrow(ctx, O.x, O.y, A.x, A.y, pCol, 3.2);
      drawArrow(ctx, O.x, O.y, B.x, B.y, qCol, 3.0);
      drawArrow(ctx, A.x, A.y, C.x, C.y, qCol, 2.2, true);
      drawArrow(ctx, O.x, O.y, C.x, C.y, rCol, 3.6);

      ctx.font = 'bold 12px sans-serif';
      ctx.fillStyle = fg;
      ctx.textAlign = 'right'; ctx.fillText('O', O.x - 7, O.y + 14);
      ctx.textAlign = 'center'; ctx.fillText('A', A.x, A.y + 16);
      ctx.textAlign = 'right'; ctx.fillText('B', B.x - 7, B.y - 4);
      ctx.textAlign = 'left'; ctx.fillText('C', C.x + 7, C.y - 4);
      ctx.textAlign = 'center'; ctx.fillStyle = perpCol; ctx.fillText('D', D.x, D.y + 16);

      ctx.fillStyle = pCol; ctx.textAlign = 'center';
      ctx.fillText(`P=${P}`, (O.x + A.x) / 2, O.y + 18);
      ctx.fillStyle = qCol; ctx.textAlign = 'right';
      ctx.fillText(`Q=${Q}`, (O.x + B.x) / 2 - 8, (O.y + B.y) / 2);
      ctx.fillStyle = rCol; ctx.textAlign = 'center';
      ctx.fillText(`R=${R.toFixed(2)}`, (O.x + C.x) / 2 - 12, (O.y + C.y) / 2 - 8);
      ctx.fillStyle = perpCol; ctx.textAlign = 'left';
      ctx.fillText('Q sinα', D.x + 6, (C.y + D.y) / 2 + 4);
      if (Math.abs(D.x - A.x) > 34) {
        ctx.textAlign = 'center';
        ctx.fillText('Q cosα', (A.x + D.x) / 2, D.y + 30);
      }

      ctx.fillStyle = qCol; ctx.font = '12px sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('α', O.x + 30 * Math.cos(rad * 0.72), O.y - 30 * Math.sin(rad * 0.72) + 4);
      ctx.fillStyle = rCol;
      ctx.fillText('θ', O.x + 21 * Math.cos(thetaRad * 0.5), O.y - 21 * Math.sin(thetaRad * 0.5) + 4);
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [P, Q, alphaDeg, isDark, rad, qCos, qSin, R, thetaRad]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)] text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1 text-[var(--muted)]">
            <span>P:</span>
            <input type="range" min="3" max="7" step="1" value={P} onChange={(e) => setP(Number(e.target.value))} className="w-16 accent-[var(--primary)] cursor-pointer" />
            <span className="font-mono font-bold text-[var(--fg)]">{P}</span>
          </label>
          <label className="flex items-center gap-1 text-[var(--muted)]">
            <span>Q:</span>
            <input type="range" min="2" max="6" step="1" value={Q} onChange={(e) => setQ(Number(e.target.value))} className="w-16 accent-[var(--primary)] cursor-pointer" />
            <span className="font-mono font-bold text-[var(--fg)]">{Q}</span>
          </label>
          <label className="flex items-center gap-1 text-[var(--muted)]">
            <span>কোণ α:</span>
            <input type="range" min="25" max="135" step="5" value={alphaDeg} onChange={(e) => setAlphaDeg(Number(e.target.value))} className="w-20 accent-[var(--primary)] cursor-pointer" />
            <span className="font-mono font-bold text-[var(--fg)]">{alphaDeg}°</span>
          </label>
        </div>
        <span className="font-mono font-bold text-xs sm:text-sm text-[var(--success)]">
          R = {R.toFixed(2)}, θ = {thetaDeg.toFixed(1)}°
        </span>
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 230 }} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-[var(--muted)]">
        <div className="px-2.5 py-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
          AD = Q cosα = {qCos.toFixed(2)} | CD = Q sinα = {qSin.toFixed(2)}
        </div>
        <div className="px-2.5 py-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)]">
          OD = OA + AD = P + Q cosα = {(P + qCos).toFixed(2)}
        </div>
      </div>
    </div>
  );
}
