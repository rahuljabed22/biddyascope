"use client";

import React, { useEffect, useRef, useState } from 'react';

const CURVES = [
  {
    id: 'circle0',
    btn: 'r = 2.5',
    name: 'মূলবিন্দুকেন্দ্রিক বৃত্ত',
    polar: 'r = 2.5',
    cart: 'x² + y² = 6.25',
    fn: () => 2.5,
    range: [0, Math.PI * 2],
  },
  {
    id: 'circleX',
    btn: 'r = 3 cosθ',
    name: 'মূলবিন্দুগামী বৃত্ত (x-অক্ষে)',
    polar: 'r = 3 cos θ',
    cart: 'x² + y² − 3x = 0',
    fn: (th) => 3 * Math.cos(th),
    range: [-Math.PI / 2, Math.PI / 2],
  },
  {
    id: 'circleY',
    btn: 'r = 3 sinθ',
    name: 'মূলবিন্দুগামী বৃত্ত (y-অক্ষে)',
    polar: 'r = 3 sin θ',
    cart: 'x² + y² − 3y = 0',
    fn: (th) => 3 * Math.sin(th),
    range: [0, Math.PI],
  },
  {
    id: 'line',
    btn: 'r cos(θ−45°) = 1.5',
    name: 'সরলরেখা (লম্ব আকার)',
    polar: 'r cos(θ − 45°) = 1.5',
    cart: 'x + y = 1.5√2',
    fn: (th) => {
      const d = Math.cos(th - Math.PI / 4);
      return Math.abs(d) < 0.22 ? null : 1.5 / d;
    },
    range: [-Math.PI / 4 + 0.25, (3 * Math.PI) / 4 - 0.25],
  },
  {
    id: 'parabola',
    btn: 'r(1+cosθ) = 2',
    name: 'পরাবৃত্ত (ফোকাস মূলবিন্দুতে)',
    polar: 'r(1 + cos θ) = 2',
    cart: 'y² = −4(x − 1)',
    fn: (th) => {
      const d = 1 + Math.cos(th);
      return d < 0.36 ? null : 2 / d;
    },
    range: [-2.15, 2.15],
  },
  {
    id: 'rose',
    btn: 'r = 3 sin2θ',
    name: 'চার-পাপড়ি গোলাপ বক্ররেখা',
    polar: 'r = 3 sin 2θ',
    cart: '(x² + y²)^(3/2) = 6xy',
    fn: (th) => 3 * Math.sin(2 * th),
    range: [0, Math.PI * 2],
  },
];

export default function PolarCurveSim({ isDark }) {
  const canvasRef = useRef(null);
  const [curveIdx, setCurveIdx] = useState(1);
  const [deg, setDeg] = useState(35);
  const [playing, setPlaying] = useState(false);

  const curve = CURVES[curveIdx];

  useEffect(() => {
    if (!playing) return undefined;
    let rafId = 0;
    let last = 0;
    const step = (ts) => {
      if (ts - last > 38) {
        last = ts;
        setDeg((d) => (d + 1) % 360);
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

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
      const u = Math.min(w, h) / 7.8;

      const pal = {
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        c3: isDark ? '#fbbf24' : '#d97706',
        grid: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)',
      };

      ctx.clearRect(0, 0, w, h);

      // Grid
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath(); ctx.moveTo(cx + i * u, 0); ctx.lineTo(cx + i * u, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, cy - i * u); ctx.lineTo(w, cy - i * u); ctx.stroke();
      }

      // Axes
      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(10, cy); ctx.lineTo(w - 10, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 10); ctx.lineTo(cx, h - 10); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 18, cy - 6);
      ctx.fillText('Y', cx + 6, 15);
      ctx.fillText('O', cx - 13, cy + 14);

      // Full curve
      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      let started = false;
      const steps = 360;
      for (let i = 0; i <= steps; i++) {
        const th = curve.range[0] + (curve.range[1] - curve.range[0]) * (i / steps);
        const r = curve.fn(th);
        if (r === null || Math.abs(r) > 6) {
          started = false;
          continue;
        }
        const px = cx + r * Math.cos(th) * u;
        const py = cy - r * Math.sin(th) * u;
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();

      // Current tracer vector
      const rad = (deg * Math.PI) / 180;
      const rNow = curve.fn(rad);
      if (rNow !== null && Math.abs(rNow) <= 5.5) {
        const px = cx + rNow * Math.cos(rad) * u;
        const py = cy - rNow * Math.sin(rad) * u;
        ctx.strokeStyle = pal.c3;
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();

        ctx.fillStyle = pal.c3;
        ctx.beginPath(); ctx.arc(px, py, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [curveIdx, deg, isDark]);

  const rad = (deg * Math.PI) / 180;
  const rNow = curve.fn(rad);
  const validNow = rNow !== null && Math.abs(rNow) <= 5.5;
  const xNow = validNow ? rNow * Math.cos(rad) : null;
  const yNow = validNow ? rNow * Math.sin(rad) : null;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 border-b border-[var(--card-border)] whitespace-nowrap">
        {CURVES.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCurveIdx(idx)}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-mono font-medium border shrink-0 cursor-pointer ${
              idx === curveIdx
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            {c.btn}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 265, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs sm:text-sm">
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
              <div className="font-bold text-[var(--primary)]">{curve.name}</div>
              <div className="flex justify-between gap-2 text-xs">
                <span className="text-[var(--muted)]">পোলার রূপ</span>
                <span className="font-mono font-semibold">{curve.polar}</span>
              </div>
              <div className="flex justify-between gap-2 text-xs">
                <span className="text-[var(--muted)]">কার্তেসীয় রূপ</span>
                <span className="font-mono font-semibold">{curve.cart}</span>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">কোণ θ</span>
                <span className="font-mono font-semibold">{deg}°</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">ব্যাসার্ধ r(θ)</span>
                <span className="font-mono font-semibold">{validNow ? rNow.toFixed(2) : 'অসীম / বাইরে'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">বিন্দু P(x, y)</span>
                <span className="font-mono font-semibold">
                  {validNow ? `(${xNow.toFixed(2)}, ${yNow.toFixed(2)})` : '—'}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-[var(--muted)]">কোণ θ ঘোরান</span>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] cursor-pointer"
              >
                {playing ? '⏸ থামান' : '▶ চালান'}
              </button>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="1"
              value={deg}
              onChange={(e) => setDeg(parseInt(e.target.value, 10))}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
