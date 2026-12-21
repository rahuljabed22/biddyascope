"use client";

import React, { useEffect, useRef, useState } from 'react';

const PRESETS = [
  {
    id: 'q3',
    btn: 'tanθ = 5/12, sinθ < 0',
    c1: 'শর্ত ১: tan θ > 0 → ১ম বা ৩য় ঘর',
    c2: 'শর্ত ২: sin θ < 0 → ৩য় বা ৪র্থ ঘর',
    q1: [1, 3],
    q2: [3, 4],
    locked: 3,
    opp: 5,
    adj: 12,
    hyp: 13,
    triple: 'পাইথাগোরীয় ত্রয়ী: (5, 12, 13)',
  },
  {
    id: 'q1',
    btn: 'tanθ = 5/12, cosθ > 0',
    c1: 'শর্ত ১: tan θ > 0 → ১ম বা ৩য় ঘর',
    c2: 'শর্ত ২: cos θ > 0 → ১ম বা ৪র্থ ঘর',
    q1: [1, 3],
    q2: [1, 4],
    locked: 1,
    opp: 5,
    adj: 12,
    hyp: 13,
    triple: 'পাইথাগোরীয় ত্রয়ী: (5, 12, 13)',
  },
  {
    id: 'q2',
    btn: 'sinθ = 5/13, π/2 < θ < π',
    c1: 'শর্ত ১: sin θ > 0 → ১ম বা ২য় ঘর',
    c2: 'শর্ত ২: π/2 < θ < π → সরাসরি ২য় ঘর!',
    q1: [1, 2],
    q2: [2],
    locked: 2,
    opp: 5,
    adj: 12,
    hyp: 13,
    triple: 'পাইথাগোরীয় ত্রয়ী: (5, 12, 13)',
  },
  {
    id: 'q3_24',
    btn: 'tanθ = 24/7, ৩য় ঘর',
    c1: 'শর্ত ১: tan θ > 0 → ১ম বা ৩য় ঘর',
    c2: 'শর্ত ২: π < θ < 3π/2 → ৩য় ঘর লক!',
    q1: [1, 3],
    q2: [3],
    locked: 3,
    opp: 24,
    adj: 7,
    hyp: 25,
    triple: 'পাইথাগোরীয় ত্রয়ী: (7, 24, 25)',
  },
];

export default function QuadrantLockSim({ isDark }) {
  const [curId, setCurId] = useState('q3');
  const canvasRef = useRef(null);

  const cur = PRESETS.find((p) => p.id === curId) || PRESETS[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const W = Math.max(220, rect.width);
      const H = 230;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const fg = isDark ? '#f8fafc' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#64748b';
      const green = isDark ? '#34d399' : '#059669';
      const red = isDark ? '#f87171' : '#dc2626';

      const cx = W / 2;
      const cy = H / 2;
      const R = Math.min(W, H) * 0.42;

      const qBox = {
        1: [cx, cy - R, R, R],
        2: [cx - R, cy - R, R, R],
        3: [cx - R, cy, R, R],
        4: [cx, cy, R, R],
      };

      [1, 2, 3, 4].forEach((q) => {
        const [x, y, w, h] = qBox[q];
        if (q === cur.locked) {
          ctx.fillStyle = isDark ? 'rgba(52,211,153,0.22)' : 'rgba(5,150,105,0.16)';
          ctx.fillRect(x, y, w, h);
          ctx.strokeStyle = green;
          ctx.lineWidth = 2.2;
          ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
        } else if (cur.q1.includes(q)) {
          ctx.fillStyle = isDark ? 'rgba(96,165,250,0.12)' : 'rgba(37,99,235,0.08)';
          ctx.fillRect(x, y, w, h);
        } else if (cur.q2.includes(q)) {
          ctx.fillStyle = isDark ? 'rgba(251,191,36,0.12)' : 'rgba(217,119,6,0.08)';
          ctx.fillRect(x, y, w, h);
        }
      });

      // Axes
      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx - R - 8, cy);
      ctx.lineTo(cx + R + 8, cy);
      ctx.moveTo(cx, cy - R - 8);
      ctx.lineTo(cx, cy + R + 8);
      ctx.stroke();

      // Right triangle in locked quadrant
      const sx = cur.locked === 1 || cur.locked === 4 ? 1 : -1;
      const sy = cur.locked === 1 || cur.locked === 2 ? -1 : 1;
      const scale = (R * 0.78) / cur.hyp;
      const adjLen = Math.max(cur.adj * scale, R * 0.36);
      const oppLen = Math.max(cur.opp * scale, R * 0.36);
      const px = cx + sx * adjLen;
      const py = cy + sy * oppLen;

      ctx.fillStyle = isDark ? 'rgba(52,211,153,0.25)' : 'rgba(5,150,105,0.22)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, cy);
      ctx.lineTo(px, py);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = fg;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, cy);
      ctx.lineTo(px, py);
      ctx.closePath();
      ctx.stroke();

      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = sx > 0 ? green : red;
      ctx.fillText((sx > 0 ? '+' : '−') + cur.adj, (cx + px) / 2, cy + (sy > 0 ? -7 : 15));

      ctx.fillStyle = sy < 0 ? green : red;
      ctx.fillText((sy < 0 ? '+' : '−') + cur.opp, px + (sx > 0 ? 18 : -18), (cy + py) / 2 + 4);

      ctx.fillStyle = fg;
      ctx.fillText('r=' + cur.hyp, (cx + px) / 2 + (sx > 0 ? -12 : 12), (cy + py) / 2 + (sy < 0 ? -8 : 14));

      ctx.font = 'bold 11px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = muted;
      ctx.fillText('১ম (All)', cx + R * 0.5, cy - R + 15);
      ctx.fillText('২য় (Sin)', cx - R * 0.5, cy - R + 15);
      ctx.fillText('৩য় (Tan)', cx - R * 0.5, cy + R - 7);
      ctx.fillText('৪র্থ (Cos)', cx + R * 0.5, cy + R - 7);
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [cur, isDark]);

  const sPos = cur.locked === 1 || cur.locked === 2;
  const cPos = cur.locked === 1 || cur.locked === 4;
  const tPos = cur.locked === 1 || cur.locked === 3;
  const qName = ['', '১ম চতুর্ভাগ (সব +)', '২য় চতুর্ভাগ (Sin/Cosec +)', '৩য় চতুর্ভাগ (Tan/Cot +)', '৪র্থ চতুর্ভাগ (Cos/Sec +)'][cur.locked];

  const ratios = [
    ['sin θ', `${sPos ? '+' : '−'}${cur.opp}/${cur.hyp}`, sPos],
    ['cosec θ', `${sPos ? '+' : '−'}${cur.hyp}/${cur.opp}`, sPos],
    ['cos θ', `${cPos ? '+' : '−'}${cur.adj}/${cur.hyp}`, cPos],
    ['sec θ', `${cPos ? '+' : '−'}${cur.hyp}/${cur.adj}`, cPos],
    ['tan θ', `${tPos ? '+' : '−'}${cur.opp}/${cur.adj}`, tPos],
    ['cot θ', `${tPos ? '+' : '−'}${cur.adj}/${cur.opp}`, tPos],
  ];

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-4 space-y-3">
      <div className="text-sm font-bold text-[var(--fg)]">চতুর্ভাগ লক ও পাইথাগোরীয় ত্রয়ী মেশিন</div>

      <div className="flex flex-wrap gap-1.5 pb-2.5 border-b border-[var(--card-border)]">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setCurId(p.id)}
            className={`min-h-[38px] px-2.5 rounded-lg border text-xs font-mono font-medium cursor-pointer ${
              p.id === cur.id
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            {p.btn}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-6 flex justify-center">
          <canvas ref={canvasRef} className="w-full max-w-[260px] h-[230px] block" />
        </div>
        <div className="sm:col-span-6 space-y-2 text-xs">
          <div className="p-3 rounded-xl bg-[var(--card)] border border-[var(--card-border)] space-y-1">
            <div className="font-bold text-[var(--fg)]">লকড ঘর: {qName}</div>
            <div className="text-[var(--muted)]">{cur.c1}</div>
            <div className="text-[var(--muted)]">{cur.c2}</div>
            <div className="font-mono font-semibold text-[var(--primary)] pt-0.5">{cur.triple}</div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 font-mono">
            {ratios.map(([k, v, pos]) => (
              <div
                key={k}
                className="px-2.5 py-2 rounded-lg bg-[var(--card)] border border-[var(--card-border)] flex justify-between items-center"
              >
                <span className="text-[var(--muted)]">{k}</span>
                <span className={`font-bold ${pos ? 'text-[var(--success)]' : 'text-[var(--danger)]'}`}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
