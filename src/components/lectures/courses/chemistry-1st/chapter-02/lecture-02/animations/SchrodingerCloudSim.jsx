"use client";

import React, { useState, useRef, useEffect } from 'react';

function psiFn(orb, r) {
  if (orb === '1s') return Math.exp(-r);
  return (1 - r / 2) * Math.exp(-r / 2);
}

export default function SchrodingerCloudSim({ isDark }) {
  const [orb, setOrb] = useState('1s');
  const [seed, setSeed] = useState(0);
  const [dotCount, setDotCount] = useState(0);
  const gRef = useRef(null);
  const cRef = useRef(null);

  useEffect(() => {
    const gCvs = gRef.current;
    const cCvs = cRef.current;
    if (!gCvs || !cCvs) return;
    const gCtx = gCvs.getContext('2d');
    const cCtx = cCvs.getContext('2d');

    const getVar = (n, fb) =>
      getComputedStyle(document.documentElement).getPropertyValue(n).trim() || fb;

    const dots = [];
    const MAX_DOTS = 1400;
    let rafId = 0;

    const drawGraph = () => {
      const W = gCvs.clientWidth || 240;
      const H = 175;
      const dpr = window.devicePixelRatio || 1;
      if (gCvs.width !== Math.round(W * dpr) || gCvs.height !== Math.round(H * dpr)) {
        gCvs.width = Math.round(W * dpr);
        gCvs.height = Math.round(H * dpr);
        gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      gCtx.clearRect(0, 0, W, H);

      const border = getVar('--border', '#94a3b8');
      const pri = getVar('--primary', '#2563eb');
      const cWarn = getVar('--warning', '#d97706');
      const cDanger = getVar('--danger', '#dc2626');
      const muted = getVar('--muted', '#64748b');

      const padL = 24;
      const padR = 12;
      const zeroY = H * 0.66;
      const rMax = orb === '1s' ? 4.5 : 8.5;

      gCtx.strokeStyle = border;
      gCtx.lineWidth = 1;
      gCtx.beginPath();
      gCtx.moveTo(padL, 14);
      gCtx.lineTo(padL, H - 20);
      gCtx.moveTo(padL, zeroY);
      gCtx.lineTo(W - padR, zeroY);
      gCtx.stroke();

      gCtx.font = '11px monospace';
      gCtx.fillStyle = muted;
      gCtx.fillText('0', 10, zeroY + 4);
      gCtx.fillText('দূরত্ব (r) →', W - 76, zeroY + 15);

      const scaleY = 92;
      gCtx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const r = (i / 120) * rMax;
        const x = padL + (i / 120) * (W - padL - padR);
        const y = zeroY - psiFn(orb, r) * scaleY;
        if (i === 0) gCtx.moveTo(x, y);
        else gCtx.lineTo(x, y);
      }
      gCtx.strokeStyle = cWarn;
      gCtx.lineWidth = 2;
      gCtx.setLineDash([4, 3]);
      gCtx.stroke();
      gCtx.setLineDash([]);

      gCtx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const r = (i / 120) * rMax;
        const x = padL + (i / 120) * (W - padL - padR);
        const y = zeroY - Math.pow(psiFn(orb, r), 2) * scaleY;
        if (i === 0) gCtx.moveTo(x, y);
        else gCtx.lineTo(x, y);
      }
      gCtx.strokeStyle = pri;
      gCtx.lineWidth = 2.6;
      gCtx.stroke();

      if (orb === '2s') {
        const nodeX = padL + (2 / rMax) * (W - padL - padR);
        gCtx.beginPath();
        gCtx.arc(nodeX, zeroY, 4, 0, Math.PI * 2);
        gCtx.fillStyle = cDanger;
        gCtx.fill();
        gCtx.font = '11px "Noto Sans Bengali", sans-serif';
        gCtx.fillStyle = cDanger;
        gCtx.fillText('নোড (ψ²=0)', nodeX - 20, zeroY - 10);
        gCtx.fillStyle = cWarn;
        gCtx.fillText('ψ ঋণাত্মক হতে পারে', Math.min(W - 115, nodeX + 14), H - 8);
      } else {
        gCtx.font = '11px "Noto Sans Bengali", sans-serif';
        gCtx.fillStyle = pri;
        gCtx.fillText('ψ² সবসময় ধনাত্মক (≥ 0)', padL + 26, H - 8);
      }
    };

    const drawCloud = () => {
      const rMax = orb === '1s' ? 4.5 : 8.5;
      const maxVal = orb === '1s' ? 0.19 : 0.18;
      if (dots.length < MAX_DOTS) {
        let added = 0;
        let guard = 0;
        while (added < 38 && dots.length < MAX_DOTS && guard < 2000) {
          guard++;
          const r = Math.random() * rMax;
          const p = r * Math.pow(psiFn(orb, r), 2);
          if (Math.random() * maxVal < p) {
            const th = Math.random() * Math.PI * 2;
            dots.push({ x: (r / rMax) * Math.cos(th), y: (r / rMax) * Math.sin(th) });
            added++;
          }
        }
        setDotCount(dots.length);
      }

      const W = cCvs.clientWidth || 240;
      const H = 175;
      const dpr = window.devicePixelRatio || 1;
      if (cCvs.width !== Math.round(W * dpr) || cCvs.height !== Math.round(H * dpr)) {
        cCvs.width = Math.round(W * dpr);
        cCvs.height = Math.round(H * dpr);
        cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      cCtx.clearRect(0, 0, W, H);

      const cx = W / 2;
      const cy = H / 2;
      const maxR = Math.min(W, H) * 0.44;
      const pri = getVar('--primary', '#2563eb');
      const cDanger = getVar('--danger', '#dc2626');
      const border = getVar('--border', '#94a3b8');

      cCtx.beginPath();
      cCtx.arc(cx, cy, maxR * 0.88, 0, Math.PI * 2);
      cCtx.strokeStyle = border;
      cCtx.lineWidth = 1;
      cCtx.setLineDash([3, 3]);
      cCtx.stroke();
      cCtx.setLineDash([]);

      cCtx.fillStyle = pri;
      cCtx.globalAlpha = 0.55;
      for (let i = 0; i < dots.length; i++) {
        cCtx.fillRect(cx + dots[i].x * maxR, cy + dots[i].y * maxR, 2, 2);
      }
      cCtx.globalAlpha = 1;

      cCtx.beginPath();
      cCtx.arc(cx, cy, 3.5, 0, Math.PI * 2);
      cCtx.fillStyle = cDanger;
      cCtx.fill();

      if (orb === '2s') {
        cCtx.beginPath();
        cCtx.arc(cx, cy, (2 / 8.5) * maxR, 0, Math.PI * 2);
        cCtx.strokeStyle = cDanger;
        cCtx.lineWidth = 1;
        cCtx.setLineDash([2, 2]);
        cCtx.stroke();
        cCtx.setLineDash([]);
      }

      if (dots.length < MAX_DOTS) {
        rafId = requestAnimationFrame(drawCloud);
      }
    };

    drawGraph();
    rafId = requestAnimationFrame(drawCloud);
    const ro = new ResizeObserver(drawGraph);
    ro.observe(gCvs);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [orb, seed, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1.5">
          {[
            ['1s', '1s অরবিটাল (নোড নেই)'],
            ['2s', '2s অরবিটাল (১টি নোডাল বলয়)'],
          ].map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setOrb(k)}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
                orb === k
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setSeed((v) => v + 1)}
          className="min-h-[38px] px-3 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-fg)] cursor-pointer"
        >
          নতুন করে মেঘ আঁকো
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
        <div className="sm:col-span-6 rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5">
          <div className="flex justify-between pb-1.5">
            <span className="font-bold text-[var(--fg)]">ψ (বিস্তার) বনাম ψ² (সম্ভাবনা)</span>
            <span className="font-mono">
              <span className="text-[var(--warning)]">--- ψ</span> ·{' '}
              <span className="text-[var(--primary)]">― ψ²</span>
            </span>
          </div>
          <canvas ref={gRef} className="w-full block" style={{ height: '175px' }} />
        </div>

        <div className="sm:col-span-6 rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5">
          <div className="flex justify-between pb-1.5">
            <span className="font-bold text-[var(--fg)]">অরবিটাল = ৯০–৯৫% সম্ভাবনার মেঘ</span>
            <span className="font-mono text-[var(--muted)]">{dotCount} বিন্দু</span>
          </div>
          <canvas ref={cRef} className="w-full block" style={{ height: '175px' }} />
        </div>
      </div>
    </div>
  );
}
