"use client";

import React, { useEffect, useRef, useState } from 'react';

const RED = [
  { sym: 'Li', sub: 161, ie: 520, hyd: 520, net: '+161', eox: '+3.04 V ★', note: 'Li-এর মোট খরচ (+681) সবচেয়ে বেশি হলেও ক্ষুদ্র Li⁺ আয়নের বিশাল হাইড্রেশন ক্যাশব্যাক (−520) নিট খরচ (+161) সবার চেয়ে কমিয়ে দেয়—তাই Li সেরা বিজারক!' },
  { sym: 'Na', sub: 108, ie: 496, hyd: 405, net: '+199', eox: '+2.71 V', note: 'Na-এর নিট খরচ (+199) সবচেয়ে বেশি, তাই ক্ষার ধাতুগুলোর মধ্যে Na-এর জারণ বিভব (+2.71 V) সবচেয়ে কম।' },
  { sym: 'K',  sub: 90,  ie: 419, hyd: 322, net: '+187', eox: '+2.92 V', note: 'K-এর আয়নীকরণ খরচ অনেক কমে যাওয়ায় এর জারণ বিভব Na-এর চেয়ে বেশি (+2.92 V)।' },
  { sym: 'Rb', sub: 82,  ie: 403, hyd: 297, net: '+188', eox: '+2.99 V', note: 'ঊর্ধ্বপাতন ও আয়নীকরণ খরচ কম হওয়ায় Rb অত্যন্ত শক্তিশালী বিজারক (+2.99 V)।' },
  { sym: 'Cs', sub: 79,  ie: 376, hyd: 263, net: '+192', eox: '+2.99 V', note: 'গ্যাসে Cs সেরা হলেও পানিতে কম হাইড্রেশন ক্যাশব্যাকের (−263) জন্য Li (+3.04 V) এগিয়ে থাকে।' },
];

const LAB = [
  { sym: 'Li', r: 14, oType: 'মনোঅক্সাইড (O²⁻)', oProd: 'Li₂O', oEq: '4Li + O₂ → 2Li₂O', oNote: 'ছোট Li⁺ শুধু ছোট O²⁻-কে স্থিতিশীল করে—পারঅক্সাইড বা সুপারঅক্সাইড বানায় না।', hSpeed: 0.25, hCol: '#ef4444', hProd: 'LiOH + H₂ (ধীর)', hEq: '2Li + 2H₂O → 2LiOH + H₂', hNote: 'শক্তিশালী ধাতব বন্ধন ও ক্ষুদ্র আকারের কারণে Li পানির সাথে তুলনামূলক ধীরে বিক্রিয়া করে।' },
  { sym: 'Na', r: 19, oType: 'পারঅক্সাইড (O₂²⁻)', oProd: 'Na₂O₂ (300°C)', oEq: '2Na + O₂ → Na₂O₂', oNote: 'মাঝারি Na⁺ অতিরিক্ত O₂-তে পারঅক্সাইড (Na₂O₂) বানায়, সুপারঅক্সাইড নয়।', hSpeed: 0.55, hCol: '#facc15', hProd: 'NaOH + H₂ (তীব্র!)', hEq: '2Na + 2H₂O → 2NaOH + H₂ + তাপ', hNote: 'প্রচণ্ড তাপে H₂ গ্যাসে আগুন ধরে বিস্ফোরণ ঘটে—তাই কেরোসিনের নিচে সংরক্ষণ করা হয়।' },
  { sym: 'K',  r: 24, oType: 'সুপারঅক্সাইড (O₂⁻)', oProd: 'KO₂ (280°C)', oEq: 'K + O₂ → KO₂', oNote: 'বড় K⁺ আয়ন বড় সুপারঅক্সাইড আয়ন (O₂⁻)-কে সহজে স্থিতিশীল করতে পারে।', hSpeed: 0.78, hCol: '#c084fc', hProd: 'KOH + H₂ (বেগুনি শিখা)', hEq: '2K + 2H₂O → 2KOH + H₂ + তাপ', hNote: 'পানিতে ফেলার সাথে সাথেই বেগুনি শিখাসহ প্রচণ্ড বিস্ফোরণ ঘটে।' },
  { sym: 'Rb', r: 27, oType: 'সুপারঅক্সাইড (O₂⁻)', oProd: 'RbO₂ (270°C)', oEq: 'Rb + O₂ → RbO₂', oNote: 'ক্যাটায়ন আরও বড় হওয়ায় সুপারঅক্সাইডের স্থায়িত্ব আরও বাড়ে।', hSpeed: 0.92, hCol: '#d946ef', hProd: 'RbOH + H₂ (বিস্ফোরক)', hEq: '2Rb + 2H₂O → 2RbOH + H₂ + তাপ', hNote: 'আয়নীকরণ শক্তি কম হওয়ায় পানির সাথে মারাত্মক বিস্ফোরক বিক্রিয়া ঘটে।' },
  { sym: 'Cs', r: 30, oType: 'সুপারঅক্সাইড (O₂⁻)', oProd: 'CsO₂', oEq: 'Cs + O₂ → CsO₂', oNote: 'সবচেয়ে বড় স্থিতিশীল ক্ষার ক্যাটায়ন—তাই সুপারঅক্সাইড গঠনের প্রবণতা সর্বোচ্চ।', hSpeed: 1.0,  hCol: '#38bdf8', hProd: 'CsOH (সর্বোচ্চ ক্ষার)', hEq: '2Cs + 2H₂O → 2CsOH + H₂ + তাপ', hNote: 'ক্ষারকত্বের ক্রম: CsOH > RbOH > KOH > NaOH > LiOH।' },
];

const SCENARIOS = [
  {
    title: 'নাইট্রেট তাপ: LiNO₃ বনাম NaNO₃',
    eq: '2NaNO₃ → 2NaNO₂ + O₂ (বর্ণহীন)\n4LiNO₃ → 2Li₂O + 4NO₂ (বাদামি) + O₂',
    note: 'অন্য ক্ষার ধাতুর নাইট্রেট ভেঙে নাইট্রাইট ও O₂ দেয়; কিন্তু LiNO₃ ভেঙে অক্সাইড (Li₂O), বাদামি NO₂ ধোঁয়া ও O₂ দেয়।',
  },
  {
    title: 'কার্বাইড + পানি: Be₂C বনাম CaC₂',
    eq: 'Be₂C + 4H₂O → CH₄ (মিথেন) + 2Be(OH)₂\nCaC₂ + 2H₂O → CH≡CH (ইথাইন) + Ca(OH)₂',
    note: 'বেরিলিয়াম কার্বাইড পানিতে মিথেন (CH₄) দেয়, আর ক্যালসিয়াম কার্বাইড দেয় অ্যাসিটিলিন/ইথাইন (C₂H₂)।',
  },
  {
    title: 'নাইট্রোজেন ও অ্যামোনিয়া (NH₃)',
    eq: '6Li + N₂ → 2Li₃N | 3Mg + N₂ → Mg₃N₂\nMg₃N₂ + 6H₂O → 3Mg(OH)₂ + 2NH₃(g)',
    note: 'গ্রুপ ১-এ একমাত্র Li এবং গ্রুপ ২-এর মৌলগুলো N₂-এর সাথে নাইট্রাইড বানায়, যা পানিতে মিশে NH₃ গ্যাস ছাড়ে।',
  },
  {
    title: 'গ্রুপ ২ + পানি (Be → Ba)',
    eq: 'Be + H₂O → কোনো বিক্রিয়া নেই\nMg + H₂O (গরম) → MgO/Mg(OH)₂ + H₂\nCa + 2H₂O (ঠান্ডা) → Ca(OH)₂ + H₂',
    note: 'Be বিক্রিয়াই করে না; Mg কেবল গরম পানি/বাষ্পে; আর Ca, Sr, Ba ঠান্ডা পানিতেই বিক্রিয়া করে।',
  },
];

export default function SBlockPart2Sim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [rIdx, setRIdx] = useState(0);
  const [lIdx, setLIdx] = useState(1);
  const [labMode, setLabMode] = useState('O2');
  const [scIdx, setScIdx] = useState(0);

  const animRef = useRef({ phase: 0, timer: 0 });
  const stateRef = useRef({ tab, playing, rIdx, lIdx, labMode, scIdx, isDark });
  stateRef.current = { tab, playing, rIdx, lIdx, labMode, scIdx, isDark };

  const resetSim = () => {
    setPlaying(false);
    if (tab === 1) setRIdx(0);
    else if (tab === 2) { setLabMode('O2'); setLIdx(1); }
    else setScIdx(0);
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
      brown: dark ? '#ea580c' : '#9a3412',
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
        const d = RED[st.rIdx];
        ctx.fillStyle = P.fg;
        ctx.font = compact ? 'bold 10.5px sans-serif' : 'bold 11.5px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`${d.sym}(s) → ${d.sym}⁺(aq): ৩-ধাপের শক্তির হিসাব`, 10, 10);

        const zeroY = 148;
        ctx.strokeStyle = P.border;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(10, zeroY);
        ctx.lineTo(w - 10, zeroY);
        ctx.stroke();

        ctx.fillStyle = P.muted;
        ctx.font = '9.5px sans-serif';
        ctx.fillText('↑ খরচ (+)', 10, 28);
        ctx.fillText('↓ ক্যাশব্যাক (−)', 10, h - 20);

        const scale = 0.175;
        const cols = [
          { lbl: '১. ঊর্ধ্বপাতন', val: d.sub, up: true, col: P.amber },
          { lbl: '২. আয়নীকরণ', val: d.ie, up: true, col: P.red },
          { lbl: '৩. হাইড্রেশন', val: d.hyd, up: false, col: P.green },
        ];
        const areaW = compact ? w - 20 : w - 120;
        const gap = compact ? 10 : 18;
        const colW = Math.min(76, (areaW - 2 * gap) / 3);
        const startX = compact ? (w - (colW * 3 + gap * 2)) / 2 : 18;

        cols.forEach((c, idx) => {
          const bx = startX + idx * (colW + gap);
          const bh = c.val * scale;
          const by = c.up ? zeroY - bh : zeroY;

          ctx.fillStyle = c.col;
          ctx.beginPath();
          ctx.roundRect(bx, by, colW, bh, 4);
          ctx.fill();

          ctx.fillStyle = P.fg;
          ctx.font = 'bold 10.5px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = c.up ? 'bottom' : 'top';
          ctx.fillText((c.up ? '+' : '−') + c.val, bx + colW / 2, c.up ? by - 3 : by + bh + 3);

          ctx.fillStyle = P.muted;
          ctx.font = compact ? '9px sans-serif' : '10px sans-serif';
          ctx.textBaseline = c.up ? 'top' : 'bottom';
          ctx.fillText(c.lbl, bx + colW / 2, c.up ? zeroY + 5 : zeroY - 5);
        });

        // Net Eox badge
        if (compact) {
          ctx.fillStyle = st.rIdx === 0 ? P.green : P.blue;
          ctx.beginPath();
          ctx.roundRect(w - 104, 24, 94, 34, 6);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 12px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(d.eox, w - 57, 41);
        } else {
          ctx.fillStyle = st.rIdx === 0 ? P.green : P.blue;
          ctx.beginPath();
          ctx.roundRect(w - 108, 44, 96, 54, 8);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '10px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillText('জারণ বিভব', w - 60, 52);
          ctx.font = 'bold 14px monospace';
          ctx.fillText(d.eox, w - 60, 70);
        }
      } else if (st.tab === 2) {
        const d = LAB[st.lIdx];
        if (st.labMode === 'O2') {
          ctx.fillStyle = P.fg;
          ctx.font = compact ? 'bold 10.5px sans-serif' : 'bold 11.5px sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText(`অতিরিক্ত O₂: ${d.sym} → ${d.oProd}`, 10, 10);

          const cy = h * 0.48;
          const cx1 = w * 0.32;
          const cx2 = w * 0.66;
          const cr = compact ? d.r * 0.85 : d.r;

          ctx.fillStyle = P.blue;
          ctx.beginPath();
          ctx.arc(cx1, cy, cr, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 10.5px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(d.sym + '⁺', cx1, cy);

          const pulse = Math.sin(ph * 3) * 1.4;
          if (st.lIdx === 0) {
            ctx.fillStyle = P.red;
            ctx.beginPath();
            ctx.arc(cx2, cy, 17 + pulse, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.fillText('O²⁻', cx2, cy);
          } else if (st.lIdx === 1) {
            ctx.fillStyle = P.amber;
            ctx.beginPath();
            ctx.arc(cx2 - 10, cy, 14 + pulse, 0, Math.PI * 2);
            ctx.arc(cx2 + 10, cy, 14 + pulse, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 9.5px monospace';
            ctx.fillText('O₂²⁻', cx2, cy);
          } else {
            ctx.fillStyle = P.green;
            ctx.beginPath();
            ctx.arc(cx2 - 13, cy, 18 + pulse, 0, Math.PI * 2);
            ctx.arc(cx2 + 13, cy, 18 + pulse, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 10px monospace';
            ctx.fillText('O₂⁻', cx2, cy);
          }

          ctx.strokeStyle = P.muted;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(cx1 + cr + 4, cy);
          ctx.lineTo(cx2 - 28, cy);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = P.muted;
          ctx.font = compact ? '10px sans-serif' : '11px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('বড় ক্যাটায়ন → বড় অক্সাইড আয়ন স্থিতিশীল করে', w / 2, h - 22);
        } else {
          ctx.fillStyle = P.fg;
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText(`পানিতে ${d.sym} ফেললে:`, 10, 10);

          const bx = w * 0.22, bw = w * 0.56, by = 66, bh = 152;
          ctx.fillStyle = 'rgba(56,189,248,0.22)';
          ctx.fillRect(bx + 2, by + 48, bw - 4, bh - 50);

          ctx.strokeStyle = P.fg;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx, by + bh);
          ctx.lineTo(bx + bw, by + bh);
          ctx.lineTo(bx + bw, by);
          ctx.stroke();

          const mx = bx + bw / 2 + Math.sin(ph * (2 + d.hSpeed * 8)) * (14 + d.hSpeed * 24);
          const my = by + 48;
          ctx.fillStyle = P.light ? '#475569' : '#e2e8f0';
          ctx.beginPath();
          ctx.arc(mx, my, 8, 0, Math.PI * 2);
          ctx.fill();

          if (d.hSpeed > 0.4) {
            const flH = 18 + d.hSpeed * 40 + Math.sin(ph * 15) * 5;
            ctx.fillStyle = d.hCol;
            ctx.globalAlpha = 0.85;
            ctx.beginPath();
            ctx.moveTo(mx - 10, my - 4);
            ctx.quadraticCurveTo(mx, my - flH, mx + 10, my - 4);
            ctx.closePath();
            ctx.fill();
            ctx.globalAlpha = 1;
          }

          const bCount = Math.round(4 + d.hSpeed * 10);
          for (let k = 0; k < bCount; k++) {
            const t = (ph * (0.8 + d.hSpeed) + k / bCount) % 1;
            const gx = mx + Math.sin(k * 2.4) * (10 + t * 22);
            const gy = my - t * 52;
            ctx.strokeStyle = P.muted;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(gx, gy, 2.4 + t * 2, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = P.fg;
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(d.hProd, w / 2, h - 18);
        }
      } else {
        const s = SCENARIOS[st.scIdx];
        ctx.fillStyle = P.fg;
        ctx.font = compact ? 'bold 10.5px sans-serif' : 'bold 11.5px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(s.title, 10, 10);

        if (st.scIdx === 0 || st.scIdx === 1) {
          const leftLbl = st.scIdx === 0 ? 'NaNO₃ + তাপ' : 'Be₂C + পানি';
          const rightLbl = st.scIdx === 0 ? 'LiNO₃ + তাপ' : 'CaC₂ + পানি';
          const leftGas = st.scIdx === 0 ? 'বর্ণহীন O₂' : 'CH₄ (মিথেন)';
          const rightGas = st.scIdx === 0 ? 'বাদামি NO₂' : 'C₂H₂ (ইথাইন)';
          const rightCol = st.scIdx === 0 ? P.brown : P.green;

          [0, 1].forEach((side) => {
            const tx = side === 0 ? w * 0.28 : w * 0.72;
            const col = side === 0 ? P.blue : rightCol;

            for (let k = 0; k < 7; k++) {
              const t = (ph * 0.7 + k / 7) % 1;
              const gy = 112 - t * 60;
              const gx = tx + Math.sin(k * 2 + ph * 3) * (6 + t * 12);
              ctx.fillStyle = col;
              ctx.globalAlpha = (1 - t) * 0.55;
              ctx.beginPath();
              ctx.arc(gx, gy, 4.5 + t * 8, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.globalAlpha = 1;

            ctx.strokeStyle = P.fg;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(tx - 16, 108);
            ctx.lineTo(tx - 16, 192);
            ctx.arc(tx, 192, 16, Math.PI, 0, true);
            ctx.lineTo(tx + 16, 108);
            ctx.stroke();

            ctx.fillStyle = col;
            ctx.globalAlpha = 0.25;
            ctx.fillRect(tx - 14, 164, 28, 28);
            ctx.globalAlpha = 1;

            ctx.fillStyle = col;
            ctx.font = 'bold 10.5px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(side === 0 ? leftGas : rightGas, tx, 40);
            ctx.fillStyle = P.fg;
            ctx.fillText(side === 0 ? leftLbl : rightLbl, tx, 222);
          });
        } else if (st.scIdx === 2) {
          const y = h * 0.5;
          const bw = compact ? 80 : 94;
          const boxes = [
            { x: w * 0.17, t: 'Li/Mg/Ca', sub: '+ N₂ (তাপ)', col: P.blue },
            { x: w * 0.50, t: 'নাইট্রাইড', sub: 'Li₃N/Mg₃N₂', col: P.amber },
            { x: w * 0.83, t: 'NH₃ গ্যাস', sub: '+ ধাতব ক্ষার', col: P.green },
          ];
          boxes.forEach((b, idx) => {
            ctx.strokeStyle = b.col;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.roundRect(b.x - bw / 2, y - 28, bw, 56, 8);
            ctx.stroke();
            ctx.fillStyle = b.col;
            ctx.font = `bold ${compact ? 10 : 11}px monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(b.t, b.x, y - 8);
            ctx.fillStyle = P.muted;
            ctx.font = '9.5px sans-serif';
            ctx.fillText(b.sub, b.x, y + 11);
            if (idx < 2) {
              ctx.fillStyle = P.fg;
              ctx.font = 'bold 13px sans-serif';
              ctx.fillText('→', (b.x + boxes[idx + 1].x) / 2, y);
            }
          });
          ctx.fillStyle = P.muted;
          ctx.font = '10.5px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('পানি যোগ করলেই অ্যামোনিয়া (NH₃) গ্যাস বের হয়!', w / 2, h - 24);
        } else {
          [
            { sym: 'Be', txt: 'কোনো বিক্রিয়া নেই ✕', lvl: 0, col: P.muted },
            { sym: 'Mg', txt: 'কেবল গরম পানি / বাষ্পে', lvl: 0.42, col: P.amber },
            { sym: 'Ca', txt: 'ঠান্ডা পানিতেই বিক্রিয়া', lvl: 0.74, col: P.blue },
            { sym: 'Ba', txt: 'ঠান্ডা পানিতে দ্রুত বিক্রিয়া', lvl: 1.0, col: P.green },
          ].forEach((it, idx) => {
            const y = 46 + idx * 48;
            ctx.fillStyle = it.col;
            ctx.font = 'bold 12px monospace';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(it.sym, 14, y + 12);

            ctx.fillStyle = P.light ? '#e2e8f0' : '#334155';
            ctx.beginPath();
            ctx.roundRect(48, y, w - 62, 24, 5);
            ctx.fill();

            if (it.lvl > 0) {
              ctx.fillStyle = it.col;
              ctx.globalAlpha = 0.85;
              ctx.beginPath();
              ctx.roundRect(48, y, (w - 62) * it.lvl, 24, 5);
              ctx.fill();
              ctx.globalAlpha = 1;
            }
            ctx.fillStyle = it.lvl > 0.35 ? '#ffffff' : P.fg;
            ctx.font = 'bold 10px sans-serif';
            ctx.fillText(it.txt, 56, y + 12);
          });
        }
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
        if (animRef.current.timer >= 1.5) {
          animRef.current.timer = 0;
          if (st.tab === 1) setRIdx((i) => (i + 1) % RED.length);
          else if (st.tab === 2) setLIdx((i) => (i + 1) % LAB.length);
          else setScIdx((i) => (i + 1) % SCENARIOS.length);
        }
      }
      draw();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(rafId);
  }, []);

  const curR = RED[rIdx];
  const curL = LAB[lIdx];
  const curS = SCENARIOS[scIdx];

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
            Li সেরা বিজারক কেন?
          </button>
          <button type="button" onClick={() => { setTab(2); setPlaying(false); }} className={`${btnCls(tab === 2)} shrink-0`}>
            O₂ ও H₂O ল্যাব
          </button>
          <button type="button" onClick={() => { setTab(3); setPlaying(false); }} className={`${btnCls(tab === 3)} shrink-0`}>
            বিশেষ বিক্রিয়া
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
                {RED.map((d, i) => (
                  <button
                    key={d.sym}
                    type="button"
                    onClick={() => setRIdx(i)}
                    className={`min-h-[36px] rounded-lg border font-mono text-xs font-semibold cursor-pointer ${
                      i === rIdx
                        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                        : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
                    }`}
                  >
                    {d.sym}
                  </button>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">নিট খরচ · Eox</span>
                  <span className="font-mono font-semibold">{curR.net} kJ · {curR.eox}</span>
                </div>
                <p className="pt-1 text-[var(--muted)] leading-relaxed">{curR.note}</p>
              </div>
            </div>
          )}

          {tab === 2 && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-1.5">
                <button type="button" onClick={() => setLabMode('O2')} className={btnCls(labMode === 'O2')}>অতিরিক্ত O₂</button>
                <button type="button" onClick={() => setLabMode('H2O')} className={btnCls(labMode === 'H2O')}>পানি (H₂O)</button>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {LAB.map((d, i) => (
                  <button
                    key={d.sym}
                    type="button"
                    onClick={() => setLIdx(i)}
                    className={`min-h-[36px] rounded-lg border font-mono text-xs font-semibold cursor-pointer ${
                      i === lIdx
                        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                        : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
                    }`}
                  >
                    {d.sym}
                  </button>
                ))}
              </div>
              <div className="space-y-1">
                <div className="p-2 rounded-lg bg-[var(--card)] border border-[var(--card-border)] font-mono text-[11px] font-semibold">
                  {labMode === 'O2' ? curL.oEq : curL.hEq}
                </div>
                <p className="pt-1 text-[var(--muted)] leading-relaxed">{labMode === 'O2' ? curL.oNote : curL.hNote}</p>
              </div>
            </div>
          )}

          {tab === 3 && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-1.5">
                {['নাইট্রেট তাপ', 'কার্বাইড + পানি', 'নাইট্রাইড → NH₃', 'গ্রুপ ২ + পানি'].map((lbl, i) => (
                  <button key={lbl} type="button" onClick={() => setScIdx(i)} className={btnCls(scIdx === i)}>
                    {lbl}
                  </button>
                ))}
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--card)] border border-[var(--card-border)] font-mono text-[11px] whitespace-pre-line font-semibold">
                {curS.eq}
              </div>
              <p className="text-[var(--muted)] leading-relaxed">{curS.note}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
