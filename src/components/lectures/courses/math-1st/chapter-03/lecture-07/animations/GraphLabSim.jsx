"use client";

import React, { useEffect, useRef, useState } from 'react';
import { drawCanvasPill } from '../../components/canvasLabel.js';

const TABS = [
  { id: 'yb', label: '১) y = b' },
  { id: 'xa', label: '২) x = a' },
  { id: 'ymx', label: '৩) y = mx (কোণ θ)' },
  { id: 'int', label: '৪) x/a + y/b = 1' },
];

export default function GraphLabSim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState('ymx');
  const [valB, setValB] = useState(3);
  const [valA, setValA] = useState(2);
  const [valDeg, setValDeg] = useState(60);
  const [intA, setIntA] = useState(4);
  const [intB, setIntB] = useState(3);

  const rad = (valDeg * Math.PI) / 180;
  const m = Math.abs(valDeg - 90) < 0.5 ? Infinity : Math.tan(rad);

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
      const sc = Math.min(w / 12, h / 11);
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
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(8, cy); ctx.lineTo(w - 8, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 8); ctx.lineTo(cx, h - 8); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 18, cy - 5);
      ctx.fillText("X'", 10, cy - 5);
      ctx.fillText('Y', cx + 6, 18);
      ctx.fillText('O', cx - 14, cy + 14);

      if (tab === 'yb') {
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(8, toY(valB)); ctx.lineTo(w - 8, toY(valB)); ctx.stroke();
        ctx.fillStyle = pal.success;
        ctx.beginPath(); ctx.arc(cx, toY(valB), 4.8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(toX(2), toY(valB), 4.8, 0, Math.PI * 2); ctx.fill();
        drawCanvasPill(ctx, `(0, ${valB})`, cx + 8, toY(valB) - 10, { fg: pal.fg, bg: pal.cardBg, border: pal.success, maxW: w, maxH: h });
        drawCanvasPill(ctx, `(2, ${valB})`, toX(2) + 8, toY(valB) - 10, { fg: pal.fg, bg: pal.cardBg, border: pal.success, maxW: w, maxH: h });
      } else if (tab === 'xa') {
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(toX(valA), 8); ctx.lineTo(toX(valA), h - 8); ctx.stroke();
        ctx.fillStyle = pal.primary;
        ctx.beginPath(); ctx.arc(toX(valA), cy, 4.8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(toX(valA), toY(2), 4.8, 0, Math.PI * 2); ctx.fill();
        drawCanvasPill(ctx, `(${valA}, 0)`, toX(valA) + 10, cy + 16, { fg: pal.fg, bg: pal.cardBg, border: pal.primary, maxW: w, maxH: h });
        drawCanvasPill(ctx, `(${valA}, 2)`, toX(valA) + 10, toY(2) - 8, { fg: pal.fg, bg: pal.cardBg, border: pal.primary, maxW: w, maxH: h });
      } else if (tab === 'ymx') {
        const ct = Math.cos(rad);
        const st = Math.sin(rad);

        ctx.strokeStyle = isDark ? 'rgba(251,191,36,0.35)' : 'rgba(217,119,6,0.3)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.arc(cx, cy, 40, 0, Math.PI, true); ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = pal.warning;
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(cx, cy, 34, 0, -rad, true); ctx.stroke();

        if (valDeg > 90) {
          ctx.strokeStyle = pal.danger;
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(cx, cy, 24, Math.PI, -rad, false); ctx.stroke();
          drawCanvasPill(ctx, `${180 - valDeg}°`, cx - 54, cy - 12, { fg: pal.danger, bg: pal.cardBg, border: pal.danger, maxW: w, maxH: h });
        }

        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(toX(-ct * 8), toY(-st * 8));
        ctx.lineTo(toX(ct * 8), toY(st * 8));
        ctx.stroke();

        drawCanvasPill(ctx, `θ=${valDeg}°`, cx + Math.cos(rad / 2) * 48, cy - Math.sin(rad / 2) * 48, { fg: pal.warning, bg: pal.cardBg, border: pal.warning, align: 'center', maxW: w, maxH: h });
      } else {
        const dx = -intA;
        const dy = intB;
        const norm = Math.hypot(dx, dy) || 1;
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(toX(intA - (dx / norm) * 10), toY(-(dy / norm) * 10));
        ctx.lineTo(toX(intA + (dx / norm) * 10), toY((dy / norm) * 10));
        ctx.stroke();

        ctx.fillStyle = pal.primary;
        ctx.beginPath(); ctx.arc(toX(intA), cy, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.success;
        ctx.beginPath(); ctx.arc(cx, toY(intB), 5, 0, Math.PI * 2); ctx.fill();

        drawCanvasPill(ctx, `(${intA}, 0)`, toX(intA) + 8, cy + 18, { fg: pal.fg, bg: pal.cardBg, border: pal.primary, maxW: w, maxH: h });
        drawCanvasPill(ctx, `(0, ${intB})`, cx + 10, toY(intB) - 8, { fg: pal.fg, bg: pal.cardBg, border: pal.success, maxW: w, maxH: h });
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [tab, valB, valA, valDeg, intA, intB, rad, isDark]);

  const badgeTxt = tab === 'yb'
    ? `y = ${valB}`
    : tab === 'xa'
      ? `x = ${valA}`
      : tab === 'ymx'
        ? valDeg === 60
          ? 'y = √3x (m = √3)'
          : valDeg === 150
            ? 'x + √3y = 0 (m = −1/√3)'
            : valDeg === 90
              ? 'x = 0 (m = অসংজ্ঞায়িত)'
              : `y = ${m.toFixed(2)}x`
        : `x/(${intA}) + y/(${intB}) = 1`;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ লেখচিত্র ল্যাব: ৪টি পদ্ধতিতে সরলরেখা আঁকা ও চেনা</div>
        <div className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-[var(--primary)]">
          {badgeTxt}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 whitespace-nowrap">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border shrink-0 cursor-pointer ${
              tab === item.id
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 240, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2">
            {tab === 'yb' && (
              <>
                <div className="flex justify-between"><span>উচ্চতা b</span><span className="font-mono font-bold">{valB}</span></div>
                <input type="range" min="-4" max="4" step="1" value={valB} onChange={(e) => setValB(parseInt(e.target.value, 10))} />
              </>
            )}
            {tab === 'xa' && (
              <>
                <div className="flex justify-between"><span>দূরত্ব a</span><span className="font-mono font-bold">{valA}</span></div>
                <input type="range" min="-4" max="4" step="1" value={valA} onChange={(e) => setValA(parseInt(e.target.value, 10))} />
              </>
            )}
            {tab === 'ymx' && (
              <>
                <div className="flex justify-between"><span>কোণ θ (+x অক্ষের সাথে)</span><span className="font-mono font-bold text-[var(--warning)]">{valDeg}°</span></div>
                <input type="range" min="15" max="165" step="5" value={valDeg} onChange={(e) => setValDeg(parseInt(e.target.value, 10))} />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {[
                    { d: 60, l: '60° (y=√3x)' },
                    { d: 150, l: '150° (x+√3y=0)' },
                    { d: 45, l: '45° (y=x)' },
                  ].map((bItem) => (
                    <button
                      key={bItem.d}
                      type="button"
                      onClick={() => setValDeg(bItem.d)}
                      className="min-h-[38px] px-2.5 rounded-lg border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] cursor-pointer"
                    >
                      {bItem.l}
                    </button>
                  ))}
                </div>
              </>
            )}
            {tab === 'int' && (
              <>
                <div>
                  <div className="flex justify-between"><span>x-ছেদক a</span><span className="font-mono font-bold">{intA}</span></div>
                  <input type="range" min="-4" max="4" step="1" value={intA} onChange={(e) => { const v = parseInt(e.target.value, 10); setIntA(v === 0 ? 1 : v); }} />
                </div>
                <div>
                  <div className="flex justify-between"><span>y-ছেদক b</span><span className="font-mono font-bold">{intB}</span></div>
                  <input type="range" min="-4" max="4" step="1" value={intB} onChange={(e) => { const v = parseInt(e.target.value, 10); setIntB(v === 0 ? 1 : v); }} />
                </div>
              </>
            )}
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 text-[var(--muted)]">
            {tab === 'yb' && <div>y-অক্ষে (0, {valB}) বিন্দু বসিয়ে x-অক্ষের সমান্তরাল রেখা টানুন।</div>}
            {tab === 'xa' && <div>x-অক্ষে ({valA}, 0) বিন্দু বসিয়ে y-অক্ষের সমান্তরাল উল্লম্ব রেখা টানুন।</div>}
            {tab === 'ymx' && (
              <div>
                ঢাল m = tan {valDeg}° = <strong>{valDeg === 90 ? '∞' : m.toFixed(2)}</strong>।{' '}
                {valDeg > 90
                  ? `−x অক্ষের সাথে ${180 - valDeg}° হলে +x অক্ষের সাথে θ = ${valDeg}°।`
                  : `মূলবিন্দু থেকে +x অক্ষের সাথে ${valDeg}° কোণ আঁকলেই রেখা তৈরি।`}
              </div>
            )}
            {tab === 'int' && <div>অক্ষদ্বয়ের ছেদবিন্দু ({intA}, 0) ও (0, {intB}) বসিয়ে স্কেল দিয়ে যোগ করলেই লেখচিত্র তৈরি।</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
