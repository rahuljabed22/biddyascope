"use client";

import React, { useEffect, useRef, useState } from 'react';
import { drawCanvasPill } from '../../components/canvasLabel.js';

const PRESETS = [
  { label: 'θ = 0° (m = 0)', deg: 0, c: 2 },
  { label: 'θ = 45° (m = 1)', deg: 45, c: 1 },
  { label: 'θ = 60° (m = √3)', deg: 60, c: 0 },
  { label: 'θ = 90° (অসংজ্ঞায়িত)', deg: 90, c: 0 },
  { label: 'θ = 135° (m = −1)', deg: 135, c: 2 },
];

export default function SlopeLabSim({ isDark }) {
  const canvasRef = useRef(null);
  const [deg, setDeg] = useState(45);
  const [cVal, setCVal] = useState(1);

  const isVert = deg === 90;
  const m = isVert ? Infinity : Math.tan((deg * Math.PI) / 180);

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
      const sc = Math.min(w / 12.5, h / 11);
      const toX = (x) => cx + x * sc;
      const toY = (y) => cy - y * sc;

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        cardBg: isDark ? '#0f172a' : '#ffffff',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        success: isDark ? '#34d399' : '#059669',
        warning: isDark ? '#fbbf24' : '#d97706',
        danger: isDark ? '#f87171' : '#dc2626',
        purple: isDark ? '#c084fc' : '#7c3aed',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -6; i <= 6; i++) {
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

      const lineCol = isVert ? pal.danger : deg === 0 ? pal.muted : deg < 90 ? pal.success : pal.warning;

      if (isVert) {
        const vx = cVal;
        ctx.strokeStyle = lineCol;
        ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(toX(vx), 10); ctx.lineTo(toX(vx), h - 10); ctx.stroke();
        drawCanvasPill(ctx, `x = ${vx}`, toX(vx) + 10, 28, { fg: lineCol, bg: pal.cardBg, border: lineCol, maxW: w, maxH: h });
      } else {
        const rad = (deg * Math.PI) / 180;
        const dx = Math.cos(rad);
        const dy = Math.sin(rad);

        ctx.strokeStyle = lineCol;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(toX(-dx * 12), toY(cVal - dy * 12));
        ctx.lineTo(toX(dx * 12), toY(cVal + dy * 12));
        ctx.stroke();

        // Highlight y-intercept (0, c)
        ctx.strokeStyle = pal.purple;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, toY(cVal)); ctx.stroke();
        ctx.fillStyle = pal.purple;
        ctx.beginPath(); ctx.arc(cx, toY(cVal), 5, 0, Math.PI * 2); ctx.fill();
        drawCanvasPill(ctx, `(0, ${cVal})`, cx + 10, toY(cVal) - 8, { fg: pal.fg, bg: pal.cardBg, border: pal.purple, maxW: w, maxH: h });

        // Angle arc at x-intercept (or origin if deg=0)
        if (Math.abs(m) > 0.08) {
          const x0 = -cVal / m;
          if (Math.abs(x0) <= 5.2) {
            ctx.strokeStyle = pal.warning;
            ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.arc(toX(x0), cy, 22, 0, -rad, true); ctx.stroke();
            drawCanvasPill(ctx, `θ=${deg}°`, toX(x0) + 28, cy - 10, { fg: pal.warning, bg: pal.cardBg, border: pal.warning, maxW: w, maxH: h });
          }
        }
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [deg, cVal, isVert, m, isDark]);

  const eqText = isVert
    ? `x = ${cVal}`
    : `y = ${m.toFixed(2)}x ${cVal >= 0 ? `+ ${cVal}` : `− ${Math.abs(cVal)}`}`;

  const natureText = isVert
    ? 'উল্লম্ব রেখা (ঢাল অসংজ্ঞায়িত)'
    : deg === 0
      ? 'x-অক্ষের সমান্তরাল (ঢাল ০)'
      : deg < 90
        ? 'সূক্ষ্মকোণ ⇒ ধনাত্মক ঢাল (+)'
        : 'স্থূলকোণ ⇒ ঋণাত্মক ঢাল (−)';

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ ঢাল ও y = mx + c ল্যাব</div>
        <div className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-[var(--primary)]">
          {eqText}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 whitespace-nowrap">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => { setDeg(p.deg); setCVal(p.c); }}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border shrink-0 cursor-pointer ${
              deg === p.deg
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 240, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2.5">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[var(--muted)]">নতিকোণ θ (0°–175°)</span>
                <span className="font-mono font-bold text-[var(--warning)]">{deg}°</span>
              </div>
              <input type="range" min="0" max="175" step="5" value={deg} onChange={(e) => setDeg(parseInt(e.target.value, 10))} />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[var(--muted)]">{isVert ? 'x-অবস্থান (a)' : 'y-অক্ষের ছেদক (c)'}</span>
                <span className="font-mono font-bold text-[var(--purple)]">{cVal}</span>
              </div>
              <input type="range" min="-3" max="3" step="0.5" value={cVal} onChange={(e) => setCVal(parseFloat(e.target.value))} />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            <div>ঢাল m = tan {deg}° = <strong className="text-[var(--primary)]">{isVert ? '∞ (অসংজ্ঞায়িত)' : m.toFixed(2)}</strong></div>
            <div className="font-sans text-[var(--muted)]">{natureText}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
