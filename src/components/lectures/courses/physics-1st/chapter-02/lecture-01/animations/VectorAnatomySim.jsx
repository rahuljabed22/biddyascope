"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function VectorAnatomySim({ isDark }) {
  const [mag, setMag] = useState(5.0);
  const [angDeg, setAngDeg] = useState(30);
  const canvasRef = useRef(null);
  const draggingRef = useRef(false);

  const getGeom = (w, h) => ({
    ox: w * 0.40,
    oy: h * 0.56,
    unit: Math.min(w * 0.082, h * 0.145),
  });

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = 225;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const fg = isDark ? '#f1f5f9' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#475569';
      const grid = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)';
      const axis = isDark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.22)';
      const primary = '#3b82f6';
      const tailCol = '#f59e0b';
      const headCol = '#10b981';
      const lineOfAction = isDark ? 'rgba(96,165,250,0.34)' : 'rgba(59,130,246,0.28)';

      const { ox, oy, unit } = getGeom(w, h);

      ctx.strokeStyle = grid;
      ctx.lineWidth = 1;
      for (let x = ox % unit; x < w; x += unit) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = oy % unit; y < h; y += unit) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      ctx.strokeStyle = axis;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(16, oy); ctx.lineTo(w - 16, oy); ctx.stroke();

      const rad = (angDeg * Math.PI) / 180;
      const dx = Math.cos(rad);
      const dy = -Math.sin(rad);
      const px = ox + mag * unit * dx;
      const py = oy + mag * unit * dy;

      ctx.save();
      ctx.strokeStyle = lineOfAction;
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(ox - dx * 220, oy - dy * 220);
      ctx.lineTo(ox + dx * 280, oy + dy * 280);
      ctx.stroke();
      ctx.restore();

      if (angDeg > 0 && angDeg < 360) {
        ctx.save();
        ctx.strokeStyle = muted;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(ox, oy, 24, -rad, 0);
        ctx.stroke();
        ctx.fillStyle = muted;
        ctx.font = '12px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${Math.round(angDeg)}°`, ox + 36 * Math.cos(rad / 2), oy - 36 * Math.sin(rad / 2) + 4);
        ctx.restore();
      }

      ctx.strokeStyle = primary;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(px, py); ctx.stroke();

      const nx = -dy;
      const ny = dx;
      ctx.strokeStyle = fg;
      ctx.lineWidth = 1.4;
      for (let i = 1; i < mag; i++) {
        const tx = ox + i * unit * dx;
        const ty = oy + i * unit * dy;
        ctx.beginPath(); ctx.moveTo(tx - nx * 4, ty - ny * 4); ctx.lineTo(tx + nx * 4, ty + ny * 4); ctx.stroke();
      }

      const head = 11;
      const a = Math.atan2(py - oy, px - ox);
      ctx.fillStyle = primary;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - head * Math.cos(a - 0.38), py - head * Math.sin(a - 0.38));
      ctx.lineTo(px - head * Math.cos(a + 0.38), py - head * Math.sin(a + 0.38));
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = tailCol;
      ctx.beginPath(); ctx.arc(ox, oy, 5, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = headCol;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2); ctx.stroke();

      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = tailCol;
      ctx.textAlign = 'right';
      ctx.fillText('O (পাদবিন্দু)', ox - 8, oy + 17);

      ctx.fillStyle = headCol;
      const rightSpace = px < w - 110;
      ctx.textAlign = rightSpace ? 'left' : 'right';
      ctx.fillText('P (শীর্ষবিন্দু)', rightSpace ? px + 13 : px - 13, py < 26 ? py + 18 : py - 10);

      const mx = Math.max(54, Math.min(w - 54, (ox + px) / 2 + nx * 16));
      const my = Math.max(18, Math.min(h - 12, (oy + py) / 2 + ny * 16));
      ctx.fillStyle = primary;
      ctx.textAlign = 'center';
      ctx.fillText(`A⃗ (মান ${mag.toFixed(1)})`, mx, my);

      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = muted;
      ctx.textAlign = 'left';
      ctx.fillText('ড্যাশ রেখা = ধারক রেখা', 10, 18);
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [mag, angDeg, isDark]);

  const updateFromPointer = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const { ox, oy, unit } = getGeom(rect.width, rect.height);
    const dx = x - ox;
    const dy = oy - y;
    const dist = Math.hypot(dx, dy) / unit;
    setMag(Math.max(1, Math.min(6, Math.round(dist * 2) / 2)));
    let a = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (a < 0) a += 360;
    setAngDeg((Math.round(a / 5) * 5) % 360);
  };

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
          <label className="flex items-center gap-1.5 text-[var(--muted)]">
            <span>মান |A⃗|:</span>
            <input
              type="range"
              min="1"
              max="6"
              step="0.5"
              value={mag}
              onChange={(e) => setMag(Number(e.target.value))}
              className="w-24 accent-[var(--primary)] cursor-pointer"
            />
            <span className="font-mono font-bold text-[var(--fg)]">{mag.toFixed(1)}</span>
          </label>
          <label className="flex items-center gap-1.5 text-[var(--muted)]">
            <span>দিক θ:</span>
            <input
              type="range"
              min="0"
              max="355"
              step="5"
              value={angDeg}
              onChange={(e) => setAngDeg(Number(e.target.value))}
              className="w-24 accent-[var(--primary)] cursor-pointer"
            />
            <span className="font-mono font-bold text-[var(--fg)]">{angDeg}°</span>
          </label>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAngDeg((prev) => (prev + 45) % 360)}
            className="min-h-[38px] px-2.5 rounded-lg text-xs font-semibold border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
          >
            শুধু দিক ঘোরাও
          </button>
          <button
            type="button"
            onClick={() => setMag((prev) => (prev >= 4.5 ? 2.5 : 5.5))}
            className="min-h-[38px] px-2.5 rounded-lg text-xs font-semibold border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
          >
            শুধু মান বদলাও
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromPointer(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateFromPointer(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)] cursor-grab"
        style={{ height: 225, touchAction: 'none' }}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <span>শীর্ষবিন্দু <strong className="text-[var(--success)]">P</strong> আঙুল বা মাউস দিয়ে টেনে ঘোরাতে পারো (১ ভাগ = ১ একক)</span>
        <span className="font-mono font-semibold text-[var(--fg)]">OP = |A⃗| = {mag.toFixed(1)} একক, কোণ = {angDeg}°</span>
      </div>
    </div>
  );
}
