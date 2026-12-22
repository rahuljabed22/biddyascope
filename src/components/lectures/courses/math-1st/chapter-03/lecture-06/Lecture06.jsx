"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import { SlopeProofFig, BasicFormsFig, PointTwoPointFig } from './animations/ProofFigures.jsx';
import SlopeLabSim from './animations/SlopeLabSim.jsx';
import InterceptFormSim from './animations/InterceptFormSim.jsx';
import NormalFormSim from './animations/NormalFormSim.jsx';
import DistanceFormSim from './animations/DistanceFormSim.jsx';
import { LECTURE_06_QUIZ } from './quizData.js';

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

export default function Lecture06({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Clean Minimal Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৬</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          সরলরেখার ঢাল, সব আদর্শ সমীকরণ ও প্যাটার্ন এক্স-রে সিস্টেম
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="slope-concept">১. সরলরেখার ঢাল ও নতিকোণের পূর্ণাঙ্গ ভিত্তি</Heading>

      <p>
        একটি সরলরেখা কতটা খাড়া বা ঢালু—তার গাণিতিক পরিমাপই হলো <strong>ঢাল (Slope বা Gradient)</strong>।
        কোনো সরলরেখা <strong>ধনাত্মক <MathInline tex="x" />-অক্ষের</strong> সাথে ঘড়ির কাঁটার বিপরীত দিকে যে কোণ{' '}
        <MathInline tex="\theta" /> (নতিকোণ বা Inclination, যেখানে <MathInline tex="0^\circ \le \theta < 180^\circ" />) উৎপন্ন করে,
        তার ট্যানজেন্ট মানকেই রেখাটির ঢাল বলে:
      </p>

      <MathBlock tex="m = \tan\theta" />

      <SlopeProofFig />

      <WorkedBox title="জ্যামিতিক প্রমাণ: দুই বিন্দুগামী সরলরেখার ঢাল">
        <p>
          <strong>অঙ্কন:</strong> চিত্র ১(খ) অনুযায়ী মনে করি, একটি সরলরেখা <MathInline tex="P(x_1, y_1)" /> ও{' '}
          <MathInline tex="Q(x_2, y_2)" /> বিন্দু দুইটি দিয়ে যায় এবং ধনাত্মক <MathInline tex="x" />-অক্ষের সাথে{' '}
          <MathInline tex="\theta" /> কোণ উৎপন্ন করে। <MathInline tex="P" /> বিন্দু থেকে <MathInline tex="x" />-অক্ষের সমান্তরাল
          এবং <MathInline tex="Q" /> বিন্দু থেকে <MathInline tex="y" />-অক্ষের সমান্তরাল রেখা টানি যেন তারা পরস্পরকে{' '}
          <MathInline tex="R" /> বিন্দুতে লম্বভাবে ছেদ করে।
        </p>
        <p>
          <strong>ধাপ ১ (বাহুর দৈর্ঘ্য নির্ণয়):</strong> যেহেতু <MathInline tex="PR \parallel X\text{-অক্ষ}" />, তাই{' '}
          <MathInline tex="\angle QPR = \theta" /> (অনুরূপ কোণ) এবং <MathInline tex="\angle PRQ = 90^\circ" />। এখন:
        </p>
        <MathBlock tex="\text{ভূমি } PR = x_2 - x_1 \qquad \text{এবং} \qquad \text{লম্ব } QR = y_2 - y_1" />
        <p>
          <strong>ধাপ ২ (ত্রিকোণমিতিক অনুপাত):</strong> সমকোণী ত্রিভুজ <MathInline tex="\triangle PQR" /> থেকে:
        </p>
        <MathBlock tex="m = \tan\theta = \frac{\text{লম্ব}}{\text{ভূমি}} = \frac{QR}{PR} = \frac{y_2 - y_1}{x_2 - x_1} = \frac{y_1 - y_2}{x_1 - x_2}" />
      </WorkedBox>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>নতিকোণ <MathInline tex="\theta" />-এর অবস্থা</th>
              <th>ঢাল <MathInline tex="m = \tan\theta" /></th>
              <th>রেখার জ্যামিতিক প্রকৃতি</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><MathInline tex="\theta = 0^\circ" /></td>
              <td className="font-semibold"><MathInline tex="m = 0" /></td>
              <td><MathInline tex="x" />-অক্ষ বা <MathInline tex="x" />-অক্ষের সমান্তরাল অনুভূমিক রেখা</td>
            </tr>
            <tr>
              <td><MathInline tex="0^\circ < \theta < 90^\circ" /> (সূক্ষ্মকোণ)</td>
              <td className="font-semibold"><MathInline tex="m > 0" /> (ধনাত্মক)</td>
              <td>বাম থেকে ডানে ওপরে ওঠে</td>
            </tr>
            <tr>
              <td><MathInline tex="\theta = 90^\circ" /></td>
              <td className="font-semibold">অসংজ্ঞায়িত (<MathInline tex="\infty" />)</td>
              <td><MathInline tex="y" />-অক্ষ বা <MathInline tex="y" />-অক্ষের সমান্তরাল উল্লম্ব রেখা</td>
            </tr>
            <tr>
              <td><MathInline tex="90^\circ < \theta < 180^\circ" /> (স্থূলকোণ)</td>
              <td className="font-semibold"><MathInline tex="m < 0" /> (ঋণাত্মক)</td>
              <td>বাম থেকে ডানে নিচে নামে</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="warning" title="প্যাটার্ন ১-এর সবচেয়ে বড় ফাঁদ: কোণ কোন অক্ষের সাথে দেওয়া?">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>ঋণাত্মক <MathInline tex="x" />-অক্ষের সাথে <MathInline tex="\phi" /> কোণ:</strong> ধনাত্মক <MathInline tex="x" />-অক্ষের সাথে <MathInline tex="\theta = 180^\circ - \phi \implies m = -\tan\phi" />।</li>
          <li><strong><MathInline tex="y" />-অক্ষের সাথে <MathInline tex="30^\circ" /> কোণ (দিক উল্লেখ না থাকলে):</strong> <MathInline tex="y" />-অক্ষের ডানে <MathInline tex="30^\circ" /> হলে <MathInline tex="\theta = 90^\circ - 30^\circ = 60^\circ" /> এবং বামে <MathInline tex="30^\circ" /> হলে <MathInline tex="\theta = 90^\circ + 30^\circ = 120^\circ" />, তাই <strong><MathInline tex="m = \pm\sqrt{3}" /></strong> দুটি উত্তরই নিতে হবে!</li>
        </ul>
      </Callout>

      <SlopeLabSim isDark={isDark} />

      {/* SECTION 2 */}
      <Heading id="axes-origin-forms">২. প্যাটার্ন ০: অক্ষদ্বয়ের সমান্তরাল ও মূলবিন্দুগামী সরলরেখা</Heading>

      <BasicFormsFig />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--primary)]">অক্ষদ্বয়ের সমান্তরাল রেখা</div>
          <ul className="list-disc pl-5 space-y-1 text-[var(--muted)]">
            <li><MathInline tex="x" />-অক্ষের সমীকরণ <MathInline tex="y = 0" /> এবং <MathInline tex="y" />-অক্ষের সমীকরণ <MathInline tex="x = 0" />।</li>
            <li><MathInline tex="x" />-অক্ষের সমান্তরাল ও ওপরে/নিচে <MathInline tex="b" /> দূরত্বে: <strong><MathInline tex="y = +b" /></strong> (ওপরে) বা <strong><MathInline tex="y = -b" /></strong> (নিচে)।</li>
            <li><MathInline tex="y" />-অক্ষের সমান্তরাল ও ডানে/বামে <MathInline tex="a" /> দূরত্বে: <strong><MathInline tex="x = +a" /></strong> (ডানে) বা <strong><MathInline tex="x = -a" /></strong> (বামে)।</li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--success)]">মূলবিন্দুগামী রেখা (<MathInline tex="y = mx" />)</div>
          <p className="text-[var(--muted)]">
            মূলবিন্দু <MathInline tex="O(0,0)" /> ও যেকোনো বিন্দু <MathInline tex="P(x,y)" />-এর সমকোণী ত্রিভুজ থেকে{' '}
            <MathInline tex="\tan\theta = \frac{y}{x} = m \implies \mathbf{y = mx}" />।
          </p>
          <p className="text-[var(--muted)]">
            <strong>বিশেষ সিগন্যাল:</strong> কোণ <MathInline tex="\cos^{-1}\frac{p}{q}" /> আকারে দিলে সমকোণী ত্রিভুজে পিথাগোরাস দিয়ে আগে <MathInline tex="\tan\theta" /> বের করে বসাতে হয়।
          </p>
        </div>
      </div>

      <WorkedBox title="বিস্তারিত উদাহরণ (প্যাটার্ন ০): বিপরীত ত্রিকোণমিতিক কোণযুক্ত মূলবিন্দুগামী রেখা">
        <p>
          <strong>প্রশ্ন:</strong> মূলবিন্দুগামী এবং ধনাত্মক <MathInline tex="x" />-অক্ষের সাথে{' '}
          <MathInline tex="\cos^{-1}\frac{2}{3}" /> কোণ উৎপন্নকারী সরলরেখার সমীকরণ নির্ণয় করো।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ১ (কোণ থেকে <MathInline tex="\cos\theta" />):</strong> ধরি নতিকোণ <MathInline tex="\theta = \cos^{-1}\frac{2}{3}" />।
          তাহলে <MathInline tex="\cos\theta = \frac{2}{3}" /> (যেহেতু <MathInline tex="0 < \theta < 90^\circ" />, তাই <MathInline tex="\sin\theta > 0" />)।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ২ (পিথাগোরাস অভেদ দিয়ে <MathInline tex="\sin\theta" /> ও ঢাল <MathInline tex="m = \tan\theta" />):</strong>
        </p>
        <MathBlock tex="\sin\theta = \sqrt{1 - \cos^2\theta} = \sqrt{1 - \left(\frac{2}{3}\right)^2} = \sqrt{1 - \frac{4}{9}} = \sqrt{\frac{9 - 4}{9}} = \frac{\sqrt{5}}{3}" />
        <MathBlock tex="m = \tan\theta = \frac{\sin\theta}{\cos\theta} = \frac{\frac{\sqrt{5}}{3}}{\frac{2}{3}} = \frac{\sqrt{5}}{3} \times \frac{3}{2} = \frac{\sqrt{5}}{2}" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ৩ (মূলবিন্দুগামী সূত্রে মান বসানো):</strong>
        </p>
        <MathBlock tex="y = mx \implies y = \frac{\sqrt{5}}{2}x \implies 2y = \sqrt{5}x \implies \sqrt{5}x - 2y = 0" />
      </WorkedBox>

      {/* SECTION 3 */}
      <Heading id="slope-intercept-point">৩. ঢাল-ছেদক, বিন্দু-ঢাল ও দুই-বিন্দু আকারের প্রমাণ</Heading>

      <PointTwoPointFig />

      <WorkedBox title="জ্যামিতিক প্রমাণ: তিনটি মৌলিক আকার একসাথে">
        <p>
          <strong>(ক) ঢাল-ছেদক আকার (<MathInline tex="y = mx + c" />):</strong> রেখাটি <MathInline tex="y" />-অক্ষকে{' '}
          <MathInline tex="D(0, c)" /> বিন্দুতে ছেদ করে এবং এর ঢাল <MathInline tex="m" />। রেখার ওপর যেকোনো বিন্দু{' '}
          <MathInline tex="P(x, y)" /> নিলে <MathInline tex="DP" />-এর ঢাল <MathInline tex="= m" />:
        </p>
        <MathBlock tex="\frac{y - c}{x - 0} = m \implies y - c = mx \implies y = mx + c" />

        <p className="pt-2 border-t border-[var(--card-border)]">
          <strong>(খ) বিন্দু-ঢাল আকার (<MathInline tex="y - y_1 = m(x - x_1)" />):</strong> চিত্র ২(ক) অনুযায়ী রেখাটি{' '}
          <MathInline tex="Q(x_1, y_1)" /> দিয়ে যায় ও ঢাল <MathInline tex="m" />। যেকোনো বিন্দু <MathInline tex="P(x, y)" />-এর জন্য:
        </p>
        <MathBlock tex="\text{ঢাল}(PQ) = m \implies \frac{y - y_1}{x - x_1} = m \implies y - y_1 = m(x - x_1)" />

        <p className="pt-2 border-t border-[var(--card-border)]">
          <strong>(গ) দুই-বিন্দু আকার:</strong> চিত্র ২(খ) অনুযায়ী <MathInline tex="P(x, y), Q(x_1, y_1), R(x_2, y_2)" /> সমরেখ হওয়ায়{' '}
          <MathInline tex="\text{ঢাল}(PQ) = \text{ঢাল}(QR)" />:
        </p>
        <MathBlock tex="\frac{y - y_1}{x - x_1} = \frac{y_1 - y_2}{x_1 - x_2} \implies \frac{x - x_1}{x_1 - x_2} = \frac{y - y_1}{y_1 - y_2}" />
      </WorkedBox>

      <WorkedBox title="বিস্তারিত উদাহরণ (বর্গক্ষেত্রের কর্ণদ্বয় — জিরো-স্কিপ সমাধান)">
        <p>
          <strong>প্রশ্ন:</strong> <MathInline tex="x = 2,\ x = 4,\ y = 4" /> এবং <MathInline tex="y = 6" /> রেখা চারটি দ্বারা গঠিত
          বর্গক্ষেত্রের কর্ণদ্বয়ের সমীকরণ নির্ণয় করো।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ১ (শীর্ষবিন্দু চারটি নির্ণয়):</strong> উল্লম্ব রেখা <MathInline tex="x = 2, 4" /> এবং অনুভূমিক রেখা{' '}
          <MathInline tex="y = 4, 6" /> পরস্পরকে চারটি বিন্দুতে ছেদ করে: <MathInline tex="A(2, 4),\ B(4, 4),\ C(4, 6),\ D(2, 6)" />।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ২ (প্রথম কর্ণ <MathInline tex="AC" />):</strong> <MathInline tex="A(2, 4)" /> ও <MathInline tex="C(4, 6)" /> দুই-বিন্দু সূত্রে বসিয়ে:
        </p>
        <MathBlock tex="\frac{x - 2}{2 - 4} = \frac{y - 4}{4 - 6} \implies \frac{x - 2}{-2} = \frac{y - 4}{-2} \implies x - 2 = y - 4 \implies x - y + 2 = 0" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ৩ (দ্বিতীয় কর্ণ <MathInline tex="BD" />):</strong> <MathInline tex="B(4, 4)" /> ও <MathInline tex="D(2, 6)" /> দুই-বিন্দু সূত্রে বসিয়ে:
        </p>
        <MathBlock tex="\frac{x - 4}{4 - 2} = \frac{y - 4}{4 - 6} \implies \frac{x - 4}{2} = \frac{y - 4}{-2} \implies x - 4 = -(y - 4) = -y + 4 \implies x + y - 8 = 0" />
      </WorkedBox>

      {/* SECTION 4 */}
      <Heading id="intercept-form">৪. অক্ষদ্বয়ের খণ্ডিতাংশ আকার (Intercept Form)</Heading>

      <p>
        কোনো সরলরেখা <MathInline tex="x" />-অক্ষকে মূলবিন্দু থেকে <MathInline tex="a" /> দূরত্বে <MathInline tex="A(a, 0)" /> এবং{' '}
        <MathInline tex="y" />-অক্ষকে <MathInline tex="b" /> দূরত্বে <MathInline tex="B(0, b)" /> বিন্দুতে ছেদ করলে, দুই-বিন্দু সূত্রে বসিয়ে পাই:
      </p>

      <MathBlock tex="\frac{x - a}{a - 0} = \frac{y - 0}{0 - b} \implies \frac{x - a}{a} = -\frac{y}{b} \implies \frac{x}{a} - 1 = -\frac{y}{b} \implies \frac{x}{a} + \frac{y}{b} = 1" />

      <InterceptFormSim isDark={isDark} />

      <Callout type="tip" title="ছেদিতাংশ আকার থেকে ৩টি সুপার-অস্ত্র">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>ত্রিভুজ <MathInline tex="\triangle OAB" />-এর ক্ষেত্রফল:</strong> <MathInline tex="\Delta = \frac{1}{2}|ab|" /> বর্গএকক।</li>
          <li><strong>অক্ষদ্বয়ের মধ্যবর্তী খণ্ডিত অংশের দৈর্ঘ্য:</strong> <MathInline tex="AB = \sqrt{a^2 + b^2}" /> একক।</li>
          <li><strong>খণ্ডিত অংশের মধ্যবিন্দু:</strong> <MathInline tex="M = \left(\frac{a}{2},\ \frac{b}{2}\right)" />। উল্টোভাবে, মধ্যবিন্দু <MathInline tex="(\alpha, \beta)" /> জানা থাকলেই <MathInline tex="a = 2\alpha,\ b = 2\beta \implies \frac{x}{2\alpha} + \frac{y}{2\beta} = 1" />।</li>
        </ul>
      </Callout>

      <WorkedBox title="বিস্তারিত উদাহরণ (খণ্ডিতাংশের পার্থক্য ও দ্বিঘাত সমাধান)">
        <p>
          <strong>প্রশ্ন:</strong> একটি সরলরেখা <MathInline tex="(a, 0)" /> ও <MathInline tex="(-2, 1)" /> বিন্দুগামী (<MathInline tex="a > 0" />) এবং{' '}
          <MathInline tex="x" /> ও <MathInline tex="y" />-অক্ষের খণ্ডিতাংশের পার্থক্য <MathInline tex="2" /> একক। রেখাটির সমীকরণ নির্ণয় করো।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ১ (সমীকরণ ধরা ও <MathInline tex="(-2, 1)" /> বসানো):</strong> ধরি, রেখাটির <MathInline tex="y" />-ছেদক <MathInline tex="b" />, ফলে{' '}
          <MathInline tex="\frac{x}{a} + \frac{y}{b} = 1" />। <MathInline tex="(-2, 1)" /> বসিয়ে:
        </p>
        <MathBlock tex="\frac{-2}{a} + \frac{1}{b} = 1 \implies \frac{1}{b} = 1 + \frac{2}{a} = \frac{a + 2}{a} \implies b = \frac{a}{a + 2}" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ২ (পার্থক্য শর্ত <MathInline tex="a - b = 2" /> থেকে দ্বিঘাত):</strong>
        </p>
        <MathBlock tex="a - \frac{a}{a + 2} = 2 \implies \frac{a(a + 2) - a}{a + 2} = 2 \implies a^2 + 2a - a = 2(a + 2) = 2a + 4 \implies a^2 - a - 4 = 0" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ৩ (দ্বিঘাত সূত্রে <MathInline tex="a" /> নির্ণয়):</strong> যেহেতু <MathInline tex="a > 0" />, তাই ঋণাত্মক মূল বাদ দিয়ে:
        </p>
        <MathBlock tex="a = \frac{-(-1) \pm \sqrt{(-1)^2 - 4(1)(-4)}}{2(1)} = \frac{1 \pm \sqrt{17}}{2} \implies a = \frac{1 + \sqrt{17}}{2}" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ৪ (দুই-বিন্দু সূত্রে চূড়ান্ত সমীকরণ):</strong> <MathInline tex="\left(\frac{1+\sqrt{17}}{2}, 0\right)" /> ও <MathInline tex="(-2, 1)" /> দিয়ে:
        </p>
        <MathBlock tex="\frac{x + 2}{-2 - \frac{1 + \sqrt{17}}{2}} = \frac{y - 1}{1 - 0} \implies x + 2 = -\left(\frac{4 + 1 + \sqrt{17}}{2}\right)(y - 1)" />
        <MathBlock tex="\implies 2x + 4 = -(5 + \sqrt{17})y + (5 + \sqrt{17}) \implies 2x + (5 + \sqrt{17})y - 1 - \sqrt{17} = 0" />
      </WorkedBox>

      {/* SECTION 5 */}
      <Heading id="normal-form">৫. সরলরেখার লম্ব আকার (Perpendicular / Normal Form)</Heading>

      <p>
        মূলবিন্দু <MathInline tex="O(0, 0)" /> থেকে সরলরেখার ওপর অঙ্কিত লম্ব <MathInline tex="ON" />-এর দৈর্ঘ্য{' '}
        <strong><MathInline tex="p > 0" /> (সর্বদা ধনাত্মক)</strong> এবং ধনাত্মক <MathInline tex="x" />-অক্ষের সাথে{' '}
        <strong>লম্ব রেখা <MathInline tex="ON" /></strong>-এর কোণ <MathInline tex="\alpha" /> হলে:
      </p>

      <NormalFormSim isDark={isDark} />

      <WorkedBox title="জ্যামিতিক প্রমাণ: লম্ব আকার (x cos α + y sin α = p)">
        <p>
          <strong>ধাপ ১:</strong> উপরের চিত্রে <MathInline tex="ON = p" />, <MathInline tex="\angle NOA = \alpha" />, এবং{' '}
          <MathInline tex="\angle BON = 90^\circ - \alpha" />।
        </p>
        <p>
          <strong>ধাপ ২ (সমকোণী ত্রিভুজ <MathInline tex="\triangle ONA" /> থেকে <MathInline tex="x" />-ছেদক <MathInline tex="OA" />):</strong>
        </p>
        <MathBlock tex="\cos\alpha = \frac{ON}{OA} = \frac{p}{OA} \implies OA = \frac{p}{\cos\alpha} = p\sec\alpha" />
        <p>
          <strong>ধাপ ৩ (সমকোণী ত্রিভুজ <MathInline tex="\triangle OBN" /> থেকে <MathInline tex="y" />-ছেদক <MathInline tex="OB" />):</strong>
        </p>
        <MathBlock tex="\cos(90^\circ - \alpha) = \frac{ON}{OB} \implies \sin\alpha = \frac{p}{OB} \implies OB = \frac{p}{\sin\alpha} = p\csc\alpha" />
        <p>
          <strong>ধাপ ৪ (ছেদিতাংশ আকার <MathInline tex="\frac{x}{OA} + \frac{y}{OB} = 1" />-এ বসিয়ে):</strong>
        </p>
        <MathBlock tex="\frac{x}{p\sec\alpha} + \frac{y}{p\csc\alpha} = 1 \implies \frac{x\cos\alpha}{p} + \frac{y\sin\alpha}{p} = 1 \implies x\cos\alpha + y\sin\alpha = p \quad (p > 0)" />
      </WorkedBox>

      {/* SECTION 6 */}
      <Heading id="distance-form">৬. প্রতিসম বা দূরত্ব আকার (Symmetric / Distance Form)</Heading>

      <p>
        <MathInline tex="Q(x_1, y_1)" /> বিন্দুগামী ও ধনাত্মক <MathInline tex="x" />-অক্ষের সাথে <MathInline tex="\theta" /> কোণ
        উৎপন্নকারী সরলরেখার ওপর <MathInline tex="Q" /> থেকে <MathInline tex="r" /> একক দূরত্বে <MathInline tex="P(x, y)" /> অবস্থিত হলে,
        সমকোণী ত্রিভুজ <MathInline tex="\triangle PQT" /> থেকে <MathInline tex="QT = x - x_1 = r\cos\theta" /> এবং{' '}
        <MathInline tex="PT = y - y_1 = r\sin\theta" />:
      </p>

      <MathBlock tex="\frac{x - x_1}{\cos\theta} = \frac{y - y_1}{\sin\theta} = \pm r \implies (x, y) = \bigl(x_1 \pm r\cos\theta,\ \ y_1 \pm r\sin\theta\bigr)" />

      <DistanceFormSim isDark={isDark} />

      <WorkedBox title="বিস্তারিত উদাহরণ (দূরত্ব আকার — উভয় দিকের বিন্দু নির্ণয়)">
        <p>
          <strong>প্রশ্ন:</strong> <MathInline tex="(-5, 10)" /> বিন্দুগামী একটি সরলরেখার ঢাল <MathInline tex="-\frac{3}{4}" />।
          রেখার ওপর <MathInline tex="(-5, 10)" /> হতে <MathInline tex="10" /> একক দূরে অবস্থিত বিন্দু দুইটির স্থানাঙ্ক নির্ণয় করো।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ১ (ত্রিভুজ থেকে <MathInline tex="\sin\theta, \cos\theta" />):</strong> দেওয়া আছে <MathInline tex="\tan\theta = -\frac{3}{4}" />।
          লম্ব <MathInline tex="= 3" />, ভূমি <MathInline tex="= 4 \implies \text{অতিভুজ} = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5" />।
          যেহেতু <MathInline tex="\tan\theta" /> ঋণাত্মক, তাই ২য় চতুর্ভাগে <MathInline tex="\cos\theta = -\frac{4}{5},\ \sin\theta = \frac{3}{5}" />।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ২ (সামনের বিন্দু <MathInline tex="r = +10" /> বসিয়ে):</strong>
        </p>
        <MathBlock tex="x = -5 + 10\left(-\frac{4}{5}\right) = -5 - 8 = -13, \qquad y = 10 + 10\left(\frac{3}{5}\right) = 10 + 6 = 16 \implies (-13,\ 16)" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ৩ (পেছনের বিন্দু <MathInline tex="r = -10" /> বসিয়ে):</strong>
        </p>
        <MathBlock tex="x = -5 - 10\left(-\frac{4}{5}\right) = -5 + 8 = 3, \qquad y = 10 - 10\left(\frac{3}{5}\right) = 10 - 6 = 4 \implies (3,\ 4)" />
      </WorkedBox>

      {/* SECTION 7 */}
      <Heading id="summary-table">৭. মাস্টার এক্স-রে চিট-শিট: সব আদর্শ সমীকরণ</Heading>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>প্রশ্নে কী দেখবে (Signal)</th>
              <th>আদর্শ সমীকরণ (Action)</th>
              <th>সতর্কতা (Trap)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>অক্ষদ্বয়ের সমান্তরাল</td>
              <td><MathInline tex="y = \pm b" /> বা <MathInline tex="x = \pm a" /></td>
              <td>ওপরে/ডানে <MathInline tex="+" />, নিচে/বামে <MathInline tex="-" /></td>
            </tr>
            <tr>
              <td>মূলবিন্দুগামী ও কোণ/ঢাল</td>
              <td><MathInline tex="y = mx" /></td>
              <td>ধ্রুবক পদ সবসময় শূন্য</td>
            </tr>
            <tr>
              <td>ঢাল <MathInline tex="m" /> ও <MathInline tex="y" />-ছেদক <MathInline tex="c" /></td>
              <td><MathInline tex="y = mx + c" /></td>
              <td><MathInline tex="y" />-অক্ষের সাথে কোণে <MathInline tex="\pm" /> দুই কেস</td>
            </tr>
            <tr>
              <td>বিন্দু <MathInline tex="(x_1, y_1)" /> ও ঢাল <MathInline tex="m" /></td>
              <td><MathInline tex="y - y_1 = m(x - x_1)" /></td>
              <td><MathInline tex="\theta" /> সবসময় <MathInline tex="+x" /> অক্ষ থেকে মাপতে হবে</td>
            </tr>
            <tr>
              <td>দুইটি বিন্দু <MathInline tex="(x_1,y_1), (x_2,y_2)" /></td>
              <td><MathInline tex="\frac{x - x_1}{x_1 - x_2} = \frac{y - y_1}{y_1 - y_2}" /></td>
              <td>উভয় পাশে বিয়োগের ক্রম এক রাখতে হবে</td>
            </tr>
            <tr>
              <td>খণ্ডিতাংশ <MathInline tex="a, b" /> বা অক্ষত্রিভুজ</td>
              <td><MathInline tex="\frac{x}{a} + \frac{y}{b} = 1" /></td>
              <td>ডান পাশে অবশ্যই <MathInline tex="+1" /> বানাতে হবে</td>
            </tr>
            <tr>
              <td>মূলবিন্দু থেকে লম্ব <MathInline tex="p" /> ও কোণ <MathInline tex="\alpha" /></td>
              <td><MathInline tex="x\cos\alpha + y\sin\alpha = p" /></td>
              <td><MathInline tex="p > 0" /> সর্বদা; <MathInline tex="\alpha" /> হলো লম্বের কোণ</td>
            </tr>
            <tr>
              <td>রেখার ওপর <MathInline tex="r" /> দূরত্বে বিন্দু</td>
              <td><MathInline tex="(x_1 \pm r\cos\theta,\ y_1 \pm r\sin\theta)" /></td>
              <td>সবসময় <MathInline tex="+r" /> ও <MathInline tex="-r" /> দুইটি বিন্দু বের করতে হবে</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 8: QUIZ */}
      <Heading id="quiz">৮. নিজেকে যাচাই করুন (২৫টি MCQ)</Heading>
      <QuizSection questions={LECTURE_06_QUIZ} title="লেকচার ৬ কুইজ — সরলরেখার ঢাল ও আদর্শ সমীকরণসমূহ" />
    </article>
  );
}
