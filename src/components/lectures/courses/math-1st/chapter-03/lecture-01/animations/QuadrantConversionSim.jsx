"use client";

import React, { useEffect, useRef, useState } from 'react';

const C2P_EXAMPLES = [
  { label: '(3, √3)', x: 3, y: 1.732 },
  { label: '(−1, √3)', x: -1, y: 1.732 },
  { label: '(−2, −2)', x: -2, y: -2 },
  { label: '(−√3, −1)', x: -1.732, y: -1 },
  { label: '(2.5, −2.5)', x: 2.5, y: -2.5 },
  { label: '(0, −3)', x: 0, y: -3 },
];

const P2C_EXAMPLES = [
  { label: '(2, −π/6)', r: 2, deg: -30 },
  { label: '(4, 11π/6)', r: 4, deg: 330 },
  { label: '(4, 30°)', r: 4, deg: 30 },
  { label: '(2.5, 225°)', r: 2.5, deg: 225 },
];

export default function QuadrantConversionSim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState('c2p');
  const [pt, setPt] = useState({ x: -2, y: -2 });
  const [polar, setPolar] = useState({ r: 3.5, deg: -30 });
  const dragRef = useRef(false);
  const stateRef = useRef({ tab, pt, polar, isDark });
  stateRef.current = { tab, pt, polar, isDark };

  const getScale = (w, h) => ({
    cx: w / 2,
    cy: h / 2,
    u: Math.min(w, h) / 9.8,
  });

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
    const { cx, cy, u } = getScale(w, h);
    const { tab: tb, pt: p, polar: pol, isDark: dark } = stateRef.current;

    const pal = {
      fg: dark ? '#f8fafc' : '#0f172a',
      muted: dark ? '#94a3b8' : '#475569',
      primary: dark ? '#3b82f6' : '#2563eb',
      c1: dark ? '#60a5fa' : '#2563eb',
      c2: dark ? '#34d399' : '#059669',
      c3: dark ? '#fbbf24' : '#d97706',
      c4: dark ? '#c084fc' : '#7c3aed',
      tri: dark ? 'rgba(59,130,246,0.16)' : 'rgba(37,99,235,0.11)',
      grid: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)',
    };

    ctx.clearRect(0, 0, w, h);

    const x = tb === 'c2p' ? p.x : pol.r * Math.cos((pol.deg * Math.PI) / 180);
    const y = tb === 'c2p' ? p.y : pol.r * Math.sin((pol.deg * Math.PI) / 180);

    // Grid
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let i = -4; i <= 4; i++) {
      ctx.beginPath(); ctx.moveTo(cx + i * u, 0); ctx.lineTo(cx + i * u, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, cy - i * u); ctx.lineTo(w, cy - i * u); ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = pal.muted;
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(10, cy); ctx.lineTo(w - 10, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 10); ctx.lineTo(cx, h - 10); ctx.stroke();
    ctx.fillStyle = pal.muted;
    ctx.font = '12px "Noto Sans Bengali", sans-serif';
    ctx.fillText('X', w - 18, cy - 6);
    ctx.fillText('Y', cx + 6, 16);
    ctx.fillText('O', cx - 13, cy + 14);

    const px = cx + x * u;
    const py = cy - y * u;
    const r = Math.hypot(x, y);

    if (r > 0.05) {
      ctx.fillStyle = pal.tri;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, cy);
      ctx.lineTo(px, py);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.c1;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, cy); ctx.stroke();

      ctx.strokeStyle = pal.c2;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(px, cy); ctx.lineTo(px, py); ctx.stroke();

      if (Math.abs(x) > 0.45 && Math.abs(y) > 0.45) {
        const sx = x > 0 ? -8 : 8;
        const sy = y > 0 ? -8 : 8;
        ctx.strokeStyle = pal.muted;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(px + sx, cy);
        ctx.lineTo(px + sx, cy + sy);
        ctx.lineTo(px, cy + sy);
        ctx.stroke();
      }

      ctx.strokeStyle = pal.c3;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();

      if (tb === 'c2p') {
        let posRad = Math.atan2(y, x);
        if (posRad < 0) posRad += Math.PI * 2;
        const arcR = Math.min(30, r * u * 0.46);
        ctx.strokeStyle = pal.c2;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx, cy, arcR, 0, -posRad, true);
        ctx.stroke();

        if (y < 0) {
          const negRad = posRad - Math.PI * 2;
          ctx.strokeStyle = pal.c4;
          ctx.lineWidth = 1.8;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.arc(cx, cy, arcR + 9, 0, -negRad, false);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      } else {
        const sRad = (pol.deg * Math.PI) / 180;
        const arcR = Math.min(30, r * u * 0.46);
        ctx.strokeStyle = pol.deg >= 0 ? pal.c2 : pal.c4;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx, cy, arcR, 0, -sRad, pol.deg >= 0);
        ctx.stroke();
      }

      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      if (Math.abs(x) > 0.65) {
        ctx.fillStyle = pal.c1;
        ctx.fillText('x', (cx + px) / 2 - 4, cy + (y >= 0 ? 15 : -6));
      }
      if (Math.abs(y) > 0.65) {
        ctx.fillStyle = pal.c2;
        ctx.fillText('y', px + (x >= 0 ? 6 : -14), (cy + py) / 2 + 4);
      }
      ctx.fillStyle = pal.c3;
      ctx.fillText('r', (cx + px) / 2 + (y >= 0 ? -12 : 6), (cy + py) / 2 + (x >= 0 ? -6 : 14));
    }

    ctx.fillStyle = pal.primary;
    ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = pal.fg;
    ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
    ctx.fillText('P', Math.max(6, Math.min(w - 16, px + (x >= 0 ? 10 : -20))), Math.max(14, Math.min(h - 6, py + (y >= 0 ? -8 : 16))));
  };

  useEffect(() => {
    draw();
    const onResize = () => draw();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [tab, pt, polar, isDark]);

  const dragPoint = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const { cx, cy, u } = getScale(rect.width, rect.height);
    const mx = Math.max(-4, Math.min(4, Math.round(((e.clientX - rect.left - cx) / u) * 4) / 4));
    const my = Math.max(-4, Math.min(4, Math.round(((cy - (e.clientY - rect.top)) / u) * 4) / 4));
    setPt({ x: mx, y: my });
  };

  // Compute C2P readouts
  const rVal = Math.hypot(pt.x, pt.y);
  const absX = Math.abs(pt.x);
  const absY = Math.abs(pt.y);
  const alphaDeg = rVal < 1e-6 ? 0 : absX < 1e-6 ? 90 : (Math.atan(absY / absX) * 180) / Math.PI;
  let qTxt = 'মূলবিন্দু O(0, 0)';
  let posTxt = 'অনির্ণেয়';
  let prinTxt = 'অনির্ণেয়';
  if (rVal >= 1e-6) {
    if (pt.x > 0 && pt.y > 0) {
      qTxt = '১ম চতুর্ভাগ (+, +)';
      posTxt = `α = ${alphaDeg.toFixed(1)}°`;
      prinTxt = `α = ${alphaDeg.toFixed(1)}°`;
    } else if (pt.x < 0 && pt.y > 0) {
      qTxt = '২য় চতুর্ভাগ (−, +)';
      posTxt = `180° − α = ${(180 - alphaDeg).toFixed(1)}°`;
      prinTxt = posTxt;
    } else if (pt.x < 0 && pt.y < 0) {
      qTxt = '৩য় চতুর্ভাগ (−, −)';
      posTxt = `180° + α = ${(180 + alphaDeg).toFixed(1)}°`;
      prinTxt = `−180° + α = ${(-180 + alphaDeg).toFixed(1)}°`;
    } else if (pt.x > 0 && pt.y < 0) {
      qTxt = '৪র্থ চতুর্ভাগ (+, −)';
      posTxt = `360° − α = ${(360 - alphaDeg).toFixed(1)}°`;
      prinTxt = `−α = −${alphaDeg.toFixed(1)}°`;
    } else if (pt.y === 0 && pt.x > 0) {
      qTxt = 'ধনাত্মক x-অক্ষ'; posTxt = '0° (0)'; prinTxt = '0° (0)';
    } else if (pt.y === 0 && pt.x < 0) {
      qTxt = 'ঋণাত্মক x-অক্ষ'; posTxt = '180° (π)'; prinTxt = '180° (π)';
    } else if (pt.x === 0 && pt.y > 0) {
      qTxt = 'ধনাত্মক y-অক্ষ'; posTxt = '90° (π/2)'; prinTxt = '90° (π/2)';
    } else {
      qTxt = 'ঋণাত্মক y-অক্ষ'; posTxt = '270° (3π/2)'; prinTxt = '−90° (−π/2)';
    }
  }

  const pxOut = polar.r * Math.cos((polar.deg * Math.PI) / 180);
  const pyOut = polar.r * Math.sin((polar.deg * Math.PI) / 180);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setTab('c2p')}
            className={`min-h-[38px] px-3 rounded-lg text-xs sm:text-sm font-medium border cursor-pointer ${
              tab === 'c2p'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            কার্তেসীয় → পোলার
          </button>
          <button
            type="button"
            onClick={() => setTab('p2c')}
            className={`min-h-[38px] px-3 rounded-lg text-xs sm:text-sm font-medium border cursor-pointer ${
              tab === 'p2c'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            পোলার → কার্তেসীয়
          </button>
        </div>
        <span className="text-xs text-[var(--muted)]">
          {tab === 'c2p' ? 'বিন্দু P ড্র্যাগ করুন বা উদাহরণ বাছুন' : 'স্লাইডার সরিয়ে x ও y-এর মান দেখুন'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-6 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              if (tab !== 'c2p') return;
              e.currentTarget.setPointerCapture(e.pointerId);
              dragRef.current = true;
              dragPoint(e);
            }}
            onPointerMove={(e) => {
              if (dragRef.current) dragPoint(e);
            }}
            onPointerUp={() => { dragRef.current = false; }}
            onPointerCancel={() => { dragRef.current = false; }}
            className={`w-full block ${tab === 'c2p' ? 'cursor-grab active:cursor-grabbing' : ''}`}
            style={{ height: 270, touchAction: 'none' }}
          />
        </div>

        <div className="md:col-span-6 flex flex-col justify-between gap-2.5 text-xs sm:text-sm">
          {tab === 'c2p' ? (
            <>
              <div className="space-y-2">
                <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
                  <div className="flex justify-between">
                    <span className="text-[var(--muted)]">বিন্দু P(x, y)</span>
                    <span className="font-mono font-bold">({pt.x.toFixed(2)}, {pt.y.toFixed(2)})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--muted)]">অবস্থান</span>
                    <span className="font-semibold text-[var(--primary)]">{qTxt}</span>
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
                  <div className="flex justify-between">
                    <span className="text-[var(--muted)]">ব্যাসার্ধ r = √(x² + y²)</span>
                    <span className="font-mono font-bold">{rVal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--muted)]">সূক্ষ্মকোণ α = tan⁻¹|y/x|</span>
                    <span className="font-mono font-bold">{alphaDeg.toFixed(1)}°</span>
                  </div>
                  <div className="pt-1 border-t border-[var(--card-border)] space-y-0.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[var(--muted)]">ধনাত্মক θ ∈ [0, 2π]</span>
                      <span className="font-mono font-semibold text-[var(--success)]">{posTxt}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--muted)]">মুখ্য θ ∈ (−π, π]</span>
                      <span className="font-mono font-semibold text-[var(--purple)]">{prinTxt}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {C2P_EXAMPLES.map((ex) => (
                  <button
                    key={ex.label}
                    type="button"
                    onClick={() => setPt({ x: ex.x, y: ex.y })}
                    className="min-h-[38px] px-2 rounded-lg text-xs font-mono border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
                  >
                    {ex.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2.5">
                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--muted)]">ব্যাসার্ধ r</span>
                      <span className="font-mono font-bold">{polar.r.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="4.2"
                      step="0.1"
                      value={polar.r}
                      onChange={(e) => setPolar((prev) => ({ ...prev, r: parseFloat(e.target.value) }))}
                    />
                  </label>
                  <label className="block space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--muted)]">কোণ θ</span>
                      <span className="font-mono font-bold">{polar.deg}°</span>
                    </div>
                    <input
                      type="range"
                      min="-180"
                      max="360"
                      step="5"
                      value={polar.deg}
                      onChange={(e) => setPolar((prev) => ({ ...prev, deg: parseInt(e.target.value, 10) }))}
                    />
                  </label>
                </div>

                <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[var(--muted)]">x = r cos θ</span>
                    <span className="font-mono font-semibold">{pxOut.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--muted)]">y = r sin θ</span>
                    <span className="font-mono font-semibold">{pyOut.toFixed(2)}</span>
                  </div>
                  <div className="pt-1 border-t border-[var(--card-border)] flex justify-between text-sm">
                    <span className="text-[var(--muted)]">কার্তেসীয় P(x, y)</span>
                    <span className="font-mono font-bold text-[var(--primary)]">
                      ({pxOut.toFixed(2)}, {pyOut.toFixed(2)})
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {P2C_EXAMPLES.map((ex) => (
                  <button
                    key={ex.label}
                    type="button"
                    onClick={() => setPolar({ r: ex.r, deg: ex.deg })}
                    className="min-h-[38px] px-2 rounded-lg text-xs font-mono border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
                  >
                    {ex.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
