"use client";

import React, { useState } from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import ProblemApparatusSVG from './animations/ProblemApparatusSVG.jsx';

function ProblemEntry({ num, tag, question, diagram, children, hideAll }) {
  const [revealed, setRevealed] = useState(false);
  const showSol = !hideAll || revealed;

  return (
    <div className="py-5 space-y-2.5">
      <div className="text-[15px] sm:text-base font-bold text-[var(--fg)] leading-snug">
        <span className="text-[var(--primary)] mr-1.5">সমস্যা {num}।</span>
        {tag && <span className="text-xs font-semibold text-[var(--muted)] mr-1.5">[{tag}]</span>}
        {question}
      </div>

      {diagram}

      {hideAll && (
        <div>
          <button
            type="button"
            onClick={() => setRevealed((r) => !r)}
            className="min-h-[38px] px-3.5 rounded-lg text-xs font-semibold border border-[var(--card-border)] bg-[var(--surface)] text-[var(--primary)] cursor-pointer"
          >
            {revealed ? 'সমাধান লুকাও' : 'সমাধান দেখাও'}
          </button>
        </div>
      )}

      {showSol && (
        <div className="pl-3.5 border-l-2 border-[var(--primary)]/40 space-y-2 text-sm sm:text-[15px] leading-relaxed text-[var(--fg)]">
          {children}
        </div>
      )}
    </div>
  );
}

export default function GrahamPracticeSection() {
  const [practiceMode, setPracticeMode] = useState(false);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
        <p className="text-sm text-[var(--muted)] m-0">
          গ্রাহামের ব্যাপন-অনুব্যাপন ও ডাল্টন-সম্মিলিত সব গুরুত্বপূর্ণ গাণিতিক সমস্যা — প্রতিটির নিজস্ব বাস্তব চিত্র ও পূর্ণাঙ্গ সমাধানসহ।
        </p>
        <button
          type="button"
          onClick={() => setPracticeMode((p) => !p)}
          className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold border cursor-pointer transition ${
            practiceMode
              ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
              : 'bg-[var(--surface)] text-[var(--fg)] border-[var(--card-border)]'
          }`}
        >
          {practiceMode ? 'প্র্যাকটিস মোড চালু (সব দেখাও)' : 'প্র্যাকটিস মোড (সমাধান লুকাও)'}
        </button>
      </div>

      <div className="divide-y divide-[var(--card-border)]">
        {/* ১৮ */}
        <ProblemEntry
          num="১৮"
          tag="স্টপকক + ব্যাপন তুলনা"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="25^\circ\text{C}" />-এ স্টপককযুক্ত দুই প্রকোষ্ঠের বাঁ পাশে <MathInline tex="300\text{ mL}" /> আয়তনে{' '}
              <MathInline tex="750\text{ mm(Hg)}" /> চাপে <MathInline tex="0.5\text{ g A}" /> এবং ডান পাশে{' '}
              <MathInline tex="400\text{ mL}" /> আয়তনে <MathInline tex="770\text{ mm(Hg)}" /> চাপে{' '}
              <MathInline tex="0.6\text{ g B}" /> গ্যাস আছে। (ক) স্টপকক খুলে দিলে মোট চাপ কত? (খ) একই তাপমাত্রা ও চাপে কোনটির ব্যাপন হার বেশি?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="stopcock-bulbs"
              data={{
                left: { title: 'A গ্যাস', lines: ['0.5 g, 300 mL', '750 mm(Hg)'], foot: 'M(A) = 41.27' },
                right: { title: 'B গ্যাস', lines: ['0.6 g, 400 mL', '770 mm(Hg)'], foot: 'M(B) = 36.18' },
                centerTop: 'স্টপকক',
                centerBottom: '25°C (298 K)',
                panelTitle: 'উভয় অংশের ফলাফল:',
                accent: '#059669',
                panelLines: [
                  { text: '(ক) V = 300 + 400 = 700 mL' },
                  { text: 'Pₘ = 761.43 mm(Hg)', bold: true, color: '#4f46e5' },
                  { text: '(খ) r(A) : r(B) = 0.936 : 1' },
                  { text: 'B হালকা → B দ্রুততর!', bold: true, color: '#059669' },
                ],
              }}
            />
          }
        >
          <p><strong>(ক) মোট চাপ (<MathInline tex="V = 300 + 400 = 700\text{ mL}" />):</strong></p>
          <MathBlock tex="P_m = \frac{(750 \times 300) + (770 \times 400)}{700} = \frac{225000 + 308000}{700} = 761.43\text{ mm(Hg)}" />
          <p><strong>(খ) আণবিক ভর (<MathInline tex="T = 298\text{ K}, R = 0.082" />) ও ব্যাপন হার:</strong></p>
          <MathBlock tex="M_A = \frac{0.5 \times 0.082 \times 298}{(750/760) \times 0.3} = 41.27, \qquad M_B = \frac{0.6 \times 0.082 \times 298}{(770/760) \times 0.4} = 36.18" />
          <MathBlock tex="\frac{r_A}{r_B} = \sqrt{\frac{36.18}{41.27}} = 0.936 \implies r_B > r_A" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: (ক) <MathInline tex="761.43\text{ mm(Hg)}" />; (খ) <strong>B গ্যাসের ব্যাপন হার বেশি</strong>।</span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ১৯ */}
        <ProblemEntry
          num="১৯"
          tag="১ লিটার ফ্লাস্ক + সমচাপ ও ভিন্নচাপ ব্যাপন"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="30^\circ\text{C}" />-এ <MathInline tex="1.0\text{ atm}" /> চাপে <MathInline tex="300\text{ mL}" /> পাত্রে{' '}
              <MathInline tex="0.39\text{ g A}" /> এবং <MathInline tex="1.5\text{ atm}" /> চাপে <MathInline tex="500\text{ mL}" /> পাত্রে{' '}
              <MathInline tex="0.85\text{ g B}" /> গ্যাস আছে। (ক) <MathInline tex="1\text{ L}" /> পাত্রে রাখলে মোট চাপ কত? (খ) কোনটির ব্যাপন হার বেশি?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="evacuated-manifold"
              data={{
                sources: [
                  { title: 'A গ্যাস (30°C)', line1: '1.0 atm, 300 mL', line2: '0.39 g → M(A) = 32.34', color: '#0284c7' },
                  { title: 'B গ্যাস (30°C)', line1: '1.5 atm, 500 mL', line2: '0.85 g → M(B) = 28.19', color: '#059669' },
                ],
                targetVol: 'V = 1000 mL',
                targetNote: '1 L পাত্র',
                results: [
                  { text: '(ক) Pₘ = 1.05 atm', bold: true, color: '#4f46e5' },
                  { text: '(খ) সমচাপে: 0.934 : 1', color: '#059669' },
                  { text: 'ভিন্ন চাপে: 0.623 : 1', color: '#0284c7' },
                  { text: 'উভয় ক্ষেত্রেই B দ্রুত!', bold: true, color: '#059669' },
                ],
              }}
            />
          }
        >
          <p><strong>(ক) <MathInline tex="1\text{ L} = 1000\text{ mL}" /> পাত্রে মোট চাপ:</strong></p>
          <MathBlock tex="P_m = \frac{(1.0 \times 300) + (1.5 \times 500)}{1000} = \frac{1050}{1000} = 1.05\text{ atm}" />
          <p><strong>(খ) আণবিক ভর (<MathInline tex="T = 303\text{ K}, R = 0.0821" />) ও ব্যাপন হার:</strong></p>
          <MathBlock tex="M_A = \frac{0.39 \times 0.0821 \times 303}{1.0 \times 0.3} = 32.34, \qquad M_B = \frac{0.85 \times 0.0821 \times 303}{1.5 \times 0.5} = 28.19" />
          <MathBlock tex="\text{সমচাপে: } \frac{r_A}{r_B} = \sqrt{\frac{28.19}{32.34}} = 0.934 \qquad \text{প্রদত্ত চাপে: } \frac{r_A}{r_B} = \frac{1.0}{1.5} \times 0.934 = 0.623" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: (ক) <MathInline tex="1.05\text{ atm}" />; (খ) উভয় ক্ষেত্রেই <strong>B-এর ব্যাপন হার বেশি</strong>।</span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ২০ */}
        <ProblemEntry
          num="২০"
          tag="একক রূপান্তর + নিঃসরণ তুলনা"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="25^\circ\text{C}" />-এ <MathInline tex="2\text{ L}" /> পাত্রে <MathInline tex="750\text{ mm(Hg)}" /> চাপে{' '}
              <MathInline tex="1.36\text{ g A}" /> এবং <MathInline tex="1\text{ dm}^3" /> পাত্রে <MathInline tex="150\text{ kPa}" /> চাপে{' '}
              <MathInline tex="2.21\text{ g B}" /> গ্যাস আছে। এদের <MathInline tex="5\text{ dm}^3" /> পাত্রে মিশ্রিত করলে (ক) মোট চাপ কত? (খ) কোনটি অধিক হারে নিঃসরিত হবে?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="evacuated-manifold"
              data={{
                sources: [
                  { title: 'A: 2 L, 1.36 g', line1: '750 mmHg = 99.99 kPa', line2: 'M(A) = 16.86 (হালকা)', color: '#0284c7' },
                  { title: 'B: 1 dm³, 2.21 g', line1: 'P₂ = 150 kPa', line2: 'M(B) = 36.52 (ভারী)', color: '#db2777' },
                ],
                targetVol: 'V = 5 dm³',
                targetNote: '25°C মিশ্রণ',
                results: [
                  { text: '(ক) Pₘ = 69.997 kPa', bold: true, color: '#0d9488' },
                  { text: '(খ) সমচাপে: 1.47 : 1', bold: true, color: '#0284c7' },
                  { text: '(A ১.৪৭ গুণ দ্রুত!)' },
                  { text: 'ভিন্ন চাপে: 0.98 : 1', color: '#db2777' },
                ],
              }}
            />
          }
        >
          <p><strong>(ক) চাপ একরকম করে (<MathInline tex="P_1 = \frac{750}{760} \times 101.325 = 99.992\text{ kPa}" />) মোট চাপ:</strong></p>
          <MathBlock tex="P_m = \frac{(99.992 \times 2) + (150 \times 1)}{5} = \frac{349.984}{5} = 69.997\text{ kPa}" />
          <p><strong>(খ) আণবিক ভর (<MathInline tex="T = 298\text{ K}, R = 0.0821" />) ও নিঃসরণ হার:</strong></p>
          <MathBlock tex="M_A = \frac{1.36 \times 0.0821 \times 298}{(750/760) \times 2} = 16.86, \qquad M_B = \frac{2.21 \times 0.0821 \times 298}{(150/101.325) \times 1} = 36.52" />
          <MathBlock tex="\text{সমচাপে: } \frac{r_A}{r_B} = \sqrt{\frac{36.52}{16.86}} = 1.47 \qquad \text{প্রদত্ত ভিন্ন চাপে: } \frac{r_A}{r_B} = \frac{99.992}{150} \times 1.47 = 0.98" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: (ক) <MathInline tex="69.997\text{ kPa}" />; (খ) সমচাপে <strong>A গ্যাস <MathInline tex="1.47" /> গুণ দ্রুত নিঃসরিত হবে</strong>।</span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ২১ */}
        <ProblemEntry
          num="২১"
          tag="জোড়া গ্যাসের ব্যাপন অনুপাত"
          hideAll={practiceMode}
          question={
            <>
              প্রতি জোড়া গ্যাসের মধ্যে কোনটির ব্যাপন হার বেশি এবং কত গুণ বেশি? (ক) <MathInline tex="\text{Kr}" /> ও{' '}
              <MathInline tex="\text{O}_2" />, (খ) <MathInline tex="\text{N}_2" /> ও <MathInline tex="\text{C}_2\text{H}_2" />,
              (গ) <MathInline tex="\text{H}_2" /> ও <MathInline tex="\text{O}_2" />।
            </>
          }
          diagram={<ProblemApparatusSVG type="race-lanes" />}
        >
          <MathBlock tex="\text{(ক) } \frac{r_{\text{O}_2}}{r_{\text{Kr}}} = \sqrt{\frac{83.8}{32}} = 1.62 \quad (\text{O}_2 \text{ বেশি})" />
          <MathBlock tex="\text{(খ) } \frac{r_{\text{C}_2\text{H}_2}}{r_{\text{N}_2}} = \sqrt{\frac{28}{26}} = 1.04 \quad (\text{C}_2\text{H}_2 \text{ বেশি})" />
          <MathBlock tex="\text{(গ) } \frac{r_{\text{H}_2}}{r_{\text{O}_2}} = \sqrt{\frac{32}{2}} = \sqrt{16} = 4 \quad (\text{H}_2 \text{ বেশি})" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: (ক) <MathInline tex="\text{O}_2,\; 1.62" />; (খ) <MathInline tex="\text{C}_2\text{H}_2,\; 1.04" />; (গ) <MathInline tex="\text{H}_2,\; 4" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ২২ */}
        <ProblemEntry
          num="২২"
          tag="আইসোটোপের আপেক্ষিক ব্যাপন"
          hideAll={practiceMode}
          question={
            <>
              নিয়নের তিনটি প্রাকৃতিক আইসোটোপ <MathInline tex="^{20}\text{Ne}" />, <MathInline tex="^{21}\text{Ne}" /> ও{' '}
              <MathInline tex="^{22}\text{Ne}" />-এর আপেক্ষিক ব্যাপন হার বের করো।
            </>
          }
          diagram={<ProblemApparatusSVG type="isotope-membrane" />}
        >
          <p>সবচেয়ে ভারী আইসোটোপ <MathInline tex="^{22}\text{Ne}" />-এর আপেক্ষিক হার <MathInline tex="1.00" /> ধরে:</p>
          <MathBlock tex="\frac{r_{^{20}\text{Ne}}}{r_{^{22}\text{Ne}}} = \sqrt{\frac{22}{20}} = 1.05, \qquad \frac{r_{^{21}\text{Ne}}}{r_{^{22}\text{Ne}}} = \sqrt{\frac{22}{21}} = 1.02" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="^{20}\text{Ne}(1.05) > ^{21}\text{Ne}(1.02) > ^{22}\text{Ne}(1.00)" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ২৩ */}
        <ProblemEntry
          num="২৩"
          tag="সমআয়তন ব্যাপন সময়"
          hideAll={practiceMode}
          question={
            <>
              একটি সূক্ষ্ম ছিদ্র দিয়ে <MathInline tex="100\text{ cm}^3" /> আয়তনের 'A' গ্যাস <MathInline tex="290" /> সেকেন্ডে এবং
              একই অবস্থায় একই আয়তনের <MathInline tex="\text{CO}_2" /> গ্যাস <MathInline tex="230" /> সেকেন্ডে ব্যাপিত হয়। 'A' গ্যাসের আণবিক ভর কত?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="pinhole-stopwatch"
              data={{
                top: { title: 'অজানা A গ্যাস', sub: 'V = 100 cm³, M₁ = ?', time: 't₁ = 290 s', note: 'বেশি সময় → ভারী', color: '#d97706' },
                bottom: { title: 'CO₂ গ্যাস', sub: 'V = 100 cm³, M₂ = 44', time: 't₂ = 230 s', note: 'দ্রুততর', color: '#0284c7' },
                formula: 't₁ / t₂ = √(M₁ / 44)',
                calc: '44 × (290/230)²',
                ans: 'M(A) = 69.95',
                ansColor: '#d97706',
              }}
            />
          }
        >
          <MathBlock tex="\frac{t_1}{t_2} = \sqrt{\frac{M_1}{M_2}} \implies \frac{290}{230} = \sqrt{\frac{M_1}{44}} \implies M_1 = 44 \times \left(\frac{290}{230}\right)^2 = 44 \times 1.5898 = 69.95" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="M_A = 69.95" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ২৪ */}
        <ProblemEntry
          num="২৪"
          tag="সমআয়তন H₂ বনাম অজানা B"
          hideAll={practiceMode}
          question={
            <>
              একটি সূক্ষ্ম ছিদ্রের মধ্য দিয়ে একই আয়তনের <MathInline tex="\text{H}_2" /> গ্যাস ও 'B' গ্যাস সম্পূর্ণ নিঃসরিত হতে
              যথাক্রমে <MathInline tex="8" /> সেকেন্ড ও <MathInline tex="32" /> সেকেন্ড সময় লাগে। 'B' গ্যাসটির আণবিক ভর নির্ণয় করো।
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="pinhole-stopwatch"
              data={{
                top: { title: 'H₂ গ্যাস', sub: 'M₁ = 2.016 (হালকা)', time: 't₁ = 8 s', note: 'খুব দ্রুত', color: '#059669' },
                bottom: { title: 'অজানা B গ্যাস', sub: 'সমআয়তন, M₂ = ?', time: 't₂ = 32 s', note: '৪ গুণ সময় → ১৬ গুণ ভর', color: '#4f46e5' },
                formula: 'M₂ = 2.016 × (32/8)²',
                calc: '= 2.016 × 16',
                ans: 'M(B) = 32.256',
                ansColor: '#4f46e5',
              }}
            />
          }
        >
          <MathBlock tex="\frac{t_2}{t_1} = \sqrt{\frac{M_2}{M_1}} \implies \frac{32}{8} = \sqrt{\frac{M_2}{2.016}} \implies 4^2 = \frac{M_2}{2.016} \implies M_2 = 16 \times 2.016 = 32.256" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="M_B = 32.256" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ২৫ */}
        <ProblemEntry
          num="২৫"
          tag="নিঃসরণ হারের অনুপাত"
          hideAll={practiceMode}
          question={
            <>
              একই তাপমাত্রা ও চাপে একটি সূক্ষ্ম ছিদ্রপথে অজ্ঞাত গ্যাস A ও ক্লোরিন (<MathInline tex="\text{Cl}_2" />)-এর নিঃসরণ হার{' '}
              <MathInline tex="7 : 6" />। অজ্ঞাত গ্যাস A-এর আণবিক ভর কত?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="nozzle-ratio"
              data={{
                top: { title: 'অজানা গ্যাস A', sub: 'M(A) = ?', barLen: 210, rateLabel: 'হার r(A) = 7 ভাগ', color: '#0284c7' },
                bottom: { title: 'ক্লোরিন (Cl₂)', sub: 'M = 71', barLen: 180, rateLabel: 'হার r(Cl₂) = 6 ভাগ', color: '#65a30d' },
                eq1: '7 / 6 = √(71 / M_A)',
                eq2: 'M_A = 71 × (36 / 49)',
                ans: 'M(A) = 52.16',
                ansColor: '#0284c7',
              }}
            />
          }
        >
          <MathBlock tex="\frac{r_A}{r_{\text{Cl}_2}} = \sqrt{\frac{M_{\text{Cl}_2}}{M_A}} \implies \frac{7}{6} = \sqrt{\frac{71}{M_A}} \implies \frac{49}{36} = \frac{71}{M_A} \implies M_A = \frac{71 \times 36}{49} = 52.16" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="M_A = 52.16" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ২৬ */}
        <ProblemEntry
          num="২৬"
          tag="সমআয়তন O₂ বনাম অজানা গ্যাস"
          hideAll={practiceMode}
          question={
            <>
              একই তাপমাত্রা ও চাপে সরু ছিদ্রপথ দিয়ে সমআয়তনের <MathInline tex="\text{O}_2" /> ও একটি অজ্ঞাত গ্যাসের নিঃসরণের জন্য
              যথাক্রমে <MathInline tex="56" /> সেকেন্ড ও <MathInline tex="80" /> সেকেন্ড সময় লাগে। অজ্ঞাত গ্যাসের আণবিক ভর কত?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="pinhole-stopwatch"
              data={{
                top: { title: 'অক্সিজেন (O₂)', sub: 'M₁ = 32', time: 't₁ = 56 s', note: 'আগে বের হয়', color: '#0284c7' },
                bottom: { title: 'অজানা গ্যাস', sub: 'M₂ = ?', time: 't₂ = 80 s', note: 'ভারী গ্যাস', color: '#db2777' },
                formula: 'M₂ = 32 × (80/56)²',
                calc: '= 32 × (10/7)²',
                ans: 'M₂ = 65.31',
                ansColor: '#db2777',
              }}
            />
          }
        >
          <MathBlock tex="\frac{80}{56} = \sqrt{\frac{M_2}{32}} \implies \frac{10}{7} = \sqrt{\frac{M_2}{32}} \implies \frac{100}{49} = \frac{M_2}{32} \implies M_2 = \frac{3200}{49} = 65.31" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="65.31" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ২৭ */}
        <ProblemEntry
          num="২৭"
          tag="৩০% মিশ্রিত গ্যাসের গড় আণবিক ভর"
          hideAll={practiceMode}
          question={
            <>
              নির্দিষ্ট তাপমাত্রা ও স্থির চাপে সরু ছিদ্র দিয়ে বিশুদ্ধ <MathInline tex="\text{O}_2" /> নিঃসরিত হতে{' '}
              <MathInline tex="75" /> সেকেন্ড এবং সমআয়তনের <MathInline tex="30\%" /> 'A' গ্যাস মিশ্রিত <MathInline tex="\text{O}_2" /> নিঃসরিত
              হতে <MathInline tex="90" /> সেকেন্ড লাগে। 'A' গ্যাসের আণবিক ভর নির্ণয় করো।
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="pinhole-stopwatch"
              data={{
                top: { title: '১০০% বিশুদ্ধ O₂', sub: 'M₁ = 32', time: 't₁ = 75 s', note: 'দ্রুততর', color: '#0284c7' },
                bottom: { title: '70% O₂ + 30% A', sub: 'M(mix) = 46.08', time: 't₂ = 90 s', note: 'ভারী মিশ্রণ', color: '#d97706' },
                formula: '0.30 M_A + 0.70(32)',
                calc: '= 46.08',
                ans: 'M(A) = 78.93 ≈ 79',
                ansColor: '#d97706',
              }}
            />
          }
        >
          <p><strong>ধাপ ১ — মিশ্রণের গড় আণবিক ভর (<MathInline tex="M_{\text{mix}}" />):</strong></p>
          <MathBlock tex="\frac{90}{75} = \sqrt{\frac{M_{\text{mix}}}{32}} \implies \frac{6}{5} = \sqrt{\frac{M_{\text{mix}}}{32}} \implies M_{\text{mix}} = 32 \times \frac{36}{25} = 46.08" />
          <p><strong>ধাপ ২ — শতকরা ভাগ থেকে 'A'-এর আণবিক ভর (<MathInline tex="30\%" /> A ও <MathInline tex="70\%" /> <MathInline tex="\text{O}_2" />):</strong></p>
          <MathBlock tex="0.30\, M_A + 0.70 \times 32 = 46.08 \implies 0.30\, M_A = 46.08 - 22.40 = 23.68 \implies M_A = \frac{23.68}{0.30} = 78.93 \approx 79" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="M_A \approx 79" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ২৮ */}
        <ProblemEntry
          num="২৮"
          tag="অসম আয়তন ও অসম সময়"
          hideAll={practiceMode}
          question={
            <>
              স্থির তাপমাত্রা ও চাপে <MathInline tex="180\text{ mL}" /> হাইড্রোকার্বন <MathInline tex="15" /> মিনিটে এবং একই অবস্থায়{' '}
              <MathInline tex="120\text{ mL SO}_2" /> গ্যাস <MathInline tex="20" /> মিনিটে নিঃসরিত হয়। হাইড্রোকার্বনের আণবিক ভর কত?
            </>
          }
          diagram={<ProblemApparatusSVG type="syringe-effusion" />}
        >
          <p><strong>ধাপ ১ — আলাদা আলাদা নিঃসরণ হার (<MathInline tex="r = V/t" />):</strong></p>
          <MathBlock tex="r_1 = \frac{180}{15} = 12\text{ mL min}^{-1}, \qquad r_2 = \frac{120}{20} = 6\text{ mL min}^{-1}, \qquad M_{\text{SO}_2} = 64" />
          <p><strong>ধাপ ২ — গ্রাহামের সূত্র:</strong></p>
          <MathBlock tex="\frac{12}{6} = \sqrt{\frac{64}{M_1}} \implies 2 = \sqrt{\frac{64}{M_1}} \implies 4 = \frac{64}{M_1} \implies M_1 = 16" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: আণবিক ভর <MathInline tex="= 16" /> (অর্থাৎ মিথেন, <MathInline tex="\text{CH}_4" />)</span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ২৯ */}
        <ProblemEntry
          num="২৯"
          tag="গুণিতক নিঃসরণ হার"
          hideAll={practiceMode}
          question={
            <>
              নির্দিষ্ট তাপমাত্রা ও চাপে সূক্ষ্ম ছিদ্র দিয়ে একটি অজ্ঞাত গ্যাস নির্গমনের হার <MathInline tex="\text{NH}_3" /> গ্যাসের
              নির্গমন হারের <MathInline tex="2.9" /> গুণ হলে অজ্ঞাত গ্যাসের আণবিক ভর কত?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="nozzle-ratio"
              data={{
                top: { title: 'অজ্ঞাত গ্যাস', sub: 'M₁ = ? (খুব হালকা)', barLen: 230, rateLabel: 'বেগ = 2.9 গুণ!', color: '#059669' },
                bottom: { title: 'অ্যামোনিয়া (NH₃)', sub: 'M₂ = 17', barLen: 80, rateLabel: 'বেগ = 1.0', color: '#d97706' },
                eq1: '2.9 = √(17 / M₁)',
                eq2: 'M₁ = 17 / 8.41',
                ans: 'M₁ = 2.02 (H₂!)',
                ansColor: '#059669',
              }}
            />
          }
        >
          <MathBlock tex="2.9 = \sqrt{\frac{17}{M_1}} \implies (2.9)^2 = \frac{17}{M_1} \implies 8.41 = \frac{17}{M_1} \implies M_1 = \frac{17}{8.41} = 2.02" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="2.02" /> (অর্থাৎ <MathInline tex="\text{H}_2" />)</span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৩০ */}
        <ProblemEntry
          num="৩০"
          tag="HCl – NH₃ সাদা ধোঁয়ার বলয়"
          hideAll={practiceMode}
          question={
            <>
              একটি <MathInline tex="25\text{ cm}" /> দীর্ঘ কাচনলের বামদিকের মুখে <MathInline tex="\text{HCl}" /> এবং ডানদিকের মুখে{' '}
              <MathInline tex="\text{NH}_3" /> গ্যাস একই সময়ে প্রবেশ করলে বামদিক থেকে কত দূরত্বে <MathInline tex="\text{NH}_4\text{Cl}" />-এর সাদা ধোঁয়া সৃষ্টি হবে?
            </>
          }
          diagram={<ProblemApparatusSVG type="smoke-tube" />}
        >
          <p>
            ধরি, বামদিক (<MathInline tex="\text{HCl}" />, <MathInline tex="M = 36.5" />) থেকে <MathInline tex="x\text{ cm}" /> দূরে
            ধোঁয়া সৃষ্টি হবে। তাহলে ডানদিক (<MathInline tex="\text{NH}_3" />, <MathInline tex="M = 17" />) থেকে দূরত্ব{' '}
            <MathInline tex="(25 - x)\text{ cm}" />।
          </p>
          <MathBlock tex="\frac{x}{25 - x} = \sqrt{\frac{17}{36.5}} = 0.68246 \implies x = 17.0615 - 0.68246\, x" />
          <MathBlock tex="1.68246\, x = 17.0615 \implies x = \frac{17.0615}{1.68246} = 10.14\text{ cm}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: বামদিক থেকে <MathInline tex="10.14\text{ cm}" /> দূরত্বে।</span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৩১ */}
        <ProblemEntry
          num="৩১"
          tag="kPa–dm³ থেকে আণবিক ভর ও ব্যাপন"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="25^\circ\text{C}" />-এ ও <MathInline tex="50\text{ kPa}" /> চাপে <MathInline tex="8.885\text{ g X}" /> গ্যাস{' '}
              <MathInline tex="10\text{ dm}^3" /> এবং <MathInline tex="200\text{ kPa}" /> চাপে <MathInline tex="2.423\text{ g Y}" /> গ্যাস{' '}
              <MathInline tex="1.0\text{ dm}^3" /> আয়তন দখল করে। একই তাপমাত্রা ও চাপে X ও Y-এর ব্যাপন হার তুলনা করো।
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="dual-tanks"
              data={{
                tanks: [
                  { title: 'X গ্যাস (25°C)', lines: ['8.885 g, 50 kPa', 'V = 10 dm³'], badge: 'M(X) = 44', color: '#0284c7' },
                  { title: 'Y গ্যাস (25°C)', lines: ['2.423 g, 200 kPa', 'V = 1.0 dm³'], badge: 'M(Y) = 30 → 1.211× দ্রুত!', color: '#db2777' },
                ],
              }}
            />
          }
        >
          <p><strong>ধাপ ১ — <MathInline tex="R = 8.314\text{ kPa}\cdot\text{dm}^3\cdot\text{K}^{-1}\cdot\text{mol}^{-1}" /> ও <MathInline tex="T = 298\text{ K}" /> বসিয়ে আণবিক ভর:</strong></p>
          <MathBlock tex="M_X = \frac{8.885 \times 8.314 \times 298}{50 \times 10} = 44.03 \approx 44, \qquad M_Y = \frac{2.423 \times 8.314 \times 298}{200 \times 1.0} = 30.02 \approx 30" />
          <p><strong>ধাপ ২ — ব্যাপন হারের অনুপাত:</strong></p>
          <MathBlock tex="\frac{r_Y}{r_X} = \sqrt{\frac{44}{30}} = 1.211 \implies r_X : r_Y = 1 : 1.211" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="M_X = 44,\; M_Y = 30;\; r_X : r_Y = 1 : 1.211" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৩২ */}
        <ProblemEntry
          num="৩২"
          tag="২৭°C-এ দুটি গ্যাসের ব্যাপন তুলনা"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="27^\circ\text{C}" />-এ <MathInline tex="760\text{ mm(Hg)}" /> চাপে <MathInline tex="0.5\text{ g A}" /> গ্যাস{' '}
              <MathInline tex="300\text{ mL}" /> এবং <MathInline tex="770\text{ mm(Hg)}" /> চাপে <MathInline tex="0.6\text{ g B}" /> গ্যাস{' '}
              <MathInline tex="400\text{ mL}" /> আয়তন দখল করে। একই তাপমাত্রা ও চাপে কোনটির ব্যাপন হার বেশি?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="dual-tanks"
              data={{
                tanks: [
                  { title: 'A গ্যাস (27°C)', lines: ['0.5 g, 300 mL', '760 mm(Hg) = 1 atm'], badge: 'M(A) = 41.0', color: '#0284c7' },
                  { title: 'B গ্যাস (27°C)', lines: ['0.6 g, 400 mL', '770 mm(Hg)'], badge: 'M(B) = 36.42 → B দ্রুত!', color: '#059669' },
                ],
              }}
            />
          }
        >
          <MathBlock tex="M_A = \frac{0.5 \times 0.082 \times 300}{1 \times 0.3} = 41.0, \qquad M_B = \frac{0.6 \times 0.082 \times 300}{(770/760) \times 0.4} = 36.42" />
          <MathBlock tex="\frac{r_A}{r_B} = \sqrt{\frac{36.42}{41.0}} = 0.943 \implies r_B > r_A" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="M_A = 41,\; M_B = 36.42" />; <strong>B গ্যাসের ব্যাপন হার বেশি</strong>।</span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৩৩ */}
        <ProblemEntry
          num="৩৩"
          tag="অজানা তাপমাত্রায় স্টপকক ব্যাপন"
          hideAll={practiceMode}
          question={
            <>
              স্টপককযুক্ত দুই প্রকোষ্ঠের বাঁ পাশে <MathInline tex="1\text{ atm}" /> চাপে <MathInline tex="350\text{ mL}" /> আয়তনে{' '}
              <MathInline tex="0.31\text{ g A}" /> এবং ডান পাশে <MathInline tex="1.5\text{ atm}" /> চাপে <MathInline tex="450\text{ mL}" /> আয়তনে{' '}
              <MathInline tex="0.85\text{ g B}" /> গ্যাস আছে। একই তাপমাত্রা ও চাপে কোনটির ব্যাপন হার বেশি?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="stopcock-bulbs"
              data={{
                left: { title: 'A গ্যাস', lines: ['0.31 g, 350 mL', 'P₁ = 1 atm'], foot: 'M(A) = 21.79' },
                right: { title: 'B গ্যাস', lines: ['0.85 g, 450 mL', 'P₂ = 1.5 atm'], foot: 'M(B) = 30.98' },
                centerTop: 'একই T',
                centerBottom: '(27°C ধরলে)',
                panelTitle: 'ব্যাপন হার বিশ্লেষণ:',
                accent: '#059669',
                panelLines: [
                  { text: 'M(A) = 21.79 (হালকা!)', color: '#059669', bold: true },
                  { text: 'M(B) = 30.98 (ভারী)' },
                  { text: 'r(A) / r(B) = 1.192 : 1' },
                  { text: 'A গ্যাসের ব্যাপন হার বেশি!', bold: true, color: '#059669' },
                ],
              }}
            />
          }
        >
          <p>কক্ষতাপমাত্রা <MathInline tex="T = 27^\circ\text{C} = 300\text{ K}" /> ও <MathInline tex="R = 0.082" /> ধরে (যেহেতু উভয়ের T একই, অনুপাতে RT কাটাকাটি হয়ে যায়):</p>
          <MathBlock tex="M_A = \frac{0.31 \times 0.082 \times 300}{1 \times 0.35} = 21.79, \qquad M_B = \frac{0.85 \times 0.082 \times 300}{1.5 \times 0.45} = 30.98" />
          <MathBlock tex="\frac{r_A}{r_B} = \sqrt{\frac{30.98}{21.79}} = 1.192 \implies r_A > r_B" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="M_A = 21.79,\; M_B = 30.98" />; <strong>A গ্যাসের ব্যাপন হার বেশি</strong>।</span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৩৪ */}
        <ProblemEntry
          num="৩৪"
          tag="২৬°C স্টপকক মিশ্রণ ও ব্যাপন"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="26^\circ\text{C}" />-এ স্টপককযুক্ত দুই প্রকোষ্ঠের বাঁ পাশে <MathInline tex="500\text{ mL}" /> আয়তনে{' '}
              <MathInline tex="760\text{ mm(Hg)}" /> চাপে <MathInline tex="0.8\text{ g A}" /> এবং ডান পাশে{' '}
              <MathInline tex="600\text{ mL}" /> আয়তনে <MathInline tex="770\text{ mm(Hg)}" /> চাপে <MathInline tex="0.7\text{ g B}" /> আছে।
              (ক) স্টপকক খোলা অবস্থায় মোট চাপ কত? (খ) কোনটির ব্যাপন হার বেশি?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="stopcock-bulbs"
              data={{
                left: { title: 'A গ্যাস', lines: ['0.8 g, 500 mL', '760 mm(Hg)'], foot: 'M(A) = 39.28' },
                right: { title: 'B গ্যাস', lines: ['0.7 g, 600 mL', '770 mm(Hg)'], foot: 'M(B) = 28.27' },
                centerTop: 'স্টপকক',
                centerBottom: '26°C (299 K)',
                panelTitle: 'ফলাফল:',
                accent: '#059669',
                panelLines: [
                  { text: '(ক) V = 1100 mL' },
                  { text: 'Pₘ = 765.45 mm(Hg)', bold: true, color: '#4f46e5' },
                  { text: '(খ) সমচাপে: 0.848 : 1' },
                  { text: 'ভিন্ন চাপে: 0.837 : 1 (B দ্রুত)', bold: true, color: '#059669' },
                ],
              }}
            />
          }
        >
          <p><strong>(ক) মোট চাপ (<MathInline tex="V = 500 + 600 = 1100\text{ mL}" />):</strong></p>
          <MathBlock tex="P_m = \frac{(760 \times 500) + (770 \times 600)}{1100} = \frac{842000}{1100} = 765.45\text{ mm(Hg)}" />
          <p><strong>(খ) আণবিক ভর (<MathInline tex="T = 299\text{ K}, R = 0.0821" />) ও ব্যাপন তুলনা:</strong></p>
          <MathBlock tex="M_A = \frac{0.8 \times 0.0821 \times 299}{1 \times 0.5} = 39.28, \qquad M_B = \frac{0.7 \times 0.0821 \times 299}{(770/760) \times 0.6} = 28.27" />
          <MathBlock tex="\text{সমচাপে: } \frac{r_A}{r_B} = \sqrt{\frac{28.27}{39.28}} = 0.848 \qquad \text{প্রদত্ত চাপে: } \frac{760}{770} \times 0.848 = 0.837" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: (ক) <MathInline tex="765.45\text{ mm(Hg)}" />; (খ) <strong>B গ্যাসের ব্যাপন হার বেশি</strong>।</span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৩৫ */}
        <ProblemEntry
          num="৩৫"
          tag="ব্যাপন + RMS বেগের সম্মিলিত প্রশ্ন"
          hideAll={practiceMode}
          question={
            <>
              তিনটি পাত্রে আছে — A: <MathInline tex="0.6\text{ g}, 750\text{ mm(Hg)}, 300\text{ mL}, 27^\circ\text{C}" />;
              B: <MathInline tex="0.7\text{ g}, 760\text{ mm(Hg)}, 350\text{ mL}, 27^\circ\text{C}" />; এবং
              C: ঘনত্ব <MathInline tex="1.25\text{ g L}^{-1}" />, <MathInline tex="25^\circ\text{C}" /> (SATP)।
              (ক) C গ্যাসটির RMS বেগ নির্ণয় করো। (খ) একই তাপমাত্রা ও চাপে A ও B-এর কোনটির ব্যাপন হার বেশি?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="dual-tanks"
              data={{
                tanks: [
                  { title: 'A গ্যাস (27°C)', lines: ['0.6 g, 300 mL', '750 mm(Hg)'], badge: 'M(A) = 49.92', color: '#0284c7' },
                  { title: 'B গ্যাস (27°C)', lines: ['0.7 g, 350 mL', '760 mm(Hg)'], badge: 'M(B) = 49.26 (দ্রুত)', color: '#059669' },
                  { title: 'C গ্যাস (SATP)', lines: ['d = 1.25 g/L, 25°C', 'M = 30.986 g/mol'], badge: 'c = 489.77 m/s', color: '#d97706' },
                ],
              }}
            />
          }
        >
          <p><strong>(ক) C গ্যাসের RMS বেগ (<MathInline tex="c_{\text{rms}} = \sqrt{\frac{3RT}{M}}" />):</strong></p>
          <p>SATP-তে (<MathInline tex="25^\circ\text{C}" />) মোলার আয়তন <MathInline tex="V_m = 24.789\text{ L}" />। তাই:</p>
          <MathBlock tex="M = d \times V_m = 1.25 \times 24.789 = 30.986\text{ g mol}^{-1} = 30.986 \times 10^{-3}\text{ kg mol}^{-1}" />
          <MathBlock tex="c_{\text{rms}} = \sqrt{\frac{3 \times 8.314 \times 298}{30.986 \times 10^{-3}}} = \sqrt{239873.4} = 489.77\text{ m s}^{-1}" />
          <p><strong>(খ) A ও B-এর ব্যাপন হার (<MathInline tex="T = 300\text{ K}, R = 0.0821" />):</strong></p>
          <MathBlock tex="M_A = \frac{0.6 \times 0.0821 \times 300}{(750/760) \times 0.3} = 49.92, \qquad M_B = \frac{0.7 \times 0.0821 \times 300}{1 \times 0.35} = 49.26" />
          <p>যেহেতু <MathInline tex="M_B < M_A" />, তাই <strong>B গ্যাসের ব্যাপন হার সামান্য বেশি</strong>।</p>
          <p className="font-semibold flex justify-between">
            <span>উত্তর: (ক) <MathInline tex="489.77\text{ m s}^{-1}" />; (খ) <strong>B গ্যাসের ব্যাপন হার বেশি</strong>।</span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৩৬ */}
        <ProblemEntry
          num="৩৬"
          tag="উত্তপ্ত স্টপকক মিশ্রণ + ব্যাপন"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="25^\circ\text{C}" />-এ স্টপককযুক্ত দুই প্রকোষ্ঠের বাঁ পাশে <MathInline tex="0.3\text{ L}" /> আয়তনে{' '}
              <MathInline tex="760\text{ mm(Hg)}" /> চাপে <MathInline tex="0.54\text{ g A}" /> এবং ডান পাশে{' '}
              <MathInline tex="0.4\text{ L}" /> আয়তনে <MathInline tex="770\text{ mm(Hg)}" /> চাপে{' '}
              <MathInline tex="0.61\text{ g B}" /> গ্যাস আছে। (ক) স্টপকক খোলা অবস্থায় <MathInline tex="30^\circ\text{C}" />-এ
              মোট চাপ কত? (খ) <MathInline tex="25^\circ\text{C}" />-এ A ও B-এর ব্যাপন হার তুলনা করো।
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="heated-tank"
              data={{
                feeds: [
                  { title: 'A গ্যাস (0.3 L)', sub: '0.54 g, 760 mm(Hg)', sub2: 'M(A) = 44.04', color: '#0284c7' },
                  { title: 'B গ্যাস (0.4 L)', sub: '0.61 g, 770 mm(Hg)', sub2: 'M(B) = 36.83', color: '#059669' },
                ],
                stage1: { title: '25°C (298 K)', vol: 'মোট V = 0.7 L', val: '765.71 mm(Hg)' },
                stage2: { title: '30°C (303 K)', sub: 'গে-লুসাক সূত্র', val: '778.56 mm(Hg)' },
                extraNote: 'ব্যাপন: r(A):r(B) = 0.9145:1 (B দ্রুত)',
              }}
            />
          }
        >
          <p><strong>(ক) ধাপ ১ — <MathInline tex="25^\circ\text{C}" /> (<MathInline tex="298\text{ K}" />)-এ স্টপকক খুলে মোট চাপ (<MathInline tex="V = 0.3 + 0.4 = 0.7\text{ L}" />):</strong></p>
          <MathBlock tex="P_1 = \frac{(760 \times 0.3) + (770 \times 0.4)}{0.7} = \frac{228 + 308}{0.7} = \frac{536}{0.7} = 765.71\text{ mm(Hg)}" />
          <p><strong>ধাপ ২ — <MathInline tex="30^\circ\text{C}" /> (<MathInline tex="303\text{ K}" />)-এ উত্তপ্ত করলে মোট চাপ:</strong></p>
          <MathBlock tex="P_2 = \frac{P_1 T_2}{T_1} = \frac{765.71 \times 303}{298} = 778.56\text{ mm(Hg)}" />
          <p><strong>(খ) <MathInline tex="25^\circ\text{C}" />-এ আণবিক ভর ও ব্যাপন হারের তুলনা:</strong></p>
          <MathBlock tex="M_A = \frac{0.54 \times 0.0821 \times 298}{1 \times 0.3} = 44.04, \qquad M_B = \frac{0.61 \times 0.0821 \times 298}{(770/760) \times 0.4} = 36.83" />
          <MathBlock tex="\text{সমচাপে: } \frac{r_A}{r_B} = \sqrt{\frac{36.83}{44.04}} = 0.9145 \qquad \text{প্রদত্ত চাপে: } \frac{760}{770} \times 0.9145 = 0.903" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: (ক) <MathInline tex="30^\circ\text{C}" />-এ <MathInline tex="778.56\text{ mm(Hg)}" />; (খ) <strong>B গ্যাসের ব্যাপন হার বেশি</strong>।</span>
            <span>∎</span>
          </p>
        </ProblemEntry>
      </div>
    </div>
  );
}
