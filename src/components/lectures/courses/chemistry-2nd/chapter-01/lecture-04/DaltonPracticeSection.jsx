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

export default function DaltonPracticeSection() {
  const [practiceMode, setPracticeMode] = useState(false);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
        <p className="text-sm text-[var(--muted)] m-0">
          প্রতিটি সমস্যার একদম সাথেই তার বাস্তব ল্যাবরেটরি চিত্র ও ধাপে ধাপে পূর্ণাঙ্গ সমাধান দেওয়া হয়েছে।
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
        {/* ১ */}
        <ProblemEntry
          num="১"
          tag="মোল ভগ্নাংশ"
          hideAll={practiceMode}
          question={
            <>
              SATP-তে একটি মিশ্রণে <MathInline tex="12.45\text{ g H}_2" />, <MathInline tex="60.67\text{ g N}_2" /> ও{' '}
              <MathInline tex="2.38\text{ g NH}_3" /> গ্যাস আছে। ওই মিশ্রণে প্রতিটি উপাদানের মোল ভগ্নাংশ কত?
            </>
          }
          diagram={<ProblemApparatusSVG type="mixing-flask" />}
        >
          <p>
            <strong>ধাপ ১ — প্রতিটি গ্যাসের মোল সংখ্যা (<MathInline tex="n = \frac{w}{M}" />):</strong>
          </p>
          <MathBlock tex="n_{\text{H}_2} = \frac{12.45}{2.016} = 6.1756\text{ mol}, \quad n_{\text{N}_2} = \frac{60.67}{28.013} = 2.1658\text{ mol}, \quad n_{\text{NH}_3} = \frac{2.38}{17.031} = 0.1397\text{ mol}" />
          <p><strong>ধাপ ২ — মোট মোল সংখ্যা:</strong></p>
          <MathBlock tex="n = 6.1756 + 2.1658 + 0.1397 = 8.4811\text{ mol}" />
          <p><strong>ধাপ ৩ — মোল ভগ্নাংশ (<MathInline tex="X_i = \frac{n_i}{n}" />):</strong></p>
          <MathBlock tex="X_{\text{H}_2} = \frac{6.1756}{8.4811} = 0.7282, \quad X_{\text{N}_2} = \frac{2.1658}{8.4811} = 0.2554, \quad X_{\text{NH}_3} = \frac{0.1397}{8.4811} = 0.0165" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="X_{\text{H}_2} = 0.7282,\; X_{\text{N}_2} = 0.2554,\; X_{\text{NH}_3} = 0.0165" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ২ */}
        <ProblemEntry
          num="২"
          tag="সিলিন্ডারে মোট ও আংশিক চাপ"
          hideAll={practiceMode}
          question={
            <>
              সমস্যা ১-এর গ্যাস মিশ্রণটিকে <MathInline tex="90^\circ\text{C}" />-এ <MathInline tex="10.0\text{ L}" /> স্টিলের
              পাত্রে রাখা হলে <MathInline tex="\text{atm}" /> এককে গ্যাস মিশ্রণের মোট চাপ ও প্রতিটি উপাদানের আংশিক চাপ কত হবে?
            </>
          }
          diagram={<ProblemApparatusSVG type="steel-cylinder" />}
        >
          <p>
            <strong>দেওয়া আছে:</strong> <MathInline tex="n = 8.48\text{ mol}" />, <MathInline tex="V = 10.0\text{ L}" />,{' '}
            <MathInline tex="T = (90 + 273)\text{ K} = 363\text{ K}" />, <MathInline tex="R = 0.0821\text{ L}\cdot\text{atm}\cdot\text{K}^{-1}\cdot\text{mol}^{-1}" />।
          </p>
          <p><strong>ধাপ ১ — মিশ্রণের মোট চাপ (<MathInline tex="P_m = \frac{nRT}{V}" />):</strong></p>
          <MathBlock tex="P_m = \frac{8.48 \times 0.0821 \times 363}{10.0} = \frac{252.72}{10.0} = 25.27\text{ atm}" />
          <p><strong>ধাপ ২ — আংশিক চাপ (<MathInline tex="P_i = X_i \times P_m" />):</strong></p>
          <MathBlock tex="P_{\text{H}_2} = 0.7282 \times 25.27 = 18.40\text{ atm}" />
          <MathBlock tex="P_{\text{N}_2} = 0.2554 \times 25.27 = 6.45\text{ atm}, \qquad P_{\text{NH}_3} = 0.0165 \times 25.27 = 0.417\text{ atm}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="P_m = 25.27\text{ atm};\; P_{\text{H}_2} = 18.40,\; P_{\text{N}_2} = 6.45,\; P_{\text{NH}_3} = 0.417\text{ atm}" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৩ */}
        <ProblemEntry
          num="৩"
          tag="বায়ুতে জলীয়বাষ্পের আংশিক চাপ"
          hideAll={practiceMode}
          question={
            <>
              গরমকালে বায়ুতে <MathInline tex="25^\circ\text{C}" />-এ জলীয়বাষ্পের মোল ভগ্নাংশ <MathInline tex="0.0287" /> এবং
              বায়ুর মোট চাপ <MathInline tex="0.977\text{ atm}" /> হলো। বায়ুতে জলীয়বাষ্পের আংশিক চাপ কত?
            </>
          }
          diagram={<ProblemApparatusSVG type="humid-barometer" />}
        >
          <p>
            <strong>দেওয়া আছে:</strong> <MathInline tex="X_{\text{H}_2\text{O}} = 0.0287" /> এবং মোট চাপ{' '}
            <MathInline tex="P_m = 0.977\text{ atm}" />।
          </p>
          <MathBlock tex="P_{\text{H}_2\text{O}} = X_{\text{H}_2\text{O}} \times P_m = 0.0287 \times 0.977 = 0.02804 \approx 0.028\text{ atm}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: জলীয়বাষ্পের আংশিক চাপ <MathInline tex="= 0.028\text{ atm}" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৪ */}
        <ProblemEntry
          num="৪"
          tag="শূন্য ফ্লাস্কে মিশ্রণ"
          hideAll={practiceMode}
          question={
            <>
              স্থির তাপমাত্রায় <MathInline tex="30\text{ cm(Hg)}" /> চাপে <MathInline tex="200\text{ cm}^3\text{ H}_2" /> গ্যাস
              এবং <MathInline tex="40\text{ cm(Hg)}" /> চাপে <MathInline tex="300\text{ cm}^3\text{ N}_2" /> গ্যাসকে{' '}
              <MathInline tex="400\text{ cm}^3" /> আয়তনের শূন্য ফ্লাস্কে রাখা হলো। উপাদান গ্যাসের আংশিক চাপ ও মিশ্রণের মোট চাপ কত?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="evacuated-manifold"
              data={{
                sources: [
                  { title: 'পাত্র ১ (H₂)', line1: 'V₁ = 200 cm³', line2: 'P₁ = 30 cm(Hg)', color: '#0284c7' },
                  { title: 'পাত্র ২ (N₂)', line1: 'V₂ = 300 cm³', line2: 'P₂ = 40 cm(Hg)', color: '#4f46e5' },
                ],
                targetVol: 'V = 400 cm³',
                targetNote: 'আগে শূন্য ফ্লাস্ক',
                results: [
                  { text: 'ফ্লাস্কে চাপ:', bold: true },
                  { text: 'P(H₂) = 15 cm(Hg)', color: '#0284c7' },
                  { text: 'P(N₂) = 30 cm(Hg)', color: '#4f46e5' },
                  { text: 'মোট P = 45 cm(Hg)', bold: true, color: '#0d9488' },
                ],
              }}
            />
          }
        >
          <p><strong>ধাপ ১ — প্রতিটি গ্যাসের আংশিক চাপ (<MathInline tex="P_i = \frac{P_{\text{initial}} V_{\text{initial}}}{V}" />):</strong></p>
          <MathBlock tex="P_{\text{H}_2} = \frac{30 \times 200}{400} = \frac{6000}{400} = 15\text{ cm(Hg)}" />
          <MathBlock tex="P_{\text{N}_2} = \frac{40 \times 300}{400} = \frac{12000}{400} = 30\text{ cm(Hg)}" />
          <p><strong>ধাপ ২ — মিশ্রণের মোট চাপ:</strong></p>
          <MathBlock tex="P_m = P_{\text{H}_2} + P_{\text{N}_2} = 15 + 30 = 45\text{ cm(Hg)}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="P_{\text{H}_2} = 15\text{ cm(Hg)},\; P_{\text{N}_2} = 30\text{ cm(Hg)},\; P_m = 45\text{ cm(Hg)}" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৫ */}
        <ProblemEntry
          num="৫"
          tag="একক রূপান্তর ও শূন্য ফ্লাস্ক"
          hideAll={practiceMode}
          question={
            <>
              স্থির তাপমাত্রায় ও <MathInline tex="1\text{ atm}" /> চাপে <MathInline tex="250\text{ mL N}_2" /> গ্যাস এবং{' '}
              <MathInline tex="600\text{ mm(Hg)}" /> চাপে <MathInline tex="500\text{ mL O}_2" /> গ্যাসকে{' '}
              <MathInline tex="1\text{ L}" /> ফ্লাস্কে ভর্তি করা হলো। ওই গ্যাস মিশ্রণের চাপ কত হবে?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="evacuated-manifold"
              data={{
                sources: [
                  { title: 'পাত্র ১ (N₂)', line1: 'V₁ = 250 mL', line2: '1 atm → 760 mm(Hg)', color: '#4f46e5' },
                  { title: 'পাত্র ২ (O₂)', line1: 'V₂ = 500 mL', line2: 'P₂ = 600 mm(Hg)', color: '#0284c7' },
                ],
                targetVol: 'V = 1000 mL',
                targetNote: '1 L ফ্লাস্ক',
                results: [
                  { text: 'একক রূপান্তর:', bold: true },
                  { text: '1 atm = 760 mm(Hg)', color: '#b45309' },
                  { text: 'Pₘ = 490 mm(Hg)', bold: true, color: '#059669' },
                  { text: '= 0.645 atm', bold: true, color: '#4f46e5' },
                ],
              }}
            />
          }
        >
          <p>
            <strong>একক সমতা:</strong> <MathInline tex="P_1 = 1\text{ atm} = 760\text{ mm(Hg)}" />,{' '}
            <MathInline tex="V_1 = 250\text{ mL}" />, <MathInline tex="P_2 = 600\text{ mm(Hg)}" />,{' '}
            <MathInline tex="V_2 = 500\text{ mL}" /> এবং <MathInline tex="V = 1\text{ L} = 1000\text{ mL}" />।
          </p>
          <MathBlock tex="P_m = \frac{P_1 V_1 + P_2 V_2}{V} = \frac{(760 \times 250) + (600 \times 500)}{1000} = \frac{190000 + 300000}{1000} = 490\text{ mm(Hg)}" />
          <MathBlock tex="\text{atm এককে: } P_m = \frac{490}{760} = 0.645\text{ atm}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="490\text{ mm(Hg)}" /> বা <MathInline tex="0.645\text{ atm}" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৬ */}
        <ProblemEntry
          num="৬"
          tag="STP আয়তন থেকে আংশিক চাপ"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="27^\circ\text{C}" /> তাপমাত্রায় ও <MathInline tex="1\text{ atm}" /> চাপে{' '}
              <MathInline tex="20\text{ L}" /> পাত্রে কিছু <MathInline tex="\text{N}_2" /> ও <MathInline tex="\text{O}_2" /> গ্যাস
              ভর্তি করা হলো। মিশ্রিত <MathInline tex="\text{O}_2" /> গ্যাসের আয়তন STP-তে <MathInline tex="16.8\text{ L}" /> হলে
              ওই মিশ্রণে <MathInline tex="\text{O}_2" /> গ্যাসের আংশিক চাপ কত?
            </>
          }
          diagram={<ProblemApparatusSVG type="stp-transfer" />}
        >
          <p>
            <strong>কৌশল:</strong> মোট চাপ <MathInline tex="1\text{ atm}" /> এখানে বাড়তি তথ্য। সরাসরি{' '}
            <MathInline tex="\text{O}_2" />-এর মোল সংখ্যা বের করে <MathInline tex="P_{\text{O}_2} = \frac{nRT}{V}" /> বসাব।
          </p>
          <p><strong>ধাপ ১ — STP থেকে মোল সংখ্যা:</strong></p>
          <MathBlock tex="n_{\text{O}_2} = \frac{16.8\text{ L}}{22.4\text{ L mol}^{-1}} = 0.75\text{ mol}" />
          <p><strong>ধাপ ২ — <MathInline tex="20\text{ L}" /> পাত্রে আংশিক চাপ (<MathInline tex="T = 300\text{ K}, R = 0.082" />):</strong></p>
          <MathBlock tex="P_{\text{O}_2} = \frac{n_{\text{O}_2} R T}{V} = \frac{0.75 \times 0.082 \times 300}{20} = \frac{18.45}{20} = 0.9225\text{ atm}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="P_{\text{O}_2} = 0.9225\text{ atm}" /> (প্রায় <MathInline tex="0.922\text{ atm}" />)</span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৭ */}
        <ProblemEntry
          num="৭"
          tag="পানির ওপর গ্যাস সংগ্রহ ও ভর"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="17^\circ\text{C}" /> তাপমাত্রায় এবং <MathInline tex="99.99\text{ kPa}" /> চাপে{' '}
              <MathInline tex="0.058\text{ m}^3\text{ H}_2" /> গ্যাসকে পানির ওপর সংগ্রহ করা হলো।{' '}
              <MathInline tex="17^\circ\text{C}" />-এ জলীয়বাষ্পের চাপ <MathInline tex="3.27\text{ kPa}" /> হলে প্রমাণ অবস্থায়
              ওই <MathInline tex="\text{H}_2" /> গ্যাসের আয়তন ও ভর কত?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="pneumatic-trough"
              data={{
                gas: 'H₂',
                v1: '0.058 m³',
                tempC: '17',
                pTotal: '99.99 kPa',
                f: '3.27 kPa',
                pDry: '96.72 kPa',
                p2: '101.325 kPa',
                v2: '0.0521 m³',
                mass: '4.69 g',
              }}
            />
          }
        >
          <p><strong>ধাপ ১ — শুষ্ক <MathInline tex="\text{H}_2" />-এর চাপ ও কেলভিন তাপমাত্রা:</strong></p>
          <MathBlock tex="P_1 = P_{\text{total}} - f = 99.99 - 3.27 = 96.72\text{ kPa}, \qquad T_1 = 17 + 273 = 290\text{ K}" />
          <p><strong>ধাপ ২ — STP-তে (<MathInline tex="P_2 = 101.325\text{ kPa}, T_2 = 273\text{ K}" />) আয়তন:</strong></p>
          <MathBlock tex="V_2 = \frac{P_1 V_1 T_2}{P_2 T_1} = \frac{96.72 \times 0.058 \times 273}{101.325 \times 290} = \frac{1531.464}{29384.25} = 0.05212\text{ m}^3 = 52.12\text{ L}" />
          <p><strong>ধাপ ৩ — <MathInline tex="\text{H}_2" /> গ্যাসের ভর (STP-তে <MathInline tex="22.4\text{ L} = 2.016\text{ g}" />):</strong></p>
          <MathBlock tex="w = \frac{2.016 \times 52.12}{22.4} = 4.69\text{ g} \quad (0.052\text{ m}^3\text{ ধরলে } 4.68\text{ g})" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: আয়তন <MathInline tex="= 0.0521\text{ m}^3" /> এবং ভর <MathInline tex="= 4.69\text{ g}" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৮ */}
        <ProblemEntry
          num="৮"
          tag="পানির ওপর O₂ সংগ্রহ ও ভর"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="17^\circ\text{C}" /> তাপমাত্রায় ও <MathInline tex="770\text{ mm(Hg)}" /> চাপে{' '}
              <MathInline tex="600\text{ mL O}_2" /> গ্যাসকে পানির ওপর সংগ্রহ করা হলো। STP-তে ওই গ্যাসের আয়তন ও ভর কত?
              [<MathInline tex="17^\circ\text{C}" />-এ জলীয়বাষ্পের চাপ <MathInline tex="14.5\text{ mm(Hg)}" />]
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="pneumatic-trough"
              data={{
                gas: 'O₂',
                v1: '600 mL',
                tempC: '17',
                pTotal: '770 mm(Hg)',
                f: '14.5 mm(Hg)',
                pDry: '755.5 mm(Hg)',
                p2: '760 mm(Hg)',
                v2: '561.48 mL',
                mass: '0.802 g',
              }}
            />
          }
        >
          <p><strong>ধাপ ১ — শুষ্ক <MathInline tex="\text{O}_2" />-এর চাপ:</strong></p>
          <MathBlock tex="P_1 = 770 - 14.5 = 755.5\text{ mm(Hg)}, \qquad T_1 = 17 + 273 = 290\text{ K}" />
          <p><strong>ধাপ ২ — STP-তে (<MathInline tex="P_2 = 760\text{ mm(Hg)}, T_2 = 273\text{ K}" />) আয়তন:</strong></p>
          <MathBlock tex="V_2 = \frac{755.5 \times 600 \times 273}{760 \times 290} = \frac{123750900}{220400} = 561.48\text{ mL}" />
          <p><strong>ধাপ ৩ — ভর (STP-তে <MathInline tex="22400\text{ mL O}_2 = 32\text{ g}" />):</strong></p>
          <MathBlock tex="w = \frac{32 \times 561.48}{22400} = 0.802\text{ g}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: আয়তন <MathInline tex="= 561.48\text{ mL}" /> এবং ভর <MathInline tex="= 0.802\text{ g}" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ৯ */}
        <ProblemEntry
          num="৯"
          tag="ভরের বাড়তি তথ্য (ফাঁদ)"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="25^\circ\text{C}" />-এ ও <MathInline tex="50\text{ kPa}" /> চাপে{' '}
              <MathInline tex="8.885\text{ g X}" /> গ্যাস <MathInline tex="10\text{ dm}^3" /> এবং{' '}
              <MathInline tex="200\text{ kPa}" /> চাপে <MathInline tex="2.423\text{ g Y}" /> গ্যাস{' '}
              <MathInline tex="1.0\text{ dm}^3" /> আয়তন দখল করে। <MathInline tex="25^\circ\text{C}" />-এ{' '}
              <MathInline tex="2\text{ dm}^3" /> পাত্রে X ও Y মিশ্রিত করলে মোট চাপ কত?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="evacuated-manifold"
              data={{
                sources: [
                  { title: 'X গ্যাস (বড় পাত্র)', line1: 'P₁ = 50 kPa, V₁ = 10 dm³', line2: '8.885 g (ভরের দরকার নেই!)', color: '#0284c7' },
                  { title: 'Y গ্যাস (ছোট পাত্র)', line1: 'P₂ = 200 kPa, V₂ = 1.0 dm³', line2: '2.423 g (ভরের দরকার নেই!)', color: '#db2777' },
                ],
                targetVol: 'V = 2 dm³',
                targetNote: '25°C স্থির তাপমাত্রা',
                results: [
                  { text: '২ dm³ পাত্রে চাপ:', bold: true },
                  { text: 'P(X) = 250 kPa', color: '#0284c7' },
                  { text: 'P(Y) = 100 kPa', color: '#db2777' },
                  { text: 'মোট P = 350 kPa', bold: true, color: '#0d9488' },
                ],
              }}
            />
          }
        >
          <p>
            <strong>স্মার্ট কৌশল:</strong> তাপমাত্রা স্থির (<MathInline tex="25^\circ\text{C}" />) এবং উভয়ের{' '}
            <MathInline tex="P, V" /> জানা থাকায় ভরের কোনো প্রয়োজনই নেই!
          </p>
          <MathBlock tex="P_m = \frac{P_1 V_1 + P_2 V_2}{V} = \frac{(50 \times 10) + (200 \times 1.0)}{2} = \frac{500 + 200}{2} = \frac{700}{2} = 350\text{ kPa}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: গ্যাস মিশ্রণের মোট চাপ <MathInline tex="= 350\text{ kPa}" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ১০ */}
        <ProblemEntry
          num="১০"
          tag="ডাল্টন সূত্র যাচাই (উচ্চতর দক্ষতা)"
          hideAll={practiceMode}
          question={
            <>
              কক্ষতাপমাত্রায় <MathInline tex="400\text{ mL}" /> পাত্রে <MathInline tex="1.0\text{ atm}" /> চাপে{' '}
              <MathInline tex="\text{N}_2" /> এবং <MathInline tex="450\text{ mL}" /> অপর পাত্রে{' '}
              <MathInline tex="1.5\text{ atm}" /> চাপে <MathInline tex="\text{O}_2" /> আছে। উভয় পাত্রকে সংযোগ দিলে মোট চাপ{' '}
              <MathInline tex="0.9\text{ atm}" /> পাওয়া গেলে তা ডাল্টনের সূত্র অনুসরণ করে কিনা বিশ্লেষণ করো।
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="stopcock-bulbs"
              data={{
                left: { title: 'N₂ পাত্র', lines: ['V₁ = 400 mL', 'P₁ = 1.0 atm'] },
                right: { title: 'O₂ পাত্র', lines: ['V₂ = 450 mL', 'P₂ = 1.5 atm'] },
                centerTop: 'সংযোগ খোলা',
                centerBottom: 'V = 850 mL',
                panelTitle: 'প্রেশার গেজ যাচাই:',
                accent: '#dc2626',
                panelLines: [
                  { text: 'ডাল্টন সূত্রমতে: 1.265 atm', color: '#059669', bold: true },
                  { text: 'পর্যবেক্ষিত চাপ: 0.9 atm', color: '#dc2626', bold: true },
                  { text: '1.265 ≠ 0.9 → সূত্র মানে না!', color: '#dc2626', bold: true },
                ],
              }}
            />
          }
        >
          <p><strong>ধাপ ১ — সংযোগ দিলে মোট আয়তন:</strong> <MathInline tex="V = 400 + 450 = 850\text{ mL}" />।</p>
          <p><strong>ধাপ ২ — ডাল্টন সূত্রমতে হিসাবকৃত চাপ:</strong></p>
          <MathBlock tex="P_m = \frac{(1.0 \times 400) + (1.5 \times 450)}{850} = \frac{400 + 675}{850} = \frac{1075}{850} = 1.265\text{ atm}" />
          <p>
            <strong>বিশ্লেষণ:</strong> হিসাবকৃত চাপ <MathInline tex="1.265\text{ atm}" />, কিন্তু পর্যবেক্ষিত চাপ{' '}
            <MathInline tex="0.9\text{ atm}" />। যেহেতু <MathInline tex="1.265 \neq 0.9" />, তাই পর্যবেক্ষিত চাপ ডাল্টনের
            আংশিক চাপ সূত্র অনুসরণ করে না।
          </p>
          <p className="font-semibold flex justify-between">
            <span>উত্তর: নির্ণীত চাপ <MathInline tex="1.265\text{ atm}" />; ডাল্টনের সূত্র অনুসরণ করে না।</span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ১১ */}
        <ProblemEntry
          num="১১"
          tag="স্টপকক সংযোগ মিশ্রণ"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="700\text{ mL}" /> পাত্র <MathInline tex="70\text{ cm(Hg)}" /> চাপে অ্যামোনিয়া এবং{' '}
              <MathInline tex="500\text{ mL}" /> পাত্র <MathInline tex="80\text{ cm(Hg)}" /> চাপে নাইট্রোজেন দ্বারা পূর্ণ আছে।
              তাপমাত্রা স্থির রেখে স্টপকক খুলে দিলে মিশ্রিত গ্যাসের চাপ কত হবে?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="stopcock-bulbs"
              data={{
                left: { title: 'NH₃ পাত্র', lines: ['V₁ = 700 mL', 'P₁ = 70 cm(Hg)'] },
                right: { title: 'N₂ পাত্র', lines: ['V₂ = 500 mL', 'P₂ = 80 cm(Hg)'] },
                centerTop: 'স্টপকক খোলা',
                centerBottom: 'V = 1200 mL',
                panelTitle: 'মিশ্রণের মোট চাপ:',
                accent: '#0d9488',
                panelLines: [
                  { text: 'মোট আয়তন = 700 + 500' },
                  { text: '= 1200 mL' },
                  { text: 'Pₘ = 89000 / 1200' },
                  { text: '= 74.17 cm(Hg)', color: '#0d9488', bold: true },
                ],
              }}
            />
          }
        >
          <p><strong>মোট আয়তন:</strong> <MathInline tex="V = V_1 + V_2 = 700 + 500 = 1200\text{ mL}" />।</p>
          <MathBlock tex="P_m = \frac{(70 \times 700) + (80 \times 500)}{1200} = \frac{49000 + 40000}{1200} = \frac{89000}{1200} = 74.17\text{ cm(Hg)}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="74.17\text{ cm(Hg)}" /> (প্রায়)</span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ১২ */}
        <ProblemEntry
          num="১২"
          tag="পানির ওপর O₂ সংগ্রহ (kPa)"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="17^\circ\text{C}" /> তাপমাত্রায় ও <MathInline tex="105\text{ kPa}" /> চাপে{' '}
              <MathInline tex="600\text{ mL}" /> অক্সিজেন গ্যাসকে পানির ওপর সংগ্রহ করা হলো। STP-তে এর আয়তন কত হবে?
              [<MathInline tex="17^\circ\text{C}" />-এ জলীয়বাষ্পের চাপ <MathInline tex="3.25\text{ kPa}" />]
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="pneumatic-trough"
              data={{
                gas: 'O₂',
                v1: '600 mL',
                tempC: '17',
                pTotal: '105 kPa',
                f: '3.25 kPa',
                pDry: '101.75 kPa',
                p2: '101.325 kPa',
                v2: '567.197 mL',
              }}
            />
          }
        >
          <p><strong>ধাপ ১ — শুষ্ক <MathInline tex="\text{O}_2" />-এর চাপ:</strong></p>
          <MathBlock tex="P_1 = 105 - 3.25 = 101.75\text{ kPa}, \qquad T_1 = 17 + 273 = 290\text{ K}" />
          <p><strong>ধাপ ২ — STP-তে (<MathInline tex="P_2 = 101.325\text{ kPa}, T_2 = 273\text{ K}" />) আয়তন:</strong></p>
          <MathBlock tex="V_2 = \frac{101.75 \times 600 \times 273}{101.325 \times 290} = \frac{16666650}{29384.25} = 567.197\text{ mL}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="567.197\text{ mL}" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ১৩ */}
        <ProblemEntry
          num="১৩"
          tag="পানির ওপর সংগ্রহ + একক ফাঁদ"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="17^\circ\text{C}" /> তাপমাত্রায় ও <MathInline tex="0.95\text{ atm}" /> চাপে{' '}
              <MathInline tex="580\text{ mL}" /> হাইড্রোজেন গ্যাস পানির ওপর সংগৃহীত হলো। STP-তে শুষ্ক{' '}
              <MathInline tex="\text{H}_2" />-এর আয়তন নির্ণয় করো। [<MathInline tex="17^\circ\text{C}" />-এ জলীয়বাষ্পের চাপ{' '}
              <MathInline tex="3.26\text{ kPa}" />]
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="pneumatic-trough"
              data={{
                gas: 'H₂',
                v1: '580 mL',
                tempC: '17',
                pTotal: '0.95 atm',
                unitTrap: '0.95×101.325 = 96.259 kPa',
                f: '3.26 kPa',
                pDry: '92.999 kPa',
                p2: '101.325 kPa',
                v2: '501.13 mL',
              }}
            />
          }
        >
          <p><strong>ধাপ ১ — আগে <MathInline tex="\text{atm}" />-কে <MathInline tex="\text{kPa}" /> করে জলীয়বাষ্প বিয়োগ:</strong></p>
          <MathBlock tex="P_{\text{total}} = 0.95 \times 101.325 = 96.259\text{ kPa}" />
          <MathBlock tex="P_1 = 96.259 - 3.26 = 92.999\text{ kPa}, \qquad T_1 = 290\text{ K}" />
          <p><strong>ধাপ ২ — STP-তে শুষ্ক আয়তন:</strong></p>
          <MathBlock tex="V_2 = \frac{92.999 \times 580 \times 273}{101.325 \times 290} = \frac{14725461}{29384.25} = 501.13\text{ mL}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="501.13\text{ mL}" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ১৪ */}
        <ProblemEntry
          num="১৪"
          tag="উল্টো পদ্ধতি: জলীয়বাষ্পের চাপ নির্ণয়"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="15^\circ\text{C}" /> তাপমাত্রায় ও <MathInline tex="750\text{ mm(Hg)}" /> চাপে{' '}
              <MathInline tex="100\text{ mL}" /> কোনো গ্যাস পানির ওপর সংগ্রহ করা হলো। ওই একই পরিমাণ গ্যাস শুষ্ক অবস্থায় STP-তে{' '}
              <MathInline tex="92\text{ mL}" /> আয়তন দখল করে। <MathInline tex="15^\circ\text{C}" /> তাপমাত্রায় জলীয়বাষ্পের চাপ নির্ণয় করো।
            </>
          }
          diagram={<ProblemApparatusSVG type="pneumatic-reverse" />}
        >
          <p><strong>ধাপ ১ — জানা STP অবস্থা থেকে <MathInline tex="15^\circ\text{C}" /> (<MathInline tex="288\text{ K}" />)-এ শুষ্ক গ্যাসের চাপ (<MathInline tex="P_1" />):</strong></p>
          <MathBlock tex="P_1 = \frac{P_2 V_2 T_1}{V_1 T_2} = \frac{760 \times 92 \times 288}{100 \times 273} = \frac{20136960}{27300} = 737.62\text{ mm(Hg)}" />
          <p><strong>ধাপ ২ — মোট চাপ থেকে শুষ্ক চাপ বিয়োগ করে অজানা জলীয়বাষ্পের চাপ (<MathInline tex="f" />):</strong></p>
          <MathBlock tex="f = P_{\text{total}} - P_1 = 750 - 737.62 = 12.38\text{ mm(Hg)}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="15^\circ\text{C}" />-এ জলীয়বাষ্পের চাপ <MathInline tex="= 12.38\text{ mm(Hg)}" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ১৫ */}
        <ProblemEntry
          num="১৫"
          tag="৩টি গ্যাসের মিশ্রণ"
          hideAll={practiceMode}
          question={
            <>
              নির্দিষ্ট তাপমাত্রায় <MathInline tex="95\text{ kPa}" /> চাপে <MathInline tex="0.3\text{ L H}_2" />,{' '}
              <MathInline tex="98\text{ kPa}" /> চাপে <MathInline tex="0.6\text{ L N}_2" /> এবং{' '}
              <MathInline tex="75\text{ kPa}" /> চাপে <MathInline tex="0.4\text{ L O}_2" /> গ্যাসকে{' '}
              <MathInline tex="1.5\text{ L}" /> শূন্য পাত্রে মিশানো হলো। মোট চাপ নির্ণয় করো।
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="evacuated-manifold"
              data={{
                sources: [
                  { title: 'H₂: 95 kPa, 0.3 L', line1: 'P₁V₁ = 28.5 kPa·L', color: '#0284c7' },
                  { title: 'N₂: 98 kPa, 0.6 L', line1: 'P₂V₂ = 58.8 kPa·L', color: '#4f46e5' },
                  { title: 'O₂: 75 kPa, 0.4 L', line1: 'P₃V₃ = 30.0 kPa·L', color: '#059669' },
                ],
                targetVol: 'V = 1.5 L',
                targetNote: 'শূন্য পাত্র',
                results: [
                  { text: 'মোট Σ(PᵢVᵢ):', bold: true },
                  { text: '28.5 + 58.8 + 30.0' },
                  { text: '= 117.3 kPa·L', color: '#0d9488' },
                  { text: 'Pₘ = 78.2 kPa', bold: true, color: '#0d9488' },
                ],
              }}
            />
          }
        >
          <MathBlock tex="P_m = \frac{P_1 V_1 + P_2 V_2 + P_3 V_3}{V} = \frac{(95 \times 0.3) + (98 \times 0.6) + (75 \times 0.4)}{1.5}" />
          <MathBlock tex="P_m = \frac{28.5 + 58.8 + 30.0}{1.5} = \frac{117.3}{1.5} = 78.2\text{ kPa}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: মোট চাপ <MathInline tex="= 78.2\text{ kPa}" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ১৬ */}
        <ProblemEntry
          num="১৬"
          tag="স্থির ২৭°C তাপমাত্রায় মিশ্রণ"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="27^\circ\text{C}" /> তাপমাত্রায় ও <MathInline tex="30\text{ cm(Hg)}" /> চাপে{' '}
              <MathInline tex="200\text{ cm}^3\text{ H}_2" /> এবং <MathInline tex="40\text{ cm(Hg)}" /> চাপে{' '}
              <MathInline tex="300\text{ cm}^3\text{ N}_2" /> গ্যাসকে <MathInline tex="400\text{ cm}^3" /> শূন্য ফ্লাস্কে রাখা
              হলো। ওই তাপমাত্রায় মোট চাপ কত?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="evacuated-manifold"
              data={{
                sources: [
                  { title: 'H₂ (27°C স্থির)', line1: '200 cm³, 30 cm(Hg)', color: '#0284c7' },
                  { title: 'N₂ (27°C স্থির)', line1: '300 cm³, 40 cm(Hg)', color: '#4f46e5' },
                ],
                targetVol: '400 cm³',
                targetNote: 'তাপমাত্রা স্থির (27°C)',
                results: [
                  { text: 'T স্থির থাকায়:', bold: true },
                  { text: '6000 + 12000 = 18000' },
                  { text: '÷ 400 cm³' },
                  { text: 'Pₘ = 45 cm(Hg)', bold: true, color: '#0d9488' },
                ],
              }}
            />
          }
        >
          <p>শুরু ও শেষে তাপমাত্রা একই (<MathInline tex="27^\circ\text{C}" />) বলে সরাসরি:</p>
          <MathBlock tex="P_m = \frac{(30 \times 200) + (40 \times 300)}{400} = \frac{6000 + 12000}{400} = 45\text{ cm(Hg)}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="45\text{ cm(Hg)}" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>

        {/* ১৭ */}
        <ProblemEntry
          num="১৭"
          tag="৩ গ্যাস মিশ্রণ + তাপমাত্রা বৃদ্ধি"
          hideAll={practiceMode}
          question={
            <>
              <MathInline tex="25^\circ\text{C}" /> তাপমাত্রায় ও <MathInline tex="750\text{ mm(Hg)}" /> চাপে{' '}
              <MathInline tex="400\text{ mL N}_2" />, <MathInline tex="750\text{ mm(Hg)}" /> চাপে{' '}
              <MathInline tex="500\text{ mL O}_2" /> এবং <MathInline tex="770\text{ mm(Hg)}" /> চাপে{' '}
              <MathInline tex="100\text{ mL H}_2" />-কে একটি <MathInline tex="2\text{ L}" /> শূন্য পাত্রে প্রবেশ করানো হলো।
              একই তাপমাত্রায় এবং <MathInline tex="30^\circ\text{C}" /> তাপমাত্রায় ওই মিশ্রণের চাপ কত?
            </>
          }
          diagram={
            <ProblemApparatusSVG
              type="heated-tank"
              data={{
                feeds: [
                  { title: 'N₂: 400 mL', sub: '750 mm(Hg)', color: '#4f46e5' },
                  { title: 'O₂: 500 mL', sub: '750 mm(Hg)', color: '#0284c7' },
                  { title: 'H₂: 100 mL', sub: '770 mm(Hg)', color: '#059669' },
                ],
                stage1: { title: 'ধাপ ১ (25°C)', vol: 'V = 2000 mL', val: '376 mm(Hg)' },
                stage2: { title: 'ধাপ ২ (30°C)', sub: 'P₁/T₁ = P₂/T₂', val: '382.31 mm(Hg)' },
              }}
            />
          }
        >
          <p><strong>অংশ (ক) — <MathInline tex="25^\circ\text{C}" /> (<MathInline tex="T_1 = 298\text{ K}" />)-এ মিশ্রণের চাপ (<MathInline tex="V = 2\text{ L} = 2000\text{ mL}" />):</strong></p>
          <MathBlock tex="P_1 = \frac{(750 \times 400) + (750 \times 500) + (770 \times 100)}{2000} = \frac{300000 + 375000 + 77000}{2000} = \frac{752000}{2000} = 376\text{ mm(Hg)}" />
          <p><strong>অংশ (খ) — <MathInline tex="30^\circ\text{C}" /> (<MathInline tex="T_2 = 303\text{ K}" />)-এ স্থির আয়তনে গে-লুসাক সূত্র:</strong></p>
          <MathBlock tex="\frac{P_1}{T_1} = \frac{P_2}{T_2} \implies P_2 = \frac{376 \times 303}{298} = \frac{113928}{298} = 382.31\text{ mm(Hg)}" />
          <p className="font-semibold flex justify-between">
            <span>উত্তর: <MathInline tex="25^\circ\text{C}" />-এ <MathInline tex="376\text{ mm(Hg)}" /> এবং <MathInline tex="30^\circ\text{C}" />-এ <MathInline tex="382.31\text{ mm(Hg)}" /></span>
            <span>∎</span>
          </p>
        </ProblemEntry>
      </div>
    </div>
  );
}
