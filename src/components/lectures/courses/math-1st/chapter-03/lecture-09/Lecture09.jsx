"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import { SidesProofFig, IncenterProofFig } from './animations/ProofFigures.jsx';
import SidesSim from './animations/SidesSim.jsx';
import PointDistSim from './animations/PointDistSim.jsx';
import ParallelDistSim from './animations/ParallelDistSim.jsx';
import AngleBisectorSim from './animations/AngleBisectorSim.jsx';
import TriangleCentersSim from './animations/TriangleCentersSim.jsx';
import { LECTURE_09_QUIZ } from './quizData.js';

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
    <div className="my-4 pl-3.5 sm:pl-4 border-l-2 border-[var(--primary)]/50 space-y-2">
      <div className="text-sm sm:text-base font-bold text-[var(--primary)] pb-1 border-b border-dashed border-[var(--card-border)]">
        {title}
      </div>
      <div className="space-y-2 text-sm sm:text-[15px] leading-relaxed text-[var(--fg)]">{children}</div>
    </div>
  );
}

export default function Lecture09({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Clean Minimal Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৯</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          সরলরেখার পার্শ্ব, লম্ব দূরত্ব, কোণের সমদ্বিখণ্ডক, ত্রিভুজের ৪টি কেন্দ্র ও প্যাটার্ন এক্স-রে
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="sides-of-line">১. সরলরেখার একই পার্শ্ব ও বিপরীত পার্শ্ব (Same Side vs. Opposite Side)</Heading>

      <p>
        যেকোনো সরলরেখা <MathInline tex="ax + by + c = 0" /> সমতলকে দুইটি অর্ধতলে ভাগ করে—একটি <strong>ধনাত্মক পার্শ্ব (+)</strong> এবং অপরটি{' '}
        <strong>ঋণাত্মক পার্শ্ব (−)</strong>। দুইটি বিন্দু <MathInline tex="P(x_1, y_1)" /> এবং <MathInline tex="Q(x_2, y_2)" /> রেখাটির একই পাশে নাকি বিপরীত পাশে আছে তা ছবি না এঁকেই বিন্দু দুটি সমীকরণের বাম পাশে বসিয়ে চিহ্ন দেখে বোঝা যায়।
      </p>

      <SidesProofFig />

      <WorkedBox title="জ্যামিতিক প্রমাণ: অন্তর্বিভক্তি ও বহির্বিভক্তি ব্যবহার করে পার্শ্বের শর্ত">
        <p>
          ধরি, <MathInline tex="PQ" /> রেখাংশ <MathInline tex="ax + by + c = 0" /> সরলরেখাকে <MathInline tex="R" /> বিন্দুতে{' '}
          <MathInline tex="m_1 : m_2" /> অনুপাতে বিভক্ত করে (<MathInline tex="m_1, m_2 > 0" />)।
        </p>
        <p>
          <strong>(i) বিপরীত পার্শ্বে থাকলে (<MathInline tex="R" /> অন্তর্বিভক্তকারী):</strong>{' '}
          <MathInline tex="R\left(\frac{m_1x_2 + m_2x_1}{m_1 + m_2},\ \frac{m_1y_2 + m_2y_1}{m_1 + m_2}\right)" /> বিন্দুটি রেখার ওপর অবস্থিত হওয়ায়:
        </p>
        <MathBlock tex="a\left(\frac{m_1x_2 + m_2x_1}{m_1 + m_2}\right) + b\left(\frac{m_1y_2 + m_2y_1}{m_1 + m_2}\right) + c = 0" />
        <MathBlock tex="\implies m_1(ax_2 + by_2 + c) + m_2(ax_1 + by_1 + c) = 0 \implies \frac{ax_1 + by_1 + c}{ax_2 + by_2 + c} = -\frac{m_1}{m_2} < 0" />
        <p>ভাগফল ঋণাত্মক হওয়ায় <MathInline tex="ax_1 + by_1 + c" /> এবং <MathInline tex="ax_2 + by_2 + c" /> পরস্পর <strong>বিপরীত চিহ্নবিশিষ্ট</strong>।</p>
        <p>
          <strong>(ii) একই পার্শ্বে থাকলে (<MathInline tex="R" /> বহির্বিভক্তকারী):</strong>{' '}
          <MathInline tex="R\left(\frac{m_1x_2 - m_2x_1}{m_1 - m_2},\ \frac{m_1y_2 - m_2y_1}{m_1 - m_2}\right)" /> রেখায় বসিয়ে পাই:
        </p>
        <MathBlock tex="m_1(ax_2 + by_2 + c) - m_2(ax_1 + by_1 + c) = 0 \implies \frac{ax_1 + by_1 + c}{ax_2 + by_2 + c} = +\frac{m_1}{m_2} > 0" />
        <p>ভাগফল ধনাত্মক হওয়ায় রাশি দুইটি <strong>একই চিহ্নবিশিষ্ট</strong>।</p>
      </WorkedBox>

      <SidesSim isDark={isDark} />

      <Callout type="tip" title="মূলবিন্দুর অবস্থান ও তুলনার শর্টকাট">
        <ul className="list-disc pl-5 space-y-1">
          <li>মূলবিন্দু <MathInline tex="(0, 0)" /> বসালে মান হয় কেবল ধ্রুবক <MathInline tex="c" />। তাই <MathInline tex="c > 0" /> হলে মূলবিন্দু ধনাত্মক পার্শ্বে, আর <MathInline tex="c < 0" /> হলে ঋণাত্মক পার্শ্বে।</li>
          <li>কোনো বিন্দু <MathInline tex="(x_1, y_1)" />-এর জন্য <MathInline tex="ax_1 + by_1 + c" /> এবং <MathInline tex="c" /> <strong>একই চিহ্নবিশিষ্ট</strong> হলে বিন্দুটি মূলবিন্দুর পার্শ্বে, আর <strong>বিপরীত চিহ্নবিশিষ্ট</strong> হলে মূলবিন্দুর বিপরীত পার্শ্বে অবস্থিত।</li>
        </ul>
      </Callout>

      <WorkedBox title="বিস্তারিত উদাহরণ: পার্শ্ব ও মূলবিন্দুর অবস্থান যাচাই">
        <p>
          <strong>প্রশ্ন:</strong> <MathInline tex="(1, 6)" /> ও <MathInline tex="(2, -5)" /> বিন্দু দুটি{' '}
          <MathInline tex="2x + 5y - 11 = 0" /> রেখার একই না বিপরীত পার্শ্বে অবস্থিত? মূলবিন্দু যে পার্শ্বে, সেই পার্শ্বে কোনটি আছে?
        </p>
        <MathBlock tex="f(1, 6) = 2(1) + 5(6) - 11 = 2 + 30 - 11 = +21 \quad (+)" />
        <MathBlock tex="f(2, -5) = 2(2) + 5(-5) - 11 = 4 - 25 - 11 = -32 \quad (-)" />
        <MathBlock tex="f(0, 0) = c = -11 \quad (-)" />
        <p>
          চিহ্ন বিপরীত হওয়ায় বিন্দু দুটি <strong>বিপরীত পার্শ্বে</strong> অবস্থিত; এবং <MathInline tex="-32" /> ও <MathInline tex="-11" /> একই চিহ্নবিশিষ্ট হওয়ায়{' '}
          <strong><MathInline tex="(2, -5)" /> মূলবিন্দুর পার্শ্বে</strong> অবস্থিত।
        </p>
      </WorkedBox>

      {/* SECTION 2 */}
      <Heading id="point-to-line-distance">২. কোনো বিন্দু হতে সরলরেখার লম্ব দূরত্ব (Perpendicular Distance)</Heading>

      <p>
        কোনো বিন্দু <MathInline tex="P(x_1, y_1)" /> হতে <MathInline tex="ax + by + c = 0" /> সরলরেখার ওপর অঙ্কিত লম্বের দৈর্ঘ্যই হলো ওই বিন্দু হতে রেখাটির ন্যূনতম দূরত্ব।
      </p>

      <MathBlock tex="PD = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}} \qquad \text{এবং মূলবিন্দু }(0, 0)\text{ হতে:} \qquad d_0 = \frac{|c|}{\sqrt{a^2 + b^2}}" />

      <PointDistSim isDark={isDark} />

      <WorkedBox title="ত্রিভুজ ক্ষেত্রফল পদ্ধতিতে সম্পূর্ণ প্রমাণ (চিত্র-১ ও চিত্র-২)">
        <p>
          ধরি, <MathInline tex="ax + by + c = 0" /> (<MathInline tex="a > 0, b > 0, c < 0" />) রেখাটি অক্ষদ্বয়কে{' '}
          <MathInline tex="A\left(-\frac{c}{a}, 0\right)" /> ও <MathInline tex="B\left(0, -\frac{c}{b}\right)" /> বিন্দুতে ছেদ করে। তাহলে{' '}
          <MathInline tex="OA = -\frac{c}{a} > 0" />, <MathInline tex="OB = -\frac{c}{b} > 0" /> এবং{' '}
          <MathInline tex="AB = \sqrt{\frac{c^2}{a^2} + \frac{c^2}{b^2}} = \frac{(-c)\sqrt{a^2 + b^2}}{ab}" />।
        </p>
        <p>
          <MathInline tex="P(x_1, y_1)" /> হতে <MathInline tex="AB" />, <MathInline tex="OA" /> ও <MathInline tex="OB" />-এর ওপর লম্ব যথাক্রমে{' '}
          <MathInline tex="PD" />, <MathInline tex="PE = y_1" /> ও <MathInline tex="PF = x_1" /> আঁকি।
        </p>
        <p><strong>চিত্র-১ (<MathInline tex="P" /> ত্রিভুজ <MathInline tex="\triangle AOB" />-এর ভেতরে):</strong> <MathInline tex="\triangle AOB = \triangle AOP + \triangle BOP + \triangle APB" /></p>
        <MathBlock tex="\frac{1}{2}\cdot\frac{c^2}{ab} = \frac{1}{2}\left(-\frac{c}{a}\right)y_1 + \frac{1}{2}\left(-\frac{c}{b}\right)x_1 + \frac{1}{2}\cdot PD\cdot\frac{(-c)\sqrt{a^2 + b^2}}{ab}" />
        <p>উভয় পক্ষ থেকে <MathInline tex="\frac{1}{2}" /> বাদ দিয়ে এবং ধনাত্মক সংখ্যা <MathInline tex="\frac{-c}{ab}" /> দিয়ে ভাগ করে পাই:</p>
        <MathBlock tex="-c = by_1 + ax_1 + PD\sqrt{a^2 + b^2} \implies PD = -\frac{ax_1 + by_1 + c}{\sqrt{a^2 + b^2}}" />
        <p><strong>চিত্র-২ (<MathInline tex="P" /> ত্রিভুজ <MathInline tex="\triangle AOB" />-এর বাইরে):</strong> <MathInline tex="\triangle AOB = \triangle AOP + \triangle BOP - \triangle APB" /> থেকে পাই:</p>
        <MathBlock tex="-c = by_1 + ax_1 - PD\sqrt{a^2 + b^2} \implies PD = +\frac{ax_1 + by_1 + c}{\sqrt{a^2 + b^2}}" />
        <p>অতএব দূরত্ব সর্বদা অঋণাত্মক হওয়ায় <MathInline tex="P" /> বিন্দুর যেকোনো অবস্থানের জন্য: <MathInline tex="PD = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}" />।</p>
      </WorkedBox>

      <WorkedBox title="বিস্তারিত উদাহরণ: ত্রিকোণমিতিক লম্ব দূরত্ব সম্পর্ক প্রমাণ">
        <p>
          <strong>প্রশ্ন:</strong> মূলবিন্দু হতে <MathInline tex="x\sec\theta - y\csc\theta = k" /> এবং{' '}
          <MathInline tex="x\cos\theta - y\sin\theta = k\cos 2\theta" /> রেখাদ্বয়ের লম্ব দূরত্ব যথাক্রমে <MathInline tex="p" /> ও{' '}
          <MathInline tex="p'" /> হলে দেখাও যে, <MathInline tex="4p^2 + p'^2 = k^2" />।
        </p>
        <MathBlock tex="p = \frac{|-k|}{\sqrt{\sec^2\theta + \csc^2\theta}} = \frac{|k|}{\sqrt{\frac{1}{\cos^2\theta} + \frac{1}{\sin^2\theta}}} = \frac{|k|}{\sqrt{\frac{\sin^2\theta + \cos^2\theta}{\sin^2\theta\cos^2\theta}}} = |k\sin\theta\cos\theta|" />
        <MathBlock tex="\implies 2p = |k \cdot 2\sin\theta\cos\theta| = |k\sin 2\theta| \implies 4p^2 = k^2\sin^2 2\theta" />
        <MathBlock tex="p' = \frac{|-k\cos 2\theta|}{\sqrt{\cos^2\theta + (-\sin\theta)^2}} = |k\cos 2\theta| \implies p'^2 = k^2\cos^2 2\theta" />
        <MathBlock tex="\therefore\ 4p^2 + p'^2 = k^2(\sin^2 2\theta + \cos^2 2\theta) = k^2 \quad (\text{প্রমাণিত})" />
      </WorkedBox>

      {/* SECTION 3 */}
      <Heading id="parallel-oblique-distance">৩. সমান্তরাল রেখাদ্বয়ের দূরত্ব ও কোনো রেখার সমান্তরালে তির্যক দূরত্ব</Heading>

      <p>
        দুটি সমান্তরাল সরলরেখা <MathInline tex="ax + by + c_1 = 0" /> এবং <MathInline tex="ax + by + c_2 = 0" /> (অবশ্যই{' '}
        <MathInline tex="x" /> ও <MathInline tex="y" />-এর সহগ সমান করার পর)-এর মধ্যবর্তী লম্ব দূরত্ব:
      </p>

      <MathBlock tex="d = \frac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}" />

      <p>
        <strong>প্রমাণ:</strong> প্রথম রেখার ওপর যেকোনো বিন্দু <MathInline tex="P(x_1, y_1)" /> নিলে{' '}
        <MathInline tex="ax_1 + by_1 = -c_1" />। এখান থেকে দ্বিতীয় রেখার লম্ব দূরত্ব{' '}
        <MathInline tex="\frac{|ax_1 + by_1 + c_2|}{\sqrt{a^2 + b^2}} = \frac{|-c_1 + c_2|}{\sqrt{a^2 + b^2}} = \frac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}" />।
      </p>

      <Callout type="warning" title="সর্বাধিক কমন ভুল ও জোড়া সমান্তরাল শর্টকাট">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>সহগ সমান করা:</strong> <MathInline tex="4x - 3y + 2 = 0" /> এবং <MathInline tex="8x - 6y - 9 = 0" /> থাকলে আগে ২য়টিকে <MathInline tex="2" /> দিয়ে ভাগ করে <MathInline tex="4x - 3y - \frac{9}{2} = 0" /> বানাতে হবে!</li>
          <li><strong><MathInline tex="d" /> একক দূরবর্তী সমান্তরাল রেখাদ্বয়:</strong> <MathInline tex="ax + by + c = 0" /> হতে <MathInline tex="d" /> একক দূরে দুটি সমান্তরাল রেখা থাকে: <MathInline tex="ax + by + c \pm d\sqrt{a^2 + b^2} = 0" />।</li>
          <li><strong>তির্যক (সমান্তরাল দিকে) দূরত্ব:</strong> <MathInline tex="P(x_1, y_1)" /> বিন্দু হতে <MathInline tex="L_1" />-এর সমান্তরালে <MathInline tex="L_2" />-এর দূরত্ব চাইলে লম্ব সূত্র চলবে না—আগে <MathInline tex="P" /> দিয়ে <MathInline tex="L_1" />-এর সমান্তরাল রেখা টেনে <MathInline tex="L_2" />-এর সাথে ছেদবিন্দু <MathInline tex="Q" /> বের করে <MathInline tex="PQ" /> দূরত্ব বের করতে হবে।</li>
        </ul>
      </Callout>

      <ParallelDistSim isDark={isDark} />

      <WorkedBox title="বিস্তারিত উদাহরণ: সমান্তরাল ও তির্যক দূরত্ব">
        <p><strong>১) সমান্তরাল রেখার দূরত্ব:</strong> <MathInline tex="4x - 3y + 2 = 0" /> ও <MathInline tex="8x - 6y - 9 = 0" />। ২য়টিকে <MathInline tex="2" /> দিয়ে ভাগ করলে <MathInline tex="4x - 3y - \frac{9}{2} = 0" />।</p>
        <MathBlock tex="d = \frac{\left|2 - \left(-\frac{9}{2}\right)\right|}{\sqrt{4^2 + (-3)^2}} = \frac{\frac{13}{2}}{5} = \frac{13}{10}\ \text{একক}" />
        <p><strong>২) তির্যক দূরত্ব:</strong> <MathInline tex="P(4, 5)" /> হতে <MathInline tex="5x - y + 24 = 0" />-এর সমান্তরালে <MathInline tex="3x + 4y - 5 = 0" />-এর দূরত্ব। <MathInline tex="P" /> দিয়ে সমান্তরাল রেখা <MathInline tex="5x - y = 15 \implies y = 5x - 15" />।</p>
        <MathBlock tex="3x + 4(5x - 15) - 5 = 0 \implies 23x = 65 \implies x = \frac{65}{23},\ y = -\frac{20}{23}" />
        <MathBlock tex="PQ = \sqrt{\left(4 - \frac{65}{23}\right)^2 + \left(5 + \frac{20}{23}\right)^2} = \frac{27}{23}\sqrt{1^2 + 5^2} = \frac{27\sqrt{26}}{23}\ \text{একক}" />
      </WorkedBox>

      {/* SECTION 4 */}
      <Heading id="angle-bisectors">৪. দুটি সরলরেখার অন্তর্ভুক্ত কোণের সমদ্বিখণ্ডক (Angle Bisectors)</Heading>

      <p>
        কোনো কোণের সমদ্বিখণ্ডকের ওপরের প্রতিটি বিন্দু <MathInline tex="P(x, y)" /> থেকে কোণ সৃষ্টিকারী দুটি রেখা{' '}
        <MathInline tex="a_1x + b_1y + c_1 = 0" /> এবং <MathInline tex="a_2x + b_2y + c_2 = 0" />-এর লম্ব দূরত্ব সর্বদা সমান। অতএব:
      </p>

      <MathBlock tex="\frac{|a_1x + b_1y + c_1|}{\sqrt{a_1^2 + b_1^2}} = \frac{|a_2x + b_2y + c_2|}{\sqrt{a_2^2 + b_2^2}} \implies \frac{a_1x + b_1y + c_1}{\sqrt{a_1^2 + b_1^2}} = \pm \frac{a_2x + b_2y + c_2}{\sqrt{a_2^2 + b_2^2}}" />

      <AngleBisectorSim isDark={isDark} />

      {/* SECTION 5 */}
      <Heading id="bisector-rules">৫. সূক্ষ্মকোণ, স্থূলকোণ ও বিন্দুধারী কোণের ৭টি গোল্ডেন রুল</Heading>

      <p>
        ধরি <MathInline tex="f(x, y) = a_1x + b_1y + c_1" /> এবং <MathInline tex="g(x, y) = a_2x + b_2y + c_2" />। সমীকরণদ্বয়ের ডান পাশ <MathInline tex="0" /> করার পর নিচের ৭টি নিয়ম যেকোনো চিহ্নেই শতভাগ কাজ করে:
      </p>

      <div className="overflow-x-auto my-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2 border-[var(--card-border)] text-left text-[var(--primary)]">
              <th className="py-2 pr-3">যা নির্ণয় করতে হবে</th>
              <th className="py-2 pr-3">পরীক্ষার রাশি</th>
              <th className="py-2">সঠিক চিহ্ন / সিদ্ধান্ত</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--card-border)]">
            <tr>
              <td className="py-2 pr-3 font-medium">১) পরস্পর কোণ</td>
              <td className="py-2 pr-3"><MathInline tex="m_1 \cdot m_2" /></td>
              <td className="py-2">সমদ্বিখণ্ডকদ্বয় সর্বদা পরস্পর লম্ব (<MathInline tex="90^\circ,\ m_1m_2 = -1" />)।</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">২) প্রতিবিম্ব ধর্ম</td>
              <td className="py-2 pr-3">প্রতিটি সমদ্বিখণ্ডক</td>
              <td className="py-2">প্রত্যেক সমদ্বিখণ্ডকের সাপেক্ষে রেখাদ্বয় একে অপরের প্রতিবিম্ব।</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">৩) সূক্ষ্মকোণ বনাম স্থূলকোণ</td>
              <td className="py-2 pr-3"><MathInline tex="a_1a_2 + b_1b_2" /></td>
              <td className="py-2"><strong>সূক্ষ্মকোণ = উল্টো চিহ্ন</strong> (<MathInline tex="> 0 \Rightarrow (-)" />, <MathInline tex="< 0 \Rightarrow (+)" />); <strong>স্থূলকোণ = একই চিহ্ন</strong>।</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">৪) <MathInline tex="(\alpha, \beta)" /> বিন্দুধারী কোণ</td>
              <td className="py-2 pr-3"><MathInline tex="f(\alpha, \beta) \cdot g(\alpha, \beta)" /></td>
              <td className="py-2"><MathInline tex="> 0 \Rightarrow (+)" /> চিহ্ন; <MathInline tex="< 0 \Rightarrow (-)" /> চিহ্ন।</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">৫) মূলবিন্দুধারী কোণ</td>
              <td className="py-2 pr-3"><MathInline tex="c_1c_2" /></td>
              <td className="py-2"><MathInline tex="c_1c_2 > 0 \Rightarrow (+)" /> চিহ্ন; <MathInline tex="c_1c_2 < 0 \Rightarrow (-)" /> চিহ্ন।</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">৬) <MathInline tex="(\alpha, \beta)" /> কোন কোণে?</td>
              <td className="py-2 pr-3"><MathInline tex="f(\alpha,\beta)g(\alpha,\beta)(a_1a_2+b_1b_2)" /></td>
              <td className="py-2"><MathInline tex="> 0 \Rightarrow" /> স্থূলকোণে; <MathInline tex="< 0 \Rightarrow" /> সূক্ষ্মকোণে।</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">৭) বিপ্রতীপ কোণ যাচাই</td>
              <td className="py-2 pr-3"><MathInline tex="f(P)f(Q)" /> ও <MathInline tex="g(P)g(Q)" /></td>
              <td className="py-2">উভয় গুণফলই <MathInline tex="< 0" /> হলে <MathInline tex="P" /> ও <MathInline tex="Q" /> বিপ্রতীপ কোণে অবস্থিত।</td>
            </tr>
          </tbody>
        </table>
      </div>

      <WorkedBox title="বিস্তারিত উদাহরণ: সমদ্বিখণ্ডক, লম্ব প্রমাণ, সূক্ষ্মকোণ ও মূলবিন্দুধারী কোণ">
        <p><strong>প্রশ্ন:</strong> <MathInline tex="4x - 4y + 3 = 0" /> ও <MathInline tex="x + 7y - 2 = 0" /> রেখাদ্বয়ের সমদ্বিখণ্ডক নির্ণয় করে লম্বতা, সূক্ষ্মকোণ ও মূলবিন্দুধারী কোণ চিহ্নিত করো।</p>
        <MathBlock tex="\frac{4x - 4y + 3}{\sqrt{4^2 + (-4)^2}} = \pm\frac{x + 7y - 2}{\sqrt{1^2 + 7^2}} \implies \frac{4x - 4y + 3}{4\sqrt{2}} = \pm\frac{x + 7y - 2}{5\sqrt{2}}" />
        <MathBlock tex="\implies 5(4x - 4y + 3) = \pm 4(x + 7y - 2)" />
        <p><strong>(+) চিহ্ন:</strong> <MathInline tex="20x - 20y + 15 = 4x + 28y - 8 \implies 16x - 48y + 23 = 0" /> (ঢাল <MathInline tex="m_1 = \frac{1}{3}" />)।</p>
        <p><strong>(−) চিহ্ন:</strong> <MathInline tex="20x - 20y + 15 = -4x - 28y + 8 \implies 24x + 8y + 7 = 0" /> (ঢাল <MathInline tex="m_2 = -3" />)।</p>
        <p>
          <strong>যাচাই:</strong> <MathInline tex="m_1m_2 = -1" /> (পরস্পর লম্ব)। <MathInline tex="a_1a_2 + b_1b_2 = 4 - 28 = -24 < 0 \Rightarrow (+)" /> চিহ্নের{' '}
          <MathInline tex="16x - 48y + 23 = 0" /> সূক্ষ্মকোণের সমদ্বিখণ্ডক। এবং <MathInline tex="c_1c_2 = (3)(-2) = -6 < 0 \Rightarrow (-)" /> চিহ্নের{' '}
          <MathInline tex="24x + 8y + 7 = 0" /> মূলবিন্দুধারী কোণের সমদ্বিখণ্ডক।
        </p>
      </WorkedBox>

      {/* SECTION 6 */}
      <Heading id="triangle-centers">৬. ত্রিভুজের ৪টি কেন্দ্র (ভরকেন্দ্র, অন্তঃকেন্দ্র, পরিকেন্দ্র, লম্ববিন্দু) ও অয়লার রেখা</Heading>

      <p>
        <MathInline tex="\triangle ABC" />-এর শীর্ষবিন্দু <MathInline tex="A(x_1, y_1)" />, <MathInline tex="B(x_2, y_2)" />, <MathInline tex="C(x_3, y_3)" /> এবং বিপরীত বাহুদ্বয়{' '}
        <MathInline tex="BC = a" />, <MathInline tex="CA = b" />, <MathInline tex="AB = c" /> হলে এর অন্তঃকেন্দ্র <MathInline tex="I" />-এর সূত্র:
      </p>

      <MathBlock tex="I = \left(\frac{ax_1 + bx_2 + cx_3}{a + b + c},\ \ \frac{ay_1 + by_2 + cy_3}{a + b + c}\right)" />

      <IncenterProofFig />

      <WorkedBox title="অন্তঃকেন্দ্র সূত্রের সম্পূর্ণ জিরো-স্কিপ প্রমাণ">
        <p>
          <strong>ধাপ ১:</strong> <MathInline tex="\angle A" />-এর সমদ্বিখণ্ডক <MathInline tex="AD" /> বিপরীত বাহু <MathInline tex="BC" />-কে <MathInline tex="D" /> বিন্দুতে ছেদ করলে{' '}
          <MathInline tex="\frac{BD}{DC} = \frac{AB}{AC} = \frac{c}{b} \implies BD : DC = c : b" />।
        </p>
        <MathBlock tex="D = \left(\frac{cx_3 + bx_2}{c + b},\ \frac{cy_3 + by_2}{c + b}\right) \qquad \text{এবং যোজন করে:} \quad \frac{DC + BD}{BD} = \frac{b + c}{c} \implies BD = \frac{ac}{b + c}" />
        <p>
          <strong>ধাপ ২:</strong> <MathInline tex="\triangle ABD" />-এ <MathInline tex="BI" /> হলো <MathInline tex="\angle B" />-এর সমদ্বিখণ্ডক। তাই:
        </p>
        <MathBlock tex="\frac{AI}{ID} = \frac{AB}{BD} = \frac{c}{\frac{ac}{b + c}} = \frac{b + c}{a} \implies AI : ID = (b + c) : a" />
        <p><strong>ধাপ ৩:</strong> <MathInline tex="A" /> ও <MathInline tex="D" />-এর সংযোজক রেখাকে <MathInline tex="(b + c) : a" /> অনুপাতে অন্তর্বিভক্ত করে পাই:</p>
        <MathBlock tex="I = \left(\frac{(b+c)\frac{bx_2+cx_3}{b+c} + ax_1}{(b+c) + a},\ \frac{(b+c)\frac{by_2+cy_3}{b+c} + ay_1}{(b+c) + a}\right) = \left(\frac{ax_1 + bx_2 + cx_3}{a + b + c},\ \frac{ay_1 + by_2 + cy_3}{a + b + c}\right)" />
      </WorkedBox>

      <TriangleCentersSim isDark={isDark} />

      <div className="overflow-x-auto my-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2 border-[var(--card-border)] text-left text-[var(--primary)]">
              <th className="py-2 pr-3">কেন্দ্র</th>
              <th className="py-2 pr-3">সংজ্ঞা ও সূত্র</th>
              <th className="py-2">সমকোণী ত্রিভুজে শর্টকাট</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--card-border)]">
            <tr>
              <td className="py-2 pr-3 font-medium">ভরকেন্দ্র (<MathInline tex="G" />)</td>
              <td className="py-2 pr-3">মধ্যমাত্রয়ের ছেদবিন্দু: <MathInline tex="\left(\frac{x_1+x_2+x_3}{3},\ \frac{y_1+y_2+y_3}{3}\right)" /></td>
              <td className="py-2">একই সূত্র</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">অন্তঃকেন্দ্র (<MathInline tex="I" />)</td>
              <td className="py-2 pr-3">কোণের সমদ্বিখণ্ডকত্রয়ের ছেদবিন্দু: <MathInline tex="\left(\frac{ax_1+bx_2+cx_3}{a+b+c},\ \frac{ay_1+by_2+cy_3}{a+b+c}\right)" /></td>
              <td className="py-2">একই সূত্র</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">পরিকেন্দ্র (<MathInline tex="O" />)</td>
              <td className="py-2 pr-3">লম্ব দ্বিখণ্ডকত্রয়ের ছেদবিন্দু (<MathInline tex="OA = OB = OC" /> বা <MathInline tex="\frac{\sum x_i \sin 2A_i}{\sum \sin 2A_i}" />)</td>
              <td className="py-2"><strong>অতিভুজের মধ্যবিন্দু</strong></td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">লম্ববিন্দু (<MathInline tex="H" />)</td>
              <td className="py-2 pr-3">উচ্চতাত্রয়ের ছেদবিন্দু (<MathInline tex="m_{AH}m_{BC}=-1" /> বা <MathInline tex="\frac{\sum x_i \tan A_i}{\sum \tan A_i}" />)</td>
              <td className="py-2"><strong>সমকোণী শীর্ষবিন্দু</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="tip" title="অয়লার রেখা (Euler Line) ও ৩-কেন্দ্র সম্পর্ক">
        যেকোনো ত্রিভুজের লম্ববিন্দু (<MathInline tex="H" />), ভরকেন্দ্র (<MathInline tex="G" />) এবং পরিকেন্দ্র (<MathInline tex="O" />) সর্বদা সমরেখ এবং{' '}
        <MathInline tex="G" /> বিন্দুটি <MathInline tex="HO" /> রেখাংশকে <strong><MathInline tex="2 : 1" /> অনুপাতে</strong> অন্তর্বিভক্ত করে:{' '}
        <MathInline tex="HG : GO = 2 : 1 \iff 3G = H + 2O" />।
      </Callout>

      {/* SECTION 7 */}
      <Heading id="reflection-and-opposite">৭. সরলরেখার সাপেক্ষে বিন্দুর প্রতিবিম্বের দূরত্ব ও বিপ্রতীপ কোণ</Heading>

      <p>
        কোনো বিন্দু <MathInline tex="P(x_1, y_1)" /> হতে <MathInline tex="ax + by + c = 0" /> সরলরেখার লম্ব দূরত্ব <MathInline tex="d" /> হলে,
        রেখাটির সাপেক্ষে <MathInline tex="P" />-এর প্রতিবিম্ব <MathInline tex="P'" /> ঠিক বিপরীত পাশে সমান <MathInline tex="d" /> দূরত্বে অবস্থান করে। ফলে:
      </p>

      <MathBlock tex="PP' = 2d = \frac{2|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}" />

      {/* SECTION 8 */}
      <Heading id="pattern-xray">৮. প্যাটার্ন এক্স-রে ও একনজরের মাস্টার চিট-শিট</Heading>

      <div className="overflow-x-auto my-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b-2 border-[var(--card-border)] text-left text-[var(--primary)]">
              <th className="py-2 pr-3">প্যাটার্ন</th>
              <th className="py-2 pr-3">প্রশ্ন চেনার সিগন্যাল</th>
              <th className="py-2 pr-3">মূল কৌশল / সূত্র</th>
              <th className="py-2">কমন ফাঁদ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--card-border)]">
            <tr>
              <td className="py-2 pr-3 font-medium">প্যাটার্ন ১</td>
              <td className="py-2 pr-3">একই পার্শ্ব / বিপরীত পার্শ্ব / মূলবিন্দুর পাশে</td>
              <td className="py-2 pr-3"><MathInline tex="f(P), f(Q), c" />-এর চিহ্ন তুলনা</td>
              <td className="py-2">ডান পাশ <MathInline tex="0" /> না করে মান বসানো</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">প্যাটার্ন ২</td>
              <td className="py-2 pr-3">বিন্দু হতে লম্ব দূরত্ব / সমদূরবর্তী / গুণফল</td>
              <td className="py-2 pr-3"><MathInline tex="d = \frac{|ax_1+by_1+c|}{\sqrt{a^2+b^2}}" /></td>
              <td className="py-2">সমদূরবর্তী হলে <MathInline tex="\pm" /> দুই চিহ্ন না নেওয়া</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">প্যাটার্ন ৩</td>
              <td className="py-2 pr-3">সমান্তরাল রেখার দূরত্ব / <MathInline tex="d" /> দূরে রেখা / তির্যক দূরত্ব</td>
              <td className="py-2 pr-3"><MathInline tex="\frac{|c_1-c_2|}{\sqrt{a^2+b^2}}" />, <MathInline tex="ax+by+c \pm d\sqrt{a^2+b^2}=0" /></td>
              <td className="py-2"><MathInline tex="x, y" />-এর সহগ সমান না করা; তির্যকে লম্ব সূত্র বসানো</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">প্যাটার্ন ৪</td>
              <td className="py-2 pr-3">নির্দিষ্ট দূরত্ব + ঢাল/কোণ/বিন্দু বা অক্ষের ওপর বিন্দু</td>
              <td className="py-2 pr-3">বিন্দু-ঢাল বা <MathInline tex="(h,0)/(0,k)" /> ধরে লম্ব দূরত্ব</td>
              <td className="py-2">মডুলাস তুলে <MathInline tex="\pm" /> দিয়ে দুটি উত্তর না বের করা</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">প্যাটার্ন ৫</td>
              <td className="py-2 pr-3">কোণের সমদ্বিখণ্ডক (সূক্ষ্ম, স্থূল, বহির্দ্বিখণ্ডক, খণ্ডিতাংশ)</td>
              <td className="py-2 pr-3"><MathInline tex="\frac{L_1}{n_1} = \pm \frac{L_2}{n_2}" /> + <MathInline tex="a_1a_2+b_1b_2" /></td>
              <td className="py-2">সূক্ষ্মকোণে উল্টো চিহ্ন বদলে ফেলা</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">প্যাটার্ন ৬</td>
              <td className="py-2 pr-3">অন্তঃকেন্দ্র, পরিকেন্দ্র, লম্ববিন্দু, অজানা শীর্ষ</td>
              <td className="py-2 pr-3"><MathInline tex="I" /> সূত্র, <MathInline tex="OA=OB=OC" />, <MathInline tex="m_{AH}m_{BC}=-1" /></td>
              <td className="py-2">৩ রেখা দিলে আগে ৩টি শীর্ষবিন্দু বের না করা</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">প্যাটার্ন ৭</td>
              <td className="py-2 pr-3">প্রতিবিম্বের দূরত্ব, বিপ্রতীপ কোণ, নির্দিষ্ট বিন্দুধারী কোণ</td>
              <td className="py-2 pr-3"><MathInline tex="2d" />, <MathInline tex="f(P)f(Q)<0" />, <MathInline tex="f(\alpha,\beta)g(\alpha,\beta)" /></td>
              <td className="py-2">বিপ্রতীপ কোণে একটি মাত্র রেখা যাচাই করা</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 9 */}
      <Heading id="quiz-section">৯. অনুশীলন কুইজ (২৫টি MCQ)</Heading>
      <QuizSection questions={LECTURE_09_QUIZ} />
    </article>
  );
}
