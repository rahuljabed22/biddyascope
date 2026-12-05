"use client";

import React, { useEffect, useRef, useState } from 'react';

const makeDrops = () =>
  Array.from({ length: 20 }, () => ({
    x: Math.random(),
    y: Math.random(),
    spd: 0.55 + Math.random() * 0.45,
  }));

export default function EnergyAndCalorimetrySim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState(1); // 1 = Energy->Heat, 2 = Ice-Water Calorimetry
  const [enMode, setEnMode] = useState('waterfall'); // 'waterfall' or 'bullet'
  const [param, setParam] = useState(200);
  const [pct, setPct] = useState(100);

  const [miG, setMiG] = useState(100);
  const [tw, setTw] = useState(25);

  const animRef = useRef({ t: 0, drops: makeDrops() });
  const stateRef = useRef({ tab, enMode, param, pct, miG, tw, isDark });
  stateRef.current = { tab, enMode, param, pct, miG, tw, isDark };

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
      const boxBg = dark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.025)';

      ctx.clearRect(0, 0, w, h);

      if (st.tab === 1) {
        const leftW = compact ? Math.round(w * 0.52) : Math.round(w * 0.54);
        const rx = leftW + 10;
        const rw = w - rx - 10;

        if (st.enMode === 'waterfall') {
          const dT = ((st.pct / 100) * 9.8 * st.param) / 4200;
          const cliffW = leftW * 0.42;
          const cliffTop = 44 + (1 - st.param / 500) * 56;
          const poolY = h - 42;

          ctx.fillStyle = dark ? '#334155' : '#94a3b8';
          ctx.fillRect(10, cliffTop, cliffW, poolY - cliffTop);
          ctx.fillStyle = '#0ea5e9';
          ctx.fillRect(10, cliffTop - 7, cliffW + 10, 7);
          ctx.fillStyle = 'rgba(14,165,233,0.35)';
          ctx.fillRect(10, poolY, leftW - 14, 28);

          ctx.fillStyle = '#38bdf8';
          for (const d of animRef.current.drops) {
            d.y = (d.y + 0.017 * d.spd) % 1;
            ctx.beginPath();
            ctx.arc(10 + cliffW + 6 + d.x * 20, cliffTop + d.y * (poolY - cliffTop), 2.7, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = fg;
          ctx.font = 'bold 11.5px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(`h=${st.param}m`, 10 + cliffW + 30, (cliffTop + poolY) / 2);

          ctx.fillStyle = boxBg;
          ctx.strokeStyle = border;
          ctx.fillRect(rx, 12, rw, h - 24);
          ctx.strokeRect(rx, 12, rw, h - 24);
          ctx.textAlign = 'center';
          ctx.fillStyle = fg;
          ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
          ctx.fillText('বিভবশক্তি → তাপ', rx + rw / 2, 36);
          ctx.fillStyle = muted;
          ctx.font = '11px monospace';
          ctx.fillText(`(${st.pct}%)mgh = msΔθ`, rx + rw / 2, 66);
          ctx.fillStyle = '#ef4444';
          ctx.font = `bold ${compact ? 14 : 17}px monospace`;
          ctx.fillText(`Δθ=${dT.toFixed(3)}°C`, rx + rw / 2, 122);
          ctx.fillStyle = muted;
          ctx.font = `600 ${compact ? 10 : 11}px "Noto Sans Bengali", sans-serif`;
          ctx.fillText('ভর m-নিরপেক্ষ', rx + rw / 2, 162);
        } else {
          const dT = ((st.pct / 100) * 0.5 * st.param * st.param) / 126;
          const blkX = leftW - 50;
          ctx.fillStyle = dark ? '#92400e' : '#b45309';
          ctx.fillRect(blkX, 54, 40, 124);
          ctx.strokeStyle = border;
          ctx.strokeRect(blkX, 54, 40, 124);

          const ph = (animRef.current.t * 0.85) % 1;
          const bx = ph < 0.65 ? 18 + (ph / 0.65) * (blkX - 22) : blkX + 6;
          const hot = ph >= 0.65;

          if (hot) {
            const g = ctx.createRadialGradient(bx + 4, 116, 2, bx + 4, 116, 28);
            g.addColorStop(0, 'rgba(239,68,68,0.85)');
            g.addColorStop(1, 'transparent');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(bx + 4, 116, 28, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = hot ? '#ef4444' : '#64748b';
          ctx.fillRect(bx - 10, 111, 20, 10);

          ctx.fillStyle = fg;
          ctx.font = 'bold 11.5px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`v = ${st.param} m/s`, leftW / 2, 34);

          ctx.fillStyle = boxBg;
          ctx.strokeStyle = border;
          ctx.fillRect(rx, 12, rw, h - 24);
          ctx.strokeRect(rx, 12, rw, h - 24);
          ctx.fillStyle = fg;
          ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
          ctx.fillText('গতিশক্তি → তাপ', rx + rw / 2, 36);
          ctx.fillStyle = muted;
          ctx.font = '11px monospace';
          ctx.fillText(`(${st.pct}%)½mv²=msΔθ`, rx + rw / 2, 66);
          ctx.fillStyle = '#ef4444';
          ctx.font = `bold ${compact ? 14 : 17}px monospace`;
          ctx.fillText(`Δθ=${dT.toFixed(1)}°C`, rx + rw / 2, 122);
          ctx.fillStyle = muted;
          ctx.font = `600 ${compact ? 10 : 11}px "Noto Sans Bengali", sans-serif`;
          ctx.fillText('বেগ ২× ⇒ Δθ ৪×', rx + rw / 2, 162);
        }
      } else {
        // Tab 2: Ice-Water Calorimetry 3-case lab
        const mw = 0.2;
        const mi = st.miG / 1000;
        const qAvail = mw * 4200 * st.tw;
        const qWarm = mi * 2100 * 15;
        const qMelt = mi * 336000;
        const qNeed = qWarm + qMelt;

        let finalT;
        let iceLeft;
        let col;
        let cTitle;
        if (qAvail >= qNeed) {
          finalT = (qAvail - qNeed) / ((mw + mi) * 4200);
          iceLeft = 0;
          col = '#f97316';
          cTitle = 'কেস (i): সব বরফ গলেছে';
        } else if (qAvail >= qWarm) {
          finalT = 0;
          iceLeft = Math.max(0, st.miG - ((qAvail - qWarm) / 336000) * 1000);
          col = '#0ea5e9';
          cTitle = 'কেস (ii): আংশিক গলেছে (0°C)';
        } else {
          finalT = 0;
          iceLeft = st.miG + Math.min(mw, (qWarm - qAvail) / 336000) * 1000;
          col = '#6366f1';
          cTitle = 'কেস (iii): পানি জমে বরফ!';
        }

        const pad = 10;
        const leftW = compact ? Math.round(w * 0.4) : Math.min(168, Math.round(w * 0.4));
        const rx = pad + leftW + 8;
        const rw = w - rx - pad;

        // Beaker
        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.fillRect(pad, pad, leftW, h - pad * 2);
        ctx.strokeRect(pad, pad, leftW, h - pad * 2);

        const bkW = Math.max(66, leftW - 30);
        const bkH = 112;
        const bkX = pad + (leftW - bkW) / 2;
        const bkY = 46;
        const hue = 205 - Math.min(1, finalT / 50) * 185;

        ctx.fillStyle = `hsla(${hue.toFixed(0)}, 80%, 55%, 0.35)`;
        ctx.fillRect(bkX + 2, bkY + 24, bkW - 4, bkH - 26);

        if (iceLeft > 1) {
          const cnt = Math.min(6, Math.max(1, Math.ceil(iceLeft / 45)));
          ctx.fillStyle = 'rgba(224,242,254,0.92)';
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 1.2;
          for (let i = 0; i < cnt; i++) {
            const ix = bkX + 6 + (i % 3) * 20;
            const iy = bkY + 20 + Math.floor(i / 3) * 18;
            ctx.fillRect(ix, iy, 16, 13);
            ctx.strokeRect(ix, iy, 16, 13);
          }
        }

        ctx.strokeStyle = fg;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(bkX, bkY);
        ctx.lineTo(bkX, bkY + bkH);
        ctx.lineTo(bkX + bkW, bkY + bkH);
        ctx.lineTo(bkX + bkW, bkY);
        ctx.stroke();

        ctx.fillStyle = col;
        ctx.font = 'bold 12.5px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`T = ${finalT.toFixed(1)}°C`, pad + leftW / 2, 30);
        ctx.fillStyle = fg;
        ctx.font = `600 ${compact ? 10 : 11}px "Noto Sans Bengali", sans-serif`;
        ctx.fillText(`বরফ: ${iceLeft.toFixed(1)} g`, pad + leftW / 2, bkY + bkH + 22);

        // Right: Heat Budget Bars
        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.fillRect(rx, pad, rw, h - pad * 2);
        ctx.strokeRect(rx, pad, rw, h - pad * 2);

        ctx.fillStyle = col;
        ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(cTitle, rx + rw / 2, pad + 20);

        const maxQ = Math.max(qAvail, qNeed, 25000);
        const bx = rx + 10;
        const bw = rw - 20;
        const bar = (y, lbl, v, c) => {
          ctx.fillStyle = fg;
          ctx.font = `600 ${compact ? 10 : 11}px "Noto Sans Bengali", sans-serif`;
          ctx.textAlign = 'left';
          ctx.fillText(lbl, bx, y);
          ctx.textAlign = 'right';
          ctx.font = 'bold 11px monospace';
          ctx.fillStyle = c;
          ctx.fillText(`${(v / 1000).toFixed(1)}kJ`, bx + bw, y);
          ctx.fillStyle = border;
          ctx.fillRect(bx, y + 6, bw, 11);
          ctx.fillStyle = c;
          ctx.fillRect(bx, y + 6, Math.max(3, (v / maxQ) * bw), 11);
        };

        bar(pad + 56, 'পানির বাজেট', qAvail, '#f97316');
        bar(pad + 108, 'বরফ 0°C চাহিদা', qWarm, '#38bdf8');
        bar(pad + 160, 'পুরো গলতে চাহিদা', qNeed, '#6366f1');
      }
    };

    const loop = () => {
      animRef.current.t += 0.016;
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
            শক্তির রূপান্তর ল্যাব
          </button>
          <button type="button" onClick={() => setTab(2)} className={`${btnCls(tab === 2)} shrink-0`}>
            বরফ-পানি ৩-কেস ল্যাব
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
          {tab === 1 ? (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => { setEnMode('waterfall'); setParam(200); }}
                  className={btnCls(enMode === 'waterfall')}
                >
                  জলপ্রপাত (mgh)
                </button>
                <button
                  type="button"
                  onClick={() => { setEnMode('bullet'); setParam(200); }}
                  className={btnCls(enMode === 'bullet')}
                >
                  বুলেট (½mv²)
                </button>
              </div>
              <label className="block space-y-1.5">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>{enMode === 'waterfall' ? 'উচ্চতা (h)' : 'বেগ (v)'}</span>
                  <span className="font-mono font-bold text-[var(--fg)]">
                    {param} {enMode === 'waterfall' ? 'm' : 'm/s'}
                  </span>
                </div>
                <input
                  type="range"
                  min={enMode === 'waterfall' ? '20' : '100'}
                  max={enMode === 'waterfall' ? '500' : '600'}
                  step={enMode === 'waterfall' ? '10' : '20'}
                  value={param}
                  onChange={(e) => setParam(parseInt(e.target.value, 10))}
                />
              </label>
              <button
                type="button"
                onClick={() => setPct((p) => (p === 100 ? 50 : 100))}
                className="w-full min-h-[38px] px-3 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-xs font-medium text-[var(--fg)] cursor-pointer"
              >
                তাপে রূপান্তর: {pct}% (বদলান)
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              <label className="block space-y-1.5">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>বরফের ভর (−15°C)</span>
                  <span className="font-mono font-bold text-[var(--fg)]">{miG} g</span>
                </div>
                <input type="range" min="20" max="250" step="10" value={miG} onChange={(e) => setMiG(parseInt(e.target.value, 10))} />
              </label>
              <label className="block space-y-1.5">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>পানির (200g) তাপমাত্রা</span>
                  <span className="font-mono font-bold text-[var(--fg)]">{tw}°C</span>
                </div>
                <input type="range" min="2" max="80" step="1" value={tw} onChange={(e) => setTw(parseInt(e.target.value, 10))} />
              </label>
              <p className="text-[var(--muted)] leading-relaxed">
                স্লাইডার ঘুরিয়ে দেখুন—পানির তাপ বাজেট চাহিদার চেয়ে বেশি হলে সব বরফ গলে, মাঝামাঝি হলে আংশিক গলে (0°C), আর কম হলে উল্টো পানি জমে বরফ হয়!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
