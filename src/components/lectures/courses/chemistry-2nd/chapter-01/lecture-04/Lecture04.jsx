"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import DaltonPartialPressureSim from './animations/DaltonPartialPressureSim.jsx';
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
      <Heading id="dalton-law">১. ডাল্টনের আংশিক চাপ সূত্র ও মোল ভগ্নাংশের প্রমাণ</Heading>

      <Callout type="analogy" title="বাস্তব উপমা: তিন বন্ধুর ভাড়া ভাগ করে দেওয়া">
        <p>
          ধরো, একটি বড় হলে তিনজন বন্ধু মিলে একটি ভারী দরজা ঠেলে ধরে রেখেছে—প্রথমজন দিচ্ছে ২০ নিউটন ধাক্কা, দ্বিতীয়জন
          ৩০ নিউটন এবং তৃতীয়জন ৫০ নিউটন। তাহলে দরজার ওপর মোট ধাক্কা হবে <MathInline tex="20 + 30 + 50 = 100" /> নিউটন।
        </p>
        <p>
          একটি পাত্রে পরস্পর বিক্রিয়াহীন একাধিক গ্যাস রাখলেও ঠিক তাই ঘটে! প্রতিটি গ্যাস মনে করে পুরো পাত্রটি শুধু তার
          একাই—তাই প্রত্যেকে স্বাধীনভাবে দেয়ালে ধাক্কা দেয়, আর সবার ধাক্কার যোগফলই হয় <strong>মিশ্রণের মোট চাপ</strong>।
        </p>
      </Callout>

      <SubHeading>আংশিক চাপ (Partial Pressure) কী?</SubHeading>

      <p>
        নির্দিষ্ট তাপমাত্রায় পরস্পর বিক্রিয়াহীন একাধিক গ্যাসের মিশ্রণে যেকোনো একটি উপাদান গ্যাস যদি একা ওই মিশ্রণের পুরো
        আয়তন দখল করত, তবে সেটি পাত্রের দেয়ালে যে চাপ দিত—তাকেই ওই উপাদান গ্যাসটির <strong>আংশিক চাপ</strong> বলে।
      </p>

      <Callout type="info" title="ডাল্টনের আংশিক চাপ সূত্র (১৮০১)">
        <p>
          <strong>
            স্থির তাপমাত্রায় পরস্পর বিক্রিয়াহীন দুই বা ততোধিক গ্যাসের মিশ্রণের মোট চাপ, ওই তাপমাত্রায় উপাদান গ্যাসগুলোর
            নিজ নিজ আংশিক চাপের সমষ্টির সমান।
          </strong>
        </p>
      </Callout>

      <MathBlock tex="P_m = P_1 + P_2 + P_3 + \cdots + P_i" />

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong><MathInline tex="P_m" /></strong> = গ্যাস মিশ্রণের মোট চাপ (Total Pressure)।</li>
        <li><strong><MathInline tex="P_1, P_2, P_3" /></strong> = ওই একই তাপমাত্রায় ও একই পাত্রে ১ম, ২য় ও ৩য় গ্যাসের আংশিক চাপ।</li>
      </ul>

      <Callout type="warning" title="শর্ত ভঙ্গ হলে ডাল্টনের সূত্র অকার্যকর!">
        <p>
          গ্যাসগুলো যদি পরস্পর রাসায়নিক বিক্রিয়া করে (যেমন <MathInline tex="\text{NH}_3 + \text{HCl} \rightarrow \text{NH}_4\text{Cl(s)}" />,
          বা <MathInline tex="2\text{NO} + \text{O}_2 \rightarrow 2\text{NO}_2" />, বা <MathInline tex="\text{H}_2 + \text{Cl}_2 \xrightarrow{h\nu} 2\text{HCl}" />),
          তবে অণুর সংখ্যা বদলে যায় এবং ডাল্টনের আংশিক চাপ সূত্র <strong>প্রযোজ্য হয় না</strong>।
        </p>
      </Callout>

      <p>
        নিচের লাইভ <strong>ডাল্টন আংশিক চাপ সিমুলেটরে</strong> <MathInline tex="\text{N}_2, \text{O}_2, \text{H}_2" /> গ্যাসের
        মোল সংখ্যা বাড়িয়ে-কমিয়ে দেখো কীভাবে প্রতিটি গ্যাস নিজের আংশিক চাপ যোগ করে মোট চাপ তৈরি করে:
      </p>

      <DaltonPartialPressureSim isDark={isDark} />

      <SubHeading>আংশিক চাপ ও মোল ভগ্নাংশের সম্পর্ক প্রমাণ (<MathInline tex="P_i = X_i P_m" />)</SubHeading>

      <p>
        ধরি, স্থির তাপমাত্রা <MathInline tex="T" /> এবং স্থির আয়তন <MathInline tex="V" />-এর একটি পাত্রে বিক্রিয়াহীন তিনটি গ্যাস
        আছে, যাদের মোল সংখ্যা যথাক্রমে <MathInline tex="n_1, n_2, n_3" /> এবং আংশিক চাপ <MathInline tex="P_1, P_2, P_3" />।
      </p>

      <p><strong>ধাপ ১ — প্রতিটি গ্যাসের জন্য আলাদাভাবে আদর্শ গ্যাস সমীকরণ (<MathInline tex="PV = nRT" />):</strong></p>
      <MathBlock tex="P_1 = \frac{n_1 RT}{V}, \qquad P_2 = \frac{n_2 RT}{V}, \qquad P_3 = \frac{n_3 RT}{V}" />

      <p><strong>ধাপ ২ — ডাল্টনের সূত্রমতে সবগুলো যোগ করি:</strong></p>
      <MathBlock tex="P_m = P_1 + P_2 + P_3 = \frac{n_1 RT}{V} + \frac{n_2 RT}{V} + \frac{n_3 RT}{V} = (n_1 + n_2 + n_3)\frac{RT}{V} = \frac{nRT}{V}" />
      <p>যেখানে মোট মোল সংখ্যা <MathInline tex="n = n_1 + n_2 + n_3" />।</p>

      <p><strong>ধাপ ৩ — ১ম গ্যাসের সমীকরণকে মোট চাপের সমীকরণ দিয়ে ভাগ করি:</strong></p>
      <MathBlock tex="\frac{P_1}{P_m} = \frac{n_1 RT / V}{n RT / V} = \frac{n_1}{n} = X_1 \implies P_1 = X_1 \cdot P_m" />

      <p>সাধারণভাবে যেকোনো <MathInline tex="i" />-তম উপাদানের জন্য:</p>
      <MathBlock tex="P_i = X_i \cdot P_m \qquad \text{যেখানে মোল ভগ্নাংশ } X_i = \frac{n_i}{n} \text{ এবং } X_1 + X_2 + \cdots + X_i = 1" />

      <p>
        <strong>বায়ুমণ্ডলের বাস্তব উদাহরণ:</strong> শুষ্ক বায়ুতে প্রায় <MathInline tex="78\%\text{ N}_2" />,{' '}
        <MathInline tex="21\%\text{ O}_2" /> এবং <MathInline tex="1\%" /> অন্যান্য গ্যাস থাকে। তাই{' '}
        <MathInline tex="1\text{ atm}" /> বায়ুচাপে <MathInline tex="P_{\text{N}_2} = 0.78\text{ atm}" /> ও{' '}
        <MathInline tex="P_{\text{O}_2} = 0.21\text{ atm}" />।
      </p>

      {/* ==================== SECTION 2: STOPCOCK MIXING ==================== */}
      <Heading id="stopcock-mixing">২. স্টপকক মিশ্রণ, শূন্য ফ্লাস্ক ও ভিন্ন তাপমাত্রার সূত্র</Heading>

      <p>
        পরীক্ষায় গ্যাস মেশানোর অঙ্ক সাধারণত দুইভাবে আসে—এবং দুটির মধ্যে <strong>মোট আয়তন (<MathInline tex="V" />)</strong> চিনতেই
        অনেক শিক্ষার্থী ভুল করে ফেলে! পার্থক্যটা একনজরে দেখে নাও:
      </p>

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
              <td><strong>কেস ১: স্টপকক খুলে দুটি পাত্র সংযোগ</strong></td>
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

      <p><strong>সূত্রের প্রমাণ (মোট মোল সংরক্ষণ নীতি):</strong></p>
      <p>
        গ্যাস মেশানোর আগে ও পরে অণুর সংখ্যা (মোট মোল <MathInline tex="n" />) কখনো বদলায় না (<MathInline tex="n_m = n_1 + n_2" />)।
        আদর্শ গ্যাস সমীকরণ থেকে <MathInline tex="n = \frac{PV}{RT}" /> বসিয়ে পাই:
      </p>
      <MathBlock tex="\frac{P_m V}{R T_m} = \frac{P_1 V_1}{R T_1} + \frac{P_2 V_2}{R T_2}" />

      <p>উভয় পক্ষ থেকে স্থির <MathInline tex="R" /> বাদ দিলে <strong>ভিন্ন তাপমাত্রার সাধারণ সূত্র</strong> পাওয়া যায়:</p>
      <MathBlock tex="\frac{P_m V}{T_m} = \frac{P_1 V_1}{T_1} + \frac{P_2 V_2}{T_2}" />

      <p>আর যদি তাপমাত্রা স্থির থাকে (<MathInline tex="T_1 = T_2 = T_m" />), তবে <MathInline tex="T" /> কাটাকাটি হয়ে আসে:</p>
      <MathBlock tex="P_m V = P_1 V_1 + P_2 V_2 \implies P_m = \frac{P_1 V_1 + P_2 V_2}{V}" />

      <p>
        নিচের লাইভ <strong>স্টপকক গ্যাস মিশ্রণ পরীক্ষায়</strong> স্টপককটি খুলে দিয়ে দেখো কীভাবে দুটি গ্যাস পুরো{' '}
        <MathInline tex="V_1 + V_2" /> আয়তনে ছড়িয়ে গিয়ে নতুন আংশিক চাপ ও মোট চাপ তৈরি করে:
      </p>

      <StopcockMixingSim isDark={isDark} />

      {/* ==================== SECTION 3: MOIST GAS OVER WATER ==================== */}
      <Heading id="moist-gas">৩. পানির ওপর গ্যাস সংগ্রহ ও জলীয়বাষ্পের চাপ সংশোধন</Heading>

      <p>
        ল্যাবরেটরিতে <MathInline tex="\text{H}_2, \text{O}_2, \text{N}_2" />-এর মতো পানিতে অদ্রবণীয় গ্যাসকে সাধারণত পানির
        গামলায় উল্টানো মাপচোঙের ভেতর পানির নিম্নমুখী অপসারণ পদ্ধতিতে সংগ্রহ করা হয়।
      </p>

      <p>
        এতে একটি সূক্ষ্ম ঘটনা ঘটে—পানির উপরিভাগ থেকে কিছু পানি বাষ্প হয়ে ওই গ্যাসের সাথে মিশে যায়! ফলে মাপচোঙের ভেতরের
        মোট চাপ (<MathInline tex="P_{\text{total}}" />) আসলে দুটি চাপের যোগফল:
      </p>

      <MathBlock tex="P_{\text{total}} = P_{\text{dry}} + f \implies P_{\text{dry}} = P_{\text{total}} - f" />

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong><MathInline tex="P_{\text{total}}" /></strong> = আর্দ্র গ্যাসের মোট চাপ (ব্যারোমিটার বা মাপচোঙে মাপা চাপ)।</li>
        <li><strong><MathInline tex="f" /></strong> = ওই নির্দিষ্ট তাপমাত্রায় সম্পৃক্ত জলীয়বাষ্পের চাপ বা <strong>Aqueous Tension</strong> (এটি শুধু তাপমাত্রার ওপর নির্ভর করে—তাপমাত্রা বাড়লে <MathInline tex="f" /> বাড়ে)।</li>
        <li><strong><MathInline tex="P_{\text{dry}}" /></strong> = কেবল শুষ্ক গ্যাসের আসল চাপ। STP-তে আয়তন বা ভর বের করার আগে <strong>অবশ্যই <MathInline tex="f" /> বিয়োগ করে <MathInline tex="P_{\text{dry}}" /> বের করতে হবে!</strong></li>
      </ul>

      <p>
        নিচের লাইভ <strong>পানির ওপর গ্যাস সংগ্রহ পরীক্ষায়</strong> পানির তাপমাত্রা বাড়িয়ে দেখো কীভাবে জলীয়বাষ্পের চাপ (
        <MathInline tex="f" />) বেড়ে যায় এবং শুষ্ক গ্যাসের আসল চাপ কমে আসে:
      </p>

      <MoistGasWaterSim isDark={isDark} />

      {/* ==================== SECTION 4: DALTON PRACTICE ==================== */}
      <Heading id="dalton-practice">৪. ডাল্টনের সূত্রের হাতে-কলমে অনুশীলন (১৭টি সমস্যা)</Heading>

      <DaltonPracticeSection />

      {/* ==================== SECTION 5: GRAHAM'S LAW ==================== */}
      <Heading id="graham-law">৫. গ্রাহামের ব্যাপন ও অনুব্যাপন সূত্র এবং পার্থক্য</Heading>

      <Callout type="analogy" title="বাস্তব উপমা: সুগন্ধির ছড়িয়ে পড়া বনাম টায়ার পাংচার">
        <p>
          ঘরের এক কোণে আতর বা সুগন্ধি ছিটালে কোনো ধাক্কা ছাড়াই ধীরে ধীরে পুরো ঘরে ছড়িয়ে পড়ে—এটি <strong>ব্যাপন (Diffusion)</strong>।
        </p>
        <p>
          আবার সাইকেলের টায়ারে পিন ফুটে গেলে ভেতরের উচ্চ চাপের বাতাস সূক্ষ্ম ছিদ্র দিয়ে সশব্দে তীব্র বেগে বেরিয়ে আসে—এটি{' '}
          <strong>অনুব্যাপন বা নিঃসরণ (Effusion)</strong>।
        </p>
      </Callout>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>তুলনার বিষয়</th>
              <th>ব্যাপন (Diffusion)</th>
              <th>অনুব্যাপন / নিঃসরণ (Effusion)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>সংজ্ঞা</strong></td>
              <td>স্বতঃস্ফূর্তভাবে উচ্চ ঘনত্ব থেকে নিম্ন ঘনত্বে ছড়িয়ে পড়া</td>
              <td>উচ্চ চাপের অঞ্চল থেকে সূক্ষ্ম ছিদ্রপথে নিম্ন চাপে সজোরে নির্গমন</td>
            </tr>
            <tr>
              <td><strong>চাপের প্রভাব</strong></td>
              <td>স্বাভাবিক সমচাপেই স্বতঃস্ফূর্তভাবে ঘটে</td>
              <td>বড় চাপ-পার্থক্য (<MathInline tex="\Delta P" />) অপরিহার্য</td>
            </tr>
            <tr>
              <td><strong>গতিবেগ</strong></td>
              <td>তুলনামূলক ধীর প্রক্রিয়া</td>
              <td>অত্যন্ত দ্রুত প্রক্রিয়া</td>
            </tr>
            <tr>
              <td><strong>উদাহরণ</strong></td>
              <td>ঘরে সুগন্ধি বা ধূপের গন্ধ ছড়ানো</td>
              <td>বেলুন বা গ্যাস সিলিন্ডারের সূক্ষ্ম ছিদ্রে গ্যাস বের হওয়া</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="info" title="গ্রাহামের ব্যাপন সূত্র (১৮২৯)">
        <p>
          <strong>
            স্থির তাপমাত্রা ও চাপে কোনো গ্যাসের ব্যাপন বা অনুব্যাপন হার (<MathInline tex="r" />) ওই গ্যাসের ঘনত্ব (
            <MathInline tex="d" />) বা আণবিক ভরের (<MathInline tex="M" />) বর্গমূলের ব্যস্তানুপাতিক।
          </strong>
        </p>
      </Callout>

      <MathBlock tex="r \propto \frac{1}{\sqrt{d}} \quad \text{এবং} \quad r \propto \frac{1}{\sqrt{M}} \quad (\text{স্থির } T \text{ ও } P)" />

      <p>
        <strong>কেন <MathInline tex="d" /> থেকে সরাসরি <MathInline tex="M" /> এলো?</strong> কারণ স্থির তাপমাত্রা ও চাপে
        অ্যাভোগাড্রো সূত্র অনুযায়ী গ্যাসের ঘনত্ব তার আণবিক ভরের সমানুপাতিক (<MathInline tex="d = \frac{PM}{RT} \implies d \propto M" />)।
        অর্থাৎ হালকা গ্যাস সবসময় ভারী গ্যাসের চেয়ে দ্রুত ছুটবে! দুটি গ্যাসের জন্য অনুপাত লিখলে:
      </p>

      <MathBlock tex="\frac{r_1}{r_2} = \sqrt{\frac{d_2}{d_1}} = \sqrt{\frac{M_2}{M_1}}" />

      <p>
        আবার <strong>একই আয়তন (<MathInline tex="V_1 = V_2" />)</strong> ব্যাপিত হতে যদি যথাক্রমে{' '}
        <MathInline tex="t_1" /> ও <MathInline tex="t_2" /> সময় লাগে, তবে <MathInline tex="r_1 = \frac{V}{t_1}" /> এবং{' '}
        <MathInline tex="r_2 = \frac{V}{t_2}" /> বসিয়ে পাই (ভারী গ্যাসের সময় বেশি লাগে!):
      </p>

      <MathBlock tex="\frac{r_1}{r_2} = \frac{t_2}{t_1} = \sqrt{\frac{M_2}{M_1}} \implies \frac{t_1}{t_2} = \sqrt{\frac{M_1}{M_2}}" />

      <p>
        নিচের লাইভ <strong>ব্যাপন বনাম অনুব্যাপন সিমুলেটরে</strong> দুটি গ্যাস বেছে নিয়ে দেখো কীভাবে হালকা গ্যাস ভারী গ্যাসকে
        অনায়াসে পেছনে ফেলে দেয়:
      </p>

      <DiffusionVsEffusionSim isDark={isDark} />

      {/* ==================== SECTION 6: HCL-NH3 SMOKE RING ==================== */}
      <Heading id="hcl-nh3-smoke">৬. HCl – NH₃ সাদা ধোঁয়ার বলয় পরীক্ষা ও দূরত্ব সূত্র</Heading>

      <p>
        গ্রাহামের সূত্রের সবচেয়ে জনপ্রিয় ল্যাবরেটরি প্রমাণ হলো <strong>কাচনলে সাদা ধোঁয়ার বলয় পরীক্ষা</strong>। একটি
        দীর্ঘ আনুভূমিক কাচনলের বাম মুখে গাঢ় <MathInline tex="\text{HCl}" />-ভেজা তুলা এবং ডান মুখে গাঢ়{' '}
        <MathInline tex="\text{NH}_3" />-ভেজা তুলা একই সময়ে প্রবেশ করালে দুটি গ্যাস পরস্পরের দিকে ছুটে আসে।
      </p>

      <p>
        যেখানে গিয়ে তারা মুখোমুখি হয়, সেখানেই বিক্রিয়া করে কঠিন সাদা ধোঁয়ার বলয় তৈরি করে:
      </p>

      <MathBlock tex="\text{HCl(g)} + \text{NH}_3\text{(g)} \longrightarrow \text{NH}_4\text{Cl(s)} \;\;(\text{সাদা ধোঁয়ার বলয়})" />

      <p>
        <strong>বলয়টি ঠিক মাঝখানে না জমে <MathInline tex="\text{HCl}" />-এর কাছে জমে কেন?</strong> কারণ{' '}
        <MathInline tex="M_{\text{HCl}} = 36.5" /> (ভারী ও ধীর) এবং <MathInline tex="M_{\text{NH}_3} = 17" /> (হালকা ও দ্রুত)।
        তাই একই সময়ে হালকা <MathInline tex="\text{NH}_3" /> অনেক বেশি দূরত্ব চলে আসে!
      </p>

      <p>
        নলের মোট দৈর্ঘ্য <MathInline tex="L" /> এবং <MathInline tex="\text{HCl}" /> প্রান্ত থেকে বলয়ের দূরত্ব{' '}
        <MathInline tex="x" /> হলে (অতএব <MathInline tex="\text{NH}_3" /> প্রান্ত থেকে দূরত্ব <MathInline tex="L - x" />):
      </p>

      <MathBlock tex="\frac{x}{L - x} = \frac{r_{\text{HCl}}}{r_{\text{NH}_3}} = \sqrt{\frac{M_{\text{NH}_3}}{M_{\text{HCl}}}} = \sqrt{\frac{17}{36.5}} = 0.6825 \implies x \approx 0.4056\, L" />

      <p>
        নিচের লাইভ <strong>কাচনল পরীক্ষায়</strong> নলের দৈর্ঘ্য বদলে নিজেই দেখো ধোঁয়ার বলয় ঠিক কোথায় তৈরি হয়:
      </p>

      <HclNh3TubeSim isDark={isDark} />

      {/* ==================== SECTION 7: UNEQUAL VOLUME, PRESSURE & APPLICATIONS ==================== */}
      <Heading id="pressure-applications">৭. অসম আয়তন, ভিন্ন চাপ ও গ্রাহাম সূত্রের ৪টি আধুনিক প্রয়োগ</Heading>

      <SubHeading>(ক) অসম আয়তন (<MathInline tex="V_1 \neq V_2" />) ও ভিন্ন সময় (<MathInline tex="t_1 \neq t_2" />)</SubHeading>

      <p>
        দুটি গ্যাসের আয়তন সমান না হলে কখনোই সরাসরি <MathInline tex="\frac{t_2}{t_1}" /> বসানো যাবে না! আগে প্রতি একক সময়ে
        ব্যাপন হার <MathInline tex="r_1 = \frac{V_1}{t_1}" /> এবং <MathInline tex="r_2 = \frac{V_2}{t_2}" /> বসাতে হবে:
      </p>

      <MathBlock tex="\frac{r_1}{r_2} = \frac{V_1 / t_1}{V_2 / t_2} = \frac{V_1 t_2}{V_2 t_1} = \sqrt{\frac{M_2}{M_1}}" />

      <SubHeading>(খ) স্থির তাপমাত্রায় কিন্তু ভিন্ন চাপে (<MathInline tex="P_A \neq P_B" />) অনুব্যাপন</SubHeading>

      <p>
        পাত্রের ভেতরের চাপ যত বেশি হয়, সূক্ষ্ম ছিদ্র দিয়ে গ্যাস তত বেশি ধাক্কায় বের হয় (<MathInline tex="r \propto P" />)।
        তাই স্থির তাপমাত্রায় ভিন্ন চাপে থাকা দুটি গ্যাসের অনুব্যাপন হারের সমন্বিত সূত্র হলো:
      </p>

      <MathBlock tex="\frac{r_A}{r_B} = \frac{P_A}{P_B} \sqrt{\frac{M_B}{M_A}}" />

      <p>
        নিচের ইন্টারেক্টিভ <strong>চাপ বনাম আণবিক ভর রেস সিমুলেটরে</strong> চাপ বাড়িয়ে-কমিয়ে দেখো কীভাবে উচ্চ চাপের
        ভারী গ্যাসও হালকা গ্যাসকে ছাড়িয়ে যেতে পারে:
      </p>

      <PressureEffusionRaceSim />

      <SubHeading>(গ) গ্রাহামের ব্যাপন সূত্রের ৪টি গুরুত্বপূর্ণ আধুনিক প্রয়োগ</SubHeading>

      <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base">
        <li>
          <strong>অ্যাটমোলাইসিস (Atmolysis — গ্যাস মিশ্রণ পৃথকীকরণ):</strong> সচ্ছিদ্র পর্দার মধ্য দিয়ে বারবার ব্যাপন ঘটিয়ে
          হালকা ও ভারী গ্যাসের মিশ্রণ আলাদা করা হয়।
        </li>
        <li>
          <strong>আইসোটোপ পৃথকীকরণ (নিউক্লিয়ার জ্বালানি):</strong> প্রাকৃতিক ইউরেনিয়ামকে গ্যাসীয়{' '}
          <MathInline tex="\text{UF}_6" /> বানিয়ে সচ্ছিদ্র পর্দার ভেতর দিয়ে চালনা করে হালকা{' '}
          <MathInline tex="^{235}\text{UF}_6" /> (আণবিক ভর ৩৪৯) ও ভারী <MathInline tex="^{238}\text{UF}_6" /> (আণবিক ভর ৩৫২)
          আলাদা করা হয়।
        </li>
        <li>
          <strong>কয়লা খনির মার্শ গ্যাস বিপদ সংকেত (অ্যানসেলের অ্যালার্ম):</strong> খনিতে বিষাক্ত ও বিস্ফোরক মিথেন বা মার্শ
          গ্যাস (<MathInline tex="\text{CH}_4, M = 16" />) জমলে তা বাতাসের (<MathInline tex="M \approx 29" />) চেয়ে হালকা হওয়ায়
          সচ্ছিদ্র পাত্রের ভেতর দ্রুত ঢুকে চাপ বাড়িয়ে স্বয়ংক্রিয় বিপদ-ঘণ্টা বাজিয়ে দেয়।
        </li>
        <li>
          <strong>অজ্ঞাত গ্যাসের আণবিক ভর ও ঘনত্ব নির্ণয়:</strong> কোনো জানা গ্যাসের (<MathInline tex="\text{O}_2, \text{CO}_2, \text{H}_2" />)
          সাথে অনুব্যাপন সময় তুলনা করে অজানা গ্যাসের আণবিক ভর সহজেই বের করা যায়।
        </li>
      </ol>

      {/* ==================== SECTION 8: GRAHAM PRACTICE ==================== */}
      <Heading id="graham-practice">৮. গ্রাহামের সূত্রের হাতে-কলমে অনুশীলন (১৯টি সমস্যা)</Heading>

      <GrahamPracticeSection />

      {/* ==================== SECTION 9: PATTERN X-RAY CHEAT SHEET ==================== */}
      <Heading id="pattern-xray">৯. একনজরে প্যাটার্ন এক্স-রে চিট-শিট</Heading>

      <p>পরীক্ষার হলে প্রশ্ন দেখেই ২ সেকেন্ডে সঠিক সূত্র ধরার জন্য এই এক্স-রে টেবিলটি মাথায় গেঁথে রাখো:</p>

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
              <td>দুটি পাত্র <strong>স্টপকক</strong> দিয়ে যুক্ত</td>
              <td><MathInline tex="P_m = \frac{P_1 V_1 + P_2 V_2}{V_1 + V_2}" /></td>
              <td>চূড়ান্ত আয়তন অবশ্যই দুই পাত্রের যোগফল</td>
            </tr>
            <tr>
              <td>আলাদা <strong>শূন্য ফ্লাস্কে (<MathInline tex="V" />)</strong> ঢালা হলো</td>
              <td><MathInline tex="P_m = \frac{P_1 V_1 + P_2 V_2}{V}" /></td>
              <td>সব চাপ ও আয়তন একই এককে আনবে</td>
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
              <td><strong>ভিন্ন চাপে</strong> (<MathInline tex="P_A, P_B" />) অনুব্যাপন</td>
              <td><MathInline tex="\frac{r_A}{r_B} = \frac{P_A}{P_B}\sqrt{\frac{M_B}{M_A}}" /></td>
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
