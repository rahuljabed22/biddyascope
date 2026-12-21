"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import NegativeAngleSim from './animations/NegativeAngleSim.jsx';
import QuadrantFlipSim from './animations/QuadrantFlipSim.jsx';
import AngleDecoderSim from './animations/AngleDecoderSim.jsx';
import SeriesPairerSim from './animations/SeriesPairerSim.jsx';
import QuadrantLockSim from './animations/QuadrantLockSim.jsx';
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

function WorkedBox({ title, children }) {
  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-4 sm:p-5 space-y-3">
      <div className="text-sm sm:text-base font-bold text-[var(--primary)] pb-2 border-b border-[var(--card-border)]">
        {title}
      </div>
      <div className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--fg)]">{children}</div>
    </div>
  );
}

export default function Lecture01({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Clean Minimal Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ১</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          সংযুক্ত কোণের ত্রিকোণমিতিক অনুপাত ও প্যাটার্ন এক্স-রে সিস্টেম
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="coord-foundation">১. স্থানাঙ্ক ও চতুর্ভাগের মূল ভিত্তি</Heading>

      <p>
        ত্রিকোণমিতি মানেই শুধু সমকোণী ত্রিভুজের মুখস্থ অনুপাত নয়—আসলে এটি মূলবিন্দু <MathInline tex="O(0, 0)" /> থেকে
        ঘূর্ণায়মান একটি ব্যাসার্ধ ভেক্টর <MathInline tex="OP = r" />-এর <MathInline tex="(x, y)" /> স্থানাঙ্কের গল্প।
      </p>

      <p>
        রশ্মিটি ধনাত্মক <MathInline tex="X" />-অক্ষ (<MathInline tex="OX" />) থেকে ঘড়ির কাঁটার বিপরীত দিকে{' '}
        <MathInline tex="\theta" /> (থিটা) কোণে ঘুরে <MathInline tex="P(x, y)" /> বিন্দুতে থামলে প্রতিটি প্রতীকের অর্থ হলো:
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong><MathInline tex="x" /> (ভুজ / ভূমি):</strong> মূলবিন্দু থেকে ডান-বামের অনুভূমিক দূরত্ব—ডানে{' '}
          <MathInline tex="+" />, বামে <MathInline tex="-" />।
        </li>
        <li>
          <strong><MathInline tex="y" /> (কোটি / লম্ব):</strong> মূলবিন্দু থেকে ওপর-নিচের উল্লম্ব দূরত্ব—ওপরে{' '}
          <MathInline tex="+" />, নিচে <MathInline tex="-" />।
        </li>
        <li>
          <strong><MathInline tex="r = \sqrt{x^2 + y^2}" /> (ব্যাসার্ধ ভেক্টর / অতিভুজ):</strong> এটি দূরত্ব, তাই{' '}
          <strong>যেকোনো চতুর্ভাগেই <MathInline tex="r" /> সর্বদা ধনাত্মক (<MathInline tex="r > 0" />)</strong>।
        </li>
      </ul>

      <MathBlock tex="\sin\theta = \frac{y}{r}, \qquad \cos\theta = \frac{x}{r}, \qquad \tan\theta = \frac{y}{x}" />
      <MathBlock tex="\csc\theta = \frac{r}{y}, \qquad \sec\theta = \frac{r}{x}, \qquad \cot\theta = \frac{x}{y}" />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>চতুর্ভাগ</th>
              <th>কোণের সীমা</th>
              <th><MathInline tex="(x, y)" />-এর চিহ্ন</th>
              <th>ধনাত্মক অনুপাত</th>
              <th>কেন ধনাত্মক?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">১ম ঘর (All)</td>
              <td><MathInline tex="0^\circ < \theta < 90^\circ" /></td>
              <td className="font-mono"><MathInline tex="(+, +)" /></td>
              <td>সব ৬টিই ধনাত্মক</td>
              <td><MathInline tex="x > 0, y > 0, r > 0" /></td>
            </tr>
            <tr>
              <td className="font-semibold">২য় ঘর (Sin)</td>
              <td><MathInline tex="90^\circ < \theta < 180^\circ" /></td>
              <td className="font-mono"><MathInline tex="(-, +)" /></td>
              <td><MathInline tex="\sin, \csc" /></td>
              <td>শুধু <MathInline tex="y > 0 \implies \frac{y}{r} > 0" /></td>
            </tr>
            <tr>
              <td className="font-semibold">৩য় ঘর (Tan)</td>
              <td><MathInline tex="180^\circ < \theta < 270^\circ" /></td>
              <td className="font-mono"><MathInline tex="(-, -)" /></td>
              <td><MathInline tex="\tan, \cot" /></td>
              <td><MathInline tex="\frac{-y}{-x} = + \implies \tan > 0" /></td>
            </tr>
            <tr>
              <td className="font-semibold">৪র্থ ঘর (Cos)</td>
              <td><MathInline tex="270^\circ < \theta < 360^\circ" /></td>
              <td className="font-mono"><MathInline tex="(+, -)" /></td>
              <td><MathInline tex="\cos, \sec" /></td>
              <td>শুধু <MathInline tex="x > 0 \implies \frac{x}{r} > 0" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 2 */}
      <Heading id="negative-angle">২. ঋণাত্মক কোণ (−θ)-এর সম্পূর্ণ জ্যামিতিক প্রমাণ</Heading>

      <p>
        ধনাত্মক কোণ <MathInline tex="+\theta" /> মানে আদি অবস্থান <MathInline tex="OX" /> থেকে ঘড়ির কাঁটার{' '}
        <strong>বিপরীত</strong> দিকে ঘোরা, আর ঋণাত্মক কোণ <MathInline tex="-\theta" /> মানে ঘড়ির কাঁটার{' '}
        <strong>দিকে</strong> (নিচে) ঘোরা।
      </p>

      {/* Co-located Visual #1 */}
      <NegativeAngleSim isDark={isDark} />

      <WorkedBox title="জ্যামিতিক প্রমাণ: (−θ) কোণের ৬টি ত্রিকোণমিতিক অনুপাত">
        <p>
          <strong>অঙ্কন:</strong> মনে করি, একটি ঘূর্ণায়মান রশ্মি <MathInline tex="OX" /> থেকে ঘড়ির কাঁটার বিপরীত দিকে ঘুরে{' '}
          <MathInline tex="\angle XOP = \theta" /> এবং অপর একটি রশ্মি ঘড়ির কাঁটার দিকে ঘুরে সমপরিমাণ ঋণাত্মক কোণ{' '}
          <MathInline tex="\angle XOQ = -\theta" /> উৎপন্ন করে। <MathInline tex="OP" />-এর ওপর যেকোনো বিন্দু{' '}
          <MathInline tex="P" /> নিয়ে <MathInline tex="OX" />-এর ওপর <MathInline tex="PN" /> লম্ব আঁকি এবং একে নিচে বর্ধিত
          করি যেন <MathInline tex="OQ" />-কে <MathInline tex="Q" /> বিন্দুতে ছেদ করে।
        </p>
        <p>
          <strong>সর্বসমতা প্রমাণ:</strong> <MathInline tex="\triangle OPN" /> এবং <MathInline tex="\triangle OQN" />{' '}
          সমকোণী ত্রিভুজদ্বয়ে: (i) <MathInline tex="\angle PON = \angle QON = \theta" /> (কোণের মান সমান),
          (ii) <MathInline tex="\angle ONP = \angle ONQ = 90^\circ" />, এবং (iii) <MathInline tex="ON" /> সাধারণ বাহু।
          সুতরাং <strong><MathInline tex="\triangle OPN \cong \triangle OQN" /></strong>।
        </p>
        <p>
          <strong>স্থানাঙ্কের সম্পর্ক:</strong> সর্বসম হওয়ায় অতিভুজ <MathInline tex="OP = OQ = r" /> (ধনাত্মক) এবং লম্বের
          দৈর্ঘ্য <MathInline tex="QN = PN" />। ধরি, <MathInline tex="P" /> ও <MathInline tex="Q" /> বিন্দুর স্থানাঙ্ক
          যথাক্রমে <MathInline tex="(x, y)" /> ও <MathInline tex="(x', y')" />। যেহেতু <MathInline tex="Q" /> বিন্দু
          <MathInline tex="X" />-অক্ষের নিচে কিন্তু একই ডান দিকে আছে, তাই:
        </p>
        <MathBlock tex="x' = +x \qquad \text{এবং} \qquad y' = -y" />
        <p>এবার স্থানাঙ্কের সংজ্ঞা বসিয়ে ৬টি অনুপাতই সরাসরি পাওয়া যায়:</p>
        <MathBlock tex="\sin(-\theta) = \frac{y'}{r} = \frac{-y}{r} = -\frac{y}{r} = -\sin\theta" />
        <MathBlock tex="\cos(-\theta) = \frac{x'}{r} = \frac{+x}{r} = +\cos\theta" />
        <MathBlock tex="\tan(-\theta) = \frac{y'}{x'} = \frac{-y}{+x} = -\frac{y}{x} = -\tan\theta" />
        <p>একইভাবে বিপরীত তিনটি অনুপাত:</p>
        <MathBlock tex="\csc(-\theta) = \frac{r}{-y} = -\csc\theta, \qquad \sec(-\theta) = \frac{r}{+x} = +\sec\theta, \qquad \cot(-\theta) = \frac{+x}{-y} = -\cot\theta" />
      </WorkedBox>

      <Callout type="tip" title="এক লাইনে মনে রাখার সূত্র: মাইনাস হজম করে কারা?">
        <p>
          ত্রিকোণমিতির ৬টি অনুপাতের মধ্যে একমাত্র <strong><MathInline tex="\cos" /></strong> ও তার বিপরীত{' '}
          <strong><MathInline tex="\sec" /></strong> ভেতরের মাইনাস হজম করতে পারে—কারণ নিচে নামলেও ভূমি{' '}
          <MathInline tex="+x" /> বদলায় না। বাকি চারজন (<MathInline tex="\sin, \csc, \tan, \cot" />) মাইনাস বাইরে বের করে দেয়!
        </p>
      </Callout>

      {/* SECTION 3 */}
      <Heading id="associated-angles">৩. সংযুক্ত কোণের জ্যামিতিক প্রমাণ ও অনুপাত বদলানোর রহস্য</Heading>

      <p>
        কোনো সূক্ষ্মকোণ <MathInline tex="\theta" />-কে <MathInline tex="90^\circ" />-এর যেকোনো পূর্ণ গুণিতকের সাথে যোগ
        বা বিয়োগ করে <MathInline tex="n \times 90^\circ \pm \theta" /> আকারে লিখলে তাকে <MathInline tex="\theta" />-এর{' '}
        <strong>সংযুক্ত কোণ (Associated Angle)</strong> বলে।
      </p>

      <p>
        কেন <MathInline tex="n" /> বিজোড় (<MathInline tex="1, 3, 5\dots" />) হলে <MathInline tex="\sin \leftrightarrow \cos" />{' '}
        বদলায়, আর <MathInline tex="n" /> জোড় (<MathInline tex="2, 4, 6\dots" />) হলে বদলায় না? নিচের লাইভ চিত্রটিতে
        বাটনগুলোতে ক্লিক করে দেখো—বিজোড় গুণিতকে ত্রিভুজটি দাঁড়ানো থেকে <strong>শুয়ে পড়ে</strong> (ভূমি ও লম্ব জায়গা অদল-বদল
        করে), কিন্তু জোড় গুণিতকে ভঙ্গি ঠিক থাকে!
      </p>

      {/* Co-located Visual #2 */}
      <QuadrantFlipSim isDark={isDark} />

      <WorkedBox title="জ্যামিতিক প্রমাণ ক: (90° − θ) এবং (90° + θ) কোণের অনুপাত (বিজোড় গুণিতকে কেন বদলায়?)">
        <p>
          <strong>১. <MathInline tex="(90^\circ - \theta)" /> কোণের প্রমাণ:</strong> ধরি, প্রথম রশ্মি{' '}
          <MathInline tex="\angle XOP = \theta" /> এবং দ্বিতীয় রশ্মি প্রথমে <MathInline tex="90^\circ" /> ঘুরে তারপর{' '}
          <MathInline tex="\theta" /> পেছনে ফিরে <MathInline tex="\angle XOQ = 90^\circ - \theta" /> তৈরি করে।{' '}
          <MathInline tex="OP = OQ = r" /> কেটে <MathInline tex="P(x, y)" /> ও <MathInline tex="Q(x', y')" /> থেকে{' '}
          <MathInline tex="OX" />-এর ওপর <MathInline tex="PN" /> ও <MathInline tex="QM" /> লম্ব আঁকি।
        </p>
        <p>
          যেহেতু <MathInline tex="\angle YOQ = \theta" /> এবং <MathInline tex="OY \parallel QM" />, তাই একান্তর কোণ{' '}
          <MathInline tex="\angle OQM = \theta = \angle PON" />। ফলে <MathInline tex="\triangle PON \cong \triangle QOM" />।
          তাই <MathInline tex="OM = PN" /> এবং <MathInline tex="QM = ON" />—অর্থাৎ <strong>ভূমি ও লম্ব অদল-বদল হয়ে গেছে!</strong>
        </p>
        <MathBlock tex="x' = OM = +y \qquad \text{এবং} \qquad y' = QM = +x" />
        <MathBlock tex="\sin(90^\circ-\theta) = \frac{y'}{r} = \frac{x}{r} = \cos\theta, \quad \cos(90^\circ-\theta) = \frac{x'}{r} = \frac{y}{r} = \sin\theta, \quad \tan(90^\circ-\theta) = \frac{y'}{x'} = \frac{x}{y} = \cot\theta" />

        <p className="pt-2 border-t border-[var(--card-border)]">
          <strong>২. <MathInline tex="(90^\circ + \theta)" /> কোণের প্রমাণ:</strong> এবার রশ্মিটি <MathInline tex="90^\circ" />{' '}
          ঘুরে আরও <MathInline tex="\theta" /> এগিয়ে ২য় চতুর্ভাগে যায় (<MathInline tex="\angle XOQ = 90^\circ + \theta" />)।
          আবারও <MathInline tex="\triangle PON \cong \triangle QOM" />, তাই <MathInline tex="OM = PN" /> ও{' '}
          <MathInline tex="QM = ON" />। কিন্তু ২য় চতুর্ভাগে <MathInline tex="x'" /> ঋণাত্মক ও <MathInline tex="y'" /> ধনাত্মক:
        </p>
        <MathBlock tex="x' = -OM = -y \qquad \text{এবং} \qquad y' = +QM = +x" />
        <MathBlock tex="\sin(90^\circ+\theta) = \frac{+x}{r} = +\cos\theta, \quad \cos(90^\circ+\theta) = \frac{-y}{r} = -\sin\theta, \quad \tan(90^\circ+\theta) = \frac{+x}{-y} = -\cot\theta" />
      </WorkedBox>

      <WorkedBox title="জ্যামিতিক প্রমাণ খ: (180° − θ), (180° + θ), (270° + θ) এবং (360° + θ)">
        <p>
          <strong>১. <MathInline tex="(180^\circ - \theta)" /> (২য় চতুর্ভাগ):</strong> রশ্মিটি <MathInline tex="180^\circ" />{' '}
          ঘুরে <MathInline tex="\theta" /> পেছনে ফিরলে <MathInline tex="\angle X'OQ = \theta" />। এখানে{' '}
          <MathInline tex="\triangle PON \cong \triangle QOM" />-এ মূল ভূমি ভূমিতেই (<MathInline tex="OM = ON" />) ও
          লম্ব লম্বেই (<MathInline tex="QM = PN" />) থাকে! শুধু ২য় ঘরে বাম দিকে যাওয়ায় <MathInline tex="x' = -x, y' = +y" />:
        </p>
        <MathBlock tex="\sin(180^\circ-\theta) = \frac{+y}{r} = +\sin\theta, \quad \cos(180^\circ-\theta) = \frac{-x}{r} = -\cos\theta, \quad \tan(180^\circ-\theta) = \frac{+y}{-x} = -\tan\theta" />

        <p className="pt-2 border-t border-[var(--card-border)]">
          <strong>২. <MathInline tex="(180^\circ + \theta)" /> (৩য় চতুর্ভাগ):</strong> ৩য় ঘরে <MathInline tex="x' = -x" /> ও{' '}
          <MathInline tex="y' = -y" /> (ভূমি-লম্ব অদল-বদল হয়নি!):
        </p>
        <MathBlock tex="\sin(180^\circ+\theta) = \frac{-y}{r} = -\sin\theta, \quad \cos(180^\circ+\theta) = \frac{-x}{r} = -\cos\theta, \quad \tan(180^\circ+\theta) = \frac{-y}{-x} = +\tan\theta" />

        <p className="pt-2 border-t border-[var(--card-border)]">
          <strong>৩. <MathInline tex="(270^\circ + \theta)" /> ও <MathInline tex="(360^\circ + \theta)" /> ধাপে ধাপে প্রমাণ:</strong>{' '}
          আগের সূত্রগুলো বসিয়েই বাকিগুলো প্রমাণ করা যায়:
        </p>
        <MathBlock tex="\sin(270^\circ+\theta) = \sin\{180^\circ+(90^\circ+\theta)\} = -\sin(90^\circ+\theta) = -\cos\theta" />
        <MathBlock tex="\cos(270^\circ+\theta) = \cos\{180^\circ+(90^\circ+\theta)\} = -\cos(90^\circ+\theta) = -(-\sin\theta) = +\sin\theta" />
        <MathBlock tex="\sin(360^\circ+\theta) = \sin\{270^\circ+(90^\circ+\theta)\} = -\cos(90^\circ+\theta) = -(-\sin\theta) = +\sin\theta" />
      </WorkedBox>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>সংযুক্ত কোণ</th>
              <th><MathInline tex="Q(x', y')" /></th>
              <th><MathInline tex="\sin" /></th>
              <th><MathInline tex="\cos" /></th>
              <th><MathInline tex="\tan" /></th>
              <th><MathInline tex="\cot" /></th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="font-mono font-semibold"><MathInline tex="90^\circ - \theta" /></td><td className="font-mono"><MathInline tex="(+y, +x)" /></td><td><MathInline tex="+\cos\theta" /></td><td><MathInline tex="+\sin\theta" /></td><td><MathInline tex="+\cot\theta" /></td><td><MathInline tex="+\tan\theta" /></td></tr>
            <tr><td className="font-mono font-semibold"><MathInline tex="90^\circ + \theta" /></td><td className="font-mono"><MathInline tex="(-y, +x)" /></td><td><MathInline tex="+\cos\theta" /></td><td><MathInline tex="-\sin\theta" /></td><td><MathInline tex="-\cot\theta" /></td><td><MathInline tex="-\tan\theta" /></td></tr>
            <tr><td className="font-mono font-semibold"><MathInline tex="180^\circ - \theta" /></td><td className="font-mono"><MathInline tex="(-x, +y)" /></td><td><MathInline tex="+\sin\theta" /></td><td><MathInline tex="-\cos\theta" /></td><td><MathInline tex="-\tan\theta" /></td><td><MathInline tex="-\cot\theta" /></td></tr>
            <tr><td className="font-mono font-semibold"><MathInline tex="180^\circ + \theta" /></td><td className="font-mono"><MathInline tex="(-x, -y)" /></td><td><MathInline tex="-\sin\theta" /></td><td><MathInline tex="-\cos\theta" /></td><td><MathInline tex="+\tan\theta" /></td><td><MathInline tex="+\cot\theta" /></td></tr>
            <tr><td className="font-mono font-semibold"><MathInline tex="270^\circ - \theta" /></td><td className="font-mono"><MathInline tex="(-y, -x)" /></td><td><MathInline tex="-\cos\theta" /></td><td><MathInline tex="-\sin\theta" /></td><td><MathInline tex="+\cot\theta" /></td><td><MathInline tex="+\tan\theta" /></td></tr>
            <tr><td className="font-mono font-semibold"><MathInline tex="270^\circ + \theta" /></td><td className="font-mono"><MathInline tex="(+y, -x)" /></td><td><MathInline tex="-\cos\theta" /></td><td><MathInline tex="+\sin\theta" /></td><td><MathInline tex="-\cot\theta" /></td><td><MathInline tex="-\tan\theta" /></td></tr>
            <tr><td className="font-mono font-semibold"><MathInline tex="360^\circ - \theta" /></td><td className="font-mono"><MathInline tex="(+x, -y)" /></td><td><MathInline tex="-\sin\theta" /></td><td><MathInline tex="+\cos\theta" /></td><td><MathInline tex="-\tan\theta" /></td><td><MathInline tex="-\cot\theta" /></td></tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 4 */}
      <Heading id="three-step-engine">৪. ৩-ধাপের সার্বজনীন কোণ-রূপান্তর ইঞ্জিন ও রেডিয়ান</Heading>

      <p>
        যেকোনো বড় ডিগ্রি, ঋণাত্মক বা রেডিয়ান কোণকে মুখস্থ ছাড়াই ভাঙতে ঠিক এই <strong>৩টি ধাপ</strong> ক্রমানুসারে চালাবে:
      </p>

      <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>মাইনাস ও <MathInline tex="360^\circ" /> ছাটাই:</strong> আগে ভেতরের মাইনাস সরাও (<MathInline tex="\cos, \sec" />{' '}
          হজম করে, বাকি ৪ জন বাইরে বের করে)। তারপর কোণ <MathInline tex="360^\circ" />-এর বড় হলে পূর্ণ ঘূর্ণন বাদ দাও।
        </li>
        <li>
          <strong>চতুর্ভাগ ও আসল চিহ্ন:</strong> <MathInline tex="n \times 90^\circ \pm \theta" /> কোন চতুর্ভাগে পড়ে তা দেখে{' '}
          <strong>প্রশ্নে থাকা পুরনো অনুপাতের</strong> চিহ্ন বসাও।
        </li>
        <li>
          <strong>জোড় বনাম বিজোড়:</strong> <MathInline tex="n" /> জোড় হলে অনুপাত অপরিবর্তিত; <MathInline tex="n" />{' '}
          বিজোড় হলে কো-ফাংশনে (<MathInline tex="\sin\leftrightarrow\cos, \tan\leftrightarrow\cot, \sec\leftrightarrow\csc" />) বদলাও।
        </li>
      </ol>

      <MathBlock tex="180^\circ = \pi\text{ রেডিয়ান} \implies 90^\circ = \frac{\pi}{2}, \quad 180^\circ = \pi, \quad 270^\circ = \frac{3\pi}{2}, \quad 360^\circ = 2\pi" />

      {/* Co-located Visual #3 */}
      <AngleDecoderSim isDark={isDark} />

      <WorkedBox title="বিস্তারিত গাণিতিক উদাহরণ (প্যাটার্ন ০: বড় ডিগ্রি, ঋণাত্মক ও রেডিয়ান কোণ)">
        <p><strong>উদাহরণ ১:</strong> <MathInline tex="\tan(1650^\circ)" />-এর মান নির্ণয় করো।</p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          প্রথমে <MathInline tex="1650^\circ" />-কে <MathInline tex="360^\circ" /> দিয়ে ভাগ করি: <MathInline tex="360 \times 4 = 1440" />,
          ভাগশেষ <MathInline tex="1650 - 1440 = 210^\circ" />।
        </p>
        <MathBlock tex="\tan(1650^\circ) = \tan(4 \times 360^\circ + 210^\circ) = \tan(210^\circ)" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          এবার <MathInline tex="210^\circ = 2 \times 90^\circ + 30^\circ" />। এটি ৩য় চতুর্ভাগে (এখানে <MathInline tex="\tan" />{' '}
          ধনাত্মক) এবং <MathInline tex="n = 2" /> (জোড় হওয়ায় অনুপাত অপরিবর্তিত):
        </p>
        <MathBlock tex="= \tan(2 \times 90^\circ + 30^\circ) = +\tan 30^\circ = \frac{1}{\sqrt{3}}" />

        <p className="pt-3 border-t border-[var(--card-border)]">
          <strong>উদাহরণ ২:</strong> <MathInline tex="\cot(-1575^\circ)" />-এর মান নির্ণয় করো।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          ধাপ ১: <MathInline tex="\cot(-\theta) = -\cot\theta" />। ধাপ ২: <MathInline tex="4 \times 360^\circ = 1440^\circ" />{' '}
          বাদ দিলে থাকে <MathInline tex="1575^\circ - 1440^\circ = 135^\circ" />।
        </p>
        <MathBlock tex="\cot(-1575^\circ) = -\cot(1575^\circ) = -\cot(4 \times 360^\circ + 135^\circ) = -\cot(135^\circ)" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          ধাপ ৩: <MathInline tex="135^\circ = 1 \times 90^\circ + 45^\circ" />। কোণটি ২য় চতুর্ভাগে (যেখানে আসল অনুপাত{' '}
          <MathInline tex="\cot" /> ঋণাত্মক) এবং <MathInline tex="n = 1" /> বিজোড় হওয়ায় <MathInline tex="\cot \to \tan" />:
        </p>
        <MathBlock tex="= -\cot(1 \times 90^\circ + 45^\circ) = -(-\tan 45^\circ) = +\tan 45^\circ = 1" />

        <p className="pt-3 border-t border-[var(--card-border)]">
          <strong>উদাহরণ ৩ (রেডিয়ান ভগ্নাংশ):</strong> <MathInline tex="\cos\left(\frac{5\pi}{2} - \frac{19\pi}{3}\right)" />-এর মান নির্ণয় করো।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          প্রথমে বন্ধনীর ভেতরে ল.সা.গু <MathInline tex="6" /> নিয়ে বিয়োগ করি, তারপর <MathInline tex="\cos" /> মাইনাস হজম করে:
        </p>
        <MathBlock tex="\frac{5\pi}{2} - \frac{19\pi}{3} = \frac{15\pi - 38\pi}{6} = -\frac{23\pi}{6}" />
        <MathBlock tex="\cos\left(-\frac{23\pi}{6}\right) = \cos\left(\frac{23\pi}{6}\right) = \cos\left(\frac{24\pi - \pi}{6}\right) = \cos\left(4\pi - \frac{\pi}{6}\right)" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <MathInline tex="4\pi = 2 \times 2\pi" /> (২ পূর্ণ চক্কর)। <MathInline tex="4\pi - \frac{\pi}{6}" /> হলো ৪র্থ
          চতুর্ভাগে, যেখানে <MathInline tex="\cos" /> ধনাত্মক এবং পূর্ণ <MathInline tex="\pi" />-এর গুণিতকে অনুপাত অপরিবর্তিত:
        </p>
        <MathBlock tex="= +\cos\frac{\pi}{6} = \cos 30^\circ = \frac{\sqrt{3}}{2}" />
      </WorkedBox>

      <Callout type="warning" title="সবচেয়ে বড় ভুল (Trap Alert)">
        <p>
          চিহ্ন সবসময় <strong>পুরনো (প্রশ্নের) অনুপাত</strong> দেখে বসাতে হবে, বদলে যাওয়া নতুন অনুপাত দেখে নয়! যেমন{' '}
          <MathInline tex="\cos(90^\circ + \theta)" /> ২য় চতুর্ভাগে—এখানে <strong><MathInline tex="\cos" /> ঋণাত্মক</strong>,
          তাই উত্তর <MathInline tex="-\sin\theta" />।
        </p>
      </Callout>

      {/* SECTION 5 */}
      <Heading id="pattern-1">৫. প্যাটার্ন ১: nπ বা nπ/2 ও (−1)ⁿ মিশ্রিত রাশি</Heading>

      <p>
        <strong>প্রশ্ন চেনার সিগন্যাল:</strong> কোণের ভেতর পূর্ণসংখ্যা <MathInline tex="n" /> এবং তার সাথে{' '}
        <MathInline tex="\pm" /> অথবা <MathInline tex="(-1)^n" /> থাকবে।
      </p>

      <p>
        <strong>সমাধানের কৌশল (২-কেস মেশিন):</strong> যেহেতু <MathInline tex="n" /> জোড় হলে <MathInline tex="(-1)^n = +1" />{' '}
        আর বিজোড় হলে <MathInline tex="(-1)^n = -1" /> হয়, তাই লিখিত পরীক্ষায় সবসময় দুটি কেস ধরবে: (১){' '}
        <MathInline tex="n = 2m" /> (জোড়) এবং (২) <MathInline tex="n = 2m + 1" /> (বিজোড়), যেখানে <MathInline tex="m \in \mathbb{Z}" />।
      </p>

      <WorkedBox title="বিস্তারিত গাণিতিক উদাহরণ (প্যাটার্ন ১)">
        <p><strong>উদাহরণ ১:</strong> <MathInline tex="\cos\left(2n\pi \pm \frac{\pi}{4}\right)" />-এর মান নির্ণয় করো (যেখানে <MathInline tex="n" /> পূর্ণসংখ্যা)।</p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>কেস ১ (<MathInline tex="n = 2m" />, জোড়):</strong> <MathInline tex="4m\pi" /> হলো <MathInline tex="2\pi" />-এর
          পূর্ণ গুণিতক। <MathInline tex="+" /> হলে ১ম ঘরে, <MathInline tex="-" /> হলে ৪র্থ ঘরে—উভয় ঘরেই <MathInline tex="\cos" /> ধনাত্মক!
        </p>
        <MathBlock tex="\cos\left(2(2m)\pi \pm \frac{\pi}{4}\right) = \cos\left(4m\pi \pm \frac{\pi}{4}\right) = \cos\left(\pm\frac{\pi}{4}\right) = \cos\frac{\pi}{4} = \frac{1}{\sqrt{2}}" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>কেস ২ (<MathInline tex="n = 2m + 1" />, বিজোড়):</strong> <MathInline tex="(4m + 2)" /> একটি জোড় সংখ্যা,
          তাই <MathInline tex="(4m + 2)\pi" />-ও <MathInline tex="2\pi" />-এর পূর্ণ গুণিতক!
        </p>
        <MathBlock tex="\cos\left(2(2m+1)\pi \pm \frac{\pi}{4}\right) = \cos\left\{(4m+2)\pi \pm \frac{\pi}{4}\right\} = \cos\frac{\pi}{4} = \frac{1}{\sqrt{2}}" />
        <p className="font-semibold text-[var(--success)]">সিদ্ধান্ত: যেকোনো পূর্ণসংখ্যা <MathInline tex="n" />-এর জন্য মান সর্বদা <MathInline tex="\frac{1}{\sqrt{2}}" />।</p>

        <p className="pt-3 border-t border-[var(--card-border)]">
          <strong>উদাহরণ ২ (ট্রিকি ভগ্নাংশ <MathInline tex="\frac{n\pi}{2}" />):</strong>{' '}
          <MathInline tex="\tan\left\{\frac{n\pi}{2} + (-1)^n \frac{\pi}{4}\right\}" />-এর মান নির্ণয় করো (<MathInline tex="n \ge 0" /> পূর্ণসংখ্যা)।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>কেস ১ (<MathInline tex="n = 2m" />, জোড়):</strong> তখন <MathInline tex="\frac{2m\pi}{2} = m\pi" /> এবং{' '}
          <MathInline tex="(-1)^{2m} = +1" />। এখানে <MathInline tex="m" /> জোড় হলে কোণটি ১ম ঘরে ও বিজোড় হলে ৩য় ঘরে—উভয়
          ঘরেই <MathInline tex="\tan" /> ধনাত্মক!
        </p>
        <MathBlock tex="\tan\left\{\frac{2m\pi}{2} + (-1)^{2m}\frac{\pi}{4}\right\} = \tan\left(m\pi + \frac{\pi}{4}\right) = +\tan\frac{\pi}{4} = 1" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>কেস ২ (<MathInline tex="n = 2m + 1" />, বিজোড়):</strong> তখন <MathInline tex="\frac{(2m+1)\pi}{2} = m\pi + \frac{\pi}{2}" />{' '}
          এবং <MathInline tex="(-1)^{2m+1} = -1" />। ভেতরে <MathInline tex="\frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4}" /> হয়ে যায়!
        </p>
        <MathBlock tex="\tan\left\{\frac{(2m+1)\pi}{2} + (-1)^{2m+1}\frac{\pi}{4}\right\} = \tan\left(m\pi + \frac{\pi}{2} - \frac{\pi}{4}\right) = \tan\left(m\pi + \frac{\pi}{4}\right) = 1" />
        <p className="font-semibold text-[var(--success)]">সিদ্ধান্ত: উভয় ক্ষেত্রেই মান সর্বদা <MathInline tex="1" />।</p>
      </WorkedBox>

      <Callout type="tip" title="MCQ ২-সেকেন্ড শর্টকাট">
        <p>
          নৈর্ব্যক্তিক প্রশ্নে <MathInline tex="n" />-যুক্ত এমন রাশি দেখামাত্রই সরাসরি <strong><MathInline tex="n = 0" /></strong>{' '}
          বসিয়ে দাও! যেমন <MathInline tex="\sin\left\{n\pi + (-1)^n\frac{\pi}{6}\right\}" />-এ <MathInline tex="n = 0" />{' '}
          বসালেই <MathInline tex="\sin\left(0 + \frac{\pi}{6}\right) = \frac{1}{2}" />।
        </p>
      </Callout>

      {/* SECTION 6 */}
      <Heading id="pattern-2-3">৬. প্যাটার্ন ২ ও ৩: গুণফল, যোগফল এবং বর্গ-ধারার জোড়া-বাঁধা কৌশল</Heading>

      <p>
        লম্বা কোনো ত্রিকোণমিতিক ধারা দেখলেই চিহ্ন ও ঘাত দেখে সাথে সাথে কৌশল নির্বাচন করো:
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>প্যাটার্ন ২ক (<MathInline tex="\tan/\cot" /> গুণফল):</strong> চোখ খুঁজবে{' '}
          <MathInline tex="A + B = 90^\circ" /> (<MathInline tex="\frac{\pi}{2}" />), কারণ{' '}
          <MathInline tex="\tan A \cdot \tan(90^\circ - A) = \tan A \cdot \cot A = 1" />। সাথে গুনে নাও{' '}
          <strong>২য় চতুর্ভাগে কয়টি মাইনাস</strong> আছে (জোড় হলে <MathInline tex="+1" />, বিজোড় হলে <MathInline tex="-1" />)।
        </li>
        <li>
          <strong>প্যাটার্ন ২খ (<MathInline tex="\tan/\cos" /> যোগফল):</strong> চোখ খুঁজবে{' '}
          <MathInline tex="A + B = 180^\circ" /> (<MathInline tex="\pi" />), কারণ{' '}
          <MathInline tex="\tan A + \tan(180^\circ - A) = 0" /> এবং <MathInline tex="\cos A + \cos(180^\circ - A) = 0" />।
        </li>
        <li>
          <strong>প্যাটার্ন ৩ (বর্গ-ধারা <MathInline tex="\sin^2/\cos^2" /> ও <MathInline tex="\sec^2-\cot^2" />):</strong>{' '}
          বর্গ থাকায় মাইনাসের ভয় শূন্য! সবচেয়ে ছোট কোণটিকে বেস <MathInline tex="\alpha" /> ধরে বাকিগুলোকে{' '}
          <MathInline tex="\frac{\pi}{2}\pm\alpha" /> বা <MathInline tex="\pi\pm\alpha" /> আকারে ভেঙে{' '}
          <MathInline tex="\sin^2\alpha + \cos^2\alpha = 1" /> (অথবা <MathInline tex="\sec^2\alpha - \tan^2\alpha = 1" />)
          জোড়া বানাও।
        </li>
      </ul>

      {/* Co-located Visual #4 */}
      <SeriesPairerSim isDark={isDark} />

      <WorkedBox title="বিস্তারিত গাণিতিক উদাহরণ (প্যাটার্ন ২ ও ৩ — প্রতিটি ভগ্নাংশ ভেঙে দেখানো)">
        <p>
          <strong>উদাহরণ ১ (গুণফল ধারা):</strong>{' '}
          <MathInline tex="\tan\frac{\pi}{12}\tan\frac{5\pi}{12}\tan\frac{7\pi}{12}\tan\frac{11\pi}{12}" />-এর মান নির্ণয় করো।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          সবচেয়ে ছোট কোণ <MathInline tex="\frac{\pi}{12}" />-কে বেস ধরো। লক্ষ করো <MathInline tex="\frac{\pi}{2} = \frac{6\pi}{12}" />{' '}
          এবং <MathInline tex="\pi = \frac{12\pi}{12}" />। তাই বাকি ৩টি কোণকে এভাবে ভাঙা যায়:
        </p>
        <MathBlock tex="\frac{5\pi}{12} = \frac{6\pi - \pi}{12} = \frac{\pi}{2} - \frac{\pi}{12}, \qquad \frac{7\pi}{12} = \frac{6\pi + \pi}{12} = \frac{\pi}{2} + \frac{\pi}{12}, \qquad \frac{11\pi}{12} = \frac{12\pi - \pi}{12} = \pi - \frac{\pi}{12}" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          এবার প্রদত্ত রাশিতে বসিয়ে চতুর্ভাগ ও জোড়-বিজোড় নিয়ম লাগাই (শেষের দুটি ২য় চতুর্ভাগে ঋণাত্মক!):
        </p>
        <MathBlock tex="= \tan\frac{\pi}{12}\cdot\tan\left(\frac{\pi}{2}-\frac{\pi}{12}\right)\cdot\tan\left(\frac{\pi}{2}+\frac{\pi}{12}\right)\cdot\tan\left(\pi-\frac{\pi}{12}\right)" />
        <MathBlock tex="= \tan\frac{\pi}{12}\cdot\left(+\cot\frac{\pi}{12}\right)\cdot\left(-\cot\frac{\pi}{12}\right)\cdot\left(-\tan\frac{\pi}{12}\right)" />
        <MathBlock tex="= \left(\tan\frac{\pi}{12}\cot\frac{\pi}{12}\right) \times (+1)\left(\cot\frac{\pi}{12}\tan\frac{\pi}{12}\right) = 1 \times 1 = 1" />

        <p className="pt-3 border-t border-[var(--card-border)]">
          <strong>উদাহরণ ২ (বর্গ-ধারা — রেডিয়ান):</strong>{' '}
          <MathInline tex="\cos^2\frac{\pi}{7} + \cos^2\frac{5\pi}{14} + \cos^2\frac{8\pi}{7} + \cos^2\frac{9\pi}{14}" />-এর মান নির্ণয় করো।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          বেস কোণ <MathInline tex="\frac{\pi}{7} = \frac{2\pi}{14}" /> এবং <MathInline tex="\frac{\pi}{2} = \frac{7\pi}{14}" />।
          প্রতিটি কোণকে <MathInline tex="\frac{\pi}{7}" />-এর মাধ্যমে ভাঙি:
        </p>
        <MathBlock tex="\frac{5\pi}{14} = \frac{7\pi - 2\pi}{14} = \frac{\pi}{2} - \frac{\pi}{7}, \qquad \frac{8\pi}{7} = \frac{7\pi + \pi}{7} = \pi + \frac{\pi}{7}, \qquad \frac{9\pi}{14} = \frac{7\pi + 2\pi}{14} = \frac{\pi}{2} + \frac{\pi}{7}" />
        <MathBlock tex="= \cos^2\frac{\pi}{7} + \cos^2\left(\frac{\pi}{2}-\frac{\pi}{7}\right) + \cos^2\left(\pi+\frac{\pi}{7}\right) + \cos^2\left(\frac{\pi}{2}+\frac{\pi}{7}\right)" />
        <MathBlock tex="= \cos^2\frac{\pi}{7} + \left(+\sin\frac{\pi}{7}\right)^2 + \left(-\cos\frac{\pi}{7}\right)^2 + \left(-\sin\frac{\pi}{7}\right)^2" />
        <MathBlock tex="= \left(\cos^2\frac{\pi}{7} + \sin^2\frac{\pi}{7}\right) + \left(\cos^2\frac{\pi}{7} + \sin^2\frac{\pi}{7}\right) = 1 + 1 = 2" />

        <p className="pt-3 border-t border-[var(--card-border)]">
          <strong>উদাহরণ ৩ (সমান্তর বর্গ-ধারা):</strong> দেখাও যে,{' '}
          <MathInline tex="\sin^2 15^\circ + \sin^2 20^\circ + \sin^2 25^\circ + \dots + \sin^2 75^\circ = \frac{13}{2}" />।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          প্রথম পদ <MathInline tex="a = 15^\circ" />, শেষ পদ <MathInline tex="l = 75^\circ" />, সাধারণ অন্তর{' '}
          <MathInline tex="d = 20^\circ - 15^\circ = 5^\circ" />। তাই মোট পদসংখ্যা:
        </p>
        <MathBlock tex="N = \frac{l - a}{d} + 1 = \frac{75 - 15}{5} + 1 = \frac{60}{5} + 1 = 12 + 1 = 13\text{টি পদ}" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          এখানে প্রথম ৬টি পদ (<MathInline tex="15^\circ, 20^\circ, 25^\circ, 30^\circ, 35^\circ, 40^\circ" />), মাঝখানে একা{' '}
          <MathInline tex="45^\circ" />, এবং শেষ ৬টি পদ (<MathInline tex="50^\circ, 55^\circ, 60^\circ, 65^\circ, 70^\circ, 75^\circ" />)।
          শেষ ৬টির প্রতিটিকে <MathInline tex="(90^\circ - \theta)" /> লিখি:
        </p>
        <MathBlock tex="\sin^2 75^\circ = \sin^2(90^\circ - 15^\circ) = \cos^2 15^\circ, \quad \sin^2 70^\circ = \cos^2 20^\circ, \;\dots,\; \sin^2 50^\circ = \cos^2 40^\circ" />
        <MathBlock tex="\text{বামপক্ষ} = (\sin^2 15^\circ+\cos^2 15^\circ) + (\sin^2 20^\circ+\cos^2 20^\circ) + \dots + (\sin^2 40^\circ+\cos^2 40^\circ) + \sin^2 45^\circ" />
        <MathBlock tex="= (1 + 1 + 1 + 1 + 1 + 1) + \left(\frac{1}{\sqrt{2}}\right)^2 = 6 + \frac{1}{2} = \frac{12 + 1}{2} = \frac{13}{2} = \text{ডানপক্ষ}" />
      </WorkedBox>

      {/* SECTION 7 */}
      <Heading id="pattern-4">৭. প্যাটার্ন ৪: চতুর্ভাগ লক ও পাইথাগোরীয় ত্রয়ী সিস্টেম</Heading>

      <p>
        প্রশ্নে একটি অনুপাতের মান ও একটি চতুর্ভাগ শর্ত দেওয়া থাকলে দুটি বৈধ পদ্ধতিতেই (সমকোণী ত্রিভুজ পদ্ধতি ও বীজগাণিতিক অভেদ
        পদ্ধতি) নিখুঁত উত্তর বের করা যায়। নিচে প্রথমে ইন্টারেক্টিভ মেশিনটি দেখো, তারপর দুটি পদ্ধতিই লাইন-বাই-লাইন শিখে নাও:
      </p>

      {/* Co-located Visual #5 */}
      <QuadrantLockSim isDark={isDark} />

      <WorkedBox title="বিস্তারিত গাণিতিক উদাহরণ (প্যাটার্ন ৪ — দুই পদ্ধতিতেই পূর্ণ সমাধান)">
        <p>
          <strong>প্রশ্ন:</strong> যদি <MathInline tex="\tan\theta = \frac{5}{12}" /> এবং <MathInline tex="\sin\theta" />{' '}
          ঋণাত্মক হয়, তবে <MathInline tex="\frac{\sin\theta + \cos(-\theta)}{\sec(-\theta) + \tan\theta}" />-এর মান নির্ণয় করো।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ১ (চতুর্ভাগ লক):</strong> <MathInline tex="\tan\theta = +\frac{5}{12} > 0" /> হয় ১ম ও ৩য় চতুর্ভাগে।
          আর <MathInline tex="\sin\theta < 0" /> হয় ৩য় ও ৪র্থ চতুর্ভাগে। দুটি শর্ত একসাথে সত্য শুধু{' '}
          <strong>৩য় চতুর্ভাগে</strong>! তাই ৩য় চতুর্ভাগে <MathInline tex="\sin\theta, \cos\theta, \sec\theta" /> তিনটিই ঋণাত্মক হবে।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ২ক (দ্রুত ত্রিভুজ পদ্ধতি):</strong> <MathInline tex="\tan\theta = \frac{\text{লম্ব}}{\text{ভূমি}} = \frac{5}{12}" />।
          পিথাগোরাসের উপপাদ্য অনুযায়ী:
        </p>
        <MathBlock tex="\text{অতিভুজ} = \sqrt{\text{লম্ব}^2 + \text{ভূমি}^2} = \sqrt{5^2 + 12^2} = \sqrt{25 + 144} = \sqrt{169} = 13" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ২খ (বিকল্প বীজগাণিতিক অভেদ পদ্ধতি):</strong>
        </p>
        <MathBlock tex="\sec^2\theta = 1 + \tan^2\theta = 1 + \frac{25}{144} = \frac{144 + 25}{144} = \frac{169}{144} \implies \sec\theta = -\frac{13}{12} \quad [\text{৩য় ঘরে ঋণাত্মক}]" />
        <MathBlock tex="\cos\theta = \frac{1}{\sec\theta} = -\frac{12}{13}, \qquad \sin\theta = -\sqrt{1 - \cos^2\theta} = -\sqrt{1 - \frac{144}{169}} = -\sqrt{\frac{25}{169}} = -\frac{5}{13}" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ৩ (রাশির মাইনাস ঝেড়ে ভগ্নাংশের হিসাব):</strong> যেহেতু <MathInline tex="\cos(-\theta) = \cos\theta" />{' '}
          এবং <MathInline tex="\sec(-\theta) = \sec\theta" />, তাই:
        </p>
        <MathBlock tex="\frac{\sin\theta + \cos(-\theta)}{\sec(-\theta) + \tan\theta} = \frac{\sin\theta + \cos\theta}{\sec\theta + \tan\theta} = \frac{-\frac{5}{13} + \left(-\frac{12}{13}\right)}{-\frac{13}{12} + \frac{5}{12}}" />
        <MathBlock tex="= \frac{\frac{-5 - 12}{13}}{\frac{-13 + 5}{12}} = \frac{-\frac{17}{13}}{-\frac{8}{12}} = \left(-\frac{17}{13}\right) \times \left(-\frac{12}{8}\right) = \frac{17 \times 3}{13 \times 2} = \frac{51}{26}" />
      </WorkedBox>

      <Callout type="tip" title="বিশেষ ভর্তি শর্টকাট">
        <p>
          যদি <MathInline tex="\sec\theta + \tan\theta = k" /> দেওয়া থাকে, তবে{' '}
          <MathInline tex="\sec^2\theta - \tan^2\theta = 1 \implies (\sec\theta + \tan\theta)(\sec\theta - \tan\theta) = 1" />{' '}
          থেকে সরাসরি <strong><MathInline tex="\sec\theta - \tan\theta = \frac{1}{k}" /></strong> পাওয়া যায়।
        </p>
      </Callout>

      {/* SECTION 8 */}
      <Heading id="pattern-5-summary">৮. প্যাটার্ন ৫ ও মাস্টার এক্স-রে চিট-শিট</Heading>

      <WorkedBox title="প্যাটার্ন ৫-এর ৩টি বিশেষ ধরনের সম্পূর্ণ প্রমাণ">
        <p>
          <strong>১. <MathInline tex="90^\circ" /> কোণ-অন্তর:</strong> <MathInline tex="x = r\sin(\theta+45^\circ)" /> এবং{' '}
          <MathInline tex="y = r\sin(\theta-45^\circ)" /> হলে দেখাও যে, <MathInline tex="x^2 + y^2 = r^2" />।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          লক্ষ করো, <MathInline tex="(\theta + 45^\circ) - (\theta - 45^\circ) = 90^\circ" />। তাই{' '}
          <MathInline tex="\theta - 45^\circ = (\theta + 45^\circ) - 90^\circ = -\{90^\circ - (\theta + 45^\circ)\}" />:
        </p>
        <MathBlock tex="y = r\sin\left[-\left\{90^\circ - (\theta+45^\circ)\right\}\right] = -r\sin\left\{90^\circ - (\theta+45^\circ)\right\} = -r\cos(\theta+45^\circ)" />
        <MathBlock tex="x^2 + y^2 = r^2\sin^2(\theta+45^\circ) + r^2\cos^2(\theta+45^\circ) = r^2\left\{\sin^2(\theta+45^\circ)+\cos^2(\theta+45^\circ)\right\} = r^2" />

        <p className="pt-3 border-t border-[var(--card-border)]">
          <strong>২. পর্যায়বৃত্ত ধারা (<MathInline tex="n+1" /> পদ পর্যন্ত):</strong>
        </p>
        <MathBlock tex="\sin\theta + \sin(\pi+\theta) + \sin(2\pi+\theta) + \dots = \sin\theta - \sin\theta + \sin\theta - \dots = \begin{cases} 0 & (n\text{ বিজোড়}) \\ \sin\theta & (n\text{ জোড়}) \end{cases}" />
        <MathBlock tex="\tan\theta + \tan(\pi+\theta) + \dots + \tan(n\pi+\theta) = \underbrace{\tan\theta + \tan\theta + \dots + \tan\theta}_{(n+1)\text{ বার}} = (n+1)\tan\theta" />

        <p className="pt-3 border-t border-[var(--card-border)]">
          <strong>৩. বৃত্তস্থ চতুর্ভুজ <MathInline tex="ABCD" />:</strong> বিপরীত কোণের সমষ্টি <MathInline tex="\pi" /> হওয়ায়{' '}
          <MathInline tex="C = \pi - A" /> এবং <MathInline tex="D = \pi - B" />। তাই:
        </p>
        <MathBlock tex="\cos A + \cos B + \cos(\pi-A) + \cos(\pi-B) = \cos A + \cos B - \cos A - \cos B = 0" />
      </WorkedBox>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>প্রশ্নে কী দেখবে (Signal)</th>
              <th>প্যাটার্ন</th>
              <th>প্রথম পদক্ষেপ (Action)</th>
              <th>সতর্কতা (Trap)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>বড় বা ঋণাত্মক একক কোণ</td>
              <td className="font-semibold">প্যাটার্ন ০</td>
              <td>মাইনাস সরাও → <MathInline tex="360^\circ" /> ছাটাই → <MathInline tex="n\times 90^\circ\pm\theta" /></td>
              <td>চিহ্ন সবসময় পুরনো অনুপাত দেখে বসাবে</td>
            </tr>
            <tr>
              <td>কোণে <MathInline tex="n\pi" /> বা <MathInline tex="(-1)^n" /></td>
              <td className="font-semibold">প্যাটার্ন ১</td>
              <td><MathInline tex="n=2m" /> ও <MathInline tex="2m+1" /> কেস (MCQ: <MathInline tex="n=0" />)</td>
              <td><MathInline tex="\frac{n\pi}{2}" />-এ <MathInline tex="\frac{\pi}{2}" /> বাদ না দেওয়া</td>
            </tr>
            <tr>
              <td><MathInline tex="\tan/\cot" /> গুণ বা যোগ</td>
              <td className="font-semibold">প্যাটার্ন ২</td>
              <td>গুণে <MathInline tex="90^\circ (=1)" />, যোগে <MathInline tex="180^\circ (=0)" /></td>
              <td>২য় ঘরে বিজোড় সংখ্যক মাইনাস গোনা</td>
            </tr>
            <tr>
              <td><MathInline tex="\sin^2/\cos^2" /> বা <MathInline tex="\sec^2-\cot^2" /></td>
              <td className="font-semibold">প্যাটার্ন ৩</td>
              <td>বেস কোণ ধরে <MathInline tex="\frac{\pi}{2}\pm\alpha" /> বানাও</td>
              <td>একা <MathInline tex="45^\circ" /> বা <MathInline tex="90^\circ" /> পদ বাদ না দেওয়া</td>
            </tr>
            <tr>
              <td>১টি অনুপাত + চতুর্ভাগ শর্ত</td>
              <td className="font-semibold">প্যাটার্ন ৪</td>
              <td>মাইনাস ঝাড়ো → ঘর লক → ত্রয়ী</td>
              <td><MathInline tex="\csc(-\theta) = -\csc\theta" /> ভুলে যাওয়া</td>
            </tr>
            <tr>
              <td><MathInline tex="(n+1)" /> পদ / বৃত্তস্থ চতুর্ভুজ</td>
              <td className="font-semibold">প্যাটার্ন ৫</td>
              <td><MathInline tex="\pi" />-পর্যায় বা <MathInline tex="C=\pi-A" /> বসাও</td>
              <td><MathInline tex="\tan" /> ধারায় পদসংখ্যা <MathInline tex="n+1" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 9: QUIZ */}
      <Heading id="quiz">৯. নিজেকে যাচাই করুন (২৫টি MCQ)</Heading>
      <QuizSection questions={LECTURE_01_QUIZ} title="সংযুক্ত কোণ ও প্যাটার্ন কুইজ" />
    </article>
  );
}
