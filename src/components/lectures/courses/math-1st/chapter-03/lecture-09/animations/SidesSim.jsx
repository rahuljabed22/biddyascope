"use client";

import React, { useEffect, useRef, useState } from 'react';
import { drawCanvasPill } from '../../components/canvasLabel.js';

const PRESETS = [
  { label: 'বিপরীত পার্শ্ব', py: 6, qy: -5 },
  { label: 'একই (+) পার্শ্ব', py: 5, qy: 4 },
  { label: 'মূলবিন্দুর (−) পার্শ্ব', py: -2, qy: -5 },
];

export default function SidesSim({ isDark }) {
  const canvasRef = useRef(null);
  const [pyVal, setPyVal] = useState(6);
  const [qyVal, setQyVal] = useState(-5);
  const pxVal = 1;
  const qxVal = 2;

  const fp = 2 * pxVal + 5 * pyVal - 11;
  const fq = 2 * qxVal + 5 * qyVal - 11;
  const f0 = -11;
  const opposite = fp * fq < 0;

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
      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        cardBg: isDark ? '#0f172a' : '#ffffff',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#60a5fa' : '#2563eb',
        success: isDark ? '#34d399' : '#059669',
        danger: isDark ? '#f87171' : '#dc2626',
        warning: isDark ? '#fbbf24' : '#d97706',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
        posFill: isDark ? 'rgba(52,211,153,0.11)' : 'rgba(5,150,105,0.10)',
        negFill: isDark ? 'rgba(248,113,113,0.10)' : 'rgba(220,38,38,0.08)',
      };

      const sc = Math.min((w - 24) / 13, (h - 24) / 14.5);
      const ox = w / 2 - 1.5 * sc;
      const oy = h / 2 + 0.25 * sc;
      const toX = (x) => ox + x * sc;
      const toY = (y) => oy - y * sc;

      ctx.clearRect(0, 0, w, h);

      const xl = -16;
      const xr = 16;
      const yl = (11 - 2 * xl) / 5;
      const yr = (11 - 2 * xr) / 5;

      ctx.fillStyle = pal.posFill;
      ctx.beginPath();
      ctx.moveTo(toX(xl), toY(yl));
      ctx.lineTo(toX(xr), toY(yr));
      ctx.lineTo(toX(xr), -20);
      ctx.lineTo(toX(xl), -20);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = pal.negFill;
      ctx.beginPath();
      ctx.moveTo(toX(xl), toY(yl));
      ctx.lineTo(toX(xr), toY(yr));
      ctx.lineTo(toX(xr), h + 20);
      ctx.lineTo(toX(xl), h + 20);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -6; i <= 9; i++) {
        ctx.beginPath(); ctx.moveTo(toX(i), 0); ctx.lineTo(toX(i), h); ctx.stroke();
      }
      for (let j = -7; j <= 7; j++) {
        ctx.beginPath(); ctx.moveTo(0, toY(j)); ctx.lineTo(w, toY(j)); ctx.stroke();
      }

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(6, oy); ctx.lineTo(w - 6, oy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox, 6); ctx.lineTo(ox, h - 6); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = 'bold 11.5px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 16, oy - 5);
      ctx.fillText('Y', ox + 5, 16);

      ctx.strokeStyle = pal.fg;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(toX(xl), toY(yl)); ctx.lineTo(toX(xr), toY(yr)); ctx.stroke();

      ctx.strokeStyle = opposite ? pal.danger : pal.success;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 3]);
      ctx.beginPath(); ctx.moveTo(toX(pxVal), toY(pyVal)); ctx.lineTo(toX(qxVal), toY(qyVal)); ctx.stroke();
      ctx.setLineDash([]);

      if (opposite) {
        const t = fp / (fp - fq);
        const rx = pxVal + t * (qxVal - pxVal);
        const ry = pyVal + t * (qyVal - pyVal);
        ctx.fillStyle = pal.danger;
        ctx.beginPath(); ctx.arc(toX(rx), toY(ry), 4.5, 0, Math.PI * 2); ctx.fill();
        drawCanvasPill(ctx, 'R (ছেদবিন্দু)', toX(rx) + 10, toY(ry) - 4, { fg: pal.danger, bg: pal.cardBg, border: pal.danger, maxW: w, maxH: h });
      }

      ctx.fillStyle = pal.muted;
      ctx.beginPath(); ctx.arc(ox, oy, 4, 0, Math.PI * 2); ctx.fill();
      drawCanvasPill(ctx, 'O(0,0)', ox - 8, oy + 16, { fg: pal.muted, bg: pal.cardBg, border: pal.muted, align: 'right', maxW: w, maxH: h });

      ctx.fillStyle = pal.primary;
      ctx.beginPath(); ctx.arc(toX(pxVal), toY(pyVal), 5.4, 0, Math.PI * 2); ctx.fill();
      drawCanvasPill(ctx, `P(${pxVal}, ${pyVal})`, toX(pxVal) - 8, toY(pyVal) - 6, { fg: pal.primary, bg: pal.cardBg, border: pal.primary, align: 'right', maxW: w, maxH: h });

      ctx.fillStyle = pal.warning;
      ctx.beginPath(); ctx.arc(toX(qxVal), toY(qyVal), 5.4, 0, Math.PI * 2); ctx.fill();
      drawCanvasPill(ctx, `Q(${qxVal}, ${qyVal})`, toX(qxVal) + 10, toY(qyVal) + 12, { fg: pal.warning, bg: pal.cardBg, border: pal.warning, maxW: w, maxH: h });

      drawCanvasPill(ctx, 'ধনাত্মক পার্শ্ব (+)', w - 8, 20, { fg: pal.success, bg: pal.cardBg, border: pal.success, align: 'right', maxW: w, maxH: h });
      drawCanvasPill(ctx, 'ঋণাত্মক পার্শ্ব (−)', 8, h - 8, { fg: pal.danger, bg: pal.cardBg, border: pal.danger, maxW: w, maxH: h });
      drawCanvasPill(ctx, '2x + 5y − 11 = 0', toX(5.3), toY(0) - 24, { fg: pal.fg, bg: pal.cardBg, border: pal.fg, align: 'center', maxW: w, maxH: h });
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [pyVal, qyVal, fp, fq, opposite, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ পার্শ্ব যাচাই ল্যাব: 2x + 5y − 11 = 0</div>
        <div className={`font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--card-border)] ${opposite ? 'text-[var(--danger)]' : 'text-[var(--success)]'}`}>
          {fp === 0 || fq === 0 ? 'বিন্দু রেখার ওপরে' : opposite ? 'বিপরীত পার্শ্ব (বিপরীত চিহ্ন)' : 'একই পার্শ্ব (একই চিহ্ন)'}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 whitespace-nowrap">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => { setPyVal(p.py); setQyVal(p.qy); }}
            className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] shrink-0 cursor-pointer"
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
                <span className="text-[var(--muted)]">P(1, y₁) — y₁ সরাও</span>
                <span className="font-mono font-bold text-[var(--primary)]">(1, {pyVal})</span>
              </div>
              <input type="range" min="-6" max="6" step="1" value={pyVal} onChange={(e) => setPyVal(parseInt(e.target.value, 10))} />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[var(--muted)]">Q(2, y₂) — y₂ সরাও</span>
                <span className="font-mono font-bold text-[var(--warning)]">(2, {qyVal})</span>
              </div>
              <input type="range" min="-6" max="6" step="1" value={qyVal} onChange={(e) => setQyVal(parseInt(e.target.value, 10))} />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            <div>f(P) = <strong>{fp > 0 ? `+${fp}` : fp}</strong></div>
            <div>f(Q) = <strong>{fq > 0 ? `+${fq}` : fq}</strong></div>
            <div>f(O) = c = <strong>{f0} (−)</strong></div>
            <div className="pt-1 border-t border-[var(--card-border)] font-sans text-[var(--muted)]">
              {fp * f0 > 0 ? 'P মূলবিন্দুর পাশে' : 'P মূলবিন্দুর বিপরীতে'} · {fq * f0 > 0 ? 'Q মূলবিন্দুর পাশে' : 'Q মূলবিন্দুর বিপরীতে'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
