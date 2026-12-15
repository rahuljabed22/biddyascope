"use client";

import React, { useState } from 'react';

const PATTERNS = {
  comb: {
    tab: '১. দহন (+O₂)',
    rule: 'জৈব যৌগ (C, H) + O₂  ⟶  সবসময় CO₂ + H₂O',
    reactants: 'C₃H₈ + 5 O₂',
    products: '3 CO₂ + 4 H₂O',
    logic: 'কার্বন পুড়ে CO₂ আর হাইড্রোজেন পুড়ে পানি (H₂O) তৈরি করে।',
  },
  neut: {
    tab: '২. এসিড + ক্ষার',
    rule: 'এসিড (H⁺X⁻) + ক্ষার (M⁺OH⁻)  ⟶  লবণ (M⁺X⁻) + পানি (H₂O)',
    reactants: 'H⁺Cl⁻ + Na⁺OH⁻',
    products: 'Na⁺Cl⁻ + H₂O',
    logic: 'পার্টনার বদল: Na⁺ চলে যায় Cl⁻-এর সাথে, আর H⁺ ও OH⁻ মিলে পানি (H₂O) বানায়।',
  },
  carb: {
    tab: '৩. কার্বনেট + এসিড',
    rule: 'ধাতব কার্বনেট + এসিড  ⟶  লবণ + H₂O + CO₂↑',
    reactants: 'Ca²⁺CO₃²⁻ + 2 H⁺Cl⁻',
    products: 'CaCl₂ + H₂O + CO₂↑',
    logic: 'পার্টনার বদলে প্রথমে H₂CO₃ (কার্বনিক এসিড) তৈরি হয়, যা অস্থায়ী হওয়ায় সাথে সাথে ভেঙে H₂O + CO₂ গ্যাস দেয়!',
  },
  sulf: {
    tab: '৪. সালফাইড + এসিড',
    rule: 'ধাতব সালফাইড (S²⁻) + এসিড  ⟶  লবণ + H₂S↑ (পচা ডিমের গন্ধ)',
    reactants: 'Na₂⁺S²⁻ + 2 H⁺Cl⁻',
    products: '2 NaCl + H₂S↑',
    logic: 'পার্টনার বদল: Na⁺ ও Cl⁻ মিলে NaCl, আর H⁺ (যোজনী ১) ও S²⁻ (যোজনী ২) ক্রস-বিনিময়ে H₂S গ্যাস তৈরি করে!',
  },
  metal: {
    tab: '৫. সক্রিয় ধাতু + এসিড',
    rule: 'সক্রিয় ধাতু (Zn, Mg, Fe) + লঘু এসিড  ⟶  লবণ + H₂↑',
    reactants: 'Zn + 2 HCl',
    products: 'ZnCl₂ + H₂↑',
    logic: 'সক্রিয় ধাতু এসিডের H⁺-কে সরিয়ে নিজে জায়গা নেয়, ফলে হাইড্রোজেন গ্যাস (H₂) বেরিয়ে আসে। (Cu/Ag/Au নিষ্ক্রিয় বলে বিক্রিয়া করে না!)',
  },
  heat: {
    tab: '৬. তাপীয় বিয়োজন (Δ)',
    rule: 'ধাতব কার্বনেট ⟶ ধাতব অক্সাইড + CO₂↑  |  2 KClO₃ ⟶ 2 KCl + 3 O₂↑',
    reactants: 'CaCO₃  ──(তাপ Δ)──▶',
    products: 'CaO + CO₂↑',
    logic: 'তাপ দিলে বড় যৌগ ভেঙে স্থায়ী অক্সাইড/লবণ ও গ্যাস (CO₂ বা O₂) মুক্ত করে। বাইকার্বনেটে (যেমন Ca(HCO₃)₂) সাথে পানিও বের হয়!',
  },
};

export default function ReactionProductPredictor() {
  const [cur, setCur] = useState('carb');
  const p = PATTERNS[cur];

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 select-none">
      <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-[var(--card-border)]">
        {Object.entries(PATTERNS).map(([k, v]) => (
          <button
            key={k}
            type="button"
            onClick={() => setCur(k)}
            className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
              cur === k
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] font-semibold'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            {v.tab}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-2.5 text-xs sm:text-sm">
        <div className="font-bold text-[var(--primary)]">{p.rule}</div>

        <div className="grid grid-cols-1 sm:grid-cols-11 gap-2 items-center text-center font-mono">
          <div className="sm:col-span-5 rounded-lg border border-[var(--card-border)] bg-[var(--surface)] p-2.5 font-bold text-[#3b82f6]">
            {p.reactants}
          </div>
          <div className="sm:col-span-1 font-bold text-[var(--muted)]">⟶</div>
          <div className="sm:col-span-5 rounded-lg border border-[#10b981] bg-[var(--surface)] p-2.5 font-bold text-[#10b981]">
            {p.products}
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed pt-1">{p.logic}</p>
      </div>
    </div>
  );
}
