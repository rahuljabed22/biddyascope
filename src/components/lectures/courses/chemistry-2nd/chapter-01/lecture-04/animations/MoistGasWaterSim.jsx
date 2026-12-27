"use client";

import React, { useEffect, useRef, useState } from 'react';

// Approximate aqueous tension (mmHg) at 10C..50C
function vaporPressureMmHg(tempC) {
  // Antoine approximation for water (accurate within 0.5 mmHg)
  const A = 8.07131;
  const B = 1730.63;
  const C = 233.426;
  return Math.pow(10, A - B / (C + tempC));
}

export default function MoistGasWaterSim({ isDark }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [tempC, setTempC] = useState(25);
  const [pTotal, setPTotal] = useState(760);

  const f = vaporPressureMmHg(tempC);
  const pDry = Math.max(0, pTotal - f);

  const stateRef = useRef({ tempC, pTotal, f, pDry, isDark });
  stateRef.current = { tempC, pTotal, f, pDry, isDark };

  const dotsRef = useRef(
    Array.from({ length: 36 }, (_, i) => {
      const a = Math.random() * Math.PI * 2;
      return {
        isVapor: i >= 22,
        nx: 0.1 + Math.random() * 0.8,
        ny: 0.1 + Math.random() * 0.8,
        vx: Math.cos(a) * 0.5,
        vy: Math.sin(a) * 0.5,
      };
    })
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
      const h = w < 440 ? 310 : 215;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(syncSize);
    ro.observe(wrap);
    syncSize();

    const draw = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const { tempC: tc, pTotal: pt, f: cf, pDry: cd, isDark: dark } = stateRef.current;
      const W = canvas.clientWidth || 480;
      const H = canvas.clientHeight || 215;
      const stacked = W < 440;

      const fg = dark ? '#f1f5f9' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';

      ctx.clearRect(0, 0, W, H);

      // Pneumatic trough geometry
      const tx = stacked ? (W - 220) / 2 : 16;
      const ty = 14;
      const tw = 220;
      const th = 166;

      // Water bath trough
      ctx.fillStyle = dark ? 'rgba(14,165,233,0.28)' : 'rgba(56,189,248,0.34)';
      ctx.fillRect(tx + 8, ty + 118, tw - 16, 46);
      ctx.strokeStyle = dark ? '#64748b' : '#334155';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(tx + 8, ty + 106);
      ctx.lineTo(tx + 8, ty + 164);
      ctx.lineTo(tx + tw - 8, ty + 164);
      ctx.lineTo(tx + tw - 8, ty + 106);
      ctx.stroke();

      // Inverted graduated gas jar
      const jx = tx + 52;
      const jy = ty + 8;
      const jw = 116;
      const jh = 136;
      const waterLevelY = jy + 92;

      ctx.fillStyle = dark ? 'rgba(30,41,59,0.55)' : 'rgba(255,255,255,0.65)';
      ctx.beginPath();
      ctx.roundRect(jx, jy, jw, waterLevelY - jy, [10, 10, 0, 0]);
      ctx.fill();

      // Water inside jar
      ctx.fillStyle = dark ? 'rgba(14,165,233,0.42)' : 'rgba(14,165,233,0.42)';
      ctx.fillRect(jx, waterLevelY, jw, jh - (waterLevelY - jy));

      // Jar glass outline
      ctx.strokeStyle = dark ? '#cbd5e1' : '#1e293b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(jx, jy + jh);
      ctx.lineTo(jx, jy + 10);
      ctx.quadraticCurveTo(jx, jy, jx + 12, jy);
      ctx.lineTo(jx + jw - 12, jy);
      ctx.quadraticCurveTo(jx + jw, jy, jx + jw, jy + 10);
      ctx.lineTo(jx + jw, jy + jh);
      ctx.stroke();

      // Rising bubbles from delivery tube
      const tSec = now / 1000;
      for (let b = 0; b < 3; b++) {
        const prog = ((tSec * 0.7 + b * 0.33) % 1);
        const by = jy + jh - 4 - prog * (jy + jh - waterLevelY - 4);
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(jx + jw / 2 + Math.sin(prog * 8 + b) * 6, by, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Particles inside headspace (dry gas = emerald, water vapor = sky blue; vapor count rises with temp!)
      const activeVapor = Math.max(2, Math.min(14, Math.round((cf / 95) * 14)));
      const headH = waterLevelY - jy - 6;

      dotsRef.current.forEach((d, idx) => {
        if (d.isVapor && idx - 22 >= activeVapor) return;
        const spd = d.isVapor ? 0.65 + (tc / 60) * 0.6 : 0.75;
        d.nx += d.vx * spd * dt;
        d.ny += d.vy * spd * dt;
        if (d.nx < 0.08) { d.nx = 0.08; d.vx = Math.abs(d.vx); }
        if (d.nx > 0.92) { d.nx = 0.92; d.vx = -Math.abs(d.vx); }
        if (d.ny < 0.08) { d.ny = 0.08; d.vy = Math.abs(d.vy); }
        if (d.ny > 0.92) { d.ny = 0.92; d.vy = -Math.abs(d.vy); }

        ctx.fillStyle = d.isVapor ? '#0ea5e9' : '#10b981';
        ctx.beginPath();
        ctx.arc(jx + d.nx * jw, jy + 4 + d.ny * headH, d.isVapor ? 3.5 : 3.2, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = muted;
      ctx.font = '700 11.5px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`পানির তাপমাত্রা: ${tc}°C`, tx + tw / 2, ty + 180);

      // Breakdown Panel (Right or Bottom)
      const rx = stacked ? 16 : tx + tw + 22;
      const ry = stacked ? ty + 196 : 26;
      const rw = stacked ? W - 32 : W - rx - 14;

      ctx.textAlign = 'left';
      ctx.fillStyle = fg;
      ctx.font = '700 13px "Noto Sans Bengali", sans-serif';
      ctx.fillText('চাপ বিয়োগের হিসাব (P_dry = P_total − f):', rx, ry + 6);

      // Stacked pressure bar
      const barY = ry + 20;
      const barH = 22;
      const dryRatio = pt > 0 ? cd / pt : 0;
      const dryW = rw * dryRatio;

      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.roundRect(rx, barY, Math.max(4, dryW), barH, [6, 0, 0, 6]);
      ctx.fill();

      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.roundRect(rx + dryW, barY, Math.max(4, rw - dryW), barH, [0, 6, 6, 0]);
      ctx.fill();

      ctx.font = '700 12.5px "Noto Sans Bengali", sans-serif';
      ctx.fillStyle = fg;
      ctx.fillText(`মোট চাপ (P_total) = ${pt.toFixed(1)} mm(Hg)`, rx, barY + 46);
      ctx.fillStyle = '#0284c7';
      ctx.fillText(`(−) জলীয়বাষ্পের চাপ (f) = ${cf.toFixed(1)} mm(Hg)`, rx, barY + 68);
      ctx.fillStyle = '#059669';
      ctx.fillText(`শুষ্ক গ্যাসের আসল চাপ (P_dry) = ${cd.toFixed(1)} mm(Hg)`, rx, barY + 92);

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="my-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]/50 p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <div className="text-sm font-bold text-[var(--fg)]">লাইভ পানির ওপর গ্যাস সংগ্রহ (জলীয়বাষ্প বিয়োগ)</div>
        <div className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
          শুষ্ক চাপ = {pDry.toFixed(1)} mm(Hg)
        </div>
      </div>

      <div ref={wrapRef} className="w-full">
        <canvas ref={canvasRef} className="block w-full rounded-lg" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="space-y-1">
          <div className="flex justify-between font-semibold">
            <span className="text-sky-600 dark:text-sky-400">পানির তাপমাত্রা (বাড়ালে f বাড়ে!)</span>
            <span>{tempC}°C → f = {f.toFixed(1)} mm(Hg)</span>
          </div>
          <input type="range" min={10} max={50} step={1} value={tempC} onChange={(e) => setTempC(Number(e.target.value))} />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-semibold">
            <span>বায়ুমণ্ডলীয় / মোট চাপ (P_total)</span>
            <span>{pTotal} mm(Hg)</span>
          </div>
          <input type="range" min={700} max={800} step={5} value={pTotal} onChange={(e) => setPTotal(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
