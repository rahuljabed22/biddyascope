"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.4) {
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
  const h = 8;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - h * Math.cos(a - 0.4), y2 - h * Math.sin(a - 0.4));
  ctx.lineTo(x2 - h * Math.cos(a + 0.4), y2 - h * Math.sin(a + 0.4));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function RainUmbrellaSim({ isDark }) {
  const [um, setUm] = useState(4.0);
  const [vw, setVw] = useState(0.0);
  const canvasRef = useRef(null);
  const dropsRef = useRef(
    Array.from({ length: 40 }, () => ({ x: Math.random(), y: Math.random() }))
  );

  const vr = 6.0;
  const vxRel = vw - um;
  const relMag = Math.hypot(vxRel, vr);
  const thetaRad = Math.atan2(-vxRel, vr);
  const thetaDeg = (thetaRad * 180) / Math.PI;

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

      const fg = isDark ? '#f1f5f9' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#475569';
      const border = isDark ? '#334155' : '#cbd5e1';
      const rainCol = isDark ? 'rgba(56,189,248,0.65)' : 'rgba(14,165,233,0.65)';
      const umbCol = '#ef4444';
      const vrCol = '#3b82f6';
      const vmCol = '#f59e0b';
      const relCol = '#10b981';

      const splitX = w * 0.56;

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, splitX, h);
      ctx.clip();

      const speedScale = 0.0042;
      ctx.strokeStyle = rainCol;
      ctx.lineWidth = 1.6;
      const nx = vxRel / relMag;
      const ny = vr / relMag;
      dropsRef.current.forEach((d) => {
        d.x += vxRel * speedScale;
        d.y += vr * speedScale * 1.4;
        if (d.y > 1) {
          d.y = 0;
          d.x = Math.random();
        }
        if (d.x < 0) d.x += 1;
        if (d.x > 1) d.x -= 1;
        const sx = d.x * splitX;
        const sy = d.y * h;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + nx * 14, sy + ny * 14);
        ctx.stroke();
      });

      const gY = h - 22;
      ctx.strokeStyle = border; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(10, gY); ctx.lineTo(splitX - 10, gY); ctx.stroke();

      const px = splitX * 0.48;
      ctx.strokeStyle = fg; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(px, gY - 52, 8, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(px, gY - 44); ctx.lineTo(px, gY - 20);
      ctx.moveTo(px, gY - 20); ctx.lineTo(px - 10, gY);
      ctx.moveTo(px, gY - 20); ctx.lineTo(px + 10, gY);
      ctx.stroke();

      const hx = px + 6;
      const hy = gY - 38;
      ctx.save();
      ctx.strokeStyle = muted; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx, hy - 66); ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(thetaRad);
      ctx.strokeStyle = fg; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -45); ctx.stroke();
      ctx.fillStyle = umbCol;
      ctx.beginPath(); ctx.arc(0, -41, 25, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.restore();

      if (um > 0.1) {
        drawArrow(ctx, px - 18, gY + 11, px + 26, gY + 11, vmCol, 2.2);
        ctx.fillStyle = vmCol; ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('ব্যক্তি →', px + 30, gY + 15);
      } else {
        ctx.fillStyle = muted; ctx.font = '12px "Noto Sans Bengali", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('ব্যক্তি স্থির (u = 0)', px, gY + 15);
      }
      ctx.restore();

      ctx.strokeStyle = border; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(splitX, 10); ctx.lineTo(splitX, h - 10); ctx.stroke();

      const ox = splitX + (w - splitX) * 0.56;
      const oy = 44;
      const sc = Math.min((w - splitX) * 0.048, 12.5);

      ctx.fillStyle = fg; ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('ভেক্টর চিত্র', splitX + (w - splitX) / 2, 20);

      drawArrow(ctx, ox, oy, ox, oy + vr * sc, vrCol, 2.6);
      if (Math.abs(vxRel) > 0.1) {
        drawArrow(ctx, ox, oy, ox + vxRel * sc, oy, vmCol, 2.4);
      }
      drawArrow(ctx, ox, oy, ox + vxRel * sc, oy + vr * sc, relCol, 3.2);

      ctx.font = 'bold 12px sans-serif';
      ctx.fillStyle = vrCol; ctx.textAlign = 'left';
      ctx.fillText('v⃗', ox + 6, oy + vr * sc * 0.55);
      if (Math.abs(vxRel) > 0.4) {
        ctx.fillStyle = vmCol; ctx.textAlign = 'center';
        ctx.fillText('v⃗w−u⃗', ox + (vxRel * sc) / 2, oy - 8);
      }
      ctx.fillStyle = relCol; ctx.textAlign = vxRel <= 0 ? 'right' : 'left';
      ctx.fillText(`w=${relMag.toFixed(1)}`, ox + vxRel * sc + (vxRel <= 0 ? -5 : 5), oy + vr * sc + 14);

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [um, vw, isDark, vxRel, relMag, thetaRad]);

  const absTh = Math.abs(thetaDeg).toFixed(1);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)] text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1.5 text-[var(--muted)]">
            <span>ব্যক্তির বেগ u:</span>
            <input type="range" min="0" max="10" step="0.5" value={um} onChange={(e) => setUm(Number(e.target.value))} className="w-20 sm:w-24 accent-[var(--primary)] cursor-pointer" />
            <span className="font-mono font-bold text-[var(--fg)]">{um.toFixed(1)}</span>
          </label>
          <label className="flex items-center gap-1.5 text-[var(--muted)]">
            <span>বাতাস vw:</span>
            <input type="range" min="-4" max="6" step="0.5" value={vw} onChange={(e) => setVw(Number(e.target.value))} className="w-20 sm:w-24 accent-[var(--primary)] cursor-pointer" />
            <span className="font-mono font-bold text-[var(--fg)]">{vw > 0 ? `+${vw.toFixed(1)}` : vw.toFixed(1)}</span>
          </label>
        </div>
        <span className="font-mono font-bold text-xs sm:text-sm text-[var(--primary)]">
          ছাতার কোণ θ = {absTh}°
        </span>
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 215 }} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <span>বৃষ্টির খাড়া বেগ: <strong className="text-[var(--fg)]">v = 6 m/s</strong></span>
        <span>
          {Math.abs(vxRel) < 0.05
            ? 'বাতাস ও ব্যক্তির বেগ সমান → বৃষ্টি একদম খাড়া (0°) পড়ছে!'
            : thetaDeg > 0
            ? `উল্লম্বের সাথে সামনের দিকে ${absTh}° কোণে ছাতা ধরতে হবে (লব্ধি বেগ ${relMag.toFixed(2)} m/s)।`
            : `পেছন থেকে প্রবল বাতাস → উল্লম্বের সাথে পেছনের দিকে ${absTh}° কোণে ছাতা ধরতে হবে!`}
        </span>
      </div>
    </div>
  );
}
