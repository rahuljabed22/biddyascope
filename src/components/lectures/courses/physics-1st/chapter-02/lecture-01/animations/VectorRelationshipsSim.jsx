"use client";

import React, { useEffect, useRef, useState } from 'react';

const MODES = [
  { id: 'free', label: 'স্বাধীন বনাম সীমাবদ্ধ', rule: 'স্বাধীন ভেক্টরের পাদবিন্দু ইচ্ছেমতো সরানো যায় (মান ও দিক স্থির)। সীমাবদ্ধ ভেক্টরের পাদবিন্দু মূলবিন্দু O-তে স্থির থাকে।' },
  { id: 'like', label: 'সদৃশ', rule: 'সমজাতীয়, অসমান মান, একই দিক ও পরস্পর সমান্তরাল (মধ্যবর্তী কোণ 0°)।' },
  { id: 'unlike', label: 'বিসদৃশ', rule: 'সমজাতীয়, অসমান মান, বিপরীত দিক ও পরস্পর সমান্তরাল (মধ্যবর্তী কোণ 180°)।' },
  { id: 'equal', label: 'সমান', rule: 'সমজাতীয়, সমান মান (|A⃗| = |B⃗|), দিক একই; পাদবিন্দু যেখানেই থাকুক!' },
  { id: 'neg', label: 'ঋণাত্মক/বিপরীত', rule: 'মান সমান কিন্তু দিক ঠিক উল্টো (B⃗ = −A⃗)। এদের যোগফল শূন্য ভেক্টর: A⃗ + (−A⃗) = 0⃗।' },
  { id: 'collinear', label: 'সমরেখ', rule: 'একই সরলরেখায় বা সমান্তরালে ক্রিয়াশীল (মান সমান বা অসমান, দিক একই বা বিপরীত হতে পারে)।' },
  { id: 'recip', label: 'বিপ্রতীপ', rule: 'সমান্তরাল দুটি ভেক্টরের একটির মান অপরটির উল্টো (যেমন A⃗ = 4î ও B⃗ = ¼î; ফলে |A⃗|×|B⃗| = 1)।' },
  { id: 'coinit', label: 'সম-প্রারম্ভিক', rule: 'একাধিক ভেক্টরের পাদবিন্দু (শুরু) একই বিন্দু O-তে।' },
  { id: 'coplanar', label: 'সমতলীয়', rule: 'দুই বা ততোধিক ভেক্টর (যেকোনো মান ও দিকের) একই সমতলে অবস্থান করে।' },
];

function drawArrow(ctx, x1, y1, x2, y2, color, lbl = '', lw = 3) {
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
  const h = 10;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - h * Math.cos(a - 0.38), y2 - h * Math.sin(a - 0.38));
  ctx.lineTo(x2 - h * Math.cos(a + 0.38), y2 - h * Math.sin(a + 0.38));
  ctx.closePath();
  ctx.fill();
  if (lbl) {
    ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(lbl, (x1 + x2) / 2, (y1 + y2) / 2 - 11);
  }
  ctx.restore();
}

export default function VectorRelationshipsSim({ isDark }) {
  const [mode, setMode] = useState('like');
  const canvasRef = useRef(null);
  const tRef = useRef(0);

  useEffect(() => {
    let rafId;
    const render = () => {
      tRef.current += 0.025;
      const t = tRef.current;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = 195;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const fg = isDark ? '#f1f5f9' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#475569';
      const border = isDark ? '#334155' : '#cbd5e1';
      const planeBg = isDark ? 'rgba(59,130,246,0.14)' : 'rgba(59,130,246,0.08)';
      const colA = '#3b82f6';
      const colB = '#10b981';
      const colC = '#f59e0b';
      const colD = '#ef4444';

      const cx = w / 2;
      const cy = h / 2;

      if (mode === 'free') {
        const lx = w * 0.25;
        const rx = w * 0.74;
        ctx.save();
        ctx.strokeStyle = border;
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(cx, 14); ctx.lineTo(cx, h - 14); ctx.stroke();
        ctx.restore();

        const sx = Math.sin(t) * Math.min(26, w * 0.05);
        const sy = Math.cos(t * 0.8) * 18;
        drawArrow(ctx, lx - 38 + sx, cy + sy, lx + 28 + sx, cy - 20 + sy, colA, 'স্বাধীন');
        ctx.fillStyle = muted;
        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('পাদবিন্দু সরছে', lx, h - 12);

        const ox = rx - 34;
        const oy = cy + 28;
        ctx.strokeStyle = muted;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + 78, oy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox, oy - 68); ctx.stroke();
        drawArrow(ctx, ox, oy, ox + 64, oy - 48, colD, 'সীমাবদ্ধ');
        ctx.fillStyle = colD;
        ctx.beginPath(); ctx.arc(ox, oy, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = muted;
        ctx.fillText('O-তে স্থির!', rx, h - 12);
      } else if (mode === 'like') {
        const span = Math.min(90, w * 0.34);
        drawArrow(ctx, cx - span, cy - 24, cx + span, cy - 24, colA, 'A⃗ (মান = 6, ডানে →)');
        drawArrow(ctx, cx - span, cy + 28, cx + span * 0.15, cy + 28, colB, 'B⃗ (মান = 3.5, ডানে →)');
      } else if (mode === 'unlike') {
        const span = Math.min(90, w * 0.34);
        drawArrow(ctx, cx - span, cy - 24, cx + span, cy - 24, colA, 'A⃗ (মান = 6, ডানে →)');
        drawArrow(ctx, cx + span * 0.35, cy + 28, cx - span * 0.85, cy + 28, colD, 'B⃗ (মান = 3.5, বামে ←)');
      } else if (mode === 'equal') {
        const shift = Math.sin(t) * Math.min(24, w * 0.06);
        const half = Math.min(68, w * 0.25);
        drawArrow(ctx, cx - half, cy - 24, cx + half, cy - 24, colA, 'A⃗ (মান = 5)');
        drawArrow(ctx, cx - half + shift, cy + 28, cx + half + shift, cy + 28, colB, 'B⃗ (মান = 5, একই দিক)');
      } else if (mode === 'neg') {
        const half = Math.min(72, w * 0.28);
        drawArrow(ctx, cx - half, cy - 24, cx + half, cy - 24, colA, 'P⃗ = +5î');
        drawArrow(ctx, cx + half, cy + 28, cx - half, cy + 28, colD, '−P⃗ = −5î (দিক উল্টো)');
      } else if (mode === 'collinear') {
        const span = Math.min(110, w * 0.40);
        ctx.save();
        ctx.strokeStyle = border;
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(20, cy - 24); ctx.lineTo(w - 20, cy - 24); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(20, cy + 28); ctx.lineTo(w - 20, cy + 28); ctx.stroke();
        ctx.restore();
        drawArrow(ctx, cx - span, cy - 24, cx - span * 0.22, cy - 24, colA, 'A⃗');
        drawArrow(ctx, cx + span * 0.1, cy - 24, cx + span, cy - 24, colB, 'B⃗');
        drawArrow(ctx, cx - span * 0.25, cy + 28, cx - span, cy + 28, colD, 'D⃗');
        drawArrow(ctx, cx + span * 0.15, cy + 28, cx + span * 0.85, cy + 28, colC, 'C⃗');
      } else if (mode === 'recip') {
        const val = 2 + Math.round((Math.sin(t * 0.7) + 1) * 1.5);
        const unit = Math.min(32, w * 0.085);
        const lenA = val * unit;
        const lenB = (1 / val) * unit;
        drawArrow(ctx, cx - lenA / 2, cy - 24, cx + lenA / 2, cy - 24, colA, `A⃗ = ${val}î`);
        drawArrow(ctx, cx - lenA / 2, cy + 30, cx - lenA / 2 + Math.max(18, lenB), cy + 30, colB, `B⃗ = (1/${val})î`);
        ctx.fillStyle = muted;
        ctx.font = '12px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`|A⃗| × |B⃗| = ${val} × (1/${val}) = 1`, cx, h - 12);
      } else if (mode === 'coinit') {
        const ox = cx - Math.min(54, w * 0.18);
        const oy = cy + 28;
        drawArrow(ctx, ox, oy, ox + Math.min(115, w * 0.36), oy - 68, colA, 'A⃗');
        drawArrow(ctx, ox, oy, ox + Math.min(130, w * 0.42), oy, colB, 'B⃗');
        drawArrow(ctx, ox, oy, ox + 42, oy - 76, colC, 'C⃗');
        ctx.fillStyle = colD;
        ctx.beginPath(); ctx.arc(ox, oy, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('O (সাধারণ শুরু)', ox - 8, oy + 5);
      } else if (mode === 'coplanar') {
        const pw = Math.min(260, w * 0.78);
        const x0 = cx - pw / 2;
        ctx.fillStyle = planeBg;
        ctx.strokeStyle = colA;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x0 + 26, 26);
        ctx.lineTo(x0 + pw, 26);
        ctx.lineTo(x0 + pw - 26, h - 24);
        ctx.lineTo(x0, h - 24);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        drawArrow(ctx, cx - 64, cy + 16, cx - 8, cy - 28, colA, 'A⃗');
        drawArrow(ctx, cx - 8, cy + 32, cx + 60, cy + 12, colB, 'B⃗');
        drawArrow(ctx, cx + 50, cy - 26, cx + 10, cy - 40, colC, 'C⃗');
        ctx.fillStyle = muted;
        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('একই সমতল PQRS', x0 + 32, 44);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [mode, isDark]);

  const activeInfo = MODES.find((m) => m.id === mode);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap pb-2.5 border-b border-[var(--card-border)]">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border shrink-0 cursor-pointer transition-colors ${
              mode === m.id
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 195 }} />

      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
        <strong className="text-[var(--fg)]">{activeInfo?.label}:</strong> {activeInfo?.rule}
      </p>
    </div>
  );
}
