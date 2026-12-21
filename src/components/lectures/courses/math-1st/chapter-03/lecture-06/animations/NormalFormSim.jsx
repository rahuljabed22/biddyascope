"use client";

import React, { useEffect, useRef, useState } from 'react';

const ANGLES = [30, 60, 135, 225, 315];

export default function NormalFormSim({ isDark }) {
  const canvasRef = useRef(null);
  const [p, setP] = useState(3);
  const [deg, setDeg] = useState(45);

  const rad = (deg * Math.PI) / 180;
  const ca = Math.cos(rad);
  const sa = Math.sin(rad);
  const nx = p * ca;
  const ny = p * sa;
  const hasA = Math.abs(ca) > 0.05;
  const hasB = Math.abs(sa) > 0.05;
  const xA = hasA ? p / ca : null;
  const yB = hasB ? p / sa : null;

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
      const cx = w / 2;
      const cy = h / 2;
      const sc = Math.min(w / 14, h / 12.6);
      const toX = (x) => cx + x * sc;
      const toY = (y) => cy - y * sc;

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        success: isDark ? '#34d399' : '#059669',
        warning: isDark ? '#fbbf24' : '#d97706',
        danger: isDark ? '#f87171' : '#dc2626',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -7; i <= 7; i++) {
        ctx.beginPath(); ctx.moveTo(toX(i), 8); ctx.lineTo(toX(i), h - 8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(8, toY(i)); ctx.lineTo(w - 8, toY(i)); ctx.stroke();
      }

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(8, cy); ctx.lineTo(w - 8, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 8); ctx.lineTo(cx, h - 8); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 18, cy - 6);
      ctx.fillText('Y', cx + 6, 17);
      ctx.fillText('O', cx - 14, cy + 14);

      const tx = -sa;
      const ty = ca;

      if (hasA && Math.abs(xA) <= 7.5) {
        ctx.fillStyle = isDark ? 'rgba(59,130,246,0.16)' : 'rgba(37,99,235,0.12)';
        ctx.beginPath();
        ctx.moveTo(cx, cy); ctx.lineTo(toX(nx), toY(ny)); ctx.lineTo(toX(xA), cy);
        ctx.closePath(); ctx.fill();
      }
      if (hasB && Math.abs(yB) <= 6.5) {
        ctx.fillStyle = isDark ? 'rgba(52,211,153,0.16)' : 'rgba(5,150,105,0.12)';
        ctx.beginPath();
        ctx.moveTo(cx, cy); ctx.lineTo(toX(nx), toY(ny)); ctx.lineTo(cx, toY(yB));
        ctx.closePath(); ctx.fill();
      }

      // Dashed circle radius p
      ctx.strokeStyle = isDark ? 'rgba(248,113,113,0.35)' : 'rgba(220,38,38,0.30)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(cx, cy, p * sc, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      // Line AB
      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(toX(nx - tx * 14), toY(ny - ty * 14));
      ctx.lineTo(toX(nx + tx * 14), toY(ny + ty * 14));
      ctx.stroke();

      // Perpendicular ON
      ctx.strokeStyle = pal.danger;
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(toX(nx), toY(ny)); ctx.stroke();

      // Right angle square at N
      const sq = 0.38;
      const p1x = nx - ca * sq;
      const p1y = ny - sa * sq;
      const p2x = p1x + tx * sq;
      const p2y = p1y + ty * sq;
      const p3x = nx + tx * sq;
      const p3y = ny + ty * sq;
      ctx.strokeStyle = pal.danger;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(toX(p1x), toY(p1y));
      ctx.lineTo(toX(p2x), toY(p2y));
      ctx.lineTo(toX(p3x), toY(p3y));
      ctx.stroke();

      // Angle arc alpha
      if (deg > 0) {
        ctx.strokeStyle = pal.warning;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(26, p * sc * 0.65), 0, -rad, true);
        ctx.stroke();
      }

      ctx.fillStyle = pal.danger;
      ctx.beginPath(); ctx.arc(toX(nx), toY(ny), 5, 0, Math.PI * 2); ctx.fill();

      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = pal.fg;
      ctx.fillText('N', toX(nx) + (ca >= 0 ? 7 : -16), toY(ny) + (sa >= 0 ? -6 : 15));
      ctx.fillStyle = pal.danger;
      ctx.fillText('p', toX(nx * 0.5) - sa * 10, toY(ny * 0.5) - ca * 10);
      ctx.fillStyle = pal.warning;
      ctx.fillText('α', cx + Math.cos(rad / 2) * 32 - 4, cy - Math.sin(rad / 2) * 32 + 4);

      if (hasA && Math.abs(xA) <= 7.2) {
        ctx.fillStyle = pal.primary;
        ctx.beginPath(); ctx.arc(toX(xA), cy, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillText('A', toX(xA) + (xA > 0 ? 4 : -14), cy + 15);
      }
      if (hasB && Math.abs(yB) <= 6.2) {
        ctx.fillStyle = pal.success;
        ctx.beginPath(); ctx.arc(cx, toY(yB), 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillText('B', cx + 7, toY(yB) + 4);
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [p, deg, rad, ca, sa, nx, ny, hasA, hasB, xA, yB, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ লম্ব আকার ও প্রমাণ: x cos α + y sin α = p (p &gt; 0)</div>
        <div className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-[var(--primary)]">
          x cos {deg}° + y sin {deg}° = {p.toFixed(1)}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 whitespace-nowrap">
        {ANGLES.map((aDeg) => (
          <button
            key={aDeg}
            type="button"
            onClick={() => setDeg(aDeg)}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border shrink-0 cursor-pointer ${
              deg === aDeg
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            α = {aDeg}°
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 245, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2.5">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[var(--muted)]">লম্বের দৈর্ঘ্য p (সর্বদা ধনাত্মক)</span>
                <span className="font-mono font-bold text-[var(--danger)]">{p.toFixed(1)}</span>
              </div>
              <input type="range" min="1" max="4.5" step="0.5" value={p} onChange={(e) => setP(parseFloat(e.target.value))} />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[var(--muted)]">লম্ব রেখার কোণ α (0°–355°)</span>
                <span className="font-mono font-bold text-[var(--warning)]">{deg}°</span>
              </div>
              <input type="range" min="0" max="355" step="5" value={deg} onChange={(e) => setDeg(parseInt(e.target.value, 10))} />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            <div>পাদবিন্দু N = <strong>({nx.toFixed(2)}, {ny.toFixed(2)})</strong></div>
            <div>OA = p sec α = <strong className="text-[var(--primary)]">{hasA ? xA.toFixed(2) : '∞ (সমান্তরাল)'}</strong></div>
            <div>OB = p cosec α = <strong className="text-[var(--success)]">{hasB ? yB.toFixed(2) : '∞ (সমান্তরাল)'}</strong></div>
            <div className="font-sans text-[var(--muted)] pt-0.5">p সর্বদা ধনাত্মক; দিক ঠিক করে কোণ α।</div>
          </div>
        </div>
      </div>
    </div>
  );
}
