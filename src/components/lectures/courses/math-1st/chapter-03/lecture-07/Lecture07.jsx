"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import { GeneralProofFig, ParaTriFig } from './animations/ProofFigures.jsx';
import ConverterSim from './animations/ConverterSim.jsx';
import ParametricLineSim from './animations/ParametricLineSim.jsx';
import TrisectionSim from './animations/TrisectionSim.jsx';
import GraphLabSim from './animations/GraphLabSim.jsx';
import { LECTURE_07_QUIZ } from './quizData.js';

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

export default function Lecture07({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৭</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          সরলরেখার সাধারণ সমীকরণ, রূপান্তর ও লেখচিত্র
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="general-equation">১. সরলরেখার সাধারণ সমীকরণ ও প্রমাণ</Heading>

      <p>
        <MathInline tex="x" /> ও <MathInline tex="y" /> চলকের যেকোনো একঘাত সমীকরণকে সাধারণভাবে লেখা হয়:
      </p>

      <MathBlock tex="ax + by + c = 0 \quad (\text{যেখানে } a \text{ ও } b \text{ একসাথে শূন্য নয়})" />

      <GeneralProofFig />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--primary)]">একঘাত সমীকরণ ⇒ সরলরেখা (প্রমাণ)</div>
          <p className="text-[var(--muted)]">
            সঞ্চারপথের ওপর যেকোনো তিনটি বিন্দু <MathInline tex="P_1(x_1, y_1), P_2(x_2, y_2), P_3(x_3, y_3)" /> নিলে{' '}
            <MathInline tex="ax_i + by_i + c = 0" />। <MathInline tex="a, b, c" /> অপসারণ করে পাই:
          </p>
          <MathBlock tex="\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} = 0" />
          <p className="text-[var(--muted)]">
            অর্থাৎ যেকোনো তিনটি বিন্দু সমরেখ—সুতরাং এটি সর্বদা একটি সরলরেখা।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold text-[var(--success)]">৩টি বিশেষ ক্ষেত্র</div>
          <ul className="list-disc pl-5 space-y-1 text-[var(--muted)]">
            <li><strong><MathInline tex="a = 0" />:</strong> <MathInline tex="y = -\frac{c}{b}" /> (<MathInline tex="x" />-অক্ষের সমান্তরাল)।</li>
            <li><strong><MathInline tex="b = 0" />:</strong> <MathInline tex="x = -\frac{c}{a}" /> (<MathInline tex="y" />-অক্ষের সমান্তরাল)।</li>
            <li><strong><MathInline tex="c = 0" />:</strong> <MathInline tex="ax + by = 0" /> (মূলবিন্দুগামী সরলরেখা)।</li>
          </ul>
          <p className="text-[var(--muted)] pt-1">
            দুইটি সমীকরণ <MathInline tex="a_1x+b_1y+c_1=0" /> ও <MathInline tex="a_2x+b_2y+c_2=0" /> একই সরলরেখা নির্দেশ করার শর্ত:{' '}
            <strong><MathInline tex="\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}" /></strong>।
          </p>
        </div>
      </div>

      {/* SECTION 2 */}
      <Heading id="form-conversion">২. সাধারণ সমীকরণ থেকে ৩টি আদর্শ আকারে রূপান্তর</Heading>

      <p>
        যেকোনো সাধারণ সমীকরণ <MathInline tex="ax + by + c = 0" /> থেকে মুহূর্তের মধ্যে ঢাল-ছেদক, ছেদিতাংশ এবং লম্ব আকারে যাওয়া যায়:
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>আদর্শ আকার</th>
              <th>রূপান্তরের ফল</th>
              <th>সরাসরি শর্টকাট</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>ঢাল-ছেদক</strong></td>
              <td><MathInline tex="y = \left(-\frac{a}{b}\right)x + \left(-\frac{c}{b}\right)" /></td>
              <td>ঢাল <MathInline tex="m = -\frac{a}{b}" />, <MathInline tex="y" />-ছেদক <MathInline tex="-\frac{c}{b}" /></td>
            </tr>
            <tr>
              <td><strong>ছেদিতাংশ</strong></td>
              <td><MathInline tex="\frac{x}{-c/a} + \frac{y}{-c/b} = 1" /></td>
              <td><MathInline tex="A = -\frac{c}{a},\ B = -\frac{c}{b},\ \Delta = \frac{c^2}{2|ab|}" /></td>
            </tr>
            <tr>
              <td><strong>লম্ব আকার</strong></td>
              <td>ডান পাশ ধনাত্মক করে <MathInline tex="\sqrt{a^2+b^2}" /> দিয়ে ভাগ</td>
              <td><MathInline tex="p = \frac{|c|}{\sqrt{a^2+b^2}} > 0" />; চিহ্ন দেখে <MathInline tex="\alpha" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <ConverterSim isDark={isDark} />

      <div className="space-y-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ১ (লম্ব আকারে রূপান্তর): <MathInline tex="3x + \sqrt{3}y + 2 = 0" /> এবং <MathInline tex="x\cos\alpha + y\sin\alpha = p" /> একই রেখা হলে <MathInline tex="\alpha" /> ও <MathInline tex="p" /> নির্ণয় করুন।
          </h3>
          <p className="text-[var(--muted)]">
            ধ্রুবক ডানে নিয়ে ধনাত্মক করি: <MathInline tex="-3x - \sqrt{3}y = 2" />।
            এখন <MathInline tex="\sqrt{(-3)^2 + (-\sqrt{3})^2} = 2\sqrt{3}" /> দিয়ে ভাগ করে পাই:{' '}
            <MathInline tex="\left(-\frac{\sqrt{3}}{2}\right)x + \left(-\frac{1}{2}\right)y = \frac{1}{\sqrt{3}}" />।
            অতএব <strong><MathInline tex="p = \frac{1}{\sqrt{3}}" /></strong>; এবং <MathInline tex="\cos\alpha, \sin\alpha" /> উভয়ই ঋণাত্মক (৩য় চতুর্ভাগ) হওয়ায়{' '}
            <strong><MathInline tex="\alpha = 180^\circ + 30^\circ = 210^\circ" /></strong>।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ২ (একই রেখার শর্ত): <MathInline tex="3x + 7y = 21" /> ও <MathInline tex="2ax - 3by + 6 = 0" /> একই রেখা নির্দেশ করলে <MathInline tex="a, b" /> কত?
          </h3>
          <p className="text-[var(--muted)]">
            <MathInline tex="3x + 7y - 21 = 0" /> ও <MathInline tex="2ax - 3by + 6 = 0" /> তুলনা করে পাই{' '}
            <MathInline tex="\frac{2a}{3} = \frac{-3b}{7} = \frac{6}{-21} = -\frac{2}{7} \implies \mathbf{a = -\frac{3}{7},\ b = \frac{2}{3}}" />।
          </p>
        </div>
      </div>

      {/* SECTION 3 */}
      <Heading id="parametric-form">৩. সরলরেখার পরামিতিক সমীকরণ</Heading>

      <p>
        সরলরেখার ওপর যেকোনো বিন্দুর স্থানাঙ্ক <MathInline tex="(x, y)" />-কে একটি মাত্র তৃতীয় চলক বা <strong>পরামিতি (<MathInline tex="t" />)</strong>-এর মাধ্যমে
        প্রকাশ করলে তাকে পরামিতিক সমীকরণ বলে। <MathInline tex="t" /> অপসারণ করলেই কার্তেসীয় সমীকরণ পাওয়া যায়।
      </p>

      <ParametricLineSim isDark={isDark} />

      <Callout type="tip" title="পরামিতিক রেখার ঢাল শর্টকাট">
        <p>
          যদি <MathInline tex="x = x_0 + pt" /> এবং <MathInline tex="y = y_0 + qt" /> হয়, তবে সরাসরি ঢাল{' '}
          <strong><MathInline tex="m = \frac{q}{p}" /></strong>। যেমন: <MathInline tex="x = t - 3,\ y = 4t + 1" /> থেকে{' '}
          <MathInline tex="t = x + 3 \implies y = 4(x+3) + 1 = 4x + 13" />, যার ঢাল <MathInline tex="m = \frac{4}{1} = 4" />।
        </p>
      </Callout>

      {/* SECTION 4 */}
      <Heading id="segment-division">৪. খণ্ডিত অংশের বিভক্তকরণ ও সমত্রিখণ্ডন</Heading>

      <p>
        একটি সরলরেখা <MathInline tex="\frac{x}{a} + \frac{y}{b} = 1" /> অক্ষদ্বয়কে <MathInline tex="A(a, 0)" /> এবং{' '}
        <MathInline tex="B(0, b)" /> বিন্দুতে ছেদ করলে, অক্ষদ্বয়ের মধ্যবর্তী খণ্ডিত অংশ <MathInline tex="AB" />-এর ওপর অন্তর্বিভক্তকরণ সূত্র প্রয়োগ করে
        খুব সহজেই গুরুত্বপূর্ণ সমস্যা সমাধান করা যায়:
      </p>

      <TrisectionSim isDark={isDark} />

      <div className="space-y-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ৩ (অনুপাতে বিভক্ত): একটি সরলরেখার অক্ষদ্বয়ের মধ্যবর্তী অংশ <MathInline tex="(6, 2)" /> বিন্দুতে <MathInline tex="2 : 3" /> অনুপাতে অন্তর্বিভক্ত হলে সমীকরণ নির্ণয় করুন।
          </h3>
          <p className="text-[var(--muted)]">
            <MathInline tex="A(a,0)" /> ও <MathInline tex="B(0,b)" />-কে <MathInline tex="2:3" /> অনুপাতে বিভক্ত করলে{' '}
            <MathInline tex="6 = \frac{2\cdot 0 + 3a}{5} \implies a = 10" /> এবং{' '}
            <MathInline tex="2 = \frac{2b + 3\cdot 0}{5} \implies b = 5" />।
            সুতরাং <MathInline tex="\frac{x}{10} + \frac{y}{5} = 1 \implies \mathbf{x + 2y - 10 = 0}" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ৪ (সমত্রিখণ্ডন): <MathInline tex="x + 3y - 12 = 0" /> রেখার অক্ষদ্বয়ের মধ্যবর্তী অংশের সমত্রিখণ্ডন বিন্দুদ্বয়ের সাথে মূলবিন্দুর সংযোজক রেখাদ্বয় নির্ণয় করুন।
          </h3>
          <p className="text-[var(--muted)]">
            <MathInline tex="\frac{x}{12} + \frac{y}{4} = 1 \implies A(12,0), B(0,4)" />।{' '}
            <MathInline tex="1:2" /> অনুপাতে <MathInline tex="P = \left(8, \frac{4}{3}\right)" /> এবং{' '}
            <MathInline tex="2:1" /> অনুপাতে <MathInline tex="Q = \left(4, \frac{8}{3}\right)" />।
            মূলবিন্দু <MathInline tex="O(0,0)" />-এর সাথে সংযোজক রেখাদ্বয়: <MathInline tex="y = \frac{4/3}{8}x \implies \mathbf{x - 6y = 0}" /> এবং{' '}
            <MathInline tex="y = \frac{8/3}{4}x \implies \mathbf{2x - 3y = 0}" />।
          </p>
        </div>
      </div>

      {/* SECTION 5 */}
      <Heading id="geometric-apps">৫. সামান্তরিক, ত্রিভুজের ক্ষেত্রফল ও বিশেষ প্রয়োগ</Heading>

      <ParaTriFig />

      <div className="space-y-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ৫ (সামান্তরিক <MathInline tex="OABC" />): <MathInline tex="OA" /> রেখা <MathInline tex="x" />-অক্ষ বরাবর, <MathInline tex="OC" /> রেখা <MathInline tex="y = 2x" /> এবং <MathInline tex="B(4, 2)" /> হলে <MathInline tex="A, C" /> ও কর্ণ <MathInline tex="AC" /> নির্ণয় করুন।
          </h3>
          <p className="text-[var(--muted)]">
            <MathInline tex="BC \parallel OA" /> এবং <MathInline tex="B(4,2)" /> দিয়ে যায় বলে <MathInline tex="BC" /> রেখা <MathInline tex="y = 2" />।{' '}
            <MathInline tex="y = 2x" />-এ <MathInline tex="y = 2" /> বসিয়ে পাই <MathInline tex="C(1, 2)" />।
            সামান্তরিকের বিপরীত বাহু <MathInline tex="OA = CB = 4 - 1 = 3 \implies A(3, 0)" />।
            <MathInline tex="A(3,0)" /> ও <MathInline tex="C(1,2)" /> বিন্দুগামী কর্ণ <MathInline tex="AC" />:{' '}
            <strong><MathInline tex="x + y - 3 = 0" /></strong>।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ৬ (রেখাত্রয়ের ত্রিভুজ): <MathInline tex="y = mx,\ y = m_1x" /> এবং <MathInline tex="y = b" /> (<MathInline tex="m_1 > m > 0" />) দ্বারা গঠিত ত্রিভুজের ক্ষেত্রফল প্রমাণ করুন।
          </h3>
          <p className="text-[var(--muted)]">
            শীর্ষত্রয় <MathInline tex="O(0,0),\ A\left(\frac{b}{m}, b\right),\ B\left(\frac{b}{m_1}, b\right)" />।
            অনুভূমিক ভূমি <MathInline tex="AB = b\left(\frac{1}{m} - \frac{1}{m_1}\right)" /> এবং উচ্চতা <MathInline tex="b" />।
            অতএব <MathInline tex="\Delta = \frac{1}{2} \cdot b\left(\frac{1}{m} - \frac{1}{m_1}\right) \cdot b = \mathbf{\frac{b^2}{2}\left(\frac{1}{m} - \frac{1}{m_1}\right)}" /> বর্গএকক।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold">
            উদাহরণ ৭ (সমরেখতা ও খণ্ডিতাংশ শর্ত):
          </h3>
          <ul className="list-disc pl-5 space-y-1 text-[var(--muted)]">
            <li><MathInline tex="(a,0), (0,b), (1,1)" /> সমরেখ হলে <MathInline tex="\frac{x}{a} + \frac{y}{b} = 1" />-এ <MathInline tex="(1,1)" /> বসিয়ে সরাসরি <strong><MathInline tex="\frac{1}{a} + \frac{1}{b} = 1" /></strong>।</li>
            <li><MathInline tex="(-2,-5)" /> বিন্দুগামী রেখায় <MathInline tex="OA + 2OB = 0 \implies a = -2b" />। বসিয়ে <MathInline tex="\frac{-2}{-2b} - \frac{5}{b} = 1 \implies b = -4, a = 8 \implies \mathbf{x - 2y = 8}" />।</li>
            <li><MathInline tex="A(h,k)" /> বিন্দু <MathInline tex="6x - y = 1" /> ও <MathInline tex="B(k,h)" /> বিন্দু <MathInline tex="2x - 5y = 5" /> রেখায় থাকলে <MathInline tex="h=1, k=5 \implies AB:\ \mathbf{x + y - 6 = 0}" />।</li>
          </ul>
        </div>
      </div>

      <Callout type="analogy" title="লম্ব আকার ও অক্ষত্রিভুজের ক্ষেত্রফল শর্টকাট">
        <p>
          <MathInline tex="x\cos\alpha + y\sin\alpha = p" /> রেখাটি অক্ষদ্বয়ের সাথে যে ত্রিভুজ তৈরি করে তার ক্ষেত্রফল{' '}
          <strong><MathInline tex="\Delta = \frac{1}{2}(p\sec\alpha)(p\csc\alpha) = \frac{p^2}{|\sin 2\alpha|}" /></strong>।
          যেমন: <MathInline tex="\Delta = 18" /> এবং <MathInline tex="\alpha = 45^\circ" /> হলে{' '}
          <MathInline tex="p^2 = 18\sin 90^\circ = 18 \implies p = 3\sqrt{2} \implies \mathbf{x + y = 6}" />।
        </p>
      </Callout>

      {/* SECTION 6 */}
      <Heading id="graph-plotting">৬. লেখচিত্রে সরলরেখা উপস্থাপন ও গ্রাফ চেনা</Heading>

      <p>
        দুই চলকের একঘাত সমীকরণ <MathInline tex="ax + by + c = 0" /> (<MathInline tex="a \neq 0, b \neq 0" />) একটি <strong>যোগাশ্রী ফাংশন (Linear Function)</strong>{' '}
        এবং এটি <strong>এক-এক (One-to-One)</strong>। সরলরেখার লেখচিত্র আঁকতে ন্যূনতম <strong>দুইটি বিন্দু</strong> প্রয়োজন।
      </p>

      <GraphLabSim isDark={isDark} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-1">
          <div className="font-bold">লেখচিত্র আঁকার ৪টি দ্রুত নিয়ম</div>
          <ul className="list-disc pl-5 space-y-1 text-[var(--muted)]">
            <li><MathInline tex="y = b" />: <MathInline tex="(0, b)" /> দিয়ে <MathInline tex="x" />-অক্ষের সমান্তরাল রেখা।</li>
            <li><MathInline tex="x = a" />: <MathInline tex="(a, 0)" /> দিয়ে <MathInline tex="y" />-অক্ষের সমান্তরাল রেখা।</li>
            <li><MathInline tex="y = mx" />: মূলবিন্দুতে <MathInline tex="\theta = \tan^{-1}(m)" /> কোণ এঁকে (যেমন <MathInline tex="y = \sqrt{3}x \implies 60^\circ" />)।</li>
            <li><MathInline tex="\frac{x}{a} + \frac{y}{b} = 1" />: <MathInline tex="(a,0)" /> ও <MathInline tex="(0,b)" /> বসিয়ে স্কেল দিয়ে যোগ করে।</li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-1">
          <div className="font-bold">গ্রাফ দেখে সমীকরণ চেনা</div>
          <ul className="list-disc pl-5 space-y-1 text-[var(--muted)]">
            <li><MathInline tex="(2, 0)" /> বিন্দুগামী <MathInline tex="y" />-অক্ষের সমান্তরাল রেখা ⇒ <strong><MathInline tex="x = 2" /></strong>।</li>
            <li>মূলবিন্দুগামী ও ঋণাত্মক <MathInline tex="x" />-অক্ষের সাথে <MathInline tex="30^\circ" /> কোণ ⇒{' '}
              <MathInline tex="\theta = 150^\circ \implies m = -\frac{1}{\sqrt{3}} \implies \mathbf{x + \sqrt{3}y = 0}" />।</li>
          </ul>
        </div>
      </div>

      {/* SECTION 7: QUIZ */}
      <Heading id="quiz">৭. নিজেকে যাচাই করুন (কুইজ)</Heading>
      <QuizSection questions={LECTURE_07_QUIZ} title="লেকচার ৭ কুইজ — সাধারণ সমীকরণ, রূপান্তর ও লেখচিত্র" />
    </article>
  );
}
