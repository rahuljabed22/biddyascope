"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function HeatEngineEfficiencySim({ isDark }) {
  const canvasRef = useRef(null);
  const [T1, setT1] = useState(600);
  const [T2, setT2] = useState(300);
  const [showCompare, setShowCompare] = useState(false);

  const stateRef = useRef({ T1, T2, showCompare, isDark });
  stateRef.current = { T1, T2, showCompare, isDark };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let animT = 0;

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
      const { T1: t1, T2: t2, showCompare: cmp, isDark: dark } = stateRef.current;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      const fg = dark ? '#f8fafc' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const card = dark ? '#1e293b' : '#f1f5f9';
      const border = dark ? '#334155' : '#cbd5e1';
      const primary = dark ? '#3b82f6' : '#2563eb';
      const hot = '#ef4444';
      const cold = '#3b82f6';
      const work = '#10b981';
      const warn = '#f59e0b';

      const safeT2 = Math.min(t2, t1 - 20);
      const eta = 1 - safeT2 / t1;
      const Q1 = 1000;
      const W = Math.round(Q1 * eta);
      const Q2 = Q1 - W;

      const leftW = Math.floor(w * 0.52);
      const cx = Math.floor(leftW * 0.42);
      const boxW = Math.min(132, leftW - 18);
      const boxH = 32;
      const srcY = 10;
      const sinkY = h - boxH - 10;
      const engCy = Math.floor(h / 2);
      const engR = 22;

      ctx.beginPath();
      ctx.roundRect(cx - boxW / 2, srcY, boxW, boxH, 8);
      ctx.fillStyle = dark ? 'rgba(239,68,68,0.22)' : 'rgba(239,68,68,0.14)';
      ctx.fill();
      ctx.strokeStyle = hot;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = fg;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText(`উৎস T₁=${t1}K`, cx, srcY + 20);

      ctx.beginPath();
      ctx.roundRect(cx - boxW / 2, sinkY, boxW, boxH, 8);
      ctx.fillStyle = dark ? 'rgba(59,130,246,0.22)' : 'rgba(59,130,246,0.14)';
      ctx.fill();
      ctx.strokeStyle = cold;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = fg;
      ctx.fillText(`গ্রাহক T₂=${safeT2}K`, cx, sinkY + 20);

      ctx.strokeStyle = hot;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(cx, srcY + boxH);
      ctx.lineTo(cx, engCy - engR);
      ctx.stroke();

      ctx.strokeStyle = cold;
      ctx.lineWidth = Math.max(3, (1 - eta) * 10);
      ctx.beginPath();
      ctx.moveTo(cx, engCy + engR);
      ctx.lineTo(cx, sinkY);
      ctx.stroke();

      const wPipeEnd = cx + engR + Math.max(30, leftW - (cx + engR) - 14);
      ctx.strokeStyle = work;
      ctx.lineWidth = Math.max(3, eta * 10);
      ctx.beginPath();
      ctx.moveTo(cx + engR, engCy);
      ctx.lineTo(wPipeEnd, engCy);
      ctx.stroke();

      for (let i = 0; i < 4; i++) {
        const p = (animT * 0.9 + i / 4) % 1;
        ctx.beginPath();
        ctx.arc(cx, srcY + boxH + p * (engCy - engR - srcY - boxH), 2.8, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, engCy + engR + p * (sinkY - engCy - engR), 2.6, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx + engR + p * (wPipeEnd - cx - engR), engCy, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(cx, engCy, engR, 0, Math.PI * 2);
      ctx.fillStyle = card;
      ctx.fill();
      ctx.strokeStyle = primary;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      const ang = animT * (1.2 + eta * 4);
      ctx.strokeStyle = primary;
      ctx.lineWidth = 2;
      for (let k = 0; k < 4; k++) {
        const a = ang + (k * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 4, engCy + Math.sin(a) * 4);
        ctx.lineTo(cx + Math.cos(a) * (engR - 6), engCy + Math.sin(a) * (engR - 6));
        ctx.stroke();
      }

      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = hot;
      ctx.fillText(`Q₁=${Q1}`, cx + 8, (srcY + boxH + engCy - engR) / 2 + 4);
      ctx.fillStyle = cold;
      ctx.fillText(`Q₂=${Q2}`, cx + 8, (engCy + engR + sinkY) / 2 + 4);
      ctx.fillStyle = work;
      ctx.textAlign = 'center';
      ctx.fillText(`W=${W}`, (cx + engR + wPipeEnd) / 2, engCy - 10);

      const rx = leftW + 8;
      const rw = w - rx - 10;

      if (!cmp) {
        ctx.textAlign = 'left';
        ctx.fillStyle = fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('কর্মদক্ষতা (η)', rx, 32);

        ctx.font = 'bold 24px monospace';
        ctx.fillStyle = work;
        ctx.fillText(`${(eta * 100).toFixed(1)}%`, rx, 62);

        const barY = 76;
        ctx.beginPath();
        ctx.roundRect(rx, barY, rw, 18, 6);
        ctx.fillStyle = card;
        ctx.fill();
        ctx.strokeStyle = border;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.roundRect(rx, barY, Math.max(4, rw * eta), 18, 6);
        ctx.fillStyle = work;
        ctx.fill();

        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = muted;
        ctx.fillText(`কাজ: ${(eta * 100).toFixed(1)}%`, rx, barY + 38);
        ctx.fillText(`বর্জন: ${((1 - eta) * 100).toFixed(1)}%`, rx, barY + 56);
        ctx.fillStyle = fg;
        ctx.fillText(`ΔT = ${t1 - safeT2} K`, rx, barY + 78);
        ctx.fillStyle = muted;
        ctx.fillText('T₂ > 0 K ⇒ η < 100%', rx, barY + 98);
      } else {
        const dT = Math.min(100, safeT2 - 20);
        const etaBase = (1 - safeT2 / t1) * 100;
        const etaSrc = (1 - safeT2 / (t1 + dT)) * 100;
        const etaSnk = (1 - (safeT2 - dT) / t1) * 100;

        ctx.textAlign = 'left';
        ctx.fillStyle = fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText(`ΔT = ${dT} K বদলালে:`, rx, 24);

        [
          { label: 'বর্তমান', val: etaBase, col: muted },
          { label: `উৎস +${dT} K`, val: etaSrc, col: warn },
          { label: `গ্রাহক −${dT} K ✓`, val: etaSnk, col: work },
        ].forEach((b, i) => {
          const y = 44 + i * 54;
          ctx.fillStyle = fg;
          ctx.font = '12px "Noto Sans Bengali", sans-serif';
          ctx.fillText(b.label, rx, y);

          ctx.beginPath();
          ctx.roundRect(rx, y + 6, rw, 15, 5);
          ctx.fillStyle = card;
          ctx.fill();
          ctx.beginPath();
          ctx.roundRect(rx, y + 6, Math.max(4, (rw * b.val) / 100), 15, 5);
          ctx.fillStyle = b.col;
          ctx.fill();

          ctx.font = 'bold 12px monospace';
          ctx.fillStyle = b.col;
          ctx.fillText(`${b.val.toFixed(1)}%`, rx, y + 35);
        });
      }
    };

    const loop = () => {
      animT += 0.02;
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

  const safeT2 = Math.min(T2, T1 - 20);
  const dT = Math.min(100, safeT2 - 20);
  const etaSrc = (1 - safeT2 / (T1 + dT)) * 100;
  const etaSnk = (1 - (safeT2 - dT) / T1) * 100;

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <span className="text-xs font-bold text-[var(--fg)]">তাপীয় ইঞ্জিনের দক্ষতা ল্যাব</span>
        <button
          type="button"
          onClick={() => setShowCompare((v) => !v)}
          className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            showCompare
              ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
              : 'border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)]'
          }`}
        >
          +{dT} K উৎস বনাম −{dT} K গ্রাহক
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="space-y-1">
          <div className="flex justify-between">
            <span className="text-[var(--muted)]">তাপ উৎস (T₁)</span>
            <span className="font-mono font-bold">{T1} K</span>
          </div>
          <input
            type="range"
            min="350"
            max="1200"
            step="10"
            value={T1}
            onChange={(e) => {
              const v = +e.target.value;
              setT1(v);
              if (T2 >= v - 20) setT2(Math.max(100, v - 20));
            }}
          />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between">
            <span className="text-[var(--muted)]">তাপ গ্রাহক (T₂)</span>
            <span className="font-mono font-bold">{safeT2} K</span>
          </div>
          <input
            type="range"
            min="100"
            max={Math.max(120, T1 - 20)}
            step="10"
            value={safeT2}
            onChange={(e) => setT2(+e.target.value)}
          />
        </label>
      </div>

      <div className="w-full overflow-hidden rounded-lg bg-[var(--surface)] border border-[var(--card-border)]">
        <canvas ref={canvasRef} className="w-full block" />
      </div>

      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
        {showCompare ? (
          <>
            <strong>সিদ্ধান্ত:</strong> উৎস +{dT} K বাড়ালে দক্ষতা হয় <strong>{etaSrc.toFixed(1)}%</strong>, কিন্তু গ্রাহক −{dT} K কমালে দক্ষতা হয় <strong className="text-[var(--success)]">{etaSnk.toFixed(1)}%</strong>! কারণ গ্রাহক কমালে ভগ্নাংশের হর (T₁) ছোটই থাকে।
          </>
        ) : (
          <>
            উৎস {T1} K এবং গ্রাহক {safeT2} K হলে সর্বোচ্চ কার্নো দক্ষতা <strong>{((1 - safeT2 / T1) * 100).toFixed(1)}%</strong>।
          </>
        )}
      </p>
    </div>
  );
}
