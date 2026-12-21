"use client";

import React, { useEffect, useRef, useState } from 'react';

function gcd(x, y) {
  let a = Math.abs(Math.round(x));
  let b = Math.abs(Math.round(y));
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

export default function TrisectionSim({ isDark }) {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState('tri');
  const [a, setA] = useState(12);
  const [b, setB] = useState(4);

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const maxX = Math.max(16, a + 2);
      const maxY = Math.max(11, b + 2);
      const padL = 34;
      const padB = 28;
      const padT = 18;
      const padR = 20;
      const toX = (x) => padL + (x / maxX) * (w - padL - padR);
      const toY = (y) => (h - padB) - (y / maxY) * (h - padT - padB);

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        success: isDark ? '#34d399' : '#059669',
        warning: isDark ? '#fbbf24' : '#d97706',
        danger: isDark ? '#f87171' : '#dc2626',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= maxX; gx += 2) {
        ctx.beginPath(); ctx.moveTo(toX(gx), padT); ctx.lineTo(toX(gx), h - padB); ctx.stroke();
      }
      for (let gy = 0; gy <= maxY; gy += 2) {
        ctx.beginPath(); ctx.moveTo(padL, toY(gy)); ctx.lineTo(w - padR, toY(gy)); ctx.stroke();
      }

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(14, toY(0)); ctx.lineTo(w - 10, toY(0)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(toX(0), h - 12); ctx.lineTo(toX(0), 10); ctx.stroke();

      ctx.fillStyle = pal.muted;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 16, toY(0) - 5);
      ctx.fillText('Y', toX(0) + 6, 16);
      ctx.fillText('O', toX(0) - 14, toY(0) + 14);

      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(toX(a), toY(0)); ctx.lineTo(toX(0), toY(b)); ctx.stroke();

      ctx.fillStyle = pal.primary;
      ctx.beginPath(); ctx.arc(toX(a), toY(0), 4.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.success;
      ctx.beginPath(); ctx.arc(toX(0), toY(b), 4.8, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = pal.fg;
      ctx.fillText(`A(${a},0)`, Math.min(w - 48, toX(a) - 16), toY(0) + 16);
      ctx.fillText(`B(0,${b})`, toX(0) + 6, Math.max(14, toY(b) - 5));

      if (mode === 'tri') {
        const px = (2 * a) / 3;
        const py = b / 3;
        const qx = a / 3;
        const qy = (2 * b) / 3;

        ctx.strokeStyle = pal.warning;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 3]);
        ctx.beginPath(); ctx.moveTo(toX(0), toY(0)); ctx.lineTo(toX(px * 1.25), toY(py * 1.25)); ctx.stroke();

        ctx.strokeStyle = pal.danger;
        ctx.beginPath(); ctx.moveTo(toX(0), toY(0)); ctx.lineTo(toX(qx * 1.35), toY(qy * 1.35)); ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = pal.warning;
        ctx.beginPath(); ctx.arc(toX(px), toY(py), 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillText('P(1:2)', toX(px) + 6, toY(py) - 4);

        ctx.fillStyle = pal.danger;
        ctx.beginPath(); ctx.arc(toX(qx), toY(qy), 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillText('Q(2:1)', toX(qx) + 6, toY(qy) - 5);
      } else {
        const rx = (3 * a) / 5;
        const ry = (2 * b) / 5;
        ctx.fillStyle = pal.warning;
        ctx.beginPath(); ctx.arc(toX(rx), toY(ry), 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillText(`R(${rx.toFixed(1)}, ${ry.toFixed(1)})`, Math.min(w - 88, toX(rx) + 7), toY(ry) - 6);
        ctx.fillStyle = pal.danger;
        ctx.fillText('2 ভাগ', toX((a + rx) / 2) + 4, toY(ry / 2) - 4);
        ctx.fillStyle = pal.success;
        ctx.fillText('3 ভাগ', toX(rx / 2) + 4, toY((b + ry) / 2) - 4);
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [mode, a, b, isDark]);

  const g1 = gcd(b, 2 * a);
  const g2 = gcd(2 * b, a);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ খণ্ডিত অংশের সমত্রিখণ্ডন ও বিভক্তকরণ</div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => { setMode('tri'); setA(12); setB(4); }}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === 'tri'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            সমত্রিখণ্ডন (x+3y=12)
          </button>
          <button
            type="button"
            onClick={() => { setMode('ratio'); setA(10); setB(5); }}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === 'ratio'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            অনুপাত ২:৩ (6, 2)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-7 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 230, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-2">
            <div>
              <div className="flex justify-between mb-0.5">
                <span className="text-[var(--muted)]">x-অক্ষের খণ্ডিতাংশ a</span>
                <span className="font-mono font-bold text-[var(--primary)]">{a}</span>
              </div>
              <input type="range" min="3" max="15" step="1" value={a} onChange={(e) => setA(parseInt(e.target.value, 10))} />
            </div>
            <div>
              <div className="flex justify-between mb-0.5">
                <span className="text-[var(--muted)]">y-অক্ষের খণ্ডিতাংশ b</span>
                <span className="font-mono font-bold text-[var(--success)]">{b}</span>
              </div>
              <input type="range" min="2" max="12" step="1" value={b} onChange={(e) => setB(parseInt(e.target.value, 10))} />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3 space-y-1 font-mono">
            {mode === 'tri' ? (
              <>
                <div>রেখা: x/{a} + y/{b} = 1</div>
                <div className="text-[var(--warning)] font-bold">P = ({((2 * a) / 3).toFixed(1)}, {(b / 3).toFixed(2)})</div>
                <div className="text-[var(--warning)]">OP: {b / g1}x − {(2 * a) / g1}y = 0</div>
                <div className="text-[var(--danger)] font-bold">Q = ({(a / 3).toFixed(1)}, {((2 * b) / 3).toFixed(2)})</div>
                <div className="text-[var(--danger)]">OQ: {(2 * b) / g2}x − {a / g2}y = 0</div>
              </>
            ) : (
              <>
                <div>AB-কে ২ : ৩ অনুপাতে বিভক্তকারী বিন্দু:</div>
                <div className="text-[var(--warning)] font-bold">
                  R = ({((3 * a) / 5).toFixed(1)}, {((2 * b) / 5).toFixed(1)})
                </div>
                <div className="pt-1 border-t border-[var(--card-border)]">সমীকরণ: x/{a} + y/{b} = 1</div>
                <div className="font-sans text-[11px] text-[var(--muted)]">a = 10, b = 5 হলেই R = (6, 2) এবং x + 2y = 10।</div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
