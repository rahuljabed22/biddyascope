"use client";

import React, { useState } from 'react';

const ISOS = {
  C14: { sym: 'C', p: 6, n: 8, A: 14, label: '¹⁴C (6p + 8n)' },
  C12: { sym: 'C', p: 6, n: 6, A: 12, label: '¹²C (6p + 6n)' },
  Na23: { sym: 'Na', p: 11, n: 12, A: 23, label: '²³Na (11p + 12n)' },
};

function fmtSci(v) {
  if (v === 0) return '0';
  const e = Math.floor(Math.log10(v));
  return `${(v / Math.pow(10, e)).toFixed(3)} × 10^(${e})`;
}

export default function MoleAmuMatchingSim() {
  const [isoKey, setIsoKey] = useState('C14');
  const [mg, setMg] = useState(7);
  const iso = ISOS[isoKey];

  const grams = mg * 1e-3;
  const atoms = (grams / iso.A) * 6.023e23;
  const neutrons = atoms * iso.n;
  const pMass = ((mg * iso.p) / iso.A).toFixed(2).replace(/\.00$/, '');
  const nMass = ((mg * iso.n) / iso.A).toFixed(2).replace(/\.00$/, '');
  const pPct = (iso.p / iso.A) * 100;
  const nPct = (iso.n / iso.A) * 100;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex flex-wrap gap-1.5">
          {Object.keys(ISOS).map((k) => {
            const act = k === isoKey;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setIsoKey(k)}
                className={`min-h-[38px] px-2.5 rounded-lg font-mono text-xs font-bold border cursor-pointer transition-colors ${
                  act
                    ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                    : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)] hover:border-[var(--primary)]'
                }`}
              >
                {ISOS[k].label}
              </button>
            );
          })}
        </div>
        <label className="flex items-center gap-2 min-w-[175px]">
          <span className="text-[var(--muted)] shrink-0">নমুনার ভর:</span>
          <input
            type="range"
            min="1"
            max="28"
            step="1"
            value={mg}
            onChange={(ev) => setMg(+ev.target.value)}
            className="w-24"
          />
          <span className="font-mono font-bold text-[var(--primary)] w-12 text-right">{mg} mg</span>
        </label>
      </div>

      {/* 1 Atom -> 1 Mole Bridge */}
      <div className="grid grid-cols-1 sm:grid-cols-11 gap-2 items-center text-center">
        <div className="sm:col-span-4 p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-1">
          <div className="text-[11px] text-[var(--muted)]">মাত্র ১টি পরমাণু</div>
          <div className="font-mono font-extrabold text-base text-[var(--fg)]">{iso.A} amu</div>
          <div className="font-mono text-[11px] text-[var(--muted)]">
            {fmtSci(iso.A * 1.6605e-24)} g
          </div>
        </div>

        <div className="sm:col-span-3 flex flex-col items-center justify-center py-0.5">
          <span
            className="px-2 py-0.5 rounded-md font-mono text-xs font-bold"
            style={{
              color: 'var(--primary)',
              backgroundColor: 'color-mix(in srgb, var(--primary) 14%, transparent)',
            }}
          >
            × 6.023 × 10²³ টি
          </span>
          <span className="text-xs text-[var(--muted)] mt-0.5">১ মোল (বিশাল ডজন)</span>
        </div>

        <div className="sm:col-span-4 p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-1">
          <div className="text-[11px] text-[var(--muted)]">১ মোল (অসংখ্য পরমাণু)</div>
          <div className="font-mono font-extrabold text-base text-[var(--warning)]">{iso.A} গ্রাম (g)</div>
          <div className="text-[11px] text-[var(--muted)]">Nₐ × 1 amu = 1 g</div>
        </div>
      </div>

      {/* Nucleon Blocks */}
      <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
          <span className="font-semibold text-[var(--fg)]">১টি পরমাণুর প্রতিটি কণা ≈ 1 amu</span>
          <span className="font-mono font-bold text-[var(--primary)]">
            {iso.p}p + {iso.n}n = {iso.A} amu
          </span>
        </div>
        <div className="flex flex-wrap gap-1">
          {Array.from({ length: iso.p }).map((_, i) => (
            <span
              key={`p-${i}`}
              className="w-6 h-6 rounded flex items-center justify-center font-mono text-xs font-bold text-white"
              style={{ backgroundColor: 'var(--danger)' }}
            >
              p
            </span>
          ))}
          {Array.from({ length: iso.n }).map((_, i) => (
            <span
              key={`n-${i}`}
              className="w-6 h-6 rounded flex items-center justify-center font-mono text-xs font-bold text-white"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              n
            </span>
          ))}
        </div>
      </div>

      {/* Mass Match Bar & Unitary Calculation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-1 text-xs">
          <div className="font-semibold text-[var(--fg)]">ঐকিক নিয়মে {mg} mg নমুনা:</div>
          <div className="font-mono text-[var(--muted)]">
            মোট পরমাণু = <strong className="text-[var(--fg)]">{fmtSci(atoms)}টি</strong>
          </div>
          <div className="font-mono text-[var(--muted)]">
            মোট নিউট্রন = <strong className="text-[var(--primary)]">{fmtSci(neutrons)}টি</strong>
          </div>
          <div className="font-mono text-[var(--success)] pt-1 border-t border-[var(--card-border)]">
            নিউট্রনের ভর = {mg} × ({iso.n}/{iso.A}) = {nMass} mg
          </div>
        </div>

        <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-2 text-xs">
          <div className="flex justify-between font-semibold">
            <span>মোট ভরের ভাগ:</span>
            <span className="font-mono text-[var(--success)]">
              {pMass} + {nMass} = {mg} mg ✓
            </span>
          </div>
          <div className="w-full h-7 rounded-lg overflow-hidden flex font-mono font-bold text-white text-xs">
            <div
              className="flex items-center justify-center transition-all"
              style={{ width: `${pPct}%`, backgroundColor: 'var(--danger)' }}
            >
              p: {pMass}
            </div>
            <div
              className="flex items-center justify-center transition-all"
              style={{ width: `${nPct}%`, backgroundColor: 'var(--primary)' }}
            >
              n: {nMass}
            </div>
          </div>
          <div className="text-[11px] text-[var(--muted)]">
            প্রোটন ({iso.p}/{iso.A}) + নিউট্রন ({iso.n}/{iso.A}) = পুরো নমুনার ভর!
          </div>
        </div>
      </div>
    </div>
  );
}
