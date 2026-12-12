"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import BohrScalingSim from './animations/BohrScalingSim.jsx';
import ElectronEnergyWellSim from './animations/ElectronEnergyWellSim.jsx';
import ExcitedStateElevatorSim from './animations/ExcitedStateElevatorSim.jsx';
import SommerfeldEllipseSim from './animations/SommerfeldEllipseSim.jsx';
import DeBroglieScaleSim from './animations/DeBroglieScaleSim.jsx';
import HeisenbergPracticalSim from './animations/HeisenbergPracticalSim.jsx';
import HeisenbergNucleusSim from './animations/HeisenbergNucleusSim.jsx';
import SchrodingerCloudSim from './animations/SchrodingerCloudSim.jsx';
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
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ২</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          বোর মডেলের গাণিতিক প্রমাণ ও আধুনিক কোয়ান্টাম বলবিদ্যার ভিত্তি
        </h1>
      </header>

      {/* SECTION 1: TWO BASIS EQUATIONS & 5 CONSTANTS */}
      <Heading id="constants-basis">১. ভিত্তি সমীকরণ ও ৫টি ধ্রুবকের পরিচয়</Heading>

      <p>
        বোর মডেলের সব বড় সূত্র (ব্যাসার্ধ, বেগ, শক্তি) মুখস্থ করার দরকার নেই—মাত্র <strong>২টি মৌলিক ভৌত সমীকরণ</strong>{' '}
        থেকেই সবকিছু ধাপে ধাপে বেরিয়ে আসে:
      </p>

      <MathBlock tex="\text{(i) কেন্দ্রবিমুখী বল = স্থির তড়িৎ আকর্ষণ বল:} \quad \frac{mv^2}{r} = \frac{1}{4\pi\varepsilon_0}\cdot\frac{Ze^2}{r^2} \implies v^2 = \frac{Ze^2}{4\pi\varepsilon_0 mr}" />
      <MathBlock tex="\text{(ii) বোরের কৌণিক ভরবেগের শর্ত:} \quad mvr = \frac{nh}{2\pi} \implies v^2 = \frac{n^2 h^2}{4\pi^2 m^2 r^2}" />

      <p>
        এই সূত্রগুলোতে মোট <strong>৫টি ধ্রুবক</strong> (যাদের মান কখনোই বদলায় না) এবং <strong>২টি চলক</strong> (
        <MathInline tex="n" /> = কক্ষপথ নম্বর ও <MathInline tex="Z" /> = প্রোটন সংখ্যা) আছে:
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>প্রতীক</th>
              <th>পরিচয় ও সহজ অর্থ</th>
              <th>SI এককে মান</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono font-bold"><MathInline tex="\varepsilon_0" /></td>
              <td><strong>এপসাইলন-নট</strong> (শূন্য মাধ্যমের ভেদনযোগ্যতা — শূন্যস্থানে তড়িৎ বল কত সহজে কাজ করে তার মাপকাঠি)</td>
              <td className="font-mono"><MathInline tex="8.854 \times 10^{-12}\text{ C}^2\text{ N}^{-1}\text{ m}^{-2}" /></td>
            </tr>
            <tr>
              <td className="font-mono font-bold"><MathInline tex="h" /></td>
              <td><strong>প্ল্যাঙ্কের ধ্রুবক</strong> (শক্তি ও কৌণিক ভরবেগের খুদে প্যাকেট মাপার মূল ধ্রুবক)</td>
              <td className="font-mono"><MathInline tex="6.626 \times 10^{-34}\text{ J s}" /></td>
            </tr>
            <tr>
              <td className="font-mono font-bold"><MathInline tex="\pi" /></td>
              <td><strong>পাই</strong> (বৃত্তের পরিধি ও ব্যাসের অনুপাত)</td>
              <td className="font-mono"><MathInline tex="3.1416" /> (এককহীন)</td>
            </tr>
            <tr>
              <td className="font-mono font-bold"><MathInline tex="m" /></td>
              <td><strong>ইলেকট্রনের ভর</strong></td>
              <td className="font-mono"><MathInline tex="9.109 \times 10^{-31}\text{ kg}" /></td>
            </tr>
            <tr>
              <td className="font-mono font-bold"><MathInline tex="e" /></td>
              <td><strong>ইলেকট্রনের আধানের মান</strong></td>
              <td className="font-mono"><MathInline tex="1.602 \times 10^{-19}\text{ C}" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm text-[var(--muted)]">
        <strong>দৈর্ঘ্যের ক্ষুদ্র একক রূপান্তর:</strong>{' '}
        <MathInline tex="1\text{ \AA} = 10^{-10}\text{ m}" />,{' '}
        <MathInline tex="1\text{ nm} = 10^{-9}\text{ m}" />, এবং{' '}
        <MathInline tex="1\text{ pm} = 10^{-12}\text{ m}" />।
      </p>

      {/* SECTION 2: BOHR DERIVATIONS */}
      <Heading id="bohr-derivations">২. ব্যাসার্ধ, বেগ, কম্পাঙ্ক ও মোট শক্তির প্রমাণ</Heading>

      <SubHeading>(ক) n-তম কক্ষপথের ব্যাসার্ধ (<MathInline tex="r_n" />)</SubHeading>
      <p>সমীকরণ (i) ও (ii)-এর ডান পাশ দুটি সমান করে কাটাকাটি করলেই পাই:</p>
      <MathBlock tex="\frac{Ze^2}{4\pi\varepsilon_0 mr} = \frac{n^2 h^2}{4\pi^2 m^2 r^2} \implies r_n = \frac{\varepsilon_0 n^2 h^2}{\pi m Z e^2}" />
      <p>সব ধ্রুবকের মান বসিয়ে (<MathInline tex="a_0 = \frac{\varepsilon_0 h^2}{\pi m e^2} = 0.529 \times 10^{-10}\text{ m}" />):</p>
      <MathBlock tex="r_n = 0.529 \times 10^{-10}\,\frac{n^2}{Z}\text{ m} = 0.529\,\frac{n^2}{Z}\text{ \AA} = 52.9\,\frac{n^2}{Z}\text{ pm}" />

      <SubHeading>(খ) n-তম কক্ষপথে বেগ (<MathInline tex="v_n" />), আবর্তন কম্পাঙ্ক (<MathInline tex="f_n" />) ও আবর্তনকাল (<MathInline tex="T_n" />)</SubHeading>
      <p>
        <MathInline tex="v = \frac{nh}{2\pi m r_n}" />-এ <MathInline tex="r_n" />-এর মান বসালেই বেগের সূত্র পাওয়া যায়:
      </p>
      <MathBlock tex="v_n = \frac{Ze^2}{2\varepsilon_0 nh} = 2.188 \times 10^6\,\frac{Z}{n}\text{ m s}^{-1}" />
      <MathBlock tex="\text{আবর্তন কম্পাঙ্ক } f_n = \frac{v_n}{2\pi r_n} \propto \frac{Z^2}{n^3} \qquad \text{এবং আবর্তনকাল } T_n = \frac{2\pi r_n}{v_n} \propto \frac{n^3}{Z^2}" />

      <SubHeading>(গ) মোট শক্তি (<MathInline tex="E_n" />)</SubHeading>
      <p>
        গতিশক্তি <MathInline tex="K = \frac{1}{2}mv^2 = +\frac{Ze^2}{8\pi\varepsilon_0 r}" /> এবং স্থিতিশক্তি{' '}
        <MathInline tex="U = -\frac{Ze^2}{4\pi\varepsilon_0 r}" /> যোগ করে <MathInline tex="r_n" /> বসালে:
      </p>
      <MathBlock tex="E_n = K + U = -\frac{Ze^2}{8\pi\varepsilon_0 r_n} = -\frac{m Z^2 e^4}{8\varepsilon_0^2 n^2 h^2}" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 my-3 text-center text-xs sm:text-sm">
        <div className="p-3 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
          <div className="text-[var(--muted)] mb-1">প্রতি পরমাণু (জুল)</div>
          <MathInline tex="E_n = -2.18 \times 10^{-18}\frac{Z^2}{n^2}\text{ J}" />
        </div>
        <div className="p-3 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
          <div className="text-[var(--muted)] mb-1">ইলেকট্রন-ভোল্ট (eV)</div>
          <MathInline tex="E_n = -13.6\,\frac{Z^2}{n^2}\text{ eV}" />
        </div>
        <div className="p-3 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
          <div className="text-[var(--muted)] mb-1">প্রতি মোল (kJ/mol)</div>
          <MathInline tex="E_n = -1313.3\,\frac{Z^2}{n^2}\text{ kJ mol}^{-1}" />
        </div>
      </div>

      <BohrScalingSim isDark={isDark} />

      {/* SECTION 3: KINETIC VS POTENTIAL ENERGY */}
      <Heading id="kinetic-potential">৩. গতিশক্তি বনাম স্থিতিশক্তির গভীর বিশ্লেষণ</Heading>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h4 className="font-bold text-[var(--primary)] mb-1.5">গতিশক্তি (K) = ‘দৌড়ানোর শক্তি’ (সবসময় +)</h4>
          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
            ইলেকট্রন নিউক্লিয়াসের চারপাশে সেকেন্ডে প্রায় ২২ লাখ মিটার বেগে দৌড়াচ্ছে! <MathInline tex="K = \frac{1}{2}mv^2" />{' '}
            কখনো ঋণাত্মক হয় না। নিউক্লিয়াসের যত <strong>কাছে</strong> থাকে, আকর্ষণ তত বেশি—তাই পড়ে যাওয়া ঠেকাতে বেশি জোরে
            দৌড়াতে হয় (<strong>K বেশি</strong>); দূরে গেলে বেগ ও <MathInline tex="K" /> <strong>কমে</strong>!
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h4 className="font-bold text-[var(--danger)] mb-1.5">স্থিতিশক্তি (U) = ‘কূপের গভীরতা / ঋণ’ (সবসময় −)</h4>
          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
            অসীম দূরত্বে (<MathInline tex="n = \infty" />) কোনো আকর্ষণ নেই—সেখানে শক্তি <MathInline tex="0" />। নিউক্লিয়াসের
            আকর্ষণের কূপের ভেতরে আটকা থাকায় এর শক্তি শূন্যের নিচে (<strong>ঋণাত্মক</strong>)। মুক্ত করতে বাইরে থেকে ঠিক{' '}
            <MathInline tex="+|E|" /> পরিমাণ ধনাত্মক শক্তি দিতে হয়!
          </p>
        </div>
      </div>

      <MathBlock tex="U = -2K \qquad \text{এবং} \qquad E = K + U = -K = \frac{U}{2}" />

      <ElectronEnergyWellSim isDark={isDark} />

      <Callout type="warning" title="পরীক্ষার সবচেয়ে বড় ফাঁদ: কক্ষপথ বাড়লে (n = 1 → 2 → 3) কোনটি বাড়ে আর কোনটি কমে?">
        <div className="overflow-x-auto mt-2 rounded-lg border border-[var(--card-border)]">
          <table className="note-table">
            <thead>
              <tr>
                <th>রাশি</th>
                <th>n = 1-এ মান</th>
                <th>n = 2-এ মান</th>
                <th>দূরে গেলে কী হলো?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold">গতিশক্তি (<MathInline tex="K" />)</td>
                <td className="font-mono"><MathInline tex="+13.6\text{ eV}" /></td>
                <td className="font-mono"><MathInline tex="+3.4\text{ eV}" /></td>
                <td><strong>কমে!</strong> (দূরে আস্তে ঘোরে)</td>
              </tr>
              <tr>
                <td className="font-semibold">স্থিতিশক্তি (<MathInline tex="U" />)</td>
                <td className="font-mono"><MathInline tex="-27.2\text{ eV}" /></td>
                <td className="font-mono"><MathInline tex="-6.8\text{ eV}" /></td>
                <td><strong>বাড়ে!</strong> (<MathInline tex="-27.2" />-এর চেয়ে <MathInline tex="-6.8" /> বড় সংখ্যা)</td>
              </tr>
              <tr>
                <td className="font-semibold">মোট শক্তি (<MathInline tex="E" />)</td>
                <td className="font-mono"><MathInline tex="-13.6\text{ eV}" /></td>
                <td className="font-mono"><MathInline tex="-3.4\text{ eV}" /></td>
                <td><strong>বাড়ে!</strong> (<MathInline tex="0" />-এর দিকে এগোয়)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Callout>

      {/* SECTION 4: EXCITED STATES & WORKED EXAMPLES */}
      <Heading id="excited-states">৪. আয়নের উত্তেজিত অবস্থা ও গাণিতিক উদাহরণ</Heading>

      <p>
        বোরের সূত্র কেবল <strong>১টি ইলেকট্রনযুক্ত</strong> পরমাণু বা আয়নে (<MathInline tex="\text{H}, \text{He}^+, \text{Li}^{2+}, \text{Be}^{3+}" />)
        খাটে। স্বাভাবিক শান্ত অবস্থায় ওই একমাত্র ইলেকট্রনটি থাকে সবচেয়ে নিচের স্তরে (<MathInline tex="n = 1" />)—যাকে বলে{' '}
        <strong>ভূমি অবস্থা (Ground State)</strong>।
      </p>

      <Callout type="analogy" title="দালানের তলার হিসাব: কেন ‘২য় উত্তেজিত অবস্থা’ মানে n = 3 (n = 2 নয়!)?">
        <p>
          পরমাণুকে একটি বহুতল দালান ভাবো: <strong>নিচতলা (Ground Floor)</strong> হলো <MathInline tex="n = 1" /> (ভূমি অবস্থা)।
          তাই শক্তি শোষণ করে <strong>১ম তলায়</strong> উঠলে হয় <strong>১ম উত্তেজিত অবস্থা (<MathInline tex="n = 2" />)</strong>, আর{' '}
          <strong>২য় তলায়</strong> উঠলে হয় <strong>২য় উত্তেজিত অবস্থা (<MathInline tex="n = 3" />)</strong>!
        </p>
        <p>
          <strong>শর্টকাট সূত্র:</strong> “<MathInline tex="k" />-তম উত্তেজিত অবস্থা” বললে{' '}
          <MathInline tex="n = k + 1" />; কিন্তু সরাসরি “<MathInline tex="k" />-তম কক্ষপথ” বললে <MathInline tex="n = k" />!
        </p>
      </Callout>

      <ExcitedStateElevatorSim />

      <SubHeading>গুরুত্বপূর্ণ গাণিতিক উদাহরণ</SubHeading>
      <div className="space-y-3 my-3 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1">
          <div className="font-bold text-[var(--fg)]">উদাহরণ ১: H বনাম Li²⁺ আয়নের ২য় কক্ষপথের ব্যাসার্ধ তুলনা</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="r_2(\text{H}) = 52.9 \times \frac{2^2}{1} = 211.6\text{ pm}" /> এবং{' '}
            <MathInline tex="r_2(\text{Li}^{2+}) = 52.9 \times \frac{2^2}{3} = 70.53\text{ pm}" />। অর্থাৎ{' '}
            <MathInline tex="\text{H}" />-এর ব্যাসার্ধ <MathInline tex="\text{Li}^{2+}" />-এর ঠিক ৩ গুণ।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1">
          <div className="font-bold text-[var(--fg)]">উদাহরণ ২: He⁺ আয়নের ২য় উত্তেজিত অবস্থায় শক্তি</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="\text{He}^+" />-এর <MathInline tex="Z = 2" />, আর ২য় উত্তেজিত অবস্থা মানে{' '}
            <MathInline tex="n = 2 + 1 = 3" />। তাই{' '}
            <MathInline tex="E_3 = -13.6 \times \frac{2^2}{3^2} = -6.04\text{ eV}" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1">
          <div className="font-bold text-[var(--fg)]">উদাহরণ ৩: H-এর ৩য় কক্ষপথে বেগ ও প্রতি সেকেন্ডে আবর্তন সংখ্যা</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="v_3 = 2.188\times 10^6 \times \frac{1}{3} = 7.29 \times 10^5\text{ m s}^{-1}" />,{' '}
            <MathInline tex="r_3 = 0.529 \times 10^{-10} \times 9 = 4.761 \times 10^{-10}\text{ m}" />। তাই{' '}
            <MathInline tex="f_3 = \frac{v_3}{2\pi r_3} = 2.44 \times 10^{14}\text{ বার/সেকেন্ড}" />!
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1">
          <div className="font-bold text-[var(--fg)]">উদাহরণ ৪: H-এর ২য় কক্ষপথে গতিশক্তি (a₀-এর মাধ্যমে)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="mvr = \frac{nh}{2\pi} \implies K = \frac{(mv)^2}{2m} = \frac{n^2 h^2}{8\pi^2 m r^2}" />।
            ২য় কক্ষপথে <MathInline tex="n = 2" /> এবং <MathInline tex="r = 4a_0" /> বসিয়ে:{' '}
            <MathInline tex="K = \frac{4h^2}{8\pi^2 m (16a_0^2)} = \frac{h^2}{32\pi^2 m a_0^2}" />।
          </p>
        </div>
      </div>

      {/* SECTION 5: SOMMERFELD MODEL */}
      <Heading id="sommerfeld">৫. বোর–সোমারফিল্ড উপবৃত্তাকার কক্ষপথ</Heading>

      <p>
        সূক্ষ্ম বর্ণালি রেখা ব্যাখ্যা করতে ১৯১৫ সালে জার্মান বিজ্ঞানী <strong>আর্নল্ড সোমারফিল্ড</strong> প্রস্তাব করেন যে
        ইলেকট্রনের কক্ষপথ কেবল বৃত্তাকার নয়, <strong>উপবৃত্তাকারও (Elliptical)</strong> হতে পারে—যেখানে নিউক্লিয়াস কেন্দ্রে নয়,
        উপবৃত্তের <strong>একটি ফোকাসে</strong> থাকে। যেমন <MathInline tex="n = 4" /> শক্তিস্তরে ১টি বৃত্তাকার (
        <MathInline tex="k = 4" />) এবং ৩টি উপবৃত্তাকার (<MathInline tex="k = 3, 2, 1" />) পথ থাকে। উপবৃত্তাকার পথে
        নিউক্লিয়াসের কাছে এলে বেগ <strong>সর্বোচ্চ</strong> এবং দূরে গেলে <strong>সর্বনিম্ন</strong> হয়।
      </p>

      <SommerfeldEllipseSim isDark={isDark} />

      {/* SECTION 6: DE BROGLIE */}
      <Heading id="de-broglie">৬. দ্য ব্রগলির কণা–তরঙ্গ দ্বৈত ধর্ম</Heading>

      <p>
        ১৯২৪ সালে ফরাসি বিজ্ঞানী <strong>লুই দ্য ব্রগলি</strong> প্রমাণ করেন, আলোর মতোই প্রতিটি গতিশীল বস্তুকণার মধ্যে{' '}
        <strong>কণা ধর্ম ও তরঙ্গ ধর্ম—উভয়ই</strong> বিদ্যমান। প্ল্যাঙ্কের <MathInline tex="E = \frac{hc}{\lambda}" /> ও
        আইনস্টাইনের <MathInline tex="E = mc^2" /> সমান করে পাই:
      </p>

      <MathBlock tex="\frac{hc}{\lambda} = mc^2 \implies \lambda = \frac{h}{mc} \implies \text{যেকোনো গতিশীল কণার জন্য } \lambda = \frac{h}{mv} = \frac{h}{p}" />

      <p>
        <strong>ক্রিকেট বল বনাম ইলেকট্রন:</strong> তরঙ্গদৈর্ঘ্য ভরের ব্যস্তানুপাতিক (<MathInline tex="\lambda \propto \frac{1}{m}" />)।
        ক্রিকেট বল বা পিংপং বলের ভর অনেক বেশি হওয়ায় এদের তরঙ্গদৈর্ঘ্য আসে প্রায় <MathInline tex="10^{-34}\text{ m}" />—যা
        পরিমাপের অতীত। কিন্তু ইলেকট্রনের ভর অতি নগণ্য (<MathInline tex="9.109 \times 10^{-31}\text{ kg}" />) বলে এর
        তরঙ্গদৈর্ঘ্য হয় প্রায় <MathInline tex="0.33\text{ nm}" />—যা পরমাণুর আকারের সমান ও সহজেই পরিমাপযোগ্য!
      </p>

      <DeBroglieScaleSim isDark={isDark} />

      <Callout type="tip" title="দ্য ব্রগলির ৪টি জরুরি শর্টকাট সূত্র ও উদাহরণ">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>গতিশক্তি <MathInline tex="K" /> দেওয়া থাকলে:</strong> <MathInline tex="\lambda = \frac{h}{\sqrt{2mK}}" /></li>
          <li><strong><MathInline tex="V" /> ভোল্ট বিভবে ত্বরিত ইলেকট্রন:</strong> <MathInline tex="\lambda = \frac{h}{\sqrt{2meV}} = \frac{12.27}{\sqrt{V}}\text{ \AA}" /></li>
          <li><strong><MathInline tex="n" />-তম বোর কক্ষপথে:</strong> <MathInline tex="\lambda = 2\pi n a_0 = 3.33 \times n\text{ \AA}" /> (যেমন <MathInline tex="n=3 \implies 6\pi a_0" />)</li>
          <li><strong>উদাহরণ:</strong> <MathInline tex="0.1\text{ mg}" /> (<MathInline tex="10^{-7}\text{ kg}" />) বস্তুর <MathInline tex="\lambda = 3.313 \times 10^{-29}\text{ m}" /> হলে বেগ <MathInline tex="v = \frac{h}{m\lambda} = 200\text{ m s}^{-1}" /> এবং গতিশক্তি <MathInline tex="K = \frac{1}{2}mv^2 = 2 \times 10^{-3}\text{ J}" />।</li>
        </ul>
      </Callout>

      {/* SECTION 7: HEISENBERG UNCERTAINTY */}
      <Heading id="heisenberg">৭. হাইজেনবার্গের অনিশ্চয়তা নীতি ও বাস্তব প্রয়োগ</Heading>

      <p>
        আগে <strong>‘অনিশ্চয়তা’ (<MathInline tex="\Delta" />)</strong> শব্দের একদম সহজ বাংলা মানে বুঝি: কোনো কলম যদি ঠিক{' '}
        <strong>৫.০০ cm</strong> দাগে থাকে, তবে সন্দেহ নেই—অনিশ্চয়তা <MathInline tex="0" />। কিন্তু যদি বলা হয় কলমটি{' '}
        <strong>৪ থেকে ৬ cm-এর মধ্যে</strong> কোথাও আছে, তবে সন্দেহের ঘরটি <MathInline tex="6 - 4 = 2\text{ cm}" /> চওড়া—এই{' '}
        <strong>সন্দেহের রেঞ্জই হলো অনিশ্চয়তা (<MathInline tex="\Delta x" />)</strong>!
      </p>

      <p>
        ১৯২৭ সালে বিজ্ঞানী <strong>ওয়ার্নার হাইজেনবার্গ</strong> প্রমাণ করেন, কোনো অতি ক্ষুদ্র গতিশীল কণার{' '}
        <strong>অবস্থান (<MathInline tex="\Delta x" />)</strong> ও <strong>ভরবেগ (<MathInline tex="\Delta p = m\Delta v" />)</strong>{' '}
        একসাথে শতভাগ নিখুঁতভাবে জানা অসম্ভব:
      </p>

      <MathBlock tex="\Delta x \cdot \Delta p \ge \frac{h}{4\pi} \quad \implies \quad \Delta x \cdot (m\Delta v) \ge \frac{h}{4\pi} \quad \implies \quad \Delta x \cdot \Delta p \ge \frac{\hbar}{2}" />

      <Callout type="analogy" title="এটি যন্ত্রের দোষ নয়—প্রকৃতির নিয়ম! (DSLR ক্যামেরা ও লেজার ছিদ্র)">
        <p>
          <strong>DSLR ক্যামেরা উপমা:</strong> দ্রুত শাটারে (1/4000s) ছুটন্ত গাড়ির <strong>অবস্থান</strong> ঝকঝকে ধরা পড়ে (
          <MathInline tex="\Delta x" /> ছোট), কিন্তু ছবি দেখে বোঝা যায় না গাড়িটা কত বেগে ছুটছে (<MathInline tex="\Delta v" />{' '}
          বিশাল)! আবার ধীর শাটারে (1/10s) ঝাপসা দাগ দেখে <strong>বেগ</strong> আন্দাজ করা যায়, কিন্তু গাড়িটা ঠিক কোথায় আছে
          তা ঝাপসা হয়ে যায়!
        </p>
        <p>
          একইভাবে ক্রিকেট বলে <MathInline tex="m" /> বড় হওয়ায় <MathInline tex="\Delta v \approx 10^{-31}\text{ m s}^{-1}" />{' '}
          (টের পাওয়া যায় না), কিন্তু ইলেকট্রনের তরঙ্গকে এক বিন্দুতে চেপে ধরলেই এর ভরবেগ প্রচণ্ড ছড়িয়ে পড়ে!
        </p>
      </Callout>

      <HeisenbergPracticalSim isDark={isDark} />

      <SubHeading>বিখ্যাত প্রমাণ: ইলেকট্রন কখনোই নিউক্লিয়াসের ভেতরে থাকতে পারে না কেন?</SubHeading>
      <p>
        ইলেকট্রন নিউক্লিয়াসে থাকলে এর অবস্থানের সর্বোচ্চ অনিশ্চয়তা <MathInline tex="\Delta x = 10^{-15}\text{ m}" />। তখন
        হাইজেনবার্গের সূত্রমতে বেগের ন্যূনতম অনিশ্চয়তা দাঁড়ায়:
      </p>
      <MathBlock tex="\Delta v \ge \frac{h}{4\pi m \Delta x} = \frac{6.626 \times 10^{-34}}{4 \times 3.1416 \times 9.109 \times 10^{-31} \times 10^{-15}} = 5.79 \times 10^{10}\text{ m s}^{-1}" />
      <p>
        এই বেগ <strong>আলোর বেগের (<MathInline tex="3 \times 10^8\text{ m s}^{-1}" />) চেয়েও প্রায় ১৯৩ গুণ বেশি</strong>—যা
        সম্পূর্ণ অসম্ভব! তাই ইলেকট্রন কখনোই নিউক্লিয়াসের ভেতরে থাকতে পারে না।
      </p>

      <HeisenbergNucleusSim isDark={isDark} />

      <Callout type="info" title="বাস্তব জীবনে হাইজেনবার্গের অনিশ্চয়তা নীতির ৩টি অসাধারণ ভূমিকা">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>পরমাণুর স্থায়িত্ব:</strong> নিউক্লিয়াসের ক্ষুদ্র জায়গায় আটকা পড়লে বেগ বিস্ফোরিত হয়ে যাবে বলেই ইলেকট্রন চুপসে না গিয়ে বাইরে অরবিটাল মেঘ হিসেবে ছড়িয়ে থাকে।</li>
          <li><strong>স্মার্টফোন ও কম্পিউটারের Flash SSD:</strong> অনিশ্চয়তা থেকে সৃষ্ট <strong>কোয়ান্টাম টানেলিং</strong> কাজে লাগিয়েই আধুনিক ফ্ল্যাশ মেমোরিতে ডেটা সংরক্ষণ করা হয়।</li>
          <li><strong>সূর্যের আলো ও তাপ:</strong> সূর্যের কেন্দ্রে প্রোটনগুলো বিকর্ষণ পেরিয়ে কোয়ান্টাম টানেলিংয়ের মাধ্যমে কাছাকাছি এসে নিউক্লিয়ার ফিউশন ঘটায়।</li>
        </ul>
      </Callout>

      {/* SECTION 8: SCHRODINGER WAVE EQUATION */}
      <Heading id="schrodinger">৮. শ্রোডিঞ্জারের তরঙ্গ সমীকরণ ও কালক্রম</Heading>

      <p>
        ১৯২৬ সালে অস্ট্রিয়ান পদার্থবিজ্ঞানী <strong>এরউইন শ্রোডিঞ্জার</strong> ইলেকট্রনকে ত্রিমাত্রিক (3D) স্থির তরঙ্গ হিসেবে
        বিবেচনা করে তাঁর বিখ্যাত তরঙ্গ সমীকরণ প্রকাশ করেন:
      </p>

      <MathBlock tex="\frac{\partial^2\psi}{\partial x^2} + \frac{\partial^2\psi}{\partial y^2} + \frac{\partial^2\psi}{\partial z^2} + \frac{8\pi^2 m}{h^2}(E - V)\psi = 0 \qquad \text{বা } \nabla^2\psi + \frac{8\pi^2 m}{h^2}(E - V)\psi = 0" />

      <p>
        এখানে <MathInline tex="\psi" /> (সাই) = তরঙ্গ ফাংশন, <MathInline tex="E" /> = মোট শক্তি, <MathInline tex="V" /> =
        স্থিতিশক্তি এবং <MathInline tex="E - V" /> = গতিশক্তি। উত্তম আচরণকারী তরঙ্গ ফাংশনের (Well-behaved{' '}
        <MathInline tex="\psi" />) ৬টি শর্ত: (১) বাস্তব, (২) সরাসরি ভৌত তাৎপর্য নেই, (৩) এক মান বিশিষ্ট, (৪) অবিচ্ছিন্ন, (৫)
        অবিচ্ছিন্ন ঢাল ও (৬) সসীম।
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>বৈশিষ্ট্য</th>
              <th>তরঙ্গ ফাংশন (<MathInline tex="\psi" />)</th>
              <th>সম্ভাব্যতা ঘনত্ব (<MathInline tex="\psi^2" />)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">ভৌত তাৎপর্য</td>
              <td>সরাসরি নেই; শুধু তরঙ্গের বিস্তার (Amplitude) বোঝায়</td>
              <td>আছে; ত্রিমাত্রিক স্থানে ইলেকট্রন পাওয়ার সম্ভাবনা নির্দেশ করে</td>
            </tr>
            <tr>
              <td className="font-semibold">চিহ্ন</td>
              <td>ধনাত্মক (<MathInline tex="+" />) বা ঋণাত্মক (<MathInline tex="-" />) হতে পারে</td>
              <td>সর্বদা অঋণাত্মক (<MathInline tex="\ge 0" />), কখনো ঋণাত্মক নয়</td>
            </tr>
            <tr>
              <td className="font-semibold">নির্দেশনা</td>
              <td>যেমন <MathInline tex="\psi_{2,1,0} \to 2p_z" />, <MathInline tex="\psi_{3,2,0} \to 3d_{z^2}" /></td>
              <td>৯০–৯৫% সম্ভাবনার মেঘ = <strong>অরবিটাল</strong>; <MathInline tex="\psi^2 = 0" /> স্থান = <strong>নোড</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <SchrodingerCloudSim isDark={isDark} />

      <Callout type="tip" title="একনজরে আধুনিক পরমাণু মডেলের ঐতিহাসিক কালক্রম">
        <p className="text-xs sm:text-sm leading-relaxed">
          ফ্যারাডে (১৮৩২: তড়িৎ বিশ্লেষণ) → স্টোনী (১৮৭৪: ইলেকট্রন ধারণা) → ক্রুকস (১৮৭৯: ক্যাথোড রশ্মি) → রিডবার্গ (১৮৮৫:
          H-বর্ণালি) → থমসন (১৮৯৭: ইলেকট্রন) → প্ল্যাঙ্ক (১৯০০: কোয়ান্টাম তত্ত্ব) → আইনস্টাইন (১৯০৫: ফটোইলেকট্রিক) →
          মিলিকান (১৯০৯: চার্জ <MathInline tex="e" />) → রাদারফোর্ড (১৯১১: নিউক্লিয়াস) → বোর (১৯১৩: কোয়ান্টাম মডেল) →
          দ্য ব্রগলি (১৯২৪: দ্বৈত ধর্ম) → পাউলি (১৯২৫: বর্জন নীতি) → শ্রোডিঞ্জার (১৯২৬: তরঙ্গ সমীকরণ) → হাইজেনবার্গ
          (১৯২৭: অনিশ্চয়তা নীতি)।
        </p>
      </Callout>

      {/* SECTION 9: QUIZ */}
      <Heading id="quiz">৯. নিজেকে যাচাই করুন</Heading>
      <QuizSection questions={LECTURE_02_QUIZ} title="লেকচার ২ — মূল্যায়ন কুইজ" />
    </article>
  );
}
