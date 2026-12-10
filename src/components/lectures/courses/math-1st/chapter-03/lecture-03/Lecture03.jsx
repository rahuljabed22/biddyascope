"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import {
  InternalExternalProofFigs,
  AxesAndStairsProofFigs,
  CentroidMidpointsParaFigs,
} from './animations/ProofFigures.jsx';
import SectionFormulaSim from './animations/SectionFormulaSim.jsx';
import NDivisionAxesSim from './animations/NDivisionAxesSim.jsx';
import CentroidParaSim from './animations/CentroidParaSim.jsx';
import { LECTURE_03_QUIZ } from './quizData.js';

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

export default function Lecture03({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৩</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          রেখাংশের বিভক্তকরণ, ত্রিভুজের ভরকেন্দ্র ও চতুর্থ শীর্ষ
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="internal-external">১. অন্তর্বিভক্তি, মধ্যবিন্দু ও বহির্বিভক্তির প্রমাণ</Heading>

      <p>
        দুইটি নির্দিষ্ট বিন্দু <MathInline tex="P(x_1, y_1)" /> এবং <MathInline tex="Q(x_2, y_2)" />-এর সংযোগ রেখাংশকে
        কোনো বিন্দু <MathInline tex="R(x, y)" /> নির্দিষ্ট <MathInline tex="m_1 : m_2" /> অনুপাতে দুইভাবে বিভক্ত করতে পারে—রেখাংশের
        <strong> ভেতরে (অন্তর্বিভক্তি)</strong> অথবা রেখাংশের <strong>বাইরে বর্ধিতাংশে (বহির্বিভক্তি)</strong>।
      </p>

      <InternalExternalProofFigs />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-sm sm:text-base text-[var(--fg)]">অন্তর্বিভক্তি (PR : RQ = m₁ : m₂)</h3>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            সদৃশ সমকোণী ত্রিভুজ <MathInline tex="\triangle PRS \sim \triangle RQT" /> থেকে{' '}
            <MathInline tex="\frac{x - x_1}{x_2 - x} = \frac{m_1}{m_2}" /> ও{' '}
            <MathInline tex="\frac{y - y_1}{y_2 - y} = \frac{m_1}{m_2}" /> আরগুণন করে পাই:
          </p>
          <MathBlock tex="R = \left(\frac{m_1 x_2 + m_2 x_1}{m_1 + m_2},\ \frac{m_1 y_2 + m_2 y_1}{m_1 + m_2}\right)" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-sm sm:text-base text-[var(--fg)]">বহির্বিভক্তি (PR : QR = m₁ : m₂)</h3>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            সদৃশ সমকোণী ত্রিভুজ <MathInline tex="\triangle PRS \sim \triangle QRT" /> থেকে{' '}
            <MathInline tex="\frac{x - x_1}{x - x_2} = \frac{m_1}{m_2}" /> সমাধান করে পাই (যেখানে <MathInline tex="m_1 \neq m_2" />):
          </p>
          <MathBlock tex="R = \left(\frac{m_1 x_2 - m_2 x_1}{m_1 - m_2},\ \frac{m_1 y_2 - m_2 y_1}{m_1 - m_2}\right)" />
        </div>
      </div>

      <Callout type="tip" title="মধ্যবিন্দু ও উল্টো-গুণ (Cross-Multiply) কৌশল">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>উল্টো গুণ:</strong> প্রথম অংশ <MathInline tex="m_1" /> গুণ হয় দ্বিতীয় বিন্দু <MathInline tex="(x_2, y_2)" />-এর সাথে,
            আর দ্বিতীয় অংশ <MathInline tex="m_2" /> গুণ হয় প্রথম বিন্দু <MathInline tex="(x_1, y_1)" />-এর সাথে।
          </li>
          <li>
            <strong>মধ্যবিন্দুর সূত্র (<MathInline tex="m_1 = m_2 = 1" />):</strong>{' '}
            <MathInline tex="\text{মধ্যবিন্দু } = \left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2}\right)" />।
          </li>
          <li>
            <strong>সমান অনুপাতে বহির্বিভক্তি অসম্ভব:</strong> <MathInline tex="m_1 = m_2" /> হলে হর{' '}
            <MathInline tex="(m_1 - m_2) = 0" /> হয়ে যায়।
          </li>
        </ul>
      </Callout>

      <SectionFormulaSim isDark={isDark} />

      {/* SECTION 2 */}
      <Heading id="k-ratio-extension">২. k : 1 অনুপাত ও বর্ধিতকরণের গাণিতিক সমস্যা</Heading>

      <p>
        যখন অনুপাত অজানা থাকে, তখন দুই চলক <MathInline tex="m_1 : m_2" /> না ধরে অনুপাতটিকে <strong><MathInline tex="k : 1" /></strong>{' '}
        ধরে অন্তর্বিভক্তি সূত্র বসালে এক চলকেই উত্তর আসে:
      </p>

      <MathBlock tex="R(x, y) = \left(\frac{k x_2 + x_1}{k + 1},\ \frac{k y_2 + y_1}{k + 1}\right)" />

      <p className="text-sm text-[var(--muted)]">
        সমাধান করে <strong><MathInline tex="k > 0" /></strong> এলে <MathInline tex="k : 1" /> অনুপাতে <strong>অন্তর্বিভক্তি</strong>, আর{' '}
        <strong><MathInline tex="k < 0" /></strong> এলে <MathInline tex="|k| : 1" /> অনুপাতে <strong>বহির্বিভক্তি</strong> বোঝায়।
      </p>

      <div className="space-y-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ১ (অন্তর্বিভক্তি): <MathInline tex="(3, 5)" /> ও <MathInline tex="(-2, -1)" />-এর সংযোগ রেখাংশকে <MathInline tex="2 : 4" /> অনুপাতে অন্তর্বিভক্তকারী বিন্দু কত?
          </h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="x = \frac{2(-2) + 4(3)}{2 + 4} = \frac{8}{6} = \frac{4}{3}" /> এবং{' '}
            <MathInline tex="y = \frac{2(-1) + 4(5)}{2 + 4} = \frac{18}{6} = 3" /> ⇒ <strong><MathInline tex="\left(\frac{4}{3},\ 3\right)" /></strong>।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ২ (ঋণাত্মক <MathInline tex="k" /> যাচাই): <MathInline tex="(3, 6)" /> ও <MathInline tex="(-5, -6)" /> রেখাংশকে <MathInline tex="(-9, -12)" /> কী অনুপাতে বিভক্ত করে?
          </h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="k : 1" /> ধরে: <MathInline tex="-9 = \frac{-5k + 3}{k + 1} \implies -9k - 9 = -5k + 3 \implies -4k = 12 \implies k = -3" />।
            ঋণাত্মক মান আসায় বিন্দুটি <strong><MathInline tex="3 : 1" /> অনুপাতে বহির্বিভক্ত</strong> করে।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ৩ (বর্ধিতকরণ): <MathInline tex="A(-2, 4)" /> ও <MathInline tex="B(4, -5)" />-এর সংযোগ রেখাংশ <MathInline tex="AB" />-কে <MathInline tex="C" /> পর্যন্ত বর্ধিত করায় <MathInline tex="AB = 3BC" /> হলে <MathInline tex="C" /> কত?
          </h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="B(4, -5)" /> বিন্দুটি <MathInline tex="AC" />-কে <MathInline tex="3 : 1" /> অনুপাতে অন্তর্বিভক্ত করে। ধরি <MathInline tex="C(x, y)" />:{' '}
            <MathInline tex="4 = \frac{3x - 2}{4} \implies x = 6" /> এবং <MathInline tex="-5 = \frac{3y + 4}{4} \implies y = -8" /> ⇒ <strong><MathInline tex="C(6, -8)" /></strong>।
          </p>
        </div>
      </div>

      {/* SECTION 3 */}
      <Heading id="axes-division">৩. অক্ষদ্বয় দ্বারা রেখাংশের বিভক্তির অনুপাত</Heading>

      <p>
        <MathInline tex="x" />-অক্ষের ওপর প্রতিটি বিন্দুর কোটি <MathInline tex="y = 0" /> এবং <MathInline tex="y" />-অক্ষের ওপর প্রতিটি
        বিন্দুর ভুজ <MathInline tex="x = 0" />। এই শর্ত <MathInline tex="k : 1" /> সূত্রে বসিয়ে সরাসরি পাই:
      </p>

      <MathBlock tex="x\text{-অক্ষের বিভক্তি অনুপাত } = -\frac{y_1}{y_2} \qquad \text{এবং} \qquad y\text{-অক্ষের বিভক্তি অনুপাত } = -\frac{x_1}{x_2}" />

      <p className="text-sm text-[var(--muted)]">
        অনুপাতটির মান <strong>ধনাত্মক (<MathInline tex="+" />)</strong> হলে অক্ষটি রেখাংশকে <strong>অন্তর্বিভক্ত</strong> করে (দুই বিন্দু বিপরীত পাশে), আর{' '}
        <strong>ঋণাত্মক (<MathInline tex="-" />)</strong> হলে <strong>বহির্বিভক্ত</strong> করে (দুই বিন্দু একই পাশে)।
      </p>

      <AxesAndStairsProofFigs />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h4 className="font-bold text-[var(--fg)]">উদাহরণ ৪: <MathInline tex="(2, -4)" /> ও <MathInline tex="(-3, 6)" /></h4>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            <MathInline tex="x" />-অক্ষে <MathInline tex="-\frac{-4}{6} = \frac{2}{3}" /> এবং <MathInline tex="y" />-অক্ষে{' '}
            <MathInline tex="-\frac{2}{-3} = \frac{2}{3}" /> ⇒ উভয় অক্ষই <strong><MathInline tex="2 : 3" /> অনুপাতে অন্তর্বিভক্ত</strong> করে।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h4 className="font-bold text-[var(--fg)]">উদাহরণ ৫: <MathInline tex="(7, 7)" /> ও <MathInline tex="(-5, -10)" /></h4>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            <MathInline tex="x" />-অক্ষে <MathInline tex="-\frac{7}{-10} = \frac{7}{10}" /> (<MathInline tex="7:10" /> অন্তর্বিভক্তি)।
            বিভাজন বিন্দুর ভুজ <MathInline tex="= \frac{7(-5) + 10(7)}{17} = \mathbf{\frac{35}{17}}" />।
          </p>
        </div>
      </div>

      {/* SECTION 4 */}
      <Heading id="n-equal-parts">৪. সমান n ভাগে বিভক্তকরণ ও সমত্রিখণ্ডন</Heading>

      <p>
        <MathInline tex="A(x_1, y_1)" /> ও <MathInline tex="B(x_2, y_2)" /> রেখাংশকে <MathInline tex="(n - 1)" />টি বিন্দু দ্বারা
        সমান <MathInline tex="n" /> ভাগে ভাগ করলে প্রতিটি ভাগের নিচে সর্বসম সমকোণী ত্রিভুজ তৈরি হয়। ফলে প্রতি ধাপে ভুজের পরিবর্তন{' '}
        <MathInline tex="h = \frac{x_2 - x_1}{n}" /> এবং কোটির পরিবর্তন <MathInline tex="k = \frac{y_2 - y_1}{n}" /> সমান হয়:
      </p>

      <MathBlock tex="C_r = \left(x_1 + r\cdot\frac{x_2 - x_1}{n},\quad y_1 + r\cdot\frac{y_2 - y_1}{n}\right) \qquad [r = 1, 2, \dots, n - 1]" />

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5 my-4 text-sm">
        <h3 className="font-bold text-[var(--fg)]">
          উদাহরণ ৬ (সমত্রিখণ্ডন, <MathInline tex="n = 3" />): <MathInline tex="(7, 5)" /> ও <MathInline tex="(-2, -1)" />-এর সমত্রিখণ্ডক বিন্দু দুইটি নির্ণয় করুন।
        </h3>
        <p className="text-[var(--muted)]">
          প্রতি ধাপ: <MathInline tex="h = \frac{-2 - 7}{3} = -3" /> এবং <MathInline tex="k = \frac{-1 - 5}{3} = -2" />।
          সুতরাং ১ম বিন্দু <MathInline tex="(7 - 3, 5 - 2) = \mathbf{(4, 3)}" /> এবং ২য় বিন্দু{' '}
          <MathInline tex="(4 - 3, 3 - 2) = \mathbf{(1, 1)}" />।
        </p>
      </div>

      <NDivisionAxesSim isDark={isDark} />

      {/* SECTION 5 */}
      <Heading id="centroid-midpoints">৫. ত্রিভুজের ভরকেন্দ্র ও মধ্যবিন্দু থেকে শীর্ষ নির্ণয়</Heading>

      <p>
        ত্রিভুজের তিনটি মধ্যমা (শীর্ষ থেকে বিপরীত বাহুর মধ্যবিন্দুর সংযোগরেখা) যে বিন্দুতে ছেদ করে, তাকে <strong>ভরকেন্দ্র (<MathInline tex="G" />)</strong>{' '}
        বলে। ভরকেন্দ্র প্রতিটি মধ্যমাকে শীর্ষ থেকে <strong><MathInline tex="2 : 1" /></strong> অনুপাতে অন্তর্বিভক্ত করে।
      </p>

      <CentroidMidpointsParaFigs />

      <p>
        <MathInline tex="BC" />-এর মধ্যবিন্দু <MathInline tex="D\left(\frac{x_2 + x_3}{2},\ \frac{y_2 + y_3}{2}\right)" /> এবং{' '}
        <MathInline tex="AG : GD = 2 : 1" /> বসিয়ে পাই:
      </p>

      <MathBlock tex="\triangle ABC\text{-এর ভরকেন্দ্র } G = \left(\frac{x_1 + x_2 + x_3}{3},\ \frac{y_1 + y_2 + y_3}{3}\right)" />

      <Callout type="analogy" title="মধ্যবিন্দু P, Q, R থেকে শীর্ষ A, B, C এবং অভিন্ন ভরকেন্দ্রের ধর্ম">
        <p>
          যদি <MathInline tex="AB, BC, CA" /> বাহুর মধ্যবিন্দু যথাক্রমে <MathInline tex="P(x_1,y_1),\ Q(x_2,y_2),\ R(x_3,y_3)" /> হয়,
          তবে <MathInline tex="a_1 + a_2 + a_3 = x_1 + x_2 + x_3" /> হওয়ায়:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>শীর্ষ নির্ণয়ের শর্টকাট:</strong> যেকোনো শীর্ষ = (সংলগ্ন দুই বাহুর মধ্যবিন্দুর যোগফল) − (বিপরীত বাহুর মধ্যবিন্দু)। অর্থাৎ <MathInline tex="A = P + R - Q" />, <MathInline tex="B = P + Q - R" />, <MathInline tex="C = Q + R - P" />।</li>
          <li><strong>অভিন্ন ভরকেন্দ্র:</strong> মূল ত্রিভুজ <MathInline tex="\triangle ABC" /> এবং মধ্যবিন্দু দিয়ে গঠিত <MathInline tex="\triangle PQR" /> উভয়েরই ভরকেন্দ্র <strong>ঠিক একই বিন্দু</strong>!</li>
        </ul>
      </Callout>

      {/* SECTION 6 */}
      <Heading id="fourth-vertex">৬. সামান্তরিক, আয়ত, বর্গ ও রম্বসের চতুর্থ শীর্ষ</Heading>

      <p>
        সামান্তরিক, আয়ত, বর্গ ও রম্বস—চারটি আকৃতিরই কর্ণ দুইটি পরস্পরকে সমদ্বিখণ্ডিত করে। ফলে কর্ণ <MathInline tex="AC" />-এর মধ্যবিন্দু = কর্ণ{' '}
        <MathInline tex="BD" />-এর মধ্যবিন্দু বসিয়ে পাই:
      </p>

      <MathBlock tex="\frac{x + x_2}{2} = \frac{x_1 + x_3}{2} \implies D(x, y) = \left(x_1 + x_3 - x_2,\ y_1 + y_3 - y_2\right)" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h4 className="font-bold text-[var(--fg)]">উদাহরণ ৭ (৩য় শীর্ষ নির্ণয়)</h4>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            ত্রিভুজের দুই শীর্ষ <MathInline tex="(2, 7), (6, 1)" /> ও ভরকেন্দ্র <MathInline tex="(6, 4)" /> হলে ৩য় শীর্ষ:{' '}
            <MathInline tex="x = 3(6) - (2 + 6) = 10,\ y = 3(4) - (7 + 1) = 4" /> ⇒ <strong><MathInline tex="(10, 4)" /></strong>।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h4 className="font-bold text-[var(--fg)]">উদাহরণ ৮ (সামান্তরিকের ৪র্থ শীর্ষ)</h4>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            কর্ণের দুই প্রান্ত <MathInline tex="A(3, -4), C(-6, 5)" /> ও ৩য় শীর্ষ <MathInline tex="B(-2, -1)" /> হলে ৪র্থ শীর্ষ:{' '}
            <MathInline tex="D = (3 - 6 - (-2),\ -4 + 5 - (-1)) = \mathbf{(-1, 2)}" />।
          </p>
        </div>
      </div>

      <CentroidParaSim isDark={isDark} />

      {/* SECTION 7: QUIZ */}
      <Heading id="quiz">৭. নিজেকে যাচাই করুন (কুইজ)</Heading>
      <QuizSection questions={LECTURE_03_QUIZ} title="লেকচার ৩ কুইজ — রেখাংশের বিভক্তকরণ ও ভরকেন্দ্র" />
    </article>
  );
}
