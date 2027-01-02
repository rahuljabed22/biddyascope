"use client";

import React, { useEffect, useRef, useState } from 'react';

const T1 = 600;
const GAMMA = 1.4;
const V1 = 1.0;
const V2 = 2.0;
const V3 = 3.6;
const V4 = V1 * (V3 / V2);
const T2 = T1 * Math.pow(V2 / V3, GAMMA - 1);

const STEP_META = [
  {
    name: 'ধাপ ১: সমোষ্ণ প্রসারণ (A → B)',
    base: 'M',
    desc: 'সিলিন্ডার উৎস M (T₁)-এ। ধীরে প্রসারণ, Q₁ তাপ শোষণ (W₁ > 0), তাপমাত্রা T₁ স্থির।',
  },
  {
    name: 'ধাপ ২: রুদ্ধতাপীয় প্রসারণ (B → C)',
    base: 'S',
    desc: 'সিলিন্ডার অন্তরক আসন S-এ। তাপ বিনিময় শূন্য (dQ = 0), তাপমাত্রা কমে T₁ → T₂ হয় (W₂ > 0)।',
  },
  {
    name: 'ধাপ ৩: সমোষ্ণ সংকোচন (C → D)',
    base: 'N',
    desc: 'সিলিন্ডার গ্রাহক N (T₂)-এ। ধীরে সংকোচন, গ্রাহকে Q₂ তাপ বর্জন (W₃ < 0), তাপমাত্রা T₂ স্থির।',
  },
  {
    name: 'ধাপ ৪: রুদ্ধতাপীয় সংকোচন (D → A)',
    base: 'S',
    desc: 'সিলিন্ডার আবার অন্তরক আসন S-এ। dQ = 0, সংকোচনে তাপমাত্রা বেড়ে T₂ → T₁ হয় (W₄ = −W₂)।',
  },
];

function pointOnStep(step, f) {
  if (step === 0) {
    const V = V1 + (V2 - V1) * f;
    return { V, P: T1 / (100 * V), T: T1 };
  }
  if (step === 1) {
    const V = V2 + (V3 - V2) * f;
    const T = T1 * Math.pow(V2 / V, GAMMA - 1);
    return { V, P: T / (100 * V), T };
  }
  if (step === 2) {
    const V = V3 + (V4 - V3) * f;
    return { V, P: T2 / (100 * V), T: T2 };
  }
  const V = V4 + (V1 - V4) * f;
  const T = T2 * Math.pow(V4 / V, GAMMA - 1);
  return { V, P: T / (100 * V), T };
}

export default function CarnotCycleEngineSim({ isDark }) {
  const canvasRef = useRef(null);
  const [lockedStep, setLockedStep] = useState(-1);
  const [paused, setPaused] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const stateRef = useRef({ lockedStep, paused, isDark });
  stateRef.current = { lockedStep, paused, isDark };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let prog = 0;
    let lastStepReported = -1;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(280, Math.floor(parent.clientWidth));
      const h = w < 420 ? 235 : 225;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const { lockedStep: lk, isDark: dark } = stateRef.current;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      const fg = dark ? '#f8fafc' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const card = dark ? '#1e293b' : '#f1f5f9';
      const border = dark ? '#334155' : '#cbd5e1';
      const hot = '#ef4444';
      const cold = '#3b82f6';
      const adiab = '#f59e0b';
      const insul = '#8b5cf6';

      const curStep = lk === -1 ? Math.floor(prog) % 4 : lk;
      if (curStep !== lastStepReported) {
        lastStepReported = curStep;
        setActiveIdx(curStep);
      }

      const f = prog - Math.floor(prog);
      const pt = pointOnStep(curStep, f);
      const meta = STEP_META[curStep];
      const splitX = Math.floor(w * 0.46);

      const standY = h - 36;
      const standH = 26;
      const padL = 8;
      const availW = splitX - padL - 8;
      const standW = Math.floor((availW - 10) / 3);
      const stands = [
        { key: 'M', label: 'উৎস M', color: hot, x: padL },
        { key: 'S', label: 'অন্তরক S', color: insul, x: padL + standW + 5 },
        { key: 'N', label: 'গ্রাহক N', color: cold, x: padL + (standW + 5) * 2 },
      ];

      stands.forEach((st) => {
        const active = st.key === meta.base;
        ctx.beginPath();
        ctx.roundRect(st.x, standY, standW, standH, 6);
        ctx.fillStyle = active ? st.color : card;
        ctx.globalAlpha = active ? (dark ? 0.34 : 0.22) : 1;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = active ? st.color : border;
        ctx.lineWidth = active ? 2 : 1.2;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = active ? st.color : muted;
        ctx.font = 'bold 11px "Noto Sans Bengali", sans-serif';
        ctx.fillText(st.label, st.x + standW / 2, standY + 17);
      });

      const activeStand = stands.find((s) => s.key === meta.base);
      const cylW = Math.min(58, standW + 6);
      const cylH = 108;
      const cylX = activeStand.x + (standW - cylW) / 2;
      const cylY = standY - cylH - 4;

      const vNorm = (pt.V - V1) / (V3 - V1);
      const gasH = 28 + vNorm * (cylH - 44);
      const pistonY = cylY + cylH - gasH;

      const tNorm = Math.max(0, Math.min(1, (pt.T - T2) / (T1 - T2)));
      const gr = Math.round(59 + (239 - 59) * tNorm);
      const gg = Math.round(130 + (68 - 130) * tNorm);
      const gb = Math.round(246 + (68 - 246) * tNorm);

      ctx.fillStyle = `rgba(${gr},${gg},${gb},${dark ? 0.36 : 0.24})`;
      ctx.fillRect(cylX + 3, pistonY + 8, cylW - 6, cylY + cylH - (pistonY + 8) - 2);

      ctx.strokeStyle = fg;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cylX, cylY);
      ctx.lineTo(cylX, cylY + cylH);
      ctx.moveTo(cylX + cylW, cylY);
      ctx.lineTo(cylX + cylW, cylY + cylH);
      ctx.stroke();

      ctx.strokeStyle = adiab;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cylX, cylY + cylH);
      ctx.lineTo(cylX + cylW, cylY + cylH);
      ctx.stroke();

      ctx.fillStyle = muted;
      ctx.fillRect(cylX + 3, pistonY, cylW - 6, 8);
      ctx.fillRect(cylX + cylW / 2 - 2, cylY - 12, 4, Math.max(8, pistonY - (cylY - 12)));

      ctx.textAlign = 'center';
      ctx.font = 'bold 11px "Noto Sans Bengali", sans-serif';
      if (curStep === 0) {
        ctx.fillStyle = hot;
        ctx.fillText('▲ Q₁ শোষণ', cylX + cylW / 2, cylY - 20);
      } else if (curStep === 2) {
        ctx.fillStyle = cold;
        ctx.fillText('▼ Q₂ বর্জন', cylX + cylW / 2, cylY - 20);
      } else {
        ctx.fillStyle = insul;
        ctx.fillText('dQ = 0', cylX + cylW / 2, cylY - 20);
      }

      ctx.fillStyle = fg;
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`${Math.round(pt.T)} K`, cylX + cylW / 2, cylY + cylH - 9);

      // Right P-V graph
      const gx = splitX + 24;
      const gy = 18;
      const gw = w - gx - 14;
      const gh = h - 44;
      const toX = (V) => gx + ((V - 0.6) / (V3 - 0.3)) * gw;
      const toY = (P) => gy + (1 - (P - 0.6) / 6.0) * gh;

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
      for (let s = 0; s < 4; s++) {
        for (let i = 0; i <= 18; i++) {
          const p = pointOnStep(s, i / 18);
          if (s === 0 && i === 0) ctx.moveTo(toX(p.V), toY(p.P));
          else ctx.lineTo(toX(p.V), toY(p.P));
        }
      }
      ctx.closePath();
      ctx.fillStyle = dark ? 'rgba(16,185,129,0.22)' : 'rgba(16,185,129,0.16)';
      ctx.fill();

      const cP = pointOnStep(0, 0.5);
      const cD = pointOnStep(2, 0.5);
      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('W = ABCD', toX((cP.V + cD.V) / 2), toY((cP.P + cD.P) / 2) + 4);

      const cols = [hot, adiab, cold, insul];
      for (let s = 0; s < 4; s++) {
        ctx.beginPath();
        for (let i = 0; i <= 20; i++) {
          const p = pointOnStep(s, i / 20);
          if (i === 0) ctx.moveTo(toX(p.V), toY(p.P));
          else ctx.lineTo(toX(p.V), toY(p.P));
        }
        ctx.strokeStyle = cols[s];
        ctx.lineWidth = s === curStep ? 3.4 : 1.8;
        ctx.globalAlpha = s === curStep ? 1 : 0.55;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      [
        { lbl: 'A', pt: pointOnStep(0, 0), dx: -11, dy: -4 },
        { lbl: 'B', pt: pointOnStep(1, 0), dx: 9, dy: -4 },
        { lbl: 'C', pt: pointOnStep(2, 0), dx: 9, dy: 4 },
        { lbl: 'D', pt: pointOnStep(3, 0), dx: -11, dy: 10 },
      ].forEach((v) => {
        ctx.beginPath();
        ctx.arc(toX(v.pt.V), toY(v.pt.P), 3.6, 0, Math.PI * 2);
        ctx.fillStyle = fg;
        ctx.fill();
        ctx.fillText(v.lbl, toX(v.pt.V) + v.dx, toY(v.pt.P) + v.dy);
      });

      ctx.beginPath();
      ctx.arc(toX(pt.V), toY(pt.P), 5.8, 0, Math.PI * 2);
      ctx.fillStyle = cols[curStep];
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    const loop = () => {
      if (!stateRef.current.paused) {
        prog = (prog + 0.008) % 4;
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
  }, []);

  const meta = STEP_META[lockedStep === -1 ? activeIdx : lockedStep];

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1">
          {[
            { s: -1, lbl: 'পূর্ণ চক্র' },
            { s: 0, lbl: '১: A→B' },
            { s: 1, lbl: '২: B→C' },
            { s: 2, lbl: '৩: C→D' },
            { s: 3, lbl: '৪: D→A' },
          ].map((b) => (
            <button
              key={b.s}
              type="button"
              onClick={() => setLockedStep(b.s)}
              className={`min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                lockedStep === b.s
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)]'
                  : 'bg-[var(--surface)] border border-[var(--card-border)] text-[var(--muted)]'
              }`}
            >
              {b.lbl}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] cursor-pointer"
        >
          {paused ? 'চালু' : 'বিরতি'}
        </button>
      </div>

      <div className="w-full overflow-hidden rounded-lg bg-[var(--surface)] border border-[var(--card-border)]">
        <canvas ref={canvasRef} className="w-full block" />
      </div>

      <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
        <strong className="text-[var(--fg)]">{meta.name}:</strong> {meta.desc}
      </p>
    </div>
  );
}
