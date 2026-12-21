"use client";

import React, { useEffect, useRef, useState } from 'react';

const CASES = [
  { id: '90-t',  label: '90°−θ',  n: 1, sign: -1, quad: '১ম ঘর (+,+)', sx: 1,  sy: 1,  swap: true,  sin: '+cos θ', cos: '+sin θ', tan: '+cot θ' },
  { id: '90+t',  label: '90°+θ',  n: 1, sign: +1, quad: '২য় ঘর (−,+)', sx: -1, sy: 1,  swap: true,  sin: '+cos θ', cos: '−sin θ', tan: '−cot θ' },
  { id: '180-t', label: '180°−θ', n: 2, sign: -1, quad: '২য় ঘর (−,+)', sx: -1, sy: 1,  swap: false, sin: '+sin θ', cos: '−cos θ', tan: '−tan θ' },
  { id: '180+t', label: '180°+θ', n: 2, sign: +1, quad: '৩য় ঘর (−,−)', sx: -1, sy: -1, swap: false, sin: '−sin θ', cos: '−cos θ', tan: '+tan θ' },
  { id: '270-t', label: '270°−θ', n: 3, sign: -1, quad: '৩য় ঘর (−,−)', sx: -1, sy: -1, swap: true,  sin: '−cos θ', cos: '−sin θ', tan: '+cot θ' },
  { id: '270+t', label: '270°+θ', n: 3, sign: +1, quad: '৪র্থ ঘর (+,−)', sx: 1,  sy: -1, swap: true,  sin: '−cos θ', cos: '+sin θ', tan: '−cot θ' },
  { id: '360-t', label: '360°−θ', n: 4, sign: -1, quad: '৪র্থ ঘর (+,−)', sx: 1,  sy: -1, swap: false, sin: '−sin θ', cos: '+cos θ', tan: '−tan θ' },
];

export default function QuadrantFlipSim({ isDark }) {
  const [activeId, setActiveId] = useState('90+t');
  const [deg, setDeg] = useState(28);
  const canvasRef = useRef(null);

  const active = CASES.find((c) => c.id === activeId) || CASES[1];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const W = Math.max(230, rect.width);
      const H = 240;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const fg = isDark ? '#f8fafc' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#64748b';
      const border = isDark ? '#334155' : '#cbd5e1';
      const blue = '#3b82f6';
      const green = '#10b981';
      const amber = isDark ? '#fbbf24' : '#d97706';

      const cx = W / 2;
      const cy = H / 2;
      const R = Math.min(W, H) * 0.37;
      const rad = (deg * Math.PI) / 180;

      // Unit circle
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Axes
      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(14, cy);
      ctx.lineTo(W - 14, cy);
      ctx.moveTo(cx, 12);
      ctx.lineTo(cx, H - 12);
      ctx.stroke();

      ctx.fillStyle = muted;
      ctx.font = '11px "Noto Sans Bengali", sans-serif';
      ctx.fillText('I (All)', cx + R * 0.5, cy - R * 0.8);
      ctx.fillText('II (Sin)', Math.max(8, cx - R * 1.08), cy - R * 0.8);
      ctx.fillText('III (Tan)', Math.max(8, cx - R * 1.1), cy + R * 0.94);
      ctx.fillText('IV (Cos)', cx + R * 0.42, cy + R * 0.94);

      // Original triangle in Q1
      const a = R * Math.cos(rad);
      const b = R * Math.sin(rad);
      const px = cx + a;
      const py = cy - b;

      ctx.fillStyle = isDark ? 'rgba(59,130,246,0.14)' : 'rgba(59,130,246,0.1)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, cy);
      ctx.lineTo(px, py);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = blue;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, cy);
      ctx.stroke();

      ctx.strokeStyle = green;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(px, cy);
      ctx.lineTo(px, py);
      ctx.stroke();

      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.setLineDash([]);

      // Transformed triangle QOM
      const dx = active.sx * (active.swap ? b : a);
      const dy = active.sy * (active.swap ? a : b);
      const qx = cx + dx;
      const qy = cy - dy;

      ctx.fillStyle = isDark ? 'rgba(251,191,36,0.2)' : 'rgba(217,119,6,0.16)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(qx, cy);
      ctx.lineTo(qx, qy);
      ctx.closePath();
      ctx.fill();

      // Horizontal leg OM
      ctx.strokeStyle = active.swap ? green : blue;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(qx, cy);
      ctx.stroke();

      // Vertical leg QM
      ctx.strokeStyle = active.swap ? blue : green;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(qx, cy);
      ctx.lineTo(qx, qy);
      ctx.stroke();

      // Hypotenuse OQ
      ctx.strokeStyle = fg;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(qx, qy);
      ctx.stroke();

      // Sweep angle arc
      const totalDeg = active.n * 90 + active.sign * deg;
      const totalRad = (totalDeg * Math.PI) / 180;
      ctx.strokeStyle = amber;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, -totalRad, true);
      ctx.stroke();

      // Dots & labels
      ctx.fillStyle = muted;
      ctx.beginPath();
      ctx.arc(px, py, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = amber;
      ctx.beginPath();
      ctx.arc(qx, qy, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = 'bold 12px sans-serif';
      ctx.fillStyle = muted;
      ctx.fillText('P', Math.min(px + 5, W - 14), Math.max(py - 3, 14));
      ctx.fillStyle = fg;
      ctx.fillText(
        'Q',
        Math.max(8, Math.min(qx + (dx >= 0 ? 6 : -15), W - 16)),
        Math.max(14, Math.min(qy + (dy >= 0 ? -5 : 14), H - 8))
      );
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [active, deg, isDark]);

  const xExpr = `${active.sx > 0 ? '+' : '−'}${active.swap ? 'y' : 'x'}`;
  const yExpr = `${active.sy > 0 ? '+' : '−'}${active.swap ? 'x' : 'y'}`;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-4 space-y-3">
      <div className="text-sm font-bold text-[var(--fg)]">
        লাইভ এক্স-রে: কখন ত্রিভুজের ভূমি-লম্ব অদল-বদল (Swap) হয়?
      </div>

      {/* Touch-friendly angle selector */}
      <div className="flex flex-wrap gap-1.5">
        {CASES.map((item) => {
          const on = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`min-h-[38px] px-2.5 rounded-lg border font-mono text-xs font-semibold cursor-pointer transition-colors ${
                on
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                  : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)] text-xs">
        <div className="flex items-center gap-2.5 flex-1 min-w-[180px]">
          <span className="text-[var(--muted)] shrink-0">সূক্ষ্মকোণ θ:</span>
          <input
            type="range"
            min="15"
            max="70"
            value={deg}
            onChange={(e) => setDeg(Number(e.target.value))}
            aria-label="সূক্ষ্মকোণ থিটা"
          />
          <span className="font-mono font-bold text-[var(--fg)] w-9 text-right tabular-nums">{deg}°</span>
        </div>
        <span
          className={`px-2.5 py-1 rounded-lg font-semibold text-xs ${
            active.swap
              ? 'bg-amber-500/15 text-[var(--warning)]'
              : 'bg-blue-500/15 text-[var(--primary)]'
          }`}
        >
          {active.swap ? `n = ${active.n} (বিজোড়) → ভূমি-লম্ব বদল!` : `n = ${active.n} (জোড়) → অনুপাত একই`}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-6 flex justify-center">
          <canvas ref={canvasRef} className="w-full max-w-[270px] h-[240px] block" />
        </div>
        <div className="sm:col-span-6 space-y-2 text-xs sm:text-sm">
          <div className="p-3 rounded-xl bg-[var(--card)] border border-[var(--card-border)] space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="font-mono font-bold text-[var(--fg)]">
                {active.label} = {active.n}×90° {active.sign > 0 ? '+' : '−'} θ
              </span>
              <span className="px-2 py-0.5 rounded bg-[var(--secondary)] text-[var(--secondary-fg)] text-xs font-medium">
                {active.quad}
              </span>
            </div>
            <div className="font-mono text-xs text-[var(--primary)]">
              নতুন বিন্দু Q(x′, y′) = ({xExpr}, {yExpr})
            </div>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              {active.swap
                ? 'ত্রিভুজটি ৯০°-এর বিজোড় গুণিতক ঘুরে দাঁড়ানো থেকে শুয়ে পড়েছে—নীল বাহু (x) লম্ব ও সবুজ বাহু (y) ভূমি হয়েছে! তাই sin ↔ cos, tan ↔ cot বদলে যায়।'
                : 'ত্রিভুজটির শোয়া-দাঁড়ানো ভঙ্গি ঠিক আছে—নীল বাহু (x) ভূমিতে ও সবুজ বাহু (y) লম্বেই রয়েছে! শুধু চতুর্ভাগ দেখে চিহ্ন বসালেই হলো।'}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[var(--card)] border border-[var(--card-border)] space-y-1.5 font-mono text-xs">
            {[
              ['sin', active.sin],
              ['cos', active.cos],
              ['tan', active.tan],
            ].map(([fn, res]) => (
              <div key={fn} className="flex justify-between gap-2">
                <span>
                  {fn}({active.label})
                </span>
                <span className={`font-bold ${res.startsWith('−') ? 'text-[var(--danger)]' : 'text-[var(--success)]'}`}>
                  {res}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 text-xs text-[var(--muted)] px-1">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 rounded bg-blue-500 inline-block" /> মূল ভূমি x
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 rounded bg-emerald-500 inline-block" /> মূল লম্ব y
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
