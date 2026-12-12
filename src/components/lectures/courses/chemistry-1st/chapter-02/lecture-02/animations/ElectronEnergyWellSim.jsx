"use client";

import React, { useState, useRef, useEffect } from 'react';

function getVals(n) {
  if (n === 0) {
    return { K: 0, U: 0, E: 0, speed: 0, r: 74, note: 'অসীম দূরত্বে (মুক্ত): আকর্ষণ নেই, বেগ ≈ 0' };
  }
  const E = -13.6 / (n * n);
  const K = -E;
  const U = 2 * E;
  const radii = { 1: 24, 2: 42, 3: 58, 4: 74 };
  const speeds = { 1: 0.092, 2: 0.046, 3: 0.031, 4: 0.023 };
  const notes = {
    1: 'সবচেয়ে কাছে → সবচেয়ে দ্রুত ঘুরছে (K সর্বোচ্চ, U সবচেয়ে ঋণাত্মক)',
    2: 'দূরে গেল → বেগ অর্ধেক (K কমলো, U ও E বাড়লো)',
    3: 'আরও দূরে → বেগ আরও কম (ঋণ কমছে, 0-এর কাছে)',
    4: 'অনেক দূরে → প্রায় মুক্ত হওয়ার কাছাকাছি!',
  };
  return { K, U, E, speed: speeds[n], r: radii[n], note: notes[n] };
}

function fmtEv(x) {
  if (Math.abs(x) < 0.001) return '0 eV';
  return `${x > 0 ? '+' : '−'}${Math.abs(x).toFixed(2)} eV`;
}

export default function ElectronEnergyWellSim({ isDark }) {
  const [curN, setCurN] = useState(1);
  const nRef = useRef(1);
  const canvasRef = useRef(null);

  useEffect(() => {
    nRef.current = curN;
  }, [curN]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let ang = 0;
    let freeX = 95;

    const getVar = (name, fb) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb;

    const draw = () => {
      const N = nRef.current;
      const W = 190;
      const H = 170;
      const cx = W / 2;
      const cy = H / 2;
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== W * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, W, H);

      const cBorder = getVar('--border', '#94a3b8');
      const cDanger = getVar('--danger', '#dc2626');
      const cPri = getVar('--primary', '#2563eb');

      [24, 42, 58, 74].forEach((r, idx) => {
        const active = N === idx + 1;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = active ? cPri : cBorder;
        ctx.lineWidth = active ? 2 : 1;
        ctx.globalAlpha = active ? 0.9 : 0.35;
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fillStyle = cDanger;
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('+', cx - 3.5, cy + 4);

      const v = getVals(N);
      if (N === 0) {
        freeX += 0.35;
        if (freeX > W - 12) freeX = 112;
        ctx.beginPath();
        ctx.arc(freeX, 22, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = cPri;
        ctx.fill();
        ctx.fillStyle = cPri;
        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('মুক্ত e⁻ →', 110, 14);
      } else {
        ang += v.speed;
        const ex = cx + v.r * Math.cos(ang);
        const ey = cy + v.r * Math.sin(ang);
        const ux = (cx - ex) / v.r;
        const uy = (cy - ey) / v.r;
        const arrowLen = Math.min(16, v.r - 12);
        if (arrowLen > 4) {
          ctx.beginPath();
          ctx.moveTo(ex, ey);
          ctx.lineTo(ex + ux * arrowLen, ey + uy * arrowLen);
          ctx.strokeStyle = cDanger;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = cPri;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isDark]);

  const v = getVals(curN);
  const zeroY = 62;
  const scale = 2.4;
  const kH = v.K * scale;
  const uH = Math.abs(v.U) * scale;
  const eH = Math.abs(v.E) * scale;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <span className="font-bold text-[var(--fg)]">হাইড্রোজেনের গতিশক্তি (K), স্থিতিশক্তি (U) ও মোট শক্তি (E)</span>
        <div className="flex flex-wrap gap-1.5">
          {[
            [1, 'n = 1'],
            [2, 'n = 2'],
            [3, 'n = 3'],
            [4, 'n = 4'],
            [0, 'n = ∞ (মুক্ত)'],
          ].map(([val, lbl]) => {
            const act = curN === val;
            return (
              <button
                key={lbl}
                type="button"
                onClick={() => setCurN(val)}
                className={`min-h-[38px] px-2.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                  act
                    ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                    : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
                }`}
              >
                {lbl}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-5 flex flex-col items-center">
          <canvas ref={canvasRef} className="w-[190px] h-[170px]" />
          <div className="text-xs text-center text-[var(--muted)] font-medium mt-1">{v.note}</div>
        </div>

        <div className="sm:col-span-7 space-y-2">
          <svg
            viewBox="0 0 300 178"
            className="w-full h-[178px] rounded-xl border border-[var(--card-border)] bg-[var(--card)]"
          >
            <line
              x1="12"
              y1={zeroY}
              x2="288"
              y2={zeroY}
              stroke="var(--fg)"
              strokeWidth="1.3"
              strokeDasharray="4 3"
              opacity="0.7"
            />
            <text x="14" y={zeroY - 6} fill="var(--muted)" fontSize="12" fontFamily="monospace">
              0 eV
            </text>

            <rect x="74" y={zeroY - kH} width="46" height={Math.max(2, kH)} rx="4" fill="var(--primary)" />
            <text x="97" y={zeroY - kH - 8} textAnchor="middle" fill="var(--primary)" fontSize="12" fontWeight="700" fontFamily="monospace">
              {fmtEv(v.K)}
            </text>
            <text x="97" y="168" textAnchor="middle" fill="var(--fg)" fontSize="12" fontWeight="700">
              গতি (K)
            </text>

            <rect x="148" y={zeroY} width="46" height={Math.max(2, uH)} rx="4" fill="var(--danger)" />
            <text x="171" y={zeroY + uH + 15} textAnchor="middle" fill="var(--danger)" fontSize="12" fontWeight="700" fontFamily="monospace">
              {fmtEv(v.U)}
            </text>
            <text x="171" y="168" textAnchor="middle" fill="var(--fg)" fontSize="12" fontWeight="700">
              স্থিতি (U)
            </text>

            <rect x="222" y={zeroY} width="46" height={Math.max(2, eH)} rx="4" fill="var(--warning)" />
            <text x="245" y={zeroY + eH + 15} textAnchor="middle" fill="var(--warning)" fontSize="12" fontWeight="700" fontFamily="monospace">
              {fmtEv(v.E)}
            </text>
            <text x="245" y="168" textAnchor="middle" fill="var(--fg)" fontSize="12" fontWeight="700">
              মোট (E)
            </text>
          </svg>

          <div className="px-3 py-2 rounded-xl border border-[var(--card-border)] bg-[var(--card)] text-xs text-center font-medium">
            {curN === 0 ? (
              <span className="text-[var(--success)] font-bold">মোট শক্তি 0 eV — ইলেকট্রন এখন সম্পূর্ণ মুক্ত!</span>
            ) : (
              <span>
                E = K + U = <strong>{fmtEv(v.K)}</strong> + (<strong>{fmtEv(v.U)}</strong>) ={' '}
                <strong className="text-[var(--warning)]">{fmtEv(v.E)}</strong> · মুক্ত করতে লাগবে{' '}
                <strong className="text-[var(--success)]">+{v.K.toFixed(2)} eV</strong>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
