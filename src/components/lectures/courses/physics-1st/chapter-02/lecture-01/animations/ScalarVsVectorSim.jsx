"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, width = 2.6) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 3) return;
  const ang = Math.atan2(dy, dx);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  const h = 9;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - h * Math.cos(ang - 0.4), y2 - h * Math.sin(ang - 0.4));
  ctx.lineTo(x2 - h * Math.cos(ang + 0.4), y2 - h * Math.sin(ang + 0.4));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function ScalarVsVectorSim({ isDark }) {
  const [angleDeg, setAngleDeg] = useState(90);
  const sRef = useRef(null);
  const vRef = useRef(null);

  const rad = (angleDeg * Math.PI) / 180;
  const R = Math.sqrt(9 + 16 + 24 * Math.cos(rad));

  useEffect(() => {
    const drawAll = () => {
      const fg = isDark ? '#f1f5f9' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#475569';
      const border = isDark ? '#334155' : '#cbd5e1';
      const boxBg = isDark ? '#1e293b' : '#e2e8f0';
      const bag1 = isDark ? '#1e3a5f' : '#dbeafe';
      const bag2 = isDark ? '#452b0d' : '#fef3c7';
      const primary = '#3b82f6';
      const f2Col = '#f59e0b';
      const resCol = '#10b981';

      const prep = (cv) => {
        if (!cv) return null;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = cv.getBoundingClientRect();
        const w = Math.max(220, rect.width);
        const h = 175;
        if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
          cv.width = Math.round(w * dpr);
          cv.height = Math.round(h * dpr);
        }
        const ctx = cv.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        return { ctx, w, h };
      };

      const sc = prep(sRef.current);
      if (sc) {
        const { ctx, w, h } = sc;
        const cx = w / 2;
        const panY = h - 46;
        ctx.strokeStyle = border;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 72, panY);
        ctx.lineTo(cx + 72, panY);
        ctx.stroke();

        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(cx - 48, panY + 6, 96, 30, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = resCol;
        ctx.font = 'bold 14px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('7.00 kg', cx, panY + 21);

        ctx.fillStyle = bag1;
        ctx.strokeStyle = primary;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(cx - 60, panY - 50, 52, 48, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = fg;
        ctx.font = 'bold 13px "Noto Sans Bengali", sans-serif';
        ctx.fillText('3 kg', cx - 34, panY - 26);

        ctx.save();
        ctx.translate(cx + 32, panY - 30);
        ctx.rotate(Math.sin(rad) * 0.25);
        ctx.fillStyle = bag2;
        ctx.strokeStyle = f2Col;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(-28, -26, 56, 52, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = fg;
        ctx.fillText('4 kg', 0, 0);
        ctx.restore();

        ctx.fillStyle = muted;
        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('দিক বদলালেও যোগফল অপরিবর্তিত', cx, 16);
      }

      const vc = prep(vRef.current);
      if (vc) {
        const { ctx, w, h } = vc;
        const ox = w * 0.36;
        const oy = h * 0.72;
        const scale = Math.min(w, h) * 0.115;
        const f1x = 3 * scale;
        const f2x = 4 * scale * Math.cos(rad);
        const f2y = -4 * scale * Math.sin(rad);
        const rx = f1x + f2x;
        const ry = f2y;

        if (angleDeg > 5 && angleDeg < 175) {
          ctx.save();
          ctx.strokeStyle = border;
          ctx.setLineDash([3, 3]);
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(ox + f1x, oy);
          ctx.lineTo(ox + rx, oy + ry);
          ctx.lineTo(ox + f2x, oy + f2y);
          ctx.stroke();
          ctx.restore();
        }

        if (angleDeg > 4) {
          ctx.save();
          ctx.strokeStyle = muted;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(ox, oy, 20, -rad, 0);
          ctx.stroke();
          ctx.fillStyle = muted;
          ctx.font = '12px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(`${angleDeg}°`, ox + 23 * Math.cos(rad / 2), oy - 23 * Math.sin(rad / 2) + 4);
          ctx.restore();
        }

        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(ox - 10, oy - 10, 20, 20, 4);
        ctx.fill();
        ctx.stroke();

        drawArrow(ctx, ox, oy, ox + f1x, oy, primary, 2.6);
        drawArrow(ctx, ox, oy, ox + f2x, oy + f2y, f2Col, 2.6);
        drawArrow(ctx, ox, oy, ox + rx, oy + ry, resCol, 3.2);

        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = primary;
        ctx.fillText('F₁=3N', ox + f1x * 0.65, oy + 17);

        ctx.fillStyle = f2Col;
        const l2x = Math.max(26, Math.min(w - 28, ox + f2x + (Math.cos(rad) >= 0 ? 16 : -20)));
        const l2y = Math.max(15, Math.min(h - 10, oy + f2y + (Math.sin(rad) > 0.2 ? -8 : 17)));
        ctx.fillText('F₂=4N', l2x, l2y);

        ctx.fillStyle = resCol;
        const rAng = Math.atan2(ry, rx);
        const lrx = Math.max(34, Math.min(w - 36, ox + rx + Math.cos(rAng) * 18));
        const lry = Math.max(15, Math.min(h - 10, oy + ry + Math.sin(rAng) * 12 - 4));
        ctx.fillText(`R=${R.toFixed(1)}N`, lrx, lry);
      }
    };

    drawAll();
    window.addEventListener('resize', drawAll);
    return () => window.removeEventListener('resize', drawAll);
  }, [angleDeg, isDark, rad, R]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <label className="flex items-center gap-2 text-xs sm:text-sm text-[var(--muted)]">
          <span className="font-semibold text-[var(--fg)]">মধ্যবর্তী কোণ (θ):</span>
          <input
            type="range"
            min="0"
            max="180"
            step="1"
            value={angleDeg}
            onChange={(e) => setAngleDeg(Number(e.target.value))}
            className="w-28 sm:w-40 accent-[var(--primary)] cursor-pointer"
          />
          <span className="font-mono font-bold text-[var(--fg)] w-10">{angleDeg}°</span>
        </label>
        <div className="flex items-center gap-1.5">
          {[0, 90, 180].map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAngleDeg(a)}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                angleDeg === a
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {a}°
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3">
          <div className="flex items-center justify-between text-xs pb-1.5 border-b border-[var(--card-border)]">
            <span className="font-bold text-[var(--fg)]">স্কেলার যোগ (ভর)</span>
            <span className="font-mono font-bold text-[var(--success)]">3 kg + 4 kg = 7 kg</span>
          </div>
          <canvas ref={sRef} className="w-full block mt-1" style={{ height: 175 }} />
          <p className="text-xs text-[var(--muted)] pt-1">বস্তা যেদিকেই ঘোরানো হোক, মোট ভর সবসময় <strong>7 kg</strong>।</p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3">
          <div className="flex items-center justify-between text-xs pb-1.5 border-b border-[var(--card-border)]">
            <span className="font-bold text-[var(--fg)]">ভেক্টর যোগ (বল)</span>
            <span className="font-mono font-bold text-[var(--primary)]">লব্ধি R = {R.toFixed(2)} N</span>
          </div>
          <canvas ref={vRef} className="w-full block mt-1" style={{ height: 175 }} />
          <p className="text-xs text-[var(--muted)] pt-1">
            {angleDeg === 0
              ? 'একই দিকে (0°): সর্বোচ্চ লব্ধি 3 + 4 = 7.00 N।'
              : angleDeg === 180
              ? 'বিপরীত দিকে (180°): সর্বনিম্ন লব্ধি 4 − 3 = 1.00 N।'
              : `${angleDeg}° কোণে 3 N ও 4 N বল মিলে তৈরি করে ${R.toFixed(2)} N লব্ধি।`}
          </p>
        </div>
      </div>
    </div>
  );
}
