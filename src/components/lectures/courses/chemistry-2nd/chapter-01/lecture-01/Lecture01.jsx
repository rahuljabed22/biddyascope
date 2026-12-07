"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import GasUnitsAndStatesSim from './animations/GasUnitsAndStatesSim.jsx';
import BoyleLawAndGraphsSim from './animations/BoyleLawAndGraphsSim.jsx';
import BoyleProblemsLabSim from './animations/BoyleProblemsLabSim.jsx';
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
      {/* Ultra-Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ১</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          গ্যাসের বৈশিষ্ট্য, একক রূপান্তর, প্রমাণ অবস্থা ও বয়েলের সূত্র
        </h1>
      </header>

      {/* ==================== SECTION 1 ==================== */}
      <Heading id="gas-basics">১. গ্যাসীয় অবস্থা, ৫টি বৈশিষ্ট্য ও ৪টি চলক</Heading>

      <p>
        কঠিন পদার্থে কণাগুলো একে অপরকে খুব শক্ত করে ধরে রাখে, আর তরলে কিছুটা ঢিলেঢালাভাবে থাকে। কিন্তু{' '}
        <strong>গ্যাসীয় অবস্থায়</strong> অণুগুলোর নিজেদের মধ্যকার আকর্ষণ বল (আন্তঃআণবিক আকর্ষণ) এতটাই কম থাকে যে,
        অণুগুলো এক জায়গায় স্থির না থেকে প্রচণ্ড গতিতে চারদিকে ছুটে বেড়ায়।
      </p>

      <p>
        অর্থাৎ, সাধারণ তাপমাত্রা ও চাপে পদার্থের যে ভৌত অবস্থায় <strong>আকর্ষণ বলের চেয়ে অণুসমূহের স্বাধীন স্থানান্তর গতি
        (translational motion) অনেক বেশি থাকে</strong>, তাকেই গ্যাস বলে। যেমন: <MathInline tex="\text{H}_2" />,{' '}
        <MathInline tex="\text{O}_2" />, <MathInline tex="\text{N}_2" />।
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        {[
          [
            '১. নির্দিষ্ট আকৃতি ও আয়তন নেই',
            'সামান্য গ্যাস ছোট বোতলে রাখলে বোতলজুড়ে থাকে, বড় ঘরে ছাড়লে পুরো ঘর দখল করে। অর্থাৎ গ্যাস যে পাত্রে রাখা হয়, সেই পাত্রেরই আকৃতি ও আয়তন ধারণ করে।',
          ],
          [
            '২. তাপ ও চাপে ঘনত্বের পরিবর্তন',
            'উত্তপ্ত করলে অণুগুলো দূরে সরে যায়, তাই উত্তপ্ত গ্যাসের ঘনত্ব কমে (হালকা হয়ে ওপরে ওঠে)। আবার অধিক চাপ দিলে অণু কাছাকাছি এসে ঘনত্ব বাড়ে।',
          ],
          [
            '৩. অত্যন্ত সংকোচনশীলতা',
            'গ্যাসের অণুগুলোর মাঝখানে বিশাল ফাঁকা জায়গা থাকে। তাই চাপ প্রয়োগ করলে সহজেই আয়তন অনেক কমে যায় (যেমন CNG বা LPG সিলিন্ডারে গ্যাস ভরা হয়)।',
          ],
          [
            '৪. তাপে ব্যাপক প্রসারণশীলতা',
            'স্থির চাপে সামান্য তাপ বাড়ালেই গ্যাসের আয়তন কঠিন বা তরলের তুলনায় বহুগুণ বেশি বেড়ে যায়।',
          ],
          [
            '৫. সমসত্ত্ব মিশ্রণ ক্ষমতা',
            'পরস্পরের সাথে বিক্রিয়া করে না—এমন একাধিক গ্যাস যেকোনো অনুপাতে পুরোপুরি মিশে গিয়ে একেবারে একরকম (সমসত্ত্ব) মিশ্রণ তৈরি করে।',
          ],
        ].map(([title, desc]) => (
          <div key={title} className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
            <h3 className="font-bold text-sm text-[var(--fg)] mb-1">{title}</h3>
            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      <Callout type="info" title="গ্যাস সূত্রের ৪টি মূল চলক (Variables)">
        <p>গ্যাসের আচরণ ব্যাখ্যা করার জন্য মাত্র ৪টি পরিবর্তনশীল রাশি ব্যবহৃত হয়:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong><MathInline tex="n" /></strong> = গ্যাসের মোল সংখ্যা (কতটুকু গ্যাস আছে)</li>
          <li><strong><MathInline tex="V" /></strong> = গ্যাসের আয়তন (কতটুকু জায়গা জুড়ে আছে)</li>
          <li><strong><MathInline tex="P" /></strong> = গ্যাসের চাপ (পাত্রের দেয়ালে কত জোরে ধাক্কা দিচ্ছে)</li>
          <li><strong><MathInline tex="T" /></strong> = পরম তাপমাত্রা (অণুগুলো কত জোরে ছুটছে)</li>
        </ul>
        <p>এই ৪টির মধ্যে <strong>যেকোনো ২টিকে স্থির রেখে</strong> বাকি ২টির সম্পর্ক বের করাকেই <strong>গ্যাস সূত্র</strong> বলে।</p>
      </Callout>

      {/* ==================== SECTION 2 ==================== */}
      <Heading id="units-torricelli">২. আয়তন, চাপ, তাপমাত্রার একক ও ৭৬ সেমি পারদের রহস্য</Heading>

      <SubHeading>(ক) গ্যাসের আয়তন (<MathInline tex="V" />) ও একক রূপান্তর</SubHeading>

      <p>
        কোনো পাত্রের ভেতরের যে পরিমাণ জায়গার মধ্যে গ্যাসের অণুগুলো স্বাধীনভাবে ছোটাছুটি করতে পারে, তাকেই ওই গ্যাসের{' '}
        <strong>আয়তন (<MathInline tex="V" />)</strong> বলে।
      </p>

      <Callout type="analogy" title="সহজ উপমা: ঘনমিটার, লিটার আর মিলিলিটার">
        <p>
          মনে করো ছাদে <MathInline tex="1\text{ m}" /> লম্বা, <MathInline tex="1\text{ m}" /> চওড়া ও{' '}
          <MathInline tex="1\text{ m}" /> উঁচু একটি চৌবাচ্চা আছে—এর আয়তন ঠিক <MathInline tex="1\text{ m}^3" />।
        </p>
        <p>
          এই চৌবাচ্চা ভরতে ঠিক <strong>১০০০টি ১-লিটার পানির বোতল</strong> (<MathInline tex="1000\text{ L}" />) লাগবে!
          আর প্রতিটি ১-লিটার বোতল ভরতে <strong>১০০০টি ১-মিলিলিটার ড্রপার</strong> (<MathInline tex="1000\text{ cm}^3" />) লাগবে।
        </p>
      </Callout>

      <MathBlock tex="1\text{ m}^3 = 10^3\text{ dm}^3 = 10^3\text{ L} = 10^6\text{ mL} = 10^6\text{ cm}^3" />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>আয়তনের সম্পর্ক</th>
              <th>সহজ অর্থ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono"><MathInline tex="1\text{ dm}^3 = 1\text{ L}" /></td>
              <td>১ ঘন ডেসিমিটার এবং ১ লিটার হুবহু একই জিনিস</td>
            </tr>
            <tr>
              <td className="font-mono"><MathInline tex="1\text{ cm}^3 = 1\text{ mL} = 1\text{ cc}" /></td>
              <td>১ ঘন সেন্টিমিটার, ১ মিলিলিটার ও ১ সিসি একই জিনিস</td>
            </tr>
            <tr>
              <td className="font-mono"><MathInline tex="1\text{ L} = 1000\text{ mL} = 10^{-3}\text{ m}^3" /></td>
              <td>লিটার থেকে ঘনমিটারে নিতে <MathInline tex="10^{-3}" /> দিয়ে গুণ (বা <MathInline tex="1000" /> দিয়ে ভাগ) করতে হয়</td>
            </tr>
          </tbody>
        </table>
      </div>

      <SubHeading>(খ) গ্যাসের চাপ (<MathInline tex="P" />) এবং ১ প্যাসকেল</SubHeading>

      <p>
        একটি বন্ধ ঘরের ভেতর অনেকগুলো টেনিস বল প্রচণ্ড বেগে ছুটতে থাকলে তারা বারবার দেয়ালে ধাক্কা দেবে। ঠিক একইভাবে,
        গ্যাসের অণুগুলো অবিরত ছোটাছুটি করতে গিয়ে <strong>পাত্রের দেয়ালের একক ক্ষেত্রফলের ওপর লম্বভাবে যে বল প্রয়োগ করে</strong>,
        তাকেই গ্যাসের <strong>চাপ (<MathInline tex="P" />)</strong> বলে।
      </p>

      <MathBlock tex="P = \frac{F}{A}" />

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong><MathInline tex="F" /></strong> = দেয়ালের ওপর প্রযুক্ত লম্ব বল; SI একক <strong>নিউটন (<MathInline tex="\text{N}" />)</strong>। (<MathInline tex="1\text{ kg}" /> ভরে <MathInline tex="1\text{ m s}^{-2}" /> ত্বরণ তৈরি করতে যে বল লাগে, তা <MathInline tex="1\text{ N} = 1\text{ kg m s}^{-2}" />।)</li>
        <li><strong><MathInline tex="A" /></strong> = দেয়ালের ক্ষেত্রফল; SI একক <strong>বর্গমিটার (<MathInline tex="\text{m}^2" />)</strong>।</li>
        <li>
          <strong>১ প্যাসকেল (<MathInline tex="1\text{ Pa}" />):</strong> প্রতি <MathInline tex="1\text{ m}^2" /> ক্ষেত্রফলে{' '}
          <MathInline tex="1\text{ N}" /> বল পড়লে তাকে <MathInline tex="1\text{ Pa}" /> বলে:{' '}
          <MathInline tex="1\text{ Pa} = 1\text{ N m}^{-2} = 1\text{ kg m}^{-1}\text{s}^{-2}" />।
        </li>
      </ul>

      <SubHeading>(গ) "স্বাভাবিক চাপ ৭৬ সেমি উঁচু পারদস্তম্ভের সমান"—আসল রহস্য কী?</SubHeading>

      <p>
        আমরা বাতাস দেখতে পাই না বলে মনে হয় বাতাসের ওজন নেই। কিন্তু আমাদের মাথার ওপর থেকে আকাশের প্রায়{' '}
        <MathInline tex="500\text{ km}" /> উচ্চতা পর্যন্ত বিশাল এক বাতাসের স্তর জমে আছে। পুকুরের তলায় ডুব দিলে যেমন
        ওপরের পানির ওজনে কানে চাপ লাগে, ঠিক তেমনি আমরাও থাকি <strong>"বাতাসের বিশাল এক সমুদ্রের তলায়"</strong>।
      </p>

      <Callout type="analogy" title="টরিসেলির পরীক্ষা ও দাঁড়িপাল্লার উপমা (১ atm = ৭৬ সেমি পারদ)">
        <p>
          ১৬৪৩ সালে বিজ্ঞানী <strong>টরিসেলি</strong> প্রায় <MathInline tex="1\text{ মিটার}" /> (<MathInline tex="100\text{ cm}" />)
          লম্বা একমুখ বন্ধ একটি সরু কাচের নল কানায় কানায় তরল <strong>পারদ (<MathInline tex="\text{Hg}" />)</strong> দিয়ে ভরলেন।
          তারপর খোলা মুখ আঙুল দিয়ে চেপে নলটা উল্টো করে পারদ-ভরা বাটিতে ডুবিয়ে আঙুল সরিয়ে নিলেন।
        </p>
        <p>
          সব পারদ নিচে পড়ে যাওয়ার বদলে কিছুটা নেমে ঠিক <strong><MathInline tex="76\text{ cm}" /> (<MathInline tex="760\text{ mm}" />)</strong>{' '}
          উচ্চতায় গিয়ে থেমে দাঁড়িয়ে থাকল! ওপরে ফাঁকা <MathInline tex="24\text{ cm}" /> জায়গাটা থাকল বায়ুশূন্য।
        </p>
        <p>
          <strong>কেন ঠিক ৭৬ সেমি-তেই আটকাল?</strong> বাটির খোলা পারদের ওপর আকাশের বাতাস নিচে চাপ দিয়ে নলের পারদকে ওপরে
          ঠেলে ধরে রাখে; আর নলের পারদ নিজের ওজনে নিচে নামতে চায়। ঠিক <MathInline tex="76\text{ cm}" /> উচ্চতায় এসে{' '}
          <strong>দাঁড়িপাল্লার দুই পাল্লার মতো দুদিকের চাপ সমান হয়ে যায়</strong>: আকাশের পুরো{' '}
          <MathInline tex="500\text{ km}" /> বাতাসের চাপ = মাত্র <MathInline tex="76\text{ cm}" /> পারদস্তম্ভের ওজনের চাপ!
        </p>
        <p>
          <strong>পারদ না নিয়ে পানি নিলে কী হতো?</strong> পারদ পানির চেয়ে প্রায় <strong>১৩.৬ গুণ বেশি ভারী</strong>।
          তাই পানি নিলে স্তম্ভটি হতো <MathInline tex="76\text{ cm} \times 13.6 \approx 10.3\text{ মিটার}" />—প্রায়{' '}
          <strong>সাড়ে ৩ তলা বাড়ির সমান উঁচু নল!</strong> (ঠিক এই কারণেই সাধারণ টিউবওয়েল দিয়ে শুধু বাতাসের চাপে মাটির{' '}
          <MathInline tex="10.3\text{ m}" />-এর বেশি নিচ থেকে পানি তোলা যায় না।)
        </p>
      </Callout>

      <p>
        <strong><MathInline tex="1\text{ atm}" />-এর সংজ্ঞা ও গাণিতিক প্রমাণ:</strong>{' '}
        <MathInline tex="0^\circ\text{C}" /> তাপমাত্রায়, <MathInline tex="45^\circ" /> অক্ষাংশে, সমুদ্র সমতলে{' '}
        <MathInline tex="760\text{ mm}" /> (<MathInline tex="0.76\text{ m}" />) উঁচু পারদস্তম্ভ যে চাপ দেয়, তাকে{' '}
        <strong><MathInline tex="1\text{ atm}" /></strong> বলে। তরলস্তম্ভের চাপের সূত্র <MathInline tex="P = h \rho g" /> বসিয়ে পাই:
      </p>

      <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
        <li><strong><MathInline tex="h" /></strong> = পারদস্তম্ভের উচ্চতা = <MathInline tex="0.76\text{ m}" /></li>
        <li><strong><MathInline tex="\rho" /></strong> (গ্রিক অক্ষর "রো") = <MathInline tex="0^\circ\text{C}" /> তাপমাত্রায় পারদের ঘনত্ব = <MathInline tex="13.5951 \times 10^3\text{ kg m}^{-3}" /> (তাপমাত্রা বদলালে ঘনত্ব বদলায় বলেই <MathInline tex="0^\circ\text{C}" /> নির্দিষ্ট করা হয়)</li>
        <li><strong><MathInline tex="g" /></strong> = <MathInline tex="45^\circ" /> অক্ষাংশে সমুদ্র সমতলে অভিকর্ষজ ত্বরণ = <MathInline tex="9.80665\text{ m s}^{-2}" /> (পাহাড়ে উঠলে বাতাস কমে যায় ও স্থানভেদে <MathInline tex="g" /> বদলায় বলেই এই শর্ত দেওয়া হয়)</li>
      </ul>

      <MathBlock tex="1\text{ atm} = 0.76 \times (13.5951 \times 10^3) \times 9.80665 = 101325\text{ Pa} = 101.325\text{ kPa}" />

      <p>
        যেহেতু <MathInline tex="1\text{ atm} = 101325\text{ Pa}" />, তাই প্যাসকেল বেশ ছোট একক। রসায়নের গণনায় তাই{' '}
        <MathInline tex="\text{atm}" />, <MathInline tex="\text{kPa}" />, <MathInline tex="\text{mm(Hg)}" /> বা বিজ্ঞানী
        টরিসেলির নামে <strong>টর (<MathInline tex="1\text{ torr} = 1\text{ mm Hg}" />)</strong> বেশি ব্যবহৃত হয়।
      </p>

      <MathBlock tex="1\text{ atm} = 76\text{ cm(Hg)} = 760\text{ mm(Hg)} = 760\text{ torr} = 101.325\text{ kPa} = 1.01325\text{ bar} = 14.7\text{ psi}" />

      <Callout type="warning" title="সূক্ষ্ম সতর্কতা: atm বনাম bar">
        <p>
          <MathInline tex="1\text{ bar}" /> মানে ঠিক <MathInline tex="100\text{ kPa} = 10^5\text{ Pa}" />। আর{' '}
          <MathInline tex="1\text{ atm} = 101.325\text{ kPa} = 1.01325\text{ bar}" />। এরা খুব কাছাকাছি (
          <MathInline tex="1\text{ atm} \approx 1\text{ bar}" />), কিন্তু হুবহু সমান নয়—তাই{' '}
          <MathInline tex="100\text{ kPa} = \frac{100}{101.325}\text{ atm} \approx 0.987\text{ atm}" />।
        </p>
      </Callout>

      <SubHeading>(ঘ) তাপমাত্রা (<MathInline tex="T" />) ও স্কেল রূপান্তর</SubHeading>

      <p>
        সেলসিয়াস স্কেলে তাপমাত্রা ঋণাত্মক হতে পারে, যা গ্যাসের সূত্রে বসালে আয়তন বা চাপ ঋণাত্মক চলে আসবে। তাই গ্যাসের সব
        সূত্রে <strong>পরম তাপমাত্রা স্কেল বা কেলভিন স্কেল</strong> ব্যবহার করা হয়। সেলসিয়াসের প্রতীক ছোট হাতের{' '}
        <MathInline tex="t\ (^\circ\text{C})" /> এবং কেলভিনের প্রতীক বড় হাতের <MathInline tex="T\ (\text{K})" />{' '}
        (কেলভিনের সাথে ডিগ্রি চিহ্ন বসে না)।
      </p>

      <MathBlock tex="T = t + 273.15 \quad (\text{অঙ্কে সাধারণত } T = t + 273) \qquad \text{এবং} \qquad \frac{C}{5} = \frac{F - 32}{9} = \frac{K - 273}{5}" />

      <p className="text-sm text-[var(--muted)]">
        যেমন: <MathInline tex="0^\circ\text{C} \triangleq 273.15\text{ K}" /> এবং{' '}
        <MathInline tex="25^\circ\text{C} \triangleq 298.15\text{ K}" />। এখানে <MathInline tex="\triangleq" /> চিহ্নটির
        অর্থ <strong>"অনুরূপ"</strong>—অর্থাৎ দুটি ভিন্ন স্কেলে ঠিক একই উষ্ণতা নির্দেশ করে।
      </p>

      {/* ==================== SECTION 3 ==================== */}
      <Heading id="standard-states">৩. প্রমাণ অবস্থা: STP, SATP ও NTP</Heading>

      <p>
        গ্যাসের আয়তন তাপ ও চাপের সাথে দ্রুত বদলে যায়। তাই সারাবিশ্বে ১ মোল গ্যাসের আয়তন (মোলার আয়তন,{' '}
        <MathInline tex="V_m" />) তুলনা করার জন্য ৩টি প্রমাণ অবস্থা নির্ধারিত আছে:
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>বিষয়</th>
              <th>STP (প্রমাণ অবস্থা)</th>
              <th>SATP (কক্ষ অবস্থা)</th>
              <th>NTP (স্বাভাবিক অবস্থা)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">পূর্ণরূপ</td>
              <td>Standard Temperature &amp; Pressure</td>
              <td>Standard Ambient Temp. &amp; Pressure</td>
              <td>Normal Temperature &amp; Pressure</td>
            </tr>
            <tr>
              <td className="font-semibold">তাপমাত্রা</td>
              <td><MathInline tex="0^\circ\text{C}" /> বা <MathInline tex="273.15\text{ K}" /> (<MathInline tex="273\text{ K}" />)</td>
              <td><MathInline tex="25^\circ\text{C}" /> বা <MathInline tex="298.15\text{ K}" /> (<MathInline tex="298\text{ K}" />)</td>
              <td><MathInline tex="20^\circ\text{C}" /> বা <MathInline tex="293.15\text{ K}" /> (<MathInline tex="293\text{ K}" />)</td>
            </tr>
            <tr>
              <td className="font-semibold">চাপ</td>
              <td><MathInline tex="1\text{ atm}" /> বা <MathInline tex="101.325\text{ kPa}" /></td>
              <td><MathInline tex="100\text{ kPa}" /> (<MathInline tex="1\text{ bar} \approx 0.987\text{ atm}" />)</td>
              <td><MathInline tex="1\text{ atm}" /> বা <MathInline tex="101.325\text{ kPa}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">মোলার আয়তন (<MathInline tex="V_m" />)</td>
              <td className="font-semibold text-[var(--primary)]"><MathInline tex="22.414\text{ L mol}^{-1}" /></td>
              <td className="font-semibold text-[var(--primary)]"><MathInline tex="24.789\text{ L mol}^{-1}" /> (<MathInline tex="V_m^\theta" />)</td>
              <td className="font-semibold text-[var(--primary)]"><MathInline tex="24.04\text{ L mol}^{-1}" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="tip" title="পরীক্ষার সোনালি নিয়ম">
        <ul className="list-disc pl-5 space-y-1">
          <li>প্রশ্নে <strong>"প্রমাণ তাপমাত্রা ও চাপ"</strong> বললে <strong>STP</strong> (<MathInline tex="273\text{ K}, 1\text{ atm}, 22.414\text{ L}" />) ধরবে।</li>
          <li>প্রশ্নে <strong>"কক্ষ তাপমাত্রা"</strong> বললে <strong>SATP</strong> (<MathInline tex="298\text{ K}, 100\text{ kPa}, 24.789\text{ L}" />) ধরবে।</li>
          <li>লিখিত প্রশ্নে স্পষ্টভাবে <strong>NTP</strong> উল্লেখ থাকলে <MathInline tex="20^\circ\text{C}" /> ও মোলার আয়তন <MathInline tex="24.04\text{ L mol}^{-1}" /> বসাবে।</li>
        </ul>
      </Callout>

      <SubHeading>ইন্টারেক্টিভ ল্যাব ১: গ্যাস কণার ধাক্কা, ব্যারোমিটার ও STP/NTP/SATP তুলনা</SubHeading>
      <p className="text-sm text-[var(--muted)]">
        ওপরের <strong>STP, NTP ও SATP</strong> বাটনে ক্লিক করে এবং চাপ-তাপমাত্রার স্লাইডার ঘুরিয়ে দেখো কীভাবে দেয়ালে অণুর
        ধাক্কা (হলুদ ঝলক), পারদস্তম্ভ ও মোলার আয়তন একসাথে বদলে যায়:
      </p>
      <GasUnitsAndStatesSim isDark={isDark} />

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 my-4 space-y-2 text-sm">
        <div className="font-bold text-[var(--fg)]">সমাধানকৃত উদাহরণ ১: একক রূপান্তর ও মোলার আয়তন</div>
        <p className="text-[var(--muted)]">
          <strong>প্রশ্ন:</strong> কোনো গ্যাসের চাপ <MathInline tex="380\text{ mm(Hg)}" />, আয়তন{' '}
          <MathInline tex="500\text{ cm}^3" /> এবং তাপমাত্রা <MathInline tex="27^\circ\text{C}" />। চাপকে{' '}
          <MathInline tex="\text{atm}" /> ও <MathInline tex="\text{kPa}" />, আয়তনকে <MathInline tex="\text{L}" /> ও{' '}
          <MathInline tex="\text{m}^3" /> এবং তাপমাত্রাকে <MathInline tex="\text{K}" /> এককে প্রকাশ করো।
        </p>
        <p>
          <strong>সমাধান:</strong> (১) <MathInline tex="P = \frac{380}{760} = 0.5\text{ atm} = 0.5 \times 101.325 = 50.6625\text{ kPa}" />।
          (২) <MathInline tex="V = \frac{500}{1000} = 0.5\text{ L} = 5 \times 10^{-4}\text{ m}^3" />।
          (৩) <MathInline tex="T = 27 + 273 = 300\text{ K}" />।
        </p>
      </div>

      {/* ==================== SECTION 4 ==================== */}
      <Heading id="boyle-law">৪. বয়েলের সূত্র, ধ্রুবক K ও J-নল পরীক্ষা</Heading>

      <p>
        একটি খালি প্লাস্টিকের সিরিঞ্জের মুখ আঙুল দিয়ে চেপে ধরে পিস্টন ভেতরের দিকে ঠেললে যত বেশি চাপ দেবে (
        <MathInline tex="P" /> বাড়বে), ভেতরের বাতাসের আয়তন (<MathInline tex="V" />) ততই ছোট হয়ে আসবে। ১৬৬০ খ্রিষ্টাব্দে
        ইংরেজ বিজ্ঞানী <strong>রবার্ট বয়েল</strong> এই সম্পর্কটি সূত্র আকারে প্রকাশ করেন:
      </p>

      <Callout type="info" title="বয়েলের সূত্র (Boyle's Law)">
        <p className="text-[var(--fg)] font-medium">
          স্থির তাপমাত্রায় নির্দিষ্ট ভরের কোনো গ্যাসের আয়তন ওই গ্যাসের ওপর প্রযুক্ত চাপের ব্যস্তানুপাতিক।
        </p>
      </Callout>

      <p>
        তাপমাত্রা (<MathInline tex="T" />) এবং মোল সংখ্যা (<MathInline tex="n" />) স্থির থাকলে:
      </p>

      <MathBlock tex="V \propto \frac{1}{P} \implies V = K \cdot \frac{1}{P} \implies PV = K\ (\text{ধ্রুবক})" />

      <p>
        এখানে <strong><MathInline tex="V" /></strong> = গ্যাসের আয়তন, <strong><MathInline tex="P" /></strong> = প্রযুক্ত চাপ,{' '}
        <strong><MathInline tex="\propto" /></strong> = সমানুপাতিক চিহ্ন এবং <strong><MathInline tex="K" /></strong> = সমানুপাতিক ধ্রুবক।
        ভিন্ন ভিন্ন চাপে <MathInline tex="P_1 V_1 = K" /> এবং <MathInline tex="P_2 V_2 = K" /> হওয়ায় পাই:
      </p>

      <MathBlock tex="P_1 V_1 = P_2 V_2 = P_3 V_3 = \dots = K" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h3 className="font-bold text-sm text-[var(--fg)] mb-1">ধ্রুবক K-এর একক = কাজের একক (জুল!)</h3>
          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
            <MathInline tex="K = P \times V" />। SI এককে <MathInline tex="P = \text{N m}^{-2}" /> এবং{' '}
            <MathInline tex="V = \text{m}^3" />। তাই <MathInline tex="K" />-এর SI একক ={' '}
            <MathInline tex="(\text{N m}^{-2}) \times \text{m}^3 = \text{N}\cdot\text{m} = \text{J}" /> (জুল)! এর মান
            গ্যাসের <strong>মোল সংখ্যা (<MathInline tex="n" />)</strong> ও <strong>তাপমাত্রার (<MathInline tex="T" />)</strong>{' '}
            ওপর নির্ভর করে।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h3 className="font-bold text-sm text-[var(--fg)] mb-1">কখন বয়েলের সূত্র সবচেয়ে ভালো খাটে?</h3>
          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
            বাস্তব গ্যাসগুলো <strong>উচ্চ তাপমাত্রা ও নিম্ন চাপে</strong> বয়েলের সূত্র প্রায় হুবহু মেনে চলে। কিন্তু{' '}
            <strong>নিম্ন তাপমাত্রা ও উচ্চ চাপে</strong> আদর্শ আচরণ থেকে বিচ্যুতি ঘটে।
          </p>
        </div>
      </div>

      <SubHeading>বয়েলের সূত্রের পরীক্ষা: J-আকৃতির কাচনল (ও সিল্ড ব্যুরেট)</SubHeading>

      <p>
        একমুখ বন্ধ <strong>J-আকৃতির কাচনলের</strong> বন্ধ প্রান্তে নির্দিষ্ট পরিমাণ গ্যাস আটকে রেখে খোলা প্রান্ত দিয়ে ধীরে
        ধীরে পারদ ঢালা হয়। দুই বাহুতে পারদের উচ্চতার পার্থক্য <MathInline tex="\Delta h" /> (এখানে গ্রিক অক্ষর{' '}
        <MathInline tex="\Delta" /> মানে "পার্থক্য") হলে আবদ্ধ গ্যাসের ওপর মোট চাপ হয়:
      </p>

      <MathBlock tex="P = P_{\text{atm}} + \Delta h = 760 + \Delta h\ \text{mm(Hg)}" />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>আয়তন, <MathInline tex="V\ (\text{mL})" /></th>
              <th>পারদ পার্থক্য, <MathInline tex="\Delta h" /></th>
              <th>মোট চাপ, <MathInline tex="P\ (\text{mm Hg})" /></th>
              <th><MathInline tex="1/P\ (\text{mm Hg}^{-1})" /></th>
              <th>গুণফল, <MathInline tex="PV\ (\text{torr}\cdot\text{mL})" /></th>
            </tr>
          </thead>
          <tbody>
            <tr><td>30</td><td>0</td><td>760</td><td>0.00132</td><td className="font-mono">2.28 × 10⁴</td></tr>
            <tr><td>25</td><td>152</td><td>912</td><td>0.00109</td><td className="font-mono">2.28 × 10⁴</td></tr>
            <tr><td>20</td><td>380</td><td>1140</td><td>0.00088</td><td className="font-mono">2.28 × 10⁴</td></tr>
            <tr><td>15</td><td>760</td><td>1520</td><td>0.00066</td><td className="font-mono">2.28 × 10⁴</td></tr>
            <tr><td>10</td><td>1520</td><td>2280</td><td>0.00044</td><td className="font-mono">2.28 × 10⁴</td></tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm text-[var(--muted)]">
        খেয়াল করো: চাপ <MathInline tex="760" /> থেকে দ্বিগুণ (<MathInline tex="1520" />) হওয়া মাত্র আয়তন{' '}
        <MathInline tex="30\text{ mL}" /> থেকে ঠিক অর্ধেক (<MathInline tex="15\text{ mL}" />) হয়েছে, আর প্রতিবারই{' '}
        <MathInline tex="PV = 2.28 \times 10^4" /> একদম ধ্রুবক আছে!
      </p>

      {/* ==================== SECTION 5 ==================== */}
      <Heading id="boyle-graphs">৫. সমোষ্ণ লেখ (আইসোথার্ম) ও ৬টি লেখচিত্র</Heading>

      <p>
        গ্রিক শব্দ <em>iso</em> মানে "সমান" আর <em>therm</em> মানে "তাপমাত্রা"। স্থির তাপমাত্রায় বয়েলের সূত্রের যেকোনো
        লেখচিত্রকেই <strong>সমতাপরেখা / সমোষ্ণ লেখ / আইসোথার্ম (Isotherm)</strong> বলে। সরলরেখার সাধারণ সমীকরণ{' '}
        <MathInline tex="y = mx + c" /> (যেখানে <MathInline tex="m = \tan\theta" /> হলো ঢাল এবং <MathInline tex="c" /> হলো{' '}
        <MathInline tex="y" />-অক্ষের ছেদক) ব্যবহার করে নিচের ৬টি লেখচিত্র এক নজরে আয়ত্ত করো:
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>লেখচিত্র</th>
              <th>গাণিতিক রূপ</th>
              <th>আকৃতি ও ঢাল / বিশেষত্ব</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">১. <MathInline tex="V" /> বনাম <MathInline tex="P" /> (বা <MathInline tex="P" /> বনাম <MathInline tex="V" />)</td>
              <td><MathInline tex="PV = K" /></td>
              <td><strong>আয়তাকার অধিবৃত্ত (Hyperbola)</strong>; অক্ষকে কখনো স্পর্শ করে না। ওপরের রেখার তাপমাত্রা বেশি (<MathInline tex="T_3 > T_2 > T_1" />)।</td>
            </tr>
            <tr>
              <td className="font-semibold">২. <MathInline tex="V" /> বনাম <MathInline tex="\frac{1}{P}" /></td>
              <td><MathInline tex="V = K\left(\frac{1}{P}\right) + 0" /></td>
              <td><strong>মূলবিন্দুগামী সরলরেখা</strong> (ঢাল <MathInline tex="m = K" />, <MathInline tex="c = 0" />)। মূলবিন্দুর কাছে ডটেড থাকে। বেশি ঢাল মানে বেশি <MathInline tex="T" />।</td>
            </tr>
            <tr>
              <td className="font-semibold">৩. <MathInline tex="PV" /> বনাম <MathInline tex="P" /> (বা <MathInline tex="V" />)</td>
              <td><MathInline tex="PV = K" /> (ধ্রুবক)</td>
              <td><strong><MathInline tex="X" />-অক্ষের সমান্তরাল সরলরেখা</strong>। ওপরের রেখার <MathInline tex="K" /> বড় <MathInline tex="\implies T_3 > T_2 > T_1" />।</td>
            </tr>
            <tr>
              <td className="font-semibold">৪. <MathInline tex="\log P" /> বনাম <MathInline tex="\log V" /></td>
              <td><MathInline tex="\log P = (-1)\log V + \log K" /></td>
              <td>নিম্নমুখী সরলরেখা; <strong>ঢাল <MathInline tex="m = \tan\theta = -1 \implies \theta = 135^\circ" /></strong> (ভেতরের কোণ <MathInline tex="45^\circ" />), ছেদক <MathInline tex="c = \log K" />।</td>
            </tr>
            <tr>
              <td className="font-semibold">৫. <MathInline tex="PV^2" /> বনাম <MathInline tex="V" /></td>
              <td><MathInline tex="PV^2 = K \cdot V" /></td>
              <td><strong>মূলবিন্দুগামী সরলরেখা</strong> (<MathInline tex="y = mx" />), ঢাল <MathInline tex="m = K" />।</td>
            </tr>
            <tr>
              <td className="font-semibold">৬. <MathInline tex="\frac{P}{V}" /> বনাম <MathInline tex="\frac{1}{V}" /></td>
              <td><MathInline tex="\frac{P}{V} = K\left(\frac{1}{V}\right)^2" /></td>
              <td><strong>মূলবিন্দুগামী ঊর্ধ্বমুখী পরাবৃত্ত (Parabola)</strong> (<MathInline tex="y = Kx^2" /> আকারের—সরলরেখা নয়!)।</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="tip" title="যেকোনো গ্রাফে T₁, T₂, T₃ বের করার ১-সেকেন্ডের নিয়ম">
        <p>
          গ্রাফের যেকোনো একটি অক্ষ স্থির ধরে একটি খাড়া বা আনুভূমিক সরলরেখা টানো। রেখাটি তিনটি কার্ভকে যে ৩টি বিন্দুতে
          কাটবে, যে বিন্দুতে <strong><MathInline tex="P \times V" /> বড়</strong>, সেই কার্ভের তাপমাত্রাই সবচেয়ে বেশি!
        </p>
      </Callout>

      <SubHeading>ইন্টারেক্টিভ ল্যাব ২: J-নল পরীক্ষা ও বয়েলের ৬টি লেখচিত্র একসাথে</SubHeading>
      <p className="text-sm text-[var(--muted)]">
        ওপরের ৬টি গ্রাফ ট্যাবে একে একে ক্লিক করো এবং <MathInline tex="\Delta h" /> স্লাইডার ও <MathInline tex="T_1, T_2, T_3" />{' '}
        বদলে দেখো প্রতিটি লেখচিত্রে চলমান বিন্দু কীভাবে চলে:
      </p>
      <BoyleLawAndGraphsSim isDark={isDark} />

      {/* ==================== SECTION 6 ==================== */}
      <Heading id="boyle-density">৬. ঘনত্ব ও চাপের সম্পর্ক (<MathInline tex="P \propto d" />)</Heading>

      <p>
        স্থির তাপমাত্রায় নির্দিষ্ট ভরের (<MathInline tex="W" />) কোনো গ্যাসের চাপ <MathInline tex="P_1" /> থেকে{' '}
        <MathInline tex="P_2" /> করলে যদি আয়তন <MathInline tex="V_1" /> থেকে <MathInline tex="V_2" /> এবং ঘনত্ব{' '}
        <MathInline tex="d_1" /> থেকে <MathInline tex="d_2" /> হয়, তবে <MathInline tex="V = \frac{W}{d}" /> বসিয়ে পাই:
      </p>

      <MathBlock tex="P_1 \cdot \frac{W}{d_1} = P_2 \cdot \frac{W}{d_2} = K \implies \frac{P_1}{d_1} = \frac{P_2}{d_2} = \text{ধ্রুবক} \implies P \propto d" />

      <p>
        <strong>সহজ অর্থ:</strong> চাপ বাড়ালে গ্যাস চেপে ছোট হয়, ফলে প্রতি একক আয়তনে অণুর ভিড় (ঘনত্ব) ঠিক একই অনুপাতে{' '}
        <strong>বাড়ে</strong>।
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--fg)]">উদাহরণ ২: "চাপ বৃদ্ধি" ফাঁদ</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="25^\circ\text{C}" />-এ <MathInline tex="1\text{ atm}" /> চাপে <MathInline tex="4\text{ L}" />{' '}
            <MathInline tex="\text{O}_2" /> গ্যাসকে <MathInline tex="0.8\text{ L}" /> করতে <strong>চাপের বৃদ্ধি</strong> কত হবে?
          </p>
          <p>
            <MathInline tex="P_2 = \frac{1 \times 4}{0.8} = 5\text{ atm}" />।
            সুতরাং চাপের বৃদ্ধি <MathInline tex="\Delta P = P_2 - P_1 = 5 - 1 = \mathbf{4\text{ atm}}" />।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--fg)]">উদাহরণ ৩: ঘনত্ব ও চাপ</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="25^\circ\text{C}" /> ও <MathInline tex="1\text{ atm}" /> চাপে গ্যাসের ঘনত্ব{' '}
            <MathInline tex="1.25\text{ g L}^{-1}" />। একই তাপমাত্রায় <MathInline tex="780\text{ mm(Hg)}" /> চাপে ঘনত্ব কত?
          </p>
          <p>
            <MathInline tex="P_1 = 760\text{ mm(Hg)}" />।{' '}
            <MathInline tex="d_2 = \frac{P_2 d_1}{P_1} = \frac{780 \times 1.25}{760} = \mathbf{1.283\text{ g L}^{-1}}" />।
          </p>
        </div>
      </div>

      {/* ==================== SECTION 7 ==================== */}
      <Heading id="boyle-problems">৭. বয়েলের সূত্রের ৫টি স্পেশাল গাণিতিক ধরন</Heading>

      <p>
        পরীক্ষায় বয়েলের সূত্র থেকে ঘুরেফিরে নিচের <strong>৫টি স্পেশাল ধরন</strong> সবচেয়ে বেশি আসে। আগে নিচের ইন্টারেক্টিভ
        ল্যাবের ৪টি ট্যাবে ক্লিক করে প্রতিটি ঘটনার দৃশ্য চোখে দেখে নাও:
      </p>

      <BoyleProblemsLabSim isDark={isDark} />

      {/* TYPE 1 */}
      <SubHeading>ধরন ১: ভগ্নাংশ বা শতকরা পরিবর্তন ও "চাপ বৃদ্ধি" ফাঁদ</SubHeading>
      <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
        <li><strong>"আয়তন এক-তৃতীয়াংশ হ্রাস করলে"</strong> মানে <MathInline tex="V_2 = \frac{1}{3}V" /> নয়—বরং <MathInline tex="V_2 = V - \frac{1}{3}V = \frac{2}{3}V" />।</li>
        <li><strong>"চাপ 75% বৃদ্ধি করলে"</strong> মানে <MathInline tex="P_2 = P_1 + 0.75 P_1 = 1.75 P_1" />।</li>
        <li><strong>"চাপের কী পরিবর্তন করতে হবে?"</strong> মানে শুধু <MathInline tex="P_2" /> নয়, বরং <MathInline tex="\Delta P = P_2 - P_1" />।</li>
      </ul>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 my-3 space-y-1.5 text-sm">
        <div className="font-bold text-[var(--fg)]">সমাধানকৃত উদাহরণ ৪</div>
        <p className="text-[var(--muted)]">
          <strong>প্রশ্ন:</strong> <MathInline tex="1\text{ atm}" /> চাপে কোনো গ্যাসের আয়তন এক-তৃতীয়াংশ হ্রাস করতে হলে
          চাপের কী পরিবর্তন ঘটাতে হবে?
        </p>
        <p>
          <strong>সমাধান:</strong> <MathInline tex="P_1 = 760\text{ mm(Hg)}" />, <MathInline tex="V_1 = V" />,{' '}
          <MathInline tex="V_2 = V - \frac{V}{3} = \frac{2V}{3}" />।
          তাই <MathInline tex="P_2 = \frac{760 \times V}{2V/3} = 1140\text{ mm(Hg)}" />।
          অতএব চাপ বৃদ্ধি <MathInline tex="\Delta P = 1140 - 760 = \mathbf{380\text{ mm(Hg)}}" /> (বা <MathInline tex="0.5\text{ atm}" />)।
        </p>
      </div>

      {/* TYPE 2 */}
      <SubHeading>ধরন ২: মার্বেল / ধূলিকণা / কঠিন বস্তু মিশ্রিত গ্যাস</SubHeading>
      <p>
        পাত্রের ভেতর গ্যাসের সাথে কঠিন মার্বেল বা ধূলিকণা থাকলে চাপ বাড়ালে কেবল <strong>গ্যাসটাই সংকুচিত হয়</strong>—কঠিন
        বস্তুর আয়তন (<MathInline tex="x" />) একটুও কমে না! তাই উভয় অবস্থার মোট আয়তন থেকে <MathInline tex="x" /> বাদ দিয়ে
        শুধু গ্যাসের প্রকৃত আয়তনে বয়েলের সূত্র বসাতে হয়:
      </p>

      <MathBlock tex="P_1 (V_{\text{মোট}, 1} - x) = P_2 (V_{\text{মোট}, 2} - x)" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--fg)]">উদাহরণ ৫(ক): মার্বেল সমস্যা</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="1\text{ atm}" /> চাপে মার্বেলসহ গ্যাসের আয়তন <MathInline tex="200\text{ mL}" />। চাপ দ্বিগুণ
            করলে আয়তন <MathInline tex="105\text{ mL}" /> হয়। মার্বেলের মোট আয়তন কত?
          </p>
          <p>
            <MathInline tex="1(200 - x) = 2(105 - x) \implies 200 - x = 210 - 2x \implies x = \mathbf{10\text{ mL}}" />।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--fg)]">উদাহরণ ৫(খ): ৭৫% চাপ বৃদ্ধি ও ধূলিকণা</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="1\text{ atm}" /> চাপে ধূলিকণাসহ <MathInline tex="\text{O}_2" />-এর আয়তন{' '}
            <MathInline tex="100\text{ mL}" />। চাপ <MathInline tex="75\%" /> বাড়ালে আয়তন <MathInline tex="65\text{ mL}" />{' '}
            হয়। ধূলিকণার আয়তন কত?
          </p>
          <p>
            <MathInline tex="P_2 = 1.75\text{ atm}" />।{' '}
            <MathInline tex="1(100 - x) = 1.75(65 - x) \implies 0.75x = 13.75 \implies x = \mathbf{18.33\text{ mL}}" />।
          </p>
        </div>
      </div>

      {/* TYPE 3 (with Side-Note 2 merged!) */}
      <SubHeading>ধরন ৩: সিলিন্ডার থেকে বেলুন ভর্তি — তাত্ত্বিক বনাম বাস্তব (সবচেয়ে বড় ফাঁদ!)</SubHeading>

      <Callout type="analogy" title="সহজ উপমা: শেষ হয়ে যাওয়া বডি স্প্রের ক্যান!">
        <p>
          একটি বডি স্প্রে বা পারফিউমের ক্যান "শেষ" হয়ে গেলে চাপ দিলেও আর গ্যাস বের হয় না। কিন্তু তার মানে কি ক্যানের ভেতর
          একদম বায়ুশূন্য হয়ে গেছে? <strong>একদমই না!</strong>
        </p>
        <p>
          ভেতরে তখনো ক্যান-ভর্তি গ্যাস রয়েই গেছে—কিন্তু সেই গ্যাসের চাপ কমতে কমতে <strong>বাইরের চাপের সমান</strong> হয়ে
          গেছে! গ্যাস সবসময় বেশি চাপ থেকে কম চাপের দিকে যায়। দুপাশের চাপ সমান হয়ে গেলে আর কোনো বাড়তি ধাক্কা থাকে না—তাই
          সিলিন্ডারের নিজস্ব আয়তন (<MathInline tex="V_1" />) পরিমাণ গ্যাস ভেতরেই আটকে পড়ে থাকে!
        </p>
      </Callout>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <div className="font-bold text-[var(--fg)]">কেস (ক): তাত্ত্বিক (সম্পূর্ণ গ্যাস ব্যবহার করে)</div>
          <p className="text-[var(--muted)]">
            পাম্প দিয়ে সিলিন্ডার পুরোপুরি খালি করে সব গ্যাস দিয়ে <MathInline tex="n" />টি বেলুন (প্রতিটির চাপ{' '}
            <MathInline tex="P_2" /> ও আয়তন <MathInline tex="V_b" />) ভরলে:
          </p>
          <MathBlock tex="P_1 V_1 = n (P_2 V_b) \implies n = \frac{P_1 V_1}{P_2 V_b}" />
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <div className="font-bold text-[var(--fg)]">কেস (খ): বাস্তব (স্বাভাবিকভাবে সিলিন্ডার খুলে)</div>
          <p className="text-[var(--muted)]">
            শেষে সিলিন্ডারের ভেতরেও <MathInline tex="P_2" /> চাপে <MathInline tex="V_1" /> আয়তন গ্যাস থেকে যায়। তাই মোট
            চূড়ান্ত আয়তন <MathInline tex="V_2 = V_1 + n V_b" />:
          </p>
          <MathBlock tex="P_1 V_1 = P_2 (V_1 + n V_b) \implies n = \frac{(P_1 - P_2) V_1}{P_2 V_b}" />
        </div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 my-3 space-y-2 text-sm">
        <div className="font-bold text-[var(--fg)]">সমাধানকৃত উদাহরণ ৬ (একই সংখ্যায় দুটি কেস হাতে-কলমে)</div>
        <p className="text-[var(--muted)]">
          <strong>প্রশ্ন:</strong> একটি <MathInline tex="50\text{ L}" /> সিলিন্ডারে <MathInline tex="10\text{ atm}" /> চাপে
          গ্যাস আছে। স্থির তাপমাত্রায় <MathInline tex="2\text{ atm}" /> চাপে <MathInline tex="2\text{ L}" /> আয়তনের কয়টি
          বেলুন (ক) সম্পূর্ণ গ্যাস ব্যবহার করে এবং (খ) বাস্তবে ভর্তি করা যাবে?
        </p>
        <p>
          <strong>ধাপে ধাপে বিশ্লেষণ:</strong> <MathInline tex="2\text{ atm}" /> চাপে আমাদের হাতে মোট গ্যাস আছে{' '}
          <MathInline tex="V_{\text{মোট}} = \frac{10 \times 50}{2} = 250\text{ L}" />।
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>(ক) তাত্ত্বিক (সম্পূর্ণ খালি):</strong> <MathInline tex="n = \frac{250}{2} = \mathbf{125\text{টি বেলুন}}" />।</li>
          <li>
            <strong>(খ) বাস্তব:</strong> বেলুন ভরতে ভরতে সিলিন্ডারের চাপ কমে <MathInline tex="2\text{ atm}" /> হলেই গ্যাস
            বের হওয়া বন্ধ! তখন <MathInline tex="50\text{ L}" /> গ্যাস সিলিন্ডারেই আটকে থাকে, আর বেলুনে ঢুকতে পারে বাকি{' '}
            <MathInline tex="250 - 50 = 200\text{ L}" />। তাই{' '}
            <MathInline tex="n = \frac{200}{2} = \frac{(10 - 2) \times 50}{2 \times 2} = \mathbf{100\text{টি বেলুন}}" />।
          </li>
        </ul>
        <p className="text-xs sm:text-sm text-[var(--muted)] pt-1">
          <strong>একই নিয়মে "কত লিটার গ্যাস বের হয়ে যাবে":</strong> <MathInline tex="15\text{ atm}" /> চাপে{' '}
          <MathInline tex="50\text{ L}" /> সিলিন্ডার <MathInline tex="1\text{ atm}" /> বাতাসে খুললে মোট আয়তন{' '}
          <MathInline tex="750\text{ L}" />। ভেতরে <MathInline tex="50\text{ L}" /> থেকে যাবে, তাই{' '}
          <strong>বের হবে <MathInline tex="750 - 50 = 700\text{ L}" /></strong>।
        </p>
      </div>

      {/* TYPE 4 (with Side-Note 3 merged!) */}
      <SubHeading>ধরন ৪: আকাশে উড়ন্ত বেলুন কত উচ্চতায় ফেটে যাবে?</SubHeading>

      <Callout type="analogy" title="বাস্তব উপমা: প্লেনে বা পাহাড়ে চিপসের প্যাকেট ফুলে যায় কেন?">
        <p>
          মাটিতে যে আলুর চিপসের প্যাকেটটা নরম থাকে, প্লেনে বা পাহাড়ে উঠলে তা ফুলে ঢোল হয়ে যায়! ভেতরে নতুন বাতাস ঢোকেনি—বরং
          ওপরে ওঠায় <strong>বাইরের বাতাসের চাপ কমে গেছে</strong>।
        </p>
        <p>
          একইভাবে আকাশে উড়ন্ত বেলুনের ওপর বাইরের চাপ (<MathInline tex="P" />) কমতে থাকায় ভেতরের গ্যাস বয়েলের সূত্র মেনে
          ফুলতে থাকে। যেই মুহূর্তে আয়তন রাবারের সর্বোচ্চ সহ্যসীমায় (<MathInline tex="V_2" />) পৌঁছায়, ঠিক সেই চাপেই (
          <MathInline tex="P_2" />) বেলুন <strong>POP! করে ফেটে যায়</strong>।
        </p>
      </Callout>

      <Callout type="tip" title="ভগ্নাংশের ধাপ ও ৪ ধাপের ফিক্সড রেসিপি">
        <p>
          <strong>ভগ্নাংশ বুঝে নাও:</strong> যদি বলে মাটির আয়তন <MathInline tex="V_1" /> হলো সর্বোচ্চ আয়তন{' '}
          <MathInline tex="V_2" />-এর <MathInline tex="\frac{9}{10}" /> অংশ (অর্থাৎ ১০ ভাগের ৯ ভাগ পূর্ণ), তবে{' '}
          <MathInline tex="V_1 = \frac{9}{10} V_2 \implies V_2 = V_1 \times \frac{10}{9}" />। (মনে রেখো: ফাটার সময় বেলুন
          বড় হবে, তাই <MathInline tex="V_2" /> সবসময় <MathInline tex="V_1" />-এর চেয়ে বড় হবে!)
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>ভগ্নাংশ উল্টে বেলুনের সর্বোচ্চ আয়তন <strong><MathInline tex="V_2" /></strong> বের করো।</li>
          <li><MathInline tex="P_1 V_1 = P_2 V_2" /> বসিয়ে ফাটার মুহূর্তের চাপ <strong><MathInline tex="P_2" /></strong> বের করো।</li>
          <li>মোট চাপ হ্রাস <strong><MathInline tex="\Delta P = P_1 - P_2" /></strong> বের করো এবং প্রতি মিটারে চাপ কমার এককের সাথে মেলাও।</li>
          <li>ঐকিক নিয়মে উচ্চতা: <MathInline tex="H = \frac{\Delta P}{\text{প্রতি মিটারে চাপ হ্রাস}}" />।</li>
        </ol>
      </Callout>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--fg)]">উদাহরণ ৭(ক): atm ও mm(Hg) একক</div>
          <p className="text-[var(--muted)]">
            মাটিতে <MathInline tex="1.8\text{ atm}" /> চাপে বেলুনে <MathInline tex="2.0\text{ m}^3" /> গ্যাস আছে, যা
            সর্বোচ্চ ক্ষমতার <MathInline tex="\frac{9}{10}" /> অংশ। প্রতি <MathInline tex="1\text{ m}" /> উচ্চতায় চাপ{' '}
            <MathInline tex="0.044\text{ mm(Hg)}" /> কমলে কত উচ্চতায় ফাটবে?
          </p>
          <p>
            ১) <MathInline tex="V_2 = 2.0 \times \frac{10}{9} = 2.222\text{ m}^3" /><br />
            ২) <MathInline tex="P_2 = \frac{1.8 \times 2.0}{20/9} = 1.62\text{ atm}" /><br />
            ৩) <MathInline tex="\Delta P = 1.8 - 1.62 = 0.18\text{ atm} = 0.18 \times 760 = 136.8\text{ mm(Hg)}" /><br />
            ৪) <MathInline tex="H = \frac{136.8}{0.044} = \mathbf{3109.1\text{ m}}" />
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--fg)]">উদাহরণ ৭(খ): kPa ও cm একক</div>
          <p className="text-[var(--muted)]">
            ভূপৃষ্ঠে <MathInline tex="136\text{ kPa}" /> চাপে বেলুনে <MathInline tex="3.2 \times 10^{-3}\text{ m}^3" />{' '}
            গ্যাস আছে, যা সর্বোচ্চ ক্ষমতার <MathInline tex="\frac{5}{8}" /> অংশ। প্রতি <MathInline tex="100\text{ cm}" />{' '}
            (<MathInline tex="1\text{ m}" />) উচ্চতায় চাপ <MathInline tex="0.150\text{ kPa}" /> কমলে কত উচ্চতায় ফাটবে?
          </p>
          <p>
            ১) <MathInline tex="V_2 = 3.2 \times 10^{-3} \times \frac{8}{5} = 5.12 \times 10^{-3}\text{ m}^3" /><br />
            ২) <MathInline tex="P_2 = \frac{136 \times 3.2}{5.12} = 85\text{ kPa}" /><br />
            ৩) <MathInline tex="\Delta P = 136 - 85 = 51\text{ kPa}" /><br />
            ৪) <MathInline tex="H = \frac{51}{0.150} = \mathbf{340\text{ m}}" />
          </p>
        </div>
      </div>

      {/* TYPE 5 */}
      <SubHeading>ধরন ৫: হ্রদের তলদেশ থেকে বুদবুদ ওপরে ওঠা (গভীরতা ও ব্যাসার্ধ)</SubHeading>

      <p>
        পানির নিচে <MathInline tex="h" /> মিটার গভীরতায় একটি গোলাকার বায়ুর বুদবুদের ওপর মোট চাপ হয় বায়ুমণ্ডলের চাপ +
        ওপরের পানির চাপ:
      </p>

      <MathBlock tex="P_1 = P_{\text{atm}} + h\rho g \qquad \text{এবং গোলাকার বুদবুদের জন্য } \frac{V_2}{V_1} = \left(\frac{r_2}{r_1}\right)^3" />

      <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
        <li><strong><MathInline tex="P_{\text{atm}}" /></strong> = পানির উপরিতলে বায়ুচাপ (<MathInline tex="101325\text{ Pa}" />)</li>
        <li><strong><MathInline tex="h" /></strong> = হ্রদের গভীরতা (<MathInline tex="\text{m}" />), <strong><MathInline tex="\rho" /></strong> = পানির ঘনত্ব (<MathInline tex="1000\text{ kg m}^{-3}" />), <strong><MathInline tex="g" /></strong> = <MathInline tex="9.8\text{ m s}^{-2}" /></li>
        <li><strong><MathInline tex="r_1, r_2" /></strong> = তলদেশে ও উপরিতলে বুদবুদের ব্যাসার্ধ (যেহেতু গোলকের আয়তন <MathInline tex="V = \frac{4}{3}\pi r^3" />)</li>
      </ul>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 my-3 space-y-1.5 text-sm">
        <div className="font-bold text-[var(--fg)]">সমাধানকৃত উদাহরণ ৮: হ্রদের গভীরতা নির্ণয়</div>
        <p className="text-[var(--muted)]">
          <strong>প্রশ্ন:</strong> স্থির তাপমাত্রায় কোনো হ্রদের তলদেশ থেকে একটি বুদবুদ পানির উপরিতলে উঠে এলে এর ব্যাসার্ধ
          দ্বিগুণ হয়। বায়ুচাপ <MathInline tex="101325\text{ Pa}" /> হলে হ্রদের গভীরতা কত?
        </p>
        <p>
          <strong>সমাধান:</strong> ব্যাসার্ধ দ্বিগুণ (<MathInline tex="r_2 = 2r_1" />) হওয়ায়{' '}
          <MathInline tex="\frac{V_2}{V_1} = 2^3 = 8 \implies V_2 = 8V_1" />।<br />
          বয়েলের সূত্র মতে <MathInline tex="P_1 V_1 = P_{\text{atm}} (8V_1) \implies P_1 = 8 P_{\text{atm}}" />।<br />
          আবার <MathInline tex="P_1 = P_{\text{atm}} + h\rho g \implies h\rho g = 7 P_{\text{atm}}" />।<br />
          অতএব গভীরতা, <MathInline tex="h = \frac{7 \times 101325}{1000 \times 9.8} = \mathbf{72.38\text{ m}}" />।
        </p>
      </div>

      {/* ==================== SECTION 8: QUIZ ==================== */}
      <Heading id="quiz">৮. অনুশীলন কুইজ</Heading>
      <QuizSection questions={LECTURE_01_QUIZ} title="নিজেকে যাচাই করুন — লেকচার ১" />
    </article>
  );
}
