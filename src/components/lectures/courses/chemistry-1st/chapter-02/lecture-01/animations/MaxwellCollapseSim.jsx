"use client";

import React, { useState, useRef, useEffect } from 'react';

export default function MaxwellCollapseSim({ isDark }) {
  const [phaseState, setPhaseState] = useState('idle'); // idle | collapsing | crashed
  const canvasRef = useRef(null);
  const simRef = useRef({ state: 'idle', R: 74, th: 0, trail: [], waves: [], tick: 0 });

  const startCollapse = () => {
    simRef.current = { state: 'collapsing', R: 74, th: 0, trail: [], waves: [], tick: 0 };
    setPhaseState('collapsing');
  };

  const resetSim = () => {
    simRef.current = { state: 'idle', R: 74, th: 0, trail: [], waves: [], tick: 0 };
    setPhaseState('idle');
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;

    const getVar = (n, fb) =>
      getComputedStyle(document.documentElement).getPropertyValue(n).trim() || fb;

    const draw = () => {
      const s = simRef.current;
      const W = 230;
      const H = 190;
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== W * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2;

      const cBorder = getVar('--border', '#94a3b8');
      const cDanger = getVar('--danger', '#dc2626');
      const cWarn = getVar('--warning', '#d97706');
      const cPri = getVar('--primary', '#2563eb');

      ctx.beginPath();
      ctx.arc(cx, cy, 74, 0, Math.PI * 2);
      ctx.strokeStyle = cBorder;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = s.waves.length - 1; i >= 0; i--) {
        const w = s.waves[i];
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.strokeStyle = cWarn;
        ctx.globalAlpha = w.a;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.globalAlpha = 1;
        w.r += 0.9;
        w.a -= 0.03;
        if (w.a <= 0) s.waves.splice(i, 1);
      }

      if (s.trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(s.trail[0].x, s.trail[0].y);
        for (let i = 1; i < s.trail.length; i++) ctx.lineTo(s.trail[i].x, s.trail[i].y);
        ctx.strokeStyle = cPri;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(cx, cy, s.state === 'crashed' ? 13 : 10, 0, Math.PI * 2);
      ctx.fillStyle = cDanger;
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('+', cx, cy + 4);

      if (s.state !== 'crashed') {
        const ex = cx + s.R * Math.cos(s.th);
        const ey = cy + s.R * Math.sin(s.th);

        if (s.state === 'collapsing') {
          s.trail.push({ x: ex, y: ey });
          s.tick++;
          if (s.tick % 10 === 0) s.waves.push({ x: ex, y: ey, r: 4, a: 0.9 });
          s.R -= 0.28;
          s.th += 0.045 + (74 - s.R) * 0.0022;
          if (s.R <= 12) {
            s.state = 'crashed';
            setPhaseState('crashed');
          }
        } else {
          s.th += 0.03;
        }

        ctx.beginPath();
        ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = cPri;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <span className="font-bold text-[var(--fg)]">ম্যাক্সওয়েলের তত্ত্ব: ইলেকট্রনের সর্পিল পতন ও বর্ণালি সংকট</span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={startCollapse}
            className="min-h-[38px] px-3 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-fg)] cursor-pointer"
          >
            পতন শুরু করো
          </button>
          <button
            type="button"
            onClick={resetSim}
            className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
          >
            রিসেট
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-5 flex flex-col items-center">
          <canvas ref={canvasRef} className="w-[230px] h-[190px]" />
          <div
            className="text-xs font-semibold text-center mt-1"
            style={{
              color:
                phaseState === 'crashed'
                  ? 'var(--danger)'
                  : phaseState === 'collapsing'
                  ? 'var(--warning)'
                  : 'var(--muted)',
            }}
          >
            {phaseState === 'crashed'
              ? 'নিউক্লিয়াসে পতিত! (বাস্তবে কখনোই এমন হয় না)'
              : phaseState === 'collapsing'
              ? 'ক্রমাগত শক্তি বিকিরণ করে সর্পিল পথে নামছে...'
              : 'স্থির ঘুরছে — ‘পতন শুরু করো’ চাপো'}
          </div>
        </div>

        <div className="sm:col-span-7 space-y-2.5 text-xs">
          <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-1.5">
            <div className="font-semibold text-[var(--fg)]">রাদারফোর্ডের অনুমান (অবিচ্ছিন্ন বর্ণালি):</div>
            <div
              className="h-4 w-full rounded"
              style={{
                background: 'linear-gradient(90deg, #7c3aed, #2563eb, #06b6d4, #22c55e, #eab308, #f97316, #ef4444)',
              }}
            />
            <div className="text-[var(--muted)]">ক্রমাগত শক্তি বিকিরণ করলে সব রঙের মিশ্র পট্টি পাওয়ার কথা।</div>
          </div>

          <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-1.5">
            <div className="font-semibold text-[var(--fg)]">বাস্তব পরীক্ষা (বিচ্ছিন্ন রেখা বর্ণালি):</div>
            <div className="h-4 w-full rounded relative overflow-hidden" style={{ background: '#0f172a' }}>
              <span className="absolute top-0 bottom-0 w-1" style={{ left: '16%', background: '#8b5cf6' }} />
              <span className="absolute top-0 bottom-0 w-1" style={{ left: '28%', background: '#3b82f6' }} />
              <span className="absolute top-0 bottom-0 w-1" style={{ left: '46%', background: '#06b6d4' }} />
              <span className="absolute top-0 bottom-0 w-1.5" style={{ left: '82%', background: '#ef4444' }} />
            </div>
            <div className="text-[var(--muted)]">
              বাস্তবে হাইড্রোজেন থেকে কেবল কয়েকটি নির্দিষ্ট উজ্জ্বল রেখা পাওয়া যায়!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
