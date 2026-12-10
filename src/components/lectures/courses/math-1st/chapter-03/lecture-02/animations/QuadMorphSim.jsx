"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function QuadMorphSim({ isDark }) {
  const canvasRef = useRef(null);
  const [a, setA] = useState(5);
  const [b, setB] = useState(5);
  const [ang, setAng] = useState(90);

  const rad = (ang * Math.PI) / 180;
  const dx = b * Math.cos(rad);
  const dy = b * Math.sin(rad);
  const dAC = Math.hypot(a + dx, dy);
  const dBD = Math.hypot(dx - a, dy);
  const eqSides = Math.abs(a - b) < 0.05;
  const eqDiag = Math.abs(dAC - dBD) < 0.05;

  let shape = 'সামান্তরিক — বিপরীত বাহু সমান, কর্ণ অসমান';
  if (eqSides && eqDiag) shape = 'বর্গ (Square) — ৪ বাহু ও ২ কর্ণ সমান';
  else if (eqSides && !eqDiag) shape = 'রম্বস (Rhombus) — ৪ বাহু সমান, কর্ণ অসমান';
  else if (!eqSides && eqDiag) shape = 'আয়ত (Rectangle) — বিপরীত বাহু ও ২ কর্ণ সমান';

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
      const u = Math.min(w, h) / 11.5;

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        primary: isDark ? '#3b82f6' : '#2563eb',
        c2: isDark ? '#34d399' : '#059669',
        c3: isDark ? '#fbbf24' : '#d97706',
        c4: isDark ? '#c084fc' : '#7c3aed',
        fill: isDark ? 'rgba(59,130,246,0.15)' : 'rgba(37,99,235,0.11)',
      };

      ctx.clearRect(0, 0, w, h);

      const A = { x: 0, y: 0 };
      const B = { x: a, y: 0 };
      const D = { x: dx, y: dy };
      const C = { x: a + dx, y: dy };
      const midX = (A.x + C.x) / 2;
      const midY = (A.y + C.y) / 2;
      const toC = (pt) => ({ x: w / 2 + (pt.x - midX) * u, y: h / 2 - (pt.y - midY) * u });

      const cA = toC(A);
      const cB = toC(B);
      const cC = toC(C);
      const cD = toC(D);

      ctx.fillStyle = pal.fill;
      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cA.x, cA.y); ctx.lineTo(cB.x, cB.y); ctx.lineTo(cC.x, cC.y); ctx.lineTo(cD.x, cD.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.setLineDash([5, 3]);
      ctx.lineWidth = 2.1;
      ctx.strokeStyle = eqDiag ? pal.c2 : pal.c3;
      ctx.beginPath(); ctx.moveTo(cA.x, cA.y); ctx.lineTo(cC.x, cC.y); ctx.stroke();
      ctx.strokeStyle = eqDiag ? pal.c2 : pal.c4;
      ctx.beginPath(); ctx.moveTo(cB.x, cB.y); ctx.lineTo(cD.x, cD.y); ctx.stroke();
      ctx.setLineDash([]);

      [
        { p: cA, l: 'A', ox: -14, oy: 15 },
        { p: cB, l: 'B', ox: 6, oy: 15 },
        { p: cC, l: 'C', ox: 6, oy: -6 },
        { p: cD, l: 'D', ox: -14, oy: -6 },
      ].forEach((v) => {
        ctx.fillStyle = pal.primary;
        ctx.beginPath(); ctx.arc(v.p.x, v.p.y, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText(v.l, v.p.x + v.ox, v.p.y + v.oy);
      });
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [a, b, ang, dx, dy, eqDiag, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-6 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 255, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-6 flex flex-col justify-between gap-2.5 text-xs sm:text-sm">
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2">
              <label className="block space-y-1">
                <div className="flex justify-between text-xs"><span className="text-[var(--muted)]">বাহু AB = CD (a)</span><span className="font-mono font-bold">{a.toFixed(1)}</span></div>
                <input type="range" min="3" max="7" step="0.5" value={a} onChange={(e) => setA(parseFloat(e.target.value))} />
              </label>
              <label className="block space-y-1">
                <div className="flex justify-between text-xs"><span className="text-[var(--muted)]">বাহু AD = BC (b)</span><span className="font-mono font-bold">{b.toFixed(1)}</span></div>
                <input type="range" min="3" max="7" step="0.5" value={b} onChange={(e) => setB(parseFloat(e.target.value))} />
              </label>
              <label className="block space-y-1">
                <div className="flex justify-between text-xs"><span className="text-[var(--muted)]">কোণ ∠DAB (হেলানো)</span><span className="font-mono font-bold">{ang}°</span></div>
                <input type="range" min="45" max="135" step="1" value={ang} onChange={(e) => setAng(parseInt(e.target.value, 10))} />
              </label>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1 text-xs">
              <div className="font-bold text-[var(--primary)]">{shape}</div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">কর্ণ AC / কর্ণ BD</span>
                <span className="font-mono font-semibold">{dAC.toFixed(2)} / {dBD.toFixed(2)} ({eqDiag ? 'সমান' : 'অসমান'})</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {[
              { lbl: 'বর্গ (90°)', a: 5, b: 5, ang: 90 },
              { lbl: 'রম্বস (60°)', a: 5, b: 5, ang: 60 },
              { lbl: 'আয়ত (90°)', a: 6.5, b: 4, ang: 90 },
              { lbl: 'সামান্তরিক (62°)', a: 6.5, b: 4, ang: 62 },
            ].map((pr) => (
              <button
                key={pr.lbl}
                type="button"
                onClick={() => { setA(pr.a); setB(pr.b); setAng(pr.ang); }}
                className="min-h-[38px] px-2 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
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
