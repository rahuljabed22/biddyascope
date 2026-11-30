"use client";

import React, { useEffect, useRef, useState } from 'react';

function mulberry32(seed) {
  let s = seed;
  return function () {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function genOrbitalPoints(kind, count, scale, seed) {
  const rand = mulberry32(seed);
  const pts = [];
  let tries = 0;
  const maxTries = count * 45;
  while (pts.length < count && tries < maxTries) {
    tries++;
    const x = rand() * 2 - 1;
    const y = rand() * 2 - 1;
    const z = rand() * 2 - 1;
    const r2 = x * x + y * y + z * z;
    if (r2 > 1 || r2 < 0.002) continue;
    const r = Math.sqrt(r2);

    let psi = 0;
    if (kind === 's') psi = Math.exp(-2.2 * r);
    else if (kind === 'px') psi = (x / r) * r * Math.exp(-2.6 * r) * 3.8;
    else if (kind === 'py') psi = (y / r) * r * Math.exp(-2.6 * r) * 3.8;
    else if (kind === 'pz') psi = (z / r) * r * Math.exp(-2.6 * r) * 3.8;
    else if (kind === 'dxy') psi = ((x * y) / r2) * r2 * Math.exp(-3.4 * r) * 24;
    else if (kind === 'dyz') psi = ((y * z) / r2) * r2 * Math.exp(-3.4 * r) * 24;
    else if (kind === 'dzx') psi = ((z * x) / r2) * r2 * Math.exp(-3.4 * r) * 24;
    else if (kind === 'dx2y2') psi = ((x * x - y * y) / (2 * r2)) * r2 * Math.exp(-3.4 * r) * 24;
    else if (kind === 'dz2') psi = ((3 * z * z - r2) / (2 * r2)) * r2 * Math.exp(-3.4 * r) * 14;
    else if (kind === 'fxyz') psi = ((x * y * z) / (r * r2)) * r * r2 * Math.exp(-4.0 * r) * 140;

    if (rand() < Math.min(1, psi * psi)) {
      pts.push({ x: x * scale, y: y * scale, z: z * scale, sign: psi >= 0 ? 1 : -1, kind });
    }
  }
  return pts;
}

const CLOUDS = {
  s: genOrbitalPoints('s', 400, 74, 101),
  px: genOrbitalPoints('px', 320, 96, 201),
  py: genOrbitalPoints('py', 320, 96, 202),
  pz: genOrbitalPoints('pz', 320, 96, 203),
  dxy: genOrbitalPoints('dxy', 500, 102, 301),
  dyz: genOrbitalPoints('dyz', 500, 102, 302),
  dzx: genOrbitalPoints('dzx', 500, 102, 303),
  dx2y2: genOrbitalPoints('dx2y2', 500, 102, 304),
  dz2: genOrbitalPoints('dz2', 540, 102, 305),
  fxyz: genOrbitalPoints('fxyz', 600, 106, 401),
};

const SHELL_CLOUD_S = genOrbitalPoints('s', 200, 1, 501);
const SHELL_CLOUD_P = [
  ...genOrbitalPoints('px', 100, 1, 502),
  ...genOrbitalPoints('py', 100, 1, 503),
  ...genOrbitalPoints('pz', 100, 1, 504),
];
const SHELL_CLOUD_D = [
  ...genOrbitalPoints('dxy', 130, 1, 505),
  ...genOrbitalPoints('dz2', 130, 1, 506),
];
const SHELL_CLOUD_F = genOrbitalPoints('fxyz', 240, 1, 507);

const SHELL_META = {
  1: { name: 'n = 1 (K কক্ষ)', subs: ['s'], subTxt: 'শুধু 1s (১টি)', orbTxt: '১টি', maxTxt: '২টি', note: '১ম কক্ষ সবচেয়ে ছোট। এখানে শুধু ১টি গোলকাকার উপস্তর (1s) ধরে।' },
  2: { name: 'n = 2 (L কক্ষ)', subs: ['s', 'p'], subTxt: '2s, 2p (২টি)', orbTxt: '১ + ৩ = ৪টি', maxTxt: '৮টি', note: '২য় কক্ষে গোলকাকার 2s-এর সাথে তিন অক্ষ বরাবর ৩টি ডাম্বেল (2p) থাকে।' },
  3: { name: 'n = 3 (M কক্ষ)', subs: ['s', 'p', 'd'], subTxt: '3s, 3p, 3d (৩টি)', orbTxt: '১ + ৩ + ৫ = ৯টি', maxTxt: '১৮টি', note: '৩য় কক্ষে s (গোলক), p (ডাম্বেল) ও d (৪-পাপড়ি) একই জায়গায় সাজানো থাকে।' },
  4: { name: 'n = 4 (N কক্ষ)', subs: ['s', 'p', 'd', 'f'], subTxt: '4s, 4p, 4d, 4f (৪টি)', orbTxt: '১৬টি', maxTxt: '৩২টি', note: '৪র্থ কক্ষ বিশাল—এখানে s, p, d এবং জটিল ৮-পাপড়ির f সব উপস্তরই ধরে।' },
};

const ORB_META = {
  s: { shape: 'গোলকাকার', l: 'l = 0', cap: '১টি রুম · ২টি e⁻', variants: [{ id: 's', lbl: 's গোলক' }], note: 'সব দিকে সমান গোলক। নির্দিষ্ট দিক নেই, তাই অরবিটাল মাত্র ১টি।' },
  p: {
    shape: 'ডাম্বেল আকৃতি',
    l: 'l = 1',
    cap: '৩টি রুম · ৬টি e⁻',
    variants: [{ id: 'all', lbl: 'সব ৩টি' }, { id: 'px', lbl: 'px' }, { id: 'py', lbl: 'py' }, { id: 'pz', lbl: 'pz' }],
    note: 'X, Y, Z অক্ষ বরাবর ৩টি ডাম্বেল ৯০° কোণে বসে। আঙুল দিয়ে ঘুরিয়ে দেখুন।',
  },
  d: {
    shape: '৪-পাপড়ি / ডোনাট',
    l: 'l = 2',
    cap: '৫টি রুম · ১০টি e⁻',
    variants: [{ id: 'dxy', lbl: 'dxy' }, { id: 'dyz', lbl: 'dyz' }, { id: 'dzx', lbl: 'dzx' }, { id: 'dx2y2', lbl: 'dx²-y²' }, { id: 'dz2', lbl: 'dz²' }],
    note: 'প্রথম ৪টি দেখতে ৪-পাপড়ি ফুলের মতো, আর dz² দেখতে ডাম্বেলের কোমরে ডোনাট রিং-এর মতো।',
  },
  f: { shape: '৮-পাপড়ি ফুল', l: 'l = 3', cap: '৭টি রুম · ১৪টি e⁻', variants: [{ id: 'fxyz', lbl: 'fxyz' }], note: 'f-উপস্তরের ৭টি অরবিটাল জটিল ত্রিমাত্রিক ফুলের মতো—৪র্থ কক্ষ থেকে শুরু হয়।' },
};

const ENERGY_META = {
  cmp: { nl: '4s (4) < 3d (5)', pen: '4s-এর বেশি, 3d-এর কম', note: 'নীল 4s রেখাটির বাম দিকে ছোট ঢেউ নিউক্লিয়াসের কাছে ঢুকে পড়ে (অনুপ্রবেশ)। তাই 4s-এর শক্তি 3d-এর চেয়ে কম।' },
  '3s': { nl: 'n+l = 3 + 0 = 3', pen: 'খুব বেশি', note: '৩য় কক্ষে 3s-এর শক্তি সবচেয়ে কম।' },
  '3p': { nl: 'n+l = 3 + 1 = 4', pen: 'মাঝারি', note: '3p পূর্ণ হলে এরপর 3d না ঢুকে কম শক্তির 4s ঢোকে।' },
  '4s': { nl: 'n+l = 4 + 0 = 4', pen: 'বেশি (কাছে ঢোকে)', note: 'গোলক হওয়ায় 4s-এর কিছুটা অংশ নিউক্লিয়াসের কাছে ঢুকে বেশি আকর্ষণ পায়।' },
  '3d': { nl: 'n+l = 3 + 2 = 5', pen: 'খুব কম', note: '3d-এর ৪-পাপড়ি মেঘ নিউক্লিয়াসের কাছে পৌঁছাতে পারে না, তাই শক্তি 4s-এর চেয়ে বেশি।' },
  '4p': { nl: 'n+l = 4 + 1 = 5', pen: 'কম (n=4 বড়)', note: '3d ও 4p দুটিরই n+l=5, কিন্তু 4p-এর n বড় হওয়ায় এটি 3d-এর পরে ভরে।' },
};

function curve4s(u) {
  const r = u * 26;
  const p = 1 - 0.75 * r + 0.125 * r * r - 0.0052 * r * r * r;
  return Math.min(1, r * r * p * p * Math.exp(-r / 2.0) * 0.015);
}
function curve3d(u) {
  const r = u * 26;
  return Math.min(1, Math.pow(r, 6) * Math.exp((-2 * r) / 3.0) * 0.00058);
}
function curve3s(u) {
  const r = u * 26;
  const p = 1 - (2 / 3) * r + (2 / 27) * r * r;
  return Math.min(1, r * r * p * p * Math.exp((-2 * r) / 3.0) * 0.12);
}
function curve3p(u) {
  const r = u * 26;
  const p = r * (1 - r / 6);
  return Math.min(1, r * r * p * p * Math.exp((-2 * r) / 3.0) * 0.019);
}
function curve4p(u) {
  const r = u * 26;
  const p = r * (1 - 0.25 * r + 0.0125 * r * r);
  return Math.min(1, r * r * p * p * Math.exp(-r / 2.0) * 0.0022);
}
const FN_MAP = { '3s': curve3s, '3p': curve3p, '4s': curve4s, '3d': curve3d, '4p': curve4p };

export default function ShellsAndOrbitals3D({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [curShell, setCurShell] = useState(3);
  const [subVisible, setSubVisible] = useState({ s: true, p: true, d: true, f: true });
  const [curOrbType, setCurOrbType] = useState('p');
  const [curVariant, setCurVariant] = useState('all');
  const [curEnergy, setCurEnergy] = useState('cmp');

  const animRef = useRef({ yaw: 0.65, pitch: 0.42, phase: 0, dragging: false, dragX: 0, dragY: 0 });
  const stateRef = useRef({ tab, playing, curShell, subVisible, curOrbType, curVariant, curEnergy, isDark });
  stateRef.current = { tab, playing, curShell, subVisible, curOrbType, curVariant, curEnergy, isDark };

  const handleSelectOrbType = (t) => {
    setCurOrbType(t);
    setCurVariant(ORB_META[t].variants[0].id);
  };

  const resetView = () => {
    animRef.current.yaw = 0.65;
    animRef.current.pitch = 0.42;
    if (tab === 1) {
      setSubVisible({ s: true, p: true, d: true, f: true });
      setCurShell(3);
    } else if (tab === 2) {
      handleSelectOrbType('p');
    } else {
      setCurEnergy('cmp');
    }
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
      s: dark ? '#60a5fa' : '#2563eb',
      p: dark ? '#34d399' : '#059669',
      d: dark ? '#fbbf24' : '#d97706',
      f: dark ? '#a78bfa' : '#7c3aed',
      pos: dark ? '#60a5fa' : '#2563eb',
      neg: dark ? '#fb7185' : '#e11d48',
      ring: dark ? 'rgba(148,163,184,0.24)' : 'rgba(100,116,139,0.28)',
    });

    const project3D = (x, y, z, cx, cy, zoom = 1) => {
      const { yaw, pitch } = animRef.current;
      const cyaw = Math.cos(yaw), syaw = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const X0 = x * zoom, Y0 = -z * zoom, Z0 = y * zoom;
      const x1 = X0 * cyaw - Z0 * syaw;
      const z1 = X0 * syaw + Z0 * cyaw;
      const y2 = Y0 * cp - z1 * sp;
      const z2 = Y0 * sp + z1 * cp;
      const fov = 340;
      const persp = fov / (fov + z2 + 90);
      return { sx: cx + x1 * persp, sy: cy + y2 * persp, depth: z2, scale: persp };
    };

    const drawNucleus = (cx, cy, pal) => {
      const o = project3D(0, 0, 0, cx, cy);
      ctx.fillStyle = pal.light ? '#dc2626' : '#f87171';
      ctx.beginPath();
      ctx.arc(o.sx, o.sy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('+', o.sx, o.sy + 0.5);
    };

    const drawAxes3D = (cx, cy, len, pal, zoom) => {
      const axes = [
        { v: [len, 0, 0], lbl: 'X' }, { v: [-len, 0, 0], lbl: '' },
        { v: [0, len, 0], lbl: 'Y' }, { v: [0, -len, 0], lbl: '' },
        { v: [0, 0, len], lbl: 'Z' }, { v: [0, 0, -len], lbl: '' },
      ];
      const o = project3D(0, 0, 0, cx, cy, zoom);
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1;
      axes.forEach((a) => {
        const p = project3D(a.v[0], a.v[1], a.v[2], cx, cy, zoom);
        ctx.beginPath();
        ctx.moveTo(o.sx, o.sy);
        ctx.lineTo(p.sx, p.sy);
        ctx.stroke();
        if (a.lbl) {
          ctx.fillStyle = pal.muted;
          ctx.font = 'bold 10px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(a.lbl, p.sx + (p.sx - o.sx) * 0.11, p.sy + (p.sy - o.sy) * 0.11);
        }
      });
    };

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
        const cx = w * 0.46;
        const cy = h * 0.49;
        const maxR = Math.min(w * 0.36, h * 0.36);
        const radii = [maxR * 0.3, maxR * 0.54, maxR * 0.77, maxR];
        const labels = compact ? ['K', 'L', 'M', 'N'] : ['K (n=1)', 'L (n=2)', 'M (n=3)', 'N (n=4)'];

        ctx.fillStyle = pal.fg;
        ctx.font = compact ? 'bold 11px sans-serif' : 'bold 12px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`শক্তিস্তর n = ${st.curShell} (আঙুল দিয়ে ঘোরান)`, 10, 9);

        for (let i = 0; i < 4; i++) {
          const r = radii[i];
          const isCur = i + 1 === st.curShell;
          ctx.strokeStyle = isCur ? pal.fg : pal.ring;
          ctx.lineWidth = isCur ? 1.5 : 1;
          ctx.setLineDash(isCur ? [] : [3, 3]);
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = isCur ? pal.fg : pal.muted;
          ctx.font = isCur ? 'bold 10px monospace' : '9px monospace';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(labels[i], cx + r + 4, cy - (i % 2 === 0 ? 10 : -10));
        }

        const R = radii[st.curShell - 1];
        const allowed = SHELL_META[st.curShell].subs;
        const drawList = [];
        const pushCloud = (arr, col, sc) => {
          for (let i = 0; i < arr.length; i++) {
            const pt = arr[i];
            const pr = project3D(pt.x * sc, pt.y * sc, pt.z * sc, cx, cy);
            drawList.push({ sx: pr.sx, sy: pr.sy, depth: pr.depth, col, rad: 2.1 * pr.scale });
          }
        };

        if (allowed.includes('s') && st.subVisible.s) pushCloud(SHELL_CLOUD_S, pal.s, R * 0.96);
        if (allowed.includes('p') && st.subVisible.p) pushCloud(SHELL_CLOUD_P, pal.p, R * 1.04);
        if (allowed.includes('d') && st.subVisible.d) pushCloud(SHELL_CLOUD_D, pal.d, R * 1.07);
        if (allowed.includes('f') && st.subVisible.f) pushCloud(SHELL_CLOUD_F, pal.f, R * 1.1);

        drawList.sort((a, b) => b.depth - a.depth);
        for (let i = 0; i < drawList.length; i++) {
          const d = drawList[i];
          ctx.fillStyle = d.col;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(d.sx, d.sy, d.rad, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        drawNucleus(cx, cy, pal);

        const items = [
          { k: 's', lbl: 's গোলক', col: pal.s },
          { k: 'p', lbl: 'p ডাম্বেল', col: pal.p },
          { k: 'd', lbl: 'd ৪-পাপড়ি', col: pal.d },
          { k: 'f', lbl: 'f ৮-পাপড়ি', col: pal.f },
        ].filter((it) => allowed.includes(it.k));

        const stepX = Math.min(84, (w - 20) / Math.max(1, items.length));
        items.forEach((it, idx) => {
          const lx = 10 + idx * stepX;
          ctx.fillStyle = it.col;
          ctx.globalAlpha = st.subVisible[it.k] ? 1 : 0.25;
          ctx.beginPath();
          ctx.arc(lx + 4, h - 13, 3.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = pal.fg;
          ctx.font = compact ? '10px sans-serif' : '11px sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(it.lbl, lx + 11, h - 13);
          ctx.globalAlpha = 1;
        });
      } else if (st.tab === 2) {
        const cx = w * 0.5;
        const cy = h * 0.51;
        const zoom = Math.min(1, Math.min(w, h) / 270);

        ctx.fillStyle = pal.fg;
        ctx.font = compact ? 'bold 11px sans-serif' : 'bold 12px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('৩ডি ইলেকট্রন মেঘ (আঙুল দিয়ে ঘোরান)', 10, 9);

        drawAxes3D(cx, cy, 98, pal, zoom);

        let pts = [];
        if (st.curOrbType === 'p' && st.curVariant === 'all') {
          pts = [
            ...CLOUDS.px.map((p) => ({ ...p, col: pal.s })),
            ...CLOUDS.py.map((p) => ({ ...p, col: pal.p })),
            ...CLOUDS.pz.map((p) => ({ ...p, col: pal.d })),
          ];
        } else {
          const key = st.curVariant === 'all' ? 's' : st.curVariant;
          const arr = CLOUDS[key] || CLOUDS.s;
          pts = arr.map((p) => ({ ...p, col: key === 's' ? pal.s : p.sign > 0 ? pal.pos : pal.neg }));
        }

        const proj = pts.map((p) => {
          const pr = project3D(p.x, p.y, p.z, cx, cy, zoom);
          return { sx: pr.sx, sy: pr.sy, depth: pr.depth, rad: 2.2 * pr.scale, col: p.col };
        });
        proj.sort((a, b) => b.depth - a.depth);

        for (let i = 0; i < proj.length; i++) {
          const d = proj[i];
          ctx.fillStyle = d.col;
          ctx.globalAlpha = 0.72;
          ctx.beginPath();
          ctx.arc(d.sx, d.sy, d.rad, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        drawNucleus(cx, cy, pal);

        ctx.font = compact ? '10px sans-serif' : '11px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillStyle = pal.muted;
        if (st.curOrbType === 'p' && st.curVariant === 'all') {
          ctx.fillText('নীল = px · সবুজ = py · হলুদ = pz (৯০° কোণে)', 10, h - 7);
        } else if (st.curOrbType === 's') {
          ctx.fillText('গোলকের সব দিকেই ইলেকট্রন ঘনত্ব সমান', 10, h - 7);
        } else {
          ctx.fillText('দুটি রং = তরঙ্গের দুই দশা (+ ও −)', 10, h - 7);
        }
      } else {
        // Tab 3: Responsive layout (stacked on narrow mobile, side-by-side on desktop)
        const colMap = { '3s': pal.s, '3p': pal.p, '4s': pal.s, '3d': pal.d, '4p': pal.p };
        const plotCurve = (fn, col, width, fillAlpha, rx0, ry1, rw, rh) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = width;
          ctx.beginPath();
          for (let i = 0; i <= 110; i++) {
            const u = i / 110;
            const px = rx0 + u * rw;
            const py = ry1 - fn(u) * (rh - 12);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
          if (fillAlpha > 0) {
            ctx.lineTo(rx0 + rw, ry1);
            ctx.lineTo(rx0, ry1);
            ctx.closePath();
            ctx.fillStyle = col;
            ctx.globalAlpha = fillAlpha;
            ctx.fill();
            ctx.globalAlpha = 1;
          }
        };

        if (compact) {
          // Top: Radial Probability Density graph
          const rx0 = 16, rx1 = w - 12, ry0 = 28, ry1 = h - 74;
          const rw = rx1 - rx0, rh = ry1 - ry0;

          ctx.fillStyle = pal.fg;
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText('নিউক্লিয়াস থেকে দূরত্ব বনাম ঘনত্ব', 10, 8);

          ctx.strokeStyle = pal.border;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(rx0, ry0);
          ctx.lineTo(rx0, ry1);
          ctx.lineTo(rx1, ry1);
          ctx.stroke();

          ctx.fillStyle = pal.light ? '#dc2626' : '#f87171';
          ctx.beginPath();
          ctx.arc(rx0, ry1, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = pal.muted;
          ctx.font = '10px sans-serif';
          ctx.fillText('নিউক্লিয়াস (+)', rx0, ry1 + 4);
          ctx.textAlign = 'right';
          ctx.fillText('দূরত্ব (r) →', rx1, ry1 + 4);

          if (st.curEnergy === 'cmp') {
            plotCurve(curve3d, pal.d, 2.2, 0.16, rx0, ry1, rw, rh);
            plotCurve(curve4s, pal.s, 2.4, 0.18, rx0, ry1, rw, rh);
            const pulse = Math.sin(animRef.current.phase * 4) * 2.5;
            const penX = rx0 + 0.11 * rw;
            ctx.strokeStyle = pal.s;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(penX + 14, ry1 - 52 + pulse);
            ctx.lineTo(penX + 2, ry1 - 24);
            ctx.stroke();
            ctx.fillStyle = pal.s;
            ctx.font = 'bold 10px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'bottom';
            ctx.fillText('4s ভেতরে ঢুকে পড়ে!', penX + 6, ry1 - 54 + pulse);
            ctx.textAlign = 'right';
            ctx.fillText('— 4s', rx1 - 4, ry0 + 12);
            ctx.fillStyle = pal.d;
            ctx.fillText('— 3d', rx1 - 4, ry0 + 25);
          } else {
            plotCurve(FN_MAP[st.curEnergy], colMap[st.curEnergy], 2.5, 0.22, rx0, ry1, rw, rh);
            ctx.fillStyle = colMap[st.curEnergy];
            ctx.font = 'bold 11px monospace';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'top';
            ctx.fillText(st.curEnergy, rx1 - 4, ry0 + 4);
          }

          // Bottom: Horizontal energy order bar
          const barY = h - 46;
          ctx.strokeStyle = pal.border;
          ctx.beginPath();
          ctx.moveTo(10, barY - 6);
          ctx.lineTo(w - 10, barY - 6);
          ctx.stroke();

          ctx.fillStyle = pal.muted;
          ctx.font = '10px sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText('শক্তির ক্রম (কম → বেশি):', 10, barY);

          const seq = [
            { id: '3s', lbl: '3s', col: pal.s },
            { id: '3p', lbl: '3p', col: pal.p },
            { id: '4s', lbl: '4s★', col: pal.s },
            { id: '3d', lbl: '3d', col: pal.d },
            { id: '4p', lbl: '4p', col: pal.p },
          ];
          const pillW = (w - 20 - 4 * 12) / 5;
          const py = barY + 15;
          seq.forEach((s, idx) => {
            const px = 10 + idx * (pillW + 12);
            const hi = st.curEnergy === s.id || (st.curEnergy === 'cmp' && (s.id === '4s' || s.id === '3d'));
            ctx.fillStyle = hi ? s.col : 'transparent';
            ctx.strokeStyle = hi ? s.col : pal.border;
            ctx.lineWidth = hi ? 1.6 : 1;
            ctx.beginPath();
            ctx.roundRect(px, py, pillW, 22, 4);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = hi ? '#ffffff' : pal.fg;
            ctx.font = 'bold 10px monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(s.lbl, px + pillW / 2, py + 11);
            if (idx < 4) {
              ctx.fillStyle = pal.muted;
              ctx.fillText('→', px + pillW + 6, py + 11);
            }
          });
        } else {
          // Desktop side-by-side
          const splitX = Math.round(w * 0.43);
          ctx.strokeStyle = pal.border;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(splitX, 12);
          ctx.lineTo(splitX, h - 12);
          ctx.stroke();

          ctx.fillStyle = pal.fg;
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText('শক্তির সিঁড়ি (নিচে কম শক্তি)', 10, 10);

          const rungs = [
            { id: '4p', y: 48, col: pal.p, lbl: '4p (n+l=5)' },
            { id: '3d', y: 82, col: pal.d, lbl: '3d (n+l=5)' },
            { id: '4s', y: 114, col: pal.s, lbl: '4s (n+l=4) ★' },
            { id: '3p', y: 160, col: pal.p, lbl: '3p (n+l=4)' },
            { id: '3s', y: 202, col: pal.s, lbl: '3s (n+l=3)' },
            { id: '2p', y: 242, col: pal.muted, lbl: '2s, 2p' },
            { id: '1s', y: 274, col: pal.muted, lbl: '1s (সর্বনিম্ন)' },
          ];
          rungs.forEach((rg) => {
            const hi = st.curEnergy === rg.id || (st.curEnergy === 'cmp' && (rg.id === '4s' || rg.id === '3d'));
            ctx.strokeStyle = hi ? rg.col : pal.border;
            ctx.lineWidth = hi ? 3 : 1.5;
            ctx.beginPath();
            ctx.moveTo(22, rg.y);
            ctx.lineTo(splitX - 14, rg.y);
            ctx.stroke();
            ctx.fillStyle = hi ? rg.col : pal.muted;
            ctx.font = hi ? 'bold 10px monospace' : '10px monospace';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'bottom';
            ctx.fillText(rg.lbl, 22, rg.y - 3);
          });

          const rx0 = splitX + 16, rx1 = w - 12, ry0 = 38, ry1 = h - 34;
          const rw = rx1 - rx0, rh = ry1 - ry0;
          ctx.fillStyle = pal.fg;
          ctx.font = 'bold 11px sans-serif';
          ctx.textBaseline = 'top';
          ctx.fillText('নিউক্লিয়াস থেকে দূরত্ব বনাম ঘনত্ব', rx0, 10);

          ctx.strokeStyle = pal.border;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(rx0, ry0);
          ctx.lineTo(rx0, ry1);
          ctx.lineTo(rx1, ry1);
          ctx.stroke();

          ctx.fillStyle = pal.light ? '#dc2626' : '#f87171';
          ctx.beginPath();
          ctx.arc(rx0, ry1, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = pal.muted;
          ctx.font = '10px sans-serif';
          ctx.fillText('নিউক্লিয়াস (+)', rx0 - 2, ry1 + 7);
          ctx.textAlign = 'right';
          ctx.fillText('দূরত্ব (r) →', rx1, ry1 + 7);

          if (st.curEnergy === 'cmp') {
            plotCurve(curve3d, pal.d, 2.2, 0.16, rx0, ry1, rw, rh);
            plotCurve(curve4s, pal.s, 2.4, 0.18, rx0, ry1, rw, rh);
            const pulse = Math.sin(animRef.current.phase * 4) * 3;
            const penX = rx0 + 0.11 * rw;
            ctx.strokeStyle = pal.s;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(penX + 18, ry1 - 60 + pulse);
            ctx.lineTo(penX + 3, ry1 - 28);
            ctx.stroke();
            ctx.fillStyle = pal.s;
            ctx.font = 'bold 10px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'bottom';
            ctx.fillText('4s ভেতরে ঢুকে পড়ে!', penX + 6, ry1 - 62 + pulse);
            ctx.textAlign = 'right';
            ctx.fillText('— 4s (গোলক)', rx1 - 4, ry0 + 14);
            ctx.fillStyle = pal.d;
            ctx.fillText('— 3d (৪-পাপড়ি)', rx1 - 4, ry0 + 28);
          } else {
            plotCurve(FN_MAP[st.curEnergy], colMap[st.curEnergy], 2.5, 0.22, rx0, ry1, rw, rh);
            ctx.fillStyle = colMap[st.curEnergy];
            ctx.font = 'bold 12px monospace';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'top';
            ctx.fillText(st.curEnergy, rx1 - 4, ry0 + 4);
          }
        }
      }
    };

    const onDown = (e) => {
      if (stateRef.current.tab === 3) return;
      animRef.current.dragging = true;
      animRef.current.dragX = e.clientX;
      animRef.current.dragY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      if (!animRef.current.dragging) return;
      const dx = e.clientX - animRef.current.dragX;
      const dy = e.clientY - animRef.current.dragY;
      animRef.current.dragX = e.clientX;
      animRef.current.dragY = e.clientY;
      animRef.current.yaw += dx * 0.012;
      animRef.current.pitch = Math.max(-1.2, Math.min(1.2, animRef.current.pitch + dy * 0.012));
    };
    const onUp = () => { animRef.current.dragging = false; };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);

    const loop = (ts) => {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      animRef.current.phase += dt;
      const st = stateRef.current;
      if (st.playing && !animRef.current.dragging && (st.tab === 1 || st.tab === 2)) {
        animRef.current.yaw += dt * 0.55;
      }
      draw();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
    };
  }, []);

  const shMeta = SHELL_META[curShell];
  const oMeta = ORB_META[curOrbType];
  const eMeta = ENERGY_META[curEnergy];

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
          <button type="button" onClick={() => setTab(1)} className={`${btnCls(tab === 1)} shrink-0`}>
            স্তর ও উপস্তর
          </button>
          <button type="button" onClick={() => setTab(2)} className={`${btnCls(tab === 2)} shrink-0`}>
            ৩ডি আকৃতি
          </button>
          <button type="button" onClick={() => setTab(3)} className={`${btnCls(tab === 3)} shrink-0`}>
            4s বনাম 3d
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="min-h-[36px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
          >
            {playing ? '⏸ থামাও' : '▶ ঘোরাও'}
          </button>
          <button
            type="button"
            onClick={resetView}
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
            className="w-full h-[270px] sm:h-[295px] block rounded-xl bg-[var(--card)] border border-[var(--card-border)] cursor-grab active:cursor-grabbing touch-none"
          />
        </div>

        <div className="md:col-span-5 space-y-2.5 text-xs sm:text-sm">
          {tab === 1 && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-4 gap-1.5">
                {[[1, 'n=1'], [2, 'n=2'], [3, 'n=3'], [4, 'n=4']].map(([n, lbl]) => (
                  <button key={n} type="button" onClick={() => setCurShell(n)} className={btnCls(curShell === n)}>
                    {lbl}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-[var(--muted)]">দেখান:</span>
                {['s', 'p', 'd', 'f'].map((k) => {
                  const ok = shMeta.subs.includes(k);
                  return (
                    <button
                      key={k}
                      type="button"
                      disabled={!ok}
                      onClick={() => setSubVisible((prev) => ({ ...prev, [k]: !prev[k] }))}
                      className={`min-h-[34px] min-w-[36px] px-2.5 rounded-lg border font-mono font-semibold text-xs ${
                        !ok
                          ? 'border-[var(--card-border)] opacity-30 cursor-not-allowed'
                          : subVisible[k]
                          ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] cursor-pointer'
                          : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer'
                      }`}
                    >
                      {k}
                    </button>
                  );
                })}
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">উপস্তর</span>
                  <span className="font-mono font-semibold">{shMeta.subTxt}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">অরবিটাল / ইলেকট্রন</span>
                  <span className="font-mono font-semibold">{shMeta.orbTxt} · {shMeta.maxTxt}</span>
                </div>
                <p className="pt-1 text-[var(--muted)] leading-relaxed">{shMeta.note}</p>
              </div>
            </div>
          )}

          {tab === 2 && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-4 gap-1.5">
                {[['s', 's'], ['p', 'p'], ['d', 'd'], ['f', 'f']].map(([k, lbl]) => (
                  <button key={k} type="button" onClick={() => handleSelectOrbType(k)} className={`${btnCls(curOrbType === k)} font-mono`}>
                    {lbl}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {oMeta.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setCurVariant(v.id)}
                    className={`min-h-[34px] px-2.5 rounded-lg border font-mono text-xs cursor-pointer ${
                      curVariant === v.id
                        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                        : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
                    }`}
                  >
                    {v.lbl}
                  </button>
                ))}
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">আকৃতি</span>
                  <span className="font-semibold">{oMeta.shape}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">কোড ও সিট</span>
                  <span className="font-mono font-semibold">{oMeta.l} · {oMeta.cap}</span>
                </div>
                <p className="pt-1 text-[var(--muted)] leading-relaxed">{oMeta.note}</p>
              </div>
            </div>
          )}

          {tab === 3 && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-1.5">
                {[['cmp', '4s বনাম 3d'], ['3s', '3s'], ['3p', '3p'], ['4s', '4s'], ['3d', '3d'], ['4p', '4p']].map(([k, lbl]) => (
                  <button key={k} type="button" onClick={() => setCurEnergy(k)} className={btnCls(curEnergy === k)}>
                    {lbl}
                  </button>
                ))}
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">(n + l) মান</span>
                  <span className="font-mono font-semibold">{eMeta.nl}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">অনুপ্রবেশ</span>
                  <span className="font-semibold">{eMeta.pen}</span>
                </div>
                <p className="pt-1 text-[var(--muted)] leading-relaxed">{eMeta.note}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
