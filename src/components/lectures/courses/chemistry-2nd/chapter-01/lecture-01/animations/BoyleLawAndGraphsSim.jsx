"use client";

import React, { useEffect, useRef, useState } from 'react';

const TEMPS = [
  { label: 'T₁', K: 22800, color: '#3b82f6' },
  { label: 'T₂', K: 30400, color: '#10b981' },
  { label: 'T₃', K: 38000, color: '#f59e0b' },
];

const GRAPHS = [
  { id: 'vp', label: 'V বনাম P', title: 'V বনাম P (অধিবৃত্ত)', xLbl: 'P (mmHg)', yLbl: 'V (mL)' },
  { id: 'v_invp', label: 'V বনাম 1/P', title: 'V বনাম 1/P (মূলবিন্দুগামী সরলরেখা)', xLbl: '1/P', yLbl: 'V (mL)' },
  { id: 'pv_p', label: 'PV বনাম P', title: 'PV বনাম P (X-অক্ষের সমান্তরাল)', xLbl: 'P (mmHg)', yLbl: 'PV = K' },
  { id: 'logp_logv', label: 'logP বনাম logV', title: 'logP বনাম logV (ঢাল = −1, θ = 135°)', xLbl: 'log V', yLbl: 'log P' },
  { id: 'pv2_v', label: 'PV² বনাম V', title: 'PV² বনাম V (সরলরেখা, ঢাল = K)', xLbl: 'V (mL)', yLbl: 'PV²' },
  { id: 'pdivv_invv', label: 'P/V বনাম 1/V', title: 'P/V বনাম 1/V (পরাবৃত্ত, y = Kx²)', xLbl: '1/V', yLbl: 'P/V' },
];

export default function BoyleLawAndGraphsSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  const [graph, setGraph] = useState('vp');
  const [dh, setDh] = useState(0);
  const [tIdx, setTIdx] = useState(0);

  const stateRef = useRef({ graph, dh, tIdx, isDark });
  stateRef.current = { graph, dh, tIdx, isDark };

  const particlesRef = useRef(
    Array.from({ length: 24 }, () => ({
      nx: 0.15 + Math.random() * 0.7,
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
      const h = w < 440 ? 440 : 265;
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

      const { graph: gId, dh: curDh, tIdx: ti, isDark: dark } = stateRef.current;
      const { w: W, h: H } = dims;
      const stacked = W < 440;

      const pal = {
        fg: dark ? '#f8fafc' : '#0f172a',
        muted: dark ? '#94a3b8' : '#475569',
        border: dark ? '#334155' : '#cbd5e1',
        grid: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)',
        hg: '#ef4444',
        gasBg: dark ? 'rgba(96,165,250,0.14)' : 'rgba(59,130,246,0.10)',
      };

      ctx.clearRect(0, 0, W, H);

      const curP = 760 + curDh;
      const curK = TEMPS[ti].K;
      const curV = curK / curP;

      // ---- SECTION 1: J-TUBE ----
      const jtW = stacked ? W - 32 : Math.floor(W * 0.36);
      const jtX = stacked ? 16 : 12;
      const jtTop = 30;
      const jtBot = stacked ? 185 : H - 24;

      ctx.fillStyle = pal.fg;
      ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('J-নল পরীক্ষা (P = 760 + Δh)', jtX + 2, 19);

      const cx = jtX + jtW / 2;
      const armGap = Math.min(34, Math.floor(jtW * 0.24));
      const armW = 24;
      const leftX = cx - armGap / 2 - armW;
      const rightX = cx + armGap / 2;
      const bendY = jtBot - 16;
      const closedTop = jtTop + 14;
      const openTop = jtTop + 6;
      const armH = bendY - closedTop;

      // Map gas volume (10..50 mL) to closed-arm height
      const gasFrac = Math.max(0.18, Math.min(0.76, curV / 55));
      const gasH = armH * gasFrac;
      const leftHgTop = closedTop + gasH;

      // Δh scales mercury height on right open arm
      const dhPx = (curDh / 1520) * (armH * 0.62);
      const rightHgTop = Math.max(openTop + 6, leftHgTop - dhPx);

      // Gas fill in closed left arm
      ctx.fillStyle = pal.gasBg;
      ctx.fillRect(leftX + 1, closedTop + 1, armW - 2, gasH - 1);

      // Gas particles
      const sp = 1 + ti * 0.25;
      ctx.fillStyle = TEMPS[ti].color;
      for (const p of particlesRef.current) {
        p.nx += (p.vx * sp * dt * 28) / armW;
        p.ny += (p.vy * sp * dt * 28) / Math.max(20, gasH);
        if (p.nx < 0.14) { p.nx = 0.14; p.vx = Math.abs(p.vx); }
        if (p.nx > 0.86) { p.nx = 0.86; p.vx = -Math.abs(p.vx); }
        if (p.ny < 0.12) { p.ny = 0.12; p.vy = Math.abs(p.vy); }
        if (p.ny > 0.88) { p.ny = 0.88; p.vy = -Math.abs(p.vy); }
        ctx.beginPath();
        ctx.arc(leftX + p.nx * armW, closedTop + p.ny * gasH, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Mercury fill (left arm + bottom U-bend + right arm)
      ctx.fillStyle = pal.hg;
      ctx.fillRect(leftX + 2, leftHgTop, armW - 4, bendY - leftHgTop + 6);
      ctx.fillRect(rightX + 2, rightHgTop, armW - 4, bendY - rightHgTop + 6);
      ctx.fillRect(leftX + 2, bendY - 4, rightX + armW - leftX - 4, 14);

      // Glass tube outline
      ctx.strokeStyle = pal.fg;
      ctx.lineWidth = 1.8;
      // Left closed arm
      ctx.beginPath();
      ctx.moveTo(leftX, bendY + 10);
      ctx.lineTo(leftX, closedTop);
      ctx.lineTo(leftX + armW, closedTop);
      ctx.lineTo(leftX + armW, bendY - 4);
      ctx.lineTo(rightX, bendY - 4);
      ctx.lineTo(rightX, openTop);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(rightX + armW, openTop);
      ctx.lineTo(rightX + armW, bendY + 10);
      ctx.lineTo(leftX, bendY + 10);
      ctx.stroke();

      // Δh bracket on right side if Δh > 30
      if (curDh > 30) {
        const bx = rightX + armW + 7;
        ctx.strokeStyle = pal.muted;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(bx - 3, rightHgTop);
        ctx.lineTo(bx + 3, rightHgTop);
        ctx.moveTo(bx, rightHgTop);
        ctx.lineTo(bx, leftHgTop);
        ctx.moveTo(bx - 3, leftHgTop);
        ctx.lineTo(bx + 3, leftHgTop);
        ctx.stroke();

        ctx.fillStyle = pal.fg;
        ctx.font = '600 11px monospace';
        ctx.fillText('Δh', bx + 5, (rightHgTop + leftHgTop) / 2 + 4);
      }

      // Left arm gas volume label
      ctx.fillStyle = pal.muted;
      ctx.font = '11px monospace';
      ctx.fillText(`V=${curV.toFixed(1)}mL`, Math.max(jtX, leftX - 58), closedTop + Math.max(14, gasH / 2));

      // ---- SECTION 2: GRAPH ----
      const gx0 = stacked ? 44 : jtX + jtW + 46;
      const gx1 = W - 18;
      const gy0 = stacked ? 228 : 34;
      const gy1 = H - 30;
      const gw = Math.max(120, gx1 - gx0);
      const gh = Math.max(110, gy1 - gy0);

      if (stacked) {
        ctx.strokeStyle = pal.border;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(16, 200);
        ctx.lineTo(W - 16, 200);
        ctx.stroke();
      }

      const gMeta = GRAPHS.find((g) => g.id === gId) || GRAPHS[0];
      ctx.fillStyle = pal.fg;
      ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText(gMeta.title, gx0, gy0 - 10);

      // Light grid
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        const yy = gy0 + (gh * i) / 4;
        const xx = gx0 + (gw * i) / 4;
        ctx.beginPath();
        ctx.moveTo(gx0, yy); ctx.lineTo(gx1, yy);
        ctx.moveTo(xx, gy0); ctx.lineTo(xx, gy1);
        ctx.stroke();
      }

      // Axes
      ctx.strokeStyle = pal.fg;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx0, gy1);
      ctx.lineTo(gx1, gy1);
      ctx.stroke();

      // Axis labels
      ctx.fillStyle = pal.muted;
      ctx.font = '11px "Noto Sans Bengali", monospace';
      ctx.fillText(gMeta.xLbl, gx0 + gw / 2 - 20, gy1 + 20);
      ctx.save();
      ctx.translate(gx0 - 28, gy0 + gh / 2 + 16);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(gMeta.yLbl, 0, 0);
      ctx.restore();

      const mapPt = (P, K) => {
        const V = K / P;
        let nx = 0, ny = 0;
        if (gId === 'vp') {
          nx = (P - 400) / 2100;
          ny = V / 62;
        } else if (gId === 'v_invp') {
          nx = (1 / P) / 0.0016;
          ny = V / 62;
        } else if (gId === 'pv_p') {
          nx = (P - 400) / 2100;
          ny = K / 46000;
        } else if (gId === 'logp_logv') {
          // log10(V) in [0.9 .. 1.8], log10(P) in [2.7 .. 3.55]
          nx = (Math.log10(V) - 0.85) / 1.05;
          ny = (Math.log10(P) - 2.65) / 0.95;
        } else if (gId === 'pv2_v') {
          const pv2 = K * V;
          nx = V / 55;
          ny = pv2 / 2100000;
        } else {
          // P/V vs 1/V => P/V = K * (1/V)^2
          const invV = 1 / V;
          const pDivV = P / V;
          nx = invV / 0.115;
          ny = pDivV / 310;
        }
        return {
          x: gx0 + nx * gw,
          y: gy1 - ny * gh,
          inBounds: nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1,
        };
      };

      // Draw all 3 isotherms
      TEMPS.forEach((t, idx) => {
        const isSel = idx === ti;
        ctx.strokeStyle = t.color;
        ctx.lineWidth = isSel ? 2.6 : 1.3;
        ctx.globalAlpha = isSel ? 1 : 0.45;

        ctx.beginPath();
        let started = false;
        const steps = 60;
        for (let s = 0; s <= steps; s++) {
          const P = 620 + (s / steps) * 1800;
          const pt = mapPt(P, t.K);
          if (pt.x >= gx0 && pt.x <= gx1 && pt.y >= gy0 && pt.y <= gy1) {
            if (!started) { ctx.moveTo(pt.x, pt.y); started = true; }
            else ctx.lineTo(pt.x, pt.y);
          }
        }
        ctx.stroke();

        // Dashed extension to origin for V vs 1/P
        if (gId === 'v_invp') {
          const pMax = mapPt(2420, t.K);
          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(gx0, gy1);
          ctx.lineTo(Math.min(gx1, pMax.x), Math.max(gy0, pMax.y));
          ctx.stroke();
          ctx.restore();
        }

        // Label T1/T2/T3 neatly near end of curve
        const lp = mapPt(gId === 'logp_logv' ? 1100 : gId === 'vp' ? 1050 : 2100, t.K);
        if (lp.x > gx0 + 10 && lp.x < gx1 - 14 && lp.y > gy0 + 10 && lp.y < gy1 - 8) {
          ctx.globalAlpha = 1;
          ctx.fillStyle = t.color;
          ctx.font = '600 11px sans-serif';
          ctx.fillText(t.label, lp.x + 4, lp.y - 4);
        }
        ctx.globalAlpha = 1;
      });

      // Highlight live point
      const curPt = mapPt(curP, curK);
      if (curPt.x >= gx0 && curPt.x <= gx1 && curPt.y >= gy0 && curPt.y <= gy1) {
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = pal.muted;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(curPt.x, curPt.y); ctx.lineTo(curPt.x, gy1);
        ctx.moveTo(curPt.x, curPt.y); ctx.lineTo(gx0, curPt.y);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = TEMPS[ti].color;
        ctx.beginPath();
        ctx.arc(curPt.x, curPt.y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = dark ? '#0f172a' : '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Legend badge for T3 > T2 > T1 inside top-right corner
      ctx.fillStyle = pal.muted;
      ctx.font = '600 11px monospace';
      ctx.fillText('T₃ > T₂ > T₁', gx1 - 74, gy0 + 13);

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const curP = 760 + dh;
  const curK = TEMPS[tIdx].K;
  const curV = curK / curP;
  const dRatio = (curP / 760) * (TEMPS[0].K / curK);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      {/* 6 Graph Selector Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 border-b border-[var(--card-border)]">
        {GRAPHS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGraph(g.id)}
            className={`min-h-[38px] shrink-0 px-3 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              graph === g.id
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Controls: Δh Slider + Temperature Picker */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <label className="flex-1 space-y-1">
          <div className="flex justify-between text-[var(--muted)]">
            <span>পারদের উচ্চতার পার্থক্য (Δh)</span>
            <span className="font-mono font-semibold text-[var(--fg)]">{dh} mmHg</span>
          </div>
          <input
            type="range"
            min="0"
            max="1520"
            step="10"
            value={dh}
            onChange={(e) => setDh(parseInt(e.target.value, 10))}
          />
        </label>

        <div className="flex items-center gap-1.5">
          <span className="text-[var(--muted)]">তাপমাত্রা:</span>
          {TEMPS.map((t, idx) => (
            <button
              key={t.label}
              type="button"
              onClick={() => setTIdx(idx)}
              className={`min-h-[38px] min-w-[44px] px-2.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                tIdx === idx
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                  : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Canvas */}
      <div ref={wrapRef} className="w-full overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
        <canvas ref={canvasRef} className="block w-full" />
      </div>

      {/* Live Readout Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-3 py-2">
          <div className="text-[var(--muted)]">মোট চাপ (P = 760 + Δh)</div>
          <div className="font-mono font-semibold text-[var(--fg)]">
            {curP} mmHg ({(curP / 760).toFixed(2)} atm)
          </div>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-3 py-2">
          <div className="text-[var(--muted)]">আয়তন (V) ও গুণফল (PV = K)</div>
          <div className="font-mono font-semibold text-[var(--fg)]">
            {curV.toFixed(1)} mL · K = {(curK / 10000).toFixed(2)}×10⁴
          </div>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-3 py-2">
          <div className="text-[var(--muted)]">আপেক্ষিক ঘনত্ব (d ∝ P)</div>
          <div className="font-mono font-semibold text-[var(--fg)]">{dRatio.toFixed(2)} × d₀</div>
        </div>
      </div>
    </div>
  );
}
