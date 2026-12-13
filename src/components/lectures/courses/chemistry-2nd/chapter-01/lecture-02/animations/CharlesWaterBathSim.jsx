"use client";

import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

export default function CharlesWaterBathSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [tC, setTC] = useState(0);
  const stateRef = useRef({ tC, isDark });
  stateRef.current = { tC, isDark };

  const particlesRef = useRef(
    Array.from({ length: 24 }, () => ({
      nx: 0.14 + Math.random() * 0.72,
      ny: 0.1 + Math.random() * 0.8,
      vx: (Math.random() - 0.5) * 2.2,
      vy: (Math.random() - 0.5) * 2.2,
    }))
  );

  const T = Math.max(0, tC + 273);
  const V = 800 * (T / 273);
  const dRel = T > 1 ? 273 / T : Infinity;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = performance.now();

    const syncSize = () => {
      const w = Math.max(280, Math.floor(wrap.clientWidth));
      const h = w < 430 ? 310 : 215;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(syncSize);
    ro.observe(wrap);
    syncSize();

    const draw = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const { tC: curTC, isDark: dark } = stateRef.current;
      const W = canvas.clientWidth || 480;
      const H = canvas.clientHeight || 215;
      const stacked = W < 430;

      const fg = dark ? '#e5e7eb' : '#111827';
      const muted = dark ? '#9ca3af' : '#4b5563';
      const border = dark ? '#374151' : '#d1d5db';
      const curT = Math.max(0, curTC + 273);
      const curV = 800 * (curT / 273);

      ctx.clearRect(0, 0, W, H);

      // Left / Top: Water bath + Mercury plug capillary
      const bkW = stacked ? 130 : 120;
      const bkX = stacked ? (W - bkW) / 2 : 34;
      const bkTop = 34;
      const bkBot = stacked ? 182 : H - 24;
      const bkH = bkBot - bkTop;

      ctx.fillStyle = fg;
      ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ওয়াটার বাথ ও মারকারি প্লাগ (P = 1 atm স্থির)', bkX + bkW / 2, 18);

      const tNorm = Math.max(0, Math.min(1, (curTC + 273) / 573));
      const wr = Math.round(59 + tNorm * 185);
      const wg = Math.round(130 - tNorm * 55);
      const wb = Math.round(246 - tNorm * 190);

      ctx.fillStyle = `rgba(${wr},${wg},${wb},0.18)`;
      ctx.fillRect(bkX + 2, bkTop + 14, bkW - 4, bkH - 16);

      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bkX, bkTop);
      ctx.lineTo(bkX, bkBot);
      ctx.lineTo(bkX + bkW, bkBot);
      ctx.lineTo(bkX + bkW, bkTop);
      ctx.stroke();

      // Inner capillary glass tube
      const tubeW = 30;
      const tubeX = bkX + (bkW - tubeW) / 2;
      const tubeTop = bkTop - 8;
      const tubeBot = bkBot - 10;
      const maxGasH = tubeBot - tubeTop - 18;
      const gasH = Math.max(4, Math.min(maxGasH, (curV / 1720) * maxGasH));
      const plugY = tubeBot - gasH;

      // Particles inside capillary
      if (curT > 2 && gasH > 8) {
        const spd = Math.sqrt(curT / 273) * 1.1;
        ctx.fillStyle = `rgb(${wr},${wg},${wb})`;
        for (const p of particlesRef.current) {
          p.nx += p.vx * spd * dt * 0.85;
          p.ny += p.vy * spd * dt * 0.85;
          if (p.nx < 0.14) { p.nx = 0.14; p.vx = Math.abs(p.vx); }
          if (p.nx > 0.86) { p.nx = 0.86; p.vx = -Math.abs(p.vx); }
          if (p.ny < 0.1) { p.ny = 0.1; p.vy = Math.abs(p.vy); }
          if (p.ny > 0.9) { p.ny = 0.9; p.vy = -Math.abs(p.vy); }
          ctx.beginPath();
          ctx.arc(tubeX + p.nx * tubeW, plugY + p.ny * gasH, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Mercury plug
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(tubeX + 1.5, plugY - 10, tubeW - 3, 10);

      ctx.strokeStyle = fg;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(tubeX, tubeTop);
      ctx.lineTo(tubeX, tubeBot);
      ctx.lineTo(tubeX + tubeW, tubeBot);
      ctx.lineTo(tubeX + tubeW, tubeTop);
      ctx.stroke();

      ctx.fillStyle = muted;
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillText(
        curTC > 40 ? 'উত্তপ্ত বাথ (তাপ ↑)' : curTC <= -150 ? 'তাত্ত্বিক শীতল সীমা' : 'বরফ-পানি / কক্ষ বাথ',
        bkX + bkW / 2,
        bkBot + 15
      );
      ctx.textAlign = 'left';

      // Right / Bottom: Live Bars (Volume V vs Density d)
      const rx = stacked ? 16 : bkX + bkW + 32;
      const ry = stacked ? 214 : 42;
      const rw = stacked ? W - 32 : W - rx - 20;
      const barW = Math.max(120, rw - 6);

      ctx.fillStyle = fg;
      ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText(`আয়তন (V ∝ T): ${curV.toFixed(0)} mL`, rx, ry);
      ctx.fillStyle = border;
      ctx.fillRect(rx, ry + 7, barW, 13);
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(rx, ry + 7, barW * Math.min(1, curV / 1700), 13);

      const dBarY = ry + 44;
      const relD = curT > 1 ? 273 / curT : 3;
      ctx.fillStyle = fg;
      ctx.fillText(
        `ঘনত্ব (d ∝ 1/T): ${curT > 1 ? `${relD.toFixed(2)} × d₀` : 'তাত্ত্বিক সীমা'}`,
        rx,
        dBarY
      );
      ctx.fillStyle = border;
      ctx.fillRect(rx, dBarY + 7, barW, 13);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(rx, dBarY + 7, barW * Math.min(1, relD / 2.2), 13);

      ctx.fillStyle = muted;
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      const noteY = dBarY + 38;
      ctx.fillText(
        `তাপমাত্রা দ্বিগুণ (273K → 546K) হলে আয়তন দ্বিগুণ, ঘনত্ব অর্ধেক!`,
        rx,
        noteY
      );

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { label: 'পরমশূন্য (-273°C)', val: -273 },
            { label: 'বরফ (0°C)', val: 0 },
            { label: 'ফুটন্ত (100°C)', val: 100 },
            { label: 'দ্বিগুণ (273°C)', val: 273 },
          ].map((b) => (
            <button
              key={b.val}
              type="button"
              onClick={() => setTC(b.val)}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                tC === b.val
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                  : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setTC(0)}
          className="min-h-[38px] px-2.5 rounded-lg text-xs border border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> রিসেট
        </button>
      </div>

      <label className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
        <span>তাপমাত্রা (t):</span>
        <input
          type="range"
          min={-273}
          max={300}
          step={1}
          value={tC}
          onChange={(e) => setTC(parseInt(e.target.value, 10))}
          className="flex-1 min-w-[160px] accent-[var(--primary)] touch-none"
        />
        <span className="font-mono font-semibold text-[var(--fg)] tabular-nums">
          {tC}°C ({T} K)
        </span>
      </label>

      <div ref={wrapRef} className="w-full overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
        <canvas ref={canvasRef} className="block w-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
        <div className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-2.5 py-2">
          <div className="text-[var(--muted)] font-sans">তাপমাত্রা (t / T)</div>
          <div className="font-semibold text-[var(--fg)]">{tC}°C · {T} K</div>
        </div>
        <div className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-2.5 py-2">
          <div className="text-[var(--muted)] font-sans">আয়তন (V) ও V/T</div>
          <div className="font-semibold text-[var(--fg)]">{V.toFixed(0)} mL · K = 2.93</div>
        </div>
        <div className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-2.5 py-2">
          <div className="text-[var(--muted)] font-sans">আপেক্ষিক ঘনত্ব (d ∝ 1/T)</div>
          <div className="font-semibold text-[var(--fg)]">
            {Number.isFinite(dRel) ? `${dRel.toFixed(2)} × d₀` : 'তাত্ত্বিক সীমা'}
          </div>
        </div>
      </div>
    </div>
  );
}
