"use client";

import React, { useEffect, useRef, useState } from 'react';
import { drawCanvasPill } from '../../components/canvasLabel.js';

const PRESETS = [
  { label: '4x−4y+3=0 ও x+7y−2=0', l1: [4, -4, 3], l2: [1, 7, -2], bp: '16x − 48y + 23 = 0', bm: '24x + 8y + 7 = 0' },
  { label: '2x−y+1=0 ও x−2y+4=0', l1: [2, -1, 1], l2: [1, -2, 4], bp: 'x + y − 3 = 0', bm: '3x − 3y + 5 = 0' },
];

export default function AngleBisectorSim({ isDark }) {
  const canvasRef = useRef(null);
  const [idx, setIdx] = useState(0);
  const [alpha, setAlpha] = useState(2);
  const [beta, setBeta] = useState(2);

  const pr = PRESETS[idx];
  const [a1, b1, c1] = pr.l1;
  const [a2, b2, c2] = pr.l2;
  const dot = a1 * a2 + b1 * b2;
  const acuteIsPlus = dot < 0;
  const cProd = c1 * c2;
  const fgProd = (a1 * alpha + b1 * beta + c1) * (a2 * alpha + b2 * beta + c2);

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
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      const ox = w * 0.44;
      const oy = h * 0.62;
      const sc = Math.min(w / 9.2, h / 7.5);
      const toX = (x) => ox + x * sc;
      const toY = (y) => oy - y * sc;

      const drawLineABC = (A, B, C, col, lw, dash) => {
        const r = Math.hypot(A, B);
        if (r < 1e-6) return;
        const nx = (-A * C) / (r * r);
        const ny = (-B * C) / (r * r);
        const tx = -B / r;
        const ty = A / r;
        ctx.strokeStyle = col;
        ctx.lineWidth = lw;
        ctx.setLineDash(dash || []);
        ctx.beginPath();
        ctx.moveTo(toX(nx - tx * 18), toY(ny - ty * 18));
        ctx.lineTo(toX(nx + tx * 18), toY(ny + ty * 18));
        ctx.stroke();
        ctx.setLineDash([]);
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -5; i <= 6; i++) {
        ctx.beginPath(); ctx.moveTo(toX(i), 0); ctx.lineTo(toX(i), h); ctx.stroke();
      }
      for (let j = -4; j <= 5; j++) {
        ctx.beginPath(); ctx.moveTo(0, toY(j)); ctx.lineTo(w, toY(j)); ctx.stroke();
      }
      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(6, oy); ctx.lineTo(w - 6, oy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox, 6); ctx.lineTo(ox, h - 6); ctx.stroke();

      const n1 = Math.hypot(a1, b1);
      const n2 = Math.hypot(a2, b2);
      const bp = [a1 / n1 - a2 / n2, b1 / n1 - b2 / n2, c1 / n1 - c2 / n2];
      const bm = [a1 / n1 + a2 / n2, b1 / n1 + b2 / n2, c1 / n1 + c2 / n2];

      drawLineABC(a1, b1, c1, pal.fg, 2.3);
      drawLineABC(a2, b2, c2, pal.fg, 2.3);
      drawLineABC(bp[0], bp[1], bp[2], acuteIsPlus ? pal.success : pal.danger, 2.3, [6, 3]);
      drawLineABC(bm[0], bm[1], bm[2], acuteIsPlus ? pal.danger : pal.success, 2.3, [6, 3]);

      const det = a1 * b2 - a2 * b1;
      const ex = (b1 * c2 - b2 * c1) / det;
      const ey = (c1 * a2 - c2 * a1) / det;

      const u1n = Math.hypot(bp[0], bp[1]);
      const u2n = Math.hypot(bm[0], bm[1]);
      const u1x = (-bp[1] / u1n) * 10;
      const u1y = -(bp[0] / u1n) * 10;
      const u2x = (-bm[1] / u2n) * 10;
      const u2y = -(bm[0] / u2n) * 10;
      ctx.strokeStyle = pal.purple;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(toX(ex) + u1x, toY(ey) + u1y);
      ctx.lineTo(toX(ex) + u1x + u2x, toY(ey) + u1y + u2y);
      ctx.lineTo(toX(ex) + u2x, toY(ey) + u2y);
      ctx.stroke();

      ctx.font = 'bold 11.5px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = pal.primary;
      ctx.beginPath(); ctx.arc(ox, oy, 4.2, 0, Math.PI * 2); ctx.fill();
      drawCanvasPill(ctx, 'O(0,0)', ox - 8, oy + 16, { fg: pal.primary, bg: pal.cardBg, border: pal.primary, align: 'right', maxW: w, maxH: h });

      ctx.fillStyle = pal.warning;
      ctx.beginPath(); ctx.arc(toX(alpha), toY(beta), 5.5, 0, Math.PI * 2); ctx.fill();
      drawCanvasPill(ctx, `P(${alpha}, ${beta})`, toX(alpha) + 10, toY(beta) - 6, { fg: pal.warning, bg: pal.cardBg, border: pal.warning, maxW: w, maxH: h });

      drawCanvasPill(ctx, 'সূক্ষ্মকোণ সমদ্বিখণ্ডক', 8, 22, { fg: pal.success, bg: pal.cardBg, border: pal.success, maxW: w, maxH: h });
      drawCanvasPill(ctx, 'স্থূলকোণ সমদ্বিখণ্ডক', w - 8, 22, { fg: pal.danger, bg: pal.cardBg, border: pal.danger, align: 'right', maxW: w, maxH: h });
      drawCanvasPill(ctx, 'পরস্পর 90°', w - 8, h - 10, { fg: pal.purple, bg: pal.cardBg, border: pal.purple, align: 'right', maxW: w, maxH: h });
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [idx, alpha, beta, a1, b1, c1, a2, b2, c2, acuteIsPlus, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ কোণের সমদ্বিখণ্ডক ল্যাব</div>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p, k) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setIdx(k)}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border cursor-pointer ${
                idx === k ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]' : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 245, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2">
            <div>
              <div className="flex justify-between mb-0.5">
                <span className="text-[var(--muted)]">পরীক্ষার বিন্দু P(α, β) — α</span>
                <span className="font-mono font-bold text-[var(--warning)]">α = {alpha}</span>
              </div>
              <input type="range" min="-3" max="4" step="1" value={alpha} onChange={(e) => setAlpha(parseInt(e.target.value, 10))} />
            </div>
            <div>
              <div className="flex justify-between mb-0.5">
                <span className="text-[var(--muted)]">β সরাও</span>
                <span className="font-mono font-bold text-[var(--warning)]">β = {beta}</span>
              </div>
              <input type="range" min="-2" max="4" step="1" value={beta} onChange={(e) => setBeta(parseInt(e.target.value, 10))} />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            <div>a₁a₂ + b₁b₂ = <strong>{dot}</strong> ({dot > 0 ? '> 0' : '< 0'})</div>
            <div className="text-[var(--success)]">সূক্ষ্মকোণ ({acuteIsPlus ? '+' : '−'}): {acuteIsPlus ? pr.bp : pr.bm}</div>
            <div className="text-[var(--danger)]">স্থূলকোণ ({acuteIsPlus ? '−' : '+'}): {acuteIsPlus ? pr.bm : pr.bp}</div>
            <div className="text-[var(--primary)]">c₁c₂ = {cProd} ⇒ মূলবিন্দু: <strong>{cProd > 0 ? '(+)' : '(−)'}</strong></div>
            <div className="pt-1 border-t border-[var(--card-border)] font-sans text-[var(--warning)] font-bold">
              P({alpha}, {beta}): f·g = {fgProd} ⇒ {fgProd === 0 ? 'রেখার ওপর' : `${fgProd > 0 ? '(+)' : '(−)'} সমদ্বিখণ্ডক (${fgProd * dot > 0 ? 'স্থূলকোণ' : 'সূক্ষ্মকোণ'})`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
