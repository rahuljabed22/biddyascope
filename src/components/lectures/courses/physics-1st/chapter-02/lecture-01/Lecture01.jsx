"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import ScalarVsVectorSim from './animations/ScalarVsVectorSim.jsx';
import VectorAnatomySim from './animations/VectorAnatomySim.jsx';
import TorqueWrenchSim from './animations/TorqueWrenchSim.jsx';
import CentripetalForceSim from './animations/CentripetalForceSim.jsx';
import UnitAndRectVectorSim from './animations/UnitAndRectVectorSim.jsx';
import PositionDisplacementSim from './animations/PositionDisplacementSim.jsx';
import VectorRelationshipsSim from './animations/VectorRelationshipsSim.jsx';
import AxialVsPolarSim from './animations/AxialVsPolarSim.jsx';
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
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ১</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          ভেক্টরের মৌলিক ধারণা, প্রকাশ ও ১৯ ধরনের বিশেষ ভেক্টর
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="physical-quantities">১. ভৌত রাশি ও স্কেলার বনাম ভেক্টর</Heading>

      <p>
        ভৌত জগতে যা কিছু পরিমাপ করা যায়, তাকেই <strong>ভৌত রাশি</strong> বলে। নির্ভরশীলতার ভিত্তিতে ভৌত রাশি দুই প্রকার:
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>মৌলিক রাশি (৭টি):</strong> যেগুলো অন্য কোনো রাশির ওপর নির্ভর করে না—<strong>ভর, দৈর্ঘ্য, সময়, তাপমাত্রা,
          বিদ্যুৎপ্রবাহ, দীপন তীব্রতা</strong> ও <strong>পদার্থের পরিমাণ</strong>।
        </li>
        <li>
          <strong>লব্ধ বা যৌগিক রাশি:</strong> দুই বা ততোধিক মৌলিক রাশি মিলে গঠিত রাশি—যেমন ক্ষেত্রফল, আয়তন, ঘনত্ব, দ্রুতি,
          বেগ, ত্বরণ, বল, কাজ, শক্তি ইত্যাদি।
        </li>
      </ul>

      <p>
        দিক নির্দেশনার প্রয়োজনীয়তার ওপর ভিত্তি করে সব ভৌত রাশিকে আবার দুই ভাগে ভাগ করা হয়: <strong>স্কেলার রাশি</strong> এবং{' '}
        <strong>ভেক্টর রাশি</strong>।
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--success)]">স্কেলার রাশি (Scalar)</h3>
          <p className="text-sm text-[var(--muted)]">
            সম্পূর্ণভাবে প্রকাশ করতে <strong>শুধু মান</strong> (সংখ্যা + একক) হলেই চলে, দিক লাগে না।
          </p>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            <strong>উদাহরণ:</strong> ভর, দৈর্ঘ্য, সময়, তাপ, তাপমাত্রা, দূরত্ব, দ্রুতি, চাপ, কাজ, শক্তি, ক্ষমতা, ঘনত্ব, বিকৃতি,
            পীড়ন, তড়িৎ বিভব, <strong>তড়িৎ প্রবাহ</strong>, রোধ, চার্জ, মহাকর্ষীয় বিভব, <strong>জড়তার ভ্রামক</strong>,
            চক্রগতির ব্যাসার্ধ, পৃষ্ঠশক্তি, কম্পাঙ্ক, তরঙ্গদৈর্ঘ্য, ধারকত্ব, ডাইভারজেন্স।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--primary)]">ভেক্টর রাশি (Vector)</h3>
          <p className="text-sm text-[var(--muted)]">
            সম্পূর্ণভাবে প্রকাশ করতে <strong>মান ও দিক উভয়ই</strong> লাগে এবং ভেক্টর বীজগণিতের নিয়ম মেনে চলে।
          </p>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            <strong>উদাহরণ:</strong> বল, বেগ, সরণ, <strong>ওজন</strong>, ত্বরণ, মন্দন, ভরবেগ, বলের ঘাত, টর্ক, কৌণিক বেগ,
            কৌণিক ত্বরণ, কৌণিক ভরবেগ, কেন্দ্রমুখী বল, তড়িৎ প্রাবল্য, চুম্বক ক্ষেত্র, পৃষ্ঠটান, ঘর্ষণ বল, লরেঞ্জ বল, ক্ষেত্র
            ভেক্টর, গ্রেডিয়েন্ট, কার্ল।
          </p>
        </div>
      </div>

      <Callout type="analogy" title="তড়িৎ প্রবাহের দিক থাকলেও এটি স্কেলার কেন?">
        <p>
          ভেক্টর হতে হলে শুধু দিক থাকলেই হয় না, <strong>ভেক্টর যোগের সূত্র</strong> মানতে হয়। দুটি তার দিয়ে{' '}
          <MathInline tex="3\text{ A}" /> ও <MathInline tex="4\text{ A}" /> প্রবাহ এসে মিললে তার দুটি যে কোণেই থাকুক মোট
          প্রবাহ সবসময় সাধারণ যোগের নিয়মে <MathInline tex="3 + 4 = 7\text{ A}" /> হয়—কোণের ওপর নির্ভর করে না। তাই তড়িৎ
          প্রবাহ স্কেলার রাশি।
        </p>
      </Callout>

      <p>
        নিচের সিমুলেশনে কোণ <MathInline tex="\theta" /> বদলে সরাসরি দেখে নাও—কেন স্কেলার যোগে{' '}
        <MathInline tex="3 + 4 = 7" /> চিরন্তন, কিন্তু ভেক্টর যোগে <MathInline tex="3\text{ N}" /> ও{' '}
        <MathInline tex="4\text{ N}" /> বলের লব্ধি <MathInline tex="1\text{ N}" /> থেকে{' '}
        <MathInline tex="7\text{ N}" />-এর মধ্যে যেকোনো মান নিতে পারে!
      </p>

      <ScalarVsVectorSim isDark={isDark} />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>তুলনার বিষয়</th>
              <th>ভেক্টর রাশি</th>
              <th>স্কেলার রাশি</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">প্রকাশের শর্ত</td>
              <td>মান ও দিক উভয়ই প্রয়োজন</td>
              <td>শুধু মান হলেই চলে</td>
            </tr>
            <tr>
              <td className="font-semibold">পরিবর্তনের কারণ</td>
              <td>শুধু মান, শুধু দিক বা উভয় বদলালেই বদলায়</td>
              <td>শুধু মানের পরিবর্তনে বদলায়</td>
            </tr>
            <tr>
              <td className="font-semibold">যোগ-বিয়োগ-গুণ</td>
              <td>ভেক্টর বীজগণিতের বিশেষ নিয়মে হয়</td>
              <td>সাধারণ গাণিতিক নিয়মে হয়</td>
            </tr>
            <tr>
              <td className="font-semibold">শূন্য গুণফল</td>
              <td>কোনোটি শূন্য না হলেও গুণফল শূন্য হতে পারে</td>
              <td>অন্তত একটি শূন্য না হলে গুণফল শূন্য হয় না</td>
            </tr>
            <tr>
              <td className="font-semibold">প্রতীক চিহ্ন</td>
              <td>অক্ষরের ওপর তীর বা বিশেষ চিহ্ন (<MathInline tex="\vec{A}" />)</td>
              <td>কোনো বিশেষ চিহ্ন লাগে না (<MathInline tex="A" />)</td>
            </tr>
            <tr>
              <td className="font-semibold">গুণফলের প্রকৃতি</td>
              <td>স্কেলার (ডট) অথবা ভেক্টর (ক্রস) হতে পারে</td>
              <td>সর্বদা স্কেলার হয়</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="tip" title="তিনটি সূক্ষ্ম বিষয় মনে রেখো">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>ভর বনাম ওজন:</strong> ভর <MathInline tex="m = 30\text{ kg}" /> স্কেলার, কিন্তু ওজন{' '}
            <MathInline tex="\vec{W} = m\vec{g} = 294\text{ N}" /> (পৃথিবীর কেন্দ্রের দিকে) একটি ভেক্টর রাশি। নির্দিষ্ট
            স্থানে <MathInline tex="g" /> ধ্রুবক বলে দৈনন্দিন কথায় ভরকে ওজন বলা হয়।
          </li>
          <li>
            <strong>ভেক্টরের মান স্কেলার:</strong> সরণের মান হলো দূরত্ব এবং বেগের মান হলো দ্রুতি।
          </li>
          <li>
            <strong>দুটি ভেক্টরের গুণ সাধারণ নিয়মে হয় না কেন?</strong> দুটি স্কেলারের গুণ সর্বদা স্কেলার, কিন্তু দুটি ভেক্টরের
            গুণে স্কেলার ও ভেক্টর উভয়ই পাওয়া যায়।
          </li>
        </ul>
      </Callout>

      {/* SECTION 2 */}
      <Heading id="vector-notation">২. ভেক্টর লেখার ও আঁকার নিয়ম</Heading>

      <p>কোনো ভেক্টরকে অক্ষর দিয়ে চারভাবে প্রকাশ করা যায়:</p>
      <ol className="list-decimal pl-5 space-y-1 text-sm sm:text-base">
        <li>অক্ষরের ওপর তীর চিহ্ন দিয়ে: <MathInline tex="\vec{A}" /> — সবচেয়ে সুবিধাজনক ও প্রচলিত।</li>
        <li>অক্ষরের ওপর রেখা দিয়ে: <MathInline tex="\bar{A}" /> — গড় মানের সাথে বিভ্রান্তি তৈরি করে।</li>
        <li>অক্ষরের নিচে রেখা দিয়ে: <MathInline tex="\underline{A}" /> — গুরুত্ব বোঝানোর সাথে গুলিয়ে যায়।</li>
        <li>মোটা হরফে লিখে: <MathInline tex="\mathbf{A}" /> — হাতে লেখা অসুবিধাজনক।</li>
      </ol>

      <p>
        ভেক্টরের মানকে দুই পাশে খাড়া দাগ বা চিহ্নবিহীন অক্ষরে (<MathInline tex="|\vec{A}| = A" />) এবং একক ভেক্টরকে টুপি
        চিহ্নে (<MathInline tex="\hat{a}, \hat{i}" />) লেখা হয়। জ্যামিতিকভাবে একটি তীরচিহ্নিত সরলরেখার{' '}
        <strong>দৈর্ঘ্য</strong> মান ও <strong>তীরচিহ্ন</strong> দিক নির্দেশ করে; শুরুর বিন্দু <MathInline tex="O" /> হলো{' '}
        <strong>পাদবিন্দু (লেজ)</strong>, শেষের বিন্দু <MathInline tex="P" /> হলো <strong>শীর্ষবিন্দু (মাথা)</strong> এবং
        অসীম রেখাটি হলো <strong>ধারক রেখা</strong>।
      </p>

      <VectorAnatomySim isDark={isDark} />

      {/* SECTION 3 */}
      <Heading id="physics-vectors">৩. পদার্থবিজ্ঞানে ভেক্টরের প্রকাশ</Heading>

      <h3 className="text-lg font-bold text-[var(--fg)] pt-2">ক) বল (Force)</h3>
      <p>
        কোনো <MathInline tex="m" /> ভরের বস্তুর ওপর প্রযুক্ত বাহ্যিক বল <MathInline tex="\vec{F}" /> ও সৃষ্ট ত্বরণ{' '}
        <MathInline tex="\vec{a}" /> হলে (ভরবেগ <MathInline tex="\vec{p} = m\vec{v}" />):
      </p>
      <MathBlock tex="\vec{F} = m\vec{a} = m\frac{d\vec{v}}{dt} = \frac{d\vec{p}}{dt}" />
      <p>
        একাধিক বল <MathInline tex="\vec{F}_1, \vec{F}_2, \dots, \vec{F}_n" /> একসাথে কাজ করলে নিট বল{' '}
        <MathInline tex="\sum\vec{F} = \vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n = m\vec{a}" /> এবং ত্বরণের দিক সর্বদা
        নিট বলের দিকেই হয়।
      </p>

      <h3 className="text-lg font-bold text-[var(--fg)] pt-3">খ) ঘূর্ণন বল বা টর্ক (Torque)</h3>
      <p>
        ঘূর্ণন কেন্দ্র থেকে বলের প্রয়োগবিন্দুর অবস্থান ভেক্টর <MathInline tex="\vec{r}" /> এবং প্রযুক্ত বল{' '}
        <MathInline tex="\vec{F}" />-এর ভেক্টর গুণফলকে <strong>টর্ক (<MathInline tex="\vec{\tau}" />)</strong> বলে:
      </p>
      <MathBlock tex="\vec{\tau} = \vec{r} \times \vec{F} \quad \text{এবং মান,} \quad |\vec{\tau}| = r F \sin\theta" />
      <p>
        এখানে <MathInline tex="\theta" /> হলো <MathInline tex="\vec{r}" /> ও <MathInline tex="\vec{F}" />-এর মধ্যবর্তী কোণ।
        দরজার হাতল কব্জা থেকে দূরে থাকলে <MathInline tex="r" /> বড় হয়, ফলে অল্প বলেই বেশি টর্ক পাওয়া যায়। ডানহাতি স্ক্রু
        নিয়মে টর্কের দিক ঘূর্ণন তলের ওপর লম্বভাবে ওপরে বা নিচে থাকে।
      </p>

      <TorqueWrenchSim isDark={isDark} />

      <h3 className="text-lg font-bold text-[var(--fg)] pt-3">গ) কৌণিক ভরবেগ (Angular Momentum) ও তল ভেক্টর (Area Vector)</h3>
      <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
        <li>
          <strong>কৌণিক ভরবেগ:</strong> ঘূর্ণন কেন্দ্রের সাপেক্ষে ব্যাসার্ধ ভেক্টর <MathInline tex="\vec{r}" /> ও রৈখিক
          ভরবেগ <MathInline tex="\vec{p}" />-এর ক্রস গুণফল: <MathInline tex="\vec{L} = \vec{r} \times \vec{p}" />, মান{' '}
          <MathInline tex="L = rp\sin\theta" />। এর দিকও ঘূর্ণন অক্ষ বরাবর লম্বভাবে থাকে।
        </li>
        <li>
          <strong>তল বা ক্ষেত্র ভেক্টর:</strong> কোনো সামান্তরিকের দুটি সন্নিহিত বাহু <MathInline tex="\vec{P}" /> ও{' '}
          <MathInline tex="\vec{Q}" /> হলে এর ক্ষেত্র ভেক্টর <MathInline tex="\vec{R} = \vec{P} \times \vec{Q}" /> (ওপরের
          তলের লম্ব বরাবর) এবং নিচের তলের জন্য <MathInline tex="-\vec{R} = \vec{Q} \times \vec{P}" />। বৃষ্টির মধ্যে বালতি
          সোজা না কাত করে ধরছো—তার ওপর পানি ঢোকার পরিমাণ নির্ভর করে, এটাই ক্ষেত্রফলের দিকের বাস্তব তাৎপর্য!
        </li>
      </ul>

      <h3 className="text-lg font-bold text-[var(--fg)] pt-3">ঘ) কেন্দ্রমুখী বল (Centripetal Force)</h3>
      <p>
        বৃত্তাকার পথে ঘূর্ণায়মান বস্তু প্রতি মুহূর্তে স্পর্শক বরাবর সোজা ছিটকে যেতে চায়। এই সরলরৈখিক গতি প্রবণতা ঠেকিয়ে
        বস্তুকে বৃত্তপথে ধরে রাখার জন্য কেন্দ্রের দিকে যে বল কাজ করে, তাকে <strong>কেন্দ্রমুখী বল</strong> বলে। নিচে{' '}
        <strong>"সুতা ছিঁড়ে দাও!"</strong> টিপে নিজেই পরীক্ষা করো:
      </p>

      <CentripetalForceSim isDark={isDark} />

      {/* SECTION 4 */}
      <Heading id="special-vectors-base">৪. বিশেষ ভেক্টর: শূন্য, সঠিক ও একক ভেক্টর (১–৪)</Heading>

      <div className="space-y-3">
        <p>
          <strong>১. শূন্য বা নাল ভেক্টর (<MathInline tex="\vec{0}" />):</strong> যার মান শূন্য (
          <MathInline tex="|\vec{0}| = 0" />)। আদিবিন্দু ও শেষবিন্দু মিলে একটি বিন্দুতে পরিণত হওয়ায় এর{' '}
          <strong>কোনো নির্দিষ্ট দিক নেই</strong>। একই বিন্দুতে ফিরে এলে সরণ <MathInline tex="\vec{0}" />, সাম্যাবস্থায় নিট
          বল <MathInline tex="\vec{F} + (-\vec{F}) = \vec{0}" /> এবং সমবেগে ত্বরণ <MathInline tex="\vec{a} = \vec{0}" />—তাই
          ভেক্টর বীজগণিতে শূন্য ভেক্টর অপরিহার্য।
        </p>
        <p>
          <strong>২. সঠিক ভেক্টর (Proper Vector):</strong> যে ভেক্টরের মান শূন্য নয় (<MathInline tex="A \ne 0" />) এবং
          নির্দিষ্ট দিক আছে।
        </p>
        <p>
          <strong>৩. একক ভেক্টর (Unit Vector):</strong> যার মান ঠিক <MathInline tex="1" /> একক। কোনো অশূন্য ভেক্টরকে তার মান
          দিয়ে ভাগ করলে মূল ভেক্টরের দিকেই (মধ্যবর্তী কোণ <MathInline tex="0^\circ" />) একক ভেক্টর পাওয়া যায়:
        </p>
        <MathBlock tex="\hat{a} = \frac{\vec{A}}{|\vec{A}|} = \frac{\vec{A}}{A} \implies \vec{A} = A\hat{a}" />
        <p>
          <strong>৪. আয়ত একক ভেক্টর (<MathInline tex="\hat{i}, \hat{j}, \hat{k}" />):</strong> ত্রিমাত্রিক কার্তেসীয় স্থানাঙ্ক
          ব্যবস্থার ধনাত্মক <MathInline tex="X, Y, Z" /> অক্ষ বরাবর মান <MathInline tex="1" /> এককের তিনটি পরস্পর লম্ব (
          <MathInline tex="90^\circ" />) একক ভেক্টর।
        </p>
      </div>

      <Callout type="info" title="একক ভেক্টর বনাম আয়ত একক ভেক্টর — পার্থক্য কোথায়?">
        <p>
          উভয়েরই মান <MathInline tex="1" /> একক, কিন্তু সাধারণ একক ভেক্টর <MathInline tex="\hat{a}" />-এর দিক{' '}
          <strong>যেকোনো দিকে</strong> হতে পারে (মূল ভেক্টরের সাথে ঘোরে)। অপরপক্ষে আয়ত একক ভেক্টর{' '}
          <MathInline tex="\hat{i}, \hat{j}, \hat{k}" />-এর দিক চিরস্থিরভাবে কেবল <MathInline tex="X, Y, Z" /> অক্ষ বরাবর।
        </p>
      </Callout>

      <UnitAndRectVectorSim isDark={isDark} />

      {/* SECTION 5 */}
      <Heading id="special-vectors-motion">৫. অবস্থান, ব্যাসার্ধ ও সরণ ভেক্টর (৫–৭)</Heading>

      <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
        <li>
          <strong>৫. অবস্থান ভেক্টর (<MathInline tex="\vec{r}" />):</strong> মূলবিন্দু <MathInline tex="O" />-এর সাপেক্ষে
          যেকোনো বিন্দু <MathInline tex="P(x, y, z)" />-এর অবস্থান নির্দেশক ভেক্টর{' '}
          <MathInline tex="\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}" />, যার মান{' '}
          <MathInline tex="r = \sqrt{x^2 + y^2 + z^2}" /> এবং একক ভেক্টর <MathInline tex="\hat{r} = \vec{r}/r" />। এটি একটি{' '}
          <strong>সীমাবদ্ধ ভেক্টর</strong>।
        </li>
        <li>
          <strong>৬. ব্যাসার্ধ ভেক্টর:</strong> বৃত্তের কেন্দ্র থেকে পরিধির ওপর কণার সংযোগকারী ভেক্টর। বৃত্তের কেন্দ্রকে
          মূলবিন্দু ধরলে এটিই অবস্থান ভেক্টর।
        </li>
        <li>
          <strong>৭. সরণ ভেক্টর (<MathInline tex="\Delta\vec{r}" />):</strong> অবস্থান ভেক্টরের পরিবর্তন (শেষ অবস্থান − আদি
          অবস্থান):
        </li>
      </ul>

      <MathBlock tex="\Delta\vec{r} = \vec{r}_2 - \vec{r}_1 = (x_2 - x_1)\hat{i} + (y_2 - y_1)\hat{j} + (z_2 - z_1)\hat{k}" />

      <PositionDisplacementSim isDark={isDark} />

      {/* SECTION 6 */}
      <Heading id="special-vectors-relations">৬. পারস্পরিক সম্পর্কের ভেক্টরসমূহ (৮–১৭)</Heading>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>ভেক্টর</th>
              <th>মূল শর্ত ও বৈশিষ্ট্য</th>
              <th>উদাহরণ / নোট</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">৮. স্বাধীন ভেক্টর</td>
              <td>মান ও দিক স্থির রেখে পাদবিন্দু ইচ্ছেমতো সরানো যায়</td>
              <td>পাদবিন্দু মূলবিন্দুতে থাকে না</td>
            </tr>
            <tr>
              <td className="font-semibold">৯. সীমাবদ্ধ ভেক্টর</td>
              <td>পাদবিন্দু একটি নির্দিষ্ট বিন্দুতে স্থির থাকে</td>
              <td>অবস্থান ভেক্টর (<MathInline tex="\overrightarrow{OP}" />)</td>
            </tr>
            <tr>
              <td className="font-semibold">১০. সদৃশ ভেক্টর</td>
              <td>সমজাতীয়, অসমান মান, একই দিক, সমান্তরাল</td>
              <td><MathInline tex="6\hat{i}" /> ও <MathInline tex="3\hat{i}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">১১. বিসদৃশ ভেক্টর</td>
              <td>সমজাতীয়, অসমান মান, বিপরীত দিক, সমান্তরাল</td>
              <td><MathInline tex="6\hat{i}" /> ও <MathInline tex="-3\hat{i}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">১২. সমান ভেক্টর</td>
              <td>সমজাতীয়, সমান মান ও একই দিক (পাদবিন্দু যেখানেই হোক)</td>
              <td>সকল সমান ভেক্টরই সমান্তরাল</td>
            </tr>
            <tr>
              <td className="font-semibold">১৩. ঋণাত্মক ভেক্টর</td>
              <td>সমজাতীয়, সমান মান কিন্তু ঠিক বিপরীত দিক</td>
              <td><MathInline tex="\overrightarrow{OA} = -\overrightarrow{AO}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">১৪. সমরেখ ভেক্টর</td>
              <td>একই সরলরেখায় বা সমান্তরালে (মান/দিক যা-ই হোক)</td>
              <td>সকল সমরেখ ভেক্টর সমান নয়</td>
            </tr>
            <tr>
              <td className="font-semibold">১৫. সমতলীয় ভেক্টর</td>
              <td>দুই বা ততোধিক ভেক্টর একই সমতলে অবস্থিত</td>
              <td>যেকোনো ২টি ভেক্টর সর্বদা সমতলীয়</td>
            </tr>
            <tr>
              <td className="font-semibold">১৬. বিপ্রতীপ ভেক্টর</td>
              <td>সমান্তরাল দুটি ভেক্টরের একটির মান অপরটির উল্টো</td>
              <td><MathInline tex="4\hat{i}" /> ও <MathInline tex="\frac{1}{4}\hat{i}" /> (এরা সমরেখও!)</td>
            </tr>
            <tr>
              <td className="font-semibold">১৭. সম-প্রারম্ভিক</td>
              <td>একাধিক ভেক্টরের পাদবিন্দু একই বিন্দুতে</td>
              <td><MathInline tex="\overrightarrow{OA}" /> ও <MathInline tex="\overrightarrow{OB}" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <VectorRelationshipsSim isDark={isDark} />

      <Callout type="warning" title="গুরুত্বপূর্ণ যুক্তিমূলক প্রশ্নোত্তর">
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>দুটি সমান মানের সমজাতীয় ভেক্টরের লব্ধি শূন্য হতে পারে কি?</strong> হ্যাঁ, যদি দিক বিপরীত হয়: <MathInline tex="\vec{A} + (-\vec{A}) = \vec{0}" />।</li>
          <li><strong>সমান ভেক্টর কি সমান্তরাল ভেক্টর?</strong> হ্যাঁ, সকল সমান ভেক্টরই সমান্তরাল ও সমরেখ; কিন্তু সকল সমান্তরাল/সমরেখ ভেক্টর সমান নয়।</li>
          <li><strong>বিপ্রতীপ ভেক্টরকে কি সমরেখ বলা যাবে?</strong> হ্যাঁ, কারণ বিপ্রতীপ ভেক্টর দুটি সর্বদা সমান্তরাল থাকে।</li>
        </ul>
      </Callout>

      {/* SECTION 7 */}
      <Heading id="axial-polar">৭. অক্ষীয় বনাম পোলার ভেক্টর (১৮–১৯)</Heading>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>১৮. অক্ষীয় ভেক্টর (Axial Vector):</strong> বস্তুর <strong>ঘূর্ণনের সাথে যুক্ত</strong> এবং ঘূর্ণন অক্ষ
          বরাবর ডানহাতি স্ক্রু নিয়মে দিক নির্দেশ করে। যেমন: কৌণিক বেগ (<MathInline tex="\vec{\omega}" />), কৌণিক ত্বরণ (
          <MathInline tex="\vec{\alpha}" />), কৌণিক ভরবেগ (<MathInline tex="\vec{L}" />), টর্ক (<MathInline tex="\vec{\tau}" />)।
        </li>
        <li>
          <strong>১৯. পোলার ভেক্টর (Polar Vector):</strong> বস্তুর <strong>রৈখিক গতির সাথে যুক্ত</strong> (ঘূর্ণন নয়) এবং
          তীর সরাসরি গতির দিকে থাকে। যেমন: সরণ, বেগ, বল, ভরবেগ।
        </li>
      </ul>

      <AxialVsPolarSim isDark={isDark} />

      {/* SECTION 8 */}
      <Heading id="worked-examples">৮. হাতে-কলমে গাণিতিক উদাহরণ</Heading>

      <div className="space-y-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--fg)]">উদাহরণ ১: অবস্থান ভেক্টর নির্ণয়</h3>
          <p className="text-sm text-[var(--muted)]">
            কোনো বিন্দু <MathInline tex="P(2, -3, 4)" /> হলে বিন্দুটির অবস্থান ভেক্টর কত?
          </p>
          <MathBlock tex="\overrightarrow{OP} = x\hat{i} + y\hat{j} + z\hat{k} = 2\hat{i} - 3\hat{j} + 4\hat{k}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--fg)]">উদাহরণ ২: মান ও সমান্তরাল একক ভেক্টর নির্ণয়</h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="\vec{A} = 3\hat{i} - 4\hat{j} + 12\hat{k}" /> ভেক্টরটির মান এবং সমান্তরাল একক ভেক্টর নির্ণয় করো।
          </p>
          <MathBlock tex="A = \sqrt{3^2 + (-4)^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13" />
          <MathBlock tex="\hat{a} = \frac{\vec{A}}{A} = \frac{3}{13}\hat{i} - \frac{4}{13}\hat{j} + \frac{12}{13}\hat{k}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--fg)]">উদাহরণ ৩: মান, অভিমুখ ও শেষ বিন্দুর স্থানাঙ্ক</h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="\vec{A} = 3\hat{i} + 4\hat{j}" /> হলে এর মান, <MathInline tex="X" />-অক্ষের সাথে কোণ ও শেষ বিন্দুর স্থানাঙ্ক নির্ণয় করো।
          </p>
          <MathBlock tex="A = \sqrt{3^2 + 4^2} = 5, \qquad \theta = \tan^{-1}\left(\frac{4}{3}\right) \approx 53.13^\circ, \qquad \text{শেষ বিন্দু} = (3, 4, 0)" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--fg)]">উদাহরণ ৪: দুটি বিন্দুর সরণ ভেক্টর ও দূরত্ব</h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="A(-1, 5, 7)" /> ও <MathInline tex="B(3, 2, -5)" /> বিন্দুদ্বয়ের সরণ ভেক্টর{' '}
            <MathInline tex="\overrightarrow{AB}" /> ও এর মান নির্ণয় করো।
          </p>
          <MathBlock tex="\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA} = (3\hat{i} + 2\hat{j} - 5\hat{k}) - (-\hat{i} + 5\hat{j} + 7\hat{k}) = 4\hat{i} - 3\hat{j} - 12\hat{k}" />
          <MathBlock tex="|\overrightarrow{AB}| = \sqrt{4^2 + (-3)^2 + (-12)^2} = \sqrt{16 + 9 + 144} = \sqrt{169} = 13\text{ একক}" />
        </div>
      </div>

      {/* SECTION 9 */}
      <Heading id="quiz">৯. নিজেকে যাচাই করো (কুইজ)</Heading>
      <QuizSection questions={LECTURE_01_QUIZ} title="লেকচার ১ কুইজ — ভেক্টরের ভিত্তি ও বিশেষ ভেক্টর" />
    </article>
  );
}
