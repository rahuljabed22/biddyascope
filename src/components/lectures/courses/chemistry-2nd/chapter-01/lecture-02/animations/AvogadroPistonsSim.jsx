"use client";

import React, { useEffect, useRef, useState } from 'react';

const GASES = {
  CO2: { name: 'CO₂', M: 44, color: '#3b82f6' },
  O2: { name: 'O₂', M: 32, color: '#10b981' },
  H2: { name: 'H₂', M: 2, color: '#f59e0b' },
};

export default function AvogadroPistonsSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [n2, setN2] = useState(0.2);
  const [gasKey, setGasKey] = useState('CO2');
  const [mode, setMode] = useState('piston'); // 'piston' (V ∝ n) vs 'rigid' (P ∝ n)

  const stateRef = useRef({ n2, gasKey, mode, isDark });
  stateRef.current = { n2, gasKey, mode, isDark };

  const pARef = useRef(
    Array.from({ length: 12 }, () => ({
      nx: 0.1 + Math.random() * 0.8,
      ny: 0.1 + Math.random() * 0.8,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
    }))
  );
  const pBRef = useRef(
    Array.from({ length: 36 }, () => ({
      nx: 0.1 + Math.random() * 0.8,
      ny: 0.1 + Math.random() * 0.8,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
    }))
  );

  const g = GASES[gasKey];
  const V1 = 0.1 * 22.414;
  const V2 = mode === 'piston' ? n2 * 22.414 : V1;
  const P2 = mode === 'piston' ? 1.0 : n2 / 0.1;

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

    const drawCyl = (dark, x, w, topY, botY, nVal, gasInfo, pts, count, label, curMode, dt) => {
      const fg = dark ? '#e5e7eb' : '#111827';
      const muted = dark ? '#9ca3af' : '#4b5563';
      const pistonFill = dark ? '#475569' : '#cbd5e1';

      const maxH = botY - topY - 14;
      const effVolFrac = curMode === 'piston' ? nVal / 0.3 : 0.1 / 0.3;
      const gasH = effVolFrac * maxH;
      const pistY = botY - gasH;

      ctx.fillStyle = fg;
      ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, x + w / 2, 17);

      ctx.fillStyle = `${gasInfo.color}22`;
      ctx.fillRect(x, pistY, w, gasH);

      ctx.fillStyle = gasInfo.color;
      const speed = gasInfo.M === 2 ? 1.7 : 1.0;
      for (let i = 0; i < count; i++) {
        const p = pts[i];
        p.nx += p.vx * speed * dt * 0.7;
        p.ny += p.vy * speed * dt * 0.7;
        if (p.nx < 0.08) { p.nx = 0.08; p.vx = Math.abs(p.vx); }
        if (p.nx > 0.92) { p.nx = 0.92; p.vx = -Math.abs(p.vx); }
        if (p.ny < 0.08) { p.ny = 0.08; p.vy = Math.abs(p.vy); }
        if (p.ny > 0.92) { p.ny = 0.92; p.vy = -Math.abs(p.vy); }
        ctx.beginPath();
        ctx.arc(x + p.nx * w, pistY + p.ny * gasH, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = fg;
      ctx.lineWidth = curMode === 'rigid' ? 2.6 : 1.8;
      ctx.beginPath();
      ctx.moveTo(x, topY);
      ctx.lineTo(x, botY);
      ctx.lineTo(x + w, botY);
      ctx.lineTo(x + w, topY);
      ctx.stroke();

      // Movable piston or locked steel lid
      ctx.fillStyle = curMode === 'rigid' ? '#ef4444' : pistonFill;
      ctx.fillRect(x + 1, pistY - 9, w - 2, 9);
      ctx.strokeStyle = muted;
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 1, pistY - 9, w - 2, 9);

      const vShow = (curMode === 'piston' ? nVal : 0.1) * 22.414;
      const pShow = curMode === 'piston' ? 1.0 : nVal / 0.1;

      ctx.fillStyle = fg;
      ctx.font = '600 12px monospace';
      ctx.fillText(`V=${vShow.toFixed(2)}L (${nVal.toFixed(2)}m)`, x + w / 2, botY + 16);
      ctx.fillStyle = curMode === 'rigid' && pShow > 1.01 ? '#ef4444' : muted;
      ctx.font = '600 12px monospace';
      ctx.fillText(`P = ${pShow.toFixed(1)} atm`, x + w / 2, pistY - 13);
      ctx.textAlign = 'left';
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const { n2: curN2, gasKey: curKey, mode: curMode, isDark: dark } = stateRef.current;
      const W = canvas.clientWidth || 480;
      const H = 215;

      ctx.clearRect(0, 0, W, H);

      const cylW = Math.min(132, W * 0.34);
      const gap = Math.min(72, Math.max(26, W * 0.14));
      const startX = (W - (cylW * 2 + gap)) / 2;
      const topY = 36;
      const botY = H - 26;

      drawCyl(dark, startX, cylW, topY, botY, 0.1, GASES.CO2, pARef.current, 12, 'পাত্র A: CO₂', 'piston', dt);
      const bCount = Math.round((curN2 / 0.1) * 12);
      const gB = GASES[curKey];
      drawCyl(dark, startX + cylW + gap, cylW, topY, botY, curN2, gB, pBRef.current, bCount, `পাত্র B: ${gB.name}`, curMode, dt);

      ctx.fillStyle = dark ? '#9ca3af' : '#4b5563';
      ctx.font = '700 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(curMode === 'piston' ? 'V ∝ n' : 'P ∝ n', W / 2, H / 2 - 4);
      ctx.font = '12px monospace';
      ctx.fillText(`(${(curN2 / 0.1).toFixed(1)}×)`, W / 2, H / 2 + 14);
      ctx.textAlign = 'left';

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
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('piston')}
            className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
              mode === 'piston'
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            চলমান পিস্টন (P স্থির → V ∝ n)
          </button>
          <button
            type="button"
            onClick={() => setMode('rigid')}
            className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
              mode === 'rigid'
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            দৃঢ় সিলিন্ডার (V স্থির → P ∝ n)
          </button>
        </div>

        <div className="flex items-center gap-1">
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
              {GASES[k].name} ({GASES[k].M})
            </button>
          ))}
        </div>
      </div>

      <label className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
        <span>পাত্র B-এর মোল (n₂):</span>
        <input
          type="range"
          min={0.05}
          max={0.3}
          step={0.05}
          value={n2}
          onChange={(e) => setN2(parseFloat(e.target.value))}
          className="flex-1 min-w-[150px] accent-[var(--primary)] touch-none"
        />
        <span className="font-mono font-semibold text-[var(--fg)]">
          {n2.toFixed(2)} mol ({(n2 * g.M).toFixed(2)} g)
        </span>
      </label>

      <div ref={wrapRef} className="w-full overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
        <canvas ref={canvasRef} className="block w-full" />
      </div>

      <div className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-3 py-2 text-xs text-[var(--fg)] leading-relaxed">
        {mode === 'piston' ? (
          <>
            <strong>অ্যাভোগাড্রো সূত্র:</strong> পিস্টন নড়তে পারে বলে চাপ স্থির (<span className="font-mono">1 atm</span>) থাকে এবং মোল{' '}
            <span className="font-mono">{(n2 / 0.1).toFixed(1)}×</span> হলে আয়তনও <span className="font-mono">V₂ = {V2.toFixed(2)} L</span> হয়—গ্যাস বদলে{' '}
            <span className="font-mono">{g.name}</span> দিলেও পিস্টনের উচ্চতা এক চুলও বদলায় না!
          </>
        ) : (
          <>
            <strong>দৃঢ় সিলিন্ডার:</strong> ঢাকনা শক্ত করে আটকে দেওয়ায় আয়তন (<span className="font-mono">{V1.toFixed(2)} L</span>) বাড়তে পারছে না—ফলে মোল{' '}
            <span className="font-mono">{(n2 / 0.1).toFixed(1)}×</span> করলে ভেতরের চাপ বেড়ে <strong className="font-mono text-[#ef4444]">{P2.toFixed(1)} atm</strong> হয়ে যায় (<span className="font-mono">P ∝ n</span>)!
          </>
        )}
      </div>
    </div>
  );
}
