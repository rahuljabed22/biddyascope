"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.8, dashed = false) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 4) return;
  const a = Math.atan2(dy, dx);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  if (dashed) ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
  const h = 9;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - h * Math.cos(a - 0.38), y2 - h * Math.sin(a - 0.38));
  ctx.lineTo(x2 - h * Math.cos(a + 0.38), y2 - h * Math.sin(a + 0.38));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function VectorAlgebraLawsSim({ isDark }) {
  const [law, setLaw] = useState('comm');
  const [mVal, setMVal] = useState(1.8);
  const canvasRef = useRef(null);

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = 210;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const fg = isDark ? '#f1f5f9' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#475569';
      const aCol = '#3b82f6';
      const bCol = '#f59e0b';
      const cCol = '#a855f7';
      const rCol = '#10b981';

      if (law === 'comm') {
        const O = { x: w * 0.20, y: h * 0.78 };
        const A = { x: w * 0.62, y: h * 0.78 };
        const C = { x: w * 0.36, y: h * 0.24 };
        const B = { x: w * 0.78, y: h * 0.24 };

        drawArrow(ctx, O.x, O.y, A.x, A.y, aCol, 3);
        drawArrow(ctx, A.x, A.y, B.x, B.y, bCol, 3);
        drawArrow(ctx, O.x, O.y, C.x, C.y, bCol, 2.5, true);
        drawArrow(ctx, C.x, C.y, B.x, B.y, aCol, 2.5, true);
        drawArrow(ctx, O.x, O.y, B.x, B.y, rCol, 3.6);

        ctx.font = 'bold 12px sans-serif';
        ctx.fillStyle = fg;
        ctx.textAlign = 'right'; ctx.fillText('O', O.x - 8, O.y + 10);
        ctx.textAlign = 'left'; ctx.fillText('A', A.x + 8, A.y + 10);
        ctx.textAlign = 'right'; ctx.fillText('C', C.x - 8, C.y - 4);
        ctx.textAlign = 'left'; ctx.fillText('B', B.x + 8, B.y - 4);

        ctx.fillStyle = aCol; ctx.textAlign = 'center';
        ctx.fillText('P⃗', (O.x + A.x) / 2, O.y + 18);
        ctx.fillText('P⃗', (C.x + B.x) / 2, C.y - 8);
        ctx.fillStyle = bCol;
        ctx.fillText('Q⃗', (A.x + B.x) / 2 + 16, (A.y + B.y) / 2);
        ctx.fillText('Q⃗', (O.x + C.x) / 2 - 16, (O.y + C.y) / 2);
        ctx.fillStyle = rCol;
        ctx.fillText('R⃗ = P⃗+Q⃗ = Q⃗+P⃗', (O.x + B.x) / 2, (O.y + B.y) / 2 - 10);
      } else if (law === 'assoc') {
        const O = { x: w * 0.14, y: h * 0.78 };
        const P = { x: w * 0.28, y: h * 0.24 };
        const Q = { x: w * 0.64, y: h * 0.24 };
        const R = { x: w * 0.86, y: h * 0.78 };

        drawArrow(ctx, O.x, O.y, P.x, P.y, aCol, 3);
        drawArrow(ctx, P.x, P.y, Q.x, Q.y, bCol, 3);
        drawArrow(ctx, Q.x, Q.y, R.x, R.y, cCol, 3);
        drawArrow(ctx, O.x, O.y, Q.x, Q.y, muted, 1.8, true);
        drawArrow(ctx, P.x, P.y, R.x, R.y, muted, 1.8, true);
        drawArrow(ctx, O.x, O.y, R.x, R.y, rCol, 3.6);

        ctx.font = 'bold 12px sans-serif';
        ctx.fillStyle = fg;
        ctx.textAlign = 'right'; ctx.fillText('O', O.x - 7, O.y + 10);
        ctx.textAlign = 'right'; ctx.fillText('P', P.x - 7, P.y - 4);
        ctx.textAlign = 'left'; ctx.fillText('Q', Q.x + 7, Q.y - 4);
        ctx.textAlign = 'left'; ctx.fillText('R', R.x + 7, R.y + 10);

        ctx.fillStyle = aCol; ctx.textAlign = 'right'; ctx.fillText('A⃗', (O.x + P.x) / 2 - 8, (O.y + P.y) / 2);
        ctx.fillStyle = bCol; ctx.textAlign = 'center'; ctx.fillText('B⃗', (P.x + Q.x) / 2, P.y - 10);
        ctx.fillStyle = cCol; ctx.textAlign = 'left'; ctx.fillText('C⃗', (Q.x + R.x) / 2 + 8, (Q.y + R.y) / 2);
        ctx.fillStyle = rCol; ctx.textAlign = 'center'; ctx.fillText('D⃗ = (A⃗+B⃗)+C⃗ = A⃗+(B⃗+C⃗)', (O.x + R.x) / 2, R.y + 20);
      } else {
        const baseA = Math.min(w * 0.24, 105);
        const baseB = 54;
        const O = { x: w * 0.16, y: h * 0.80 };
        const P = { x: O.x + baseA, y: O.y };
        const Q = { x: P.x, y: P.y - baseB };
        const R = { x: O.x + baseA * mVal, y: O.y };
        const S = { x: R.x, y: R.y - baseB * mVal };

        drawArrow(ctx, O.x, O.y, R.x, R.y, aCol, 2.4, true);
        drawArrow(ctx, R.x, R.y, S.x, S.y, bCol, 2.8);
        drawArrow(ctx, O.x, O.y, S.x, S.y, rCol, 3.2);
        drawArrow(ctx, O.x, O.y, P.x, P.y, aCol, 3.4);
        drawArrow(ctx, P.x, P.y, Q.x, Q.y, bCol, 3.0);

        ctx.font = 'bold 12px sans-serif';
        ctx.fillStyle = fg;
        ctx.textAlign = 'right'; ctx.fillText('O', O.x - 8, O.y + 10);
        ctx.textAlign = 'center'; ctx.fillText('P', P.x, P.y + 16);
        ctx.textAlign = 'right'; ctx.fillText('Q', Q.x - 6, Q.y - 6);
        ctx.textAlign = 'center'; ctx.fillText('R', R.x, R.y + 16);
        ctx.textAlign = 'left'; ctx.fillText('S', S.x + 8, S.y);

        ctx.fillStyle = aCol; ctx.textAlign = 'center';
        ctx.fillText('A⃗', (O.x + P.x) / 2, O.y + 18);
        ctx.fillText(`${mVal.toFixed(1)}A⃗`, (O.x + R.x) / 2 + 22, O.y + 32);
        ctx.fillStyle = bCol; ctx.textAlign = 'left';
        ctx.fillText('B⃗', P.x + 6, (P.y + Q.y) / 2);
        ctx.fillText(`${mVal.toFixed(1)}B⃗`, R.x + 6, (R.y + S.y) / 2);
        ctx.fillStyle = rCol; ctx.textAlign = 'right';
        ctx.fillText(`${mVal.toFixed(1)}(A⃗+B⃗)`, (O.x + S.x) / 2 - 10, (O.y + S.y) / 2 - 8);
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [law, mVal, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'comm', lbl: '১. বিনিময় সূত্র' },
            { id: 'assoc', lbl: '২. সংযোগ সূত্র' },
            { id: 'dist', lbl: '৩. বণ্টন সূত্র' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setLaw(b.id)}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
                law === b.id
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {b.lbl}
            </button>
          ))}
        </div>
        {law === 'dist' && (
          <label className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
            <span>স্কেলার m:</span>
            <input
              type="range"
              min="1.3"
              max="2.2"
              step="0.1"
              value={mVal}
              onChange={(e) => setMVal(Number(e.target.value))}
              className="w-20 accent-[var(--primary)] cursor-pointer"
            />
            <span className="font-mono font-bold text-[var(--fg)]">{mVal.toFixed(1)}</span>
          </label>
        )}
      </div>

      <canvas ref={canvasRef} className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)]" style={{ height: 210 }} />

      <p className="text-xs text-[var(--muted)]">
        {law === 'comm'
          ? 'নিচের পথ (ΔOAB: P⃗ + Q⃗) এবং ওপরের পথ (ΔOCB: Q⃗ + P⃗) — দুটোই একই কর্ণ OB⃗ = R⃗ দেয়!'
          : law === 'assoc'
          ? 'আগে (A⃗+B⃗) করে C⃗ যোগ করো, অথবা আগে (B⃗+C⃗) করে A⃗-এর সাথে যোগ করো — লব্ধি সর্বদা OR⃗ = D⃗!'
          : 'ΔOPQ ও ΔORS সদৃশকোণী ত্রিভুজ হওয়ায় বাহুগুলো m গুণ হলে কর্ণও ঠিক m গুণ হয়: m(A⃗+B⃗) = mA⃗ + mB⃗!'}
      </p>
    </div>
  );
}
