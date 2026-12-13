"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import CharlesWaterBathSim from './animations/CharlesWaterBathSim.jsx';
import CharlesIsobarGraphSim from './animations/CharlesIsobarGraphSim.jsx';
import GayLussacCylinderSim from './animations/GayLussacCylinderSim.jsx';
import IsochoreGraphSim from './animations/IsochoreGraphSim.jsx';
import AvogadroPistonsSim from './animations/AvogadroPistonsSim.jsx';
import AtomVsMoleculeVisual from './animations/AtomVsMoleculeVisual.jsx';
import IdealGasChamberSim from './animations/IdealGasChamberSim.jsx';
import GasConstantUnitMatcher from './animations/GasConstantUnitMatcher.jsx';
import OpenVesselEscapeSim from './animations/OpenVesselEscapeSim.jsx';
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

function SubHeading({ children }) {
  return <h3 className="pt-4 pb-1 text-base sm:text-lg font-bold text-[var(--fg)]">{children}</h3>;
}

export default function Lecture02({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ২</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          চার্লস, গে-লুসাক, অ্যাভোগাড্রো ও আদর্শ গ্যাস সমীকরণ
        </h1>
      </header>

      {/* ==================== SECTION 1 ==================== */}
      <Heading id="charles-law">১. চার্লসের সূত্র, t আসার ঐকিক যুক্তি ও ঘনত্ব সম্পর্ক</Heading>

      <Callout type="analogy" title="বাস্তব উপমা: রোদে বেলুন ফুলে ওঠে, ফ্রিজে চুপসে যায়">
        <p>
          একটি ফোলানো বেলুন কড়া রোদে রাখলে দেখবে সেটা আরও বড় হয়ে ফুলে উঠেছে; আবার ফ্রিজে বা শীতের ভোরে রাখলে সেটি
          চুপসে ছোট হয়ে যায়।
        </p>
        <p>
          কারণ বেলুনের ওপর বাইরের বায়ুমণ্ডলের চাপ একই (<MathInline tex="1\text{ atm}" />) থাকে—তাপ দিলে অণুগুলো জোরে
          ছুটে দেয়ালে বেশি ধাক্কা দিয়ে নিজেদের জন্য <strong>বড় জায়গা (আয়তন)</strong> তৈরি করে নেয়।
        </p>
      </Callout>

      <p>
        ১৭৮৭ সালে ফরাসি বিজ্ঞানী জ্যাক চার্লস (এবং ১৮০২ সালে গে-লুসাক) প্রমাণ করেন যে, স্থির চাপে তাপমাত্রা বদলালে সব
        গ্যাস ঠিক একই অনুপাতে প্রসারিত বা সংকুচিত হয়:
      </p>

      <Callout type="info" title="চার্লসের সূত্র (প্রাথমিক / সেলসিয়াস রূপ)">
        <p>
          <strong>স্থির চাপে নির্দিষ্ট ভরের কোনো গ্যাসের তাপমাত্রা প্রতি <MathInline tex="1^\circ\text{C}" /> বৃদ্ধি বা হ্রাস করলে,
          গ্যাসটির আয়তন <MathInline tex="0^\circ\text{C}" /> তাপমাত্রায় তার যে আয়তন ছিল, তার{' '}
          <MathInline tex="\frac{1}{273}" /> অংশ করে যথাক্রমে বৃদ্ধি বা হ্রাস পায়।</strong>
        </p>
      </Callout>

      <MathBlock tex="V_t = V_0 + \frac{V_0 \cdot t}{273} = V_0\left(1 + \frac{t}{273}\right)" />

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong><MathInline tex="V_0" /></strong> = <MathInline tex="0^\circ\text{C}" /> তাপমাত্রায় গ্যাসটির প্রাথমিক আয়তন।</li>
        <li><strong><MathInline tex="t" /></strong> = সেলসিয়াস স্কেলে তাপমাত্রা (<MathInline tex="^\circ\text{C}" /> এককে; তাপমাত্রা <MathInline tex="0^\circ\text{C}" />-এর নিচে নামলে <MathInline tex="t" /> ঋণাত্মক হবে)।</li>
        <li><strong><MathInline tex="V_t" /></strong> = <MathInline tex="t^\circ\text{C}" /> তাপমাত্রায় গ্যাসটির নতুন আয়তন (এখানে নিচের ছোট্ট <MathInline tex="t" /> কোনো গুণ নয়—শুধু নাম বা লেবেল, যেমন <MathInline tex="V_0, V_{10}, V_t" />)।</li>
        <li><strong><MathInline tex="\frac{V_0}{273}" /></strong> = গ্যাসের <strong>তাপ প্রসারণাঙ্ক বা আয়তন প্রসারণ/হ্রাস গুণাঙ্ক</strong> (প্রতি <MathInline tex="1^\circ\text{C}" /> পরিবর্তনে আয়তন কতটুকু বাড়ে বা কমে)।</li>
      </ul>

      <Callout type="tip" title="বিবৃতিতে শুধু 1°C বলা হলো, তাহলে সূত্রে t এলো কোথা থেকে?">
        <p>
          এখানে <MathInline tex="t" /> এসেছে একদম সাধারণ <strong>ঐকিক নিয়ম</strong> থেকে! ধরো, আজ তোমার কাছে{' '}
          <strong>২৭৩ টাকা</strong> আছে এবং প্রতিদিন ১ টাকা করে (অর্থাৎ শুরুর টাকার <MathInline tex="\frac{1}{273}" /> অংশ) বাড়ে।
          তাহলে ৫ দিনে বাড়বে <MathInline tex="1 \times 5" /> টাকা, আর <MathInline tex="t" /> দিনে বাড়বে{' '}
          <MathInline tex="1 \times t" /> টাকা।
        </p>
        <p>
          ঠিক একইভাবে, প্রতি <MathInline tex="1^\circ\text{C}" /> তাপমাত্রা বাড়ালে আয়তন বাড়ে{' '}
          <MathInline tex="\frac{V_0}{273}" />। তাহলে <MathInline tex="t^\circ\text{C}" /> বাড়ালে মোট আয়তন বাড়বে{' '}
          <MathInline tex="\frac{V_0 \cdot t}{273}" />। শুরুর আয়তন <MathInline tex="V_0" />-এর সাথে এই বৃদ্ধিটা যোগ
          করলেই আসে <MathInline tex="V_t = V_0 + \frac{V_0 \cdot t}{273}" />!
        </p>
        <p>
          আবার তাপমাত্রা <MathInline tex="0^\circ\text{C}" />-এর নিচে নামলে (যেমন <MathInline tex="-10^\circ\text{C}" />)
          শুধু <MathInline tex="t = -10" /> বসালেই যোগ চিহ্ন নিজে থেকেই বিয়োগ হয়ে যায়:{' '}
          <MathInline tex="V_{-10} = V_0 - \frac{10 V_0}{273}" />।
        </p>
      </Callout>

      <SubHeading>ওয়াটার বাথ পরীক্ষা, দুটি জাদুর ফলাফল ও ঘনত্বের সম্পর্ক</SubHeading>

      <p>
        একমুখ বন্ধ কাচনলে <strong>মারকারি (পারদ) প্লাগ</strong> দিয়ে কিছু বাতাস আটকে সেটিকে ওয়াটার বাথে ডুবিয়ে
        তাপমাত্রা বাড়ালে স্থির চাপে (<MathInline tex="1\text{ atm}" />) প্লাগটি ওপরে উঠতে থাকে এবং নিচের মতো মান পাওয়া যায়:
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>সেলসিয়াস, <MathInline tex="t\ (^\circ\text{C})" /></th>
              <th>কেলভিন, <MathInline tex="T\ (\text{K})" /></th>
              <th>আয়তন, <MathInline tex="V\ (\text{mL})" /></th>
              <th>বিশেষ পর্যবেক্ষণ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono"><MathInline tex="-273" /></td>
              <td className="font-mono"><MathInline tex="0" /></td>
              <td className="font-mono"><MathInline tex="0" /></td>
              <td><MathInline tex="V_{-273} = V_0 - V_0 = 0" /> (পরমশূন্য)</td>
            </tr>
            <tr>
              <td className="font-mono"><MathInline tex="0" /></td>
              <td className="font-mono"><MathInline tex="273" /></td>
              <td className="font-mono"><MathInline tex="800" /></td>
              <td>প্রাথমিক আয়তন <MathInline tex="V_0" /></td>
            </tr>
            <tr>
              <td className="font-mono"><MathInline tex="100" /></td>
              <td className="font-mono"><MathInline tex="373" /></td>
              <td className="font-mono"><MathInline tex="1100" /></td>
              <td>ফুটন্ত পানির বাথ</td>
            </tr>
            <tr>
              <td className="font-mono"><MathInline tex="273" /></td>
              <td className="font-mono"><MathInline tex="546" /></td>
              <td className="font-mono"><MathInline tex="1600" /></td>
              <td><MathInline tex="V_{273} = V_0 + V_0 = 2V_0" /> (ঠিক দ্বিগুণ!)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        নিচের লাইভ <strong>ওয়াটার বাথ ও মারকারি প্লাগ</strong> পরীক্ষায় তাপমাত্রা বদলে সাথে সাথেই দেখো কীভাবে
        আয়তন (<MathInline tex="V \propto T" />) বাড়ে এবং একই সাথে ঘনত্ব (<MathInline tex="d \propto \frac{1}{T}" />) কমে:
      </p>

      <CharlesWaterBathSim isDark={isDark} />

      <SubHeading>কেলভিন স্কেলে চার্লসের আধুনিক রূপ ও ঘনত্বের অনুসিদ্ধান্ত</SubHeading>

      <p>
        প্রথম সমীকরণটি সাজালে পাই <MathInline tex="V_t = V_0\left(\frac{273 + t}{273}\right) = \left(\frac{V_0}{273}\right) T = K \cdot T" />।
        অর্থাৎ, <strong>স্থির চাপে নির্দিষ্ট ভরের গ্যাসের আয়তন তার পরম (কেলভিন) তাপমাত্রার সমানুপাতিক:</strong>
      </p>

      <MathBlock tex="V \propto T \implies \frac{V}{T} = K \implies \frac{V_1}{T_1} = \frac{V_2}{T_2}" />

      <Callout type="warning" title="সেলসিয়াস বনাম কেলভিনের ভয়ঙ্কর ফাঁদ">
        <p>
          কোনো গ্যাসকে <MathInline tex="200\text{ K}" /> থেকে <MathInline tex="400\text{ K}" /> করলে আয়তন ঠিক{' '}
          <strong>দ্বিগুণ</strong> হয় (<MathInline tex="\frac{400}{200} = 2" />)। কিন্তু{' '}
          <MathInline tex="200^\circ\text{C}" /> থেকে <MathInline tex="400^\circ\text{C}" /> করলে আয়তন দ্বিগুণ হয় না!
          কেলভিনে নিলে <MathInline tex="T_1 = 473\text{ K}" /> ও <MathInline tex="T_2 = 673\text{ K}" />, তাই আয়তন বাড়ে{' '}
          <MathInline tex="\frac{673}{473} = \mathbf{1.42\text{ গুণ}}" />। তাই অঙ্কে তাপমাত্রা সবসময় আগে কেলভিনে নেবে।
        </p>
      </Callout>

      <p>
        <strong>ঘনত্বের সাথে সম্পর্ক:</strong> স্থির ভর <MathInline tex="W" /> হলে ঘনত্ব{' '}
        <MathInline tex="d = \frac{W}{V} \implies V = \frac{W}{d}" />। এটি চার্লসের সূত্রে বসিয়ে স্থির{' '}
        <MathInline tex="W" /> বাদ দিলে পাই:
      </p>

      <MathBlock tex="\frac{W}{d_1 T_1} = \frac{W}{d_2 T_2} \implies d_1 T_1 = d_2 T_2 = \text{ধ্রুবক} \implies d \propto \frac{1}{T} \quad (\text{স্থির চাপে})" />

      <p>
        সহজ কথায়, স্থির চাপে তাপমাত্রা বাড়ালে গ্যাস প্রসারিত হয়ে হালকা হয়—তাই ঘনত্ব কমে। (এই কারণেই গরম বাতাসের
        বেলুন আকাশে ওড়ে!)
      </p>

      {/* ==================== SECTION 2 ==================== */}
      <Heading id="absolute-zero-isobar">২. পরমশূন্য তাপমাত্রা, আইসোবার ও গাণিতিক উদাহরণ</Heading>

      <p>
        যে সর্বনিম্ন কল্পনীয় তাপমাত্রায় কোনো আদর্শ গ্যাসের আয়তন তাত্ত্বিকভাবে শূন্য হয়ে যায়, তাকে{' '}
        <strong>পরমশূন্য তাপমাত্রা (Absolute Zero)</strong> বলে। এর মান{' '}
        <strong><MathInline tex="-273.15^\circ\text{C}" /></strong> (সংক্ষেপে <MathInline tex="-273^\circ\text{C}" />) বা{' '}
        <strong><MathInline tex="0\text{ K}" /></strong>। এর নিচে গেলে আয়তন ঋণাত্মক হতো, যা বাস্তবে অসম্ভব। ১৮৫৪ সালে
        বিজ্ঞানী <strong>উইলিয়াম থমসন (লর্ড কেলভিন)</strong> এই বিন্দুকে শূন্য ধরে <strong>কেলভিন স্কেল</strong> চালু করেন।
      </p>

      <p>
        স্থির চাপে অঙ্কিত চার্লসের সূত্রের প্রতিটি লেখচিত্রকে <strong>সমচাপীয় রেখা বা আইসোবার (Isobar)</strong> বলে
        (গ্রিক <em>iso</em> = সমান, <em>bar</em> = চাপ):
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong><MathInline tex="V" /> বনাম <MathInline tex="t\ (^\circ\text{C})" /> লেখ:</strong>{' '}
          <MathInline tex="V_t = \left(\frac{V_0}{273}\right)t + V_0" /> হওয়ায় এটি মূলবিন্দুগামী নয়;{' '}
          <MathInline tex="Y" />-ছেদক <MathInline tex="V_0" />, ঢাল <MathInline tex="m = \frac{V_0}{273}" /> এবং পেছনে
          ডটেড লাইনে বাড়ালে সব রেখা ঠিক <MathInline tex="-273.15^\circ\text{C}" /> বিন্দুতে মেলে।
        </li>
        <li>
          <strong><MathInline tex="V" /> বনাম <MathInline tex="T\ (\text{K})" /> লেখ:</strong>{' '}
          <MathInline tex="V = K \cdot T" /> হওয়ায় এটি মূলবিন্দুগামী সরলরেখা (মূলবিন্দুর কাছে ডটেড, কারণ তার আগেই গ্যাস
          তরল হয়)। এখানে <strong>সবচেয়ে ওপরের রেখার চাপ সবচেয়ে কম (<MathInline tex="P_3 > P_2 > P_1" />)</strong>! কারণ
          একই তাপমাত্রা <MathInline tex="T" />-তে যে রেখার আয়তন <MathInline tex="V" /> বেশি, বয়েলের সূত্র অনুযায়ী তার চাপ
          সবচেয়ে কম।
        </li>
        <li>
          <strong><MathInline tex="\frac{V}{T}" /> বনাম <MathInline tex="T" /> লেখ:</strong>{' '}
          <MathInline tex="X" />-অক্ষের সমান্তরাল সরলরেখা; সর্বনিম্ন চাপের (<MathInline tex="P_1" />) রেখাটি সবচেয়ে ওপরে।
        </li>
      </ul>

      <CharlesIsobarGraphSim isDark={isDark} />

      <SubHeading>চার্লসের সূত্রের ৪টি গুরুত্বপূর্ণ গাণিতিক উদাহরণ</SubHeading>

      <div className="space-y-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ১ (তাপমাত্রা বৃদ্ধি): স্থির চাপে <MathInline tex="17^\circ\text{C}" /> তাপমাত্রার একটি গ্যাসকে কত
            তাপমাত্রা বাড়ালে এর আয়তন দ্বিগুণ হবে?
          </p>
          <p className="text-[var(--muted)]">
            এখানে <MathInline tex="T_1 = 17 + 273 = 290\text{ K}" />, <MathInline tex="V_1 = V" />, <MathInline tex="V_2 = 2V" />।
          </p>
          <MathBlock tex="T_2 = \frac{V_2 T_1}{V_1} = \frac{2V \times 290}{V} = 580\text{ K} = 307^\circ\text{C}" />
          <p>
            সুতরাং <strong>তাপমাত্রার বৃদ্ধি</strong> <MathInline tex="= (307 - 17)^\circ\text{C} = \mathbf{290^\circ\text{C}\text{ (বা }290\text{ K)}}" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ২ (উত্তপ্ত সিলিন্ডার থেকে নির্গত গ্যাস): <MathInline tex="27^\circ\text{C}" /> তাপমাত্রায় একটি খোলা
            সিলিন্ডারে <MathInline tex="5.0\text{ L}" /> গ্যাস আছে। স্থির চাপে তাপমাত্রা <MathInline tex="30^\circ\text{C}" /> করলে
            কতটুকু গ্যাস বের হয়ে যাবে?
          </p>
          <p className="text-[var(--muted)]">
            <MathInline tex="T_1 = 300\text{ K}" />, <MathInline tex="T_2 = 303\text{ K}" />। নতুন আয়তন{' '}
            <MathInline tex="V_2 = \frac{5.0 \times 303}{300} = 5.05\text{ L}" />।
          </p>
          <p>
            যেহেতু সিলিন্ডারে <MathInline tex="5.0\text{ L}" /> ধরে, তাই <strong>নির্গত গ্যাস</strong>{' '}
            <MathInline tex="= 5.05 - 5.0 = \mathbf{0.05\text{ L}}" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ৩ (গরম ঘরে বেলুন ফাটবে কি?): <MathInline tex="17^\circ\text{C}" /> ও <MathInline tex="1\text{ atm}" /> চাপে
            একটি বেলুনের আয়তন <MathInline tex="950\text{ cm}^3" />, যা এর সর্বাধিক প্রসারণ ক্ষমতার{' '}
            <MathInline tex="\frac{9}{10}" /> অংশ। একে <MathInline tex="40^\circ\text{C}" /> ঘরে নিলে বেলুনটি ফাটবে কি?
          </p>
          <p className="text-[var(--muted)]">
            সর্বোচ্চ আয়তন <MathInline tex="V_2 = 950 \times \frac{10}{9}\text{ cm}^3" />, <MathInline tex="T_1 = 290\text{ K}" />।
          </p>
          <MathBlock tex="T_2 = \frac{V_2 T_1}{V_1} = \frac{10 \times 290}{9} = 322.2\text{ K} = 49.2^\circ\text{C}" />
          <p>
            যেহেতু ঘরের তাপমাত্রা <MathInline tex="40^\circ\text{C} < 49.2^\circ\text{C}" />, তাই{' '}
            <strong>বেলুনটি ফাটবে না!</strong>
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ৪ (দুই বিন্দুর সরলরেখা দিয়ে পরমশূন্য তাপমাত্রা নির্ণয়): স্থির চাপে <MathInline tex="0^\circ\text{C}" />-এ
            গ্যাসের আয়তন <MathInline tex="1\text{ cc}" /> এবং <MathInline tex="65^\circ\text{C}" />-এ{' '}
            <MathInline tex="1.238\text{ cc}" /> হলে পরমশূন্য তাপমাত্রা কত?
          </p>
          <p className="text-[var(--muted)]">
            সরলরেখাটির দুটি বিন্দু <MathInline tex="A(0, 1)" /> ও <MathInline tex="B(65, 1.238)" />, এবং পরমশূন্য বিন্দু{' '}
            <MathInline tex="(x, 0)" />। দুই বিন্দুগামী সরলরেখার সূত্রে বসিয়ে:
          </p>
          <MathBlock tex="\frac{x - 0}{0 - 65} = \frac{0 - 1}{1 - 1.238} \implies x = \frac{-65}{0.238} = \mathbf{-273.11^\circ\text{C}}" />
        </div>
      </div>

      {/* ==================== SECTION 3 ==================== */}
      <Heading id="gay-lussac">৩. গে-লুসাকের চাপের সূত্র ও সিলিন্ডার বিস্ফোরণ</Heading>

      <Callout type="analogy" title="বাস্তব উপমা: দূরপাল্লার যাত্রার পর গাড়ির টায়ারের চাপ">
        <p>
          দীর্ঘ পথে দ্রুতগতিতে গাড়ি চালানোর পর টায়ারের চাপ মাপলে দেখা যায় চাপ বেড়ে গেছে। রাস্তার ঘর্ষণে তৈরি তাপে
          টায়ারের ভেতরের বাতাস গরম হয়, কিন্তু টায়ার শক্ত হওয়ায় আয়তন (<MathInline tex="V" />) স্থির থাকে—তাই দ্রুতগামী
          অণুগুলো দেয়ালে বেশি জোরে ধাক্কা দিয়ে <strong>চাপ (<MathInline tex="P" />) বাড়িয়ে দেয়</strong>।
        </p>
      </Callout>

      <Callout type="info" title="গে-লুসাক (বা অ্যামন্টনের) চাপের সূত্র">
        <p>
          <strong>স্থির আয়তনে নির্দিষ্ট ভরের কোনো গ্যাসের প্রযুক্ত চাপ (<MathInline tex="P" />) ওই গ্যাসের পরম বা কেলভিন
          তাপমাত্রার (<MathInline tex="T" />) সমানুপাতিক।</strong>{' '}
          (সেলসিয়াস স্কেলে: <MathInline tex="P_t = P_0\left(1 + \frac{t}{273}\right)" />।)
        </p>
      </Callout>

      <MathBlock tex="P \propto T \implies \frac{P}{T} = K \implies \frac{P_1}{T_1} = \frac{P_2}{T_2} \quad (\text{যখন } n \text{ ও } V \text{ স্থির})" />

      <p>
        <strong>তাপমাত্রা বাড়ালে চাপ বাড়ে কেন?</strong> তাপ বাড়ালে অণুগুলোর গতিশক্তি বাড়ে। আয়তন স্থির থাকায় তারা প্রতি
        সেকেন্ডে পাত্রের একক ক্ষেত্রফলের ওপর বেশি বেগে ও বেশি বার ধাক্কা দেয়—ফলে চাপ বৃদ্ধি পায়। নিচের দৃঢ় লোহার
        সিলিন্ডারে তাপমাত্রা বাড়িয়ে চোখে দেখো কেন আগুন লাগলে সিলিন্ডারটি গলার আগেই বিস্ফোরিত হয়:
      </p>

      <GayLussacCylinderSim isDark={isDark} />

      <div className="space-y-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ৫ (সিলিন্ডার গলবে নাকি ফাটবে?): একটি লোহার সিলিন্ডারে <MathInline tex="250\text{ kPa}" /> ও{' '}
            <MathInline tex="27^\circ\text{C}" /> তাপমাত্রায় হিলিয়াম আছে। সিলিন্ডারটির সহ্যসীমা <MathInline tex="1000\text{ kPa}" /> ও
            লোহার গলনাঙ্ক <MathInline tex="1800\text{ K}" />। আগুন লাগলে গলনাঙ্কে চাপ কত হবে এবং কী ঘটবে?
          </p>
          <MathBlock tex="P_2 = \frac{P_1 T_2}{T_1} = \frac{250 \times 1800}{300}\text{ kPa} = \mathbf{1500\text{ kPa}}" />
          <p>
            যেহেতু <MathInline tex="1500\text{ kPa} > 1000\text{ kPa}" />, তাই সিলিন্ডারটি{' '}
            <strong>গলার আগেই (<MathInline tex="1200\text{ K}" />-এর পরই) অধিক চাপে ফেটে যাবে!</strong>
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ৬ (সেফটি ভালভ পরীক্ষা): <MathInline tex="27^\circ\text{C}" /> ও <MathInline tex="1.3\text{ atm}" /> চাপে
            ভর্তি সিলিন্ডারের সেফটি ভালভ <MathInline tex="1.8 \times 10^3\text{ torr}" /> চাপে খুলে যায়। একে{' '}
            <MathInline tex="100^\circ\text{C}" /> ফুটন্ত পানিতে রাখলে ভালভ খুলবে কি?
          </p>
          <p className="text-[var(--muted)]">
            <MathInline tex="P_1 = 1.3 \times 760 = 988\text{ torr}" />, <MathInline tex="T_1 = 300\text{ K}" />,{' '}
            <MathInline tex="T_2 = 373\text{ K}" />।
          </p>
          <MathBlock tex="P_2 = \frac{988 \times 373}{300} = \mathbf{1228.4\text{ torr}} < 1800\text{ torr} \implies \text{ভালভ খুলবে না}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ৭ (কোল্ড স্টোরেজের তাপমাত্রা পার্থক্য): <MathInline tex="4^\circ\text{C}" /> কোল্ড স্টোরেজে রাখা{' '}
            <MathInline tex="\text{CO}_2" /> সিলিন্ডারের চাপ <MathInline tex="100\text{ kPa}" />। বাইরে আনলে চাপ হয়{' '}
            <MathInline tex="1.1045\text{ atm}" />। ভেতর ও বাইরের তাপমাত্রার পার্থক্য কত?
          </p>
          <p className="text-[var(--muted)]">
            <MathInline tex="T_1 = 277\text{ K}" />, <MathInline tex="P_2 = 1.1045 \times 101.325 = 111.91\text{ kPa}" />।
          </p>
          <MathBlock tex="T_2 = \frac{111.91 \times 277}{100} = 310\text{ K} \implies \Delta T = 310 - 277 = \mathbf{33^\circ\text{C}\text{ (বা }33\text{ K)}}" />
        </div>
      </div>

      {/* ==================== SECTION 4 ==================== */}
      <Heading id="isochore-graphs">৪. সমআয়তনিক লেখচিত্র বা আইসোকোর (V₃ &gt; V₂ &gt; V₁)</Heading>

      <p>
        গ্রিক <em>iso</em> = সমান, <em>chore</em> = আয়তন। স্থির আয়তনে অঙ্কিত গে-লুসাকের সূত্রের প্রতিটি লেখচিত্রকে{' '}
        <strong>সমআয়তনিক রেখা বা আইসোকোর (Isochore)</strong> বলে।
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong><MathInline tex="P" /> বনাম <MathInline tex="T\ (\text{K})" />:</strong> মূলবিন্দুগামী সরলরেখা (মূলবিন্দুর কাছে ডটেড)।</li>
        <li><strong><MathInline tex="P" /> বনাম <MathInline tex="t\ (^\circ\text{C})" />:</strong> <MathInline tex="Y" />-ছেদক <MathInline tex="P_0" />, ঢাল <MathInline tex="\frac{P_0}{273}" /> এবং পেছনে বাড়ালে <MathInline tex="-273^\circ\text{C}" />-এ মেলে।</li>
        <li><strong><MathInline tex="\frac{P}{T}" /> বনাম <MathInline tex="T" />:</strong> <MathInline tex="X" />-অক্ষের সমান্তরাল সরলরেখা।</li>
        <li>
          <strong>আয়তনের ক্রম (<MathInline tex="V_3 > V_2 > V_1" />):</strong> একই তাপমাত্রা <MathInline tex="T" />-তে
          খাড়া দাগ টানলে যে রেখাটি সবচেয়ে ওপরে, সেখানে চাপ <MathInline tex="P" /> সবচেয়ে বেশি—অর্থাৎ গ্যাসটি সবচেয়ে{' '}
          <strong>ছোট আয়তনে (<MathInline tex="V_1" />)</strong> চেপে রাখা আছে!
        </li>
      </ul>

      <IsochoreGraphSim isDark={isDark} />

      {/* ==================== SECTION 5 ==================== */}
      <Heading id="avogadro-law">৫. অ্যাভোগাড্রো সূত্র ও পিস্টন বনাম দৃঢ় সিলিন্ডার</Heading>

      <p>
        একই তাপমাত্রা ও বায়ুচাপে (<MathInline tex="1\text{ atm}" />) দুটি পিস্টনযুক্ত সিলিন্ডারের একটিতে{' '}
        <MathInline tex="0.10\text{ mol}" /> (<MathInline tex="4.4\text{ g}" />) এবং অন্যটিতে দ্বিগুণ অর্থাৎ{' '}
        <MathInline tex="0.20\text{ mol}" /> (<MathInline tex="8.8\text{ g}" />) শুষ্ক বরফ (কঠিন <MathInline tex="\text{CO}_2" />)
        গ্যাসে পরিণত করলে দেখা যায়, দ্বিতীয় পাত্রে গ্যাসের আয়তন ঠিক <strong>দ্বিগুণ</strong> হয়েছে।
      </p>

      <Callout type="info" title="অ্যাভোগাড্রো সূত্র (Avogadro's Law)">
        <p>
          <strong>স্থির তাপমাত্রা ও চাপে কোনো গ্যাসের আয়তন (<MathInline tex="V" />) ওই গ্যাসের পরিমাণ বা মোল সংখ্যার
          (<MathInline tex="n" />) সমানুপাতিক।</strong> অর্থাৎ, একই তাপমাত্রা ও চাপে সমআয়তন সকল আদর্শ গ্যাসে সমান সংখ্যক
          অণু থাকে—গ্যাসটি ভারী হোক বা হালকা হোক!
        </p>
      </Callout>

      <MathBlock tex="V \propto n \implies \frac{V_1}{n_1} = \frac{V_2}{n_2} \quad (\text{যখন } P \text{ ও } T \text{ স্থির})" />

      <Callout type="tip" title="গভীর প্রশ্ন: চাপ স্থির রেখে আয়তন বাড়তে হলে পাত্রটি কেমন হতে হবে?">
        <p>
          অ্যাভোগাড্রো সূত্রে (এবং চার্লসের সূত্রে) <strong>চাপ স্থির রেখে আয়তন বাড়তে হলে</strong> পাত্রটিতে অবশ্যই
          একটি <strong>নড়তে বা প্রসারিত হতে পারে এমন অংশ</strong> থাকতেই হবে—যেমন চলমান পিস্টনযুক্ত সিলিন্ডার, বেলুন বা
          আমাদের ফুসফুস!
        </p>
        <p>
          ভেতরে বাড়তি গ্যাস (<MathInline tex="n" />) ঢোকালে প্রথম মুহূর্তে ভেতরের চাপ সামান্য বেড়ে পিস্টনকে ওপরে ঠেলে
          দেয়, যতক্ষণ না আয়তন বেড়ে গিয়ে ভেতর-বাইরের চাপ আবার সমান (<MathInline tex="1\text{ atm}" />) হয়। কিন্তু পাত্রটি
          যদি <strong>শক্ত লোহার সিলিন্ডার</strong> হতো, তবে আয়তন বাড়তে না পেরে <strong>চাপ বেড়ে যেত (<MathInline tex="P \propto n" />)</strong>!
        </p>
      </Callout>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>পাত্রের ধরন</th>
              <th>কী স্থির থাকে?</th>
              <th>মোল সংখ্যা (<MathInline tex="n" />) বাড়ালে কী হয়?</th>
              <th>সম্পর্ক</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>চলমান পিস্টন / বেলুন</strong> (নমনীয়)</td>
              <td>চাপ (<MathInline tex="P" />) ও তাপমাত্রা (<MathInline tex="T" />)</td>
              <td>পিস্টন ওপরে উঠে <strong>আয়তন (<MathInline tex="V" />) বাড়ে</strong></td>
              <td className="font-mono"><MathInline tex="V \propto n" /> (অ্যাভোগাড্রো)</td>
            </tr>
            <tr>
              <td><strong>শক্ত লোহার সিলিন্ডার</strong> (দৃঢ়)</td>
              <td>আয়তন (<MathInline tex="V" />) ও তাপমাত্রা (<MathInline tex="T" />)</td>
              <td>আয়তন বাড়তে না পেরে <strong>চাপ (<MathInline tex="P" />) বাড়ে</strong></td>
              <td className="font-mono"><MathInline tex="P \propto n" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        নিচের সিমুলেশনে <strong>চলমান পিস্টন</strong> বনাম <strong>দৃঢ় সিলিন্ডার</strong> টগল করে এবং গ্যাস বদলে
        (<MathInline tex="\text{CO}_2, \text{O}_2, \text{H}_2" />) নিজের চোখে পার্থক্যটি দেখো:
      </p>

      <AvogadroPistonsSim isDark={isDark} />

      {/* ==================== SECTION 6 ==================== */}
      <Heading id="atom-vs-molecule">৬. অ্যাভোগাড্রো সংখ্যা, অণু বনাম পরমাণু ও গাণিতিক উদাহরণ</Heading>

      <p>
        যেকোনো পদার্থের <strong>১ মোল</strong> পরিমাণে ঠিক <strong><MathInline tex="6.022 \times 10^{23}" />টি</strong> কণা
        থাকে—একে <strong>অ্যাভোগাড্রো সংখ্যা (<MathInline tex="N_A" />)</strong> বলে। যেকোনো মোল রূপান্তরের জন্য নিচের
        মাস্টার চাবিকাঠিটি মনে রাখো:
      </p>

      <MathBlock tex="n = \frac{w}{M} = \frac{N}{N_A} = \frac{V_{\text{STP (L)}}}{22.414} = \frac{V_{\text{NTP (L)}}}{24.04} = \frac{V_{\text{SATP (L)}}}{24.789}" />

      <Callout type="analogy" title="সবচেয়ে বড় কনফিউশন: 32 g O₂-এ কেন 1×Nₐ অণু কিন্তু 2×Nₐ পরমাণু?">
        <p>
          একটি <strong>সিঙ্গেল জুতা</strong> হলো একটি অক্সিজেন <strong>পরমাণু (<MathInline tex="\text{O}" />)</strong>, যার ভর{' '}
          <MathInline tex="16" /> (পারমাণবিক ভর)। আর <strong>এক জোড়া জুতা</strong> হলো একটি অক্সিজেন{' '}
          <strong>অণু (<MathInline tex="\text{O}_2" />)</strong>, যার ভর <MathInline tex="16 + 16 = 32" /> (আণবিক ভর)।
        </p>
        <p>
          দুটি <MathInline tex="16\text{ g}" /> দলকে (<MathInline tex="1 \times N_A" /> পরমাণু +{' '}
          <MathInline tex="1 \times N_A" /> পরমাণু) জোড়া বেঁধে <MathInline tex="32\text{ g}" /> বানালে ভেতরে{' '}
          <strong>অণু (জোড়া) হয় <MathInline tex="1 \times N_A" />টি</strong>, কিন্তু <strong>মোট পরমাণু হয়{' '}
          <MathInline tex="2 \times N_A" />টি</strong>! তাই <MathInline tex="32\text{ g}" />-এর বিপরীতে{' '}
          <MathInline tex="1 \times N_A" /> বসালে বের হয় <strong>অণু</strong>, আর পরমাণু বের করতে হলে{' '}
          <MathInline tex="2 \times N_A" /> (অথবা <MathInline tex="16\text{ g}" />-এ <MathInline tex="1 \times N_A" />) বসাতে হয়।
        </p>
      </Callout>

      <AtomVsMoleculeVisual />

      <div className="space-y-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ৮ (গ্রাফাইট পেন্সিলের স্বাক্ষর): <MathInline tex="500" />টি স্বাক্ষর দিতে গ্রাফাইট পেন্সিলের{' '}
            <MathInline tex="55.6\text{ mg}" /> কার্বন খরচ হয়। প্রতিটি স্বাক্ষরে কতটি কার্বন পরমাণু খরচ হয়?
          </p>
          <MathBlock tex="N_1 = \frac{55.6 \times 10^{-3}\text{ g} \times 6.022 \times 10^{23}}{12\text{ g mol}^{-1} \times 500} = \mathbf{5.58 \times 10^{18}\text{টি পরমাণু}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ৯ (STP-তে <MathInline tex="1\text{ mL}" /> গ্যাসে অণু ও পরমাণু): STP-তে <MathInline tex="1\text{ mL}" />{' '}
            অক্সিজেন (<MathInline tex="\text{O}_2" />) গ্যাসে কতটি অণু ও কতটি পরমাণু থাকে?
          </p>
          <MathBlock tex="N_{\text{অণু}} = \frac{6.022 \times 10^{23}}{22414} = \mathbf{2.687 \times 10^{19}\text{টি অণু}}" />
          <p>
            <MathInline tex="\text{O}_2" /> দ্বিপরমাণুক হওয়ায় <strong>পরমাণুর সংখ্যা</strong>{' '}
            <MathInline tex="= 2 \times 2.687 \times 10^{19} = \mathbf{5.374 \times 10^{19}\text{টি পরমাণু}}" />।
            (ওজোন <MathInline tex="\text{O}_3" /> হলে <MathInline tex="3" /> দিয়ে এবং <MathInline tex="\text{NH}_3" /> হলে{' '}
            <MathInline tex="4" /> দিয়ে গুণ করতে হয়!)
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ১০ (একটি পরমাণুর ভর ও পানিতে পরমাণু গণনা): (ক) একটি <MathInline tex="\text{Na}" /> পরমাণুর ভর কত?
            (খ) <MathInline tex="5\text{ g}" /> পানিতে (<MathInline tex="\text{H}_2\text{O}" />) <MathInline tex="\text{H}" /> ও{' '}
            <MathInline tex="\text{O}" /> পরমাণু কয়টি?
          </p>
          <p>
            (ক) <MathInline tex="1" />টি <MathInline tex="\text{Na}" /> পরমাণুর ভর{' '}
            <MathInline tex="= \frac{23\text{ g}}{6.022 \times 10^{23}} = \mathbf{3.82 \times 10^{-23}\text{ g}}" />।
          </p>
          <p>
            (খ) <MathInline tex="5\text{ g}" /> পানিতে অণু <MathInline tex="= \frac{5}{18} \times 6.022 \times 10^{23} = 1.673 \times 10^{23}" />টি।
            তাই <MathInline tex="\text{O}" /> পরমাণু <MathInline tex="= \mathbf{1.673 \times 10^{23}}" />টি এবং{' '}
            <MathInline tex="\text{H}" /> পরমাণু <MathInline tex="= 2 \times 1.673 \times 10^{23} = \mathbf{3.346 \times 10^{23}}" />টি।
          </p>
        </div>
      </div>

      {/* ==================== SECTION 7 ==================== */}
      <Heading id="combined-ideal">৭. সমন্বয় সূত্র ও আদর্শ গ্যাস সমীকরণ (PV = nRT)</Heading>

      <SubHeading>(ক) বয়েল ও চার্লসের সমন্বয় সূত্র</SubHeading>

      <p>
        যখন নির্দিষ্ট পরিমাণ গ্যাসের (<MathInline tex="n" /> স্থির) চাপ (<MathInline tex="P" />) ও তাপমাত্রা (<MathInline tex="T" />)
        দুটোই একসাথে পরিবর্তিত হয়, তখন বয়েল (<MathInline tex="V \propto \frac{1}{P}" />) ও চার্লস (<MathInline tex="V \propto T" />)
        সমন্বয় করে পাই:
      </p>

      <MathBlock tex="V \propto \frac{T}{P} \implies \frac{PV}{T} = K \implies \frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}" />

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 my-3 space-y-2 text-sm">
        <p className="font-bold text-[var(--fg)]">
          উদাহরণ ১১ (সমন্বয় সূত্রে কঠিন বস্তু): <MathInline tex="20^\circ\text{C}" /> তাপমাত্রায় কঠিন বস্তুসহ গ্যাসের আয়তন{' '}
          <MathInline tex="0.12\text{ dm}^3\ (120\text{ cm}^3)" />। <MathInline tex="47^\circ\text{C}" /> তাপমাত্রায় চাপ
          দ্বিগুণ করলে কঠিন বস্তুসহ আয়তন হয় <MathInline tex="71.5\text{ cm}^3" />। কঠিন বস্তুটির আয়তন কত?
        </p>
        <MathBlock tex="\frac{P(120 - x)}{293} = \frac{2P(71.5 - x)}{320} \implies 320(120 - x) = 586(71.5 - x) \implies x = \mathbf{13.15\text{ cm}^3}" />
      </div>

      <SubHeading>(খ) আদর্শ গ্যাস সমীকরণ (<MathInline tex="PV = nRT" />)</SubHeading>

      <p>
        বয়েল (<MathInline tex="V \propto \frac{1}{P}" />), চার্লস (<MathInline tex="V \propto T" />) এবং অ্যাভোগাড্রো
        (<MathInline tex="V \propto n" />)—তিনটি মূল সূত্রকে একসাথে জুড়লে পাই <strong>আদর্শ গ্যাস সমীকরণ</strong>:
      </p>

      <MathBlock tex="V \propto \frac{nT}{P} \implies \mathbf{PV = nRT}" />

      <p>
        যেখানে <MathInline tex="R" /> হলো <strong>সার্বজনীন বা মোলার গ্যাস ধ্রুবক</strong>।{' '}
        <MathInline tex="1\text{ mol}" /> গ্যাসের জন্য <MathInline tex="PV_m = RT" />, আর <MathInline tex="8\text{ g He}" />{' '}
        (<MathInline tex="n = \frac{8}{4} = 2\text{ mol}" />)-এর জন্য <MathInline tex="PV = 2RT" />। বাস্তব গ্যাসগুলো{' '}
        <strong>নিম্ন চাপ ও উচ্চ তাপমাত্রায়</strong> এই সমীকরণটি সবচেয়ে ভালো মেনে চলে।
      </p>

      <IdealGasChamberSim isDark={isDark} />

      {/* ==================== SECTION 8 ==================== */}
      <Heading id="gas-constant-boltzmann">৮. মোলার গ্যাস ধ্রুবক (R) ও বোল্টজম্যান ধ্রুবক (k)</Heading>

      <p>
        একই তাপমাত্রা ও চাপে যেকোনো ১ মোল গ্যাসের আয়তন সমান হওয়ায় সব গ্যাসের জন্য <MathInline tex="R" />-এর মান হুবহু
        একই থাকে। এর ভৌত তাৎপর্য ও মাত্রা আসে সমীকরণটি থেকেই:
      </p>

      <MathBlock tex="R = \frac{PV}{nT} = \frac{\text{বল}}{(\text{দৈর্ঘ্য})^2} \times (\text{দৈর্ঘ্য})^3 \times \frac{1}{\text{মোল} \times \text{কেলভিন}} = \frac{\text{কাজ (বা শক্তি)}}{\text{মোল} \times \text{কেলভিন}}" />

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong>ভৌত তাৎপর্য:</strong> স্থির চাপে <MathInline tex="1\text{ mol}" /> আদর্শ গ্যাসের তাপমাত্রা <MathInline tex="1\text{ K}" /> বৃদ্ধি করলে গ্যাসের আয়তন বৃদ্ধির ফলে যে পরিমাণ <strong>কাজ</strong> হয়, তা-ই <MathInline tex="R" />।</li>
        <li><strong>মাত্রা:</strong> <MathInline tex="[R] = [ML^2T^{-2}\text{ mol}^{-1}\text{K}^{-1}]" /> (যেখানে চাপের মাত্রা <MathInline tex="[P] = [ML^{-1}T^{-2}]" />)।</li>
        <li>
          <strong>বোল্টজম্যান ধ্রুবক (<MathInline tex="k" />):</strong> প্রতি <strong>একটি মাত্র অণুর</strong> জন্য গ্যাস
          ধ্রুবকের মানকে বোল্টজম্যান ধ্রুবক বলে: <MathInline tex="k = \frac{R}{N_A}" />।
        </li>
      </ul>

      <p>
        নিচের ইন্টারেক্টিভ একক ম্যাচারে ৫টি এককে ক্লিক করে <MathInline tex="R" />-এর প্রমাণ, সঠিক{' '}
        <MathInline tex="(P, V, M)" /> একক এবং <MathInline tex="k" />-এর মান মিলিয়ে নাও:
      </p>

      <GasConstantUnitMatcher />

      {/* ==================== SECTION 9 ==================== */}
      <Heading id="molar-mass-density">৯. আণবিক ভর, ঘনত্ব, ৫টি শর্টকাট ও উচ্চতর সমস্যা</Heading>

      <p>
        <MathInline tex="PV = nRT" /> সমীকরণে <MathInline tex="n = \frac{w}{M}" /> এবং ঘনত্ব{' '}
        <MathInline tex="d = \frac{w}{V}" /> বসিয়ে আমরা দুটি অসাধারণ কাজের সূত্র পাই:
      </p>

      <MathBlock tex="M = \frac{wRT}{PV} \qquad \text{এবং} \qquad d = \frac{PM}{RT} \quad \left(\text{বা } M = \frac{dRT}{P}\right)" />

      <Callout type="tip" title="ঘনত্বের জাদুর একক সমতা ও ৫টি সুপার শর্টকাট">
        <p>
          সবসময় মনে রেখো: <strong><MathInline tex="1\text{ g L}^{-1} = 1\text{ kg m}^{-3}" /></strong> (কারণ{' '}
          <MathInline tex="\frac{1000\text{ g}}{1000\text{ L}} = 1\text{ g L}^{-1}" />)!
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li><strong>খোলা পাত্রে (চাপ <MathInline tex="P" /> ও আয়তন <MathInline tex="V" /> স্থির):</strong> <MathInline tex="n_1 T_1 = n_2 T_2" /> এবং <MathInline tex="w_1 T_1 = w_2 T_2" /></li>
          <li><strong>একই গ্যাসের সমন্বিত ঘনত্ব সূত্র:</strong> <MathInline tex="\frac{P_1}{d_1 T_1} = \frac{P_2}{d_2 T_2}" /></li>
          <li><strong>একই <MathInline tex="P, T" />-তে ভিন্ন গ্যাস:</strong> <MathInline tex="\frac{d_1}{d_2} = \frac{M_1}{M_2}" /> (ভারী গ্যাসের ঘনত্ব বেশি)</li>
          <li><strong>স্থির চাপে:</strong> <MathInline tex="d_1 T_1 = d_2 T_2" /></li>
          <li><strong>স্থির তাপমাত্রায়:</strong> <MathInline tex="\frac{d_1}{P_1} = \frac{d_2}{P_2}" /></li>
        </ol>
      </Callout>

      <p>
        নিচের খোলা পাত্রের সিমুলেশনে তাপমাত্রা বাড়িয়ে দেখো কীভাবে চাপ-আয়তন স্থির রাখতে গ্যাস বেরিয়ে যায় (
        <MathInline tex="w_1 T_1 = w_2 T_2" />) এবং গ্যাস বদলালে ঘনত্ব (<MathInline tex="d = \frac{PM}{RT}" />) পরিবর্তিত হয়:
      </p>

      <OpenVesselEscapeSim isDark={isDark} />

      <div className="space-y-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ১২ (পরীক্ষার হলে বাতাসের ভর): <MathInline tex="20\text{ m} \times 10\text{ m} \times 5\text{ m}" />{' '}
            আয়তনের হলে <MathInline tex="30^\circ\text{C}" /> তাপমাত্রায় কত কেজি বাতাস আছে? (বাতাসের গড় আণবিক ভর{' '}
            <MathInline tex="29\text{ g mol}^{-1}" />)
          </p>
          <p className="text-[var(--muted)]">
            SI এককে: <MathInline tex="V = 1000\text{ m}^3" />, <MathInline tex="P = 101325\text{ Pa}" />,{' '}
            <MathInline tex="T = 303\text{ K}" />, <MathInline tex="M = 29 \times 10^{-3}\text{ kg mol}^{-1}" />,{' '}
            <MathInline tex="R = 8.314\text{ J mol}^{-1}\text{K}^{-1}" />।
          </p>
          <MathBlock tex="w = \frac{PMV}{RT} = \frac{101325 \times 29 \times 10^{-3} \times 1000}{8.314 \times 303} = \mathbf{1166.44\text{ kg}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ১৩ (দুই গ্যাসের মিশ্রণের মোট চাপ): <MathInline tex="5\text{ L}" /> পাত্রে <MathInline tex="4\text{ g H}_2" /> ও{' '}
            <MathInline tex="7\text{ g N}_2" /> গ্যাস <MathInline tex="50^\circ\text{C}" /> তাপমাত্রায় রাখলে মোট চাপ কত?
          </p>
          <p className="text-[var(--muted)]">
            মোট মোল <MathInline tex="n = \frac{4}{2} + \frac{7}{28} = 2 + 0.25 = 2.25\text{ mol}" />, <MathInline tex="T = 323\text{ K}" />।
          </p>
          <MathBlock tex="P = \frac{nRT}{V} = \frac{2.25 \times 0.0821 \times 323}{5} = \mathbf{11.93\text{ atm}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ১৪ (খোলা পাত্র থেকে নির্গত গ্যাস): একটি খোলা পাত্রে <MathInline tex="27^\circ\text{C}" />-এ{' '}
            <MathInline tex="18.5\text{ g O}_2" /> আছে। <MathInline tex="32^\circ\text{C}" /> করলে চাপ ও আয়তন স্থির থেকে কত
            গ্রাম গ্যাস বেরিয়ে যাবে?
          </p>
          <MathBlock tex="w_2 = \frac{w_1 T_1}{T_2} = \frac{18.5 \times 300}{305} = 18.197\text{ g} \implies \Delta w = 18.5 - 18.197 = \mathbf{0.303\text{ g}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
          <p className="font-bold text-[var(--fg)]">
            উদাহরণ ১৫ (ঘনত্ব থেকে অজানা গ্যাস শনাক্তকরণ): <MathInline tex="15^\circ\text{C}" /> ও{' '}
            <MathInline tex="736\text{ mm(Hg)}" /> চাপে একটি গ্যাসের ঘনত্ব <MathInline tex="5.38\text{ g L}^{-1}" />।
            গ্যাসটির আণবিক ভর ও পরিচয় নির্ণয় করো।
          </p>
          <MathBlock tex="M = \frac{dRT}{P} = \frac{5.38 \times 0.08206 \times 288}{736/760} = \mathbf{131.3\text{ g mol}^{-1}} \implies \text{জেনন }(\text{Xe})" />
        </div>
      </div>

      {/* ==================== SECTION 10: QUIZ ==================== */}
      <Heading id="quiz">১০. অনুশীলন কুইজ</Heading>
      <QuizSection questions={LECTURE_02_QUIZ} title="লেকচার ২ — নিজেকে যাচাই করো (২৪টি প্রশ্ন)" />
    </article>
  );
}
