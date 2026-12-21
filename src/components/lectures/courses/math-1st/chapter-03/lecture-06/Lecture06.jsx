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

export default function Lecture06({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৬</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          সরলরেখার ঢাল ও সরলরেখার সব আদর্শ সমীকরণ
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="slope-concept">১. সরলরেখার ঢাল ও নতিকোণের ধারণা</Heading>

      <p>
        কোনো সরলরেখা কতটা খাড়া বা ঢালু—তার গাণিতিক পরিমাপই হলো <strong>ঢাল (Slope বা Gradient)</strong>।
        কোনো সরলরেখা <strong>ধনাত্মক <MathInline tex="x" />-অক্ষের</strong> সাথে ঘড়ির কাঁটার বিপরীত দিকে যে কোণ{' '}
        <MathInline tex="\theta" /> (নতিকোণ বা Inclination, যেখানে <MathInline tex="0^\circ \le \theta < 180^\circ" />) উৎপন্ন করে,
        তার ট্যানজেন্ট মানকেই রেখাটির ঢাল বলে:
      </p>

      <MathBlock tex="m = \tan\theta" />

      <SlopeProofFig />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-1">
          <div className="font-bold text-[var(--fg)]">নতিকোণ অনুযায়ী ঢালের চিহ্ন</div>
          <ul className="list-disc pl-5 space-y-1 text-[var(--muted)]">
            <li><MathInline tex="0^\circ < \theta < 90^\circ" /> (সূক্ষ্মকোণ): ঢাল <strong>ধনাত্মক (<MathInline tex="m > 0" />)</strong>।</li>
            <li><MathInline tex="90^\circ < \theta < 180^\circ" /> (স্থূলকোণ): ঢাল <strong>ঋণাত্মক (<MathInline tex="m < 0" />)</strong>।</li>
            <li><MathInline tex="\theta = 0^\circ" /> (<MathInline tex="x" />-অক্ষের সমান্তরাল): <strong><MathInline tex="m = 0" /></strong>।</li>
            <li><MathInline tex="\theta = 90^\circ" /> (<MathInline tex="y" />-অক্ষের সমান্তরাল): <strong><MathInline tex="m" /> অসংজ্ঞায়িত</strong>।</li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-1">
          <div className="font-bold text-[var(--fg)]">দুই বিন্দু থেকে ঢাল নির্ণয়</div>
          <p className="text-[var(--muted)]">
            চিত্র ১(খ)-এর সমকোণী ত্রিভুজ <MathInline tex="\triangle PQR" /> থেকে{' '}
            <MathInline tex="P(x_1, y_1)" /> ও <MathInline tex="Q(x_2, y_2)" /> বিন্দুগামী রেখার ঢাল:
          </p>
          <MathBlock tex="m = \frac{QR}{PR} = \frac{y_2 - y_1}{x_2 - x_1} = \frac{\text{কোটিদ্বয়ের অন্তর}}{\text{ভুজদ্বয়ের অন্তর}}" />
        </div>
      </div>

      <Callout type="warning" title="কোণের দিক নিয়ে সতর্কতা">
        <p>
          কোনো রেখা <strong>ঋণাত্মক <MathInline tex="x" />-অক্ষের</strong> সাথে <MathInline tex="\phi" /> সূক্ষ্মকোণ করলে,
          ধনাত্মক <MathInline tex="x" />-অক্ষের সাথে কোণ হবে <MathInline tex="\theta = 180^\circ - \phi" />, ফলে ঢাল{' '}
          <MathInline tex="m = -\tan\phi" />। আবার <strong><MathInline tex="y" />-অক্ষের সাথে</strong>{' '}
          <MathInline tex="x" />-অক্ষের ধনাত্মক দিকে <MathInline tex="60^\circ" /> কোণ করলে, <MathInline tex="x" />-অক্ষের সাথে কোণ হবে{' '}
          <MathInline tex="90^\circ - 60^\circ = 30^\circ" />।
        </p>
      </Callout>

      <SlopeLabSim isDark={isDark} />

      {/* SECTION 2 */}
      <Heading id="axes-origin-forms">২. অক্ষদ্বয়ের সমান্তরাল ও মূলবিন্দুগামী সরলরেখা</Heading>

      <p>
        সরলরেখার সবচেয়ে সহজ ও মৌলিক সমীকরণগুলো নিচের তিনটি চিত্রে সরাসরি দেখানো হলো:
      </p>

      <BasicFormsFig />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-1.5">
          <div className="font-bold">অক্ষদ্বয় ও তাদের সমান্তরাল রেখা</div>
          <ul className="list-disc pl-5 space-y-1 text-[var(--muted)]">
            <li><MathInline tex="x" />-অক্ষের সমীকরণ: <strong><MathInline tex="y = 0" /></strong> এবং <MathInline tex="y" />-অক্ষের সমীকরণ: <strong><MathInline tex="x = 0" /></strong>।</li>
            <li><MathInline tex="x" />-অক্ষের সমান্তরাল ও <MathInline tex="b" /> দূরত্বে অবস্থিত রেখা: <strong><MathInline tex="y = b" /></strong>।</li>
            <li><MathInline tex="y" />-অক্ষের সমান্তরাল ও <MathInline tex="a" /> দূরত্বে অবস্থিত রেখা: <strong><MathInline tex="x = a" /></strong>।</li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-1.5">
          <div className="font-bold">মূলবিন্দুগামী সরলরেখা (<MathInline tex="y = mx" />)</div>
          <p className="text-[var(--muted)]">
            রেখাটি <MathInline tex="O(0, 0)" /> দিয়ে গেলে এবং নতিকোণ <MathInline tex="\theta" /> হলে,
            যেকোনো বিন্দু <MathInline tex="P(x, y)" />-এর জন্য <MathInline tex="\tan\theta = \frac{y}{x} = m \implies \mathbf{y = mx}" />।
            (মূলবিন্দুগামী রেখায় কোনো ধ্রুবক পদ থাকে না!)
          </p>
        </div>
      </div>

      {/* SECTION 3 */}
      <Heading id="slope-intercept-point">৩. ঢাল-ছেদক, বিন্দু-ঢাল ও দুই-বিন্দু আকার</Heading>

      <p>
        <strong>(ক) ঢাল-ছেদক আকার:</strong> কোনো সরলরেখার ঢাল <MathInline tex="m" /> এবং এটি <MathInline tex="y" />-অক্ষকে{' '}
        <MathInline tex="D(0, c)" /> বিন্দুতে ছেদ করলে (<MathInline tex="y" />-ছেদক <MathInline tex="c" />),
        যেকোনো বিন্দু <MathInline tex="P(x, y)" />-এর জন্য <MathInline tex="\frac{y - c}{x - 0} = m" /> থেকে পাই:
      </p>

      <MathBlock tex="y = mx + c" />

      <PointTwoPointFig />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--primary)]">(খ) বিন্দু-ঢাল আকার (Point-Slope)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="Q(x_1, y_1)" /> বিন্দুগামী এবং <MathInline tex="m" /> ঢালবিশিষ্ট রেখার ওপর যেকোনো বিন্দু{' '}
            <MathInline tex="P(x, y)" /> হলে <MathInline tex="\frac{y - y_1}{x - x_1} = m" />:
          </p>
          <MathBlock tex="y - y_1 = m(x - x_1)" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--success)]">(গ) দুই-বিন্দু আকার (Two-Point)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="Q(x_1, y_1)" /> ও <MathInline tex="R(x_2, y_2)" /> বিন্দুগামী রেখায়{' '}
            <MathInline tex="\text{ঢাল}(PQ) = \text{ঢাল}(QR)" /> বসিয়ে পাই:
          </p>
          <MathBlock tex="\frac{x - x_1}{x_1 - x_2} = \frac{y - y_1}{y_1 - y_2}" />
        </div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5 text-sm">
        <h3 className="font-bold">
          উদাহরণ ১ (বর্গক্ষেত্রের কর্ণদ্বয়): <MathInline tex="x = 2, x = 4, y = 4" /> এবং <MathInline tex="y = 6" /> রেখা চারটি দ্বারা গঠিত বর্গক্ষেত্রের কর্ণদ্বয়ের সমীকরণ নির্ণয় করুন।
        </h3>
        <p className="text-[var(--muted)]">
          শীর্ষবিন্দু চারটি হলো <MathInline tex="A(2,4), B(4,4), C(4,6), D(2,6)" />।
          কর্ণ <MathInline tex="AC" />-এর সমীকরণ: <MathInline tex="\frac{x-2}{2-4} = \frac{y-4}{4-6} \implies \mathbf{x - y + 2 = 0}" />।
          কর্ণ <MathInline tex="BD" />-এর সমীকরণ: <MathInline tex="\frac{x-4}{4-2} = \frac{y-4}{4-6} \implies \mathbf{x + y - 8 = 0}" />।
        </p>
      </div>

      {/* SECTION 4 */}
      <Heading id="intercept-form">৪. অক্ষদ্বয়ের খণ্ডিতাংশ আকার (Intercept Form)</Heading>

      <p>
        একটি সরলরেখা <MathInline tex="x" />-অক্ষকে <MathInline tex="A(a, 0)" /> এবং <MathInline tex="y" />-অক্ষকে{' '}
        <MathInline tex="B(0, b)" /> বিন্দুতে ছেদ করলে (<MathInline tex="a = x" />-অক্ষের খণ্ডিতাংশ,{' '}
        <MathInline tex="b = y" />-অক্ষের খণ্ডিতাংশ), দুই-বিন্দু সূত্রে বসিয়ে পাই:
      </p>

      <MathBlock tex="\frac{x - a}{a - 0} = \frac{y - 0}{0 - b} \implies \frac{x}{a} - 1 = -\frac{y}{b} \implies \frac{x}{a} + \frac{y}{b} = 1" />

      <InterceptFormSim isDark={isDark} />

      <Callout type="tip" title="ছেদিতাংশ আকারের ৩টি তাৎক্ষণিক অনুসিদ্ধান্ত">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>অক্ষদ্বয়ের সাথে গঠিত ত্রিভুজ <MathInline tex="\triangle OAB" />-এর ক্ষেত্রফল:</strong> <MathInline tex="\Delta = \frac{1}{2}|ab|" /> বর্গএকক।</li>
          <li><strong>অক্ষদ্বয়ের মধ্যবর্তী খণ্ডিত অংশের দৈর্ঘ্য:</strong> <MathInline tex="AB = \sqrt{a^2 + b^2}" /> একক।</li>
          <li><strong>খণ্ডিত অংশের মধ্যবিন্দু:</strong> <MathInline tex="M = \left(\frac{a}{2},\ \frac{b}{2}\right)" />। (মধ্যবিন্দু <MathInline tex="(\alpha, \beta)" /> জানা থাকলে সরাসরি সমীকরণ <MathInline tex="\frac{x}{2\alpha} + \frac{y}{2\beta} = 1" />।)</li>
        </ul>
      </Callout>

      <div className="space-y-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ২ (বক্ররেখার অক্ষ-ছেদবিন্দুগামী রেখা): <MathInline tex="y = 1 + \frac{1}{x+2}" /> বক্ররেখা <MathInline tex="x" />-অক্ষকে <MathInline tex="P" /> এবং <MathInline tex="y" />-অক্ষকে <MathInline tex="Q" /> বিন্দুতে ছেদ করলে <MathInline tex="PQ" /> রেখার সমীকরণ নির্ণয় করুন।
          </h3>
          <p className="text-[var(--muted)]">
            <MathInline tex="y = 0" /> বসালে <MathInline tex="x = -3 \implies P(-3, 0)" />।{' '}
            <MathInline tex="x = 0" /> বসালে <MathInline tex="y = \frac{3}{2} \implies Q(0, \frac{3}{2})" />।
            সুতরাং <MathInline tex="\frac{x}{-3} + \frac{y}{3/2} = 1 \implies -x + 2y = 3 \implies \mathbf{x - 2y + 3 = 0}" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ৩ (খণ্ডিতাংশের পার্থক্য): একটি রেখা <MathInline tex="(a, 0)" /> ও <MathInline tex="(-2, 1)" /> বিন্দুগামী (<MathInline tex="a > 0" />) এবং খণ্ডিতাংশদ্বয়ের পার্থক্য <MathInline tex="2" />। সমীকরণ নির্ণয় করুন।
          </h3>
          <p className="text-[var(--muted)]">
            <MathInline tex="\frac{x}{a} + \frac{y}{b} = 1" /> রেখাটি <MathInline tex="(-2, 1)" /> বিন্দুগামী বলে{' '}
            <MathInline tex="-\frac{2}{a} + \frac{1}{b} = 1 \implies b = \frac{a}{a+2}" />।
            শর্তমতে <MathInline tex="a - b = 2 \implies a - \frac{a}{a+2} = 2 \implies a^2 - a - 4 = 0 \implies a = \frac{1+\sqrt{17}}{2}" /> (যেহেতু <MathInline tex="a > 0" />)।
            দুই-বিন্দু সূত্রে বসিয়ে পাই: <MathInline tex="\mathbf{2x + (5 + \sqrt{17})y - 1 - \sqrt{17} = 0}" />।
          </p>
        </div>
      </div>

      {/* SECTION 5 */}
      <Heading id="normal-form">৫. সরলরেখার লম্ব আকার (Perpendicular / Normal Form)</Heading>

      <p>
        মূলবিন্দু <MathInline tex="O(0, 0)" /> থেকে একটি সরলরেখার ওপর অঙ্কিত লম্ব <MathInline tex="ON" />-এর দৈর্ঘ্য{' '}
        <strong><MathInline tex="p" /> (সর্বদা ধনাত্মক, <MathInline tex="p > 0" />)</strong> এবং ধনাত্মক <MathInline tex="x" />-অক্ষের সাথে{' '}
        <strong>লম্ব রেখা <MathInline tex="ON" /></strong>-এর কোণ <MathInline tex="\alpha" /> হলে:
      </p>

      <NormalFormSim isDark={isDark} />

      <p>
        <strong>প্রমাণ (উপরের চিত্র দেখে):</strong> <MathInline tex="\triangle ONA" /> থেকে <MathInline tex="\cos\alpha = \frac{ON}{OA} \implies OA = p\sec\alpha" />{' '}
        এবং <MathInline tex="\triangle OBN" /> থেকে <MathInline tex="\cos(90^\circ - \alpha) = \sin\alpha = \frac{ON}{OB} \implies OB = p\csc\alpha" />।
        ছেদিতাংশ আকারে বসিয়ে পাই:
      </p>

      <MathBlock tex="\frac{x}{p\sec\alpha} + \frac{y}{p\csc\alpha} = 1 \implies x\cos\alpha + y\sin\alpha = p \quad (p > 0)" />

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5 text-sm">
        <h3 className="font-bold">
          উদাহরণ ৪: মূলবিন্দু থেকে সরলরেখার ওপর লম্বের দৈর্ঘ্য <MathInline tex="5" /> একক এবং লম্ব রেখা <MathInline tex="+x" /> অক্ষের সাথে <MathInline tex="60^\circ" /> কোণ করলে সমীকরণ নির্ণয় করুন।
        </h3>
        <p className="text-[var(--muted)]">
          <MathInline tex="p = 5, \alpha = 60^\circ" /> বসিয়ে পাই:{' '}
          <MathInline tex="x\cos 60^\circ + y\sin 60^\circ = 5 \implies \frac{x}{2} + \frac{\sqrt{3}y}{2} = 5 \implies \mathbf{x + \sqrt{3}y = 10}" />।
        </p>
      </div>

      {/* SECTION 6 */}
      <Heading id="distance-form">৬. প্রতিসম বা দূরত্ব আকার (Symmetric / Distance Form)</Heading>

      <p>
        কোনো সরলরেখা নির্দিষ্ট বিন্দু <MathInline tex="Q(x_1, y_1)" /> দিয়ে যায় এবং ধনাত্মক <MathInline tex="x" />-অক্ষের সাথে{' '}
        <MathInline tex="\theta" /> কোণ উৎপন্ন করে। রেখাটির ওপর <MathInline tex="Q" /> থেকে <MathInline tex="r" /> একক দূরত্বে{' '}
        <MathInline tex="P(x, y)" /> অবস্থিত হলে সমকোণী ত্রিভুজ <MathInline tex="\triangle PQT" /> থেকে{' '}
        <MathInline tex="x - x_1 = r\cos\theta" /> ও <MathInline tex="y - y_1 = r\sin\theta" />:
      </p>

      <MathBlock tex="\frac{x - x_1}{\cos\theta} = \frac{y - y_1}{\sin\theta} = \pm r \implies (x, y) = (x_1 \pm r\cos\theta,\ y_1 \pm r\sin\theta)" />

      <DistanceFormSim isDark={isDark} />

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5 text-sm">
        <h3 className="font-bold">
          উদাহরণ ৫: <MathInline tex="(-5, 10)" /> বিন্দুগামী একটি সরলরেখার ঢাল <MathInline tex="-\frac{3}{4}" />। রেখার ওপর <MathInline tex="(-5, 10)" /> বিন্দু হতে <MathInline tex="10" /> একক দূরে অবস্থিত বিন্দু দুইটির স্থানাঙ্ক নির্ণয় করুন।
        </h3>
        <p className="text-[var(--muted)]">
          এখানে <MathInline tex="\tan\theta = -\frac{3}{4}" />। সমকোণী ত্রিভুজে অতিভুজ <MathInline tex="\sqrt{3^2+4^2}=5" />, তাই{' '}
          <MathInline tex="(\cos\theta, \sin\theta) = \left(-\frac{4}{5}, \frac{3}{5}\right)" /> অথবা <MathInline tex="\left(\frac{4}{5}, -\frac{3}{5}\right)" />।
          <MathInline tex="r = 10" /> বসিয়ে বিন্দুদ্বয়:
        </p>
        <p className="text-[var(--muted)]">
          ১ম বিন্দু: <MathInline tex="\left(-5 + 10\left(-\frac{4}{5}\right),\ 10 + 10\left(\frac{3}{5}\right)\right) = \mathbf{(-13,\ 16)}" />।
          ২য় বিন্দু: <MathInline tex="\left(-5 + 10\left(\frac{4}{5}\right),\ 10 + 10\left(-\frac{3}{5}\right)\right) = \mathbf{(3,\ 4)}" />।
        </p>
      </div>

      {/* SECTION 7 */}
      <Heading id="summary-table">৭. এক নজরে সরলরেখার সব আদর্শ সমীকরণ</Heading>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>প্রশ্নে প্রদত্ত তথ্য</th>
              <th>আদর্শ সমীকরণ</th>
              <th>বিশেষ নোট</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>অক্ষদ্বয়ের সমান্তরাল</td>
              <td><MathInline tex="y = b" /> বা <MathInline tex="x = a" /></td>
              <td><MathInline tex="m = 0" /> বা অসংজ্ঞায়িত</td>
            </tr>
            <tr>
              <td>মূলবিন্দুগামী ও ঢাল <MathInline tex="m" /></td>
              <td><MathInline tex="y = mx" /></td>
              <td>ধ্রুবক পদ শূন্য</td>
            </tr>
            <tr>
              <td>ঢাল <MathInline tex="m" /> ও <MathInline tex="y" />-ছেদক <MathInline tex="c" /></td>
              <td><MathInline tex="y = mx + c" /></td>
              <td><MathInline tex="(0, c)" /> বিন্দুগামী</td>
            </tr>
            <tr>
              <td>বিন্দু <MathInline tex="(x_1, y_1)" /> ও ঢাল <MathInline tex="m" /></td>
              <td><MathInline tex="y - y_1 = m(x - x_1)" /></td>
              <td>বিন্দু-ঢাল আকার</td>
            </tr>
            <tr>
              <td>দুইটি বিন্দু <MathInline tex="(x_1,y_1), (x_2,y_2)" /></td>
              <td><MathInline tex="\frac{x - x_1}{x_1 - x_2} = \frac{y - y_1}{y_1 - y_2}" /></td>
              <td>ক্রম একই রাখতে হবে</td>
            </tr>
            <tr>
              <td>অক্ষদ্বয়ের খণ্ডিতাংশ <MathInline tex="a, b" /></td>
              <td><MathInline tex="\frac{x}{a} + \frac{y}{b} = 1" /></td>
              <td><MathInline tex="\triangle OAB = \frac{1}{2}|ab|" /></td>
            </tr>
            <tr>
              <td>মূলবিন্দু থেকে লম্ব <MathInline tex="p" /> ও কোণ <MathInline tex="\alpha" /></td>
              <td><MathInline tex="x\cos\alpha + y\sin\alpha = p" /></td>
              <td><MathInline tex="p > 0" /> সর্বদা ধনাত্মক</td>
            </tr>
            <tr>
              <td>বিন্দু <MathInline tex="(x_1,y_1)" />, কোণ <MathInline tex="\theta" />, দূরত্ব <MathInline tex="r" /></td>
              <td><MathInline tex="\frac{x-x_1}{\cos\theta} = \frac{y-y_1}{\sin\theta} = \pm r" /></td>
              <td><MathInline tex="(x_1 \pm r\cos\theta, y_1 \pm r\sin\theta)" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 8: QUIZ */}
      <Heading id="quiz">৮. নিজেকে যাচাই করুন (কুইজ)</Heading>
      <QuizSection questions={LECTURE_06_QUIZ} title="লেকচার ৬ কুইজ — সরলরেখার ঢাল ও আদর্শ সমীকরণসমূহ" />
    </article>
  );
}
