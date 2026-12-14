"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import {
  TrapeziumShoelaceFigs,
  AltitudeRatioMidpointFigs,
} from './animations/ProofFigures.jsx';
import TriangleAreaSim from './animations/TriangleAreaSim.jsx';
import AreaAppsSim from './animations/AreaAppsSim.jsx';
import { LECTURE_04_QUIZ } from './quizData.js';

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

export default function Lecture04({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৪</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          ত্রিভুজের ক্ষেত্রফল ও বিন্দুর সমরেখতা
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="trapezium-det">১. ট্রাপিজিয়াম প্রমাণ ও নির্ণায়ক রূপ</Heading>

      <p>
        মনে করি, <MathInline tex="\triangle ABC" />-এর শীর্ষবিন্দু তিনটি <MathInline tex="A(x_1, y_1),\ B(x_2, y_2)" /> এবং{' '}
        <MathInline tex="C(x_3, y_3)" />। তিনটি শীর্ষ থেকে <MathInline tex="x" />-অক্ষের ওপর যথাক্রমে <MathInline tex="AL, BM" /> ও{' '}
        <MathInline tex="CN" /> লম্ব আঁকলে ওপরের দুই ট্রাপিজিয়াম যোগ করে নিচের ট্রাপিজিয়াম বিয়োগ করলে <MathInline tex="\triangle ABC" /> পাওয়া যায়:
      </p>

      <TrapeziumShoelaceFigs />

      <MathBlock tex="\triangle ABC = \text{ট্রাপিজিয়াম } ABML + \text{ট্রাপিজিয়াম } ALNC - \text{ট্রাপিজিয়াম } BMNC" />
      <MathBlock tex="\triangle ABC = \frac{1}{2}\big\{\,x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\,\big\} = \frac{1}{2}\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}" />

      <Callout type="tip" title="চিহ্নের নিয়ম ও মূলবিন্দু শর্টকাট">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            শীর্ষবিন্দুগুলো <strong>ঘড়ির কাঁটার বিপরীত ক্রমে (Anti-clockwise)</strong> বসালে নির্ণায়কের মান ধনাত্মক (<MathInline tex="+" />),
            আর ঘড়ির কাঁটার দিকে বসালে ঋণাত্মক (<MathInline tex="-" />) আসে। ক্ষেত্রফল সর্বদা ধনাত্মক, তাই ঋণাত্মক এলে পরমমান নিতে হয়।
          </li>
          <li>
            <strong>মূলবিন্দু শর্টকাট:</strong> একটি শীর্ষ <MathInline tex="O(0, 0)" /> এবং অপর দুই শীর্ষ <MathInline tex="A(x_1, y_1), B(x_2, y_2)" /> হলে:{' '}
            <strong><MathInline tex="\triangle OAB = \frac{1}{2}\big|\,x_1 y_2 - x_2 y_1\,\big|" /></strong>।
          </li>
        </ul>
      </Callout>

      {/* SECTION 2 */}
      <Heading id="shoelace-polar">২. Shoelace পদ্ধতি ও পোলার স্থানাঙ্কে ক্ষেত্রফল</Heading>

      <p>
        <strong>Shoelace / Surveyor&apos;s ফর্মুলা:</strong> শীর্ষগুলো ঘড়ির কাঁটার বিপরীত ক্রমে বসিয়ে শেষে ১ম বিন্দুটি পুনরায় লিখে
        নিচে-ডানে (<MathInline tex="+" />) ও ওপরে-ডানে (<MathInline tex="-" />) ক্রস-গুণ করে ত্রিভুজ, চতুর্ভুজ বা যেকোনো বহুভুজের ক্ষেত্রফল পাওয়া যায়:
      </p>

      <MathBlock tex="\triangle ABC = \frac{1}{2}\big|\,(x_1 y_2 + x_2 y_3 + x_3 y_1) - (y_1 x_2 + y_2 x_3 + y_3 x_1)\,\big|" />

      <p>
        <strong>পোলার স্থানাঙ্কে ক্ষেত্রফল:</strong> শীর্ষ তিনটি <MathInline tex="A(r_1, \theta_1),\ B(r_2, \theta_2),\ C(r_3, \theta_3)" /> হলে{' '}
        <MathInline tex="\triangle ABC = \triangle OAC + \triangle OAB - \triangle OBC" /> থেকে পাই:
      </p>

      <MathBlock tex="\triangle ABC = \frac{1}{2}\Big|\,r_1 r_2\sin(\theta_2 - \theta_1) + r_2 r_3\sin(\theta_3 - \theta_2) + r_3 r_1\sin(\theta_1 - \theta_3)\,\Big|" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h4 className="font-bold text-[var(--fg)]">উদাহরণ ১: <MathInline tex="A(1,1),\ B(3,-5),\ C(-2,-3)" /></h4>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            <MathInline tex="\triangle = \frac{1}{2}\big|\,1(-3+5) - 1(-2-3) + 1(10+9)\,\big| = \frac{1}{2}(2+5+19) = \mathbf{13}" /> বর্গ একক।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h4 className="font-bold text-[var(--fg)]">উদাহরণ ২ (পোলার): <MathInline tex="(2,30^\circ),\ (4,90^\circ),\ (6,150^\circ)" /></h4>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            <MathInline tex="\triangle = \frac{1}{2}\big|2\cdot 4\sin 60^\circ + 4\cdot 6\sin 60^\circ + 6\cdot 2\sin(-120^\circ)\big| = \mathbf{5\sqrt{3}}" /> বর্গ একক।
          </p>
        </div>
      </div>

      <TriangleAreaSim isDark={isDark} />

      {/* SECTION 3 */}
      <Heading id="collinear-det">৩. তিনটি বিন্দু সমরেখ হওয়ার নির্ণায়ক শর্ত</Heading>

      <p>
        তিনটি বিন্দু <MathInline tex="A(x_1, y_1),\ B(x_2, y_2),\ C(x_3, y_3)" /> একই সরলরেখায় (সমরেখ) থাকলে তাদের দ্বারা
        গঠিত ত্রিভুজের ক্ষেত্রফল শূন্য হয়:
      </p>

      <MathBlock tex="\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} = 0" />

      <div className="space-y-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ৩: <MathInline tex="(x, y),\ (-6, -3)" /> ও <MathInline tex="(1, 1)" /> সমরেখ হলে <MathInline tex="4x - 7y + 3 = 0" /> প্রমাণ করুন।
          </h3>
          <p className="text-sm text-[var(--muted)]">
            নির্ণায়ক <MathInline tex="= 0 \implies x(-3 - 1) - y(-6 - 1) + 1(-6 + 3) = 0 \implies -4x + 7y - 3 = 0 \implies \mathbf{4x - 7y + 3 = 0}" />।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ৪: <MathInline tex="(t+1, 1),\ (2t+1, 3),\ (2t+2, 2t)" /> সমরেখ হলে <MathInline tex="t" />-এর মান নির্ণয় করুন।
          </h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="R'_2 = R_2 - R_1,\ R'_3 = R_3 - R_1" /> করে ক্ষেত্রফল <MathInline tex="= \frac{1}{2}(2t^2 - 3t - 2) = 0 \implies (t - 2)(2t + 1) = 0 \implies \mathbf{t = 2 \text{ অথবা } -\frac{1}{2}}" />।
          </p>
        </div>
      </div>

      {/* SECTION 4 */}
      <Heading id="altitude-ratio">৪. ত্রিভুজের উচ্চতা ও রেখার ছেদ-অনুপাত</Heading>

      <AltitudeRatioMidpointFigs />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-sm sm:text-base">শীর্ষ থেকে বিপরীত বাহুর ওপর লম্বদৈর্ঘ্য</h3>
          <MathBlock tex="h = \frac{2\,\triangle ABC}{AB}" />
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            যেমন <MathInline tex="A(-1,5), B(-4,1), C(2,1)" /> ত্রিভুজে <MathInline tex="\triangle = 12" /> ও <MathInline tex="AB = 5" /> ⇒{' '}
            <MathInline tex="h = \mathbf{\frac{24}{5}}" /> একক।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-sm sm:text-base">AB রেখা CD-কে যে অনুপাতে বিভক্ত করে</h3>
          <MathBlock tex="\frac{m_1}{m_2} = -\frac{\triangle ABC}{\triangle ABD} \quad (\text{চিহ্নযুক্ত})" />
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            যেমন <MathInline tex="A(0,-1), B(15,2), C(-1,2), D(4,-5)" />-এ <MathInline tex="\triangle ABC = +24" /> ও{' '}
            <MathInline tex="\triangle ABD = -36 \implies -\frac{24}{-36} = \mathbf{2 : 3}" /> অন্তর্বিভক্তি।
          </p>
        </div>
      </div>

      {/* SECTION 5 */}
      <Heading id="midpoint-quad">৫. মধ্যবিন্দু ত্রিভুজ (4△DEF) ও চতুর্ভুজের ক্ষেত্রফল</Heading>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>মধ্যবিন্দু ত্রিভুজ:</strong> <MathInline tex="\triangle ABC" />-এর তিন বাহুর মধ্যবিন্দু <MathInline tex="D, E, F" /> যোগ করলে
          ৪টি সর্বসম সমান ত্রিভুজ তৈরি হয়, তাই সর্বদা <strong><MathInline tex="\triangle ABC = 4 \cdot \triangle DEF" /></strong>।
        </li>
        <li>
          <strong>চতুর্ভুজের ক্ষেত্রফল:</strong> কর্ণ <MathInline tex="AC" /> টেনে <MathInline tex="\triangle ABC + \triangle ACD" /> অথবা
          সরাসরি ৪-বিন্দু Shoelace ফর্মুলা (ঘড়ির কাঁটার বিপরীতে <MathInline tex="A \to B \to C \to D \to A" />) দিয়ে বের করা যায়।
        </li>
      </ul>

      <AreaAppsSim isDark={isDark} />

      {/* SECTION 6: QUIZ */}
      <Heading id="quiz">৬. নিজেকে যাচাই করুন (কুইজ)</Heading>
      <QuizSection questions={LECTURE_04_QUIZ} title="লেকচার ৪ কুইজ — ত্রিভুজের ক্ষেত্রফল ও সমরেখতা" />
    </article>
  );
}
