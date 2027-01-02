"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function RefrigeratorCopSim({ isDark }) {
  const canvasRef = useRef(null);
  const [tc2, setTc2] = useState(-3);
  const [tc1, setTc1] = useState(27);

  const stateRef = useRef({ tc2, tc1, isDark });
  stateRef.current = { tc2, tc1, isDark };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let t = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(280, Math.floor(parent.clientWidth));
      const h = 220;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const { tc2: c2, tc1: c1, isDark: dark } = stateRef.current;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      const fg = dark ? '#f8fafc' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const card = dark ? '#1e293b' : '#f1f5f9';
      const border = dark ? '#334155' : '#cbd5e1';
      const cold = '#3b82f6';
      const hot = '#ef4444';
      const comp = '#f59e0b';
      const valve = '#8b5cf6';

      const T2 = c2 + 273;
      const T1 = c1 + 273;
      const K = T2 / (T1 - T2);
      const Q2 = Math.round(K * 100);
      const Q1 = Q2 + 100;

      const lx = Math.max(72, Math.floor(w * 0.25));
      const rx = Math.min(w - 72, Math.floor(w * 0.75));
      const ty = 42;
      const by = h - 42;
      const midX = (lx + rx) / 2;
      const midY = (ty + by) / 2;

      ctx.strokeStyle = border;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(midX, 8);
      ctx.lineTo(midX, h - 8);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = cold;
      ctx.fillText(`ভেতর (${T2} K)`, lx, 18);
      ctx.fillStyle = hot;
      ctx.fillText(`বাহির (${T1} K)`, rx, 18);

      ctx.strokeStyle = cold;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(midX, ty);
      ctx.lineTo(lx, ty);
      ctx.lineTo(lx, by);
      ctx.lineTo(midX, by);
      ctx.stroke();

      ctx.strokeStyle = hot;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(midX, by);
      ctx.lineTo(rx, by);
      ctx.lineTo(rx, ty);
      ctx.lineTo(midX, ty);
      ctx.stroke();

      const perim = (rx - lx) * 2 + (by - ty) * 2;
      const topW = rx - lx;
      const sideH = by - ty;
      for (let i = 0; i < 12; i++) {
        const d = (t * 60 + (i * perim) / 12) % perim;
        let px, py, col;
        if (d < sideH) { px = lx; py = ty + d; col = '#93c5fd'; }
        else if (d < sideH + topW) { px = lx + (d - sideH); py = by; col = '#fde047'; }
        else if (d < sideH * 2 + topW) { px = rx; py = by - (d - sideH - topW); col = '#fca5a5'; }
        else { px = rx - (d - sideH * 2 - topW); py = ty; col = '#c4b5fd'; }
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();
      }

      // Evaporator
      ctx.beginPath();
      ctx.roundRect(lx - 11, midY - 30, 22, 60, 7);
      ctx.fillStyle = dark ? 'rgba(59,130,246,0.24)' : 'rgba(59,130,246,0.14)';
      ctx.fill();
      ctx.strokeStyle = cold;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.textAlign = 'right';
      ctx.fillStyle = cold;
      ctx.font = 'bold 11px "Noto Sans Bengali", sans-serif';
      ctx.fillText('ইভাপোরেটর', lx - 15, midY - 10);
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`Q₂=${Q2}→`, lx - 15, midY + 9);

      // Condenser
      ctx.beginPath();
      ctx.roundRect(rx - 11, midY - 30, 22, 60, 7);
      ctx.fillStyle = dark ? 'rgba(239,68,68,0.24)' : 'rgba(239,68,68,0.14)';
      ctx.fill();
      ctx.strokeStyle = hot;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.textAlign = 'left';
      ctx.fillStyle = hot;
      ctx.font = 'bold 11px "Noto Sans Bengali", sans-serif';
      ctx.fillText('কনডেনসার', rx + 15, midY - 10);
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`→Q₁=${Q1}`, rx + 15, midY + 9);

      // Compressor
      ctx.beginPath();
      ctx.arc(midX, by, 16, 0, Math.PI * 2);
      ctx.fillStyle = card;
      ctx.fill();
      ctx.strokeStyle = comp;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = comp;
      ctx.font = 'bold 11px "Noto Sans Bengali", sans-serif';
      ctx.fillText('কম্প্রেসার (W=100J)', midX, by + 30);

      ctx.strokeStyle = comp;
      ctx.lineWidth = 2;
      for (let k = 0; k < 3; k++) {
        const a = t * 4 + (k * 2 * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(midX, by);
        ctx.lineTo(midX + Math.cos(a) * 10, by + Math.sin(a) * 10);
        ctx.stroke();
      }

      // Expansion valve
      ctx.beginPath();
      ctx.arc(midX, ty, 12, 0, Math.PI * 2);
      ctx.fillStyle = card;
      ctx.fill();
      ctx.strokeStyle = valve;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(midX - 5, ty - 5);
      ctx.lineTo(midX + 5, ty + 5);
      ctx.moveTo(midX + 5, ty - 5);
      ctx.lineTo(midX - 5, ty + 5);
      ctx.stroke();
      ctx.fillStyle = valve;
      ctx.font = 'bold 11px "Noto Sans Bengali", sans-serif';
      ctx.fillText('প্রসারক ভালভ', midX, ty + 26);

      ctx.fillStyle = fg;
    };

    const loop = () => {
      t += 0.025;
      draw();
      rafId = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const T2 = tc2 + 273;
  const T1 = tc1 + 273;
  const K = T2 / (T1 - T2);
  const Q2 = Math.round(K * 100);
  const Q1 = Q2 + 100;

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)] text-xs">
        <span className="font-bold text-[var(--fg)]">রেফ্রিজারেটরের ৪-অংশ চক্র ও কার্যকৃত সহগ</span>
        <span className="font-mono font-bold text-[var(--primary)]">
          K = {K.toFixed(2)} ({Math.round(K * 100)}%)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="space-y-1">
          <div className="flex justify-between">
            <span className="text-[var(--muted)]">ফ্রিজের ভেতর (T₂)</span>
            <span className="font-mono font-bold">{tc2}°C ({T2} K)</span>
          </div>
          <input type="range" min="-23" max="15" step="1" value={tc2} onChange={(e) => setTc2(+e.target.value)} />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between">
            <span className="text-[var(--muted)]">ঘরের তাপমাত্রা (T₁)</span>
            <span className="font-mono font-bold">{tc1}°C ({T1} K)</span>
          </div>
          <input type="range" min="18" max="45" step="1" value={tc1} onChange={(e) => setTc1(+e.target.value)} />
        </label>
      </div>

      <div className="w-full overflow-hidden rounded-lg bg-[var(--surface)] border border-[var(--card-border)]">
        <canvas ref={canvasRef} className="w-full block" />
      </div>

      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
        মাত্র <strong>W = 100 J</strong> বিদ্যুৎ খরচে ফ্রিজের ভেতর থেকে <strong>Q₂ = {Q2} J</strong> তাপ সরিয়ে বাইরে <strong>Q₁ = Q₂ + W = {Q1} J</strong> বর্জন করে!
      </p>
    </div>
  );
}
