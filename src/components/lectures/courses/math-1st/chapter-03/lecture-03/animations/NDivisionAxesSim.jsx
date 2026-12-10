"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function NDivisionAxesSim({ isDark }) {
  const canvasRef = useRef(null);
  const [seg, setSeg] = useState({ a: { x: -2, y: -1 }, b: { x: 7, y: 5 } });
  const [n, setN] = useState(3);
  const [showAxes, setShowAxes] = useState(true);

  const stepX = (seg.b.x - seg.a.x) / n;
  const stepY = (seg.b.y - seg.a.y) / n;
  const rx = -seg.a.y / seg.b.y;
  const ry = -seg.a.x / seg.b.x;

  const pts = [];
  for (let r = 1; r < n; r++) {
    pts.push(`C${r}(${(seg.a.x + r * stepX).toFixed(1)}, ${(seg.a.y + r * stepY).toFixed(1)})`);
  }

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
      ctx.clearRect(0, 0, w, h);

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        c2: isDark ? '#34d399' : '#059669',
        c3: isDark ? '#fbbf24' : '#d97706',
        c4: isDark ? '#c084fc' : '#7c3aed',
        fill: isDark ? 'rgba(59,130,246,0.14)' : 'rgba(37,99,235,0.1)',
      };

      const minX = Math.min(seg.a.x, seg.b.x, 0) - 2;
      const maxX = Math.max(seg.a.x, seg.b.x, 0) + 2;
      const minY = Math.min(seg.a.y, seg.b.y, 0) - 2;
      const maxY = Math.max(seg.a.y, seg.b.y, 0) + 2;
      const span = Math.max(maxX - minX, maxY - minY, 8);
      const u = Math.min(w, h) / (span + 1.2);
      const midX = (minX + maxX) / 2;
      const midY = (minY + maxY) / 2;
      const toC = (pt) => ({ x: w / 2 + (pt.x - midX) * u, y: h / 2 - (pt.y - midY) * u });

      const o = toC({ x: 0, y: 0 });
      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(8, o.y); ctx.lineTo(w - 8, o.y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(o.x, 8); ctx.lineTo(o.x, h - 8); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 16, o.y - 5);
      ctx.fillText('Y', o.x + 5, 14);

      for (let i = 0; i < n; i++) {
        const p1 = toC({ x: seg.a.x + i * stepX, y: seg.a.y + i * stepY });
        const p2 = toC({ x: seg.a.x + (i + 1) * stepX, y: seg.a.y + (i + 1) * stepY });
        ctx.fillStyle = pal.fill;
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      const cA = toC(seg.a);
      const cB = toC(seg.b);
      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(cA.x, cA.y); ctx.lineTo(cB.x, cB.y); ctx.stroke();

      for (let r = 1; r < n; r++) {
        const cP = toC({ x: seg.a.x + r * stepX, y: seg.a.y + r * stepY });
        ctx.fillStyle = pal.c3;
        ctx.beginPath(); ctx.arc(cP.x, cP.y, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = pal.fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText(`C${r}`, cP.x - 6, cP.y - 10);
      }

      if (showAxes) {
        if (seg.b.y !== seg.a.y) {
          const tx = -seg.a.y / (seg.b.y - seg.a.y);
          if (tx >= 0 && tx <= 1) {
            const cIx = toC({ x: seg.a.x + tx * (seg.b.x - seg.a.x), y: 0 });
            ctx.fillStyle = pal.c2;
            ctx.beginPath(); ctx.arc(cIx.x, cIx.y, 5, 0, Math.PI * 2); ctx.fill();
          }
        }
        if (seg.b.x !== seg.a.x) {
          const ty = -seg.a.x / (seg.b.x - seg.a.x);
          if (ty >= 0 && ty <= 1) {
            const cIy = toC({ x: 0, y: seg.a.y + ty * (seg.b.y - seg.a.y) });
            ctx.fillStyle = pal.c4;
            ctx.beginPath(); ctx.arc(cIy.x, cIy.y, 5, 0, Math.PI * 2); ctx.fill();
          }
        }
      }

      [
        { c: cA, l: 'A' },
        { c: cB, l: 'B' },
      ].forEach((pt) => {
        ctx.fillStyle = pal.primary;
        ctx.beginPath(); ctx.arc(pt.c.x, pt.c.y, 6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = pal.fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText(pt.l, pt.c.x + 8, pt.c.y + 4);
      });
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [seg, n, showAxes, stepX, stepY, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {[2, 3, 4, 5].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setN(val)}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-mono font-semibold border cursor-pointer ${
                n === val
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              n = {val}{val === 3 ? ' (সমত্রিখণ্ডন)' : ''}
            </button>
          ))}
        </div>

        <label className="min-h-[38px] inline-flex items-center gap-2 text-xs text-[var(--muted)] cursor-pointer select-none">
          <input type="checkbox" checked={showAxes} onChange={(e) => setShowAxes(e.target.checked)} className="w-4 h-4 accent-[var(--primary)]" />
          <span>অক্ষের ছেদবিন্দু দেখাও</span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 265, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
              <div className="flex justify-between"><span className="text-[var(--muted)]">রেখাংশ AB</span><span className="font-mono font-semibold">A({seg.a.x},{seg.a.y}), B({seg.b.x},{seg.b.y})</span></div>
              <div className="flex justify-between"><span className="text-[var(--muted)]">প্রতি সিঁড়ি (h, k)</span><span className="font-mono font-bold text-[var(--primary)]">h = {stepX.toFixed(2)}, k = {stepY.toFixed(2)}</span></div>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
              <div className="font-semibold text-[var(--fg)]">বিভক্তকারী বিন্দুসমূহ:</div>
              <div className="font-mono text-[var(--muted)] leading-relaxed">{pts.join(' · ')}</div>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-0.5 text-[var(--muted)]">
              <div>x-অক্ষ (−y₁/y₂ = {rx.toFixed(2)}): <strong>{rx > 0 ? 'অন্তর্বিভক্তি' : 'বহির্বিভক্তি'}</strong></div>
              <div>y-অক্ষ (−x₁/x₂ = {ry.toFixed(2)}): <strong>{ry > 0 ? 'অন্তর্বিভক্তি' : 'বহির্বিভক্তি'}</strong></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setSeg({ a: { x: -2, y: -1 }, b: { x: 7, y: 5 } })}
              className="min-h-[38px] px-2 rounded-lg text-xs font-mono border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
            >
              A(−2,−1), B(7,5)
            </button>
            <button
              type="button"
              onClick={() => setSeg({ a: { x: 2, y: -4 }, b: { x: -3, y: 6 } })}
              className="min-h-[38px] px-2 rounded-lg text-xs font-mono border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
            >
              A(2,−4), B(−3,6)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
