"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import SecondLawDirectionSim from './animations/SecondLawDirectionSim.jsx';
import WhyCarnotNeedsSinkSim from './animations/WhyCarnotNeedsSinkSim.jsx';
import QuasiStaticSandSim from './animations/QuasiStaticSandSim.jsx';
import ReversibleVsIrreversibleSim from './animations/ReversibleVsIrreversibleSim.jsx';
import CarnotEngineeringWhySim from './animations/CarnotEngineeringWhySim.jsx';
import CarnotCycleEngineSim from './animations/CarnotCycleEngineSim.jsx';
import PetrolFourStrokeSim from './animations/PetrolFourStrokeSim.jsx';
import HeatEngineEfficiencySim from './animations/HeatEngineEfficiencySim.jsx';
import RefrigeratorCopSim from './animations/RefrigeratorCopSim.jsx';
import FridgeCopPumpSim from './animations/FridgeCopPumpSim.jsx';
import {
  Ex1Diagram,
  Ex2Diagram,
  Ex3Diagram,
  Ex4Diagram,
  Ex5Diagram,
  Ex6Diagram,
  Ex7Diagram,
} from './animations/ExampleDiagrams.jsx';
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

export default function Lecture04({ isDark }) {
  return (
    <article className="space-y-4 text-[15.5px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৪</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          তাপগতিবিদ্যার দ্বিতীয় সূত্র, প্রত্যাবর্তী প্রক্রিয়া, কার্নো চক্র, তাপীয় ইঞ্জিন ও রেফ্রিজারেটর
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="second-law">১. তাপগতিবিদ্যার দ্বিতীয় সূত্র ও ৪টি প্রামাণ্য বিবৃতি</Heading>

      <h3 className="text-base sm:text-lg font-bold mt-2 mb-2">প্রথম সূত্র থাকতেও দ্বিতীয় সূত্র কেন লাগলো?</h3>
      <p>
        তাপগতিবিদ্যার প্রথম সূত্র (<MathInline tex="dQ = dU + dW" />) হলো কেবল শক্তির সংরক্ষণের হিসাব। কিন্তু বাস্তব
        পৃথিবীর দুটি গুরুত্বপূর্ণ প্রশ্নের উত্তর প্রথম সূত্র দিতে পারে না:
      </p>

      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong>শক্তি রূপান্তরের একমুখী বাধা:</strong> চলন্ত গাড়িতে ব্রেক চাপলে গাড়ির <strong>১০০% গতিশক্তি</strong>{' '}
          ঘর্ষণের মাধ্যমে তাপে বদলে যায়। আলোক শক্তি বা শব্দ শক্তিও সহজেই পুরোপুরি তাপে রূপান্তরিত হয়। কিন্তু সেই ব্রেকের
          তাপ জড়ো করে কি গাড়িটিকে আবার আগের বেগে চালানো যায়? <strong>না!</strong>
        </li>
        <li>
          <strong>তাপ প্রবাহের দিক:</strong> গরম চা টেবিলে রাখলে চা ঠাণ্ডা হয় আর ঘরের বাতাস সামান্য গরম হয়। প্রথম সূত্রের
          হিসাবে উল্টোটা ঘটলেও (অর্থাৎ ঠাণ্ডা বাতাস থেকে তাপ নিয়ে গরম চা আরও গরম হয়ে গেলেও) শক্তির নিত্যতা ভঙ্গ হতো
          না—তবুও প্রকৃতিতে এমনটা কখনোই ঘটে না।
        </li>
      </ul>

      <p>
        তাপশক্তিকে দিয়ে অবিরাম কাজ করাতে একটি যান্ত্রিক ব্যবস্থা লাগে, যার নাম <strong>তাপ ইঞ্জিন (Heat Engine)</strong>।
        ফরাসি প্রকৌশলী <strong>সাদি কার্নো (1796–1832)</strong> তাপ ইঞ্জিন নিয়ে গবেষণা করে সিদ্ধান্তে আসেন যে,{' '}
        <strong>কোনো যন্ত্রই তাপকে সম্পূর্ণরূপে (১০০%) যান্ত্রিক কাজে রূপান্তর করতে পারে না</strong>। কোনো প্রক্রিয়া কোন
        দিকে ঘটবে এবং কী শর্তে ঘটবে—তা নির্দেশ করে <strong>তাপগতিবিদ্যার দ্বিতীয় সূত্র</strong>।
      </p>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">দ্বিতীয় সূত্রের ৪টি প্রামাণ্য বিবৃতি</h3>
      <p className="text-[var(--muted)]">
        বিভিন্ন বিজ্ঞানী দ্বিতীয় সূত্রকে চারভাবে প্রকাশ করেছেন। ভাষা আলাদা হলেও প্রত্যেকের মূলভাব একটাই—তাপ কখনোই
        স্বতঃস্ফূর্তভাবে শীতল বস্তু হতে উষ্ণ বস্তুতে স্থানান্তরিত হয় না।
      </p>

      <div className="space-y-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">১. ক্লুসিয়াসের বিবৃতি (Clausius&apos;s Statement) — সবচেয়ে নিখুঁত ও উন্নত</div>
          <p>
            <em>“বাইরের কোনো শক্তির সাহায্য ছাড়া কোনো স্বয়ংক্রিয় যন্ত্রের পক্ষে নিম্ন তাপমাত্রার কোনো বস্তু হতে উচ্চ তাপমাত্রার কোনো বস্তুতে তাপের স্থানান্তর সম্ভব নয়।”</em>
          </p>
          <p className="text-sm text-[var(--muted)]">
            অর্থাৎ তাপ আপনা-আপনি ঠাণ্ডা বস্তু থেকে গরম বস্তুতে যায় না। ফ্রিজ ভেতরের ঠাণ্ডা অংশ থেকে তাপ বের করে বাইরের
            গরম বাতাসে ছাড়ে ঠিকই—কিন্তু তার জন্য বাইরে থেকে <strong>বিদ্যুৎ শক্তি (কাজ)</strong> দিতে হয়।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">২. কার্নোর বিবৃতি (Carnot&apos;s Statement)</div>
          <p>
            <em>“কোনো নির্দিষ্ট পরিমাণ তাপশক্তিকে সম্পূর্ণভাবে যান্ত্রিক শক্তিতে রূপান্তর করার মতো যন্ত্র তৈরি সম্ভব নয়।”</em>
          </p>
          <p className="text-sm text-[var(--muted)]">
            ইঞ্জিনকে <MathInline tex="1000\text{ J}" /> তাপ দিলে পুরো <MathInline tex="1000\text{ J}" /> কখনোই কাজে
            বদলায় না—একটা অংশ বাধ্যতামূলকভাবে শীতল গ্রাহকে বর্জন করতে হয়।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">৩. প্ল্যাঙ্কের বিবৃতি (Planck&apos;s Statement)</div>
          <p>
            <em>“কোনো তাপ উৎস হতে অনবরত তাপ শোষণ করবে এবং তা সম্পূর্ণরূপে কাজে রূপান্তরিত হবে এরূপ একটি তাপ ইঞ্জিন তৈরি করা সম্ভব নয়।”</em>
          </p>
          <p className="text-sm text-[var(--muted)]">
            এখানে <strong>“অনবরত (চক্রাকারে)”</strong> শব্দটি খুব গুরুত্বপূর্ণ—একবার প্রসারণে <MathInline tex="dQ = dW" />{' '}
            হলেও চক্র পূর্ণ করে অবিরাম চালাতে গেলে শীতল গ্রাহকে তাপ ছাড়তেই হয়।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">৪. কেলভিনের বিবৃতি (Kelvin&apos;s Statement)</div>
          <p>
            <em>“কোনো বস্তুকে তার পারিপার্শ্বের শীতলতম অংশ হতে অধিকতর শীতল করে শক্তির অবিরাম সরবরাহ পাওয়া সম্ভব নয়।”</em>
          </p>
          <p className="text-sm text-[var(--muted)]">
            বাস্তব উপমা: বিশাল সমুদ্রে বিপুল তাপশক্তি জমা থাকলেও সমুদ্রের পানিকে চারপাশের পরিবেশের চেয়ে আরও ঠাণ্ডা করে
            (বরফ বানিয়ে) সেই তাপ দিয়ে বিনা জ্বালানিতে জাহাজ চালানো অসম্ভব!
          </p>
        </div>
      </div>

      <SecondLawDirectionSim isDark={isDark} />

      <Callout type="analogy" title="গভীর বাস্তব ব্যাখ্যা: একবারে ১০০% কাজ হয়, কিন্তু চক্রে ঠাণ্ডা গ্রাহক ছাড়া চলে না কেন?">
        <p>
          একটি পিস্টনযুক্ত সিলিন্ডারকে গরম চুলা (<MathInline tex="T_1" />)-য় বসিয়ে ধীরে প্রসারিত করলে গ্যাস{' '}
          <MathInline tex="Q_1 = 1000\text{ J}" /> তাপ নিয়ে পিস্টন ঠেলে <MathInline tex="W = 1000\text{ J}" /> কাজ করে
          (<strong>সত্যিই ১০০% কাজ!</strong>)। কিন্তু সমস্যা হলো—পিস্টন এবার সিলিন্ডারের ছাদে ঠেকে গেছে, আর নড়বে না!
        </p>
        <p>
          ইঞ্জিনকে বারবার চালাতে হলে পিস্টনকে আবার নিচে (আদি জায়গায়) নামাতেই হবে। যদি <strong>একই গরম তাপমাত্রায় (<MathInline tex="T_1" />)</strong>{' '}
          নিচে চাপো, তবে গ্যাসের চাপ বেশি থাকায় ঠিক ওই <MathInline tex="1000\text{ J}" /> কাজই উল্টো খরচ হয়ে যায়—ফলাফল{' '}
          <MathInline tex="+1000 - 1000 = 0\text{ J}" /> লাভ!
        </p>
        <p>
          কিন্তু ফেরার আগে গ্যাসকে <strong>ঠাণ্ডা গ্রাহকে (<MathInline tex="T_2" />)</strong> ছুঁইয়ে ঠাণ্ডা করে নিলে
          ভেতরের চাপ কমে যায়। তখন কম চাপে পিস্টনকে আগের জায়গায় ফেরাতে খরচ হয় মাত্র <MathInline tex="600\text{ J}" />{' '}
          (যা <MathInline tex="Q_2" /> হিসেবে গ্রাহকে বর্জিত হয়)—ফলে প্রতি চক্রে পকেটে নিট লাভ থাকে{' '}
          <strong><MathInline tex="+1000 - 600 = +400\text{ J}" /></strong>!
        </p>
      </Callout>

      <WhyCarnotNeedsSinkSim isDark={isDark} />

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">দ্বিতীয় সূত্রের গাণিতিক রূপ ও প্রথম সূত্রের সাথে পার্থক্য</h3>
      <p>
        কোনো প্রত্যাবর্তী প্রক্রিয়ায় স্থির পরম তাপমাত্রা <MathInline tex="T" />-তে <MathInline tex="dQ" /> তাপ আদান-প্রদান
        হলে এন্ট্রপির পরিবর্তন <MathInline tex="dS" /> এবং দ্বিতীয় সূত্রের গাণিতিক রূপ হলো:
      </p>
      <MathBlock tex="dQ = T\,dS \qquad \text{এবং প্রথম ও দ্বিতীয় সূত্রের সমন্বিত সমীকরণ:} \qquad T\,dS = dU + P\,dV" />
      <p className="text-sm text-[var(--muted)]">
        এখানে <MathInline tex="dQ" /> = সরবরাহিত বা বর্জিত তাপ (<MathInline tex="\text{J}" />),{' '}
        <MathInline tex="T" /> = পরম তাপমাত্রা (<MathInline tex="\text{K}" />),{' '}
        <MathInline tex="dS" /> = এন্ট্রপির পরিবর্তন (<MathInline tex="\text{J K}^{-1}" />),{' '}
        <MathInline tex="dU" /> = অভ্যন্তরীণ শক্তির পরিবর্তন, <MathInline tex="P" /> = চাপ, <MathInline tex="dV" /> = আয়তন পরিবর্তন।
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>ক্রমিক</th>
              <th>তাপগতিবিদ্যার প্রথম সূত্র</th>
              <th>তাপগতিবিদ্যার দ্বিতীয় সূত্র</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>১</td>
              <td>কাজ ও তাপ পরস্পর রূপান্তরিত হলে তারা সমানুপাতিক হয় (<MathInline tex="\frac{dW}{dQ} = J" />)।</td>
              <td>এক পূর্ণ চক্রে কেবল উৎস থেকে তাপ নিয়ে পুরো তাপকে কাজে পরিণত করার কোনো যন্ত্র তৈরি অসম্ভব।</td>
            </tr>
            <tr>
              <td>২</td>
              <td>এটি শক্তির সংরক্ষণ সূত্র—বিশ্বের মোট শক্তি ধ্রুব, কেবল রূপান্তর সম্ভব।</td>
              <td>ব্যবহার্য কাজের মাত্রা ক্রমেই কমে চলেছে, অর্থাৎ মহাবিশ্বের এন্ট্রপি বেড়েই চলেছে।</td>
            </tr>
            <tr>
              <td>৩</td>
              <td>গাণিতিক রূপ: <MathInline tex="dQ = dU + dW" />।</td>
              <td>গাণিতিক রূপ: <MathInline tex="dQ = T\,dS" />।</td>
            </tr>
            <tr>
              <td>৪</td>
              <td>তাপগতিবিদ্যায় <strong>অন্তঃস্থ শক্তি (<MathInline tex="U" />)</strong> অপেক্ষকের জন্ম দিয়েছে।</td>
              <td>তাপগতিবিদ্যায় <strong>এন্ট্রপি (<MathInline tex="S" />)</strong> অপেক্ষকের জন্ম দিয়েছে।</td>
            </tr>
            <tr>
              <td>৫</td>
              <td>কাজকে পুরোপুরি তাপে নেওয়া যায় তা বলে, কিন্তু তাপকে পুরোপুরি কাজে নেওয়া যায় কিনা সেই প্রশ্ন তোলে।</td>
              <td>তাপকে সম্পূর্ণরূপে কাজে রূপান্তর করা যায় না—সেই প্রশ্নের চূড়ান্ত জবাব দেয়।</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 2 */}
      <Heading id="reversible-irreversible">২. তাপগতীয় সাম্যাবস্থা, প্রত্যাবর্তী ও অপ্রত্যাবর্তী প্রক্রিয়া</Heading>

      <h3 className="text-base sm:text-lg font-bold mt-2 mb-2">
        “প্রতিটি মুহূর্তে তাপগতীয় সাম্যাবস্থা বজায় থাকে”—এর প্র্যাকটিক্যাল মানে কী?
      </h3>
      <p>
        ধরো, গ্যাসভর্তি সিলিন্ডারের পিস্টনের ওপর একটি <strong>ভারী ইট</strong> রাখা আছে। হঠাৎ একটানে ইটটি সরিয়ে নিলে
        পিস্টন ঝটকায় ওপরে লাফ দেবে। ওই মুহূর্তে পিস্টনের নিচের অংশে তৈরি হবে শূন্যতা (<strong>কম চাপ</strong>), আর
        সিলিন্ডারের তলায় গ্যাস থাকবে ঠাসাঠাসি (<strong>বেশি চাপ</strong>)! ভেতরে ঢেউ, শব্দ ও ঘর্ষণ তৈরি হবে—অর্থাৎ
        পুরো সিলিন্ডারে কোনো একটি নির্দিষ্ট চাপ <MathInline tex="P" /> থাকবে না (<strong>অসাম্যাবস্থা</strong>)।
      </p>
      <p>
        এবার ইটের বদলে সমান ওজনের <strong>লক্ষ লক্ষ ছোট বালির দানা</strong> রাখো এবং <strong>একটা একটা করে দানা</strong>{' '}
        সরাও। প্রতিবার পিস্টন চুলের চেয়েও সূক্ষ্মভাবে উঠবে এবং সিলিন্ডারের <strong>সব কোনায় চাপ সমান (যান্ত্রিক সাম্যাবস্থা)</strong>{' '}
        ও <strong>সব কোনায় তাপমাত্রা সমান (তাপীয় সাম্যাবস্থা)</strong> থাকবে (<MathInline tex="P_{\text{ভেতরে}} \approx P_{\text{বাইরে}}" />,{' '}
        <MathInline tex="T_{\text{ভেতরে}} \approx T_{\text{বাইরে}}" />)। আর ঠিক সেই বালির দানাটি ফিরিয়ে রাখলেই পিস্টন
        কোনো অপচয় ছাড়াই হুবহু আগের জায়গায় ফিরে আসবে!
      </p>

      <QuasiStaticSandSim isDark={isDark} />

      <div className="space-y-4 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="text-base sm:text-lg font-bold text-[var(--fg)]">(১) প্রত্যাবর্তী প্রক্রিয়া (Reversible Process)</h3>
          <p className="text-[var(--muted)]">
            কোনো কার্যনির্বাহক বস্তু স্থির তাপমাত্রায় <MathInline tex="A" /> অবস্থা থেকে ধীরে ধীরে <MathInline tex="B" />{' '}
            অবস্থায় গিয়ে (সম্মুখগামী প্রক্রিয়া) যে তাপ শোষণ ও কাজ করে, ঠিক বিপরীতক্রমে <MathInline tex="B" /> থেকে{' '}
            <MathInline tex="A" />-তে ফিরে (বিপরীতগামী প্রক্রিয়া) সমপরিমাণ তাপ বর্জন ও বিপরীত কাজ করে যদি পারিপার্শ্বের
            কোনোরূপ পরিবর্তন ছাড়াই আদি অবস্থায় ফিরতে পারে, তাকে <strong>প্রত্যাবর্তী প্রক্রিয়া</strong> বলে।
          </p>
          <p className="font-semibold text-sm text-[var(--fg)] pt-1">প্রত্যাবর্তী প্রক্রিয়ার ৪টি বৈশিষ্ট্য:</p>
          <ol className="list-decimal pl-5 space-y-1 text-sm text-[var(--muted)]">
            <li>এটি অত্যন্ত <strong>ধীর</strong> প্রক্রিয়া এবং কখনোই <strong>স্বতঃস্ফূর্ত নয়</strong>।</li>
            <li>প্রক্রিয়া চলাকালীন প্রতি মুহূর্তে সিস্টেমে <strong>তাপগতীয় সাম্যাবস্থা</strong> বজায় থাকে।</li>
            <li>এতে কোনো <strong>অবক্ষয়ী ফলাফল</strong> (ঘর্ষণ, সান্দ্রতা, তাপ অপচয়) দৃষ্ট হয় না।</li>
            <li>কার্যনির্বাহক বস্তু একদম তার <strong>প্রাথমিক অবস্থায় ফিরে আসে</strong>।</li>
          </ol>
          <p className="font-semibold text-sm text-[var(--fg)] pt-1">৪টি আপাত-প্রত্যাবর্তী উদাহরণ (বাস্তবে শতভাগ প্রত্যাবর্তী অসম্ভব):</p>
          <ol className="list-decimal pl-5 space-y-1 text-sm text-[var(--muted)]">
            <li>স্থির তাপমাত্রায় (<MathInline tex="0^\circ\text{C}" />) বরফ তাপ শোষণ করে পানি হওয়া এবং সমপরিমাণ তাপ সরালে আবার বরফে পরিণত হওয়া।</li>
            <li>স্থিতিস্থাপক সীমার মধ্যে খুব ধীরে ধীরে কোনো স্প্রিং-এর দৈর্ঘ্য প্রসারণ বা সংকোচন।</li>
            <li>সমোষ্ণ বা রুদ্ধতাপীয় প্রক্রিয়ায় গ্যাসের অত্যন্ত ধীর ও সুষম প্রসারণ।</li>
            <li>কিছুটা ওপর থেকে পূর্ণ স্থিতিস্থাপক বলকে স্থিতিস্থাপক ইস্পাতের পাতে ফেললে অপচয় ছাড়াই প্রাথমিক উচ্চতায় ফিরে আসা।</li>
          </ol>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="text-base sm:text-lg font-bold text-[var(--fg)]">(২) অপ্রত্যাবর্তী প্রক্রিয়া (Irreversible Process)</h3>
          <p className="text-[var(--muted)]">
            প্রকৃতিতে যেসব পরিবর্তন আপনা-আপনি (স্বতঃস্ফূর্তভাবে) ঘটে, সেগুলো একমুখী—বিপরীতমুখী হয়ে আদি অবস্থায় ফিরে আসতে
            পারে না। যে প্রক্রিয়া বিপরীতমুখী হয়ে প্রত্যাবর্তন করতে পারে না (প্রতি স্তরে তাপ ও কাজের ফলাফল সমান ও বিপরীত হয়
            না), তাকে <strong>অপ্রত্যাবর্তী প্রক্রিয়া</strong> বলে।
          </p>
          <p className="font-semibold text-sm text-[var(--fg)] pt-1">অপ্রত্যাবর্তী প্রক্রিয়ার ৪টি বৈশিষ্ট্য:</p>
          <ol className="list-decimal pl-5 space-y-1 text-sm text-[var(--muted)]">
            <li>এটি <strong>দ্রুত, স্বতঃস্ফূর্ত এবং একমুখী</strong> প্রক্রিয়া।</li>
            <li>সিস্টেমে <strong>তাপীয় সাম্যাবস্থা বজায় থাকে না</strong>।</li>
            <li>এতে <strong>অবক্ষয়ী ফলাফল</strong> (ঘর্ষণ, অশান্ত কম্পন, তাপ অপচয়) দেখা যায়।</li>
            <li>সিস্টেম ও পরিপার্শ্বকে কখনোই আগের অবস্থায় ফিরিয়ে আনা যায় না।</li>
          </ol>
          <p className="font-semibold text-sm text-[var(--fg)] pt-1">অপ্রত্যাবর্তী প্রক্রিয়ার ৮টি বাস্তব উদাহরণ:</p>
          <ol className="list-decimal pl-5 space-y-1 text-sm text-[var(--muted)]">
            <li>দুটি বস্তুর ঘর্ষণের ফলে উৎপন্ন তাপ (ওই তাপ থেকে আর ঘর্ষণ কাজ ফেরত পাওয়া যায় না)।</li>
            <li>বিস্ফোরণ বা বন্দুক থেকে গুলি ছোঁড়ার সময় বারুদের দ্রুত বিস্ফোরণ।</li>
            <li>তড়িৎ প্রবাহের ফলে রোধে উৎপন্ন তাপীয় ক্রিয়া (<MathInline tex="H = I^2Rt" />)।</li>
            <li>জুল-থমসন প্রসারণ (গ্যাস প্রবাহ উল্টো করলে একই শৈত্য বা তাপ সৃষ্টি হয় না)।</li>
            <li>ভিন্ন তাপমাত্রার দুটি বস্তু স্পর্শে রাখলে উষ্ণ থেকে শীতল বস্তুতে তাপ সঞ্চালন।</li>
            <li>কোনো স্প্রিংকে খুব দ্রুত প্রসারিত করলে সৃষ্ট কম্পনে শক্তির অপচয়।</li>
            <li>ব্রহ্মপুত্র নদের পানি হিমালয় থেকে বঙ্গোপসাগরে নেমে পড়া (উল্টো পাহাড়ে ওঠে না)।</li>
            <li>ব্যাপন (Diffusion), পরিচলন (Conduction) ও বিকিরণ (Radiation)।</li>
          </ol>
        </div>
      </div>

      <ReversibleVsIrreversibleSim isDark={isDark} />

      <Callout type="tip" title='প্রত্যাবর্তী ও অপ্রত্যাবর্তী চেনার সহজ ট্রিক: "ভিডিও রিওয়াইন্ড টেস্ট"'>
        <p>
          যেকোনো ঘটনার ভিডিও করে <strong>উল্টো দিকে (Rewind) চালিয়ে</strong> দেখো:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>ধীর ঘর্ষণহীন পেন্ডুলাম বা স্থির তাপমাত্রায় বরফ-পানি বদল—উল্টো চালালেও স্বাভাবিক লাগে → <strong>প্রত্যাবর্তী</strong>।</li>
          <li>ভাঙা কাচের গ্লাস, গরম চা ঠাণ্ডা হওয়া, ব্রেক কষে গাড়ি থামা, বন্দুকের গুলি—উল্টো চালালেই অবাস্তব জাদু মনে হয় → <strong>অপ্রত্যাবর্তী</strong>।</li>
        </ul>
      </Callout>

      <Callout type="info" title="দুটি গুরুত্বপূর্ণ অনুধাবন প্রশ্ন">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>প্রকৃতিতে স্বাভাবিক নিয়মে সংঘটিত সকল তাপগতীয় প্রক্রিয়াই অপ্রত্যাবর্তী কেন?</strong> প্রাকৃতিক ঘটনাগুলো
            সর্বদা নির্দিষ্ট এক দিকে স্বতঃস্ফূর্তভাবে ঘটে (যেমন তাপ উচ্চ থেকে নিম্ন তাপমাত্রায় যাওয়া বা বস্তু ওপর থেকে
            নিচে পড়া) এবং প্রতি স্তরে ঘর্ষণ বা অপচয় ঘটে; এরা কখনোই নিজে থেকে উল্টো পথে আদি অবস্থায় ফেরে না।
          </li>
          <li>
            <strong>প্রত্যাবর্তী চক্রাকার প্রক্রিয়ায় এক চক্র শেষে কোনটি শূন্য নাও হতে পারে?</strong> এক পূর্ণ চক্রে সিস্টেম
            আবার আদি বিন্দুতে ফেরায় অবস্থা-নির্ভর রাশি <MathInline tex="\Delta U = 0, \Delta P = 0, \Delta T = 0, \Delta S = 0" />{' '}
            হয়। কিন্তু <strong>কৃতকাজ (<MathInline tex="W" />)</strong> পথ-নির্ভর (চক্রের ভেতরের আবদ্ধ ক্ষেত্রফল)—তাই{' '}
            <strong><MathInline tex="W" /> শূন্য নাও হতে পারে!</strong>
          </li>
        </ul>
      </Callout>

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">প্রত্যাবর্তী ও অপ্রত্যাবর্তী প্রক্রিয়ার ৭টি মূল পার্থক্য</h3>
      <div className="overflow-x-auto my-3 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>ক্রমিক</th>
              <th>প্রত্যাবর্তী প্রক্রিয়া</th>
              <th>অপ্রত্যাবর্তী প্রক্রিয়া</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>১</td><td>বিপরীতমুখী হয়ে প্রত্যাবর্তন করে এবং প্রতি স্তরে তাপ ও কাজের ফলাফল সমান ও বিপরীত হয়।</td><td>বিপরীতমুখী হয়ে প্রত্যাবর্তন করতে পারে না।</td></tr>
            <tr><td>২</td><td>কার্যনির্বাহক বস্তু প্রাথমিক অবস্থায় ফিরে আসে।</td><td>কার্যনির্বাহক বস্তু প্রাথমিক অবস্থায় ফিরে আসতে পারে না।</td></tr>
            <tr><td>৩</td><td>এটি অতি ধীর প্রক্রিয়া।</td><td>এটি একটি দ্রুত প্রক্রিয়া।</td></tr>
            <tr><td>৪</td><td>এটি স্বতঃস্ফূর্ত প্রক্রিয়া নয়।</td><td>সকল অপ্রত্যাবর্তী প্রক্রিয়াই স্বতঃস্ফূর্ত ও একমুখী।</td></tr>
            <tr><td>৫</td><td>সিস্টেমের তাপগতীয় সাম্যাবস্থা বজায় থাকে।</td><td>সিস্টেমের তাপগতীয় সাম্যাবস্থা বজায় থাকে না।</td></tr>
            <tr><td>৬</td><td>এ ক্রিয়া অপচয়মুক্ত (অবক্ষয়ী ফলাফল নেই)।</td><td>এ ক্রিয়া স্বয়ংক্রিয়ভাবে ঘটে ও অপচয়যুক্ত।</td></tr>
            <tr><td>৭</td><td>বাস্তবে সম্পূর্ণ প্রত্যাবর্তী প্রক্রিয়া পাওয়া সম্ভব নয়।</td><td>বাস্তবে অপ্রত্যাবর্তী প্রক্রিয়া সদা-সর্বদা সংঘটিত হয়।</td></tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 3 */}
      <Heading id="carnot-design">৩. কার্নো ইঞ্জিনের গঠন ও আসল ইঞ্জিনিয়ারিং রহস্য</Heading>

      <p>
        উনিশ শতকের শুরুতে কয়লাচালিত বাষ্পীয় ইঞ্জিনের দক্ষতা ছিল মাত্র ৫–১০%। তখন ফরাসি প্রকৌশলী{' '}
        <strong>নিকোলাস লিওনার্ড সাদি কার্নো (1796–1832)</strong> নিজেকে প্রশ্ন করলেন: <em>“ধরো আমার হাতে শূন্য-ঘর্ষণের ধাতু আছে, কোথাও তাপ লিক করে না—সেরা ইঞ্জিনিয়ার হলেও নির্দিষ্ট পরিমাণ তাপ থেকে প্রকৃতি আমাকে সর্বোচ্চ কতটুকু কাজ আদায়ের অনুমতি দেবে?”</em>{' '}
        এই প্রকৃতির <strong>সর্বোচ্চ স্পিড লিমিট</strong> মাপতেই তিনি কল্পনা করেন <strong>কার্নো ইঞ্জিন</strong>।
        তাপগতিবিদ্যার দ্বিতীয় সূত্রের ভিত্তি গড়ে তোলায় তাঁকে <strong>তাপগতিবিদ্যার জনক</strong>ও বলা হয়।
      </p>

      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong>কার্নো ইঞ্জিন:</strong> তাপশক্তিকে যান্ত্রিক শক্তিতে রূপান্তরের জন্য সাদি কার্নো সকল দোষ-ত্রুটি ও ঘর্ষণমুক্ত যে আদর্শ ইঞ্জিনের পরিকল্পনা করেন, তাকে কার্নো ইঞ্জিন বলে।
        </li>
        <li>
          <strong>কার্নো চক্র:</strong> যে বিশেষ চক্রে কোনো আদর্শ গ্যাস একটি নির্দিষ্ট চাপ, আয়তন ও তাপমাত্রা থেকে শুরু করে <strong>১টি সমোষ্ণ প্রসারণ</strong>, <strong>১টি রুদ্ধতাপীয় প্রসারণ</strong>, <strong>১টি সমোষ্ণ সংকোচন</strong> ও <strong>১টি রুদ্ধতাপীয় সংকোচনের</strong> পর পূর্বাবস্থায় ফিরে আসে, তাকে কার্নো চক্র বলে (মোট ২টি সমোষ্ণ + ২টি রুদ্ধতাপীয় ধাপ)।
        </li>
      </ul>

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">কার্নো ইঞ্জিনের ৪টি মূল অংশ</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-1">
          <div className="font-bold">১. চোঙ বা সিলিন্ডার (C)</div>
          <p className="text-[var(--muted)]">চারপাশের দেয়াল সম্পূর্ণ তাপ-অন্তরক, কিন্তু নিচের তলদেশ সম্পূর্ণ তাপ-সুপরিবাহী। ভেতরে সম্পূর্ণ অন্তরক ও ঘর্ষণহীন পিস্টন (P) এবং আদর্শ গ্যাস থাকে।</p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-1">
          <div className="font-bold">২. তাপ উৎস বা আধার (M)</div>
          <p className="text-[var(--muted)]">অতি উচ্চ তাপধারণ ক্ষমতাবিশিষ্ট উত্তপ্ত বস্তু, যার পরম তাপমাত্রা সর্বদা <MathInline tex="T_1" /> স্থির থাকে।</p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-1">
          <div className="font-bold">৩. তাপ গ্রাহক বা সিংক (N)</div>
          <p className="text-[var(--muted)]">অতি উচ্চ তাপধারণ ক্ষমতাবিশিষ্ট শীতল বস্তু, যার পরম তাপমাত্রা সর্বদা <MathInline tex="T_2" /> স্থির থাকে (<MathInline tex="T_2 \ll T_1" />)।</p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-1">
          <div className="font-bold">৪. তাপ অন্তরক আসন (S)</div>
          <p className="text-[var(--muted)]">সম্পূর্ণ তাপ-অন্তরক পাটাতন, যার ওপর সিলিন্ডার বসালে কোনো তাপ ভেতরে ঢুকতে বা বেরোতে পারে না (<MathInline tex="dQ = 0" />)।</p>
        </div>
      </div>

      <Callout type="info" title="কার্নো ইঞ্জিনকে কেন প্রত্যাগামী (Reversible) ইঞ্জিন বলা হয়?">
        <ol className="list-decimal pl-5 space-y-1">
          <li>পিস্টন ও সিলিন্ডারের মধ্যে <strong>কোনো ঘর্ষণ নেই</strong>।</li>
          <li>কার্যকরী পদার্থ (গ্যাস)-এর ওপর প্রযুক্ত প্রক্রিয়াগুলো <strong>অত্যন্ত ধীরে ধীরে</strong> (তাপগতীয় সাম্যাবস্থায়) সংঘটিত হয়।</li>
          <li>আদর্শ তাপ-অন্তরক, আদর্শ তাপ-পরিবাহী এবং অসীম তাপগ্রাহিতার উৎস ও গ্রাহক ব্যবহৃত হয় বলে সমোষ্ণ ধাপগুলো স্থির তাপমাত্রায় ঘটে।</li>
        </ol>
      </Callout>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">কার্নোর আসল ইঞ্জিনিয়ারিং রহস্য (কেন এমন অদ্ভুত নকশা?)</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>দেয়াল অন্তরক কিন্তু তলদেশ সুপরিবাহী কেন?</strong> এটি তাপের জন্য একটি <strong>ট্রাফিক দরজা (Switch)</strong>!
          চারপাশ দিয়ে তাপ লিক হয় না; আর নিচের সুপরিবাহী তলদেশ দিয়ে যখন ইচ্ছা উৎস/গ্রাহকের সাথে তাপ বিনিময় করা যায়, আবার
          অন্তরক আসন <MathInline tex="S" />-এ বসিয়ে দরজা পুরোপুরি বন্ধও করা যায়।
        </li>
        <li>
          <strong>কেন অন্তরক আসন <MathInline tex="S" /> ও ২টি রুদ্ধতাপীয় ধাপ ঢোকালেন?</strong> ধাপ ১ শেষে গ্যাস তখনও{' '}
          <MathInline tex="600\text{ K}" /> গরম। একে সরাসরি <MathInline tex="300\text{ K}" /> গ্রাহকে বসালে কাজ না করেই
          তাপ ঝড়ের বেগে ঝরে পড়বে (<strong>তাপীয় শক</strong>—জলপ্রপাত টারবাইন না ঘুরিয়ে পড়ার মতো অপ্রত্যাবর্তী অপচয়!)।
          তাই কার্নো আগে সিলিন্ডারকে অন্তরক আসন <MathInline tex="S" />-এ বসিয়ে প্রসারণ কাজ (<MathInline tex="W_2" />)
          করতে করতে গ্যাসকে <strong>নিজে নিজেই <MathInline tex="600\text{ K} \to 300\text{ K}" /></strong> নামিয়ে আনেন,
          তারপর সমান তাপমাত্রার গ্রাহকে বসান! ঠিক একইভাবে ধাপ ৪-এও রুদ্ধতাপীয় সংকোচন করে{' '}
          <MathInline tex="300\text{ K} \to 600\text{ K}" /> তুলে নিয়ে তারপর উৎস <MathInline tex="M" />-এ বসান।
        </li>
        <li>
          <strong>কার্নো ইঞ্জিনের দারুণ প্যারাডক্স:</strong> কার্নো ইঞ্জিনের <strong>কর্মদক্ষতা সর্বোচ্চ (<MathInline tex="\eta_{\max}" />)</strong>,
          কিন্তু প্রতি ধাপ অসীম ধীরে চলায় ১ চক্র শেষ হতে অনন্তকাল লাগে—তাই এর <strong>ক্ষমতা (প্রতি সেকেন্ডে কাজ) শূন্য!</strong>{' '}
          বাস্তব ইঞ্জিনে দ্রুত শক্তি পেতে গিয়ে আমরা কিছুটা দক্ষতা ছেড়ে দিই।
        </li>
      </ul>

      <CarnotEngineeringWhySim isDark={isDark} />

      {/* SECTION 4 */}
      <Heading id="carnot-cycle-proof">৪. কার্নো চক্রের ৪ ধাপের ক্যালকুলাস প্রমাণ ও পেট্রোল ইঞ্জিন</Heading>

      <CarnotCycleEngineSim isDark={isDark} />

      <p>
        ধরি, সিলিন্ডারে <MathInline tex="1\text{ mol}" /> আদর্শ গ্যাস আছে এবং শুরুর অবস্থা{' '}
        <MathInline tex="A(P_1, V_1, T_1)" />। চারটি শীর্ষবিন্দু <MathInline tex="A, B, C, D" />-তে চাপ ও আয়তন যথাক্রমে{' '}
        <MathInline tex="(P_1,V_1), (P_2,V_2), (P_3,V_3), (P_4,V_4)" />।
      </p>

      <div className="space-y-4 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <div className="font-bold">ধাপ ১: সমোষ্ণ প্রসারণ (<MathInline tex="A \to B" />) — সিলিন্ডার উৎস <MathInline tex="M" />-এ</div>
          <p className="text-sm text-[var(--muted)]">
            সিলিন্ডারকে <MathInline tex="T_1" /> তাপমাত্রার উৎস <MathInline tex="M" />-এ বসিয়ে পিস্টন ধীরে ওপরে তোলা হয়।
            গ্যাস <MathInline tex="Q_1" /> তাপ শোষণ করে স্থির <MathInline tex="T_1" /> তাপমাত্রায়{' '}
            <MathInline tex="V_1 \to V_2" /> প্রসারিত হয় (<MathInline tex="\Delta U = 0 \implies Q_1 = W_1" />):
          </p>
          <MathBlock tex="Q_1 = W_1 = \int_{V_1}^{V_2} P\,dV = \int_{V_1}^{V_2} \frac{RT_1}{V}\,dV = RT_1\Big[\ln V\Big]_{V_1}^{V_2} = RT_1\ln\left(\frac{V_2}{V_1}\right)" />
          <p className="text-xs text-[var(--muted)]">এটি <MathInline tex="ABB_1A_1" /> অংশের ক্ষেত্রফল (ধনাত্মক কাজ)।</p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <div className="font-bold">ধাপ ২: রুদ্ধতাপীয় প্রসারণ (<MathInline tex="B \to C" />) — সিলিন্ডার অন্তরক আসন <MathInline tex="S" />-এ</div>
          <p className="text-sm text-[var(--muted)]">
            সিলিন্ডারকে অন্তরক আসন <MathInline tex="S" />-এ বসিয়ে (<MathInline tex="dQ = 0" />) আরও প্রসারিত করলে আয়তন{' '}
            <MathInline tex="V_2 \to V_3" /> বাড়ে এবং তাপমাত্রা কমে <MathInline tex="T_1 \to T_2" /> হয় (<MathInline tex="PV^\gamma = K" />):
          </p>
          <MathBlock tex="W_2 = \int_{V_2}^{V_3} KV^{-\gamma}\,dV = \frac{1}{1-\gamma}\Big(KV_3^{1-\gamma} - KV_2^{1-\gamma}\Big) = \frac{P_3 V_3 - P_2 V_2}{1-\gamma} = \frac{R(T_2 - T_1)}{1-\gamma} = \frac{R}{\gamma - 1}(T_1 - T_2)" />
          <p className="text-xs text-[var(--muted)]">এটি <MathInline tex="BCC_1B_1" /> অংশের ক্ষেত্রফল (ধনাত্মক কাজ)।</p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <div className="font-bold">ধাপ ৩: সমোষ্ণ সংকোচন (<MathInline tex="C \to D" />) — সিলিন্ডার গ্রাহক <MathInline tex="N" />-এ (এ ধাপে তাপ বর্জন হয়!)</div>
          <p className="text-sm text-[var(--muted)]">
            সিলিন্ডারকে <MathInline tex="T_2" /> তাপমাত্রার গ্রাহক <MathInline tex="N" />-এ বসিয়ে ধীরে সংকুচিত করলে আয়তন{' '}
            <MathInline tex="V_3 \to V_4" /> কমে এবং বাড়তি <MathInline tex="Q_2" /> তাপ গ্রাহকে বর্জিত হয়ে তাপমাত্রা{' '}
            <MathInline tex="T_2" /> স্থির থাকে:
          </p>
          <MathBlock tex="W_3 = \int_{V_3}^{V_4} \frac{RT_2}{V}\,dV = RT_2\ln\left(\frac{V_4}{V_3}\right) = -RT_2\ln\left(\frac{V_3}{V_4}\right) \implies Q_2 = |W_3| = RT_2\ln\left(\frac{V_3}{V_4}\right)" />
          <p className="text-xs text-[var(--muted)]">ঋণাত্মক চিহ্ন বোঝায় গ্যাসের ওপর বাইরে থেকে কাজ হয়েছে (<MathInline tex="CC_1D_1D" /> অংশের ক্ষেত্রফল)।</p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <div className="font-bold">ধাপ ৪: রুদ্ধতাপীয় সংকোচন (<MathInline tex="D \to A" />) — সিলিন্ডার আবার অন্তরক আসন <MathInline tex="S" />-এ</div>
          <p className="text-sm text-[var(--muted)]">
            অন্তরক আসন <MathInline tex="S" />-এ বসিয়ে (<MathInline tex="dQ = 0" />) আরও চাপ দিয়ে সংকুচিত করলে তাপমাত্রা
            বেড়ে <MathInline tex="T_2 \to T_1" /> হয়ে গ্যাস আবার শুরুর বিন্দু <MathInline tex="A(P_1,V_1,T_1)" />-এ ফেরে:
          </p>
          <MathBlock tex="W_4 = \int_{V_4}^{V_1} KV^{-\gamma}\,dV = \frac{P_1 V_1 - P_4 V_4}{1-\gamma} = \frac{R(T_1 - T_2)}{1-\gamma} = -\frac{R}{\gamma - 1}(T_1 - T_2)" />
          <p className="text-xs text-[var(--muted)]">ঋণাত্মক চিহ্ন বোঝায় গ্যাসের ওপর বাইরে থেকে কাজ হয়েছে (<MathInline tex="DD_1A_1A" /> অংশের ক্ষেত্রফল)।</p>
        </div>
      </div>

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">পূর্ণ চক্রে মোট কৃতকাজ ও <MathInline tex="\frac{Q_2}{Q_1} = \frac{T_2}{T_1}" /> প্রমাণ</h3>
      <p>
        লক্ষ্য করো, রুদ্ধতাপীয় ধাপ ২ ও ৪-এর কাজ হুবহু সমান ও বিপরীত: <MathInline tex="W_2 + W_4 = 0" />! তাই পূর্ণ চক্রে
        গ্যাস কর্তৃক মোট (নিট) কৃতকাজ:
      </p>
      <MathBlock tex="W = W_1 + W_2 + W_3 + W_4 = W_1 - |W_3| = Q_1 - Q_2 = RT_1\ln\left(\frac{V_2}{V_1}\right) - RT_2\ln\left(\frac{V_3}{V_4}\right) = ABCD\text{ আবদ্ধ ক্ষেত্রফল}" />
      <p className="text-sm text-[var(--muted)]">
        <strong>মনে রাখো:</strong> <MathInline tex="W_2 + W_4 = 0" /> হলেও রুদ্ধতাপীয় ধাপ দুটি বেকার নয়—ওরা হলো{' '}
        <strong>তাপীয় লিফট</strong>, যেগুলো কোনো তাপীয় শক ছাড়াই নিরাপদে গ্যাসকে <MathInline tex="T_1 \leftrightarrow T_2" />{' '}
        তলায় আনা-নেওয়া করে! পূর্ণ চক্রে <MathInline tex="\Delta U = 0" /> এবং <MathInline tex="\Delta S = 0" />।
      </p>

      <p className="mt-3">
        এখন রুদ্ধতাপীয় <MathInline tex="BC" /> (<MathInline tex="T_1 V_2^{\gamma-1} = T_2 V_3^{\gamma-1}" />) এবং{' '}
        <MathInline tex="DA" /> (<MathInline tex="T_1 V_1^{\gamma-1} = T_2 V_4^{\gamma-1}" />) সমীকরণ দুটি ভাগ করে পাই:
      </p>
      <MathBlock tex="\frac{T_1 V_2^{\gamma-1}}{T_1 V_1^{\gamma-1}} = \frac{T_2 V_3^{\gamma-1}}{T_2 V_4^{\gamma-1}} \implies \left(\frac{V_2}{V_1}\right)^{\gamma-1} = \left(\frac{V_3}{V_4}\right)^{\gamma-1} \implies \mathbf{\frac{V_2}{V_1} = \frac{V_3}{V_4}}" />
      <MathBlock tex="\therefore \quad \frac{Q_2}{Q_1} = \frac{RT_2\ln(V_3/V_4)}{RT_1\ln(V_2/V_1)} = \mathbf{\frac{T_2}{T_1}}" />

      <h3 className="text-base sm:text-lg font-bold mt-6 mb-2">বাস্তব তাপ ইঞ্জিন: পেট্রোল ইঞ্জিনের ৪টি ঘাত (Four-Stroke Engine)</h3>
      <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong>ক. গ্রহণ ঘাত (Intake):</strong> জ্বালানি ভালভ খোলে, পিস্টন নিচে নামে এবং পেট্রোল-বায়ুর মিশ্রণ সিলিন্ডারে ঢোকে।</li>
        <li><strong>খ. সংকোচন ঘাত (Compression):</strong> উভয় ভালভ বন্ধ থাকে; পিস্টন ওপরে উঠে মিশ্রণকে রুদ্ধতাপীয়ভাবে সংকুচিত ও উত্তপ্ত করে।</li>
        <li><strong>গ. কার্যকর ঘাত (Power Stroke):</strong> স্পার্ক প্লাগে স্ফুলিঙ্গ ঘটে → বিস্ফোরণ → প্রচণ্ড চাপের বল (<MathInline tex="F = PA" />) পিস্টনকে নিচে ধাক্কা দিয়ে আসল যান্ত্রিক কাজ দেয়।</li>
        <li><strong>ঘ. নিঃসরণ ঘাত (Exhaust):</strong> নিঃসরণ ভালভ খোলে এবং পিস্টন ওপরে উঠে পোড়া ধোঁয়া বাইরে বের করে দেয়।</li>
      </ol>

      <PetrolFourStrokeSim isDark={isDark} />

      {/* SECTION 5 */}
      <Heading id="heat-engine-efficiency">৫. তাপীয় ইঞ্জিনের কর্মদক্ষতা (<MathInline tex="\eta" />) ও গুরুত্বপূর্ণ বিশ্লেষণ</Heading>

      <p>
        যে যন্ত্রের সাহায্যে তাপশক্তিকে অবিরাম যান্ত্রিক শক্তিতে রূপান্তর করা যায় তাকে <strong>তাপীয় ইঞ্জিন</strong> বলে
        (যেমন: বাষ্পীয়, পেট্রোল ও ডিজেল ইঞ্জিন; বাষ্পীয় ইঞ্জিনের তুলনায় পেট্রোল ইঞ্জিনের দক্ষতা বেশি)। ইঞ্জিন উৎস হতে{' '}
        <MathInline tex="Q_1" /> তাপ নিয়ে <MathInline tex="W = Q_1 - Q_2" /> কাজ করে এবং গ্রাহকে <MathInline tex="Q_2" />{' '}
        তাপ বর্জন করে।
      </p>

      <p>
        <strong>কর্মদক্ষতা (<MathInline tex="\eta" />):</strong> একটি চক্রে কাজে রূপান্তরিত তাপ (<MathInline tex="W" />)
        এবং উৎস হতে শোষিত তাপ (<MathInline tex="Q_1" />)-এর অনুপাতকে ইঞ্জিনের কর্মদক্ষতা বলে:
      </p>
      <MathBlock tex="\eta = \frac{W}{Q_1} = \frac{Q_1 - Q_2}{Q_1} = 1 - \frac{Q_2}{Q_1} \qquad \xrightarrow{\text{কার্নো ইঞ্জিনে } \frac{Q_2}{Q_1} = \frac{T_2}{T_1}} \qquad \eta = \left(1 - \frac{T_2}{T_1}\right) \times 100\% = \left(\frac{T_1 - T_2}{T_1}\right) \times 100\%" />

      <HeatEngineEfficiencySim isDark={isDark} />

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">দক্ষতার সূত্র থেকে ৫টি গুরুত্বপূর্ণ সিদ্ধান্ত ও গভীর অনুধাবন</h3>
      <ol className="list-decimal pl-5 space-y-2.5 text-sm sm:text-base">
        <li>
          <strong>কার্যনির্বাহক পদার্থের ওপর নির্ভর করে না কেন?</strong> ধরো হিলিয়াম দিয়ে <MathInline tex="60\%" /> আর
          অক্সিজেন দিয়ে <MathInline tex="40\%" /> দক্ষ দুটি প্রত্যাবর্তী ইঞ্জিন বানানো গেল (একই <MathInline tex="T_1, T_2" />-এ)।
          তাহলে হিলিয়ামের কাজ দিয়ে অক্সিজেন ইঞ্জিনকে উল্টো দিকে (ফ্রিজের মতো) চালিয়ে বর্জিত তাপ আবার উৎসে ফেরত পাঠানো
          যাবে এবং বাড়তি কাজ বিনা জ্বালানিতে পকেটে থাকবে—যা দ্বিতীয় সূত্রকে ভেঙে দেয়! তাই যে গ্যাসই নাও না কেন, সর্বোচ্চ
          দক্ষতা সবার জন্য হুবহু এক: <MathInline tex="\eta = 1 - \frac{T_2}{T_1}" />।
        </li>
        <li>
          <strong>দক্ষতা কখনোই <MathInline tex="100\%" /> হতে পারে না কেন?</strong> <MathInline tex="\eta = 100\%" />{' '}
          হতে হলে হয় গ্রাহক <MathInline tex="T_2 = 0\text{ K}" /> (পরমশূন্য) হতে হবে, নতুবা উৎস <MathInline tex="T_1 = \infty" />{' '}
          হতে হবে—যার কোনোটিই বাস্তবে সম্ভব নয়। তাই সর্বদা <MathInline tex="T_1 > (T_1 - T_2)" /> এবং <MathInline tex="\eta < 100\%" />।
        </li>
        <li>
          <strong>তাপমাত্রার পার্থক্য কমলে দক্ষতা কমে কেন?</strong> স্থির <MathInline tex="T_1" />-এর জন্য{' '}
          <MathInline tex="\eta = \frac{T_1 - T_2}{T_1} \propto (T_1 - T_2)" />। ব্যবধান যত কমবে দক্ষতা তত কমবে, আর
          ব্যবধান যত বাড়বে দক্ষতা তত বাড়বে।
        </li>
        <li>
          <strong>উৎস <MathInline tex="\Delta T" /> বাড়ানো বনাম গ্রাহক <MathInline tex="\Delta T" /> কমানো—কোনটি বেশি কার্যকর?</strong>{' '}
          উৎস বাড়ালে <MathInline tex="\eta_1 = \frac{(T_1 - T_2) + \Delta T}{T_1 + \Delta T}" />, আর গ্রাহক কমালে{' '}
          <MathInline tex="\eta_2 = \frac{(T_1 - T_2) + \Delta T}{T_1}" />। লব সমান হলেও দ্বিতীয়টির <strong>হর ছোট</strong>{' '}
          বলে <MathInline tex="\eta_2 > \eta_1" />! যেমন <MathInline tex="600\text{ K} \to 300\text{ K}" />-এ উৎস{' '}
          <MathInline tex="+100\text{ K}" /> করলে <MathInline tex="57.1\%" />, কিন্তু গ্রাহক <MathInline tex="-100\text{ K}" />{' '}
          করলে <MathInline tex="66.7\%" /> হয়! <em>(তবে বাস্তব বিদ্যুৎকেন্দ্রে পৃথিবীর বায়ুমণ্ডল ফিক্সড থাকায় ইঞ্জিনিয়াররা বাধ্য হয়েই উৎস <MathInline tex="T_1" /> বাড়ানোর চেষ্টা করেন।)</em>
        </li>
        <li>
          <strong>সর্বোচ্চ সীমা:</strong> নির্দিষ্ট দুটি তাপমাত্রার মধ্যে সকল প্রত্যাবর্তী ইঞ্জিনের দক্ষতা সমান এবং কোনো
          বাস্তব ইঞ্জিনের দক্ষতা এর চেয়ে বেশি হতে পারে না।
        </li>
      </ol>

      {/* SECTION 6 */}
      <Heading id="refrigerator-cop">৬. রেফ্রিজারেটর, ৪টি অংশ ও কার্যকৃত সহগ (<MathInline tex="K" /> / COP)</Heading>

      <p>
        <strong>রেফ্রিজারেটর</strong> তাপীয় ইঞ্জিনের ঠিক বিপরীত নীতিতে চলে। বাইরে থেকে কম্প্রেসারের মাধ্যমে{' '}
        <MathInline tex="W" /> কাজ করে শীতল প্রকোষ্ঠ (<MathInline tex="T_2" />) থেকে <MathInline tex="Q_2" /> তাপ টেনে
        বের করে উষ্ণ পরিবেশে (<MathInline tex="T_1" />) <MathInline tex="Q_1" /> তাপ হিসেবে বর্জন করে। নিম্ন তাপমাত্রা
        থেকে উচ্চ তাপমাত্রায় তাপ পাঠানোর এই প্রক্রিয়াকে <strong>হিমায়ন (Refrigeration)</strong> বলে।
      </p>

      <p>
        ক্লুসিয়াসের দ্বিতীয় সূত্রানুসারে কাজ ছাড়া এ প্রবাহ অসম্ভব, এবং পূর্ণ চক্রে (<MathInline tex="\Delta U = 0" />):
      </p>
      <MathBlock tex="Q_1 = Q_2 + W \implies W = Q_1 - Q_2" />

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">রেফ্রিজারেটরের ৪টি প্রধান অংশ ও কার্যপ্রণালি</h3>
      <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong>ইভাপোরেটর / রেফ্রিজারেন্ট রাখার স্থান:</strong> শীতল প্রকোষ্ঠে তরল রেফ্রিজারেন্ট (যেমন—ফ্রেয়ন) খাবার থেকে <MathInline tex="Q_2" /> তাপ শোষণ করে বাষ্পীভূত হয়, ফলে খাবার ঠাণ্ডা হয়।</li>
        <li><strong>কম্প্রেসার (Compressor):</strong> বাষ্পকে বিদ্যুৎ শক্তি (<MathInline tex="W" />) দিয়ে প্রচণ্ড চাপে সংকুচিত ও উত্তপ্ত করে।</li>
        <li><strong>কনডেনসার (Condenser):</strong> পেছনের কুণ্ডলীতে উত্তপ্ত বাষ্প বাইরের ঘরে <MathInline tex="Q_1" /> তাপ বর্জন করে ঘনীভূত হয়ে তরলে পরিণত হয়।</li>
        <li><strong>প্রসারক ভালভ (Expansion Valve):</strong> উচ্চ-চাপের তরল হঠাৎ নিম্ন-চাপে রুদ্ধতাপীয়ভাবে প্রসারিত হয়ে প্রচণ্ড ঠাণ্ডা হয়ে আবার ইভাপোরেটরে ফিরে যায়।</li>
      </ol>

      <RefrigeratorCopSim isDark={isDark} />

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">কার্যকৃত সহগ বা কার্যসম্পাদন গুণাঙ্ক (<MathInline tex="K" /> বা COP)</h3>
      <p>
        শীতল প্রকোষ্ঠ হতে অপসারিত তাপ (<MathInline tex="Q_2" />) এবং কম্প্রেসার কর্তৃক সম্পাদিত কাজ (<MathInline tex="W" />)-এর
        অনুপাতকে রেফ্রিজারেটরের <strong>কার্যকৃত সহগ (<MathInline tex="K" />)</strong> বলে:
      </p>
      <MathBlock tex="K = \frac{\text{অপসারিত তাপ}}{\text{সম্পাদিত কাজ}} = \frac{Q_2}{W} = \frac{Q_2}{Q_1 - Q_2} = \frac{T_2}{T_1 - T_2} \quad (\text{আদর্শ রেফ্রিজারেটরে})" />

      <Callout type="analogy" title="COP (K) কেন ১০০%-এর বেশি (৫০০% বা ১০০০%) হয়? এতে কি শক্তির নিত্যতা সূত্র ভাঙে?">
        <p>
          <strong>না, একদমই ভাঙে না!</strong> ফ্রিজ বিদ্যুৎ খরচ করে তাপ <em>সৃষ্টি</em> করছে না—সে শুধু <strong>পাম্পের</strong>{' '}
          মতো কাজ করে ফ্রিজের ভেতরে আগে থেকেই থাকা তাপ (<MathInline tex="Q_2" />) বাইরে ঠেলে দিচ্ছে। মাত্র{' '}
          <MathInline tex="100\text{ J}" /> বিদ্যুৎ দিয়ে আগে থেকে থাকা <MathInline tex="500\text{ J}" /> তাপ সরালে{' '}
          <MathInline tex="K = \frac{500}{100} = 5" /> (বা <MathInline tex="500\%" />), আর ঘরে বর্জিত হয়{' '}
          <MathInline tex="Q_1 = 500 + 100 = 600\text{ J}" />!
        </p>
        <p>
          <strong>মজার পরিণতি:</strong> যেহেতু ঘরে বর্জিত তাপ <MathInline tex="Q_1 = Q_2 + W > Q_2" />, তাই বন্ধ ঘরের
          ভেতর ফ্রিজের দরজা খুলে রাখলে ঘর ঠাণ্ডা না হয়ে উল্টো <strong>আরও গরম হয়ে যাবে</strong>!
        </p>
      </Callout>

      <FridgeCopPumpSim />

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">তাপীয় ইঞ্জিন বনাম রেফ্রিজারেটর (এবং <MathInline tex="\eta" /> ও <MathInline tex="K" />-এর সম্পর্ক)</h3>
      <div className="overflow-x-auto my-3 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>বিষয়</th>
              <th>তাপীয় ইঞ্জিন</th>
              <th>রেফ্রিজারেটর</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="font-semibold">তাপ প্রবাহের দিক</td><td>উচ্চ (<MathInline tex="T_1" />) → নিম্ন (<MathInline tex="T_2" />)</td><td>নিম্ন (<MathInline tex="T_2" />) → উচ্চ (<MathInline tex="T_1" />)</td></tr>
            <tr><td className="font-semibold">কাজের ধরন</td><td>সিস্টেম <strong>নিজে কাজ করে</strong></td><td>সিস্টেমের <strong>ওপর কাজ করতে হয়</strong></td></tr>
            <tr><td className="font-semibold">মূল সূত্র</td><td><MathInline tex="\eta = \frac{W}{Q_1} = 1 - \frac{T_2}{T_1}" /></td><td><MathInline tex="K = \frac{Q_2}{W} = \frac{T_2}{T_1 - T_2}" /></td></tr>
            <tr><td className="font-semibold">মানের সীমা</td><td>সর্বদা <strong><MathInline tex="< 1" /> (<MathInline tex="< 100\%" />)</strong></td><td>সাধারণত <strong><MathInline tex="> 1" /> (<MathInline tex="> 100\%" />)</strong></td></tr>
          </tbody>
        </table>
      </div>
      <MathBlock tex="\text{একই } T_1, T_2\text{-এ } \eta \text{ ও } K\text{-এর সরাসরি সম্পর্ক:} \qquad K = \frac{1 - \eta}{\eta} = \frac{1}{\eta} - 1" />

      {/* SECTION 7 */}
      <Heading id="worked-examples">৭. সূত্রাবলি, গাণিতিক উদাহরণ ও কুইজ</Heading>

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
              <td className="font-semibold">দ্বিতীয় সূত্র ও সমন্বিত রূপ</td>
              <td><MathInline tex="dQ = T\,dS; \qquad T\,dS = dU + P\,dV" /></td>
            </tr>
            <tr>
              <td className="font-semibold">কার্নো চক্রের ৪ ধাপ ও অনুপাত</td>
              <td><MathInline tex="W = Q_1 - Q_2; \quad W_2 + W_4 = 0; \quad \frac{V_2}{V_1} = \frac{V_3}{V_4}; \quad \frac{Q_2}{Q_1} = \frac{T_2}{T_1}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">তাপীয় ইঞ্জিনের দক্ষতা</td>
              <td><MathInline tex="\eta = \frac{W}{Q_1} = \left(1 - \frac{Q_2}{Q_1}\right)\times 100\% = \left(1 - \frac{T_2}{T_1}\right)\times 100\%" /></td>
            </tr>
            <tr>
              <td className="font-semibold">রেফ্রিজারেটর ও COP</td>
              <td><MathInline tex="Q_1 = Q_2 + W; \quad K = \frac{Q_2}{W} = \frac{Q_2}{Q_1 - Q_2} = \frac{T_2}{T_1 - T_2} = \frac{1-\eta}{\eta}" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="space-y-4 my-4 text-sm sm:text-base">
        {/* Ex 1 */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <div className="font-bold">উদাহরণ ১ (দক্ষতা বাড়াতে উৎসের তাপমাত্রা বৃদ্ধি)</div>
          <p className="text-[var(--muted)]">
            একটি কার্নো ইঞ্জিনের তাপগ্রাহক <MathInline tex="27^\circ\text{C}" /> তাপমাত্রায় থাকলে এর কর্মদক্ষতা{' '}
            <MathInline tex="50\%" /> হয়। একে <MathInline tex="60\%" /> দক্ষ করতে হলে উৎসের তাপমাত্রা কত বাড়াতে হবে?
          </p>
          <Ex1Diagram />
          <MathBlock tex="T_2 = 27 + 273 = 300\text{ K}; \quad 0.5 = 1 - \frac{300}{T_1} \implies T_1 = \frac{300}{0.5} = 600\text{ K}" />
          <MathBlock tex="0.6 = 1 - \frac{300}{T_1'} \implies T_1' = \frac{300}{0.4} = 750\text{ K} \implies \Delta T_1 = 750 - 600 = \mathbf{150\text{ K}}" />
        </div>

        {/* Ex 2 */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <div className="font-bold">উদাহরণ ২ (গ্রাহক ৬২°C কমালে দক্ষতা দ্বিগুণ)</div>
          <p className="text-[var(--muted)]">
            একটি প্রত্যাবর্তী ইঞ্জিন গৃহীত তাপের <MathInline tex="\frac{1}{6}" /> অংশ কাজে রূপান্তর করে। উৎসের তাপমাত্রা
            স্থির রেখে গ্রাহকের তাপমাত্রা <MathInline tex="62^\circ\text{C}" /> কমালে দক্ষতা দ্বিগুণ হয়। উৎস ও গ্রাহকের
            তাপমাত্রা কত?
          </p>
          <Ex2Diagram />
          <MathBlock tex="\frac{1}{6} = 1 - \frac{T_2}{T_1} \implies \frac{T_2}{T_1} = \frac{5}{6}; \qquad \frac{2}{6} = 1 - \frac{T_2 - 62}{T_1} = \frac{1}{6} + \frac{62}{T_1}" />
          <MathBlock tex="\frac{62}{T_1} = \frac{1}{3} - \frac{1}{6} = \frac{1}{6} \implies T_1 = \mathbf{372\text{ K}}\;(99^\circ\text{C}), \quad T_2 = \frac{5}{6}\times 372 = \mathbf{310\text{ K}}\;(37^\circ\text{C})" />
        </div>

        {/* Ex 3 */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <div className="font-bold">উদাহরণ ৩ (আদর্শ গ্যাসের অবস্থা থেকে কার্নো ইঞ্জিনের দক্ষতা)</div>
          <p className="text-[var(--muted)]">
            একটি কার্নো ইঞ্জিনের তাপ উৎসে <MathInline tex="4\text{ atm}" /> চাপে <MathInline tex="200\text{ L}" />{' '}
            আয়তনের <MathInline tex="100\text{ mol}" /> গ্যাস এবং তাপ গ্রাহকে <MathInline tex="2\text{ atm}" /> চাপে{' '}
            <MathInline tex="200\text{ L}" /> আয়তনের <MathInline tex="200\text{ mol}" /> গ্যাস রক্ষিত আছে। ইঞ্জিনটির
            দক্ষতা কত?
          </p>
          <Ex3Diagram />
          <MathBlock tex="\frac{T_2}{T_1} = \frac{P_2 V_2 / (n_2 R)}{P_1 V_1 / (n_1 R)} = \frac{2}{4} \times \frac{200}{200} \times \frac{100}{200} = \frac{1}{4} \implies \eta = \left(1 - \frac{1}{4}\right)\times 100\% = \mathbf{75\%}" />
        </div>

        {/* Ex 4 */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <div className="font-bold">উদাহরণ ৪ (বর্জিত তাপ দিয়ে দ্বিতীয় সিস্টেম চালানো)</div>
          <p className="text-[var(--muted)]">
            একটি তাপীয় ইঞ্জিনে গৃহীত তাপ <MathInline tex="4000\text{ J}" />। ইঞ্জিনটি যে তাপ বর্জন করে, তা দ্বারা অপর
            একটি সিস্টেম <MathInline tex="1500\text{ J}" /> কাজ করে এবং এর তাপমাত্রা <MathInline tex="48.11\text{ K}" />{' '}
            বৃদ্ধি পায়। দ্বিতীয় সিস্টেমটিতে <MathInline tex="1\text{ mol}" /> গ্যাস আছে যার <MathInline tex="f = 5" />।
            ইঞ্জিনটির দক্ষতা কত?
          </p>
          <Ex4Diagram />
          <MathBlock tex="Q_2 = W' + \frac{f}{2}nR\Delta T = 1500 + \frac{5}{2} \times 1 \times 8.314 \times 48.11 = 1500 + 1000 = 2500\text{ J}" />
          <MathBlock tex="\eta = \left(1 - \frac{2500}{4000}\right) \times 100\% = \mathbf{37.5\%}" />
        </div>

        {/* Ex 5 */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <div className="font-bold">উদাহরণ ৫ (পাওয়ার প্ল্যান্ট থেকে পরিবেশে বর্জিত তাপ)</div>
          <p className="text-[var(--muted)]">
            একটি দেশ প্রতিদিন <MathInline tex="5.0 \times 10^{16}\text{ J}" /> বৈদ্যুতিক শক্তি উৎপন্ন করে। পাওয়ার
            প্ল্যান্টের গড় দক্ষতা <MathInline tex="30\%" /> হলে প্রতিদিন পরিবেশে কত তাপ নিঃসরিত হয়?
          </p>
          <Ex5Diagram />
          <MathBlock tex="Q_1 = \frac{W}{\eta} = \frac{5.0 \times 10^{16}}{0.30} = 1.667 \times 10^{17}\text{ J} \implies Q_2 = 0.70 \times Q_1 = \mathbf{1.167 \times 10^{17}\text{ J}}" />
        </div>

        {/* Ex 6 */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <div className="font-bold">উদাহরণ ৬ (রেফ্রিজারেটরে ০°C পানি জমে বরফ তৈরি)</div>
          <p className="text-[var(--muted)]">
            একটি আদর্শ রেফ্রিজারেটরে <MathInline tex="0^\circ\text{C}" />-এর <MathInline tex="1\text{ kg}" /> পানিকে{' '}
            <MathInline tex="0^\circ\text{C}" />-এর বরফে পরিণত করতে কক্ষে (<MathInline tex="27^\circ\text{C}" />) কত
            তাপ বর্জিত হবে, কত কাজ লাগবে এবং কার্যকৃত সহগ কত? [<MathInline tex="l_f = 336000\text{ J kg}^{-1}" />]
          </p>
          <Ex6Diagram />
          <MathBlock tex="Q_2 = ml_f = 336000\text{ J}, \quad Q_1 = Q_2\frac{T_1}{T_2} = 336000\times\frac{300}{273} = \mathbf{369230.77\text{ J}}" />
          <MathBlock tex="W = Q_1 - Q_2 = \mathbf{33230.77\text{ J}}, \qquad K = \frac{Q_2}{W} = \frac{336000}{33230.77} = \mathbf{10.11}" />
        </div>

        {/* Ex 7 */}
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <div className="font-bold">উদাহরণ ৭ (মোটরের ক্ষমতা থেকে রেফ্রিজারেটরের নিষ্কাশিত তাপ)</div>
          <p className="text-[var(--muted)]">
            একটি আদর্শ রেফ্রিজারেটরের মোটরের ক্ষমতা <MathInline tex="200\text{ W}" />। ফ্রিজিং কক্ষের তাপমাত্রা{' '}
            <MathInline tex="-3^\circ\text{C}" /> এবং বাইরের বায়ু <MathInline tex="27^\circ\text{C}" /> হলে{' '}
            <MathInline tex="10\text{ min}" />-এ সর্বোচ্চ কত তাপ নিষ্কাশিত হবে?
          </p>
          <Ex7Diagram />
          <MathBlock tex="W = Pt = 200 \times 600 = 1.2 \times 10^5\text{ J}, \qquad K = \frac{T_2}{T_1 - T_2} = \frac{270}{300 - 270} = 9" />
          <MathBlock tex="Q_2 = K \times W = 9 \times 1.2 \times 10^5 = \mathbf{1.08 \times 10^6\text{ J}}" />
        </div>
      </div>

      <QuizSection questions={LECTURE_04_QUIZ} title="নিজেকে যাচাই করুন" />
    </article>
  );
}
