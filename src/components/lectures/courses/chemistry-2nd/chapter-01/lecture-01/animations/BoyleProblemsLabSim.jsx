"use client";

import React, { useEffect, useRef, useState } from 'react';

const TABS = [
  { id: 'marble', label: '১. মার্বেল ও গ্যাস' },
  { id: 'cylinder', label: '২. সিলিন্ডার → বেলুন' },
  { id: 'balloon', label: '৩. আকাশে বেলুন ফাটা' },
  { id: 'bubble', label: '৪. হ্রদের বুদবুদ' },
];

export default function BoyleProblemsLabSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  const [tab, setTab] = useState('marble');
  // Tab 1: Marble + Gas (Total at 1 atm = 200 mL => gas at 1 atm = 200 - x)
  const [marbleP, setMarbleP] = useState(1.0);
  const [marbleX, setMarbleX] = useState(10);
  // Tab 2: Cylinder -> Balloons (10 atm, 50 L -> 2 atm, 2 L balloons)
  const [cylMode, setCylMode] = useState('real');
  const [cylFilled, setCylFilled] = useState(40);
  // Tab 3: Rising Balloon (1.8 atm, 2.0 m^3, max 2.222 m^3 -> bursts at 3109 m)
  const [altM, setAltM] = useState(0);
  // Tab 4: Lake Bubble (depth h -> P1 = Patm + h*rho*g; at 72.38 m => r2 = 2 r1, V2 = 8 V1)
  const [depthM, setDepthM] = useState(72.4);
  const [bubbleProgress, setBubbleProgress] = useState(0); // 0 = bottom, 100 = surface

  const stateRef = useRef({
    tab,
    marbleP,
    marbleX,
    cylMode,
    cylFilled,
    altM,
    depthM,
    bubbleProgress,
    isDark,
  });
  stateRef.current = {
    tab,
    marbleP,
    marbleX,
    cylMode,
    cylFilled,
    altM,
    depthM,
    bubbleProgress,
    isDark,
  };

  const particlesRef = useRef(
    Array.from({ length: 26 }, () => ({
      nx: 0.1 + Math.random() * 0.8,
      ny: 0.1 + Math.random() * 0.8,
      vx: (Math.random() - 0.5) * 2.2,
      vy: (Math.random() - 0.5) * 2.2,
    }))
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = performance.now();

    const syncSize = () => {
      const w = Math.max(280, Math.floor(wrap.clientWidth));
      const h = w < 420 ? 270 : 240;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    };

    let dims = syncSize();
    const ro = new ResizeObserver(() => {
      dims = syncSize();
    });
    ro.observe(wrap);

    const draw = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const st = stateRef.current;
      const { w: W, h: H } = dims;
      const dark = st.isDark;

      const pal = {
        fg: dark ? '#f8fafc' : '#0f172a',
        muted: dark ? '#94a3b8' : '#475569',
        border: dark ? '#334155' : '#cbd5e1',
        blue: '#3b82f6',
        green: '#10b981',
        amber: '#f59e0b',
        red: '#ef4444',
        gasBg: dark ? 'rgba(96,165,250,0.14)' : 'rgba(59,130,246,0.10)',
        piston: dark ? '#475569' : '#cbd5e1',
      };

      ctx.clearRect(0, 0, W, H);
      const narrow = W < 420;

      // ================= TAB 1: MARBLE + GAS =================
      if (st.tab === 'marble') {
        const vGas1 = 200 - st.marbleX;
        const vGas2 = vGas1 / st.marbleP;
        const vTot2 = vGas2 + st.marbleX;

        const cylX = narrow ? 16 : 26;
        const cylW = narrow ? Math.floor(W * 0.44) : Math.floor(W * 0.42);
        const cylTop = 32;
        const cylBot = H - 24;
        const cylH = cylBot - cylTop;

        ctx.fillStyle = pal.fg;
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('মার্বেলসহ গ্যাস সিলিন্ডার', cylX, 20);

        const marbleH = (st.marbleX / 220) * cylH;
        const gasH = (vGas2 / 220) * cylH;
        const gasTop = cylBot - marbleH - gasH;

        // Gas region
        ctx.fillStyle = pal.gasBg;
        ctx.fillRect(cylX + 1, gasTop, cylW - 2, gasH);

        // Moving gas particles
        ctx.fillStyle = pal.blue;
        for (const p of particlesRef.current) {
          p.nx += (p.vx * dt * 48) / cylW;
          p.ny += (p.vy * dt * 48) / Math.max(18, gasH);
          if (p.nx < 0.06) { p.nx = 0.06; p.vx = Math.abs(p.vx); }
          if (p.nx > 0.94) { p.nx = 0.94; p.vx = -Math.abs(p.vx); }
          if (p.ny < 0.08) { p.ny = 0.08; p.vy = Math.abs(p.vy); }
          if (p.ny > 0.92) { p.ny = 0.92; p.vy = -Math.abs(p.vy); }
          ctx.beginPath();
          ctx.arc(cylX + p.nx * cylW, gasTop + p.ny * gasH, 2.7, 0, Math.PI * 2);
          ctx.fill();
        }

        // Solid marbles layer (incompressible!)
        const mTop = cylBot - marbleH;
        ctx.fillStyle = dark ? 'rgba(245,158,11,0.22)' : 'rgba(245,158,11,0.18)';
        ctx.fillRect(cylX + 1, mTop, cylW - 2, marbleH);

        const rM = Math.max(4.5, Math.min(8, marbleH * 0.42));
        const cols = Math.max(3, Math.floor((cylW - 10) / (rM * 2.1)));
        const rows = Math.max(1, Math.floor(marbleH / (rM * 1.9)));
        ctx.fillStyle = pal.amber;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const mx = cylX + 8 + rM + c * ((cylW - 16 - 2 * rM) / Math.max(1, cols - 1));
            const my = cylBot - rM - 2 - r * (rM * 1.85);
            if (my - rM >= mTop - 1) {
              ctx.beginPath();
              ctx.arc(mx, my, rM - 0.6, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Piston
        ctx.fillStyle = pal.piston;
        ctx.fillRect(cylX + 1, gasTop - 11, cylW - 2, 11);
        ctx.strokeStyle = pal.fg;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cylX, cylTop);
        ctx.lineTo(cylX, cylBot);
        ctx.lineTo(cylX + cylW, cylBot);
        ctx.lineTo(cylX + cylW, cylTop);
        ctx.stroke();

        // Info panel on right
        const rx = cylX + cylW + (narrow ? 12 : 24);
        const rw = W - rx - 12;
        ctx.fillStyle = pal.fg;
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('কী ঘটছে?', rx, 40);

        const bars = [
          { lbl: `গ্যাস (সংকুচিত হয়)`, val: vGas2, max: 200, col: pal.blue },
          { lbl: `মার্বেল (স্থির x)`, val: st.marbleX, max: 200, col: pal.amber },
          { lbl: `মোট আয়তন`, val: vTot2, max: 200, col: pal.green },
        ];
        bars.forEach((b, idx) => {
          const y = 62 + idx * 48;
          ctx.fillStyle = pal.muted;
          ctx.font = '11px "Noto Sans Bengali", sans-serif';
          ctx.fillText(`${b.lbl}: ${b.val.toFixed(1)} mL`, rx, y);
          ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
          ctx.fillRect(rx, y + 6, rw, 12);
          ctx.fillStyle = b.col;
          ctx.fillRect(rx, y + 6, Math.max(4, (b.val / b.max) * rw), 12);
        });

        ctx.fillStyle = pal.muted;
        ctx.font = '11px "Noto Sans Bengali", sans-serif';
        ctx.fillText('চাপ বাড়লেও মার্বেলের x স্থির!', rx, H - 18);
      }

      // ================= TAB 2: CYLINDER -> BALLOONS =================
      else if (st.tab === 'cylinder') {
        const maxB = st.cylMode === 'real' ? 100 : 125;
        const filled = Math.min(st.cylFilled, maxB);
        // Initial P1*V1 = 10 * 50 = 500 L·atm. Each balloon takes 2*2 = 4 L·atm.
        const remPV = Math.max(0, 500 - filled * 4);
        const curCylP = remPV / 50; // atm inside 50 L cylinder

        const tankX = narrow ? 16 : 26;
        const tankW = narrow ? 78 : 96;
        const tankTop = 44;
        const tankBot = H - 30;
        const tankH = tankBot - tankTop;

        ctx.fillStyle = pal.fg;
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('সিলিন্ডার (50 L)', tankX, 24);

        // Cylinder body
        ctx.fillStyle = dark ? 'rgba(59,130,246,0.14)' : 'rgba(59,130,246,0.09)';
        ctx.strokeStyle = pal.fg;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(tankX, tankTop, tankW, tankH, 14);
        ctx.fill();
        ctx.stroke();

        // Pressure fill bar inside cylinder
        const fillH = Math.max(0, (curCylP / 10) * (tankH - 12));
        ctx.fillStyle = curCylP <= 2.01 ? pal.amber : pal.blue;
        ctx.globalAlpha = 0.35;
        ctx.fillRect(tankX + 4, tankBot - 6 - fillH, tankW - 8, fillH);
        ctx.globalAlpha = 1;

        // Pressure text inside cylinder
        ctx.fillStyle = pal.fg;
        ctx.font = '700 13px monospace';
        ctx.fillText(`${curCylP.toFixed(1)} atm`, tankX + 10, tankTop + tankH / 2 - 4);
        ctx.fillStyle = pal.muted;
        ctx.font = '11px "Noto Sans Bengali", sans-serif';
        ctx.fillText(curCylP <= 2.01 && st.cylMode === 'real' ? 'চাপ সমান!' : 'ভেতরের চাপ', tankX + 10, tankTop + tankH / 2 + 14);

        // Pipe to balloon grid
        const gridX = tankX + tankW + (narrow ? 16 : 30);
        const gridW = W - gridX - 14;

        ctx.strokeStyle = pal.muted;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tankX + tankW, tankTop + 34);
        ctx.lineTo(gridX - 6, tankTop + 34);
        ctx.stroke();

        ctx.fillStyle = pal.fg;
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText(`ভর্তি বেলুন (2 atm, 2 L): ${filled} / ${maxB}টি`, gridX, 24);

        // Draw mini balloons grid (representing 125 slots: 25 per row x 5 rows, or scaled cleanly)
        const totalSlots = 125;
        const cols = narrow ? 15 : 25;
        const rows = Math.ceil(totalSlots / cols);
        const cellW = gridW / cols;
        const cellH = Math.min(20, (H - 86) / rows);
        const br = Math.max(3, Math.min(cellW, cellH) * 0.38);

        for (let i = 0; i < totalSlots; i++) {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const bx = gridX + c * cellW + cellW / 2;
          const by = 44 + r * cellH + cellH / 2;

          if (i < filled) {
            ctx.fillStyle = pal.green;
          } else if (st.cylMode === 'real' && i >= 100) {
            ctx.fillStyle = dark ? 'rgba(245,158,11,0.35)' : 'rgba(245,158,11,0.45)';
          } else {
            ctx.fillStyle = dark ? 'rgba(148,163,184,0.22)' : 'rgba(148,163,184,0.32)';
          }
          ctx.beginPath();
          ctx.arc(bx, by, br, 0, Math.PI * 2);
          ctx.fill();
        }

        // Bottom caption
        ctx.fillStyle = pal.muted;
        ctx.font = '11px "Noto Sans Bengali", sans-serif';
        const cap =
          st.cylMode === 'real'
            ? 'হলুদ ২৫টি বেলুনের গ্যাস (50 L, 2 atm) সিলিন্ডারে আটকে থাকে!'
            : 'পাম্প দিয়ে পুরো 50 L খালি করলে মোট 125টি বেলুন ভরা যায়।';
        ctx.fillText(cap, gridX, H - 14);
      }

      // ================= TAB 3: RISING BALLOON =================
      else if (st.tab === 'balloon') {
        // P1 = 1.8 atm = 1368 mmHg; drops 0.044 mmHg/m; bursts at 3109.1 m (P2=1.62 atm, V2=2.222 m^3)
        const pMmHg = Math.max(100, 1368 - st.altM * 0.044);
        const pAtm = pMmHg / 760;
        const vCur = (1.8 * 2.0) / pAtm;
        const burst = st.altM >= 3109;

        // Sky gradient background
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, dark ? '#0c1938' : '#dbeafe');
        grad.addColorStop(1, dark ? '#1e293b' : '#f0f9ff');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Ground strip
        ctx.fillStyle = dark ? '#14532d' : '#86efac';
        ctx.fillRect(0, H - 22, W, 22);

        // Altitude ruler on left
        const rulerX = 24;
        const topY = 26;
        const botY = H - 26;
        ctx.strokeStyle = pal.muted;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(rulerX, topY);
        ctx.lineTo(rulerX, botY);
        ctx.stroke();

        // Burst threshold line (3109 m out of 3500 m)
        const burstY = botY - (3109 / 3500) * (botY - topY);
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = pal.red;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(rulerX, burstY);
        ctx.lineTo(W - 14, burstY);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = pal.red;
        ctx.font = '600 11px "Noto Sans Bengali", sans-serif';
        ctx.fillText('ফাটার সীমা: 3109 m (1.62 atm)', rulerX + 6, burstY - 5);

        // Balloon position & radius
        const frac = Math.min(1, st.altM / 3500);
        const bx = narrow ? W * 0.34 : W * 0.36;
        const by = botY - 18 - frac * (botY - topY - 26);
        const bRad = Math.min(34, 18 + ((vCur - 2.0) / 0.25) * 14);

        if (!burst) {
          // String
          ctx.strokeStyle = pal.muted;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(bx, by + bRad);
          ctx.lineTo(bx, by + bRad + 16);
          ctx.stroke();

          // Balloon body
          ctx.fillStyle = vCur > 2.18 ? pal.amber : pal.blue;
          ctx.beginPath();
          ctx.arc(bx, by, bRad, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = dark ? '#f8fafc' : '#1e3a8a';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.font = '600 11px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`${vCur.toFixed(2)}`, bx, by + 4);
          ctx.textAlign = 'left';
        } else {
          // POP! Burst starburst
          ctx.strokeStyle = pal.red;
          ctx.lineWidth = 2.4;
          for (let i = 0; i < 10; i++) {
            const ang = (i / 10) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(bx + Math.cos(ang) * 10, by + Math.sin(ang) * 10);
            ctx.lineTo(bx + Math.cos(ang) * 28, by + Math.sin(ang) * 28);
            ctx.stroke();
          }
          ctx.fillStyle = pal.red;
          ctx.font = '700 14px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('POP!', bx, by + 5);
          ctx.textAlign = 'left';
        }

        // Telemetry card on right
        const tx = narrow ? W * 0.54 : W * 0.58;
        ctx.fillStyle = pal.fg;
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText(`উচ্চতা H = ${st.altM} m`, tx, 78);
        ctx.fillStyle = pal.muted;
        ctx.font = '12px monospace';
        ctx.fillText(`P = ${pAtm.toFixed(3)} atm`, tx, 100);
        ctx.fillText(`V = ${burst ? '2.222 (ফেটেছে!)' : vCur.toFixed(3) + ' m³'}`, tx, 122);
        ctx.fillText(`সর্বোচ্চ V₂ = 2.222 m³`, tx, 144);
        ctx.fillStyle = burst ? pal.red : pal.green;
        ctx.font = '600 11px "Noto Sans Bengali", sans-serif';
        ctx.fillText(burst ? 'রাবার আর চাপ সহ্য করতে পারেনি!' : 'উপরে উঠলে চাপ কমে, আয়তন বাড়ে', tx, 168);
      }

      // ================= TAB 4: LAKE BUBBLE =================
      else {
        const Patm = 101325;
        const rho = 1000;
        const g = 9.8;
        const curDepth = st.depthM * (1 - st.bubbleProgress / 100);
        const Pbot = Patm + st.depthM * rho * g;
        const Pcur = Patm + curDepth * rho * g;
        const vRatio = Pbot / Pcur;
        const rRatio = Math.cbrt(vRatio);

        // Sky + Water
        const surfaceY = 48;
        ctx.fillStyle = dark ? '#0f172a' : '#e0f2fe';
        ctx.fillRect(0, 0, W, surfaceY);

        const wGrad = ctx.createLinearGradient(0, surfaceY, 0, H);
        wGrad.addColorStop(0, dark ? '#1d4ed8' : '#38bdf8');
        wGrad.addColorStop(1, dark ? '#172554' : '#0369a1');
        ctx.fillStyle = wGrad;
        ctx.fillRect(0, surfaceY, W, H - surfaceY);

        // Surface line
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, surfaceY);
        ctx.lineTo(W, surfaceY);
        ctx.stroke();

        ctx.fillStyle = pal.fg;
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText('পানির উপরিতল (P₂ = 1 atm)', 14, 28);

        // Bubble position
        const botY = H - 24;
        const by = botY - (st.bubbleProgress / 100) * (botY - surfaceY - 22);
        const bx = narrow ? W * 0.28 : W * 0.30;
        const rPx = Math.min(34, 11 * rRatio);

        ctx.fillStyle = 'rgba(255,255,255,0.32)';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(bx, by, rPx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Highlight dot on bubble
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.beginPath();
        ctx.arc(bx - rPx * 0.32, by - rPx * 0.32, Math.max(2, rPx * 0.18), 0, Math.PI * 2);
        ctx.fill();

        // Depth info on right
        const ix = narrow ? W * 0.48 : W * 0.52;
        ctx.fillStyle = '#ffffff';
        ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
        ctx.fillText(`বর্তমান গভীরতা: ${curDepth.toFixed(1)} m`, ix, 82);
        ctx.font = '12px monospace';
        ctx.fillText(`চাপ P = ${(Pcur / Patm).toFixed(2)} atm`, ix, 106);
        ctx.fillText(`আয়তন V / V₁ = ${vRatio.toFixed(2)} গুণ`, ix, 130);
        ctx.fillText(`ব্যাসার্ধ r / r₁ = ${rRatio.toFixed(2)} গুণ`, ix, 154);
        ctx.font = '11px "Noto Sans Bengali", sans-serif';
        ctx.fillStyle = '#fef08a';
        ctx.fillText('ব্যাসার্ধ দ্বিগুণ ⇒ আয়তন 2³ = 8 গুণ!', ix, 182);
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const maxB = cylMode === 'real' ? 100 : 125;
  const clampedFilled = Math.min(cylFilled, maxB);
  const vGas1 = 200 - marbleX;
  const vGas2 = vGas1 / marbleP;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      {/* 4 Scenario Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 border-b border-[var(--card-border)]">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`min-h-[38px] shrink-0 px-3 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              tab === t.id
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Dynamic Controls */}
      {tab === 'marble' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <label className="space-y-1">
            <div className="flex justify-between text-[var(--muted)]">
              <span>প্রযুক্ত চাপ (P)</span>
              <span className="font-mono font-semibold text-[var(--fg)]">{marbleP.toFixed(1)} atm</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="4.0"
              step="0.1"
              value={marbleP}
              onChange={(e) => setMarbleP(parseFloat(e.target.value))}
            />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between text-[var(--muted)]">
              <span>মার্বেলের স্থির আয়তন (x)</span>
              <span className="font-mono font-semibold text-[var(--fg)]">{marbleX} mL</span>
            </div>
            <input
              type="range"
              min="10"
              max="60"
              step="5"
              value={marbleX}
              onChange={(e) => setMarbleX(parseInt(e.target.value, 10))}
            />
          </label>
        </div>
      )}

      {tab === 'cylinder' && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCylMode('real')}
              className={`min-h-[38px] px-3 rounded-lg font-semibold border cursor-pointer ${
                cylMode === 'real'
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                  : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
              }`}
            >
              বাস্তব কেস (সর্বোচ্চ 100টি)
            </button>
            <button
              type="button"
              onClick={() => setCylMode('theo')}
              className={`min-h-[38px] px-3 rounded-lg font-semibold border cursor-pointer ${
                cylMode === 'theo'
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                  : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
              }`}
            >
              সম্পূর্ণ খালি (125টি)
            </button>
          </div>
          <label className="flex-1 space-y-1">
            <div className="flex justify-between text-[var(--muted)]">
              <span>ভর্তি বেলুন সংখ্যা (n)</span>
              <span className="font-mono font-semibold text-[var(--fg)]">{clampedFilled} / {maxB}</span>
            </div>
            <input
              type="range"
              min="0"
              max={maxB}
              step="1"
              value={clampedFilled}
              onChange={(e) => setCylFilled(parseInt(e.target.value, 10))}
            />
          </label>
        </div>
      )}

      {tab === 'balloon' && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <label className="flex-1 space-y-1">
            <div className="flex justify-between text-[var(--muted)]">
              <span>ভূপৃষ্ঠ থেকে উচ্চতা (H)</span>
              <span className="font-mono font-semibold text-[var(--fg)]">{altM} m</span>
            </div>
            <input
              type="range"
              min="0"
              max="3500"
              step="10"
              value={altM}
              onChange={(e) => setAltM(parseInt(e.target.value, 10))}
            />
          </label>
          <button
            type="button"
            onClick={() => setAltM(3110)}
            className="min-h-[38px] px-3 rounded-lg font-semibold border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer shrink-0"
          >
            ফাটার উচ্চতায় নাও (3109 m)
          </button>
        </div>
      )}

      {tab === 'bubble' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <label className="space-y-1">
            <div className="flex justify-between text-[var(--muted)]">
              <span>হ্রদের গভীরতা (h)</span>
              <span className="font-mono font-semibold text-[var(--fg)]">{depthM.toFixed(1)} m</span>
            </div>
            <input
              type="range"
              min="10"
              max="90"
              step="0.2"
              value={depthM}
              onChange={(e) => setDepthM(parseFloat(e.target.value))}
            />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between text-[var(--muted)]">
              <span>বুদবুদের ওপরের দিকে যাত্রা</span>
              <span className="font-mono font-semibold text-[var(--fg)]">{bubbleProgress}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={bubbleProgress}
              onChange={(e) => setBubbleProgress(parseInt(e.target.value, 10))}
            />
          </label>
        </div>
      )}

      {/* Canvas */}
      <div ref={wrapRef} className="w-full overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
        <canvas ref={canvasRef} className="block w-full" />
      </div>

      {/* Live Formula Bar */}
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-3 py-2 text-xs font-mono text-[var(--fg)] leading-relaxed">
        {tab === 'marble' && (
          <>
            P₁(V₁ − x) = P₂(V₂ − x) ⇒ 1 × ({200} − {marbleX}) = {marbleP.toFixed(1)} × ({(vGas2 + marbleX).toFixed(1)} − {marbleX}) = {vGas1} mL·atm
          </>
        )}
        {tab === 'cylinder' && (
          cylMode === 'real' ? (
            <>বাস্তব সূত্র: n = (P₁ − P₂)V₁ / (P₂Vb) = (10 − 2)×50 / (2×2) = 100টি (50 L গ্যাস 2 atm-এ সিলিন্ডারে থাকে)</>
          ) : (
            <>তাত্ত্বিক সূত্র: n = P₁V₁ / (P₂Vb) = (10×50) / (2×2) = 125টি (পুরো সিলিন্ডার 0 atm খালি ধরলে)</>
          )
        )}
        {tab === 'balloon' && (
          <>V₂ = 2.0 × (10/9) = 2.222 m³ · P₂ = 1.62 atm · ΔP = 0.18 atm = 136.8 mmHg · H = 136.8 / 0.044 = 3109.1 m</>
        )}
        {tab === 'bubble' && (
          <>P₁ = Pₐₜₘ + hρg · V₂/V₁ = (r₂/r₁)³ · h = 72.38 m হলে ওপরিতলে ব্যাসার্ধ 2 গুণ এবং আয়তন 2³ = 8 গুণ হয়</>
        )}
      </div>
    </div>
  );
}
