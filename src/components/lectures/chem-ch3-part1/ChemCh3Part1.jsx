"use client";

import React from 'react';
import { MathInline, MathBlock } from './MathText.jsx';
import Callout from './Callout.jsx';
import QuizSection from './QuizSection.jsx';
import ShellsAndOrbitals3D from './ShellsAndOrbitals3D.jsx';
import PeriodicFoundationSim from './PeriodicFoundationSim.jsx';
import MainBookDeepDiveSim from './MainBookDeepDiveSim.jsx';

function SectionHeading({ id, step, title, subtitle }) {
  return (
    <div id={id} className="scroll-mt-24 pt-10 pb-3 mb-5 border-b border-[var(--card-border)]">
      {step && (
        <span className="inline-block px-2.5 py-0.5 mb-2 rounded-full text-xs font-semibold bg-[var(--primary)]/15 text-[var(--primary)]">
          {step}
        </span>
      )}
      <h2 className="text-xl sm:text-2xl font-bold text-[var(--fg)] tracking-tight">{title}</h2>
      {subtitle && <p className="text-sm text-[var(--muted)] mt-1">{subtitle}</p>}
    </div>
  );
}

export default function ChemCh3Part1({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Hero Header */}
      <header className="rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium mb-3">
          <span className="px-2.5 py-1 rounded-full bg-[var(--primary)] text-[var(--primary-fg)]">
            HSC রসায়ন ১ম পত্র
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[var(--card)] border border-[var(--card-border)] text-[var(--muted)]">
            অধ্যায় ৩ · পর্ব ১ (অনুচ্ছেদ ৩.১ ও ৩.১.১)
          </span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-[var(--success)]">
            ৩টি ইন্টারেক্টিভ অ্যানিমেশন + কুইজ
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          মৌলের পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধন: পর্যায় সারণির ভিত্তি, ৩ডি অরবিটাল ও ইলেকট্রন বিন্যাস
        </h1>

        <p className="mt-3 text-sm sm:text-base text-[var(--muted)] max-w-3xl">
          মূল বইয়ের পৃষ্ঠা ৩২০–৩২৭ এবং কনসেপ্ট বুকের দরকারি অংশ মিলিয়ে একদম শূন্য থেকে ধাপে ধাপে সাজানো ক্লাস নোট।
          পড়ার সাথে সাথে নিচের ৩ডি অরবিটাল ঘোরান, স্লাইডার টানুন আর ট্যাব বদলে প্রতিটি নিয়ম চোখের সামনে দেখুন।
        </p>
      </header>

      {/* PART 0 */}
      <SectionHeading
        id="part-0"
        step="শুরু · মূল বই পৃ. ৩২০"
        title="পরিচিতি: পর্যায় সারণি কেন পড়ব?"
        subtitle="১১৮টি মৌলকে আলাদা করে মুখস্থ না করে একটি সুশৃঙ্খল মানচিত্রে বোঝার উপায়"
      />

      <p>
        ২০২১ সাল পর্যন্ত আবিষ্কৃত ও <strong>IUPAC</strong> কর্তৃক স্বীকৃত মৌলের সংখ্যা <strong>১১৮টি</strong>।
        একজন শিক্ষার্থীর পক্ষে আলাদাভাবে ১১৮টি মৌলের গঠন, ধর্ম ও বিক্রিয়া মুখস্থ রাখা প্রায় অসম্ভব।
      </p>

      <p>
        কিন্তু প্রকৃতিতে একটি দারুণ মিল দেখা যায়—<strong>Li, Na, K, Rb, Cs</strong>-এর ধর্ম যেমন নিজেদের মধ্যে
        প্রায় একই, তেমনি <strong>F, Cl, Br, I</strong>-এর ধর্মও নিজেদের মধ্যে একই রকম। তাই একই ধর্মসম্পন্ন মৌলগুলোকে
        একই দলে সাজিয়ে তৈরি হয়েছে <strong>পর্যায় সারণি</strong>।
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)] bg-[var(--surface)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>অধ্যায়ের মূল পর্যায়বৃত্ত ধর্ম</th>
              <th>একদম সহজ ভাষায় এর মানে কী?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">পরমাণুর আকার</td>
              <td>একটি পরমাণু কতটা বড় বা ছোট</td>
            </tr>
            <tr>
              <td className="font-semibold">আয়নীকরণ বিভব / শক্তি</td>
              <td>পরমাণু থেকে ১টি ইলেকট্রন ছাড়িয়ে নিতে কতটা শক্তি লাগে</td>
            </tr>
            <tr>
              <td className="font-semibold">ইলেকট্রন আসক্তি</td>
              <td>একটি বাড়তি ইলেকট্রন যুক্ত হওয়ার সময় পরমাণু কতটা শক্তি ছাড়ে</td>
            </tr>
            <tr>
              <td className="font-semibold">তড়িৎ ঋণাত্মকতা</td>
              <td>বন্ধনে শেয়ার করা ইলেকট্রন নিজের দিকে টেনে রাখার ক্ষমতা</td>
            </tr>
            <tr>
              <td className="font-semibold">ধাতব ধর্ম, গলনাঙ্ক ও স্ফুটনাঙ্ক</td>
              <td>ইলেকট্রন ছাড়ার প্রবণতা এবং কত তাপমাত্রায় গলে বা ফোটে</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* PART 1 */}
      <SectionHeading
        id="part-1"
        step="ধাপ ১ · ফিজিক্সের ৩ডি ভিউ"
        title="পরমাণুর আসল ৩ডি ছবি: শক্তিস্তর, উপশক্তিস্তর ও অরবিটাল"
        subtitle="খাতার চ্যাপ্টা গোলকের বদলে বাস্তব কোয়ান্টাম ফিজিক্সে ইলেকট্রন কীভাবে থাকে"
      />

      <p>
        খাতায় আঁকার সুবিধার জন্য আমরা পরমাণুকে সূর্যের চারপাশে গ্রহের মতো চ্যাপ্টা গোল রিং হিসেবে আঁকি। কিন্তু বাস্তব
        কোয়ান্টাম ফিজিক্সে ইলেকট্রন কোনো সরু রাস্তায় ঘোরে না—সে নিউক্লিয়াসের চারপাশে <strong>ত্রিমাত্রিক (3D) মেঘের</strong> মতো ছড়িয়ে থাকে।
      </p>

      <Callout type="analogy" title="৪-তলা বিল্ডিং উপমা (কখনোই আর গোলাবে না!)">
        <p>
          পরমাণুকে একটি <strong>৪-তলা বিল্ডিং</strong> ভাবুন, যার একদম কেন্দ্রে আছে ধনাত্মক চার্জের <strong>নিউক্লিয়াস (+)</strong>:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>প্রধান শক্তিস্তর (<MathInline tex="n = 1, 2, 3, 4" /> বা K, L, M, N):</strong> বিল্ডিংয়ের একেকটি <strong>তলা</strong>।
            <MathInline tex="n" /> যত বড়, তলাটি নিউক্লিয়াস থেকে তত দূরে এবং জায়গা তত বড়।
          </li>
          <li>
            <strong>উপশক্তিস্তর (<MathInline tex="s, p, d, f" />):</strong> ওই তলার ভেতরের <strong>আলাদা ডিজাইনের ফ্ল্যাট</strong>—যা মেঘের ৩ডি আকৃতি ঠিক করে।
          </li>
          <li>
            <strong>অরবিটাল (<MathInline tex="p_x, p_y, p_z\dots" />):</strong> ফ্ল্যাটের ভেতরের <strong>একেকটি রুম</strong>। প্রতি রুমে সর্বোচ্চ মাত্র <strong>২টি ইলেকট্রন</strong> থাকতে পারে।
          </li>
        </ul>
      </Callout>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)] bg-[var(--surface)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>উপশক্তিস্তর</th>
              <th>কোড (<MathInline tex="l" />)</th>
              <th>আসল ৩ডি আকৃতি</th>
              <th>অরবিটাল (রুম)</th>
              <th>সর্বোচ্চ ইলেকট্রন (রুম × ২)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono font-bold text-[var(--primary)]">s</td>
              <td className="font-mono">l = 0</td>
              <td>গোলকাকার (বলের মতো)</td>
              <td>১টি</td>
              <td className="font-semibold">২টি</td>
            </tr>
            <tr>
              <td className="font-mono font-bold text-[var(--success)]">p</td>
              <td className="font-mono">l = 1</td>
              <td>ডাম্বেল আকৃতি (<MathInline tex="p_x, p_y, p_z" />)</td>
              <td>৩টি</td>
              <td className="font-semibold">৬টি</td>
            </tr>
            <tr>
              <td className="font-mono font-bold text-[var(--warning)]">d</td>
              <td className="font-mono">l = 2</td>
              <td>ডাবল ডাম্বেল / ৪-পাপড়ি ফুল (ও <MathInline tex="d_{z^2}" /> ডোনাট)</td>
              <td>৫টি</td>
              <td className="font-semibold">১০টি</td>
            </tr>
            <tr>
              <td className="font-mono font-bold text-[var(--purple)]">f</td>
              <td className="font-mono">l = 3</td>
              <td>জটিল ৮-পাপড়ি ত্রিমাত্রিক ফুল</td>
              <td>৭টি</td>
              <td className="font-semibold">১৪টি</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm text-[var(--muted)]">
        <strong>প্রতীক ডিকোড:</strong> <MathInline tex="n" /> = প্রধান কোয়ান্টাম সংখ্যা (কক্ষ নম্বর),{' '}
        <MathInline tex="l" /> = সহকারী কোয়ান্টাম সংখ্যা (উপস্তরের আকৃতির কোড), এবং{' '}
        <MathInline tex="2n^2" /> = একটি পুরো প্রধান কক্ষে সর্বোচ্চ ইলেকট্রন ধারণক্ষমতা (যেমন{' '}
        <MathInline tex="n=3" /> হলে <MathInline tex="2 \times 3^2 = 18" />টি)।
      </p>

      <ShellsAndOrbitals3D isDark={isDark} />

      {/* PART 2 */}
      <SectionHeading
        id="part-2"
        step="ধাপ ২ · আউফবাউ ও (n+l) নিয়ম"
        title="ইলেকট্রন কীভাবে ঢোকে? কেন 4s আগে ভরে, তারপর 3d?"
        subtitle="উপস্তরের সিট সংখ্যা, (n+l) সূত্র, অনুপ্রবেশ ফিজিক্স ও হোটেল রুম ভাড়া উপমা"
      />

      <p>
        <strong>আউফবাউ (Aufbau)</strong> শব্দের অর্থ <em>কম থেকে বেশি শক্তিতে গড়ে তোলা</em>। ইলেকট্রন সবসময় আগে কম
        শক্তির উপকক্ষে ঢোকে। কিন্তু একটি দারুণ প্রশ্ন অনেকের মাথায় আসে:
      </p>

      <p className="font-semibold text-[var(--primary)]">
        "৩p-এর পর যদি ৪s-এ ইলেকট্রন যায়, তাহলে ৪s-এই সব ইলেকট্রন না বসে ২১তম ইলেকট্রনটি ৩d-তে কেন যায়?"
      </p>

      <p>
        উত্তর একদম সোজা—<strong>কারণ <MathInline tex="4s" />-এ মাত্র ২টির বেশি ইলেকট্রন বসানোর জায়গাই নেই!</strong>{' '}
        আর্গন (<MathInline tex="\text{Ar}, Z=18" />)-এ <MathInline tex="3p^6" /> পূর্ণ হওয়ার পর ১৯তম (<MathInline tex="\text{K}" />)
        ও ২০তম (<MathInline tex="\text{Ca}" />) ইলেকট্রন এসে <MathInline tex="4s" />-এর ২টি সিটই <strong>হাউসফুল</strong> করে ফেলে।
      </p>

      <p>
        এরপর ২১তম ইলেকট্রন (<MathInline tex="\text{Sc}, Z=21" />)-এর সামনে দুটি ফাঁকা ঘর থাকে: <MathInline tex="3d" /> আর{' '}
        <MathInline tex="4p" />। কোনটির শক্তি কম তা বের করার নিয়ম হলো <strong><MathInline tex="(n + l)" /> নিয়ম</strong>:
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)] bg-[var(--surface)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>উপকক্ষ</th>
              <th><MathInline tex="n" /> (তলা)</th>
              <th><MathInline tex="l" /> (কোড)</th>
              <th>শক্তি (<MathInline tex="n + l" />)</th>
              <th>কোনটা আগে ভরবে?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono font-bold text-[var(--primary)]">4s</td>
              <td className="font-mono">4</td>
              <td className="font-mono">0</td>
              <td className="font-mono font-bold">4 + 0 = 4</td>
              <td><strong>১ম</strong> — শক্তি সবচেয়ে কম (আগে ২টি সিট ভরে হাউসফুল হয়)</td>
            </tr>
            <tr>
              <td className="font-mono font-bold text-[var(--warning)]">3d</td>
              <td className="font-mono">3</td>
              <td className="font-mono">2</td>
              <td className="font-mono font-bold">3 + 2 = 5</td>
              <td><strong>২য়</strong> — <MathInline tex="n+l" /> সমান হলে ছোট <MathInline tex="n" /> (3) আগে ভরে!</td>
            </tr>
            <tr>
              <td className="font-mono font-bold text-[var(--success)]">4p</td>
              <td className="font-mono">4</td>
              <td className="font-mono">1</td>
              <td className="font-mono font-bold">4 + 1 = 5</td>
              <td><strong>৩য়</strong> — <MathInline tex="n = 4" /> বড়, তাই <MathInline tex="3d" /> ভরার পর ভরে</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="analogy" title="১ মিনিটের হোটেল ভাড়া উদাহরণ (কখনো ভুলবেন না!)">
        <p>ধরুন ১৮ জন অতিথি (<MathInline tex="\text{Ar}" />) আগের রুমগুলো ভরে ফেলেছে। এবার সামনে ৩টি রুম খালি:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong><MathInline tex="4s" /> রুম:</strong> ভাড়া ৪ টাকা, কিন্তু সিট মাত্র <strong>২টি</strong>।</li>
          <li><strong><MathInline tex="3d" /> রুম (৩য় তলায়):</strong> ভাড়া ৫ টাকা, সিট <strong>১০টি</strong>।</li>
          <li><strong><MathInline tex="4p" /> রুম (৪র্থ তলায়):</strong> ভাড়া ৫ টাকা, সিট <strong>৬টি</strong>।</li>
        </ul>
        <p>
          তাই ১৯তম (<MathInline tex="\text{K}" />) ও ২০তম (<MathInline tex="\text{Ca}" />) অতিথি আগে সস্তা{' '}
          <strong><MathInline tex="4s" />-এর ২টি সিট হাউসফুল করে</strong>। এরপর ২১তম (<MathInline tex="\text{Sc}" />) থেকে
          ৩০তম (<MathInline tex="\text{Zn}" />) অতিথি সমান ভাড়া দেখে কম সিঁড়ি ভেঙে ৩য় তলার <strong><MathInline tex="3d" />-এর ১০টি সিট</strong> ভরে।
          সবশেষে ৩১তম (<MathInline tex="\text{Ga}" />) থেকে ৩৬তম (<MathInline tex="\text{Kr}" />) অতিথি ওঠে ৪র্থ তলার <strong><MathInline tex="4p" /></strong> রুমে!
        </p>
      </Callout>

      <p>
        <strong>বাস্তব ফিজিক্সে কেন <MathInline tex="4s" />-এর শক্তি কম?</strong> ওপরের ৩ডি অ্যানিমেশনের{' '}
        <strong>৩য় ট্যাবে</strong> দেখুন: গোলকাকার হওয়ার কারণে <MathInline tex="4s" /> মেঘের একটি ছোট ঢেউ নিউক্লিয়াসের
        খুব কাছে ঢুকে পড়ে (একে বলে <strong>অনুপ্রবেশ / Penetration</strong>)। তাই এটি নিউক্লিয়াসের আকর্ষণ বেশি পায়, আর
        বেশি আকর্ষণ মানেই <strong>কম শক্তি</strong>!
      </p>

      <MathBlock tex="1s \to 2s \to 2p \to 3s \to 3p \to 4s \to 3d \to 4p \to 5s \to 4d \to 5p \to 6s \to 4f \to 5d \to 6p \to 7s \to 5f \to 6d \to 7p \to 8s" />

      <Callout type="tip" title="অর্ধপূর্ণ ও পূর্ণ d-উপকক্ষের স্থিতিশীলতার ব্যতিক্রম (Cr, Cu, Ag)">
        <p>
          প্রকৃতিতে অর্ধপূর্ণ (<MathInline tex="d^5" />) এবং সম্পূর্ণ পূর্ণ (<MathInline tex="d^{10}" />) উপকক্ষ অতিরিক্ত স্থিতিশীল হয়। তাই:
        </p>
        <ul className="list-disc pl-5 space-y-1 font-mono text-xs sm:text-sm">
          <li>Cr (Z=24): [Ar] 3d⁴ 4s² না হয়ে → <strong>[Ar] 3d⁵ 4s¹</strong></li>
          <li>Cu (Z=29): [Ar] 3d⁹ 4s² না হয়ে → <strong>[Ar] 3d¹⁰ 4s¹</strong></li>
          <li>Ag (Z=47): [Kr] 4d⁹ 5s² না হয়ে → <strong>[Kr] 4d¹⁰ 5s¹</strong></li>
        </ul>
      </Callout>

      <PeriodicFoundationSim isDark={isDark} />

      {/* PART 3 */}
      <SectionHeading
        id="part-3"
        step="ধাপ ৩ · পর্যায়বৃত্তির আসল রহস্য"
        title="ধর্ম কেন বাম থেকে ডানে পাল্টায়, আবার ফিরে আসে ও গ্রুপে এক থাকে?"
        subtitle="পেঁয়াজের খোসা উপমা, ৩য় ও ৪র্থ পর্যায়ের পূর্ণ বিশ্লেষণ এবং পর্যায় সারণির সংজ্ঞা"
      />

      <Callout type="analogy" title="পেঁয়াজ ও ক্যালেন্ডার উপমা">
        <p>
          পরমাণুকে একটি <strong>পেঁয়াজের</strong> মতো ভাবুন। দুটি পরমাণু যখন বিক্রিয়া করতে আসে, তখন ভেতরের কক্ষগুলোর
          মধ্যে ধাক্কা লাগে না—সবার আগে মুখোমুখি হয় <strong>সবচেয়ে বাইরের কক্ষ (যোজ্যতা স্তর)</strong>।
        </p>
        <p>
          প্রতিটি পরমাণু চায় তার বাইরের কক্ষে <strong>৮টি ইলেকট্রন</strong> পূর্ণ করে শান্ত হতে। যাদের বাইরে ১–২টি থাকে,
          তারা সহজেই সেগুলো ছেড়ে দিয়ে <strong>ধাতু</strong> হয়; যাদের ৬–৭টি থাকে, তারা ১–২টি কেড়ে নিয়ে <strong>অধাতু</strong> হয়;
          আর যাদের ৮টি ভরা, তারা <strong>নিষ্ক্রিয় গ্যাস</strong>!
        </p>
        <p>
          ঠিক ক্যালেন্ডারের মতো—সাত দিন পরপর যেমন আবার শুক্রবার ফিরে আসে, তেমনি একটি কক্ষ পূর্ণ হয়ে নতুন কক্ষ শুরু
          হলেই আবার বাইরে <strong>১টি ইলেকট্রন</strong> ফিরে আসে এবং একই ধর্মের <strong>পুনরাবৃত্তি</strong> ঘটে।
        </p>
      </Callout>

      <h3 className="text-lg font-bold mt-6 mb-2">৩য় পর্যায়ে বাম থেকে ডানে পরিবর্তন (৮টি মৌল)</h3>
      <div className="overflow-x-auto my-3 rounded-xl border border-[var(--card-border)] bg-[var(--surface)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>মৌল</th>
              <th><MathInline tex="Z" /></th>
              <th>কক্ষ ভাগ (১ম, ২য়, ৩য়)</th>
              <th>বাইরের কক্ষে</th>
              <th>কী করতে চায় ও ধর্ম</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="font-semibold">Na (সোডিয়াম)</td><td>11</td><td className="font-mono">2, 8, <strong>1</strong></td><td>১টি</td><td>১টি ছাড়ে → তীব্র ক্ষার ধাতু</td></tr>
            <tr><td className="font-semibold">Mg (ম্যাগনেসিয়াম)</td><td>12</td><td className="font-mono">2, 8, <strong>2</strong></td><td>২টি</td><td>২টি ছাড়ে → মৃৎক্ষার ধাতু</td></tr>
            <tr><td className="font-semibold">Al (অ্যালুমিনিয়াম)</td><td>13</td><td className="font-mono">2, 8, <strong>3</strong></td><td>৩টি</td><td>৩টি ছাড়ে → কম তীব্র ধাতু</td></tr>
            <tr><td className="font-semibold">Si (সিলিকন)</td><td>14</td><td className="font-mono">2, 8, <strong>4</strong></td><td>৪টি</td><td>শেয়ার করে → অপধাতু</td></tr>
            <tr><td className="font-semibold">P (ফসফরাস)</td><td>15</td><td className="font-mono">2, 8, <strong>5</strong></td><td>৫টি</td><td>৩টি নিতে/শেয়ার করতে চায় → অধাতু</td></tr>
            <tr><td className="font-semibold">S (সালফার)</td><td>16</td><td className="font-mono">2, 8, <strong>6</strong></td><td>৬টি</td><td>২টি নেয় → অধাতু</td></tr>
            <tr><td className="font-semibold">Cl (ক্লোরিন)</td><td>17</td><td className="font-mono">2, 8, <strong>7</strong></td><td>৭টি</td><td>১টি কাড়তে মরিয়া → তীব্র অধাতু (হ্যালোজেন)</td></tr>
            <tr><td className="font-semibold">Ar (আর্গন)</td><td>18</td><td className="font-mono">2, 8, <strong>8</strong></td><td>৮টি</td><td>পূর্ণ ও শান্ত → নিষ্ক্রিয় গ্যাস</td></tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-lg font-bold mt-6 mb-2">৪র্থ পর্যায়ের মজার টুইস্ট (১৮টি মৌল — ৩টি ভাগে)</h3>
      <p>
        আর্গন (<MathInline tex="Z=18" />)-এর পরই নতুন ৪র্থ কক্ষ চালু হয়ে <strong>পটাশিয়াম (<MathInline tex="\text{K}: 2, 8, 8, \mathbf{1}" />)</strong> আসে—যা
        ঠিক সোডিয়ামের মতোই তীব্র ধাতু! কিন্তু ৪র্থ পর্যায়ে মৌল ৮টি নয়, <strong>১৮টি</strong>:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--surface)] p-4">
          <div className="text-xs font-semibold text-[var(--primary)] mb-1">ভাগ ১: শুরুর ২টি (s-ব্লক)</div>
          <div className="font-bold text-sm mb-2">K(19) ও Ca(20)</div>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            <MathInline tex="\text{K}: 2,8,8,\mathbf{1}" /> ও <MathInline tex="\text{Ca}: 2,8,8,\mathbf{2}" />।
            বাইরের ৪র্থ কক্ষে ১ ও ২টি ইলেকট্রন বসে—যথাক্রমে ক্ষার ও মৃৎক্ষার ধাতু।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--surface)] p-4">
          <div className="text-xs font-semibold text-[var(--warning)] mb-1">ভাগ ২: মাঝের ১০টি (d-ব্লক)</div>
          <div className="font-bold text-sm mb-2">Sc(21) থেকে Zn(30)</div>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            নতুন ইলেকট্রন ভেতরের ৩য় কক্ষে (<MathInline tex="3d" />) ঢোকে (<MathInline tex="9 \to 18" />)। বাইরের ৪র্থ কক্ষে ১–২টিই
            থেকে যাওয়ায় <strong>সবকটিই ধাতু</strong> (যেমন <MathInline tex="\text{Fe}: 2,8,14,2" />)!
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--surface)] p-4">
          <div className="text-xs font-semibold text-[var(--success)] mb-1">ভাগ ৩: শেষের ৬টি (p-ব্লক)</div>
          <div className="font-bold text-sm mb-2">Ga(31) থেকে Kr(36)</div>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            আবার বাইরের ৪র্থ কক্ষে (<MathInline tex="4p" />) ইলেকট্রন ঢোকে (<MathInline tex="3 \to 8" />)। অপধাতু{' '}
            <MathInline tex="\text{Ge}" />, হ্যালোজেন <MathInline tex="\text{Br}" /> হয়ে নিষ্ক্রিয় <MathInline tex="\text{Kr}" />-এ শেষ!
          </p>
        </div>
      </div>

      <p>
        এরপর ঠিক <strong>১৮ ঘর পর</strong> আসে রুবিডিয়াম (<MathInline tex="\text{Rb}, Z=37 \rightarrow 2, 8, 18, 8, \mathbf{1}" />)—আবার নতুন ৫ম কক্ষে সেই ১টি ইলেকট্রন!
        একইভাবে গ্রুপ ১৭-তে <MathInline tex="\text{F}(2,\mathbf{7})" />, <MathInline tex="\text{Cl}(2,8,\mathbf{7})" />,{' '}
        <MathInline tex="\text{Br}(2,8,18,\mathbf{7})" />—সবার শেষে ৭টি থাকায় সবাই একই রকম লবণ (<MathInline tex="\text{NaF, NaCl, NaBr}" />) বানায়।
      </p>

      <Callout type="info" title="মূল বইয়ের পর্যায় সারণির সংজ্ঞা (পৃ. ৩২০)">
        <p>
          <em>"একই ইলেকট্রন বিন্যাস ও একই ধর্মসম্পন্ন মৌলগুলোকে একই গ্রুপে রেখে আবিষ্কৃত সব মৌলগুলোকে উপযুক্ত স্থানে স্থান দিয়ে যে সারণি তৈরি করা হয়েছে তাকে পর্যায় সারণি বলে।"</em>
        </p>
      </Callout>

      {/* PART 4 */}
      <SectionHeading
        id="part-4"
        step="ধাপ ৪ · মূল বই পৃ. ৩২০ ও ৩২৭"
        title="ইতিহাস থেকে বৈজ্ঞানিক প্রমাণ: মেন্ডেলিফ থেকে মোসলে"
        subtitle="কেন পারমাণবিক ভর নয়, প্রোটন সংখ্যা (Z)-ই পর্যায় সারণির আসল ভিত্তি"
      />

      <p>
        ১৮৬৯ সালে রাশিয়ান বিজ্ঞানী <strong>দিমিত্রি মেন্ডেলিফ</strong> তখনকার আবিষ্কৃত <strong>৬৩টি মৌলকে</strong>{' '}
        <strong>পারমাণবিক ভরের</strong> ক্রমবৃদ্ধি অনুসারে <strong>১২টি পর্যায় ও ৮টি গ্রুপে</strong> সাজান। কিন্তু এটি দুটি বড়
        কারণে ত্রুটিপূর্ণ প্রমাণিত হয়: (১) পরমাণুর <strong>আইসোটোপের</strong> ভিন্ন ভর, এবং (২) সে সময় কোনো{' '}
        <strong>নিষ্ক্রিয় মৌল</strong> আবিষ্কৃত না হওয়া। তাছাড়া <MathInline tex="\text{Ar–K}" />, <MathInline tex="\text{Co–Ni}" /> ও{' '}
        <MathInline tex="\text{Te–I}" /> জোড়াগুলোতে ভরের ক্রম উল্টে যেত!
      </p>

      <Callout type="info" title="আধুনিক পর্যায় সূত্র ও প্রতি অষ্টম মৌলে পুনরাবৃত্তি (মূল বই পৃ. ৩২০)">
        <p>
          <strong>আধুনিক পর্যায় সূত্র:</strong> <em>"মৌলসমূহের ভৌত ও রাসায়নিক ধর্মাবলি এদের পারমাণবিক সংখ্যা বৃদ্ধির সাথে পর্যায়ক্রমে পুনরাবৃত্তি ঘটে।"</em>
        </p>
        <p>
          ২য় ও ৩য় পর্যায়ে প্রতি <strong>৮ম মৌলে</strong> ধর্ম ফিরে আসে:{' '}
          <MathInline tex="\text{Li}(3)\leftrightarrow\text{Na}(11)" />,{' '}
          <MathInline tex="\text{Be}(4)\leftrightarrow\text{Mg}(12)" />,{' '}
          <MathInline tex="\text{N}(7)\leftrightarrow\text{P}(15)" />,{' '}
          <MathInline tex="\text{O}(8)\leftrightarrow\text{S}(16)" />,{' '}
          <MathInline tex="\text{F}(9)\leftrightarrow\text{Cl}(17)" />,{' '}
          <MathInline tex="\text{Ne}(10)\leftrightarrow\text{Ar}(18)" />।
        </p>
      </Callout>

      <h3 className="text-lg font-bold mt-6 mb-2">মোসলের X-ray পরীক্ষা ও লেখচিত্র (মূল বই পৃ. ৩২৭)</h3>
      <p>
        ইংরেজ পদার্থবিজ্ঞানী <strong>হেনরি মোসলে</strong> মৌলের পরমাণুর ওপর X-ray পরীক্ষা চালিয়ে পারমাণবিক সংখ্যা ও বিকিরিত
        X-ray কম্পাঙ্কের মধ্যে একটি সরলরৈখিক গাণিতিক সম্পর্ক আবিষ্কার করেন:
      </p>

      <MathBlock tex="\sqrt{\nu} = a(Z - b)" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-3 text-sm">
        <div className="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
          <strong><MathInline tex="\nu" /> (নিউ):</strong> বিকিরিত X-ray রশ্মির কম্পাঙ্ক (প্রতি সেকেন্ডে তরঙ্গ সংখ্যা)।
        </div>
        <div className="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
          <strong><MathInline tex="Z" />:</strong> মৌলের পারমাণবিক সংখ্যা (নিউক্লিয়াসের প্রোটন সংখ্যা — পূর্ণ সংখ্যা)।
        </div>
        <div className="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
          <strong><MathInline tex="a, b" />:</strong> দুটি ধ্রুবক (নির্দিষ্ট X-ray শ্রেণির জন্য স্থির মান)।
        </div>
        <div className="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
          <strong>সিদ্ধান্ত:</strong> <MathInline tex="\sqrt{\nu}" /> বনাম <MathInline tex="Z" /> গ্রাফ নিখুঁত সরলরেখা → তাই প্রোটন সংখ্যা <MathInline tex="Z" />-ই মৌলের মূল ধর্ম!
        </div>
      </div>

      <Callout type="warning" title="মূল বইয়ের সাল ও DU ভর্তি পরীক্ষার প্রশ্ন">
        <p>
          <strong>বইয়ের ছাপার ভুল সতর্কতা:</strong> মূল বইয়ের পৃষ্ঠা ৩২৭-এ মোসলের পরীক্ষার সাল "১৯৪২" ছাপা আছে; ঐতিহাসিকভাবে
          মোসলে এই পরীক্ষা করেন <strong>১৯১৩ সালে</strong>।
        </p>
        <p>
          <strong>DU '07-08 প্রশ্ন:</strong> টেলুরিয়াম (<MathInline tex="_{52}\text{Te}" />, ভর ১২৭.৬) কেন আয়োডিন (<MathInline tex="_{53}\text{I}" />, ভর ১২৬.৯)-এর
          আগে বসে? <strong>উত্তর:</strong> কারণ পর্যায় সারণির ভিত্তি ভর নয়, প্রোটন সংখ্যা (<MathInline tex="Z" />)—<MathInline tex="\text{Te}" />-এর প্রোটন ১টি কম!
        </p>
      </Callout>

      <MainBookDeepDiveSim isDark={isDark} defaultTab={1} />

      {/* PART 5 */}
      <SectionHeading
        id="part-5"
        step="ধাপ ৫ · মূল বই পৃ. ৩২২–৩২৬"
        title="৭টি পর্যায়, ১৮টি গ্রুপ, ৪টি ব্লক ও অবস্থান্তর মৌল"
        subtitle="প্রতিটি পর্যায়ের অরবিটাল হিসাব, ম্যাজিক নাম্বার ও বিশেষ গ্রুপের পূর্ণ তালিকা"
      />

      <p>
        পর্যায় সারণির অনুভূমিক সারিগুলোকে <strong>পর্যায় (Period)</strong> বলে। বর্তমানে মোট <strong>৭টি পর্যায়</strong> আছে;
        তবে এর সংখ্যা চূড়ান্ত নয়—ভবিষ্যতে ১১৯তম মৌল আবিষ্কৃত হলে <strong>৮ম পর্যায়</strong> শুরু হবে। প্রতিটি পর্যায়ে মৌল সংখ্যা
        হয় <strong>ওই পর্যায়ে অন্তর্ভুক্ত মোট অরবিটাল × ২</strong>:
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)] bg-[var(--surface)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>পর্যায়</th>
              <th>ধরন</th>
              <th>যে উপকক্ষগুলো ঢোকে (কোনগুলো বাদ পড়ে)</th>
              <th>অরবিটাল</th>
              <th>মৌল</th>
              <th>প্রথম → শেষ মৌল</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">১ম</td>
              <td>অতি সংক্ষিপ্ত</td>
              <td><MathInline tex="1s" /> (গ্রুপ ২–১৭ ফাঁকা)</td>
              <td>১</td>
              <td className="font-bold">২</td>
              <td className="font-mono">H(1) → He(2)</td>
            </tr>
            <tr>
              <td className="font-bold">২য়</td>
              <td>সংক্ষিপ্ত</td>
              <td><MathInline tex="2s, 2p" /> (গ্রুপ ৩–১২ ফাঁকা)</td>
              <td>১+৩ = ৪</td>
              <td className="font-bold">৮</td>
              <td className="font-mono">Li(3) → Ne(10)</td>
            </tr>
            <tr>
              <td className="font-bold">৩য়</td>
              <td>সংক্ষিপ্ত</td>
              <td><MathInline tex="3s, 3p" /> (<MathInline tex="3d" /> ঢোকে না! গ্রুপ ৩–১২ ফাঁকা)</td>
              <td>১+৩ = ৪</td>
              <td className="font-bold">৮</td>
              <td className="font-mono">Na(11) → Ar(18)</td>
            </tr>
            <tr>
              <td className="font-bold">৪র্থ</td>
              <td>১ম দীর্ঘ</td>
              <td><MathInline tex="4s, 3d, 4p" /> (<MathInline tex="4d, 4f" /> বাদ)</td>
              <td>১+৫+৩ = ৯</td>
              <td className="font-bold">১৮</td>
              <td className="font-mono">K(19) → Kr(36)</td>
            </tr>
            <tr>
              <td className="font-bold">৫ম</td>
              <td>২য় দীর্ঘ</td>
              <td><MathInline tex="5s, 4d, 5p" /> (<MathInline tex="5d, 5f" /> বাদ)</td>
              <td>১+৫+৩ = ৯</td>
              <td className="font-bold">১৮</td>
              <td className="font-mono">Rb(37) → Xe(54)</td>
            </tr>
            <tr>
              <td className="font-bold">৬ষ্ঠ</td>
              <td>১ম অতি দীর্ঘ</td>
              <td><MathInline tex="6s, 4f, 5d, 6p" /> (<MathInline tex="6d, 6f" /> বাদ)</td>
              <td>১+৭+৫+৩ = ১৬</td>
              <td className="font-bold">৩২</td>
              <td className="font-mono">Cs(55) → Rn(86)</td>
            </tr>
            <tr>
              <td className="font-bold">৭ম</td>
              <td>২য় অতি দীর্ঘ</td>
              <td><MathInline tex="7s, 5f, 6d, 7p" /> (সব ৪ ব্লকই আছে)</td>
              <td>১+৭+৫+৩ = ১৬</td>
              <td className="font-bold">৩২</td>
              <td className="font-mono">Fr(87) → Og(118)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="warning" title="মূল বইয়ের পৃষ্ঠা ৩২৪-এ ২টি ছোট ছাপার ভুল">
        <p>
          বইয়ে <MathInline tex="\text{Xe}(54)" /> এবং <MathInline tex="\text{Og}(118)" />-এর ইলেকট্রন বিন্যাসের শেষে
          ভুলবশত <MathInline tex="4p^6" /> ছাপা আছে—সঠিকটি হবে যথাক্রমে <strong><MathInline tex="5p^6" /></strong> এবং{' '}
          <strong><MathInline tex="7p^6" /></strong>।
        </p>
      </Callout>

      <h3 className="text-lg font-bold mt-6 mb-2">ম্যাজিক নাম্বার (Magic Number: 2, 8, 8, 18, 18, 32)</h3>
      <p>
        একই গ্রুপে ওপর থেকে নিচে নামলে <strong>২, ৮, ৮, ১৮, ১৮, ৩২</strong> ব্যবধানে পরের মৌলের পারমাণবিক সংখ্যা ও
        একই ধরনের ইলেকট্রন বিন্যাস পাওয়া যায়:
      </p>
      <MathBlock tex="\text{H}(1) \xrightarrow{+2} \text{Li}(3) \xrightarrow{+8} \text{Na}(11) \xrightarrow{+8} \text{K}(19) \xrightarrow{+18} \text{Rb}(37) \xrightarrow{+18} \text{Cs}(55) \xrightarrow{+32} \text{Fr}(87)" />

      <h3 className="text-lg font-bold mt-6 mb-2">১৮টি গ্রুপ, বিশেষ নাম ও ২০১৬-এর ৪টি নতুন মৌল</h3>
      <p>
        খাড়া কলামগুলোকে <strong>গ্রুপ বা শ্রেণি</strong> বলে (১ থেকে ১৮)। নীলস বোরের আধুনিক সারণিতে কোনো <strong>উপগ্রুপ (A/B)</strong> নেই।
        ২০১৬ সালে IUPAC কর্তৃক স্বীকৃত সর্বশেষ ৪টি মৌল <strong>নিহোনিয়াম Nh(113), মস্কোভিয়াম Mc(115), টেনেসাইন Ts(117) ও ওগানেসন Og(118)</strong> ৭ম
        পর্যায় পূর্ণ করেছে। ভবিষ্যতের ১১৯তম মৌল ৮ম পর্যায়ের গ্রুপ ১-এ ক্ষার ধাতু হিসেবে বসবে।
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 my-4 text-sm">
        {[
          ['গ্রুপ ১', 'ক্ষার ধাতু (H বাদে): Li, Na, K, Rb, Cs, Fr'],
          ['গ্রুপ ২', 'মৃৎক্ষার ধাতু: Be, Mg, Ca, Sr, Ba, Ra'],
          ['গ্রুপ ১১', 'মুদ্রা ধাতু (প্রথম ৩টি): Cu, Ag, Au'],
          ['গ্রুপ ১৫', 'নিক্টোজেন বা শ্বাসরোধকারী মৌল'],
          ['গ্রুপ ১৬', 'চ্যালকোজেন (প্রথম ৪টি): O, S, Se, Te'],
          ['গ্রুপ ১৭', 'হ্যালোজেন (৬টি): F, Cl, Br, I, At, Ts'],
          ['গ্রুপ ১৮', 'নিষ্ক্রিয় মৌল / বিরল গ্যাস (৭টি)'],
          ['গ্রুপ ৩ (4f)', 'ল্যান্থানাইড: Ce(58) থেকে Lu(71) — ১৪টি'],
          ['গ্রুপ ৩ (5f)', 'অ্যাক্টিনাইড: Th(90) থেকে Lr(103) — ১৪টি'],
        ].map(([g, desc]) => (
          <div key={g} className="p-3 rounded-xl border border-[var(--card-border)] bg-[var(--surface)]">
            <div className="font-bold text-[var(--primary)] text-xs mb-0.5">{g}</div>
            <div className="text-xs text-[var(--muted)]">{desc}</div>
          </div>
        ))}
      </div>

      <h3 className="text-lg font-bold mt-6 mb-2">৪টি ব্লক, অবস্থান্তর ও অভ্যন্তরীণ অবস্থান্তর মৌল</h3>
      <div className="overflow-x-auto my-3 rounded-xl border border-[var(--card-border)] bg-[var(--surface)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>ব্লক</th>
              <th>সংখ্যা</th>
              <th>সাধারণ ইলেকট্রন বিন্যাস</th>
              <th>বিশেষ পরিচয় ও প্রতীকের ব্যাখ্যা</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold text-[var(--primary)]">s-ব্লক</td>
              <td>১৪টি</td>
              <td className="font-mono"><MathInline tex="ns^{1\text{–}2}" /></td>
              <td>গ্রুপ ১, ২ ও He — <strong>প্রতিনিধি মৌল</strong></td>
            </tr>
            <tr>
              <td className="font-bold text-[var(--success)]">p-ব্লক</td>
              <td>৩৬টি</td>
              <td className="font-mono"><MathInline tex="ns^2 np^{1\text{–}6}" /></td>
              <td>গ্রুপ ১৩–১৮ (He বাদে) — <strong>প্রতিনিধি মৌল</strong></td>
            </tr>
            <tr>
              <td className="font-bold text-[var(--warning)]">d-ব্লক</td>
              <td>৪১টি</td>
              <td className="font-mono"><MathInline tex="(n-1)d^{1\text{–}10} ns^{1\text{–}2}" /></td>
              <td><MathInline tex="(n-1)d" /> = বাইরের কক্ষের ঠিক আগের কক্ষের d</td>
            </tr>
            <tr>
              <td className="font-bold text-[var(--purple)]">f-ব্লক</td>
              <td>২৭টি*</td>
              <td className="font-mono"><MathInline tex="(n-2)f^{1\text{–}14}(n-1)d^{0,1,2}ns^2" /></td>
              <td><MathInline tex="(n-2)f" /> = দুই কক্ষ ভেতরের f (সবাই গ্রুপ ৩)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <div className="font-bold text-sm mb-1 text-[var(--warning)]">অবস্থান্তর মৌল (Transition Elements)</div>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            যেসব d-ব্লক মৌলের <strong>স্থিতিশীল আয়নে</strong> <MathInline tex="(n-1)d^{1\text{–}9}ns^0" /> বিন্যাস থাকে।
            আয়ন হওয়ার সময় বাইরের <MathInline tex="ns" /> আগে খালি হয় বলে <MathInline tex="ns^0" />। তাই{' '}
            <MathInline tex="\text{Fe}^{2+}(3d^6)" /> অবস্থান্তর, কিন্তু <MathInline tex="\text{Sc}^{3+}(3d^0)" /> ও{' '}
            <MathInline tex="\text{Zn}^{2+}(3d^{10})" /> <strong>অবস্থান্তর নয়!</strong>
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <div className="font-bold text-sm mb-1 text-[var(--purple)]">অভ্যন্তরীণ অবস্থান্তর মৌল (Inner Transition)</div>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            যেসব মৌলের স্থিতিশীল আয়নের ইলেকট্রন বিন্যাস <MathInline tex="(n-2)f^{1\text{–}13}ns^0" />—অর্থাৎ ভেতরের
            f-উপকক্ষ আংশিক পূর্ণ থাকে। ল্যান্থানাইড ও অ্যাক্টিনাইড সিরিজ এর অন্তর্ভুক্ত।
          </p>
        </div>
      </div>

      {/* PART 6 */}
      <SectionHeading
        id="part-6"
        step="ধাপ ৬ · মূল বই অনুচ্ছেদ ৩.১.১"
        title="বোরের দীর্ঘ পর্যায় সারণির ৬টি গঠনগত বৈশিষ্ট্য"
        subtitle="মূল বই পৃষ্ঠা ৩২৬–৩২৭ — প্রতিটি বৈশিষ্ট্য এক নজরে"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4">
        {[
          ['১. ৭টি পর্যায় ও ১৮টি গ্রুপ', 'বর্তমানে আবিষ্কৃত ও ভবিষ্যতের নতুন মৌলের স্থান মাথায় রেখে ৭টি অনুভূমিক সারি ও ১৮টি খাড়া কলাম রাখা হয়েছে (IUPAC স্বীকৃত)।'],
          ['২. প্রতিটি মৌলের অনন্য ঘর', 'সর্ববহিঃস্থ কক্ষের প্রধান কোয়ান্টাম সংখ্যা (n) দিয়ে পর্যায় ও উপকক্ষের মোট ইলেকট্রন দিয়ে গ্রুপ ঠিক হওয়ায় দুটি মৌলের স্থান কখনো এক হয় না।'],
          ['৩. পারমাণবিক সংখ্যা পূর্ণ সংখ্যা', 'মৌলের পারমাণবিক সংখ্যা কখনো ভগ্নাংশ হয় না—১ একক করে পূর্ণ সংখ্যায় বাড়ায় প্রতিটি মৌলের জন্য একটি করে নির্দিষ্ট ঘর আছে।'],
          ['৪. ল্যান্থানাইড (বিরল মৃত্তিকা)', 'La(57)-এর পরের ১৪টি মৌলে ইলেকট্রন ৬ষ্ঠ কক্ষে না ঢুকে ভেতরের 4f-এ ঢোকে। বাইরের কক্ষ অভিন্ন হওয়ায় সবাই +3 যোজ্যতা দেখায় ও গ্রুপ ৩-এ বসে।'],
          ['৫. অ্যাক্টিনাইড সিরিজ', 'Ac(89)-এর পরের ১৪টি মৌলে ইলেকট্রন ৭ম কক্ষে না ঢুকে ভেতরের 5f-এ ঢোকে। ধর্ম ও বাইরের বিন্যাস এক হওয়ায় এরাও গ্রুপ ৩-এ অ্যাক্টিনিয়ামের সাথে থাকে।'],
          ['৬. ৭টি নিষ্ক্রিয় মৌল (গ্রুপ ১৮)', 'He, Ne, Ar, Kr, Xe, Rn ও Og—এই ৭টি বিরল গ্যাসকে ১৮তম গ্রুপে স্থান দেওয়া হয়েছে। দীর্ঘ পর্যায় সারণিতে "শূন্য গ্রুপ" বলে কোনো গ্রুপ নেই!'],
        ].map(([title, body]) => (
          <div key={title} className="rounded-xl border border-[var(--card-border)] bg-[var(--surface)] p-4">
            <h4 className="font-bold text-sm text-[var(--fg)] mb-1.5">{title}</h4>
            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">{body}</p>
          </div>
        ))}
      </div>

      <p className="text-sm text-[var(--muted)]">
        বৈশিষ্ট্য ৪ ও ৫ চোখে দেখতে ওপরের <strong>মোসলে ও ল্যান্থানাইড অ্যানিমেশনের ২য় ট্যাবে</strong> গিয়ে{' '}
        <MathInline tex="k" /> স্লাইডারটি টেনে দেখুন কীভাবে ভেতরের <MathInline tex="4f/5f" /> রিং ভরছে অথচ বাইরের{' '}
        <MathInline tex="6s^2/7s^2" /> রিং একদম স্থির!
      </p>

      {/* PART 7 */}
      <SectionHeading
        id="part-7"
        step="ধাপ ৭ · হাতে-কলমে প্র্যাকটিস"
        title='মূল বইয়ের "নিজে কর ৩.১" (১০টি মৌল), বোনাস টিপস ও কুইজ'
        subtitle="যেকোনো মৌলের পর্যায়, ব্লক ও গ্রুপ ২ সেকেন্ডে বের করার কৌশল"
      />

      <Callout type="tip" title="পর্যায় ও গ্রুপ নির্ণয়ের ৪-লাইনের শর্টকাট সূত্র">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>পর্যায়:</strong> ইলেকট্রন বিন্যাসের সর্বোচ্চ <MathInline tex="n" />।</li>
          <li><strong>s-ব্লক:</strong> গ্রুপ = <MathInline tex="ns" />-এর ইলেকট্রন সংখ্যা (<em>ব্যতিক্রম: He → গ্রুপ ১৮</em>)।</li>
          <li><strong>p-ব্লক:</strong> আধুনিক গ্রুপ = <MathInline tex="10 + ns + np" /> (পুরাতন নিয়মে <MathInline tex="ns+np" /> দিয়ে IIIA–VIIA বা 0)।</li>
          <li><strong>d-ব্লক:</strong> আধুনিক গ্রুপ = <MathInline tex="(n-1)d + ns" /> (পুরাতন নিয়মে ৮,৯,১০ → VIII; ১১ → IB; ১২ → IIB)।</li>
          <li><strong>f-ব্লক:</strong> সবসময় <strong>গ্রুপ ৩ (IIIB)</strong>।</li>
        </ul>
      </Callout>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)] bg-[var(--surface)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>নং</th>
              <th>মৌল</th>
              <th>ইলেকট্রন বিন্যাস</th>
              <th>পর্যায়</th>
              <th>ব্লক</th>
              <th>গ্রুপের হিসাব</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>(i)</td><td className="font-semibold">Li (3)</td><td className="font-mono">1s² 2s¹</td><td>২য়</td><td>s</td><td><strong>গ্রুপ ১</strong></td></tr>
            <tr><td>(ii)</td><td className="font-semibold">O (8)</td><td className="font-mono">1s² 2s² 2p⁴</td><td>২য়</td><td>p</td><td>10+2+4 = <strong>গ্রুপ ১৬</strong></td></tr>
            <tr><td>(iii)</td><td className="font-semibold">P (15)</td><td className="font-mono">[Ne] 3s² 3p³</td><td>৩য়</td><td>p</td><td>10+2+3 = <strong>গ্রুপ ১৫</strong></td></tr>
            <tr><td>(iv)</td><td className="font-semibold">Ag (47) ★</td><td className="font-mono">[Kr] 4d¹⁰ 5s¹</td><td>৫ম</td><td>d</td><td>10+1 = <strong>গ্রুপ ১১</strong></td></tr>
            <tr><td>(v)</td><td className="font-semibold">Zn (30)</td><td className="font-mono">[Ar] 3d¹⁰ 4s²</td><td>৪র্থ</td><td>d</td><td>10+2 = <strong>গ্রুপ ১২</strong></td></tr>
            <tr><td>(vi)</td><td className="font-semibold">Br (35)</td><td className="font-mono">[Ar] 3d¹⁰ 4s² 4p⁵</td><td>৪র্থ</td><td>p</td><td>10+2+5 = <strong>গ্রুপ ১৭</strong></td></tr>
            <tr><td>(vii)</td><td className="font-semibold">Rb (37)</td><td className="font-mono">[Kr] 5s¹</td><td>৫ম</td><td>s</td><td><strong>গ্রুপ ১</strong></td></tr>
            <tr><td>(viii)</td><td className="font-semibold">La (57) ★</td><td className="font-mono">[Xe] 5d¹ 6s²</td><td>৬ষ্ঠ</td><td>d</td><td>1+2 = <strong>গ্রুপ ৩</strong></td></tr>
            <tr><td>(ix)</td><td className="font-semibold">Xe (54)</td><td className="font-mono">[Kr] 4d¹⁰ 5s² 5p⁶</td><td>৫ম</td><td>p</td><td>10+2+6 = <strong>গ্রুপ ১৮</strong></td></tr>
            <tr><td>(x)</td><td className="font-semibold">Fr (87)</td><td className="font-mono">[Rn] 7s¹</td><td>৭ম</td><td>s</td><td><strong>গ্রুপ ১</strong></td></tr>
          </tbody>
        </table>
      </div>

      <Callout type="info" title="কনসেপ্ট বুক থেকে বাড়তি বোনাস টিপস (যা মূল বইয়ে সরাসরি নেই)">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>p-ব্লকের ৭টি অপধাতু মনে রাখার ছন্দ:</strong> <em>"বড় (B) ছেলে (Si) যেন (Ge) আজ (As) সব (Sb) থেকে (Te) আতেল (At)"</em>।
          </li>
          <li>
            <strong>f-ব্লক মৌল ২৭টি নাকি ২৮টি?</strong> ল্যান্থানাইড (১৪) + অ্যাক্টিনাইড (১৪) = ২৮টি ধরা হয় সিরিজ হিসেবে; কিন্তু
            থোরিয়াম <MathInline tex="\text{Th}(90)" />-এর শেষ ইলেকট্রন <MathInline tex="6d" />-তে যাওয়ায় আধুনিক IUPAC/কনসেপ্ট বুক
            মতে <MathInline tex="\text{La, Ac, Th}" /> তিনটিই d-ব্লক—তাই প্রকৃত f-ব্লক মৌল <strong>২৭টি</strong> এবং d-ব্লক <strong>৪১টি</strong>।
          </li>
        </ul>
      </Callout>

      <QuizSection />
    </article>
  );
}
