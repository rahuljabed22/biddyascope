"use client";

import React, { useEffect, useRef, useState } from 'react';

const R = 0.082058;

export default function IdealGasChamberSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [n, setN] = useState(1.0);
  const [T, setT] = useState(273);
  const [V, setV] = useState(22.4);

  const stateRef = useRef({ n, T, V, isDark });
  stateRef.current = { n, T, V, isDark };

  const particlesRef = useRef(
    Array.from({ length: 56 }, () => {
      const a = Math.random() * Math.PI * 2;
      return {
        nx: 0.08 + Math.random() * 0.84,
        ny: 0.08 + Math.random() * 0.84,
        vx: Math.cos(a),
        vy: Math.sin(a),
      };
    })
  );

  const P = (n * R * T) / V;
  const pv = P * V;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = performance.now();

    const syncSize = () => {
      const w = Math.max(280, Math.floor(wrap.clientWidth));
      const h = w < 430 ? 285 : 200;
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
      const { n: curN, T: curT, V: curV, isDark: dark } = stateRef.current;
      const W = canvas.clientWidth || 480;
      const H = canvas.clientHeight || 200;
      const stacked = W < 430;
      const curP = (curN * R * curT) / curV;

      const fg = dark ? '#e5e7eb' : '#111827';
      const muted = dark ? '#9ca3af' : '#4b5563';
      const border = dark ? '#374151' : '#d1d5db';
      const pistonFill = dark ? '#475569' : '#cbd5e1';

      ctx.clearRect(0, 0, W, H);

      const x0 = 18;
      const y0 = 28;
      const chH = stacked ? 128 : H - 46;
      const maxW = stacked ? W - 36 : Math.min(265, W * 0.56);
      const curW = Math.max(46, (curV / 50) * maxW);

      const tNorm = (curT - 150) / 450;
      const cr = Math.round(59 + tNorm * 185);
      const cg = Math.round(130 - tNorm * 55);
      const cb = Math.round(246 - tNorm * 205);

      ctx.strokeStyle = border;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(x0, y0, maxW, chH);

      ctx.fillStyle = `rgba(${cr},${cg},${cb},0.13)`;
      ctx.fillRect(x0, y0, curW, chH);

      const count = Math.max(6, Math.round((curN / 3.0) * particlesRef.current.length));
      const spd = Math.sqrt(curT / 273) * 1.1;
      ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
      for (let i = 0; i < count; i++) {
        const p = particlesRef.current[i];
        p.nx += (p.vx * spd * dt * 110) / curW;
        p.ny += (p.vy * spd * dt * 110) / chH;
        if (p.nx < 0.05) { p.nx = 0.05; p.vx = Math.abs(p.vx); }
        if (p.nx > 0.95) { p.nx = 0.95; p.vx = -Math.abs(p.vx); }
        if (p.ny < 0.06) { p.ny = 0.06; p.vy = Math.abs(p.vy); }
        if (p.ny > 0.94) { p.ny = 0.94; p.vy = -Math.abs(p.vy); }
        ctx.beginPath();
        ctx.arc(x0 + p.nx * curW, y0 + p.ny * chH, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = fg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x0 + maxW, y0);
      ctx.lineTo(x0, y0);
      ctx.lineTo(x0, y0 + chH);
      ctx.lineTo(x0 + maxW, y0 + chH);
      ctx.stroke();

      ctx.fillStyle = pistonFill;
      ctx.fillRect(x0 + curW - 5, y0 + 1, 10, chH - 2);
      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(x0 + curW - 5, y0 + 1, 10, chH - 2);

      ctx.fillStyle = fg;
      ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText(`আদর্শ গ্যাস পাত্র (V = ${curV.toFixed(1)} L, n = ${curN.toFixed(1)} mol)`, x0, 18);

      // Pressure readout & 3-law summary
      const rx = stacked ? 18 : x0 + maxW + 24;
      const ry = stacked ? 182 : 30;
      const rw = stacked ? W - 36 : W - rx - 14;

      ctx.fillStyle = fg;
      ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText(`ফলাফল চাপ P = nRT / V`, rx, ry);

      const barW = Math.min(200, rw);
      ctx.fillStyle = border;
      ctx.fillRect(rx, ry + 8, barW, 15);
      ctx.fillStyle = curP > 6 ? '#ef4444' : curP > 3 ? '#f59e0b' : '#10b981';
      ctx.fillRect(rx, ry + 8, barW * Math.min(1, curP / 12), 15);

      ctx.fillStyle = fg;
      ctx.font = '700 14px monospace';
      ctx.fillText(`${curP.toFixed(2)} atm`, rx, ry + 42);

      ctx.fillStyle = muted;
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      if (stacked) {
        ctx.fillText('V ∝ 1/P (বয়েল) · V ∝ T (চার্লস) · V ∝ n (অ্যাভোগাড্রো)', rx, ry + 66);
      } else {
        ctx.fillText('৩ সূত্রের মহামিলন:', rx, ry + 68);
        ctx.fillText('• V ∝ 1/P (বয়েল)', rx, ry + 88);
        ctx.fillText('• V ∝ T   (চার্লস)', rx, ry + 106);
        ctx.fillText('• V ∝ n   (অ্যাভোগাড্রো)', rx, ry + 124);
      }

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
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pb-2.5 border-b border-[var(--card-border)] text-xs">
        <label className="flex items-center justify-between gap-2 text-[var(--muted)]">
          <span>মোল (n):</span>
          <input
            type="range"
            min={0.5}
            max={3.0}
            step={0.1}
            value={n}
            onChange={(e) => setN(parseFloat(e.target.value))}
            className="flex-1 max-w-[130px] accent-[var(--primary)] touch-none"
          />
          <span className="font-mono font-semibold text-[var(--fg)] w-14 text-right">{n.toFixed(1)} mol</span>
        </label>
        <label className="flex items-center justify-between gap-2 text-[var(--muted)]">
          <span>তাপমাত্রা (T):</span>
          <input
            type="range"
            min={150}
            max={600}
            step={10}
            value={T}
            onChange={(e) => setT(parseInt(e.target.value, 10))}
            className="flex-1 max-w-[130px] accent-[var(--primary)] touch-none"
          />
          <span className="font-mono font-semibold text-[var(--fg)] w-12 text-right">{T} K</span>
        </label>
        <label className="flex items-center justify-between gap-2 text-[var(--muted)]">
          <span>আয়তন (V):</span>
          <input
            type="range"
            min={10}
            max={50}
            step={0.5}
            value={V}
            onChange={(e) => setV(parseFloat(e.target.value))}
            className="flex-1 max-w-[130px] accent-[var(--primary)] touch-none"
          />
          <span className="font-mono font-semibold text-[var(--fg)] w-14 text-right">{V.toFixed(1)} L</span>
        </label>
      </div>

      <div ref={wrapRef} className="w-full overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
        <canvas ref={canvasRef} className="block w-full" />
      </div>

      <div className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-3 py-2 text-xs font-mono text-[var(--fg)]">
        P = <strong>{P.toFixed(2)} atm</strong> · বামপক্ষ PV = <strong>{pv.toFixed(1)}</strong> L·atm = ডানপক্ষ nRT ={' '}
        <strong>{pv.toFixed(1)}</strong> L·atm
      </div>
    </div>
  );
}
