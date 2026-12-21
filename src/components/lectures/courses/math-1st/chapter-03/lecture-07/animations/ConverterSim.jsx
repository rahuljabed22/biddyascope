"use client";

import React, { useEffect, useRef, useState } from 'react';

const PRESETS = [
  { label: '3x + 4y − 12 = 0', a: 3, b: 4, c: -12 },
  { label: '3x + √3y + 2 = 0', a: 3, b: 1.732, c: 2 },
  { label: '−2x + 3y + 6 = 0', a: -2, b: 3, c: 6 },
  { label: 'x − y + 4 = 0', a: 1, b: -1, c: 4 },
];

export default function ConverterSim({ isDark }) {
  const canvasRef = useRef(null);
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const [c, setC] = useState(-12);

  const safeA = Math.abs(a) < 0.001 && Math.abs(b) < 0.001 ? 1 : a;
  const r = Math.hypot(safeA, b);
  const sgn = -c >= 0 ? 1 : -1;
  const cosA = (sgn * safeA) / r;
  const sinA = (sgn * b) / r;
  const p = Math.abs(c) / r;
  let deg = (Math.atan2(sinA, cosA) * 180) / Math.PI;
  if (deg < 0) deg += 360;

  const xInt = Math.abs(safeA) > 0.001 ? -c / safeA : null;
  const yInt = Math.abs(b) > 0.001 ? -c / b : null;

  const fmtNum = (n) => {
    if (Math.abs(n - 1.732) < 0.01) return '√3';
    return Number.isInteger(n) ? String(n) : n.toFixed(1);
  };

  const quadName = (d) => {
    if (d === 0 || d === 90 || d === 180 || d === 270) return 'অক্ষ বরাবর';
    if (d < 90) return '১ম চতুর্ভাগ';
    if (d < 180) return '২য় চতুর্ভাগ';
    if (d < 270) return '৩য় চতুর্ভাগ';
    return '৪র্থ চতুর্ভাগ';
  };

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;
      const sc = Math.min(w / 13, h / 12);
      const toX = (x) => cx + x * sc;
      const toY = (y) => cy - y * sc;

      const pal = {
        fg: isDark ? '#f8fafc' : '#0f172a',
        muted: isDark ? '#94a3b8' : '#475569',
        primary: isDark ? '#3b82f6' : '#2563eb',
        success: isDark ? '#34d399' : '#059669',
        warning: isDark ? '#fbbf24' : '#d97706',
        danger: isDark ? '#f87171' : '#dc2626',
        grid: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)',
      };

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = -7; i <= 7; i++) {
        ctx.beginPath(); ctx.moveTo(toX(i), 8); ctx.lineTo(toX(i), h - 8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(8, toY(i)); ctx.lineTo(w - 8, toY(i)); ctx.stroke();
      }

      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(8, cy); ctx.lineTo(w - 8, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 8); ctx.lineTo(cx, h - 8); ctx.stroke();
      ctx.fillStyle = pal.muted;
      ctx.font = 'bold 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('X', w - 16, cy - 5);
      ctx.fillText('Y', cx + 6, 17);
      ctx.fillText('O', cx - 13, cy + 14);

      const nx = p * cosA;
      const ny = p * sinA;
      const tx = -sinA;
      const ty = cosA;

      if (xInt !== null && yInt !== null && Math.abs(c) > 0.001 && Math.abs(xInt) <= 8 && Math.abs(yInt) <= 8) {
        ctx.fillStyle = isDark ? 'rgba(52,211,153,0.16)' : 'rgba(5,150,105,0.12)';
        ctx.beginPath();
        ctx.moveTo(cx, cy); ctx.lineTo(toX(xInt), cy); ctx.lineTo(cx, toY(yInt));
        ctx.closePath(); ctx.fill();
      }

      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(toX(nx - tx * 15), toY(ny - ty * 15));
      ctx.lineTo(toX(nx + tx * 15), toY(ny + ty * 15));
      ctx.stroke();

      if (p > 0.05) {
        ctx.strokeStyle = pal.danger;
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(toX(nx), toY(ny)); ctx.stroke();

        ctx.strokeStyle = pal.warning;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(22, Math.max(12, p * sc * 0.7)), 0, (-deg * Math.PI) / 180, true);
        ctx.stroke();

        ctx.fillStyle = pal.danger;
        ctx.beginPath(); ctx.arc(toX(nx), toY(ny), 4.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillText('N(p)', Math.max(6, Math.min(w - 36, toX(nx) + (cosA >= 0 ? 6 : -30))), Math.max(14, toY(ny) + (sinA >= 0 ? -5 : 14)));
      }

      if (xInt !== null && Math.abs(xInt) <= 6.2) {
        ctx.fillStyle = pal.success;
        ctx.beginPath(); ctx.arc(toX(xInt), cy, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.fg;
        ctx.fillText('A', toX(xInt) + 4, cy + 14);
      }
      if (yInt !== null && Math.abs(yInt) <= 5.5) {
        ctx.fillStyle = pal.success;
        ctx.beginPath(); ctx.arc(cx, toY(yInt), 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.fg;
        ctx.fillText('B', cx + 6, toY(yInt) - 4);
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [safeA, b, c, cosA, sinA, p, deg, xInt, yInt, isDark]);

  const eqLabel = `${fmtNum(safeA)}x ${b >= 0 ? `+ ${fmtNum(b)}y` : `− ${fmtNum(Math.abs(b))}y`} ${c >= 0 ? `+ ${fmtNum(c)}` : `− ${fmtNum(Math.abs(c))}`} = 0`;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="font-bold text-sm text-[var(--fg)]">লাইভ মাস্টার রূপান্তরক: ax + by + c = 0 → ৩টি আদর্শ আকার</div>
        <div className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-[var(--primary)]">
          {eqLabel}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 whitespace-nowrap">
        {PRESETS.map((pr) => (
          <button
            key={pr.label}
            type="button"
            onClick={() => { setA(pr.a); setB(pr.b); setC(pr.c); }}
            className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] shrink-0 cursor-pointer"
          >
            {pr.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-6 rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 245, touchAction: 'none' }} />
        </div>

        <div className="md:col-span-6 flex flex-col justify-between gap-2.5 text-xs">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 grid grid-cols-3 gap-2">
            <div>
              <div className="flex justify-between"><span>a</span><span className="font-mono font-bold">{fmtNum(safeA)}</span></div>
              <input type="range" min="-6" max="6" step="0.5" value={safeA} onChange={(e) => setA(parseFloat(e.target.value))} />
            </div>
            <div>
              <div className="flex justify-between"><span>b</span><span className="font-mono font-bold">{fmtNum(b)}</span></div>
              <input type="range" min="-6" max="6" step="0.5" value={b} onChange={(e) => setB(parseFloat(e.target.value))} />
            </div>
            <div>
              <div className="flex justify-between"><span>c</span><span className="font-mono font-bold">{fmtNum(c)}</span></div>
              <input type="range" min="-12" max="12" step="1" value={c} onChange={(e) => setC(parseFloat(e.target.value))} />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-2 font-mono">
            <div className="border-l-2 border-[var(--primary)] pl-2">
              <div className="font-sans text-[11px] text-[var(--muted)]">১) ঢাল-ছেদক আকার (y = mx + c′)</div>
              <div className="font-bold">
                {Math.abs(b) < 0.001
                  ? `উল্লম্ব রেখা (m = অসংজ্ঞায়িত), x = ${(-c / safeA).toFixed(2)}`
                  : `m = ${(-safeA / b).toFixed(2)} · y-ছেদক = ${(-c / b).toFixed(2)}`}
              </div>
            </div>

            <div className="border-l-2 border-[var(--success)] pl-2">
              <div className="font-sans text-[11px] text-[var(--muted)]">২) ছেদিতাংশ আকার (x/A + y/B = 1)</div>
              <div className="font-bold">
                {Math.abs(c) < 0.001
                  ? 'মূলবিন্দুগামী (A = 0, B = 0, △ = 0)'
                  : Math.abs(safeA) < 0.001 || Math.abs(b) < 0.001
                    ? 'অক্ষের সমান্তরাল (একটি ছেদক অসীম)'
                    : `A = ${xInt.toFixed(2)} · B = ${yInt.toFixed(2)} · △ = ${((c * c) / (2 * Math.abs(safeA * b))).toFixed(2)}`}
              </div>
            </div>

            <div className="border-l-2 border-[var(--danger)] pl-2">
              <div className="font-sans text-[11px] text-[var(--muted)]">৩) লম্ব আকার (x cos α + y sin α = p, p &gt; 0)</div>
              <div className="font-bold">
                {p < 0.001 ? 'p = 0 (মূলবিন্দুগামী)' : `p = ${p.toFixed(2)} · α = ${deg.toFixed(1)}° (${quadName(deg)})`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
