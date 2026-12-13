"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function GayLussacCylinderSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [T, setT] = useState(300);

  const stateRef = useRef({ T, isDark });
  stateRef.current = { T, isDark };

  const particlesRef = useRef(
    Array.from({ length: 28 }, () => {
      const a = Math.random() * Math.PI * 2;
      return {
        nx: 0.1 + Math.random() * 0.8,
        ny: 0.1 + Math.random() * 0.8,
        vx: Math.cos(a),
        vy: Math.sin(a),
      };
    })
  );
  const flashesRef = useRef([]);

  const P = (250 * T) / 300;
  const burst = P > 1000;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = performance.now();

    const syncSize = () => {
      const w = Math.max(280, Math.floor(wrap.clientWidth));
      const h = w < 430 ? 330 : 210;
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
      const { T: curT, isDark: dark } = stateRef.current;
      const W = canvas.clientWidth || 480;
      const H = canvas.clientHeight || 210;
      const stacked = W < 430;
      const curP = (250 * curT) / 300;
      const isBurst = curP > 1000;

      const fg = dark ? '#e5e7eb' : '#111827';
      const muted = dark ? '#9ca3af' : '#4b5563';

      ctx.clearRect(0, 0, W, H);

      // Cylinder geometry
      const cylW = stacked ? Math.min(240, W - 40) : Math.min(190, W * 0.42);
      const cylX = stacked ? (W - cylW) / 2 : 24;
      const cylY = 28;
      const cylH = stacked ? 128 : H - 54;

      const heatNorm = (curT - 300) / 1500;
      const bgR = Math.round(59 + heatNorm * 185);
      const bgG = Math.round(130 - heatNorm * 70);
      const bgB = Math.round(246 - heatNorm * 210);

      ctx.fillStyle = `rgba(${bgR},${bgG},${bgB},0.13)`;
      ctx.fillRect(cylX, cylY, cylW, cylH);

      const spd = Math.sqrt(curT / 300) * 1.15;
      ctx.fillStyle = `rgb(${bgR},${bgG},${bgB})`;
      for (const p of particlesRef.current) {
        p.nx += (p.vx * spd * dt * 115) / cylW;
        p.ny += (p.vy * spd * dt * 115) / cylH;
        if (p.nx < 0.05) { p.nx = 0.05; p.vx = Math.abs(p.vx); flashesRef.current.push({ x: cylX, y: cylY + p.ny * cylH, a: 1 }); }
        if (p.nx > 0.95) { p.nx = 0.95; p.vx = -Math.abs(p.vx); flashesRef.current.push({ x: cylX + cylW, y: cylY + p.ny * cylH, a: 1 }); }
        if (p.ny < 0.06) { p.ny = 0.06; p.vy = Math.abs(p.vy); flashesRef.current.push({ x: cylX + p.nx * cylW, y: cylY, a: 1 }); }
        if (p.ny > 0.94) { p.ny = 0.94; p.vy = -Math.abs(p.vy); flashesRef.current.push({ x: cylX + p.nx * cylW, y: cylY + cylH, a: 1 }); }
        ctx.beginPath();
        ctx.arc(cylX + p.nx * cylW, cylY + p.ny * cylH, 2.9, 0, Math.PI * 2);
        ctx.fill();
      }

      flashesRef.current = flashesRef.current.filter((f) => f.a > 0.05);
      for (const f of flashesRef.current) {
        ctx.fillStyle = `rgba(245,158,11,${f.a * 0.9})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 4, 0, Math.PI * 2);
        ctx.fill();
        f.a -= dt * 4;
      }

      ctx.strokeStyle = isBurst ? '#ef4444' : fg;
      ctx.lineWidth = 2.8;
      ctx.strokeRect(cylX, cylY, cylW, cylH);

      if (isBurst) {
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cylX + cylW - 18, cylY);
        ctx.lineTo(cylX + cylW - 28, cylY + 24);
        ctx.lineTo(cylX + cylW - 14, cylY + 46);
        ctx.lineTo(cylX + cylW - 26, cylY + 68);
        ctx.stroke();

        ctx.fillStyle = '#ef4444';
        ctx.font = '700 13px "Noto Sans Bengali", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('বিস্ফোরিত! (P > 1000 kPa)', cylX + cylW / 2, cylY + cylH / 2 + 4);
        ctx.textAlign = 'left';
      }

      ctx.fillStyle = fg;
      ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('দৃঢ় লোহার সিলিন্ডার (আয়তন V স্থির)', cylX, 18);

      // Flame dots underneath
      if (curT > 320) {
        const flames = Math.min(7, Math.ceil((curT - 300) / 220));
        ctx.fillStyle = curT > 1100 ? '#ef4444' : '#f59e0b';
        for (let i = 0; i < flames; i++) {
          const fx = cylX + 20 + (i * (cylW - 40)) / Math.max(1, flames - 1);
          ctx.beginPath();
          ctx.arc(fx, cylY + cylH + 11, 4.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Pressure Dial Gauge
      const gCx = stacked ? W * 0.30 : cylX + cylW + 84;
      const gCy = stacked ? 250 : 114;
      const gR = stacked ? 46 : 54;

      const startA = Math.PI * 0.85;
      const endA = Math.PI * 2.15;
      const limitA = startA + (1000 / 1600) * (endA - startA);

      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(gCx, gCy, gR, startA, limitA);
      ctx.stroke();

      ctx.strokeStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(gCx, gCy, gR, limitA, endA);
      ctx.stroke();

      const curA = startA + Math.min(1, curP / 1600) * (endA - startA);
      ctx.strokeStyle = fg;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(gCx, gCy);
      ctx.lineTo(gCx + Math.cos(curA) * (gR - 10), gCy + Math.sin(curA) * (gR - 10));
      ctx.stroke();

      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(gCx, gCy, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.font = '700 13px monospace';
      ctx.fillStyle = isBurst ? '#ef4444' : fg;
      ctx.fillText(`${curP.toFixed(0)} kPa`, gCx, gCy + 26);
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = muted;
      ctx.fillText('চাপ মিটার', gCx, gCy - gR - 10);
      ctx.textAlign = 'left';

      // Limit notes
      const nx = stacked ? W * 0.56 : gCx + gR + 20;
      const ny = stacked ? 216 : 64;
      if (W - nx > 95) {
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = fg;
        ctx.fillText('সীমা তুলনা:', nx, ny);
        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = '#10b981';
        ctx.fillText('সহ্যসীমা: 1000 kPa', nx, ny + 22);
        ctx.fillStyle = '#f59e0b';
        ctx.fillText('ফাটার T: 1200 K', nx, ny + 42);
        ctx.fillStyle = '#ef4444';
        ctx.fillText('গলনাঙ্ক: 1800 K', nx, ny + 62);
        ctx.fillStyle = muted;
        ctx.fillText('(তখন P = 1500 kPa)', nx, ny + 80);
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { label: 'শুরু (300 K)', val: 300 },
            { label: 'সীমা (1200 K)', val: 1200 },
            { label: 'গলনাঙ্ক (1800 K)', val: 1800 },
          ].map((b) => (
            <button
              key={b.val}
              type="button"
              onClick={() => setT(b.val)}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                T === b.val
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                  : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs font-semibold text-[var(--fg)]">
          {T} K ({T - 273}°C)
        </span>
      </div>

      <label className="flex items-center gap-2 text-xs text-[var(--muted)]">
        <span>তাপমাত্রা (T):</span>
        <input
          type="range"
          min={300}
          max={1800}
          step={10}
          value={T}
          onChange={(e) => setT(parseInt(e.target.value, 10))}
          className="flex-1 accent-[var(--primary)] touch-none"
        />
      </label>

      <div ref={wrapRef} className="w-full overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
        <canvas ref={canvasRef} className="block w-full" />
      </div>

      <div className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-3 py-2 text-xs font-mono text-[var(--fg)]">
        {burst ? (
          <span>
            P = <strong>{P.toFixed(0)} kPa</strong> (&gt; সহ্যসীমা 1000 kPa) ·{' '}
            <strong className="text-[#ef4444] font-sans">গলনাঙ্কে পৌঁছানোর আগেই সিলিন্ডারটি ফেটে গেছে!</strong>
          </span>
        ) : (
          <span>
            P/T = 250/300 = 0.833 kPa/K · বর্তমান চাপ P = <strong>{P.toFixed(0)} kPa</strong> (সহ্যসীমা 1000 kPa)
          </span>
        )}
      </div>
    </div>
  );
}
