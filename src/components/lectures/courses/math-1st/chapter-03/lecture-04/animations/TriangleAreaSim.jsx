"use client";

import React, { useEffect, useRef, useState } from 'react';

const PRESETS = [
  { lbl: 'ঘড়ির বিপরীত (+)', A: { x: 1, y: 4 }, B: { x: -2, y: 1 }, C: { x: 3, y: 1 } },
  { lbl: 'ঘড়ির দিকে (−)', A: { x: 1, y: 4 }, B: { x: 3, y: 1 }, C: { x: -2, y: 1 } },
  { lbl: 'সমরেখ (= 0)', A: { x: -2, y: 0 }, B: { x: 1, y: 1.5 }, C: { x: 4, y: 3 } },
  { lbl: 'মূলবিন্দু O(0,0)', A: { x: 0, y: 0 }, B: { x: 4, y: 1 }, C: { x: 1, y: 4 } },
];

export default function TriangleAreaSim({ isDark }) {
  const canvasRef = useRef(null);
  const [pts, setPts] = useState({ A: { x: 1, y: 4 }, B: { x: -2, y: 1 }, C: { x: 3, y: 1 } });
  const [showTrap, setShowTrap] = useState(true);
  const dragRef = useRef(null);

  const getScale = (w, h) => ({ cx: w / 2, cy: h * 0.64, u: Math.min(w, h) / 10.5 });

  const signed =
    0.5 *
    (pts.A.x * (pts.B.y - pts.C.y) +
      pts.B.x * (pts.C.y - pts.A.y) +
      pts.C.x * (pts.A.y - pts.B.y));
  const absA = Math.abs(signed);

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
      const toC = (p) => ({ x: cx + p.x * u, y: cy - p.y * u });

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        c2: isDark ? '#34d399' : '#059669',
        c3: isDark ? '#fbbf24' : '#d97706',
        err: isDark ? '#f87171' : '#dc2626',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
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
      ctx.beginPath(); ctx.moveTo(8, cy); ctx.lineTo(w - 8, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 8); ctx.lineTo(cx, h - 8); ctx.stroke();

      const cA = toC(pts.A);
      const cB = toC(pts.B);
      const cC = toC(pts.C);

      if (showTrap) {
        ctx.strokeStyle = pal.muted;
        ctx.lineWidth = 1.1;
        ctx.setLineDash([3, 3]);
        [cA, cB, cC].forEach((p) => {
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x, cy); ctx.stroke();
        });
        ctx.setLineDash([]);
      }

      ctx.fillStyle =
        absA < 0.01
          ? 'rgba(245,158,11,0.12)'
          : signed > 0
            ? 'rgba(16,185,129,0.16)'
            : 'rgba(239,68,68,0.16)';
      ctx.strokeStyle = absA < 0.01 ? pal.c3 : signed > 0 ? pal.c2 : pal.err;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cA.x, cA.y); ctx.lineTo(cB.x, cB.y); ctx.lineTo(cC.x, cC.y); ctx.closePath();
      ctx.fill();
      ctx.stroke();

      [
        { c: cA, l: 'A', col: pal.primary },
        { c: cB, l: 'B', col: pal.c2 },
        { c: cC, l: 'C', col: pal.c3 },
      ].forEach((v) => {
        ctx.fillStyle = v.col;
        ctx.beginPath(); ctx.arc(v.c.x, v.c.y, 7.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = pal.fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText(v.l, Math.max(6, Math.min(w - 16, v.c.x + 9)), Math.max(14, Math.min(h - 6, v.c.y - 6)));
      });
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [pts, showTrap, signed, absA, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <span className="text-xs sm:text-sm font-bold text-[var(--fg)]">ক্ষেত্রফল ও ক্রম (Anti-clockwise বনাম Clockwise) ল্যাব</span>
        <label className="min-h-[38px] inline-flex items-center gap-2 text-xs text-[var(--muted)] cursor-pointer select-none">
          <input type="checkbox" checked={showTrap} onChange={(e) => setShowTrap(e.target.checked)} className="w-4 h-4 accent-[var(--primary)]" />
          <span>ট্রাপিজিয়াম লম্ব দেখাও</span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 relative rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const { cx, cy, u } = getScale(rect.width, rect.height);
              const ex = e.clientX - rect.left;
              const ey = e.clientY - rect.top;
              const dA = Math.hypot(ex - (cx + pts.A.x * u), ey - (cy - pts.A.y * u));
              const dB = Math.hypot(ex - (cx + pts.B.x * u), ey - (cy - pts.B.y * u));
              const dC = Math.hypot(ex - (cx + pts.C.x * u), ey - (cy - pts.C.y * u));
              dragRef.current = dA <= dB && dA <= dC ? 'A' : dB <= dC ? 'B' : 'C';
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!dragRef.current) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const { cx, cy, u } = getScale(rect.width, rect.height);
              const mx = Math.max(-4.5, Math.min(4.5, Math.round(((e.clientX - rect.left - cx) / u) * 2) / 2));
              const my = Math.max(-2.5, Math.min(5, Math.round(((cy - (e.clientY - rect.top)) / u) * 2) / 2));
              const key = dragRef.current;
              setPts((prev) => ({ ...prev, [key]: { x: mx, y: my } }));
            }}
            onPointerUp={() => { dragRef.current = null; }}
            onPointerCancel={() => { dragRef.current = null; }}
            className="w-full block cursor-grab active:cursor-grabbing"
            style={{ height: 270, touchAction: 'none' }}
          />
          <div className="absolute bottom-2 left-2.5 text-xs text-[var(--muted)] bg-[var(--surface)]/85 px-2 py-0.5 rounded pointer-events-none">
            A, B বা C ড্র্যাগ করে চিহ্ন ও ক্ষেত্রফল দেখুন
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-0.5 font-mono">
              <div className="flex justify-between"><span className="text-[var(--muted)]">A</span><span>({pts.A.x.toFixed(1)}, {pts.A.y.toFixed(1)})</span></div>
              <div className="flex justify-between"><span className="text-[var(--muted)]">B</span><span>({pts.B.x.toFixed(1)}, {pts.B.y.toFixed(1)})</span></div>
              <div className="flex justify-between"><span className="text-[var(--muted)]">C</span><span>({pts.C.x.toFixed(1)}, {pts.C.y.toFixed(1)})</span></div>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
              <div className="flex justify-between"><span className="text-[var(--muted)]">চিহ্নযুক্ত মান</span><span className="font-mono font-bold">{(signed >= 0 ? '+' : '') + signed.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm"><span className="font-semibold">প্রকৃত ক্ষেত্রফল</span><span className="font-mono font-bold text-[var(--primary)]">{absA.toFixed(2)} বর্গ একক</span></div>
              <div className={`pt-1 border-t border-[var(--card-border)] font-semibold ${absA < 0.01 ? 'text-[var(--warning)]' : signed > 0 ? 'text-[var(--success)]' : 'text-[var(--danger)]'}`}>
                {absA < 0.01
                  ? 'ক্ষেত্রফল = 0 ⇒ তিনটি বিন্দু সমরেখ!'
                  : signed > 0
                    ? 'ঘড়ির কাঁটার বিপরীত (+)'
                    : 'ঘড়ির কাঁটার দিকে (−) · মাইনাস বাদ দিয়ে ক্ষেত্রফল নেওয়া হয়'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {PRESETS.map((pr) => (
              <button
                key={pr.lbl}
                type="button"
                onClick={() => setPts({ A: pr.A, B: pr.B, C: pr.C })}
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
