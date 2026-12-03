"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import ZerothLawAndThermometerSim from './animations/ZerothLawAndThermometerSim.jsx';
import AbsoluteZeroAndTriplePointSim from './animations/AbsoluteZeroAndTriplePointSim.jsx';
import ScaleAndFaultyThermoSim from './animations/ScaleAndFaultyThermoSim.jsx';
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

export default function Lecture01({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ১</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          তাপমাত্রা পরিমাপের নীতি, তাপীয় সমতা ও তাপমাত্রার বিভিন্ন স্কেল
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="intro">১. তাপগতিবিদ্যা, তাপ ও তাপমাত্রা</Heading>

      <p>
        পদার্থবিজ্ঞানের যে শাখায় <strong>তাপ (Heat)</strong>, <strong>যান্ত্রিক শক্তি (Mechanical Energy)</strong> এবং
        অন্যান্য শক্তির পারস্পরিক সম্পর্ক ও রূপান্তর আলোচনা করা হয়, তাকে <strong>তাপগতিবিদ্যা (Thermodynamics)</strong> বলে।
        বিশেষ শর্তে সব ধরনের শক্তিকেই তাপ শক্তিতে রূপান্তর করা যায়।
      </p>

      <p>
        তাপগতিবিদ্যা সবসময় <strong>বৃহদাকার বা স্থূল (Macroscopic)</strong> পদার্থের গড় চাপ, আয়তন ও তাপমাত্রা নিয়ে কাজ করে—কোনো
        একক অণু-পরমাণুর মতো অতি ক্ষুদ্র (Microscopic) কণার আচরণ সরাসরি হিসাব করে না।
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h3 className="font-bold text-sm text-[var(--fg)] mb-1">তাপ (Heat) — কারণ</h3>
          <p className="text-[var(--muted)] leading-relaxed">
            যে বাহ্যিক কারণের ফলে আমাদের গরম বা ঠাণ্ডার অনুভূতি জাগে, তাকে তাপ বলে। তাপ হলো <strong>এক প্রকার শক্তি</strong>।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h3 className="font-bold text-sm text-[var(--fg)] mb-1">তাপমাত্রা (Temperature) — ফল</h3>
          <p className="text-[var(--muted)] leading-relaxed">
            কোনো বস্তু কতটা গরম বা ঠাণ্ডা, সেই তাপীয় অবস্থাই তাপমাত্রা। এটি একটি <strong>স্কেলার রাশি</strong> এবং থার্মোমিটার দিয়ে মাপা হয়।
          </p>
        </div>
      </div>

      <Callout type="analogy" title="পানির ট্যাংক উপমা: তাপ বনাম তাপমাত্রা">
        <p>
          একটি বিশাল ড্রামে ৫০ লিটার পানি আছে (উচ্চতা মাত্র ১০ cm), আর একটি সরু গ্লাসে মাত্র আধা লিটার পানি আছে (উচ্চতা ৩০ cm)।
          পাইপ দিয়ে তলা জুড়ে দিলে পানি <strong>গ্লাস থেকে ড্রামে</strong> যাবে—কারণ প্রবাহের দিক নির্ধারণ করে পানির{' '}
          <strong>উচ্চতা</strong>, মোট পরিমাণ নয়!
        </p>
        <p>
          ঠিক তেমনই: পানির মোট পরিমাণ হলো <strong>তাপ</strong>, আর পানির উচ্চতা হলো <strong>তাপমাত্রা</strong>। তাই জ্বলন্ত
          দেশলাই কাঠির মোট তাপশক্তি এক বালতি পানির চেয়ে কম হলেও তাপ কাঠি থেকেই পানিতে যায়—কারণ কাঠির তাপমাত্রা বেশি।
        </p>
      </Callout>

      <p>
        সুতরাং, <strong>তাপমাত্রা</strong> হলো বস্তুর এমন এক তাপীয় অবস্থা যা নির্ধারণ করে বস্তুটিকে অন্য একটি বস্তুর সংস্পর্শে
        রাখলে এটি দ্বিতীয় বস্তুকে তাপ দেবে, নাকি দ্বিতীয় বস্তু থেকে তাপ গ্রহণ করবে।
      </p>

      <Callout type="warning" title="স্পর্শ অনুভূতি কেন নির্ভরযোগ্য নয়? (জন লকের পরীক্ষা, ১৬৯০)">
        <p>
          ১৬৯০ সালে <strong>জন লক (John Locke)</strong> প্রমাণ করেন, হাত দিয়ে ছুঁয়ে সঠিক তাপমাত্রা মাপা যায় না। বাম হাত
          বরফ-ঠাণ্ডা পানিতে ও ডান হাত গরম পানিতে ১ মিনিট রেখে দুটি হাতই একসাথে সাধারণ কক্ষ তাপমাত্রার পানিতে ডুবালে—বাম হাত ওই
          পানিকে <strong>গরম</strong> আর ডান হাত ওই একই পানিকে <strong>ঠাণ্ডা</strong> অনুভব করে!
        </p>
        <p>
          কারণ আমাদের ত্বক আসল তাপমাত্রা নয়, তাপ ঢোকা বা বের হওয়ার হার অনুভব করে। তাই নির্ভুল মাপের জন্য নিরপেক্ষ যন্ত্র বা{' '}
          <strong>থার্মোমিটার</strong> দরকার।
        </p>
      </Callout>

      {/* SECTION 2 */}
      <Heading id="zeroth-law">২. তাপীয় সমতা ও তাপগতিবিদ্যার শূন্যতম সূত্র</Heading>

      <p>
        <strong>তাপীয় সমতা (Thermal Equilibrium):</strong> ভিন্ন তাপমাত্রার দুটি বস্তু পরস্পরের তাপীয় সংস্পর্শে আসার পর
        যখন সমান তাপমাত্রায় উপনীত হয় এবং তাদের মধ্যে তাপের নিট আদান-প্রদান বন্ধ হয়ে যায়, তখন সেই অবস্থাকে তাপীয় সমতা বা
        সাম্যাবস্থা বলে। যেমন: খোলা টেবিলে রাখা গরম চা তাপ হারাতে হারাতে ঘরের বাতাসের তাপমাত্রার সমান হলে তাপ হারানো বন্ধ হয়।
      </p>

      <p>
        বিজ্ঞানী <strong>আর. এইচ. ফাউলার (R. H. Fowler)</strong> তৃতীয় একটি বস্তু ব্যবহার করে তাপীয় সাম্যের এই মৌলিক নীতিটিকে
        সূত্রের রূপ দেন—যার নাম <strong>তাপগতিবিদ্যার শূন্যতম সূত্র (Zeroth Law of Thermodynamics)</strong>।
      </p>

      <Callout type="info" title="তাপগতিবিদ্যার শূন্যতম সূত্র">
        <p>
          <strong>
            “দুটি বস্তু (<MathInline tex="A" /> ও <MathInline tex="B" />) যদি তৃতীয় কোনো বস্তু (<MathInline tex="C" />,
            যেমন থার্মোমিটার)-এর সাথে পৃথকভাবে তাপীয় সাম্যে থাকে, তবে প্রথমোক্ত বস্তু দুটি (<MathInline tex="A" /> ও{' '}
            <MathInline tex="B" />) পরস্পরের সাথেও তাপীয় সাম্যে থাকবে।”
          </strong>
        </p>
        <p>
          <strong>ব্যাখ্যা ও তাপমাত্রার ধারণা:</strong> <MathInline tex="A" /> ও <MathInline tex="B" />-কে একটি কুপরিবাহী
          দেওয়াল দিয়ে আলাদা করে উভয়কেই তৃতীয় বস্তু <MathInline tex="C" />-এর সংস্পর্শে রাখলে কিছুক্ষণ পর{' '}
          <MathInline tex="A" /> ও <MathInline tex="B" /> উভয়েই <MathInline tex="C" />-এর সাথে তাপীয় সাম্যে পৌঁছায়। এরপর
          কুপরিবাহী দেওয়াল সরিয়ে নিলেও <MathInline tex="A" /> ও <MathInline tex="B" />-এর তাপমাত্রার কোনো পরিবর্তন হয় না।
          অর্থাৎ তাপীয় সাম্য একটি সাধারণ নিয়ামক দ্বারা নিয়ন্ত্রিত—সেই নিয়ামকই হলো <strong>তাপমাত্রা</strong>। এই সূত্রের ওপর
          ভিত্তি করেই <strong>থার্মোমিটার</strong> তৈরি করা হয়।
        </p>
      </Callout>

      {/* SECTION 3 */}
      <Heading id="thermometers">৩. উষ্ণতামিতিক ধর্ম ও ৭ প্রকার থার্মোমিটার</Heading>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>উষ্ণতামিতিক ধর্ম (Thermometric Property):</strong> তাপমাত্রার পরিবর্তনের সাথে পদার্থের যে বিশেষ ভৌত ধর্ম
          নিয়মিত ও সুষমভাবে পরিবর্তিত হয় এবং যা কাজে লাগিয়ে তাপমাত্রা মাপা হয়, তাকে উষ্ণতামিতিক ধর্ম বলে (যেমন: তরল স্তম্ভের
          দৈর্ঘ্য, স্থির আয়তনে গ্যাসের চাপ, স্থির চাপে গ্যাসের আয়তন, তড়িৎ রোধ, তাপীয় তড়িচ্চালক শক্তি, উত্তপ্ত বস্তুর বিকিরণ)।
        </li>
        <li>
          <strong>উষ্ণতামিতিক পদার্থ (Thermometric Substance):</strong> যেসব পদার্থের উষ্ণতামিতিক ধর্ম ব্যবহার করে থার্মোমিটার
          তৈরি করা হয়, তাদের উষ্ণতামিতিক পদার্থ বলে (যেমন: পারদ, অ্যালকোহল, আবদ্ধ গ্যাস, প্লাটিনাম তার, অর্ধপরিবাহী)।
        </li>
        <li>
          <strong>থার্মোমিটার:</strong> যে যন্ত্রের সাহায্যে কোনো বস্তুর তাপমাত্রা সঠিকভাবে পরিমাপ ও দুটি বস্তুর তাপমাত্রার পার্থক্য
          নির্ণয় করা যায়, তাকে থার্মোমিটার বলে।
        </li>
      </ul>

      <ZerothLawAndThermometerSim isDark={isDark} />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>ক্রমিক</th>
              <th>থার্মোমিটার</th>
              <th>উষ্ণতামিতিক পদার্থ</th>
              <th>উষ্ণতামিতিক ধর্ম</th>
              <th>কার্যকর পরিসর</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>১</td>
              <td className="font-semibold">তরল পারদ থার্মোমিটার</td>
              <td>কৈশিক নলে তরল স্তম্ভ (পারদ, অ্যালকোহল)</td>
              <td>তরল স্তম্ভের দৈর্ঘ্য (<MathInline tex="l" />)</td>
              <td className="font-mono">−30°C থেকে 300°C</td>
            </tr>
            <tr>
              <td>২</td>
              <td className="font-semibold">স্থির আয়তন গ্যাস থার্মোমিটার</td>
              <td>স্থির আয়তনে গ্যাস</td>
              <td>গ্যাসের চাপ (<MathInline tex="P" />)</td>
              <td className="font-mono">−270°C থেকে 1500°C</td>
            </tr>
            <tr>
              <td>৩</td>
              <td className="font-semibold">স্থির চাপ গ্যাস থার্মোমিটার</td>
              <td>স্থির চাপে গ্যাস</td>
              <td>গ্যাসের আয়তন (<MathInline tex="V" />)</td>
              <td className="font-mono">−270°C থেকে 1500°C</td>
            </tr>
            <tr>
              <td>৪</td>
              <td className="font-semibold">রোধ থার্মোমিটার</td>
              <td>প্লাটিনাম রোধ তার</td>
              <td>পরিবাহীর তড়িৎ রোধ (<MathInline tex="R" />)</td>
              <td className="font-mono">−200°C থেকে 1300°C</td>
            </tr>
            <tr>
              <td>৫</td>
              <td className="font-semibold">থার্মোকাপল</td>
              <td>দুটি ভিন্ন ধাতব পদার্থের যুগল</td>
              <td>তাপীয় তড়িচ্চালক শক্তি (<MathInline tex="E" />)</td>
              <td className="font-mono">−250°C থেকে 1500°C</td>
            </tr>
            <tr>
              <td>৬</td>
              <td className="font-semibold">থার্মিস্টর</td>
              <td>অর্ধপরিবাহক পদার্থ</td>
              <td>অর্ধপরিবাহীর রোধ (<MathInline tex="R" />)</td>
              <td className="font-mono">−50°C থেকে 300°C</td>
            </tr>
            <tr>
              <td>৭</td>
              <td className="font-semibold">বিকিরণ পাইরোমিটার</td>
              <td>কৃষ্ণকায় পাত</td>
              <td>উত্তপ্ত বস্তুর বিকিরণ</td>
              <td className="font-mono">500°C-এর ঊর্ধ্বে</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="tip" title="গুরুত্বপূর্ণ প্রশ্ন: পারদ কেন একটি উত্তম উষ্ণতামিতিক পদার্থ?">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>সুষম প্রসারণ:</strong> তাপমাত্রা পরিবর্তনের সাথে পারদের আয়তন ও নলে উচ্চতা সমানুপাতিক হারে সুষমভাবে বাড়ে-কমে।</li>
          <li><strong>স্পষ্ট দৃশ্যমান ও কাচকে ভেজায় না:</strong> চকচকে অস্বচ্ছ রুপালি হওয়ায় বাইরে থেকে স্পষ্ট দেখা যায় এবং কাচের গায়ে আটকে থাকে না।</li>
          <li><strong>কম আপেক্ষিক তাপ ও ভালো পরিবাহিতা:</strong> খুব সামান্য তাপ শোষণ করেই দ্রুত তাপীয় সাম্যাবস্থায় পৌঁছায়।</li>
          <li><strong>বড় তরল পরিসর:</strong> হিমাঙ্ক <MathInline tex="-39^\circ\text{C}" /> ও স্ফুটনাঙ্ক <MathInline tex="357^\circ\text{C}" /> হওয়ায় বিশাল পরিসরে তরল থাকে। (অতি শীতল অঞ্চলে <MathInline tex="-114^\circ\text{C}" /> হিমাঙ্কবিশিষ্ট অ্যালকোহল ব্যবহৃত হয়।)</li>
        </ul>
      </Callout>

      {/* SECTION 4 */}
      <Heading id="two-fixed-points">৪. দুই স্থির বিন্দু ও প্রচলিত ৩টি স্কেল</Heading>

      <p>
        থার্মোমিটারের গায়ে সর্বজনীন দাগ (স্কেল) কাটার জন্য প্রকৃতির দুটি অপরিবর্তনীয় তাপমাত্রাকে <strong>স্থির বিন্দু</strong> ধরা হয়:
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>নিম্ন স্থির বিন্দু / বরফ বিন্দু / গলনাঙ্ক:</strong> প্রমাণ চাপে (<MathInline tex="1\text{ atm}" /> বা{' '}
          <MathInline tex="760\text{ mm Hg}" />) যে তাপমাত্রায় বিশুদ্ধ বরফ পানির সাথে সাম্যাবস্থায় থেকে গলতে শুরু করে
          (<MathInline tex="0^\circ\text{C}" />, <MathInline tex="32^\circ\text{F}" />, বা <MathInline tex="273.15\text{ K} \approx 273\text{ K}" />)।
        </li>
        <li>
          <strong>ঊর্ধ্ব স্থির বিন্দু / স্টিম বিন্দু / স্ফুটনাঙ্ক:</strong> প্রমাণ চাপে যে তাপমাত্রায় বিশুদ্ধ পানি বাষ্পের সাথে
          সাম্যাবস্থায় থেকে ফুটতে শুরু করে (<MathInline tex="100^\circ\text{C}" />, <MathInline tex="212^\circ\text{F}" />, বা{' '}
          <MathInline tex="373.15\text{ K} \approx 373\text{ K}" />)।
        </li>
        <li>
          <strong>মৌলিক ব্যবধান (Fundamental Interval):</strong> ঊর্ধ্ব স্থির বিন্দু ও নিম্ন স্থির বিন্দুর মধ্যবর্তী তাপমাত্রার ব্যবধান।
        </li>
      </ul>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">দুই স্থির বিন্দু পদ্ধতিতে তাপমাত্রার মূল সমীকরণ প্রতিপাদন</h3>

      <p>
        ধরি, বরফ বিন্দু (<MathInline tex="\theta_{\text{ice}}" />) ও স্টিম বিন্দু (<MathInline tex="\theta_{\text{steam}}" />)-তে
        কোনো উষ্ণতামিতিক ধর্মের মান যথাক্রমে <MathInline tex="x_{\text{ice}}" /> ও <MathInline tex="x_{\text{steam}}" />, এবং
        মৌলিক ব্যবধান সমান <MathInline tex="N" /> ভাগে বিভক্ত। অজানা তাপমাত্রা <MathInline tex="\theta" />-তে ওই ধর্মের মান{' '}
        <MathInline tex="x_\theta" />।
      </p>

      <p>
        যেহেতু ধর্মের পরিবর্তন তাপমাত্রার পরিবর্তনের সমানুপাতিক (<MathInline tex="k" /> = সমানুপাতিক ধ্রুবক):
      </p>

      <MathBlock tex="x_{\text{steam}} - x_{\text{ice}} = kN \quad \text{এবং} \quad x_\theta - x_{\text{ice}} = k\theta" />
      <MathBlock tex="\text{ভাগ করে পাই: } \quad \frac{x_\theta - x_{\text{ice}}}{x_{\text{steam}} - x_{\text{ice}}} = \frac{\theta}{N} \implies \theta = \frac{x_\theta - x_{\text{ice}}}{x_{\text{steam}} - x_{\text{ice}}} \times N" />

      <p className="text-sm text-[var(--muted)]">
        প্রতীক পরিচয়: <MathInline tex="\theta" /> (থিটা) = অজানা তাপমাত্রা; <MathInline tex="x_\theta, x_{\text{ice}}, x_{\text{steam}}" />{' '}
        = যথাক্রমে অজানা, বরফ ও স্টিম বিন্দুতে ধর্মের মান; <MathInline tex="N" /> = মৌলিক ব্যবধানের মোট ভাগসংখ্যা।
        নিম্ন স্থির বিন্দু <MathInline tex="0^\circ" /> না হলে সাধারণ রূপ:{' '}
        <MathInline tex="\dfrac{\theta - \theta_{\text{ice}}}{\theta_{\text{steam}} - \theta_{\text{ice}}} = \dfrac{x_\theta - x_{\text{ice}}}{x_{\text{steam}} - x_{\text{ice}}}" />।
      </p>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">(১) সেলসিয়াস স্কেল (১৭৪২ · অ্যানডার্স সেলসিয়াস)</h3>
      <p>
        বরফ বিন্দু <MathInline tex="0^\circ\text{C}" />, স্টিম বিন্দু <MathInline tex="100^\circ\text{C}" /> এবং মৌলিক ব্যবধান{' '}
        <strong>১০০ ভাগ</strong> (প্রতি ভাগ <MathInline tex="1^\circ\text{C}" />)। ১৯৪৮ সাল থেকে সেন্টিগ্রেডের বদলে সেলসিয়াস নাম
        ব্যবহৃত হচ্ছে। এর সাধারণ সমীকরণ ও ৫ ধরনের থার্মোমিটারের রূপ:
      </p>

      <div className="overflow-x-auto my-3 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>থার্মোমিটার</th>
              <th>ধর্ম</th>
              <th>সেলসিয়াস সমীকরণ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">পারদ থার্মোমিটার</td>
              <td>দৈর্ঘ্য (<MathInline tex="l" />)</td>
              <td><MathInline tex="\theta = \dfrac{l_\theta - l_0}{l_{100} - l_0} \times 100^\circ\text{C}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">স্থির আয়তন গ্যাস</td>
              <td>চাপ (<MathInline tex="P" />)</td>
              <td><MathInline tex="\theta = \dfrac{P_\theta - P_0}{P_{100} - P_0} \times 100^\circ\text{C}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">স্থির চাপ গ্যাস</td>
              <td>আয়তন (<MathInline tex="V" />)</td>
              <td><MathInline tex="\theta = \dfrac{V_\theta - V_0}{V_{100} - V_0} \times 100^\circ\text{C}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">রোধ থার্মোমিটার</td>
              <td>রোধ (<MathInline tex="R" />)</td>
              <td><MathInline tex="\theta = \dfrac{R_\theta - R_0}{R_{100} - R_0} \times 100^\circ\text{C}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">তাপ-তড়িৎ (থার্মোকাপল)</td>
              <td>তড়িচ্চালক শক্তি (<MathInline tex="E" />)</td>
              <td><MathInline tex="\theta = \dfrac{E_\theta - E_0}{E_{100} - E_0} \times 100^\circ\text{C}" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="info" title="গুরুত্বপূর্ণ প্রশ্ন: একই পরিমাণ তাপ দুটি ভিন্ন বস্তুতে দিলেও তাপমাত্রা বৃদ্ধি ভিন্ন হয় কেন?">
        <p>
          তাপমাত্রা বৃদ্ধি <MathInline tex="\Delta\theta = \dfrac{Q}{m \cdot s}" /> (এখানে <MathInline tex="Q" /> = গৃহীত তাপ,{' '}
          <MathInline tex="m" /> = ভর, <MathInline tex="s" /> = আপেক্ষিক তাপ)। সমপরিমাণ তাপ দিলে যার আপেক্ষিক তাপ বেশি (যেমন পানি)
          তার তাপমাত্রা কম বাড়ে, আর যার আপেক্ষিক তাপ কম (যেমন লোহা) তার তাপমাত্রা বেশি বাড়ে।
        </p>
      </Callout>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">(২) ফারেনহাইট স্কেল (১৭২০ · জি. ডি. ফারেনহাইট)</h3>
      <p>
        জি. ডি. ফারেনহাইট সমপরিমাণ <strong>বরফ ও অ্যামোনিয়াম ক্লোরাইড (<MathInline tex="\text{NH}_4\text{Cl}" />)</strong>-এর
        মিশ্রণের তাপমাত্রাকে <MathInline tex="0^\circ\text{F}" /> ধরেন। ফলে বিশুদ্ধ বরফ বিন্দু পড়ে{' '}
        <strong><MathInline tex="32^\circ\text{F}" /></strong>-এ এবং স্টিম বিন্দু পড়ে <strong><MathInline tex="212^\circ\text{F}" /></strong>-এ
        (মৌলিক ব্যবধান = <strong>১৮০ ভাগ</strong>)।
      </p>

      <MathBlock tex="\frac{\theta - 32^\circ\text{F}}{180^\circ\text{F}} = \frac{x_\theta - x_{\text{ice}}}{x_{\text{steam}} - x_{\text{ice}}} \implies \theta = \frac{x_\theta - x_{\text{ice}}}{x_{\text{steam}} - x_{\text{ice}}} \times 180^\circ\text{F} + 32^\circ\text{F}" />

      <p>
        <strong>ঘরের আকারের তুলনা:</strong> সেলসিয়াসের <MathInline tex="100" /> ভাগ = ফারেনহাইটের <MathInline tex="180" /> ভাগ।
        তাই <MathInline tex="1^\circ\text{C}" /> পরিবর্তন <MathInline tex="= \dfrac{180}{100}^\circ\text{F} = \dfrac{9}{5}^\circ\text{F} = 1.8^\circ\text{F}" /> পরিবর্তন।
      </p>

      {/* SECTION 5 */}
      <Heading id="absolute-zero">৫. কেলভিন স্কেল, পরম শূন্য ও পরম তাপমাত্রার রহস্য</Heading>

      <p>
        <strong>১৮৪৮ সালে লর্ড কেলভিন</strong> কার্নোর তাপ ইঞ্জিনের তাপগতীয় নীতির ওপর ভিত্তি করে <strong>পরম বা কেলভিন স্কেল</strong>{' '}
        উদ্ভাবন করেন। স্থির চাপে কোনো আদর্শ গ্যাসের তাপমাত্রা প্রতি <MathInline tex="1^\circ\text{C}" /> কমালে এর আয়তন{' '}
        <MathInline tex="0^\circ\text{C}" /> তাপমাত্রার আয়তনের <MathInline tex="\dfrac{1}{273.15}" /> অংশ কমে।
      </p>

      <p>
        এভাবে গ্যাসের <MathInline tex="V\text{–}T" /> সরলরেখা পেছন দিকে বর্ধিত করলে যেকোনো গ্যাসই ঠিক{' '}
        <strong><MathInline tex="-273.15^\circ\text{C}" /></strong> তাপমাত্রায় শূন্য আয়তনে মিলিত হয়। এই সর্বনিম্ন তাত্ত্বিক
        তাপমাত্রাকেই <strong>পরম শূন্য তাপমাত্রা (<MathInline tex="-273.15^\circ\text{C} = 0\text{ K} \approx -459.67^\circ\text{F}" />)</strong>{' '}
        বলে, এবং একে শূন্য ধরে গঠিত স্কেলই কেলভিনের পরম তাপগতীয় স্কেল।
      </p>

      <Callout type="analogy" title="পরম তাপমাত্রা (Absolute Temperature) কী? — ১০ তলা বিল্ডিং-এর উপমা">
        <p>
          <strong>কেলভিন (<MathInline tex="\text{K}" />) স্কেলে মাপা তাপমাত্রাকেই পরম তাপমাত্রা বলে।</strong> কেন এর নাম
          “পরম”? মনে করুন, একটি ১০ তলা বিল্ডিং-এর <strong>৫ম তলাকে</strong> ইচ্ছামতো “শূন্য (<MathInline tex="0" />)” ধরে
          হিসাব শুরু করলেন—তাহলে ৬ষ্ঠ তলা <MathInline tex="+1" />, ৭ম তলা <MathInline tex="+2" />, আর নিচতলা{' '}
          <MathInline tex="-5" />। এখন <MathInline tex="+2" /> তলা কি <MathInline tex="+1" /> তলার দ্বিগুণ উঁচু?{' '}
          <strong>একদমই না!</strong> কারণ মাটি থেকে মাপা হয়নি।
        </p>
        <p>
          সেলসিয়াস স্কেলও ইচ্ছামতো বরফ গলার বিন্দুকে <MathInline tex="0^\circ\text{C}" /> ধরেছে—যদিও সেখানে অণুর গতিশক্তি
          শূন্য নয়। তাই <strong><MathInline tex="20^\circ\text{C}" /> কখনোই <MathInline tex="10^\circ\text{C}" />-এর দ্বিগুণ
          গরম নয়</strong> (<MathInline tex="283\text{ K} \to 293\text{ K}" />, বৃদ্ধি মাত্র ৩.৫%)!
        </p>
        <p>
          কিন্তু <strong>কেলভিন স্কেল</strong> ঠিক মাটি থেকে—অর্থাৎ প্রকৃতির আসল শূন্য (<MathInline tex="0\text{ K} = -273.15^\circ\text{C}" />)
          থেকে শুরু হয়। তাই পরম তাপমাত্রা <MathInline tex="T" /> দ্বিগুণ করলে (<MathInline tex="200\text{ K} \to 400\text{ K}" />)
          গ্যাসের চাপ বা আয়তন (<MathInline tex="x" />) <strong>হুবহু ২ গুণ</strong> হয়। ঠিক এ কারণেই সরাসরি সমানুপাত{' '}
          <strong><MathInline tex="x \propto T" /></strong> কেবল পরম তাপমাত্রাতেই খাটে—সেলসিয়াস বা ফারেনহাইটে নয়!
        </p>
      </Callout>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>বিষয়</th>
              <th>সেলসিয়াস তাপমাত্রা (<MathInline tex="\theta" />)</th>
              <th>পরম তাপমাত্রা (<MathInline tex="T" />)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">শূন্য বিন্দু (0)</td>
              <td>বরফ গলার তাপমাত্রা (<MathInline tex="0^\circ\text{C}" />)</td>
              <td>প্রকৃতির সর্বনিম্ন তাপমাত্রা (<MathInline tex="0\text{ K} = -273.15^\circ\text{C}" />)</td>
            </tr>
            <tr>
              <td className="font-semibold">ঋণাত্মক হতে পারে?</td>
              <td>হ্যাঁ (যেমন <MathInline tex="-10^\circ\text{C}" />)</td>
              <td>না (সবসময় ধনাত্মক, <MathInline tex="0\text{ K}" />-এর বেশি)</td>
            </tr>
            <tr>
              <td className="font-semibold">রূপান্তর</td>
              <td><MathInline tex="\theta = T - 273.15" /></td>
              <td><MathInline tex="T = \theta + 273.15" /></td>
            </tr>
            <tr>
              <td className="font-semibold"><MathInline tex="x \propto T" /> খাটে?</td>
              <td>না (কারণ <MathInline tex="0^\circ\text{C}" />-এ <MathInline tex="x \neq 0" />)</td>
              <td><strong>হ্যাঁ</strong> (কারণ <MathInline tex="0\text{ K}" />-এ <MathInline tex="x \to 0" />)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <AbsoluteZeroAndTriplePointSim isDark={isDark} />

      {/* SECTION 6 */}
      <Heading id="triple-point">৬. পানির ত্রৈধ বিন্দু, এক স্থির বিন্দু পদ্ধতি ও আন্তর্জাতিক স্কেল</Heading>

      <p>
        দুই স্থির বিন্দু পদ্ধতিতে বরফ বিন্দু ও স্টিম বিন্দু বায়ুমণ্ডলের চাপের সাথে বদলে যায়। তাই <strong>১৯৫৪ সালে</strong>{' '}
        আন্তর্জাতিক ওজন ও পরিমাপ সংস্থা একটিমাত্র চিরন্তন স্থির বিন্দু হিসেবে <strong>পানির ত্রৈধ বিন্দু (Triple Point of Water)</strong>{' '}
        নির্ধারণ করে।
      </p>

      <p>
        <strong>পানির ত্রৈধ বিন্দু:</strong> ঠিক <strong><MathInline tex="4.58\text{ mm}" /> পারদ চাপে</strong> (<MathInline tex="611.65\text{ Pa}" />)
        যে নির্দিষ্ট তাপমাত্রায় বিশুদ্ধ <strong>বরফ (কঠিন)</strong>, <strong>পানি (তরল)</strong> এবং <strong>জলীয় বাষ্প (বায়বীয়)</strong>—তিনটি
        দশাই একই সাথে তাপীয় সাম্যাবস্থায় সহাবস্থান করতে পারে, তাকে পানির ত্রৈধ বিন্দু বলে। এর তাপমাত্রা{' '}
        <strong><MathInline tex="T_{\text{tr}} = 273.16\text{ K}" /></strong> (<MathInline tex="= 0.01^\circ\text{C}" />)।
      </p>

      <Callout type="analogy" title="রহস্য উন্মোচন: বরফ, পানি ও বাষ্প একসাথে একই তাপমাত্রায় থাকে কীভাবে?">
        <p>
          <strong>১. চাপ কমালে স্ফুটনাঙ্ক দ্রুত নামে:</strong> স্বাভাবিক বায়ুচাপ (<MathInline tex="760\text{ mm Hg} = 101{,}325\text{ Pa}" />)
          পানির ওপর ঢাকনার মতো চেপে থাকায় পানি <MathInline tex="100^\circ\text{C}" />-এ ফোটে। এভারেস্টের চূড়ায় চাপ কম বলে পানি{' '}
          <MathInline tex="70^\circ\text{C}" />-এই ফোটে! বন্ধ কাচের পাত্র থেকে পাম্প দিয়ে প্রায় সব বাতাস বের করে চাপ কমাতে থাকলে
          পানি ফোটার তাপমাত্রা নামতে নামতে চলে আসে <MathInline tex="100^\circ\text{C} \to 70^\circ\text{C} \to 30^\circ\text{C} \to 0.01^\circ\text{C}" />-এ!
        </p>
        <p>
          <strong>২. চাপ কমালে বরফ গলার তাপমাত্রা সামান্য বাড়ে:</strong> স্বাভাবিক চাপে বরফ গলে <MathInline tex="0.00^\circ\text{C}" />-এ,
          কিন্তু চাপ প্রায় শূন্যের কাছাকাছি আনলে গলনাঙ্ক সামান্য বেড়ে হয় <strong><MathInline tex="0.01^\circ\text{C}" /></strong>।
        </p>
        <p>
          <strong>৩. সেই জাদুকরী মিলনবিন্দু:</strong> ঠিক যখন চাপ কমিয়ে <MathInline tex="4.58\text{ mm Hg}" /> (স্বাভাবিক চাপের মাত্র{' '}
          <strong>০.৬%</strong>) করা হয়, তখন স্ফুটনাঙ্ক আর গলনাঙ্ক দুটোই ঠিক <strong><MathInline tex="0.01^\circ\text{C}" /> (<MathInline tex="273.16\text{ K}" />)</strong>{' '}
          বিন্দুতে মিলে যায়! ফলে বন্ধ পাত্রে পানি একই সাথে টগবগ করে ফুটতেও থাকে আবার জমে বরফও হতে থাকে।
        </p>
        <p>
          <strong>৪. তাপীয় সাম্যাবস্থায় সহাবস্থান মানে কী?</strong> প্রতি সেকেন্ডে যতটুকু বরফ গলে পানি হচ্ছে, ঠিক ততটুকু পানি জমে বরফ হচ্ছে;
          আর যতটুকু পানি বাষ্প হচ্ছে, ঠিক ততটুকু বাষ্প আবার পানি হচ্ছে। তাপমাত্রা বা চাপ চুল পরিমাণ (<MathInline tex="0.01^\circ\text{C}" />-ও)
          এদিক-সেদিক হলেই এই ৩-অবস্থার মিলন ভেঙে যায়—তাই পৃথিবীর যেকোনো ল্যাবেই এটি নিখুঁত “লক করা” মানদণ্ড (<MathInline tex="273.16\text{ K}" />)।
        </p>
      </Callout>

      <p>
        <strong>কেলভিন (<MathInline tex="1\text{ K}" />)-এর সংজ্ঞা:</strong> পানির ত্রৈধ বিন্দুর পরম তাপমাত্রার{' '}
        <MathInline tex="\dfrac{1}{273.16}" /> অংশকে এক কেলভিন (<MathInline tex="1\text{ K}" />) বলে।
      </p>

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">এক স্থির বিন্দু পদ্ধতির সূত্র প্রতিপাদন</h3>
      <p>
        পরম স্কেলে উষ্ণতামিতিক ধর্ম <MathInline tex="x" /> পরম তাপমাত্রা <MathInline tex="T" />-এর সমানুপাতিক:
      </p>
      <MathBlock tex="x \propto T \implies x = KT \implies \frac{x_1}{x_2} = \frac{T_1}{T_2}" />
      <p>
        পানির ত্রৈধ বিন্দু <MathInline tex="T_{\text{tr}} = 273.16\text{ K}" />-এ ধর্মের মান <MathInline tex="x_{\text{tr}}" />{' '}
        এবং অজানা তাপমাত্রা <MathInline tex="T" />-তে মান <MathInline tex="x" /> হলে:
      </p>
      <MathBlock tex="\frac{T}{T_{\text{tr}}} = \frac{x}{x_{\text{tr}}} \implies T = \frac{x}{x_{\text{tr}}} \times 273.16\text{ K}" />

      <p className="text-sm text-[var(--muted)]">
        ৫টি থার্মোমিটারের রূপ: পারদ <MathInline tex="T = \frac{l}{l_{\text{tr}}}\times 273.16\text{ K}" />; স্থির আয়তন গ্যাস{' '}
        <MathInline tex="T = \frac{P}{P_{\text{tr}}}\times 273.16\text{ K}" />; স্থির চাপ গ্যাস{' '}
        <MathInline tex="T = \frac{V}{V_{\text{tr}}}\times 273.16\text{ K}" />; রোধ{' '}
        <MathInline tex="T = \frac{R}{R_{\text{tr}}}\times 273.16\text{ K}" />; থার্মোকাপল{' '}
        <MathInline tex="T = \frac{E}{E_{\text{tr}}}\times 273.16\text{ K}" />।
      </p>

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">তাপমাত্রার আন্তর্জাতিক স্কেল</h3>
      <p>
        পানির ত্রৈধ বিন্দুকে <MathInline tex="273.16\text{ K}" /> ও এর <MathInline tex="\dfrac{1}{273.16}" /> অংশকে{' '}
        <MathInline tex="1\text{ K}" /> ধরে এবং আরও কয়েকটি সহজলভ্য বিশুদ্ধ পদার্থের স্থির বিন্দু নির্ধারণ করে আন্তর্জাতিক ওজন ও
        পরিমাপ সংস্থা বাস্তব ব্যবহারের জন্য যে স্কেল অনুমোদন করেছে, তাকে <strong>তাপমাত্রার আন্তর্জাতিক স্কেল</strong> বলে।
        ১৯২৭ সালে প্রবর্তনের পর ১৯৪৮, ১৯৫৪, ১৯৬০ ও ১৯৯০ সালে এটি সংশোধন করা হয়।
      </p>

      {/* SECTION 7 */}
      <Heading id="scale-relation">৭. স্কেলের সম্পর্ক, তাপমাত্রার পার্থক্য ও ত্রুটিপূর্ণ থার্মোমিটার</Heading>

      <p>
        যেকোনো স্কেলেই নিম্ন স্থির বিন্দু ও ঊর্ধ্ব স্থির বিন্দুর সাপেক্ষে পারদ স্তম্ভের ভগ্নাংশ অনুপাত সমান থাকে।
        ধরি, সেলসিয়াস (<MathInline tex="C" />), ফারেনহাইট (<MathInline tex="F" />), কেলভিন (<MathInline tex="K" />) এবং
        যেকোনো কল্পিত বা ত্রুটিপূর্ণ স্কেল (<MathInline tex="S" />, যার নিম্ন স্থিরবিন্দু বা গলনাঙ্ক <MathInline tex="M" /> ও ঊর্ধ্ব
        স্থিরবিন্দু বা স্ফুটনাঙ্ক <MathInline tex="B" />) একই তাপমাত্রা নির্দেশ করছে:
      </p>

      <MathBlock tex="\frac{\text{তাপমাত্রা} - \text{নিম্ন স্থিরবিন্দু}}{\text{ঊর্ধ্ব স্থিরবিন্দু} - \text{নিম্ন স্থিরবিন্দু}} = \frac{C - 0}{100 - 0} = \frac{F - 32}{212 - 32} = \frac{K - 273}{373 - 273} = \frac{S - M}{B - M}" />
      <MathBlock tex="\therefore \quad \frac{C}{100} = \frac{F - 32}{180} = \frac{K - 273}{100} = \frac{S - M}{B - M} \qquad \text{এবং} \qquad \frac{C}{5} = \frac{F - 32}{9} = \frac{K - 273}{5}" />

      <ScaleAndFaultyThermoSim isDark={isDark} />

      <Callout type="warning" title="তাপমাত্রার পার্থক্য বা পরিবর্তনের সূত্র (সবচেয়ে জরুরি সতর্কতা!)">
        <p>
          কোনো বস্তুর তাপমাত্রার <strong>পরিবর্তন বা পার্থক্য</strong> (<MathInline tex="\Delta C, \Delta F, \Delta K" />)
          হিসাব করার সময় ধ্রুবক <MathInline tex="32" /> এবং <MathInline tex="273" /> বিয়োগে বাদ চলে যায়!
        </p>
        <MathBlock tex="\frac{\Delta C}{5} = \frac{\Delta F}{9} = \frac{\Delta K}{5} \implies \Delta C = \Delta K \quad \text{এবং} \quad \Delta F = \frac{9}{5}\,\Delta C = 1.8\,\Delta C" />
        <p>
          অর্থাৎ তাপমাত্রা <MathInline tex="20^\circ\text{C}" /> বাড়ানো মানে কেলভিন স্কেলেও ঠিক{' '}
          <strong><MathInline tex="20\text{ K}" /></strong> বাড়ানো (কখনোই <MathInline tex="20+273=293\text{ K}" /> নয়!),
          আর ফারেনহাইটে বাড়বে <MathInline tex="1.8 \times 20 = 36^\circ\text{F}" />।
        </p>
      </Callout>

      <Callout type="info" title="ক্লিনিক্যাল থার্মোমিটারে 0°F থেকে দাগ কাটা থাকে না কেন?">
        <p>
          ক্লিনিক্যাল থার্মোমিটার কেবল জীবিত মানবদেহের তাপমাত্রা মাপতে ব্যবহৃত হয়। মানুষের শরীরের স্বাভাবিক তাপমাত্রা{' '}
          <MathInline tex="98.4^\circ\text{F}" /> (বা <MathInline tex="98.6^\circ\text{F}" />, সেলসিয়াসে প্রায়{' '}
          <MathInline tex="37^\circ\text{C}" />) এবং জীবিত মানুষের তাপমাত্রা <MathInline tex="95^\circ\text{F}" /> থেকে{' '}
          <MathInline tex="110^\circ\text{F}" />-এর মধ্যেই সীমাবদ্ধ থাকে। তাই অযথা <MathInline tex="0^\circ\text{F}" /> থেকে
          দাগ না কেটে শুধু <MathInline tex="95^\circ\text{F}\text{–}110^\circ\text{F}" /> পর্যন্ত সূক্ষ্মভাবে দাগ কাটা হয়।
        </p>
      </Callout>

      {/* SECTION 8 */}
      <Heading id="math-problems">৮. গাণিতিক উদাহরণ ও কুইজ</Heading>

      <div className="space-y-3 my-4 text-sm sm:text-base">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ১ (দুই স্থির বিন্দু — রোধ থার্মোমিটার)</div>
          <p className="text-[var(--muted)]">
            একটি রোধ থার্মোমিটারের রোধ বরফ বিন্দু ও স্টিম বিন্দুতে যথাক্রমে <MathInline tex="4.5\,\Omega" /> ও{' '}
            <MathInline tex="9.5\,\Omega" />। কোনো তরলে রোধ <MathInline tex="6.1\,\Omega" /> হলে তরলের তাপমাত্রা কত?
          </p>
          <MathBlock tex="\theta = \frac{R_\theta - R_0}{R_{100} - R_0}\times 100^\circ\text{C} = \frac{6.1 - 4.5}{9.5 - 4.5}\times 100^\circ\text{C} = \frac{1.6}{5.0}\times 100^\circ\text{C} = \mathbf{32^\circ\text{C}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ২ (এক স্থির বিন্দু — পানির ত্রৈধ বিন্দু)</div>
          <p className="text-[var(--muted)]">
            একটি প্লাটিনাম রোধ থার্মোমিটারে পানির ত্রৈধ বিন্দুতে রোধ <MathInline tex="6.7\,\Omega" /> ও কক্ষ তাপমাত্রায়{' '}
            <MathInline tex="7.5\,\Omega" /> পাওয়া গেলে কক্ষ তাপমাত্রা কত?
          </p>
          <MathBlock tex="T = \frac{R}{R_{\text{tr}}}\times 273.16\text{ K} = \frac{7.5}{6.7}\times 273.16\text{ K} = \mathbf{305.78\text{ K}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৩ (একই পাঠ: C = F এবং F = K)</div>
          <p className="text-[var(--muted)]">
            <strong>(ক) সেলসিয়াস ও ফারেনহাইটে সমান পাঠ (<MathInline tex="C = F = x" />):</strong>
          </p>
          <MathBlock tex="\frac{x}{5} = \frac{x - 32}{9} \implies 9x = 5x - 160 \implies 4x = -160 \implies x = \mathbf{-40^\circ}" />
          <p className="text-[var(--muted)]">
            <strong>(খ) ফারেনহাইট ও কেলভিনে সমান পাঠ (<MathInline tex="F = K = x" />):</strong>
          </p>
          <MathBlock tex="\frac{x - 32}{9} = \frac{x - 273}{5} \implies 5x - 160 = 9x - 2457 \implies 4x = 2297 \implies x = \mathbf{574.25}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৪ (দুই স্কেলের পাঠে নির্দিষ্ট পার্থক্য: ± চিহ্ন)</div>
          <p className="text-[var(--muted)]">
            কোন তাপমাত্রা সেলসিয়াস ও ফারেনহাইট স্কেলে পড়লে <MathInline tex="20^\circ" /> পার্থক্য হয়? (ধরি{' '}
            <MathInline tex="C = x" />, তাহলে <MathInline tex="F = x \pm 20" />)
          </p>
          <MathBlock tex="\frac{x}{5} = \frac{x \pm 20 - 32}{9} \implies 9x = 5x \pm 100 - 160 \implies 4x = \pm 100 - 160" />
          <p className="text-[var(--muted)]">
            (+) ধরে: <MathInline tex="4x = -60 \implies x = \mathbf{-15^\circ\text{C}}" /> (<MathInline tex="5^\circ\text{F}" />)।{' '}
            (−) ধরে: <MathInline tex="4x = -260 \implies x = \mathbf{-65^\circ\text{C}}" /> (<MathInline tex="-85^\circ\text{F}" />)।
            একই নিয়মে <MathInline tex="40^\circ" /> পার্থক্যের উত্তর: <MathInline tex="10^\circ\text{C}\,(50^\circ\text{F})" />{' '}
            অথবা <MathInline tex="-90^\circ\text{C}\,(-130^\circ\text{F})" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৫ (ঋণাত্মক তাপমাত্রা — স্থির আয়তন গ্যাস থার্মোমিটার)</div>
          <p className="text-[var(--muted)]">
            একটি স্থির আয়তন হাইড্রোজেন থার্মোমিটার তরল বায়ু, বরফ ও বাষ্পে যথাক্রমে <MathInline tex="23.5\text{ cm}" />,{' '}
            <MathInline tex="75.0\text{ cm}" /> ও <MathInline tex="102.4\text{ cm}" /> পারদ চাপ নির্দেশ করে। তরল বায়ুর তাপমাত্রা কত?
          </p>
          <MathBlock tex="\theta = \frac{23.5 - 75.0}{102.4 - 75.0}\times 100^\circ\text{C} = \frac{-51.5}{27.4}\times 100^\circ\text{C} = \mathbf{-187.96^\circ\text{C}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৬ (ত্রুটিপূর্ণ থার্মোমিটার থেকে প্রকৃত সেলসিয়াস ও ফারেনহাইট)</div>
          <p className="text-[var(--muted)]">
            <strong>(ক)</strong> একটি ত্রুটিপূর্ণ থার্মোমিটার বরফে <MathInline tex="2^\circ\text{C}" /> ও বাষ্পে{' '}
            <MathInline tex="98^\circ\text{C}" /> পাঠ দেয়। এটি <MathInline tex="30^\circ\text{C}" /> পাঠ দিলে প্রকৃত তাপমাত্রা কত?
          </p>
          <MathBlock tex="\frac{C}{100} = \frac{30 - 2}{98 - 2} = \frac{28}{96} \implies C = \frac{28}{96}\times 100 = \mathbf{29.17^\circ\text{C}}" />
          <p className="text-[var(--muted)]">
            <strong>(খ)</strong> একটি ত্রুটিপূর্ণ থার্মোমিটারের বরফ বিন্দু <MathInline tex="3^\circ\text{C}" /> ও বাষ্প বিন্দু{' '}
            <MathInline tex="107^\circ\text{C}" />। রোগীর তাপমাত্রা <MathInline tex="45^\circ\text{C}" /> পেলে ফারেনহাইটে প্রকৃত মান কত?
          </p>
          <MathBlock tex="\frac{F - 32}{180} = \frac{45 - 3}{107 - 3} = \frac{42}{104} \implies F = 32 + \frac{42 \times 180}{104} = \mathbf{104.69^\circ\text{F}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৭ (দুটি নতুন কল্পিত স্কেলের তুলনা)</div>
          <p className="text-[var(--muted)]">
            প্রথম থার্মোমিটারের মৌলিক ব্যবধান <MathInline tex="80" /> (নিম্ন স্থিরাঙ্ক <MathInline tex="0" />) এবং দ্বিতীয়টির মৌলিক
            ব্যবধান <MathInline tex="120" /> (নিম্ন স্থিরাঙ্ক <MathInline tex="60" />)। দ্বিতীয়টিতে পাঠ <MathInline tex="90^\circ" />{' '}
            হলে প্রথমটিতে কত?
          </p>
          <MathBlock tex="\frac{t_1 - 0}{80} = \frac{90 - 60}{120} = \frac{30}{120} = \frac{1}{4} \implies t_1 = \mathbf{20^\circ}" />
        </div>
      </div>

      <QuizSection questions={LECTURE_01_QUIZ} title="নিজেকে যাচাই করুন" />
    </article>
  );
}
