"use client";

import React, { useState } from 'react';

const ISO_DATA = {
  isotope: {
    tab: 'আইসোটোপ (p সমান)',
    match: 'p',
    desc: 'মনে রাখার ট্রিক: আইসোটো-প → প্রোটন (p) সংখ্যা সমান, কিন্তু নিউট্রন (n) ও ভরসংখ্যা (A) ভিন্ন। এরা একই মৌলের পরমাণু।',
    items: [
      { sym: 'H', A: 1, Z: 1, q: '', name: 'প্রোটিয়াম', p: 1, n: 0, e: 1 },
      { sym: 'H', A: 2, Z: 1, q: '', name: 'ডিউটেরিয়াম', p: 1, n: 1, e: 1 },
      { sym: 'H', A: 3, Z: 1, q: '', name: 'ট্রিটিয়াম', p: 1, n: 2, e: 1 },
    ],
  },
  isobar: {
    tab: 'আইসোবার (A সমান)',
    match: 'A',
    desc: 'মনে রাখার ট্রিক: আইসো-বার → ভরসংখ্যা (A = p + n) সমান, কিন্তু প্রোটন (p) ভিন্ন। এরা ভিন্ন মৌলের পরমাণু।',
    items: [
      { sym: 'Ar', A: 40, Z: 18, q: '', name: 'আর্গন-৪০', p: 18, n: 22, e: 18 },
      { sym: 'K', A: 40, Z: 19, q: '', name: 'পটাশিয়াম-৪০', p: 19, n: 21, e: 19 },
      { sym: 'Ca', A: 40, Z: 20, q: '', name: 'ক্যালসিয়াম-৪০', p: 20, n: 20, e: 20 },
    ],
  },
  isotone: {
    tab: 'আইসোটোন (n সমান)',
    match: 'n',
    desc: 'মনে রাখার ট্রিক: আইসোটো-ন → নিউট্রন সংখ্যা (n = A − Z) সমান, কিন্তু প্রোটন (p) ও ভরসংখ্যা (A) ভিন্ন।',
    items: [
      { sym: 'Si', A: 30, Z: 14, q: '', name: 'সিলিকন-৩০', p: 14, n: 16, e: 14 },
      { sym: 'P', A: 31, Z: 15, q: '', name: 'ফসফরাস-৩১', p: 15, n: 16, e: 15 },
      { sym: 'S', A: 32, Z: 16, q: '', name: 'সালফার-৩২', p: 16, n: 16, e: 16 },
    ],
  },
  isoelectronic: {
    tab: 'আইসোইলেকট্রনিক (e⁻ সমান)',
    match: 'e',
    desc: 'আইসোইলেকট্রনিক: ভিন্ন পরমাণু বা আয়ন হলেও এদের সবার মোট ইলেকট্রন সংখ্যা (e⁻) হুবহু সমান!',
    items: [
      { sym: 'O', A: 16, Z: 8, q: '2−', name: 'অক্সাইড আয়ন', p: 8, n: 8, e: 10 },
      { sym: 'Ne', A: 20, Z: 10, q: '', name: 'নিয়ন পরমাণু', p: 10, n: 10, e: 10 },
      { sym: 'Na', A: 23, Z: 11, q: '+', name: 'সোডিয়াম আয়ন', p: 11, n: 12, e: 10 },
    ],
  },
  isodiapher: {
    tab: 'আইসোডায়াফার (n−p সমান)',
    match: 'diff',
    desc: 'আইসোডায়াফার: ভিন্ন মৌল হলেও নিউট্রন ও প্রোটন সংখ্যার পার্থক্য (n − p) সবার ক্ষেত্রেই সমান!',
    items: [
      { sym: 'U', A: 238, Z: 92, q: '', name: 'ইউরেনিয়াম-২৩৮', p: 92, n: 146, e: 92 },
      { sym: 'Th', A: 234, Z: 90, q: '', name: 'থোরিয়াম-২৩৪', p: 90, n: 144, e: 90 },
      { sym: 'Ra', A: 230, Z: 88, q: '', name: 'রেডিয়াম-২৩০', p: 88, n: 142, e: 88 },
    ],
  },
};

export default function IsoFamilySim() {
  const [active, setActive] = useState('isotope');
  const cfg = ISO_DATA[active];

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex items-center gap-1.5 pb-2.5 border-b border-[var(--card-border)] overflow-x-auto whitespace-nowrap no-scrollbar">
        {Object.keys(ISO_DATA).map((key) => {
          const isAct = active === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border cursor-pointer transition-colors shrink-0 ${
                isAct
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)] hover:border-[var(--primary)]'
              }`}
            >
              {ISO_DATA[key].tab}
            </button>
          );
        })}
      </div>

      <div className="px-3 py-2 rounded-xl bg-[var(--card)] border border-[var(--card-border)] text-xs sm:text-sm text-[var(--fg)]">
        {cfg.desc}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {cfg.items.map((it) => {
          const diff = it.n - it.p;
          const rows = [
            ['প্রোটন (p)', it.p, cfg.match === 'p'],
            ['নিউট্রন (n)', it.n, cfg.match === 'n'],
            ['ভরসংখ্যা (A)', it.A, cfg.match === 'A'],
            ['ইলেকট্রন (e⁻)', it.e, cfg.match === 'e'],
          ];
          if (cfg.match === 'diff') rows.push(['পার্থক্য (n − p)', diff, true]);

          return (
            <div
              key={it.name}
              className="p-3 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-2"
            >
              <div className="flex items-center justify-between border-b border-[var(--card-border)] pb-2">
                <div className="flex items-center gap-0.5 font-mono">
                  <div className="flex flex-col text-right leading-none text-xs text-[var(--muted)]">
                    <span>{it.A}</span>
                    <span>{it.Z}</span>
                  </div>
                  <span className="text-xl font-extrabold text-[var(--fg)]">{it.sym}</span>
                  <span className="self-start text-xs font-bold text-[var(--primary)]">{it.q}</span>
                </div>
                <span className="text-xs text-[var(--muted)] font-medium">{it.name}</span>
              </div>
              <div className="space-y-1 text-xs">
                {rows.map(([label, val, hit]) => (
                  <div
                    key={label}
                    className={`flex justify-between px-2 py-1 rounded ${
                      hit ? 'font-bold' : 'text-[var(--muted)]'
                    }`}
                    style={
                      hit
                        ? {
                            backgroundColor: 'color-mix(in srgb, var(--primary) 16%, transparent)',
                            color: 'var(--primary)',
                          }
                        : undefined
                    }
                  >
                    <span>{label}</span>
                    <span className="font-mono">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
