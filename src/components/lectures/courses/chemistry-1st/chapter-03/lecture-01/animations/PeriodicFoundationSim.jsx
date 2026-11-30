"use client";

import React, { useEffect, useRef, useState } from 'react';

const ELEMENTS = [
  null,
  { z: 1, sym: 'H', name: 'হাইড্রোজেন' }, { z: 2, sym: 'He', name: 'হিলিয়াম' },
  { z: 3, sym: 'Li', name: 'লিথিয়াম' }, { z: 4, sym: 'Be', name: 'বেরিলিয়াম' },
  { z: 5, sym: 'B', name: 'বোরন' }, { z: 6, sym: 'C', name: 'কার্বন' },
  { z: 7, sym: 'N', name: 'নাইট্রোজেন' }, { z: 8, sym: 'O', name: 'অক্সিজেন' },
  { z: 9, sym: 'F', name: 'ফ্লোরিন' }, { z: 10, sym: 'Ne', name: 'নিয়ন' },
  { z: 11, sym: 'Na', name: 'সোডিয়াম' }, { z: 12, sym: 'Mg', name: 'ম্যাগনেসিয়াম' },
  { z: 13, sym: 'Al', name: 'অ্যালুমিনিয়াম' }, { z: 14, sym: 'Si', name: 'সিলিকন' },
  { z: 15, sym: 'P', name: 'ফসফরাস' }, { z: 16, sym: 'S', name: 'সালফার' },
  { z: 17, sym: 'Cl', name: 'ক্লোরিন' }, { z: 18, sym: 'Ar', name: 'আর্গন' },
  { z: 19, sym: 'K', name: 'পটাশিয়াম' }, { z: 20, sym: 'Ca', name: 'ক্যালসিয়াম' },
  { z: 21, sym: 'Sc', name: 'স্ক্যান্ডিয়াম' }, { z: 22, sym: 'Ti', name: 'টাইটেনিয়াম' },
  { z: 23, sym: 'V', name: 'ভ্যানাডিয়াম' }, { z: 24, sym: 'Cr', name: 'ক্রোমিয়াম' },
  { z: 25, sym: 'Mn', name: 'ম্যাঙ্গানিজ' }, { z: 26, sym: 'Fe', name: 'আয়রন' },
  { z: 27, sym: 'Co', name: 'কোবাল্ট' }, { z: 28, sym: 'Ni', name: 'নিকেল' },
  { z: 29, sym: 'Cu', name: 'কপার' }, { z: 30, sym: 'Zn', name: 'জিংক' },
  { z: 31, sym: 'Ga', name: 'গ্যালিয়াম' }, { z: 32, sym: 'Ge', name: 'জার্মেনিয়াম' },
  { z: 33, sym: 'As', name: 'আর্সেনিক' }, { z: 34, sym: 'Se', name: 'সেলেনিয়াম' },
  { z: 35, sym: 'Br', name: 'ব্রোমিন' }, { z: 36, sym: 'Kr', name: 'ক্রিপ্টন' },
];

const AUFBAU_ORDER = [
  { id: '1s', n: 1, type: 's', cap: 2 },
  { id: '2s', n: 2, type: 's', cap: 2 },
  { id: '2p', n: 2, type: 'p', cap: 6 },
  { id: '3s', n: 3, type: 's', cap: 2 },
  { id: '3p', n: 3, type: 'p', cap: 6 },
  { id: '4s', n: 4, type: 's', cap: 2 },
  { id: '3d', n: 3, type: 'd', cap: 10 },
  { id: '4p', n: 4, type: 'p', cap: 6 },
];

const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const toSup = (num) => String(num).split('').map((c) => SUP[c] || c).join('');

function getElectronConfig(z) {
  let rem = z;
  const counts = {};
  let lastSub = '1s';
  for (const sub of AUFBAU_ORDER) {
    if (rem <= 0) break;
    const take = Math.min(rem, sub.cap);
    counts[sub.id] = take;
    lastSub = sub.id;
    rem -= take;
  }
  let isException = false;
  if (z === 24) {
    counts['3d'] = 5;
    counts['4s'] = 1;
    lastSub = '3d';
    isException = true;
  } else if (z === 29) {
    counts['3d'] = 10;
    counts['4s'] = 1;
    lastSub = '3d';
    isException = true;
  }

  const displayOrder = ['1s', '2s', '2p', '3s', '3p', '3d', '4s', '4p'];
  const parts = [];
  let maxN = 1;
  for (const id of displayOrder) {
    if (counts[id]) {
      parts.push(id + toSup(counts[id]));
      const nVal = parseInt(id[0], 10);
      if (nVal > maxN) maxN = nVal;
    }
  }

  const block = lastSub[1];
  let groupText = '';
  if (z === 2) groupText = 'নিষ্ক্রিয় → গ্রুপ 18';
  else if (block === 's') {
    const val = counts[maxN + 's'] || 1;
    groupText = `${maxN}s${toSup(val)} → গ্রুপ ${val}`;
  } else if (block === 'p') {
    const sVal = counts[maxN + 's'] || 0;
    const pVal = counts[maxN + 'p'] || 0;
    groupText = `10 + ${sVal} + ${pVal} = গ্রুপ ${10 + sVal + pVal}`;
  } else if (block === 'd') {
    const dVal = counts[maxN - 1 + 'd'] || 0;
    const sVal = counts[maxN + 's'] || 0;
    groupText = `${maxN - 1}d${toSup(dVal)} + ${maxN}s${toSup(sVal)} = গ্রুপ ${dVal + sVal}`;
  }

  return { counts, parts, maxN, lastSub, block, groupText, isException };
}

const PERIOD_DATA = {
  1: { type: 'অতি সংক্ষিপ্ত', subshells: [{ name: '1s', boxes: 1, type: 's' }], ghost: null, orbs: '১টি', elems: '২টি', range: 'H(1) → He(2)', magicIdx: 0 },
  2: { type: 'সংক্ষিপ্ত পর্যায়', subshells: [{ name: '2s', boxes: 1, type: 's' }, { name: '2p', boxes: 3, type: 'p' }], ghost: null, orbs: '৪টি', elems: '৮টি', range: 'Li(3) → Ne(10)', magicIdx: 1 },
  3: { type: 'সংক্ষিপ্ত পর্যায়', subshells: [{ name: '3s', boxes: 1, type: 's' }, { name: '3p', boxes: 3, type: 'p' }], ghost: '3d এখানে ঢোকে না (শক্তি বেশি)', orbs: '৪টি', elems: '৮টি', range: 'Na(11) → Ar(18)', magicIdx: 2 },
  4: { type: 'দীর্ঘ পর্যায়', subshells: [{ name: '4s', boxes: 1, type: 's' }, { name: '3d', boxes: 5, type: 'd' }, { name: '4p', boxes: 3, type: 'p' }], ghost: null, orbs: '৯টি', elems: '১৮টি', range: 'K(19) → Kr(36)', magicIdx: 3 },
  5: { type: 'দীর্ঘ পর্যায়', subshells: [{ name: '5s', boxes: 1, type: 's' }, { name: '4d', boxes: 5, type: 'd' }, { name: '5p', boxes: 3, type: 'p' }], ghost: null, orbs: '৯টি', elems: '১৮টি', range: 'Rb(37) → Xe(54)', magicIdx: 4 },
  6: { type: 'অতি দীর্ঘ', subshells: [{ name: '6s', boxes: 1, type: 's' }, { name: '4f', boxes: 7, type: 'f' }, { name: '5d', boxes: 5, type: 'd' }, { name: '6p', boxes: 3, type: 'p' }], ghost: null, orbs: '১৬টি', elems: '৩২টি', range: 'Cs(55) → Rn(86)', magicIdx: 5 },
  7: { type: 'অতি দীর্ঘ', subshells: [{ name: '7s', boxes: 1, type: 's' }, { name: '5f', boxes: 7, type: 'f' }, { name: '6d', boxes: 5, type: 'd' }, { name: '7p', boxes: 3, type: 'p' }], ghost: null, orbs: '১৬টি', elems: '৩২টি', range: 'Fr(87) → Og(118)', magicIdx: 6 },
};

const BLOCK_INFO = {
  all: { count: 'মোট ১১৮টি', config: 's, p, d, f', note: 'যেকোনো ব্লকে ট্যাপ করে বিস্তারিত ও ব্যতিক্রমগুলো দেখুন।' },
  s: { count: '১৪টি (গ্রুপ ১, ২ ও He)', config: 'ns¹⁻²', note: 'He(2) 1s² হওয়ায় s-ব্লক, কিন্তু নিষ্ক্রিয় বলে গ্রুপ ১৮-তে বসে। Cr, Cu-এ ns¹ থাকলেও এরা d-ব্লক।' },
  p: { count: '৩৬টি (গ্রুপ ১৩–১৮)', config: 'ns² np¹⁻⁶', note: 'এখানে ধাতু, অধাতু ও ৭টি অপধাতু (B, Si, Ge, As, Sb, Te, At) সবই আছে।' },
  d: { count: '৪১টি (গ্রুপ ৩–১২)', config: '(n-1)d¹⁻¹⁰ ns¹⁻²', note: 'La(57), Ac(89), Th(90)-ও d-ব্লক। Sc ও Zn d-ব্লক হলেও অবস্থান্তর মৌল নয়।' },
  f: { count: '২৭টি (সবাই গ্রুপ ৩)', config: '(n-2)f¹⁻¹⁴ (n-1)d⁰⁻¹ ns²', note: 'ল্যান্থানাইড (Ce–Lu) ও অ্যাক্টিনাইড (Pa–Lr) সিরিজ।' },
  ex: { count: 'প্রধান ব্যতিক্রম', config: 'অবস্থান ও বিন্যাস', note: '① He: s-ব্লক কিন্তু গ্রুপ ১৮। ② La, Ac, Th: d-ব্লক। ③ Sc, Zn, Cd, Hg: অবস্থান্তর নয়। ④ Cr, Cu: d⁵s¹ ও d¹⁰s¹।' },
};

const BLOCK_CYCLE = ['all', 's', 'p', 'd', 'f', 'ex'];

export default function PeriodicFoundationSim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [currentZ, setCurrentZ] = useState(26);
  const [currentPeriod, setCurrentPeriod] = useState(3);
  const [blockFilter, setBlockFilter] = useState('all');

  const animRef = useRef({ phase: 0, t1Timer: 0, t2Progress: 1, t2Timer: 0, t3Timer: 0, hitBoxes: [] });
  const stateRef = useRef({ tab, playing, currentZ, currentPeriod, blockFilter, isDark });
  stateRef.current = { tab, playing, currentZ, currentPeriod, blockFilter, isDark };

  const selectPeriod = (p) => {
    setCurrentPeriod(p);
    animRef.current.t2Progress = 0;
  };

  const resetSim = () => {
    setPlaying(false);
    if (tab === 1) setCurrentZ(26);
    else if (tab === 2) selectPeriod(3);
    else setBlockFilter('all');
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = 0;

    const getPal = (dark) => ({
      isLight: !dark,
      fg: dark ? '#f8fafc' : '#0f172a',
      muted: dark ? '#94a3b8' : '#475569',
      border: dark ? '#334155' : '#cbd5e1',
      sCol: dark ? '#60a5fa' : '#2563eb',
      pCol: dark ? '#34d399' : '#059669',
      dCol: dark ? '#fbbf24' : '#d97706',
      fCol: dark ? '#a78bfa' : '#7c3aed',
      exCol: dark ? '#f87171' : '#dc2626',
      ringCol: dark ? 'rgba(148,163,184,0.25)' : 'rgba(100,116,139,0.28)',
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
      const pal = getPal(st.isDark);
      ctx.clearRect(0, 0, w, h);

      if (st.tab === 1) {
        const cfg = getElectronConfig(st.currentZ);
        const el = ELEMENTS[st.currentZ];
        const cx = w * 0.46;
        const cy = (h - 54) * 0.5;
        const maxR = Math.min(cx - 34, cy - 18);

        ctx.font = '11px sans-serif';
        let lx = 10;
        [{ lbl: 's', col: pal.sCol }, { lbl: 'p', col: pal.pCol }, { lbl: 'd', col: pal.dCol }].forEach((item) => {
          ctx.fillStyle = item.col;
          ctx.beginPath();
          ctx.arc(lx + 4, 14, 3.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = pal.muted;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(item.lbl, lx + 11, 14);
          lx += 28;
        });

        if (cfg.isException) {
          ctx.fillStyle = pal.dCol;
          ctx.font = 'bold 10px sans-serif';
          ctx.textAlign = 'right';
          ctx.fillText('★ স্থিতিশীল ব্যতিক্রম', w - 10, 14);
        }

        const shellElectrons = { 1: [], 2: [], 3: [], 4: [] };
        let lastTracker = null;
        ['1s', '2s', '2p', '3s', '3p', '3d', '4s', '4p'].forEach((id) => {
          const cnt = cfg.counts[id] || 0;
          const n = parseInt(id[0], 10);
          const type = id[1];
          for (let k = 0; k < cnt; k++) {
            const item = { type, isLast: false };
            shellElectrons[n].push(item);
            if (id === cfg.lastSub && k === cnt - 1) lastTracker = item;
          }
        });
        if (lastTracker) lastTracker.isLast = true;

        const numShells = cfg.maxN;
        const minR = Math.min(22, maxR * 0.35);
        const stepR = numShells > 1 ? (maxR - minR) / (numShells - 1) : 0;

        for (let n = 1; n <= numShells; n++) {
          const r = numShells === 1 ? Math.min(maxR * 0.65, 50) : minR + (n - 1) * stepR;
          ctx.strokeStyle = pal.ringCol;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = pal.muted;
          ctx.font = '9px monospace';
          ctx.textAlign = 'left';
          ctx.fillText('n=' + n, cx + r + 5, cy);

          const list = shellElectrons[n];
          const speed = 0.55 - n * 0.09;
          list.forEach((eObj, idx) => {
            const ang = (idx / list.length) * Math.PI * 2 + animRef.current.phase * speed;
            const ex = cx + Math.cos(ang) * r;
            const ey = cy + Math.sin(ang) * r;
            const col = eObj.type === 's' ? pal.sCol : eObj.type === 'p' ? pal.pCol : pal.dCol;

            if (eObj.isLast) {
              const pulse = 6 + Math.sin(animRef.current.phase * 6) * 2;
              ctx.strokeStyle = col;
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.arc(ex, ey, pulse, 0, Math.PI * 2);
              ctx.stroke();
            }
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.arc(ex, ey, eObj.isLast ? 4.2 : 3.2, 0, Math.PI * 2);
            ctx.fill();
          });
        }

        ctx.fillStyle = pal.isLight ? '#e2e8f0' : '#334155';
        ctx.strokeStyle = pal.fg;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = pal.fg;
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(el.sym, cx, cy);

        const stripY = h - 46;
        ctx.strokeStyle = pal.border;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(8, stripY - 6);
        ctx.lineTo(w - 8, stripY - 6);
        ctx.stroke();

        ctx.fillStyle = pal.muted;
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('আউফবাউ ক্রম (কম → বেশি শক্তি):', 10, stripY + 2);

        const boxW = (w - 20 - 7 * 3) / 8;
        const boxY = stripY + 13;
        AUFBAU_ORDER.forEach((sub, idx) => {
          const bx = 10 + idx * (boxW + 3);
          const cnt = cfg.counts[sub.id] || 0;
          const isLast = sub.id === cfg.lastSub;
          const col = sub.type === 's' ? pal.sCol : sub.type === 'p' ? pal.pCol : pal.dCol;

          ctx.fillStyle = cnt > 0 ? (pal.isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.06)') : 'transparent';
          ctx.strokeStyle = isLast ? col : pal.border;
          ctx.lineWidth = isLast ? 1.7 : 1;
          ctx.beginPath();
          ctx.roundRect(bx, boxY, boxW, 24, 4);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = cnt > 0 ? col : pal.muted;
          ctx.font = `${isLast ? 'bold ' : ''}${compact ? 9.5 : 11}px monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(cnt > 0 ? `${sub.id}${toSup(cnt)}` : sub.id, bx + boxW / 2, boxY + 12);
        });
      } else if (st.tab === 2) {
        const pData = PERIOD_DATA[st.currentPeriod];
        ctx.fillStyle = pal.fg;
        ctx.font = compact ? 'bold 11px sans-serif' : 'bold 12px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`পর্যায় ${st.currentPeriod}: অরবিটাল বক্স`, 10, 10);

        const totalBoxes = pData.subshells.reduce((acc, s) => acc + s.boxes, 0);
        const totalElec = totalBoxes * 2;
        const activeElecCount = Math.round(animRef.current.t2Progress * totalElec);

        // Split into 2 rows on mobile when totalBoxes > 9 (Period 6 & 7)
        const twoRows = compact && totalBoxes > 9;
        const rows = twoRows ? [pData.subshells.slice(0, 2), pData.subshells.slice(2)] : [pData.subshells];

        let elecIdx = 0;
        rows.forEach((rowSubs, rIdx) => {
          const rowBoxes = rowSubs.reduce((a, s) => a + s.boxes, 0);
          const gapSub = 8;
          const availW = w - 20;
          const boxSize = Math.min(24, Math.floor((availW - (rowSubs.length - 1) * gapSub) / rowBoxes) - 2);
          const totalW = rowSubs.reduce((a, s) => a + s.boxes * (boxSize + 2), 0) + (rowSubs.length - 1) * gapSub;
          let curX = (w - totalW) / 2;
          const boxesY = twoRows ? (rIdx === 0 ? 52 : 114) : 78;

          rowSubs.forEach((sub) => {
            const col = sub.type === 's' ? pal.sCol : sub.type === 'p' ? pal.pCol : sub.type === 'd' ? pal.dCol : pal.fCol;
            const grpW = sub.boxes * (boxSize + 2) - 2;
            ctx.fillStyle = col;
            ctx.font = 'bold 11px monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            ctx.fillText(sub.name, curX + grpW / 2, boxesY - 4);

            for (let b = 0; b < sub.boxes; b++) {
              const bx = curX + b * (boxSize + 2);
              ctx.strokeStyle = col;
              ctx.lineWidth = 1.3;
              ctx.fillStyle = pal.isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.04)';
              ctx.beginPath();
              ctx.roundRect(bx, boxesY, boxSize, boxSize + 4, 3);
              ctx.fill();
              ctx.stroke();

              const hasUp = elecIdx < activeElecCount;
              const hasDown = elecIdx + sub.boxes < activeElecCount;
              elecIdx++;

              ctx.fillStyle = pal.fg;
              ctx.font = 'bold 11px sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              const spinStr = (hasUp ? '↑' : '') + (hasDown ? '↓' : '');
              if (spinStr) ctx.fillText(spinStr, bx + boxSize / 2, boxesY + (boxSize + 4) / 2);
            }
            elecIdx += sub.boxes;
            curX += grpW + gapSub;
          });
        });

        const infoY = twoRows ? 158 : 136;
        ctx.fillStyle = pal.fg;
        ctx.font = compact ? '11px sans-serif' : '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(`মোট ${totalBoxes}টি অরবিটাল × ২ = ${totalElec}টি মৌল`, w / 2, infoY);
        if (pData.ghost) {
          ctx.fillStyle = pal.dCol;
          ctx.font = '10px sans-serif';
          ctx.fillText(pData.ghost, w / 2, infoY + 19);
        }

        const stripY = h - 58;
        ctx.strokeStyle = pal.border;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(10, stripY);
        ctx.lineTo(w - 10, stripY);
        ctx.stroke();

        ctx.fillStyle = pal.muted;
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('ম্যাজিক নাম্বার:', 10, stripY + 6);

        const magicNums = [2, 8, 8, 18, 18, 32, 32];
        const gapM = compact ? 6 : 10;
        const pillW = (w - 20 - 6 * gapM) / 7;
        const pillY = stripY + 23;
        magicNums.forEach((num, idx) => {
          const px = 10 + idx * (pillW + gapM);
          const active = idx === pData.magicIdx;
          ctx.fillStyle = active ? pal.sCol : 'transparent';
          ctx.strokeStyle = active ? pal.sCol : pal.border;
          ctx.lineWidth = active ? 1.6 : 1;
          ctx.beginPath();
          ctx.roundRect(px, pillY, pillW, 24, 5);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = active ? '#ffffff' : pal.fg;
          ctx.font = `${active ? 'bold ' : ''}11px monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(num), px + pillW / 2, pillY + 12);
        });
      } else {
        const hitBoxes = [];
        const cols = 18;
        const padX = 8;
        const padTop = 26;
        const cellW = Math.floor((w - padX * 2) / cols);
        const cellH = compact ? 18 : 20;
        const startX = (w - cellW * cols) / 2;

        ctx.fillStyle = pal.fg;
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('৪টি ব্লক ও ব্যতিক্রম (ব্লকে ট্যাপ করুন)', padX, 7);

        const metalloids = new Set(['2,13', '3,14', '4,14', '4,15', '5,15', '5,16', '6,17']);
        const mNames = { '2,13': 'B', '3,14': 'Si', '4,14': 'Ge', '4,15': 'As', '5,15': 'Sb', '5,16': 'Te', '6,17': 'At' };

        for (let r = 1; r <= 7; r++) {
          for (let c = 1; c <= 18; c++) {
            let blk = null, label = '', isEx = false;
            if (r === 1) {
              if (c === 1) { blk = 's'; label = 'H'; }
              else if (c === 18) { blk = 's'; label = 'He'; isEx = true; }
            } else if (r === 2 || r === 3) {
              if (c <= 2) blk = 's';
              else if (c >= 13) blk = 'p';
            } else {
              if (c <= 2) blk = 's';
              else if (c >= 3 && c <= 12) blk = 'd';
              else blk = 'p';
            }
            if (!blk) continue;

            if (r === 6 && c === 3) { label = 'La'; isEx = true; }
            if (r === 7 && c === 3) { label = 'Ac'; isEx = true; }
            if (c === 12 && r >= 4 && r <= 6) { label = r === 4 ? 'Zn' : r === 5 ? 'Cd' : 'Hg'; isEx = true; }
            if (c === 3 && r === 4) { label = 'Sc'; isEx = true; }
            if (metalloids.has(`${r},${c}`)) {
              label = mNames[`${r},${c}`];
              if (st.blockFilter === 'p' || st.blockFilter === 'ex') isEx = true;
            }

            const x = startX + (c - 1) * cellW;
            const y = padTop + (r - 1) * cellH;
            const baseCol = blk === 's' ? pal.sCol : blk === 'p' ? pal.pCol : pal.dCol;

            let alpha = 0.85;
            if (st.blockFilter === 'ex') alpha = isEx ? 1.0 : 0.14;
            else if (st.blockFilter !== 'all') alpha = st.blockFilter === blk ? 0.95 : 0.16;

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = st.blockFilter === 'ex' && isEx ? pal.exCol : baseCol;
            ctx.fillRect(x + 1, y + 1, cellW - 2, cellH - 2);
            ctx.restore();

            if (label && (alpha > 0.4 || st.blockFilter === 'all')) {
              ctx.fillStyle = '#ffffff';
              ctx.font = `bold ${compact ? 7.5 : 9}px sans-serif`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(label, x + cellW / 2, y + cellH / 2);
            }
            hitBoxes.push({ x, y, w: cellW, h: cellH, blk, isEx: st.blockFilter === 'ex' && isEx });
          }
        }

        const fStartY = padTop + 7 * cellH + 10;
        for (let fr = 0; fr < 2; fr++) {
          for (let fc = 0; fc < 14; fc++) {
            const x = startX + (fc + 3) * cellW;
            const y = fStartY + fr * cellH;
            const isTh = fr === 1 && fc === 0;
            const blk = isTh ? 'd' : 'f';
            const col = isTh ? pal.dCol : pal.fCol;
            const isEx = isTh;

            let alpha = 0.85;
            if (st.blockFilter === 'ex') alpha = isEx ? 1.0 : 0.14;
            else if (st.blockFilter !== 'all') alpha = st.blockFilter === blk ? 0.95 : 0.16;

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = st.blockFilter === 'ex' && isEx ? pal.exCol : col;
            ctx.fillRect(x + 1, y + 1, cellW - 2, cellH - 2);
            ctx.restore();

            if (isTh && alpha > 0.4) {
              ctx.fillStyle = '#ffffff';
              ctx.font = `bold ${compact ? 7.5 : 8.5}px sans-serif`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText('Th', x + cellW / 2, y + cellH / 2);
            }
            hitBoxes.push({ x, y, w: cellW, h: cellH, blk, isEx: st.blockFilter === 'ex' && isEx });
          }
        }
        animRef.current.hitBoxes = hitBoxes;

        const legItems = [
          { lbl: 's-ব্লক (১৪)', col: pal.sCol },
          { lbl: 'p-ব্লক (৩৬)', col: pal.pCol },
          { lbl: 'd-ব্লক (৪১)', col: pal.dCol },
          { lbl: 'f-ব্লক (২৭)', col: pal.fCol },
        ];
        if (compact) {
          legItems.forEach((it, idx) => {
            const colIdx = idx % 2;
            const rowIdx = Math.floor(idx / 2);
            const lx = 12 + colIdx * (w / 2 - 6);
            const ly = h - 34 + rowIdx * 16;
            ctx.fillStyle = it.col;
            ctx.fillRect(lx, ly + 2, 9, 9);
            ctx.fillStyle = pal.fg;
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillText(it.lbl, lx + 13, ly);
          });
        } else {
          const legY = h - 22;
          let lx = startX;
          legItems.forEach((it) => {
            ctx.fillStyle = it.col;
            ctx.fillRect(lx, legY + 3, 10, 10);
            ctx.fillStyle = pal.fg;
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillText(it.lbl, lx + 14, legY + 2);
            lx += Math.floor((w - startX * 2) / 4);
          });
        }
      }
    };

    const onClick = (e) => {
      if (stateRef.current.tab !== 3) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      for (const box of animRef.current.hitBoxes) {
        if (x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h) {
          setBlockFilter(box.isEx ? 'ex' : box.blk);
          break;
        }
      }
    };
    canvas.addEventListener('click', onClick);

    const loop = (ts) => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      animRef.current.phase += dt;

      const st = stateRef.current;
      if (st.playing) {
        if (st.tab === 1) {
          animRef.current.t1Timer += dt;
          if (animRef.current.t1Timer >= 0.65) {
            animRef.current.t1Timer = 0;
            setCurrentZ((z) => (z >= 36 ? 1 : z + 1));
          }
        } else if (st.tab === 2) {
          if (animRef.current.t2Progress < 1) {
            animRef.current.t2Progress = Math.min(1, animRef.current.t2Progress + dt * 0.75);
          } else {
            animRef.current.t2Timer += dt;
            if (animRef.current.t2Timer >= 1.2) {
              animRef.current.t2Timer = 0;
              animRef.current.t2Progress = 0;
              setCurrentPeriod((p) => (p >= 7 ? 1 : p + 1));
            }
          }
        } else if (st.tab === 3) {
          animRef.current.t3Timer += dt;
          if (animRef.current.t3Timer >= 1.8) {
            animRef.current.t3Timer = 0;
            setBlockFilter((cur) => BLOCK_CYCLE[(BLOCK_CYCLE.indexOf(cur) + 1) % BLOCK_CYCLE.length]);
          }
        }
      } else if (st.tab === 2 && animRef.current.t2Progress < 1) {
        animRef.current.t2Progress = Math.min(1, animRef.current.t2Progress + dt * 1.1);
      }

      draw();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('click', onClick);
    };
  }, []);

  const cfg = getElectronConfig(currentZ);
  const el = ELEMENTS[currentZ];
  const pData = PERIOD_DATA[currentPeriod];
  const bInfo = BLOCK_INFO[blockFilter];
  const blockNames = { s: 's-ব্লক', p: 'p-ব্লক', d: 'd-ব্লক' };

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
            ইলেকট্রন বিন্যাস
          </button>
          <button type="button" onClick={() => { setTab(2); setPlaying(false); animRef.current.t2Progress = 0; }} className={`${btnCls(tab === 2)} shrink-0`}>
            পর্যায় ও ম্যাজিক নাম্বার
          </button>
          <button type="button" onClick={() => { setTab(3); setPlaying(false); }} className={`${btnCls(tab === 3)} shrink-0`}>
            ৪টি ব্লক
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (!playing && tab === 2 && animRef.current.t2Progress >= 1) animRef.current.t2Progress = 0;
              setPlaying((p) => !p);
            }}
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
            className={`w-full h-[270px] sm:h-[295px] block rounded-xl bg-[var(--card)] border border-[var(--card-border)] ${
              tab === 3 ? 'cursor-pointer' : ''
            }`}
          />
        </div>

        <div className="md:col-span-5 space-y-2.5 text-xs">
          {tab === 1 && (
            <div className="space-y-2.5">
              <label className="block space-y-1.5">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>পারমাণবিক সংখ্যা (Z)</span>
                  <span className="font-mono font-semibold text-[var(--fg)]">
                    Z = {currentZ} ({el.sym} · {el.name})
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="36"
                  step="1"
                  value={currentZ}
                  onChange={(e) => setCurrentZ(parseInt(e.target.value, 10))}
                />
              </label>

              <div className="grid grid-cols-3 gap-1.5">
                {[[2, 'He(2)'], [11, 'Na(11)'], [24, 'Cr(24)★'], [26, 'Fe(26)'], [29, 'Cu(29)★'], [30, 'Zn(30)']].map(([z, lbl]) => (
                  <button key={z} type="button" onClick={() => setCurrentZ(z)} className={btnCls(currentZ === z)}>
                    {lbl}
                  </button>
                ))}
              </div>

              <div className="p-2.5 rounded-lg bg-[var(--card)] border border-[var(--card-border)] font-mono text-xs font-semibold break-words">
                {cfg.parts.join(' ')}
              </div>

              <div className="space-y-1">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">পর্যায় ও ব্লক</span>
                  <span className="font-mono font-semibold">পর্যায় {cfg.maxN} · {blockNames[cfg.block]}</span>
                </div>
                <div className="flex justify-between gap-2 py-1">
                  <span className="text-[var(--muted)] shrink-0">গ্রুপ</span>
                  <span className="font-mono text-right font-semibold">{cfg.groupText}</span>
                </div>
              </div>
            </div>
          )}

          {tab === 2 && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-7 gap-1">
                {[1, 2, 3, 4, 5, 6, 7].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => selectPeriod(p)}
                    className={`min-h-[38px] rounded-lg border text-xs font-semibold cursor-pointer ${
                      currentPeriod === p
                        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                        : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
                    }`}
                  >
                    {['১', '২', '৩', '৪', '৫', '৬', '৭'][p - 1]}
                  </button>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">ধরন</span>
                  <span className="font-semibold">{pData.type}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">উপকক্ষ</span>
                  <span className="font-mono font-semibold">{pData.subshells.map((s) => s.name).join(', ')}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">অরবিটাল ও মৌল</span>
                  <span className="font-mono font-semibold">{pData.orbs} · {pData.elems}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[var(--muted)]">মৌলসীমা</span>
                  <span className="font-mono font-semibold">{pData.range}</span>
                </div>
              </div>
            </div>
          )}

          {tab === 3 && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-1.5">
                {[['all', 'সব'], ['s', 's-ব্লক'], ['p', 'p-ব্লক'], ['d', 'd-ব্লক'], ['f', 'f-ব্লক'], ['ex', 'ব্যতিক্রম ★']].map(([k, lbl]) => (
                  <button key={k} type="button" onClick={() => setBlockFilter(k)} className={btnCls(blockFilter === k)}>
                    {lbl}
                  </button>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">সংখ্যা</span>
                  <span className="font-mono font-semibold">{bInfo.count}</span>
                </div>
                <div className="flex justify-between gap-2 py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)] shrink-0">বিন্যাস</span>
                  <span className="font-mono text-right font-semibold">{bInfo.config}</span>
                </div>
                <p className="pt-1 text-[var(--muted)] leading-relaxed">{bInfo.note}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
