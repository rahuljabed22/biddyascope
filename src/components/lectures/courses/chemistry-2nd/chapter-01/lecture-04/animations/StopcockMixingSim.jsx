"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function StopcockMixingSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [valveOpen, setValveOpen] = useState(false);
  const [p1, setP1] = useState(2.0);
  const [v1, setV1] = useState(3.0);
  const [p2, setP2] = useState(4.0);
  const [v2, setV2] = useState(2.0);

  const stateRef = useRef({ valveOpen, p1, v1, p2, v2, isDark });
  stateRef.current = { valveOpen, p1, v1, p2, v2, isDark };

  const dotsRef = useRef(
    Array.from({ length: 44 }, (_, i) => {
      const a = Math.random() * Math.PI * 2;
      const isLeft = i < 22;
      return {
        side: isLeft ? 'L' : 'R',
        x: isLeft ? 0.1 + Math.random() * 0.34 : 0.56 + Math.random() * 0.34,
        y: 0.2 + Math.random() * 0.6,
        vx: Math.cos(a) * 0.38,
        vy: Math.sin(a) * 0.38,
      };
    })
  );

  const resetDots = () => {
    setValveOpen(false);
    dotsRef.current.forEach((d) => {
      d.x = d.side === 'L' ? 0.1 + Math.random() * 0.34 : 0.56 + Math.random() * 0.34;
      d.y = 0.2 + Math.random() * 0.6;
    });
  };

  const vTotal = v1 + v2;
  const pA_partial = (p1 * v1) / vTotal;
  const pB_partial = (p2 * v2) / vTotal;
  const pMix = pA_partial + pB_partial;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = performance.now();

    const syncSize = () => {
      const w = Math.max(280, Math.floor(wrap.clientWidth));
      const h = w < 420 ? 200 : 195;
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
      const { valveOpen: open, p1: cp1, v1: cv1, p2: cp2, v2: cv2, isDark: dark } = stateRef.current;
      const W = canvas.clientWidth || 480;
      const H = canvas.clientHeight || 195;

      const fg = dark ? '#f1f5f9' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const border = dark ? '#475569' : '#94a3b8';

      ctx.clearRect(0, 0, W, H);

      const padX = 14;
      const chamberY = 34;
      const chamberH = H - 72;
      const bridgeW = Math.max(36, W * 0.11);
      const chamberW = (W - padX * 2 - bridgeW) / 2;

      const leftX = padX;
      const rightX = padX + chamberW + bridgeW;
      const bridgeY = chamberY + chamberH / 2 - 12;
      const bridgeH = 24;

      // Left chamber
      ctx.fillStyle = dark ? 'rgba(14,165,233,0.14)' : 'rgba(14,165,233,0.10)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(leftX, chamberY, chamberW, chamberH, 12);
      ctx.fill();
      ctx.stroke();

      // Right chamber
      ctx.fillStyle = dark ? 'rgba(16,185,129,0.14)' : 'rgba(16,185,129,0.10)';
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(rightX, chamberY, chamberW, chamberH, 12);
      ctx.fill();
      ctx.stroke();

      // Connecting tube
      ctx.fillStyle = dark ? '#1e293b' : '#f1f5f9';
      ctx.fillRect(leftX + chamberW - 2, bridgeY, bridgeW + 4, bridgeH);
      ctx.strokeStyle = border;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(leftX + chamberW, bridgeY);
      ctx.lineTo(rightX, bridgeY);
      ctx.moveTo(leftX + chamberW, bridgeY + bridgeH);
      ctx.lineTo(rightX, bridgeY + bridgeH);
      ctx.stroke();

      // Stopcock valve plug
      const midX = leftX + chamberW + bridgeW / 2;
      const midY = bridgeY + bridgeH / 2;
      ctx.fillStyle = open ? '#059669' : '#dc2626';
      ctx.beginPath();
      ctx.arc(midX, midY, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      if (open) {
        ctx.moveTo(midX - 6, midY);
        ctx.lineTo(midX + 6, midY);
      } else {
        ctx.moveTo(midX, midY - 6);
        ctx.lineTo(midX, midY + 6);
      }
      ctx.stroke();

      // Update & draw particles
      dotsRef.current.forEach((d) => {
        d.x += d.vx * dt;
        d.y += d.vy * dt;

        if (d.y < 0.08) { d.y = 0.08; d.vy = Math.abs(d.vy); }
        if (d.y > 0.92) { d.y = 0.92; d.vy = -Math.abs(d.vy); }

        if (!open) {
          if (d.side === 'L') {
            if (d.x < 0.04) { d.x = 0.04; d.vx = Math.abs(d.vx); }
            if (d.x > 0.42) { d.x = 0.42; d.vx = -Math.abs(d.vx); }
          } else {
            if (d.x < 0.58) { d.x = 0.58; d.vx = Math.abs(d.vx); }
            if (d.x > 0.96) { d.x = 0.96; d.vx = -Math.abs(d.vx); }
          }
        } else {
          if (d.x < 0.04) { d.x = 0.04; d.vx = Math.abs(d.vx); }
          if (d.x > 0.96) { d.x = 0.96; d.vx = -Math.abs(d.vx); }
          // Keep inside bridge vertically when crossing middle
          if (d.x > 0.43 && d.x < 0.57) {
            if (d.y < 0.42 || d.y > 0.58) {
              if (d.vx > 0 && d.x < 0.5) { d.x = 0.43; d.vx = -Math.abs(d.vx); }
              else if (d.vx < 0 && d.x > 0.5) { d.x = 0.57; d.vx = Math.abs(d.vx); }
            }
          }
        }

        const px = padX + d.x * (W - padX * 2);
        const py = chamberY + d.y * chamberH;
        ctx.fillStyle = d.side === 'L' ? '#0284c7' : '#059669';
        ctx.beginPath();
        ctx.arc(px, py, 3.8, 0, Math.PI * 2);
        ctx.fill();
      });

      // Labels
      const curTotV = cv1 + cv2;
      const curPm = (cp1 * cv1 + cp2 * cv2) / curTotV;
      ctx.font = '700 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#0284c7';
      ctx.fillText(`পাত্র ১: ${cv1.toFixed(1)} L, ${cp1.toFixed(1)} atm`, leftX + chamberW / 2, 22);
      ctx.fillStyle = '#059669';
      ctx.fillText(`পাত্র ২: ${cv2.toFixed(1)} L, ${cp2.toFixed(1)} atm`, rightX + chamberW / 2, 22);

      ctx.fillStyle = fg;
      ctx.font = '700 12.5px "Noto Sans Bengali", sans-serif';
      const statusText = open
        ? `স্টপকক খোলা → মোট V = ${curTotV.toFixed(1)} L, মিশ্রণের মোট চাপ Pₘ = ${curPm.toFixed(2)} atm`
        : 'স্টপকক বন্ধ — দুটি গ্যাস এখনো আলাদা আছে';
      ctx.fillText(statusText, W / 2, H - 12);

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
        <div className="text-sm font-bold text-[var(--fg)]">লাইভ স্টপকক গ্যাস মিশ্রণ পরীক্ষা</div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setValveOpen((v) => !v)}
            className="min-h-[38px] px-3.5 rounded-lg text-xs font-bold text-white cursor-pointer transition"
            style={{ backgroundColor: valveOpen ? '#dc2626' : '#059669' }}
          >
            {valveOpen ? 'স্টপকক বন্ধ করো' : 'স্টপকক খুলে দাও'}
          </button>
          <button
            type="button"
            onClick={resetDots}
            className="min-h-[38px] px-3 rounded-lg text-xs font-semibold border border-[var(--card-border)] text-[var(--fg)] bg-[var(--surface)] cursor-pointer"
          >
            রিসেট
          </button>
        </div>
      </div>

      <div ref={wrapRef} className="w-full">
        <canvas ref={canvasRef} className="block w-full rounded-lg" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <label className="space-y-1">
          <div className="flex justify-between font-semibold text-sky-600 dark:text-sky-400">
            <span>P₁</span><span>{p1.toFixed(1)} atm</span>
          </div>
          <input type="range" min={1} max={6} step={0.5} value={p1} onChange={(e) => setP1(Number(e.target.value))} />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-semibold text-sky-600 dark:text-sky-400">
            <span>V₁</span><span>{v1.toFixed(1)} L</span>
          </div>
          <input type="range" min={1} max={5} step={0.5} value={v1} onChange={(e) => setV1(Number(e.target.value))} />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-semibold text-emerald-600 dark:text-emerald-400">
            <span>P₂</span><span>{p2.toFixed(1)} atm</span>
          </div>
          <input type="range" min={1} max={6} step={0.5} value={p2} onChange={(e) => setP2(Number(e.target.value))} />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-semibold text-emerald-600 dark:text-emerald-400">
            <span>V₂</span><span>{v2.toFixed(1)} L</span>
          </div>
          <input type="range" min={1} max={5} step={0.5} value={v2} onChange={(e) => setV2(Number(e.target.value))} />
        </label>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-[var(--muted)] pt-1 border-t border-[var(--card-border)]">
        <span>মিশ্রণের পর P₁′ = <strong className="text-sky-500">{pA_partial.toFixed(2)} atm</strong></span>
        <span>P₂′ = <strong className="text-emerald-500">{pB_partial.toFixed(2)} atm</strong></span>
        <span>মোট Pₘ = <strong className="text-[var(--fg)]">{pMix.toFixed(2)} atm</strong></span>
      </div>
    </div>
  );
}
