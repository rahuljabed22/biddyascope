"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function CarnotEngineeringWhySim({ isDark }) {
  const canvasRef = useRef(null);
  const [good, setGood] = useState(false);
  const stateRef = useRef({ good, isDark });
  stateRef.current = { good, isDark };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let t = 0;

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
      const { good: isGood, isDark: dark } = stateRef.current;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      const fg = dark ? '#f8fafc' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const hot = '#ef4444';
      const cold = '#3b82f6';
      const ok = '#10b981';
      const insul = '#8b5cf6';
      const warn = '#f59e0b';

      const p = (t * 0.45) % 1;
      const cx = Math.floor(w * 0.40);
      const cylW = Math.min(92, Math.floor(w * 0.28));
      const cylH = 104;
      const baseH = 26;
      const baseY = h - baseH - 12;
      const cylY = baseY - cylH - 4;
      const cylX = cx - cylW / 2;

      if (!isGood) {
        // Direct slap onto cold 300K sink
        const temp = Math.round(600 - p * 300);
        const ratio = (temp - 300) / 300;
        const r = Math.round(59 + (239 - 59) * ratio);
        const g = Math.round(130 + (68 - 130) * ratio);
        const b = Math.round(246 + (68 - 246) * ratio);

        ctx.fillStyle = `rgba(${r},${g},${b},${dark ? 0.32 : 0.22})`;
        ctx.fillRect(cylX + 3, cylY + 34, cylW - 6, cylH - 36);

        ctx.strokeStyle = fg;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cylX, cylY);
        ctx.lineTo(cylX, cylY + cylH);
        ctx.lineTo(cylX + cylW, cylY + cylH);
        ctx.lineTo(cylX + cylW, cylY);
        ctx.stroke();

        // Piston frozen (no work!)
        ctx.fillStyle = muted;
        ctx.fillRect(cylX + 3, cylY + 26, cylW - 6, 8);

        // Cold sink directly beneath
        ctx.beginPath();
        ctx.roundRect(cylX - 18, baseY, cylW + 36, baseH, 7);
        ctx.fillStyle = dark ? 'rgba(59,130,246,0.28)' : 'rgba(59,130,246,0.16)';
        ctx.fill();
        ctx.strokeStyle = cold;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.fillStyle = cold;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('ঠাণ্ডা গ্রাহক N (300 K)', cx, baseY + 17);

        // Violent heat shock arrows leaking downward
        for (let k = -1; k <= 1; k++) {
          const ax = cx + k * 20;
          const ay = cylY + cylH - 8 + ((t * 40 + k * 9) % 18);
          ctx.fillStyle = hot;
          ctx.beginPath();
          ctx.arc(ax, ay, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = fg;
        ctx.font = 'bold 15px monospace';
        ctx.fillText(`${temp} K`, cx, cylY + 72);

        // Right summary
        const rx = cx + cylW / 2 + 24;
        ctx.textAlign = 'left';
        ctx.fillStyle = hot;
        ctx.font = 'bold 13px "Noto Sans Bengali", sans-serif';
        ctx.fillText('তাপীয় শক (অপ্রত্যাবর্তী)!', rx, 56);
        ctx.fillStyle = muted;
        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('600 K → সরাসরি 300 K', rx, 80);
        ctx.fillText('পিস্টন নড়ে না → কাজ = 0 J', rx, 102);
        ctx.fillText('তাপ ঝরে অপচয় হয় ✗', rx, 124);
      } else {
        // Carnot's insulating stand S -> adiabatic expansion cools gas from 600K to 300K while doing work W2!
        const temp = Math.round(600 - p * 300);
        const ratio = (temp - 300) / 300;
        const r = Math.round(59 + (239 - 59) * ratio);
        const g = Math.round(130 + (68 - 130) * ratio);
        const b = Math.round(246 + (68 - 246) * ratio);

        const pistonY = cylY + 46 - p * 30;
        ctx.fillStyle = `rgba(${r},${g},${b},${dark ? 0.32 : 0.22})`;
        ctx.fillRect(cylX + 3, pistonY + 8, cylW - 6, cylY + cylH - (pistonY + 8));

        ctx.strokeStyle = fg;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cylX, cylY);
        ctx.lineTo(cylX, cylY + cylH);
        ctx.lineTo(cylX + cylW, cylY + cylH);
        ctx.lineTo(cylX + cylW, cylY);
        ctx.stroke();

        ctx.fillStyle = muted;
        ctx.fillRect(cylX + 3, pistonY, cylW - 6, 8);
        // Upward work arrow
        ctx.strokeStyle = ok;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx, pistonY - 2);
        ctx.lineTo(cx, pistonY - 20);
        ctx.stroke();
        ctx.fillStyle = ok;
        ctx.beginPath();
        ctx.moveTo(cx, pistonY - 24);
        ctx.lineTo(cx - 5, pistonY - 15);
        ctx.lineTo(cx + 5, pistonY - 15);
        ctx.closePath();
        ctx.fill();

        // Insulating stand S
        ctx.beginPath();
        ctx.roundRect(cylX - 18, baseY, cylW + 36, baseH, 7);
        ctx.fillStyle = dark ? 'rgba(139,92,246,0.28)' : 'rgba(139,92,246,0.16)';
        ctx.fill();
        ctx.strokeStyle = insul;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.fillStyle = insul;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('অন্তরক আসন S (dQ = 0)', cx, baseY + 17);

        ctx.fillStyle = fg;
        ctx.font = 'bold 15px monospace';
        ctx.fillText(`${temp} K`, cx, cylY + 78);

        const rx = cx + cylW / 2 + 24;
        ctx.textAlign = 'left';
        ctx.fillStyle = ok;
        ctx.font = 'bold 13px "Noto Sans Bengali", sans-serif';
        ctx.fillText('কার্নোর রুদ্ধতাপীয় সেতু ✓', rx, 56);
        ctx.fillStyle = muted;
        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('প্রসারণ কাজ W₂ করতে করতে', rx, 80);
        ctx.fillText('নিজেই 600 K → 300 K নামে!', rx, 102);
        ctx.fillStyle = warn;
        ctx.fillText('তাপীয় শক = 0 (সর্বোচ্চ কাজ)', rx, 124);
      }
    };

    const loop = () => {
      t += 0.015;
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
        <button
          type="button"
          onClick={() => setGood(false)}
          className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            !good
              ? 'bg-[var(--danger)] text-white'
              : 'bg-[var(--surface)] border border-[var(--card-border)] text-[var(--muted)]'
          }`}
        >
          ✗ সরাসরি ঠাণ্ডা ব্লকে ফেলা (তাপীয় শক)
        </button>
        <button
          type="button"
          onClick={() => setGood(true)}
          className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            good
              ? 'bg-[var(--success)] text-white'
              : 'bg-[var(--surface)] border border-[var(--card-border)] text-[var(--muted)]'
          }`}
        >
          ✓ কার্নোর বুদ্ধি: অন্তরক সেতু (রুদ্ধতাপীয়)
        </button>
      </div>

      <div className="w-full overflow-hidden rounded-lg bg-[var(--surface)] border border-[var(--card-border)]">
        <canvas ref={canvasRef} className="w-full block" />
      </div>

      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
        {!good
          ? '600 K গরম সিলিন্ডার সরাসরি 300 K বরফে বসালে কোনো কাজ না করেই তাপ ঝড়ের বেগে ঝরে পড়ে (জলপ্রপাত টারবাইন না ঘুরিয়ে পড়ার মতো অপচয়!)।'
          : 'অন্তরক আসন S-এ বসিয়ে প্রসারিত করলে গ্যাস নিজের শক্তি দিয়ে কাজ (W₂) করতে করতে ঠিক 300 K-এ নেমে আসে—তারপর গ্রাহকে ছোঁয়ালে কোনো তাপীয় শক হয় না!'}
      </p>
    </div>
  );
}
