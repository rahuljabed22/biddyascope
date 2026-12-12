"use client";

import React, { useState, useRef, useEffect } from 'react';

export default function HeisenbergPracticalSim({ isDark }) {
  const [mode, setMode] = useState('slit'); // 'slit' | 'wave'
  const [val, setVal] = useState(55);
  const canvasRef = useRef(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');

    const getVar = (v, fb) =>
      getComputedStyle(document.documentElement).getPropertyValue(v).trim() || fb;

    const draw = () => {
      const cw = cv.clientWidth || 340;
      const isNarrow = cw < 420;
      const W = cw;
      const H = isNarrow && mode === 'wave' ? 250 : 190;
      const dpr = window.devicePixelRatio || 1;
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, W, H);

      const fg = getVar('--fg', '#0f172a');
      const muted = getVar('--muted', '#64748b');
      const border = getVar('--border', '#94a3b8');
      const c1 = getVar('--danger', '#dc2626');
      const c3 = getVar('--primary', '#2563eb');

      if (mode === 'slit') {
        const cy = H / 2;
        const slitHalf = 5 + (val / 100) * 18;
        const diff = 430 / slitHalf;
        const spreadHalf = Math.min(74, Math.sqrt(slitHalf * slitHalf + diff * diff));
        const laserW = isNarrow ? 40 : 48;
        const slitX = Math.round(W * 0.36);
        const screenX = Math.round(W * 0.84);

        ctx.fillStyle = border;
        ctx.fillRect(10, cy - 16, laserW, 32);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px "Noto Sans Bengali", sans-serif';
        ctx.fillText('লেজার', 14, cy + 4);

        ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
        ctx.fillRect(10 + laserW, cy - 26, slitX - (10 + laserW), 52);
        ctx.strokeStyle = c1;
        ctx.lineWidth = 1.4;
        for (let dy = -18; dy <= 18; dy += 9) {
          ctx.beginPath();
          ctx.moveTo(14 + laserW, cy + dy);
          ctx.lineTo(slitX - 5, cy + dy);
          ctx.stroke();
        }

        const grad = ctx.createLinearGradient(slitX, cy, screenX, cy);
        grad.addColorStop(0, 'rgba(239, 68, 68, 0.46)');
        grad.addColorStop(1, 'rgba(239, 68, 68, 0.14)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(slitX, cy - slitHalf);
        ctx.lineTo(screenX, cy - spreadHalf);
        ctx.lineTo(screenX, cy + spreadHalf);
        ctx.lineTo(slitX, cy + slitHalf);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = fg;
        ctx.fillRect(slitX - 4, 16, 8, cy - slitHalf - 16);
        ctx.fillRect(slitX - 4, cy + slitHalf, 8, H - 18 - (cy + slitHalf));

        ctx.fillStyle = border;
        ctx.fillRect(screenX, 16, 5, H - 34);

        const maxBell = Math.min(40, W - screenX - 10);
        ctx.beginPath();
        ctx.moveTo(screenX + 5, 18);
        for (let y = 18; y <= H - 18; y += 2) {
          const u = (y - cy) / (spreadHalf * 0.48);
          const I = Math.exp(-0.5 * u * u) * maxBell;
          ctx.lineTo(screenX + 5 + I, y);
        }
        ctx.lineTo(screenX + 5, H - 18);
        ctx.closePath();
        ctx.fillStyle = c1;
        ctx.globalAlpha = 0.75;
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.fillStyle = fg;
        ctx.font = '11px "Noto Sans Bengali", sans-serif';
        ctx.fillText(`ছিদ্র (Δy) = ${Math.round(slitHalf * 2)}`, Math.max(8, slitX - 36), 12);
        ctx.fillStyle = c1;
        ctx.fillText('বিস্তার (Δpᵧ)', Math.max(slitX + 35, screenX - 52), 12);
        ctx.fillStyle = muted;
        ctx.textAlign = 'center';
        ctx.fillText('← ছিদ্র সরু করলে পর্দায় দাগ চওড়া হয় →', W / 2, H - 4);
        ctx.textAlign = 'left';
      } else {
        // Wave packet vs Momentum spread (responsive stacked on narrow mobile!)
        const sigmaX = 12 + (val / 100) * 58;
        const sigmaP = 840 / sigmaX;

        const drawWaveBox = (x0, x1, cy, topY, botY) => {
          const cx = (x0 + x1) / 2;
          ctx.strokeStyle = border;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x0, cy);
          ctx.lineTo(x1, cy);
          ctx.stroke();

          ctx.fillStyle = 'rgba(59, 130, 246, 0.14)';
          ctx.beginPath();
          ctx.moveTo(x0, cy);
          for (let x = x0; x <= x1; x += 2) {
            const dx = x - cx;
            const env = Math.exp(-(dx * dx) / (2 * sigmaX * sigmaX)) * 38;
            ctx.lineTo(x, cy - env);
          }
          for (let x = x1; x >= x0; x -= 2) {
            const dx = x - cx;
            const env = Math.exp(-(dx * dx) / (2 * sigmaX * sigmaX)) * 38;
            ctx.lineTo(x, cy + env);
          }
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = c3;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = x0; x <= x1; x += 1.5) {
            const dx = x - cx;
            const env = Math.exp(-(dx * dx) / (2 * sigmaX * sigmaX)) * 36;
            const y = cy - env * Math.cos(dx * 0.38);
            if (x === x0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();

          ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
          ctx.fillStyle = c3;
          ctx.fillText('অবস্থানের তরঙ্গ (Δx)', x0, topY);
          ctx.font = '11px "Noto Sans Bengali", sans-serif';
          ctx.fillStyle = muted;
          ctx.fillText(val < 35 ? 'অবস্থান: প্রায় নির্দিষ্ট!' : 'অবস্থান: অনেক ছড়ানো', x0, botY);
        };

        const drawMomBox = (x0, x1, baseY, topY, botY) => {
          const cx = (x0 + x1) / 2;
          ctx.strokeStyle = border;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x0, baseY);
          ctx.lineTo(x1, baseY);
          ctx.stroke();

          ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
          ctx.strokeStyle = c1;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(x0, baseY);
          for (let x = x0; x <= x1; x += 2) {
            const dp = x - cx;
            const h = Math.exp(-(dp * dp) / (2 * sigmaP * sigmaP)) * 68;
            ctx.lineTo(x, baseY - h);
          }
          ctx.lineTo(x1, baseY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
          ctx.fillStyle = c1;
          ctx.fillText('ভরবেগের বিস্তার (Δp)', x0, topY);
          ctx.font = '11px "Noto Sans Bengali", sans-serif';
          ctx.fillStyle = muted;
          ctx.fillText(val < 35 ? 'ভরবেগ: পুরো এলোমেলো!' : 'ভরবেগ: অনেক নিখুঁত!', x0, botY);
        };

        if (isNarrow) {
          drawWaveBox(14, W - 14, 68, 16, 118);
          ctx.strokeStyle = border;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(12, 126);
          ctx.lineTo(W - 12, 126);
          ctx.stroke();
          ctx.setLineDash([]);
          drawMomBox(14, W - 14, 224, 144, 242);
        } else {
          const midX = W / 2;
          ctx.strokeStyle = border;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(midX, 14);
          ctx.lineTo(midX, H - 14);
          ctx.stroke();
          ctx.setLineDash([]);
          drawWaveBox(16, midX - 16, 100, 20, H - 8);
          drawMomBox(midX + 16, W - 16, 146, 20, H - 8);
        }
      }
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(cv);
    return () => ro.disconnect();
  }, [mode, val, isDark]);

  const caption =
    mode === 'slit'
      ? val < 30
        ? 'ছিদ্র খুব সরু (Δy ছোট) → ফোটন চেপে ধরায় এর উল্লম্ব ভরবেগ (Δpᵧ) প্রচণ্ড ছড়িয়ে পড়লো!'
        : val > 70
        ? 'ছিদ্র চওড়া (Δy বড়) → অবস্থান অত চেপে ধরা হয়নি, তাই রশ্মি কম ছড়িয়েছে (Δpᵧ ছোট)।'
        : 'মাঝারি ছিদ্র: Δy কমালে Δpᵧ বাড়ে, আর Δy বাড়ালে Δpᵧ কমে — গুণফল কখনোই h/4π-এর নিচে নামে না!'
      : val < 35
      ? 'তরঙ্গকে এক জায়গায় চেপে ছোট করলে (Δx ছোট) — বহু ঢেউ মেশাতে হয়, তাই ভরবেগ (Δp) বিশাল চওড়া হয়ে যায়!'
      : val > 70
      ? 'লম্বা শান্ত ঢেউয়ে তরঙ্গদৈর্ঘ্য ও ভরবেগ খুব নিখুঁত (Δp ছোট) — কিন্তু কণাটি ঠিক কোথায় আছে (Δx) বলা অসম্ভব!'
      : 'একটা বেলুন একদিকে চাপলে যেমন অন্যদিকে ফুলে ওঠে — Δx আর Δp ঠিক তেমনই!';

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setMode('slit')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === 'slit'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            ১. লেজার ও সরু ছিদ্র
          </button>
          <button
            type="button"
            onClick={() => setMode('wave')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === 'wave'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            ২. তরঙ্গের চাপাচাপি (Δx বনাম Δp)
          </button>
        </div>

        <label className="flex items-center gap-2 flex-1 min-w-[180px] max-w-[260px]">
          <span className="text-xs text-[var(--muted)] shrink-0">
            {mode === 'slit' ? 'ছিদ্রের মাপ (Δy):' : 'অবস্থান ছড়ানো (Δx):'}
          </span>
          <input
            type="range"
            min="10"
            max="100"
            value={val}
            onChange={(ev) => setVal(+ev.target.value)}
          />
        </label>
      </div>

      <canvas
        ref={canvasRef}
        className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]"
        style={{ height: mode === 'wave' ? 'auto' : '190px', minHeight: '190px' }}
      />

      <div className="px-3 py-2 rounded-xl border border-[var(--card-border)] bg-[var(--card)] text-xs text-center font-medium text-[var(--fg)]">
        {caption}
      </div>
    </div>
  );
}
