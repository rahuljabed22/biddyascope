"use client";

﻿import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import ShellsAndOrbitals3D from './animations/ShellsAndOrbitals3D.jsx';
import PeriodicFoundationSim from './animations/PeriodicFoundationSim.jsx';
import MainBookDeepDiveSim from './animations/MainBookDeepDiveSim.jsx';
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
      {/* Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ১</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          পর্যায় সারণির ভিত্তি, ত্রিমাত্রিক অরবিটাল ও ইলেকট্রন বিন্যাস
        </h1>
      </header>

      {/* INTRO */}
      <Heading id="intro">পরিচিতি</Heading>

      <p>
        বর্তমানে আবিষ্কৃত ও IUPAC স্বীকৃত মৌলের সংখ্যা <strong>১১৮টি</strong>। প্রতিটি মৌলের ধর্ম ও বিক্রিয়া আলাদা করে
        মুখস্থ রাখা প্রায় অসম্ভব।
      </p>

      <p>
        কিন্তু দেখা যায় <strong>Li, Na, K, Rb, Cs</strong>-এর ধর্ম নিজেদের মধ্যে প্রায় এক, আবার{' '}
        <strong>F, Cl, Br, I</strong>-এর ধর্মও নিজেদের মধ্যে এক। তাই একই ধর্মসম্পন্ন মৌলগুলোকে একই দলে সাজিয়ে তৈরি
        হয়েছে <strong>পর্যায় সারণি</strong>।
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>পর্যায়বৃত্ত ধর্ম</th>
              <th>সহজ অর্থ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">পরমাণুর আকার</td>
              <td>একটি পরমাণু কতটা বড় বা ছোট</td>
            </tr>
            <tr>
              <td className="font-semibold">আয়নীকরণ শক্তি</td>
              <td>১টি ইলেকট্রন ছাড়িয়ে নিতে কতটা শক্তি লাগে</td>
            </tr>
            <tr>
              <td className="font-semibold">ইলেকট্রন আসক্তি</td>
              <td>বাড়তি ১টি ইলেকট্রন যুক্ত হলে কতটা শক্তি ছাড়ে</td>
            </tr>
            <tr>
              <td className="font-semibold">তড়িৎ ঋণাত্মকতা</td>
              <td>বন্ধনের ইলেকট্রন নিজের দিকে টানার ক্ষমতা</td>
            </tr>
            <tr>
              <td className="font-semibold">ধাতব ধর্ম, গলনাঙ্ক ও স্ফুটনাঙ্ক</td>
              <td>ইলেকট্রন ছাড়ার প্রবণতা এবং গলা-ফোটার তাপমাত্রা</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 1 */}
      <Heading id="orbitals-3d">১. পরমাণুর ত্রিমাত্রিক গঠন</Heading>

      <p>
        খাতায় আঁকার সুবিধার জন্য আমরা পরমাণুকে চ্যাপ্টা গোল রিং হিসেবে আঁকি। কিন্তু বাস্তব পদার্থবিজ্ঞানে ইলেকট্রন কোনো
        সরু রাস্তায় ঘোরে না—সে নিউক্লিয়াসের চারপাশে <strong>ত্রিমাত্রিক (3D) মেঘের</strong> মতো ছড়িয়ে থাকে।
      </p>

      <Callout type="analogy" title="৪-তলা বিল্ডিং উপমা">
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>প্রধান শক্তিস্তর (<MathInline tex="n = 1, 2, 3, 4" /> বা K, L, M, N):</strong> বিল্ডিংয়ের একেকটি{' '}
            <strong>তলা</strong>। <MathInline tex="n" /> যত বড়, নিউক্লিয়াস থেকে দূরত্ব ও জায়গা তত বড়।
          </li>
          <li>
            <strong>উপশক্তিস্তর (<MathInline tex="s, p, d, f" />):</strong> ওই তলার ভেতরের <strong>আলাদা ডিজাইনের ফ্ল্যাট</strong>—যা মেঘের ৩ডি আকৃতি ঠিক করে।
          </li>
          <li>
            <strong>অরবিটাল (<MathInline tex="p_x, p_y, p_z\dots" />):</strong> ফ্ল্যাটের ভেতরের <strong>একেকটি রুম</strong>। প্রতি রুমে সর্বোচ্চ <strong>২টি ইলেকট্রন</strong> থাকে।
          </li>
        </ul>
      </Callout>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>উপস্তর</th>
              <th>কোড (<MathInline tex="l" />)</th>
              <th>আকৃতি</th>
              <th>অরবিটাল</th>
              <th>সর্বোচ্চ ইলেকট্রন</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono font-bold text-[var(--primary)]">s</td>
              <td className="font-mono">0</td>
              <td>গোলকাকার</td>
              <td>১টি</td>
              <td className="font-semibold">২টি</td>
            </tr>
            <tr>
              <td className="font-mono font-bold text-[var(--success)]">p</td>
              <td className="font-mono">1</td>
              <td>ডাম্বেল</td>
              <td>৩টি</td>
              <td className="font-semibold">৬টি</td>
            </tr>
            <tr>
              <td className="font-mono font-bold text-[var(--warning)]">d</td>
              <td className="font-mono">2</td>
              <td>৪-পাপড়ি / ডোনাট</td>
              <td>৫টি</td>
              <td className="font-semibold">১০টি</td>
            </tr>
            <tr>
              <td className="font-mono font-bold text-[var(--purple)]">f</td>
              <td className="font-mono">3</td>
              <td>৮-পাপড়ি ফুল</td>
              <td>৭টি</td>
              <td className="font-semibold">১৪টি</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm text-[var(--muted)]">
        এখানে <MathInline tex="n" /> = প্রধান কক্ষ নম্বর, <MathInline tex="l" /> = উপস্তরের কোড এবং{' '}
        <MathInline tex="2n^2" /> = একটি পুরো প্রধান কক্ষের সর্বোচ্চ ইলেকট্রন ধারণক্ষমতা (যেমন{' '}
        <MathInline tex="n=3" /> হলে <MathInline tex="2 \times 3^2 = 18" />টি)।
      </p>

      <ShellsAndOrbitals3D isDark={isDark} />

      {/* SECTION 2 */}
      <Heading id="aufbau">২. ইলেকট্রন বিন্যাসের নিয়ম</Heading>

      <p>
        <strong>আউফবাউ (Aufbau) নীতি</strong> অনুযায়ী ইলেকট্রন আগে কম শক্তির উপকক্ষে ঢোকে, তারপর বেশি শক্তির উপকক্ষে।
        কোন উপকক্ষের শক্তি কম তা বের করা যায় <strong><MathInline tex="(n + l)" /> নিয়ম</strong> দিয়ে।
      </p>

      <p>
        আর্গন (<MathInline tex="\text{Ar}, Z=18" />)-এ <MathInline tex="3p^6" /> পূর্ণ হওয়ার পর ১৯তম (<MathInline tex="\text{K}" />)
        ও ২০তম (<MathInline tex="\text{Ca}" />) ইলেকট্রন আগে <MathInline tex="4s" />-এ ঢোকে। যেহেতু{' '}
        <strong><MathInline tex="4s" />-এ মাত্র ২টির বেশি সিট নেই</strong>, তাই ২০তম ইলেকট্রনেই <MathInline tex="4s" />{' '}
        ভরে যায় এবং ২১তম (<MathInline tex="\text{Sc}" />) ইলেকট্রনটি <MathInline tex="3d" />-তে ঢোকে।
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>উপকক্ষ</th>
              <th><MathInline tex="n + l" /></th>
              <th>কখন ভরে?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono font-bold text-[var(--primary)]">4s</td>
              <td className="font-mono">4 + 0 = 4</td>
              <td><strong>১ম</strong> (শক্তি কম, ২টি সিট ভরে হাউসফুল হয়)</td>
            </tr>
            <tr>
              <td className="font-mono font-bold text-[var(--warning)]">3d</td>
              <td className="font-mono">3 + 2 = 5</td>
              <td><strong>২য়</strong> (<MathInline tex="n+l" /> সমান হলে ছোট <MathInline tex="n" /> আগে ভরে)</td>
            </tr>
            <tr>
              <td className="font-mono font-bold text-[var(--success)]">4p</td>
              <td className="font-mono">4 + 1 = 5</td>
              <td><strong>৩য়</strong> (<MathInline tex="3d" /> পূর্ণ হওয়ার পর ভরে)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="analogy" title="হোটেল ভাড়া উদাহরণ">
        <p>
          ধরুন ১৮ জন অতিথি আগের রুম ভরে ফেলেছে। সামনে ৩টি রুম খালি: <strong><MathInline tex="4s" /></strong> (ভাড়া ৪ টাকা, ২ সিট),{' '}
          <strong><MathInline tex="3d" /></strong> (৩য় তলায়, ভাড়া ৫ টাকা, ১০ সিট) এবং <strong><MathInline tex="4p" /></strong> (৪র্থ তলায়, ভাড়া ৫ টাকা, ৬ সিট)।
        </p>
        <p>
          তাই ১৯ ও ২০তম অতিথি আগে সস্তা <strong><MathInline tex="4s" /></strong>-এর ২ সিট ভরে। এরপর ২১–৩০তম অতিথি
          সমান ভাড়া দেখে নিচের ৩য় তলার <strong><MathInline tex="3d" /></strong> ভরে, এবং ৩১–৩৬তম অতিথি যায়{' '}
          <strong><MathInline tex="4p" /></strong> রুমে।
        </p>
      </Callout>

      <p>
        গোলকাকার হওয়ার কারণে <MathInline tex="4s" /> মেঘের একটি ছোট ঢেউ নিউক্লিয়াসের খুব কাছে ঢুকে পড়ে (একে{' '}
        <strong>অনুপ্রবেশ</strong> বলে)। ফলে নিউক্লিয়াসের আকর্ষণ বেশি পায় বলেই <MathInline tex="4s" />-এর শক্তি{' '}
        <MathInline tex="3d" />-এর চেয়ে কম হয়।
      </p>

      <MathBlock tex="1s \to 2s \to 2p \to 3s \to 3p \to 4s \to 3d \to 4p \to 5s \to 4d \to 5p \to 6s \to 4f \to 5d \to 6p \to 7s \to 5f \to 6d \to 7p \to 8s" />

      <Callout type="tip" title="স্থিতিশীলতার ব্যতিক্রম (Cr, Cu, Ag)">
        <p>অর্ধপূর্ণ (<MathInline tex="d^5" />) এবং সম্পূর্ণ পূর্ণ (<MathInline tex="d^{10}" />) উপকক্ষ অতিরিক্ত স্থিতিশীল হয়:</p>
        <ul className="list-disc pl-5 space-y-1 font-mono text-xs sm:text-sm">
          <li>Cr (24): [Ar] 3d⁵ 4s¹</li>
          <li>Cu (29): [Ar] 3d¹⁰ 4s¹</li>
          <li>Ag (47): [Kr] 4d¹⁰ 5s¹</li>
        </ul>
      </Callout>

      <PeriodicFoundationSim isDark={isDark} />

      {/* SECTION 3 */}
      <Heading id="periodicity">৩. ধর্ম কেন বদলায় ও ফিরে আসে?</Heading>

      <Callout type="analogy" title="পেঁয়াজ ও ক্যালেন্ডার উপমা">
        <p>
          পরমাণুকে একটি <strong>পেঁয়াজের</strong> মতো ভাবুন। রাসায়নিক বিক্রিয়ায় সবার আগে মুখোমুখি হয়{' '}
          <strong>সবচেয়ে বাইরের কক্ষ (যোজ্যতা স্তর)</strong>।
        </p>
        <p>
          যাদের বাইরের কক্ষে ১–২টি ইলেকট্রন থাকে, তারা সেগুলো ছেড়ে দিয়ে <strong>ধাতু</strong> হয়; যাদের ৬–৭টি থাকে,
          তারা ১–২টি নিয়ে <strong>অধাতু</strong> হয়; আর যাদের ৮টি ভরা, তারা <strong>নিষ্ক্রিয় গ্যাস</strong>।
        </p>
        <p>
          নতুন কক্ষ শুরু হলেই আবার বাইরে <strong>১টি ইলেকট্রন</strong> ফিরে আসে—ঠিক ক্যালেন্ডারের সপ্তাহের মতোই
          ধর্মের <strong>পুনরাবৃত্তি</strong> ঘটে।
        </p>
      </Callout>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">৩য় পর্যায়ে বাম থেকে ডানে পরিবর্তন</h3>
      <div className="overflow-x-auto my-3 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>মৌল (<MathInline tex="Z" />)</th>
              <th>কক্ষ ভাগ</th>
              <th>ধর্ম</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="font-semibold">Na (11)</td><td className="font-mono">2, 8, <strong>1</strong></td><td>১টি ছাড়ে → তীব্র ক্ষার ধাতু</td></tr>
            <tr><td className="font-semibold">Mg (12)</td><td className="font-mono">2, 8, <strong>2</strong></td><td>২টি ছাড়ে → মৃৎক্ষার ধাতু</td></tr>
            <tr><td className="font-semibold">Al (13)</td><td className="font-mono">2, 8, <strong>3</strong></td><td>৩টি ছাড়ে → ধাতু</td></tr>
            <tr><td className="font-semibold">Si (14)</td><td className="font-mono">2, 8, <strong>4</strong></td><td>শেয়ার করে → অপধাতু</td></tr>
            <tr><td className="font-semibold">P (15)</td><td className="font-mono">2, 8, <strong>5</strong></td><td>অধাতু</td></tr>
            <tr><td className="font-semibold">S (16)</td><td className="font-mono">2, 8, <strong>6</strong></td><td>২টি নেয় → অধাতু</td></tr>
            <tr><td className="font-semibold">Cl (17)</td><td className="font-mono">2, 8, <strong>7</strong></td><td>১টি কাড়ে → তীব্র অধাতু (হ্যালোজেন)</td></tr>
            <tr><td className="font-semibold">Ar (18)</td><td className="font-mono">2, 8, <strong>8</strong></td><td>পূর্ণ ও শান্ত → নিষ্ক্রিয় গ্যাস</td></tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">৪র্থ পর্যায়ের ১৮টি মৌল (৩টি ভাগ)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-3">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5">
          <div className="font-bold text-sm mb-1">K(19) ও Ca(20)</div>
          <p className="text-xs text-[var(--muted)]">
            বাইরের ৪র্থ কক্ষে ১ ও ২টি ইলেকট্রন—যথাক্রমে ক্ষার ও মৃৎক্ষার ধাতু।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5">
          <div className="font-bold text-sm mb-1">Sc(21) থেকে Zn(30)</div>
          <p className="text-xs text-[var(--muted)]">
            নতুন ইলেকট্রন ভেতরের <MathInline tex="3d" />-তে ঢোকে। বাইরে ১–২টিই থাকায় সবকটিই ধাতু।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5">
          <div className="font-bold text-sm mb-1">Ga(31) থেকে Kr(36)</div>
          <p className="text-xs text-[var(--muted)]">
            বাইরের <MathInline tex="4p" /> পূর্ণ হয় (<MathInline tex="3 \to 8" />)। অপধাতু, হ্যালোজেন হয়ে নিষ্ক্রিয় Kr-এ শেষ।
          </p>
        </div>
      </div>

      <p>
        ঠিক <strong>১৮ ঘর পর</strong> <MathInline tex="\text{Rb}(37) \to 2,8,18,8,\mathbf{1}" />-এ আবার সেই ১টি ইলেকট্রন
        ফিরে আসে। একইভাবে গ্রুপ ১৭-তে <MathInline tex="\text{F}(2,\mathbf{7})" />, <MathInline tex="\text{Cl}(2,8,\mathbf{7})" />,{' '}
        <MathInline tex="\text{Br}(2,8,18,\mathbf{7})" /> সবার বাইরে ৭টি থাকায় সবাই একই ধরনের লবণ বানায়।
      </p>

      <Callout type="info" title="পর্যায় সারণির সংজ্ঞা">
        <p>
          একই ইলেকট্রন বিন্যাস ও একই ধর্মসম্পন্ন মৌলগুলোকে একই গ্রুপে রেখে আবিষ্কৃত সব মৌলকে উপযুক্ত স্থানে সাজিয়ে
          যে সারণি তৈরি করা হয়েছে, তাকে <strong>পর্যায় সারণি</strong> বলে।
        </p>
      </Callout>

      {/* SECTION 4 */}
      <Heading id="moseley">৪. মেন্ডেলিফ থেকে মোসলে</Heading>

      <p>
        ১৮৬৯ সালে <strong>দিমিত্রি মেন্ডেলিফ</strong> তখনকার আবিষ্কৃত <strong>৬৩টি মৌলকে</strong> পারমাণবিক ভরের ক্রমে
        ১২টি পর্যায় ও ৮টি গ্রুপে সাজান। কিন্তু <strong>আইসোটোপের</strong> ভিন্ন ভর, নিষ্ক্রিয় গ্যাসের অনুপস্থিতি এবং{' '}
        <MathInline tex="\text{Ar–K}" />, <MathInline tex="\text{Co–Ni}" />, <MathInline tex="\text{Te–I}" /> জোড়াগুলোতে
        ভরের ক্রম উল্টে যাওয়ায় ভরভিত্তিক নিয়ম ত্রুটিপূর্ণ প্রমাণিত হয়।
      </p>

      <Callout type="info" title="আধুনিক পর্যায় সূত্র">
        <p>
          <em>"মৌলসমূহের ভৌত ও রাসায়নিক ধর্মাবলি এদের পারমাণবিক সংখ্যা বৃদ্ধির সাথে পর্যায়ক্রমে পুনরাবৃত্ত হয়।"</em>
        </p>
        <p>
          ২য় ও ৩য় পর্যায়ে প্রতি ৮ম মৌলে ধর্ম ফিরে আসে:{' '}
          <MathInline tex="\text{Li–Na}, \text{Be–Mg}, \text{N–P}, \text{O–S}, \text{F–Cl}, \text{Ne–Ar}" />।
        </p>
      </Callout>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">মোসলের X-ray পরীক্ষা</h3>
      <p>
        ১৯১৩ সালে পদার্থবিজ্ঞানী <strong>হেনরি মোসলে</strong> মৌলের ওপর X-ray পরীক্ষা চালিয়ে পারমাণবিক সংখ্যা ও বিকিরিত
        X-ray কম্পাঙ্কের মধ্যে সরলরৈখিক সম্পর্ক আবিষ্কার করেন:
      </p>

      <MathBlock tex="\sqrt{\nu} = a(Z - b)" />

      <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--muted)]">
        <li><strong><MathInline tex="\nu" /> (নিউ):</strong> বিকিরিত X-ray রশ্মির কম্পাঙ্ক।</li>
        <li><strong><MathInline tex="Z" />:</strong> মৌলের পারমাণবিক সংখ্যা (প্রোটন সংখ্যা — পূর্ণ সংখ্যা)।</li>
        <li><strong><MathInline tex="a, b" />:</strong> দুটি স্থির ধ্রুবক।</li>
      </ul>

      <p>
        <MathInline tex="\sqrt{\nu}" /> বনাম <MathInline tex="Z" /> লেখচিত্র একটি নিখুঁত <strong>সরলরেখা</strong> দেয়—যা
        প্রমাণ করে যে পারমাণবিক ভর নয়, <strong>প্রোটন সংখ্যা (<MathInline tex="Z" />)</strong>-ই মৌলের মূল ধর্ম।
        এই কারণেই টেলুরিয়ামের (<MathInline tex="_{52}\text{Te}" />, ভর ১২৭.৬) ভর বেশি হওয়া সত্ত্বেও প্রোটন ১টি কম বলে সে
        আয়োডিনের (<MathInline tex="_{53}\text{I}" />, ভর ১২৬.৯) আগে বসে।
      </p>

      <MainBookDeepDiveSim isDark={isDark} defaultTab={1} />

      {/* SECTION 5 */}
      <Heading id="periods-blocks">৫. পর্যায়, গ্রুপ, ব্লক ও অবস্থান্তর মৌল</Heading>

      <p>
        আধুনিক পর্যায় সারণিতে <strong>৭টি অনুভূমিক সারি (পর্যায়)</strong> এবং <strong>১৮টি খাড়া কলাম (গ্রুপ)</strong> আছে।
        ভবিষ্যতে ১১৯তম মৌল আবিষ্কৃত হলে ৮ম পর্যায় শুরু হবে। প্রতিটি পর্যায়ে মৌল সংখ্যা ={' '}
        <strong>অন্তর্ভুক্ত মোট অরবিটাল × ২</strong>:
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>পর্যায়</th>
              <th>উপকক্ষ</th>
              <th>মৌল</th>
              <th>প্রথম → শেষ</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="font-semibold">১ম (অতি সংক্ষিপ্ত)</td><td className="font-mono">1s</td><td className="font-bold">২</td><td className="font-mono">H → He</td></tr>
            <tr><td className="font-semibold">২য় (সংক্ষিপ্ত)</td><td className="font-mono">2s, 2p</td><td className="font-bold">৮</td><td className="font-mono">Li → Ne</td></tr>
            <tr><td className="font-semibold">৩য় (সংক্ষিপ্ত)</td><td className="font-mono">3s, 3p</td><td className="font-bold">৮</td><td className="font-mono">Na → Ar</td></tr>
            <tr><td className="font-semibold">৪র্থ (দীর্ঘ)</td><td className="font-mono">4s, 3d, 4p</td><td className="font-bold">১৮</td><td className="font-mono">K → Kr</td></tr>
            <tr><td className="font-semibold">৫ম (দীর্ঘ)</td><td className="font-mono">5s, 4d, 5p</td><td className="font-bold">১৮</td><td className="font-mono">Rb → Xe</td></tr>
            <tr><td className="font-semibold">৬ষ্ঠ (অতি দীর্ঘ)</td><td className="font-mono">6s, 4f, 5d, 6p</td><td className="font-bold">৩২</td><td className="font-mono">Cs → Rn</td></tr>
            <tr><td className="font-semibold">৭ম (অতি দীর্ঘ)</td><td className="font-mono">7s, 5f, 6d, 7p</td><td className="font-bold">৩২</td><td className="font-mono">Fr → Og</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        <strong>ম্যাজিক নাম্বার (2, 8, 8, 18, 18, 32):</strong> একই গ্রুপে ওপর থেকে নিচে নামলে এই ব্যবধানে মৌলের ধর্ম ও
        বাইরের ইলেকট্রন বিন্যাস পুনরাবৃত্ত হয়। যেমন:{' '}
        <MathInline tex="\text{H}(1) \xrightarrow{+2} \text{Li}(3) \xrightarrow{+8} \text{Na}(11) \xrightarrow{+8} \text{K}(19) \xrightarrow{+18} \text{Rb}(37) \xrightarrow{+18} \text{Cs}(55) \xrightarrow{+32} \text{Fr}(87)" />।
      </p>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">বিশেষ গ্রুপের নামসমূহ</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-3 text-xs sm:text-sm">
        {[
          ['গ্রুপ ১ — ক্ষার ধাতু', 'Li, Na, K, Rb, Cs, Fr (H বাদে)'],
          ['গ্রুপ ২ — মৃৎক্ষার ধাতু', 'Be, Mg, Ca, Sr, Ba, Ra'],
          ['গ্রুপ ১১ — মুদ্রা ধাতু', 'প্রথম ৩টি: Cu, Ag, Au'],
          ['গ্রুপ ১৫ — নিক্টোজেন', 'শ্বাসরোধকারী মৌল (N, P, As, Sb, Bi)'],
          ['গ্রুপ ১৬ — চ্যালকোজেন', 'প্রথম ৪টি: O, S, Se, Te'],
          ['গ্রুপ ১৭ — হ্যালোজেন', '৬টি: F, Cl, Br, I, At, Ts'],
          ['গ্রুপ ১৮ — নিষ্ক্রিয় গ্যাস', '৭টি: He, Ne, Ar, Kr, Xe, Rn, Og'],
          ['গ্রুপ ৩ — ল্যান্থানাইড ও অ্যাক্টিনাইড', '4f (Ce–Lu) ও 5f (Th–Lr) সিরিজ'],
        ].map(([title, desc]) => (
          <div key={title} className="p-3 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
            <div className="font-semibold text-[var(--fg)]">{title}</div>
            <div className="text-[var(--muted)] mt-0.5">{desc}</div>
          </div>
        ))}
      </div>

      <p className="text-sm text-[var(--muted)]">
        ২০১৬ সালে IUPAC স্বীকৃত সর্বশেষ ৪টি মৌল <strong>Nh(113), Mc(115), Ts(117) ও Og(118)</strong> ৭ম পর্যায় পূর্ণ করেছে।
      </p>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">৪টি ব্লক ও অবস্থান্তর মৌল</h3>
      <div className="overflow-x-auto my-3 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>ব্লক</th>
              <th>সংখ্যা</th>
              <th>সাধারণ বিন্যাস</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="font-bold text-[var(--primary)]">s-ব্লক (প্রতিনিধি)</td><td>১৪টি</td><td className="font-mono"><MathInline tex="ns^{1\text{–}2}" /></td></tr>
            <tr><td className="font-bold text-[var(--success)]">p-ব্লক (প্রতিনিধি)</td><td>৩৬টি</td><td className="font-mono"><MathInline tex="ns^2 np^{1\text{–}6}" /></td></tr>
            <tr><td className="font-bold text-[var(--warning)]">d-ব্লক</td><td>৪১টি</td><td className="font-mono"><MathInline tex="(n-1)d^{1\text{–}10} ns^{1\text{–}2}" /></td></tr>
            <tr><td className="font-bold text-[var(--purple)]">f-ব্লক</td><td>২৭টি</td><td className="font-mono"><MathInline tex="(n-2)f^{1\text{–}14}(n-1)d^{0\text{–}1}ns^2" /></td></tr>
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <div className="font-bold mb-1">অবস্থান্তর মৌল</div>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            যেসব d-ব্লক মৌলের <strong>স্থিতিশীল আয়নে</strong> <MathInline tex="(n-1)d^{1\text{–}9}ns^0" /> থাকে।
            তাই <MathInline tex="\text{Fe}^{2+}(3d^6)" /> অবস্থান্তর, কিন্তু <MathInline tex="\text{Sc}^{3+}(3d^0)" /> ও{' '}
            <MathInline tex="\text{Zn}^{2+}(3d^{10})" /> <strong>অবস্থান্তর নয়</strong>।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <div className="font-bold mb-1">অভ্যন্তরীণ অবস্থান্তর মৌল</div>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            যেসব মৌলের স্থিতিশীল আয়নে <MathInline tex="(n-2)f^{1\text{–}13}ns^0" /> বিন্যাস থাকে (ল্যান্থানাইড ও অ্যাক্টিনাইড)।
          </p>
        </div>
      </div>

      {/* SECTION 6 */}
      <Heading id="bohr-table">৬. বোরের দীর্ঘ পর্যায় সারণি</Heading>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        {[
          ['১. ৭টি পর্যায় ও ১৮টি গ্রুপ', 'আবিষ্কৃত ও ভবিষ্যতের মৌলের জায়গাসহ ৭টি অনুভূমিক সারি ও ১৮টি খাড়া কলাম। কোনো উপগ্রুপ (A/B) নেই।'],
          ['২. প্রতিটি মৌলের অনন্য ঘর', 'সর্বোচ্চ n দিয়ে পর্যায় ও উপকক্ষের ইলেকট্রন দিয়ে গ্রুপ ঠিক হয় বলে দুটি মৌলের জায়গা কখনো এক হয় না।'],
          ['৩. পূর্ণ সংখ্যার পারমাণবিক সংখ্যা', 'পারমাণবিক সংখ্যা ১ একক করে পূর্ণ সংখ্যায় বাড়ায় প্রতিটি মৌলের জন্য একটিই নির্দিষ্ট ঘর আছে।'],
          ['৪. ল্যান্থানাইড (বিরল মৃত্তিকা)', 'La(57)-এর পরের ১৪টি মৌলে ইলেকট্রন ভেতরের 4f-এ ঢোকে। বাইরের কক্ষ অভিন্ন হওয়ায় সবাই +3 যোজ্যতা দেখায় ও গ্রুপ ৩-এ বসে।'],
          ['৫. অ্যাক্টিনাইড সিরিজ', 'Ac(89)-এর পরের ১৪টি মৌলে ইলেকট্রন ভেতরের 5f-এ ঢোকে। বাইরের কক্ষ একই হওয়ায় এরাও গ্রুপ ৩-এ থাকে।'],
          ['৬. ৭টি নিষ্ক্রিয় গ্যাস (গ্রুপ ১৮)', 'He, Ne, Ar, Kr, Xe, Rn ও Og ১৮তম গ্রুপে বসে। আধুনিক দীর্ঘ সারণিতে শূন্য গ্রুপ নেই।'],
        ].map(([title, body]) => (
          <div key={title} className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
            <h3 className="font-bold text-sm text-[var(--fg)] mb-1">{title}</h3>
            <p className="text-xs sm:text-sm text-[var(--muted)]">{body}</p>
          </div>
        ))}
      </div>

      {/* SECTION 7 */}
      <Heading id="practice">৭. হাতে-কলমে প্র্যাকটিস ও কুইজ</Heading>

      <Callout type="tip" title="অবস্থান নির্ণয়ের শর্টকাট নিয়ম">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>পর্যায়:</strong> ইলেকট্রন বিন্যাসের সর্বোচ্চ <MathInline tex="n" />।</li>
          <li><strong>s-ব্লক:</strong> গ্রুপ = <MathInline tex="ns" /> ইলেকট্রন (ব্যতিক্রম: He → গ্রুপ ১৮)।</li>
          <li><strong>p-ব্লক:</strong> গ্রুপ = <MathInline tex="10 + ns + np" />।</li>
          <li><strong>d-ব্লক:</strong> গ্রুপ = <MathInline tex="(n-1)d + ns" />।</li>
          <li><strong>f-ব্লক:</strong> সবসময় <strong>গ্রুপ ৩</strong>।</li>
        </ul>
      </Callout>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>মৌল</th>
              <th>ইলেকট্রন বিন্যাস</th>
              <th>পর্যায়</th>
              <th>গ্রুপ</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="font-semibold">Li (3)</td><td className="font-mono">1s² 2s¹</td><td>২য়</td><td><strong>১</strong></td></tr>
            <tr><td className="font-semibold">O (8)</td><td className="font-mono">1s² 2s² 2p⁴</td><td>২য়</td><td><strong>১৬</strong></td></tr>
            <tr><td className="font-semibold">P (15)</td><td className="font-mono">[Ne] 3s² 3p³</td><td>৩য়</td><td><strong>১৫</strong></td></tr>
            <tr><td className="font-semibold">Ag (47) ★</td><td className="font-mono">[Kr] 4d¹⁰ 5s¹</td><td>৫ম</td><td><strong>১১</strong></td></tr>
            <tr><td className="font-semibold">Zn (30)</td><td className="font-mono">[Ar] 3d¹⁰ 4s²</td><td>৪র্থ</td><td><strong>১২</strong></td></tr>
            <tr><td className="font-semibold">Br (35)</td><td className="font-mono">[Ar] 3d¹⁰ 4s² 4p⁵</td><td>৪র্থ</td><td><strong>১৭</strong></td></tr>
            <tr><td className="font-semibold">Rb (37)</td><td className="font-mono">[Kr] 5s¹</td><td>৫ম</td><td><strong>১</strong></td></tr>
            <tr><td className="font-semibold">La (57) ★</td><td className="font-mono">[Xe] 5d¹ 6s²</td><td>৬ষ্ঠ</td><td><strong>৩</strong></td></tr>
            <tr><td className="font-semibold">Xe (54)</td><td className="font-mono">[Kr] 4d¹⁰ 5s² 5p⁶</td><td>৫ম</td><td><strong>১৮</strong></td></tr>
            <tr><td className="font-semibold">Fr (87)</td><td className="font-mono">[Rn] 7s¹</td><td>৭ম</td><td><strong>১</strong></td></tr>
          </tbody>
        </table>
      </div>

      <Callout type="tip" title="মনে রাখার সহজ ছন্দ ও নোট">
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>৭টি অপধাতু:</strong> <em>"বড় (B) ছেলে (Si) যেন (Ge) আজ (As) সব (Sb) থেকে (Te) আতেল (At)"</em>।
          </li>
          <li>
            <strong>পুরাতন গ্রুপ পদ্ধতি:</strong> s-ব্লক IA–IIA; p-ব্লক IIIA–VIIA ও শূন্য (0); d-ব্লক IIIB–VIIB, যোগফল ৮/৯/১০ হলে VIII, ১১ হলে IB, ১২ হলে IIB।
          </li>
        </ul>
      </Callout>

      <QuizSection questions={LECTURE_01_QUIZ} title="নিজেকে যাচাই করুন" />
    </article>
  );
}
