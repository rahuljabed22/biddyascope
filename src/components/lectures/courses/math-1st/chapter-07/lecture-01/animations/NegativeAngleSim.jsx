"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function NegativeAngleSim({ isDark }) {
  const [deg, setDeg] = useState(35);
  const canvasRef = useRef(null);

  const rad = (deg * Math.PI) / 180;
  const cosV = Math.cos(rad);
  const sinV = Math.sin(rad);
  const tanV = Math.tan(rad);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const W = Math.max(240, rect.width);
      const H = 230;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const fg = isDark ? '#f8fafc' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#64748b';
      const border = isDark ? '#334155' : '#cbd5e1';
      const blue = isDark ? '#60a5fa' : '#2563eb';
      const green = isDark ? '#34d399' : '#059669';
      const red = isDark ? '#f87171' : '#dc2626';

      const ox = W * 0.28;
      const oy = H * 0.5;
      const R = Math.min(W * 0.44, H * 0.4);

      const px = ox + R * cosV;
      const py = oy - R * sinV;
      const qx = px;
      const qy = oy + R * sinV;

      // Dashed reference arc
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(ox, oy, R, -Math.PI * 0.54, Math.PI * 0.54);
      ctx.stroke();
      ctx.setLineDash([]);

      // Axes
      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(14, oy);
      ctx.lineTo(W - 14, oy);
      ctx.moveTo(ox, 12);
      ctx.lineTo(ox, H - 12);
      ctx.stroke();

      ctx.fillStyle = muted;
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', W - 20, oy - 6);
      ctx.fillText('Y', ox + 6, 20);
      ctx.fillText('O', ox - 15, oy + 14);

      // Shaded right triangles
      ctx.fillStyle = isDark ? 'rgba(96,165,250,0.16)' : 'rgba(37,99,235,0.12)';
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(px, oy);
      ctx.lineTo(px, py);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = isDark ? 'rgba(248,113,113,0.16)' : 'rgba(220,38,38,0.12)';
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(qx, oy);
      ctx.lineTo(qx, qy);
      ctx.closePath();
      ctx.fill();

      // Shared base ON (+x)
      ctx.strokeStyle = green;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(px, oy);
      ctx.stroke();

      // Vertical legs PN (+y) and QN (-y)
      ctx.strokeStyle = blue;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(px, oy);
      ctx.lineTo(px, py);
      ctx.stroke();

      ctx.strokeStyle = red;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(qx, oy);
      ctx.lineTo(qx, qy);
      ctx.stroke();

      // Hypotenuses OP and OQ
      ctx.strokeStyle = fg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(px, py);
      ctx.moveTo(ox, oy);
      ctx.lineTo(qx, qy);
      ctx.stroke();

      // Angle arcs
      ctx.strokeStyle = blue;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(ox, oy, 26, -rad, 0);
      ctx.stroke();

      ctx.strokeStyle = red;
      ctx.beginPath();
      ctx.arc(ox, oy, 31, 0, rad);
      ctx.stroke();

      // Points
      const dot = (x, y, col) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      };
      dot(px, py, blue);
      dot(qx, qy, red);
      dot(px, oy, green);

      // Safe non-clipped labels
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = blue;
      ctx.fillText('P(x, +y)', Math.min(px + 6, W - 62), Math.max(py - 5, 16));
      ctx.fillText('+θ', ox + 30, oy - 8);

      ctx.fillStyle = red;
      ctx.fillText('Q(x, −y)', Math.min(qx + 6, W - 64), Math.min(qy + 15, H - 6));
      ctx.fillText('−θ', ox + 34, oy + 16);

      ctx.fillStyle = green;
      ctx.fillText('N', Math.min(px + 5, W - 16), oy + 4);
      ctx.fillText('ভূমি +x', ox + Math.max(6, (px - ox) * 0.16), oy + (deg < 30 ? 28 : 16));
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [deg, isDark, cosV, sinV, rad]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="text-sm font-bold text-[var(--fg)]">
          লাইভ জ্যামিতি: (−θ) কোণে শুধু ভূমি +x অপরিবর্তিত থাকে
        </div>
        <div className="flex items-center gap-1.5">
          {[30, 45, 60].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setDeg(v)}
              className={`min-h-[38px] px-3 rounded-lg border text-xs font-mono font-semibold cursor-pointer transition-colors ${
                deg === v
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                  : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
              }`}
            >
              {v}°
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 text-xs">
        <span className="text-[var(--muted)] shrink-0">কোণ θ:</span>
        <input
          type="range"
          min="15"
          max="75"
          value={deg}
          onChange={(e) => setDeg(Number(e.target.value))}
          aria-label="কোণ থিটা পরিবর্তন"
        />
        <span className="font-mono font-bold text-[var(--fg)] w-10 text-right tabular-nums">{deg}°</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-6 flex justify-center">
          <canvas ref={canvasRef} className="w-full max-w-[300px] h-[230px] block" />
        </div>
        <div className="sm:col-span-6 space-y-2 text-xs sm:text-sm">
          <div className="p-3 rounded-xl bg-[var(--card)] border border-[var(--card-border)] space-y-1">
            <div className="font-semibold text-[var(--fg)]">X-অক্ষ আয়নায় প্রতিফলন</div>
            <div className="flex justify-between gap-2">
              <span className="text-[var(--muted)]">ভূমি (ON):</span>
              <span className="font-mono font-bold text-[var(--success)]">x′ = +x = +{cosV.toFixed(2)}r</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[var(--muted)]">লম্ব (PN → QN):</span>
              <span className="font-mono font-bold text-[var(--danger)]">y′ = −y = −{sinV.toFixed(2)}r</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[var(--card)] border border-[var(--card-border)] space-y-1.5 font-mono text-xs">
            <div className="flex justify-between gap-2">
              <span>cos(−θ) = x/r</span>
              <span className="font-bold text-[var(--success)]">+cos {deg}° = +{cosV.toFixed(3)}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span>sin(−θ) = −y/r</span>
              <span className="font-bold text-[var(--danger)]">−sin {deg}° = −{sinV.toFixed(3)}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span>tan(−θ) = −y/x</span>
              <span className="font-bold text-[var(--danger)]">−tan {deg}° = −{tanV.toFixed(3)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
