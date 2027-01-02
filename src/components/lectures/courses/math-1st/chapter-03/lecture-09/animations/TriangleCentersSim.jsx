"use client";

import React, { useEffect, useRef, useState } from 'react';
import { drawCanvasPill } from '../../components/canvasLabel.js';

function computeCenters(p1, p2, p3) {
  const [x1, y1] = p1;
  const [x2, y2] = p2;
  const [x3, y3] = p3;
  const a = Math.hypot(x2 - x3, y2 - y3);
  const b = Math.hypot(x3 - x1, y3 - y1);
  const c = Math.hypot(x1 - x2, y1 - y2);
  const p = a + b + c;
  const area = Math.abs(x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2)) / 2;

  const G = [(x1 + x2 + x3) / 3, (y1 + y2 + y3) / 3];
  const I = [(a * x1 + b * x2 + c * x3) / p, (a * y1 + b * y2 + c * y3) / p];
  const rIn = area / (p / 2);

  const D = 2 * (x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));
  const n1 = x1 * x1 + y1 * y1;
  const n2 = x2 * x2 + y2 * y2;
  const n3 = x3 * x3 + y3 * y3;
  const ux = (n1 * (y2 - y3) + n2 * (y3 - y1) + n3 * (y1 - y2)) / D;
  const uy = (n1 * (x3 - x2) + n2 * (x1 - x3) + n3 * (x2 - x1)) / D;
  const O = [ux, uy];
  const R = Math.hypot(x1 - ux, y1 - uy);
  const H = [3 * G[0] - 2 * O[0], 3 * G[1] - 2 * O[1]];

  return { G, I, O, H, rIn, R };
}

export default function TriangleCentersSim({ isDark }) {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState('ex');
  const [cxVal, setCxVal] = useState(1);
  const [showIn, setShowIn] = useState(true);
  const [showCir, setShowCir] = useState(true);

  const A = mode === 'ex' ? [5, 0] : mode === 'acute' ? [5, 0] : [4, 0];
  const B = mode === 'ex' ? [-4, -3] : mode === 'acute' ? [-3, 0] : [-4, 0];
  const C = mode === 'ex' ? [cxVal, 12] : mode === 'acute' ? [cxVal, 6] : [cxVal, 6.928];

  const { G, I, O, H, rIn, R } = computeCenters(A, B, C);
  const hg = Math.hypot(H[0] - G[0], H[1] - G[1]);
  const go = Math.hypot(G[0] - O[0], G[1] - O[1]);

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
      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        cardBg: isDark ? '#0f172a' : '#ffffff',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#60a5fa' : '#2563eb',
        success: isDark ? '#34d399' : '#059669',
        danger: isDark ? '#f87171' : '#dc2626',
        warning: isDark ? '#fbbf24' : '#d97706',
        purple: isDark ? '#c084fc' : '#7c3aed',
        triFill: isDark ? 'rgba(96,165,250,0.10)' : 'rgba(37,99,235,0.08)',
      };

      const pts = [A, B, C, G, I, O, H];
      const minX = Math.min(...pts.map((p) => p[0])) - 1.5;
      const maxX = Math.max(...pts.map((p) => p[0])) + 1.5;
      const minY = Math.min(...pts.map((p) => p[1])) - 1.5;
      const maxY = Math.max(...pts.map((p) => p[1])) + 1.5;
      const sc = Math.min((w - 36) / (maxX - minX), (h - 36) / (maxY - minY));
      const midX = (minX + maxX) / 2;
      const midY = (minY + maxY) / 2;
      const toX = (x) => w / 2 + (x - midX) * sc;
      const toY = (y) => h / 2 - (y - midY) * sc;

      ctx.clearRect(0, 0, w, h);

      if (showCir && R * sc < 420) {
        ctx.strokeStyle = pal.primary;
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 3]);
        ctx.beginPath(); ctx.arc(toX(O[0]), toY(O[1]), R * sc, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
      }

      if (showIn) {
        ctx.strokeStyle = pal.success;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(toX(I[0]), toY(I[1]), rIn * sc, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.fillStyle = pal.triFill;
      ctx.strokeStyle = pal.fg;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(toX(A[0]), toY(A[1]));
      ctx.lineTo(toX(B[0]), toY(B[1]));
      ctx.lineTo(toX(C[0]), toY(C[1]));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (Math.hypot(H[0] - O[0], H[1] - O[1]) > 0.15) {
        ctx.strokeStyle = pal.purple;
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 3]);
        ctx.beginPath(); ctx.moveTo(toX(H[0]), toY(H[1])); ctx.lineTo(toX(O[0]), toY(O[1])); ctx.stroke();
        ctx.setLineDash([]);
      }

      [A, B, C].forEach((p) => {
        ctx.fillStyle = pal.fg;
        ctx.beginPath(); ctx.arc(toX(p[0]), toY(p[1]), 4, 0, Math.PI * 2); ctx.fill();
      });
      [[O, pal.primary], [H, pal.danger], [I, pal.success], [G, pal.warning]].forEach(([p, col]) => {
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(toX(p[0]), toY(p[1]), 4.8, 0, Math.PI * 2); ctx.fill();
      });

      ctx.font = 'bold 11.5px "Noto Sans Bengali", sans-serif';
      drawCanvasPill(ctx, 'A', toX(A[0]) + 8, toY(A[1]) + 14, { fg: pal.fg, bg: pal.cardBg, border: pal.muted, maxW: w, maxH: h });
      drawCanvasPill(ctx, 'B', toX(B[0]) - 8, toY(B[1]) + 14, { fg: pal.fg, bg: pal.cardBg, border: pal.muted, align: 'right', maxW: w, maxH: h });
      drawCanvasPill(ctx, 'C', toX(C[0]) + 8, toY(C[1]) - 4, { fg: pal.fg, bg: pal.cardBg, border: pal.muted, maxW: w, maxH: h });

      drawCanvasPill(ctx, 'G', toX(G[0]) + 8, toY(G[1]) - 6, { fg: pal.warning, bg: pal.cardBg, border: pal.warning, maxW: w, maxH: h });
      drawCanvasPill(ctx, 'I', toX(I[0]) - 8, toY(I[1]) + 14, { fg: pal.success, bg: pal.cardBg, border: pal.success, align: 'right', maxW: w, maxH: h });
      drawCanvasPill(ctx, 'পরিকেন্দ্র O', toX(O[0]) - 8, toY(O[1]) - 6, { fg: pal.primary, bg: pal.cardBg, border: pal.primary, align: 'right', maxW: w, maxH: h });
      drawCanvasPill(ctx, 'লম্ববিন্দু H', toX(H[0]) + 8, toY(H[1]) - 6, { fg: pal.danger, bg: pal.cardBg, border: pal.danger, maxW: w, maxH: h });
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [mode, cxVal, showIn, showCir, isDark, A, B, C, G, I, O, H, rIn, R]);

  const fmt = (p) => `(${p[0].toFixed(1)}, ${p[1].toFixed(1)})`;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ ত্রিভুজের ৪টি কেন্দ্র ও অয়লার রেখা</div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'ex', l: 'সমকোণী উদাহরণ', x: 1 },
            { id: 'acute', l: 'সূক্ষ্মকোণী', x: 2 },
            { id: 'eq', l: 'সমবাহু', x: 0 },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => { setMode(m.id); setCxVal(m.x); }}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border cursor-pointer ${
                mode === m.id ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {m.l}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 255, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2">
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">শীর্ষ C-এর ভুজ সরাও</span>
              <span className="font-mono font-bold text-[var(--primary)]">x₃ = {cxVal.toFixed(1)}</span>
            </div>
            <input type="range" min="-3" max="6" step="0.5" value={cxVal} onChange={(e) => setCxVal(parseFloat(e.target.value))} />
            <div className="flex flex-wrap gap-3 pt-1">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showIn} onChange={(e) => setShowIn(e.target.checked)} /> অন্তর্বৃত্ত
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={showCir} onChange={(e) => setShowCir(e.target.checked)} /> পরিবৃত্ত
              </label>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            <div className="text-[var(--warning)]">ভরকেন্দ্র G = {fmt(G)}</div>
            <div className="text-[var(--success)]">অন্তঃকেন্দ্র I = {fmt(I)}</div>
            <div className="text-[var(--primary)]">পরিকেন্দ্র O = {fmt(O)}</div>
            <div className="text-[var(--danger)]">লম্ববিন্দু H = {fmt(H)}</div>
            <div className="pt-1 border-t border-[var(--card-border)] font-sans font-bold text-[var(--fg)]">
              অয়লার অনুপাত HG : GO = <span className="font-mono">{go > 0.05 ? `${(hg / go).toFixed(2)} : 1` : 'সব একবিন্দু!'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
