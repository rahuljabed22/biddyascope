"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import {
  RightTriangleProofFig,
  FourQuadrantsFig,
  AxesCompassFig,
  PolarEquationShapesFig,
} from './animations/ProofFigures.jsx';
import CoordSystemSim from './animations/CoordSystemSim.jsx';
import QuadrantConversionSim from './animations/QuadrantConversionSim.jsx';
import PolarCurveSim from './animations/PolarCurveSim.jsx';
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

export default function Lecture01({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ১</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          স্থানাঙ্ক ব্যবস্থা — কার্তেসীয় ও পোলার স্থানাঙ্ক এবং রূপান্তর
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="intro">১. সমতল ও কার্তেসীয় স্থানাঙ্ক ব্যবস্থা</Heading>

      <p>
        প্রাচীন গ্রিক গণিতবিদ <strong>ইউক্লিড (Euclid)</strong> জ্যামিতিকে সুশৃঙ্খল বৈজ্ঞানিক কাঠামো দিয়েছিলেন বলে তাঁকে{' '}
        <strong>জ্যামিতির জনক</strong> বলা হয়। পরে সপ্তদশ শতকে ফরাসি গণিতবিদ <strong>রেনে দেকার্ত (René Descartes)</strong>{' '}
        জ্যামিতির সাথে বীজগণিতের সেতুবন্ধন তৈরি করে <strong>বিশ্লেষণমূলক জ্যামিতি (Analytical Geometry)</strong> প্রবর্তন করেন।
      </p>

      <Callout type="info" title="তল বনাম সমতল (Plane)">
        <p>
          কোনো বস্তুর পৃষ্ঠকে তল বলে। কোনো তলের ওপর অবস্থিত যেকোনো দুইটি বিন্দুর সংযোগ সরলরেখা যদি{' '}
          <strong>সম্পূর্ণভাবে ওই তলের ভেতরেই</strong> থাকে, তবে তাকে <strong>সমতল (Plane)</strong> বলে।
        </p>
        <p>
          <strong>সহজ উপমা:</strong> পড়ার টেবিলের মসৃণ পৃষ্ঠ একটি সমতল—ওর যেকোনো দুইটি বিন্দু স্কেল দিয়ে যোগ করলে পুরো রেখাটি
          টেবিলের গায়ে লেগে থাকে। কিন্তু ফুটবলের পৃষ্ঠ বক্রতল—কারণ দুই বিন্দুর সোজা সংযোগরেখা বলের ভেতর দিয়ে চলে যায়।
        </p>
      </Callout>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">আয়তাকার কার্তেসীয় স্থানাঙ্ক (Rectangular Cartesian Co-ordinates)</h3>

      <p>
        সমতলে পরস্পরের ওপর লম্ব (<MathInline tex="90^\circ" /> কোণে) ছেদ করা দুইটি নির্দিষ্ট সরলরেখাকে{' '}
        <strong>আয়ত অক্ষ</strong> বলে। আনুভূমিক রেখাটিকে <strong><MathInline tex="x" />-অক্ষ</strong> (<MathInline tex="XOX'" />),
        উল্লম্ব রেখাটিকে <strong><MathInline tex="y" />-অক্ষ</strong> (<MathInline tex="YOY'" />) এবং এদের ছেদবিন্দুকে{' '}
        <strong>মূলবিন্দু (Origin, <MathInline tex="O" />)</strong> বলে।
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h4 className="font-bold text-[var(--fg)] mb-1">ভুজ (Abscissa) = <MathInline tex="x" /></h4>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            কোনো বিন্দু <MathInline tex="P(a, b)" /> থেকে <strong><MathInline tex="y" />-অক্ষের</strong> ওপর লম্ব দূরত্বই
            হলো বিন্দুটির ভুজ <MathInline tex="a" />। ডানে গেলে ধনাত্মক (<MathInline tex="+" />), বামে গেলে ঋণাত্মক (<MathInline tex="-" />)।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <h4 className="font-bold text-[var(--fg)] mb-1">কোটি (Ordinate) = <MathInline tex="y" /></h4>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            কোনো বিন্দু <MathInline tex="P(a, b)" /> থেকে <strong><MathInline tex="x" />-অক্ষের</strong> ওপর লম্ব দূরত্বই
            হলো বিন্দুটির কোটি <MathInline tex="b" />। ওপরে গেলে ধনাত্মক (<MathInline tex="+" />), নিচে গেলে ঋণাত্মক (<MathInline tex="-" />)।
          </p>
        </div>
      </div>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">চারটি চতুর্ভাগ (Quadrants) ও অক্ষের ওপরের বিন্দু</h3>

      <p>
        অক্ষ দুইটি সমগ্র সমতলকে চারটি অংশে ভাগ করে, যাদের <strong>চতুর্ভাগ</strong> বলে। ঘড়ির কাঁটার বিপরীত দিকে ঘুরে এদের চিহ্ন নিচের মতো হয়:
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>চতুর্ভাগ</th>
              <th>অঞ্চল</th>
              <th>ভুজ (<MathInline tex="x" />)</th>
              <th>কোটি (<MathInline tex="y" />)</th>
              <th>চিহ্ন</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">১ম চতুর্ভাগ</td>
              <td className="font-mono">XOY</td>
              <td>ধনাত্মক (+)</td>
              <td>ধনাত্মক (+)</td>
              <td className="font-mono font-bold">(+, +)</td>
            </tr>
            <tr>
              <td className="font-semibold">২য় চতুর্ভাগ</td>
              <td className="font-mono">YOX&apos;</td>
              <td>ঋণাত্মক (−)</td>
              <td>ধনাত্মক (+)</td>
              <td className="font-mono font-bold">(−, +)</td>
            </tr>
            <tr>
              <td className="font-semibold">৩য় চতুর্ভাগ</td>
              <td className="font-mono">X&apos;OY&apos;</td>
              <td>ঋণাত্মক (−)</td>
              <td>ঋণাত্মক (−)</td>
              <td className="font-mono font-bold">(−, −)</td>
            </tr>
            <tr>
              <td className="font-semibold">৪র্থ চতুর্ভাগ</td>
              <td className="font-mono">Y&apos;OX</td>
              <td>ধনাত্মক (+)</td>
              <td>ঋণাত্মক (−)</td>
              <td className="font-mono font-bold">(+, −)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong>মূলবিন্দুর স্থানাঙ্ক</strong> সর্বদা <MathInline tex="(0, 0)" />।</li>
        <li><strong><MathInline tex="x" />-অক্ষের ওপর</strong> অবস্থিত প্রতিটি বিন্দুর <strong>কোটি শূন্য (<MathInline tex="y = 0" />)</strong>, অর্থাৎ আকার <MathInline tex="(a, 0)" />।</li>
        <li><strong><MathInline tex="y" />-অক্ষের ওপর</strong> অবস্থিত প্রতিটি বিন্দুর <strong>ভুজ শূন্য (<MathInline tex="x = 0" />)</strong>, অর্থাৎ আকার <MathInline tex="(0, b)" />।</li>
        <li>
          <strong>ক্রমজোড়ের ধারণা (<MathInline tex="(a, b) \in \mathbb{R} \times \mathbb{R}" />):</strong> এখানে{' '}
          <MathInline tex="\mathbb{R}" /> হলো সকল বাস্তব সংখ্যার সেট, <MathInline tex="\mathbb{R} \times \mathbb{R}" /> হলো
          বাস্তব সংখ্যার গুণজ সেট (পুরো কার্তেসীয় সমতল) এবং <MathInline tex="\in" /> অর্থ <em>&ldquo;এর উপাদান&rdquo;</em>।
          ক্রমজোড়ে ক্রম গুরুত্বপূর্ণ—অর্থাৎ <MathInline tex="a \neq b" /> হলে <MathInline tex="(a, b)" /> এবং{' '}
          <MathInline tex="(b, a)" /> দুইটি ভিন্ন বিন্দু।
        </li>
      </ul>

      {/* SECTION 2 */}
      <Heading id="polar-system">২. পোলার স্থানাঙ্ক ও বিপরীত বিন্দু</Heading>

      <p>
        ডানে-বামে ও ওপরে-নিচে না মেপে যদি একটি নির্দিষ্ট কেন্দ্র থেকে <strong>কোন কোণে কত দূরে</strong> বিন্দুটি আছে তা বলা হয়
        (যেমন রাডার বা বিমান দিকনির্দেশনায়), তবে সেই ব্যবস্থাকে <strong>পোলার স্থানাঙ্ক ব্যবস্থা (Polar Co-ordinates)</strong> বলে।
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>মেরুবিন্দু বা পোল (Pole, <MathInline tex="O" />):</strong> যে নির্দিষ্ট বিন্দু থেকে দূরত্ব মাপা হয়।
        </li>
        <li>
          <strong>আদি রেখা (Initial Line, <MathInline tex="OX" />):</strong> মেরুবিন্দু থেকে ডান দিকে টানা নির্দিষ্ট রশ্মি, যেখান থেকে কোণ মাপা শুরু হয়।
        </li>
        <li>
          <strong>ব্যাসার্ধ ভেক্টর (<MathInline tex="r" />):</strong> মেরুবিন্দু <MathInline tex="O" /> থেকে বিন্দু <MathInline tex="P" />-এর
          সরাসরি দূরত্ব <MathInline tex="OP = r" />। মূলবিন্দু বাদে সর্বদা <strong><MathInline tex="r > 0" /></strong> ধরা হয়।
        </li>
        <li>
          <strong>ভেক্টর কোণ (<MathInline tex="\theta" />):</strong> আদি রেখা <MathInline tex="OX" /> থেকে <MathInline tex="OP" /> রেখা
          পর্যন্ত উৎপন্ন কোণ <MathInline tex="\angle XOP = \theta" /> (গ্রিক অক্ষর <em>&ldquo;থিটা&rdquo;</em>)।
        </li>
      </ul>

      <Callout type="tip" title="কোণের চিহ্ন, অঙ্কন ক্রম ও বিপরীত বিন্দু Q(r, θ + π)">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>ধনাত্মক বনাম ঋণাত্মক কোণ:</strong> আদি রেখা <MathInline tex="OX" /> থেকে <strong>ঘড়ির কাঁটার বিপরীত দিকে</strong>{' '}
            (Anti-clockwise) ঘুরলে <MathInline tex="\theta" /> ধনাত্মক (<MathInline tex="+" />), আর <strong>ঘড়ির কাঁটার দিকে</strong>{' '}
            (Clockwise) ঘুরলে <MathInline tex="\theta" /> ঋণাত্মক (<MathInline tex="-" />) ধরা হয়।
          </li>
          <li>
            <strong>বিন্দু বসানোর ক্রম:</strong> <MathInline tex="P(r, \theta)" /> আঁকতে হলে <strong>আগে</strong> কোণ{' '}
            <MathInline tex="\theta" /> ঘুরিয়ে দিক ঠিক করতে হয়, <strong>পরে</strong> ওই রশ্মি বরাবর <MathInline tex="r" /> দৈর্ঘ্য কেটে নিতে হয়।
          </li>
          <li>
            <strong>বিপরীত বিন্দু:</strong> <MathInline tex="PO" /> রেখাংশকে মেরুবিন্দু <MathInline tex="O" /> পার করে বিপরীত দিকে সমান দৈর্ঘ্যে (
            <MathInline tex="OP = OQ = r" />) বর্ধিত করলে প্রাপ্ত বিন্দু <MathInline tex="Q" />-এর পোলার স্থানাঙ্ক হয়{' '}
            <strong><MathInline tex="Q(r, \theta + \pi)" /></strong> (এখানে <MathInline tex="\pi\text{ rad} = 180^\circ" />)।
          </li>
        </ul>
      </Callout>

      <CoordSystemSim isDark={isDark} />

      {/* SECTION 3 */}
      <Heading id="relation-proof">৩. কার্তেসীয় ও পোলার সম্পর্কের প্রমাণ</Heading>

      <p>
        মনে করি, সমতলের কোনো বিন্দু <MathInline tex="P" />-এর কার্তেসীয় স্থানাঙ্ক <MathInline tex="(x, y)" /> এবং পোলার
        স্থানাঙ্ক <MathInline tex="(r, \theta)" />। মূলবিন্দু <MathInline tex="O" /> থেকে <MathInline tex="P" /> যোগ করি
        এবং <MathInline tex="P" /> থেকে <MathInline tex="x" />-অক্ষের ওপর <MathInline tex="PA" /> লম্ব আঁকি।
      </p>

      <RightTriangleProofFig />

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">ধাপ ক: পোলার থেকে কার্তেসীয় রূপান্তর</h3>
      <p>
        উপরের সমকোণী ত্রিভুজ <MathInline tex="\triangle OAP" /> থেকে (যেখানে <MathInline tex="OA = x" />,{' '}
        <MathInline tex="PA = y" />, <MathInline tex="OP = r" /> এবং <MathInline tex="\angle POA = \theta" />):
      </p>

      <MathBlock tex="\cos\theta = \frac{OA}{OP} = \frac{x}{r} \implies x = r\cos\theta \qquad \cdots (i)" />
      <MathBlock tex="\sin\theta = \frac{PA}{OP} = \frac{y}{r} \implies y = r\sin\theta \qquad \cdots (ii)" />

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">ধাপ খ: কার্তেসীয় থেকে পোলার রূপান্তর</h3>
      <p>
        সমীকরণ <MathInline tex="(i)" /> ও <MathInline tex="(ii)" /> বর্গ করে যোগ করে পাই (যেহেতু{' '}
        <MathInline tex="\cos^2\theta + \sin^2\theta = 1" /> এবং সর্বদা <MathInline tex="r > 0" />):
      </p>

      <MathBlock tex="x^2 + y^2 = r^2(\cos^2\theta + \sin^2\theta) = r^2 \implies r = \sqrt{x^2 + y^2} \qquad \cdots (iii)" />

      <p>
        আবার, সমীকরণ <MathInline tex="(ii)" />-কে <MathInline tex="(i)" /> দ্বারা ভাগ করে পাই (<MathInline tex="x \neq 0" />):
      </p>

      <MathBlock tex="\frac{r\sin\theta}{r\cos\theta} = \frac{y}{x} \implies \tan\theta = \frac{y}{x} \implies \theta = \tan^{-1}\!\left(\frac{y}{x}\right) \qquad \cdots (iv)" />

      <p className="text-sm text-[var(--muted)]">
        এখানে <MathInline tex="\tan^{-1}" /> (ট্যান ইনভার্স) অর্থ হলো—<em>কোন কোণের ট্যানজেন্ট নিলে ভেতরের মানটি পাওয়া যাবে</em>।
      </p>

      {/* SECTION 4 */}
      <Heading id="quadrant-angle">৪. চারটি চতুর্ভাগে কোণ নির্ণয়ের নিয়ম</Heading>

      <Callout type="warning" title="সরাসরি tan⁻¹(y/x) বসালে কেন ভুল হয়?">
        <p>
          ১ম চতুর্ভাগের বিন্দু <MathInline tex="(2, 2)" /> এবং ৩য় চতুর্ভাগের বিন্দু <MathInline tex="(-2, -2)" /> সম্পূর্ণ
          বিপরীত দিকে থাকলেও উভয়ের ক্ষেত্রেই <MathInline tex="\frac{y}{x} = 1" />! তাই সরাসরি{' '}
          <MathInline tex="\tan^{-1}(1)" /> নিলে দুটোরই কোণ <MathInline tex="45^\circ" /> চলে আসে, যা ৩য় চতুর্ভাগের জন্য ভুল।
        </p>
        <p>
          <strong>সঠিক ২-ধাপ পদ্ধতি:</strong> প্রথমে চিহ্ন বাদ দিয়ে পরমমান (<MathInline tex="|\cdot|" />) নিয়ে সূক্ষ্মকোণ{' '}
          <strong><MathInline tex="\alpha = \tan^{-1}\left|\frac{y}{x}\right|" /></strong> বের করুন, তারপর নিচের চিত্র ও
          সারণি অনুযায়ী চতুর্ভাগ দেখে আসল কোণ <MathInline tex="\theta" /> নির্ণয় করুন।
        </p>
      </Callout>

      <FourQuadrantsFig />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>চতুর্ভাগ</th>
              <th>বিন্দুর চিহ্ন</th>
              <th>ধনাত্মক কোণ (<MathInline tex="0 \le \theta \le 2\pi" />)</th>
              <th>মুখ্য কোণ (<MathInline tex="-\pi < \theta \le \pi" />)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">১ম চতুর্ভাগ</td>
              <td className="font-mono">(+, +)</td>
              <td><MathInline tex="\theta = \alpha" /></td>
              <td><MathInline tex="\theta = \alpha" /></td>
            </tr>
            <tr>
              <td className="font-semibold">২য় চতুর্ভাগ</td>
              <td className="font-mono">(−, +)</td>
              <td><MathInline tex="\theta = \pi - \alpha" /></td>
              <td><MathInline tex="\theta = \pi - \alpha" /></td>
            </tr>
            <tr>
              <td className="font-semibold">৩য় চতুর্ভাগ</td>
              <td className="font-mono">(−, −)</td>
              <td><MathInline tex="\theta = \pi + \alpha" /></td>
              <td><MathInline tex="\theta = -\pi + \alpha" /></td>
            </tr>
            <tr>
              <td className="font-semibold">৪র্থ চতুর্ভাগ</td>
              <td className="font-mono">(+, −)</td>
              <td><MathInline tex="\theta = 2\pi - \alpha" /></td>
              <td><MathInline tex="\theta = -\alpha" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">বিশেষ ব্যতিক্রম: বিন্দু সরাসরি অক্ষের ওপর থাকলে</h3>
      <p>
        বিন্দুটি <MathInline tex="y" />-অক্ষের ওপর থাকলে <MathInline tex="x = 0" /> হওয়ায় <MathInline tex="\frac{y}{x}" />{' '}
        অসংজ্ঞায়িত হয়। তাই অক্ষের ওপরের যেকোনো বিন্দুর (<MathInline tex="a > 0" />) কোণ সরাসরি নিচের চিত্র দেখে নির্ণয় করুন:
      </p>

      <AxesCompassFig />

      <MathBlock tex="\tan^{-1}(0) = 0, \quad \tan^{-1}\!\left(\frac{1}{\sqrt{3}}\right) = \frac{\pi}{6}, \quad \tan^{-1}(1) = \frac{\pi}{4}, \quad \tan^{-1}(\sqrt{3}) = \frac{\pi}{3}" />

      <QuadrantConversionSim isDark={isDark} />

      {/* SECTION 5 */}
      <Heading id="point-examples">৫. বিন্দু রূপান্তরের গাণিতিক উদাহরণ</Heading>

      <div className="space-y-3">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-sm sm:text-base text-[var(--fg)]">
            উদাহরণ ১ (৩য় চতুর্ভাগ): <MathInline tex="(-2, -2)" /> বিন্দুটির পোলার স্থানাঙ্ক নির্ণয় করুন।
          </h3>
          <p className="text-sm text-[var(--muted)]">
            এখানে <MathInline tex="x = -2,\ y = -2" /> (৩য় চতুর্ভাগ)। ব্যাসার্ধ{' '}
            <MathInline tex="r = \sqrt{(-2)^2 + (-2)^2} = \sqrt{8} = 2\sqrt{2}" /> এবং সূক্ষ্মকোণ{' '}
            <MathInline tex="\alpha = \tan^{-1}\left|\frac{-2}{-2}\right| = \tan^{-1}(1) = \frac{\pi}{4}" />।
          </p>
          <p className="text-sm text-[var(--fg)] font-medium">
            অতএব, <MathInline tex="\theta = \pi + \frac{\pi}{4} = \frac{5\pi}{4}" /> অথবা{' '}
            <MathInline tex="\theta = -\pi + \frac{\pi}{4} = -\frac{3\pi}{4}" />। নির্ণেয় স্থানাঙ্ক:{' '}
            <strong><MathInline tex="\left(2\sqrt{2},\ \frac{5\pi}{4}\right)" /></strong> অথবা{' '}
            <strong><MathInline tex="\left(2\sqrt{2},\ -\frac{3\pi}{4}\right)" /></strong>।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-sm sm:text-base text-[var(--fg)]">
            উদাহরণ ২ (২য় চতুর্ভাগ): <MathInline tex="(-1, \sqrt{3})" /> বিন্দুটির পোলার স্থানাঙ্ক নির্ণয় করুন।
          </h3>
          <p className="text-sm text-[var(--muted)]">
            এখানে <MathInline tex="x = -1 < 0,\ y = \sqrt{3} > 0" /> (২য় চতুর্ভাগ)।{' '}
            <MathInline tex="r = \sqrt{(-1)^2 + (\sqrt{3})^2} = \sqrt{4} = 2" /> এবং{' '}
            <MathInline tex="\alpha = \tan^{-1}\left|\frac{\sqrt{3}}{-1}\right| = \frac{\pi}{3}" />।
          </p>
          <p className="text-sm text-[var(--fg)] font-medium">
            ২য় চতুর্ভাগের নিয়ম অনুযায়ী <MathInline tex="\theta = \pi - \frac{\pi}{3} = \frac{2\pi}{3}" />। নির্ণেয় স্থানাঙ্ক:{' '}
            <strong><MathInline tex="\left(2,\ \frac{2\pi}{3}\right)" /></strong>।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-sm sm:text-base text-[var(--fg)]">
            উদাহরণ ৩ (৪র্থ চতুর্ভাগ): <MathInline tex="\left(\frac{5\sqrt{2}}{2},\ -\frac{5\sqrt{2}}{2}\right)" />-এর পোলার স্থানাঙ্ক নির্ণয় করুন।
          </h3>
          <p className="text-sm text-[var(--muted)]">
            এখানে <MathInline tex="x > 0,\ y < 0" /> (৪র্থ চতুর্ভাগ)।{' '}
            <MathInline tex="r = \sqrt{\frac{50}{4} + \frac{50}{4}} = \sqrt{25} = 5" /> এবং{' '}
            <MathInline tex="\alpha = \tan^{-1}(1) = \frac{\pi}{4}" />।
          </p>
          <p className="text-sm text-[var(--fg)] font-medium">
            নির্ণেয় স্থানাঙ্ক: <strong><MathInline tex="\left(5,\ -\frac{\pi}{4}\right)" /></strong> অথবা{' '}
            <strong><MathInline tex="\left(5,\ \frac{7\pi}{4}\right)" /></strong>।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-sm sm:text-base text-[var(--fg)]">
            উদাহরণ ৪ (পোলার → কার্তেসীয়): <MathInline tex="\left(2, -\frac{\pi}{6}\right)" /> এবং{' '}
            <MathInline tex="\left(4, \frac{11\pi}{6}\right)" />-এর কার্তেসীয় স্থানাঙ্ক নির্ণয় করুন।
          </h3>
          <p className="text-sm text-[var(--muted)]">
            <strong>(ক)</strong> <MathInline tex="\cos(-\theta) = \cos\theta" /> ও <MathInline tex="\sin(-\theta) = -\sin\theta" /> ব্যবহার করে:{' '}
            <MathInline tex="x = 2\cos\!\left(-\frac{\pi}{6}\right) = \sqrt{3}" /> এবং{' '}
            <MathInline tex="y = 2\sin\!\left(-\frac{\pi}{6}\right) = -1" /> ⇒ <strong><MathInline tex="(\sqrt{3}, -1)" /></strong>।
          </p>
          <p className="text-sm text-[var(--muted)]">
            <strong>(খ)</strong> <MathInline tex="\frac{11\pi}{6} = 2\pi - \frac{\pi}{6}" /> (৪র্থ চতুর্ভাগ):{' '}
            <MathInline tex="x = 4\cos\frac{\pi}{6} = 2\sqrt{3}" /> এবং{' '}
            <MathInline tex="y = -4\sin\frac{\pi}{6} = -2" /> ⇒ <strong><MathInline tex="(2\sqrt{3}, -2)" /></strong>।
          </p>
        </div>
      </div>

      {/* SECTION 6 */}
      <Heading id="cart-to-polar-eq">৬. কার্তেসীয় থেকে পোলার সমীকরণ রূপান্তর</Heading>

      <p>
        কার্তেসীয় সমীকরণকে পোলার আকারে নিতে হলে যেখানে <MathInline tex="x" /> আছে সেখানে <MathInline tex="r\cos\theta" />,
        যেখানে <MathInline tex="y" /> আছে সেখানে <MathInline tex="r\sin\theta" />, এবং একসাথে <MathInline tex="x^2 + y^2" />{' '}
        থাকলে সরাসরি <MathInline tex="r^2" /> বসিয়ে সরল করতে হয়।
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>জ্যামিতিক আকার</th>
              <th>কার্তেসীয় সমীকরণ</th>
              <th>ধাপ ও পোলার সমীকরণ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">মূলবিন্দুকেন্দ্রিক বৃত্ত</td>
              <td><MathInline tex="x^2 + y^2 = a^2" /></td>
              <td><MathInline tex="r^2 = a^2 \implies \mathbf{r = a}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">সরলরেখা</td>
              <td><MathInline tex="y = mx + c" /></td>
              <td><MathInline tex="r(\sin\theta - m\cos\theta) = c \implies \mathbf{r(\tan\theta - m) = c\sec\theta}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">আয়তাকার অধিবৃত্ত</td>
              <td><MathInline tex="xy = c^2" /></td>
              <td><MathInline tex="r^2(2\sin\theta\cos\theta) = 2c^2 \implies \mathbf{r^2\sin 2\theta = 2c^2}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">উপবৃত্ত</td>
              <td><MathInline tex="\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1" /></td>
              <td><MathInline tex="\mathbf{r^2(b^2\cos^2\theta + a^2\sin^2\theta) = a^2b^2}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">মূলবিন্দুগামী বৃত্ত</td>
              <td><MathInline tex="x^2 + y^2 - 3y = 0" /></td>
              <td><MathInline tex="r^2 - 3r\sin\theta = 0 \implies \mathbf{r = 3\sin\theta}" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 7 */}
      <Heading id="polar-to-cart-eq">৭. পোলার থেকে কার্তেসীয় সমীকরণ রূপান্তর</Heading>

      <p>
        পোলার সমীকরণকে কার্তেসীয়ে রূপান্তরের মূল লক্ষ্য হলো সমীকরণের ভেতর থেকে <MathInline tex="r" /> ও{' '}
        <MathInline tex="\theta" /> অপসারণ করে <MathInline tex="r\cos\theta = x" />, <MathInline tex="r\sin\theta = y" /> এবং{' '}
        <MathInline tex="r^2 = x^2 + y^2" /> তৈরি করা।
      </p>

      <PolarEquationShapesFig />

      <div className="space-y-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            কৌশল ১ (বিয়োগ কোণ ভাঙানো): <MathInline tex="r\cos(\theta - \alpha) = k" />
          </h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="\cos(\theta - \alpha) = \cos\theta\cos\alpha + \sin\theta\sin\alpha" /> বসিয়ে পাই:
          </p>
          <MathBlock tex="(r\cos\theta)\cos\alpha + (r\sin\theta)\sin\alpha = k \implies x\cos\alpha + y\sin\alpha = k" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            কৌশল ২ (উভয় পাশে <MathInline tex="r" /> গুণ করে বৃত্ত তৈরি): <MathInline tex="r = 2a\cos\theta" />
          </h3>
          <p className="text-sm text-[var(--muted)]">
            উভয় পাশে <MathInline tex="r" /> গুণ করলে <MathInline tex="r^2 = 2a(r\cos\theta)" /> পাওয়া যায়:
          </p>
          <MathBlock tex="x^2 + y^2 = 2ax \implies x^2 + y^2 - 2ax = 0" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            কৌশল ৩ (দ্বিগুণ কোণ সূত্র): <MathInline tex="r^2\cos 2\theta = 0" /> এবং <MathInline tex="r = b\sin 2\theta" />
          </h3>
          <p className="text-sm text-[var(--muted)]">
            <strong>(ক)</strong> <MathInline tex="\cos 2\theta = \cos^2\theta - \sin^2\theta" /> বসিয়ে পাই:{' '}
            <MathInline tex="r^2(\cos^2\theta - \sin^2\theta) = 0 \implies \mathbf{x^2 - y^2 = 0}" /> (মূলবিন্দুগামী দুইটি লম্ব সরলরেখা)।
          </p>
          <p className="text-sm text-[var(--muted)]">
            <strong>(খ)</strong> <MathInline tex="\sin 2\theta = 2\sin\theta\cos\theta" /> বসিয়ে উভয় পাশে{' '}
            <MathInline tex="r^2" /> গুণ করলে <MathInline tex="r^3 = 2b(r\sin\theta)(r\cos\theta)" /> ⇒{' '}
            <strong><MathInline tex="(x^2 + y^2)^{\frac{3}{2}} = 2bxy" /></strong>।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            কৌশল ৪ (<MathInline tex="r" /> একা রেখে বর্গ করে বর্গমূল অপসারণ): <MathInline tex="r(1 + \cos\theta) = 2" />
          </h3>
          <MathBlock tex="r + r\cos\theta = 2 \implies r = 2 - x \implies r^2 = (2 - x)^2 \implies x^2 + y^2 = 4 - 4x + x^2 \implies y^2 = -4(x - 1)" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            কৌশল ৫ (অর্ধ-কোণ সূত্র): <MathInline tex="2r\sin^2\!\left(\frac{\theta}{2}\right) = 1" />
          </h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="2\sin^2\!\left(\frac{\theta}{2}\right) = 1 - \cos\theta" /> ব্যবহার করে:
          </p>
          <MathBlock tex="r(1 - \cos\theta) = 1 \implies r - x = 1 \implies r = x + 1 \implies x^2 + y^2 = (x + 1)^2 \implies y^2 = 2x + 1" />
        </div>
      </div>

      <PolarCurveSim isDark={isDark} />

      {/* SECTION 8: QUIZ */}
      <Heading id="quiz">৮. নিজেকে যাচাই করুন (কুইজ)</Heading>
      <QuizSection questions={LECTURE_01_QUIZ} title="লেকচার ১ কুইজ — কার্তেসীয় ও পোলার স্থানাঙ্ক" />
    </article>
  );
}
