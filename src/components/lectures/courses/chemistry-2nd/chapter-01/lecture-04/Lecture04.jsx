"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import DaltonPartialPressureSim from './animations/DaltonPartialPressureSim.jsx';
import DiverRegulatorSim from './animations/DiverRegulatorSim.jsx';
import StopcockStepperSim from './animations/StopcockStepperSim.jsx';
import StopcockMixingSim from './animations/StopcockMixingSim.jsx';
import MoistGasWaterSim from './animations/MoistGasWaterSim.jsx';
import DiffusionVsEffusionSim from './animations/DiffusionVsEffusionSim.jsx';
import HclNh3TubeSim from './animations/HclNh3TubeSim.jsx';
import PressureEffusionRaceSim from './animations/PressureEffusionRaceSim.jsx';
import DaltonPracticeSection from './DaltonPracticeSection.jsx';
import GrahamPracticeSection from './GrahamPracticeSection.jsx';
import { LECTURE_04_QUIZ } from './quizData.js';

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

function WorkedBox({ title, children }) {
  return (
    <div className="my-4 pl-3.5 sm:pl-4 border-l-2 border-[var(--primary)]/50 space-y-2">
      <div className="text-sm sm:text-base font-bold text-[var(--primary)] pb-1 border-b border-dashed border-[var(--card-border)]">
        {title}
      </div>
      <div className="space-y-2 text-sm sm:text-[15px] leading-relaxed text-[var(--fg)]">{children}</div>
    </div>
  );
}

export default function Lecture04({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Clean Minimal Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৪</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          ডাল্টনের আংশিক চাপ সূত্র ও গ্রাহামের ব্যাপন-অনুব্যাপন সূত্র
        </h1>
      </header>

      {/* ==================== SECTION 1: DALTON'S LAW ==================== */}
      <Heading id="dalton-law">১. ডাল্টনের আংশিক চাপ সূত্র, বায়ুমণ্ডল ও ডুবুরির রেগুলেটর ফিজিক্স</Heading>

      <Callout type="analogy" title="বাস্তব উপমা: হলরুমে দুই দলের ধাক্কা">
        <p>
          ধরো একটি হলরুমের ভেতর প্রথমে শুধু ১০ জন নীল শার্ট পরা ছাত্র ছোটাছুটি করছে; তারা দেয়ালে যে ধাক্কা দিচ্ছে তা হলো{' '}
          <MathInline tex="P_1" />। এবার একই রুমে আরও ৫ জন সবুজ শার্ট পরা ছাত্রকে ঢুকিয়ে দেওয়া হলো—যারা নীল শার্টদের সাথে
          কোনো ঝগড়া বা বিক্রিয়া করে না।
        </p>
        <p>
          তাহলে দেয়ালে মোট ধাক্কা হবে দুদলের একাকী ধাক্কার যোগফল: <MathInline tex="P_m = P_1 + P_2" />। বিক্রিয়াহীন গ্যাস
          মিশ্রণেও প্রতিটি গ্যাস মনে করে পুরো পাত্রটি শুধু তার একাই—তাই প্রত্যেকে স্বাধীনভাবে দেয়ালে চাপ দেয়।
        </p>
      </Callout>

      <SubHeading>আংশিক চাপ ও ডাল্টনের সূত্রের দুটি মূল শর্ত</SubHeading>

      <p>
        <strong>আংশিক চাপ (Partial Pressure):</strong> কোনো নির্দিষ্ট তাপমাত্রায় পরস্পর বিক্রিয়াবিহীন গ্যাস মিশ্রণের
        যেকোনো একটি উপাদান গ্যাস ওই তাপমাত্রায় মিশ্রণের <strong>সম্পূর্ণ আয়তন একাকী দখল করলে</strong> যে চাপ প্রয়োগ করত,
        তাকে ওই উপাদান গ্যাসটির আংশিক চাপ বলে।
      </p>

      <Callout type="info" title="ডাল্টনের আংশিক চাপ সূত্র (১৮০১)">
        <p>
          <strong>
            স্থির তাপমাত্রায় পরস্পর বিক্রিয়াবিহীন দুই বা ততোধিক গ্যাসের মিশ্রণের মোট চাপ (<MathInline tex="P_m" />), ওই
            তাপমাত্রায় উপাদান গ্যাসগুলোর নিজ নিজ আংশিক চাপের সমষ্টির সমান।
          </strong>
        </p>
      </Callout>

      <MathBlock tex="P_m = P_1 + P_2 + P_3 + \cdots + P_i" />

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong><MathInline tex="P_m" /></strong> = গ্যাস মিশ্রণের মোট চাপ (Total Pressure; এখানে <MathInline tex="m" /> = mixture বা মিশ্রণ)।</li>
        <li><strong><MathInline tex="P_1, P_2, P_3" /></strong> = ওই একই তাপমাত্রায় ও একই পাত্রে ১ম, ২য় ও ৩য় গ্যাসের আংশিক চাপ।</li>
      </ul>

      <Callout type="warning" title="ডাল্টনের সূত্র খাটার ২টি শর্ত ও ব্যতিক্রম গ্যাসজোড়া">
        <p>
          <strong>শর্ত ১:</strong> গ্যাসগুলো পরস্পরের সাথে কোনো রাসায়নিক বিক্রিয়া করবে না (যেমন{' '}
          <MathInline tex="\text{N}_2 + \text{O}_2" /> বা <MathInline tex="\text{H}_2 + \text{He}" />)।<br />
          <strong>শর্ত ২:</strong> গ্যাসগুলো সমসত্ত্ব মিশ্রণ তৈরি করবে এবং প্রতিটি গ্যাস একক আদর্শ গ্যাসের মতো স্বাধীন আচরণ করবে।
        </p>
        <p>
          <strong>ব্যতিক্রম (কখন খাটে না):</strong> <MathInline tex="\text{NH}_3 + \text{HCl} \rightarrow \text{NH}_4\text{Cl(s)}" />,{' '}
          <MathInline tex="2\text{NO} + \text{O}_2 \rightarrow 2\text{NO}_2" />, কিংবা সূর্যালোকে{' '}
          <MathInline tex="\text{H}_2 + \text{Cl}_2 \rightarrow 2\text{HCl}" /> — এসব ক্ষেত্রে বিক্রিয়া হয়ে অণুসংখ্যা বদলে যায়
          বলে ডাল্টনের সূত্র <strong>প্রযোজ্য হয় না</strong>।
        </p>
      </Callout>

      <p>
        নিচের লাইভ <strong>ডাল্টন আংশিক চাপ সিমুলেটরে</strong> <MathInline tex="\text{N}_2, \text{O}_2, \text{H}_2" /> গ্যাসের
        মোল সংখ্যা বদলে দেখো কীভাবে প্রতিটি গ্যাসের নিজস্ব ধাক্কা যোগ হয়ে মোট চাপ তৈরি করে:
      </p>

      <DaltonPartialPressureSim isDark={isDark} />

      <SubHeading>গাণিতিক প্রমাণ ও মোল ভগ্নাংশের সম্পর্ক (<MathInline tex="P_i = X_i P_m" />)</SubHeading>

      <p>
        ধরি, স্থির তাপমাত্রা <MathInline tex="T" /> ও স্থির আয়তন <MathInline tex="V" />-এর পাত্রে বিক্রিয়াবিহীন তিনটি গ্যাসের মোল
        সংখ্যা <MathInline tex="n_1, n_2, n_3" /> এবং তাদের আংশিক চাপ <MathInline tex="P_1, P_2, P_3" />।
      </p>

      <p><strong>ধাপ ১ — প্রতিটি গ্যাসের জন্য আলাদাভাবে আদর্শ গ্যাস সমীকরণ (<MathInline tex="PV = nRT" />):</strong></p>
      <MathBlock tex="P_1 = n_1 \frac{RT}{V}, \qquad P_2 = n_2 \frac{RT}{V}, \qquad P_3 = n_3 \frac{RT}{V}" />

      <p><strong>ধাপ ২ — তিনটি সমীকরণ যোগ করে <MathInline tex="\frac{RT}{V}" /> কমন নিই:</strong></p>
      <MathBlock tex="P_1 + P_2 + P_3 = (n_1 + n_2 + n_3)\frac{RT}{V} = n\frac{RT}{V} \qquad [\text{মোট মোল } n = n_1 + n_2 + n_3]" />
      <p>আবার পুরো মিশ্রণের মোট চাপ <MathInline tex="P_m" /> হলে <MathInline tex="P_m V = nRT \implies P_m = n\frac{RT}{V}" />। সুতরাং <MathInline tex="P_m = P_1 + P_2 + P_3" />।</p>

      <p><strong>ধাপ ৩ — মোল ভগ্নাংশ (<MathInline tex="X_1" />) ও আংশিক চাপের সম্পর্ক:</strong></p>
      <p>
        কোনো মিশ্রণে একটি উপাদানের মোল সংখ্যা (<MathInline tex="n_1" />) ও মোট মোল সংখ্যার (<MathInline tex="n" />) অনুপাতকে
        তার <strong>মোল ভগ্নাংশ (<MathInline tex="X_1" />)</strong> বলে। সব উপাদানের মোল ভগ্নাংশের সমষ্টি সর্বদা{' '}
        <MathInline tex="1" /> (<MathInline tex="X_1 + X_2 + X_3 + \cdots = 1" />)।
      </p>
      <MathBlock tex="X_1 = \frac{n_1}{n} = \frac{P_1 V / RT}{P_m V / RT} = \frac{P_1}{P_m} \implies P_1 = X_1 \cdot P_m" />
      <MathBlock tex="\text{সাধারণভাবে, } \quad P_i = X_i \cdot P_m \quad (\text{আংশিক চাপ} = \text{মোল ভগ্নাংশ} \times \text{মোট চাপ})" />

      <SubHeading>বায়ুমণ্ডলের উপাদান গ্যাসের আংশিক চাপ (Standard-State Partial Pressure)</SubHeading>

      <p>
        সমুদ্রপৃষ্ঠে বায়ুর মোট চাপ <MathInline tex="1\text{ atm} = 760\text{ mm(Hg)}" />। প্রতিটি গ্যাসের মোল ভগ্নাংশকে{' '}
        <MathInline tex="760\text{ mm(Hg)}" /> দিয়ে গুণ করলেই তার সঠিক আংশিক চাপ পাওয়া যায়:
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>বায়ুর উপাদান</th>
              <th>মোল ভগ্নাংশ (<MathInline tex="X" />)</th>
              <th>আংশিক চাপ (<MathInline tex="\text{atm}" />)</th>
              <th>আংশিক চাপ (<MathInline tex="\text{mm Hg}" />)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>নাইট্রোজেন (<MathInline tex="\text{N}_2" />)</td>
              <td className="font-mono"><MathInline tex="0.7808" /></td>
              <td className="font-mono"><MathInline tex="0.7808\text{ atm}" /></td>
              <td className="font-mono font-bold"><MathInline tex="593.4\text{ mm(Hg)}" /></td>
            </tr>
            <tr>
              <td>অক্সিজেন (<MathInline tex="\text{O}_2" />)</td>
              <td className="font-mono"><MathInline tex="0.2095" /></td>
              <td className="font-mono"><MathInline tex="0.2095\text{ atm}" /></td>
              <td className="font-mono font-bold"><MathInline tex="159.2\text{ mm(Hg)}" /></td>
            </tr>
            <tr>
              <td>আর্গন (<MathInline tex="\text{Ar}" />)</td>
              <td className="font-mono"><MathInline tex="0.0093" /></td>
              <td className="font-mono"><MathInline tex="0.0093\text{ atm}" /></td>
              <td className="font-mono font-bold"><MathInline tex="7.1\text{ mm(Hg)}" /></td>
            </tr>
            <tr>
              <td>কার্বন ডাই-অক্সাইড (<MathInline tex="\text{CO}_2" />)</td>
              <td className="font-mono"><MathInline tex="0.00033" /></td>
              <td className="font-mono"><MathInline tex="0.00033\text{ atm}" /></td>
              <td className="font-mono font-bold"><MathInline tex="0.3\text{ mm(Hg)}" /></td>
            </tr>
            <tr>
              <td><strong>মোট শুষ্ক বায়ুচাপ</strong></td>
              <td className="font-mono font-bold"><MathInline tex="1.000" /></td>
              <td className="font-mono font-bold"><MathInline tex="1.000\text{ atm}" /></td>
              <td className="font-mono font-bold"><MathInline tex="760.0\text{ mm(Hg)}" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <SubHeading>গভীর সমুদ্রের ডুবুরি ও রেগুলেটর ফিজিক্স (বাইরের চাপ বনাম সিলিন্ডারের চাপ!)</SubHeading>

      <Callout type="tip" title="গভীর প্রশ্ন: 8.38 atm তো বাইরের পানির চাপ, সিলিন্ডারের ভেতর তো ~200 atm — তাহলে অঙ্কে Pₘ = 8.38 atm ধরি কেন?">
        <p>
          <strong>১) বাইরের পানির চাপ সমান না করলে ডুবুরি শ্বাসই নিতে পারবে না:</strong>{' '}
          <MathInline tex="250\text{ ft}" /> (প্রায় <MathInline tex="76\text{ m}" />) পানির নিচে চারপাশের পানি ডুবুরির বুকের ওপর{' '}
          <strong><MathInline tex="8.38\text{ atm}" /></strong> চাপে চেপে ধরে থাকে। ফুসফুসে যদি সাধারণ <MathInline tex="1\text{ atm}" /> বাতাস
          দেওয়া হতো, তবে বাইরের <MathInline tex="8.38\text{ atm}" /> চাপে ফুসফুস চ্যাপ্টা হয়ে পিষে যেত! তাই ডুবুরির মুখের{' '}
          <strong>রেগুলেটর ভালভ (Regulator)</strong> সিলিন্ডারের <MathInline tex="200\text{ atm}" /> উচ্চচাপ কমিয়ে{' '}
          <strong>ঠিক বাইরের পানির সমান (<MathInline tex="8.38\text{ atm}" />) চাপে</strong> ফুসফুসে পাঠায়।
        </p>
        <p>
          <strong>২) সিলিন্ডার ও ফুসফুসে কী একই থাকে?</strong> চাপ <MathInline tex="200\text{ atm}" /> থেকে{' '}
          <MathInline tex="8.38\text{ atm}" />-এ নেমে এলেও রেগুলেটর দিয়ে বের হওয়ার সময়{' '}
          <strong>অক্সিজেনের শতকরা অনুপাত (মোল ভগ্নাংশ, <MathInline tex="X_{\text{O}_2}" />) এক চুলও বদলায় না!</strong>
        </p>
        <p>
          <strong>৩) বিষক্রিয়া এড়ানো:</strong> সাধারণ বাতাস (<MathInline tex="21\%\text{ O}_2" />) নিয়ে শ্বাস নিলে{' '}
          <MathInline tex="8.38\text{ atm}" />-এ অক্সিজেনের আংশিক চাপ হয়ে যেত <MathInline tex="0.21 \times 8.38 = 1.76\text{ atm}" />,
          যা মানুষের স্নায়ুতন্ত্রের জন্য মারাত্মক বিষাক্ত (অক্সিজেন বিষক্রিয়া)! তাই নিরাপদ <MathInline tex="0.21\text{ atm}" /> রাখতে
          সিলিন্ডারে মাত্র <MathInline tex="2.5\%\text{ O}_2" /> এবং বাকি <MathInline tex="97.5\%\text{ He}" /> (হিলিওক্স মিশ্রণ) ভরা হয়।
        </p>
      </Callout>

      <DiverRegulatorSim />

      <WorkedBox title="উদাহরণ ১ (ডুবুরির সিলিন্ডার): 250 ft গভীরে 8.38 atm চাপে নিরাপদ অক্সিজেনের শতকরা হার">
        <p>
          <strong>প্রশ্ন:</strong> এক ডুবুরি <MathInline tex="250\text{ ft}" /> পানির গভীরতায় <MathInline tex="8.38\text{ atm}" /> চাপে
          আছে। তার সিলিন্ডারে <MathInline tex="\text{O}_2" />-এর শতকরা মোল ভগ্নাংশ কত থাকলে ফুসফুসে এর আংশিক চাপ সমুদ্রপৃষ্ঠের
          মতোই <MathInline tex="0.21\text{ atm}" /> হবে?
        </p>
        <p><strong>সমাধান:</strong> দেওয়া আছে, ফুসফুসে মোট চাপ <MathInline tex="P_m = 8.38\text{ atm}" /> এবং কাঙ্ক্ষিত আংশিক চাপ <MathInline tex="P_{\text{O}_2} = 0.21\text{ atm}" />।</p>
        <MathBlock tex="P_{\text{O}_2} = X_{\text{O}_2} \cdot P_m \implies X_{\text{O}_2} = \frac{0.21}{8.38} = 0.02506" />
        <MathBlock tex="\text{শতকরা মোল ভগ্নাংশ} = 0.02506 \times 100\% = 2.5\% \quad (\text{বাকি } 97.5\%\text{ হিলিয়াম})" />
        <p className="font-semibold">উত্তর: <MathInline tex="2.5\%" /> ∎</p>
      </WorkedBox>

      <SubHeading>আদর্শ তরল দ্রবণের বাষ্পচাপ (রাউল্ট-ডাল্টন সমন্বয়) ও মোল-আংশিক চাপের আরও ৪টি উদাহরণ</SubHeading>

      <p>
        দুটি উদ্বায়ী তরল A ও B (যাদের বিশুদ্ধ অবস্থায় বাষ্পচাপ <MathInline tex="P_{\text{vap}(A)}" /> ও{' '}
        <MathInline tex="P_{\text{vap}(B)}" />) মিশিয়ে আদর্শ দ্রবণ তৈরি করলে মোট বাষ্পচাপ হয় উভয়ের আংশিক বাষ্পচাপের যোগফল:
      </p>

      <MathBlock tex="P_{\text{total}} = P_{\text{vap}(A)} X_A + P_{\text{vap}(B)} X_B = \frac{P_{\text{vap}(A)} n_A + P_{\text{vap}(B)} n_B}{n_A + n_B}" />

      <WorkedBox title="উদাহরণ ২ (মিশ্রণের ভর থেকে মোট ও আংশিক চাপ)">
        <p>
          <strong>প্রশ্ন:</strong> <MathInline tex="27^\circ\text{C}" /> তাপমাত্রায় <MathInline tex="10\text{ L}" /> সিলিন্ডারে{' '}
          <MathInline tex="0.4\text{ g He}" />, <MathInline tex="1.4\text{ g N}_2" /> এবং <MathInline tex="1.6\text{ g O}_2" /> আছে।
          মিশ্রণের মোট চাপ ও <MathInline tex="\text{He}" />-এর আংশিক চাপ নির্ণয় করো।
        </p>
        <p><strong>ধাপ ১ — প্রতিটি গ্যাসের মোল ও মোট মোল সংখ্যা:</strong></p>
        <MathBlock tex="n_{\text{He}} = \frac{0.4}{4} = 0.1\text{ mol}, \quad n_{\text{N}_2} = \frac{1.4}{28} = 0.05\text{ mol}, \quad n_{\text{O}_2} = \frac{1.6}{32} = 0.05\text{ mol}" />
        <MathBlock tex="n = 0.1 + 0.05 + 0.05 = 0.2\text{ mol}" />
        <p><strong>ধাপ ২ — মোট চাপ (<MathInline tex="T = 300\text{ K}, V = 10\text{ L}, R = 0.082" />):</strong></p>
        <MathBlock tex="P_m = \frac{nRT}{V} = \frac{0.2 \times 0.082 \times 300}{10} = 0.492\text{ atm} \quad (R=0.0821\text{ নিলে } 0.4926\text{ atm})" />
        <p><strong>ধাপ ৩ — <MathInline tex="\text{He}" />-এর আংশিক চাপ:</strong></p>
        <MathBlock tex="X_{\text{He}} = \frac{0.1}{0.2} = 0.5 \implies P_{\text{He}} = 0.5 \times 0.4926 = 0.246\text{ atm}" />
        <p className="font-semibold">উত্তর: মোট চাপ <MathInline tex="0.4926\text{ atm}" /> এবং <MathInline tex="P_{\text{He}} = 0.246\text{ atm}" /> ∎</p>
      </WorkedBox>

      <WorkedBox title="উদাহরণ ৩ (ভর ও STP আয়তন একসাথে থাকলে আংশিক চাপ)">
        <p>
          <strong>প্রশ্ন:</strong> <MathInline tex="27^\circ\text{C}" /> তাপমাত্রায় একটি <MathInline tex="10\text{ L}" /> সিলিন্ডারে{' '}
          <MathInline tex="10.08\text{ g N}_2" /> এবং প্রমাণ অবস্থায় (STP) <MathInline tex="11.2\text{ L O}_2" /> গ্যাস মিশ্রিত আছে।
          প্রত্যেকটির আংশিক চাপ ও মোট চাপ গণনা করো।
        </p>
        <p><strong>ধাপ ১ — মোল সংখ্যা:</strong> <MathInline tex="n_{\text{N}_2} = \frac{10.08}{28} = 0.36\text{ mol}" /> এবং <MathInline tex="n_{\text{O}_2} = \frac{11.2}{22.4} = 0.5\text{ mol}" />।</p>
        <p><strong>ধাপ ২ — আলাদাভাবে <MathInline tex="P_i = \frac{n_i RT}{V}" /> (<MathInline tex="T = 300\text{ K}, V = 10\text{ L}, R = 0.082" />):</strong></p>
        <MathBlock tex="P_{\text{N}_2} = \frac{0.36 \times 0.082 \times 300}{10} = 0.886\text{ atm}, \qquad P_{\text{O}_2} = \frac{0.5 \times 0.082 \times 300}{10} = 1.23\text{ atm}" />
        <MathBlock tex="P_m = 0.886 + 1.23 = 2.116\text{ atm}" />
        <p className="font-semibold">উত্তর: <MathInline tex="P_{\text{N}_2} = 0.886\text{ atm},\; P_{\text{O}_2} = 1.23\text{ atm},\; P_m = 2.116\text{ atm}" /> ∎</p>
      </WorkedBox>

      <WorkedBox title="উদাহরণ ৪ (শুষ্ক বাতাসের নমুনায় N₂-এর আংশিক চাপ — ভর্তি স্পেশাল)">
        <p>
          <strong>প্রশ্ন:</strong> একটি <MathInline tex="1.0\text{ L}" /> শুষ্ক বাতাসের নমুনায় <MathInline tex="25^\circ\text{C}" /> ও{' '}
          <MathInline tex="786\text{ mm(Hg)}" /> চাপে <MathInline tex="0.925\text{ g N}_2" /> এবং অজানা পরিমাণ অন্যান্য গ্যাস আছে।
          নমুনায় <MathInline tex="\text{N}_2" />-এর আংশিক চাপ কত?
        </p>
        <p><strong>ধাপ ১ — মোট মোল (<MathInline tex="n_{\text{total}}" />) ও <MathInline tex="\text{N}_2" />-এর মোল (<MathInline tex="n_{\text{N}_2}" />):</strong></p>
        <MathBlock tex="P = \frac{786}{760}\text{ atm}, \quad T = 298\text{ K}, \quad n_{\text{total}} = \frac{PV}{RT} = \frac{(786/760) \times 1}{0.0821 \times 298} = 0.04227\text{ mol}" />
        <MathBlock tex="n_{\text{N}_2} = \frac{0.925}{28} = 0.03304\text{ mol}" />
        <p><strong>ধাপ ২ — আংশিক চাপ (<MathInline tex="P_{\text{N}_2} = \frac{n_{\text{N}_2}}{n_{\text{total}}} \times P" />):</strong></p>
        <MathBlock tex="P_{\text{N}_2} = \frac{0.03304}{0.04227} \times \frac{786}{760} = 0.808 \approx 0.81\text{ atm}" />
        <p className="font-semibold">উত্তর: <MathInline tex="0.81\text{ atm}" /> ∎</p>
      </WorkedBox>

      <WorkedBox title="উদাহরণ ৫ (আদর্শ তরল দ্রবণের মোট বাষ্পচাপ — ইথানল ও মিথানল)">
        <p>
          <strong>প্রশ্ন:</strong> নির্দিষ্ট তাপমাত্রায় ইথানল ও মিথানলের বিশুদ্ধ বাষ্পচাপ যথাক্রমে <MathInline tex="6.0\text{ kPa}" /> ও{' '}
          <MathInline tex="11.8\text{ kPa}" />। ওই তাপমাত্রায় <MathInline tex="40\text{ g}" /> মিথানল (<MathInline tex="M = 32" />) ও{' '}
          <MathInline tex="60\text{ g}" /> ইথানল (<MathInline tex="M = 46" />) মিশিয়ে আদর্শ দ্রবণ তৈরি করলে মোট বাষ্পচাপ কত?
        </p>
        <MathBlock tex="n_{\text{মিথানল}} = \frac{40}{32} = 1.25\text{ mol}, \qquad n_{\text{ইথানল}} = \frac{60}{46} = 1.304\text{ mol}" />
        <MathBlock tex="P_{\text{total}} = \frac{(11.8 \times 1.25) + (6.0 \times 1.304)}{1.25 + 1.304} = \frac{14.75 + 7.826}{2.554} = 8.84\text{ kPa}" />
        <p className="font-semibold">উত্তর: <MathInline tex="8.84\text{ kPa}" /> ∎</p>
      </WorkedBox>

      {/* ==================== SECTION 2: STOPCOCK MIXING ==================== */}
      <Heading id="stopcock-mixing">২. স্টপ-কক মিশ্রণ, দরজা খোলার ৪-ধাপ অন্তর্দৃষ্টি ও ভিন্ন তাপমাত্রার সূত্র</Heading>

      <Callout type="warning" title="সবচেয়ে বড় বিভ্রান্তি: স্টপ-কক (দরজা) খুলে দিলে মোট চাপ সরাসরি P₁ + P₂ হয় না কেন?">
        <p>
          ধরো পাশাপাশি দুটি ঘর আছে—বাম ঘরে (<MathInline tex="V_1 = 2\text{ L}" />) গ্যাস A আছে <MathInline tex="P_1 = 6\text{ atm}" /> চাপে,
          আর ডান ঘরে (<MathInline tex="V_2 = 1\text{ L}" />) গ্যাস B আছে <MathInline tex="P_2 = 3\text{ atm}" /> চাপে।
          মাঝখানের দরজা (স্টপ-কক) খুললে অনেকেই ভাবে মোট চাপ হবে <MathInline tex="6 + 3 = 9\text{ atm}" />—কিন্তু মোটেই তা হয় না!
        </p>
        <p>
          <strong>কারণ:</strong> দরজা খুলতেই গ্যাস A আর শুধু <MathInline tex="2\text{ L}" /> ঘরে আটকে থাকে না; সে পুরো{' '}
          <MathInline tex="2 + 1 = 3\text{ L}" /> জায়গায় ছড়িয়ে পড়ে। বয়েলের সূত্র মতে <strong>জায়গা (আয়তন) বড় হলে চাপ কমে যায়!</strong>{' '}
          তাই A-এর চাপ কমে হয় <MathInline tex="4\text{ atm}" /> আর B-এর চাপ কমে হয় <MathInline tex="1\text{ atm}" />, এবং
          ডাল্টনের সূত্রে মোট চাপ হয় <MathInline tex="4 + 1 = \mathbf{5\text{ atm}}" />!
        </p>
      </Callout>

      <StopcockStepperSim />

      <SubHeading>প্রতিটি প্রতীকের অর্থ ও ৩-ধাপে বয়েল→ডাল্টন সমন্বয় প্রমাণ</SubHeading>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong><MathInline tex="P_1, V_1" /></strong> = দরজা খোলার <strong>আগে</strong> গ্যাস A-এর চাপ ও আয়তন।</li>
        <li><strong><MathInline tex="P_2, V_2" /></strong> = দরজা খোলার <strong>আগে</strong> গ্যাস B-এর চাপ ও আয়তন।</li>
        <li><strong><MathInline tex="V = V_1 + V_2" /></strong> = দরজা খোলার <strong>পরে</strong> দুই পাত্র মিলে মোট আয়তন।</li>
        <li><strong><MathInline tex="P_A, P_B" /></strong> = দরজা খোলার <strong>পরে</strong> পুরো <MathInline tex="V" /> আয়তনে A ও B-এর কমে যাওয়া নতুন চাপ (আংশিক চাপ)।</li>
        <li><strong><MathInline tex="P_m" /></strong> = মেশার <strong>পরে</strong> মিশ্রণের মোট চাপ।</li>
      </ul>

      <p><strong>ধাপ ক (শুধু গ্যাস A-তে বয়েলের সূত্র):</strong> <MathInline tex="P_1 V_1 = P_A (V_1 + V_2) \implies P_A = \frac{P_1 V_1}{V_1 + V_2}" />।</p>
      <p><strong>ধাপ খ (শুধু গ্যাস B-তে বয়েলের সূত্র):</strong> <MathInline tex="P_2 V_2 = P_B (V_1 + V_2) \implies P_B = \frac{P_2 V_2}{V_1 + V_2}" />।</p>
      <p><strong>ধাপ গ (ডাল্টনের সূত্রে দুজনের নতুন চাপ যোগ):</strong></p>
      <MathBlock tex="P_m = P_A + P_B = \frac{P_1 V_1}{V_1 + V_2} + \frac{P_2 V_2}{V_1 + V_2} = \frac{P_1 V_1 + P_2 V_2}{V_1 + V_2}" />
      <MathBlock tex="\implies P_m V = P_1 V_1 + P_2 V_2 + P_3 V_3 + \cdots" />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>অবস্থা</th>
              <th>চূড়ান্ত আয়তন (<MathInline tex="V" />)</th>
              <th>মোট চাপের সূত্র (স্থির <MathInline tex="T" />)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>কেস ১: স্টপ-কক খুলে দুটি পাত্র সংযোগ</strong></td>
              <td>দুই পাত্রের যোগফল: <MathInline tex="V = V_1 + V_2" /></td>
              <td><MathInline tex="P_m = \frac{P_1 V_1 + P_2 V_2}{V_1 + V_2}" /></td>
            </tr>
            <tr>
              <td><strong>কেস ২: তৃতীয় একটি শূন্য ফ্লাস্কে (<MathInline tex="V" />) ঢালা</strong></td>
              <td>সরাসরি নতুন ফ্লাস্কের আয়তন <MathInline tex="V" /></td>
              <td><MathInline tex="P_m = \frac{P_1 V_1 + P_2 V_2}{V}" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <SubHeading>বোনাস সূত্র: মেশানোর আগে ও পরে তাপমাত্রাও বদলে গেলে?</SubHeading>

      <p>
        গ্যাসগুলো মেশানোর আগে ও পরে কোনো গ্যাস পালিয়ে না গেলে বা বিক্রিয়া না করলে <strong>মোট মোল সংখ্যা স্থির থাকে</strong>{' '}
        (<MathInline tex="n_m = n_1 + n_2 + n_3" />)। আদর্শ গ্যাস সমীকরণ থেকে <MathInline tex="n = \frac{PV}{RT}" /> বসিয়ে
        উভয় পক্ষ থেকে স্থির <MathInline tex="R" /> কাটাকাটি করলে পাই:
      </p>

      <MathBlock tex="\frac{P_m V}{R T_m} = \frac{P_1 V_1}{R T_1} + \frac{P_2 V_2}{R T_2} + \frac{P_3 V_3}{R T_3} \implies \frac{P_m V}{T_m} = \frac{P_1 V_1}{T_1} + \frac{P_2 V_2}{T_2} + \frac{P_3 V_3}{T_3}" />

      <p>*(খেয়াল করো: সবার তাপমাত্রা একই হলে <MathInline tex="T_1 = T_2 = T_3 = T_m" /> কাটাকাটি হয়ে ঠিক আগের সূত্র <MathInline tex="P_m V = \sum P_i V_i" /> চলে আসে!)*</p>

      <StopcockMixingSim isDark={isDark} />

      <WorkedBox title="উদাহরণ ৬ (স্টপ-কক + অণুর সংখ্যা + তাপমাত্রা বৃদ্ধি)">
        <p>
          <strong>প্রশ্ন:</strong> <MathInline tex="27^\circ\text{C}" /> তাপমাত্রায় পাত্র A-তে <MathInline tex="300\text{ mm(Hg)}" /> চাপে{' '}
          <MathInline tex="800\text{ mL}" /> গ্যাস এবং পাত্র B-তে <MathInline tex="250\text{ mm(Hg)}" /> চাপে <MathInline tex="500\text{ mL}" /> গ্যাস
          আছে। (ক) পাত্র A-তে গ্যাসের অণুর সংখ্যা কত? (খ) স্টপ-কক খুলে দিলে <MathInline tex="27^\circ\text{C}" />-এ এবং{' '}
          <MathInline tex="40^\circ\text{C}" />-এ মিশ্রণের মোট চাপ কত হবে?
        </p>
        <p><strong>(ক) A গ্যাসের অণুর সংখ্যা (<MathInline tex="P = \frac{300}{760}\text{ atm}, V = 0.8\text{ L}, T = 300\text{ K}" />):</strong></p>
        <MathBlock tex="n = \frac{PV}{RT} = \frac{(300/760) \times 0.8}{0.082 \times 300} = 0.01284\text{ mol}" />
        <MathBlock tex="\text{অণুর সংখ্যা } N = 0.01284 \times 6.022 \times 10^{23} = 7.732 \times 10^{21}\text{ টি}" />
        <p><strong>(খ) <MathInline tex="27^\circ\text{C}" />-এ মোট চাপ (<MathInline tex="V = 800 + 500 = 1300\text{ mL}" />):</strong></p>
        <MathBlock tex="P_m = \frac{(300 \times 800) + (250 \times 500)}{1300} = \frac{240000 + 125000}{1300} = \frac{365000}{1300} = 280.77\text{ mm(Hg)}" />
        <p><strong><MathInline tex="40^\circ\text{C}" /> (<MathInline tex="313\text{ K}" />)-এ স্থির আয়তনে গে-লুসাক সূত্র:</strong></p>
        <MathBlock tex="P_2 = \frac{280.77 \times 313}{300} = 292.94\text{ mm(Hg)}" />
        <p className="font-semibold">উত্তর: (ক) <MathInline tex="7.732 \times 10^{21}\text{ টি}" />; (খ) <MathInline tex="280.77\text{ mm(Hg)}" /> ও <MathInline tex="292.94\text{ mm(Hg)}" /> ∎</p>
      </WorkedBox>

      <WorkedBox title="উদাহরণ ৭ (ভিন্ন তাপমাত্রায় ৩টি গ্যাসের মিশ্রণ — ভর্তি স্পেশাল)">
        <p>
          <strong>প্রশ্ন:</strong> <MathInline tex="17^\circ\text{C}" /> তাপমাত্রায় <MathInline tex="350\text{ mm(Hg)}" /> চাপে{' '}
          <MathInline tex="500\text{ mL N}_2" />, <MathInline tex="700\text{ mm(Hg)}" /> চাপে <MathInline tex="700\text{ mL O}_2" /> এবং{' '}
          <MathInline tex="760\text{ mm(Hg)}" /> চাপে <MathInline tex="300\text{ mL H}_2" /> গ্যাসকে একটি <MathInline tex="2.4\text{ L}" /> খালি
          পাত্রে মিশিয়ে <MathInline tex="35^\circ\text{C}" />-এ রাখা হলো। মিশ্রণের মোট চাপ কত?
        </p>
        <p>
          <strong>দেওয়া আছে:</strong> <MathInline tex="T_1 = T_2 = T_3 = (17+273) = 290\text{ K}" />,{' '}
          <MathInline tex="V = 2.4\text{ L} = 2400\text{ mL}" />, <MathInline tex="T_m = (35+273) = 308\text{ K}" />।
        </p>
        <MathBlock tex="\frac{P_m \times 2400}{308} = \frac{(350 \times 500) + (700 \times 700) + (760 \times 300)}{290} = \frac{175000 + 490000 + 228000}{290} = \frac{893000}{290}" />
        <MathBlock tex="P_m = \frac{893000 \times 308}{290 \times 2400} = 395.18\text{ mm(Hg)}" />
        <p className="font-semibold">উত্তর: <MathInline tex="395.18\text{ mm(Hg)}" /> ∎</p>
      </WorkedBox>

      {/* ==================== SECTION 3: MOIST GAS OVER WATER ==================== */}
      <Heading id="moist-gas">৩. পানির ওপর গ্যাস সংগ্রহ ও জলীয়বাষ্পের চাপ সংশোধন</Heading>

      <p>
        ল্যাবরেটরিতে <MathInline tex="\text{H}_2, \text{O}_2, \text{N}_2" />-এর মতো পানিতে অদ্রবণীয় গ্যাসকে সাধারণত পানির
        গামলায় উল্টানো মাপচোঙের ভেতর <strong>পানির নিম্নমুখী অপসারণ</strong> পদ্ধতিতে সংগ্রহ করা হয়।
      </p>

      <p>
        এতে একটি সূক্ষ্ম ঘটনা ঘটে—পানির উপরিভাগ থেকে কিছু পানি বাষ্প হয়ে ওই গ্যাসের সাথে মিশে যায়! ফলে মাপচোঙের ভেতরের
        মোট চাপ (<MathInline tex="P_{\text{total}}" />) আসলে দুটি চাপের যোগফল:
      </p>

      <MathBlock tex="P_{\text{total}} = P_{\text{dry}} + f \implies P_{\text{dry}} = P_{\text{total}} - f" />

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong><MathInline tex="P_{\text{total}}" /></strong> = আর্দ্র গ্যাসের মোট চাপ (ব্যারোমিটার বা মাপচোঙে মাপা চাপ)।</li>
        <li><strong><MathInline tex="f" /></strong> (বা <MathInline tex="P_{\text{vap}}" />) = ওই নির্দিষ্ট তাপমাত্রায় সম্পৃক্ত জলীয়বাষ্পের চাপ বা <strong>Aqueous Tension</strong> (এর মান কেবল তাপমাত্রার ওপর নির্ভর করে—তাপমাত্রা বাড়লে <MathInline tex="f" /> বাড়ে)।</li>
        <li><strong><MathInline tex="P_{\text{dry}}" /></strong> = কেবল শুষ্ক গ্যাসের আসল চাপ। STP-তে আয়তন বা ভর বের করার <strong>আগেই</strong> <MathInline tex="P_{\text{total}}" /> ও <MathInline tex="f" /> একই এককে এনে বিয়োগ করতে হবে।</li>
      </ul>

      <MoistGasWaterSim isDark={isDark} />

      {/* ==================== SECTION 4: DALTON PRACTICE ==================== */}
      <Heading id="dalton-practice">৪. ডাল্টনের সূত্রের হাতে-কলমে অনুশীলন (১৭টি সমস্যা)</Heading>

      <DaltonPracticeSection />

      {/* ==================== SECTION 5: GRAHAM'S LAW ==================== */}
      <Heading id="graham-law">৫. গ্রাহামের ব্যাপন ও অনুব্যাপন সূত্র, পার্থক্য ও বায়ুর কার্যকর ভর</Heading>

      <Callout type="analogy" title="বাস্তব উদাহরণ: সুগন্ধি ও KMnO₄ বনাম টায়ার পাংচার">
        <p>
          <strong>ব্যাপন (Diffusion):</strong> উচ্চ ঘনত্ব থেকে নিম্ন ঘনত্বে কঠিন, তরল বা গ্যাসের অণুগুলোর স্বতঃস্ফূর্ত ও
          সমভাবে চারদিকে ছড়িয়ে পড়া। যেমন: ঘরে পারফিউম বা <MathInline tex="\text{H}_2\text{S}" />-এর গন্ধ ছড়ানো, অথবা
          পানিতে পটাশিয়াম পারম্যাঙ্গানেটের (<MathInline tex="\text{KMnO}_4" />) দানা ছাড়লে নাড়াচাড়া ছাড়াই বেগুনি{' '}
          <MathInline tex="\text{MnO}_4^-" /> আয়ন পুরো পানিতে ছড়িয়ে পড়া।
        </p>
        <p>
          <strong>অনুব্যাপন বা নিঃসরণ (Effusion):</strong> বাহ্যিক উচ্চ চাপের প্রভাবে পাত্রের অতি সরু ছিদ্রপথ দিয়ে গ্যাস
          অণুর সজোরে একমুখী বেরিয়ে আসা। যেমন: গাড়ির টায়ার পাংচার হলে বাতাস সশব্দে বের হওয়া, বা উচ্চচাপের অ্যামোনিয়া
          সিলিন্ডারের সূক্ষ্ম ছিদ্র দিয়ে গ্যাস নির্গত হওয়া।
        </p>
      </Callout>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>বৈশিষ্ট্য</th>
              <th>ব্যাপন (Diffusion)</th>
              <th>নিঃসরণ বা অনুব্যাপন (Effusion)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>মূল কারণ</strong></td>
              <td>অণুগুলোর নিজস্ব স্বতঃস্ফূর্ত এলোমেলো চলাচল</td>
              <td>পাত্রের ভেতরে ও বাইরে <strong>চাপের বড় পার্থক্য</strong> (<MathInline tex="\Delta P" />)</td>
            </tr>
            <tr>
              <td><strong>বায়ুচাপ</strong></td>
              <td>ভেতরে ও বাইরে সমান চাপ থাকে</td>
              <td>ভেতরে উচ্চ চাপ, বাইরে কম চাপ বা ভ্যাকুয়াম</td>
            </tr>
            <tr>
              <td><strong>প্রক্রিয়ার গতি</strong></td>
              <td>সমবায়ুচাপে ঘটে বলে তুলনামূলক <strong>মন্থর</strong></td>
              <td>উচ্চ চাপের ধাক্কায় <strong>অত্যন্ত দ্রুত ও একমুখী</strong></td>
            </tr>
            <tr>
              <td><strong>ছিদ্রের <MathInline tex="100\text{ nm}" /> শর্ত</strong></td>
              <td>অণুর মধ্যবর্তী দূরত্ব (<MathInline tex="\approx 100\text{ nm}" />)-এর চেয়ে ছিদ্র ছোট হলে বা খোলা মাধ্যমে</td>
              <td>ছিদ্র <MathInline tex="100\text{ nm}" />-এর চেয়ে বড় হলে ও উচ্চ চাপ থাকলে</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="info" title="গ্রাহামের ব্যাপন সূত্র (১৮৪৬ — স্কটিশ রসায়নবিদ টমাস গ্রাহাম)">
        <p>
          <strong>
            স্থির তাপমাত্রা ও চাপে কোনো গ্যাসের ব্যাপন বা অনুব্যাপন হার (<MathInline tex="r" />) ওই গ্যাসের ঘনত্ব (
            <MathInline tex="d" />) বা মোলার ভরের (<MathInline tex="M" />) বর্গমূলের ব্যস্তানুপাতিক।
          </strong>
        </p>
      </Callout>

      <MathBlock tex="r \propto \frac{1}{\sqrt{d}} \quad \text{এবং} \quad r \propto \frac{1}{\sqrt{M}} \implies \frac{r_1}{r_2} = \sqrt{\frac{d_2}{d_1}} = \sqrt{\frac{M_2}{M_1}}" />

      <p>
        <strong>ব্যাপনের হার কোন ৩টি বিষয়ের ওপর নির্ভর করে?</strong>
      </p>
      <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong>গ্যাসের মোলার ভর (<MathInline tex="M" />) বা ঘনত্ব (<MathInline tex="d" />):</strong> ভর কমলে ব্যাপন হার বাড়ে।</li>
        <li><strong>তাপমাত্রা (<MathInline tex="T" />) ও চাপ (<MathInline tex="P" />):</strong> দুটোই বাড়লে অণুর বেগ ও ধাক্কা বাড়ে বলে ব্যাপন হার বাড়ে। <em>(যেমন <MathInline tex="5^\circ\text{C}" />-এ <MathInline tex="\text{CO}" />, <MathInline tex="35^\circ\text{C}" />-এ <MathInline tex="\text{CO}" />, <MathInline tex="5^\circ\text{C}" />-এ <MathInline tex="\text{Ne}" /> এবং <MathInline tex="35^\circ\text{C}" />-এ <MathInline tex="\text{Ne}" />—এদের মধ্যে সবচেয়ে হালকা ও সবচেয়ে উষ্ণ হওয়ায় <strong><MathInline tex="35^\circ\text{C}" />-এ <MathInline tex="\text{Ne}" /></strong>-এর ব্যাপন হার সর্বাধিক!)</em></li>
        <li><strong>দেয়ালের সূক্ষ্ম ছিদ্রের আকার ও গ্যাস অণুর আকার।</strong></li>
      </ol>

      <p>
        <strong>আয়তন (<MathInline tex="V" />), সময় (<MathInline tex="t" />) ও অতিক্রান্ত দূরত্ব (<MathInline tex="l" />)-এর সাথে সম্পর্ক:</strong>{' '}
        একক সময়ে যতটুকু গ্যাস ব্যাপিত হয়, তা-ই ব্যাপন হার (<MathInline tex="r = \frac{V}{t}" /> বা <MathInline tex="r = \frac{l}{t}" />)।
        আয়তন সমান হলে (<MathInline tex="V_1 = V_2" />) ভারী গ্যাসের সময় বেশি লাগে (<MathInline tex="t \propto \sqrt{M}" />):
      </p>

      <MathBlock tex="\frac{r_1}{r_2} = \frac{t_2}{t_1} = \sqrt{\frac{M_2}{M_1}} = \sqrt{\frac{d_2}{d_1}} \implies \frac{t_1}{t_2} = \sqrt{\frac{M_1}{M_2}}" />

      <DiffusionVsEffusionSim isDark={isDark} />

      <WorkedBox title="উদাহরণ ৮ (বায়ুর বাষ্পঘনত্ব ও কার্যকর আণবিক ভর নির্ণয় — খুব জনপ্রিয়!)">
        <p>
          <strong>প্রশ্ন:</strong> পৃথিবীর বায়ুমণ্ডলে আয়তন হিসেবে <MathInline tex="80\%" /> নাইট্রোজেন ও <MathInline tex="20\%" /> অক্সিজেন
          আছে। বায়ুর বাষ্পঘনত্ব (হাইড্রোজেনের তুলনায়) ও বায়ুর কার্যকর আণবিক ভর নির্ণয় করো।
        </p>
        <p><strong>কৌশল:</strong> কোনো গ্যাসের বাষ্পঘনত্ব <MathInline tex="D = \frac{M}{2}" />। তাই <MathInline tex="D_{\text{N}_2} = \frac{28}{2} = 14" /> এবং <MathInline tex="D_{\text{O}_2} = \frac{32}{2} = 16" />।</p>
        <MathBlock tex="\text{বায়ুর বাষ্পঘনত্ব } D_{\text{air}} = \left(14 \times \frac{80}{100}\right) + \left(16 \times \frac{20}{100}\right) = 11.2 + 3.2 = 14.4" />
        <MathBlock tex="\text{বায়ুর কার্যকর আণবিক ভর } M_{\text{air}} = \left(28 \times \frac{80}{100}\right) + \left(32 \times \frac{20}{100}\right) = 22.4 + 6.4 = 28.8" />
        <p className="font-semibold">উত্তর: বায়ুর বাষ্পঘনত্ব <MathInline tex="14.4" /> এবং কার্যকর আণবিক ভর <MathInline tex="28.8" /> ∎</p>
      </WorkedBox>

      <WorkedBox title="উদাহরণ ৯ (সমআয়তনে সময় থেকে ওজোন শনাক্তকরণ)">
        <p>
          <strong>প্রশ্ন:</strong> একই তাপমাত্রা ও চাপে সমআয়তনের একটি অজ্ঞাত গ্যাস ও ক্লোরিন (<MathInline tex="\text{Cl}_2" />) একটি
          ছিদ্রপথ দিয়ে নিঃসরিত হতে যথাক্রমে <MathInline tex="1.0" /> মিনিট ও <MathInline tex="73" /> সেকেন্ড নেয়। অজ্ঞাত গ্যাসটির আণবিক ভর কত?
        </p>
        <p><strong>সমাধান:</strong> <MathInline tex="t_1 = 1\text{ min} = 60\text{ s}" />, <MathInline tex="t_2 = 73\text{ s}" />, <MathInline tex="M_2 = 71" />।</p>
        <MathBlock tex="M_1 = M_2 \left(\frac{t_1}{t_2}\right)^2 = 71 \times \left(\frac{60}{73}\right)^2 = 71 \times \frac{3600}{5329} = 48\text{ g mol}^{-1} \quad (\text{ওজোন, } \text{O}_3)" />
        <p className="font-semibold">উত্তর: <MathInline tex="48" /> ∎</p>
      </WorkedBox>

      <WorkedBox title="উদাহরণ ১০ (নিঃসরণ হারের অনুপাত থেকে ঘনত্ব ও আণবিক ভর)">
        <p>
          <strong>প্রশ্ন:</strong> একই তাপমাত্রা ও চাপে একটি অজ্ঞাত গ্যাস ও ক্লোরিনের নিঃসরণ হারের অনুপাত <MathInline tex="6 : 5" />।
          ক্লোরিনের বাষ্পঘনত্ব <MathInline tex="36" /> হলে অজ্ঞাত গ্যাসটির বাষ্পঘনত্ব ও আণবিক ভর কত?
        </p>
        <MathBlock tex="\frac{r_1}{r_2} = \sqrt{\frac{d_2}{d_1}} \implies \frac{6}{5} = \sqrt{\frac{36}{d_1}} \implies \frac{36}{25} = \frac{36}{d_1} \implies d_1 = 25" />
        <MathBlock tex="\text{অজ্ঞাত গ্যাসের আণবিক ভর } M_1 = 2 \times d_1 = 2 \times 25 = 50" />
        <p className="font-semibold">উত্তর: ঘনত্ব <MathInline tex="25" /> এবং আণবিক ভর <MathInline tex="50" /> ∎</p>
      </WorkedBox>

      <WorkedBox title="উদাহরণ ১১ (একই সময়ে ভিন্ন আয়তন নিঃসরণ)">
        <p>
          <strong>প্রশ্ন:</strong> STP-তে কোনো সূক্ষ্ম ছিদ্রযুক্ত পাত্র থেকে <MathInline tex="5" /> মিনিটে <MathInline tex="1.0\text{ L H}_2" /> গ্যাস
          নিঃসরিত হলে একই অবস্থায় একই সময়ে কী পরিমাণ <MathInline tex="\text{O}_2" /> গ্যাস নিঃসরিত হবে?
        </p>
        <MathBlock tex="r_1 = \frac{1.0}{5} = 0.2\text{ L min}^{-1}, \qquad \frac{r_1}{r_2} = \sqrt{\frac{32}{2.016}} = 3.984 \implies r_2 = \frac{0.2}{3.984} = 0.0502\text{ L min}^{-1}" />
        <MathBlock tex="5\text{ মিনিটে নিঃসরিত } \text{O}_2 = 5 \times 0.0502 = 0.25\text{ L}" />
        <p className="font-semibold">উত্তর: <MathInline tex="0.25\text{ L}" /> ∎</p>
      </WorkedBox>

      {/* ==================== SECTION 6: HCL-NH3 SMOKE RING ==================== */}
      <Heading id="hcl-nh3-smoke">৬. HCl – NH₃ সাদা ধোঁয়ার বলয় পরীক্ষা ও দূরত্ব সূত্র</Heading>

      <p>
        গ্রাহামের সূত্রের সবচেয়ে বিখ্যাত ল্যাবরেটরি প্রমাণ হলো <strong>কাচনলে সাদা ধোঁয়ার বলয় পরীক্ষা</strong>। দুই মুখ খোলা{' '}
        <MathInline tex="35\text{ cm}" /> লম্বা শুষ্ক কাচনলের বাম মুখে <MathInline tex="5\text{ cm}" /> গভীরতায় গাঢ়{' '}
        <MathInline tex="\text{HCl}" />-সিক্ত তুলা এবং ডান মুখে <MathInline tex="5\text{ cm}" /> গভীরতায় গাঢ়{' '}
        <MathInline tex="\text{NH}_3" />-সিক্ত তুলা রাখা হয় (ফলে মাঝের মুক্ত দৈর্ঘ্য <MathInline tex="L = 35 - 5 - 5 = 25\text{ cm}" />)।
      </p>

      <MathBlock tex="\text{HCl(g)} + \text{NH}_3\text{(g)} \longrightarrow \text{NH}_4\text{Cl(s)} \;\;(\text{সাদা ধোঁয়ার বলয়})" />

      <p>
        <strong>পরীক্ষালব্ধ বনাম তাত্ত্বিক প্রমাণ:</strong> যেহেতু <MathInline tex="\text{NH}_3\ (M = 17)" /> হালকা এবং{' '}
        <MathInline tex="\text{HCl}\ (M = 36.5)" /> ভারী, তাই <MathInline tex="\text{NH}_3" /> দ্রুত ছুটে এসে{' '}
        <strong><MathInline tex="\text{HCl}" /> প্রান্ত থেকে মাত্র <MathInline tex="10\text{ cm}" /> দূরে</strong> এবং{' '}
        <strong><MathInline tex="\text{NH}_3" /> প্রান্ত থেকে <MathInline tex="15\text{ cm}" /> দূরে</strong> সাদা ধোঁয়ার বলয় তৈরি করে।
      </p>
      <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
        <li>পরীক্ষালব্ধ অনুপাত: <MathInline tex="\frac{r_{\text{NH}_3}}{r_{\text{HCl}}} = \frac{15}{10} = \mathbf{1.5}" /></li>
        <li>গ্রাহামের সূত্রমতে তাত্ত্বিক অনুপাত: <MathInline tex="\sqrt{\frac{M_{\text{HCl}}}{M_{\text{NH}_3}}} = \sqrt{\frac{36.5}{17}} = \mathbf{1.465 \approx 1.5}" /></li>
      </ul>

      <p>নলের মোট মুক্ত দৈর্ঘ্য <MathInline tex="L" /> এবং <MathInline tex="\text{HCl}" /> প্রান্ত থেকে দূরত্ব <MathInline tex="x" /> হলে:</p>
      <MathBlock tex="\frac{x}{L - x} = \sqrt{\frac{M_{\text{NH}_3}}{M_{\text{HCl}}}} = \sqrt{\frac{17}{36.5}} = 0.6825 \implies x \approx 0.4056\, L" />

      <HclNh3TubeSim isDark={isDark} />

      <WorkedBox title="উদাহরণ ১২ (৩০ cm নলে NH₃ প্রান্ত থেকে দূরত্ব নির্ণয়)">
        <p>
          <strong>প্রশ্ন:</strong> <MathInline tex="\text{NH}_3" /> এবং <MathInline tex="\text{HCl}" /> গ্যাসের দুটি পাত্র একটি{' '}
          <MathInline tex="30\text{ cm}" /> লম্বা নল দিয়ে যুক্ত। একসাথে ব্যাপিত হতে দিলে <MathInline tex="\text{NH}_3" /> প্রান্ত
          থেকে কত দূরে সাদা ধোঁয়া সৃষ্টি হবে?
        </p>
        <p>ধরি, <MathInline tex="\text{NH}_3" /> প্রান্ত থেকে <MathInline tex="x\text{ cm}" /> দূরে মিলিত হয় (তাহলে <MathInline tex="\text{HCl}" /> প্রান্ত থেকে <MathInline tex="30 - x" />)।</p>
        <MathBlock tex="\frac{x}{30 - x} = \sqrt{\frac{36.5}{17}} = 1.465 \implies x = 43.95 - 1.465x \implies 2.465x = 43.95 \implies x = 17.83\text{ cm}" />
        <p className="font-semibold">উত্তর: <MathInline tex="\text{NH}_3" /> প্রান্ত থেকে <MathInline tex="17.83\text{ cm}" /> দূরে ∎</p>
      </WorkedBox>

      {/* ==================== SECTION 7: UNEQUAL VOLUME, PRESSURE & APPLICATIONS ==================== */}
      <Heading id="pressure-applications">৭. অসম আয়তন, ভিন্ন চাপ, মিশ্রণের গড় ভর ও ৪টি আধুনিক প্রয়োগ</Heading>

      <SubHeading>(ক) অসম আয়তন (<MathInline tex="V_1 \neq V_2" />) ও অসম দূরত্ব (<MathInline tex="l_1 \neq l_2" />)</SubHeading>
      <MathBlock tex="\frac{r_1}{r_2} = \frac{V_1 / t_1}{V_2 / t_2} = \frac{l_1 / t_1}{l_2 / t_2} = \sqrt{\frac{M_2}{M_1}} = \sqrt{\frac{d_2}{d_1}}" />

      <SubHeading>(খ) স্থির তাপমাত্রায় কিন্তু ভিন্ন চাপে (<MathInline tex="P_A \neq P_B" />) অনুব্যাপন ও সময়-চাপ শর্টকাট</SubHeading>

      <p>
        চাপ বাড়লে ছিদ্রপথে অণুর ধাক্কা বেড়ে যায় বলে অনুব্যাপন হার চাপের <strong>সমানুপাতিক (<MathInline tex="r \propto P" />)</strong> হয়।
        তাই ভিন্ন চাপে থাকা দুটি গ্যাসের জন্য তিনটি মহাগুরুত্বপূর্ণ সূত্র:
      </p>

      <MathBlock tex="r \propto \frac{P}{\sqrt{M}} \implies \frac{r_A}{r_B} = \frac{P_A}{P_B}\sqrt{\frac{M_B}{M_A}}" />
      <MathBlock tex="\text{সমআয়তন বা সমদূরত্বের সময়ের শর্টকাট: } \quad \frac{t_B}{t_A} = \frac{P_A}{P_B}\sqrt{\frac{M_B}{M_A}} \implies \frac{P_1 t_1}{\sqrt{M_1}} = \frac{P_2 t_2}{\sqrt{M_2}}" />
      <MathBlock tex="\text{সরাসরি ভর ও আয়তন থেকে: } \quad \frac{r_A}{r_B} = \frac{P_A}{P_B}\sqrt{\frac{w_B T_B P_A V_A}{P_B V_B w_A T_A}}" />

      <PressureEffusionRaceSim />

      <SubHeading>(গ) গ্রাহামের ব্যাপন সূত্রের ৪টি গুরুত্বপূর্ণ আধুনিক প্রয়োগ</SubHeading>

      <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base">
        <li>
          <strong>অজানা গ্যাসের আণবিক ভর নির্ণয়:</strong> পরিচিত গ্যাসের সাথে ব্যাপন সময় বা হার তুলনা করে অজানা গ্যাসের{' '}
          <MathInline tex="M" /> নির্ণয় করা যায়।
        </li>
        <li>
          <strong>অ্যাটমোলাইসিস (Atmolysis):</strong> ব্যাপন বা নিঃসরণ হারের পার্থক্যের ভিত্তিতে সচ্ছিদ্র পর্দার সাহায্যে
          গ্যাস মিশ্রণ থেকে উপাদান গ্যাস পৃথক বা গাঢ়ীকরণ করার পদ্ধতিকে <strong>অ্যাটমোলাইসিস</strong> বলে।
        </li>
        <li>
          <strong>কয়লা খনিতে বিপদ সংকেত (মার্শ গ্যাস বা অ্যানসেলের অ্যালার্ম):</strong> খনিতে বিষাক্ত ও বিস্ফোরক মিথেন (
          <MathInline tex="\text{CH}_4, M = 16" />) বাতাসের (<MathInline tex="M \approx 28.8" />) চেয়ে হালকা হওয়ায় সচ্ছিদ্র
          পাত্রের ভেতর দ্রুত ঢুকে চাপ বাড়িয়ে স্বয়ংক্রিয় বিপদ-ঘণ্টা বাজিয়ে দেয়।
        </li>
        <li>
          <strong>আইসোটোপ পৃথকীকরণ (<MathInline tex="\text{UF}_6" /> ও <MathInline tex="\text{H}_2/\text{HD}/\text{D}_2" />):</strong>
          <ul className="list-disc pl-5 mt-1 space-y-1">
            <li>
              প্রকৃতিতে ইউরেনিয়ামের দুটি আইসোটোপ থাকে: <strong><MathInline tex="^{235}\text{U}\ (0.7\%)" /></strong> (নিউক্লিয়ার জ্বালানি) ও{' '}
              <strong><MathInline tex="^{238}\text{U}\ (99.3\%)" /></strong>। এদের গ্যাসীয় <MathInline tex="\text{UF}_6" /> (স্ফুটনাঙ্ক{' '}
              <MathInline tex="329\text{ K}" />) বানিয়ে সচ্ছিদ্র পর্দায় বারবার ব্যাপন ঘটিয়ে <MathInline tex="^{235}\text{UF}_6\ (M = 349)" />-কে{' '}
              <MathInline tex="^{238}\text{UF}_6\ (M = 352)" /> থেকে পৃথক করা হয়:{' '}
              <MathInline tex="\frac{r(^{235}\text{UF}_6)}{r(^{238}\text{UF}_6)} = \sqrt{\frac{352}{349}} = \mathbf{1.0043}" />।
            </li>
            <li>
              একইভাবে হাইড্রোজেনের ৩টি আইসোটোপ অণুর আপেক্ষিক ব্যাপন হার (<MathInline tex="\text{D}_2 = 1" /> ধরে):{' '}
              <strong><MathInline tex="\text{H}_2\ (1.414) > \text{HD}\ (1.154) > \text{D}_2\ (1.000)" /></strong>।
            </li>
          </ul>
        </li>
      </ol>

      <SubHeading>(ঘ) উচ্চতর ও ভর্তি-মানের ৪টি মাস্টার উদাহরণ</SubHeading>

      <WorkedBox title="উদাহরণ ১৩ (২০% অজানা গ্যাস মিশ্রিত অক্সিজেন — কার্যকর আণবিক ভর)">
        <p>
          <strong>প্রশ্ন:</strong> নির্দিষ্ট আয়তনের বিশুদ্ধ <MathInline tex="\text{O}_2" /> নিঃসরিত হতে <MathInline tex="80\text{ s}" /> এবং
          একই অবস্থায় সমআয়তনের <MathInline tex="20\%" /> অজানা গ্যাস মিশ্রিত <MathInline tex="\text{O}_2" /> নিঃসরিত হতে{' '}
          <MathInline tex="85\text{ s}" /> লাগে। অজানা গ্যাসটির আণবিক ভর কত?
        </p>
        <MathBlock tex="M_{\text{mix}} = 32 \times \left(\frac{85}{80}\right)^2 = 32 \times 1.1289 = 36.125" />
        <MathBlock tex="0.80 \times 32 + 0.20\, M_x = 36.125 \implies 25.6 + 0.20\, M_x = 36.125 \implies M_x = \frac{10.525}{0.20} = 52.625" />
        <p className="font-semibold">উত্তর: <MathInline tex="52.625\text{ g mol}^{-1}" /> ∎</p>
      </WorkedBox>

      <WorkedBox title="উদাহরণ ১৪ (উল্টো শতকরা নির্ণয়: CO₂ ও CO মিশ্রণে CO-এর শতকরা হার)">
        <p>
          <strong>প্রশ্ন:</strong> একটি নির্দিষ্ট আয়তনের <MathInline tex="\text{CO}_2" /> নিঃসরিত হতে <MathInline tex="65\text{ s}" /> লাগে।
          কিন্তু <MathInline tex="\text{CO}_2" /> ও <MathInline tex="\text{CO}" />-এর একই আয়তনের একটি মিশ্রণ নিঃসরিত হতে{' '}
          <MathInline tex="58\text{ s}" /> লাগে। মিশ্রণে <MathInline tex="\text{CO}" />-এর শতকরা হার কত?
        </p>
        <p><strong>ধাপ ১ — মিশ্রণের গড় আণবিক ভর (<MathInline tex="M_{\text{mix}}" />):</strong></p>
        <MathBlock tex="\frac{58}{65} = \sqrt{\frac{M_{\text{mix}}}{44}} \implies M_{\text{mix}} = 44 \times \left(\frac{58}{65}\right)^2 = 35.03" />
        <p><strong>ধাপ ২ — ধরি, <MathInline tex="\text{CO}" /> আছে <MathInline tex="x\%" /> এবং <MathInline tex="\text{CO}_2" /> আছে <MathInline tex="(100 - x)\%" />:</strong></p>
        <MathBlock tex="44 \times \frac{100 - x}{100} + 28 \times \frac{x}{100} = 35.03 \implies 44 - 0.16x = 35.03 \implies x = \frac{8.97}{0.16} = 56.063\%" />
        <p className="font-semibold">উত্তর: মিশ্রণে <MathInline tex="\text{CO}" />-এর শতকরা হার <MathInline tex="= 56.063\%" /> ∎</p>
      </WorkedBox>

      <WorkedBox title="উদাহরণ ১৫ (ভিন্ন চাপ + ভিন্ন মোল অনুপাত মিশ্রণ — সুপার ভর্তি অঙ্ক!)">
        <p>
          <strong>প্রশ্ন:</strong> নির্দিষ্ট আয়তনের <MathInline tex="\text{He}" /> ও <MathInline tex="\text{CH}_4" />-এর{' '}
          <MathInline tex="5 : 1" /> মোল অনুপাতের মিশ্রণ <MathInline tex="1\text{ atm}" /> চাপে ব্যাপিত হতে <MathInline tex="60" /> মিনিট
          সময় লাগে। একই গ্যাস উপাদান নিয়ে <MathInline tex="2\text{ atm}" /> চাপে <MathInline tex="1 : 5" /> মোল অনুপাতের মিশ্রণ
          ব্যাপিত হতে কত সময় লাগবে?
        </p>
        <p><strong>ধাপ ১ — উভয় মিশ্রণের কার্যকর আণবিক ভর (<MathInline tex="M_{\text{He}} = 4, M_{\text{CH}_4} = 16" />):</strong></p>
        <MathBlock tex="M_1 = \frac{(5 \times 4) + (1 \times 16)}{5 + 1} = \frac{36}{6} = 6, \qquad M_2 = \frac{(1 \times 4) + (5 \times 16)}{1 + 5} = \frac{84}{6} = 14" />
        <p><strong>ধাপ ২ — ভিন্ন চাপে সময় শর্টকাট (<MathInline tex="\frac{P_1 t_1}{\sqrt{M_1}} = \frac{P_2 t_2}{\sqrt{M_2}}" />):</strong></p>
        <MathBlock tex="\frac{1 \times 60}{\sqrt{6}} = \frac{2 \times t_2}{\sqrt{14}} \implies t_2 = \frac{60 \times \sqrt{14}}{2 \times \sqrt{6}} = 30 \times \sqrt{\frac{14}{6}} = 30 \times 1.5275 = 45.83\text{ min}" />
        <p className="font-semibold">উত্তর: <MathInline tex="45.83" /> মিনিট ∎</p>
      </WorkedBox>

      <WorkedBox title="উদাহরণ ১৬ (তিন-পাত্রের ভিন্ন চাপের রেস: কোন গ্যাসটি আগে পাত্র-৩-এ পৌঁছবে?)">
        <p>
          <strong>প্রশ্ন:</strong> <MathInline tex="20^\circ\text{C}" /> তাপমাত্রায় পাত্র-১ (<MathInline tex="300\text{ mL}, 780\text{ mm Hg}" />)-এ{' '}
          <MathInline tex="0.54\text{ g A}" /> এবং পাত্র-২ (<MathInline tex="200\text{ mL}, 1.20\text{ atm}" />)-এ{' '}
          <MathInline tex="0.21\text{ g B}" /> আছে। উভয় পাত্র সমান <MathInline tex="2\text{ cm}" /> নল দিয়ে মাঝের পাত্র-৩-এর সাথে
          যুক্ত। স্টপ-কক খুলে দিলে কোন গ্যাসটি আগে পাত্র-৩-এ পৌঁছবে?
        </p>
        <p><strong>ধাপ ১ — আণবিক ভর (<MathInline tex="T = 293\text{ K}, R = 0.082" />):</strong></p>
        <MathBlock tex="P_A = \frac{780}{760} = 1.026\text{ atm} \implies M_A = \frac{0.54 \times 0.082 \times 293}{1.026 \times 0.3} = 42.14" />
        <MathBlock tex="P_B = 1.20\text{ atm} \implies M_B = \frac{0.21 \times 0.082 \times 293}{1.20 \times 0.2} = 21.02" />
        <p><strong>ধাপ ২ — ভিন্ন চাপে সমান <MathInline tex="2\text{ cm}" /> পথ অতিক্রমের সময়ের অনুপাত:</strong></p>
        <MathBlock tex="\frac{t_B}{t_A} = \frac{r_A}{r_B} = \frac{P_A}{P_B}\sqrt{\frac{M_B}{M_A}} = \frac{1.026}{1.20}\sqrt{\frac{21.02}{42.14}} = 0.855 \times 0.706 = 0.60 \implies t_B = 0.60\, t_A" />
        <p className="font-semibold">
          সিদ্ধান্ত: A-এর <MathInline tex="10\text{ s}" /> লাগলে B-এর লাগবে মাত্র <MathInline tex="6\text{ s}" />। তাই{' '}
          <strong>পাত্র-২-এর B গ্যাসটি আগে পাত্র-৩-এ পৌঁছবে!</strong> ∎
        </p>
      </WorkedBox>

      {/* ==================== SECTION 8: GRAHAM PRACTICE ==================== */}
      <Heading id="graham-practice">৮. গ্রাহামের সূত্রের হাতে-কলমে অনুশীলন (১৯টি সমস্যা)</Heading>

      <GrahamPracticeSection />

      {/* ==================== SECTION 9: PATTERN X-RAY CHEAT SHEET ==================== */}
      <Heading id="pattern-xray">৯. একনজরে প্যাটার্ন এক্স-রে চিট-শিট</Heading>

      <p>পরীক্ষার হলে প্রশ্ন দেখেই ২ সেকেন্ডে সঠিক সূত্র ধরার জন্য এই সম্পূর্ণ এক্স-রে টেবিলটি মাথায় গেঁথে রাখো:</p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>প্রশ্নের সিগন্যাল (কী দেখে চিনবে)</th>
              <th>সরাসরি সূত্র</th>
              <th>সতর্কতা (কমন ভুল)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>মিশ্রণে গ্যাসগুলোর ভর (<MathInline tex="w" />) দেওয়া আছে</td>
              <td><MathInline tex="n_i = \frac{w_i}{M_i},\; X_i = \frac{n_i}{n},\; P_i = X_i P_m" /></td>
              <td>ভরের অনুপাত নয়—আগে মোল বের করতে হবে</td>
            </tr>
            <tr>
              <td>ডুবুরির সিলিন্ডার ও গভীরতার চাপ</td>
              <td><MathInline tex="X_{\text{O}_2} = \frac{0.21}{P_{\text{water}}}" /></td>
              <td>রেগুলেটর চাপ বদলালেও <MathInline tex="X_{\text{O}_2}" /> স্থির থাকে</td>
            </tr>
            <tr>
              <td>দুটি উদ্বায়ী তরলের আদর্শ দ্রবণ</td>
              <td><MathInline tex="P_{\text{total}} = P_{\text{vap}(A)} X_A + P_{\text{vap}(B)} X_B" /></td>
              <td>আগে প্রতিটির ভরকে আণবিক ভরে ভাগ করে মোল বের করবে</td>
            </tr>
            <tr>
              <td>দুটি পাত্র <strong>স্টপ-কক</strong> দিয়ে যুক্ত</td>
              <td><MathInline tex="P_m = \frac{P_1 V_1 + P_2 V_2}{V_1 + V_2}" /></td>
              <td>কখনোই <MathInline tex="P_1 + P_2" /> নয়; আয়তন হবে <MathInline tex="V_1 + V_2" /></td>
            </tr>
            <tr>
              <td>আলাদা <strong>শূন্য ফ্লাস্কে (<MathInline tex="V" />)</strong> ঢালা হলো</td>
              <td><MathInline tex="P_m = \frac{P_1 V_1 + P_2 V_2}{V}" /></td>
              <td>সব চাপ ও আয়তন একই এককে আনবে</td>
            </tr>
            <tr>
              <td>মেশানোর পর <strong>তাপমাত্রাও বদলে গেল</strong></td>
              <td><MathInline tex="\frac{P_m V}{T_m} = \frac{P_1 V_1}{T_1} + \frac{P_2 V_2}{T_2}" /></td>
              <td>তাপমাত্রা সবসময় কেলভিনে (K) বসাবে</td>
            </tr>
            <tr>
              <td><strong>পানির ওপর</strong> গ্যাস সংগ্রহ</td>
              <td><MathInline tex="P_{\text{dry}} = P_{\text{total}} - f" />, তারপর <MathInline tex="\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}" /></td>
              <td><MathInline tex="P_{\text{total}}" /> ও <MathInline tex="f" />-এর একক একরকম করে তবেই বিয়োগ</td>
            </tr>
            <tr>
              <td><strong>সমআয়তনের</strong> দুই গ্যাসের ব্যাপন সময়</td>
              <td><MathInline tex="\frac{t_1}{t_2} = \sqrt{\frac{M_1}{M_2}}" /></td>
              <td>ভারী গ্যাসের সময় বেশি লাগে (সমানুপাতিক!)</td>
            </tr>
            <tr>
              <td><strong>অসম আয়তন</strong> (<MathInline tex="V_1, V_2" />) ও ভিন্ন সময়</td>
              <td><MathInline tex="\frac{V_1/t_1}{V_2/t_2} = \sqrt{\frac{M_2}{M_1}}" /></td>
              <td>আগে <MathInline tex="r = V/t" /> বের করে অনুপাত করবে</td>
            </tr>
            <tr>
              <td>কাচনলে দুই প্রান্তে <MathInline tex="\text{HCl}" /> ও <MathInline tex="\text{NH}_3" /></td>
              <td><MathInline tex="\frac{x}{L - x} = \sqrt{\frac{17}{36.5}}" /></td>
              <td>ধোঁয়া সর্বদা ভারী <MathInline tex="\text{HCl}" />-এর কাছাকাছি জমে</td>
            </tr>
            <tr>
              <td><strong>ভিন্ন চাপে</strong> অনুব্যাপন বা সময় তুলনা</td>
              <td><MathInline tex="\frac{r_A}{r_B} = \frac{P_A}{P_B}\sqrt{\frac{M_B}{M_A}}" /> বা <MathInline tex="\frac{P_1 t_1}{\sqrt{M_1}} = \frac{P_2 t_2}{\sqrt{M_2}}" /></td>
              <td>চাপ সমানুপাতিক, আণবিক ভর বর্গমূলের ব্যস্তানুপাতিক</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ==================== SECTION 10: QUIZ ==================== */}
      <Heading id="quiz">১০. অনুশীলন কুইজ (২৫টি MCQ)</Heading>

      <QuizSection questions={LECTURE_04_QUIZ} />
    </article>
  );
}
