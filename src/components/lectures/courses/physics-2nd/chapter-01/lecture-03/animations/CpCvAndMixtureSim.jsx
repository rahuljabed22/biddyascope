"use client";

import React, { useEffect, useRef, useState } from 'react';

const R = 8.314;
const TARGET_DT = 10;

const makeMols = (n) =>
  Array.from({ length: n }, () => ({
    rx: 0.1 + Math.random() * 0.8,
    ry: 0.1 + Math.random() * 0.8,
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 2,
    rot: Math.random() * Math.PI * 2,
  }));

export default function CpCvAndMixtureSim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState(1); // 1 = Cp vs Cv twin cylinder, 2 = Gas mixture gamma
  const [fVal, setFVal] = useState(3);
  const [running, setRunning] = useState(false);

  const [n1, setN1] = useState(2);
  const [n2, setN2] = useState(2);

  const physRef = useRef({
    dTV: 0,
    dTP: 0,
    molsL: makeMols(10),
    molsR: makeMols(10),
    mixPts: makeMols(16),
  });

  const stateRef = useRef({ tab, fVal, running, n1, n2, isDark });
  stateRef.current = { tab, fVal, running, n1, n2, isDark };

  const resetCyl = (nextF) => {
    if (nextF) setFVal(nextF);
    setRunning(false);
    physRef.current.dTV = 0;
    physRef.current.dTP = 0;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = 0;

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
        const P = physRef.current;
        const Cv = (st.fVal / 2) * R;
        const Cp = Cv + R;
        const pad = 8;
        const gap = 8;
        const halfW = (w - pad * 2 - gap) / 2;

        const drawCyl = (x, y, bw, bh, title, locked, dT, qTot, wJ, mols) => {
          ctx.fillStyle = boxBg;
          ctx.strokeStyle = border;
          ctx.lineWidth = 1;
          ctx.fillRect(x, y, bw, bh);
          ctx.strokeRect(x, y, bw, bh);

          ctx.fillStyle = fg;
          ctx.font = `600 ${compact ? 10 : 11.5}px "Noto Sans Bengali", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(title, x + bw / 2, y + 17);

          const cylW = Math.max(44, Math.min(72, bw * 0.44));
          const cylX = x + (compact ? 10 : 14);
          const cylTop = y + 34;
          const cylH = bh - 84;
          const cylBot = cylTop + cylH;

          const baseH = cylH * 0.56;
          const extraH = locked ? 0 : (dT / TARGET_DT) * (cylH * 0.3);
          const gasH = baseH + extraH;
          const pY = cylBot - gasH;

          const tNorm = dT / TARGET_DT;
          const hue = 210 - tNorm * 195;
          ctx.fillStyle = `hsla(${hue.toFixed(0)}, 80%, 52%, 0.22)`;
          ctx.fillRect(cylX + 2, pY, cylW - 4, gasH - 1);

          const spd = 0.012 + tNorm * 0.02;
          ctx.fillStyle = `hsl(${hue.toFixed(0)}, 80%, 52%)`;
          for (const m of mols) {
            m.rx += m.vx * spd;
            m.ry += m.vy * spd;
            if (m.rx < 0.08 || m.rx > 0.92) m.vx *= -1;
            if (m.ry < 0.08 || m.ry > 0.92) m.vy *= -1;
            ctx.beginPath();
            ctx.arc(cylX + 3 + m.rx * (cylW - 6), pY + 3 + m.ry * (gasH - 6), 2.2, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.strokeStyle = muted;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cylX, cylTop);
          ctx.lineTo(cylX, cylBot);
          ctx.lineTo(cylX + cylW, cylBot);
          ctx.lineTo(cylX + cylW, cylTop);
          ctx.stroke();

          ctx.fillStyle = locked ? '#64748b' : '#10b981';
          ctx.fillRect(cylX + 2, pY - 7, cylW - 4, 7);
          if (locked) {
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(cylX - 4, pY - 5, 6, 3.5);
            ctx.fillRect(cylX + cylW - 2, pY - 5, 6, 3.5);
          }

          ctx.fillStyle = muted;
          ctx.font = `600 ${compact ? 9.5 : 10.5}px "Noto Sans Bengali", sans-serif`;
          ctx.fillText(locked ? 'লক (W=0)' : 'মুক্ত (+W)', cylX + cylW / 2, cylBot + 15);

          // Stacked bar (blue ΔU + green W)
          const bx = cylX + cylW + (compact ? 10 : 14);
          const barW = Math.max(26, x + bw - bx - 10);
          const barTop = y + 38;
          const barH = cylH - 4;
          const maxQ = (st.fVal / 2 + 1) * R * TARGET_DT;

          ctx.fillStyle = dark ? '#27272a' : '#e2e8f0';
          ctx.fillRect(bx, barTop, barW, barH);
          const uH = (((st.fVal / 2) * R * dT) / maxQ) * barH;
          const wH = (wJ / maxQ) * barH;

          ctx.fillStyle = primary;
          ctx.fillRect(bx, barTop + barH - uH, barW, uH);
          if (wH > 1) {
            ctx.fillStyle = '#10b981';
            ctx.fillRect(bx, barTop + barH - uH - wH, barW, wH);
          }

          ctx.fillStyle = fg;
          ctx.font = 'bold 10.5px monospace';
          ctx.fillText(`+${dT.toFixed(1)}K`, bx + barW / 2, barTop - 5);

          ctx.fillStyle = dT >= TARGET_DT ? '#10b981' : fg;
          ctx.font = 'bold 11.5px monospace';
          ctx.fillText(`Q = ${qTot.toFixed(0)} J`, x + bw / 2, y + bh - 10);
        };

        drawCyl(pad, pad, halfW, h - pad * 2, `স্থির V (Cv=${Cv.toFixed(1)})`, true, P.dTV, Cv * P.dTV, 0, P.molsL);
        drawCyl(
          pad + halfW + gap,
          pad,
          halfW,
          h - pad * 2,
          `স্থির P (Cp=${Cp.toFixed(1)})`,
          false,
          P.dTP,
          Cp * P.dTP,
          R * P.dTP,
          P.molsR
        );
      } else {
        // Tab 2: Gas Mixture Gamma
        const m1 = st.n1 === 0 && st.n2 === 0 ? 1 : st.n1;
        const m2 = st.n2;
        const fMix = (m1 * 3 + m2 * 5) / (m1 + m2);
        const cvMix = (fMix / 2) * R;
        const cpMix = cvMix + R;
        const gMix = 1 + 2 / fMix;

        const pad = 10;
        const leftW = compact ? Math.round(w * 0.4) : Math.min(185, Math.round(w * 0.42));
        const rx = pad + leftW + 8;
        const rw = w - rx - pad;

        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.fillRect(pad, pad, leftW, h - pad * 2);
        ctx.strokeRect(pad, pad, leftW, h - pad * 2);

        ctx.fillStyle = fg;
        ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('মিশ্রণ পাত্র', pad + leftW / 2, pad + 18);

        const monoCnt = Math.round((m1 / (m1 + m2)) * 16);
        for (let i = 0; i < 16; i++) {
          const p = physRef.current.mixPts[i];
          p.rx += p.vx * 0.011;
          p.ry += p.vy * 0.011;
          p.rot += 0.045;
          if (p.rx < 0.08 || p.rx > 0.92) p.vx *= -1;
          if (p.ry < 0.16 || p.ry > 0.9) p.vy *= -1;
          const px = pad + p.rx * leftW;
          const py = pad + p.ry * (h - pad * 2);
          if (i < monoCnt) {
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const dx = Math.cos(p.rot) * 4.5;
            const dy = Math.sin(p.rot) * 4.5;
            ctx.strokeStyle = muted;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(px - dx, py - dy);
            ctx.lineTo(px + dx, py + dy);
            ctx.stroke();
            ctx.fillStyle = '#f97316';
            ctx.beginPath();
            ctx.arc(px - dx, py - dy, 3.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(px + dx, py + dy, 3.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Right gauge
        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.fillRect(rx, pad, rw, h - pad * 2);
        ctx.strokeRect(rx, pad, rw, h - pad * 2);

        ctx.fillStyle = fg;
        ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('মিশ্রণের γ স্কেল', rx + rw / 2, pad + 20);

        const bx = rx + 14;
        const bw = rw - 28;
        const by = pad + 56;
        const grad = ctx.createLinearGradient(bx, 0, bx + bw, 0);
        grad.addColorStop(0, '#f97316');
        grad.addColorStop(1, '#3b82f6');
        ctx.fillStyle = grad;
        ctx.fillRect(bx, by, bw, 13);

        const gx = bx + Math.max(0, Math.min(1, (gMix - 1.4) / 0.267)) * bw;
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.moveTo(gx, by - 2);
        ctx.lineTo(gx - 5.5, by - 11);
        ctx.lineTo(gx + 5.5, by - 11);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = muted;
        ctx.font = '10.5px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('1.40', bx, by + 26);
        ctx.textAlign = 'right';
        ctx.fillText('1.67', bx + bw, by + 26);

        ctx.textAlign = 'center';
        ctx.fillStyle = Math.abs(gMix - 1.5) < 0.005 ? '#10b981' : primary;
        ctx.font = 'bold 17px monospace';
        ctx.fillText(`γ = ${gMix.toFixed(3)}`, rx + rw / 2, by + 68);
        ctx.fillStyle = fg;
        ctx.font = '11.5px monospace';
        ctx.fillText(`f_mix = ${fMix.toFixed(2)}`, rx + rw / 2, by + 94);
        ctx.fillStyle = muted;
        ctx.fillText(`Cv=${cvMix.toFixed(1)} | Cp=${cpMix.toFixed(1)}`, rx + rw / 2, by + 116);
      }
    };

    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
      lastTs = ts;
      const st = stateRef.current;
      const P = physRef.current;
      if (st.tab === 1 && st.running) {
        const power = 72;
        const Cv = (st.fVal / 2) * R;
        const Cp = Cv + R;
        if (P.dTV < TARGET_DT) P.dTV = Math.min(TARGET_DT, P.dTV + (power / Cv) * dt);
        if (P.dTP < TARGET_DT) P.dTP = Math.min(TARGET_DT, P.dTP + (power / Cp) * dt);
        if (P.dTV >= TARGET_DT && P.dTP >= TARGET_DT) setRunning(false);
      }
      draw();
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const Cv = (fVal / 2) * R;
  const Cp = Cv + R;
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
            Cp বনাম Cv ল্যাব
          </button>
          <button type="button" onClick={() => setTab(2)} className={`${btnCls(tab === 2)} shrink-0`}>
            গ্যাস মিশ্রণের γ
          </button>
        </div>
        {tab === 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (physRef.current.dTV >= TARGET_DT && physRef.current.dTP >= TARGET_DT) {
                  physRef.current.dTV = 0;
                  physRef.current.dTP = 0;
                }
                setRunning((r) => !r);
              }}
              className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] cursor-pointer"
            >
              {running ? '⏸ থামাও' : '▶ তাপ দাও (+10 K)'}
            </button>
            <button
              type="button"
              onClick={() => resetCyl()}
              className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] cursor-pointer"
            >
              ↺
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-start">
        <div className="md:col-span-7">
          <canvas
            ref={canvasRef}
            className="w-full h-[265px] sm:h-[280px] block rounded-xl bg-[var(--card)] border border-[var(--card-border)]"
          />
        </div>

        <div className="md:col-span-5 space-y-2.5 text-xs">
          {tab === 1 ? (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-1.5">
                <button type="button" onClick={() => resetCyl(3)} className={btnCls(fVal === 3)}>এক (f=3)</button>
                <button type="button" onClick={() => resetCyl(5)} className={btnCls(fVal === 5)}>দ্বি (f=5)</button>
                <button type="button" onClick={() => resetCyl(6)} className={btnCls(fVal === 6)}>বহু (f=6)</button>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">Cv · Cp</span>
                  <span className="font-mono font-bold">{Cv.toFixed(2)} · {Cp.toFixed(2)}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">Cp − Cv · γ</span>
                  <span className="font-mono font-bold text-[var(--primary)]">8.314 (R) · {(Cp / Cv).toFixed(2)}</span>
                </div>
                <p className="pt-1 text-[var(--muted)] leading-relaxed">
                  নীল অংশ = অন্তঃস্থ শক্তি (ΔU), সবুজ অংশ = স্থির চাপে পিস্টন ঠেলার বাড়তি কাজ (RΔT)। তাই সমান +10 K বাড়াতে স্থির চাপে সর্বদা বেশি তাপ লাগে।
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <label className="block space-y-1.5">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>এক-পারমাণবিক মোল (n₁, f=3)</span>
                  <span className="font-mono font-bold text-[var(--fg)]">{n1} mol</span>
                </div>
                <input type="range" min="0" max="10" step="1" value={n1} onChange={(e) => setN1(parseInt(e.target.value, 10))} />
              </label>
              <label className="block space-y-1.5">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>দ্বি-পারমাণবিক মোল (n₂, f=5)</span>
                  <span className="font-mono font-bold text-[var(--fg)]">{n2} mol</span>
                </div>
                <input type="range" min="0" max="10" step="1" value={n2} onChange={(e) => setN2(parseInt(e.target.value, 10))} />
              </label>
              <p className="text-[var(--muted)] leading-relaxed">
                এক-পারমাণবিক ও দ্বি-পারমাণবিক গ্যাস সমান মোলে (n₁ = n₂) মেশালে f_mix = 4 এবং γ_mix = 1 + 2/4 = 1.50 (3/2) হয়!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
