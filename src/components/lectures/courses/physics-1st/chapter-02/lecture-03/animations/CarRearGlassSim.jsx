"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function CarRearGlassSim({ isDark }) {
  const [vc, setVc] = useState(18);
  const [glassDeg, setGlassDeg] = useState(30);
  const canvasRef = useRef(null);
  const phaseRef = useRef(0);

  const vr = 12;
  const rainRad = Math.atan2(vr, vc);
  const rainDeg = (rainRad * 180) / Math.PI;
  const isWet = rainDeg > glassDeg + 0.05;

  useEffect(() => {
    let rafId;
    const step = () => {
      phaseRef.current = (phaseRef.current + 0.025) % 1;
      const phase = phaseRef.current;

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
      const carBody = isDark ? '#334155' : '#cbd5e1';
      const carStroke = isDark ? '#94a3b8' : '#475569';
      const wetGlass = '#3b82f6';
      const dryGlass = '#10b981';
      const rainCol = '#0ea5e9';
      const rayCol = '#ef4444';

      const glassRad = (glassDeg * Math.PI) / 180;
      const roadY = h - 28;
      const roofY = roadY - 88;
      const beltY = roadY - 40;
      const glassDrop = beltY - roofY;
      const rearRun = glassDrop / Math.tan(glassRad);

      const roofBackX = Math.max(115, w * 0.45);
      const roofFrontX = roofBackX + Math.min(92, w * 0.24);
      const rearBotX = roofBackX - rearRun;
      const frontBotX = roofFrontX + 38;
      const hoodEndX = Math.min(w - 14, frontBotX + 32);
      const trunkEndX = Math.max(16, rearBotX - 22);

      ctx.strokeStyle = muted; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(12, roadY); ctx.lineTo(w - 12, roadY); ctx.stroke();

      ctx.fillStyle = carBody;
      ctx.strokeStyle = carStroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(trunkEndX, roadY - 12);
      ctx.lineTo(trunkEndX, beltY);
      ctx.lineTo(rearBotX, beltY);
      ctx.lineTo(roofBackX, roofY);
      ctx.lineTo(roofFrontX, roofY);
      ctx.lineTo(frontBotX, beltY);
      ctx.lineTo(hoodEndX, beltY);
      ctx.lineTo(hoodEndX, roadY - 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = isWet ? wetGlass : dryGlass;
      ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(roofBackX, roofY); ctx.lineTo(rearBotX, beltY); ctx.stroke();

      [trunkEndX + 30, hoodEndX - 30].forEach((wx) => {
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(wx, roadY - 10, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = carBody;
        ctx.beginPath(); ctx.arc(wx, roadY - 10, 5, 0, Math.PI * 2); ctx.fill();
      });

      ctx.save();
      ctx.strokeStyle = muted; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(roofBackX, roofY); ctx.lineTo(roofBackX - 105, roofY); ctx.stroke();
      ctx.restore();

      const rayLen = 122;
      const rx = roofBackX - rayLen * Math.cos(rainRad);
      const ry = roofY + rayLen * Math.sin(rainRad);
      ctx.save();
      ctx.strokeStyle = rayCol; ctx.setLineDash([5, 3]); ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(roofBackX, roofY); ctx.lineTo(rx, ry); ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = rainCol; ctx.lineWidth = 1.8;
      const dxR = -Math.cos(rainRad);
      const dyR = Math.sin(rainRad);
      for (let i = -3; i <= 5; i++) {
        const startX = roofBackX + i * 32 + 24;
        const dist = (phase * 140 + ((i + 10) * 37) % 140);
        const x1 = startX + dxR * dist;
        const y1 = 8 + dyR * dist;
        const x2 = x1 + dxR * 14;
        const y2 = y1 + dyR * 14;
        if (y2 < roadY - 6 && x1 > 10 && x1 < w - 10) {
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
      }

      ctx.strokeStyle = isWet ? wetGlass : dryGlass; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(roofBackX, roofY, 32, Math.PI - glassRad, Math.PI); ctx.stroke();
      ctx.strokeStyle = rayCol; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(roofBackX, roofY, 48, Math.PI - rainRad, Math.PI); ctx.stroke();

      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = fg; ctx.textAlign = 'center';
      ctx.fillText(`গাড়ি → ${vc} m/s`, (roofBackX + roofFrontX) / 2, beltY + 18);

      ctx.fillStyle = isWet ? wetGlass : dryGlass; ctx.textAlign = 'right';
      ctx.fillText(`গ্লাস θ′=${glassDeg}°`, Math.max(92, rearBotX + 16), beltY + 18);

      ctx.fillStyle = rayCol; ctx.textAlign = 'right';
      ctx.fillText(`বৃষ্টি θ=${rainDeg.toFixed(1)}°`, Math.max(105, rx + 24), Math.min(roadY - 8, ry - 6));

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [vc, glassDeg, isDark, rainRad, rainDeg, isWet]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)] text-xs sm:text-sm">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1.5 text-[var(--muted)]">
            <span>গাড়ির বেগ vc:</span>
            <input type="range" min="6" max="30" step="1" value={vc} onChange={(e) => setVc(Number(e.target.value))} className="w-20 sm:w-24 accent-[var(--primary)] cursor-pointer" />
            <span className="font-mono font-bold text-[var(--fg)]">{vc} m/s</span>
          </label>
          <label className="flex items-center gap-1.5 text-[var(--muted)]">
            <span>গ্লাসের কোণ θ′:</span>
            <input type="range" min="20" max="60" step="5" value={glassDeg} onChange={(e) => setGlassDeg(Number(e.target.value))} className="w-20 sm:w-24 accent-[var(--primary)] cursor-pointer" />
            <span className="font-mono font-bold text-[var(--fg)]">{glassDeg}°</span>
          </label>
        </div>
        <span className={`font-bold text-xs sm:text-sm ${isWet ? 'text-[var(--primary)]' : 'text-[var(--success)]'}`}>
          {isWet ? 'হ্যাঁ, পেছনের গ্লাস ভিজবে!' : 'না, পেছনের গ্লাস শুকনো থাকবে!'}
        </span>
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 215 }} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--muted)]">
        <span>বৃষ্টি খাড়া: vr = 12 m/s</span>
        <span>
          {isWet
            ? `বৃষ্টির কোণ θ = ${rainDeg.toFixed(1)}° > গ্লাসের কোণ θ′ = ${glassDeg}° → ভিজবে!`
            : `বৃষ্টির কোণ θ = ${rainDeg.toFixed(1)}° ≤ গ্লাসের কোণ θ′ = ${glassDeg}° → ভিজবে না!`}
        </span>
      </div>
    </div>
  );
}
