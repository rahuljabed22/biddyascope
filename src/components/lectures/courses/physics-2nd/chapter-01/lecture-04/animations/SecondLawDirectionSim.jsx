"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function SecondLawDirectionSim({ isDark }) {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState('clausius'); // 'clausius' | 'kelvin'
  const [T1, setT1] = useState(500);
  const [T2, setT2] = useState(300);
  const [tryReverse, setTryReverse] = useState(false);
  const [sinkT, setSinkT] = useState(300);
  const [blockSink, setBlockSink] = useState(false);

  const stateRef = useRef({ mode, T1, T2, tryReverse, sinkT, blockSink, isDark });
  stateRef.current = { mode, T1, T2, tryReverse, sinkT, blockSink, isDark };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let t = 0;
    const dots = Array.from({ length: 14 }, (_, i) => ({
      phase: i / 14,
      offset: ((i * 7) % 11 - 5) * 2.4,
    }));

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

    const tempColor = (temp, dark) => {
      const ratio = Math.max(0, Math.min(1, (temp - 250) / 350));
      const r = Math.round(59 + (239 - 59) * ratio);
      const g = Math.round(130 + (68 - 130) * ratio);
      const b = Math.round(246 + (68 - 246) * ratio);
      return {
        stroke: `rgb(${r},${g},${b})`,
        fill: `rgba(${r},${g},${b},${dark ? 0.24 : 0.14})`,
      };
    };

    const draw = () => {
      const st = stateRef.current;
      const dark = st.isDark;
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

      if (st.mode === 'clausius') {
        const pad = 12;
        const boxW = Math.min(126, Math.floor((w - pad * 2) * 0.30));
        const boxH = 126;
        const cy = Math.floor(h / 2) + 4;
        const bx1 = pad;
        const bx2 = w - pad - boxW;
        const by = cy - boxH / 2;

        const c1 = tempColor(st.T1, dark);
        const c2 = tempColor(st.T2, dark);
        const pipeX = bx1 + boxW;
        const pipeW = bx2 - pipeX;
        const pipeH = 42;
        const pipeY = cy - pipeH / 2;

        ctx.fillStyle = card;
        ctx.strokeStyle = border;
        ctx.lineWidth = 1.5;
        ctx.fillRect(pipeX, pipeY, pipeW, pipeH);
        ctx.strokeRect(pipeX, pipeY, pipeW, pipeH);

        ctx.beginPath();
        ctx.roundRect(bx1, by, boxW, boxH, 10);
        ctx.fillStyle = c1.fill;
        ctx.fill();
        ctx.strokeStyle = c1.stroke;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.roundRect(bx2, by, boxW, boxH, 10);
        ctx.fillStyle = c2.fill;
        ctx.fill();
        ctx.strokeStyle = c2.stroke;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('বস্তু ১', bx1 + boxW / 2, by + 28);
        ctx.fillText('বস্তু ২', bx2 + boxW / 2, by + 28);

        ctx.font = 'bold 16px monospace';
        ctx.fillStyle = c1.stroke;
        ctx.fillText(`${st.T1} K`, bx1 + boxW / 2, by + 64);
        ctx.fillStyle = c2.stroke;
        ctx.fillText(`${st.T2} K`, bx2 + boxW / 2, by + 64);

        ctx.font = '12px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = muted;
        ctx.fillText(st.T1 > st.T2 ? 'উষ্ণ বস্তু' : st.T1 < st.T2 ? 'শীতল বস্তু' : 'সমতাপীয়', bx1 + boxW / 2, by + 96);
        ctx.fillText(st.T2 > st.T1 ? 'উষ্ণ বস্তু' : st.T2 < st.T1 ? 'শীতল বস্তু' : 'সমতাপীয়', bx2 + boxW / 2, by + 96);

        const diff = st.T1 - st.T2;
        if (diff === 0) {
          ctx.fillStyle = muted;
          ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
          ctx.fillText('তাপীয় সমতা', pipeX + pipeW / 2, cy + 4);
        } else if (st.tryReverse) {
          const midX = pipeX + pipeW / 2;
          const revDir = diff > 0 ? -1 : 1;
          dots.slice(0, 6).forEach((d, idx) => {
            const p = (t * 0.6 + d.phase) % 1;
            const travel = p < 0.5 ? p * 2 : (1 - p) * 2;
            const startX = revDir === -1 ? bx2 - 6 : bx1 + boxW + 6;
            const x = startX + revDir * travel * Math.max(8, pipeW / 2 - 14);
            const y = cy + Math.sin(idx * 2 + t * 4) * 9;
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = hot;
            ctx.fill();
          });

          ctx.strokeStyle = hot;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(midX, pipeY - 10);
          ctx.lineTo(midX, pipeY + pipeH + 10);
          ctx.stroke();

          const bw = Math.min(116, Math.max(94, pipeW - 6));
          ctx.beginPath();
          ctx.roundRect(midX - bw / 2, pipeY - 36, bw, 22, 6);
          ctx.fillStyle = hot;
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 11px "Noto Sans Bengali", sans-serif';
          ctx.fillText('কাজ ছাড়া অসম্ভব!', midX, pipeY - 21);
        } else {
          const dir = diff > 0 ? 1 : -1;
          const speed = 0.25 + (Math.abs(diff) / 350) * 0.7;
          dots.forEach((d) => {
            const p = (t * speed + d.phase) % 1;
            const x = dir === 1 ? pipeX + 6 + p * (pipeW - 12) : bx2 - 6 - p * (pipeW - 12);
            const y = cy + d.offset;
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = warn;
            ctx.fill();
          });
          ctx.fillStyle = fg;
          ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
          ctx.fillText(dir === 1 ? 'স্বতঃস্ফূর্ত প্রবাহ ━━▶' : '◀━━ স্বতঃস্ফূর্ত প্রবাহ', pipeX + pipeW / 2, pipeY - 12);
        }
      } else {
        const srcT = 600;
        const eff = Math.max(0, 1 - st.sinkT / srcT);
        const cx = Math.floor(w * 0.34);
        const boxW = Math.min(156, Math.floor(w * 0.44));
        const boxH = 34;
        const srcY = 10;
        const engCy = Math.floor(h / 2);
        const engR = 22;
        const sinkY = h - boxH - 10;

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
        ctx.fillText(`উৎস (T₁ = ${srcT} K)`, cx, srcY + 21);

        ctx.beginPath();
        ctx.roundRect(cx - boxW / 2, sinkY, boxW, boxH, 8);
        ctx.fillStyle = st.blockSink
          ? 'rgba(239,68,68,0.16)'
          : dark ? 'rgba(59,130,246,0.22)' : 'rgba(59,130,246,0.14)';
        ctx.fill();
        ctx.strokeStyle = st.blockSink ? hot : cold;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = st.blockSink ? hot : fg;
        ctx.fillText(st.blockSink ? 'সিংক বন্ধ (Q₂ = 0)' : `গ্রাহক (T₂ = ${st.sinkT} K)`, cx, sinkY + 21);

        ctx.strokeStyle = hot;
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(cx, srcY + boxH);
        ctx.lineTo(cx, engCy - engR);
        ctx.stroke();

        ctx.strokeStyle = st.blockSink ? hot : cold;
        ctx.lineWidth = Math.max(4, (1 - eff) * 11);
        ctx.beginPath();
        ctx.moveTo(cx, engCy + engR);
        ctx.lineTo(cx, sinkY);
        ctx.stroke();

        const wbW = Math.min(108, Math.floor(w * 0.30));
        const wbH = 58;
        const wbX = w - wbW - 10;
        const wbY = engCy - wbH / 2;

        ctx.strokeStyle = st.blockSink ? muted : work;
        ctx.lineWidth = st.blockSink ? 4 : Math.max(4, eff * 11);
        ctx.beginPath();
        ctx.moveTo(cx + engR, engCy);
        ctx.lineTo(wbX, engCy);
        ctx.stroke();

        ctx.beginPath();
        ctx.roundRect(wbX, wbY, wbW, wbH, 9);
        ctx.fillStyle = st.blockSink ? card : (dark ? 'rgba(16,185,129,0.22)' : 'rgba(16,185,129,0.14)');
        ctx.fill();
        ctx.strokeStyle = st.blockSink ? hot : work;
        ctx.lineWidth = 2;
        ctx.stroke();

        const W = st.blockSink ? 0 : Math.round(1000 * eff);
        const Q2 = st.blockSink ? 0 : 1000 - W;

        ctx.fillStyle = fg;
        ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('যান্ত্রিক কাজ', wbX + wbW / 2, wbY + 22);
        ctx.font = 'bold 14px monospace';
        ctx.fillStyle = st.blockSink ? hot : work;
        ctx.fillText(st.blockSink ? 'থেমে গেছে!' : `${W} J`, wbX + wbW / 2, wbY + 44);

        if (!st.blockSink) {
          for (let i = 0; i < 4; i++) {
            const p = (t * 0.9 + i / 4) % 1;
            ctx.beginPath();
            ctx.arc(cx, srcY + boxH + p * (engCy - engR - srcY - boxH), 3, 0, Math.PI * 2);
            ctx.fillStyle = '#fff';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cx, engCy + engR + p * (sinkY - engCy - engR), 2.8, 0, Math.PI * 2);
            ctx.fillStyle = '#fff';
            ctx.fill();
            if (eff > 0.01) {
              ctx.beginPath();
              ctx.arc(cx + engR + p * (wbX - cx - engR), engCy, 2.8, 0, Math.PI * 2);
              ctx.fillStyle = '#fff';
              ctx.fill();
            }
          }
        } else {
          const midY = (engCy + engR + sinkY) / 2;
          ctx.strokeStyle = hot;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx - 9, midY - 6);
          ctx.lineTo(cx + 9, midY + 6);
          ctx.moveTo(cx + 9, midY - 6);
          ctx.lineTo(cx - 9, midY + 6);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(cx, engCy, engR, 0, Math.PI * 2);
        ctx.fillStyle = card;
        ctx.fill();
        ctx.strokeStyle = st.blockSink ? hot : primary;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        const angle = st.blockSink ? 0 : t * (1 + eff * 3.5);
        ctx.strokeStyle = st.blockSink ? muted : primary;
        ctx.lineWidth = 2;
        for (let k = 0; k < 4; k++) {
          const a = angle + (k * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * 4, engCy + Math.sin(a) * 4);
          ctx.lineTo(cx + Math.cos(a) * (engR - 6), engCy + Math.sin(a) * (engR - 6));
          ctx.stroke();
        }

        ctx.textAlign = 'left';
        ctx.font = 'bold 12px monospace';
        ctx.fillStyle = hot;
        ctx.fillText('Q₁=1000J', cx + 10, (srcY + boxH + engCy - engR) / 2 + 4);
        ctx.fillStyle = st.blockSink ? hot : cold;
        ctx.fillText(st.blockSink ? 'Q₂=0 ✗' : `Q₂=${Q2}J`, cx + 10, (engCy + engR + sinkY) / 2 + 4);
      }
    };

    const loop = () => {
      t += 0.018;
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

  const eff = Math.max(0, (1 - sinkT / 600) * 100);
  const W = Math.round(10 * eff);
  const Q2 = 1000 - W;

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setMode('clausius')}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              mode === 'clausius'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'bg-[var(--surface)] border border-[var(--card-border)] text-[var(--muted)]'
            }`}
          >
            ক্লুসিয়াস (তাপের দিক)
          </button>
          <button
            type="button"
            onClick={() => setMode('kelvin')}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              mode === 'kelvin'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'bg-[var(--surface)] border border-[var(--card-border)] text-[var(--muted)]'
            }`}
          >
            কেলভিন-প্ল্যাঙ্ক (১০০% কাজ?)
          </button>
        </div>

        {mode === 'clausius' ? (
          <button
            type="button"
            onClick={() => setTryReverse((v) => !v)}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              tryReverse
                ? 'border-[var(--danger)] text-[var(--danger)] bg-red-500/10'
                : 'border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)]'
            }`}
          >
            {tryReverse ? 'স্বাভাবিক প্রবাহে ফিরুন' : 'কাজ ছাড়া উল্টো পাঠাও'}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setBlockSink((v) => !v)}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              blockSink
                ? 'border-[var(--danger)] text-[var(--danger)] bg-red-500/10'
                : 'border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)]'
            }`}
          >
            {blockSink ? 'সিংক চালু করুন' : 'সিংক বন্ধ করো (Q₂ = 0)'}
          </button>
        )}
      </div>

      {mode === 'clausius' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <label className="space-y-1">
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">বস্তু ১-এর তাপমাত্রা (T₁)</span>
              <span className="font-mono font-bold">{T1} K</span>
            </div>
            <input
              type="range"
              min="250"
              max="600"
              step="10"
              value={T1}
              onChange={(e) => {
                setT1(+e.target.value);
                setTryReverse(false);
              }}
            />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">বস্তু ২-এর তাপমাত্রা (T₂)</span>
              <span className="font-mono font-bold">{T2} K</span>
            </div>
            <input
              type="range"
              min="250"
              max="600"
              step="10"
              value={T2}
              onChange={(e) => {
                setT2(+e.target.value);
                setTryReverse(false);
              }}
            />
          </label>
        </div>
      ) : (
        <label className="block space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-[var(--muted)]">তাপগ্রাহকের তাপমাত্রা (T₂) [উৎস স্থির: 600 K]</span>
            <span className="font-mono font-bold">{sinkT} K</span>
          </div>
          <input
            type="range"
            min="100"
            max="550"
            step="10"
            value={sinkT}
            onChange={(e) => {
              setSinkT(+e.target.value);
              setBlockSink(false);
            }}
          />
        </label>
      )}

      <div className="w-full overflow-hidden rounded-lg bg-[var(--surface)] border border-[var(--card-border)]">
        <canvas ref={canvasRef} className="w-full block" />
      </div>

      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
        {mode === 'clausius' ? (
          T1 === T2 ? (
            <><strong>তাপীয় সমতা:</strong> দুই বস্তুর তাপমাত্রা সমান হওয়ায় নিট তাপ প্রবাহ শূন্য।</>
          ) : tryReverse ? (
            <><strong className="text-[var(--danger)]">অসম্ভব (ক্লুসিয়াসের সূত্র ভঙ্গ)!</strong> বাইরের কাজ ছাড়া শীতল বস্তু থেকে উষ্ণ বস্তুতে তাপ প্রবাহিত হতে পারে না।</>
          ) : (
            <><strong>স্বতঃস্ফূর্ত প্রবাহ:</strong> তাপ সর্বদা উষ্ণ বস্তু ({Math.max(T1, T2)} K) থেকে শীতল বস্তুর ({Math.min(T1, T2)} K) দিকে প্রবাহিত হয়।</>
          )
        ) : blockSink ? (
          <><strong className="text-[var(--danger)]">ইঞ্জিন থেমে গেছে!</strong> তাপগ্রাহক বন্ধ রাখলে (Q₂ = 0) অবিরাম চক্রে ১০০% তাপকে কাজে পরিণত করা অসম্ভব।</>
        ) : (
          <>উৎস 600 K থেকে <strong>1000 J</strong> তাপ নিয়ে গ্রাহক {sinkT} K-এ <strong>{Q2} J</strong> বর্জন করে সর্বোচ্চ <strong>{W} J</strong> ({eff.toFixed(1)}%) কাজ পাওয়া যায়।</>
        )}
      </p>
    </div>
  );
}
