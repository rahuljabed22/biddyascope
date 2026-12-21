"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function DirCosSim({ isDark }) {
  const canvasRef = useRef(null);
  const [deg, setDeg] = useState(37);
  const [r, setR] = useState(5);

  const rad = (deg * Math.PI) / 180;
  const l = Math.cos(rad);
  const m = Math.sin(rad);
  const px = r * l;
  const py = r * m;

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
      const ox = 38;
      const oy = h - 30;
      const sc = Math.min((w - 65) / 6.5, (h - 48) / 6.5);
      const toX = (x) => ox + x * sc;
      const toY = (y) => oy - y * sc;

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        success: isDark ? '#34d399' : '#059669',
        warning: isDark ? '#fbbf24' : '#d97706',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = 1; i <= 6; i++) {
        ctx.beginPath(); ctx.moveTo(toX(i), 12); ctx.lineTo(toX(i), oy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ox, toY(i)); ctx.lineTo(w - 14, toY(i)); ctx.stroke();
      }

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(16, oy); ctx.lineTo(w - 12, oy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox, h - 12); ctx.lineTo(ox, 10); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 18, oy - 6);
      ctx.fillText('Y', ox + 6, 18);
      ctx.fillText('O', ox - 15, oy + 14);

      ctx.fillStyle = isDark ? 'rgba(59,130,246,0.16)' : 'rgba(37,99,235,0.12)';
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(toX(px), oy); ctx.lineTo(toX(px), toY(py)); ctx.closePath(); ctx.fill();

      ctx.fillStyle = isDark ? 'rgba(251,191,36,0.16)' : 'rgba(217,119,6,0.12)';
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox, toY(py)); ctx.lineTo(toX(px), toY(py)); ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(toX(px), toY(py)); ctx.lineTo(toX(px), oy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(toX(px), toY(py)); ctx.lineTo(ox, toY(py)); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(ox, oy, 30, 0, -rad, true); ctx.stroke();

      ctx.strokeStyle = pal.warning;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(ox, oy, 24, -Math.PI / 2, -rad, false); ctx.stroke();

      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(toX(px), toY(py)); ctx.stroke();

      ctx.fillStyle = pal.success;
      ctx.beginPath(); ctx.arc(toX(px), toY(py), 5, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = pal.fg;
      ctx.fillText(`P(${px.toFixed(1)},${py.toFixed(1)})`, Math.min(w - 72, toX(px) + 6), Math.max(15, toY(py) - 4));
      ctx.fillStyle = pal.primary;
      ctx.fillText('α', ox + Math.cos(rad / 2) * 38 - 3, oy - Math.sin(rad / 2) * 38 + 4);
      ctx.fillText('A', toX(px) - 4, oy + 15);
      ctx.fillStyle = pal.warning;
      const midB = (Math.PI / 2 + rad) / 2;
      ctx.fillText('β', ox + Math.cos(midB) * 32 - 3, oy - Math.sin(midB) * 32 + 4);
      ctx.fillText('B', ox - 16, toY(py) + 4);
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [deg, r, rad, px, py, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ দিক কোসাইন ও প্রমাণ: l² + m² = 1</div>
        <div className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-[var(--success)]">
          l² + m² = {(l * l + m * m).toFixed(2)} ✓
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-6 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 225, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-6 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2">
            <div>
              <div className="flex justify-between"><span>+x অক্ষের সাথে দিক কোণ α</span><span className="font-mono font-bold text-[var(--primary)]">{deg}°</span></div>
              <input type="range" min="10" max="80" step="1" value={deg} onChange={(e) => setDeg(parseInt(e.target.value, 10))} />
            </div>
            <div>
              <div className="flex justify-between"><span>রেখাংশ OP-এর দৈর্ঘ্য</span><span className="font-mono font-bold">{r.toFixed(1)}</span></div>
              <input type="range" min="2" max="6" step="0.5" value={r} onChange={(e) => setR(parseFloat(e.target.value))} />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            <div>দিক কোণ β = 90° − α = <strong className="text-[var(--warning)]">{90 - deg}°</strong></div>
            <div>দিক কোসাইন: <strong className="text-[var(--primary)]">l = {l.toFixed(2)}, m = {m.toFixed(2)}</strong></div>
            <div>দিক অনুপাত: <strong>a = {px.toFixed(2)}, b = {py.toFixed(2)}</strong></div>
            <div className="pt-1 border-t border-[var(--card-border)] text-[var(--success)] font-bold">
              l² + m² = {(l * l).toFixed(2)} + {(m * m).toFixed(2)} = 1.00
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
