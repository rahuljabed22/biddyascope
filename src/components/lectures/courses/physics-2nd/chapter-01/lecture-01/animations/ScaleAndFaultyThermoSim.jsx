"use client";

import React, { useEffect, useRef, useState } from 'react';

const PRESETS = [
  { label: '−40° (C=F)', val: -40 },
  { label: 'মানবদেহ (37°C)', val: 37 },
  { label: 'F=2C (160°C)', val: 160 },
  { label: '574.25 (F=K)', val: 301.25 },
];

export default function ScaleAndFaultyThermoSim({ isDark }) {
  const canvasRef = useRef(null);
  const [cVal, setCVal] = useState(29.25);
  const [mVal, setMVal] = useState(2);
  const [bVal, setBVal] = useState(98);

  const stateRef = useRef({ cVal, mVal, bVal, isDark });
  stateRef.current = { cVal, mVal, bVal, isDark };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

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
      const { cVal: C, mVal: M, bVal: B, isDark: dark } = stateRef.current;

      const fg = dark ? '#f8fafc' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const border = dark ? '#334155' : '#cbd5e1';

      const frac = C / 100;
      const F = 32 + frac * 180;
      const K = 273 + C;
      const S = M + frac * (B - M);

      ctx.clearRect(0, 0, w, h);

      const topY = 56;
      const botY = h - 54;
      const tubeH = botY - topY;
      const mapY = (c) => botY - ((c + 60) / 380) * tubeH;
      const yIce = mapY(0);
      const ySteam = mapY(100);
      const yCur = mapY(C);

      const drawRefLine = (y, label, color) => {
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(10, y);
        ctx.lineTo(w - 10, y);
        ctx.stroke();
        ctx.restore();
        if (!compact) {
          ctx.fillStyle = color;
          ctx.font = '11px "Noto Sans Bengali", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(label, 12, y - 4);
        }
      };

      drawRefLine(ySteam, 'স্টিম', '#f59e0b');
      drawRefLine(yIce, 'বরফ', '#0ea5e9');

      // Equal height current line
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(10, yCur);
      ctx.lineTo(w - 10, yCur);
      ctx.stroke();
      ctx.restore();

      const cols = [
        { title: compact ? 'সেলসিয়াস' : 'সেলসিয়াস (C)', val: `${C.toFixed(1)}°C`, ice: '0', steam: '100', color: '#3b82f6' },
        { title: compact ? 'ফারেনহাইট' : 'ফারেনহাইট (F)', val: `${F.toFixed(1)}°F`, ice: '32', steam: '212', color: '#f97316' },
        { title: compact ? 'কেলভিন' : 'কেলভিন (K)', val: `${K.toFixed(1)}K`, ice: '273', steam: '373', color: '#10b981' },
        { title: compact ? 'ত্রুটিপূর্ণ' : 'ত্রুটিপূর্ণ (S)', val: `${S.toFixed(1)}°`, ice: `${M}`, steam: `${B}`, color: '#a855f7' },
      ];

      const startX = compact ? 10 : 54;
      const usableW = w - startX - 10;
      const step = usableW / cols.length;
      const tw = compact ? 13 : 16;

      cols.forEach((col, i) => {
        const cx = startX + step * (i + 0.5);

        ctx.fillStyle = fg;
        ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(col.title, cx, 20);

        ctx.fillStyle = col.color;
        ctx.font = `bold ${compact ? 11 : 12.5}px monospace`;
        ctx.fillText(col.val, cx, 39);

        ctx.fillStyle = dark ? '#27272a' : '#e2e8f0';
        ctx.fillRect(cx - tw / 2, topY, tw, tubeH);
        ctx.strokeStyle = border;
        ctx.lineWidth = 1.3;
        ctx.strokeRect(cx - tw / 2, topY, tw, tubeH);

        ctx.fillStyle = col.color;
        ctx.fillRect(cx - tw / 2 + 2.5, yCur, tw - 5, botY - yCur);

        ctx.beginPath();
        ctx.arc(cx, botY + 10, compact ? 10 : 12, 0, Math.PI * 2);
        ctx.fillStyle = col.color;
        ctx.fill();
        ctx.strokeStyle = border;
        ctx.stroke();

        if (!compact) {
          ctx.fillStyle = muted;
          ctx.font = '10.5px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(col.steam, cx + tw / 2 + 4, ySteam + 4);
          ctx.fillText(col.ice, cx + tw / 2 + 4, yIce + 4);
        }
      });

      ctx.textAlign = 'center';
      ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
      if (Math.abs(C - F) < 0.3) {
        ctx.fillStyle = '#ef4444';
        ctx.fillText('−40° তাপমাত্রায় সেলসিয়াস ও ফারেনহাইট সমান!', w / 2, h - 10);
      } else if (Math.abs(F - K) < 0.3) {
        ctx.fillStyle = '#10b981';
        ctx.fillText('574.25 তাপমাত্রায় ফারেনহাইট ও কেলভিন সমান!', w / 2, h - 10);
      } else if (Math.abs(F - 2 * C) < 0.3) {
        ctx.fillStyle = '#f97316';
        ctx.fillText('160°C তাপমাত্রায় ফারেনহাইট (320°F) সেলসিয়াসের দ্বিগুণ!', w / 2, h - 10);
      } else {
        ctx.fillStyle = muted;
        ctx.fillText('চারটি স্কেলেই তরলের উচ্চতা ও ভগ্নাংশ একদম সমান', w / 2, h - 10);
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [cVal, mVal, bVal, isDark]);

  const frac = cVal / 100;
  const fVal = 32 + frac * 180;
  const kVal = 273 + cVal;
  const sVal = mVal + frac * (bVal - mVal);

  const btnCls = (active) =>
    `min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
      active
        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
        : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
    }`;

  return (
    <div className="my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-[var(--card-border)]">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setCVal(p.val)}
            className={btnCls(Math.abs(cVal - p.val) < 0.1)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-start">
        <div className="md:col-span-7">
          <canvas
            ref={canvasRef}
            className="w-full h-[270px] sm:h-[285px] block rounded-xl bg-[var(--card)] border border-[var(--card-border)]"
          />
        </div>

        <div className="md:col-span-5 space-y-2.5 text-xs">
          <label className="block space-y-1.5">
            <div className="flex justify-between text-[var(--muted)]">
              <span>প্রকৃত তাপমাত্রা (C)</span>
              <span className="font-mono font-bold text-[var(--fg)]">{cVal.toFixed(2)}°C</span>
            </div>
            <input
              type="range"
              min="-60"
              max="320"
              step="0.25"
              value={cVal}
              onChange={(e) => setCVal(parseFloat(e.target.value))}
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-[var(--muted)]">
              <span>ত্রুটিপূর্ণ বরফ বিন্দু (M)</span>
              <span className="font-mono font-bold text-[var(--fg)]">{mVal}°</span>
            </div>
            <input
              type="range"
              min="-10"
              max="15"
              step="1"
              value={mVal}
              onChange={(e) => setMVal(parseInt(e.target.value, 10))}
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-[var(--muted)]">
              <span>ত্রুটিপূর্ণ বাষ্প বিন্দু (B)</span>
              <span className="font-mono font-bold text-[var(--fg)]">{bVal}°</span>
            </div>
            <input
              type="range"
              min="85"
              max="115"
              step="1"
              value={bVal}
              onChange={(e) => setBVal(parseInt(e.target.value, 10))}
            />
          </label>

          <div className="space-y-1 pt-1">
            <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
              <span className="text-[var(--muted)]">C · F · K</span>
              <span className="font-mono font-semibold">
                {cVal.toFixed(1)}°C · {fVal.toFixed(1)}°F · {kVal.toFixed(1)}K
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
              <span className="text-[var(--muted)]">ত্রুটিপূর্ণ পাঠ (S)</span>
              <span className="font-mono font-bold text-[var(--purple)]">{sVal.toFixed(2)}°</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-[var(--muted)]">ধ্রুব ভগ্নাংশ</span>
              <span className="font-mono font-semibold">{frac.toFixed(3)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
