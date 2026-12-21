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
        রশ্মিটি ঘড়ির কাঁটার বিপরীত দিকে <MathInline tex="\theta" /> (থিটা) কোণে ঘুরে <MathInline tex="P(x, y)" />{' '}
        বিন্দুতে থামলে প্রতিটি প্রতীকের অর্থ হলো:
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong><MathInline tex="x" /> (ভুজ):</strong> ডান-বামের অনুভূমিক অবস্থান (ভূমি)—ডানে <MathInline tex="+" />,
          বামে <MathInline tex="-" />।
        </li>
        <li>
          <strong><MathInline tex="y" /> (কোটি):</strong> ওপর-নিচের উল্লম্ব অবস্থান (লম্ব)—ওপরে <MathInline tex="+" />,
          নিচে <MathInline tex="-" />।
        </li>
        <li>
          <strong><MathInline tex="r = \sqrt{x^2 + y^2}" /> (ব্যাসার্ধ ভেক্টর):</strong> মূলবিন্দু থেকে দূরত্ব—তাই{' '}
          <strong><MathInline tex="r" /> সর্বদা ধনাত্মক (<MathInline tex="r > 0" />)</strong>।
        </li>
      </ul>

      <MathBlock tex="\sin\theta = \frac{y}{r}, \qquad \cos\theta = \frac{x}{r}, \qquad \tan\theta = \frac{y}{x}" />

      <p className="text-sm text-[var(--muted)]">
        একইভাবে বিপরীত তিনটি অনুপাত হলো: <MathInline tex="\csc\theta = \frac{r}{y}" />,{' '}
        <MathInline tex="\sec\theta = \frac{r}{x}" /> এবং <MathInline tex="\cot\theta = \frac{x}{y}" />।
      </p>

      <Callout type="analogy" title="কেন ASTC মুখস্থ করতে হয় না? (স্থানাঙ্কের চিহ্নই আসল নিয়ম)">
        <p>
          যেহেতু <MathInline tex="r" /> সবসময় ধনাত্মক, তাই <MathInline tex="\sin\theta = \frac{y}{r}" />-এর চিহ্ন নির্ভর
          করে শুধু <strong><MathInline tex="y" /></strong>-এর ওপর—ওপরের দুটি ঘরে (১ম ও ২য়) <MathInline tex="y > 0" />,
          তাই ওখানেই <MathInline tex="\sin" /> ও <MathInline tex="\csc" /> ধনাত্মক।
        </p>
        <p>
          <MathInline tex="\cos\theta = \frac{x}{r}" /> নির্ভর করে <strong><MathInline tex="x" /></strong>-এর ওপর—ডান
          পাশের দুটি ঘরে (১ম ও ৪র্থ) <MathInline tex="x > 0" />, তাই ওখানে <MathInline tex="\cos" /> ও{' '}
          <MathInline tex="\sec" /> ধনাত্মক। আর ৩য় ঘরে <MathInline tex="x, y" /> দুটোই ঋণাত্মক বলে{' '}
          <MathInline tex="\frac{-}{-} = +" />, তাই <MathInline tex="\tan" /> ও <MathInline tex="\cot" /> ধনাত্মক!
        </p>
      </Callout>

      {/* SECTION 2 */}
      <Heading id="negative-angle">২. ঋণাত্মক কোণ (−θ)-এর জ্যামিতিক প্রমাণ</Heading>

      <p>
        ধনাত্মক কোণ <MathInline tex="+\theta" /> মানে ঘড়ির কাঁটার <strong>বিপরীত</strong> দিকে ঘোরা, আর ঋণাত্মক কোণ{' '}
        <MathInline tex="-\theta" /> মানে ঘড়ির কাঁটার <strong>দিকে</strong> (নিচে) ঘোরা।
      </p>

      <p>
        <MathInline tex="OP" /> রশ্মি <MathInline tex="+\theta" /> কোণ ঘুরে <MathInline tex="P(x, y)" /> এবং সমান
        দৈর্ঘ্যের <MathInline tex="OQ" /> রশ্মি <MathInline tex="-\theta" /> কোণ ঘুরে <MathInline tex="Q(x', y')" />{' '}
        বিন্দুতে পৌঁছায়। <MathInline tex="\triangle OPN \cong \triangle OQN" /> সর্বসম হওয়ায় নতুন স্থানাঙ্ক হয়{' '}
        <strong><MathInline tex="x' = +x" /></strong> (একই ভূমি) এবং <strong><MathInline tex="y' = -y" /></strong>{' '}
        (নিচে উল্টে যাওয়া লম্ব)।
      </p>

      {/* Co-located Visual #1 */}
      <NegativeAngleSim isDark={isDark} />

      <MathBlock tex="\sin(-\theta) = \frac{-y}{r} = -\sin\theta, \qquad \cos(-\theta) = \frac{x}{r} = +\cos\theta, \qquad \tan(-\theta) = \frac{-y}{x} = -\tan\theta" />

      <p className="text-sm text-[var(--muted)]">
        বিপরীত তিনটিতেও একই নিয়ম: <MathInline tex="\csc(-\theta) = -\csc\theta" />,{' '}
        <MathInline tex="\sec(-\theta) = +\sec\theta" /> এবং <MathInline tex="\cot(-\theta) = -\cot\theta" />।
      </p>

      <Callout type="tip" title="এক লাইনে মনে রাখার সূত্র: মাইনাস হজম করে কারা?">
        <p>
          ত্রিকোণমিতির ৬টি অনুপাতের মধ্যে একমাত্র <strong><MathInline tex="\cos" /></strong> ও তার বিপরীত{' '}
          <strong><MathInline tex="\sec" /></strong> ভেতরের মাইনাস চিহ্ন হজম করতে পারে—কারণ এরা শুধু ভূমি{' '}
          <MathInline tex="+x" />-এর ওপর নির্ভর করে। বাকি চারজন মাইনাস দেখলেই বাইরে বের করে দেয়!
        </p>
      </Callout>

      {/* SECTION 3 */}
      <Heading id="associated-angles">৩. সংযুক্ত কোণ ও বিজোড় গুণিতকে অনুপাত বদলানোর রহস্য</Heading>

      <p>
        কোনো সূক্ষ্মকোণ <MathInline tex="\theta" />-কে <MathInline tex="90^\circ" />-এর যেকোনো পূর্ণ গুণিতকের সাথে যোগ
        বা বিয়োগ করে <MathInline tex="n \times 90^\circ \pm \theta" /> আকারে লিখলে তাকে <MathInline tex="\theta" />-এর{' '}
        <strong>সংযুক্ত কোণ (Associated Angle)</strong> বলে (এখানে <MathInline tex="n" /> একটি পূর্ণসংখ্যা)।
      </p>

      <p>
        কেন <MathInline tex="n" /> বিজোড় হলে <MathInline tex="\sin \leftrightarrow \cos" /> বদলায়, আর জোড় হলে বদলায় না?
        <MathInline tex="90^\circ" /> বা <MathInline tex="270^\circ" /> ঘুরলে মূল সমকোণী ত্রিভুজটি দাঁড়ানো থেকে{' '}
        <strong>শুয়ে পড়ে</strong>—ফলে নীল ভূমি (<MathInline tex="x" />) নতুন লম্ব ও সবুজ লম্ব (<MathInline tex="y" />)
        নতুন ভূমি হয়ে যায়! কিন্তু <MathInline tex="180^\circ" /> বা <MathInline tex="360^\circ" /> ঘুরলে ত্রিভুজটির
        ভঙ্গি বদলায় না, শুধু চতুর্ভাগ অনুযায়ী চিহ্ন পাল্টায়।
      </p>

      {/* Co-located Visual #2 */}
      <QuadrantFlipSim isDark={isDark} />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>সংযুক্ত কোণ</th>
              <th><MathInline tex="Q(x', y')" /></th>
              <th><MathInline tex="\sin" /></th>
              <th><MathInline tex="\cos" /></th>
              <th><MathInline tex="\tan" /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono font-semibold"><MathInline tex="90^\circ - \theta" /></td>
              <td className="font-mono"><MathInline tex="(+y, +x)" /></td>
              <td><MathInline tex="+\cos\theta" /></td>
              <td><MathInline tex="+\sin\theta" /></td>
              <td><MathInline tex="+\cot\theta" /></td>
            </tr>
            <tr>
              <td className="font-mono font-semibold"><MathInline tex="90^\circ + \theta" /></td>
              <td className="font-mono"><MathInline tex="(-y, +x)" /></td>
              <td><MathInline tex="+\cos\theta" /></td>
              <td><MathInline tex="-\sin\theta" /></td>
              <td><MathInline tex="-\cot\theta" /></td>
            </tr>
            <tr>
              <td className="font-mono font-semibold"><MathInline tex="180^\circ - \theta" /></td>
              <td className="font-mono"><MathInline tex="(-x, +y)" /></td>
              <td><MathInline tex="+\sin\theta" /></td>
              <td><MathInline tex="-\cos\theta" /></td>
              <td><MathInline tex="-\tan\theta" /></td>
            </tr>
            <tr>
              <td className="font-mono font-semibold"><MathInline tex="180^\circ + \theta" /></td>
              <td className="font-mono"><MathInline tex="(-x, -y)" /></td>
              <td><MathInline tex="-\sin\theta" /></td>
              <td><MathInline tex="-\cos\theta" /></td>
              <td><MathInline tex="+\tan\theta" /></td>
            </tr>
            <tr>
              <td className="font-mono font-semibold"><MathInline tex="270^\circ - \theta" /></td>
              <td className="font-mono"><MathInline tex="(-y, -x)" /></td>
              <td><MathInline tex="-\cos\theta" /></td>
              <td><MathInline tex="-\sin\theta" /></td>
              <td><MathInline tex="+\cot\theta" /></td>
            </tr>
            <tr>
              <td className="font-mono font-semibold"><MathInline tex="270^\circ + \theta" /></td>
              <td className="font-mono"><MathInline tex="(+y, -x)" /></td>
              <td><MathInline tex="-\cos\theta" /></td>
              <td><MathInline tex="+\sin\theta" /></td>
              <td><MathInline tex="-\cot\theta" /></td>
            </tr>
            <tr>
              <td className="font-mono font-semibold"><MathInline tex="360^\circ - \theta" /></td>
              <td className="font-mono"><MathInline tex="(+x, -y)" /></td>
              <td><MathInline tex="-\sin\theta" /></td>
              <td><MathInline tex="+\cos\theta" /></td>
              <td><MathInline tex="-\tan\theta" /></td>
            </tr>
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
          বাদে বাইরে আনো)। তারপর কোণ <MathInline tex="360^\circ" />-এর বড় হলে পূর্ণ ঘূর্ণন বাদ দাও।
        </li>
        <li>
          <strong>চতুর্ভাগ ও আসল চিহ্ন:</strong> <MathInline tex="n \times 90^\circ \pm \theta" /> কোন চতুর্ভাগে পড়ছে দেখে{' '}
          <strong>প্রশ্নে থাকা পুরনো অনুপাতের</strong> চিহ্ন বসাও।
        </li>
        <li>
          <strong>জোড় বনাম বিজোড়:</strong> <MathInline tex="n" /> জোড় হলে অনুপাত অপরিবর্তিত; <MathInline tex="n" />{' '}
          বিজোড় হলে কো-ফাংশনে (<MathInline tex="\sin\leftrightarrow\cos, \tan\leftrightarrow\cot, \sec\leftrightarrow\csc" />) বদলাও।
        </li>
      </ol>

      <MathBlock tex="90^\circ = \frac{\pi}{2}, \qquad 180^\circ = \pi, \qquad 270^\circ = \frac{3\pi}{2}, \qquad 360^\circ = 2\pi" />

      <p className="text-sm text-[var(--muted)]">
        <strong>রেডিয়ান শর্টকাট:</strong> পূর্ণ <MathInline tex="\pi" />-এর গুণিতক (<MathInline tex="\pi, 2\pi, 3\pi\dots" />)
        থাকলে তা <MathInline tex="90^\circ" />-এর <strong>জোড়</strong> গুণিতক (অনুপাত বদলাবে না)। আর{' '}
        <MathInline tex="\frac{\text{বিজোড়}\cdot\pi}{2}" /> (<MathInline tex="\frac{\pi}{2}, \frac{3\pi}{2}\dots" />)
        থাকলে <strong>বিজোড়</strong> গুণিতক (অনুপাত বদলাবে)।
      </p>

      {/* Co-located Visual #3 */}
      <AngleDecoderSim isDark={isDark} />

      <Callout type="warning" title="সবচেয়ে বড় ভুল (Trap Alert)">
        <p>
          চিহ্ন সবসময় <strong>পুরনো (প্রশ্নের) অনুপাত</strong> দেখে বসাতে হবে, বদলে যাওয়া নতুন অনুপাত দেখে নয়! যেমন{' '}
          <MathInline tex="\cos(90^\circ + \theta)" /> ২য় চতুর্ভাগে—এখানে <strong><MathInline tex="\cos" /> ঋণাত্মক</strong>,
          তাই উত্তর <MathInline tex="-\sin\theta" /> (নতুন <MathInline tex="\sin" /> দেখে <MathInline tex="+" /> বসানো যাবে না)।
        </p>
      </Callout>

      {/* SECTION 5 */}
      <Heading id="pattern-1">৫. প্যাটার্ন ১: nπ বা nπ/2 ও (−1)ⁿ মিশ্রিত রাশি</Heading>

      <p>
        <strong>প্রশ্ন চেনার সিগন্যাল:</strong> কোণের ভেতর পূর্ণসংখ্যা <MathInline tex="n" /> এবং তার সাথে{' '}
        <MathInline tex="\pm" /> অথবা <MathInline tex="(-1)^n" /> থাকবে। যেমন:{' '}
        <MathInline tex="\sin\left\{n\pi + (-1)^n \frac{\pi}{6}\right\}" /> বা{' '}
        <MathInline tex="\tan\left\{\frac{n\pi}{2} + (-1)^n \frac{\pi}{4}\right\}" />।
      </p>

      <p>
        <strong>সমাধানের কৌশল (২-কেস মেশিন):</strong> লিখিত পরীক্ষায় সবসময় দুটি কেস ধরবে—প্রথমত{' '}
        <MathInline tex="n = 2m" /> (জোড়) এবং দ্বিতীয়ত <MathInline tex="n = 2m + 1" /> (বিজোড়), যেখানে{' '}
        <MathInline tex="m \in \mathbb{Z}" />। উভয় কেসেই একই ধ্রুবক উত্তর আসবে।
      </p>

      <MathBlock tex="\text{কেস ১ }(n=2m):\; \tan\left(m\pi + \frac{\pi}{4}\right) = 1 \qquad | \qquad \text{কেস ২ }(n=2m+1):\; \tan\left(m\pi + \frac{\pi}{2} - \frac{\pi}{4}\right) = \tan\left(m\pi + \frac{\pi}{4}\right) = 1" />

      <Callout type="tip" title="MCQ ২-সেকেন্ড শর্টকাট">
        <p>
          নৈর্ব্যক্তিক প্রশ্নে <MathInline tex="n" />-যুক্ত এমন রাশি দেখামাত্রই সরাসরি <strong><MathInline tex="n = 0" /></strong>{' '}
          বসিয়ে দাও! যেমন <MathInline tex="\sin\left\{n\pi + (-1)^n\frac{\pi}{6}\right\}" />-এ <MathInline tex="n = 0" />{' '}
          বসালেই <MathInline tex="\sin\frac{\pi}{6} = \frac{1}{2}" />।
        </p>
      </Callout>

      {/* SECTION 6 */}
      <Heading id="pattern-2-3">৬. প্যাটার্ন ২ ও ৩: গুণফল, যোগফল এবং বর্গ-ধারার জোড়া-বাঁধা কৌশল</Heading>

      <p>
        লম্বা কোনো ত্রিকোণমিতিক ধারা দেখলেই ভয় না পেয়ে শুধু চিহ্ন ও ঘাত দেখো—পুরো সিরিজটি নিমিষেই জোড়ায় জোড়ায় ভেঙে যাবে:
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>প্যাটার্ন ২ক (<MathInline tex="\tan/\cot" /> গুণফল):</strong> চোখ খুঁজবে{' '}
          <MathInline tex="A + B = 90^\circ" /> (<MathInline tex="\frac{\pi}{2}" />), কারণ{' '}
          <MathInline tex="\tan A \cdot \tan(90^\circ - A) = \tan A \cdot \cot A = 1" />। সাথে গুনে নাও{' '}
          <strong>২য় চতুর্ভাগে বিজোড় সংখ্যক মাইনাস</strong> আছে কিনা (বিজোড় হলে উত্তর <MathInline tex="-1" />, জোড় হলে{' '}
          <MathInline tex="+1" />)।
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

      <MathBlock tex="\text{সমান্তর ধারার মোট পদ } N = \frac{\text{শেষ কোণ} - \text{প্রথম কোণ}}{\text{সাধারণ অন্তর } d} + 1 \implies \text{৯০° জোড়া ও একা ৪৫° থাকলে উত্তর} = \frac{N}{2}" />

      {/* Co-located Visual #4 */}
      <SeriesPairerSim isDark={isDark} />

      {/* SECTION 7 */}
      <Heading id="pattern-4">৭. প্যাটার্ন ৪: চতুর্ভাগ লক ও পাইথাগোরীয় ত্রয়ী সিস্টেম</Heading>

      <p>
        প্রশ্নে একটি অনুপাতের মান (যেমন <MathInline tex="\tan\theta = \frac{5}{12}" />) ও একটি চতুর্ভাগ শর্ত (যেমন{' '}
        <MathInline tex="\sin\theta < 0" /> বা <MathInline tex="\frac{\pi}{2} < \theta < \pi" />) দেওয়া থাকলে লম্বা
        বীজগণিত ছাড়াই ৩ ধাপে উত্তর বের করবে:
      </p>

      <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>রাশির মাইনাস ঝাড়ো:</strong> আগে প্রদত্ত রাশি থেকে <MathInline tex="(-\theta)" /> সরাও (যেমন{' '}
          <MathInline tex="\cos(-\theta) = \cos\theta" />, <MathInline tex="\csc(-\theta) = -\csc\theta" />)।
        </li>
        <li>
          <strong>চতুর্ভাগ লক করো:</strong> দুটি শর্ত যেই একটিমাত্র সাধারণ (common) চতুর্ভাগে সত্য, সেটাই{' '}
          <MathInline tex="\theta" />-এর ঘর।
        </li>
        <li>
          <strong>পাইথাগোরীয় ত্রয়ী ও চিহ্ন:</strong> <MathInline tex="(3,4,5)" />, <MathInline tex="(5,12,13)" />,{' '}
          <MathInline tex="(8,15,17)" />, <MathInline tex="(7,24,25)" />—এই ত্রয়ীগুলো দিয়ে তাৎক্ষণিক সমকোণী ত্রিভুজ এঁকে
          লকড ঘরের ASTC চিহ্ন বসিয়ে দাও।
        </li>
      </ol>

      {/* Co-located Visual #5 */}
      <QuadrantLockSim isDark={isDark} />

      <Callout type="tip" title="বিশেষ ভর্তি শর্টকাট">
        <p>
          যদি <MathInline tex="\sec\theta + \tan\theta = k" /> দেওয়া থাকে, তবে{' '}
          <MathInline tex="\sec^2\theta - \tan^2\theta = 1" /> থেকে সরাসরি{' '}
          <strong><MathInline tex="\sec\theta - \tan\theta = \frac{1}{k}" /></strong>! (একইভাবে{' '}
          <MathInline tex="\csc\theta \pm \cot\theta" />-এর ক্ষেত্রেও উল্টো মান বসে।)
        </p>
      </Callout>

      {/* SECTION 8 */}
      <Heading id="pattern-5-summary">৮. প্যাটার্ন ৫ ও মাস্টার এক্স-রে চিট-শিট</Heading>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-[var(--fg)]">৫ক. পর্যায়বৃত্ত ধারা</h3>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            <MathInline tex="\sin(k\pi+\theta)" /> পর্যায়ক্রমে <MathInline tex="+\sin\theta, -\sin\theta" /> হয়—তাই{' '}
            <MathInline tex="(n+1)" /> পদ জোড় (<MathInline tex="n" /> বিজোড়) হলে <MathInline tex="0" />, আর বিজোড় হলে{' '}
            <MathInline tex="\sin\theta" />। অন্যদিকে <MathInline tex="\tan(k\pi+\theta) = +\tan\theta" /> হওয়ায়{' '}
            <MathInline tex="(n+1)" /> পদের যোগফল <strong><MathInline tex="(n+1)\tan\theta" /></strong>।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-[var(--fg)]">৫খ. বৃত্তস্থ চতুর্ভুজ</h3>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            বিপরীত কোণের সমষ্টি <MathInline tex="\pi" />, তাই <MathInline tex="C = \pi - A" /> ও{' '}
            <MathInline tex="D = \pi - B" /> বসালেই <MathInline tex="\cos C = -\cos A" /> ও{' '}
            <MathInline tex="\tan C = -\tan A" /> হয়ে চারটি কোণের যোগফল <strong><MathInline tex="0" /></strong> হয়।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-[var(--fg)]">৫গ. ৯০° কোণ-অন্তর</h3>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            <MathInline tex="x = r\sin(\theta+45^\circ)" /> ও <MathInline tex="y = r\sin(\theta-45^\circ)" />-এ কোণের
            অন্তর <MathInline tex="90^\circ" />, ফলে <MathInline tex="y = -r\cos(\theta+45^\circ)" /> এবং{' '}
            <strong><MathInline tex="x^2 + y^2 = r^2" /></strong>।
          </p>
        </div>
      </div>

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
