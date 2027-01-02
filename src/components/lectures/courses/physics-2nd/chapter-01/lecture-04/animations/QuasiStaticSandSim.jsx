"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function QuasiStaticSandSim({ isDark }) {
  const canvasRef = useRef(null);
  const [running, setRunning] = useState(false);
  const [runId, setRunId] = useState(0);
  const stateRef = useRef({ running, isDark });
  stateRef.current = { running, isDark };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let t = 0;

    // 24 particles in left (uniform) and right (turbulent when brick lifted)
    const leftP = Array.from({ length: 24 }, (_, i) => ({
      x: ((i * 37) % 90 + 5) / 100,
      y: ((i * 53) % 90 + 5) / 100,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.008 + (i % 5) * 0.002)),
      vy: ((i % 3 === 0 ? 1 : -1) * (0.008 + (i % 4) * 0.002)),
    }));
    const rightP = leftP.map((p) => ({ ...p }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(280, Math.floor(parent.clientWidth));
      const h = w < 420 ? 235 : 220;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const { running: isRun, isDark: dark } = stateRef.current;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      const fg = dark ? '#f8fafc' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const border = dark ? '#334155' : '#cbd5e1';
      const ok = '#10b981';
      const bad = '#ef4444';
      const sand = '#f59e0b';

      const half = Math.floor(w / 2);
      const cylW = Math.min(104, half - 30);
      const cylH = h - 78;
      const cylY = 38;
      const lx = Math.floor((half - cylW) / 2);
      const rx = half + Math.floor((half - cylW) / 2);

      // Divider
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(half, 10);
      ctx.lineTo(half, h - 10);
      ctx.stroke();
      ctx.setLineDash([]);

      // Titles
      ctx.textAlign = 'center';
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = ok;
      ctx.fillText('ধীরে বালির দানা (সাম্যাবস্থা)', half / 2, 20);
      ctx.fillStyle = bad;
      ctx.fillText('হঠাৎ ভারী ইট (অসাম্যাবস্থা)', half + half / 2, 20);

      // Progress: left rises slowly 0..1 over t=0..5; right jumps abruptly in t=0..0.35!
      const pLeft = isRun ? Math.min(1, t / 4.5) : 0;
      const pRight = isRun ? Math.min(1, t / 0.35) : 0;
      const shock = isRun && t > 0.05 && t < 2.4 ? Math.max(0, 1 - (t - 0.05) / 2.35) : 0;

      const gasHLeft = cylH * (0.38 + pLeft * 0.44);
      const gasHRight = cylH * (0.38 + pRight * 0.44);
      const pyLeft = cylY + cylH - gasHLeft;
      const pyRight = cylY + cylH - gasHRight;

      // Left gas (uniform green tint)
      ctx.fillStyle = dark ? 'rgba(16,185,129,0.18)' : 'rgba(16,185,129,0.12)';
      ctx.fillRect(lx + 3, pyLeft + 8, cylW - 6, cylY + cylH - (pyLeft + 8));

      // Right gas (uneven gradient during shock: vacuum at top, dense red at bottom)
      const grad = ctx.createLinearGradient(0, pyRight + 8, 0, cylY + cylH);
      grad.addColorStop(0, `rgba(239,68,68,${(dark ? 0.04 : 0.03) + (1 - shock) * 0.14})`);
      grad.addColorStop(1, `rgba(239,68,68,${(dark ? 0.22 : 0.14) + shock * 0.32})`);
      ctx.fillStyle = grad;
      ctx.fillRect(rx + 3, pyRight + 8, cylW - 6, cylY + cylH - (pyRight + 8));

      // Update & draw left particles (always evenly spread!)
      leftP.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0.06 || p.x > 0.94) p.vx *= -1;
        if (p.y < 0.06 || p.y > 0.94) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(lx + 5 + p.x * (cylW - 10), pyLeft + 12 + p.y * Math.max(12, gasHLeft - 16), 2.5, 0, Math.PI * 2);
        ctx.fillStyle = ok;
        ctx.fill();
      });

      // Update & draw right particles (clumped at bottom when brick suddenly lifts!)
      rightP.forEach((p, idx) => {
        const mult = 1 + shock * 2.5;
        p.x += p.vx * mult;
        p.y += p.vy * mult;
        if (p.x < 0.06 || p.x > 0.94) p.vx *= -1;
        if (p.y < 0.06 || p.y > 0.94) p.vy *= -1;
        // During shock, bias y toward bottom (0.45..0.96)
        const yBiased = p.y * (1 - shock * 0.55) + shock * 0.45;
        ctx.beginPath();
        ctx.arc(
          rx + 5 + p.x * (cylW - 10),
          pyRight + 12 + yBiased * Math.max(12, gasHRight - 16),
          2.5,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = idx % 3 === 0 && shock > 0.2 ? sand : bad;
        ctx.fill();
      });

      // Cylinder walls
      [lx, rx].forEach((x) => {
        ctx.strokeStyle = fg;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x, cylY);
        ctx.lineTo(x, cylY + cylH);
        ctx.lineTo(x + cylW, cylY + cylH);
        ctx.lineTo(x + cylW, cylY);
        ctx.stroke();
      });

      // Pistons
      ctx.fillStyle = muted;
      ctx.fillRect(lx + 3, pyLeft, cylW - 6, 8);
      ctx.fillRect(rx + 3, pyRight, cylW - 6, 8);

      // Left sand grains remaining on piston
      const grainsLeft = Math.max(0, Math.round(14 * (1 - pLeft)));
      ctx.fillStyle = sand;
      for (let g = 0; g < grainsLeft; g++) {
        const gx = lx + 12 + (g % 7) * ((cylW - 24) / 6);
        const gy = pyLeft - 3 - Math.floor(g / 7) * 5;
        ctx.beginPath();
        ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Right heavy brick (either sitting on piston or lifted away!)
      if (!isRun || pRight < 0.25) {
        ctx.fillStyle = bad;
        ctx.fillRect(rx + 14, pyRight - 16, cylW - 28, 15);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 10px "Noto Sans Bengali", sans-serif';
        ctx.fillText('ভারী ইট', rx + cylW / 2, pyRight - 5);
      } else if (shock > 0.25) {
        ctx.fillStyle = bad;
        ctx.font = 'bold 11px "Noto Sans Bengali", sans-serif';
        ctx.fillText('শূন্যতা + ঢেউ!', rx + cylW / 2, pyRight + 24);
      }

      // Bottom labels
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = ok;
      ctx.fillText('সর্বত্র P ও T সমান ✓', half / 2, h - 12);
      ctx.fillStyle = shock > 0.1 ? bad : muted;
      ctx.fillText(shock > 0.1 ? 'ওপরে চাপ কম, নিচে বেশি ✗' : (isRun ? 'ঘর্ষণ ও শব্দে অপচয় ✗' : 'অপেক্ষায়...'), half + half / 2, h - 12);
    };

    const loop = () => {
      if (stateRef.current.running) t += 0.018;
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
  }, [runId]);

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => {
              setRunning(true);
              setRunId((v) => v + 1);
            }}
            className="min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-fg)] cursor-pointer"
          >
            ওজন সরানো শুরু করো
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setRunId((v) => v + 1);
            }}
            className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] cursor-pointer"
          >
            রিসেট
          </button>
        </div>
        <span className="text-xs text-[var(--muted)]">তাপগতীয় সাম্যাবস্থা বনাম অসাম্যাবস্থা</span>
      </div>

      <div className="w-full overflow-hidden rounded-lg bg-[var(--surface)] border border-[var(--card-border)]">
        <canvas ref={canvasRef} className="w-full block" />
      </div>

      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
        <strong>দেখার বিষয়:</strong> বামপাশে একটা একটা বালির দানা সরালে প্রতি মুহূর্তে পুরো সিলিন্ডারের সব কোনায় চাপ ও তাপমাত্রা সমান থাকে। কিন্তু ডানপাশে হঠাৎ ইট সরালে পিস্টনের নিচে শূন্যতা ও তলায় বাড়তি চাপের ঝড় ওঠে!
      </p>
    </div>
  );
}
