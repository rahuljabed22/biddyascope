"use client";

import React, { useEffect, useRef, useState } from 'react';

export default function ReversibleVsIrreversibleSim({ isDark }) {
  const canvasRef = useRef(null);
  const [isRev, setIsRev] = useState(true);
  const [runId, setRunId] = useState(0);
  const [status, setStatus] = useState({ phase: 'সম্মুখগামী (A → B)', loss: 0 });
  const stateRef = useRef({ isRev, isDark });
  stateRef.current = { isRev, isDark };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let u = 0;
    let waste = 0;
    let frameCount = 0;

    const particles = Array.from({ length: 16 }, (_, i) => ({
      x: ((i * 29) % 88 + 6) / 100,
      y: ((i * 47) % 88 + 6) / 100,
      vx: (i % 2 === 0 ? 1 : -1) * 0.012,
      vy: (i % 3 === 0 ? 1 : -1) * 0.012,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(280, Math.floor(parent.clientWidth));
      const h = w < 420 ? 220 : 210;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const pvRev = (f) => {
      const V = 0.2 + f * 0.68;
      return { V, P: Math.min(0.92, 0.175 / V) };
    };
    const pvFwd = (f) => {
      const p = pvRev(f);
      return { V: p.V, P: Math.max(0.14, p.P - Math.sin(f * Math.PI) * 0.16) };
    };
    const pvBack = (f) => {
      const p = pvRev(f);
      return { V: p.V, P: Math.min(0.95, p.P + Math.sin(f * Math.PI) * 0.18) };
    };

    const draw = () => {
      const { isRev: rev, isDark: dark } = stateRef.current;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      const fg = dark ? '#f8fafc' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const border = dark ? '#334155' : '#cbd5e1';
      const primary = dark ? '#3b82f6' : '#2563eb';
      const ok = '#10b981';
      const bad = '#ef4444';
      const warn = '#f59e0b';

      const forward = u <= 1;
      const frac = forward ? u : 2 - u;
      const splitX = Math.floor(w * 0.41);

      const cylW = Math.min(96, splitX - 30);
      const cylH = h - 48;
      const cylX = Math.floor((splitX - cylW) / 2);
      const cylY = 24;

      const gasH = cylH * (0.3 + frac * 0.5);
      const pistonY = cylY + cylH - gasH;

      ctx.fillStyle = rev
        ? (dark ? 'rgba(16,185,129,0.20)' : 'rgba(16,185,129,0.12)')
        : (dark ? 'rgba(239,68,68,0.20)' : 'rgba(239,68,68,0.12)');
      ctx.fillRect(cylX + 3, pistonY + 9, cylW - 6, cylY + cylH - (pistonY + 9));

      const turb = rev ? 0.6 : 2.1;
      particles.forEach((p) => {
        p.x += p.vx * turb;
        p.y += p.vy * turb;
        if (p.x < 0.06 || p.x > 0.94) p.vx *= -1;
        if (p.y < 0.06 || p.y > 0.94) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(cylX + 5 + p.x * (cylW - 10), pistonY + 13 + p.y * Math.max(12, gasH - 17), 2.4, 0, Math.PI * 2);
        ctx.fillStyle = rev ? ok : bad;
        ctx.fill();
      });

      ctx.strokeStyle = fg;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cylX, cylY);
      ctx.lineTo(cylX, cylY + cylH);
      ctx.lineTo(cylX + cylW, cylY + cylH);
      ctx.lineTo(cylX + cylW, cylY);
      ctx.stroke();

      ctx.fillStyle = muted;
      ctx.fillRect(cylX + 3, pistonY, cylW - 6, 9);
      ctx.fillRect(cylX + cylW / 2 - 2.5, cylY - 11, 5, Math.max(8, pistonY - (cylY - 11)));

      ctx.textAlign = 'center';
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      if (!rev && u > 0.02 && u < 1.98) {
        for (let s = 0; s < 4; s++) {
          const sx = s % 2 === 0 ? cylX - 5 : cylX + cylW + 5;
          const sy = pistonY + 4 + ((s * 5 + frameCount) % 12 - 6);
          ctx.beginPath();
          ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = warn;
          ctx.fill();
        }
        ctx.fillStyle = bad;
        ctx.fillText('ঘর্ষণ তাপ অপচয়!', cylX + cylW / 2, h - 6);
      } else {
        ctx.fillStyle = rev ? ok : muted;
        ctx.fillText(rev ? 'শূন্য ঘর্ষণ, ধীর গতি' : 'প্রক্রিয়া সমাপ্ত', cylX + cylW / 2, h - 6);
      }

      // P-V graph
      const gx = splitX + 24;
      const gy = 18;
      const gw = w - gx - 14;
      const gh = h - 44;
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

      ctx.beginPath();
      for (let i = 0; i <= 30; i++) {
        const pt = pvRev(i / 30);
        if (i === 0) ctx.moveTo(toX(pt.V), toY(pt.P));
        else ctx.lineTo(toX(pt.V), toY(pt.P));
      }
      ctx.strokeStyle = border;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      const fwdEnd = Math.min(1, u);
      ctx.beginPath();
      const sf = Math.max(2, Math.floor(fwdEnd * 40));
      for (let i = 0; i <= sf; i++) {
        const f = (i / sf) * fwdEnd;
        const pt = rev ? pvRev(f) : pvFwd(f);
        if (i === 0) ctx.moveTo(toX(pt.V), toY(pt.P));
        else ctx.lineTo(toX(pt.V), toY(pt.P));
      }
      ctx.strokeStyle = rev ? ok : warn;
      ctx.lineWidth = 3;
      if (!rev) ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      if (u > 1) {
        const bp = u - 1;
        const sb = Math.max(2, Math.floor(bp * 40));
        ctx.beginPath();
        for (let i = 0; i <= sb; i++) {
          const f = 1 - (i / sb) * bp;
          const pt = rev ? pvRev(f) : pvBack(f);
          if (i === 0) ctx.moveTo(toX(pt.V), toY(pt.P));
          else ctx.lineTo(toX(pt.V), toY(pt.P));
        }
        ctx.strokeStyle = rev ? primary : bad;
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      [{ pt: pvRev(0), lbl: 'A' }, { pt: pvRev(1), lbl: 'B' }].forEach(({ pt, lbl }) => {
        ctx.beginPath();
        ctx.arc(toX(pt.V), toY(pt.P), 4, 0, Math.PI * 2);
        ctx.fillStyle = fg;
        ctx.fill();
        ctx.textAlign = 'left';
        ctx.fillText(lbl, toX(pt.V) + 6, toY(pt.P) - 4);
      });

      const cur = forward ? (rev ? pvRev(frac) : pvFwd(frac)) : (rev ? pvRev(frac) : pvBack(frac));
      ctx.beginPath();
      ctx.arc(toX(cur.V), toY(cur.P), 5.5, 0, Math.PI * 2);
      ctx.fillStyle = rev ? (forward ? ok : primary) : bad;
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'right';
      ctx.font = '12px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = rev ? ok : bad;
      ctx.fillText(rev ? 'একই পথে A ↔ B ফেরা' : 'ভিন্ন পথ (অপচয়)', gx + gw, gy + 12);
    };

    const loop = () => {
      frameCount++;
      const speed = stateRef.current.isRev ? 0.005 : 0.015;
      if (u < 2) {
        u = Math.min(2, u + speed);
        if (!stateRef.current.isRev) waste += 1.4;
      }
      if (frameCount % 8 === 0) {
        const phase =
          u < 1
            ? 'সম্মুখগামী (A → B)'
            : u < 2
            ? 'বিপরীতগামী (B → A)'
            : stateRef.current.isRev
            ? 'নিখুঁত প্রত্যাবর্তন ✓'
            : 'অপচয়সহ শেষ ✗';
        setStatus({ phase, loss: stateRef.current.isRev ? 0 : Math.round(waste) });
      }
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
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsRev(true);
              setRunId((v) => v + 1);
            }}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              isRev
                ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'bg-[var(--surface)] border border-[var(--card-border)] text-[var(--muted)]'
            }`}
          >
            প্রত্যাবর্তী (ধীর, ঘর্ষণহীন)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsRev(false);
              setRunId((v) => v + 1);
            }}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              !isRev
                ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'bg-[var(--surface)] border border-[var(--card-border)] text-[var(--muted)]'
            }`}
          >
            অপ্রত্যাবর্তী (দ্রুত, ঘর্ষণযুক্ত)
          </button>
        </div>
        <button
          type="button"
          onClick={() => setRunId((v) => v + 1)}
          className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] cursor-pointer"
        >
          পুনরায় চালাও
        </button>
      </div>

      <div className="w-full overflow-hidden rounded-lg bg-[var(--surface)] border border-[var(--card-border)]">
        <canvas ref={canvasRef} className="w-full block" />
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="px-2.5 py-2 rounded-lg bg-[var(--surface)] border border-[var(--card-border)]">
          <div className="text-[var(--muted)]">অবস্থা</div>
          <div className="font-bold text-[var(--fg)] mt-0.5">{status.phase}</div>
        </div>
        <div className="px-2.5 py-2 rounded-lg bg-[var(--surface)] border border-[var(--card-border)]">
          <div className="text-[var(--muted)]">অপচয় তাপ</div>
          <div className={`font-mono font-bold mt-0.5 ${isRev ? 'text-[var(--success)]' : 'text-[var(--danger)]'}`}>
            {status.loss} J
          </div>
        </div>
        <div className="px-2.5 py-2 rounded-lg bg-[var(--surface)] border border-[var(--card-border)]">
          <div className="text-[var(--muted)]">পরিপার্শ্ব</div>
          <div className={`font-bold mt-0.5 ${isRev ? 'text-[var(--success)]' : 'text-[var(--danger)]'}`}>
            {isRev ? 'অপরিবর্তিত ✓' : 'উত্তপ্ত ✗'}
          </div>
        </div>
      </div>
    </div>
  );
}
