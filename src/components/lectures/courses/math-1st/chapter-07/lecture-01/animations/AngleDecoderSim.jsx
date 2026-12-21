"use client";

import React, { useEffect, useRef, useState } from 'react';

const CO_FN = { sin: 'cos', cos: 'sin', tan: 'cot', cot: 'tan', sec: 'cosec', cosec: 'sec' };
const POS_Q = {
  sin: [1, 2],
  cosec: [1, 2],
  cos: [1, 4],
  sec: [1, 4],
  tan: [1, 3],
  cot: [1, 3],
};

const EXACT = {
  sin:   { 0: '0', 30: '1/2', 45: '1/√2', 60: '√3/2', 90: '1' },
  cos:   { 0: '1', 30: '√3/2', 45: '1/√2', 60: '1/2', 90: '0' },
  tan:   { 0: '0', 30: '1/√3', 45: '1', 60: '√3', 90: 'অসংজ্ঞায়িত' },
  cot:   { 0: 'অসংজ্ঞায়িত', 30: '√3', 45: '1', 60: '1/√3', 90: '0' },
  sec:   { 0: '1', 30: '2/√3', 45: '√2', 60: '2', 90: 'অসংজ্ঞায়িত' },
  cosec: { 0: 'অসংজ্ঞায়িত', 30: '2', 45: '√2', 60: '2/√3', 90: '1' },
};

const AXIS_TABLE = {
  0:   { sin: '0',  cos: '+1', tan: '0',  cot: 'অসংজ্ঞায়িত', sec: '+1', cosec: 'অসংজ্ঞায়িত' },
  90:  { sin: '+1', cos: '0',  tan: 'অসংজ্ঞায়িত', cot: '0',  sec: 'অসংজ্ঞায়িত', cosec: '+1' },
  180: { sin: '0',  cos: '−1', tan: '0',  cot: 'অসংজ্ঞায়িত', sec: '−1', cosec: 'অসংজ্ঞায়িত' },
  270: { sin: '−1', cos: '0',  tan: 'অসংজ্ঞায়িত', cot: '0',  sec: 'অসংজ্ঞায়িত', cosec: '−1' },
};

const PRESETS = [
  { label: 'tan(1650°)', fn: 'tan', deg: 1650 },
  { label: 'sec(3630°)', fn: 'sec', deg: 3630 },
  { label: 'cot(−1575°)', fn: 'cot', deg: -1575 },
  { label: 'cosec(1230°)', fn: 'cosec', deg: 1230 },
];

export default function AngleDecoderSim({ isDark }) {
  const [fn, setFn] = useState('tan');
  const [rawDeg, setRawDeg] = useState(1650);
  const canvasRef = useRef(null);

  const raw = Number.isFinite(rawDeg) ? rawDeg : 0;
  const outerSign = raw < 0 && fn !== 'cos' && fn !== 'sec' ? -1 : 1;
  const posDeg = Math.abs(raw);
  const fullTurns = Math.floor(posDeg / 360);
  const rem = posDeg % 360;
  const n = Math.floor(rem / 90);
  const theta = rem - n * 90;
  const quad = (n % 4) + 1;
  const isOdd = n % 2 === 1;
  const finalFn = isOdd ? CO_FN[fn] : fn;
  const isAxis = theta === 0;

  let qSign = 1;
  let valStr = '';
  if (isAxis) {
    const rawAxis = AXIS_TABLE[rem][fn];
    if (rawAxis === '0' || rawAxis === 'অসংজ্ঞায়িত') {
      valStr = rawAxis;
    } else {
      qSign = rawAxis.startsWith('−') ? -1 : 1;
      valStr = outerSign * qSign < 0 ? '−1' : '+1';
    }
  } else {
    qSign = POS_Q[fn].includes(quad) ? 1 : -1;
    const totalSign = outerSign * qSign;
    const exact = EXACT[finalFn][theta];
    if (exact !== undefined) {
      valStr = exact === '0' || exact === 'অসংজ্ঞায়িত' ? exact : (totalSign < 0 ? '−' : '+') + exact;
    } else {
      const r = (raw * Math.PI) / 180;
      const s = Math.sin(r);
      const c = Math.cos(r);
      const num =
        fn === 'sin' ? s : fn === 'cos' ? c : fn === 'tan' ? s / c : fn === 'cot' ? c / s : fn === 'sec' ? 1 / c : 1 / s;
      valStr = Number.isFinite(num) ? (num >= 0 ? '+' : '') + num.toFixed(3) : 'অসংজ্ঞায়িত';
    }
  }

  const totalSign = outerSign * qSign;
  const qNames = ['', '১ম (All +)', '২য় (Sin/Cosec +)', '৩য় (Tan/Cot +)', '৪র্থ (Cos/Sec +)'];

  let step1 = '';
  if (raw < 0) {
    step1 =
      fn === 'cos' || fn === 'sec'
        ? `${fn}(−${posDeg}°) = +${fn}(${posDeg}°) [মাইনাস হজম]`
        : `${fn}(−${posDeg}°) = −${fn}(${posDeg}°)`;
  } else {
    step1 = `${fn}(${posDeg}°)`;
  }
  if (fullTurns > 0) {
    step1 += ` → ${outerSign < 0 ? '−' : ''}${fn}(${fullTurns}×360° + ${rem}°) = ${outerSign < 0 ? '−' : ''}${fn}(${rem}°)`;
  }

  const step2 = isAxis
    ? `${rem}° = ${n}×90° + 0° (অক্ষরেখার ওপর)`
    : `${rem}° = ${n}×90° + ${theta}° | ${qNames[quad]} → ${fn}-এর চিহ্ন: ${qSign > 0 ? '+' : '−'}`;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const W = Math.max(210, rect.width);
      const H = 220;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const muted = isDark ? '#94a3b8' : '#64748b';
      const border = isDark ? '#334155' : '#cbd5e1';
      const primary = isDark ? '#60a5fa' : '#2563eb';
      const green = isDark ? '#34d399' : '#059669';
      const red = isDark ? '#f87171' : '#dc2626';
      const amber = isDark ? '#fbbf24' : '#d97706';

      const cx = W / 2;
      const cy = H / 2;
      const R = Math.min(W, H) * 0.38;

      if (!isAxis) {
        const qAngles = [
          [0, 0],
          [-Math.PI / 2, 0],
          [-Math.PI, -Math.PI / 2],
          [-1.5 * Math.PI, -Math.PI],
          [-2 * Math.PI, -1.5 * Math.PI],
        ];
        ctx.fillStyle = qSign > 0 ? 'rgba(16,185,129,0.16)' : 'rgba(239,68,68,0.15)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, R, qAngles[quad][0], qAngles[quad][1]);
        ctx.closePath();
        ctx.fill();
      }

      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(14, cy);
      ctx.lineTo(W - 14, cy);
      ctx.moveTo(cx, 14);
      ctx.lineTo(cx, H - 14);
      ctx.stroke();

      // Spiral revolutions
      const shownDeg = Math.min(posDeg, 1440);
      const steps = Math.max(24, Math.round(shownDeg / 5));
      ctx.strokeStyle = amber;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const frac = i / steps;
        const aRad = (shownDeg * frac * Math.PI) / 180;
        const sr = 12 + frac * (R * 0.56);
        const sx = cx + sr * Math.cos(aRad);
        const sy = cy - sr * Math.sin(aRad);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      // Terminal ray at +rem
      const endRad = (rem * Math.PI) / 180;
      const ex = cx + R * Math.cos(endRad);
      const ey = cy - R * Math.sin(endRad);
      ctx.strokeStyle = primary;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      ctx.fillStyle = primary;
      ctx.beginPath();
      ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = 'bold 12px sans-serif';
      ctx.fillStyle = muted;
      ctx.fillText('A', cx + R * 0.6, cy - R * 0.6);
      ctx.fillText('S', cx - R * 0.72, cy - R * 0.6);
      ctx.fillText('T', cx - R * 0.72, cy + R * 0.72);
      ctx.fillText('C', cx + R * 0.6, cy + R * 0.72);

      if (raw < 0) {
        ctx.font = '11px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = muted;
        ctx.fillText(`ধাপ ১-এর পর: +${rem}°`, 8, H - 6);
      }
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [isDark, isAxis, posDeg, quad, qSign, raw, rem]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-4 space-y-3">
      <div className="text-sm font-bold text-[var(--fg)]">
        ৩-ধাপের সার্বজনীন কোণ-রূপান্তর ডিকোডার
      </div>

      <div className="flex flex-wrap items-center gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <select
          value={fn}
          onChange={(e) => setFn(e.target.value)}
          aria-label="ত্রিকোণমিতিক অনুপাত"
          className="min-h-[40px] px-2.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] font-mono text-xs font-semibold"
        >
          {['sin', 'cos', 'tan', 'cot', 'sec', 'cosec'].map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>

        <input
          type="number"
          step="15"
          value={rawDeg}
          onChange={(e) => setRawDeg(Number(e.target.value))}
          aria-label="ডিগ্রিতে কোণ"
          className="min-h-[40px] w-24 px-2.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] font-mono text-xs font-semibold tabular-nums"
        />

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setFn(p.fn);
                setRawDeg(p.deg);
              }}
              className="min-h-[38px] px-2.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] hover:border-[var(--primary)] text-[var(--fg)] font-mono text-xs cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-5 flex justify-center">
          <canvas ref={canvasRef} className="w-full max-w-[230px] h-[220px] block" />
        </div>
        <div className="sm:col-span-7 space-y-2 text-xs">
          <div className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--card-border)]">
            <div className="text-[var(--muted)]">ধাপ ১ — মাইনাস ও পূর্ণ ঘূর্ণন (360°) ছাটাই:</div>
            <div className="font-mono font-semibold text-[var(--fg)] mt-0.5 break-words">{step1}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--card-border)]">
            <div className="text-[var(--muted)]">ধাপ ২ — চতুর্ভাগ ও আসল অনুপাতের চিহ্ন:</div>
            <div className="font-mono font-semibold text-[var(--fg)] mt-0.5 break-words">{step2}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--card-border)]">
            <div className="text-[var(--muted)]">ধাপ ৩ — n জোড়/বিজোড় ও চূড়ান্ত মান:</div>
            <div
              className={`font-mono font-bold text-sm mt-0.5 break-words ${
                valStr.startsWith('−') ? 'text-[var(--danger)]' : 'text-[var(--success)]'
              }`}
            >
              n = {n} ({isOdd ? `বিজোড় → ${fn}→${finalFn}` : 'জোড় → একই'}) ⇒ {totalSign < 0 ? '−' : '+'}
              {finalFn}({theta}°) = {valStr}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
