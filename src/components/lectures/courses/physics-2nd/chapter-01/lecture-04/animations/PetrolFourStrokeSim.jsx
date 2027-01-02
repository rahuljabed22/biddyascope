"use client";

import React, { useEffect, useRef, useState } from 'react';

const STROKES = [
  {
    title: '১. গ্রহণ ঘাত (Intake)',
    desc: 'জ্বালানি ভালভ খোলে, পিস্টন নিচে নামে এবং পেট্রোল-বায়ুর মিশ্রণ সিলিন্ডারে প্রবেশ করে।',
    color: '#3b82f6',
  },
  {
    title: '২. সংকোচন ঘাত (Compression)',
    desc: 'উভয় ভালভ বন্ধ থাকে; পিস্টন ওপরে উঠে জ্বালানি মিশ্রণকে রুদ্ধতাপীয়ভাবে সংকুচিত ও উত্তপ্ত করে।',
    color: '#f59e0b',
  },
  {
    title: '৩. কার্যকর ঘাত (Power Stroke)',
    desc: 'স্পার্ক প্লাগে স্ফুলিঙ্গ ঘটে → বিস্ফোরণ → প্রচণ্ড চাপ (F = PA) পিস্টনকে নিচে ঠেলে যান্ত্রিক কাজ দেয়!',
    color: '#ef4444',
  },
  {
    title: '৪. নিঃসরণ ঘাত (Exhaust)',
    desc: 'নিঃসরণ ভালভ খোলে এবং পিস্টন ওপরে উঠে পোড়া ধোঁয়া বাইরে বের করে দেয়।',
    color: '#8b5cf6',
  },
];

export default function PetrolFourStrokeSim({ isDark }) {
  const canvasRef = useRef(null);
  const [locked, setLocked] = useState(-1);
  const [paused, setPaused] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const stateRef = useRef({ locked, paused, isDark });
  stateRef.current = { locked, paused, isDark };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let phase = 0;
    let lastIdx = -1;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(280, Math.floor(parent.clientWidth));
      const h = 215;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const { locked: lk, isDark: dark } = stateRef.current;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      const fg = dark ? '#f8fafc' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const card = dark ? '#1e293b' : '#f1f5f9';
      const border = dark ? '#334155' : '#cbd5e1';

      const strokeIdx = lk === -1 ? Math.floor(phase) % 4 : lk;
      if (strokeIdx !== lastIdx) {
        lastIdx = strokeIdx;
        setActiveIdx(strokeIdx);
      }
      const f = phase - Math.floor(phase);
      const meta = STROKES[strokeIdx];

      const angle = (strokeIdx % 2 === 0 ? 0 : Math.PI) + f * Math.PI;
      const crankR = 22;
      const cx = w < 440 ? Math.floor(w * 0.5) : Math.floor(w * 0.34);
      const crankY = h - 34;

      const cylW = 74;
      const cylX = cx - cylW / 2;
      const cylTop = 34;
      const cylBot = crankY - 40;

      const pistonNorm = (1 - Math.cos(angle)) / 2;
      const pistonY = cylTop + 20 + pistonNorm * 42;

      let chamberColor = 'rgba(59,130,246,0.22)';
      if (strokeIdx === 1) chamberColor = `rgba(245,158,11,${0.18 + f * 0.25})`;
      else if (strokeIdx === 2) chamberColor = `rgba(239,68,68,${0.42 - f * 0.2})`;
      else if (strokeIdx === 3) chamberColor = 'rgba(139,92,246,0.20)';

      ctx.fillStyle = chamberColor;
      ctx.fillRect(cylX + 3, cylTop + 3, cylW - 6, pistonY - cylTop - 3);

      ctx.strokeStyle = fg;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(cylX, cylBot);
      ctx.lineTo(cylX, cylTop);
      ctx.lineTo(cylX + cylW, cylTop);
      ctx.lineTo(cylX + cylW, cylBot);
      ctx.stroke();

      const intakeOpen = strokeIdx === 0;
      const exhaustOpen = strokeIdx === 3;
      const vLeftX = cylX + 18;
      const vRightX = cylX + cylW - 18;

      ctx.strokeStyle = intakeOpen ? '#3b82f6' : muted;
      ctx.lineWidth = 3;
      const inDrop = intakeOpen ? 8 : 0;
      ctx.beginPath();
      ctx.moveTo(vLeftX, cylTop - 16);
      ctx.lineTo(vLeftX, cylTop + 3 + inDrop);
      ctx.moveTo(vLeftX - 7, cylTop + 3 + inDrop);
      ctx.lineTo(vLeftX + 7, cylTop + 3 + inDrop);
      ctx.stroke();

      ctx.strokeStyle = exhaustOpen ? '#8b5cf6' : muted;
      const exDrop = exhaustOpen ? 8 : 0;
      ctx.beginPath();
      ctx.moveTo(vRightX, cylTop - 16);
      ctx.lineTo(vRightX, cylTop + 3 + exDrop);
      ctx.moveTo(vRightX - 7, cylTop + 3 + exDrop);
      ctx.lineTo(vRightX + 7, cylTop + 3 + exDrop);
      ctx.stroke();

      ctx.strokeStyle = fg;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cylTop - 18);
      ctx.lineTo(cx, cylTop + 6);
      ctx.stroke();

      if (strokeIdx === 2 && f < 0.35) {
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2.4;
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3 + f * 6;
          ctx.beginPath();
          ctx.moveTo(cx, cylTop + 10);
          ctx.lineTo(cx + Math.cos(a) * 14, cylTop + 10 + Math.sin(a) * 11);
          ctx.stroke();
        }
      }

      ctx.fillStyle = muted;
      ctx.fillRect(cylX + 4, pistonY, cylW - 8, 18);
      ctx.strokeStyle = fg;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(cylX + 4, pistonY, cylW - 8, 18);

      const pinX = cx + Math.sin(angle) * crankR;
      const pinY = crankY - Math.cos(angle) * crankR;

      ctx.beginPath();
      ctx.arc(cx, crankY, crankR + 4, 0, Math.PI * 2);
      ctx.strokeStyle = border;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.strokeStyle = fg;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, pistonY + 12);
      ctx.lineTo(pinX, pinY);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(pinX, pinY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = meta.color;
      ctx.fill();

      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillStyle = intakeOpen ? '#3b82f6' : muted;
      ctx.fillText('জ্বালানি', cylX - 10, cylTop + 6);

      ctx.textAlign = 'left';
      ctx.fillStyle = exhaustOpen ? '#8b5cf6' : muted;
      ctx.fillText('নিঃসরণ', cylX + cylW + 10, cylTop + 6);

      if (strokeIdx === 2) {
        ctx.fillStyle = '#ef4444';
        ctx.fillText('▼ F = PA', cylX + cylW + 10, pistonY + 10);
      }

      if (w >= 440) {
        const rx = Math.max(cx + cylW / 2 + 78, Math.floor(w * 0.54));
        ctx.textAlign = 'left';
        STROKES.forEach((st, idx) => {
          const y = 44 + idx * 40;
          const active = idx === strokeIdx;
          ctx.beginPath();
          ctx.roundRect(rx, y - 16, w - rx - 10, 30, 8);
          ctx.fillStyle = active ? st.color : card;
          ctx.globalAlpha = active ? (dark ? 0.28 : 0.16) : 1;
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.strokeStyle = active ? st.color : border;
          ctx.lineWidth = active ? 2 : 1;
          ctx.stroke();
          ctx.fillStyle = active ? st.color : muted;
          ctx.font = active ? 'bold 12px "Noto Sans Bengali", sans-serif' : '12px "Noto Sans Bengali", sans-serif';
          ctx.fillText(st.title, rx + 10, y + 3);
        });
      }
    };

    const loop = () => {
      if (!stateRef.current.paused) phase = (phase + 0.013) % 4;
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

  const meta = STROKES[locked === -1 ? activeIdx : locked];

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1">
          {[
            { s: -1, lbl: 'স্বয়ংক্রিয়' },
            { s: 0, lbl: '১. গ্রহণ' },
            { s: 1, lbl: '২. সংকোচন' },
            { s: 2, lbl: '৩. কার্যকর' },
            { s: 3, lbl: '৪. নিঃসরণ' },
          ].map((b) => (
            <button
              key={b.s}
              type="button"
              onClick={() => setLocked(b.s)}
              className={`min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                locked === b.s
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
                  : 'bg-[var(--surface)] border border-[var(--card-border)] text-[var(--muted)]'
              }`}
            >
              {b.lbl}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] cursor-pointer"
        >
          {paused ? 'চালু' : 'বিরতি'}
        </button>
      </div>

      <div className="w-full overflow-hidden rounded-lg bg-[var(--surface)] border border-[var(--card-border)]">
        <canvas ref={canvasRef} className="w-full block" />
      </div>

      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
        <strong className="text-[var(--fg)]">{meta.title}:</strong> {meta.desc}
      </p>
    </div>
  );
}
