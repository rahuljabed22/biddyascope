"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function InterceptFormSim({ isDark }) {
  const canvasRef = useRef(null);
  const [a, setA] = useState(4);
  const [b, setB] = useState(3);

  const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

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
      const cx = w / 2;
      const cy = h / 2;
      const sc = Math.min(w / 13, h / 12.2);
      const toX = (x) => cx + x * sc;
      const toY = (y) => cy - y * sc;

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        success: isDark ? '#34d399' : '#059669',
        warning: isDark ? '#fbbf24' : '#d97706',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -6; i <= 6; i++) {
        ctx.beginPath(); ctx.moveTo(toX(i), 8); ctx.lineTo(toX(i), h - 8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(8, toY(i)); ctx.lineTo(w - 8, toY(i)); ctx.stroke();
      }

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(8, cy); ctx.lineTo(w - 8, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 8); ctx.lineTo(cx, h - 8); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 18, cy - 6);
      ctx.fillText('Y', cx + 6, 17);
      ctx.fillText('O', cx - 14, cy + 14);

      // Shaded triangle OAB
      ctx.fillStyle = isDark ? 'rgba(251,191,36,0.16)' : 'rgba(217,119,6,0.14)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(toX(a), cy);
      ctx.lineTo(cx, toY(b));
      ctx.closePath();
      ctx.fill();

      // Intercept segments OA and OB
      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(toX(a), cy); ctx.stroke();

      ctx.strokeStyle = pal.success;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, toY(b)); ctx.stroke();

      // Full extended line
      const dx = -a;
      const dy = b;
      const norm = Math.hypot(dx, dy) || 1;
      const ux = dx / norm;
      const uy = dy / norm;
      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(toX(a - ux * 15), toY(-uy * 15));
      ctx.lineTo(toX(a + ux * 15), toY(uy * 15));
      ctx.stroke();

      // Midpoint M
      const mx = a / 2;
      const my = b / 2;
      ctx.fillStyle = pal.warning;
      ctx.beginPath(); ctx.arc(toX(mx), toY(my), 4.5, 0, Math.PI * 2); ctx.fill();

      // Points A and B
      ctx.fillStyle = pal.primary;
      ctx.beginPath(); ctx.arc(toX(a), cy, 5.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.success;
      ctx.beginPath(); ctx.arc(cx, toY(b), 5.2, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = pal.fg;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      const axPos = Math.max(8, Math.min(w - 60, toX(a) + (a > 0 ? 4 : -54)));
      ctx.fillText(`A(${fmt(a)},0)`, axPos, cy + (b > 0 ? 15 : -8));
      const bxPos = Math.max(8, Math.min(w - 60, cx + (a > 0 ? -56 : 8)));
      ctx.fillText(`B(0,${fmt(b)})`, bxPos, toY(b) + (b > 0 ? -7 : 15));
      ctx.fillStyle = pal.warning;
      ctx.fillText('M', toX(mx) + 6, toY(my) - 5);
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [a, b, isDark]);

  const sA = a < 0 ? `(${fmt(a)})` : fmt(a);
  const sB = b < 0 ? `(${fmt(b)})` : fmt(b);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ ছেদিতাংশ আকার: x/a + y/b = 1</div>
        <div className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-[var(--primary)]">
          x/{sA} + y/{sB} = 1
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 240, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2.5">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[var(--muted)]">x-অক্ষের খণ্ডিতাংশ (a)</span>
                <span className="font-mono font-bold text-[var(--primary)]">{fmt(a)}</span>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                step="0.5"
                value={a}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setA(v === 0 ? (a > 0 ? -0.5 : 0.5) : v);
                }}
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[var(--muted)]">y-অক্ষের খণ্ডিতাংশ (b)</span>
                <span className="font-mono font-bold text-[var(--success)]">{fmt(b)}</span>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                step="0.5"
                value={b}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setB(v === 0 ? (b > 0 ? -0.5 : 0.5) : v);
                }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            <div>A = <strong>({fmt(a)}, 0)</strong> · B = <strong>(0, {fmt(b)})</strong></div>
            <div>△OAB ক্ষেত্রফল = ½|ab| = <strong className="text-[var(--warning)]">{(0.5 * Math.abs(a * b)).toFixed(2)}</strong></div>
            <div>খণ্ডিত অংশ AB = √(a²+b²) = <strong>{Math.hypot(a, b).toFixed(2)}</strong></div>
            <div>মধ্যবিন্দু M(a/2, b/2) = <strong>({fmt(a / 2)}, {fmt(b / 2)})</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}
