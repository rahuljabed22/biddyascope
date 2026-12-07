"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

const R = 0.082057; // L·atm / (mol·K)

function computeValues(preset, pAtmInput, tCInput) {
  let P_kPa, P_atm, T_K, Vm_L, t_c;
  if (preset === 'satp') {
    P_kPa = 100.0;
    P_atm = 100.0 / 101.325;
    t_c = 25;
    T_K = 298.15;
    Vm_L = 24.789;
  } else if (preset === 'stp') {
    P_atm = 1.0;
    P_kPa = 101.325;
    t_c = 0;
    T_K = 273.15;
    Vm_L = 22.414;
  } else if (preset === 'ntp') {
    P_atm = 1.0;
    P_kPa = 101.325;
    t_c = 20;
    T_K = 293.15;
    Vm_L = 24.04;
  } else {
    P_atm = pAtmInput;
    P_kPa = P_atm * 101.325;
    t_c = tCInput;
    T_K = t_c + 273.15;
    Vm_L = (R * T_K) / P_atm;
  }
  return {
    P_atm,
    P_kPa,
    P_mmHg: P_atm * 760,
    P_bar: P_kPa / 100,
    t_c,
    T_K,
    t_f: (t_c * 9) / 5 + 32,
    Vm_L,
  };
}

export default function GasUnitsAndStatesSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  const [preset, setPreset] = useState('stp');
  const [pAtm, setPAtm] = useState(1.0);
  const [tC, setTC] = useState(0);
  const [running, setRunning] = useState(true);

  const stateRef = useRef({ preset, pAtm, tC, running, isDark });
  stateRef.current = { preset, pAtm, tC, running, isDark };

  const particlesRef = useRef(
    Array.from({ length: 34 }, () => {
      const ang = Math.random() * Math.PI * 2;
      return {
        nx: 0.1 + Math.random() * 0.8,
        ny: 0.1 + Math.random() * 0.8,
        vx: Math.cos(ang),
        vy: Math.sin(ang),
      };
    })
  );
  const flashesRef = useRef([]);

  const applyPreset = (name) => {
    setPreset(name);
    if (name === 'stp') {
      setPAtm(1.0);
      setTC(0);
    } else if (name === 'ntp') {
      setPAtm(1.0);
      setTC(20);
    } else if (name === 'satp') {
      setPAtm(Number((100 / 101.325).toFixed(3)));
      setTC(25);
    }
  };

  const reset = () => {
    applyPreset('stp');
    setRunning(true);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = performance.now();

    const syncSize = () => {
      const w = Math.max(280, Math.floor(wrap.clientWidth));
      const h = w < 430 ? 390 : 250;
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

      const { preset: pr, pAtm: pa, tC: tc, running: run, isDark: dark } = stateRef.current;
      const v = computeValues(pr, pa, tc);
      const { w: W, h: H } = dims;
      const stacked = W < 430;

      const pal = {
        fg: dark ? '#f8fafc' : '#0f172a',
        muted: dark ? '#94a3b8' : '#475569',
        border: dark ? '#334155' : '#cbd5e1',
        chamberBg: dark ? 'rgba(96,165,250,0.10)' : 'rgba(37,99,235,0.06)',
        pistonFill: dark ? '#475569' : '#cbd5e1',
        pistonStroke: dark ? '#94a3b8' : '#64748b',
        mercury: '#ef4444',
      };

      ctx.clearRect(0, 0, W, H);

      // Layout coordinates (stacked on narrow mobile, side-by-side on wider screens)
      const cylX = stacked ? 16 : 20;
      const cylW = stacked ? W - 32 : Math.floor(W * 0.47);
      const cylTop = 34;
      const cylBot = stacked ? 190 : H - 28;
      const cylMaxH = cylBot - cylTop;

      const volFrac = Math.max(0.22, Math.min(0.92, v.Vm_L / 52));
      const gasH = cylMaxH * volFrac;
      const pistonY = cylBot - gasH;

      const badge =
        pr === 'stp'
          ? 'STP অবস্থা'
          : pr === 'ntp'
          ? 'NTP অবস্থা'
          : pr === 'satp'
          ? 'SATP (কক্ষ) অবস্থা'
          : 'কাস্টম অবস্থা';

      ctx.fillStyle = pal.fg;
      ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText(`গ্যাস সিলিন্ডার (${badge})`, cylX, 20);

      // Gas interior
      ctx.fillStyle = pal.chamberBg;
      ctx.fillRect(cylX, pistonY, cylW, gasH);

      // Particles
      const speedScale = Math.sqrt(v.T_K / 273.15) * 1.1;
      const tNorm = Math.max(0, Math.min(1, (v.t_c + 50) / 150));
      const rCol = Math.round(59 + tNorm * 186);
      const gCol = Math.round(130 - tNorm * 25);
      const bCol = Math.round(246 - tNorm * 210);
      const pColor = `rgb(${rCol},${gCol},${bCol})`;

      for (const p of particlesRef.current) {
        if (run) {
          p.nx += (p.vx * speedScale * dt * 110) / cylW;
          p.ny += (p.vy * speedScale * dt * 110) / Math.max(30, gasH);
          if (p.nx < 0.04) {
            p.nx = 0.04;
            p.vx = Math.abs(p.vx);
            flashesRef.current.push({ x: cylX, y: pistonY + p.ny * gasH, a: 1 });
          } else if (p.nx > 0.96) {
            p.nx = 0.96;
            p.vx = -Math.abs(p.vx);
            flashesRef.current.push({ x: cylX + cylW, y: pistonY + p.ny * gasH, a: 1 });
          }
          if (p.ny < 0.06) {
            p.ny = 0.06;
            p.vy = Math.abs(p.vy);
            flashesRef.current.push({ x: cylX + p.nx * cylW, y: pistonY, a: 1 });
          } else if (p.ny > 0.94) {
            p.ny = 0.94;
            p.vy = -Math.abs(p.vy);
            flashesRef.current.push({ x: cylX + p.nx * cylW, y: cylBot, a: 1 });
          }
        }
        ctx.fillStyle = pColor;
        ctx.beginPath();
        ctx.arc(cylX + p.nx * cylW, pistonY + p.ny * gasH, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Collision flashes
      flashesRef.current = flashesRef.current.filter((f) => f.a > 0.06);
      for (const f of flashesRef.current) {
        ctx.fillStyle = `rgba(245, 158, 11, ${f.a * 0.85})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        if (run) f.a -= dt * 3.6;
      }

      // Cylinder U-walls
      ctx.strokeStyle = pal.fg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cylX, cylTop);
      ctx.lineTo(cylX, cylBot);
      ctx.lineTo(cylX + cylW, cylBot);
      ctx.lineTo(cylX + cylW, cylTop);
      ctx.stroke();

      // Movable piston
      const pistonH = 12;
      ctx.fillStyle = pal.pistonFill;
      ctx.strokeStyle = pal.pistonStroke;
      ctx.lineWidth = 1.5;
      ctx.fillRect(cylX + 1, pistonY - pistonH, cylW - 2, pistonH);
      ctx.strokeRect(cylX + 1, pistonY - pistonH, cylW - 2, pistonH);

      const rodTop = Math.max(cylTop - 4, pistonY - pistonH - 18);
      const rodH = Math.max(4, pistonY - pistonH - rodTop);
      ctx.fillRect(cylX + cylW / 2 - 4, rodTop, 8, rodH);

      ctx.fillStyle = pal.muted;
      ctx.font = '11px "Noto Sans Bengali", sans-serif';
      ctx.fillText(`দেয়ালে ধাক্কা = চাপ (${v.P_atm.toFixed(2)} atm)`, cylX, cylBot + 16);

      // Second section: Mercury Barometer + STP/NTP/SATP Molar Volume Comparison
      const rightX = stacked ? 16 : cylX + cylW + 24;
      const rightTop = stacked ? 222 : 20;
      const rightW = stacked ? W - 32 : W - rightX - 16;

      if (stacked) {
        ctx.strokeStyle = pal.border;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(16, 212);
        ctx.lineTo(W - 16, 212);
        ctx.stroke();
      }

      ctx.fillStyle = pal.fg;
      ctx.font = '600 12px "Noto Sans Bengali", sans-serif';
      ctx.fillText('পারদ ব্যারোমিটার ও মোলার আয়তন', rightX, stacked ? rightTop + 12 : 20);

      const tubeX = rightX + 8;
      const tubeW = 16;
      const tubeTop = stacked ? rightTop + 24 : 38;
      const tubeBot = stacked ? H - 24 : H - 30;
      const tubeH = Math.max(80, tubeBot - tubeTop);

      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(tubeX, tubeTop, tubeW, tubeH);

      const hgFrac = Math.max(0.08, Math.min(0.96, v.P_mmHg / 1950));
      const hgH = tubeH * hgFrac;
      ctx.fillStyle = pal.mercury;
      ctx.fillRect(tubeX + 2, tubeBot - hgH, tubeW - 4, hgH);

      ctx.beginPath();
      ctx.arc(tubeX + tubeW / 2, tubeBot + 4, 10, 0, Math.PI * 2);
      ctx.fill();

      // 760 mmHg reference tick
      const tickY = tubeBot - tubeH * (760 / 1950);
      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(tubeX + tubeW + 2, tickY);
      ctx.lineTo(tubeX + tubeW + 8, tickY);
      ctx.stroke();

      const infoX = tubeX + tubeW + 14;
      const infoTop = tubeTop + 14;
      ctx.fillStyle = pal.fg;
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillText(`h = ${v.P_mmHg.toFixed(0)} mmHg`, infoX, infoTop);
      ctx.fillStyle = pal.muted;
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText(`= ${v.P_kPa.toFixed(1)} kPa (${v.P_bar.toFixed(2)} bar)`, infoX, infoTop + 18);

      // Molar volume comparison bars
      const barTop = infoTop + 42;
      ctx.fillStyle = pal.fg;
      ctx.font = '600 11px "Noto Sans Bengali", sans-serif';
      ctx.fillText('১ মোল আয়তন তুলনা (L):', infoX, barTop);

      const refs = [
        { label: 'STP', val: 22.414, col: '#3b82f6' },
        { label: 'NTP', val: 24.04, col: '#10b981' },
        { label: 'SATP', val: 24.789, col: '#f59e0b' },
      ];
      const availW = Math.max(50, rightX + rightW - (infoX + 42) - 42);
      refs.forEach((r, idx) => {
        const y = barTop + 14 + idx * 22;
        const active = pr === r.label.toLowerCase();
        ctx.fillStyle = active ? pal.fg : pal.muted;
        ctx.font = active ? '600 11px monospace' : '11px monospace';
        ctx.fillText(r.label, infoX, y + 9);

        const bx = infoX + 40;
        const bw = Math.max(12, (r.val / 28) * availW);
        ctx.fillStyle = r.col;
        ctx.globalAlpha = active ? 1 : 0.35;
        ctx.fillRect(bx, y, bw, 10);
        ctx.globalAlpha = 1;

        ctx.fillStyle = active ? pal.fg : pal.muted;
        ctx.font = '11px monospace';
        ctx.fillText(r.val.toFixed(1), bx + bw + 5, y + 9);
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const v = computeValues(preset, pAtm, tC);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      {/* Preset & Play/Pause Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            ['stp', 'STP (0°C, 1 atm)'],
            ['ntp', 'NTP (20°C, 1 atm)'],
            ['satp', 'SATP (25°C, 100 kPa)'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                preset === key
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                  : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {running ? 'বিরতি' : 'চালু'}
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="রিসেট"
            className="min-h-[38px] px-2.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="space-y-1 block">
          <div className="flex justify-between text-[var(--muted)]">
            <span>প্রযুক্ত চাপ (P)</span>
            <span className="font-mono font-semibold text-[var(--fg)]">{v.P_atm.toFixed(2)} atm</span>
          </div>
          <input
            type="range"
            min="0.50"
            max="2.50"
            step="0.01"
            value={pAtm}
            onChange={(e) => {
              setPreset('custom');
              setPAtm(parseFloat(e.target.value));
            }}
          />
        </label>

        <label className="space-y-1 block">
          <div className="flex justify-between text-[var(--muted)]">
            <span>তাপমাত্রা (t)</span>
            <span className="font-mono font-semibold text-[var(--fg)]">{v.t_c} °C ({v.T_K.toFixed(1)} K)</span>
          </div>
          <input
            type="range"
            min="-50"
            max="100"
            step="1"
            value={tC}
            onChange={(e) => {
              setPreset('custom');
              setTC(parseInt(e.target.value, 10));
            }}
          />
        </label>
      </div>

      {/* Canvas */}
      <div ref={wrapRef} className="w-full overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
        <canvas ref={canvasRef} className="block w-full" />
      </div>

      {/* Live Unit Readouts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-3 py-2">
          <div className="text-[var(--muted)] mb-0.5">চাপ (P) রূপান্তর</div>
          <div className="font-mono text-[var(--fg)] leading-snug">
            {v.P_atm.toFixed(3)} atm · <strong>{v.P_kPa.toFixed(2)} kPa</strong>
            <br />
            {v.P_mmHg.toFixed(1)} mmHg (torr) · {v.P_bar.toFixed(3)} bar
          </div>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-3 py-2">
          <div className="text-[var(--muted)] mb-0.5">তাপমাত্রা (t / T)</div>
          <div className="font-mono text-[var(--fg)] leading-snug">
            {v.t_c} °C · <strong>{v.T_K.toFixed(2)} K</strong>
            <br />
            {v.t_f.toFixed(1)} °F
          </div>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-3 py-2">
          <div className="text-[var(--muted)] mb-0.5">১ মোল আয়তন (Vₘ)</div>
          <div className="font-mono text-[var(--fg)] leading-snug">
            <strong>{v.Vm_L.toFixed(3)} L</strong> (dm³) · {(v.Vm_L * 1000).toFixed(0)} cm³
            <br />
            {v.Vm_L.toFixed(3)} × 10⁻³ m³
          </div>
        </div>
      </div>
    </div>
  );
}
