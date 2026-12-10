"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import {
  CartesianDistProofFig,
  VectorPolarProofFigs,
  EquidistantAndTwoSolFig,
  CircleChordProofFig,
  CollinearTriangleFig,
  QuadDecisionFig,
} from './animations/ProofFigures.jsx';
import DistanceLabSim from './animations/DistanceLabSim.jsx';
import CircleChordSim from './animations/CircleChordSim.jsx';
import QuadMorphSim from './animations/QuadMorphSim.jsx';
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
      {/* Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ২</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          দুইটি বিন্দুর মধ্যবর্তী দূরত্ব ও জ্যামিতিক প্রয়োগ
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="cartesian-proof">১. কার্তেসীয় দূরত্ব সূত্র ও বিশেষ ক্ষেত্র</Heading>

      <p>
        মনে করি, সমতলে দুইটি নির্দিষ্ট বিন্দু <MathInline tex="P(x_1, y_1)" /> এবং <MathInline tex="Q(x_2, y_2)" />।
        এখানে নিচে লেখা <MathInline tex="1" /> ও <MathInline tex="2" /> সাবস্ক্রিপ্ট দিয়ে যথাক্রমে প্রথম ও দ্বিতীয় বিন্দুর ভুজ ও কোটি বোঝানো হয়েছে।
      </p>

      <p>
        <MathInline tex="P" /> ও <MathInline tex="Q" /> থেকে <MathInline tex="x" />-অক্ষের ওপর যথাক্রমে{' '}
        <MathInline tex="PA" /> ও <MathInline tex="QB" /> লম্ব আঁকি এবং <MathInline tex="P" /> থেকে <MathInline tex="QB" />-এর ওপর{' '}
        <MathInline tex="PR" /> লম্ব আঁকি। নিচের সমকোণী ত্রিভুজ <MathInline tex="\triangle PRQ" /> দেখে ধাপগুলো মেলান:
      </p>

      <CartesianDistProofFig />

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>ভূমি <MathInline tex="PR = AB = OB - OA = x_2 - x_1" /></li>
        <li>লম্ব <MathInline tex="QR = QB - RB = QB - PA = y_2 - y_1" /></li>
        <li>সমকোণী ত্রিভুজ <MathInline tex="\triangle PRQ" />-এ পিথাগোরাস প্রয়োগ করে: <MathInline tex="PQ^2 = PR^2 + QR^2" /></li>
      </ul>

      <MathBlock tex="PQ = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} = \sqrt{(\text{ভুজদ্বয়ের অন্তর})^2 + (\text{কোটিদ্বয়ের অন্তর})^2}" />

      <Callout type="tip" title="৩টি জরুরি বিশেষ ক্ষেত্র (শর্টকাট)">
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>মূলবিন্দু <MathInline tex="O(0, 0)" /> হতে <MathInline tex="P(x, y)" />-এর দূরত্ব:</strong> <MathInline tex="OP = \sqrt{x^2 + y^2}" />।</li>
          <li><strong>কোটি সমান (<MathInline tex="y_1 = y_2" />) হলে:</strong> <MathInline tex="PQ = |x_2 - x_1|" /> (শুধু ভুজদ্বয়ের অন্তর)।</li>
          <li><strong>ভুজ সমান (<MathInline tex="x_1 = x_2" />) হলে:</strong> <MathInline tex="PQ = |y_2 - y_1|" /> (শুধু কোটিদ্বয়ের অন্তর)।</li>
        </ul>
      </Callout>

      {/* SECTION 2 */}
      <Heading id="vector-polar-proof">২. ভেক্টর ও পোলার দূরত্ব সূত্রের প্রমাণ</Heading>

      <VectorPolarProofFigs />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-sm sm:text-base text-[var(--fg)]">ভেক্টর পদ্ধতি</h3>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            <MathInline tex="\hat{i}" /> ও <MathInline tex="\hat{j}" /> যথাক্রমে <MathInline tex="x" /> ও <MathInline tex="y" /> অক্ষ বরাবর একক ভেক্টর।
            মূলবিন্দু <MathInline tex="O" /> সাপেক্ষে <MathInline tex="\vec{OP} = x_1\hat{i} + y_1\hat{j}" /> এবং{' '}
            <MathInline tex="\vec{OQ} = x_2\hat{i} + y_2\hat{j}" />।
          </p>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            ভেক্টরের ত্রিভুজ সূত্র <MathInline tex="\vec{OP} + \vec{PQ} = \vec{OQ}" /> থেকে:
          </p>
          <MathBlock tex="\vec{PQ} = (x_2 - x_1)\hat{i} + (y_2 - y_1)\hat{j}" />
          <MathBlock tex="|\vec{PQ}| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-sm sm:text-base text-[var(--fg)]">পোলার স্থানাঙ্ক পদ্ধতি</h3>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            দুইটি পোলার বিন্দু <MathInline tex="P(r_1, \theta_1)" /> ও <MathInline tex="Q(r_2, \theta_2)" />-এর জন্য{' '}
            <MathInline tex="\triangle OPQ" />-এ <MathInline tex="OP = r_1" />, <MathInline tex="OQ = r_2" /> এবং অন্তর্ভুক্ত কোণ{' '}
            <MathInline tex="\angle POQ = \theta_2 - \theta_1" />।
          </p>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            ত্রিভুজের কোসাইন সূত্র প্রয়োগ করে পাই (যেখানে <MathInline tex="\cos(\theta_2-\theta_1)=\cos(\theta_1-\theta_2)" />):
          </p>
          <MathBlock tex="PQ = \sqrt{r_1^2 + r_2^2 - 2r_1r_2\cos(\theta_2 - \theta_1)}" />
        </div>
      </div>

      <DistanceLabSim isDark={isDark} />

      <div className="space-y-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ১: <MathInline tex="(a, -a)" /> ও <MathInline tex="(b, -b)" /> বিন্দুদ্বয়ের দূরত্ব নির্ণয় করুন (<MathInline tex="a > b" />)।
          </h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="d = \sqrt{(a - b)^2 + (-a + b)^2} = \sqrt{2(a - b)^2} = \sqrt{2}|a - b|" />। যেহেতু <MathInline tex="a > b" />, তাই{' '}
            <MathInline tex="(a - b) > 0" /> ⇒ নির্ণেয় দূরত্ব <strong><MathInline tex="(a - b)\sqrt{2}" /></strong>।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ২: <MathInline tex="P\left(4, -\frac{\pi}{6}\right)" /> ও <MathInline tex="Q\left(3, \frac{\pi}{3}\right)" />-এর মধ্যবর্তী দূরত্ব নির্ণয় করুন।
          </h3>
          <p className="text-sm text-[var(--muted)]">
            কোণদ্বয়ের অন্তর <MathInline tex="\theta_2 - \theta_1 = \frac{\pi}{3} - \left(-\frac{\pi}{6}\right) = \frac{\pi}{2}" /> এবং{' '}
            <MathInline tex="\cos\frac{\pi}{2} = 0" />। তাই{' '}
            <MathInline tex="PQ = \sqrt{4^2 + 3^2 - 2\cdot 4\cdot 3\cdot 0} = \sqrt{25} = \mathbf{5}" /> একক।
          </p>
        </div>
      </div>

      {/* SECTION 3 */}
      <Heading id="axis-equidistant">৩. অক্ষ থেকে দূরত্ব ও সমদূরবর্তী বিন্দু</Heading>

      <Callout type="warning" title="অক্ষ থেকে লম্ব দূরত্ব (সবচেয়ে বেশি ভুলের জায়গা)">
        <p>
          যেকোনো বিন্দু <MathInline tex="(h, k)" /> থেকে <strong><MathInline tex="x" />-অক্ষের দূরত্ব = <MathInline tex="|k|" /></strong>{' '}
          (কোটির পরমমান) এবং <strong><MathInline tex="y" />-অক্ষের দূরত্ব = <MathInline tex="|h|" /></strong> (ভুজের পরমমান)।
        </p>
      </Callout>

      <EquidistantAndTwoSolFig />

      <div className="space-y-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ৩: <MathInline tex="y" />-অক্ষ এবং <MathInline tex="(7, 2)" /> বিন্দু থেকে <MathInline tex="(a, 5)" /> বিন্দুর দূরত্ব সমান হলে <MathInline tex="a" />-এর মান কত?
          </h3>
          <MathBlock tex="|a| = \sqrt{(a - 7)^2 + (5 - 2)^2} \implies a^2 = a^2 - 14a + 49 + 9 \implies 14a = 58 \implies a = \frac{29}{7}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ৪: <MathInline tex="x" />-অক্ষের ওপর কোন বিন্দু <MathInline tex="P" /> হতে <MathInline tex="(1, 2)" /> ও <MathInline tex="(4, 5)" /> সমদূরবর্তী?
          </h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="x" />-অক্ষের ওপর কোটি শূন্য বলে ধরি <MathInline tex="P(x, 0)" />। শর্তমতে:
          </p>
          <MathBlock tex="(x - 1)^2 + (0 - 2)^2 = (x - 4)^2 + (0 - 5)^2 \implies -2x + 5 = -8x + 41 \implies 6x = 36 \implies P(6, 0)" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ৫: একটি বিন্দুর কোটি ভুজের দ্বিগুণ এবং <MathInline tex="(4, 3)" /> থেকে দূরত্ব <MathInline tex="\sqrt{10}" /> হলে স্থানাঙ্ক কত?
          </h3>
          <p className="text-sm text-[var(--muted)]">
            ধরি বিন্দুটি <MathInline tex="(x, 2x)" />। শর্তমতে <MathInline tex="(x - 4)^2 + (2x - 3)^2 = 10 \implies 5x^2 - 20x + 15 = 0 \implies (x - 3)(x - 1) = 0" />।
            সুতরাং বিন্দুটি <strong><MathInline tex="(3, 6)" /></strong> অথবা <strong><MathInline tex="(1, 2)" /></strong>। (জ্যামিতিকভাবে, <MathInline tex="y = 2x" /> রেখাটি বৃত্তটিকে ২টি বিন্দুতে ছেদ করে!)
          </p>
        </div>
      </div>

      {/* SECTION 4 */}
      <Heading id="circle-chord">৪. সমবাহু ত্রিভুজ ও বৃত্তের জ্যা-এর দৈর্ঘ্য</Heading>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 my-4">
        <h3 className="font-bold text-sm sm:text-base">
          উদাহরণ ৬ (সমবাহু ত্রিভুজের ৩য় শীর্ষ): দুইটি শীর্ষ <MathInline tex="A(0, -4)" /> এবং <MathInline tex="B(0, 4)" /> হলে তৃতীয় শীর্ষ <MathInline tex="C(x, y)" /> কত?
        </h3>
        <p className="text-sm text-[var(--muted)]">
          এখানে <MathInline tex="AB = |4 - (-4)| = 8" />। যেহেতু <MathInline tex="CA = CB" />, তাই{' '}
          <MathInline tex="x^2 + (y + 4)^2 = x^2 + (y - 4)^2 \implies 16y = 0 \implies y = 0" />। আবার{' '}
          <MathInline tex="CA^2 = AB^2 \implies x^2 + 16 = 64 \implies x = \pm 4\sqrt{3}" />।
          অতএব তৃতীয় শীর্ষ <strong><MathInline tex="(4\sqrt{3}, 0)" /></strong> অথবা <strong><MathInline tex="(-4\sqrt{3}, 0)" /></strong> (বাহু <MathInline tex="AB" />-এর দুই পাশে দুইটি সমবাহু ত্রিভুজ সম্ভব)।
        </p>
      </div>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">বৃত্তের জ্যা (Chord)-এর দৈর্ঘ্য নির্ণয়</h3>

      <CircleChordProofFig />

      <MathBlock tex="\text{জ্যা-এর দৈর্ঘ্য } AB = 2 \cdot AD = 2\sqrt{R^2 - CD^2}" />

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5 my-4">
        <h3 className="font-bold text-sm sm:text-base">
          উদাহরণ ৭: কেন্দ্র <MathInline tex="C(5, 3)" /> ও ব্যাসার্ধ <MathInline tex="5" /> বিশিষ্ট বৃত্তের যে জ্যা <MathInline tex="D(3, 2)" /> বিন্দুতে সমদ্বিখণ্ডিত হয় তার দৈর্ঘ্য কত?
        </h3>
        <p className="text-sm text-[var(--muted)]">
          <MathInline tex="CD^2 = (5 - 3)^2 + (3 - 2)^2 = 4 + 1 = 5" />।
          তাই অর্ধ-জ্যা <MathInline tex="AD = \sqrt{5^2 - 5} = \sqrt{20} = 2\sqrt{5}" /> এবং সম্পূর্ণ জ্যা{' '}
          <strong><MathInline tex="AB = 2 \cdot AD = 4\sqrt{5}" /></strong> একক।
        </p>
      </div>

      <CircleChordSim isDark={isDark} />

      {/* SECTION 5 */}
      <Heading id="collinear-triangle">৫. সমরেখতা ও ত্রিভুজের ধরন যাচাই</Heading>

      <CollinearTriangleFig />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>জ্যামিতিক অবস্থা</th>
              <th>দূরত্ব সূত্রের শর্ত</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">তিনটি বিন্দু সমরেখ (Collinear)</td>
              <td>ছোট দুই দূরত্বের যোগফল = বৃহত্তম দূরত্ব (যেমন <MathInline tex="AB + BC = AC" />)</td>
            </tr>
            <tr>
              <td className="font-semibold">সমবাহু ত্রিভুজ</td>
              <td>তিনটি বাহুই সমান: <MathInline tex="AB = BC = CA" /></td>
            </tr>
            <tr>
              <td className="font-semibold">সমদ্বিবাহু ত্রিভুজ</td>
              <td>যেকোনো দুইটি বাহু সমান</td>
            </tr>
            <tr>
              <td className="font-semibold">সমকোণী ত্রিভুজ</td>
              <td><MathInline tex="(\text{বৃহত্তম বাহু})^2 = (\text{অপর দুই বাহুর বর্গের সমষ্টি})" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h4 className="font-bold text-[var(--fg)]">সমরেখ উদাহরণ: <MathInline tex="A(1,-2), B(2,0), C(4,4)" /></h4>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            <MathInline tex="AB = \sqrt{5},\ BC = 2\sqrt{5},\ AC = 3\sqrt{5}" />। যেহেতু{' '}
            <MathInline tex="AB + BC = AC" />, তাই বিন্দু তিনটি একই সরলরেখায় অবস্থিত।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h4 className="font-bold text-[var(--fg)]">সমকোণী সমদ্বিবাহু: <MathInline tex="A(1,2), B(-4,2), C(-4,7)" /></h4>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            <MathInline tex="AB = 5,\ BC = 5,\ CA = 5\sqrt{2}" />। এখানে <MathInline tex="AB = BC" /> এবং{' '}
            <MathInline tex="AB^2 + BC^2 = CA^2" />। ক্ষেত্রফল <MathInline tex="= \frac{1}{2}\times 5\times 5 = 12.5" /> বর্গ একক।
          </p>
        </div>
      </div>

      {/* SECTION 6 */}
      <Heading id="quadrilaterals">৬. চতুর্ভুজের ধরন (বর্গ, রম্বস, আয়ত, সামান্তরিক)</Heading>

      <p>
        শুধু চার বাহু বা বিপরীত বাহু সমান দেখালেই চতুর্ভুজের ধরন নিশ্চিত হয় না—বর্গ ও রম্বস কিংবা আয়ত ও সামান্তরিক আলাদা করতে
        অবশ্যই দুইটি <strong>কর্ণ (<MathInline tex="AC" /> ও <MathInline tex="BD" />)</strong> যাচাই করতে হয়।
      </p>

      <QuadDecisionFig />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>চতুর্ভুজ</th>
              <th>৪টি বাহুর শর্ত</th>
              <th>২টি কর্ণের শর্ত</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="font-semibold">বর্গ (Square)</td><td><MathInline tex="AB = BC = CD = DA" /></td><td className="font-bold text-[var(--success)]"><MathInline tex="AC = BD" /></td></tr>
            <tr><td className="font-semibold">রম্বস (Rhombus)</td><td><MathInline tex="AB = BC = CD = DA" /></td><td className="font-bold text-[var(--purple)]"><MathInline tex="AC \neq BD" /></td></tr>
            <tr><td className="font-semibold">আয়ত (Rectangle)</td><td><MathInline tex="AB = CD,\ BC = DA" /></td><td className="font-bold text-[var(--success)]"><MathInline tex="AC = BD" /></td></tr>
            <tr><td className="font-semibold">সামান্তরিক</td><td><MathInline tex="AB = CD,\ BC = DA" /></td><td className="font-bold text-[var(--purple)]"><MathInline tex="AC \neq BD" /></td></tr>
          </tbody>
        </table>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 my-4">
        <h3 className="font-bold text-sm sm:text-base">
          উদাহরণ ৮ (রম্বস প্রমাণ): <MathInline tex="A(1, 1), B(13, -4), C(8, 8), D(-4, 13)" />
        </h3>
        <p className="text-sm text-[var(--muted)]">
          চারটি বাহু: <MathInline tex="AB = BC = CD = DA = \sqrt{12^2 + 5^2} = 13" />।
          এবার কর্ণ দুইটি: <MathInline tex="AC = \sqrt{49 + 49} = 7\sqrt{2}" /> এবং{' '}
          <MathInline tex="BD = \sqrt{289 + 289} = 17\sqrt{2}" />।
          যেহেতু চার বাহু সমান কিন্তু <MathInline tex="AC \neq BD" />, তাই <MathInline tex="ABCD" /> একটি <strong>রম্বস</strong> (ক্ষেত্রফল{' '}
          <MathInline tex="= \frac{1}{2} \cdot AC \cdot BD = 119" /> বর্গ একক)।
        </p>
      </div>

      <QuadMorphSim isDark={isDark} />

      {/* SECTION 7: QUIZ */}
      <Heading id="quiz">৭. নিজেকে যাচাই করুন (কুইজ)</Heading>
      <QuizSection questions={LECTURE_02_QUIZ} title="লেকচার ২ কুইজ — দুইটি বিন্দুর মধ্যবর্তী দূরত্ব" />
    </article>
  );
}
