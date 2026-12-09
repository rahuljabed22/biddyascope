"use client";

import React, { useEffect, useRef, useState } from 'react';

const makeMols = () =>
  Array.from({ length: 12 }, () => ({
    rx: 0.1 + Math.random() * 0.8,
    ry: 0.1 + Math.random() * 0.8,
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 2,
  }));

export default function ProcessesSlopeAndAdiabaticSim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState(1); // 1 = 4 processes & slope, 2 = Adiabatic cylinder lab
  const [pvMode, setPvMode] = useState('exp'); // 'exp' or 'comp'
  const [gamma, setGamma] = useState(1.4);
  const [ratio, setRatio] = useState(2.0);

  const molsRef = useRef(makeMols());
  const stateRef = useRef({ tab, pvMode, gamma, ratio, isDark });
  stateRef.current = { tab, pvMode, gamma, ratio, isDark };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const compact = w < 410;
      const st = stateRef.current;
      const dark = st.isDark;
      const fg = dark ? '#f8fafc' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const border = dark ? '#334155' : '#cbd5e1';
      const primary = dark ? '#3b82f6' : '#2563eb';
      const boxBg = dark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.025)';

      ctx.clearRect(0, 0, w, h);

      if (st.tab === 1) {
        const gx = 42;
        const gy = 26;
        const gw = w - 62;
        const gh = h - 64;
        const gBot = gy + gh;

        ctx.strokeStyle = muted;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gBot);
        ctx.lineTo(gx + gw, gBot);
        ctx.stroke();

        ctx.fillStyle = fg;
        ctx.font = 'bold 11.5px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('P', gx - 14, gy + 8);
        ctx.fillText('V →', gx + gw - 10, gBot + 18);

        const mapX = (v) => gx + ((v - 0.3) / 3.2) * gw;
        const mapY = (p) => gBot - (p / 3.6) * gh;

        if (st.pvMode === 'exp') {
          const V0 = 1.0;
          const P0 = 2.5;
          const V1 = 3.0;

          // Isochoric
          ctx.strokeStyle = '#a855f7';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(mapX(V0), mapY(P0));
          ctx.lineTo(mapX(V0), mapY(0.45));
          ctx.stroke();

          // Isobaric
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(mapX(V0), mapY(P0));
          ctx.lineTo(mapX(V1), mapY(P0));
          ctx.stroke();

          // Isothermal
          ctx.strokeStyle = primary;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          for (let i = 0; i <= 44; i++) {
            const v = V0 + (i / 44) * (V1 - V0);
            const p = P0 * (V0 / v);
            if (i === 0) ctx.moveTo(mapX(v), mapY(p));
            else ctx.lineTo(mapX(v), mapY(p));
          }
          ctx.stroke();

          // Adiabatic
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          for (let i = 0; i <= 44; i++) {
            const v = V0 + (i / 44) * (V1 - V0);
            const p = P0 * Math.pow(V0 / v, st.gamma);
            if (i === 0) ctx.moveTo(mapX(v), mapY(p));
            else ctx.lineTo(mapX(v), mapY(p));
          }
          ctx.stroke();

          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.arc(mapX(V0), mapY(P0), 4.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = `600 ${compact ? 10 : 11}px "Noto Sans Bengali", sans-serif`;
          ctx.textAlign = 'right';
          ctx.fillStyle = '#10b981';
          ctx.fillText('সমচাপ (ঢাল=0)', mapX(V1), mapY(P0) - 7);
          ctx.fillStyle = primary;
          ctx.fillText('সমোষ্ণ (−P/V)', mapX(V1), mapY((P0 * V0) / V1) - 7);
          ctx.fillStyle = '#ef4444';
          ctx.fillText(`রুদ্ধতাপ (−${st.gamma}P/V)`, mapX(V1), mapY(P0 * Math.pow(V0 / V1, st.gamma)) + 14);
          ctx.textAlign = 'left';
          ctx.fillStyle = '#a855f7';
          ctx.fillText('সমআয়তন (∞)', mapX(V0) + 5, mapY(0.55));
        } else {
          const V0 = 2.8;
          const P0 = 0.85;
          const V1 = 1.15;

          ctx.strokeStyle = primary;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          for (let i = 0; i <= 44; i++) {
            const v = V0 - (i / 44) * (V0 - V1);
            const p = P0 * (V0 / v);
            if (i === 0) ctx.moveTo(mapX(v), mapY(p));
            else ctx.lineTo(mapX(v), mapY(p));
          }
          ctx.stroke();

          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          for (let i = 0; i <= 44; i++) {
            const v = V0 - (i / 44) * (V0 - V1);
            const p = Math.min(3.45, P0 * Math.pow(V0 / v, st.gamma));
            if (i === 0) ctx.moveTo(mapX(v), mapY(p));
            else ctx.lineTo(mapX(v), mapY(p));
          }
          ctx.stroke();

          const pIso = P0 * (V0 / V1);
          const pAdi = Math.min(3.45, P0 * Math.pow(V0 / V1, st.gamma));

          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.arc(mapX(V0), mapY(P0), 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = primary;
          ctx.beginPath();
          ctx.arc(mapX(V1), mapY(pIso), 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(mapX(V1), mapY(pAdi), 4.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = `600 ${compact ? 10 : 11}px "Noto Sans Bengali", sans-serif`;
          ctx.textAlign = 'left';
          ctx.fillStyle = '#ef4444';
          ctx.fillText('D (রুদ্ধতাপ সংকোচন)', mapX(V1) + 7, mapY(pAdi) + 4);
          ctx.fillStyle = primary;
          ctx.fillText('I (সমোষ্ণ সংকোচন)', mapX(V1) + 7, mapY(pIso) + 4);
        }
      } else {
        // Tab 2: Adiabatic cylinder lab
        const P2ad = Math.pow(1 / st.ratio, st.gamma);
        const T2ad = 300 * Math.pow(1 / st.ratio, st.gamma - 1);
        const P2iso = 1 / st.ratio;

        const pad = 10;
        const leftW = compact ? Math.round(w * 0.4) : Math.min(170, Math.round(w * 0.42));
        const rx = pad + leftW + 8;
        const rw = w - rx - pad;

        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.fillRect(pad, pad, leftW, h - pad * 2);
        ctx.strokeRect(pad, pad, leftW, h - pad * 2);

        const cylW = Math.max(50, Math.min(80, leftW - 34));
        const cylX = pad + (leftW - cylW) / 2;
        const cylTop = pad + 32;
        const cylH = h - pad * 2 - 64;
        const cylBot = cylTop + cylH;

        ctx.fillStyle = dark ? '#3f3f46' : '#cbd5e1';
        ctx.fillRect(cylX - 7, cylTop, 7, cylH + 7);
        ctx.fillRect(cylX + cylW, cylTop, 7, cylH + 7);
        ctx.fillRect(cylX - 7, cylBot, cylW + 14, 7);

        const vNorm = (st.ratio - 0.25) / 3.75;
        const gasH = Math.max(18, 20 + vNorm * (cylH - 28));
        const pY = cylBot - gasH;

        const tNorm = Math.max(0, Math.min(1, (T2ad - 160) / 360));
        const hue = 215 - tNorm * 205;
        ctx.fillStyle = `hsla(${hue.toFixed(0)}, 82%, 52%, 0.24)`;
        ctx.fillRect(cylX + 1, pY, cylW - 2, gasH - 1);

        const spd = 0.008 + tNorm * 0.032;
        ctx.fillStyle = `hsl(${hue.toFixed(0)}, 82%, 52%)`;
        for (const m of molsRef.current) {
          m.rx += m.vx * spd;
          m.ry += m.vy * spd;
          if (m.rx < 0.08 || m.rx > 0.92) m.vx *= -1;
          if (m.ry < 0.08 || m.ry > 0.92) m.vy *= -1;
          ctx.beginPath();
          ctx.arc(cylX + 3 + m.rx * (cylW - 6), pY + 3 + m.ry * (gasH - 6), 2.3, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = muted;
        ctx.fillRect(cylX + 1, pY - 7, cylW - 2, 7);
        ctx.fillRect(cylX + cylW / 2 - 2, pY - 20, 4, 13);

        ctx.fillStyle = st.ratio < 1 ? '#ef4444' : st.ratio > 1 ? '#0ea5e9' : fg;
        ctx.font = `600 ${compact ? 10 : 11}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(st.ratio < 1 ? 'সংকোচন → উষ্ণ' : st.ratio > 1 ? 'প্রসারণ → শীতল' : 'আদি (300 K)', pad + leftW / 2, pad + 18);

        // Right comparison panel
        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.fillRect(rx, pad, rw, h - pad * 2);
        ctx.strokeRect(rx, pad, rw, h - pad * 2);

        ctx.fillStyle = fg;
        ctx.font = `600 ${compact ? 10 : 11.5}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(`আদি: 1 atm, 300 K (γ=${st.gamma})`, rx + rw / 2, pad + 20);

        const row = (y, lbl, val, c) => {
          ctx.fillStyle = muted;
          ctx.font = `600 ${compact ? 10 : 11}px "Noto Sans Bengali", sans-serif`;
          ctx.textAlign = 'left';
          ctx.fillText(lbl, rx + 8, y);
          ctx.fillStyle = c;
          ctx.font = `bold ${compact ? 11 : 12}px monospace`;
          ctx.textAlign = 'right';
          ctx.fillText(val, rx + rw - 8, y);
        };
        row(pad + 60, 'রুদ্ধতাপ P₂:', `${P2ad.toFixed(2)} atm`, '#ef4444');
        row(pad + 94, 'সমোষ্ণ P₂:', `${P2iso.toFixed(2)} atm`, primary);
        row(pad + 132, 'রুদ্ধতাপ T₂:', `${T2ad.toFixed(1)} K`, st.ratio < 1 ? '#ef4444' : '#0ea5e9');
        row(pad + 166, 'সেলসিয়াসে:', `${(T2ad - 273).toFixed(1)}°C`, fg);
        row(pad + 200, 'ঘনত্ব ρ₂/ρ₁:', `${(1 / st.ratio).toFixed(2)}×`, '#10b981');
      }
    };

    const loop = () => {
      draw();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const btnCls = (active) =>
    `min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
      active
        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
        : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
    }`;

  return (
    <div className="my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar" role="tablist">
          <button type="button" onClick={() => setTab(1)} className={`${btnCls(tab === 1)} shrink-0`}>
            ৪ প্রক্রিয়া ও ঢাল
          </button>
          <button type="button" onClick={() => setTab(2)} className={`${btnCls(tab === 2)} shrink-0`}>
            রুদ্ধতাপীয় ল্যাব
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-start">
        <div className="md:col-span-7">
          <canvas
            ref={canvasRef}
            className="w-full h-[260px] sm:h-[275px] block rounded-xl bg-[var(--card)] border border-[var(--card-border)]"
          />
        </div>

        <div className="md:col-span-5 space-y-2.5 text-xs">
          <div className="grid grid-cols-3 gap-1.5">
            {[1.33, 1.4, 1.67].map((g) => (
              <button key={g} type="button" onClick={() => setGamma(g)} className={btnCls(gamma === g)}>
                γ = {g}
              </button>
            ))}
          </div>

          {tab === 1 ? (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-1.5">
                <button type="button" onClick={() => setPvMode('exp')} className={btnCls(pvMode === 'exp')}>প্রসারণ (৪ রেখা)</button>
                <button type="button" onClick={() => setPvMode('comp')} className={btnCls(pvMode === 'comp')}>সংকোচন তুলনা</button>
              </div>
              <p className="text-[var(--muted)] leading-relaxed">
                {pvMode === 'exp'
                  ? `একই বিন্দু থেকে শুরু হয়ে রুদ্ধতাপীয় রেখা সমোষ্ণ রেখার চেয়ে γ = ${gamma} গুণ বেশি খাড়া হয়ে নিচে নামে।`
                  : 'সংকোচনের সময় রুদ্ধতাপীয় রেখা সমোষ্ণ রেখার অনেক ওপরে উঠে যায়—তাই চাপ অনেক দ্রুত বাড়ে!'}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              <label className="block space-y-1.5">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>আয়তন অনুপাত (V₂ / V₁)</span>
                  <span className="font-mono font-bold text-[var(--fg)]">{ratio.toFixed(2)}×</span>
                </div>
                <input type="range" min="0.25" max="4.0" step="0.05" value={ratio} onChange={(e) => setRatio(parseFloat(e.target.value))} />
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                <button type="button" onClick={() => setRatio(0.5)} className={btnCls(ratio === 0.5)}>অর্ধেক (½)</button>
                <button type="button" onClick={() => setRatio(2.0)} className={btnCls(ratio === 2.0)}>দ্বিগুণ (2×)</button>
                <button type="button" onClick={() => setRatio(3.0)} className={btnCls(ratio === 3.0)}>তিনগুণ (3×)</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
