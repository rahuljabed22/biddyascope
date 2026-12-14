"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 3) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 6) return;
  const a = Math.atan2(dy, dx);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  const h = 10;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - h * Math.cos(a - 0.36), y2 - h * Math.sin(a - 0.36));
  ctx.lineTo(x2 - h * Math.cos(a + 0.36), y2 - h * Math.sin(a + 0.36));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function TriangleLawSim({ isDark }) {
  const [mode, setMode] = useState('add');
  const [bNorm, setBNorm] = useState({ x: 0.72, y: 0.24 });
  const canvasRef = useRef(null);
  const dragRef = useRef(false);
  const tRef = useRef(0);

  useEffect(() => {
    let rafId;
    const render = () => {
      tRef.current = (tRef.current + 0.008) % 3;
      const t = tRef.current;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = 215;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const fg = isDark ? '#f1f5f9' : '#0f172a';
      const fill = isDark ? 'rgba(59,130,246,0.11)' : 'rgba(59,130,246,0.06)';
      const pCol = '#3b82f6';
      const qCol = '#f59e0b';
      const rCol = '#10b981';
      const c3Col = '#ef4444';

      if (mode === 'add') {
        const O = { x: w * 0.18, y: h * 0.78 };
        const A = { x: w * 0.60, y: h * 0.78 };
        const B = {
          x: Math.max(40, Math.min(w - 40, bNorm.x * w)),
          y: Math.max(28, Math.min(h - 28, bNorm.y * h)),
        };

        ctx.fillStyle = fill;
        ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.closePath(); ctx.fill();

        drawArrow(ctx, O.x, O.y, A.x, A.y, pCol, 3.2);
        drawArrow(ctx, A.x, A.y, B.x, B.y, qCol, 3.2);
        drawArrow(ctx, O.x, O.y, B.x, B.y, rCol, 3.6);

        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = fg;
        ctx.textAlign = 'right'; ctx.fillText('O', O.x - 8, O.y + 12);
        ctx.textAlign = 'left'; ctx.fillText('A', A.x + 8, A.y + 12);

        ctx.fillStyle = rCol;
        ctx.beginPath(); ctx.arc(B.x, B.y, 7, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = rCol;
        ctx.textAlign = 'center'; ctx.fillText('B (টানো)', B.x, B.y - 12);

        ctx.fillStyle = pCol; ctx.textAlign = 'center';
        ctx.fillText('P⃗ (১ম)', (O.x + A.x) / 2, O.y + 19);
        ctx.fillStyle = qCol; ctx.textAlign = 'left';
        ctx.fillText('Q⃗ (২য়)', (A.x + B.x) / 2 + 8, (A.y + B.y) / 2 + 4);
        ctx.fillStyle = rCol; ctx.textAlign = 'right';
        ctx.fillText('R⃗ = P⃗ + Q⃗', (O.x + B.x) / 2 - 10, (O.y + B.y) / 2 - 6);
      } else {
        const B = { x: w * 0.22, y: h * 0.78 };
        const A = { x: w * 0.50, y: h * 0.20 };
        const C = { x: w * 0.78, y: h * 0.78 };

        ctx.fillStyle = fill;
        ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(A.x, A.y); ctx.lineTo(C.x, C.y); ctx.closePath(); ctx.fill();

        drawArrow(ctx, B.x, B.y, A.x, A.y, pCol, 3.2);
        drawArrow(ctx, A.x, A.y, C.x, C.y, qCol, 3.2);
        drawArrow(ctx, C.x, C.y, B.x, B.y, c3Col, 3.2);

        let px;
        let py;
        if (t < 1) {
          px = B.x + (A.x - B.x) * t;
          py = B.y + (A.y - B.y) * t;
        } else if (t < 2) {
          const u = t - 1;
          px = A.x + (C.x - A.x) * u;
          py = A.y + (C.y - A.y) * u;
        } else {
          const u = t - 2;
          px = C.x + (B.x - C.x) * u;
          py = C.y + (B.y - C.y) * u;
        }
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();

        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = fg;
        ctx.textAlign = 'right'; ctx.fillText('B (শুরু/শেষ)', B.x - 6, B.y + 12);
        ctx.textAlign = 'center'; ctx.fillText('A', A.x, A.y - 10);
        ctx.textAlign = 'left'; ctx.fillText('C', C.x + 6, C.y + 12);

        ctx.fillStyle = pCol; ctx.textAlign = 'right'; ctx.fillText('BA⃗', (B.x + A.x) / 2 - 10, (B.y + A.y) / 2);
        ctx.fillStyle = qCol; ctx.textAlign = 'left'; ctx.fillText('AC⃗', (A.x + C.x) / 2 + 10, (A.y + C.y) / 2);
        ctx.fillStyle = c3Col; ctx.textAlign = 'center'; ctx.fillText('CB⃗ (ফিরে আসা)', (C.x + B.x) / 2, B.y + 19);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [mode, bNorm, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('add')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === 'add'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            ২টি ভেক্টর যোগ (P⃗ + Q⃗ = R⃗)
          </button>
          <button
            type="button"
            onClick={() => setMode('zero')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === 'zero'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            একইক্রমে ৩টি (লব্ধি = 0⃗)
          </button>
        </div>
        <span className={`font-mono text-xs font-bold ${mode === 'add' ? 'text-[var(--primary)]' : 'text-[var(--danger)]'}`}>
          {mode === 'add' ? 'OA⃗ + AB⃗ = OB⃗' : 'BA⃗ + AC⃗ + CB⃗ = 0⃗'}
        </span>
      </div>

      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          if (mode !== 'add') return;
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          if (Math.hypot(x - bNorm.x * rect.width, y - bNorm.y * rect.height) < 34) {
            dragRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }
        }}
        onPointerMove={(e) => {
          if (!dragRef.current) return;
          const rect = e.currentTarget.getBoundingClientRect();
          setBNorm({
            x: Math.max(0.15, Math.min(0.88, (e.clientX - rect.left) / rect.width)),
            y: Math.max(0.15, Math.min(0.68, (e.clientY - rect.top) / rect.height)),
          });
        }}
        onPointerUp={() => {
          dragRef.current = false;
        }}
        className={`w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)] ${mode === 'add' ? 'cursor-grab' : ''}`}
        style={{ height: 215, touchAction: 'none' }}
      />

      <p className="text-xs text-[var(--muted)]">
        {mode === 'add'
          ? 'শীর্ষবিন্দু B টেনে সরাও — প্রথম ভেক্টরের মাথায় দ্বিতীয়টির লেজ, আর ৩য় বাহু বিপরীতক্রমে লব্ধি!'
          : 'কণাটি B → A → C ঘুরে আবার B বিন্দুতেই ফিরে আসে → নিট সরণ বা লব্ধি শূন্য ভেক্টর (0⃗)!'}
      </p>
    </div>
  );
}
