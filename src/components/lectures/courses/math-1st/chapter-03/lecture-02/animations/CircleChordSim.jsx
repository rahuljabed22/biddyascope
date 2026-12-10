"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function CircleChordSim({ isDark }) {
  const canvasRef = useRef(null);
  const [r, setR] = useState(5);
  const [d, setD] = useState(2.24);

  const dClamped = Math.min(d, r);
  const ad = Math.sqrt(Math.max(0, r * r - dClamped * dClamped));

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
      const scale = (Math.min(w, h) * 0.41) / 10;
      const pixR = r * scale;
      const pixD = dClamped * scale;
      const pixAD = ad * scale;

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        primary: isDark ? '#3b82f6' : '#2563eb',
        c1: isDark ? '#60a5fa' : '#2563eb',
        c2: isDark ? '#34d399' : '#059669',
        c3: isDark ? '#fbbf24' : '#d97706',
        tri: isDark ? 'rgba(52,211,153,0.18)' : 'rgba(16,185,129,0.16)',
        circ: isDark ? 'rgba(59,130,246,0.09)' : 'rgba(37,99,235,0.06)',
      };

      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = pal.circ;
      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(cx, cy, pixR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      const dy = cy + pixD;
      const ax = cx - pixAD;
      const bx = cx + pixAD;

      if (pixAD > 2 && pixD > 2) {
        ctx.fillStyle = pal.tri;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, dy); ctx.lineTo(ax, dy); ctx.closePath(); ctx.fill();
      }

      ctx.strokeStyle = pal.c2; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(ax, dy); ctx.lineTo(bx, dy); ctx.stroke();

      ctx.strokeStyle = pal.c3; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ax, dy); ctx.stroke();

      ctx.strokeStyle = pal.c1; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, dy); ctx.stroke();

      if (pixD > 12 && pixAD > 12) {
        ctx.strokeStyle = pal.fg; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(cx - 9, dy); ctx.lineTo(cx - 9, dy - 9); ctx.lineTo(cx, dy - 9); ctx.stroke();
      }

      ctx.fillStyle = pal.fg;
      ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('C', cx + 7, cy - 4);

      ctx.fillStyle = pal.c1;
      ctx.beginPath(); ctx.arc(cx, dy, 4, 0, Math.PI * 2); ctx.fill();
      if (pixD > 10) ctx.fillText('D', cx + 7, dy + 14);

      ctx.fillStyle = pal.c2;
      ctx.beginPath(); ctx.arc(ax, dy, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(bx, dy, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.fg;
      ctx.fillText('A', ax - 14, dy + 4);
      ctx.fillText('B', bx + 7, dy + 4);

      if (pixAD > 18) {
        ctx.fillStyle = pal.c3;
        ctx.fillText(`R=${r.toFixed(1)}`, (cx + ax) / 2 - 26, (cy + dy) / 2 - 4);
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [r, dClamped, ad, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-6 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 255, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-6 flex flex-col justify-between gap-2.5 text-xs sm:text-sm">
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2.5">
              <label className="block space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[var(--muted)]">বৃত্তের ব্যাসার্ধ R</span>
                  <span className="font-mono font-bold">{r.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="10"
                  step="0.5"
                  value={r}
                  onChange={(e) => {
                    const nextR = parseFloat(e.target.value);
                    setR(nextR);
                    if (d > nextR) setD(nextR);
                  }}
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-[var(--muted)]">কেন্দ্র থেকে দূরত্ব d = CD</span>
                  <span className="font-mono font-bold">{dClamped.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={r}
                  step="0.1"
                  value={dClamped}
                  onChange={(e) => setD(parseFloat(e.target.value))}
                />
              </label>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1 text-xs">
              <div className="flex justify-between"><span className="text-[var(--muted)]">অর্ধ-জ্যা AD = √(R² − d²)</span><span className="font-mono font-semibold">{ad.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm"><span className="font-semibold">সম্পূর্ণ জ্যা AB = 2·AD</span><span className="font-mono font-bold text-[var(--primary)]">{(2 * ad).toFixed(2)} একক</span></div>
              <div className="pt-1 border-t border-[var(--card-border)] text-[var(--muted)]">
                {dClamped < 0.05
                  ? 'd = 0 হলে জ্যাটি কেন্দ্রগামী বৃহত্তম জ্যা (ব্যাস = 2R) হয়।'
                  : Math.abs(r - dClamped) < 0.05
                    ? 'd = R হলে জ্যা-এর দৈর্ঘ্য শূন্য—রেখাটি বৃত্তের স্পর্শক হয়ে যায়।'
                    : 'কেন্দ্র থেকে দূরত্ব d কমলে জ্যা বড় হয়, বাড়লে ছোট হয়।'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { lbl: 'R=5, d=√5', r: 5, d: 2.24 },
              { lbl: 'R=10, d=√90', r: 10, d: 9.49 },
              { lbl: 'ব্যাস (d=0)', r: 6, d: 0 },
            ].map((pr) => (
              <button
                key={pr.lbl}
                type="button"
                onClick={() => { setR(pr.r); setD(pr.d); }}
                className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
              >
                {pr.lbl}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
