"use client";

import React, { useEffect, useRef, useState } from 'react';
import { drawCanvasPill } from '../../components/canvasLabel.js';

export default function AngleLinesSim({ isDark }) {
  const canvasRef = useRef(null);
  const [deg1, setDeg1] = useState(72);
  const [deg2, setDeg2] = useState(27);

  const r1 = (deg1 * Math.PI) / 180;
  const r2 = (deg2 * Math.PI) / 180;
  const m1 = Math.abs(deg1 - 90) < 0.5 ? Infinity : Math.tan(r1);
  const m2 = Math.abs(deg2 - 90) < 0.5 ? Infinity : Math.tan(r2);
  const isParallel = Math.abs(deg1 - deg2) < 0.8;
  let diff = Math.abs(deg1 - deg2);
  if (diff > 180) diff = 360 - diff;
  const acute = diff <= 90 ? diff : 180 - diff;
  const obtuse = 180 - acute;

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const axisY = h * 0.78;
      const ex = w * 0.56;
      const ey = h * 0.34;

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        cardBg: isDark ? '#0f172a' : '#ffffff',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        success: isDark ? '#34d399' : '#059669',
        warning: isDark ? '#fbbf24' : '#d97706',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let x = 24; x < w; x += 28) {
        ctx.beginPath(); ctx.moveTo(x, 8); ctx.lineTo(x, h - 8); ctx.stroke();
      }
      for (let y = 16; y < h; y += 28) {
        ctx.beginPath(); ctx.moveTo(8, y); ctx.lineTo(w - 8, y); ctx.stroke();
      }

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(10, axisY); ctx.lineTo(w - 10, axisY); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 18, axisY - 6);
      ctx.fillText("X'", 10, axisY - 6);

      const e2x = isParallel ? ex - 38 : ex;

      const drawRayLine = (px, py, rad, col) => {
        const dx = Math.cos(rad);
        const dy = -Math.sin(rad);
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(px - dx * 360, py - dy * 360);
        ctx.lineTo(px + dx * 360, py + dy * 360);
        ctx.stroke();
      };

      drawRayLine(ex, ey, r1, pal.primary);
      drawRayLine(e2x, ey, r2, pal.success);

      const ax = isFinite(m1) ? ex - (axisY - ey) / m1 : ex;
      const cxPt = isFinite(m2) ? e2x - (axisY - ey) / m2 : e2x;

      if (ax > 25 && ax < w - 25) {
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(ax, axisY, 22, 0, -r1, true); ctx.stroke();
        drawCanvasPill(ctx, 'θ₁', ax + 26, axisY - 8, { fg: pal.primary, bg: pal.cardBg, border: pal.primary, maxW: w, maxH: h });
        drawCanvasPill(ctx, 'A', ax, axisY + 17, { fg: pal.fg, bg: pal.cardBg, align: 'center', padX: 3, padY: 1, maxW: w, maxH: h });
      }
      if (cxPt > 25 && cxPt < w - 25) {
        ctx.strokeStyle = pal.success;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cxPt, axisY, 22, 0, -r2, true); ctx.stroke();
        drawCanvasPill(ctx, 'θ₂', cxPt + 26, axisY - 8, { fg: pal.success, bg: pal.cardBg, border: pal.success, maxW: w, maxH: h });
        drawCanvasPill(ctx, 'C', cxPt, axisY + 17, { fg: pal.fg, bg: pal.cardBg, align: 'center', padX: 3, padY: 1, maxW: w, maxH: h });
      }

      if (!isParallel) {
        const lo = Math.min(r1, r2);
        const hi = Math.max(r1, r2);
        ctx.strokeStyle = pal.warning;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(ex, ey, 26, Math.PI - hi, Math.PI - lo, false);
        ctx.stroke();

        ctx.fillStyle = pal.fg;
        ctx.beginPath(); ctx.arc(ex, ey, 4.5, 0, Math.PI * 2); ctx.fill();
        drawCanvasPill(ctx, 'E', ex + 10, ey - 10, { fg: pal.fg, bg: pal.cardBg, border: pal.muted, maxW: w, maxH: h });
        drawCanvasPill(ctx, `θ=${diff.toFixed(0)}°`, ex, ey + 44, { fg: pal.warning, bg: pal.cardBg, border: pal.warning, align: 'center', maxW: w, maxH: h });
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [deg1, deg2, r1, r2, m1, m2, isParallel, diff, isDark]);

  const fmtM = (m) => (isFinite(m) ? m.toFixed(2) : '∞');
  const prod = isFinite(m1) && isFinite(m2) ? (m1 * m2).toFixed(2) : '—';
  const badgeText = isParallel
    ? 'সমান্তরাল রেখা (θ = 0°, m₁ = m₂)'
    : Math.abs(acute - 90) < 0.8
      ? 'পরস্পর লম্ব (θ = 90°, m₁m₂ = −1)'
      : `সূক্ষ্মকোণ: ${acute.toFixed(1)}° · স্থূলকোণ: ${obtuse.toFixed(1)}°`;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ অন্তর্ভুক্ত কোণ প্রমাণ: θ = θ₁ − θ₂</div>
        <div className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-[var(--primary)]">
          {badgeText}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 whitespace-nowrap">
        {[
          { l: '45° কোণ (m = 3 ও ½)', a1: 72, a2: 27 },
          { l: 'লম্ব 90° (m₁m₂ = −1)', a1: 127, a2: 37 },
          { l: 'সমান্তরাল 0° (m₁ = m₂)', a1: 55, a2: 55 },
        ].map((p) => (
          <button
            key={p.l}
            type="button"
            onClick={() => { setDeg1(p.a1); setDeg2(p.a2); }}
            className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] shrink-0 cursor-pointer"
          >
            {p.l}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 240, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2">
            <div>
              <div className="flex justify-between mb-0.5">
                <span className="text-[var(--muted)]">১ম রেখার কোণ θ₁</span>
                <span className="font-mono font-bold text-[var(--primary)]">{deg1}° (m₁ = {fmtM(m1)})</span>
              </div>
              <input type="range" min="10" max="170" step="1" value={deg1} onChange={(e) => setDeg1(parseInt(e.target.value, 10))} />
            </div>
            <div>
              <div className="flex justify-between mb-0.5">
                <span className="text-[var(--muted)]">২য় রেখার কোণ θ₂</span>
                <span className="font-mono font-bold text-[var(--success)]">{deg2}° (m₂ = {fmtM(m2)})</span>
              </div>
              <input type="range" min="10" max="170" step="1" value={deg2} onChange={(e) => setDeg2(parseInt(e.target.value, 10))} />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            <div>বহিঃস্থ কোণ: <strong>θ = |θ₁ − θ₂|</strong></div>
            <div>সূক্ষ্মকোণ (+): <strong className="text-[var(--warning)]">{acute.toFixed(1)}°</strong></div>
            <div>স্থূলকোণ (−): <strong className="text-[var(--danger)]">{obtuse.toFixed(1)}°</strong></div>
            <div className="pt-1 border-t border-[var(--card-border)]">m₁ · m₂ = <strong>{prod}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}
