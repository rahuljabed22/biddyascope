"use client";

import React, { useEffect, useRef, useState } from 'react';

const VOLS = [
  { label: 'V₁ (1 L)', V: 1, color: '#3b82f6' },
  { label: 'V₂ (2 L)', V: 2, color: '#10b981' },
  { label: 'V₃ (4 L)', V: 4, color: '#f59e0b' },
];

export default function IsochoreGraphSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [graph, setGraph] = useState('pt_k');
  const [curT, setCurT] = useState(350);

  const p1 = (0.00821 * curT) / 1;
  const p2 = (0.00821 * curT) / 2;
  const p3 = (0.00821 * curT) / 4;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      const W = Math.max(280, Math.floor(wrap.clientWidth));
      const H = 220;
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
      const padR = W < 400 ? 48 : 66;
      const padT = 26;
      const padB = 30;
      const gx = padL;
      const gy = padT;
      const gw = Math.max(120, W - padL - padR);
      const gh = H - padT - padB;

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

      if (graph === 'pt_k') {
        const mapX = (T) => gx + (T / 600) * gw;
        const mapY = (P) => gy + gh - (P / 5.2) * gh;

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
        ctx.moveTo(vx, gy + 8);
        ctx.lineTo(vx, gy + gh);
        ctx.stroke();
        ctx.restore();

        VOLS.forEach((v) => {
          ctx.strokeStyle = v.color;
          ctx.lineWidth = 2.2;
          ctx.save();
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(mapX(0), mapY(0));
          ctx.lineTo(mapX(120), mapY((0.00821 * 120) / v.V));
          ctx.stroke();
          ctx.restore();

          ctx.beginPath();
          ctx.moveTo(mapX(120), mapY((0.00821 * 120) / v.V));
          ctx.lineTo(mapX(580), mapY((0.00821 * 580) / v.V));
          ctx.stroke();

          ctx.fillStyle = v.color;
          ctx.beginPath();
          ctx.arc(vx, mapY((0.00821 * curT) / v.V), 4.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
          ctx.fillText(W < 400 ? v.label.slice(0, 2) : v.label, mapX(580) + 4, mapY((0.00821 * 580) / v.V) + 4);
        });

        ctx.fillStyle = fg;
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('আইসোকোর (মূলবিন্দুগামী সরলরেখা) · V₃ > V₂ > V₁', gx, 16);
        ctx.fillStyle = muted;
        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('তাপমাত্রা, T (K) →', gx + gw / 2 - 42, H - 6);
        ctx.fillText('0 K', gx - 6, gy + gh + 15);
      } else if (graph === 'pt_c') {
        const mapX = (t) => gx + ((t + 300) / 620) * gw;
        const mapY = (P) => gy + gh - (P / 5.2) * gh;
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

        const vx = mapX(curT - 273);
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = muted;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(vx, gy + 8);
        ctx.lineTo(vx, gy + gh);
        ctx.stroke();
        ctx.restore();

        VOLS.forEach((v) => {
          ctx.strokeStyle = v.color;
          ctx.lineWidth = 2.2;
          ctx.save();
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(xAbs, mapY(0));
          ctx.lineTo(mapX(-80), mapY((0.00821 * 193) / v.V));
          ctx.stroke();
          ctx.restore();

          ctx.beginPath();
          ctx.moveTo(mapX(-80), mapY((0.00821 * 193) / v.V));
          ctx.lineTo(mapX(300), mapY((0.00821 * 573) / v.V));
          ctx.stroke();

          ctx.fillStyle = v.color;
          ctx.beginPath();
          ctx.arc(vx, mapY((0.00821 * curT) / v.V), 4.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
          ctx.fillText(W < 400 ? v.label.slice(0, 2) : v.label, mapX(300) + 4, mapY((0.00821 * 573) / v.V) + 4);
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
        ctx.fillText('t (°C) →', gx + gw - 40, H - 6);
        ctx.fillStyle = fg;
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('P বনাম t (°C) · ঢাল m = P₀/273 · সব রেখা -273°C-এ মেলে', gx, 16);
      } else {
        const mapX = (T) => gx + (T / 600) * gw;
        const mapY = (k) => gy + gh - (k / 0.01) * gh;

        ctx.strokeStyle = fg;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gy + gh);
        ctx.lineTo(gx + gw, gy + gh);
        ctx.stroke();

        VOLS.forEach((v) => {
          const yy = mapY(0.00821 / v.V);
          ctx.strokeStyle = v.color;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(mapX(30), yy);
          ctx.lineTo(mapX(580), yy);
          ctx.stroke();
          ctx.fillStyle = v.color;
          ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
          ctx.fillText(W < 400 ? v.label.slice(0, 2) : v.label, mapX(580) + 4, yy + 4);
        });

        ctx.fillStyle = fg;
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('P/T = ধ্রুবক (কম আয়তন V₁ সবচেয়ে ওপরে)', gx, 16);
        ctx.fillStyle = muted;
        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('তাপমাত্রা, T (K) →', gx + gw / 2 - 42, H - 6);
      }

      ctx.save();
      ctx.fillStyle = muted;
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.translate(14, gy + gh / 2 + 16);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(graph === 'pdivt' ? 'P/T' : 'চাপ, P (atm)', 0, 0);
      ctx.restore();
    };

    const ro = new ResizeObserver(draw);
    ro.observe(wrap);
    draw();
    return () => ro.disconnect();
  }, [graph, curT, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'pt_k', label: 'P বনাম T (K)' },
            { id: 'pt_c', label: 'P বনাম t (°C)' },
            { id: 'pdivt', label: 'P/T বনাম T' },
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
            min={150}
            max={550}
            step={10}
            value={curT}
            onChange={(e) => setCurT(parseInt(e.target.value, 10))}
            className="w-28 sm:w-36 accent-[var(--primary)] touch-none"
          />
          <span className="font-mono font-semibold text-[var(--fg)] w-12 text-right">{curT} K</span>
        </label>
      </div>

      <div ref={wrapRef} className="w-full overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
        <canvas ref={canvasRef} className="block w-full" />
      </div>

      <div className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-3 py-2 text-xs text-[var(--fg)] leading-relaxed">
        একই তাপমাত্রা <strong className="font-mono">T = {curT} K</strong>-এ: V₁(1 L)-এ চাপ{' '}
        <strong className="font-mono text-[#3b82f6]">{p1.toFixed(2)} atm</strong> &gt; V₂(2 L)-এ{' '}
        <strong className="font-mono text-[#10b981]">{p2.toFixed(2)} atm</strong> &gt; V₃(4 L)-এ{' '}
        <strong className="font-mono text-[#f59e0b]">{p3.toFixed(2)} atm</strong> — তাই ওপরের রেখার আয়তন সবচেয়ে কম (<strong>V₃ &gt; V₂ &gt; V₁</strong>)!
      </div>
    </div>
  );
}
