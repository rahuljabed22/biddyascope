"use client";

import React, { useEffect, useRef, useState } from 'react';

const THERMOS = {
  mercury: {
    label: 'পারদ',
    name: 'তরল পারদ থার্মোমিটার',
    substance: 'কৈশিক নলে পারদ স্তম্ভ',
    prop: 'তরল স্তম্ভের দৈর্ঘ্য (l)',
    unit: 'cm',
    min: -30,
    max: 300,
    calc: (T) => 10 + (T + 30) * 0.085,
    lowWarn: '−39°C-এর নিচে পারদ জমে কঠিন হয়ে যায়!',
    highWarn: '300°C-এর ওপরে পারদ ফুটে বাষ্প হওয়ার ঝুঁকি থাকে!',
  },
  gas: {
    label: 'গ্যাস (স্থির V)',
    name: 'স্থির আয়তন গ্যাস থার্মোমিটার',
    substance: 'স্থির আয়তনে আবদ্ধ গ্যাস',
    prop: 'গ্যাসের চাপ (P)',
    unit: 'kPa',
    min: -270,
    max: 1500,
    calc: (T) => Math.max(0.5, 101.3 * ((T + 273.15) / 273.15)),
    lowWarn: 'অতি নিম্ন তাপমাত্রায় গ্যাস তরল হয়ে যাচ্ছে!',
    highWarn: 'পাত্রের তাপসহন সীমা অতিক্রম করেছে!',
  },
  resistance: {
    label: 'প্লাটিনাম রোধ',
    name: 'প্লাটিনাম রোধ থার্মোমিটার',
    substance: 'প্লাটিনাম রোধ তার',
    prop: 'পরিবাহীর তড়িৎ রোধ (R)',
    unit: 'Ω',
    min: -200,
    max: 1300,
    calc: (T) => Math.max(1, 100 * (1 + 0.00385 * T)),
    lowWarn: '−200°C-এর নিচে রোধ আর সরলরৈখিক থাকে না!',
    highWarn: 'প্লাটিনাম তারের কার্যকর সীমা ছাড়িয়ে গেছে!',
  },
  pyrometer: {
    label: 'পাইরোমিটার',
    name: 'বিকিরণ পাইরোমিটার',
    substance: 'কৃষ্ণকায় পাত / উত্তপ্ত বস্তু',
    prop: 'তাপীয় বিকিরণ (E ∝ T⁴)',
    unit: 'kW/m²',
    min: 500,
    max: 1200,
    calc: (T) => 5.67e-11 * Math.pow(Math.max(100, T + 273.15), 4),
    lowWarn: '500°C-এর নিচে তাপীয় বিকিরণ অতি দুর্বল!',
    highWarn: '',
  },
};

const makeMols = (n) =>
  Array.from({ length: n }, () => ({
    rx: 0.14 + Math.random() * 0.72,
    ry: 0.28 + Math.random() * 0.58,
    ang: Math.random() * Math.PI * 2,
    phase: Math.random() * Math.PI * 2,
  }));

export default function ZerothLawAndThermometerSim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState(1);
  const [running, setRunning] = useState(false);
  const [wallPresent, setWallPresent] = useState(true);
  const [temps, setTemps] = useState({ A: 15, B: 85, C: 50 });

  const [thermoKey, setThermoKey] = useState('mercury');
  const [tempVal, setTempVal] = useState(40);

  const physRef = useRef({
    A: 15,
    B: 85,
    C: 50,
    time: 0,
    uiTick: 0,
    molsA: makeMols(12),
    molsB: makeMols(12),
    molsC: makeMols(16),
  });

  const stateRef = useRef({ tab, running, wallPresent, thermoKey, tempVal, isDark });
  stateRef.current = { tab, running, wallPresent, thermoKey, tempVal, isDark };

  const resetZeroth = () => {
    setRunning(false);
    setWallPresent(true);
    physRef.current.A = 15;
    physRef.current.B = 85;
    physRef.current.C = 50;
    setTemps({ A: 15, B: 85, C: 50 });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = 0;

    const tempColor = (T, alpha = 1) => {
      const t = Math.max(0, Math.min(1, (T - 10) / 80));
      const h = 215 - t * 207;
      return `hsla(${h.toFixed(0)}, 78%, 52%, ${alpha})`;
    };

    const drawArrow = (x1, y1, x2, y2, color) => {
      const ang = Math.atan2(y2 - y1, x2 - x1);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      const head = 6.5;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(ang - 0.48), y2 - head * Math.sin(ang - 0.48));
      ctx.lineTo(x2 - head * Math.cos(ang + 0.48), y2 - head * Math.sin(ang + 0.48));
      ctx.closePath();
      ctx.fill();
    };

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
      const card = dark ? '#1e293b' : '#f8fafc';
      const border = dark ? '#334155' : '#cbd5e1';
      const primary = dark ? '#3b82f6' : '#2563eb';

      ctx.clearRect(0, 0, w, h);

      if (st.tab === 1) {
        const P = physRef.current;
        const padX = compact ? 12 : 22;
        const boxW = w - padX * 2;
        const wallW = compact ? 14 : 18;
        const topY = 26;
        const topH = Math.round(h * 0.44);
        const botY = topY + topH + 4;
        const botH = Math.round(h * 0.31);
        const halfW = (boxW - wallW) / 2;

        const drawBlock = (x, y, bw, bh, T, label, mols) => {
          ctx.fillStyle = tempColor(T, dark ? 0.24 : 0.16);
          ctx.fillRect(x, y, bw, bh);
          ctx.strokeStyle = tempColor(T, 0.9);
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, bw, bh);

          const spd = 1.2 + Math.max(0, (T - 5) / 14);
          const amp = 1.3 + Math.max(0, (T - 10) / 19);
          ctx.fillStyle = tempColor(T, 0.9);
          for (const m of mols) {
            const mx = x + m.rx * bw + Math.cos(P.time * spd + m.phase) * amp;
            const my = y + m.ry * bh + Math.sin(P.time * spd * 1.15 + m.ang) * amp;
            ctx.beginPath();
            ctx.arc(mx, my, compact ? 2.6 : 3.2, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = card;
          ctx.globalAlpha = 0.88;
          ctx.fillRect(x + 5, y + 5, bw - 10, 20);
          ctx.globalAlpha = 1;
          ctx.fillStyle = fg;
          ctx.font = `600 ${compact ? 11 : 12}px "Noto Sans Bengali", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(`${label} (${T.toFixed(1)}°C)`, x + bw / 2, y + 19);
        };

        drawBlock(padX, topY, halfW, topH, P.A, 'বস্তু A', P.molsA);
        drawBlock(padX + halfW + wallW, topY, halfW, topH, P.B, 'বস্তু B', P.molsB);
        drawBlock(padX, botY, boxW, botH, P.C, compact ? 'বস্তু C (থার্মোমিটার)' : 'তৃতীয় বস্তু C (থার্মোমিটার)', P.molsC);

        const wx = padX + halfW;
        if (st.wallPresent) {
          ctx.fillStyle = border;
          ctx.fillRect(wx, topY, wallW, topH);
          ctx.strokeStyle = muted;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          for (let yy = topY + 6; yy < topY + topH; yy += 9) {
            ctx.moveTo(wx + 2, yy);
            ctx.lineTo(wx + wallW - 2, yy - 5);
          }
          ctx.stroke();
          ctx.fillStyle = muted;
          ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('কুপরিবাহী দেওয়াল', wx + wallW / 2, topY - 8);
        } else {
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(wx + wallW / 2, topY + 4);
          ctx.lineTo(wx + wallW / 2, topY + topH - 4);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#10b981';
          ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('দেওয়াল সরানো হয়েছে', wx + wallW / 2, topY - 8);
        }

        const pulse = Math.sin(P.time * 5) * 3;
        if (Math.abs(P.B - P.C) > 0.6) {
          const bx = padX + halfW + wallW + halfW / 2;
          if (P.B > P.C) drawArrow(bx, topY + topH - 12 + pulse, bx, botY + 16 + pulse, '#ef4444');
          else drawArrow(bx, botY + 16 - pulse, bx, topY + topH - 12 - pulse, '#ef4444');
        }
        if (Math.abs(P.C - P.A) > 0.6) {
          const ax = padX + halfW / 2;
          if (P.C > P.A) drawArrow(ax, botY + 16 - pulse, ax, topY + topH - 12 - pulse, '#f97316');
          else drawArrow(ax, topY + topH - 12 + pulse, ax, botY + 16 + pulse, '#f97316');
        }
        if (!st.wallPresent && Math.abs(P.B - P.A) > 0.6) {
          const cy = topY + topH / 2 + 8;
          if (P.B > P.A) drawArrow(wx + wallW + 14 - pulse, cy, wx - 14 - pulse, cy, '#ef4444');
          else drawArrow(wx - 14 + pulse, cy, wx + wallW + 14 + pulse, cy, '#ef4444');
        }

        const isEq = Math.abs(P.A - P.B) < 0.5 && Math.abs(P.A - P.C) < 0.5;
        ctx.textAlign = 'center';
        ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
        ctx.fillStyle = isEq ? '#10b981' : muted;
        const msg = isEq
          ? st.wallPresent
            ? 'তাপীয় সাম্য অর্জিত! এখন দেওয়াল সরিয়ে পরীক্ষা করুন।'
            : 'শূন্যতম সূত্র প্রমাণিত: A ও B-এর মাঝে কোনো তাপ প্রবাহ নেই।'
          : 'তাপ উচ্চ তাপমাত্রা (লাল) থেকে নিম্ন তাপমাত্রার (নীল) দিকে যায়';
        ctx.fillText(msg, w / 2, h - 10);
      } else {
        const cfg = THERMOS[st.thermoKey];
        const T = st.tempVal;
        const inRange = T >= cfg.min && T <= cfg.max;
        const frac = Math.max(0, Math.min(1, (T - cfg.min) / (cfg.max - cfg.min)));
        const pad = 10;
        const gap = 10;
        const devW = compact ? w - pad * 2 : (w - pad * 2 - gap) * 0.48;
        const devH = compact ? h * 0.46 : h - pad * 2;
        const grpX = compact ? pad : pad + devW + gap;
        const grpY = compact ? pad + devH + 8 : pad;
        const grpW = compact ? w - pad * 2 : w - grpX - pad;
        const grpH = compact ? h - grpY - pad : h - pad * 2;

        // Device box
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.025)';
        ctx.strokeStyle = border;
        ctx.lineWidth = 1;
        ctx.fillRect(pad, pad, devW, devH);
        ctx.strokeRect(pad, pad, devW, devH);

        ctx.fillStyle = fg;
        ctx.font = `600 ${compact ? 11 : 12}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(cfg.name, pad + devW / 2, pad + 17);

        const cx = pad + devW / 2;
        const cy = pad + devH / 2 + 10;

        if (st.thermoKey === 'mercury') {
          if (compact) {
            // Horizontal tube on narrow mobile
            const tx = pad + 42;
            const tw = devW - 64;
            const ty = cy - 8;
            ctx.strokeStyle = muted;
            ctx.lineWidth = 1.8;
            ctx.strokeRect(tx, ty, tw, 16);
            ctx.beginPath();
            ctx.arc(tx - 10, cy, 13, 0, Math.PI * 2);
            ctx.fillStyle = inRange ? '#ef4444' : '#94a3b8';
            ctx.fill();
            ctx.stroke();
            ctx.fillRect(tx, ty + 3, Math.max(6, frac * (tw - 4)), 10);
          } else {
            const tx = cx - 9;
            const ty = pad + 32;
            const th = devH - 74;
            ctx.strokeStyle = muted;
            ctx.lineWidth = 2;
            ctx.strokeRect(tx, ty, 18, th);
            ctx.beginPath();
            ctx.arc(cx, ty + th + 13, 15, 0, Math.PI * 2);
            ctx.fillStyle = inRange ? '#ef4444' : '#94a3b8';
            ctx.fill();
            ctx.stroke();
            const colH = Math.max(6, frac * (th - 8));
            ctx.fillRect(tx + 4, ty + th - colH, 10, colH + 3);
          }
        } else if (st.thermoKey === 'gas') {
          const r = compact ? 24 : 34;
          const bx = cx - (compact ? 36 : 28);
          ctx.beginPath();
          ctx.arc(bx, cy, r, 0, Math.PI * 2);
          ctx.fillStyle = inRange ? 'rgba(59,130,246,0.18)' : 'rgba(148,163,184,0.16)';
          ctx.fill();
          ctx.strokeStyle = primary;
          ctx.lineWidth = 2;
          ctx.stroke();
          const spd = 1 + frac * 5.5;
          ctx.fillStyle = inRange ? primary : '#94a3b8';
          for (let i = 0; i < 8; i++) {
            const a = physRef.current.time * spd + i * 2.1;
            const rad = (r - 7) * Math.abs(Math.sin(physRef.current.time * spd * 0.7 + i));
            ctx.beginPath();
            ctx.arc(bx + Math.cos(a) * rad, cy + Math.sin(a * 1.1) * rad, 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
          // Pressure dial
          const gx = cx + (compact ? 36 : 38);
          const gr = compact ? 22 : 26;
          ctx.beginPath();
          ctx.arc(gx, cy + 8, gr, Math.PI, 0);
          ctx.strokeStyle = muted;
          ctx.lineWidth = 2;
          ctx.stroke();
          const ang = Math.PI + frac * Math.PI;
          ctx.beginPath();
          ctx.moveTo(gx, cy + 8);
          ctx.lineTo(gx + Math.cos(ang) * (gr - 4), cy + 8 + Math.sin(ang) * (gr - 4));
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 2.4;
          ctx.stroke();
        } else if (st.thermoKey === 'resistance') {
          const sx = pad + 20;
          const ex = pad + devW - 20;
          const steps = 10;
          const dx = (ex - sx) / steps;
          ctx.beginPath();
          ctx.moveTo(sx, cy - 10);
          for (let i = 1; i < steps; i++) {
            ctx.lineTo(sx + i * dx, cy - 10 + (i % 2 === 0 ? -11 : 11));
          }
          ctx.lineTo(ex, cy - 10);
          ctx.strokeStyle = inRange ? `hsl(${36 - frac * 30}, 85%, 52%)` : '#94a3b8';
          ctx.lineWidth = 2.6;
          ctx.stroke();
          ctx.fillStyle = border;
          ctx.fillRect(sx, cy + 16, ex - sx, 11);
          ctx.fillStyle = inRange ? '#f59e0b' : '#94a3b8';
          ctx.fillRect(sx, cy + 16, Math.max(8, (ex - sx) * frac), 11);
        } else {
          const glowHue = 10 + frac * 45;
          const glowL = inRange ? 40 + frac * 42 : 26;
          const rad = compact ? 22 : 34;
          const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad + 16);
          grad.addColorStop(0, inRange ? `hsl(${glowHue}, 95%, ${glowL}%)` : '#64748b');
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, rad + 16, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = inRange ? `hsl(${glowHue}, 95%, ${Math.min(86, glowL + 10)}%)` : '#475569';
          ctx.fillRect(cx - rad * 0.7, cy - rad * 0.7, rad * 1.4, rad * 1.4);
        }

        // Graph box
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.025)';
        ctx.strokeStyle = border;
        ctx.lineWidth = 1;
        ctx.fillRect(grpX, grpY, grpW, grpH);
        ctx.strokeRect(grpX, grpY, grpW, grpH);

        ctx.fillStyle = fg;
        ctx.font = `600 ${compact ? 11 : 12}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('ধর্ম (x) বনাম তাপমাত্রা (T)', grpX + grpW / 2, grpY + 17);

        const gx = grpX + 26;
        const gy = grpY + 26;
        const gw = grpW - 40;
        const gh = grpH - 52;
        ctx.strokeStyle = muted;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gy + gh);
        ctx.lineTo(gx + gw, gy + gh);
        ctx.stroke();

        const yMin = cfg.calc(cfg.min);
        const yMax = cfg.calc(cfg.max);
        ctx.strokeStyle = primary;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i <= 36; i++) {
          const f = i / 36;
          const tt = cfg.min + f * (cfg.max - cfg.min);
          const vv = cfg.calc(tt);
          const px = gx + f * gw;
          const py = gy + gh - ((vv - yMin) / Math.max(0.001, yMax - yMin)) * (gh - 6);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const clT = Math.max(cfg.min, Math.min(cfg.max, T));
        const fNow = (clT - cfg.min) / (cfg.max - cfg.min);
        const vNow = cfg.calc(clT);
        const px = gx + fNow * gw;
        const py = gy + gh - ((vNow - yMin) / Math.max(0.001, yMax - yMin)) * (gh - 6);
        ctx.fillStyle = inRange ? '#10b981' : '#ef4444';
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = muted;
        ctx.font = '11px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`${cfg.min}°C`, gx, gy + gh + 14);
        ctx.textAlign = 'right';
        ctx.fillText(`${cfg.max}°C`, gx + gw, gy + gh + 14);
      }
    };

    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
      lastTs = ts;
      const P = physRef.current;
      P.time += dt;

      if (stateRef.current.tab === 1 && stateRef.current.running) {
        const k = 0.55;
        const kDir = 0.45;
        const dAC = (P.C - P.A) * k * dt;
        const dBC = (P.C - P.B) * k * dt;
        const dAB = stateRef.current.wallPresent ? 0 : (P.B - P.A) * kDir * dt;
        P.A += dAC + dAB;
        P.B += dBC - dAB;
        P.C -= (dAC + dBC) * 0.7;
        if (Math.abs(P.A - P.B) < 0.3 && Math.abs(P.A - P.C) < 0.3) {
          const avg = (P.A + P.B + P.C) / 3;
          P.A = P.B = P.C = avg;
        }
        P.uiTick += dt;
        if (P.uiTick > 0.12) {
          P.uiTick = 0;
          setTemps({ A: P.A, B: P.B, C: P.C });
        }
      }
      draw();
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const curCfg = THERMOS[thermoKey];
  const inRange = tempVal >= curCfg.min && tempVal <= curCfg.max;
  const propVal = curCfg.calc(tempVal).toFixed(1);
  const isEq = Math.abs(temps.A - temps.B) < 0.5 && Math.abs(temps.A - temps.C) < 0.5;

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
            শূন্যতম সূত্র ল্যাব
          </button>
          <button type="button" onClick={() => setTab(2)} className={`${btnCls(tab === 2)} shrink-0`}>
            উষ্ণতামিতিক ধর্ম ল্যাব
          </button>
        </div>

        {tab === 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] cursor-pointer"
            >
              {running ? '⏸ থামাও' : '▶ শুরু করো'}
            </button>
            <button
              type="button"
              onClick={resetZeroth}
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
            className="w-full h-[270px] sm:h-[285px] block rounded-xl bg-[var(--card)] border border-[var(--card-border)]"
          />
        </div>

        <div className="md:col-span-5 space-y-2.5 text-xs">
          {tab === 1 ? (
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setWallPresent((w) => !w)}
                className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-xs font-semibold text-[var(--fg)] cursor-pointer"
              >
                {wallPresent ? 'কুপরিবাহী দেওয়াল সরাও' : 'কুপরিবাহী দেওয়াল বসাও'}
              </button>
              <div className="grid grid-cols-3 gap-1.5 text-center">
                <div className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] p-2">
                  <div className="text-[var(--muted)]">বস্তু A</div>
                  <div className="font-mono font-bold text-sm">{temps.A.toFixed(1)}°C</div>
                </div>
                <div className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] p-2">
                  <div className="text-[var(--muted)]">বস্তু C</div>
                  <div className="font-mono font-bold text-sm">{temps.C.toFixed(1)}°C</div>
                </div>
                <div className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] p-2">
                  <div className="text-[var(--muted)]">বস্তু B</div>
                  <div className="font-mono font-bold text-sm">{temps.B.toFixed(1)}°C</div>
                </div>
              </div>
              <p className="text-[var(--muted)] leading-relaxed">
                {isEq
                  ? wallPresent
                    ? 'A এবং B উভয়েই C-এর সাথে তাপীয় সাম্যে পৌঁছেছে। এখন দেওয়াল সরিয়ে দেখুন A ও B-এর তাপমাত্রা বদলায় কি না।'
                    : 'দেওয়াল সরালেও A ও B-এর মাঝে কোনো তাপ বিনিময় হচ্ছে না—অর্থাৎ দেওয়াল সরানোর আগেই তারা তাপীয় সাম্যে ছিল!'
                  : 'শুরুতে A (15°C) ও B (85°C) কুপরিবাহী দেওয়াল দিয়ে আলাদা। "শুরু করো" চেপে C-এর মাধ্যমে তাদের তাপীয় সাম্যে পৌঁছানো দেখুন।'}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-1.5">
                {Object.entries(THERMOS).map(([k, v]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setThermoKey(k);
                      if (tempVal < v.min || tempVal > v.max) {
                        setTempVal(Math.round((v.min + Math.min(v.max, 900)) / 2));
                      }
                    }}
                    className={btnCls(thermoKey === k)}
                  >
                    {v.label}
                  </button>
                ))}
              </div>

              <label className="block space-y-1.5 pt-1">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>তাপমাত্রা</span>
                  <span className="font-mono font-bold text-[var(--fg)]">{tempVal}°C</span>
                </div>
                <input
                  type="range"
                  min="-250"
                  max="1200"
                  step="5"
                  value={tempVal}
                  onChange={(e) => setTempVal(parseInt(e.target.value, 10))}
                />
              </label>

              <div className="space-y-1">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">পদার্থ</span>
                  <span className="font-medium text-right">{curCfg.substance}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">ধর্মের মান</span>
                  <span className={`font-mono font-bold ${inRange ? 'text-[var(--success)]' : 'text-[var(--danger)]'}`}>
                    {inRange ? `${propVal} ${curCfg.unit}` : 'পরিসরের বাইরে'}
                  </span>
                </div>
                <p className={`pt-1 leading-relaxed ${inRange ? 'text-[var(--muted)]' : 'text-[var(--danger)] font-medium'}`}>
                  {inRange
                    ? `${curCfg.prop} (${curCfg.min}°C থেকে ${curCfg.max}°C পরিসরে নিয়মিতভাবে পরিবর্তিত হয়)।`
                    : tempVal < curCfg.min
                      ? curCfg.lowWarn
                      : curCfg.highWarn}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
