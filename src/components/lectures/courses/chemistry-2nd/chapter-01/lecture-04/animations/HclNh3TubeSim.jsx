"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function HclNh3TubeSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [tubeLen, setTubeLen] = useState(25); // cm
  const [running, setRunning] = useState(true);

  // x / (L - x) = sqrt(17 / 36.5) = 0.68246 => x / L = 0.40563
  const meetFrac = 1 / (1 + Math.sqrt(36.5 / 17));
  const meetCm = tubeLen * meetFrac;

  const progRef = useRef(0);
  const stateRef = useRef({ tubeLen, running, isDark, meetFrac });
  stateRef.current = { tubeLen, running, isDark, meetFrac };

  const restart = () => {
    progRef.current = 0;
    setRunning(true);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = performance.now();

    const syncSize = () => {
      const w = Math.max(280, Math.floor(wrap.clientWidth));
      const h = 185;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(syncSize);
    ro.observe(wrap);
    syncSize();

    const draw = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const { tubeLen: L, running: run, isDark: dark, meetFrac: mf } = stateRef.current;
      const W = canvas.clientWidth || 480;
      const H = canvas.clientHeight || 185;

      if (run) {
        progRef.current += dt * 0.28;
        if (progRef.current > 1.45) progRef.current = 0; // loop after showing smoke ring
      }
      const p = Math.min(1, progRef.current);

      const fg = dark ? '#f1f5f9' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';

      ctx.clearRect(0, 0, W, H);

      const padX = 28;
      const tubeX = padX;
      const tubeW = W - padX * 2;
      const tubeY = 56;
      const tubeH = 48;

      // Rubber stoppers & cotton plugs
      ctx.fillStyle = '#b45309';
      ctx.fillRect(tubeX - 14, tubeY - 2, 14, tubeH + 4);
      ctx.fillRect(tubeX + tubeW, tubeY - 2, 14, tubeH + 4);

      // Glass tube body
      ctx.fillStyle = dark ? 'rgba(30,41,59,0.55)' : 'rgba(241,245,249,0.85)';
      ctx.strokeStyle = dark ? '#94a3b8' : '#334155';
      ctx.lineWidth = 2.2;
      ctx.fillRect(tubeX, tubeY, tubeW, tubeH);
      ctx.strokeRect(tubeX, tubeY, tubeW, tubeH);

      // Left HCl vapor front advancing slowly
      const hclFrontX = tubeX + tubeW * mf * p;
      const nh3FrontX = tubeX + tubeW - tubeW * (1 - mf) * p;

      const gradL = ctx.createLinearGradient(tubeX, 0, hclFrontX, 0);
      gradL.addColorStop(0, 'rgba(239,68,68,0.42)');
      gradL.addColorStop(1, 'rgba(239,68,68,0.08)');
      ctx.fillStyle = gradL;
      ctx.fillRect(tubeX + 2, tubeY + 2, Math.max(0, hclFrontX - tubeX - 2), tubeH - 4);

      const gradR = ctx.createLinearGradient(tubeX + tubeW, 0, nh3FrontX, 0);
      gradR.addColorStop(0, 'rgba(2,132,199,0.42)');
      gradR.addColorStop(1, 'rgba(2,132,199,0.08)');
      ctx.fillStyle = gradR;
      ctx.fillRect(nh3FrontX, tubeY + 2, Math.max(0, tubeX + tubeW - nh3FrontX - 2), tubeH - 4);

      // White smoke ring of NH4Cl when fronts meet!
      const meetX = tubeX + tubeW * mf;
      if (p >= 0.96) {
        const ringAlpha = Math.min(1, (progRef.current - 0.95) * 3.5);
        ctx.fillStyle = dark ? `rgba(248,250,252,${0.88 * ringAlpha})` : `rgba(148,163,184,${0.72 * ringAlpha})`;
        ctx.beginPath();
        ctx.ellipse(meetX, tubeY + tubeH / 2, 8, tubeH / 2 - 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = dark ? '#ffffff' : '#334155';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.fillStyle = fg;
        ctx.font = '700 12px "Noto Sans Bengali", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NH₄Cl সাদা ধোঁয়া!', meetX, tubeY - 12);
      }

      // Ruler & Labels
      ctx.font = '700 12px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#ef4444';
      ctx.fillText('HCl (M=36.5)', tubeX, 24);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#0284c7';
      ctx.fillText('NH₃ (M=17)', tubeX + tubeW, 24);

      // Bottom dimension ruler
      const ry = tubeY + tubeH + 22;
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tubeX, ry);
      ctx.lineTo(meetX, ry);
      ctx.stroke();

      ctx.strokeStyle = '#0284c7';
      ctx.beginPath();
      ctx.moveTo(meetX, ry);
      ctx.lineTo(tubeX + tubeW, ry);
      ctx.stroke();

      ctx.strokeStyle = fg;
      ctx.beginPath();
      ctx.moveTo(meetX, tubeY + tubeH + 4);
      ctx.lineTo(meetX, ry + 8);
      ctx.stroke();

      ctx.font = '700 11.5px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ef4444';
      ctx.fillText(`x = ${(L * mf).toFixed(2)} cm`, (tubeX + meetX) / 2, ry + 20);
      ctx.fillStyle = '#0284c7';
      ctx.fillText(`${(L * (1 - mf)).toFixed(2)} cm`, (meetX + tubeX + tubeW) / 2, ry + 20);

      ctx.fillStyle = muted;
      ctx.fillText(`মোট নলের দৈর্ঘ্য L = ${L} cm`, W / 2, H - 8);

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]/50 p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="text-sm font-bold text-[var(--fg)]">লাইভ HCl – NH₃ সাদা ধোঁয়ার বলয় পরীক্ষা</div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="min-h-[38px] px-3 rounded-lg text-xs font-bold bg-[var(--primary)] text-white cursor-pointer"
          >
            {running ? 'থামাও' : 'চালু করো'}
          </button>
          <button
            type="button"
            onClick={restart}
            className="min-h-[38px] px-3 rounded-lg text-xs font-semibold border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] cursor-pointer"
          >
            আবার দেখো
          </button>
        </div>
      </div>

      <div ref={wrapRef} className="w-full">
        <canvas ref={canvasRef} className="block w-full rounded-lg" />
      </div>

      <label className="block space-y-1 text-xs">
        <div className="flex justify-between font-semibold">
          <span>কাচনলের মোট দৈর্ঘ্য (L)</span>
          <span className="font-mono text-[var(--primary)]">L = {tubeLen} cm → HCl থেকে {meetCm.toFixed(2)} cm</span>
        </div>
        <input type="range" min={20} max={100} step={5} value={tubeLen} onChange={(e) => setTubeLen(Number(e.target.value))} />
      </label>
    </div>
  );
}
