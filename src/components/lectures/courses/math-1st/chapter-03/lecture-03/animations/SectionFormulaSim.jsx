"use client";

import React, { useEffect, useRef, useState } from 'react';

const P = { x: -2, y: -1 };
const Q = { x: 3, y: 2 };

export default function SectionFormulaSim({ isDark }) {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState('internal');
  const [m1, setM1] = useState(2);
  const [m2, setM2] = useState(3);

  const ext = mode === 'external';
  const invalidExt = ext && m1 === m2;
  const R = invalidExt
    ? null
    : ext
      ? { x: (m1 * Q.x - m2 * P.x) / (m1 - m2), y: (m1 * Q.y - m2 * P.y) / (m1 - m2) }
      : { x: (m1 * Q.x + m2 * P.x) / (m1 + m2), y: (m1 * Q.y + m2 * P.y) / (m1 + m2) };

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
        grid: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
      };

      const xs = [P.x, Q.x, 0];
      const ys = [P.y, Q.y, 0];
      if (R && Math.abs(R.x) < 18 && Math.abs(R.y) < 18) {
        xs.push(R.x);
        ys.push(R.y);
      }
      const minX = Math.min(...xs) - 2;
      const maxX = Math.max(...xs) + 2;
      const minY = Math.min(...ys) - 2;
      const maxY = Math.max(...ys) + 2;
      const span = Math.max(maxX - minX, maxY - minY, 9);
      const u = Math.min(w, h) / (span + 1.5);
      const midX = (minX + maxX) / 2;
      const midY = (minY + maxY) / 2;
      const toC = (pt) => ({ x: w / 2 + (pt.x - midX) * u, y: h / 2 - (pt.y - midY) * u });

      const o = toC({ x: 0, y: 0 });
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(8, o.y); ctx.lineTo(w - 8, o.y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(o.x, 8); ctx.lineTo(o.x, h - 8); ctx.stroke();

      const cP = toC(P);
      const cQ = toC(Q);
      const dx = cQ.x - cP.x;
      const dy = cQ.y - cP.y;

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cP.x - dx * 3, cP.y - dy * 3);
      ctx.lineTo(cQ.x + dx * 3, cQ.y + dy * 3);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(cP.x, cP.y); ctx.lineTo(cQ.x, cQ.y); ctx.stroke();

      if (R) {
        const cR = toC(R);
        ctx.strokeStyle = pal.c3;
        ctx.lineWidth = 2.6;
        if (ext) ctx.setLineDash([5, 3]);
        ctx.beginPath(); ctx.moveTo(cP.x, cP.y); ctx.lineTo(cR.x, cR.y); ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = pal.c3;
        ctx.beginPath(); ctx.arc(cR.x, cR.y, 7.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = pal.fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('R', Math.max(8, Math.min(w - 18, cR.x + 9)), Math.max(16, Math.min(h - 8, cR.y - 8)));
      }

      [
        { c: cP, l: 'P(−2,−1)', col: pal.primary, oy: 18 },
        { c: cQ, l: 'Q(3, 2)', col: pal.c2, oy: -10 },
      ].forEach((pt) => {
        ctx.fillStyle = pt.col;
        ctx.beginPath(); ctx.arc(pt.c.x, pt.c.y, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.8; ctx.stroke();
        ctx.fillStyle = pal.fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText(pt.l, Math.max(6, Math.min(w - 58, pt.c.x - 18)), Math.max(15, Math.min(h - 6, pt.c.y + pt.oy)));
      });
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [mode, m1, m2, ext, R, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setMode('internal')}
            className={`min-h-[38px] px-3 rounded-lg text-xs sm:text-sm font-medium border cursor-pointer ${
              mode === 'internal'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            অন্তর্বিভক্তি (+)
          </button>
          <button
            type="button"
            onClick={() => setMode('external')}
            className={`min-h-[38px] px-3 rounded-lg text-xs sm:text-sm font-medium border cursor-pointer ${
              mode === 'external'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            বহির্বিভক্তি (−)
          </button>
        </div>
        <span className="text-xs text-[var(--muted)]">অনুপাত m₁ : m₂ বদলে R দেখুন</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 265, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs sm:text-sm">
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2">
              <label className="block space-y-1">
                <div className="flex justify-between text-xs"><span className="text-[var(--muted)]">m₁ (PR অংশ)</span><span className="font-mono font-bold">{m1}</span></div>
                <input type="range" min="1" max="6" step="1" value={m1} onChange={(e) => setM1(parseInt(e.target.value, 10))} />
              </label>
              <label className="block space-y-1">
                <div className="flex justify-between text-xs"><span className="text-[var(--muted)]">m₂ (QR অংশ)</span><span className="font-mono font-bold">{m2}</span></div>
                <input type="range" min="1" max="6" step="1" value={m2} onChange={(e) => setM2(parseInt(e.target.value, 10))} />
              </label>
            </div>

            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">বিন্দু R(x, y)</span>
                <span className="font-mono font-bold text-[var(--primary)]">
                  {invalidExt ? 'অসীম (m₁ = m₂)' : `(${R.x.toFixed(2)}, ${R.y.toFixed(2)})`}
                </span>
              </div>
              <div className="pt-1 border-t border-[var(--card-border)] text-[var(--muted)]">
                {invalidExt
                  ? 'm₁ = m₂ হলে হর (m₁ − m₂) = 0 হয়—সমান অনুপাতে বহির্বিভক্তি অসম্ভব।'
                  : !ext
                    ? m1 === m2
                      ? 'm₁ = m₂: R হলো রেখাংশ PQ-এর ঠিক মধ্যবিন্দু।'
                      : `PR : RQ = ${m1} : ${m2} (R রেখাংশ PQ-এর ভেতরে)`
                    : m1 > m2
                      ? `m₁ > m₂ ⇒ R বিন্দুটি Q-এর বাইরে ডানে (${m1} : ${m2})`
                      : `m₁ < m₂ ⇒ R বিন্দুটি P-এর বাইরে বামে (${m1} : ${m2})`}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {[
              { lbl: 'মধ্যবিন্দু (1:1)', m: 'internal', a: 1, b: 1 },
              { lbl: 'সমত্রিখণ্ডন (1:2)', m: 'internal', a: 1, b: 2 },
              { lbl: 'বহির্বিভক্তি (3:1)', m: 'external', a: 3, b: 1 },
              { lbl: 'বহির্বিভক্তি (1:3)', m: 'external', a: 1, b: 3 },
            ].map((pr) => (
              <button
                key={pr.lbl}
                type="button"
                onClick={() => { setMode(pr.m); setM1(pr.a); setM2(pr.b); }}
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
