"use client";

import React, { useState, useRef, useEffect } from 'react';

const PUDDING_SEEDS = [
  [-36, -22], [28, -32], [-12, -46], [44, 8], [-44, 18], [18, 40],
  [-22, 36], [8, -12], [-14, 14], [34, -10], [-4, -30], [26, 22],
];

const BEAM_PATTERN = [-56, -38, 48, -14, 0, 56, 16, -48, 32, -8, 60, 10];
const V0 = 2.6;
const D_MIN = 21;
const K_COUL = 0.5 * V0 * V0 * D_MIN;

function coulombAcc(dx, dy) {
  const r2 = dx * dx + dy * dy;
  const r = Math.sqrt(r2);
  if (r < 2) return { ax: 0, ay: 0, mag: 0 };
  const screen = r > 38 ? Math.exp(-(r - 38) / 34) : 1.0;
  const aMag = (K_COUL / r2) * screen;
  return { ax: aMag * (dx / r), ay: aMag * (dy / r), mag: aMag };
}

function predictPath(b, startX, maxRightX) {
  let x = startX;
  let y = b;
  let vx = V0;
  let vy = 0;
  const pts = [{ x, y }];
  const sub = 8;
  const dt = 1 / sub;
  for (let step = 0; step < 260; step++) {
    for (let s = 0; s < sub; s++) {
      const a1 = coulombAcc(x, y);
      const xn = x + vx * dt + 0.5 * a1.ax * dt * dt;
      const yn = y + vy * dt + 0.5 * a1.ay * dt * dt;
      const a2 = coulombAcc(xn, yn);
      vx += 0.5 * (a1.ax + a2.ax) * dt;
      vy += 0.5 * (a1.ay + a2.ay) * dt;
      x = xn;
      y = yn;
    }
    pts.push({ x, y });
    if (x > maxRightX || x < startX - 18 || Math.abs(y) > 95) break;
  }
  const finalAngle = Math.round(Math.abs((Math.atan2(vy, vx) * 180) / Math.PI));
  return { pts, finalAngle };
}

function drawArrow(ctx, x1, y1, x2, y2, col) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = col;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 7 * Math.cos(ang - 0.45), y2 - 7 * Math.sin(ang - 0.45));
  ctx.lineTo(x2 - 7 * Math.cos(ang + 0.45), y2 - 7 * Math.sin(ang + 0.45));
  ctx.closePath();
  ctx.fillStyle = col;
  ctx.fill();
}

export default function ThomsonVsRutherfordSim({ isDark }) {
  const [mode, setMode] = useState('aim');
  const [aimB, setAimB] = useState(0);
  const [fireTick, setFireTick] = useState(0);

  const thomRef = useRef(null);
  const ruthRef = useRef(null);
  const simRef = useRef({
    mode: 'aim',
    aimB: 0,
    thomP: [],
    ruthP: [],
    waitFrames: 0,
    tick: 0,
    beamIdx: 0,
    orbE: [
      { r: 46, a: 0.5, spd: 0.024 },
      { r: 62, a: 2.4, spd: -0.017 },
      { r: 72, a: 4.5, spd: 0.013 },
    ],
  });

  useEffect(() => {
    const s = simRef.current;
    s.mode = mode;
    s.aimB = aimB;
    s.thomP = [];
    s.ruthP = [];
    s.waitFrames = 0;
    if (mode === 'aim') {
      const cvs = ruthRef.current;
      const W = cvs ? cvs.clientWidth || 260 : 260;
      const cx = W * 0.54;
      const startX = -Math.min(115, cx - 22);
      s.thomP.push({ x: startX, y: aimB, vx: V0, vy: 0, trail: [] });
      s.ruthP.push({ x: startX, y: aimB, vx: V0, vy: 0, trail: [] });
    }
  }, [mode, aimB, fireTick]);

  useEffect(() => {
    let rafId = 0;
    const getVar = (name, fb) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb;

    const sizeCvs = (cvs, ctx) => {
      const W = cvs.clientWidth || 260;
      const H = 200;
      const dpr = window.devicePixelRatio || 1;
      if (cvs.width !== Math.round(W * dpr) || cvs.height !== Math.round(H * dpr)) {
        cvs.width = Math.round(W * dpr);
        cvs.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      const cx = W * 0.54;
      const cy = H * 0.48;
      const startX = -Math.min(115, cx - 22);
      return { W, H, cx, cy, startX };
    };

    const animate = () => {
      const cT = thomRef.current;
      const cR = ruthRef.current;
      if (!cT || !cR) return;
      const ctxT = cT.getContext('2d');
      const ctxR = cR.getContext('2d');
      const s = simRef.current;

      const cDanger = getVar('--danger', '#dc2626');
      const cWarn = getVar('--warning', '#d97706');
      const cPri = getVar('--primary', '#2563eb');
      const cOk = getVar('--success', '#059669');
      const cBorder = getVar('--border', '#94a3b8');
      const cMuted = getVar('--muted', '#64748b');

      const layoutT = sizeCvs(cT, ctxT);
      const layoutR = sizeCvs(cR, ctxR);

      s.tick++;
      if (s.mode === 'beam') {
        if (s.tick % 18 === 0 && s.ruthP.length < 10) {
          const b = BEAM_PATTERN[s.beamIdx % BEAM_PATTERN.length];
          s.beamIdx++;
          s.thomP.push({ x: layoutT.startX, y: b, vx: V0, vy: 0, trail: [] });
          s.ruthP.push({ x: layoutR.startX, y: b, vx: V0, vy: 0, trail: [] });
        }
      } else if (s.thomP.length === 0 && s.ruthP.length === 0) {
        s.waitFrames++;
        if (s.waitFrames > 18) {
          s.waitFrames = 0;
          s.thomP.push({ x: layoutT.startX, y: s.aimB, vx: V0, vy: 0, trail: [] });
          s.ruthP.push({ x: layoutR.startX, y: s.aimB, vx: V0, vy: 0, trail: [] });
        }
      }

      // --- DRAW THOMSON ---
      ctxT.clearRect(0, 0, layoutT.W, layoutT.H);
      const grad = ctxT.createRadialGradient(layoutT.cx, layoutT.cy, 4, layoutT.cx, layoutT.cy, 68);
      grad.addColorStop(0, 'rgba(239, 68, 68, 0.28)');
      grad.addColorStop(1, 'rgba(239, 68, 68, 0.08)');
      ctxT.beginPath();
      ctxT.arc(layoutT.cx, layoutT.cy, 68, 0, Math.PI * 2);
      ctxT.fillStyle = grad;
      ctxT.fill();
      ctxT.strokeStyle = cDanger;
      ctxT.lineWidth = 1.3;
      ctxT.stroke();

      ctxT.font = 'bold 12px monospace';
      ctxT.fillStyle = cDanger;
      ctxT.globalAlpha = 0.55;
      [[-42, -4], [-20, -40], [22, -38], [42, -2], [-20, 40], [22, 40], [0, 5]].forEach(([px, py]) => {
        ctxT.fillText('+', layoutT.cx + px - 3, layoutT.cy + py + 4);
      });
      ctxT.globalAlpha = 1;

      PUDDING_SEEDS.forEach(([sx, sy]) => {
        ctxT.beginPath();
        ctxT.arc(layoutT.cx + sx, layoutT.cy + sy, 3.8, 0, Math.PI * 2);
        ctxT.fillStyle = cPri;
        ctxT.fill();
      });

      if (s.mode === 'aim') {
        ctxT.beginPath();
        ctxT.moveTo(14, layoutT.cy + s.aimB);
        ctxT.lineTo(layoutT.W - 6, layoutT.cy + s.aimB);
        ctxT.strokeStyle = cOk;
        ctxT.lineWidth = 1.2;
        ctxT.setLineDash([4, 4]);
        ctxT.stroke();
        ctxT.setLineDash([]);
        ctxT.fillStyle = cWarn;
        ctxT.fillRect(4, layoutT.cy + s.aimB - 4, 12, 8);
      }

      for (let i = s.thomP.length - 1; i >= 0; i--) {
        const p = s.thomP[i];
        p.x += p.vx;
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 46) p.trail.shift();

        if (p.trail.length > 1) {
          ctxT.beginPath();
          ctxT.moveTo(layoutT.cx + p.trail[0].x, layoutT.cy + p.trail[0].y);
          for (let t = 1; t < p.trail.length; t++) {
            ctxT.lineTo(layoutT.cx + p.trail[t].x, layoutT.cy + p.trail[t].y);
          }
          ctxT.strokeStyle = cOk;
          ctxT.lineWidth = 2.2;
          ctxT.stroke();
        }
        ctxT.beginPath();
        ctxT.arc(layoutT.cx + p.x, layoutT.cy + p.y, 5, 0, Math.PI * 2);
        ctxT.fillStyle = cWarn;
        ctxT.fill();
        ctxT.fillStyle = '#ffffff';
        ctxT.font = 'bold 10px sans-serif';
        ctxT.textAlign = 'center';
        ctxT.fillText('α', layoutT.cx + p.x, layoutT.cy + p.y + 3);
        ctxT.textAlign = 'left';

        if (layoutT.cx + p.x > layoutT.W + 14) s.thomP.splice(i, 1);
      }

      ctxT.font = '12px "Noto Sans Bengali", sans-serif';
      ctxT.fillStyle = cMuted;
      ctxT.fillText('ছড়ানো (+) চার্জ → কোনো বাধা নেই (০°)', 8, layoutT.H - 7);

      // --- DRAW RUTHERFORD ---
      ctxR.clearRect(0, 0, layoutR.W, layoutR.H);
      ctxR.beginPath();
      ctxR.arc(layoutR.cx, layoutR.cy, 68, 0, Math.PI * 2);
      ctxR.strokeStyle = cBorder;
      ctxR.lineWidth = 1.1;
      ctxR.setLineDash([4, 4]);
      ctxR.stroke();
      ctxR.setLineDash([]);

      s.orbE.forEach((oe) => {
        oe.a += oe.spd;
        ctxR.beginPath();
        ctxR.arc(layoutR.cx + oe.r * Math.cos(oe.a), layoutR.cy + oe.r * Math.sin(oe.a), 3.1, 0, Math.PI * 2);
        ctxR.fillStyle = cPri;
        ctxR.fill();
      });

      const ng = ctxR.createRadialGradient(layoutR.cx, layoutR.cy, 1, layoutR.cx, layoutR.cy, 17);
      ng.addColorStop(0, 'rgba(239, 68, 68, 0.95)');
      ng.addColorStop(0.45, 'rgba(239, 68, 68, 0.35)');
      ng.addColorStop(1, 'rgba(239, 68, 68, 0)');
      ctxR.beginPath();
      ctxR.arc(layoutR.cx, layoutR.cy, 17, 0, Math.PI * 2);
      ctxR.fillStyle = ng;
      ctxR.fill();

      ctxR.beginPath();
      ctxR.arc(layoutR.cx, layoutR.cy, 6.5, 0, Math.PI * 2);
      ctxR.fillStyle = cDanger;
      ctxR.fill();
      ctxR.fillStyle = '#ffffff';
      ctxR.font = 'bold 11px monospace';
      ctxR.textAlign = 'center';
      ctxR.fillText('+', layoutR.cx, layoutR.cy + 4);
      ctxR.textAlign = 'left';

      ctxR.font = '12px "Noto Sans Bengali", sans-serif';
      ctxR.fillStyle = cDanger;
      ctxR.fillText('নিউক্লিয়াস', layoutR.cx + 10, layoutR.cy + 16);

      if (s.mode === 'aim') {
        const { pts, finalAngle } = predictPath(s.aimB, layoutR.startX, layoutR.W - layoutR.cx + 10);
        ctxR.beginPath();
        ctxR.moveTo(layoutR.cx + pts[0].x, layoutR.cy + pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctxR.lineTo(layoutR.cx + pts[i].x, layoutR.cy + pts[i].y);
        }
        ctxR.strokeStyle = finalAngle > 120 ? cDanger : finalAngle > 25 ? cWarn : cOk;
        ctxR.lineWidth = 1.3;
        ctxR.setLineDash([4, 4]);
        ctxR.stroke();
        ctxR.setLineDash([]);
        ctxR.fillStyle = cWarn;
        ctxR.fillRect(4, layoutR.cy + s.aimB - 4, 12, 8);
      }

      const sub = 8;
      const dt = 1 / sub;
      for (let i = s.ruthP.length - 1; i >= 0; i--) {
        const p = s.ruthP[i];
        let lastAcc = { ax: 0, ay: 0, mag: 0 };
        for (let k = 0; k < sub; k++) {
          const a1 = coulombAcc(p.x, p.y);
          const xn = p.x + p.vx * dt + 0.5 * a1.ax * dt * dt;
          const yn = p.y + p.vy * dt + 0.5 * a1.ay * dt * dt;
          const a2 = coulombAcc(xn, yn);
          p.vx += 0.5 * (a1.ax + a2.ax) * dt;
          p.vy += 0.5 * (a1.ay + a2.ay) * dt;
          p.x = xn;
          p.y = yn;
          lastAcc = a2;
        }
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 56) p.trail.shift();

        const isRebound = p.vx < -0.15;
        const isBent = Math.abs(p.vy) > 0.35;
        const trCol = isRebound ? cDanger : isBent ? cWarn : cOk;

        if (p.trail.length > 1) {
          ctxR.beginPath();
          ctxR.moveTo(layoutR.cx + p.trail[0].x, layoutR.cy + p.trail[0].y);
          for (let t = 1; t < p.trail.length; t++) {
            ctxR.lineTo(layoutR.cx + p.trail[t].x, layoutR.cy + p.trail[t].y);
          }
          ctxR.strokeStyle = trCol;
          ctxR.lineWidth = 2.2;
          ctxR.stroke();
        }

        if (lastAcc.mag > 0.045) {
          const fLen = Math.min(36, lastAcc.mag * 135);
          const angF = Math.atan2(lastAcc.ay, lastAcc.ax);
          drawArrow(
            ctxR,
            layoutR.cx + p.x,
            layoutR.cy + p.y,
            layoutR.cx + p.x + Math.cos(angF) * fLen,
            layoutR.cy + p.y + Math.sin(angF) * fLen,
            cDanger
          );
        }

        ctxR.beginPath();
        ctxR.arc(layoutR.cx + p.x, layoutR.cy + p.y, 5, 0, Math.PI * 2);
        ctxR.fillStyle = isRebound ? cDanger : cWarn;
        ctxR.fill();
        ctxR.fillStyle = '#ffffff';
        ctxR.font = 'bold 10px sans-serif';
        ctxR.textAlign = 'center';
        ctxR.fillText('α', layoutR.cx + p.x, layoutR.cy + p.y + 3);
        ctxR.textAlign = 'left';

        const px = layoutR.cx + p.x;
        const py = layoutR.cy + p.y;
        if (px > layoutR.W + 14 || px < -14 || py < -14 || py > layoutR.H + 14) {
          s.ruthP.splice(i, 1);
        }
      }

      ctxR.font = '12px "Noto Sans Bengali", sans-serif';
      ctxR.fillStyle = cMuted;
      ctxR.fillText('লাল তীর = (+) ও (+) বিকর্ষণ বল', 8, layoutR.H - 7);

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isDark]);

  const absB = Math.abs(aimB);
  const { finalAngle } = predictPath(aimB, -110, 125);
  const insight =
    mode === 'beam'
      ? 'রশ্মি তুলনা: থমসনে ১০০% α-কণা সোজা পার হয়ে যায়। রাদারফোর্ডে বেশিরভাগ ফাঁকা জায়গা দিয়ে সোজা যায়, কাছেরগুলো বেঁকে যায়, আর কেন্দ্রের সোজা কণা ১৮০° ফিরে আসে!'
      : absB <= 2
      ? 'কেন্দ্র বরাবর (b = 0): থমসনে চার্জ পাতলা বলে সোজা ভেদ করে; রাদারফোর্ডে ভারী (+) নিউক্লিয়াসের তীব্র বিকর্ষণে থেমে গিয়ে ১৮০° উল্টো ফিরে আসে!'
      : absB <= 24
      ? 'নিউক্লিয়াসের পাশ দিয়ে: থমসনে কোনো বাধা নেই (০°), কিন্তু রাদারফোর্ডে (+) ও (+) বিকর্ষণ বলের ধাক্কায় তীব্র কোণে বেঁকে যায়!'
      : 'ফাঁকা জায়গা দিয়ে (নিউক্লিয়াস থেকে দূরে): রাদারফোর্ডের পরমাণুর ৯৯% স্থানই ফাঁকা—তাই এখানে α-কণা প্রায় সোজাই বেরিয়ে যায়!';

  const badgeCol =
    mode === 'beam' ? 'var(--primary)' : absB <= 2 ? 'var(--danger)' : absB <= 24 ? 'var(--warning)' : 'var(--success)';

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setMode('aim')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === 'aim'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            নিজে লক্ষ্য ঠিক করো
          </button>
          <button
            type="button"
            onClick={() => setMode('beam')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
              mode === 'beam'
                ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
            }`}
          >
            একসাথে রশ্মি চালাও
          </button>
        </div>

        {mode === 'aim' && (
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2">
              <span className="text-xs text-[var(--muted)]">কেন্দ্র থেকে দূরত্ব (b):</span>
              <input
                type="range"
                min="-60"
                max="60"
                step="1"
                value={aimB}
                onChange={(ev) => setAimB(+ev.target.value)}
                className="w-24 sm:w-28"
              />
              <span className="font-mono font-bold text-xs text-[var(--primary)] w-14 text-right">
                {absB === 0 ? '0 (সোজা)' : `${absB} px`}
              </span>
            </label>
            <button
              type="button"
              onClick={() => setFireTick((v) => v + 1)}
              className="min-h-[38px] px-3 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-fg)] cursor-pointer"
            >
              আবার ছোড়ো
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2">
          <div className="flex items-center justify-between px-1 pb-1.5 text-xs">
            <span className="font-bold text-[var(--warning)]">১. থমসন মডেল (১৮৯৮)</span>
            <span className="text-[var(--muted)]">তরমুজ / প্লাম পুডিং</span>
          </div>
          <canvas ref={thomRef} className="w-full block rounded" style={{ height: '200px' }} />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-2">
          <div className="flex items-center justify-between px-1 pb-1.5 text-xs">
            <span className="font-bold text-[var(--danger)]">২. রাদারফোর্ড মডেল (১৯১১)</span>
            <span className="text-[var(--muted)]">ফাঁকা স্থান + ভারী নিউক্লিয়াস</span>
          </div>
          <canvas ref={ruthRef} className="w-full block rounded" style={{ height: '200px' }} />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border border-[var(--card-border)] bg-[var(--card)] text-xs">
        <span className="text-[var(--fg)] leading-relaxed">{insight}</span>
        <span
          className="font-mono font-bold px-2.5 py-1 rounded-md shrink-0"
          style={{
            color: badgeCol,
            backgroundColor: `color-mix(in srgb, ${badgeCol} 16%, transparent)`,
          }}
        >
          {mode === 'beam' ? 'লাইভ রশ্মি তুলনা' : `রাদারফোর্ড বিচ্যুতি: ${finalAngle}°`}
        </span>
      </div>
    </div>
  );
}
