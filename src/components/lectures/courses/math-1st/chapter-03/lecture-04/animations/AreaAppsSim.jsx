"use client";

import React, { useEffect, useRef, useState } from 'react';

const INIT = {
  A: { x: -1, y: 3.5 },
  B: { x: -3.5, y: -0.5 },
  C: { x: 2.5, y: -0.5 },
  rC: { x: -1, y: 2.5 },
  rD: { x: 1.5, y: -3 },
};
const rA = { x: -3.5, y: 0 };
const rB = { x: 3.5, y: 0 };

function signedArea(p1, p2, p3) {
  return 0.5 * (p1.x * (p2.y - p3.y) + p2.x * (p3.y - p1.y) + p3.x * (p1.y - p2.y));
}

export default function AreaAppsSim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState('alt');
  const [pts, setPts] = useState(INIT);
  const dragRef = useRef(null);

  const getScale = (w, h) => ({ cx: w / 2, cy: h / 2, u: Math.min(w, h) / 10 });

  const abLen = Math.hypot(pts.B.x - pts.A.x, pts.B.y - pts.A.y);
  const area = Math.abs(signedArea(pts.A, pts.B, pts.C));
  const alt = abLen > 1e-4 ? (2 * area) / abLen : 0;

  const sABC = signedArea(rA, rB, pts.rC);
  const sABD = signedArea(rA, rB, pts.rD);
  const ratio = Math.abs(sABD) > 1e-4 ? -sABC / sABD : NaN;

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
        primary: isDark ? '#3b82f6' : '#2563eb',
        c2: isDark ? '#34d399' : '#059669',
        c3: isDark ? '#fbbf24' : '#d97706',
        c4: isDark ? '#c084fc' : '#7c3aed',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath(); ctx.moveTo(cx + i * u, 0); ctx.lineTo(cx + i * u, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, cy - i * u); ctx.lineTo(w, cy - i * u); ctx.stroke();
      }

      if (tab === 'alt') {
        const cA = toC(pts.A);
        const cB = toC(pts.B);
        const cC = toC(pts.C);
        ctx.fillStyle = isDark ? 'rgba(59,130,246,0.12)' : 'rgba(37,99,235,0.09)';
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2.3;
        ctx.beginPath(); ctx.moveTo(cA.x, cA.y); ctx.lineTo(cB.x, cB.y); ctx.lineTo(cC.x, cC.y); ctx.closePath();
        ctx.fill();
        ctx.stroke();

        const cD = toC({ x: (pts.B.x + pts.C.x) / 2, y: (pts.B.y + pts.C.y) / 2 });
        const cE = toC({ x: (pts.C.x + pts.A.x) / 2, y: (pts.C.y + pts.A.y) / 2 });
        const cF = toC({ x: (pts.A.x + pts.B.x) / 2, y: (pts.A.y + pts.B.y) / 2 });
        ctx.fillStyle = isDark ? 'rgba(52,211,153,0.22)' : 'rgba(16,185,129,0.2)';
        ctx.strokeStyle = pal.c2;
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(cD.x, cD.y); ctx.lineTo(cE.x, cE.y); ctx.lineTo(cF.x, cF.y); ctx.closePath();
        ctx.fill();
        ctx.stroke();

        const abx = pts.B.x - pts.A.x;
        const aby = pts.B.y - pts.A.y;
        const ab2 = abx * abx + aby * aby;
        if (ab2 > 1e-4) {
          const proj = ((pts.C.x - pts.A.x) * abx + (pts.C.y - pts.A.y) * aby) / ab2;
          const cH = toC({ x: pts.A.x + proj * abx, y: pts.A.y + proj * aby });
          ctx.strokeStyle = pal.c3;
          ctx.lineWidth = 2.4;
          ctx.setLineDash([4, 3]);
          ctx.beginPath(); ctx.moveTo(cC.x, cC.y); ctx.lineTo(cH.x, cH.y); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = pal.c3;
          ctx.beginPath(); ctx.arc(cH.x, cH.y, 4, 0, Math.PI * 2); ctx.fill();
        }

        [
          { c: cA, l: 'A', col: pal.primary },
          { c: cB, l: 'B', col: pal.primary },
          { c: cC, l: 'C', col: pal.c3 },
        ].forEach((v) => {
          ctx.fillStyle = v.col;
          ctx.beginPath(); ctx.arc(v.c.x, v.c.y, 7.5, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = pal.fg;
          ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
          ctx.fillText(v.l, v.c.x + 9, v.c.y - 6);
        });
      } else {
        const cA = toC(rA);
        const cB = toC(rB);
        const cC = toC(pts.rC);
        const cD = toC(pts.rD);
        ctx.fillStyle = 'rgba(16,185,129,0.16)';
        ctx.beginPath(); ctx.moveTo(cA.x, cA.y); ctx.lineTo(cB.x, cB.y); ctx.lineTo(cC.x, cC.y); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(168,85,247,0.16)';
        ctx.beginPath(); ctx.moveTo(cA.x, cA.y); ctx.lineTo(cB.x, cB.y); ctx.lineTo(cD.x, cD.y); ctx.closePath(); ctx.fill();

        ctx.strokeStyle = pal.primary; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(8, cA.y); ctx.lineTo(w - 8, cB.y); ctx.stroke();

        ctx.strokeStyle = pal.c3; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(cC.x, cC.y); ctx.lineTo(cD.x, cD.y); ctx.stroke();

        if (Math.abs(pts.rC.y - pts.rD.y) > 0.05) {
          const tCut = -pts.rC.y / (pts.rD.y - pts.rC.y);
          const cP = toC({ x: pts.rC.x + tCut * (pts.rD.x - pts.rC.x), y: 0 });
          if (cP.x > 4 && cP.x < w - 4) {
            ctx.fillStyle = pal.c3;
            ctx.beginPath(); ctx.arc(cP.x, cP.y, 5.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = pal.fg;
            ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
            ctx.fillText('P', cP.x + 7, cP.y - 7);
          }
        }

        [
          { c: cA, l: 'A', col: pal.primary, r: 5 },
          { c: cB, l: 'B', col: pal.primary, r: 5 },
          { c: cC, l: 'C', col: pal.c2, r: 8 },
          { c: cD, l: 'D', col: pal.c4, r: 8 },
        ].forEach((v) => {
          ctx.fillStyle = v.col;
          ctx.beginPath(); ctx.arc(v.c.x, v.c.y, v.r, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.8; ctx.stroke();
          ctx.fillStyle = pal.fg;
          ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
          ctx.fillText(v.l, v.c.x + 9, v.c.y - 6);
        });
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [tab, pts, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setTab('alt')}
            className={`min-h-[38px] px-3 rounded-lg text-xs sm:text-sm font-medium border cursor-pointer ${
              tab === 'alt'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            উচ্চতা h ও 4△DEF
          </button>
          <button
            type="button"
            onClick={() => setTab('ratio')}
            className={`min-h-[38px] px-3 rounded-lg text-xs sm:text-sm font-medium border cursor-pointer ${
              tab === 'ratio'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            ছেদ-অনুপাত (−△ABC/△ABD)
          </button>
        </div>
        <span className="text-xs text-[var(--muted)]">শীর্ষবিন্দু ড্র্যাগ করুন</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const { cx, cy, u } = getScale(rect.width, rect.height);
              const ex = e.clientX - rect.left;
              const ey = e.clientY - rect.top;
              if (tab === 'alt') {
                const dA = Math.hypot(ex - (cx + pts.A.x * u), ey - (cy - pts.A.y * u));
                const dB = Math.hypot(ex - (cx + pts.B.x * u), ey - (cy - pts.B.y * u));
                const dC = Math.hypot(ex - (cx + pts.C.x * u), ey - (cy - pts.C.y * u));
                dragRef.current = dA <= dB && dA <= dC ? 'A' : dB <= dC ? 'B' : 'C';
              } else {
                const dC = Math.hypot(ex - (cx + pts.rC.x * u), ey - (cy - pts.rC.y * u));
                const dD = Math.hypot(ex - (cx + pts.rD.x * u), ey - (cy - pts.rD.y * u));
                dragRef.current = dC <= dD ? 'rC' : 'rD';
              }
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!dragRef.current) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const { cx, cy, u } = getScale(rect.width, rect.height);
              const mx = Math.max(-4, Math.min(4, Math.round(((e.clientX - rect.left - cx) / u) * 2) / 2));
              const my = Math.max(-3.5, Math.min(3.5, Math.round(((cy - (e.clientY - rect.top)) / u) * 2) / 2));
              const key = dragRef.current;
              setPts((prev) => ({ ...prev, [key]: { x: mx, y: my } }));
            }}
            onPointerUp={() => { dragRef.current = null; }}
            onPointerCancel={() => { dragRef.current = null; }}
            className="w-full block cursor-grab active:cursor-grabbing"
            style={{ height: 265, touchAction: 'none' }}
          />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          {tab === 'alt' ? (
            <div className="space-y-2">
              <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
                <div className="flex justify-between"><span className="text-[var(--muted)]">△ABC-এর ক্ষেত্রফল</span><span className="font-mono font-bold text-[var(--primary)]">{area.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-[var(--muted)]">মধ্যবিন্দু △DEF</span><span className="font-mono font-bold text-[var(--success)]">{(area / 4).toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-[var(--muted)]">অনুপাত △ABC / △DEF</span><span className="font-mono font-bold">সর্বদা 4.00</span></div>
              </div>
              <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
                <div className="flex justify-between"><span className="text-[var(--muted)]">ভূমি AB</span><span className="font-mono font-semibold">{abLen.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="font-semibold">উচ্চতা h = 2△/AB</span><span className="font-mono font-bold text-[var(--warning)]">{alt.toFixed(2)}</span></div>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1">
                <div className="flex justify-between"><span className="text-[var(--muted)]">চিহ্নযুক্ত △ABC</span><span className="font-mono font-semibold">{(sABC >= 0 ? '+' : '') + sABC.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-[var(--muted)]">চিহ্নযুক্ত △ABD</span><span className="font-mono font-semibold">{(sABD >= 0 ? '+' : '') + sABD.toFixed(2)}</span></div>
                <div className="pt-1 border-t border-[var(--card-border)] flex justify-between text-sm">
                  <span className="font-semibold">−△ABC / △ABD</span>
                  <span className="font-mono font-bold text-[var(--primary)]">{Number.isNaN(ratio) ? 'অনির্ণেয়' : ratio.toFixed(2)}</span>
                </div>
                <div className={`font-semibold ${Number.isNaN(ratio) ? 'text-[var(--warning)]' : ratio > 0 ? 'text-[var(--success)]' : 'text-[var(--purple)]'}`}>
                  {Number.isNaN(ratio)
                    ? 'D বিন্দু AB রেখার ওপর'
                    : ratio > 0
                      ? 'ধনাত্মক ⇒ অন্তর্বিভক্তি (বিপরীত পাশে)'
                      : 'ঋণাত্মক ⇒ বহির্বিভক্তি (একই পাশে)'}
                </div>
              </div>
            </div>
          )}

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
