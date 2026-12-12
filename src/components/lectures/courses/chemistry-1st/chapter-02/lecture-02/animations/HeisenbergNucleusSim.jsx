"use client";

import React, { useState, useRef, useEffect } from 'react';

const H_CONST = 6.626e-34;
const M_E = 9.109e-31;
const C_LIGHT = 3.0e8;

export default function HeisenbergNucleusSim({ isDark }) {
  const [expVal, setExpVal] = useState(-10);
  const expRef = useRef(-10);
  const canvasRef = useRef(null);

  useEffect(() => {
    expRef.current = expVal;
  }, [expVal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let ex = 0;
    let evx = 1;

    const getVar = (n, fb) =>
      getComputedStyle(document.documentElement).getPropertyValue(n).trim() || fb;

    const draw = () => {
      const E = expRef.current;
      const W = canvas.clientWidth || 340;
      const H = 125;
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2;
      const midY = H * 0.56;
      const pri = getVar('--primary', '#2563eb');
      const c1 = getVar('--danger', '#dc2626');
      const ok = getVar('--success', '#059669');
      const muted = getVar('--muted', '#64748b');

      const frac = (E - -15) / 6;
      const halfBox = 12 + frac * (W * 0.4 - 12);
      const danger = E <= -13;

      ctx.fillStyle = danger ? 'rgba(239, 68, 68, 0.14)' : 'rgba(59, 130, 246, 0.12)';
      ctx.fillRect(cx - halfBox, 26, halfBox * 2, H - 46);

      ctx.strokeStyle = danger ? c1 : pri;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - halfBox, 22);
      ctx.lineTo(cx - halfBox, H - 18);
      ctx.moveTo(cx + halfBox, 22);
      ctx.lineTo(cx + halfBox, H - 18);
      ctx.stroke();

      ctx.font = 'bold 12px monospace';
      ctx.fillStyle = danger ? c1 : pri;
      ctx.textAlign = 'center';
      ctx.fillText(`← Δx = 10^(${E}) m →`, cx, 16);

      const speed = 1.1 + (1 - frac) * 14;
      ex += evx * speed;
      const limit = Math.max(4, halfBox - 7);
      if (ex > limit) {
        ex = limit;
        evx = -1;
      }
      if (ex < -limit) {
        ex = -limit;
        evx = 1;
      }

      const vSpread = 16 + (1 - frac) * (W * 0.35);
      ctx.strokeStyle = danger ? c1 : ok;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx + ex - vSpread, midY);
      ctx.lineTo(cx + ex + vSpread, midY);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx + ex, midY, 6, 0, Math.PI * 2);
      ctx.fillStyle = pri;
      ctx.fill();

      ctx.font = '11.5px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = danger ? c1 : muted;
      ctx.fillText(
        danger
          ? 'বেগের অনিশ্চয়তা (Δv) আলোর বেগ ছাড়িয়ে বিস্ফোরিত হয়েছে!'
          : 'Δx ছোট করলে Δv বড় হয় — দুটো একসাথে শূন্য করা অসম্ভব',
        cx,
        H - 4
      );
      ctx.textAlign = 'left';

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isDark]);

  const dx = Math.pow(10, expVal);
  const dv = H_CONST / (4 * Math.PI * M_E * dx);
  const dvExp = Math.floor(Math.log10(dv));
  const dvMant = (dv / Math.pow(10, dvExp)).toFixed(2);
  const exceedsC = dv > C_LIGHT;
  const ratio = Math.round(dv / C_LIGHT);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <label className="flex items-center gap-2 flex-1 min-w-[200px]">
          <span className="text-xs text-[var(--muted)] shrink-0">অবস্থানের ঘর (Δx):</span>
          <input
            type="range"
            min="-15"
            max="-9"
            step="0.5"
            value={expVal}
            onChange={(ev) => setExpVal(+ev.target.value)}
            className="max-w-[160px]"
          />
          <span className="font-mono font-bold text-xs text-[var(--primary)] w-20">
            10^({expVal}) m
          </span>
        </label>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setExpVal(-10)}
            className="min-h-[38px] px-2.5 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
          >
            পরমাণু (10⁻¹⁰ m)
          </button>
          <button
            type="button"
            onClick={() => setExpVal(-15)}
            className="min-h-[38px] px-2.5 rounded-lg text-xs font-semibold border border-[var(--danger)] text-[var(--danger)] bg-[var(--card)] cursor-pointer"
          >
            নিউক্লিয়াস (10⁻¹⁵ m)
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2">
        <canvas ref={canvasRef} className="w-full block" style={{ height: '125px' }} />
      </div>

      <div
        className="px-3 py-2.5 rounded-xl border text-xs flex flex-wrap items-center justify-between gap-2"
        style={{
          borderColor: exceedsC ? 'var(--danger)' : dv > 1e7 ? 'var(--warning)' : 'var(--card-border)',
          backgroundColor: exceedsC
            ? 'color-mix(in srgb, var(--danger) 12%, transparent)'
            : 'var(--card)',
        }}
      >
        <div>
          <span className="text-[var(--muted)]">সর্বনিম্ন বেগের অনিশ্চয়তা (Δv ≥ h / 4πmΔx): </span>
          <strong className="font-mono text-sm text-[var(--fg)]">
            {dvMant} × 10^({dvExp}) m/s
          </strong>
        </div>
        <span
          className="font-bold"
          style={{
            color: exceedsC ? 'var(--danger)' : dv > 1e7 ? 'var(--warning)' : 'var(--success)',
          }}
        >
          {exceedsC
            ? `⚠ আলোর বেগের চেয়ে ${ratio} গুণ বেশি → অসম্ভব! নিউক্লিয়াসে e⁻ থাকতে পারে না!`
            : dv > 1e7
            ? 'বেগের অনিশ্চয়তা প্রচণ্ড বেড়ে গেছে!'
            : '✓ সম্ভব (পরমাণুর কক্ষপথে থাকতে পারে)'}
        </span>
      </div>
    </div>
  );
}
