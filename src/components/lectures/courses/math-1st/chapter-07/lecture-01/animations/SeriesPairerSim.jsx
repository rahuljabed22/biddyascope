"use client";

import React, { useEffect, useRef, useState } from 'react';

const SERIES = [
  {
    id: 'cos2_pi7',
    btn: 'cos²(π/7) ধারা',
    rule: 'বেস কোণ π/7 ধরে ৯০°-এর বিজোড় গুণিতকে ভাঙলে cos² → sin² হয়ে জোড়া = ১!',
    desc: '5π/14 = π/2 − π/7 ⇒ sin²(π/7)। আর 8π/7 = π + π/7 ⇒ cos²(π/7), 9π/14 = π/2 + π/7 ⇒ sin²(π/7)। বর্গ থাকায় মাইনাসের ভয় নেই।',
    ans: '1 + 1 = 2',
    items: [
      { lbl: 'cos²(π/7)', deg: '25.7°', simp: 'cos²α' },
      { lbl: 'cos²(5π/14)', deg: '90°−25.7°', simp: 'sin²α' },
      { lbl: 'cos²(8π/7)', deg: '180°+25.7°', simp: 'cos²α' },
      { lbl: 'cos²(9π/14)', deg: '90°+25.7°', simp: 'sin²α' },
    ],
    pairs: [
      { a: 0, b: 1, tag: 'cos²+sin² = 1', col: 'blue' },
      { a: 2, b: 3, tag: 'cos²+sin² = 1', col: 'green' },
    ],
    solo: null,
  },
  {
    id: 'sin2_15_75',
    btn: 'sin²15°+…+sin²75°',
    rule: 'সমান্তর ধারায় প্রথম + শেষ = 90° ⇒ প্রতিটি জোড়া = 1, মাঝে একা 45°!',
    desc: 'মোট পদ N = (75−15)/5 + 1 = 13টি। প্রথম ৬টি ও শেষ ৬টি মিলে ৬টি জোড়া (= 6), আর মাঝের পদ sin²45° = 1/2। শর্টকাট: N/2 = 13/2।',
    ans: '6 + ½ = 13/2',
    items: [
      { lbl: 'sin²15°', deg: '15°', simp: 'sin²15°' },
      { lbl: 'sin²20°', deg: '20°', simp: 'sin²20°' },
      { lbl: '৪ পদ', deg: '25°..40°', simp: '৪টি পদ' },
      { lbl: 'sin²45°', deg: '45° (একা)', simp: '= 1/2' },
      { lbl: '৪ পদ', deg: '50°..65°', simp: '৪টি পদ' },
      { lbl: 'sin²70°', deg: '90°−20°', simp: 'cos²20°' },
      { lbl: 'sin²75°', deg: '90°−15°', simp: 'cos²15°' },
    ],
    pairs: [
      { a: 0, b: 6, tag: '15°+75° ⇒ 1', col: 'blue' },
      { a: 1, b: 5, tag: '20°+70° ⇒ 1', col: 'green' },
      { a: 2, b: 4, tag: '৪ জোড়া ⇒ 4', col: 'amber' },
    ],
    solo: 3,
  },
  {
    id: 'tan_pi12',
    btn: 'tan(π/12) গুণফল',
    rule: 'গুণফলে ৯০°-এর জোড়া = 1, সাথে ২য় চতুর্ভাগে কয়টি মাইনাস তা গুনে নাও!',
    desc: '15° ও 75° (১ম ঘর) মিলে tan·cot = +1। আর 105° ও 165° (দুটিই ২য় ঘর) ⇒ (−cot15°)(−tan15°) = +1। দুটি মাইনাস মিলে প্লাস!',
    ans: '(+1)×(+1) = 1',
    items: [
      { lbl: 'tan(π/12)', deg: '15° (+)', simp: '+tan15°' },
      { lbl: 'tan(5π/12)', deg: '75° (+)', simp: '+cot15°' },
      { lbl: 'tan(7π/12)', deg: '105° (−)', simp: '−cot15°' },
      { lbl: 'tan(11π/12)', deg: '165° (−)', simp: '−tan15°' },
    ],
    pairs: [
      { a: 0, b: 1, tag: 'tan·cot = +1', col: 'blue' },
      { a: 2, b: 3, tag: '(−)(−) = +1', col: 'green' },
    ],
    solo: null,
  },
  {
    id: 'sec2_17',
    btn: 'sec²(14π/17) মিশ্র',
    rule: 'cot²-কে ৯০°-এর বিজোড়ে ভাঙলে tan² হয়, তারপর (sec² − tan² = 1) জোড়া বাঁধো!',
    desc: '14π/17 = π − 3π/17, 39π/17 = 2π + 5π/17, 41π/34 = 3π/2 − 5π/17 (+tan²5π/17), 23π/34 = π/2 + 3π/17 (−tan²3π/17)।',
    ans: '1 − 1 = 0',
    items: [
      { lbl: '+sec²14π/17', deg: '180°−31.8°', simp: '+sec²3π/17' },
      { lbl: '−sec²39π/17', deg: '360°+52.9°', simp: '−sec²5π/17' },
      { lbl: '+cot²41π/34', deg: '270°−52.9°', simp: '+tan²5π/17' },
      { lbl: '−cot²23π/34', deg: '90°+31.8°', simp: '−tan²3π/17' },
    ],
    pairs: [
      { a: 0, b: 3, tag: 'sec²−tan² = +1', col: 'blue' },
      { a: 1, b: 2, tag: '−(sec²−tan²) = −1', col: 'red' },
    ],
    solo: null,
  },
];

export default function SeriesPairerSim({ isDark }) {
  const [curId, setCurId] = useState('cos2_pi7');
  const [showDeg, setShowDeg] = useState(false);
  const canvasRef = useRef(null);

  const cur = SERIES.find((s) => s.id === curId) || SERIES[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const W = Math.max(300, rect.width);
      const H = 190;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const fg = isDark ? '#f8fafc' : '#0f172a';
      const muted = isDark ? '#94a3b8' : '#64748b';
      const card = isDark ? '#1e293b' : '#f8fafc';
      const border = isDark ? '#334155' : '#cbd5e1';
      const palette = {
        blue: isDark ? '#60a5fa' : '#2563eb',
        green: isDark ? '#34d399' : '#059669',
        amber: isDark ? '#fbbf24' : '#d97706',
        red: isDark ? '#f87171' : '#dc2626',
      };

      const n = cur.items.length;
      const padX = 8;
      const gap = n > 5 ? 5 : 8;
      const boxW = Math.floor((W - padX * 2 - gap * (n - 1)) / n);
      const boxH = 54;
      const boxY = H - boxH - 14;
      const centers = cur.items.map((_, i) => padX + i * (boxW + gap) + boxW / 2);

      // Pairing arcs
      cur.pairs.forEach((p, idx) => {
        const x1 = centers[p.a];
        const x2 = centers[p.b];
        const mid = (x1 + x2) / 2;
        const span = Math.abs(x2 - x1);
        const arcH = Math.min(boxY - 22, 26 + span * 0.22 + idx * 14);
        const col = palette[p.col] || palette.blue;

        ctx.strokeStyle = col;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(x1, boxY - 4);
        ctx.quadraticCurveTo(mid, boxY - arcH * 1.7, x2, boxY - 4);
        ctx.stroke();

        const apexY = Math.max(12, boxY - arcH * 0.88 - 5);
        ctx.font = 'bold 11px "Noto Sans Bengali", sans-serif';
        const tw = ctx.measureText(p.tag).width + 12;
        const rx = Math.max(4, Math.min(mid - tw / 2, W - tw - 4));

        ctx.fillStyle = card;
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(rx, apexY - 10, tw, 20, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = col;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.tag, rx + tw / 2, apexY);
      });

      // Term boxes
      cur.items.forEach((item, i) => {
        const x = padX + i * (boxW + gap);
        const isSolo = cur.solo === i;
        ctx.fillStyle = card;
        ctx.strokeStyle = isSolo ? palette.amber : border;
        ctx.lineWidth = isSolo ? 2 : 1.2;
        ctx.beginPath();
        ctx.roundRect(x, boxY, boxW, boxH, 8);
        ctx.fill();
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = fg;
        ctx.font = `bold ${n > 5 ? 10.5 : 11.5}px monospace`;
        ctx.fillText(showDeg ? item.deg : item.lbl, x + boxW / 2, boxY + 18, boxW - 6);

        ctx.fillStyle = isSolo ? palette.amber : muted;
        ctx.font = `${n > 5 ? 10 : 11}px monospace`;
        ctx.fillText(item.simp, x + boxW / 2, boxY + 38, boxW - 6);
      });
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [cur, showDeg, isDark]);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="text-sm font-bold text-[var(--fg)]">জোড়া-বাঁধা এক্স-রে ভিজ্যুয়ালাইজার</div>
        <button
          type="button"
          onClick={() => setShowDeg((v) => !v)}
          className={`min-h-[38px] px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
            showDeg
              ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
              : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
          }`}
        >
          {showDeg ? 'রেডিয়ানে ফেরত যাও' : 'ডিগ্রি এক্স-রে দেখো'}
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {SERIES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setCurId(s.id)}
            className={`min-h-[38px] px-2.5 rounded-lg border text-xs font-medium cursor-pointer ${
              s.id === cur.id
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            {s.btn}
          </button>
        ))}
      </div>

      <div className="w-full overflow-x-auto">
        <canvas ref={canvasRef} className="w-full min-w-[300px] h-[190px] block" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 text-xs">
        <div className="sm:col-span-8 p-3 rounded-xl bg-[var(--card)] border border-[var(--card-border)] space-y-1">
          <div className="font-bold text-[var(--fg)]">{cur.rule}</div>
          <div className="text-[var(--muted)] leading-relaxed">{cur.desc}</div>
        </div>
        <div className="sm:col-span-4 p-3 rounded-xl bg-[var(--card)] border border-[var(--card-border)] flex flex-col items-center justify-center text-center">
          <span className="text-[var(--muted)]">চূড়ান্ত মান</span>
          <span className="font-mono font-bold text-base text-[var(--success)] mt-0.5">{cur.ans}</span>
        </div>
      </div>
    </div>
  );
}
