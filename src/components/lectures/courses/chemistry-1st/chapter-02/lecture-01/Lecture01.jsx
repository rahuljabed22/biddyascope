"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import AtomVsMoleculeSim from './animations/AtomVsMoleculeSim.jsx';
import AtomBuilderSim from './animations/AtomBuilderSim.jsx';
import MoleAmuMatchingSim from './animations/MoleAmuMatchingSim.jsx';
import AvgAtomicMassSim from './animations/AvgAtomicMassSim.jsx';
import IsoFamilySim from './animations/IsoFamilySim.jsx';
import ThomsonVsRutherfordSim from './animations/ThomsonVsRutherfordSim.jsx';
import RutherfordForcesSim from './animations/RutherfordForcesSim.jsx';
import MaxwellCollapseSim from './animations/MaxwellCollapseSim.jsx';
import {
  BohrStaircaseSim,
  StandingWaveSim,
  QuantumJumpSpectrumSim,
} from './animations/BohrPostulatesSims.jsx';
import { LECTURE_01_QUIZ } from './quizData.js';

function Heading({ id, children }) {
  return (
    <h2
      id={id}
      className="scroll-mt-20 pt-8 pb-2.5 mb-4 text-xl sm:text-2xl font-bold text-[var(--fg)] border-b border-[var(--card-border)]"
    >
      {children}
    </h2>
  );
}

function SubHeading({ children }) {
  return <h3 className="pt-4 pb-1 text-base sm:text-lg font-bold text-[var(--fg)]">{children}</h3>;
}

export default function Lecture01({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ১</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          পরমাণুর মূল কণিকা, মোল–amu, আইসোটোপ ও পরমাণু মডেল (রাদারফোর্ড ও বোর)
        </h1>
      </header>

      {/* SECTION 1: ATOM VS MOLECULE */}
      <Heading id="atom-vs-molecule">১. পরমাণু ও অণুর পার্থক্য</Heading>

      <p>
        রসায়ন শুরু করার আগে দুটি মৌলিক শব্দের পার্থক্য জলের মতো পরিষ্কার হওয়া দরকার—<strong>পরমাণু (Atom)</strong> এবং{' '}
        <strong>অণু (Molecule)</strong>। সহজ ভাষায়, পরমাণু হলো একটি একক <strong>লেগো ইট</strong> (বা একটি অক্ষর: ‘ক’, ‘ল’, ‘ম’),
        আর অণু হলো একাধিক ইট জোড়া লেগে তৈরি <strong>সম্পূর্ণ জিনিস</strong> (বা একটি শব্দ: ‘কলম’)।
      </p>

      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong>পরমাণু (Atom):</strong> মৌলিক পদার্থের ক্ষুদ্রতম কণা, যা রাসায়নিক বিক্রিয়ায় সরাসরি অংশ নেয়। অধিকাংশ পরমাণু
          একা স্থিতিশীল থাকতে পারে না।
        </li>
        <li>
          <strong>অণু (Molecule):</strong> দুই বা ততোধিক পরমাণু রাসায়নিক বন্ধনে যুক্ত হয়ে স্বাধীনভাবে বিচরণশীল যে কণা গঠন করে,
          তাকে অণু বলে। একই মৌলের পরমাণু যুক্ত হলে <strong>মৌলিক অণু</strong> (<MathInline tex="\text{H}_2, \text{O}_2, \text{N}_2, \text{O}_3" />)
          এবং ভিন্ন মৌলের পরমাণু যুক্ত হলে <strong>যৌগিক অণু</strong> (<MathInline tex="\text{H}_2\text{O}, \text{CO}_2" />) তৈরি হয়।
        </li>
        <li>
          <strong>ব্যতিক্রম (এক-পরমাণুক অণু):</strong> নিষ্ক্রিয় গ্যাস (<MathInline tex="\text{He, Ne, Ar}" />) ও ধাতু
          (<MathInline tex="\text{Na, Fe, Cu}" />) একা একাই স্থিতিশীল—তাই এদের একটি পরমাণুই একটি স্বাধীন অণু হিসেবে কাজ করে।
        </li>
      </ul>

      <AtomVsMoleculeSim />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>বৈশিষ্ট্য</th>
              <th>পরমাণু (Atom)</th>
              <th>অণু (Molecule)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">গঠন</td>
              <td>মৌলের ক্ষুদ্রতম একক কণা</td>
              <td>২ বা ততোধিক পরমাণু বন্ধনে যুক্ত হয়ে গঠিত</td>
            </tr>
            <tr>
              <td className="font-semibold">স্বাধীন অস্তিত্ব</td>
              <td>সাধারণত নেই (নিষ্ক্রিয় গ্যাস ছাড়া)</td>
              <td>আছে (প্রকৃতিতে স্বাধীনভাবে থাকে)</td>
            </tr>
            <tr>
              <td className="font-semibold">রাসায়নিক বিক্রিয়া</td>
              <td>সরাসরি অংশগ্রহণ করে</td>
              <td>আগে ভেঙে পরমাণু হয়ে বিক্রিয়ায় অংশ নেয়</td>
            </tr>
            <tr>
              <td className="font-semibold">প্রকাশের ধরন</td>
              <td>প্রতীক দিয়ে (<MathInline tex="\text{H, O, Cl}" />)</td>
              <td>সংকেত দিয়ে (<MathInline tex="\text{H}_2, \text{O}_2, \text{H}_2\text{O}" />)</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 2: FUNDAMENTAL PARTICLES & NOTATION */}
      <Heading id="fundamental-particles">২. পরমাণুর মূল কণিকা ও প্রতীক</Heading>

      <p>
        খ্রিষ্টপূর্ব ৪৬০ অব্দে গ্রিক দার্শনিক লুসিপাস ও ডেমোক্রিটাস এবং প্রাচীন ভারতের আচার্য কণাদ বলেছিলেন পদার্থ অবিভাজ্য কণা
        দিয়ে তৈরি; ১৮০৩ সালে জন ডাল্টনও একই মত দেন। কিন্তু ১৯১১ সালে রাদারফোর্ড প্রমাণ করেন—পরমাণু অবিভাজ্য নয়। একটি হাইড্রোজেন
        পরমাণুর ব্যাস মাত্র <MathInline tex="0.1\text{ nm}" /> (<MathInline tex="10^{-10}\text{ m}" />)—অর্থাৎ পাশাপাশি{' '}
        <strong>১,০০০ কোটি</strong> হাইড্রোজেন পরমাণু সাজালে লম্বায় মাত্র <strong>১ মিটার</strong> হবে।
      </p>

      <p>পরমাণুকে ভেঙে পাওয়া প্রায় ২০০টি সূক্ষ্ম কণাকে প্রধানত <strong>৩ ভাগে</strong> ভাগ করা হয়:</p>

      <SubHeading>(ক) স্থায়ী মূল কণিকা (ইলেকট্রন, প্রোটন ও নিউট্রন)</SubHeading>
      <p>
        সব মৌলের পরমাণুতেই এই ৩টি কণা স্থায়ী উপাদান হিসেবে থাকে (ব্যতিক্রম: সাধারণ হাইড্রোজেন বা প্রোটিয়াম{' '}
        <MathInline tex="^1_1\text{H}" />-এ কোনো নিউট্রন নেই)।
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>বৈশিষ্ট্য</th>
              <th>ইলেকট্রন (<MathInline tex="e^-" />)</th>
              <th>প্রোটন (<MathInline tex="p" /> বা <MathInline tex="\text{H}^+" />)</th>
              <th>নিউট্রন (<MathInline tex="n" />)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">আবিষ্কারক ও সাল</td>
              <td>জে. জে. থমসন (১৮৯৭); নামকরণ: স্টোনী</td>
              <td>গোল্ডস্টাইন (১৮৮৬); রাদারফোর্ড (১৯১১)</td>
              <td>জেমস চ্যাডউইক (১৯৩২)</td>
            </tr>
            <tr>
              <td className="font-semibold">অবস্থান</td>
              <td>নিউক্লিয়াসের বাইরে কক্ষপথে</td>
              <td>নিউক্লিয়াসের ভেতরে</td>
              <td>নিউক্লিয়াসের ভেতরে</td>
            </tr>
            <tr>
              <td className="font-semibold">আপেক্ষিক ও প্রকৃত চার্জ</td>
              <td><MathInline tex="-1" /> (<MathInline tex="-1.602 \times 10^{-19}\text{ C}" />)</td>
              <td><MathInline tex="+1" /> (<MathInline tex="+1.602 \times 10^{-19}\text{ C}" />)</td>
              <td><MathInline tex="0" /> (নিরপেক্ষ)</td>
            </tr>
            <tr>
              <td className="font-semibold">প্রকৃত ভর</td>
              <td><MathInline tex="9.11 \times 10^{-31}\text{ kg}" /></td>
              <td><MathInline tex="1.6725 \times 10^{-27}\text{ kg}" /></td>
              <td><MathInline tex="1.675 \times 10^{-27}\text{ kg}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">amu এককে ভর</td>
              <td><MathInline tex="0.000549\text{ amu}" /> (<MathInline tex="\frac{1}{1838}" /> ভাগ)</td>
              <td><MathInline tex="1.0072\text{ amu}" /></td>
              <td><MathInline tex="1.008665\text{ amu}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">১ মোলের ভর</td>
              <td><MathInline tex="5.4885 \times 10^{-4}\text{ g}" /></td>
              <td><MathInline tex="1.00734\text{ g}" /></td>
              <td><MathInline tex="1.0088\text{ g}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">আপেক্ষিক চার্জ (<MathInline tex="e/m" />)</td>
              <td><MathInline tex="1.76 \times 10^{11}\text{ C kg}^{-1}" /></td>
              <td><MathInline tex="9.58 \times 10^{7}\text{ C kg}^{-1}" /></td>
              <td><MathInline tex="0" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="tip" title="চার্জ, ভর ও আপেক্ষিক চার্জ (e/m)-এর জরুরি সম্পর্ক">
        <p>
          ফ্যারাডের তড়িৎ বিশ্লেষণ থেকে <MathInline tex="1\text{ mol}" /> ইলেকট্রনের চার্জ{' '}
          <MathInline tex="96500\text{ C}" />, তাই{' '}
          <MathInline tex="e = \frac{96500}{6.023 \times 10^{23}} = 1.602 \times 10^{-19}\text{ C}" /> (বা{' '}
          <MathInline tex="4.8 \times 10^{-10}\text{ esu}" />)। আর মিলিকানের <MathInline tex="e" /> ও থমসনের{' '}
          <MathInline tex="e/m" /> ভাগ করে পাওয়া যায় <MathInline tex="m = \frac{e}{e/m} = 9.11 \times 10^{-28}\text{ g}" />।
        </p>
        <p>
          <strong>আপেক্ষিক চার্জ (<MathInline tex="e/m" />) বৃদ্ধির ক্রম:</strong>{' '}
          <MathInline tex="\text{নিউট্রন }(0) < \alpha\text{-কণা }(4.78\times 10^7) < \text{প্রোটন }(9.58\times 10^7) < \text{ইলেকট্রন }(1.76\times 10^{11})\ \text{C kg}^{-1}" />।
        </p>
      </Callout>

      <SubHeading>(খ) অস্থায়ী ও কম্পোজিট মূল কণিকা</SubHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h4 className="font-bold text-[var(--fg)] mb-1.5">অস্থায়ী মূল কণিকা (Temporary)</h4>
          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
            সৃষ্টির মুহূর্তেই ধ্বংস হয়ে অন্য কণায় রূপান্তরিত হয়: <strong>পজিট্রন</strong> (<MathInline tex="^0_{+1}e^+" />,
            ডি এন্ডারসন), <strong>নিউট্রিনো</strong> (<MathInline tex="\nu" />, ফার্মি), <strong>অ্যান্টি-প্রোটন</strong>
            (সেগার ও চেম্বারলেইন), <strong>পাই-মেসন</strong> (<MathInline tex="\pi^0, \pi^+, \pi^-" />, ভর ইলেকট্রনের ২৭৫ গুণ,
            ইউকাওয়া), <strong>মিউ-মেসন</strong> (ভর ২১০ গুণ), বোসন ও গ্র্যাভিটন।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h4 className="font-bold text-[var(--fg)] mb-1.5">কম্পোজিট কণিকা (Composite)</h4>
          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
            একাধিক স্থায়ী কণা যুক্ত হয়ে গঠিত ২টি ভারী কণা: (১) <strong>আলফা কণা</strong> (<MathInline tex="^4_2\text{He}^{2+}" />:
            ২টি প্রোটন + ২টি নিউট্রন) এবং (২) <strong>ডিউটেরন কণা</strong> (<MathInline tex="^2_1\text{H}^+" />:
            ১টি প্রোটন + ১টি নিউট্রন)।
          </p>
        </div>
      </div>

      <SubHeading>(গ) পারমাণবিক সংখ্যা, ভরসংখ্যা ও প্রতীক লেখার নিয়ম</SubHeading>
      <MathBlock tex="^A_Z\text{X}^{\pm c} \qquad \text{যেখানে } Z = p,\quad A = p + n,\quad n = A - Z" />
      <p>
        মসলে (১৯১৩) পারমাণবিক সংখ্যা (<MathInline tex="Z" />) নির্ণয়ের পদ্ধতি দেন। পরমাণুর নিউক্লিয়াস অত্যন্ত ঘন—এর ঘনত্ব প্রায়{' '}
        <MathInline tex="2.4 \times 10^{17}\text{ kg m}^{-3}" />। ক্যাটায়নে (<MathInline tex="+" />) ইলেকট্রন কমে (
        <MathInline tex="e^- = Z - c" />), আর অ্যানায়নে (<MathInline tex="-" />) ইলেকট্রন বাড়ে (
        <MathInline tex="e^- = Z + c" />)। যৌগমূলকের ক্ষেত্রে সব পরমাণুর মোট ইলেকট্রনের সাথে চার্জ বিয়োগ (ধনাত্মক মূলক, যেমন{' '}
        <MathInline tex="\text{NH}_4^+ = 7+4-1 = 10" />) বা যোগ (ঋণাত্মক মূলক, যেমন{' '}
        <MathInline tex="\text{NO}_3^- = 7+24+1 = 32" />, <MathInline tex="\text{PO}_4^{3-} = 15+32+3 = 50" />) করতে হয়।
      </p>

      <AtomBuilderSim isDark={isDark} />

      {/* SECTION 3: MOLE BRIDGE, AMU & AVG ATOMIC MASS */}
      <Heading id="mole-amu-avg">৩. মোল ব্রিজ, amu ও গড় পারমাণবিক ভর</Heading>

      <p>
        অনেকেরই একটি বড় প্রশ্ন জাগে: ১টি কার্বন পরমাণু তো অতি ক্ষুদ্র, তাহলে <strong>১৪ গ্রাম</strong>{' '}
        <MathInline tex="^{14}_6\text{C}" />-এ ঠিক <MathInline tex="6.023 \times 10^{23}" />টি পরমাণু থাকে কীভাবে?
      </p>

      <Callout type="analogy" title="১টি চালের দানা বনাম ১ মোল (বিশাল ডজন) এবং amu-এর সোনালি সূত্র">
        <p>
          ১টি পরমাণু হলো <strong>১টি চালের দানার</strong> মতো—এর ভর গ্রামে মাপলে অকল্পনীয় ছোট সংখ্যা আসে। তাই বিজ্ঞানীরা একটি{' '}
          <MathInline tex="^{12}\text{C}" /> পরমাণুর ভরের <MathInline tex="\frac{1}{12}" /> অংশকে নাম দিয়েছেন{' '}
          <strong>১ পারমাণবিক ভর একক (<MathInline tex="1\text{ amu}" /> বা ডাল্টন)</strong>।
        </p>
        <p>
          যেহেতু <MathInline tex="1\text{ mol}" /> (<MathInline tex="6.023 \times 10^{23}" />টি){' '}
          <MathInline tex="^{12}\text{C}" /> পরমাণুর ভর <MathInline tex="12\text{ g}" />, তাই ১টি পরমাণুর ভরের{' '}
          <MathInline tex="\frac{1}{12}" /> অংশ:
        </p>
        <MathBlock tex="1\text{ amu} = \frac{1}{12} \times \frac{12\text{ g}}{6.023 \times 10^{23}} = \frac{1}{6.023 \times 10^{23}}\text{ g} = 1.6605 \times 10^{-24}\text{ g} = 1.6605 \times 10^{-27}\text{ kg}" />
        <p>
          <strong>সোনালি সূত্র:</strong> ওপরের সমীকরণ থেকে সরাসরি মেলে{' '}
          <MathInline tex="N_A \times 1\text{ amu} = 1\text{ g}" />! অর্থাৎ ১টি <MathInline tex="^{14}\text{C}" /> পরমাণুর ভর{' '}
          <MathInline tex="14\text{ amu}" /> হলে, ঠিক ১ মোল (<MathInline tex="6.023 \times 10^{23}" />টি) পরমাণু একসাথে ওজন
          করলে তার ভর হবে ঠিক <strong>১৪ গ্রাম</strong>! (যেমন ১ ডজন ছোট মুরগির ডিম ৬০০ গ্রাম, আর ১ ডজন বড় হাঁসের ডিম ৮০০
          গ্রাম—সংখ্যা দুটোতেই ১২টি!)
        </p>
      </Callout>

      <SubHeading>হাতে-কলমে অঙ্ক: 7 mg ¹⁴C নমুনায় নিউট্রনের সংখ্যা ও ভর</SubHeading>
      <p>
        ১৪ গ্রাম <MathInline tex="^{14}_6\text{C}" />-এ পরমাণু থাকে <MathInline tex="6.023 \times 10^{23}" />টি। সুতরাং{' '}
        <MathInline tex="7\text{ mg} = 7 \times 10^{-3}\text{ g}" />-এ পরমাণু সংখ্যা{' '}
        <MathInline tex="\frac{7\times 10^{-3}}{14} \times 6.023 \times 10^{23} = 3.0115 \times 10^{20}" />টি। প্রতিটি
        পরমাণুতে <MathInline tex="14 - 6 = 8" />টি নিউট্রন থাকায় মোট নিউট্রন{' '}
        <MathInline tex="= 8 \times 3.0115 \times 10^{20} = 2.4092 \times 10^{21}" />টি। আর এদের মোট ভর{' '}
        <MathInline tex="= 2.4092 \times 10^{21} \times 1.6605 \times 10^{-24}\text{ g} = 4\text{ mg}" /> (বাকি{' '}
        <MathInline tex="3\text{ mg}" /> হলো ৬টি প্রোটনের ভর: <MathInline tex="3 + 4 = 7\text{ mg}" />)!
      </p>

      <MoleAmuMatchingSim />

      <SubHeading>গড় আপেক্ষিক পারমাণবিক ভর (ভর কেন ভগ্নাংশ হয়?)</SubHeading>
      <p>
        প্রকৃতিতে একই মৌলের একাধিক আইসোটোপ ভিন্ন শতকরা অনুপাতে থাকে। ৩টি আইসোটোপের ভর <MathInline tex="M_1, M_2, M_3" /> ও
        শতকরা প্রাচুর্য <MathInline tex="a\%, b\%, c\%" /> হলে গড় আপেক্ষিক পারমাণবিক ভর (এর কোনো একক নেই):
      </p>
      <MathBlock tex="M_{\text{avg}} = \frac{a M_1 + b M_2 + c M_3}{100}" />
      <p>
        যেমন সাধারণ হাইড্রোজেনের গড় ভর <MathInline tex="1.008" /> হলে, <MathInline tex="^1\text{H}" /> ধরলে{' '}
        <MathInline tex="x\%" /> এবং <MathInline tex="^2\text{H}" /> হলো <MathInline tex="(100-x)\%" />; হিসাব করে পাওয়া যায়{' '}
        <MathInline tex="\frac{1\cdot x + 2(100-x)}{100} = 1.008 \implies x = 99.2\%" /> (<MathInline tex="^1\text{H}" />) ও{' '}
        <MathInline tex="0.8\%" /> (<MathInline tex="^2\text{H}" />)।
      </p>

      <AvgAtomicMassSim />

      {/* SECTION 4: ISO FAMILY & NUCLEAR REACTIONS */}
      <Heading id="iso-family">৪. আইসোটোপ পরিবার ও তেজস্ক্রিয় রশ্মি</Heading>

      <p>
        নিউক্লিয়াস ও ইলেকট্রনের সংখ্যার মিল-অমিলের ভিত্তিতে পরমাণু ও আয়নগুলোকে ৬টি পরিবারে ভাগ করা হয়। মনে রাখার সহজ কৌশল:{' '}
        আইসোটো<strong>প</strong> ⇒ <strong>প্রোটন</strong> সমান; আইসো<strong>বার</strong> ⇒ <strong>ভরসংখ্যা</strong> সমান;
        আইসোটো<strong>ন</strong> ⇒ <strong>নিউট্রন</strong> সমান!
      </p>

      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>আইসোটোপ (অ্যাস্টন, ১৯১৯):</strong> প্রোটন সমান, নিউট্রন ভিন্ন; রাসায়নিক ধর্ম এক কিন্তু ভৌত ধর্ম ভিন্ন (যেমন{' '}
          <MathInline tex="^{12}_6\text{C}, ^{13}_6\text{C}, ^{14}_6\text{C}" />)।
        </li>
        <li>
          <strong>আইসোস্টার (Isoster):</strong> যেসব অণুতে মোট পরমাণু সংখ্যা ও মোট ইলেকট্রন সংখ্যা উভয়ই সমান—যেমন{' '}
          <MathInline tex="\text{CO}_2" /> ও <MathInline tex="\text{N}_2\text{O}" /> (৩টি পরমাণু, ২২টি ইলেকট্রন),{' '}
          <MathInline tex="\text{N}_2" /> ও <MathInline tex="\text{CO}" /> (২টি পরমাণু, ১৪টি ইলেকট্রন), এবং{' '}
          <MathInline tex="\text{C}_6\text{H}_6" /> ও <MathInline tex="\text{B}_3\text{N}_3\text{H}_6" /> (১২টি পরমাণু, ৪২টি ইলেকট্রন)।
        </li>
        <li>
          <strong>আইসোডায়াফার (Isodiapher):</strong> নিউট্রন ও প্রোটন সংখ্যার পার্থক্য <MathInline tex="(n - p)" /> সমান (যেমন{' '}
          <MathInline tex="^{238}_{92}\text{U}" /> ও <MathInline tex="^{234}_{90}\text{Th}" />-এ পার্থক্য <MathInline tex="54" />)।
        </li>
      </ul>

      <IsoFamilySim />

      <Callout type="info" title="আইসোটোপের ৭টি গুরুত্বপূর্ণ বাস্তব ব্যবহার">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>চিকিৎসায়:</strong> রক্তনালির রক্তপ্রবাহ নির্ণয়ে <MathInline tex="^{24}\text{Na}" />, টিউমার ও গলগণ্ডে <MathInline tex="^{131}\text{I}" />, ক্যান্সার কোষ ধ্বংসে <MathInline tex="^{60}\text{Co}" />।</li>
          <li><strong>জীবন রহস্য ও কৃষিতে:</strong> <MathInline tex="\text{DNA/RNA}" /> গবেষণায় <MathInline tex="^{32}\text{P}, ^{14}\text{C}" />; উদ্ভিদের সার গ্রহণ ও নতুন জাত উদ্ভাবনে <MathInline tex="^{14}\text{C}, ^{35}\text{S}, ^{32}\text{P}" />।</li>
          <li><strong>খাদ্য সংরক্ষণ ও কীটপতঙ্গ দমন:</strong> <MathInline tex="^{60}\text{Co}" />-এর গামা রশ্মিতে খাদ্য/বীজ সংরক্ষণ ও ক্ষতিকর পতঙ্গ বন্ধ্যা করে বংশবিস্তার রোধ।</li>
          <li><strong>বয়স ও বিক্রিয়ার কৌশল:</strong> জীবাশ্ম ও পৃথিবীর বয়স নির্ধারণে <MathInline tex="^{14}\text{C}" /> এবং বিক্রিয়ার কৌশল নির্ধারণে <MathInline tex="^{210}\text{Ra}" />।</li>
        </ul>
      </Callout>

      <SubHeading>তেজস্ক্রিয় রশ্মি (<MathInline tex="\alpha, \beta, \gamma" />) ও নিউক্লিয়ার বিক্রিয়া ব্যালেন্স</SubHeading>
      <div className="overflow-x-auto my-3 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>রশ্মি বা কণা</th>
              <th>প্রতীক ও প্রকৃতি</th>
              <th>আপেক্ষিক চার্জ</th>
              <th>ভর</th>
              <th>ভেদন ক্ষমতা</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold"><MathInline tex="\alpha" />-রশ্মি</td>
              <td><MathInline tex="^4_2\text{He}^{2+}" /> (হিলিয়াম নিউক্লিয়াস)</td>
              <td><MathInline tex="+2" /></td>
              <td><MathInline tex="4\text{ amu}" /></td>
              <td><MathInline tex="1" /> গুণ</td>
            </tr>
            <tr>
              <td className="font-semibold"><MathInline tex="\beta" />-রশ্মি</td>
              <td><MathInline tex="^0_{-1}e" /> (দ্রুতগতির ইলেকট্রন)</td>
              <td><MathInline tex="-1" /></td>
              <td><MathInline tex="0" /> (নগণ্য)</td>
              <td><MathInline tex="1,000" /> গুণ</td>
            </tr>
            <tr>
              <td className="font-semibold"><MathInline tex="\gamma" />-রশ্মি</td>
              <td>তড়িৎ চুম্বকীয় তরঙ্গ</td>
              <td><MathInline tex="0" /></td>
              <td><MathInline tex="0" /></td>
              <td><MathInline tex="10,000" /> গুণ</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm text-[var(--muted)]">
        নিউক্লিয়ার বিক্রিয়া ৩ ধরনের: <strong>ট্রান্সমিউটেশন</strong> (যেমন{' '}
        <MathInline tex="^{27}_{13}\text{Al} + ^4_2\text{He} \to ^{30}_{15}\text{P} + ^1_0n" />),{' '}
        <strong>নিউক্লিয়ার ফিশন</strong> (<MathInline tex="^{235}_{92}\text{U}" /> বিভাজন — পারমাণবিক বিদ্যুৎ) এবং{' '}
        <strong>নিউক্লিয়ার ফিউশন</strong> (<MathInline tex="^2_1\text{H} + ^3_1\text{H} \to ^4_2\text{He} + ^1_0n + \text{শক্তি}" /> — সূর্যের শক্তি)।
        যেকোনো নিউক্লিয়ার বিক্রিয়ায় বাম ও ডান পাশের মোট <MathInline tex="A" /> এবং মোট <MathInline tex="Z" /> সর্বদা সমান থাকে।
      </p>

      {/* SECTION 5: RUTHERFORD ATOM MODEL */}
      <Heading id="rutherford-model">৫. রাদারফোর্ডের আলফা-কণা পরীক্ষা ও পরমাণু মডেল</Heading>

      <p>
        ১৮৯৮ সালে স্যার জে. জে. থমসন তাঁর <strong>প্লাম পুডিং মডেল</strong> দেন—যেন পুরো পরমাণু একটি নরম ধনাত্মক তরমুজ, আর
        ইলেকট্রনগুলো তার ভেতর বিচির মতো ছড়ানো। মজার ব্যাপার হলো, ১৯১১ সালে রাদারফোর্ড (১৯০৮ সালে নোবেলজয়ী) তাঁর গুরুর মডেলকে
        ভুল প্রমাণ করতে নয়—বরং <strong>সিলমোহর দিতে</strong> আলফা-কণা বিচ্ছুরণ পরীক্ষা শুরু করেন, কিন্তু পেয়ে যান বিজ্ঞানের
        ইতিহাসের সবচেয়ে বড় চমক!
      </p>

      <p>
        <strong>উপকরণ:</strong> (১) <MathInline tex="4.0 \times 10^3\text{ nm}" /> পুরুত্বের অতি পাতলা সোনার পাত (
        <MathInline tex="\text{Au}" />), (২) অনুপ্রভা সৃষ্টিকারী <strong>জিঙ্ক সালফাইড (<MathInline tex="\text{ZnS}" />)</strong>{' '}
        প্রলেপযুক্ত পর্দা (কাজ: <MathInline tex="\alpha" />-কণার দিক পরিবর্তন বোঝা), (৩) তেজস্ক্রিয়{' '}
        <strong>রেডিয়াম (<MathInline tex="\text{Ra}" />)</strong> উৎস (বেগ{' '}
        <MathInline tex="1.0 \times 10^7" /> থেকে <MathInline tex="2.5 \times 10^7\text{ m s}^{-1}" />), এবং (৪){' '}
        <strong>লেড ব্লক</strong>।
      </p>

      <Callout type="analogy" title="কেন থমসন ভুল ছিলেন? (তুলার বালিশ বনাম ফাঁকা ঘরে লোহার বল)">
        <p>
          ভারী <MathInline tex="\alpha" />-কণা (<MathInline tex="^4_2\text{He}^{2+}" />) ইলেকট্রনের চেয়ে প্রায়{' '}
          <strong>৭,৫০০ গুণ ভারী</strong>—যেন একটা ১৫ ইঞ্চি কামানের গোলা! থমসনের মডেলে ধনাত্মক চার্জ পুরো পরমাণুতে তুলার
          বালিশের মতো পাতলা করে ছড়ানো ছিল, তাই ১০০% কামানের গোলা সোজা বেরিয়ে যাওয়ার কথা।
        </p>
        <p>
          কিন্তু বাস্তবে প্রায় ২০,০০০টির মধ্যে ১টি গোলা সোজাসুজি ১৮০° উল্টো ফিরে এলো—যা কেবল তখনই সম্ভব, যদি পুরো ধনাত্মক চার্জ ও
          ভর কেন্দ্রের অতি ক্ষুদ্র, শক্ত একটি বিন্দুতে (<strong>নিউক্লিয়াসে</strong>) জমাট বাঁধা থাকে!
        </p>
      </Callout>

      <ThomsonVsRutherfordSim isDark={isDark} />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>পর্যবেক্ষণ</th>
              <th>বৈজ্ঞানিক সিদ্ধান্ত</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>প্রায় <strong>৯৯%</strong> <MathInline tex="\alpha" />-কণা সোজা ভেদ করে চলে যায়</td>
              <td>পরমাণুর অধিকাংশ স্থানই ফাঁকা; হালকা ইলেকট্রন ভারী <MathInline tex="\alpha" />-কণাকে আটকাতে পারে না</td>
            </tr>
            <tr>
              <td>অল্প সংখ্যক <MathInline tex="\alpha" />-কণা বিভিন্ন কোণে বেঁকে যায়</td>
              <td>পরমাণুর ভেতরে ধনাত্মক চার্জযুক্ত অংশ আছে যা ধনাত্মক <MathInline tex="\alpha" />-কণাকে বিকর্ষণ করে</td>
            </tr>
            <tr>
              <td>প্রায় <strong>২০,০০০টির মধ্যে ১টি</strong> <MathInline tex="180^\circ" /> কোণে ফিরে আসে</td>
              <td>সমস্ত ধনাত্মক চার্জ ও প্রায় সব ভর কেন্দ্রের অতি ক্ষুদ্র <strong>নিউক্লিয়াসে</strong> জমা আছে (ব্যাস{' '}
              <MathInline tex="10^{-6}\text{–}10^{-5}\text{ nm}" />, পরমাণুর চেয়ে <MathInline tex="10^4\text{–}10^5" /> গুণ ছোট—যেন ফুটবল স্টেডিয়ামের মাঝে একটি মার্বেল!)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <SubHeading>সোলার সিস্টেম পরমাণু মডেল, দুই বলের ভারসাম্য ও বাস্তব প্রয়োগ</SubHeading>
      <p>
        রাদারফোর্ডের মতে, সূর্যকে ঘিরে গ্রহগুলোর মতোই ধনাত্মক নিউক্লিয়াসকে কেন্দ্র করে সমসংখ্যক ঋণাত্মক ইলেকট্রন বৃত্তাকার পথে
        ঘোরে। প্রতিটি ইলেকট্রনের ওপর ভেতরের দিকের <strong>কেন্দ্রমুখী স্থির তড়িৎ আকর্ষণ বল</strong> এবং বাইরের দিকের{' '}
        <strong>কেন্দ্রবিমুখী বল</strong> পরস্পর সমান ও বিপরীতমুখী হয়ে ভারসাম্য বজায় রাখে।
      </p>

      <RutherfordForcesSim isDark={isDark} />

      <Callout type="tip" title="বাস্তব জীবনে রাদারফোর্ডের আবিষ্কারের ৫টি বড় প্রয়োগ">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>পারমাণবিক বিদ্যুৎ:</strong> পরমাণুর কেন্দ্রে বিপুল শক্তি সঞ্চিত নিউক্লিয়াস আছে—এই সত্য থেকেই নিউক্লিয়ার ফিশন ও বিদ্যুৎ উৎপাদন সম্ভব হয়েছে।</li>
          <li><strong>আধুনিক চিকিৎসাবিজ্ঞান (MRI ও ক্যান্সার থেরাপি):</strong> নিউক্লিয়াসের ধর্ম কাজে লাগিয়েই বিনা অপারেশনে MRI স্ক্যান এবং রেডিওথেরাপি হয়।</li>
          <li><strong>স্মোক ডিটেক্টর (অগ্নি-সতর্কতা):</strong> বাসা-অফিসের স্মোক ডিটেক্টরে আলফা কণার প্রবাহ ধোঁয়ায় আটকে গেলেই অ্যালার্ম বেজে ওঠে।</li>
          <li><strong>সেমিকন্ডাক্টর ও মঙ্গলগ্রহের রোভার (RBS):</strong> রাদারফোর্ড ব্যাক-স্ক্যাটারিং প্রযুক্তি দিয়ে মাইক্রোচিপের পুরুত্ব ও মঙ্গলের পাথরের উপাদান পরীক্ষা করা হয়।</li>
          <li><strong>আধুনিক ইলেকট্রনিক্স ও রসায়ন:</strong> ইলেকট্রন নিউক্লিয়াসের বাইরে আলাদা থাকে জেনেই বিদ্যুৎ পরিবহন, ব্যাটারি ও ট্রানজিস্টর তৈরি সম্ভব হয়েছে।</li>
        </ul>
      </Callout>

      <SubHeading>রাদারফোর্ড মডেলের সীমাবদ্ধতা (ম্যাক্সওয়েলের সর্পিল পতন)</SubHeading>
      <p>
        ম্যাক্সওয়েলের ক্লাসিক্যাল তড়িৎ-চুম্বকীয় তত্ত্ব অনুযায়ী, কোনো চার্জযুক্ত কণা বৃত্তাকার পথে ঘুরলে তা ক্রমাগত শক্তি বিকিরণ
        করবে। ফলে ইলেকট্রন সর্পিল পথে ভেতরে নেমে মুহূর্তেই নিউক্লিয়াসে আছড়ে পড়ার কথা এবং অবিচ্ছিন্ন রঙধনু বর্ণালি তৈরি হওয়ার
        কথা—যার কোনোটাই বাস্তবে ঘটে না। এছাড়াও সৌরজগতের গ্রহ নিরপেক্ষ (মহাকর্ষ বল) হলেও ইলেকট্রন চার্জযুক্ত (স্থির তড়িৎ বল),
        এবং এই মডেলে কক্ষপথের আকার-আকৃতি বা বহু-ইলেকট্রনের সজ্জা বলা হয়নি।
      </p>

      <MaxwellCollapseSim isDark={isDark} />

      {/* SECTION 6: BOHR ATOM MODEL */}
      <Heading id="bohr-model">৬. বোর পরমাণু মডেল ও তুলনা</Heading>

      <p>
        রাদারফোর্ডের মডেলের সংকট সমাধান করতে <strong>১৯১৩ সালে</strong> ডেনমার্কের পদার্থবিজ্ঞানী <strong>নিলস বোর</strong>{' '}
        (১৯২২ সালে নোবেলজয়ী) ম্যাক্স প্ল্যাঙ্কের <strong>কোয়ান্টাম মতবাদের</strong> (<MathInline tex="E = h\nu" />, যেখানে{' '}
        <MathInline tex="h = 6.626 \times 10^{-34}\text{ J s}" />) ওপর ভিত্তি করে ৩টি স্বীকার্য উপস্থাপন করেন:
      </p>

      <SubHeading>১ম স্বীকার্য: স্থির শক্তিস্তর (র‍্যাম্প বনাম সিঁড়ি)</SubHeading>
      <p>
        ইলেকট্রন যেকোনো ব্যাসার্ধে নয়—কেবল নির্দিষ্ট কয়েকটি স্থায়ী বৃত্তাকার কক্ষপথে (<MathInline tex="n = 1, 2, 3, 4\dots" /> বা{' '}
        <MathInline tex="K, L, M, N\dots" />) ঘুরতে পারে। নির্দিষ্ট কক্ষপথে ঘোরার সময় এটি কোনো শক্তি শোষণ বা বিকিরণ করে না—ফলে
        পরমাণু স্থায়ী হয়।
      </p>

      <BohrStaircaseSim />

      <SubHeading>২য় স্বীকার্য: কৌণিক ভরবেগের কোয়ান্টায়ন</SubHeading>
      <MathBlock tex="mvr = \frac{nh}{2\pi} \qquad (n = 1, 2, 3, 4 \dots \text{ পূর্ণসংখ্যা})" />
      <p>
        এখানে <MathInline tex="m" /> = ইলেকট্রনের ভর, <MathInline tex="v" /> = বেগ, <MathInline tex="r" /> = ব্যাসার্ধ, এবং{' '}
        <MathInline tex="h" /> = প্ল্যাঙ্কের ধ্রুবক। কক্ষপথে ইলেকট্রন তরঙ্গ হিসেবে ঠিক <MathInline tex="n" />টি পূর্ণ তরঙ্গ
        তৈরি করে (<MathInline tex="2\pi r = n\lambda" /> এবং <MathInline tex="\lambda = \frac{h}{mv}" />)—ভগ্নাংশ{' '}
        <MathInline tex="n" /> হলে তরঙ্গ নিজেকেই ধ্বংস করে দেয়! যেমন বোরনের (<MathInline tex="Z=5" />) শেষ ইলেকট্রন ২য় স্তরে
        (<MathInline tex="n=2" />) থাকায় এর কৌণিক ভরবেগ <MathInline tex="\frac{2h}{2\pi} = \frac{h}{\pi}" />।
      </p>

      <StandingWaveSim isDark={isDark} />

      <SubHeading>৩য় স্বীকার্য: শক্তির শোষণ, বিকিরণ ও বিচ্ছিন্ন রেখা বর্ণালি</SubHeading>
      <MathBlock tex="\Delta E = E_2 - E_1 = h\nu = \frac{hc}{\lambda}" />
      <p>
        নিম্ন স্তর থেকে উচ্চ স্তরে যেতে ইলেকট্রন ফোটন <strong>শোষণ</strong> করে (পরমাণুর স্থায়িত্ব <strong>কমে</strong>); আবার
        উচ্চ স্তর থেকে নিচে নামলে নির্দিষ্ট রঙের ফোটন <strong>বিকিরণ</strong> করে (পরমাণুর স্থায়িত্ব <strong>বাড়ে</strong>)—আর
        এভাবেই হাইড্রোজেনের উজ্জ্বল <strong>বিচ্ছিন্ন রেখা বর্ণালি</strong> সৃষ্টি হয়।
      </p>

      <QuantumJumpSpectrumSim isDark={isDark} />

      <SubHeading>বোর মডেলের সাফল্য ও সীমাবদ্ধতা</SubHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h4 className="font-bold text-[var(--success)] mb-1.5">প্রধান সাফল্য</h4>
          <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[var(--muted)]">
            <li>পরমাণুর স্থায়িত্বের সঠিক ব্যাখ্যা দেয়।</li>
            <li>১-ইলেকট্রনবিশিষ্ট <MathInline tex="\text{H}, \text{He}^+, \text{Li}^{2+}, \text{Be}^{3+}" />-এর বর্ণালি নিখুঁতভাবে ব্যাখ্যা করে।</li>
            <li>তাত্ত্বিক রিডবার্গ ধ্রুবক (<MathInline tex="1.09679 \times 10^7\text{ m}^{-1}" />) পরীক্ষালব্ধ মানের (<MathInline tex="1.09678 \times 10^7\text{ m}^{-1}" />) সাথে প্রায় হুবহু মিলে যায়।</li>
            <li>প্রধান কোয়ান্টাম সংখ্যা (<MathInline tex="n" />), ব্যাসার্ধ ও শক্তির ধারণা দেয়।</li>
          </ul>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h4 className="font-bold text-[var(--danger)] mb-1.5">প্রধান সীমাবদ্ধতা</h4>
          <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-[var(--muted)]">
            <li>বহু-ইলেকট্রন পরমাণুর (<MathInline tex="\text{He, Li, Be}^{2+}" />) বর্ণালি ব্যাখ্যা করতে পারে না।</li>
            <li>সূক্ষ্ম বর্ণালি রেখা, রেখার তীব্রতা ও মৌলের পর্যায়বৃত্তিক ধর্ম ব্যাখ্যা করতে পারেনি।</li>
            <li><strong>জিম্যান প্রভাব (১৮৯৬):</strong> চৌম্বক ক্ষেত্রে বর্ণালি রেখার বিভাজন ব্যাখ্যা করতে ব্যর্থ।</li>
            <li><strong>স্টার্ক প্রভাব (১৯১৩):</strong> বৈদ্যুতিক ক্ষেত্রে বর্ণালি রেখার বিভাজন ব্যাখ্যা করতে ব্যর্থ।</li>
            <li>হাইজেনবার্গের অনিশ্চয়তা নীতি, তরঙ্গ ধর্ম, আপেক্ষিকতা ও ত্রিমাত্রিক (3D) গঠন মানেনি (মডেলটি ছিল 2D)।</li>
          </ul>
        </div>
      </div>

      <SubHeading>রাদারফোর্ড বনাম বোর পরমাণু মডেলের তুলনা</SubHeading>
      <p className="text-sm text-[var(--muted)]">
        <strong>সাদৃশ্য:</strong> উভয় মডেলেই কেন্দ্রে অতি ক্ষুদ্র ধনাত্মক নিউক্লিয়াস থাকে এবং বাইরে ঋণাত্মক ইলেকট্রন বৃত্তাকার
        পথে ঘোরে।
      </p>

      <div className="overflow-x-auto my-3 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>বিষয়</th>
              <th>রাদারফোর্ড মডেল (১৯১১)</th>
              <th>বোর মডেল (১৯১৩)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">মূল ভিত্তি</td>
              <td>সাধারণ বলবিদ্যা (Classical Mechanics)</td>
              <td>প্ল্যাঙ্কের কোয়ান্টাম তত্ত্ব (Quantum Theory)</td>
            </tr>
            <tr>
              <td className="font-semibold">কক্ষপথ</td>
              <td>যেকোনো ব্যাসার্ধের কক্ষপথ সম্ভব</td>
              <td>কেবল নির্দিষ্ট স্থায়ী কক্ষপথ (<MathInline tex="n=1,2,3\dots" />)</td>
            </tr>
            <tr>
              <td className="font-semibold">স্থায়িত্ব</td>
              <td>শক্তি বিকিরণে ধ্বংস হওয়ার কথা—ব্যাখ্যা ব্যর্থ</td>
              <td>স্থির কক্ষপথে বিকিরণ নেই—স্থায়িত্ব ব্যাখ্যা করে</td>
            </tr>
            <tr>
              <td className="font-semibold">বর্ণালি</td>
              <td>অবিচ্ছিন্ন হওয়ার কথা—রেখা বর্ণালি ব্যাখ্যা ব্যর্থ</td>
              <td><MathInline tex="\Delta E = h\nu" /> দিয়ে রেখা বর্ণালি ব্যাখ্যা করে</td>
            </tr>
            <tr>
              <td className="font-semibold">কৌণিক ভরবেগ</td>
              <td>কোনো নির্দিষ্ট শর্ত নেই</td>
              <td><MathInline tex="mvr = \frac{nh}{2\pi}" /> (কোয়ান্টায়িত)</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 7: QUIZ */}
      <Heading id="quiz">৭. নিজেকে যাচাই করুন</Heading>
      <QuizSection questions={LECTURE_01_QUIZ} title="লেকচার ১ — মূল্যায়ন কুইজ" />
    </article>
  );
}
