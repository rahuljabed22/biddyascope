"use client";

import React, { useEffect, useRef, useState } from 'react';

const PRESSURES = [
  { label: 'P₁ (1 atm)', atm: 1, V0: 800, color: '#3b82f6' },
  { label: 'P₂ (2 atm)', atm: 2, V0: 400, color: '#10b981' },
  { label: 'P₃ (4 atm)', atm: 4, V0: 200, color: '#f59e0b' },
];

export default function CharlesIsobarGraphSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [graph, setGraph] = useState('vt_c');
  const [tC, setTC] = useState(50);

  const curT = Math.max(0, tC + 273);
  const v1 = (800 * curT) / 273;
  const v2 = (400 * curT) / 273;
  const v3 = (200 * curT) / 273;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      const W = Math.max(280, Math.floor(wrap.clientWidth));
      const H = 225;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const fg = isDark ? '#e5e7eb' : '#111827';
      const muted = isDark ? '#9ca3af' : '#4b5563';
      const grid = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)';

      ctx.clearRect(0, 0, W, H);

      const padL = 44;
      const padR = W < 400 ? 52 : 70;
      const padT = 26;
      const padB = 30;
      const gx = padL;
      const gy = padT;
      const gw = Math.max(120, W - padL - padR);
      const gh = H - padT - padB;

      // Grid
      ctx.strokeStyle = grid;
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath();
        ctx.moveTo(gx, gy + (gh * i) / 4);
        ctx.lineTo(gx + gw, gy + (gh * i) / 4);
        ctx.moveTo(gx + (gw * i) / 4, gy);
        ctx.lineTo(gx + (gw * i) / 4, gy + gh);
        ctx.stroke();
      }

      if (graph === 'vt_c') {
        const mapX = (t) => gx + ((t + 300) / 620) * gw;
        const mapY = (v) => gy + gh - (v / 1800) * gh;
        const x0 = mapX(0);
        const xAbs = mapX(-273);

        ctx.strokeStyle = fg;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x0, gy);
        ctx.lineTo(x0, gy + gh);
        ctx.moveTo(gx, gy + gh);
        ctx.lineTo(gx + gw, gy + gh);
        ctx.stroke();

        // Vertical helper line at current tC
        const vx = mapX(tC);
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = muted;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(vx, gy + 6);
        ctx.lineTo(vx, gy + gh);
        ctx.stroke();
        ctx.restore();

        PRESSURES.forEach((pr) => {
          ctx.strokeStyle = pr.color;
          ctx.lineWidth = 2.2;
          ctx.save();
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(xAbs, mapY(0));
          ctx.lineTo(mapX(-60), mapY((pr.V0 * 213) / 273));
          ctx.stroke();
          ctx.restore();

          ctx.beginPath();
          ctx.moveTo(mapX(-60), mapY((pr.V0 * 213) / 273));
          ctx.lineTo(mapX(300), mapY((pr.V0 * 573) / 273));
          ctx.stroke();

          const dotV = (pr.V0 * curT) / 273;
          ctx.fillStyle = pr.color;
          ctx.beginPath();
          ctx.arc(vx, mapY(dotV), 4.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
          ctx.fillText(W < 400 ? pr.label.slice(0, 2) : pr.label, mapX(300) + 4, mapY((pr.V0 * 573) / 273) + 4);
        });

        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(xAbs, mapY(0), 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '600 12px sans-serif';
        ctx.fillText('-273°C', xAbs - 14, gy + gh + 15);
        ctx.fillStyle = muted;
        ctx.font = '12px sans-serif';
        ctx.fillText('0°C', x0 - 8, gy + gh + 15);
        ctx.fillText('t (°C) →', gx + gw - 42, H - 6);
        ctx.fillStyle = fg;
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('সব রেখা -273°C বিন্দুতে মিলিত হয় (ঢাল = V₀/273)', gx, 16);
      } else if (graph === 'vt_k') {
        const mapX = (T) => gx + (T / 600) * gw;
        const mapY = (v) => gy + gh - (v / 1800) * gh;

        ctx.strokeStyle = fg;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gy + gh);
        ctx.lineTo(gx + gw, gy + gh);
        ctx.stroke();

        const vx = mapX(curT);
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = muted;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(vx, gy + 6);
        ctx.lineTo(vx, gy + gh);
        ctx.stroke();
        ctx.restore();

        PRESSURES.forEach((pr) => {
          ctx.strokeStyle = pr.color;
          ctx.lineWidth = 2.2;
          ctx.save();
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(mapX(0), mapY(0));
          ctx.lineTo(mapX(140), mapY((pr.V0 * 140) / 273));
          ctx.stroke();
          ctx.restore();

          ctx.beginPath();
          ctx.moveTo(mapX(140), mapY((pr.V0 * 140) / 273));
          ctx.lineTo(mapX(573), mapY((pr.V0 * 573) / 273));
          ctx.stroke();

          ctx.fillStyle = pr.color;
          ctx.beginPath();
          ctx.arc(vx, mapY((pr.V0 * curT) / 273), 4.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
          ctx.fillText(W < 400 ? pr.label.slice(0, 2) : pr.label, mapX(573) + 4, mapY((pr.V0 * 573) / 273) + 4);
        });

        ctx.fillStyle = fg;
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('আইসোবার (মূলবিন্দুগামী সরলরেখা) · P₃ > P₂ > P₁', gx, 16);
        ctx.fillStyle = muted;
        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('তাপমাত্রা, T (K) →', gx + gw / 2 - 42, H - 6);
        ctx.fillText('0 K', gx - 6, gy + gh + 15);
      } else {
        const mapX = (T) => gx + (T / 600) * gw;
        const mapY = (k) => gy + gh - (k / 3.5) * gh;

        ctx.strokeStyle = fg;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gy + gh);
        ctx.lineTo(gx + gw, gy + gh);
        ctx.stroke();

        PRESSURES.forEach((pr) => {
          const kVal = pr.V0 / 273;
          const yy = mapY(kVal);
          ctx.strokeStyle = pr.color;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(mapX(30), yy);
          ctx.lineTo(mapX(573), yy);
          ctx.stroke();

          ctx.fillStyle = pr.color;
          ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
          ctx.fillText(W < 400 ? pr.label.slice(0, 2) : pr.label, mapX(573) + 4, yy + 4);
        });

        ctx.fillStyle = fg;
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('V/T = ধ্রুবক (সর্বনিম্ন চাপ P₁ সবচেয়ে ওপরে)', gx, 16);
        ctx.fillStyle = muted;
        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('তাপমাত্রা, T (K) →', gx + gw / 2 - 42, H - 6);
      }

      // Y label
      ctx.save();
      ctx.fillStyle = muted;
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.translate(14, gy + gh / 2 + 18);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(graph === 'vdivt' ? 'V/T (mL/K)' : 'আয়তন, V (mL)', 0, 0);
      ctx.restore();
    };

    const ro = new ResizeObserver(draw);
    ro.observe(wrap);
    draw();
    return () => ro.disconnect();
  }, [graph, tC, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'vt_c', label: 'V বনাম t (°C)' },
            { id: 'vt_k', label: 'V বনাম T (K)' },
            { id: 'vdivt', label: 'V/T বনাম T' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGraph(tab.id)}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border cursor-pointer transition ${
                graph === tab.id
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                  : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-xs text-[var(--muted)]">
          <span>তাপমাত্রা দাগ:</span>
          <input
            type="range"
            min={-273}
            max={280}
            step={5}
            value={tC}
            onChange={(e) => setTC(parseInt(e.target.value, 10))}
            className="w-28 sm:w-36 accent-[var(--primary)] touch-none"
          />
          <span className="font-mono font-semibold text-[var(--fg)] w-14 text-right">{curT} K</span>
        </label>
      </div>

      <div ref={wrapRef} className="w-full overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
        <canvas ref={canvasRef} className="block w-full" />
      </div>

      <div className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-3 py-2 text-xs text-[var(--fg)] leading-relaxed">
        একই তাপমাত্রা <strong className="font-mono">T = {curT} K</strong>-এ: P₁(1 atm)-এ আয়তন{' '}
        <strong className="font-mono text-[#3b82f6]">{v1.toFixed(0)} mL</strong> &gt; P₂(2 atm)-এ{' '}
        <strong className="font-mono text-[#10b981]">{v2.toFixed(0)} mL</strong> &gt; P₃(4 atm)-এ{' '}
        <strong className="font-mono text-[#f59e0b]">{v3.toFixed(0)} mL</strong> — তাই ওপরের রেখার চাপ সবচেয়ে কম (<strong>P₃ &gt; P₂ &gt; P₁</strong>)!
      </div>
    </div>
  );
}
