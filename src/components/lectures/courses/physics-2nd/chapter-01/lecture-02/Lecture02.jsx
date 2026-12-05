"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import SystemsAndInternalEnergySim from './animations/SystemsAndInternalEnergySim.jsx';
import FirstLawAndPVCycleSim from './animations/FirstLawAndPVCycleSim.jsx';
import EnergyAndCalorimetrySim from './animations/EnergyAndCalorimetrySim.jsx';
import { LECTURE_02_QUIZ } from './quizData.js';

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

export default function Lecture02({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ২</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          তাপীয় সিস্টেম, অভ্যন্তরীণ শক্তি, প্রথম সূত্র ও শক্তির রূপান্তর
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="systems">১. তাপীয় সিস্টেম, পরিপার্শ্ব ও প্রকারভেদ</Heading>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>তাপীয় সিস্টেম (Thermodynamic System):</strong> পরীক্ষা-নিরীক্ষার জন্য তল বা বেষ্টনী দ্বারা সীমাবদ্ধ যে
          নির্দিষ্ট পরিমাণ বস্তু বিবেচনা করা হয় (যেমন: পিস্টনযুক্ত সিলিন্ডারে বা বেলুনে আবদ্ধ গ্যাস)।
        </li>
        <li>
          <strong>পরিপার্শ্ব বা পরিবেশ (Surroundings):</strong> সিস্টেমের বাইরে আশেপাশের সবকিছুই পরিপার্শ্ব—যার সাথে সিস্টেম
          তাপ প্রবাহ বা যান্ত্রিক কাজের মাধ্যমে শক্তি বিনিময় করতে পারে। সিস্টেম ও পরিপার্শ্বের মাঝের দেওয়ালকে{' '}
          <strong>সীমানা (Boundary)</strong> বলে।
        </li>
        <li>
          <strong>তাপগতীয় স্থানাঙ্ক (State Variables):</strong> যেসব ভৌত রাশি সিস্টেমের অবস্থা নির্ধারণ করে—যথা{' '}
          <strong>চাপ (<MathInline tex="P" />)</strong>, <strong>আয়তন (<MathInline tex="V" />)</strong> ও{' '}
          <strong>পরম তাপমাত্রা (<MathInline tex="T" />)</strong>।
        </li>
        <li>
          <strong>তাপগতীয় প্রক্রিয়া:</strong> যে পরিবর্তনের কারণে তাপগতীয় স্থানাঙ্ক (<MathInline tex="P, V, T" />)-এর মান বদলায়
          (সমচাপ, সমআয়তন, সমোষ্ণ ও রুদ্ধতাপীয়)।
        </li>
        <li>
          <strong>তাপগতীয় সাম্যাবস্থা:</strong> বিচ্ছিন্ন সিস্টেমের চূড়ান্ত অবিচল (Steady) অবস্থা, যেখানে সর্বত্র{' '}
          <MathInline tex="P, V, T" /> অপরিবর্তিত থাকে ও পরিবেশের সাথে কোনো তাপ বিনিময় হয় না।
        </li>
      </ul>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>সিস্টেমের ধরন</th>
              <th>ভর বিনিময়</th>
              <th>শক্তি বিনিময়</th>
              <th>বাস্তব উদাহরণ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">১. উন্মুক্ত (Open)</td>
              <td className="font-semibold text-[var(--success)]">হ্যাঁ ✔</td>
              <td className="font-semibold text-[var(--success)]">হ্যাঁ ✔</td>
              <td>খোলা গরম চায়ের কাপ, মানুষ, বৃক্ষ, যেকোনো জীবজন্তু</td>
            </tr>
            <tr>
              <td className="font-semibold">২. বদ্ধ (Closed)</td>
              <td className="font-semibold text-[var(--danger)]">না ✕</td>
              <td className="font-semibold text-[var(--success)]">হ্যাঁ ✔</td>
              <td>ঢাকনা বন্ধ চায়ের কাপ, ঘর্ষণহীন পিস্টনযুক্ত সিলিন্ডারে আবদ্ধ গ্যাস</td>
            </tr>
            <tr>
              <td className="font-semibold">৩. বিচ্ছিন্ন (Isolated)</td>
              <td className="font-semibold text-[var(--danger)]">না ✕</td>
              <td className="font-semibold text-[var(--danger)]">না ✕</td>
              <td>আদর্শ থার্মোফ্লাস্ক (মহাবিশ্বে শতভাগ আদর্শ অন্তরক পাওয়া অসম্ভব)</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 2 */}
      <Heading id="internal-energy">২. অভ্যন্তরীণ শক্তি, আন্তঃআণবিক বল ও আদর্শ গ্যাস</Heading>

      <p>
        <strong>অভ্যন্তরীণ বা অন্তঃস্থ শক্তি (<MathInline tex="U" />):</strong> কোনো বস্তুর অভ্যন্তরস্থ অণু, পরমাণু ও মৌলিক
        কণাসমূহের রৈখিক গতি, ঘূর্ণন গতি ও স্পন্দন গতি (গতিশক্তি) এবং তাদের মধ্যকার আন্তঃআণবিক বলের কারণে উদ্ভূত বিভবশক্তির
        মোট সমষ্টিকে ওই সিস্টেমের অভ্যন্তরীণ শক্তি বলে।
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>বাহ্যিক গতি <MathInline tex="U" /> বদলায় না:</strong> গ্যাস-ভর্তি সিলিন্ডারকে চলন্ত গাড়িতে নিলে সিলিন্ডারের
          বাহ্যিক গতিশক্তি বাড়লেও ভেতরের অণুগুলোর আপেক্ষিক তাপীয় গতি ও তাপমাত্রা স্থির থাকে—তাই অভ্যন্তরীণ শক্তি অপরিবর্তিত থাকে।
        </li>
        <li>
          <strong>তাপ না দিয়েও <MathInline tex="U" /> বাড়ে:</strong> সাইকেলের পাম্পারে চাপ দিলে সংকোচন কাজ ভেতরের বাতাসের
          অভ্যন্তরীণ শক্তিতে পরিণত হয়ে তাপমাত্রা বাড়ায়।
        </li>
        <li>
          <strong>ফুটন্ত পানি বনাম উত্তপ্ত স্ফুলিঙ্গ:</strong> উত্তপ্ত ধাতব স্ফুলিঙ্গের তাপমাত্রা অনেক বেশি হলেও এক কাপ ফুটন্ত
          পানিতে অগণিত অণু থাকায় ফুটন্ত পানির অভ্যন্তরীণ শক্তি অনেক বেশি।
        </li>
      </ul>

      <Callout type="analogy" title="“আন্তঃআণবিক” বল ও বিভবশক্তি কী? — এবং গ্যাসে এটি থাকে না কেন?">
        <p>
          <strong>আন্তঃ</strong> মানে মধ্যকার (যেমন আন্তর্জাতিক = দুই দেশের মাঝে) এবং <strong>আণবিক</strong> মানে অণুগুলোর।
          অর্থাৎ পাশাপাশি থাকা অণুগুলো একে অপরকে অদৃশ্য চুম্বক বা আঠার মতো যে টানে ধরে রাখে, তা-ই{' '}
          <strong>আন্তঃআণবিক আকর্ষণ বল</strong>—আর এই বন্ধনে জমা শক্তিই <strong>আন্তঃআণবিক বিভবশক্তি</strong>।
        </p>
        <p>
          <strong>গ্যাসে আন্তঃআণবিক বিভবশক্তি থাকে না কেন?</strong> (১) <em>বিশাল দূরত্ব (চুম্বক উপমা):</em> গ্যাসের অণুগুলো
          নিজ আকারের ১০–১০০ গুণ দূরে ছড়িয়ে থাকে। দূরত্ব মাত্র ১০ গুণ বাড়লে এই স্বল্প-পাল্লার আকর্ষণ প্রায়{' '}
          <strong>১০ লক্ষ গুণ</strong> কমে যায়! (২) <em>প্রচণ্ড বেগ:</em> ঘরের তাপমাত্রাতেই বাতাসের অণু সেকেন্ডে{' '}
          <strong>৪০০–৫০০ মিটার</strong> বেগে ছোটে বলে ক্ষীণ টান ওদের আটকাতে পারে না। *(তবে প্রচণ্ড চাপে ও ঠাণ্ডায় কাছে আনলে
          বাস্তব গ্যাসে টান ফিরে এসে গ্যাস তরল হয়—যেমন রান্নার LPG সিলিন্ডার!)*
        </p>
      </Callout>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>অবস্থা</th>
              <th>অণুগুলোর দূরত্ব</th>
              <th>আন্তঃআণবিক আকর্ষণ বল</th>
              <th>অভ্যন্তরীণ শক্তির উৎস</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">কঠিন পদার্থ</td>
              <td>গায়ে গায়ে লাগানো</td>
              <td>খুবই দৃঢ় (শক্ত)</td>
              <td>স্থির অবস্থানে কম্পনের গতিশক্তি + উচ্চ বিভবশক্তি</td>
            </tr>
            <tr>
              <td className="font-semibold">তরল পদার্থ</td>
              <td>সামান্য ফাঁকা</td>
              <td>তুলনামূলক দুর্বল</td>
              <td>সচল গতিশক্তি + মাঝারি/কম বিভবশক্তি</td>
            </tr>
            <tr>
              <td className="font-semibold">আদর্শ গ্যাস</td>
              <td>অনেক দূরে দূরে</td>
              <td><strong>শূন্য (0)</strong></td>
              <td>বিভবশক্তি <strong>0</strong>; শুধু অণুর তাপীয় গতিশক্তি</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="info" title="আদর্শ গ্যাস (Ideal Gas) কী এবং বাস্তব গ্যাস কখন আদর্শের মতো আচরণ করে?">
        <p>
          যে কল্পিত মডেল গ্যাস সব তাপমাত্রা ও চাপে <MathInline tex="PV = nRT" /> শতভাগ নিখুঁতভাবে মেনে চলে, তাকে{' '}
          <strong>আদর্শ গ্যাস</strong> বলে। এর ২টি শর্ত: (১) অণুগুলোর মধ্যে কোনো আন্তঃআণবিক আকর্ষণ বল নেই (বিভবশক্তি = 0),
          এবং (২) পাত্রের তুলনায় অণুগুলোর নিজস্ব আয়তন নগণ্য (সাথে নিখুঁত স্থিতিস্থাপক সংঘর্ষ)।
        </p>
        <p>
          <strong>কখন বাস্তব গ্যাস আদর্শ গ্যাসের মতো আচরণ করে?</strong> উত্তর: <strong>উচ্চ তাপমাত্রা ও নিম্ন চাপে!</strong>{' '}
          নিম্ন চাপে অণুগুলো অনেক দূরে থাকে (আকর্ষণ ও নিজস্ব আয়তন নগণ্য) এবং উচ্চ তাপমাত্রায় প্রচণ্ড বেগের কারণে সামান্য টান
          ওদের আটকাতে পারে না।
        </p>
      </Callout>

      {/* SECTION 3 */}
      <Heading id="degrees-of-freedom">৩. স্বাধীনতার মাত্রা, মেয়ারের প্রকল্প ও পথ-নিরপেক্ষতা</Heading>

      <p>
        <strong>মেয়ারের প্রকল্প (Mayer’s Hypothesis):</strong> আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি (<MathInline tex="U" />) কেবল
        এর <strong>পরম তাপমাত্রা (<MathInline tex="T" />)</strong> ও অণুর সংখ্যার (মোল সংখ্যা <MathInline tex="n" />) ওপর
        নির্ভর করে—এর চাপ (<MathInline tex="P" />) বা আয়তন (<MathInline tex="V" />)-এর ওপর নির্ভর করে না।
      </p>

      <p>
        একটি অণু কতটি স্বাধীন উপায়ে শক্তি সঞ্চয় করে চলতে বা ঘুরতে পারে, তাকে <strong>স্বাধীনতার মাত্রা (<MathInline tex="f" />)</strong>{' '}
        বলে: এক-পারমাণবিক গ্যাস (<MathInline tex="\text{He, Ne, Ar}" />)-এ <MathInline tex="f = 3" />; দ্বি-পারমাণবিক গ্যাস
        (<MathInline tex="\text{O}_2, \text{N}_2, \text{H}_2" />, বাতাস)-এ <MathInline tex="f = 5" />; অসরলরৈখিক বহু-পারমাণবিক
        গ্যাস (<MathInline tex="\text{H}_2\text{O}, \text{NH}_3, \text{CH}_4" />)-এ <MathInline tex="f = 6" />।
      </p>

      <MathBlock tex="U = \frac{f}{2} nRT = \frac{f}{2} PV" />
      <MathBlock tex="\Delta U = \frac{f}{2} nR\Delta T = \frac{f}{2}(P_2V_2 - P_1V_1) \qquad \text{[সমচাপে: } \Delta U = \frac{f}{2} P\Delta V\text{]}" />

      <p className="text-sm text-[var(--muted)]">
        প্রতীক পরিচয়: <MathInline tex="U, \Delta U" /> = অভ্যন্তরীণ শক্তি ও এর পরিবর্তন (<MathInline tex="\text{J}" />);{' '}
        <MathInline tex="f" /> = স্বাধীনতার মাত্রা; <MathInline tex="n" /> = মোল সংখ্যা;{' '}
        <MathInline tex="R = 8.314\text{ J mol}^{-1}\text{K}^{-1}" /> = সর্বজনীন গ্যাস ধ্রুবক;{' '}
        <MathInline tex="T, \Delta T" /> = পরম তাপমাত্রা ও এর পরিবর্তন (<MathInline tex="\text{K}" />)।
      </p>

      <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
        <li><strong>পরম মান অজানা:</strong> <MathInline tex="U" />-এর পরম মান সরাসরি মাপা যায় না, শুধু পরিবর্তন <MathInline tex="dU" /> নির্ণয় করা যায়।</li>
        <li><strong>পথ-নিরপেক্ষতা (State Function):</strong> <MathInline tex="\Delta U" /> কেবল আদি ও শেষ অবস্থার ওপর নির্ভর করে, পথের ওপর নয়।</li>
        <li><strong>চক্রাকার প্রক্রিয়া:</strong> ঘুরে আবার শুরুর বিন্দুতে ফিরে এলে সর্বদা <strong><MathInline tex="\Delta U = 0" /></strong>।</li>
      </ul>

      <SystemsAndInternalEnergySim isDark={isDark} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h3 className="font-bold text-sm text-[var(--fg)] mb-1">বডি স্প্রে ব্যবহারে ঠাণ্ডা লাগে কেন?</h3>
          <p className="text-[var(--muted)] leading-relaxed">
            বোতলে উচ্চ চাপে তরল থাকা রাসায়নিক স্প্রে করলে দ্রুত প্রসারিত হয় এবং শরীরের ত্বক থেকে তাপ শোষণ করে গ্যাসে পরিণত
            হয়—ফলে ত্বক ঠাণ্ডা অনুভূত হয়।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h3 className="font-bold text-sm text-[var(--fg)] mb-1">রুদ্ধতাপীয় সংকোচনে <MathInline tex="U" /> বাড়ে কেন?</h3>
          <p className="text-[var(--muted)] leading-relaxed">
            রুদ্ধতাপীয় প্রক্রিয়ায় তাপ বাইরে যেতে পারে না। তাই বাইরে থেকে সিস্টেমের ওপর করা সংকোচন কাজ পুরোটাই অভ্যন্তরীণ
            শক্তিতে জমা হয়ে তাপমাত্রা বাড়ায়।
          </p>
        </div>
      </div>

      {/* SECTION 4 */}
      <Heading id="first-law">৪. তাপগতিবিদ্যার প্রথম সূত্র ও চিহ্ন প্রথা</Heading>

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">(ক) জেমস প্রেসকট জুলের বিবৃতি (১৮৪৯)</h3>
      <p>
        যখন যান্ত্রিক শক্তিকে সম্পূর্ণরূপে তাপে এবং তাপকে সম্পূর্ণরূপে কাজে রূপান্তরিত করা হয়, তখন যান্ত্রিক কাজ (<MathInline tex="W" />)
        ও উৎপন্ন তাপ (<MathInline tex="Q" />) পরস্পরের সমানুপাতিক:
      </p>
      <MathBlock tex="W \propto Q \implies W = JQ \implies J = \frac{W}{Q}" />
      <p className="text-sm text-[var(--muted)]">
        এখানে <MathInline tex="J" /> হলো <strong>তাপের যান্ত্রিক তুল্যাঙ্ক বা জুলের ধ্রুবক</strong>—একক তাপ উৎপন্ন করতে
        প্রয়োজনীয় কাজ। ক্যালরি এককে <MathInline tex="J = 4.2\text{ J cal}^{-1}" /> (<MathInline tex="4.186\text{ J cal}^{-1}" />),
        আর <strong>SI এককে</strong> কাজ ও তাপ উভয়েরই একক জুল হওয়ায় <MathInline tex="J = 1" /> (এককবিহীন) এবং <MathInline tex="W = Q" />।
      </p>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">(খ) রুডলফ ক্লুসিয়াসের সাধারণ রূপ (শক্তির নিত্যতার বিশেষ রূপ)</h3>
      <p>
        যখন কোনো সিস্টেমে তাপ (<MathInline tex="\Delta Q" />) প্রয়োগ করা হয়, তখন তার কিছু অংশ সিস্টেমের অভ্যন্তরীণ শক্তি
        (<MathInline tex="\Delta U" />) বৃদ্ধি করে এবং বাকি অংশ পরিবেশের ওপর বাহ্যিক কাজ (<MathInline tex="\Delta W" />) সম্পাদন করে।
        পিস্টনের ক্ষেত্রফল <MathInline tex="A" />, স্থির চাপ <MathInline tex="P" /> ও ক্ষুদ্র সরণ <MathInline tex="dx" /> হলে{' '}
        <MathInline tex="dW = F\cdot dx = (PA)dx = P\,dV" />:
      </p>

      <MathBlock tex="\Delta Q = \Delta U + \Delta W \qquad \text{এবং ক্ষুদ্র পরিবর্তনে:} \qquad dQ = dU + P\,dV" />
      <MathBlock tex="\text{সমচাপে: } W = P(V_2 - V_1) = nR\Delta T \qquad \text{পরিবর্তনশীল চাপে: } W = \int_{V_1}^{V_2} P\,dV" />

      <Callout type="tip" title="প্রথম সূত্রের ৬টি তাৎপর্য">
        <ol className="list-decimal pl-5 space-y-1">
          <li>তাপ ও কাজের মধ্যে সরাসরি সম্পর্ক স্থাপন করে।</li>
          <li>কোনো কিছু ব্যয় না করে শক্তি বা কাজ পাওয়া অসম্ভব।</li>
          <li>নির্দিষ্ট কাজ পেতে নির্দিষ্ট তাপ (বা নির্দিষ্ট তাপ পেতে নির্দিষ্ট কাজ) ব্যয় করতে হয়।</li>
          <li>কাজ ও তাপ পরস্পরের সমতুল্য এবং এদের রূপান্তরে শক্তির নিত্যতা অক্ষুণ্ণ থাকে।</li>
          <li>প্রযুক্ত তাপ = অভ্যন্তরীণ শক্তির পরিবর্তন + সম্পাদিত বাহ্যিক কাজ।</li>
          <li>জ্বালানি বা শক্তি সরবরাহ ছাড়া অবিরাম কাজ করতে সক্ষম <strong>অনন্ত গতিযুক্ত যন্ত্র</strong> তৈরি অসম্ভব।</li>
        </ol>
      </Callout>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>রাশি</th>
              <th>ধনাত্মক (+)</th>
              <th>ঋণাত্মক (−)</th>
              <th>শূন্য (0)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono font-semibold">ΔQ</td>
              <td>সিস্টেম তাপ গ্রহণ করলে</td>
              <td>সিস্টেম তাপ বর্জন/হারালে</td>
              <td>রুদ্ধতাপীয় প্রক্রিয়ায়</td>
            </tr>
            <tr>
              <td className="font-mono font-semibold">ΔU</td>
              <td>অন্তঃস্থ শক্তি ও তাপমাত্রা বাড়লে</td>
              <td>অন্তঃস্থ শক্তি ও তাপমাত্রা কমলে</td>
              <td>সমোষ্ণ বা চক্রাকার প্রক্রিয়ায়</td>
            </tr>
            <tr>
              <td className="font-mono font-semibold">ΔW</td>
              <td>সিস্টেম কর্তৃক কাজ (আয়তন প্রসারণ)</td>
              <td>সিস্টেমের ওপর কাজ (আয়তন সংকোচন)</td>
              <td>আয়তন স্থির থাকলে (<MathInline tex="\Delta V = 0" />)</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 5 */}
      <Heading id="pv-work">৫. নির্দেশক চিত্র (P–V গ্রাফ) ও চক্রাকার কৃতকাজ</Heading>

      <p>
        <MathInline tex="X" />-অক্ষে আয়তন (<MathInline tex="V" />) ও <MathInline tex="Y" />-অক্ষে চাপ (<MathInline tex="P" />)
        বসিয়ে আঁকা লেখচিত্রকে <strong>নির্দেশক চিত্র (Indicator Diagram)</strong> বলে। যেকোনো <MathInline tex="P\text{–}V" />{' '}
        লেখচিত্রে বক্ররেখাটি <MathInline tex="V" />-অক্ষের সাথে যে ক্ষেত্রফল আবদ্ধ করে, সেটিই কৃতকাজ (<MathInline tex="W" />)।
        মনে রাখতে হবে, <MathInline tex="\Delta U" /> পথ-নিরপেক্ষ হলেও <strong>কৃতকাজ <MathInline tex="W" /> পথের ওপর নির্ভরশীল</strong>।
      </p>

      <Callout type="warning" title="চক্রাকার প্রক্রিয়ায় Clockwise বনাম Anticlockwise নিয়ম">
        <ul className="list-disc pl-5 space-y-1">
          <li>একটি পূর্ণ চক্রে মোট কৃতকাজ = <strong>আবদ্ধ লুপটির (ত্রিভুজ/আয়তক্ষেত্র) ক্ষেত্রফল</strong> এবং <MathInline tex="\Delta U = 0 \implies Q_{\text{net}} = W_{\text{net}}" />।</li>
          <li><strong>Clockwise (ঘড়ির কাঁটার দিকে):</strong> বেশি চাপে প্রসারণ ও কম চাপে সংকোচন ⇒ মোট কৃতকাজ <strong>ধনাত্মক (<MathInline tex="+W" />)</strong>।</li>
          <li><strong>Anticlockwise (ঘড়ির কাঁটার বিপরীতে):</strong> বেশি চাপে সংকোচন ও কম চাপে প্রসারণ ⇒ মোট কৃতকাজ <strong>ঋণাত্মক (<MathInline tex="-W" />)</strong>।</li>
        </ul>
      </Callout>

      <FirstLawAndPVCycleSim isDark={isDark} />

      {/* SECTION 6 */}
      <Heading id="energy-transform">৬. শক্তির রূপান্তর (বুলেট, জলপ্রপাত ও বরফ গলা)</Heading>

      <p>
        তাপমাত্রা পরিবর্তনের তাপ <MathInline tex="Q = ms\Delta\theta = C\Delta\theta" /> (যেখানে <MathInline tex="C = ms" /> = তাপধারণ ক্ষমতা)
        এবং দশা পরিবর্তনের সুপ্ততাপ <MathInline tex="Q = ml_f" /> (গলন) বা <MathInline tex="Q = ml_v" /> (বাষ্পীভবন)।
        আদর্শ ধ্রুবকসমূহ: পানির <MathInline tex="s_w = 4200\text{ J kg}^{-1}\text{K}^{-1}" />, বরফের{' '}
        <MathInline tex="s_i = 2100\text{ J kg}^{-1}\text{K}^{-1}" />, বরফ গলনের{' '}
        <MathInline tex="l_f = 3.36 \times 10^5\text{ J kg}^{-1}" />, এবং বাষ্পীভবনের{' '}
        <MathInline tex="l_v = 2.268 \times 10^6\text{ J kg}^{-1}" />।
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1">
          <div className="font-bold">১. চলন্ত বুলেট বা বস্তু থেমে গেলে</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="\frac{1}{2}mv^2 \times \frac{x}{100} = ms\Delta\theta" />। বেগ <MathInline tex="v_1 \to v_2" />{' '}
            হলে হারানো গতিশক্তি <MathInline tex="\frac{1}{2}m(v_1^2 - v_2^2)" />।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1">
          <div className="font-bold">২. জলপ্রপাত বা পতন ও বাউন্স</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="mgh = ms\Delta\theta \implies \Delta\theta = \frac{gh}{s}" /> (ভর কাটাকাটি যায়)। বাউন্স করে{' '}
            <MathInline tex="h_2" /> উঠলে <MathInline tex="mg(h_1 - h_2) = ms\Delta\theta" />।
          </p>
        </div>
      </div>

      {/* SECTION 7 */}
      <Heading id="calorimetry">৭. ক্যালরিমিতির মূলনীতি ও বরফ-পানি ৩-কেস কৌশল</Heading>

      <p>
        বাইরে তাপ অপচয় না হলে দুটি ভিন্ন তাপমাত্রার বস্তু মেশালে সাম্যাবস্থায় <strong>গৃহীত তাপ = বর্জিত তাপ</strong>:
      </p>
      <MathBlock tex="m_1 s_1 (\theta - \theta_1) = m_2 s_2 (\theta_2 - \theta) \qquad [\theta_1 < \theta < \theta_2]" />

      <Callout type="analogy" title="বরফ-পানি মিশ্রণের ৩-ধাপ “তাপ বাজেট” কৌশল">
        <p>
          প্রথমে ৩টি মান হিসাব করুন: (১) পানির মোট তাপ বাজেট <MathInline tex="Q_{\text{avail}} = m_w s_w T_w" />, (২) বরফকে{' '}
          <MathInline tex="0^\circ\text{C}" />-এ আনার চাহিদা <MathInline tex="Q_{\text{warm}} = m_i s_i |T_i|" />, এবং (৩) পুরো
          বরফ গলানোর চাহিদা <MathInline tex="Q_{\text{melt}} = m_i l_f" />।
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>কেস (i):</strong> <MathInline tex="Q_{\text{avail}} \ge Q_{\text{warm}} + Q_{\text{melt}}" /> ⇒ সব বরফ গলবে এবং <MathInline tex="\theta > 0^\circ\text{C}" />।</li>
          <li><strong>কেস (ii):</strong> <MathInline tex="Q_{\text{warm}} \le Q_{\text{avail}} < Q_{\text{warm}} + Q_{\text{melt}}" /> ⇒ আংশিক গলবে, চূড়ান্ত <MathInline tex="\theta = 0^\circ\text{C}" /> এবং গলিত বরফ <MathInline tex="x = \frac{Q_{\text{avail}} - Q_{\text{warm}}}{l_f}" />।</li>
          <li><strong>কেস (iii):</strong> <MathInline tex="Q_{\text{avail}} < Q_{\text{warm}}" /> ⇒ কোনো বরফ গলবে না, উল্টো পানি জমে বরফ হবে (<MathInline tex="\theta \le 0^\circ\text{C}" />)।</li>
        </ul>
      </Callout>

      <EnergyAndCalorimetrySim isDark={isDark} />

      {/* SECTION 8 */}
      <Heading id="math-problems">৮. সূত্রাবলি, গাণিতিক উদাহরণ ও কুইজ</Heading>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>বিষয়</th>
              <th>মূল সূত্র</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">অভ্যন্তরীণ শক্তি</td>
              <td><MathInline tex="U = \frac{f}{2}nRT = \frac{f}{2}PV;\quad \Delta U = \frac{f}{2}nR\Delta T = \frac{f}{2}(P_2V_2 - P_1V_1)" /></td>
            </tr>
            <tr>
              <td className="font-semibold">প্রথম সূত্র (জুল ও ক্লুসিয়াস)</td>
              <td><MathInline tex="W = JQ\;(J=4.2\text{ J cal}^{-1});\quad dQ = dU + P\,dV" /></td>
            </tr>
            <tr>
              <td className="font-semibold">কৃতকাজ ও চক্রাকার প্রক্রিয়া</td>
              <td><MathInline tex="W = P\Delta V = nR\Delta T;\quad W = \int P\,dV;\quad \text{Cycle: } \Delta U = 0" /></td>
            </tr>
            <tr>
              <td className="font-semibold">শক্তির রূপান্তর ও ক্যালরিমিতি</td>
              <td><MathInline tex="\frac{1}{2}mv^2 = ms\Delta\theta;\quad mgh = ms\Delta\theta;\quad Q = ml_f;\quad Q_{\text{গৃহীত}} = Q_{\text{বর্জিত}}" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="space-y-3 my-4 text-sm sm:text-base">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ১ (গরম বেলুনে মোল সংখ্যা ও সমচাপে ΔU)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="10^5\text{ Pa}" /> চাপে <MathInline tex="37^\circ\text{C}" /> (<MathInline tex="310\text{ K}" />) তাপমাত্রায়
            বেলুনের <MathInline tex="1\text{ m}^3" /> বায়ুকে (<MathInline tex="f=5" />) সমচাপে <MathInline tex="1.2\text{ m}^3" /> করা হলো।
          </p>
          <MathBlock tex="n = \frac{PV_1}{RT} = \frac{10^5 \times 1}{8.314 \times 310} \approx \mathbf{39\text{ mol}}, \qquad \Delta U = \frac{5}{2}P\Delta V = 2.5 \times 10^5 \times 0.2 = \mathbf{5 \times 10^4\text{ J}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ২ (সংকোচন ও তাপ বর্জন — প্রথম সূত্রের চিহ্ন প্রথা)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="10^5\text{ Pa}" /> চাপে গ্যাসকে <MathInline tex="10\text{ L}" /> থেকে <MathInline tex="2\text{ L}" />-এ
            সংকুচিত করলে <MathInline tex="500\text{ J}" /> তাপ বেরিয়ে যায় (<MathInline tex="dQ = -500\text{ J}" />)। কাজ ও{' '}
            <MathInline tex="dU" /> কত?
          </p>
          <MathBlock tex="dW = 10^5(2 - 10)\times 10^{-3} = \mathbf{-800\text{ J}} \implies dU = dQ - dW = -500 - (-800) = \mathbf{+300\text{ J}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৩ (পিস্টন কতটুকু ওপরে উঠবে?)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="8.5\text{ cm}^2" /> প্রস্থচ্ছেদের সিলিন্ডারে <MathInline tex="1\text{ mol He}" /> (<MathInline tex="f=3" />)-কে{' '}
            <MathInline tex="42\text{ J}" /> তাপ দেওয়ায় <MathInline tex="101325\text{ Pa}" /> স্থির চাপে তাপমাত্রা <MathInline tex="2\text{ K}" /> বাড়ল।
          </p>
          <MathBlock tex="\Delta U = \frac{3}{2}(1)(8.314)(2) = 24.942\text{ J} \implies W = 42 - 24.942 = 17.058\text{ J}" />
          <MathBlock tex="\Delta h = \frac{W}{PA} = \frac{17.058}{101325 \times 8.5 \times 10^{-4}} = 0.198\text{ m} = \mathbf{19.8\text{ cm}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৪ (সীসার বুলেট: বেগ 500 → 300 m/s এবং 50% তাপে রূপান্তর)</div>
          <p className="text-[var(--muted)]">
            সীসার <MathInline tex="s = 0.031 \times 4184 = 129.704\text{ J kg}^{-1}\text{K}^{-1}" />। হারানো গতিশক্তির ৫০% তাপে গেলে:
          </p>
          <MathBlock tex="Q = 0.5 \times \frac{1}{2}m(500^2 - 300^2) = 40{,}000m \implies \Delta\theta = \frac{40{,}000m}{m \times 129.704} = \mathbf{308.4^\circ\text{C}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৫ (এভারেস্ট থেকে 1 kg বরফ পতন — 10% ঘর্ষণে গলা)</div>
          <p className="text-[var(--muted)]">
            উচ্চতা <MathInline tex="h = 8848\text{ m}" />, <MathInline tex="l_f = 3.36 \times 10^5\text{ J kg}^{-1}" />। গলিত ভর <MathInline tex="m'" /> হলে:
          </p>
          <MathBlock tex="m' = \frac{0.10 \times 1 \times 9.8 \times 8848}{3.36 \times 10^5} = 0.0258\text{ kg} \implies \text{অবশিষ্ট ভর} = 1 - 0.0258 = \mathbf{0.9742\text{ kg}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৬ (তিনটি তরল A, B, C মিশ্রণের অনুপাত)</div>
          <p className="text-[var(--muted)]">
            সমান ভরের <MathInline tex="A(12^\circ), B(19^\circ), C(28^\circ)" />। <MathInline tex="A+B \to 16^\circ" /> এবং{' '}
            <MathInline tex="B+C \to 23^\circ" /> হলে <MathInline tex="A+C" />-এর তাপমাত্রা কত?
          </p>
          <MathBlock tex="4s_A = 3s_B,\; 4s_B = 5s_C \implies \frac{s_A}{s_C} = \frac{15}{16} = \frac{28 - \theta}{\theta - 12} \implies 31\theta = 628 \implies \theta = \mathbf{20.26^\circ\text{C}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৭ (বরফ-পানি ৩-কেস মিশ্রণ: দুটি 50 g বরফ + 200 g পানি)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="-15^\circ\text{C}" />-এর <MathInline tex="100\text{ g}" /> বরফ + <MathInline tex="25^\circ\text{C}" />-এর{' '}
            <MathInline tex="200\text{ g}" /> পানি: বাজেট <MathInline tex="Q_{\text{avail}} = 21{,}000\text{ J}" />, বরফ{' '}
            <MathInline tex="0^\circ\text{C}" /> আনতে <MathInline tex="3{,}150\text{ J}" />, পুরো গলাতে <MathInline tex="33{,}600\text{ J}" />।
          </p>
          <MathBlock tex="\text{চূড়ান্ত } \theta = \mathbf{0^\circ\text{C}}, \qquad \text{গলিত বরফ } x = \frac{21{,}000 - 3{,}150}{3.36 \times 10^5} = \mathbf{0.0531\text{ kg}}\;(53.1\text{ g})" />
        </div>
      </div>

      <QuizSection questions={LECTURE_02_QUIZ} title="নিজেকে যাচাই করুন" />
    </article>
  );
}
