"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function DistanceFormSim({ isDark }) {
  const canvasRef = useRef(null);
  const [deg, setDeg] = useState(37);
  const [r, setR] = useState(3);

  const qx = 1;
  const qy = 1;
  const rad = (deg * Math.PI) / 180;
  const ct = Math.cos(rad);
  const st = Math.sin(rad);
  const dx = r * ct;
  const dy = r * st;
  const px1 = qx + dx;
  const py1 = qy + dy;
  const px2 = qx - dx;
  const py2 = qy - dy;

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
      const cx = w * 0.44;
      const cy = h * 0.56;
      const sc = Math.min(w / 14, h / 11.5);
      const toX = (x) => cx + x * sc;
      const toY = (y) => cy - y * sc;

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        success: isDark ? '#34d399' : '#059669',
        warning: isDark ? '#fbbf24' : '#d97706',
        danger: isDark ? '#f87171' : '#dc2626',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -7; i <= 8; i++) {
        ctx.beginPath(); ctx.moveTo(toX(i), 8); ctx.lineTo(toX(i), h - 8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(8, toY(i)); ctx.lineTo(w - 8, toY(i)); ctx.stroke();
      }

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(8, cy); ctx.lineTo(w - 8, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 8); ctx.lineTo(cx, h - 8); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 18, cy - 5);
      ctx.fillText('Y', cx + 6, 17);

      // Dashed circle radius r centered at Q(1,1)
      ctx.strokeStyle = isDark ? 'rgba(59,130,246,0.32)' : 'rgba(37,99,235,0.28)';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(toX(qx), toY(qy), r * sc, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      // Full line through Q
      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(toX(qx - ct * 12), toY(qy - st * 12));
      ctx.lineTo(toX(qx + ct * 12), toY(qy + st * 12));
      ctx.stroke();

      // Right triangle P_+ Q T
      ctx.fillStyle = isDark ? 'rgba(52,211,153,0.16)' : 'rgba(5,150,105,0.13)';
      ctx.beginPath();
      ctx.moveTo(toX(qx), toY(qy));
      ctx.lineTo(toX(px1), toY(qy));
      ctx.lineTo(toX(px1), toY(py1));
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(toX(qx), toY(qy)); ctx.lineTo(toX(px1), toY(qy)); ctx.stroke();
      ctx.strokeStyle = pal.success;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(toX(px1), toY(qy)); ctx.lineTo(toX(px1), toY(py1)); ctx.stroke();

      ctx.strokeStyle = pal.warning;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(toX(qx), toY(qy), 22, 0, -rad, true); ctx.stroke();

      ctx.fillStyle = pal.warning;
      ctx.beginPath(); ctx.arc(toX(qx), toY(qy), 4.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.success;
      ctx.beginPath(); ctx.arc(toX(px1), toY(py1), 5.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.danger;
      ctx.beginPath(); ctx.arc(toX(px2), toY(py2), 5.2, 0, Math.PI * 2); ctx.fill();

      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = pal.fg;
      ctx.fillText('Q(1,1)', toX(qx) - 18, toY(qy) + 16);
      ctx.fillStyle = pal.success;
      ctx.fillText('P₊(+r)', Math.max(6, Math.min(w - 48, toX(px1) + (ct >= 0 ? 6 : -44))), Math.max(14, toY(py1) - 6));
      ctx.fillStyle = pal.danger;
      ctx.fillText('P₋(−r)', Math.max(6, Math.min(w - 48, toX(px2) + (ct >= 0 ? -44 : 6))), Math.min(h - 6, toY(py2) + 15));
      ctx.fillStyle = pal.muted;
      ctx.fillText('T', toX(px1) + (ct >= 0 ? 5 : -13), toY(qy) + 13);
      ctx.fillStyle = pal.warning;
      ctx.fillText('θ', toX(qx) + Math.cos(rad / 2) * 28 - 3, toY(qy) - Math.sin(rad / 2) * 28 + 4);
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [deg, r, rad, ct, st, px1, py1, px2, py2, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ দূরত্ব আকার: (x − x₁)/cos θ = (y − y₁)/sin θ = ±r</div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => { setDeg(37); setR(3); }}
            className="min-h-[38px] px-2.5 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
          >
            ঢাল +3/4
          </button>
          <button
            type="button"
            onClick={() => { setDeg(143); setR(3.5); }}
            className="min-h-[38px] px-2.5 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
          >
            ঢাল −3/4
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 245, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2.5">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[var(--muted)]">নতিকোণ θ (0°–175°)</span>
                <span className="font-mono font-bold text-[var(--warning)]">{deg}°</span>
              </div>
              <input type="range" min="0" max="175" step="1" value={deg} onChange={(e) => setDeg(parseInt(e.target.value, 10))} />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[var(--muted)]">দূরত্ব r (উভয় দিকে)</span>
                <span className="font-mono font-bold text-[var(--primary)]">{r.toFixed(1)}</span>
              </div>
              <input type="range" min="1" max="4.5" step="0.5" value={r} onChange={(e) => setR(parseFloat(e.target.value))} />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            <div className="text-[var(--success)] font-bold">সামনে (+r): P₊ = ({px1.toFixed(2)}, {py1.toFixed(2)})</div>
            <div className="text-[var(--danger)] font-bold">পেছনে (−r): P₋ = ({px2.toFixed(2)}, {py2.toFixed(2)})</div>
            <div className="font-sans text-[var(--muted)] pt-0.5">QT = r cos θ = {dx.toFixed(2)} · PT = r sin θ = {dy.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
