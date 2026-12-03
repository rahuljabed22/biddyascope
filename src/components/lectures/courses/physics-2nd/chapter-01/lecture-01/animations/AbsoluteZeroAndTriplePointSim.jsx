"use client";

import React, { useEffect, useRef, useState } from 'react';

const makeParticles = () =>
  Array.from({ length: 14 }, () => ({
    rx: 0.1 + Math.random() * 0.8,
    ry: 0.1 + Math.random() * 0.8,
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 2,
  }));

export default function AbsoluteZeroAndTriplePointSim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState(1); // 1 = Absolute Zero, 2 = Fixed Points (Two vs One)
  const [tc, setTc] = useState(27);
  const [calMode, setCalMode] = useState('two'); // 'two' or 'one'
  const [res, setRes] = useState(6.1);

  const particlesRef = useRef(makeParticles());
  const stateRef = useRef({ tab, tc, calMode, res, isDark });
  stateRef.current = { tab, tc, calMode, res, isDark };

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
        const Tk = Math.max(0, st.tc + 273.15);
        const volFrac = Tk / (150 + 273.15);
        const pad = 10;
        const leftW = compact ? Math.round(w * 0.34) : Math.min(155, Math.round(w * 0.35));
        const rightX = pad + leftW + 8;
        const rightW = w - rightX - pad;

        // Left: Gas Cylinder
        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.lineWidth = 1;
        ctx.fillRect(pad, pad, leftW, h - pad * 2);
        ctx.strokeRect(pad, pad, leftW, h - pad * 2);

        ctx.fillStyle = fg;
        ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(compact ? 'গ্যাস সিলিন্ডার' : 'স্থির চাপে গ্যাস', pad + leftW / 2, pad + 17);

        const cylW = Math.max(46, Math.min(76, leftW - 22));
        const cylX = pad + (leftW - cylW) / 2;
        const cylTop = pad + 32;
        const cylH = h - pad * 2 - 64;
        const cylBot = cylTop + cylH;

        ctx.strokeStyle = muted;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cylX, cylTop);
        ctx.lineTo(cylX, cylBot);
        ctx.lineTo(cylX + cylW, cylBot);
        ctx.lineTo(cylX + cylW, cylTop);
        ctx.stroke();

        const gasH = Math.max(4, volFrac * (cylH - 16));
        const pistonY = cylBot - gasH;
        const hue = 215 - Math.min(1, Tk / 423) * 200;

        ctx.fillStyle = `hsla(${hue.toFixed(0)}, 80%, 52%, 0.2)`;
        ctx.fillRect(cylX + 2, pistonY, cylW - 4, gasH - 1);

        const spd = Math.sqrt(Tk / 300) * 0.022;
        ctx.fillStyle = `hsl(${hue.toFixed(0)}, 80%, 52%)`;
        for (const p of particlesRef.current) {
          if (Tk > 1) {
            p.rx += p.vx * spd;
            p.ry += p.vy * spd;
            if (p.rx < 0.08 || p.rx > 0.92) p.vx *= -1;
            if (p.ry < 0.08 || p.ry > 0.92) p.vy *= -1;
            p.rx = Math.max(0.08, Math.min(0.92, p.rx));
            p.ry = Math.max(0.08, Math.min(0.92, p.ry));
          }
          ctx.beginPath();
          ctx.arc(
            cylX + 4 + p.rx * (cylW - 8),
            pistonY + 4 + p.ry * Math.max(2, gasH - 8),
            compact ? 2.2 : 2.6,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }

        ctx.fillStyle = muted;
        ctx.fillRect(cylX + 2, pistonY - 8, cylW - 4, 8);
        ctx.fillRect(cylX + cylW / 2 - 2.5, Math.max(cylTop - 6, pistonY - 22), 5, 14);

        ctx.fillStyle = fg;
        ctx.font = 'bold 11.5px monospace';
        ctx.fillText(`V = ${(Tk / 273.15).toFixed(2)} V₀`, pad + leftW / 2, h - pad - 8);

        // Right: V vs T extrapolation graph
        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.lineWidth = 1;
        ctx.fillRect(rightX, pad, rightW, h - pad * 2);
        ctx.strokeRect(rightX, pad, rightW, h - pad * 2);

        ctx.fillStyle = fg;
        ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('V বনাম T লেখচিত্র', rightX + rightW / 2, pad + 17);

        const gx = rightX + 16;
        const gy = pad + 30;
        const gw = rightW - 28;
        const gh = h - pad * 2 - 64;
        const gBot = gy + gh;

        const mapX = (t) => gx + ((t + 300) / 460) * gw;
        const mapY = (v) => gBot - v * (gh - 8);
        const x0 = mapX(0);
        const xAZ = mapX(-273.15);

        ctx.strokeStyle = muted;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(gx, gBot);
        ctx.lineTo(gx + gw, gBot);
        ctx.moveTo(x0, gy);
        ctx.lineTo(x0, gBot);
        ctx.stroke();

        const gases = [
          { scale: 1.0, color: primary, main: true },
          { scale: 0.72, color: '#10b981', main: false },
          { scale: 0.45, color: '#f59e0b', main: false },
        ];
        for (const g of gases) {
          const v0 = (273.15 / 423.15) * g.scale;
          ctx.strokeStyle = g.color;
          ctx.lineWidth = g.main ? 2.4 : 1.4;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(xAZ, mapY(0));
          ctx.lineTo(x0, mapY(v0));
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(x0, mapY(v0));
          ctx.lineTo(mapX(150), mapY(g.scale));
          ctx.stroke();
        }

        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(xAZ, gBot, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${compact ? 10 : 11}px monospace`;
        ctx.textAlign = 'left';
        ctx.fillText('−273.15°C', Math.max(gx, xAZ - 6), gBot + 15);

        ctx.fillStyle = muted;
        ctx.textAlign = 'center';
        ctx.fillText('0°C', x0, gBot + 15);
        ctx.fillText('100°C', mapX(100), gBot + 15);

        const curX = mapX(st.tc);
        const curY = mapY(volFrac);
        ctx.setLineDash([2, 3]);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(curX, gBot);
        ctx.lineTo(curX, curY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(curX, curY, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Tab 2: Calibration (Two-Fixed vs One-Fixed Triple Point)
        if (st.calMode === 'two') {
          const R0 = 4.5;
          const R100 = 9.5;
          const frac = (st.res - R0) / (R100 - R0);
          const thetaC = frac * 100;
          const thetaF = frac * 180 + 32;

          const bx = compact ? 18 : 28;
          const bw = w - bx * 2;
          const by = 82;
          const bh = 28;

          ctx.fillStyle = fg;
          ctx.font = `600 ${compact ? 11.5 : 12.5}px "Noto Sans Bengali", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('দুই স্থির বিন্দু: মৌলিক ব্যবধান অনুপাত', w / 2, 26);

          ctx.fillStyle = dark ? '#27272a' : '#e2e8f0';
          ctx.fillRect(bx, by, bw, bh);
          ctx.strokeStyle = border;
          ctx.lineWidth = 1.4;
          ctx.strokeRect(bx, by, bw, bh);

          const fw = Math.max(0, Math.min(bw, frac * bw));
          ctx.fillStyle = primary;
          ctx.fillRect(bx, by, fw, bh);

          ctx.strokeStyle = muted;
          ctx.lineWidth = 1;
          for (let i = 0; i <= 10; i++) {
            const tx = bx + (bw * i) / 10;
            ctx.beginPath();
            ctx.moveTo(tx, by + bh);
            ctx.lineTo(tx, by + bh + 6);
            ctx.stroke();
          }

          const curX = bx + fw;
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.moveTo(curX, by - 2);
          ctx.lineTo(curX - 6, by - 12);
          ctx.lineTo(curX + 6, by - 12);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = fg;
          ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
          ctx.textAlign = 'left';
          ctx.fillText('বরফ (0°C / 32°F)', bx, by - 18);
          ctx.textAlign = 'right';
          ctx.fillText('স্টিম (100°C / 212°F)', bx + bw, by - 18);

          ctx.fillStyle = muted;
          ctx.font = '11px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(`R₀ = ${R0} Ω`, bx, by + bh + 20);
          ctx.textAlign = 'right';
          ctx.fillText(`R₁₀₀ = ${R100} Ω`, bx + bw, by + bh + 20);

          const cy = 152;
          const ch = 78;
          const cw = (w - bx * 2 - 10) / 2;
          ctx.fillStyle = dark ? 'rgba(59,130,246,0.16)' : 'rgba(37,99,235,0.08)';
          ctx.strokeStyle = primary;
          ctx.fillRect(bx, cy, cw, ch);
          ctx.strokeRect(bx, cy, cw, ch);
          ctx.textAlign = 'center';
          ctx.fillStyle = fg;
          ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
          ctx.fillText('সেলসিয়াস (100 ভাগ)', bx + cw / 2, cy + 20);
          ctx.fillStyle = primary;
          ctx.font = 'bold 16px monospace';
          ctx.fillText(`${thetaC.toFixed(1)} °C`, bx + cw / 2, cy + 47);
          ctx.fillStyle = muted;
          ctx.font = '11px monospace';
          ctx.fillText(`${(frac * 100).toFixed(0)}%`, bx + cw / 2, cy + 66);

          const rx = bx + cw + 10;
          ctx.fillStyle = dark ? 'rgba(245,158,11,0.16)' : 'rgba(245,158,11,0.09)';
          ctx.strokeStyle = '#f59e0b';
          ctx.fillRect(rx, cy, cw, ch);
          ctx.strokeRect(rx, cy, cw, ch);
          ctx.fillStyle = fg;
          ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
          ctx.fillText('ফারেনহাইট (180 ভাগ)', rx + cw / 2, cy + 20);
          ctx.fillStyle = '#f59e0b';
          ctx.font = 'bold 16px monospace';
          ctx.fillText(`${thetaF.toFixed(1)} °F`, rx + cw / 2, cy + 47);
          ctx.fillStyle = muted;
          ctx.font = '11px monospace';
          ctx.fillText(`32 + ${(frac * 180).toFixed(1)}`, rx + cw / 2, cy + 66);
        } else {
          // One-fixed-point: Triple Point of Water
          const Rtr = 6.7;
          const Tk = (st.res / Rtr) * 273.16;
          const Tc = Tk - 273.15;
          const pad = 12;
          const leftW = compact ? Math.round(w * 0.44) : Math.round(w * 0.43);
          const rx = pad + leftW + 10;
          const rw = w - rx - pad;

          // Triple Point cell
          ctx.fillStyle = dark ? 'rgba(14,165,233,0.14)' : 'rgba(14,165,233,0.08)';
          ctx.strokeStyle = '#0ea5e9';
          ctx.lineWidth = 1.4;
          ctx.fillRect(pad, pad, leftW, h - pad * 2);
          ctx.strokeRect(pad, pad, leftW, h - pad * 2);

          ctx.fillStyle = fg;
          ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('পানির ত্রৈধ বিন্দু কোষ', pad + leftW / 2, pad + 18);
          ctx.fillStyle = muted;
          ctx.font = '10.5px monospace';
          ctx.fillText('4.58 mm Hg | 273.16 K', pad + leftW / 2, pad + 35);

          const fx = pad + 14;
          const fw = leftW - 28;
          const fy = pad + 48;
          const fh = h - pad * 2 - 80;
          ctx.strokeStyle = muted;
          ctx.strokeRect(fx, fy, fw, fh);

          const s1 = fh * 0.33;
          ctx.fillStyle = 'rgba(148,163,184,0.25)';
          ctx.fillRect(fx + 1, fy + 1, fw - 2, s1);
          ctx.fillStyle = 'rgba(59,130,246,0.28)';
          ctx.fillRect(fx + 1, fy + s1, fw - 2, s1);
          ctx.fillStyle = 'rgba(125,211,252,0.45)';
          ctx.fillRect(fx + 1, fy + s1 * 2, fw - 2, fh - s1 * 2 - 1);

          ctx.fillStyle = fg;
          ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
          ctx.fillText('জলীয় বাষ্প', fx + fw / 2, fy + s1 * 0.58);
          ctx.fillText('বিশুদ্ধ পানি', fx + fw / 2, fy + s1 * 1.58);
          ctx.fillText('বিশুদ্ধ বরফ', fx + fw / 2, fy + s1 * 2.58);

          ctx.fillStyle = '#0ea5e9';
          ctx.font = 'bold 11.5px monospace';
          ctx.fillText(`R_tr = ${Rtr} Ω`, pad + leftW / 2, h - pad - 8);

          // Right proportionality panel
          ctx.fillStyle = boxBg;
          ctx.strokeStyle = border;
          ctx.fillRect(rx, pad, rw, h - pad * 2);
          ctx.strokeRect(rx, pad, rw, h - pad * 2);

          ctx.fillStyle = fg;
          ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('সরাসরি সমানুপাত (x ∝ T)', rx + rw / 2, pad + 20);

          const barX = rx + 14;
          const barW = rw - 28;
          const barY = pad + 54;
          ctx.fillStyle = dark ? '#27272a' : '#e2e8f0';
          ctx.fillRect(barX, barY, barW, 20);
          ctx.fillStyle = '#10b981';
          ctx.fillRect(barX, barY, Math.min(barW, (st.res / 10) * barW), 20);

          const trX = barX + (Rtr / 10) * barW;
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(trX, barY - 5);
          ctx.lineTo(trX, barY + 25);
          ctx.stroke();
          ctx.fillStyle = '#ef4444';
          ctx.font = '10.5px monospace';
          ctx.fillText('R_tr', trX, barY - 8);

          ctx.fillStyle = '#10b981';
          ctx.font = 'bold 18px monospace';
          ctx.fillText(`${Tk.toFixed(2)} K`, rx + rw / 2, pad + 128);
          ctx.fillStyle = fg;
          ctx.font = 'bold 12px monospace';
          ctx.fillText(`(≈ ${Tc.toFixed(2)} °C)`, rx + rw / 2, pad + 150);
          ctx.fillStyle = muted;
          ctx.font = '11px monospace';
          ctx.fillText(`R / R_tr = ${(st.res / Rtr).toFixed(3)}`, rx + rw / 2, h - pad - 18);
        }
      }
    };

    const loop = () => {
      draw();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const tk = Math.max(0, tc + 273.15);
  const tf = (tc * 9) / 5 + 32;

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
            পরম শূন্য (−273.15°C)
          </button>
          <button type="button" onClick={() => setTab(2)} className={`${btnCls(tab === 2)} shrink-0`}>
            স্থির বিন্দু ও ত্রৈধ বিন্দু
          </button>
        </div>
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
              <label className="block space-y-1.5">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>তাপমাত্রা পরিবর্তন</span>
                  <span className="font-mono font-bold text-[var(--fg)]">{tc}°C ({tk.toFixed(1)} K)</span>
                </div>
                <input
                  type="range"
                  min="-273"
                  max="150"
                  step="1"
                  value={tc}
                  onChange={(e) => setTc(parseInt(e.target.value, 10))}
                />
              </label>

              <div className="grid grid-cols-2 gap-1.5">
                <button type="button" onClick={() => setTc(-273)} className={btnCls(tc <= -270)}>
                  পরম শূন্যে যাও
                </button>
                <button type="button" onClick={() => setTc(27)} className={btnCls(tc === 27)}>
                  কক্ষ তাপমাত্রা (27°C)
                </button>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">সেলসিয়াস / ফারেনহাইট</span>
                  <span className="font-mono font-semibold">{tc}°C · {tf.toFixed(1)}°F</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">পরম তাপমাত্রা (K)</span>
                  <span className="font-mono font-bold text-[var(--primary)]">{tk.toFixed(2)} K</span>
                </div>
                <p className="pt-1 text-[var(--muted)] leading-relaxed">
                  যেকোনো পরিমাণ গ্যাসের V–T রেখা পেছন দিকে বর্ধিত করলে সবাই ঠিক −273.15°C (0 K) বিন্দুতে মিলিত হয়—এখানে আয়তন ও অণুর তাপীয় গতিশক্তি তাত্ত্বিকভাবে শূন্য।
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => { setCalMode('two'); setRes(6.1); }}
                  className={btnCls(calMode === 'two')}
                >
                  দুই স্থির বিন্দু
                </button>
                <button
                  type="button"
                  onClick={() => { setCalMode('one'); setRes(7.5); }}
                  className={btnCls(calMode === 'one')}
                >
                  এক স্থির বিন্দু (ত্রৈধ)
                </button>
              </div>

              <label className="block space-y-1.5">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>থার্মোমিটারের রোধ (R)</span>
                  <span className="font-mono font-bold text-[var(--fg)]">{res.toFixed(1)} Ω</span>
                </div>
                <input
                  type="range"
                  min={calMode === 'two' ? '4.5' : '3.0'}
                  max={calMode === 'two' ? '9.5' : '10.0'}
                  step="0.1"
                  value={res}
                  onChange={(e) => setRes(parseFloat(e.target.value))}
                />
              </label>

              <p className="text-[var(--muted)] leading-relaxed">
                {calMode === 'two'
                  ? `বরফ বিন্দুতে R₀ = 4.5 Ω ও স্টিম বিন্দুতে R₁₀₀ = 9.5 Ω হলে R = ${res.toFixed(1)} Ω-এ তাপমাত্রা θ = ${(((res - 4.5) / 5) * 100).toFixed(1)}°C।`
                  : `পানির ত্রৈধ বিন্দুতে (4.58 mm Hg, 273.16 K) R_tr = 6.7 Ω হলে সরাসরি অনুপাতে T = ${((res / 6.7) * 273.16).toFixed(2)} K।`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
