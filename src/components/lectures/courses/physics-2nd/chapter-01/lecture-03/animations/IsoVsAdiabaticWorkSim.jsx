"use client";

import React, { useEffect, useRef, useState } from 'react';

const R = 8.314;
const T1 = 300;

export default function IsoVsAdiabaticWorkSim({ isDark }) {
  const canvasRef = useRef(null);
  const [ratio, setRatio] = useState(2.5);
  const [gamma, setGamma] = useState(1.4);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const compact = w < 410;
      const dark = isDark;
      const fg = dark ? '#f8fafc' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const primary = dark ? '#3b82f6' : '#2563eb';

      ctx.clearRect(0, 0, w, h);

      const gx = 40;
      const gy = 22;
      const gw = w - 60;
      const gh = h - 56;
      const gBot = gy + gh;

      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gBot);
      ctx.lineTo(gx + gw, gBot);
      ctx.stroke();

      ctx.fillStyle = fg;
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('P', gx - 12, gy + 8);
      ctx.fillText('V', gx + gw + 8, gBot + 4);

      const mapX = (v) => gx + ((v - 0.2) / 3.5) * gw;
      const mapY = (p) => gBot - (Math.min(4.2, p) / 4.2) * gh;

      const V1 = 1.0;
      const P1 = 1.1;
      const V2 = Math.abs(ratio - 1.0) < 0.04 ? 1.0 : ratio;

      if (Math.abs(V2 - V1) > 0.01) {
        const vMin = Math.min(V1, V2);
        const vMax = Math.max(V1, V2);

        // Isothermal shaded area
        ctx.fillStyle = 'rgba(59,130,246,0.22)';
        ctx.beginPath();
        ctx.moveTo(mapX(vMin), gBot);
        for (let i = 0; i <= 40; i++) {
          const v = vMin + (i / 40) * (vMax - vMin);
          ctx.lineTo(mapX(v), mapY(P1 * (V1 / v)));
        }
        ctx.lineTo(mapX(vMax), gBot);
        ctx.closePath();
        ctx.fill();

        // Adiabatic shaded area
        ctx.fillStyle = 'rgba(239,68,68,0.2)';
        ctx.beginPath();
        ctx.moveTo(mapX(vMin), gBot);
        for (let i = 0; i <= 40; i++) {
          const v = vMin + (i / 40) * (vMax - vMin);
          ctx.lineTo(mapX(v), mapY(P1 * Math.pow(V1 / v, gamma)));
        }
        ctx.lineTo(mapX(vMax), gBot);
        ctx.closePath();
        ctx.fill();
      }

      // Isobaric dashed
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(mapX(V1), mapY(P1));
      ctx.lineTo(mapX(V2), mapY(P1));
      ctx.stroke();
      ctx.setLineDash([]);

      // Isothermal curve
      ctx.strokeStyle = primary;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const v = 0.3 + (i / 48) * 3.2;
        const p = P1 * (V1 / v);
        if (i === 0) ctx.moveTo(mapX(v), mapY(p));
        else ctx.lineTo(mapX(v), mapY(p));
      }
      ctx.stroke();

      // Adiabatic curve
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const v = 0.35 + (i / 48) * 3.15;
        const p = P1 * Math.pow(V1 / v, gamma);
        if (i === 0) ctx.moveTo(mapX(v), mapY(p));
        else ctx.lineTo(mapX(v), mapY(p));
      }
      ctx.stroke();

      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(mapX(V1), mapY(P1), 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('V₁', mapX(V1), gBot + 14);
      ctx.fillStyle = '#ef4444';
      ctx.fillText('V₂', mapX(V2), gBot + 14);

      ctx.textAlign = 'right';
      ctx.font = `600 ${compact ? 10 : 11}px "Noto Sans Bengali", sans-serif`;
      ctx.fillStyle = primary;
      ctx.fillText('— সমোষ্ণ', gx + gw, gy + 12);
      ctx.fillStyle = '#ef4444';
      ctx.fillText('— রুদ্ধতাপীয়', gx + gw, gy + 28);
      ctx.fillStyle = '#10b981';
      ctx.fillText('--- সমচাপ', gx + gw, gy + 44);
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [ratio, gamma, isDark]);

  const cleanR = Math.abs(ratio - 1.0) < 0.04 ? 1.0 : ratio;
  const wIsobar = R * T1 * (cleanR - 1);
  const wIso = R * T1 * Math.log(cleanR);
  const T2ad = T1 * Math.pow(1 / cleanR, gamma - 1);
  const wAd = (R / (gamma - 1)) * (T1 - T2ad);
  const fmt = (v) => (v > 0 ? '+' : '') + v.toFixed(0) + ' J';

  const btnCls = (active) =>
    `min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
      active
        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
        : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
    }`;

  return (
    <div className="my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => setRatio(0.5)} className={btnCls(Math.abs(ratio - 0.5) < 0.04)}>সংকোচন (0.5×)</button>
          <button type="button" onClick={() => setRatio(2.5)} className={btnCls(Math.abs(ratio - 2.5) < 0.04)}>প্রসারণ (2.5×)</button>
        </div>
        <div className="flex items-center gap-1">
          {[1.4, 1.67].map((g) => (
            <button key={g} type="button" onClick={() => setGamma(g)} className={btnCls(gamma === g)}>
              γ={g}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-start">
        <div className="md:col-span-7">
          <canvas
            ref={canvasRef}
            className="w-full h-[255px] sm:h-[270px] block rounded-xl bg-[var(--card)] border border-[var(--card-border)]"
          />
        </div>

        <div className="md:col-span-5 space-y-2.5 text-xs">
          <label className="block space-y-1.5">
            <div className="flex justify-between text-[var(--muted)]">
              <span>আয়তন অনুপাত (V₂ / V₁)</span>
              <span className="font-mono font-bold text-[var(--fg)]">{cleanR.toFixed(2)}×</span>
            </div>
            <input type="range" min="0.3" max="3.5" step="0.05" value={ratio} onChange={(e) => setRatio(parseFloat(e.target.value))} />
          </label>

          <div className="space-y-1">
            <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
              <span className="text-[var(--muted)]">সমচাপ (PΔV)</span>
              <span className="font-mono font-bold text-[var(--success)]">{fmt(wIsobar)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
              <span className="text-[var(--muted)]">সমোষ্ণ (nRT ln)</span>
              <span className="font-mono font-bold text-[var(--primary)]">{fmt(wIso)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
              <span className="text-[var(--muted)]">রুদ্ধতাপীয়</span>
              <span className="font-mono font-bold text-[var(--danger)]">{fmt(wAd)}</span>
            </div>
            <p className="pt-1 text-[var(--muted)] leading-relaxed">
              {cleanR > 1
                ? 'প্রসারণে কৃতকাজের ক্রম: সমচাপ > সমোষ্ণ > রুদ্ধতাপীয়।'
                : cleanR < 1
                  ? 'সংকোচনে কৃতকাজের মান: রুদ্ধতাপীয় > সমোষ্ণ > সমচাপ!'
                  : 'স্লাইডার ডানে (প্রসারণ) বা বামে (সংকোচন) টেনে তুলনা করুন।'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
