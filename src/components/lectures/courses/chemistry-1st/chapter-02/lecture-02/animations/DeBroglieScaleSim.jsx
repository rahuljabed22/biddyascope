"use client";

import React, { useState, useRef, useEffect } from 'react';

const H_PLANCK = 6.626e-34;
const PRESETS = {
  e: { label: 'ইলেকট্রন', m: 9.109e-31, v0: 2.188e6, mTxt: '9.11×10⁻³¹ kg' },
  p: { label: 'প্রোটন', m: 1.673e-27, v0: 1.0e5, mTxt: '1.67×10⁻²⁷ kg' },
  ping: { label: 'পিংপং বল (75g)', m: 0.075, v0: 78, mTxt: '0.075 kg' },
  cric: { label: 'ক্রিকেট বল (150g)', m: 0.15, v0: 22.22, mTxt: '0.150 kg' },
};

function fmtSci(num) {
  if (num === 0) return '0';
  const exp = Math.floor(Math.log10(Math.abs(num)));
  const mant = (num / Math.pow(10, exp)).toFixed(2);
  return `${mant} × 10^(${exp})`;
}

export default function DeBroglieScaleSim({ isDark }) {
  const [cur, setCur] = useState('e');
  const [mult, setMult] = useState(1);
  const canvasRef = useRef(null);
  const stRef = useRef({ cur: 'e', mult: 1 });

  useEffect(() => {
    stRef.current = { cur, mult };
  }, [cur, mult]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let phase = 0;

    const getVar = (name, fb) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb;

    const draw = () => {
      const { cur: key, mult: M } = stRef.current;
      const W = canvas.clientWidth || 360;
      const H = 120;
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, W, H);
      const midY = H / 2;

      const cBorder = getVar('--border', '#94a3b8');
      const cPri = getVar('--primary', '#2563eb');
      const cWarn = getVar('--warning', '#d97706');
      const cDanger = getVar('--danger', '#dc2626');
      const cMuted = getVar('--muted', '#64748b');

      ctx.beginPath();
      ctx.moveTo(10, midY);
      ctx.lineTo(W - 10, midY);
      ctx.strokeStyle = cBorder;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      if (key === 'e' || key === 'p') {
        const basePx = key === 'e' ? Math.min(96, W * 0.28) : 30;
        const lamPx = basePx / M;
        const amp = key === 'e' ? 32 : 16;

        ctx.beginPath();
        for (let x = 12; x <= W - 12; x += 2) {
          const y = midY + amp * Math.sin(((x - 12) / lamPx) * Math.PI * 2 - phase);
          if (x === 12) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = key === 'e' ? cPri : cWarn;
        ctx.lineWidth = 2.6;
        ctx.stroke();

        const bx1 = 24;
        const bx2 = Math.min(W - 24, bx1 + lamPx);
        ctx.beginPath();
        ctx.moveTo(bx1, 16);
        ctx.lineTo(bx2, 16);
        ctx.moveTo(bx1, 11);
        ctx.lineTo(bx1, 21);
        ctx.moveTo(bx2, 11);
        ctx.lineTo(bx2, 21);
        ctx.strokeStyle = key === 'e' ? cPri : cWarn;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = key === 'e' ? cPri : cWarn;
        ctx.fillText('λ (তরঙ্গদৈর্ঘ্য)', bx1, 11);
      } else {
        const ballX = 22 + ((phase * 34) % Math.max(40, W - 44));
        ctx.beginPath();
        ctx.moveTo(12, midY);
        ctx.lineTo(W - 12, midY);
        ctx.strokeStyle = cDanger;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(ballX, midY, key === 'cric' ? 14 : 11, 0, Math.PI * 2);
        ctx.fillStyle = key === 'cric' ? cDanger : cWarn;
        ctx.fill();

        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = cMuted;
        ctx.fillText('ভর বেশি → λ ≈ 10⁻³⁴ m → সোজা কণার মতো চলে!', 12, 20);
      }

      phase += 0.08 * M;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isDark]);

  const p = PRESETS[cur];
  const v = p.v0 * mult;
  const lam = H_PLANCK / (p.m * v);
  const vStr = v >= 1000 ? `${fmtSci(v)} m/s` : `${v.toFixed(1)} m/s`;
  const lamStr = lam > 1e-12 ? `${(lam * 1e9).toFixed(4)} nm` : `${fmtSci(lam)} m`;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1.5">
          {Object.keys(PRESETS).map((k) => {
            const act = cur === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setCur(k);
                  setMult(1);
                }}
                className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                  act
                    ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                    : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
                }`}
              >
                {PRESETS[k].label}
              </button>
            );
          })}
        </div>

        <label className="flex items-center gap-2">
          <span className="text-xs text-[var(--muted)]">বেগ গুণিতক:</span>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={mult}
            onChange={(ev) => setMult(+ev.target.value)}
            className="w-24"
          />
          <span className="font-mono font-bold text-xs w-8">{mult.toFixed(1)}×</span>
        </label>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2">
        <canvas ref={canvasRef} className="w-full block" style={{ height: '120px' }} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
          <div className="text-[var(--muted)]">ভর (m) ও বেগ (v)</div>
          <div className="font-mono font-bold text-[var(--fg)] mt-0.5">
            {p.mTxt} · {vStr}
          </div>
        </div>
        <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
          <div className="text-[var(--muted)]">তরঙ্গদৈর্ঘ্য (λ = h/mv)</div>
          <div className="font-mono font-bold text-[var(--primary)] mt-0.5">{lamStr}</div>
        </div>
        <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
          <div className="text-[var(--muted)]">তরঙ্গ ধর্ম পরিমাপযোগ্য?</div>
          <div
            className="font-bold mt-0.5"
            style={{
              color: cur === 'e' ? 'var(--success)' : cur === 'p' ? 'var(--warning)' : 'var(--danger)',
            }}
          >
            {cur === 'e'
              ? 'হ্যাঁ! পরমাণুর আকারের সমান ✓'
              : cur === 'p'
              ? 'হ্যাঁ! ক্ষুদ্র হলেও পরিমাপযোগ্য ✓'
              : 'না! অতি ক্ষুদ্র (10⁻³⁴ m) ✗'}
          </div>
        </div>
      </div>
    </div>
  );
}
