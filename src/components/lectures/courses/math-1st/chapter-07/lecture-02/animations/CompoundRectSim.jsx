"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function CompoundRectSim({ isDark }) {
  const [aDeg, setADeg] = useState(32);
  const [bDeg, setBDeg] = useState(25);
  const canvasRef = useRef(null);

  const safeB = Math.min(bDeg, 82 - aDeg);
  const A = (aDeg * Math.PI) / 180;
  const B = (safeB * Math.PI) / 180;
  const sinA = Math.sin(A);
  const cosA = Math.cos(A);
  const sinB = Math.sin(B);
  const cosB = Math.cos(B);
  const sinAB = Math.sin(A + B);
  const cosAB = Math.cos(A + B);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const W = Math.max(260, rect.width);
      const H = 248;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const bgCard = isDark ? '#0f172a' : '#ffffff';
      const fg = isDark ? '#f8fafc' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#64748b';
      const blue = isDark ? '#60a5fa' : '#2563eb';
      const green = isDark ? '#34d399' : '#059669';
      const amber = isDark ? '#fbbf24' : '#d97706';
      const red = isDark ? '#f87171' : '#dc2626';

      const wMath = sinAB;
      const hMath = cosA * cosB;
      const padL = 66;
      const padR = 68;
      const padT = 38;
      const padB = 34;
      const scale = Math.min((W - padL - padR) / wMath, (H - padT - padB) / hMath);
      const ox = padL + (W - padL - padR - wMath * scale) / 2;
      const oy = H - padB;
      const pt = (x, y) => [ox + x * scale, oy - y * scale];

      const Q = pt(0, 0);
      const R = pt(wMath, 0);
      const P = pt(0, hMath);
      const S = pt(wMath, hMath);
      const O = pt(cosA * sinB, hMath);
      const T = pt(wMath, cosAB);

      ctx.fillStyle = isDark ? 'rgba(96,165,250,0.16)' : 'rgba(37,99,235,0.11)';
      ctx.beginPath();
      ctx.moveTo(...Q);
      ctx.lineTo(...O);
      ctx.lineTo(...T);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = isDark ? 'rgba(251,191,36,0.16)' : 'rgba(217,119,6,0.11)';
      ctx.beginPath();
      ctx.moveTo(...Q);
      ctx.lineTo(...R);
      ctx.lineTo(...T);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(P[0], P[1], R[0] - P[0], Q[1] - P[1]);

      // Top segments OP & OS
      ctx.strokeStyle = green;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(...P);
      ctx.lineTo(...O);
      ctx.stroke();

      ctx.strokeStyle = blue;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(...O);
      ctx.lineTo(...S);
      ctx.stroke();

      // Bottom QR = sin(A+B)
      ctx.strokeStyle = blue;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(...Q);
      ctx.lineTo(...R);
      ctx.stroke();

      // Right TR = cos(A+B) and ST = sinA sinB
      ctx.strokeStyle = amber;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(...T);
      ctx.lineTo(...R);
      ctx.stroke();

      ctx.strokeStyle = red;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(...S);
      ctx.lineTo(...T);
      ctx.stroke();

      // Inner triangle edges
      ctx.strokeStyle = fg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(...Q);
      ctx.lineTo(...O);
      ctx.moveTo(...O);
      ctx.lineTo(...T);
      ctx.moveTo(...Q);
      ctx.lineTo(...T);
      ctx.stroke();

      const drawPill = (text, x, y, color, align = 'center', font = '10.5px monospace') => {
        ctx.font = font;
        const m = ctx.measureText(text);
        const tw = m.width;
        const th = 13;
        let rx = x - tw / 2;
        if (align === 'left') rx = x;
        else if (align === 'right') rx = x - tw;
        ctx.fillStyle = bgCard;
        ctx.fillRect(rx - 2.5, y - th + 2, tw + 5, th + 1);
        ctx.fillStyle = color;
        ctx.textAlign = align;
        ctx.fillText(text, x, y);
      };

      ctx.font = 'bold 12px sans-serif';
      ctx.fillStyle = fg;
      ctx.textAlign = 'left';
      ctx.fillText('P', P[0] - 13, P[1] - 3);
      ctx.fillText('O', O[0] - 4, O[1] + 14);
      ctx.fillText('S', S[0] + 6, S[1] - 3);
      ctx.fillText('Q', Q[0] - 13, Q[1] + 13);
      ctx.fillText('R', R[0] + 6, R[1] + 13);
      ctx.fillText('T', T[0] - 13, T[1] + 4);

      drawPill('sin(A+B)', (Q[0] + R[0]) / 2, Q[1] + 20, blue, 'center', 'bold 11px monospace');

      // Top labels safely separated left/right of O
      const leftMid = (P[0] + O[0]) / 2;
      const rightMid = (O[0] + S[0]) / 2;
      const topSep = rightMid - leftMid < 66;
      drawPill('cosA·sinB', Math.max(36, leftMid), P[1] - (topSep ? 22 : 10), green, 'center');
      drawPill('sinA·cosB', Math.min(W - 36, rightMid), P[1] - 10, blue, 'center');

      drawPill('QT=1', (Q[0] + T[0]) / 2, (Q[1] + T[1]) / 2 - 6, fg, 'center', 'bold 10.5px monospace');
      drawPill('cosAcosB', P[0] - 6, (P[1] + Q[1]) / 2 + 4, muted, 'right');

      const ySinSin = Math.max(S[1] + 14, (S[1] + T[1]) / 2 + 4);
      const yCosAB = Math.min(R[1] - 6, Math.max(ySinSin + 16, (T[1] + R[1]) / 2 + 4));
      drawPill('sinAsinB', S[0] + 6, ySinSin, red, 'left');
      drawPill('cos(A+B)', R[0] + 6, yCosAB, amber, 'left');
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [aDeg, safeB, isDark, sinA, cosA, sinB, cosB, sinAB, cosAB]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="text-sm font-bold text-[var(--fg)]">লাইভ আয়তক্ষেত্র প্রমাণ: sin(A+B) ও cos(A+B)</div>
        <span className="px-2.5 py-0.5 rounded-lg bg-[var(--secondary)] text-[var(--secondary-fg)] font-mono text-xs font-semibold">
          A + B = {aDeg + safeB}°
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="flex items-center gap-2.5">
          <span className="text-[var(--muted)] shrink-0">কোণ A:</span>
          <input
            type="range"
            min="15"
            max="50"
            value={aDeg}
            onChange={(e) => {
              const v = Number(e.target.value);
              setADeg(v);
              if (v + bDeg > 82) setBDeg(82 - v);
            }}
            aria-label="কোণ A"
          />
          <span className="font-mono font-bold text-[var(--fg)] w-9 text-right">{aDeg}°</span>
        </label>

        <label className="flex items-center gap-2.5">
          <span className="text-[var(--muted)] shrink-0">কোণ B:</span>
          <input
            type="range"
            min="15"
            max={Math.min(45, 82 - aDeg)}
            value={safeB}
            onChange={(e) => setBDeg(Number(e.target.value))}
            aria-label="কোণ B"
          />
          <span className="font-mono font-bold text-[var(--fg)] w-9 text-right">{safeB}°</span>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-6 flex justify-center">
          <canvas ref={canvasRef} className="w-full max-w-[340px] h-[248px] block" />
        </div>
        <div className="sm:col-span-6 space-y-2 text-xs">
          <div className="p-3 rounded-xl bg-[var(--card)] border border-[var(--card-border)] space-y-1">
            <div className="font-bold text-[var(--fg)]">নিচের বাহু QR = ওপরের বাহু (OP + OS)</div>
            <div className="font-mono font-semibold text-[var(--success)]">
              sin({aDeg + safeB}°) = {sinAB.toFixed(3)} = {(sinA * cosB).toFixed(3)} + {(cosA * sinB).toFixed(3)}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[var(--card)] border border-[var(--card-border)] space-y-1">
            <div className="font-bold text-[var(--fg)]">ডানের বাহু TR = বামের বাহু PQ − ST</div>
            <div className="font-mono font-semibold text-[var(--warning)]">
              cos({aDeg + safeB}°) = {cosAB.toFixed(3)} = {(cosA * cosB).toFixed(3)} − {(sinA * sinB).toFixed(3)}
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[var(--card)] border border-[var(--card-border)] text-[var(--muted)]">
            <strong className="text-[var(--danger)]">সতর্কতা:</strong> sin({aDeg}°) + sin({safeB}°) ={' '}
            <span className="font-mono">{(sinA + sinB).toFixed(3)} ≠ {sinAB.toFixed(3)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
