"use client";

import React, { useState, useRef, useEffect } from 'react';

const SPECIES = [
  { z: 1, label: 'H (Z=1)' },
  { z: 2, label: 'He⁺ (Z=2)' },
  { z: 3, label: 'Li²⁺ (Z=3)' },
  { z: 4, label: 'Be³⁺ (Z=4)' },
];

export default function BohrScalingSim({ isDark }) {
  const [z, setZ] = useState(1);
  const [n, setN] = useState(1);
  const canvasRef = useRef(null);
  const stRef = useRef({ z: 1, n: 1 });

  useEffect(() => {
    stRef.current = { z, n };
  }, [z, n]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let ang = 0;

    const getVar = (name, fb) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb;

    const draw = () => {
      const { z: Z, n: N } = stRef.current;
      const W = 220;
      const H = 200;
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== W * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2 - 4;

      const cBorder = getVar('--border', '#94a3b8');
      const cDanger = getVar('--danger', '#dc2626');
      const cWarn = getVar('--warning', '#d97706');
      const cPri = getVar('--primary', '#2563eb');
      const cOk = getVar('--success', '#059669');

      const refR = 32;
      ctx.beginPath();
      ctx.arc(cx, cy, refR, 0, Math.PI * 2);
      ctx.strokeStyle = cBorder;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      const ratio = (N * N) / Z;
      const drawR = Math.max(17, Math.min(84, refR * Math.pow(ratio, 0.42)));

      ctx.beginPath();
      ctx.arc(cx, cy, drawR, 0, Math.PI * 2);
      ctx.strokeStyle = cWarn;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + drawR, cy);
      ctx.strokeStyle = cWarn;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([2, 2]);
      ctx.stroke();
      ctx.setLineDash([]);

      const nRad = 7 + Z * 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, nRad, 0, Math.PI * 2);
      ctx.fillStyle = cDanger;
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`+${Z}`, cx, cy + 4);
      ctx.textAlign = 'left';

      ang += 0.032 * (Z / N);
      const ex = cx + drawR * Math.cos(ang);
      const ey = cy + drawR * Math.sin(ang);

      const vLen = Math.min(34, 10 + 7 * (Z / N));
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(ex - Math.sin(ang) * vLen, ey + Math.cos(ang) * vLen);
      ctx.strokeStyle = cOk;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(ex, ey, 5.2, 0, Math.PI * 2);
      ctx.fillStyle = cPri;
      ctx.fill();

      ctx.font = '11px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = cBorder;
      ctx.fillText('--- H(n=1) রেফারেন্স', 6, H - 5);
      ctx.fillStyle = cOk;
      ctx.fillText('→ বেগ (v)', W - 62, H - 5);

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isDark]);

  const rA = 0.529 * ((n * n) / z);
  const rPm = rA * 100;
  const v = 2.188 * (z / n);
  const eEv = -13.6 * ((z * z) / (n * n));
  const eKj = -1313.3 * ((z * z) / (n * n));
  const pctC = ((v / 300) * 100).toFixed(2);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1.5">
          {SPECIES.map((sp) => {
            const act = z === sp.z;
            return (
              <button
                key={sp.z}
                type="button"
                onClick={() => setZ(sp.z)}
                className={`min-h-[38px] px-2.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                  act
                    ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                    : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
                }`}
              >
                {sp.label}
              </button>
            );
          })}
        </div>
        <label className="flex items-center gap-2">
          <span className="text-xs text-[var(--muted)]">শক্তিস্তর (n):</span>
          <input
            type="range"
            min="1"
            max="4"
            step="1"
            value={n}
            onChange={(ev) => setN(+ev.target.value)}
            className="w-24"
          />
          <span className="font-mono font-bold text-sm text-[var(--primary)] w-12">n = {n}</span>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-5 flex flex-col items-center">
          <canvas ref={canvasRef} className="w-[220px] h-[200px]" />
          <div className="text-xs text-[var(--muted)] text-center">
            বেগ = আলোর বেগের {pctC}% · Z = +{z}
          </div>
        </div>

        <div className="sm:col-span-7 space-y-2.5">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
              <div className="text-[11px] text-[var(--muted)]">ব্যাসার্ধ (rₙ)</div>
              <div className="font-mono font-bold text-sm text-[var(--warning)]">{rA.toFixed(3)} Å</div>
              <div className="font-mono text-[11px] text-[var(--muted)]">{rPm.toFixed(1)} pm</div>
            </div>
            <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
              <div className="text-[11px] text-[var(--muted)]">বেগ (vₙ)</div>
              <div className="font-mono font-bold text-sm text-[var(--success)]">{v.toFixed(2)}×10⁶</div>
              <div className="font-mono text-[11px] text-[var(--muted)]">m s⁻¹</div>
            </div>
            <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
              <div className="text-[11px] text-[var(--muted)]">মোট শক্তি (Eₙ)</div>
              <div className="font-mono font-bold text-sm text-[var(--danger)]">{eEv.toFixed(2)} eV</div>
              <div className="font-mono text-[11px] text-[var(--muted)]">{Math.round(eKj)} kJ/mol</div>
            </div>
          </div>

          <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] text-xs text-[var(--muted)] leading-relaxed">
            <strong className="text-[var(--fg)]">লক্ষ্য করো:</strong> <span className="font-mono">Z</span> বাড়ালে নিউক্লিয়াসের
            টান বেড়ে কক্ষপথ <strong>ছোট</strong> হয় ও বেগ <strong>বাড়ে</strong>; আর <span className="font-mono">n</span> বাড়ালে
            ব্যাসার্ধ <span className="font-mono">n²</span> হারে (<span className="font-mono">1:4:9:16</span>) বড় হয় ও বেগ কমে!
          </div>
        </div>
      </div>
    </div>
  );
}
