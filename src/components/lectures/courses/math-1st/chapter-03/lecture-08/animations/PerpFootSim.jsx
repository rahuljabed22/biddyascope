"use client";

import React, { useEffect, useRef, useState } from 'react';
import { drawCanvasPill } from '../../components/canvasLabel.js';

export default function PerpFootSim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState('foot');
  const [px, setPx] = useState(2);
  const [py, setPy] = useState(-1);

  const val = 3 * px - 4 * py + 5;
  const fx = px - (3 * val) / 25;
  const fy = py + (4 * val) / 25;
  const kPerp = -(4 * px + 3 * py);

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
        primary: isDark ? '#3b82f6' : '#2563eb',
        success: isDark ? '#34d399' : '#059669',
        warning: isDark ? '#fbbf24' : '#d97706',
        danger: isDark ? '#f87171' : '#dc2626',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      ctx.clearRect(0, 0, w, h);

      if (tab === 'foot') {
        const cx = w * 0.45;
        const cy = h * 0.58;
        const sc = Math.min(w / 13, h / 10);
        const toX = (x) => cx + x * sc;
        const toY = (y) => cy - y * sc;

        ctx.strokeStyle = pal.grid;
        ctx.lineWidth = 1;
        for (let i = -6; i <= 7; i++) {
          ctx.beginPath(); ctx.moveTo(toX(i), 8); ctx.lineTo(toX(i), h - 8); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(8, toY(i)); ctx.lineTo(w - 8, toY(i)); ctx.stroke();
        }
        ctx.strokeStyle = pal.muted;
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(8, cy); ctx.lineTo(w - 8, cy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, 8); ctx.lineTo(cx, h - 8); ctx.stroke();

        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(toX(-6), toY((3 * -6 + 5) / 4));
        ctx.lineTo(toX(7), toY((3 * 7 + 5) / 4));
        ctx.stroke();

        ctx.strokeStyle = pal.danger;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.moveTo(toX(-4), toY((-4 * -4 - kPerp) / 3));
        ctx.lineTo(toX(6), toY((-4 * 6 - kPerp) / 3));
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = pal.danger;
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(toX(px), toY(py)); ctx.lineTo(toX(fx), toY(fy)); ctx.stroke();

        ctx.fillStyle = pal.warning;
        ctx.beginPath(); ctx.arc(toX(px), toY(py), 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.success;
        ctx.beginPath(); ctx.arc(toX(fx), toY(fy), 5.2, 0, Math.PI * 2); ctx.fill();

        ctx.font = 'bold 11.5px "Noto Sans Bengali", sans-serif';
        drawCanvasPill(ctx, `P(${px}, ${py})`, toX(px) + 10, toY(py) + 14, { fg: pal.fg, bg: pal.cardBg, border: pal.warning, maxW: w, maxH: h });
        drawCanvasPill(ctx, `N(${fx.toFixed(1)}, ${fy.toFixed(1)})`, toX(fx) - 8, toY(fy) - 12, { fg: pal.success, bg: pal.cardBg, border: pal.success, align: 'right', maxW: w, maxH: h });
      } else {
        const cx = w * 0.42;
        const cy = h * 0.58;
        const sc = Math.min(w / 16, h / 12);
        const toX = (x) => cx + x * sc;
        const toY = (y) => cy - y * sc;

        ctx.strokeStyle = pal.grid;
        ctx.lineWidth = 1;
        for (let i = -6; i <= 10; i += 2) {
          ctx.beginPath(); ctx.moveTo(toX(i), 8); ctx.lineTo(toX(i), h - 8); ctx.stroke();
        }
        for (let j = -4; j <= 6; j += 2) {
          ctx.beginPath(); ctx.moveTo(8, toY(j)); ctx.lineTo(w - 8, toY(j)); ctx.stroke();
        }
        ctx.strokeStyle = pal.muted;
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(8, cy); ctx.lineTo(w - 8, cy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, 8); ctx.lineTo(cx, h - 8); ctx.stroke();

        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(toX(-4), toY(-3)); ctx.lineTo(toX(8), toY(5)); ctx.stroke();

        ctx.strokeStyle = pal.danger;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(toX(-1.5), toY((8 - 3 * -1.5) / 2));
        ctx.lineTo(toX(5.5), toY((8 - 3 * 5.5) / 2));
        ctx.stroke();

        const pts = [
          [8, 5, pal.primary, 'A(8,5)', -24, -8],
          [-4, -3, pal.primary, 'B(−4,−3)', -12, 16],
          [2, 1, pal.warning, 'M(2,1)', 8, -5],
          [0, 4, pal.success, '(0,4)', 8, 4],
        ];
        ctx.font = 'bold 11.5px "Noto Sans Bengali", sans-serif';
        pts.forEach(([x, y, col, txt, dx, dy]) => {
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.arc(toX(x), toY(y), 4.8, 0, Math.PI * 2); ctx.fill();
          drawCanvasPill(ctx, txt, toX(x) + dx, toY(y) + dy, { fg: pal.fg, bg: pal.cardBg, border: col, maxW: w, maxH: h });
        });
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [tab, px, py, fx, fy, kPerp, isDark]);

  const sK = kPerp >= 0 ? `+ ${kPerp}` : `− ${Math.abs(kPerp)}`;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ লম্ব রেখার প্রয়োগ: পাদবিন্দু ও লম্ব দ্বিখণ্ডক</div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab('foot')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
              tab === 'foot'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            ১) লম্বের পাদবিন্দু
          </button>
          <button
            type="button"
            onClick={() => setTab('bis')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
              tab === 'bis'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            ২) লম্ব দ্বিখণ্ডক
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 240, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          {tab === 'foot' ? (
            <>
              <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2">
                <div>
                  <div className="flex justify-between"><span>বিন্দু P-এর ভুজ (x₀)</span><span className="font-mono font-bold">{px}</span></div>
                  <input type="range" min="-3" max="5" step="1" value={px} onChange={(e) => setPx(parseInt(e.target.value, 10))} />
                </div>
                <div>
                  <div className="flex justify-between"><span>বিন্দু P-এর কোটি (y₀)</span><span className="font-mono font-bold">{py}</span></div>
                  <input type="range" min="-3" max="4" step="1" value={py} onChange={(e) => setPy(parseInt(e.target.value, 10))} />
                </div>
              </div>
              <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
                <div className="text-[var(--primary)] font-bold">মূল রেখা: 3x − 4y + 5 = 0</div>
                <div className="text-[var(--danger)] font-bold">লম্ব রেখা: 4x + 3y {sK} = 0</div>
                <div className="pt-1 border-t border-[var(--card-border)] text-[var(--success)] font-bold">
                  পাদবিন্দু N = ({fx.toFixed(2)}, {fy.toFixed(2)})
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1.5 font-mono">
              <div className="font-sans font-bold text-[var(--fg)]">A(8, 5) এবং B(−4, −3)-এর লম্ব দ্বিখণ্ডক:</div>
              <div>মধ্যবিন্দু: <strong className="text-[var(--warning)]">M(2, 1)</strong></div>
              <div>AB-এর ঢাল = 2/3 ⇒ লম্ব ঢাল = −3/2</div>
              <div className="text-[var(--danger)] font-bold">লম্ব দ্বিখণ্ডক: 3x + 2y − 8 = 0</div>
              <div className="text-[var(--success)] font-bold">y-অক্ষের ছেদবিন্দু: (0, 4)</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
