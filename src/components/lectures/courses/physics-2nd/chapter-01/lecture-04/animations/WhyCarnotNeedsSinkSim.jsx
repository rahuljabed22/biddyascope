"use client";

import React, { useEffect, useRef, useState } from 'react';

const MODES = [
  {
    label: '১. একবার প্রসারণ (A→B)',
    msg: '১০০% কাজ — কিন্তু একবারই! উৎস থেকে 1000 J নিয়ে পিস্টন ঠেলে 1000 J কাজ মিলল (dQ = dW)। কিন্তু পিস্টন দেয়ালে ঠেকে গেছে—আর নড়বে না! ইঞ্জিন থেমে গেছে।',
  },
  {
    label: '২. একই T₁-এ ফেরা (A→B→A)',
    msg: 'নিট লাভ ০ J! পিস্টনকে আগের জায়গায় ফেরাতে একই গরম তাপমাত্রায় (T₁) চাপলে ঠিক সেই 1000 J কাজই উল্টো খরচ হয়ে যায় (+1000 − 1000 = 0 J)।',
  },
  {
    label: '৩. ঠাণ্ডা গ্রাহকসহ চক্র (কার্নো)',
    msg: 'নিট লাভ +400 J! ফেরার আগে গ্যাসকে ঠাণ্ডা গ্রাহকে (T₂) ছুঁইয়ে চাপ কমিয়ে নিলে ফেরত আনতে খরচ হয় মাত্র 600 J (যা Q₂ হিসেবে বর্জন হয়)। তাই প্রতি চক্রে পকেটে থাকে +400 J!',
  },
];

export default function WhyCarnotNeedsSinkSim({ isDark }) {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState(0);
  const stateRef = useRef({ mode, isDark });
  stateRef.current = { mode, isDark };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let anim = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(280, Math.floor(parent.clientWidth));
      const h = w < 420 ? 225 : 210;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const { mode: m, isDark: dark } = stateRef.current;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      const fg = dark ? '#f8fafc' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const card = dark ? '#1e293b' : '#f1f5f9';
      const border = dark ? '#334155' : '#cbd5e1';
      const hot = '#ef4444';
      const cold = '#3b82f6';
      const work = '#10b981';

      // Left: Piston cylinder, Right: P-V graph
      const splitX = Math.floor(w * 0.42);
      const cylW = Math.min(92, splitX - 28);
      const cylH = h - 54;
      const cylX = Math.floor((splitX - cylW) / 2);
      const cylY = 26;

      let frac = 0;
      let tempHot = true;
      if (m === 0) {
        frac = Math.min(1, (anim % 2.4) / 1.4);
      } else if (m === 1) {
        const u = anim % 2;
        frac = u <= 1 ? u : 2 - u;
      } else {
        const u = anim % 4;
        if (u < 1) { frac = u * 0.7; tempHot = true; }
        else if (u < 2) { frac = 0.7 + (u - 1) * 0.3; tempHot = (u - 1) < 0.5; }
        else if (u < 3) { frac = 1 - (u - 2) * 0.7; tempHot = false; }
        else { frac = 0.3 * (1 - (u - 3)); tempHot = (u - 3) > 0.5; }
      }

      const gasH = cylH * (0.28 + frac * 0.56);
      const pistonY = cylY + cylH - gasH;

      ctx.fillStyle = tempHot
        ? (dark ? 'rgba(239,68,68,0.28)' : 'rgba(239,68,68,0.16)')
        : (dark ? 'rgba(59,130,246,0.28)' : 'rgba(59,130,246,0.16)');
      ctx.fillRect(cylX + 3, pistonY + 8, cylW - 6, cylY + cylH - (pistonY + 8));

      ctx.strokeStyle = fg;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cylX, cylY);
      ctx.lineTo(cylX, cylY + cylH);
      ctx.lineTo(cylX + cylW, cylY + cylH);
      ctx.lineTo(cylX + cylW, cylY);
      ctx.stroke();

      // Ceiling stopper in mode 0
      if (m === 0) {
        ctx.strokeStyle = hot;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cylX - 6, cylY + 14);
        ctx.lineTo(cylX + 8, cylY + 14);
        ctx.moveTo(cylX + cylW - 8, cylY + 14);
        ctx.lineTo(cylX + cylW + 6, cylY + 14);
        ctx.stroke();
      }

      ctx.fillStyle = muted;
      ctx.fillRect(cylX + 3, pistonY, cylW - 6, 9);
      ctx.fillRect(cylX + cylW / 2 - 2.5, cylY - 12, 5, Math.max(8, pistonY - (cylY - 12)));

      ctx.textAlign = 'center';
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = tempHot ? hot : cold;
      ctx.fillText(tempHot ? 'গরম (T₁) — চাপ বেশি' : 'ঠাণ্ডা (T₂) — চাপ কম', cylX + cylW / 2, h - 8);

      // Right: P-V Graph
      const gx = splitX + 24;
      const gy = 18;
      const gw = w - gx - 14;
      const gh = h - 46;
      const toX = (V) => gx + V * gw;
      const toY = (P) => gy + (1 - P) * gh;

      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      ctx.fillStyle = fg;
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('P', gx - 11, gy + 10);
      ctx.fillText('V', gx + gw - 4, gy + gh + 16);

      const curveHot = (f) => {
        const V = 0.16 + f * 0.68;
        return { V, P: Math.min(0.92, 0.145 / V) };
      };
      const curveCold = (f) => {
        const V = 0.16 + f * 0.68;
        return { V, P: Math.min(0.65, 0.085 / V) };
      };

      if (m === 0 || m === 1) {
        // Fill area under A->B
        ctx.beginPath();
        const p0 = curveHot(0);
        ctx.moveTo(toX(p0.V), toY(0));
        for (let i = 0; i <= 30; i++) {
          const pt = curveHot(i / 30);
          ctx.lineTo(toX(pt.V), toY(pt.P));
        }
        const p1 = curveHot(1);
        ctx.lineTo(toX(p1.V), toY(0));
        ctx.closePath();
        ctx.fillStyle = m === 0 ? 'rgba(16,185,129,0.16)' : 'rgba(239,68,68,0.14)';
        ctx.fill();

        // Curve A->B
        ctx.beginPath();
        for (let i = 0; i <= 30; i++) {
          const pt = curveHot(i / 30);
          if (i === 0) ctx.moveTo(toX(pt.V), toY(pt.P));
          else ctx.lineTo(toX(pt.V), toY(pt.P));
        }
        ctx.strokeStyle = hot;
        ctx.lineWidth = 3;
        ctx.stroke();

        const cur = curveHot(frac);
        ctx.beginPath();
        ctx.arc(toX(cur.V), toY(cur.P), 5.5, 0, Math.PI * 2);
        ctx.fillStyle = hot;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = m === 0 ? work : hot;
        ctx.fillText(m === 0 ? 'W = +1000 J (একবারই!)' : 'নিট কাজ = +1000 − 1000 = 0 J', gx + gw * 0.55, gy + gh * 0.72);
      } else {
        // Carnot-like loop between hot & cold curves
        ctx.beginPath();
        for (let i = 0; i <= 20; i++) {
          const pt = curveHot((i / 20) * 0.72);
          if (i === 0) ctx.moveTo(toX(pt.V), toY(pt.P));
          else ctx.lineTo(toX(pt.V), toY(pt.P));
        }
        const pB = curveHot(0.72);
        const pC = curveCold(1.0);
        ctx.lineTo(toX(pC.V), toY(pC.P));
        for (let i = 20; i >= 0; i--) {
          const pt = curveCold(0.28 + (i / 20) * 0.72);
          ctx.lineTo(toX(pt.V), toY(pt.P));
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(16,185,129,0.22)';
        ctx.fill();
        ctx.strokeStyle = work;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Highlight top hot & bottom cold edges
        ctx.beginPath();
        for (let i = 0; i <= 20; i++) {
          const pt = curveHot((i / 20) * 0.72);
          if (i === 0) ctx.moveTo(toX(pt.V), toY(pt.P));
          else ctx.lineTo(toX(pt.V), toY(pt.P));
        }
        ctx.strokeStyle = hot;
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.beginPath();
        for (let i = 0; i <= 20; i++) {
          const pt = curveCold(0.28 + (i / 20) * 0.72);
          if (i === 0) ctx.moveTo(toX(pt.V), toY(pt.P));
          else ctx.lineTo(toX(pt.V), toY(pt.P));
        }
        ctx.strokeStyle = cold;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Moving dot
        const u = anim % 4;
        let cur;
        if (u < 1) cur = curveHot(u * 0.72);
        else if (u < 2) {
          const f2 = u - 1;
          cur = { V: pB.V + (pC.V - pB.V) * f2, P: pB.P + (pC.P - pB.P) * f2 };
        } else if (u < 3) cur = curveCold(1 - (u - 2) * 0.72);
        else {
          const f4 = u - 3;
          const pD = curveCold(0.28);
          const pA = curveHot(0);
          cur = { V: pD.V + (pA.V - pD.V) * f4, P: pD.P + (pA.P - pD.P) * f4 };
        }
        ctx.beginPath();
        ctx.arc(toX(cur.V), toY(cur.P), 5.5, 0, Math.PI * 2);
        ctx.fillStyle = work;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = work;
        ctx.fillText('নিট লাভ W = +400 J', gx + gw * 0.54, gy + gh * 0.52);
      }

      // Clean border around graph
      ctx.strokeStyle = border;
      ctx.lineWidth = 0.5;
    };

    const loop = () => {
      anim += 0.014;
      draw();
      rafId = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap gap-1.5 pb-2.5 border-b border-[var(--card-border)]">
        {MODES.map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setMode(idx)}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              mode === idx
                ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'bg-[var(--surface)] border border-[var(--card-border)] text-[var(--muted)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="w-full overflow-hidden rounded-lg bg-[var(--surface)] border border-[var(--card-border)]">
        <canvas ref={canvasRef} className="w-full block" />
      </div>

      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">{MODES[mode].msg}</p>
    </div>
  );
}
