"use client";

import React, { useEffect, useRef, useState } from 'react';

const GAS_OPTIONS = [
  { name: 'H₂', M: 2, color: '#10b981' },
  { name: 'He', M: 4, color: '#06b6d4' },
  { name: 'CH₄', M: 16, color: '#0284c7' },
  { name: 'NH₃', M: 17, color: '#6366f1' },
  { name: 'O₂', M: 32, color: '#f59e0b' },
  { name: 'CO₂', M: 44, color: '#ef4444' },
  { name: 'Cl₂', M: 71, color: '#84cc16' },
];

export default function DiffusionVsEffusionSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [mode, setMode] = useState('effusion'); // 'diffusion' | 'effusion'
  const [gasAIdx, setGasAIdx] = useState(0); // H2
  const [gasBIdx, setGasBIdx] = useState(4); // O2

  const gasA = GAS_OPTIONS[gasAIdx];
  const gasB = GAS_OPTIONS[gasBIdx];
  const ratio = Math.sqrt(gasB.M / gasA.M);

  const stateRef = useRef({ mode, gasA, gasB, isDark });
  stateRef.current = { mode, gasA, gasB, isDark };

  const createDots = () =>
    Array.from({ length: 32 }, (_, i) => {
      const a = Math.random() * Math.PI * 2;
      return {
        lane: i < 16 ? 0 : 1,
        x: 0.05 + Math.random() * 0.34,
        y: 0.14 + Math.random() * 0.72,
        vx: Math.cos(a),
        vy: Math.sin(a),
      };
    });

  const dotsRef = useRef(createDots());
  const reset = () => {
    dotsRef.current = createDots();
  };

  useEffect(() => {
    reset();
  }, [mode, gasAIdx, gasBIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = performance.now();

    const syncSize = () => {
      const w = Math.max(280, Math.floor(wrap.clientWidth));
      const h = 215;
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

    const draw = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const { mode: m, gasA: gA, gasB: gB, isDark: dark } = stateRef.current;
      const W = canvas.clientWidth || 480;
      const H = canvas.clientHeight || 215;

      const fg = dark ? '#f1f5f9' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const wall = dark ? '#64748b' : '#334155';

      ctx.clearRect(0, 0, W, H);

      const padX = 14;
      const laneW = W - padX * 2;
      const laneH = 74;
      const lanes = [
        { y: 26, gas: gA },
        { y: 122, gas: gB },
      ];

      let passed = [0, 0];

      lanes.forEach((ln, idx) => {
        // Container background
        ctx.fillStyle = dark ? 'rgba(30,41,59,0.5)' : 'rgba(241,245,249,0.75)';
        ctx.strokeStyle = dark ? '#334155' : '#cbd5e1';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(padX, ln.y, laneW, laneH, 10);
        ctx.fill();
        ctx.stroke();

        // Barrier at 42% width
        const wallX = padX + laneW * 0.42;
        if (m === 'effusion') {
          // Solid wall with tiny pinhole gap in middle!
          ctx.fillStyle = wall;
          ctx.fillRect(wallX - 3, ln.y, 6, laneH * 0.36);
          ctx.fillRect(wallX - 3, ln.y + laneH * 0.64, 6, laneH * 0.36);
        } else {
          // Diffusion: dashed virtual boundary (wide open!)
          ctx.strokeStyle = dark ? '#475569' : '#94a3b8';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(wallX, ln.y);
          ctx.lineTo(wallX, ln.y + laneH);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      });

      // Move & draw dots
      dotsRef.current.forEach((d) => {
        const gas = d.lane === 0 ? gA : gB;
        // True Graham speed scaling: v ~ 1 / sqrt(M)
        const spd = (0.95 / Math.sqrt(gas.M)) * 1.45;
        const prevX = d.x;
        d.x += d.vx * spd * dt;
        d.y += d.vy * spd * dt;

        if (d.y < 0.08) { d.y = 0.08; d.vy = Math.abs(d.vy); }
        if (d.y > 0.92) { d.y = 0.92; d.vy = -Math.abs(d.vy); }
        if (d.x < 0.03) { d.x = 0.03; d.vx = Math.abs(d.vx); }
        if (d.x > 0.97) { d.x = 0.97; d.vx = -Math.abs(d.vx); }

        // Effusion pinhole collision
        if (m === 'effusion') {
          const crossing = (prevX <= 0.41 && d.x > 0.41) || (prevX >= 0.43 && d.x < 0.43);
          const inHole = d.y >= 0.36 && d.y <= 0.64;
          if (crossing && !inHole) {
            d.x = prevX;
            d.vx = -d.vx;
          }
        }

        if (d.x > 0.43) passed[d.lane]++;

        const ln = lanes[d.lane];
        ctx.fillStyle = gas.color;
        ctx.beginPath();
        ctx.arc(padX + d.x * laneW, ln.y + d.y * laneH, gas.M < 10 ? 3.2 : gas.M > 35 ? 4.8 : 4, 0, Math.PI * 2);
        ctx.fill();
      });

      // Lane headers
      lanes.forEach((ln, idx) => {
        ctx.font = '700 12px "Noto Sans Bengali", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillStyle = ln.gas.color;
        ctx.fillText(`${ln.gas.name} (M = ${ln.gas.M})`, padX + 4, ln.y - 6);
        ctx.textAlign = 'right';
        ctx.fillStyle = muted;
        ctx.fillText(`পার হয়েছে: ${passed[idx]} / 16 অণু`, padX + laneW - 4, ln.y - 6);
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]/50 p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="text-sm font-bold text-[var(--fg)]">লাইভ ব্যাপন বনাম অনুব্যাপন (আণবিক ভরের দৌড়)</div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('diffusion')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-bold cursor-pointer border ${
              mode === 'diffusion'
                ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            ব্যাপন (উন্মুক্ত)
          </button>
          <button
            type="button"
            onClick={() => setMode('effusion')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-bold cursor-pointer border ${
              mode === 'effusion'
                ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
                : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            অনুব্যাপন (সূক্ষ্ম ছিদ্র)
          </button>
          <button
            type="button"
            onClick={reset}
            className="min-h-[38px] px-2.5 rounded-lg text-xs font-semibold border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] cursor-pointer"
          >
            রিসেট
          </button>
        </div>
      </div>

      <div ref={wrapRef} className="w-full">
        <canvas ref={canvasRef} className="block w-full rounded-lg" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-[var(--fg)]">ওপরের গ্যাস (A):</span>
          <select
            value={gasAIdx}
            onChange={(e) => setGasAIdx(Number(e.target.value))}
            className="min-h-[38px] px-2.5 rounded-lg border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] font-semibold"
          >
            {GAS_OPTIONS.map((g, i) => (
              <option key={g.name} value={i}>{g.name} (M = {g.M})</option>
            ))}
          </select>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-[var(--fg)]">নিচের গ্যাস (B):</span>
          <select
            value={gasBIdx}
            onChange={(e) => setGasBIdx(Number(e.target.value))}
            className="min-h-[38px] px-2.5 rounded-lg border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] font-semibold"
          >
            {GAS_OPTIONS.map((g, i) => (
              <option key={g.name} value={i}>{g.name} (M = {g.M})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="text-xs font-mono text-[var(--muted)] pt-1 border-t border-[var(--card-border)]">
        তাত্ত্বিক অনুপাত: r({gasA.name}) / r({gasB.name}) = √({gasB.M} / {gasA.M}) ={' '}
        <strong className="text-[var(--primary)]">{ratio.toFixed(2)} গুণ</strong>
      </div>
    </div>
  );
}
