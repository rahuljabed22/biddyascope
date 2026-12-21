"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import { IntersectionFig } from './animations/ProofFigures.jsx';
import AngleLinesSim from './animations/AngleLinesSim.jsx';
import PerpFootSim from './animations/PerpFootSim.jsx';
import DirCosSim from './animations/DirCosSim.jsx';
import PencilLinesSim from './animations/PencilLinesSim.jsx';
import ConcurrencySim from './animations/ConcurrencySim.jsx';
import { LECTURE_08_QUIZ } from './quizData.js';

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

export default function Lecture08({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৮</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          ছেদবিন্দু, অন্তর্ভুক্ত কোণ, সমান্তরাল-লম্ব শর্ত, দিক কোসাইন ও সমবিন্দুতা
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="intersection-point">১. দুইটি সরলরেখার ছেদবিন্দু (Point of Intersection)</Heading>

      <p>
        <MathInline tex="a_1x + b_1y + c_1 = 0" /> এবং <MathInline tex="a_2x + b_2y + c_2 = 0" /> সরলরেখা দুইটির একটি সাধারণ বিন্দু{' '}
        <MathInline tex="(x_1, y_1)" /> থাকলে, বজ্রগুণন প্রক্রিয়ায় সমাধান করে পাই:
      </p>

      <MathBlock tex="(x_1,\ y_1) = \left(\frac{b_1c_2 - b_2c_1}{a_1b_2 - a_2b_1},\ \ \frac{c_1a_2 - c_2a_1}{a_1b_2 - a_2b_1}\right) \quad (\text{শর্ত: } a_1b_2 - a_2b_1 \neq 0)" />

      <IntersectionFig />

      <Callout type="tip" title="বিশেষ শর্টকাট ও শর্ত">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong><MathInline tex="a_1b_2 - a_2b_1 = 0" /> হলে:</strong> রেখা দুইটি সমান্তরাল, তাই এদের কোনো ছেদবিন্দু নেই।</li>
          <li><strong>প্রতিসম ছেদিতাংশ শর্টকাট:</strong> <MathInline tex="\frac{x}{a} + \frac{y}{b} = 1" /> এবং{' '}
            <MathInline tex="\frac{x}{b} + \frac{y}{a} = 1" /> রেখাদ্বয়ের ছেদবিন্দু সর্বদা{' '}
            <strong><MathInline tex="\left(\frac{ab}{a+b},\ \frac{ab}{a+b}\right)" /></strong> (যা <MathInline tex="y = x" /> রেখার ওপর অবস্থিত)।</li>
        </ul>
      </Callout>

      {/* SECTION 2 */}
      <Heading id="angle-between-lines">২. দুইটি সরলরেখার অন্তর্ভুক্ত কোণ (Angle Between Two Lines)</Heading>

      <p>
        <MathInline tex="y = m_1x + c_1" /> এবং <MathInline tex="y = m_2x + c_2" /> সরলরেখা দুইটি ধনাত্মক{' '}
        <MathInline tex="x" />-অক্ষের সাথে <MathInline tex="\theta_1" /> ও <MathInline tex="\theta_2" /> কোণ করলে,
        বহিঃস্থ কোণ উপপাদ্য থেকে অন্তর্ভুক্ত কোণ <MathInline tex="\theta = \theta_1 - \theta_2" />।
        অতএব <MathInline tex="\tan\theta = \tan(\theta_1 - \theta_2)" /> বসিয়ে পাই:
      </p>

      <MathBlock tex="\tan\theta = \pm\frac{m_1 - m_2}{1 + m_1m_2} \quad \text{অথবা সাধারণ সহগে:} \quad \tan\theta = \pm\frac{a_2b_1 - a_1b_2}{a_1a_2 + b_1b_2}" />

      <AngleLinesSim isDark={isDark} />

      <div className="space-y-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ১: <MathInline tex="x - 5y + 3 = 0" /> এবং <MathInline tex="4x + 9y + 1 = 0" /> রেখাদ্বয়ের অন্তর্ভুক্ত কোণ নির্ণয় করুন।
          </h3>
          <p className="text-[var(--muted)]">
            <MathInline tex="m_1 = \frac{1}{5}" /> ও <MathInline tex="m_2 = -\frac{4}{9}" />।
            সুতরাং <MathInline tex="\tan\theta = \pm\frac{\frac{1}{5} + \frac{4}{9}}{1 - \frac{4}{45}} = \pm\frac{29/45}{41/45} = \pm\frac{29}{41} \implies \mathbf{\theta = \tan^{-1}\left(\pm\frac{29}{41}\right)}" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ২ (<MathInline tex="45^\circ" /> কোণে দুইটি রেখা): <MathInline tex="(-1, 2)" /> বিন্দুগামী ও <MathInline tex="3x - y + 7 = 0" /> রেখার সাথে <MathInline tex="45^\circ" /> কোণ উৎপন্নকারী রেখাদ্বয় নির্ণয় করুন।
          </h3>
          <p className="text-[var(--muted)]">
            প্রদত্ত রেখার ঢাল <MathInline tex="m_0 = 3" />। নির্ণেয় ঢাল <MathInline tex="m" /> ধরলে{' '}
            <MathInline tex="\tan 45^\circ = \pm\frac{m - 3}{1 + 3m} \implies 1 + 3m = \pm(m - 3)" />।
            <MathInline tex="(+)" /> চিহ্ন নিয়ে <MathInline tex="m = -2 \implies \mathbf{2x + y = 0}" /> এবং{' '}
            <MathInline tex="(-)" /> চিহ্ন নিয়ে <MathInline tex="m = \frac{1}{2} \implies \mathbf{x - 2y + 5 = 0}" />।
            এখানে <MathInline tex="m_1 m_2 = (-2)\cdot\frac{1}{2} = -1" />, অর্থাৎ রেখাদ্বয় পরস্পর লম্ব!
          </p>
        </div>
      </div>

      {/* SECTION 3 */}
      <Heading id="parallel-perpendicular">৩. সমান্তরাল-লম্ব শর্ত, পাদবিন্দু ও লম্ব দ্বিখণ্ডক</Heading>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>সম্পর্ক</th>
              <th>ঢাল শর্ত</th>
              <th>সহগ শর্ত</th>
              <th><MathInline tex="ax+by+c=0" /> থেকে সরাসরি সমীকরণ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>সমান্তরাল (<MathInline tex="\theta = 0^\circ" />)</strong></td>
              <td><MathInline tex="m_1 = m_2" /></td>
              <td><MathInline tex="\frac{a_1}{a_2} = \frac{b_1}{b_2}" /></td>
              <td><MathInline tex="ax + by + k = 0" /></td>
            </tr>
            <tr>
              <td><strong>লম্ব (<MathInline tex="\theta = 90^\circ" />)</strong></td>
              <td><MathInline tex="m_1 m_2 = -1" /></td>
              <td><MathInline tex="a_1a_2 + b_1b_2 = 0" /></td>
              <td><MathInline tex="bx - ay + k = 0" /> (মূলবিন্দুগামী হলে <MathInline tex="k=0" />)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <PerpFootSim isDark={isDark} />

      <div className="space-y-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ৩ (সমান্তরাল ও লম্ব রেখা):
          </h3>
          <ul className="list-disc pl-5 space-y-1 text-[var(--muted)]">
            <li><MathInline tex="(4, 5)" /> বিন্দুগামী ও <MathInline tex="3x - 7y + 2 = 0" />-এর সমান্তরাল রেখা: <MathInline tex="3x - 7y + k = 0 \implies 12 - 35 + k = 0 \implies k = 23 \implies \mathbf{3x - 7y + 23 = 0}" />।</li>
            <li><MathInline tex="(2, -3)" /> বিন্দুগামী ও <MathInline tex="2x - 3y = 7" />-এর লম্ব রেখা: <MathInline tex="3x + 2y + k = 0 \implies 6 - 6 + k = 0 \implies k = 0 \implies \mathbf{3x + 2y = 0}" />।</li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ৪ (লম্বের পাদবিন্দু): <MathInline tex="(2, -1)" /> বিন্দু হতে <MathInline tex="3x - 4y + 5 = 0" /> রেখার ওপর অঙ্কিত লম্বের পাদবিন্দু নির্ণয় করুন।
          </h3>
          <p className="text-[var(--muted)]">
            <MathInline tex="(2, -1)" /> বিন্দুগামী লম্ব রেখা: <MathInline tex="4x + 3y + k = 0 \implies 8 - 3 + k = 0 \implies 4x + 3y - 5 = 0" />।
            এখন <MathInline tex="3x - 4y + 5 = 0" /> ও <MathInline tex="4x + 3y - 5 = 0" /> বজ্রগুণনে সমাধান করে পাই:{' '}
            <MathInline tex="\frac{x}{5} = \frac{y}{35} = \frac{1}{25} \implies \mathbf{\left(\frac{1}{5},\ \frac{7}{5}\right)}" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ৫ (লম্ব দ্বিখণ্ডক): <MathInline tex="A(8, 5)" /> ও <MathInline tex="B(-4, -3)" /> বিন্দুদ্বয়ের সংযোজক রেখার লম্ব দ্বিখণ্ডক ও <MathInline tex="y" />-অক্ষের ছেদবিন্দু নির্ণয় করুন।
          </h3>
          <p className="text-[var(--muted)]">
            মধ্যবিন্দু <MathInline tex="M(2, 1)" /> এবং <MathInline tex="AB" />-এর ঢাল <MathInline tex="\frac{8}{12} = \frac{2}{3}" /> ⇒ লম্ব ঢাল <MathInline tex="-\frac{3}{2}" />।
            সুতরাং সমীকরণ <MathInline tex="y - 1 = -\frac{3}{2}(x - 2) \implies \mathbf{3x + 2y - 8 = 0}" />।{' '}
            <MathInline tex="x = 0" /> বসালে <MathInline tex="y" />-অক্ষের ছেদবিন্দু <strong><MathInline tex="(0, 4)" /></strong>।
          </p>
        </div>
      </div>

      {/* SECTION 4 */}
      <Heading id="direction-cosines">৪. সরলরেখায় দিক কোসাইন ও দিক অনুপাত</Heading>

      <p>
        কোনো সরলরেখা ধনাত্মক <MathInline tex="x" /> ও <MathInline tex="y" />-অক্ষের সাথে যথাক্রমে{' '}
        <MathInline tex="\alpha" /> ও <MathInline tex="\beta" /> কোণ উৎপন্ন করলে, <MathInline tex="l = \cos\alpha" /> ও{' '}
        <MathInline tex="m = \cos\beta" />-কে <strong>দিক কোসাইন</strong> বলে (লক্ষ্য করুন: এখানে <MathInline tex="m" /> ঢাল নয়, বরং{' '}
        <MathInline tex="\cos\beta" />)। আর <MathInline tex="\frac{l}{a} = \frac{m}{b}" /> হলে <MathInline tex="a, b" />-কে <strong>দিক অনুপাত</strong> বলে।
      </p>

      <DirCosSim isDark={isDark} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--primary)]">মৌলিক অভেদ ও রূপান্তর</div>
          <ul className="list-disc pl-5 space-y-1 text-[var(--muted)]">
            <li><MathInline tex="x = OP\cdot l,\ y = OP\cdot m \implies \mathbf{l^2 + m^2 = 1}" />।</li>
            <li>দিক অনুপাত <MathInline tex="(a, b)" /> থেকে দিক কোসাইন: <MathInline tex="l = \frac{a}{\sqrt{a^2+b^2}},\ m = \frac{b}{\sqrt{a^2+b^2}}" />।</li>
            <li><MathInline tex="Ax + By + C = 0" />-কে <MathInline tex="\frac{x}{-B} = \frac{y + C/B}{A}" /> সাজালে দিক অনুপাত <strong><MathInline tex="(-B, A)" /></strong>।</li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--success)]">দিক কোসাইন দিয়ে মধ্যবর্তী কোণ <MathInline tex="\theta" /></div>
          <ul className="list-disc pl-5 space-y-1 text-[var(--muted)]">
            <li><MathInline tex="\cos\theta = l_1l_2 + m_1m_2" /></li>
            <li><MathInline tex="\sin\theta = \pm(l_1m_2 - l_2m_1)" /></li>
            <li><MathInline tex="\tan\theta = \pm\frac{l_1m_2 - l_2m_1}{l_1l_2 + m_1m_2}" /></li>
          </ul>
        </div>
      </div>

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5 text-sm">
        <h3 className="font-bold">
          উদাহরণ ৬ (দিক কোসাইন দিয়ে কোণ): <MathInline tex="2x + 3y + 2 = 0" /> ও <MathInline tex="x + 2y - 3 = 0" /> রেখাদ্বয়ের মধ্যবর্তী কোণ নির্ণয় করুন।
        </h3>
        <p className="text-[var(--muted)]">
          ১ম রেখার দিক অনুপাত <MathInline tex="(-3, 2) \implies l_1 = \frac{-3}{\sqrt{13}},\ m_1 = \frac{2}{\sqrt{13}}" />।
          ২য় রেখার দিক অনুপাত <MathInline tex="(-2, 1) \implies l_2 = \frac{-2}{\sqrt{5}},\ m_2 = \frac{1}{\sqrt{5}}" />।
          অতএব <MathInline tex="\cos\theta = l_1l_2 + m_1m_2 = \frac{6 + 2}{\sqrt{65}} = \frac{8}{\sqrt{65}} \implies \mathbf{\theta = \cos^{-1}\left(\frac{8}{\sqrt{65}}\right)}" />।
        </p>
      </div>

      {/* SECTION 5 */}
      <Heading id="family-of-lines">৫. ছেদবিন্দুগামী সরলরেখা পরিবার (<MathInline tex="L_1 + kL_2 = 0" />)</Heading>

      <p>
        দুইটি সরলরেখা <MathInline tex="L_1 \equiv a_1x + b_1y + c_1 = 0" /> এবং{' '}
        <MathInline tex="L_2 \equiv a_2x + b_2y + c_2 = 0" />-এর ছেদবিন্দু দিয়ে গমনকারী যেকোনো সরলরেখার সমীকরণ (ছেদবিন্দু নির্ণয় না করেই!):
      </p>

      <MathBlock tex="(a_1x + b_1y + c_1) + k(a_2x + b_2y + c_2) = 0 \quad (k \neq 0)" />

      <PencilLinesSim isDark={isDark} />

      <Callout type="tip" title="বিন্দুগামী রেখার ১-লাইনের শর্টকাট">
        <p>
          <MathInline tex="L_1 = 0" /> ও <MathInline tex="L_2 = 0" />-এর ছেদবিন্দু এবং একটি নির্দিষ্ট বিন্দু{' '}
          <MathInline tex="(\alpha, \beta)" /> দিয়ে গমনকারী রেখার সরাসরি সমীকরণ:{' '}
          <strong><MathInline tex="\frac{a_1x + b_1y + c_1}{a_1\alpha + b_1\beta + c_1} = \frac{a_2x + b_2y + c_2}{a_2\alpha + b_2\beta + c_2}" /></strong>।
        </p>
      </Callout>

      <div className="space-y-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">উদাহরণ ৭ (তিনটি ক্লাসিক শর্ত):</h3>
          <ul className="list-disc pl-5 space-y-1 text-[var(--muted)]">
            <li><strong>মূলবিন্দুগামী:</strong> <MathInline tex="6x - 2y - 1 + k(3x + 5y + 2) = 0" />-এ <MathInline tex="(0,0)" /> বসিয়ে <MathInline tex="k = \frac{1}{2} \implies \mathbf{15x + y = 0}" />।</li>
            <li><strong><MathInline tex="x" />-অক্ষের সমান্তরাল:</strong> <MathInline tex="(4+k)x + (3-2k)y - 6 - 7k = 0" />-এ <MathInline tex="x" />-এর সহগ <MathInline tex="4 + k = 0 \implies k = -4 \implies \mathbf{y + 2 = 0}" />।</li>
            <li><strong>উভয় অক্ষের ধনাত্মক দিক থেকে সমান অংশ:</strong> <MathInline tex="3x+2y-6 + k(2x+3y-8)=0" />-এ <MathInline tex="x, y" />-এর সহগ সমান ধরে <MathInline tex="2k+3 = 3k+2 \implies k = 1 \implies \mathbf{5x + 5y - 14 = 0}" />।</li>
          </ul>
        </div>
      </div>

      {/* SECTION 6 */}
      <Heading id="concurrency">৬. তিনটি সরলরেখা সমবিন্দু হওয়ার শর্ত (Concurrency)</Heading>

      <p>
        তিনটি সরলরেখা <MathInline tex="a_1x + b_1y + c_1 = 0" />, <MathInline tex="a_2x + b_2y + c_2 = 0" /> এবং{' '}
        <MathInline tex="a_3x + b_3y + c_3 = 0" /> একই বিন্দু (সমবিন্দু) দিয়ে যাওয়ার প্রয়োজনীয় শর্ত হলো এদের সহগগুলোর নির্ণায়ক শূন্য হওয়া:
      </p>

      <MathBlock tex="\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0" />

      <ConcurrencySim isDark={isDark} />

      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5 text-sm">
        <h3 className="font-bold">
          উদাহরণ ৮: <MathInline tex="x - 3y + 2 = 0,\ x - 6y + 3 = 0" /> এবং <MathInline tex="x + ay = 0" /> রেখা তিনটি সমবিন্দু হলে <MathInline tex="a" />-এর মান কত?
        </h3>
        <p className="text-[var(--muted)]">
          <MathInline tex="\begin{vmatrix} 1 & -3 & 2 \\ 1 & -6 & 3 \\ 1 & a & 0 \end{vmatrix} = 0 \implies 1(0 - 3a) + 3(0 - 3) + 2(a + 6) = 0 \implies 3 - a = 0 \implies \mathbf{a = 3}" />।
          (উল্লেখ্য: দুইটি ভিন্ন সরলরেখা যোগ বা বিয়োগ করলে যে নতুন রেখা পাওয়া যায়, তা সর্বদা তাদের সাথে সমবিন্দু হয়।)
        </p>
      </div>

      {/* SECTION 7: QUIZ */}
      <Heading id="quiz">৭. নিজেকে যাচাই করুন (কুইজ)</Heading>
      <QuizSection questions={LECTURE_08_QUIZ} title="লেকচার ৮ কুইজ — ছেদবিন্দু, অন্তর্ভুক্ত কোণ, দিক কোসাইন ও সমবিন্দুতা" />
    </article>
  );
}
