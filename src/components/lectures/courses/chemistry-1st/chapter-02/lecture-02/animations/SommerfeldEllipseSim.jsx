"use client";

import React, { useState, useRef, useEffect } from 'react';

export default function SommerfeldEllipseSim({ isDark }) {
  const [kVal, setKVal] = useState(2);
  const [readout, setReadout] = useState({ dist: 'মাঝারি', speed: 'মাঝারি' });
  const kRef = useRef(2);
  const canvasRef = useRef(null);

  useEffect(() => {
    kRef.current = kVal;
  }, [kVal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let eAnom = 0;
    let frame = 0;

    const getVar = (name, fb) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb;

    const draw = () => {
      const K = kRef.current;
      const W = 280;
      const H = 175;
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== W * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, W, H);

      const a = 68;
      const b = a * (K / 4);
      const c = Math.sqrt(Math.max(0, a * a - b * b));
      const e = c / a;

      const fx = 96;
      const fy = H / 2;
      const ox = fx + c;
      const oy = fy;

      const cBorder = getVar('--border', '#94a3b8');
      const cDanger = getVar('--danger', '#dc2626');
      const cPri = getVar('--primary', '#2563eb');
      const cOk = getVar('--success', '#059669');

      for (let kk = 1; kk <= 4; kk++) {
        const bb = a * (kk / 4);
        const cc = Math.sqrt(a * a - bb * bb);
        ctx.beginPath();
        ctx.ellipse(fx + cc, fy, a, bb, 0, 0, Math.PI * 2);
        ctx.strokeStyle = kk === K ? cPri : cBorder;
        ctx.lineWidth = kk === K ? 2 : 0.9;
        ctx.globalAlpha = kk === K ? 1 : 0.3;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      const rFactor = 1 + e * Math.cos(eAnom);
      eAnom += 0.024 / Math.max(0.18, rFactor);

      const ex = ox + a * Math.cos(eAnom);
      const ey = oy + b * Math.sin(eAnom);
      const dist = Math.hypot(ex - fx, ey - fy);

      const vx = -a * Math.sin(eAnom);
      const vy = b * Math.cos(eAnom);
      const vNorm = Math.hypot(vx, vy) || 1;
      const speedVal = Math.sqrt(Math.max(0.1, (2 * a) / dist - 1));
      const arrowLen = Math.min(44, 14 + speedVal * 12);

      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = cBorder;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(ex + (vx / vNorm) * arrowLen, ey + (vy / vNorm) * arrowLen);
      ctx.strokeStyle = cOk;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(fx, fy, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = cDanger;
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('+', fx, fy + 4);
      ctx.textAlign = 'left';

      ctx.beginPath();
      ctx.arc(ex, ey, 5.2, 0, Math.PI * 2);
      ctx.fillStyle = cPri;
      ctx.fill();

      frame++;
      if (frame % 10 === 0) {
        setReadout({
          dist: dist < a * 0.65 ? 'খুব কাছে (সর্বনিম্ন)' : dist > a * 1.3 ? 'অনেক দূরে (সর্বোচ্চ)' : 'মাঝারি',
          speed: speedVal > 1.55 ? 'খুব দ্রুত (সর্বোচ্চ!)' : speedVal < 0.72 ? 'ধীর (সর্বনিম্ন)' : 'মাঝারি',
        });
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <span className="font-bold text-[var(--fg)]">বোর–সোমারফিল্ড উপবৃত্তাকার কক্ষপথ (n = 4)</span>
        <div className="flex flex-wrap gap-1.5">
          {[
            [4, 'k = 4 (বৃত্ত)'],
            [3, 'k = 3'],
            [2, 'k = 2'],
            [1, 'k = 1 (চ্যাপ্টা)'],
          ].map(([val, lbl]) => (
            <button
              key={val}
              type="button"
              onClick={() => setKVal(val)}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                kVal === val
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-7 flex justify-center">
          <canvas ref={canvasRef} className="w-[280px] h-[175px]" />
        </div>
        <div className="sm:col-span-5 space-y-2 text-xs">
          <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-1.5">
            <div className="font-bold text-[var(--primary)]">
              {kVal === 4 ? 'নিখুঁত বৃত্তাকার (n = 4, k = 4)' : `উপবৃত্তাকার (n = 4, k = ${kVal})`}
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">দূরত্ব:</span>
              <span className="font-mono font-bold text-[var(--fg)]">{readout.dist}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">বেগ (সবুজ তীর):</span>
              <span className="font-mono font-bold text-[var(--success)]">{readout.speed}</span>
            </div>
          </div>
          <p className="text-[var(--muted)] leading-relaxed">
            উপবৃত্তাকার পথে নিউক্লিয়াস <strong>একটি ফোকাসে</strong> থাকে। কাছে এলে বেগ <strong>সর্বোচ্চ</strong> হয়; দূরে গেলে{' '}
            <strong>সর্বনিম্ন</strong> হয়!
          </p>
        </div>
      </div>
    </div>
  );
}
