"use client";

import React, { useEffect, useRef, useState } from 'react';

const GASES = {
  O2: { name: 'O₂', M: 32, color: '#3b82f6' },
  CO2: { name: 'CO₂', M: 44, color: '#10b981' },
  N2: { name: 'N₂', M: 28, color: '#f59e0b' },
};

const W1 = 18.5;
const T1 = 300;

export default function OpenVesselEscapeSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [T2, setT2] = useState(300);
  const [gasKey, setGasKey] = useState('O2');

  const stateRef = useRef({ T2, gasKey, isDark });
  stateRef.current = { T2, gasKey, isDark };

  const inPtsRef = useRef(
    Array.from({ length: 36 }, () => ({
      nx: 0.1 + Math.random() * 0.8,
      ny: 0.1 + Math.random() * 0.8,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
    }))
  );
  const outPtsRef = useRef(
    Array.from({ length: 20 }, () => ({ x: Math.random(), y: Math.random() }))
  );

  const g = GASES[gasKey];
  const w2 = (W1 * T1) / T2;
  const escaped = W1 - w2;
  const density = (1.0 * g.M) / (0.082058 * T2);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = performance.now();

    const syncSize = () => {
      const w = Math.max(280, Math.floor(wrap.clientWidth));
      const h = w < 430 ? 310 : 200;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(syncSize);
    ro.observe(wrap);
    syncSize();

    const loop = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const { T2: curT2, gasKey: curKey, isDark: dark } = stateRef.current;
      const W = canvas.clientWidth || 480;
      const H = canvas.clientHeight || 200;
      const stacked = W < 430;
      const curG = GASES[curKey];

      const fg = dark ? '#e5e7eb' : '#111827';
      const muted = dark ? '#9ca3af' : '#4b5563';
      const border = dark ? '#374151' : '#d1d5db';

      const curW2 = (W1 * T1) / curT2;
      const curEsc = W1 - curW2;
      const curD = (1.0 * curG.M) / (0.082058 * curT2);
      const keepCount = Math.round((curW2 / W1) * inPtsRef.current.length);
      const escCount = inPtsRef.current.length - keepCount;

      ctx.clearRect(0, 0, W, H);

      const fw = stacked ? 150 : Math.min(150, W * 0.34);
      const fx = stacked ? (W - fw) / 2 : 28;
      const fy = 52;
      const fh = stacked ? 105 : H - 76;
      const neckW = 28;
      const neckX = fx + (fw - neckW) / 2;

      ctx.fillStyle = `${curG.color}1c`;
      ctx.fillRect(fx, fy, fw, fh);

      const spd = Math.sqrt(curT2 / 300) * 1.1;
      ctx.fillStyle = curG.color;
      for (let i = 0; i < keepCount; i++) {
        const p = inPtsRef.current[i];
        p.nx += p.vx * spd * dt * 0.9;
        p.ny += p.vy * spd * dt * 0.9;
        if (p.nx < 0.06) { p.nx = 0.06; p.vx = Math.abs(p.vx); }
        if (p.nx > 0.94) { p.nx = 0.94; p.vx = -Math.abs(p.vx); }
        if (p.ny < 0.08) { p.ny = 0.08; p.vy = Math.abs(p.vy); }
        if (p.ny > 0.92) { p.ny = 0.92; p.vy = -Math.abs(p.vy); }
        ctx.beginPath();
        ctx.arc(fx + p.nx * fw, fy + p.ny * fh, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#ef4444';
      for (let i = 0; i < Math.min(escCount, outPtsRef.current.length); i++) {
        const ep = outPtsRef.current[i];
        ep.y -= dt * 0.65;
        if (ep.y < 0) {
          ep.y = 1;
          ep.x = Math.random();
        }
        const ex = neckX + 4 + ep.x * (neckW - 8) + (1 - ep.y) * ((ep.x - 0.5) * 44);
        const ey = fy - 16 - (1 - ep.y) * 28;
        ctx.globalAlpha = Math.max(0.2, ep.y);
        ctx.beginPath();
        ctx.arc(ex, ey, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.strokeStyle = fg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(neckX, fy - 18);
      ctx.lineTo(neckX, fy);
      ctx.lineTo(fx, fy);
      ctx.lineTo(fx, fy + fh);
      ctx.lineTo(fx + fw, fy + fh);
      ctx.lineTo(fx + fw, fy);
      ctx.lineTo(neckX + neckW, fy);
      ctx.lineTo(neckX + neckW, fy - 18);
      ctx.stroke();

      ctx.fillStyle = muted;
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('খোলা পাত্র (P ও V স্থির)', fx + fw / 2, fy + fh + 16);
      ctx.textAlign = 'left';

      // Right / Bottom Bars
      const rx = stacked ? 18 : fx + fw + 30;
      const ry = stacked ? 194 : 28;
      const rw = stacked ? W - 36 : W - rx - 16;
      const maxB = Math.max(120, Math.min(220, rw));

      ctx.fillStyle = fg;
      ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText(`w₁T₁ = w₂T₂ · ঘনত্ব d = PM/RT`, rx, ry);

      ctx.fillStyle = muted;
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillText(`অবশিষ্ট ভর w₂ = ${curW2.toFixed(2)} g`, rx, ry + 22);
      ctx.fillStyle = border;
      ctx.fillRect(rx, ry + 28, maxB, 12);
      ctx.fillStyle = curG.color;
      ctx.fillRect(rx, ry + 28, maxB * (curW2 / W1), 12);

      ctx.fillStyle = muted;
      ctx.fillText(`বেরিয়ে গেছে Δw = ${curEsc.toFixed(2)} g`, rx, ry + 60);
      ctx.fillStyle = border;
      ctx.fillRect(rx, ry + 66, maxB, 12);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(rx, ry + 66, maxB * (curEsc / W1), 12);

      ctx.fillStyle = muted;
      ctx.fillText(`ঘনত্ব d = ${curD.toFixed(2)} g/L (বা kg/m³)`, rx, ry + 98);
      ctx.fillStyle = border;
      ctx.fillRect(rx, ry + 104, maxB, 12);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(rx, ry + 104, maxB * Math.min(1, curD / 2.2), 12);

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-1.5">
          {Object.keys(GASES).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setGasKey(k)}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                gasKey === k
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                  : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
              }`}
            >
              {GASES[k].name} (M={GASES[k].M})
            </button>
          ))}
        </div>
        <span className="font-mono text-xs font-semibold text-[var(--fg)]">
          T₂ = {T2} K ({T2 - 273}°C)
        </span>
      </div>

      <label className="flex items-center gap-2 text-xs text-[var(--muted)]">
        <span>পাত্রের তাপমাত্রা (T₂):</span>
        <input
          type="range"
          min={300}
          max={600}
          step={5}
          value={T2}
          onChange={(e) => setT2(parseInt(e.target.value, 10))}
          className="flex-1 accent-[var(--primary)] touch-none"
        />
      </label>

      <div ref={wrapRef} className="w-full overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
        <canvas ref={canvasRef} className="block w-full" />
      </div>

      <div className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-3 py-2 text-xs font-mono text-[var(--fg)]">
        অবশিষ্ট w₂ = <strong>{w2.toFixed(2)} g</strong> · নির্গত Δw = <strong>{escaped.toFixed(2)} g</strong> · ঘনত্ব d ={' '}
        <strong>{density.toFixed(2)} g/L</strong> (= {density.toFixed(2)} kg/m³)
      </div>
    </div>
  );
}
