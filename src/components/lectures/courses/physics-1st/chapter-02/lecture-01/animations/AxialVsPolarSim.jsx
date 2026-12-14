"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 3) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 4) return;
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
  const h = 9;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - h * Math.cos(a - 0.4), y2 - h * Math.sin(a - 0.4));
  ctx.lineTo(x2 - h * Math.cos(a + 0.4), y2 - h * Math.sin(a + 0.4));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function AxialVsPolarSim({ isDark }) {
  const [dir, setDir] = useState(1); // 1 = CCW (up), -1 = CW (down)
  const polarRef = useRef(null);
  const axialRef = useRef(null);
  const phaseRef = useRef(0);

  useEffect(() => {
    let rafId;
    const loop = () => {
      phaseRef.current += 0.04;
      const phase = phaseRef.current;

      const fg = isDark ? '#f1f5f9' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#475569';
      const road = isDark ? '#334155' : '#cbd5e1';
      const disk = isDark ? 'rgba(168,85,247,0.22)' : 'rgba(168,85,247,0.14)';
      const polarCol = '#3b82f6';
      const axialCol = '#a855f7';
      const spinCol = '#10b981';

      const prep = (cv) => {
        if (!cv) return null;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = cv.getBoundingClientRect();
        const w = Math.max(220, rect.width);
        const h = 155;
        if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
          cv.width = Math.round(w * dpr);
          cv.height = Math.round(h * dpr);
        }
        const ctx = cv.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        return { ctx, w, h };
      };

      const pc = prep(polarRef.current);
      if (pc) {
        const { ctx, w, h } = pc;
        const roadY = h * 0.72;
        ctx.strokeStyle = road;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(14, roadY); ctx.lineTo(w - 14, roadY); ctx.stroke();

        const x = 30 + ((phase * 22) % Math.max(60, w - 130));
        ctx.fillStyle = polarCol;
        ctx.beginPath(); ctx.roundRect(x, roadY - 28, 44, 24, 6); ctx.fill();
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(x + 10, roadY - 2, 5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x + 34, roadY - 2, 5, 0, Math.PI * 2); ctx.fill();

        drawArrow(ctx, x + 46, roadY - 16, x + 94, roadY - 16, polarCol, 3);
        ctx.fillStyle = polarCol;
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('v⃗ / F⃗', x + 70, roadY - 26);
      }

      const ac = prep(axialRef.current);
      if (ac) {
        const { ctx, w, h } = ac;
        const cx = w / 2;
        const cy = h * 0.54;
        const rx = Math.min(70, w * 0.28);
        const ry = 22;

        ctx.save();
        ctx.strokeStyle = muted;
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(cx, 12); ctx.lineTo(cx, h - 12); ctx.stroke();
        ctx.restore();

        ctx.fillStyle = disk;
        ctx.strokeStyle = axialCol;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        for (let k = 0; k < 4; k++) {
          const ang = phase * dir + (k * Math.PI) / 2;
          const sx = cx + rx * Math.cos(ang);
          const sy = cy - ry * Math.sin(ang);
          ctx.strokeStyle = spinCol;
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(sx, sy); ctx.stroke();
          if (k === 0) {
            ctx.fillStyle = spinCol;
            ctx.beginPath(); ctx.arc(sx, sy, 4, 0, Math.PI * 2); ctx.fill();
          }
        }

        if (dir === 1) {
          drawArrow(ctx, cx, cy, cx, cy - 56, axialCol, 3.4);
          ctx.fillStyle = axialCol;
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText('ω⃗, τ⃗, L⃗ (↑)', cx + 10, cy - 40);
        } else {
          drawArrow(ctx, cx, cy, cx, cy + 54, axialCol, 3.4);
          ctx.fillStyle = axialCol;
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText('ω⃗, τ⃗, L⃗ (↓)', cx + 10, cy + 44);
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [dir, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <span className="text-xs sm:text-sm font-semibold text-[var(--fg)]">ঘূর্ণনের দিক বদলে অক্ষীয় ভেক্টর দেখো:</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDir(1)}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
              dir === 1
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            ঘড়ির কাঁটার বিপরীতে (CCW)
          </button>
          <button
            type="button"
            onClick={() => setDir(-1)}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
              dir === -1
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            ঘড়ির কাঁটার দিকে (CW)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3">
          <div className="text-xs font-bold pb-1.5 border-b border-[var(--card-border)] text-[var(--primary)]">
            পোলার ভেক্টর (ঘূর্ণন নেই — সোজা গতি)
          </div>
          <canvas ref={polarRef} className="w-full block mt-1" style={{ height: 155 }} />
          <p className="text-xs text-[var(--muted)] pt-1">সরণ, বেগ, বল, ভরবেগ — তীরটি সরাসরি গতির দিকে।</p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3">
          <div className="text-xs font-bold pb-1.5 border-b border-[var(--card-border)] text-[var(--purple)]">
            অক্ষীয় ভেক্টর (ঘূর্ণন অক্ষ বরাবর)
          </div>
          <canvas ref={axialRef} className="w-full block mt-1" style={{ height: 155 }} />
          <p className="text-xs text-[var(--muted)] pt-1">
            {dir === 1
              ? 'CCW ঘূর্ণন → ডানহাতি নিয়মে ω⃗, τ⃗, L⃗ অক্ষ বরাবর ওপরে (↑)।'
              : 'CW ঘূর্ণন → ডানহাতি নিয়মে ω⃗, τ⃗, L⃗ অক্ষ বরাবর নিচে (↓)।'}
          </p>
        </div>
      </div>
    </div>
  );
}
