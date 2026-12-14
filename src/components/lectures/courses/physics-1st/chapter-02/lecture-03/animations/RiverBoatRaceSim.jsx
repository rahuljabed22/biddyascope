"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawBoat(ctx, x, y, headingRad, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(headingRad);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(11, 0);
  ctx.quadraticCurveTo(2, -6, -9, -5);
  ctx.lineTo(-9, 5);
  ctx.quadraticCurveTo(2, 6, 11, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();
}

export default function RiverBoatRaceSim({ isDark }) {
  const [displayTime, setDisplayTime] = useState(0);
  const canvasRef = useRef(null);
  const simRef = useRef({ simTime: 0, waveOff: 0 });

  const tMinBoat = 6.0;
  const tPathBoat = 7.5;

  useEffect(() => {
    let rafId;
    let tick = 0;
    const step = () => {
      const s = simRef.current;
      s.waveOff = (s.waveOff + 1.1) % 44;
      s.simTime += 0.032;
      if (s.simTime >= tPathBoat + 1.2) s.simTime = 0;
      tick++;
      if (tick % 5 === 0) setDisplayTime(Math.min(s.simTime, tPathBoat));

      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = 220;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const fg = isDark ? '#f1f5f9' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#475569';
      const water = isDark ? 'rgba(14,165,233,0.16)' : 'rgba(14,165,233,0.12)';
      const bank = isDark ? '#334155' : '#d6d3d1';
      const wave = isDark ? 'rgba(56,189,248,0.30)' : 'rgba(14,165,233,0.35)';
      const blue = '#3b82f6';
      const green = '#10b981';

      const bankH = 28;
      const riverTop = bankH;
      const riverBot = h - bankH;
      const riverH = riverBot - riverTop;

      ctx.fillStyle = bank;
      ctx.fillRect(0, 0, w, bankH);
      ctx.fillRect(0, riverBot, w, bankH);
      ctx.fillStyle = water;
      ctx.fillRect(0, riverTop, w, riverH);

      ctx.strokeStyle = wave;
      ctx.lineWidth = 1.4;
      for (let ry = riverTop + 26; ry < riverBot - 14; ry += 32) {
        for (let rx = -44 + s.waveOff; rx < w + 20; rx += 44) {
          ctx.beginPath();
          ctx.moveTo(rx, ry); ctx.lineTo(rx + 14, ry);
          ctx.lineTo(rx + 10, ry - 3); ctx.moveTo(rx + 14, ry); ctx.lineTo(rx + 10, ry + 3);
          ctx.stroke();
        }
      }

      ctx.fillStyle = muted;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('স্রোত u = 3 km/h →', 10, riverTop + 18);

      const startX = w * 0.34;
      const driftPx = Math.min(w * 0.44, riverH * 0.6);

      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = blue;
      ctx.beginPath(); ctx.moveTo(startX, riverBot); ctx.lineTo(startX, riverTop); ctx.stroke();
      ctx.strokeStyle = green;
      ctx.beginPath(); ctx.moveTo(startX, riverBot); ctx.lineTo(startX + driftPx, riverTop); ctx.stroke();
      ctx.restore();

      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = fg; ctx.textAlign = 'center';
      ctx.fillText('ঘাট A (শুরু)', startX, h - 10);
      ctx.fillStyle = blue;
      ctx.fillText('B (সোজাসুজি)', startX, 18);
      ctx.fillStyle = green;
      ctx.fillText('C (300 m ডানে)', Math.min(w - 58, startX + driftPx), 18);

      const fBlue = Math.min(1, s.simTime / tPathBoat);
      const bx = startX;
      const by = riverBot - fBlue * riverH;
      drawBoat(ctx, bx, by, (-126.9 * Math.PI) / 180, blue);

      const fGreen = Math.min(1, s.simTime / tMinBoat);
      const gx = startX + fGreen * driftPx;
      const gy = riverBot - fGreen * riverH;
      drawBoat(ctx, gx, gy, -Math.PI / 2, green);

      if (s.simTime >= tMinBoat) {
        ctx.fillStyle = green; ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.textAlign = gx > w - 95 ? 'right' : 'left';
        ctx.fillText('পৌঁছে গেছে! (6.0m)', gx > w - 95 ? gx - 12 : gx + 12, riverTop + 20);
      }
      if (s.simTime >= tPathBoat) {
        ctx.fillStyle = blue; ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('পৌঁছেছে (7.5m)', bx - 12, riverTop + 20);
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <button
          type="button"
          onClick={() => {
            simRef.current.simTime = 0;
            setDisplayTime(0);
          }}
          className="min-h-[38px] px-3 rounded-lg text-xs font-bold bg-[var(--primary)] text-[var(--primary-fg)] cursor-pointer"
        >
          নৌকা ছাড়ো / পুনরায় দেখো
        </button>
        <span className="font-mono text-xs sm:text-sm font-bold text-[var(--fg)]">
          সময় t = {displayTime.toFixed(1)} min
        </span>
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 220 }} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <span><strong className="text-[var(--primary)]">নীল (ন্যূনতম পথ):</strong> 126.9° কোণে, সোজা B-তে (7.5 min)</span>
        <span><strong className="text-[var(--success)]">সবুজ (ন্যূনতম সময়):</strong> 90° কোণে, C-তে ভেসে আগে পৌঁছায় (6.0 min!)</span>
      </div>
    </div>
  );
}
