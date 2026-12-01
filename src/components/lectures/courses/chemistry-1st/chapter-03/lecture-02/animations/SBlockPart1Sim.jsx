"use client";

import React, { useEffect, useRef, useState } from 'react';

const FLAMES = [
  { sym: 'Li', ion: 'Li⁺', colName: 'উজ্জ্বল লাল (ক্রিমসন)', hex: '#ef4444', glow: 'rgba(239,68,68,0.45)', ie: '520.3 kJ/mol', excites: true, note: 'বুনসেন শিখার তাপে Li-এর ইলেকট্রন উত্তেজিত হয়ে ওপরে ওঠে এবং নামার সময় উজ্জ্বল লাল আলো ছাড়ে।' },
  { sym: 'Na', ion: 'Na⁺', colName: 'সোনালি হলুদ', hex: '#facc15', glow: 'rgba(250,204,21,0.5)', ie: '495.8 kJ/mol', excites: true, note: 'সবচেয়ে পরিচিত শিখা বর্ণ—সোডিয়াম ভেপার ল্যাম্পেও এই সোনালি হলুদ আলো দেখা যায়।' },
  { sym: 'K',  ion: 'K⁺',  colName: 'বেগুনি (Lilac)', hex: '#c084fc', glow: 'rgba(192,132,252,0.45)', ie: '418.9 kJ/mol', excites: true, note: 'হালকা বেগুনি শিখা দেখায়। নীল কোবাল্ট কাচ দিয়ে দেখলে আরও পরিষ্কার গোলাপি-বেগুনি লাগে।' },
  { sym: 'Rb', ion: 'Rb⁺', colName: 'লালচে বেগুনি', hex: '#d946ef', glow: 'rgba(217,70,239,0.45)', ie: '403.0 kJ/mol', excites: true, note: 'আয়নীকরণ শক্তি কম হওয়ায় সহজেই লালচে বেগুনি শিখা দেয়।' },
  { sym: 'Cs', ion: 'Cs⁺', colName: 'নীল (Blue)', hex: '#38bdf8', glow: 'rgba(56,189,248,0.48)', ie: '375.7 kJ/mol', excites: true, note: 'সিজিয়াম বুনসেন শিখায় উজ্জ্বল নীল বর্ণ সৃষ্টি করে।' },
  { sym: 'Be', ion: 'Be²⁺', colName: 'কোনো বর্ণ নেই ✕', hex: '#60a5fa', glow: 'rgba(96,165,250,0.18)', ie: '899.5 kJ/mol', excites: false, note: 'আকার খুব ছোট ও আয়নীকরণ শক্তি অত্যধিক বেশি! বুনসেন শিখার তাপে ইলেকট্রন উত্তেজিত হতে পারে না।' },
  { sym: 'Mg', ion: 'Mg²⁺', colName: 'কোনো বর্ণ নেই ✕', hex: '#60a5fa', glow: 'rgba(96,165,250,0.18)', ie: '737.7 kJ/mol', excites: false, note: 'Mg-এর যোজ্যতা ইলেকট্রন নিউক্লিয়াসে দৃঢ়ভাবে বাঁধা থাকে—সাধারণ শিখায় কোনো বর্ণ দেয় না।' },
  { sym: 'Ca', ion: 'Ca²⁺', colName: 'ইটের মতো লাল', hex: '#f97316', glow: 'rgba(249,115,22,0.48)', ie: '598.8 kJ/mol', excites: true, note: 'গাঢ় HCl-এ সিক্ত ক্যালসিয়াম লবণ বুনসেন শিখায় ইটের মতো লাল বর্ণ দেয়।' },
  { sym: 'Sr', ion: 'Sr²⁺', colName: 'টকটকে লাল (ক্রিমসন)', hex: '#dc2626', glow: 'rgba(220,38,38,0.5)', ie: '549.5 kJ/mol', excites: true, note: 'স্ট্রনসিয়াম টকটকে লাল বা সূর্যাস্তের মতো ক্রিমসন বর্ণ দেয়।' },
  { sym: 'Ba', ion: 'Ba²⁺', colName: 'কাঁচা আপেল সবুজ', hex: '#4ade80', glow: 'rgba(74,222,128,0.48)', ie: '502.9 kJ/mol', excites: true, note: 'বেরিয়াম বুনসেন শিখায় হলুদাভ বা কাঁচা আপেলের মতো হালকা সবুজ বর্ণ দেয়।' },
];

const PROPS = {
  1: [
    { sym: 'Li', mp: 180.5, bp: 1342, dens: 0.534, ie: 520.3, r: 12.3, note: 'সবচেয়ে হালকা ধাতু—পানিতে ভাসে! ক্ষার ধাতুর মধ্যে সর্বোচ্চ গলনাঙ্ক।' },
    { sym: 'Na', mp: 97.8,  bp: 883,  dens: 0.972, ie: 495.8, r: 15.4, note: 'নরম ধাতু, ছুরি দিয়ে কাটা যায়। পানির চেয়ে হালকা (0.972) তাই ভাসে।' },
    { sym: 'K',  mp: 63.7,  bp: 760,  dens: 0.859, ie: 418.9, r: 20.3, note: '★ ঘনত্বের ব্যতিক্রম: ফাঁকা 3d-এর কারণে আয়তন লাফিয়ে বাড়ায় K, Na-এর চেয়ে হালকা!' },
    { sym: 'Rb', mp: 38.9,  bp: 688,  dens: 1.53,  ie: 403.0, r: 21.6, note: 'আকার বড় হওয়ায় ধাতব বন্ধন দুর্বল; সামান্য গরমেই গলে যায়।' },
    { sym: 'Cs', mp: 28.5,  bp: 671,  dens: 1.90,  ie: 375.7, r: 23.5, note: 'সোনালি-রুপালি নরম ধাতু; গ্রীষ্মের সাধারণ তাপমাত্রায় (28.5°C) তরল হয়ে যায়।' },
  ],
  2: [
    { sym: 'Be', mp: 1277, bp: 2770, dens: 1.84, ie: 899.5, r: 9.0,  note: 'অত্যন্ত ছোট আকার ও শক্তিশালী ধাতব বন্ধন—গলনাঙ্ক সবচেয়ে বেশি (1277°C)।' },
    { sym: 'Mg', mp: 650,  bp: 1107, dens: 1.74, ie: 737.7, r: 16.6, note: '২টি যোজ্যতা ইলেকট্রনের জন্য ক্ষার ধাতুর তুলনায় অনেক শক্ত।' },
    { sym: 'Ca', mp: 838,  bp: 1440, dens: 1.55, ie: 598.8, r: 17.4, note: 'ভূত্বকে ৩.২৫% থাকে। এর অক্সাইড ও হাইড্রোক্সাইড তীব্র ক্ষারক।' },
    { sym: 'Sr', mp: 768,  bp: 1380, dens: 2.54, ie: 549.5, r: 19.1, note: 'নিচে নামায় আকার বাড়ে, আয়নীকরণ বিভব কমে।' },
    { sym: 'Ba', mp: 714,  bp: 1640, dens: 3.75, ie: 502.9, r: 19.8, note: 'গ্রুপ ২-এর ভারী ও অত্যন্ত সক্রিয় ধাতু; ঠান্ডা পানিতেই বিক্রিয়া করে।' },
  ],
};

const SOL = {
  1: [
    { comp: 'Li₂CO₃', lat: 0.92, hyd: 0.85, sol: 0.28, hydTxt: 'উচ্চ (Li⁺ ছোট)', trend: 'কম দ্রবণীয় (নিচে বাড়ে ↑)', note: 'ছোট Li⁺-এর কারণে ল্যাটিস খরচ বেশি। নিচে নামলে ল্যাটিস খরচ দ্রুত কমে ও দ্রাব্যতা বাড়ে।' },
    { comp: 'Na₂CO₃', lat: 0.72, hyd: 0.74, sol: 0.56, hydTxt: 'মাঝারি-উচ্চ', trend: 'ভালো দ্রবণীয়', note: 'ক্যাটায়ন বড় হওয়ায় ল্যাটিস খরচ কমেছে—পানিতে সহজে দ্রবীভূত হয়।' },
    { comp: 'K₂CO₃',  lat: 0.56, hyd: 0.64, sol: 0.76, hydTxt: 'মাঝারি', trend: 'খুব ভালো দ্রবণীয়', note: 'ল্যাটিস এনথালপি আরও কমে যাওয়ায় সহজেই দ্রবীভূত হয়।' },
    { comp: 'Rb₂CO₃', lat: 0.45, hyd: 0.57, sol: 0.88, hydTxt: 'তুলনামূলক কম', trend: 'অত্যন্ত দ্রবণীয়', note: 'বড় Rb⁺ আয়নের কারণে কেলাস বন্ধন দুর্বল।' },
    { comp: 'Cs₂CO₃', lat: 0.36, hyd: 0.52, sol: 0.96, hydTxt: 'সবচেয়ে কম', trend: 'সর্বোচ্চ দ্রবণীয় (গ্রুপ ১)', note: 'ল্যাটিস খরচ সবচেয়ে কম হওয়ায় Cs₂CO₃ সবচেয়ে বেশি দ্রবণীয়।' },
  ],
  2: [
    { comp: 'BeCO₃', lat: 0.84, hyd: 0.98, sol: 0.85, hydTxt: '2455 kJ/mol', trend: 'তুলনামূলক বেশি (নিচে কমে ↓)', note: 'বড় CO₃²⁻-এ ল্যাটিস প্রায় সমান থাকে, কিন্তু ছোট Be²⁺-এর হাইড্রেশন আয় (2455) বিশাল!' },
    { comp: 'MgCO₃', lat: 0.82, hyd: 0.78, sol: 0.60, hydTxt: '1920 kJ/mol', trend: 'হাইড্রেশন কমায় দ্রাব্যতা কমে', note: 'Mg²⁺ বড় হওয়ায় হাইড্রেশন আয় 1920-এ নেমে আসে।' },
    { comp: 'CaCO₃', lat: 0.80, hyd: 0.66, sol: 0.38, hydTxt: '1620 kJ/mol', trend: 'স্বল্প দ্রবণীয় (চুনাপাথর)', note: 'হাইড্রেশন আয় কমে যাওয়ায় চক বা চুনাপাথর পানিতে প্রায় অদ্রবণীয়।' },
    { comp: 'SrCO₃', lat: 0.78, hyd: 0.60, sol: 0.24, hydTxt: '1480 kJ/mol', trend: 'খুবই কম দ্রবণীয়', note: 'আকার আরও বাড়ায় হাইড্রেশন আয় 1480-এ নেমে দ্রাব্যতা আরও কমে।' },
    { comp: 'BaCO₃', lat: 0.76, hyd: 0.55, sol: 0.14, hydTxt: '1360 kJ/mol', trend: 'সর্বনিম্ন দ্রবণীয় (গ্রুপ ২)', note: 'Ba²⁺ সবচেয়ে বড় হওয়ায় হাইড্রেশন আয় সর্বনিম্ন (1360)—তাই BaCO₃ প্রায় অদ্রবণীয়।' },
  ],
};

export default function SBlockPart1Sim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [fIdx, setFIdx] = useState(1);
  const [pGrp, setPGrp] = useState(1);
  const [pIdx, setPIdx] = useState(1);
  const [ionMode, setIonMode] = useState(false);
  const [sGrp, setSGrp] = useState(2);
  const [sIdx, setSIdx] = useState(0);

  const animRef = useRef({ phase: 0, timer: 0 });
  const stateRef = useRef({ tab, playing, fIdx, pGrp, pIdx, ionMode, sGrp, sIdx, isDark });
  stateRef.current = { tab, playing, fIdx, pGrp, pIdx, ionMode, sGrp, sIdx, isDark };

  const resetSim = () => {
    setPlaying(false);
    if (tab === 1) setFIdx(1);
    else if (tab === 2) { setIonMode(false); setPGrp(1); setPIdx(1); }
    else { setSGrp(2); setSIdx(0); }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = 0;

    const getPal = (dark) => ({
      light: !dark,
      fg: dark ? '#f8fafc' : '#0f172a',
      muted: dark ? '#94a3b8' : '#475569',
      border: dark ? '#334155' : '#cbd5e1',
      blue: dark ? '#60a5fa' : '#2563eb',
      green: dark ? '#34d399' : '#059669',
      amber: dark ? '#fbbf24' : '#d97706',
      red: dark ? '#f87171' : '#dc2626',
    });

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const compact = w < 420;
      const st = stateRef.current;
      const P = getPal(st.isDark);
      const ph = animRef.current.phase;
      ctx.clearRect(0, 0, w, h);

      if (st.tab === 1) {
        const f = FLAMES[st.fIdx];
        const bx = w * 0.27;
        const baseY = h - 28;

        // Burner
        ctx.fillStyle = P.light ? '#64748b' : '#475569';
        ctx.fillRect(bx - 10, baseY - 46, 20, 46);
        ctx.fillRect(bx - 22, baseY - 8, 44, 10);

        const sway = Math.sin(ph * 7) * 3.5;
        const fTop = baseY - (compact ? 162 : 176) + Math.cos(ph * 9) * 3;

        const grad = ctx.createRadialGradient(bx + sway * 0.5, baseY - 104, 8, bx, baseY - 104, 62);
        grad.addColorStop(0, f.glow);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(bx, baseY - 104, 62, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = f.hex;
        ctx.globalAlpha = f.excites ? 0.88 : 0.45;
        ctx.beginPath();
        ctx.moveTo(bx - 11, baseY - 46);
        ctx.quadraticCurveTo(bx - 28, baseY - 102, bx + sway, fTop);
        ctx.quadraticCurveTo(bx + 28, baseY - 102, bx + 11, baseY - 46);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.fillStyle = '#38bdf8';
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.moveTo(bx - 7, baseY - 46);
        ctx.quadraticCurveTo(bx - 12, baseY - 80, bx + sway * 0.3, baseY - 106);
        ctx.quadraticCurveTo(bx + 12, baseY - 80, bx + 7, baseY - 46);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.strokeStyle = P.muted;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(10, baseY - 82);
        ctx.lineTo(bx - 4, baseY - 98);
        ctx.stroke();
        ctx.fillStyle = f.excites ? f.hex : P.muted;
        ctx.beginPath();
        ctx.arc(bx - 2, baseY - 99, 4.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = P.fg;
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(`শিখা: ${f.sym}`, bx, h - 17);

        // Right: Excitation physics
        const divX = w * 0.49;
        const rx = divX + 12;
        const rw = w - rx - 12;
        ctx.strokeStyle = P.border;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(divX, 14);
        ctx.lineTo(divX, h - 14);
        ctx.stroke();

        ctx.fillStyle = P.fg;
        ctx.font = compact ? 'bold 10.5px sans-serif' : 'bold 11px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('ইলেকট্রনের উত্তেজনা:', rx, 12);

        const lowY = h - 54;
        const highY = f.excites ? 76 : 46;

        ctx.strokeStyle = P.muted;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(rx, lowY);
        ctx.lineTo(rx + rw, lowY);
        ctx.stroke();
        ctx.fillStyle = P.muted;
        ctx.font = '9.5px sans-serif';
        ctx.fillText('নিম্ন স্তর', rx, lowY + 5);

        ctx.strokeStyle = f.excites ? f.hex : P.red;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(rx, highY);
        ctx.lineTo(rx + rw, highY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = f.excites ? P.fg : P.red;
        ctx.fillText(f.excites ? 'উচ্চ স্তর' : 'অনেক উঁচু স্তর!', rx, highY - 14);

        const cyc = (ph * 0.65) % 1;
        if (f.excites) {
          const ex = rx + rw * 0.25;
          let ey;
          if (cyc < 0.45) ey = lowY - (cyc / 0.45) * (lowY - highY);
          else if (cyc < 0.55) ey = highY;
          else {
            const drop = (cyc - 0.55) / 0.45;
            ey = highY + drop * (lowY - highY);
            ctx.strokeStyle = f.hex;
            ctx.lineWidth = 2;
            ctx.beginPath();
            const wx0 = ex + 12;
            const ww = rw * 0.58 * drop;
            for (let i = 0; i <= ww; i += 2) {
              const wy = (highY + lowY) / 2 + Math.sin(i * 0.35 - ph * 10) * 5.5;
              if (i === 0) ctx.moveTo(wx0 + i, wy);
              else ctx.lineTo(wx0 + i, wy);
            }
            ctx.stroke();
            ctx.fillStyle = f.hex;
            ctx.font = 'bold 9.5px sans-serif';
            ctx.fillText('আলো বিকিরণ', wx0, (highY + lowY) / 2 - 17);
          }
          ctx.fillStyle = P.blue;
          ctx.beginPath();
          ctx.arc(ex, ey, 5.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 8px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('e⁻', ex, ey);
        } else {
          const bounce = Math.abs(Math.sin(ph * 3.5)) * 22;
          const ex = rx + rw * 0.48;
          const ey = lowY - bounce;
          ctx.fillStyle = P.red;
          ctx.beginPath();
          ctx.arc(ex, ey, 5.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 8px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('e⁻', ex, ey);

          ctx.fillStyle = P.red;
          ctx.font = 'bold 10px sans-serif';
          ctx.fillText('✕ তাপে উত্তেজিত', rx + rw * 0.5, (highY + lowY) * 0.45);
          ctx.fillText('হতে পারে না', rx + rw * 0.5, (highY + lowY) * 0.45 + 14);
        }
      } else if (st.tab === 2) {
        const list = PROPS[st.pGrp];
        const cur = list[st.pIdx];
        const splitX = w * 0.54;

        ctx.fillStyle = P.fg;
        ctx.font = compact ? 'bold 10.5px sans-serif' : 'bold 11px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`গ্রুপ ${st.pGrp}: গলনাঙ্ক (°C)`, 10, 10);

        const maxMp = st.pGrp === 1 ? 200 : 1400;
        const chartTop = 36, chartBot = h - 30;
        const gap = 5;
        const barW = Math.max(14, Math.floor((splitX - 24 - 4 * gap) / 5));

        list.forEach((item, idx) => {
          const bx = 12 + idx * (barW + gap);
          const bh = Math.max(8, (item.mp / maxMp) * (chartBot - chartTop));
          const by = chartBot - bh;
          const active = idx === st.pIdx;

          ctx.fillStyle = active ? (st.pGrp === 1 ? P.blue : P.green) : (P.light ? '#cbd5e1' : '#334155');
          ctx.beginPath();
          ctx.roundRect(bx, by, barW, bh, [4, 4, 0, 0]);
          ctx.fill();

          ctx.fillStyle = active ? P.fg : P.muted;
          ctx.font = `${active ? 'bold ' : ''}${compact ? 8.5 : 9.5}px monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(String(Math.round(item.mp)), bx + barW / 2, by - 3);
          ctx.textBaseline = 'top';
          ctx.fillText(item.sym, bx + barW / 2, chartBot + 5);
        });

        ctx.strokeStyle = P.border;
        ctx.beginPath();
        ctx.moveTo(splitX, 14);
        ctx.lineTo(splitX, h - 14);
        ctx.stroke();

        const rx = splitX + (w - splitX) / 2;
        ctx.fillStyle = P.fg;
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(st.ionMode ? `${cur.sym}${st.pGrp === 1 ? '⁺' : '²⁺'}` : `${cur.sym} পরমাণু`, rx, 10);

        const maxSph = Math.min(38, (w - splitX) * 0.28);
        const rad = Math.min(maxSph, st.ionMode ? cur.r * 1.1 : cur.r * 1.65);
        ctx.fillStyle = st.ionMode ? 'rgba(148,163,184,0.22)' : (st.pGrp === 1 ? 'rgba(37,99,235,0.22)' : 'rgba(5,150,105,0.22)');
        ctx.strokeStyle = st.ionMode ? P.muted : (st.pGrp === 1 ? P.blue : P.green);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rx, 80, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = P.fg;
        ctx.font = 'bold 11px monospace';
        ctx.textBaseline = 'middle';
        ctx.fillText(st.ionMode ? `${cur.sym}${st.pGrp === 1 ? '⁺' : '²⁺'}` : cur.sym, rx, 80);

        const boxY = 142;
        ctx.fillStyle = P.muted;
        ctx.font = '9.5px sans-serif';
        ctx.textBaseline = 'bottom';
        ctx.fillText(st.ionMode ? 'ভেতরের কক্ষ' : 'বাইরের ns', rx, boxY - 4);

        ctx.strokeStyle = st.ionMode ? P.green : (st.pGrp === 1 ? P.amber : P.green);
        ctx.lineWidth = 2;
        ctx.strokeRect(rx - 20, boxY, 40, 32);

        ctx.fillStyle = P.fg;
        ctx.font = 'bold 17px sans-serif';
        ctx.textBaseline = 'middle';
        ctx.fillText(st.ionMode ? '↑ ↓' : (st.pGrp === 1 ? '↑' : '↑ ↓'), rx, boxY + 16);

        const isPara = !st.ionMode && st.pGrp === 1;
        ctx.fillStyle = isPara ? P.amber : P.green;
        ctx.font = compact ? 'bold 10px sans-serif' : 'bold 11px sans-serif';
        ctx.textBaseline = 'top';
        ctx.fillText(isPara ? 'প্যারাম্যাগনেটিক' : 'ডায়াম্যাগনেটিক', rx, boxY + 40);
        ctx.fillStyle = P.muted;
        ctx.font = '9.5px sans-serif';
        ctx.fillText(st.ionMode ? 'বর্ণহীন আয়ন' : (isPara ? '১টি বিজোড় e⁻' : 'জোড় e⁻'), rx, boxY + 56);
      } else {
        const d = SOL[st.sGrp][st.sIdx];
        ctx.fillStyle = P.fg;
        ctx.font = compact ? 'bold 11px sans-serif' : 'bold 11.5px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`${d.comp}: ল্যাটিস বনাম হাইড্রেশন`, 10, 10);

        const lx = compact ? w * 0.24 : w * 0.25;
        const cy = 96;
        const catR = (compact ? 9 : 11) + st.sIdx * (compact ? 3.2 : 4);
        const anR = compact ? 24 : 29;

        ctx.fillStyle = st.sGrp === 1 ? P.blue : P.amber;
        ctx.beginPath();
        ctx.arc(lx - anR, cy, catR, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(st.sGrp === 1 ? 'M⁺' : 'M²⁺', lx - anR, cy);

        ctx.fillStyle = P.light ? '#64748b' : '#475569';
        ctx.beginPath();
        ctx.arc(lx + 10, cy, anR, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9.5px monospace';
        ctx.fillText('CO₃²⁻', lx + 10, cy);

        const waterCount = Math.round(3 + d.hyd * 5);
        for (let k = 0; k < waterCount; k++) {
          const ang = (k / waterCount) * Math.PI * 2 + ph * 1.1;
          const wx = lx - anR + Math.cos(ang) * (catR + 10);
          const wy = cy + Math.sin(ang) * (catR + 10);
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(wx, wy, 3, 0, Math.PI * 2);
          ctx.fill();
        }

        const bx = w * 0.50;
        const bw = w * 0.45;
        [
          { lbl: 'ভাঙার খরচ (ল্যাটিস)', val: d.lat, col: P.red },
          { lbl: 'পানিতে আয় (হাইড্রেশন)', val: d.hyd, col: P.blue },
          { lbl: 'ফলাফল: দ্রাব্যতা', val: d.sol, col: P.green },
        ].forEach((b, idx) => {
          const y = 44 + idx * 52;
          ctx.fillStyle = P.fg;
          ctx.font = compact ? '10px sans-serif' : '10.5px sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'bottom';
          ctx.fillText(b.lbl, bx, y - 4);
          ctx.fillStyle = P.light ? '#e2e8f0' : '#334155';
          ctx.beginPath();
          ctx.roundRect(bx, y, bw, 15, 4);
          ctx.fill();
          ctx.fillStyle = b.col;
          ctx.beginPath();
          ctx.roundRect(bx, y, Math.max(10, bw * b.val), 15, 4);
          ctx.fill();
        });

        ctx.strokeStyle = P.border;
        ctx.beginPath();
        ctx.moveTo(10, h - 36);
        ctx.lineTo(w - 10, h - 36);
        ctx.stroke();

        ctx.fillStyle = P.fg;
        ctx.font = compact ? 'bold 10px sans-serif' : 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(
          st.sGrp === 1
            ? 'ক্রম: Li₂CO₃ < Na₂CO₃ < K₂CO₃ < Rb₂CO₃ < Cs₂CO₃'
            : 'ক্রম: BeCO₃ > MgCO₃ > CaCO₃ > SrCO₃ > BaCO₃',
          w / 2,
          h - 18
        );
      }
    };

    const loop = (ts) => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      animRef.current.phase += dt;

      const st = stateRef.current;
      if (st.playing) {
        animRef.current.timer += dt;
        const lim = st.tab === 1 ? 1.4 : 1.2;
        if (animRef.current.timer >= lim) {
          animRef.current.timer = 0;
          if (st.tab === 1) setFIdx((i) => (i + 1) % FLAMES.length);
          else if (st.tab === 2) setPIdx((i) => (i + 1) % 5);
          else setSIdx((i) => (i + 1) % 5);
        }
      }
      draw();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(rafId);
  }, []);

  const curF = FLAMES[fIdx];
  const curP = PROPS[pGrp][pIdx];
  const curS = SOL[sGrp][sIdx];
  const ionLabel = pGrp === 1 ? `${curP.sym}⁺` : `${curP.sym}²⁺`;

  const btnCls = (active) =>
    `min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
      active
        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
        : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
    }`;

  return (
    <div className="my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5" role="tablist">
          <button type="button" onClick={() => { setTab(1); setPlaying(false); }} className={`${btnCls(tab === 1)} shrink-0`}>
            শিখা পরীক্ষা
          </button>
          <button type="button" onClick={() => { setTab(2); setPlaying(false); }} className={`${btnCls(tab === 2)} shrink-0`}>
            গলনাঙ্ক ও চুম্বকত্ব
          </button>
          <button type="button" onClick={() => { setTab(3); setPlaying(false); }} className={`${btnCls(tab === 3)} shrink-0`}>
            কার্বনেটের দ্রাব্যতা
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="min-h-[36px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
          >
            {playing ? '⏸ থামাও' : '▶ চালাও'}
          </button>
          <button
            type="button"
            onClick={resetSim}
            className="min-h-[36px] px-2.5 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] cursor-pointer"
          >
            ↺
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-start">
        <div className="md:col-span-7">
          <canvas
            ref={canvasRef}
            className="w-full h-[270px] sm:h-[290px] block rounded-xl bg-[var(--card)] border border-[var(--card-border)]"
          />
        </div>

        <div className="md:col-span-5 space-y-2.5 text-xs">
          {tab === 1 && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-5 gap-1.5">
                {FLAMES.map((f, i) => (
                  <button
                    key={f.sym}
                    type="button"
                    onClick={() => setFIdx(i)}
                    className={`min-h-[36px] rounded-lg border font-mono text-xs font-semibold cursor-pointer ${
                      i === fIdx
                        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                        : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
                    }`}
                  >
                    {f.sym}{f.excites ? '' : '✕'}
                  </button>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">আয়ন ও রঙ</span>
                  <span className="font-semibold">{curF.ion} · {curF.colName}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">আয়নীকরণ বিভব</span>
                  <span className="font-mono font-semibold">{curF.ie}</span>
                </div>
                <p className="pt-1 text-[var(--muted)] leading-relaxed">{curF.note}</p>
              </div>
            </div>
          )}

          {tab === 2 && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-1.5">
                <button type="button" onClick={() => setPGrp(1)} className={btnCls(pGrp === 1)}>গ্রুপ ১ (ns¹)</button>
                <button type="button" onClick={() => setPGrp(2)} className={btnCls(pGrp === 2)}>গ্রুপ ২ (ns²)</button>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {PROPS[pGrp].map((p, i) => (
                  <button
                    key={p.sym}
                    type="button"
                    onClick={() => setPIdx(i)}
                    className={`min-h-[36px] rounded-lg border font-mono text-xs font-semibold cursor-pointer ${
                      i === pIdx
                        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                        : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
                    }`}
                  >
                    {p.sym}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setIonMode((v) => !v)}
                className="w-full min-h-[38px] px-3 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-xs font-medium text-[var(--fg)] cursor-pointer"
              >
                {ionMode ? `ক্যাটায়ন (${ionLabel}) — পরমাণু দেখুন` : `নিরপেক্ষ পরমাণু — ক্যাটায়ন (${ionLabel}) দেখুন`}
              </button>
              <div className="space-y-1">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">গলনাঙ্ক / ঘনত্ব</span>
                  <span className="font-mono font-semibold">{curP.mp}°C · {curP.dens} g/cm³</span>
                </div>
                <p className="pt-1 text-[var(--muted)] leading-relaxed">
                  {ionMode ? `${ionLabel} আয়নের সব অরবিটাল জোড় ইলেকট্রনে পূর্ণ—তাই সব s-ব্লক ক্যাটায়ন ডায়াম্যাগনেটিক ও বর্ণহীন।` : curP.note}
                </p>
              </div>
            </div>
          )}

          {tab === 3 && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-1.5">
                <button type="button" onClick={() => setSGrp(1)} className={btnCls(sGrp === 1)}>গ্রুপ ১: M₂CO₃</button>
                <button type="button" onClick={() => setSGrp(2)} className={btnCls(sGrp === 2)}>গ্রুপ ২: MCO₃</button>
              </div>
              <label className="block space-y-1.5">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>ওপর থেকে নিচে</span>
                  <span className="font-mono font-semibold text-[var(--fg)]">{curS.comp}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="4"
                  step="1"
                  value={sIdx}
                  onChange={(e) => setSIdx(parseInt(e.target.value, 10))}
                />
              </label>
              <div className="space-y-1">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">হাইড্রেশন শক্তি</span>
                  <span className="font-mono font-semibold">{curS.hydTxt}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">প্রবণতা</span>
                  <span className="font-semibold text-right">{curS.trend}</span>
                </div>
                <p className="pt-1 text-[var(--muted)] leading-relaxed">{curS.note}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
