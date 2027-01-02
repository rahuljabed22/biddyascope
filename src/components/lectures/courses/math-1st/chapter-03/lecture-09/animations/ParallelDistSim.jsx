"use client";

import React, { useEffect, useRef, useState } from 'react';
import { drawCanvasPill } from '../../components/canvasLabel.js';

export default function ParallelDistSim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState('par');
  const [d, setD] = useState(2.0);

  const shift = d * 5;
  const cPlus = 2 + shift;
  const cMinus = 2 - shift;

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
        purple: isDark ? '#c084fc' : '#7c3aed',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      ctx.clearRect(0, 0, w, h);
      ctx.font = 'bold 11.5px "Noto Sans Bengali", sans-serif';

      if (tab === 'par') {
        const ox = w * 0.48;
        const oy = h * 0.54;
        const sc = Math.min(w / 13, h / 9.5);
        const toX = (x) => ox + x * sc;
        const toY = (y) => oy - y * sc;

        ctx.strokeStyle = pal.grid;
        ctx.lineWidth = 1;
        for (let i = -7; i <= 7; i++) {
          ctx.beginPath(); ctx.moveTo(toX(i), 0); ctx.lineTo(toX(i), h); ctx.stroke();
        }
        for (let j = -5; j <= 5; j++) {
          ctx.beginPath(); ctx.moveTo(0, toY(j)); ctx.lineTo(w, toY(j)); ctx.stroke();
        }
        ctx.strokeStyle = pal.muted;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(6, oy); ctx.lineTo(w - 6, oy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ox, 6); ctx.lineTo(ox, h - 6); ctx.stroke();

        const drawLn = (cc, col, lw, dash) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = lw;
          ctx.setLineDash(dash || []);
          ctx.beginPath();
          ctx.moveTo(toX(-8), toY((3 * -8 + cc) / 4));
          ctx.lineTo(toX(8), toY((3 * 8 + cc) / 4));
          ctx.stroke();
          ctx.setLineDash([]);
        };

        drawLn(2, pal.primary, 2.6);
        drawLn(cPlus, pal.success, 2.2, [6, 3]);
        drawLn(cMinus, pal.danger, 2.2, [6, 3]);

        const x0 = 0;
        const y0 = 0.5;
        const p1x = x0 - d * 0.6;
        const p1y = y0 + d * 0.8;
        const p2x = x0 + d * 0.6;
        const p2y = y0 - d * 0.8;

        ctx.strokeStyle = pal.warning;
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(toX(p1x), toY(p1y)); ctx.lineTo(toX(p2x), toY(p2y)); ctx.stroke();

        [[x0, y0, pal.primary], [p1x, p1y, pal.success], [p2x, p2y, pal.danger]].forEach(([x, y, col]) => {
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.arc(toX(x), toY(y), 4.2, 0, Math.PI * 2); ctx.fill();
        });

        drawCanvasPill(ctx, '3x − 4y + 2 = 0', w - 8, 22, { fg: pal.primary, bg: pal.cardBg, border: pal.primary, align: 'right', maxW: w, maxH: h });
        drawCanvasPill(ctx, `(+): 3x − 4y + ${cPlus.toFixed(1)} = 0`, 8, 22, { fg: pal.success, bg: pal.cardBg, border: pal.success, maxW: w, maxH: h });
        drawCanvasPill(ctx, `(−): 3x − 4y ${cMinus >= 0 ? `+ ${cMinus.toFixed(1)}` : `− ${Math.abs(cMinus).toFixed(1)}`} = 0`, w - 8, h - 10, { fg: pal.danger, bg: pal.cardBg, border: pal.danger, align: 'right', maxW: w, maxH: h });
      } else {
        const px = 4;
        const py = 5;
        const qx = 65 / 23;
        const qy = -20 / 23;
        const v = 3 * px + 4 * py - 5;
        const dx = px - (3 * v) / 25;
        const dy = py - (4 * v) / 25;

        const ox = w * 0.36;
        const oy = h * 0.72;
        const sc = Math.min(w / 10, h / 8.5);
        const toX = (x) => ox + x * sc;
        const toY = (y) => oy - y * sc;

        ctx.strokeStyle = pal.grid;
        ctx.lineWidth = 1;
        for (let i = -4; i <= 7; i++) {
          ctx.beginPath(); ctx.moveTo(toX(i), 0); ctx.lineTo(toX(i), h); ctx.stroke();
        }
        for (let j = -3; j <= 7; j++) {
          ctx.beginPath(); ctx.moveTo(0, toY(j)); ctx.lineTo(w, toY(j)); ctx.stroke();
        }
        ctx.strokeStyle = pal.muted;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(6, oy); ctx.lineTo(w - 6, oy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ox, 6); ctx.lineTo(ox, h - 6); ctx.stroke();

        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(toX(-4), toY((5 - 3 * -4) / 4));
        ctx.lineTo(toX(7), toY((5 - 3 * 7) / 4));
        ctx.stroke();

        ctx.strokeStyle = pal.purple;
        ctx.lineWidth = 1.7;
        ctx.setLineDash([5, 3]);
        ctx.beginPath(); ctx.moveTo(toX(0.4), toY(-1)); ctx.lineTo(toX(1.6), toY(5)); ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = pal.warning;
        ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(toX(px), toY(py)); ctx.lineTo(toX(qx), toY(qy)); ctx.stroke();

        ctx.strokeStyle = pal.danger;
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(toX(px), toY(py)); ctx.lineTo(toX(dx), toY(dy)); ctx.stroke();
        ctx.setLineDash([]);

        [[px, py, pal.fg], [qx, qy, pal.warning], [dx, dy, pal.danger]].forEach(([x, y, col]) => {
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.arc(toX(x), toY(y), 4.6, 0, Math.PI * 2); ctx.fill();
        });

        drawCanvasPill(ctx, 'P(4, 5)', toX(px) + 10, toY(py) + 4, { fg: pal.fg, bg: pal.cardBg, border: pal.fg, maxW: w, maxH: h });
        drawCanvasPill(ctx, 'Q (তির্যক)', toX(qx) + 10, toY(qy) + 12, { fg: pal.warning, bg: pal.cardBg, border: pal.warning, maxW: w, maxH: h });
        drawCanvasPill(ctx, 'D (লম্ব)', toX(dx) - 8, toY(dy) + 14, { fg: pal.danger, bg: pal.cardBg, border: pal.danger, align: 'right', maxW: w, maxH: h });
        drawCanvasPill(ctx, '3x + 4y − 5 = 0', 8, 22, { fg: pal.primary, bg: pal.cardBg, border: pal.primary, maxW: w, maxH: h });
        drawCanvasPill(ctx, 'দিক: 5x − y + 24 = 0', 8, 44, { fg: pal.purple, bg: pal.cardBg, border: pal.purple, maxW: w, maxH: h });
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [tab, d, cPlus, cMinus, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ সমান্তরাল ও তির্যক দূরত্ব ল্যাব</div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab('par')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border cursor-pointer ${
              tab === 'par' ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            ১) d দূরবর্তী জোড়া সমান্তরাল
          </button>
          <button
            type="button"
            onClick={() => setTab('obl')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border cursor-pointer ${
              tab === 'obl' ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            ২) তির্যক বনাম লম্ব দূরত্ব
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 240, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          {tab === 'par' ? (
            <>
              <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2">
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">লম্ব দূরত্ব d (একক)</span>
                  <span className="font-mono font-bold text-[var(--warning)]">{d.toFixed(1)}</span>
                </div>
                <input type="range" min="0.5" max="3.5" step="0.5" value={d} onChange={(e) => setD(parseFloat(e.target.value))} />
              </div>
              <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
                <div className="text-[var(--primary)] font-bold">মূল: 3x − 4y + 2 = 0</div>
                <div>d√(a² + b²) = {d.toFixed(1)} × 5 = <strong>{shift.toFixed(1)}</strong></div>
                <div className="pt-1 border-t border-[var(--card-border)] text-[var(--success)]">১) 3x − 4y + {cPlus.toFixed(1)} = 0</div>
                <div className="text-[var(--danger)]">২) 3x − 4y {cMinus >= 0 ? `+ ${cMinus.toFixed(1)}` : `− ${Math.abs(cMinus).toFixed(1)}`} = 0</div>
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1.5">
              <div className="font-bold text-[var(--fg)]">কেন লম্ব সূত্র এখানে খাটে না?</div>
              <p className="text-[var(--muted)] leading-relaxed">
                কারণ P(4, 5) থেকে 3x + 4y − 5 = 0 রেখার দূরত্ব 5x − y + 24 = 0-এর সমান্তরাল বরাবর মাপতে বলা হয়েছে, লম্ব বরাবর নয়।
              </p>
              <div className="font-mono pt-1 border-t border-[var(--card-border)] space-y-1">
                <div className="text-[var(--warning)] font-bold">তির্যক দূরত্ব PQ = 27√26 / 23 ≈ 5.99</div>
                <div className="text-[var(--danger)]">লম্ব দূরত্ব PD = 27 / 5 = 5.40 (ন্যূনতম)</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
