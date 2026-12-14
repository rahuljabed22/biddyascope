"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.6, dashed = false) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 3) return;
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
  ctx.lineTo(x2 - h * Math.cos(a - 0.4), y2 - h * Math.sin(a - 0.4));
  ctx.lineTo(x2 - h * Math.cos(a + 0.4), y2 - h * Math.sin(a + 0.4));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function TorqueWrenchSim({ isDark }) {
  const [rVal, setRVal] = useState(0.8);
  const [thDeg, setThDeg] = useState(90);
  const canvasRef = useRef(null);
  const spinRef = useRef(0);

  const F = 10;
  const tau = rVal * F * Math.sin((thDeg * Math.PI) / 180);

  useEffect(() => {
    let rafId;
    const render = () => {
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
      const wrench = isDark ? '#334155' : '#cbd5e1';
      const wrenchStroke = isDark ? '#94a3b8' : '#64748b';
      const rColor = '#3b82f6';
      const fColor = '#ef4444';
      const fPerp = '#10b981';
      const tauColor = '#a855f7';

      const rad = (thDeg * Math.PI) / 180;
      const curTau = rVal * F * Math.sin(rad);
      spinRef.current -= curTau * 0.008;

      const ox = Math.max(62, w * 0.22);
      const oy = h * 0.62;
      const maxArm = Math.min(w * 0.54, 220);
      const armLen = rVal * maxArm;
      const wobble = curTau > 0.05 ? Math.sin(spinRef.current * 2.2) * 0.04 * (curTau / 10) : 0;

      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(wobble);

      ctx.fillStyle = wrench;
      ctx.strokeStyle = wrenchStroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-10, -10, maxArm + 20, 20, 10);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 21, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.rotate(spinRef.current);
      ctx.fillStyle = tauColor;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const x = 11 * Math.cos(a);
        const y = 11 * Math.sin(a);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, curTau > 0.05 ? 3.5 : 2, 0, Math.PI * 2);
      ctx.fill();

      drawArrow(ctx, 0, 18, armLen, 18, rColor, 2.5);
      ctx.fillStyle = rColor;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`r⃗ = ${rVal.toFixed(1)} m`, armLen / 2, 35);

      const fLen = 64;
      const fdx = fLen * Math.cos(rad);
      const fdy = -fLen * Math.sin(rad);

      ctx.save();
      ctx.strokeStyle = muted;
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(armLen, 0);
      ctx.lineTo(armLen + 36, 0);
      ctx.stroke();
      ctx.restore();

      if (thDeg > 4) {
        ctx.strokeStyle = muted;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(armLen, 0, 20, -rad, 0);
        ctx.stroke();
        ctx.fillStyle = muted;
        ctx.font = '12px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`${thDeg}°`, armLen + 24 * Math.cos(rad / 2), -24 * Math.sin(rad / 2) + 4);
      }

      if (Math.abs(fdy) > 4) {
        drawArrow(ctx, armLen, 0, armLen, fdy, fPerp, 2.2, true);
        ctx.fillStyle = fPerp;
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('F sinθ', armLen - 7, fdy * 0.55);
      }

      drawArrow(ctx, armLen, 0, armLen + fdx, fdy, fColor, 3);
      ctx.fillStyle = fColor;
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('F⃗ = 10 N', armLen + fdx, fdy - 9);

      if (curTau > 0.05) {
        ctx.strokeStyle = tauColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 30, -0.4, -2.2, true);
        ctx.stroke();
      }
      ctx.restore();

      ctx.fillStyle = tauColor;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(curTau > 0.05 ? 'ঘূর্ণন অক্ষ (τ⃗ ⊙)' : 'ঘূর্ণন নেই (τ = 0)', ox, oy - 42);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [rVal, thDeg, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)] text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1.5 text-[var(--muted)]">
            <span>দূরত্ব r:</span>
            <input
              type="range"
              min="0.2"
              max="1.0"
              step="0.1"
              value={rVal}
              onChange={(e) => setRVal(Number(e.target.value))}
              className="w-24 accent-[var(--primary)] cursor-pointer"
            />
            <span className="font-mono font-bold text-[var(--fg)]">{rVal.toFixed(1)} m</span>
          </label>
          <label className="flex items-center gap-1.5 text-[var(--muted)]">
            <span>কোণ θ:</span>
            <input
              type="range"
              min="0"
              max="180"
              step="5"
              value={thDeg}
              onChange={(e) => setThDeg(Number(e.target.value))}
              className="w-24 accent-[var(--primary)] cursor-pointer"
            />
            <span className="font-mono font-bold text-[var(--fg)]">{thDeg}°</span>
          </label>
        </div>
        <span className={`font-mono font-bold text-xs sm:text-sm ${tau < 0.01 ? 'text-[var(--danger)]' : 'text-[var(--success)]'}`}>
          τ = {tau.toFixed(2)} N·m {tau < 0.01 ? '(ঘুরবে না!)' : thDeg === 90 ? '(সর্বোচ্চ!)' : ''}
        </span>
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 215 }} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <span>প্রযুক্ত বল স্থির: <strong className="text-[var(--fg)]">F = 10 N</strong></span>
        <span>
          {tau < 0.01
            ? 'বলটি রেঞ্চের অক্ষ বরাবর → কোনো ঘূর্ণন (টর্ক = 0) সৃষ্টি হবে না!'
            : 'ডানহাতি নিয়ম: ঘড়ির কাঁটার বিপরীতে ঘূর্ণন → টর্ক তলের লম্বভাবে ওপরে (⊙)'}
        </span>
      </div>
    </div>
  );
}
