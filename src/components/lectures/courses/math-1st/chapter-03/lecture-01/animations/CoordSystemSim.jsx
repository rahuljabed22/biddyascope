"use client";

import React, { useEffect, useRef, useState } from 'react';

const PRESETS = [
  { label: '১ম (+,+)', x: 3, y: 2 },
  { label: '২য় (−,+)', x: -3, y: 2 },
  { label: '৩য় (−,−)', x: -2.5, y: -2.5 },
  { label: '৪র্থ (+,−)', x: 3, y: -2 },
  { label: 'x-অক্ষ', x: 3.5, y: 0 },
  { label: 'y-অক্ষ', x: 0, y: 3 },
];

export default function CoordSystemSim({ isDark }) {
  const canvasRef = useRef(null);
  const [pos, setPos] = useState({ x: 3, y: 2 });
  const [mode, setMode] = useState('both');
  const [showQ, setShowQ] = useState(false);
  const dragRef = useRef(false);
  const stateRef = useRef({ pos, mode, showQ, isDark });
  stateRef.current = { pos, mode, showQ, isDark };

  const getScale = (w, h) => ({
    cx: w / 2,
    cy: h / 2,
    unit: Math.min(w, h) / 10.6,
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
    const { cx, cy, unit } = getScale(w, h);
    const { pos: p, mode: m, showQ: qOn, isDark: dark } = stateRef.current;

    const pal = {
      fg: dark ? '#f8fafc' : '#0f172a',
      muted: dark ? '#94a3b8' : '#475569',
      primary: dark ? '#3b82f6' : '#2563eb',
      xCol: dark ? '#60a5fa' : '#2563eb',
      yCol: dark ? '#34d399' : '#059669',
      rCol: dark ? '#fbbf24' : '#d97706',
      qCol: dark ? '#c084fc' : '#7c3aed',
      quadFill: dark ? 'rgba(59,130,246,0.12)' : 'rgba(37,99,235,0.07)',
      grid: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)',
      ring: dark ? 'rgba(251,191,36,0.2)' : 'rgba(217,119,6,0.18)',
    };

    ctx.clearRect(0, 0, w, h);

    // Highlight active quadrant
    if (p.x !== 0 && p.y !== 0) {
      ctx.fillStyle = pal.quadFill;
      ctx.fillRect(p.x > 0 ? cx : 0, p.y > 0 ? 0 : cy, w / 2, h / 2);
    }

    // Cartesian Grid
    if (m !== 'polar') {
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -5; i <= 5; i++) {
        const gx = cx + i * unit;
        const gy = cy - i * unit;
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }
    }

    // Polar rings
    if (m !== 'cartesian') {
      ctx.strokeStyle = pal.ring;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      for (let rad = 1; rad <= 4; rad++) {
        ctx.beginPath();
        ctx.arc(cx, cy, rad * unit, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    // Axes
    ctx.strokeStyle = pal.muted;
    ctx.lineWidth = 1.4;
    if (m === 'polar') {
      ctx.strokeStyle = pal.grid;
      ctx.beginPath(); ctx.moveTo(12, cy); ctx.lineTo(cx, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 12); ctx.lineTo(cx, h - 12); ctx.stroke();
      ctx.strokeStyle = pal.fg;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(w - 16, cy); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(12, cy); ctx.lineTo(w - 12, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 12); ctx.lineTo(cx, h - 12); ctx.stroke();
    }

    ctx.fillStyle = pal.muted;
    ctx.font = '12px "Noto Sans Bengali", sans-serif';
    ctx.fillText('X', w - 18, cy - 6);
    if (m !== 'polar') {
      ctx.fillText("X'", 8, cy - 6);
      ctx.fillText('Y', cx + 6, 16);
      ctx.fillText("Y'", cx + 6, h - 8);
    } else {
      ctx.fillText('আদি রেখা (OX)', w - 92, cy + 16);
    }
    ctx.fillText('O', cx - 14, cy + 14);

    const px = cx + p.x * unit;
    const py = cy - p.y * unit;
    const r = Math.hypot(p.x, p.y);
    let radAngle = Math.atan2(p.y, p.x);
    if (radAngle < 0) radAngle += Math.PI * 2;

    // Cartesian projection lines
    if (m !== 'polar' && (p.x !== 0 || p.y !== 0)) {
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = pal.xCol;
      ctx.beginPath(); ctx.moveTo(cx, py); ctx.lineTo(px, py); ctx.stroke();
      ctx.strokeStyle = pal.yCol;
      ctx.beginPath(); ctx.moveTo(px, cy); ctx.lineTo(px, py); ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = pal.xCol;
      ctx.beginPath(); ctx.arc(px, cy, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.yCol;
      ctx.beginPath(); ctx.arc(cx, py, 3.5, 0, Math.PI * 2); ctx.fill();

      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      if (Math.abs(p.x) >= 0.8) {
        ctx.fillStyle = pal.xCol;
        const lx = Math.max(8, Math.min(w - 52, (cx + px) / 2 - 16));
        ctx.fillText(`x=${p.x.toFixed(1)}`, lx, py + (p.y >= 0 ? -7 : 15));
      }
      if (Math.abs(p.y) >= 0.8) {
        ctx.fillStyle = pal.yCol;
        const ly = Math.max(16, Math.min(h - 10, (cy + py) / 2 + 4));
        const rx = p.x >= 0 ? Math.min(w - 48, px + 6) : Math.max(6, px - 46);
        ctx.fillText(`y=${p.y.toFixed(1)}`, rx, ly);
      }
    }

    // Polar vector + angle arc
    if (m !== 'cartesian' && r > 0.05) {
      const arcR = Math.min(32, r * unit * 0.45);
      ctx.strokeStyle = pal.rCol;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy, arcR, 0, -radAngle, true);
      ctx.stroke();

      ctx.fillStyle = pal.rCol;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      const midA = radAngle / 2;
      ctx.fillText('θ', cx + (arcR + 11) * Math.cos(midA) - 4, cy - (arcR + 11) * Math.sin(midA) + 4);

      ctx.strokeStyle = pal.rCol;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();

      if (qOn) {
        const qx = cx - p.x * unit;
        const qy = cy + p.y * unit;
        ctx.strokeStyle = pal.qCol;
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(qx, qy); ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = pal.qCol;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, cy, arcR + 9, 0, -(radAngle + Math.PI), true);
        ctx.stroke();

        ctx.fillStyle = pal.qCol;
        ctx.beginPath(); ctx.arc(qx, qy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillText('Q(r, θ+π)', Math.max(6, Math.min(w - 64, qx + (p.x > 0 ? -56 : 8))), Math.max(16, Math.min(h - 8, qy + (p.y > 0 ? 16 : -8))));
      }
    }

    // Origin
    ctx.fillStyle = pal.fg;
    ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();

    // Point P
    ctx.fillStyle = pal.primary;
    ctx.beginPath(); ctx.arc(px, py, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = pal.fg;
    ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
    ctx.fillText('P', Math.max(6, Math.min(w - 16, px + (p.x >= 0 ? 11 : -20))), Math.max(14, Math.min(h - 6, py + (p.y >= 0 ? -10 : 18))));
  };

  useEffect(() => {
    draw();
    const onResize = () => draw();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [pos, mode, showQ, isDark]);

  const updateFromPointer = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const { cx, cy, unit } = getScale(rect.width, rect.height);
    let mx = (e.clientX - rect.left - cx) / unit;
    let my = (cy - (e.clientY - rect.top)) / unit;
    mx = Math.max(-4.5, Math.min(4.5, Math.round(mx * 4) / 4));
    my = Math.max(-4.5, Math.min(4.5, Math.round(my * 4) / 4));
    setPos({ x: mx, y: my });
  };

  const r = Math.hypot(pos.x, pos.y);
  let deg = Math.atan2(pos.y, pos.x) * (180 / Math.PI);
  if (deg < 0) deg += 360;
  if (r < 1e-6) deg = 0;
  const negDeg = deg === 0 ? 0 : deg - 360;

  let quad = 'মূলবিন্দু O(0, 0)';
  if (pos.x > 0 && pos.y > 0) quad = '১ম চতুর্ভাগ — XOY (+, +)';
  else if (pos.x < 0 && pos.y > 0) quad = "২য় চতুর্ভাগ — YOX' (−, +)";
  else if (pos.x < 0 && pos.y < 0) quad = "৩য় চতুর্ভাগ — X'OY' (−, −)";
  else if (pos.x > 0 && pos.y < 0) quad = "৪র্থ চতুর্ভাগ — Y'OX (+, −)";
  else if (pos.y === 0 && pos.x !== 0) quad = 'x-অক্ষের ওপর (কোটি = 0)';
  else if (pos.x === 0 && pos.y !== 0) quad = 'y-অক্ষের ওপর (ভুজ = 0)';

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            ['both', 'দুটোই'],
            ['cartesian', 'কার্তেসীয়'],
            ['polar', 'পোলার'],
          ].map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setMode(k)}
              className={`min-h-[38px] px-3 rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                mode === k
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <label className="min-h-[38px] inline-flex items-center gap-2 text-xs sm:text-sm text-[var(--muted)] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={showQ}
            onChange={(e) => setShowQ(e.target.checked)}
            className="w-4 h-4 accent-[var(--primary)]"
          />
          <span>বিপরীত বিন্দু Q(r, θ+π)</span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 relative rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              dragRef.current = true;
              updateFromPointer(e);
            }}
            onPointerMove={(e) => {
              if (dragRef.current) updateFromPointer(e);
            }}
            onPointerUp={() => { dragRef.current = false; }}
            onPointerCancel={() => { dragRef.current = false; }}
            className="w-full block cursor-grab active:cursor-grabbing"
            style={{ height: 280, touchAction: 'none' }}
          />
          <div className="absolute bottom-2 left-2.5 text-xs text-[var(--muted)] bg-[var(--surface)]/85 px-2 py-0.5 rounded pointer-events-none">
            বিন্দু P আঙুল বা মাউস দিয়ে ড্র্যাগ করুন
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs sm:text-sm">
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5">
              <div className="text-[var(--muted)] text-xs">অবস্থান</div>
              <div className="font-bold text-[var(--fg)]">{quad}</div>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">কার্তেসীয় P(x, y)</span>
                <span className="font-mono font-bold">({pos.x.toFixed(1)}, {pos.y.toFixed(1)})</span>
              </div>
              <div className="flex justify-between text-xs text-[var(--muted)]">
                <span>ভুজ (y-অক্ষ থেকে দূরত্ব)</span>
                <span className="font-mono text-[var(--fg)]">x = {pos.x.toFixed(1)}</span>
              </div>
              <div className="flex justify-between text-xs text-[var(--muted)]">
                <span>কোটি (x-অক্ষ থেকে দূরত্ব)</span>
                <span className="font-mono text-[var(--fg)]">y = {pos.y.toFixed(1)}</span>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">পোলার P(r, θ)</span>
                <span className="font-mono font-bold">({r.toFixed(2)}, {deg.toFixed(1)}°)</span>
              </div>
              <div className="flex justify-between text-xs text-[var(--muted)]">
                <span>কোণ (+ / −)</span>
                <span className="font-mono text-[var(--fg)]">+{deg.toFixed(1)}° / {negDeg.toFixed(1)}°</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {PRESETS.map((pr) => (
              <button
                key={pr.label}
                type="button"
                onClick={() => setPos({ x: pr.x, y: pr.y })}
                className="min-h-[38px] px-2 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
              >
                {pr.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
