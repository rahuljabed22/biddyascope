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

export default function Lecture08({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Clean Minimal Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৮</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          ছেদবিন্দু, অন্তর্ভুক্ত কোণ, সমান্তরাল-লম্ব শর্ত, দিক কোসাইন, সমবিন্দুতা ও প্যাটার্ন এক্স-রে
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="intersection-point">১. দুইটি সরলরেখার ছেদবিন্দু (Point of Intersection)</Heading>

      <p>
        দুইটি অসমান্তরাল সরলরেখা <MathInline tex="a_1x + b_1y + c_1 = 0" /> এবং{' '}
        <MathInline tex="a_2x + b_2y + c_2 = 0" /> যে একটি মাত্র সাধারণ বিন্দু <MathInline tex="(x_1, y_1)" />-এ মিলিত হয়,
        তাকে রেখাদ্বয়ের <strong>ছেদবিন্দু</strong> বলে। বজ্রগুণন পদ্ধতিতে সমাধান করে পাই:
      </p>

      <MathBlock tex="\frac{x_1}{b_1c_2 - b_2c_1} = \frac{y_1}{c_1a_2 - c_2a_1} = \frac{1}{a_1b_2 - a_2b_1}" />
      <MathBlock tex="(x_1,\ y_1) = \left(\frac{b_1c_2 - b_2c_1}{a_1b_2 - a_2b_1},\ \ \frac{c_1a_2 - c_2a_1}{a_1b_2 - a_2b_1}\right) \quad (\text{শর্ত: } a_1b_2 - a_2b_1 \neq 0)" />

      <IntersectionFig />

      <Callout type="tip" title="ছেদবিন্দুর দুটি জরুরি নোট">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong><MathInline tex="a_1b_2 - a_2b_1 = 0" /> হলে:</strong> রেখা দুইটি সমান্তরাল, ফলে হর শূন্য হয় এবং কোনো ছেদবিন্দু থাকে না।</li>
          <li><strong>প্রতিসম ছেদিতাংশ শর্টকাট:</strong> <MathInline tex="\frac{x}{a} + \frac{y}{b} = 1" /> এবং{' '}
            <MathInline tex="\frac{x}{b} + \frac{y}{a} = 1" /> রেখাদ্বয়ের ছেদবিন্দু সর্বদা{' '}
            <strong><MathInline tex="\left(\frac{ab}{a+b},\ \frac{ab}{a+b}\right)" /></strong>, তাই মূলবিন্দুর সাথে এর সংযোজক রেখা সর্বদা{' '}
            <strong><MathInline tex="x - y = 0" /></strong>।</li>
        </ul>
      </Callout>

      {/* SECTION 2 */}
      <Heading id="angle-between-lines">২. দুইটি সরলরেখার অন্তর্ভুক্ত কোণ (Angle Between Two Lines)</Heading>

      <p>
        <MathInline tex="y = m_1x + c_1" /> এবং <MathInline tex="y = m_2x + c_2" /> সরলরেখা দুইটি ধনাত্মক{' '}
        <MathInline tex="x" />-অক্ষের সাথে যথাক্রমে <MathInline tex="\theta_1" /> ও <MathInline tex="\theta_2" /> কোণ উৎপন্ন করলে{' '}
        <MathInline tex="m_1 = \tan\theta_1" /> এবং <MathInline tex="m_2 = \tan\theta_2" />।
      </p>

      <AngleLinesSim isDark={isDark} />

      <WorkedBox title="জ্যামিতিক প্রমাণ: দুইটি সরলরেখার অন্তর্ভুক্ত কোণের সূত্র">
        <p>
          <strong>ধাপ ১ (বহিঃস্থ কোণ উপপাদ্য):</strong> উপরের চিত্রে <MathInline tex="\triangle ACE" />-এর বহিঃস্থ কোণ{' '}
          <MathInline tex="\theta_1 = \theta + \theta_2 \implies \theta = \theta_1 - \theta_2" />।
        </p>
        <p>
          <strong>ধাপ ২ (<MathInline tex="\tan(A - B)" /> সূত্র প্রয়োগ):</strong> উভয় পাশে <MathInline tex="\tan" /> নিই:
        </p>
        <MathBlock tex="\tan\theta = \tan(\theta_1 - \theta_2) = \frac{\tan\theta_1 - \tan\theta_2}{1 + \tan\theta_1\tan\theta_2} = \frac{m_1 - m_2}{1 + m_1m_2}" />
        <p>
          <strong>ধাপ ৩ (সম্পূরক স্থূলকোণসহ পূর্ণ সূত্র):</strong> পাশের স্থূলকোণ <MathInline tex="180^\circ - \theta" />-এর জন্য{' '}
          <MathInline tex="\tan(180^\circ - \theta) = -\tan\theta" />। তাই উভয় কোণ একসাথে:
        </p>
        <MathBlock tex="\tan\theta = \pm\frac{m_1 - m_2}{1 + m_1m_2} \qquad \text{অথবা সাধারণ সহগে:} \qquad \tan\theta = \pm\frac{a_2b_1 - a_1b_2}{a_1a_2 + b_1b_2}" />
      </WorkedBox>

      <WorkedBox title="বিস্তারিত উদাহরণ (নির্দিষ্ট কোণে দুইটি রেখা ও বর্গের বাহু-কৌশল)">
        <p>
          <strong>প্রশ্ন:</strong> দুইটি সরলরেখা <MathInline tex="(-1, 2)" /> বিন্দু দিয়ে যায় এবং <MathInline tex="3x - y + 7 = 0" /> রেখার
          সাথে <MathInline tex="45^\circ" /> কোণ উৎপন্ন করে। রেখাদ্বয়ের সমীকরণ নির্ণয় করো এবং দেখাও তারা পরস্পর লম্ব।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ১ (প্রদত্ত রেখার ঢাল):</strong> <MathInline tex="3x - y + 7 = 0 \implies y = 3x + 7 \implies m_0 = 3" />।
          ধরি, <MathInline tex="(-1, 2)" /> বিন্দুগামী নির্ণেয় রেখার ঢাল <MathInline tex="m" />, ফলে সমীকরণ <MathInline tex="y - 2 = m(x + 1)" />।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ২ (অন্তর্ভুক্ত কোণ <MathInline tex="45^\circ" /> শর্তে <MathInline tex="\pm" /> চিহ্নসহ):</strong>
        </p>
        <MathBlock tex="\tan 45^\circ = \pm\frac{m - 3}{1 + 3m} \implies 1 = \pm\frac{m - 3}{1 + 3m} \implies 1 + 3m = \pm(m - 3)" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ৩ (<MathInline tex="+" /> ও <MathInline tex="-" /> আলাদা করে দুইটি ঢাল ও সমীকরণ):</strong>
        </p>
        <MathBlock tex="(+)\\ 1 + 3m = m - 3 \implies 2m = -4 \implies m_1 = -2 \implies y - 2 = -2(x + 1) \implies 2x + y = 0" />
        <MathBlock tex="(-)\\ 1 + 3m = -m + 3 \implies 4m = 2 \implies m_2 = \frac{1}{2} \implies y - 2 = \frac{1}{2}(x + 1) \implies x - 2y + 5 = 0" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ৪ (লম্ব যাচাই):</strong> <MathInline tex="m_1 m_2 = (-2) \times \frac{1}{2} = -1" />। সুতরাং রেখাদ্বয় পরস্পর লম্ব!
          <em> (বর্গের একটি শীর্ষ <MathInline tex="A" /> ও বিপরীত কর্ণ <MathInline tex="BD" /> দেওয়া থাকলে, কর্ণটি বাহুদ্বয়ের সাথে ঠিক <MathInline tex="45^\circ" /> কোণ করে বলে হুবহু এই পদ্ধতিতেই <MathInline tex="A" />-গামী দুইটি বাহু পাওয়া যায়!)</em>
        </p>
      </WorkedBox>

      {/* SECTION 3 */}
      <Heading id="parallel-perpendicular">৩. সমান্তরাল-লম্ব শর্ত, লম্বকেন্দ্র, পাদবিন্দু ও লম্ব দ্বিখণ্ডক</Heading>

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

      <WorkedBox title="বিস্তারিত উদাহরণ: লম্বের পাদবিন্দু, লম্ব দ্বিখণ্ডক ও ত্রিভুজের লম্বকেন্দ্র">
        <p>
          <strong>(ক) লম্বের পাদবিন্দু:</strong> <MathInline tex="(2, -1)" /> হতে <MathInline tex="3x - 4y + 5 = 0" />-এর ওপর লম্ব রেখা{' '}
          <MathInline tex="4x + 3y + k = 0" />। <MathInline tex="(2, -1)" /> বসিয়ে <MathInline tex="8 - 3 + k = 0 \implies k = -5 \implies 4x + 3y - 5 = 0" />।
        </p>
        <MathBlock tex="\frac{x}{(-4)(-5) - (3)(5)} = \frac{y}{(5)(4) - (-5)(3)} = \frac{1}{(3)(3) - (4)(-4)} \implies \frac{x}{5} = \frac{y}{35} = \frac{1}{25} \implies \left(\frac{1}{5},\ \frac{7}{5}\right)" />

        <p className="pt-2 border-t border-[var(--card-border)]">
          <strong>(খ) সাধারণ লম্ব দ্বিখণ্ডকের প্রমাণ:</strong> <MathInline tex="(a, b)" /> ও <MathInline tex="(c, d)" /> বিন্দুদ্বয়ের সংযোজক রেখাংশের
          মধ্যবিন্দু <MathInline tex="M\left(\frac{a+c}{2}, \frac{b+d}{2}\right)" /> এবং ঢাল <MathInline tex="\frac{b-d}{a-c}" />।
          তাই লম্ব ঢাল <MathInline tex="-\frac{a-c}{b-d}" /> বসিয়ে পাই:
        </p>
        <MathBlock tex="y - \frac{b+d}{2} = -\frac{a-c}{b-d}\left(x - \frac{a+c}{2}\right) \implies (a - c)x + (b - d)y = \frac{1}{2}(a^2 + b^2 - c^2 - d^2)" />

        <p className="pt-2 border-t border-[var(--card-border)]">
          <strong>(গ) ত্রিভুজের লম্বকেন্দ্র (Orthocenter) নির্ণয়ের ৩ ধাপ:</strong> যেকোনো শীর্ষ <MathInline tex="A" /> থেকে বিপরীত বাহু{' '}
          <MathInline tex="BC" />-এর ওপর লম্ব <MathInline tex="AD" /> এবং শীর্ষ <MathInline tex="B" /> থেকে বিপরীত বাহু{' '}
          <MathInline tex="CA" />-এর ওপর লম্ব <MathInline tex="BE" /> বের করে <MathInline tex="AD" /> ও <MathInline tex="BE" />-এর
          ছেদবিন্দু নির্ণয় করলেই লম্বকেন্দ্র <MathInline tex="H(x, y)" /> পাওয়া যায়।
        </p>
      </WorkedBox>

      {/* SECTION 4 */}
      <Heading id="direction-cosines">৪. সরলরেখায় দিক কোসাইন ও দিক অনুপাত</Heading>

      <p>
        কোনো সরলরেখা ধনাত্মক <MathInline tex="x" /> ও <MathInline tex="y" />-অক্ষের সাথে যথাক্রমে{' '}
        <MathInline tex="\alpha" /> ও <MathInline tex="\beta" /> কোণ উৎপন্ন করলে, <MathInline tex="l = \cos\alpha" /> ও{' '}
        <MathInline tex="m = \cos\beta" />-কে <strong>দিক কোসাইন</strong> বলে (এখানে <MathInline tex="m" /> ঢাল নয়, বরং{' '}
        <MathInline tex="\cos\beta" />)। আর <MathInline tex="\frac{l}{a} = \frac{m}{b}" /> হলে <MathInline tex="a, b" />-কে <strong>দিক অনুপাত</strong> বলে।
      </p>

      <DirCosSim isDark={isDark} />

      <WorkedBox title="জ্যামিতিক প্রমাণ: l² + m² = 1 ও দিক কোসাইন দিয়ে মধ্যবর্তী কোণ">
        <p>
          <strong>ধাপ ১:</strong> উপরের চিত্রে <MathInline tex="\triangle OPA" /> থেকে <MathInline tex="x = OP\cos\alpha = OP\cdot l" /> এবং{' '}
          <MathInline tex="\triangle OPB" /> থেকে <MathInline tex="y = OP\cos\beta = OP\cdot m" />। বর্গ করে যোগ করি:
        </p>
        <MathBlock tex="x^2 + y^2 = OP^2(l^2 + m^2) \implies l^2 + m^2 = 1 \quad [\because OP^2 = x^2 + y^2]" />
        <p>
          <strong>ধাপ ২ (দিক অনুপাত থেকে দিক কোসাইন ও কোণ):</strong> সাধারণ রেখা <MathInline tex="Ax + By + C = 0" />-এর দিক অনুপাত{' '}
          <MathInline tex="(-B, A)" />, ফলে <MathInline tex="l = \frac{a}{\sqrt{a^2+b^2}},\ m = \frac{b}{\sqrt{a^2+b^2}}" /> এবং দুই রেখার মধ্যবর্তী কোণ:
        </p>
        <MathBlock tex="\cos\theta = l_1l_2 + m_1m_2, \qquad \sin\theta = \pm(l_1m_2 - l_2m_1), \qquad \tan\theta = \pm\frac{l_1m_2 - l_2m_1}{l_1l_2 + m_1m_2}" />
      </WorkedBox>

      {/* SECTION 5 */}
      <Heading id="family-of-lines">৫. ছেদবিন্দুগামী সরলরেখা পরিবার (<MathInline tex="L_1 + kL_2 = 0" />)</Heading>

      <p>
        দুইটি সরলরেখা <MathInline tex="L_1 \equiv a_1x + b_1y + c_1 = 0" /> এবং{' '}
        <MathInline tex="L_2 \equiv a_2x + b_2y + c_2 = 0" />-এর ছেদবিন্দুগামী যেকোনো সরলরেখার সমীকরণ (ছেদবিন্দু নির্ণয় ছাড়াই):
      </p>

      <MathBlock tex="(a_1x + b_1y + c_1) + k(a_2x + b_2y + c_2) = 0 \quad (k \neq 0)" />

      <PencilLinesSim isDark={isDark} />

      <Callout type="warning" title="সমান সাংখ্য মান বনাম একই চিহ্নবিশিষ্ট সমান অংশ (গুরুত্বপূর্ণ পার্থক্য!)">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>উভয় অক্ষ হতে "একই চিহ্নবিশিষ্ট সমান অংশ" ছেদ করলে:</strong> খণ্ডিতাংশ <MathInline tex="(a, a)" /> ⇒ ঢাল <MathInline tex="m = -1" /> ⇒ সমীকরণ <MathInline tex="x + y = c" /> (একটি উত্তর)।</li>
          <li><strong>উভয় অক্ষ হতে "সমান সাংখ্য মানের অংশ" বা "সমান কোণ" উৎপন্ন করলে:</strong> খণ্ডিতাংশ <MathInline tex="(a, a)" /> অথবা <MathInline tex="(a, -a)" /> ⇒ ঢাল <strong><MathInline tex="m = \pm 1" /></strong> ⇒ সমীকরণ <MathInline tex="x + y = c_1" /> এবং <MathInline tex="x - y = c_2" /> (দুইটি উত্তর!)।</li>
          <li><strong>স্থির বিন্দুগামী রেখা:</strong> <MathInline tex="(k+2)x - (2k-3)y + (5k-10) = 0" />-কে <MathInline tex="L_1 + kL_2 = 0" /> আকারে সাজিয়ে <MathInline tex="L_1 = 0" /> ও <MathInline tex="L_2 = 0" /> সমাধান করলেই স্থির বিন্দুটি পাওয়া যায়।</li>
        </ul>
      </Callout>

      {/* SECTION 6 */}
      <Heading id="concurrency">৬. তিনটি সরলরেখা সমবিন্দু হওয়ার শর্ত ও মাস্টার এক্স-রে চিট-শিট</Heading>

      <p>
        তিনটি সরলরেখা <MathInline tex="a_1x + b_1y + c_1 = 0" />, <MathInline tex="a_2x + b_2y + c_2 = 0" /> এবং{' '}
        <MathInline tex="a_3x + b_3y + c_3 = 0" /> সমবিন্দু (একই বিন্দুগামী) হওয়ার শর্ত:
      </p>

      <MathBlock tex="\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0" />

      <ConcurrencySim isDark={isDark} />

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
              <td>ছেদবিন্দু / সমবিন্দু / <MathInline tex="k" />-যুক্ত স্থির বিন্দু</td>
              <td className="font-semibold">প্যাটার্ন ০</td>
              <td>বজ্রগুণন, নির্ণায়ক <MathInline tex="= 0" />, বা <MathInline tex="L_1 + kL_2 = 0" /></td>
              <td>নির্ণায়কে ধ্রুবক পদগুলো একই পাশে রাখতে হবে</td>
            </tr>
            <tr>
              <td>সমান্তরাল বা লম্ব যাচাই</td>
              <td className="font-semibold">প্যাটার্ন ১</td>
              <td><MathInline tex="m_1 = m_2" /> বা <MathInline tex="m_1m_2 = -1" /> বা <MathInline tex="a_1a_2 + b_1b_2 = 0" /></td>
              <td>পরামিতিক রেখায় ঢাল <MathInline tex="m = q/p" /></td>
            </tr>
            <tr>
              <td>সমান্তরাল রেখা / সামান্তরিক</td>
              <td className="font-semibold">প্যাটার্ন ২</td>
              <td><MathInline tex="ax + by + k = 0" /> ধরে বিন্দু বসাও</td>
              <td>সামান্তরিকের বিপরীত বাহু সমান্তরাল ও সমান</td>
            </tr>
            <tr>
              <td>লম্ব রেখা / লম্বকেন্দ্র <MathInline tex="H" /></td>
              <td className="font-semibold">প্যাটার্ন ৩</td>
              <td><MathInline tex="bx - ay + k = 0" />; দুটি উচ্চতার ছেদবিন্দু</td>
              <td>সহগ অদল-বদলের পর যেকোনো একটির চিহ্ন পাল্টাতে হবে</td>
            </tr>
            <tr>
              <td>লম্ব দ্বিখণ্ডক (Perp Bisector)</td>
              <td className="font-semibold">প্যাটার্ন ৪</td>
              <td>মধ্যবিন্দু <MathInline tex="M" /> + লম্ব ঢাল <MathInline tex="-1/m_{AB}" /></td>
              <td><MathInline tex="AB = 3BC" /> বললে <MathInline tex="C" /> দুই দিকেই (অন্তঃ/বহিঃ) থাকতে পারে</td>
            </tr>
            <tr>
              <td>মধ্যবর্তী কোণ / <MathInline tex="45^\circ, 60^\circ" /> কোণে রেখা</td>
              <td className="font-semibold">প্যাটার্ন ৫</td>
              <td><MathInline tex="\tan\theta = \pm\frac{m - m_0}{1 + mm_0}" /></td>
              <td><MathInline tex="m" /> অসীম (<MathInline tex="x = x_1" />) বা <MathInline tex="m = 0" /> হলে আলাদা খেয়াল রাখো</td>
            </tr>
            <tr>
              <td>লম্বের পাদবিন্দু / সমদূরবর্তী বিন্দু</td>
              <td className="font-semibold">প্যাটার্ন ৬</td>
              <td>মূল রেখা ও লম্ব রেখার (বা লম্ব দ্বিখণ্ডকের) ছেদবিন্দু</td>
              <td>সমান সাংখ্য মানে <MathInline tex="m = \pm 1" /> (২টি উত্তর)</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 7: QUIZ */}
      <Heading id="quiz">৭. নিজেকে যাচাই করুন (২৫টি MCQ)</Heading>
      <QuizSection questions={LECTURE_08_QUIZ} title="লেকচার ৮ কুইজ — ছেদবিন্দু, অন্তর্ভুক্ত কোণ, দিক কোসাইন ও সমবিন্দুতা" />
    </article>
  );
}
