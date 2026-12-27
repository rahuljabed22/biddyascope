"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function DaltonPartialPressureSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [nN2, setNN2] = useState(4);
  const [nO2, setNO2] = useState(2);
  const [nH2, setNH2] = useState(2);

  const stateRef = useRef({ nN2, nO2, nH2, isDark });
  stateRef.current = { nN2, nO2, nH2, isDark };

  const particlesRef = useRef(
    Array.from({ length: 48 }, (_, i) => {
      const a = Math.random() * Math.PI * 2;
      return {
        idx: i,
        nx: 0.1 + Math.random() * 0.8,
        ny: 0.1 + Math.random() * 0.8,
        vx: Math.cos(a),
        vy: Math.sin(a),
      };
    })
  );

  // V = 20 L, T = 300 K => P = n * 0.0821 * 300 / 20 = n * 1.2315 atm
  const factor = (0.0821 * 300) / 20;
  const nTotal = nN2 + nO2 + nH2;
  const pN2 = nN2 * factor;
  const pO2 = nO2 * factor;
  const pH2 = nH2 * factor;
  const pTotal = pN2 + pO2 + pH2;

  const xN2 = nTotal > 0 ? nN2 / nTotal : 0;
  const xO2 = nTotal > 0 ? nO2 / nTotal : 0;
  const xH2 = nTotal > 0 ? nH2 / nTotal : 0;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = performance.now();

    const syncSize = () => {
      const w = Math.max(280, Math.floor(wrap.clientWidth));
      const h = w < 440 ? 310 : 210;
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
      const { nN2: cN2, nO2: cO2, nH2: cH2, isDark: dark } = stateRef.current;
      const W = canvas.clientWidth || 480;
      const H = canvas.clientHeight || 210;
      const stacked = W < 440;

      const fg = dark ? '#f1f5f9' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const border = dark ? '#334155' : '#cbd5e1';

      ctx.clearRect(0, 0, W, H);

      // Chamber box
      const boxX = stacked ? 18 : 16;
      const boxY = 26;
      const boxW = stacked ? W - 36 : Math.min(230, W * 0.44);
      const boxH = stacked ? 136 : H - 44;

      ctx.fillStyle = dark ? 'rgba(30,41,59,0.55)' : 'rgba(241,245,249,0.75)';
      ctx.strokeStyle = border;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = muted;
      ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('V = 20 L, T = 300 K (স্থির পাত্র)', boxX + boxW / 2, 17);

      // Determine particle counts (3 dots per mole)
      const countN2 = cN2 * 3;
      const countO2 = cO2 * 3;
      const countH2 = cH2 * 3;

      const list = particlesRef.current;
      for (let i = 0; i < countN2 + countO2 + countH2 && i < list.length; i++) {
        const p = list[i];
        let color = '#6366f1';
        let speed = 0.48;
        let rad = 4.2;
        if (i >= countN2 && i < countN2 + countO2) {
          color = '#0284c7';
          speed = 0.45;
          rad = 4.5;
        } else if (i >= countN2 + countO2) {
          color = '#10b981';
          speed = 1.05; // H2 moves much faster!
          rad = 3.2;
        }

        p.nx += p.vx * speed * dt;
        p.ny += p.vy * speed * dt;
        if (p.nx < 0.05) { p.nx = 0.05; p.vx = Math.abs(p.vx); }
        if (p.nx > 0.95) { p.nx = 0.95; p.vx = -Math.abs(p.vx); }
        if (p.ny < 0.07) { p.ny = 0.07; p.vy = Math.abs(p.vy); }
        if (p.ny > 0.93) { p.ny = 0.93; p.vy = -Math.abs(p.vy); }

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(boxX + p.nx * boxW, boxY + p.ny * boxH, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pressure Bars (Right or Bottom)
      const px = stacked ? 18 : boxX + boxW + 24;
      const py = stacked ? boxY + boxH + 22 : 28;
      const pw = stacked ? W - 36 : W - px - 16;

      const curPN2 = cN2 * factor;
      const curPO2 = cO2 * factor;
      const curPH2 = cH2 * factor;
      const curPTot = curPN2 + curPO2 + curPH2;
      const maxP = 18 * factor; // max 6+6+6 = 18 mol

      ctx.textAlign = 'left';
      ctx.font = '700 12.5px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = fg;
      ctx.fillText(`মোট চাপ Pₘ = ${curPTot.toFixed(2)} atm`, px, py + 4);

      const rows = [
        { label: `N₂ (${curPN2.toFixed(2)} atm)`, val: curPN2, color: '#6366f1' },
        { label: `O₂ (${curPO2.toFixed(2)} atm)`, val: curPO2, color: '#0284c7' },
        { label: `H₂ (${curPH2.toFixed(2)} atm)`, val: curPH2, color: '#10b981' },
        { label: `মোট Pₘ`, val: curPTot, color: '#ef4444' },
      ];

      rows.forEach((r, idx) => {
        const ry = py + 18 + idx * 27;
        ctx.fillStyle = muted;
        ctx.font = '600 11.5px "Noto Sans Bengali", sans-serif';
        ctx.fillText(r.label, px, ry + 10);

        const barX = px + (stacked ? 105 : 112);
        const barW = Math.max(40, pw - (stacked ? 108 : 116));
        ctx.fillStyle = dark ? '#1e293b' : '#e2e8f0';
        ctx.beginPath();
        ctx.roundRect(barX, ry, barW, 13, 6);
        ctx.fill();

        const fillW = Math.min(barW, (r.val / maxP) * barW);
        if (fillW > 2) {
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.roundRect(barX, ry, fillW, 13, 6);
          ctx.fill();
        }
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
        <div className="text-sm font-bold text-[var(--fg)]">লাইভ ডাল্টন আংশিক চাপ সিমুলেটর</div>
        <div className="text-xs font-mono text-[var(--primary)] font-semibold">
          Pₘ = {pN2.toFixed(2)} + {pO2.toFixed(2)} + {pH2.toFixed(2)} = {pTotal.toFixed(2)} atm
        </div>
      </div>

      <div ref={wrapRef} className="w-full">
        <canvas ref={canvasRef} className="block w-full rounded-lg" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        <label className="space-y-1 text-xs">
          <div className="flex justify-between font-semibold">
            <span className="text-indigo-500">N₂ মোল (n₁)</span>
            <span>{nN2} mol · X₁ = {xN2.toFixed(2)}</span>
          </div>
          <input type="range" min={0} max={5} step={1} value={nN2} onChange={(e) => setNN2(Number(e.target.value))} />
        </label>

        <label className="space-y-1 text-xs">
          <div className="flex justify-between font-semibold">
            <span className="text-sky-500">O₂ মোল (n₂)</span>
            <span>{nO2} mol · X₂ = {xO2.toFixed(2)}</span>
          </div>
          <input type="range" min={0} max={5} step={1} value={nO2} onChange={(e) => setNO2(Number(e.target.value))} />
        </label>

        <label className="space-y-1 text-xs">
          <div className="flex justify-between font-semibold">
            <span className="text-emerald-500">H₂ মোল (n₃)</span>
            <span>{nH2} mol · X₃ = {xH2.toFixed(2)}</span>
          </div>
          <input type="range" min={0} max={5} step={1} value={nH2} onChange={(e) => setNH2(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
