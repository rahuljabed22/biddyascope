"use client";

import React, { useEffect, useRef, useState } from 'react';

const PRESETS = [
  { label: '3-4-5 ত্রিভুজ', p: { x: -1, y: 1 }, q: { x: 3, y: 4 } },
  { label: 'মূলবিন্দু থেকে', p: { x: 0, y: 0 }, q: { x: 3, y: 4 } },
  { label: 'একই কোটি', p: { x: -2, y: 2.5 }, q: { x: 3, y: 2.5 } },
  { label: 'একই ভুজ', p: { x: 2, y: -2 }, q: { x: 2, y: 3 } },
];

export default function DistanceLabSim({ isDark }) {
  const canvasRef = useRef(null);
  const [p, setP] = useState({ x: -1, y: 1 });
  const [q, setQ] = useState({ x: 3, y: 4 });
  const [mode, setMode] = useState('cartesian');
  const dragRef = useRef(null);

  const getScale = (w, h) => ({ cx: w / 2, cy: h / 2, u: Math.min(w, h) / 10.4 });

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
      const { cx, cy, u } = getScale(w, h);
      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        muted: isDark ? '#94a3b8' : '#475569',
        c1: isDark ? '#60a5fa' : '#2563eb',
        c2: isDark ? '#34d399' : '#059669',
        c3: isDark ? '#fbbf24' : '#d97706',
        fill: isDark ? 'rgba(59,130,246,0.14)' : 'rgba(37,99,235,0.1)',
        grid: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)',
      };

      const arrow = (x1, y1, x2, y2, col, lw = 2.4) => {
        const ang = Math.atan2(y2 - y1, x2 - x1);
        const len = Math.hypot(x2 - x1, y2 - y1);
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineWidth = lw;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        if (len > 10) {
          const hd = 8;
          ctx.beginPath();
          ctx.moveTo(x2, y2);
          ctx.lineTo(x2 - hd * Math.cos(ang - 0.45), y2 - hd * Math.sin(ang - 0.45));
          ctx.lineTo(x2 - hd * Math.cos(ang + 0.45), y2 - hd * Math.sin(ang + 0.45));
          ctx.closePath();
          ctx.fill();
        }
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath(); ctx.moveTo(cx + i * u, 0); ctx.lineTo(cx + i * u, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, cy - i * u); ctx.lineTo(w, cy - i * u); ctx.stroke();
      }

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(10, cy); ctx.lineTo(w - 10, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 10); ctx.lineTo(cx, h - 10); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 18, cy - 6);
      ctx.fillText('Y', cx + 6, 15);
      ctx.fillText('O', cx - 13, cy + 14);

      const px = cx + p.x * u;
      const py = cy - p.y * u;
      const qx = cx + q.x * u;
      const qy = cy - q.y * u;

      if (mode === 'cartesian') {
        ctx.fillStyle = pal.fill;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(qx, py); ctx.lineTo(qx, qy); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.c1;
        ctx.lineWidth = 2.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(qx, py); ctx.stroke();
        ctx.strokeStyle = pal.c2;
        ctx.beginPath(); ctx.moveTo(qx, py); ctx.lineTo(qx, qy); ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = pal.c3;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(qx, qy); ctx.stroke();
      } else if (mode === 'vector') {
        ctx.fillStyle = pal.fill;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.lineTo(qx, qy); ctx.closePath(); ctx.fill();
        arrow(cx, cy, px, py, pal.c1, 2.4);
        arrow(cx, cy, qx, qy, pal.c2, 2.4);
        arrow(px, py, qx, qy, pal.c3, 2.8);
      } else {
        ctx.fillStyle = pal.fill;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.lineTo(qx, qy); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.c1; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
        ctx.strokeStyle = pal.c2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(qx, qy); ctx.stroke();
        ctx.strokeStyle = pal.c3; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(qx, qy); ctx.stroke();
      }

      [
        { x: px, y: py, lbl: 'P', col: pal.c1 },
        { x: qx, y: qy, lbl: 'Q', col: pal.c2 },
      ].forEach((pt) => {
        ctx.fillStyle = pt.col;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 8, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = pal.fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText(pt.lbl, Math.max(6, Math.min(w - 16, pt.x + 10)), Math.max(14, Math.min(h - 6, pt.y - 8)));
      });
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [p, q, mode, isDark]);

  const dx = q.x - p.x;
  const dy = q.y - p.y;
  const dist = Math.hypot(dx, dy);
  const r1 = Math.hypot(p.x, p.y);
  const r2 = Math.hypot(q.x, q.y);
  let a1 = (Math.atan2(p.y, p.x) * 180) / Math.PI; if (a1 < 0) a1 += 360;
  let a2 = (Math.atan2(q.y, q.x) * 180) / Math.PI; if (a2 < 0) a2 += 360;
  const dAng = Math.abs(a2 - a1);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1.5">
          {[
            ['cartesian', 'কার্তেসীয় △PRQ'],
            ['vector', 'ভেক্টর পদ্ধতি'],
            ['polar', 'পোলার △OPQ'],
          ].map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setMode(k)}
              className={`min-h-[38px] px-3 rounded-lg text-xs sm:text-sm font-medium border cursor-pointer ${
                mode === k
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
        <span className="text-xs text-[var(--muted)]">বিন্দু P বা Q ড্র্যাগ করুন</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const { cx, cy, u } = getScale(rect.width, rect.height);
              const ex = e.clientX - rect.left;
              const ey = e.clientY - rect.top;
              const dp = Math.hypot(ex - (cx + p.x * u), ey - (cy - p.y * u));
              const dq = Math.hypot(ex - (cx + q.x * u), ey - (cy - q.y * u));
              dragRef.current = dp <= dq ? 'p' : 'q';
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!dragRef.current) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const { cx, cy, u } = getScale(rect.width, rect.height);
              const mx = Math.max(-4.5, Math.min(4.5, Math.round(((e.clientX - rect.left - cx) / u) * 2) / 2));
              const my = Math.max(-4.5, Math.min(4.5, Math.round(((cy - (e.clientY - rect.top)) / u) * 2) / 2));
              if (dragRef.current === 'p') setP({ x: mx, y: my });
              else setQ({ x: mx, y: my });
            }}
            onPointerUp={() => { dragRef.current = null; }}
            onPointerCancel={() => { dragRef.current = null; }}
            className="w-full block cursor-grab active:cursor-grabbing"
            style={{ height: 270, touchAction: 'none' }}
          />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs sm:text-sm">
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1 text-xs">
              <div className="flex justify-between"><span className="text-[var(--muted)]">বিন্দু P</span><span className="font-mono font-bold">({p.x.toFixed(1)}, {p.y.toFixed(1)})</span></div>
              <div className="flex justify-between"><span className="text-[var(--muted)]">বিন্দু Q</span><span className="font-mono font-bold">({q.x.toFixed(1)}, {q.y.toFixed(1)})</span></div>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1 text-xs">
              <div className="font-bold text-[var(--primary)]">
                {mode === 'cartesian' ? 'কার্তেসীয় দূরত্ব সূত্র' : mode === 'vector' ? 'ভেক্টর পদ্ধতি: PQ⃗ = OQ⃗ − OP⃗' : 'পোলার কোসাইন সূত্র'}
              </div>
              <div className="font-mono text-[var(--muted)]">
                {mode === 'cartesian'
                  ? `x₂−x₁ = ${dx.toFixed(1)}, y₂−y₁ = ${dy.toFixed(1)}`
                  : mode === 'vector'
                    ? `PQ⃗ = (${dx.toFixed(1)})î + (${dy.toFixed(1)})ĵ`
                    : `r₁=${r1.toFixed(2)}, r₂=${r2.toFixed(2)}, Δθ=${dAng.toFixed(1)}°`}
              </div>
              <div className="pt-1 border-t border-[var(--card-border)] flex justify-between items-center text-sm">
                <span className="font-semibold">দূরত্ব PQ =</span>
                <span className="font-mono font-bold text-[var(--primary)]">{dist.toFixed(2)} একক</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {PRESETS.map((pr) => (
              <button
                key={pr.label}
                type="button"
                onClick={() => { setP(pr.p); setQ(pr.q); }}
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
