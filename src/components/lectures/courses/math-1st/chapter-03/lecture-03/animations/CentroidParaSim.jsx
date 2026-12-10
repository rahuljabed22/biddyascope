"use client";

import React, { useEffect, useRef, useState } from 'react';

const INIT = { A: { x: -3, y: -2 }, B: { x: 2.5, y: -2 }, C: { x: 1.5, y: 3 } };

export default function CentroidParaSim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState('centroid');
  const [showMid, setShowMid] = useState(true);
  const [pts, setPts] = useState(INIT);
  const dragRef = useRef(null);

  const getScale = (w, h) => ({ cx: w / 2, cy: h / 2, u: Math.min(w, h) / 11 });

  const G = {
    x: (pts.A.x + pts.B.x + pts.C.x) / 3,
    y: (pts.A.y + pts.B.y + pts.C.y) / 3,
  };
  const D4 = {
    x: pts.A.x + pts.C.x - pts.B.x,
    y: pts.A.y + pts.C.y - pts.B.y,
  };
  const Omid = {
    x: (pts.A.x + pts.C.x) / 2,
    y: (pts.A.y + pts.C.y) / 2,
  };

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
        c4: isDark ? '#c084fc' : '#7c3aed',
        fill: isDark ? 'rgba(59,130,246,0.13)' : 'rgba(37,99,235,0.09)',
        midFill: isDark ? 'rgba(192,132,252,0.18)' : 'rgba(124,58,237,0.14)',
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
      ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(8, cy); ctx.lineTo(w - 8, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 8); ctx.lineTo(cx, h - 8); ctx.stroke();

      const cA = toC(pts.A);
      const cB = toC(pts.B);
      const cC = toC(pts.C);

      if (tab === 'centroid') {
        ctx.fillStyle = pal.fill;
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(cA.x, cA.y); ctx.lineTo(cB.x, cB.y); ctx.lineTo(cC.x, cC.y); ctx.closePath();
        ctx.fill();
        ctx.stroke();

        const cD = toC({ x: (pts.B.x + pts.C.x) / 2, y: (pts.B.y + pts.C.y) / 2 });
        const cE = toC({ x: (pts.C.x + pts.A.x) / 2, y: (pts.C.y + pts.A.y) / 2 });
        const cF = toC({ x: (pts.A.x + pts.B.x) / 2, y: (pts.A.y + pts.B.y) / 2 });

        if (showMid) {
          ctx.fillStyle = pal.midFill;
          ctx.strokeStyle = pal.c4;
          ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(cD.x, cD.y); ctx.lineTo(cE.x, cE.y); ctx.lineTo(cF.x, cF.y); ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        ctx.strokeStyle = pal.c2;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        [[cA, cD], [cB, cE], [cC, cF]].forEach(([p1, p2]) => {
          ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        });
        ctx.setLineDash([]);

        const cG = toC(G);
        ctx.fillStyle = pal.c3;
        ctx.beginPath(); ctx.arc(cG.x, cG.y, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.8; ctx.stroke();
        ctx.fillStyle = pal.fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('G', cG.x + 8, cG.y - 6);
      } else {
        const cD4 = toC(D4);
        ctx.fillStyle = pal.fill;
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cA.x, cA.y); ctx.lineTo(cB.x, cB.y); ctx.lineTo(cC.x, cC.y); ctx.lineTo(cD4.x, cD4.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.lineWidth = 1.7;
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = pal.c2;
        ctx.beginPath(); ctx.moveTo(cA.x, cA.y); ctx.lineTo(cC.x, cC.y); ctx.stroke();
        ctx.strokeStyle = pal.c3;
        ctx.beginPath(); ctx.moveTo(cB.x, cB.y); ctx.lineTo(cD4.x, cD4.y); ctx.stroke();
        ctx.setLineDash([]);

        const cO = toC(Omid);
        ctx.fillStyle = pal.c3;
        ctx.beginPath(); ctx.arc(cO.x, cO.y, 4.5, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = pal.c4;
        ctx.beginPath(); ctx.arc(cD4.x, cD4.y, 7, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.8; ctx.stroke();
        ctx.fillStyle = pal.fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('D', Math.max(6, Math.min(w - 16, cD4.x - 16)), Math.max(14, Math.min(h - 6, cD4.y - 8)));
      }

      [
        { c: cA, l: 'A', col: pal.primary },
        { c: cB, l: 'B', col: pal.c2 },
        { c: cC, l: 'C', col: pal.primary },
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
  }, [tab, showMid, pts, G.x, G.y, D4.x, D4.y, Omid.x, Omid.y, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setTab('centroid')}
            className={`min-h-[38px] px-3 rounded-lg text-xs sm:text-sm font-medium border cursor-pointer ${
              tab === 'centroid'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            ভরকেন্দ্র (G)
          </button>
          <button
            type="button"
            onClick={() => setTab('para')}
            className={`min-h-[38px] px-3 rounded-lg text-xs sm:text-sm font-medium border cursor-pointer ${
              tab === 'para'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            সামান্তরিকের ৪র্থ শীর্ষ (D)
          </button>
        </div>

        {tab === 'centroid' && (
          <label className="min-h-[38px] inline-flex items-center gap-2 text-xs text-[var(--muted)] cursor-pointer select-none">
            <input type="checkbox" checked={showMid} onChange={(e) => setShowMid(e.target.checked)} className="w-4 h-4 accent-[var(--primary)]" />
            <span>মধ্যবিন্দু ত্রিভুজ △DEF দেখাও</span>
          </label>
        )}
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
              const my = Math.max(-4.5, Math.min(4.5, Math.round(((cy - (e.clientY - rect.top)) / u) * 2) / 2));
              const key = dragRef.current;
              setPts((prev) => ({ ...prev, [key]: { x: mx, y: my } }));
            }}
            onPointerUp={() => { dragRef.current = null; }}
            onPointerCancel={() => { dragRef.current = null; }}
            className="w-full block cursor-grab active:cursor-grabbing"
            style={{ height: 270, touchAction: 'none' }}
          />
          <div className="absolute bottom-2 left-2.5 text-xs text-[var(--muted)] bg-[var(--surface)]/85 px-2 py-0.5 rounded pointer-events-none">
            শীর্ষ A, B বা C ড্র্যাগ করে সরান
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
              <div className="flex justify-between"><span className="text-[var(--muted)]">A</span><span className="font-mono font-semibold">({pts.A.x.toFixed(1)}, {pts.A.y.toFixed(1)})</span></div>
              <div className="flex justify-between"><span className="text-[var(--muted)]">B</span><span className="font-mono font-semibold">({pts.B.x.toFixed(1)}, {pts.B.y.toFixed(1)})</span></div>
              <div className="flex justify-between"><span className="text-[var(--muted)]">C</span><span className="font-mono font-semibold">({pts.C.x.toFixed(1)}, {pts.C.y.toFixed(1)})</span></div>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1">
              <div className="font-bold text-[var(--primary)]">
                {tab === 'centroid' ? 'ভরকেন্দ্র G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3)' : 'চতুর্থ শীর্ষ D = A + C − B'}
              </div>
              <div className="font-mono text-sm font-bold text-[var(--fg)]">
                {tab === 'centroid'
                  ? `G(${G.x.toFixed(2)}, ${G.y.toFixed(2)})`
                  : `D(${D4.x.toFixed(1)}, ${D4.y.toFixed(1)})`}
              </div>
              <div className="text-[var(--muted)] leading-relaxed">
                {tab === 'centroid'
                  ? 'AG : GD = 2 : 1 · মূল ত্রিভুজ △ABC ও মধ্যবিন্দু ত্রিভুজ △DEF উভয়েরই ভরকেন্দ্র ঠিক একই বিন্দু G।'
                  : `উভয় কর্ণ AC ও BD-এর সাধারণ মধ্যবিন্দু O(${Omid.x.toFixed(2)}, ${Omid.y.toFixed(2)})`}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPts(INIT)}
            className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
          >
            রিসেট করুন
          </button>
        </div>
      </div>
    </div>
  );
}
