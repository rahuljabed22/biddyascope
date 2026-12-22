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

export default function Lecture07({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Clean Minimal Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৭</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          সরলরেখার সাধারণ সমীকরণ, রূপান্তর, প্যাটার্ন এক্স-রে ও লেখচিত্র
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="general-equation">১. সরলরেখার সাধারণ সমীকরণ ও সম্পূর্ণ প্রমাণ</Heading>

      <p>
        <MathInline tex="x" /> ও <MathInline tex="y" /> চলকের যেকোনো একঘাত সমীকরণকে সাধারণভাবে লেখা হয়:
      </p>

      <MathBlock tex="ax + by + c = 0 \quad (\text{যেখানে } a \text{ ও } b \text{ একসাথে শূন্য নয়})" />

      <GeneralProofFig />

      <WorkedBox title="সম্পূর্ণ প্রমাণ: ax + by + c = 0 কেন সর্বদা একটি সরলরেখা?">
        <p>
          <strong>১ম অংশ (একঘাত সমীকরণ ⇒ সরলরেখা):</strong> মনে করি, <MathInline tex="ax + by + c = 0" /> সঞ্চারপথের ওপর
          যেকোনো তিনটি বিন্দু <MathInline tex="P_1(x_1, y_1),\ P_2(x_2, y_2),\ P_3(x_3, y_3)" /> অবস্থিত। তাহলে:
        </p>
        <MathBlock tex="ax_1 + by_1 + c = 0, \qquad ax_2 + by_2 + c = 0, \qquad ax_3 + by_3 + c = 0" />
        <p>
          যেহেতু <MathInline tex="a, b, c" /> সবাই শূন্য নয়, তাই এদের অপসারণ করলে নির্ণায়কের নিয়মে পাই:
        </p>
        <MathBlock tex="\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} = 0" />
        <p>
          অর্থাৎ <MathInline tex="\triangle P_1P_2P_3" />-এর ক্ষেত্রফল শূন্য—ফলে যেকোনো তিনটি বিন্দুই সমরেখ। যেহেতু কোনো বক্ররেখার
          যেকোনো তিনটি বিন্দু সমরেখ হতে পারে না, তাই <MathInline tex="ax + by + c = 0" /> সর্বদা একটি সরলরেখা প্রকাশ করে।
        </p>

        <p className="pt-2 border-t border-[var(--card-border)]">
          <strong>২য় অংশ (যেকোনো সরলরেখা ⇒ একঘাত সমীকরণ):</strong> <MathInline tex="P_1(x_1, y_1)" /> ও{' '}
          <MathInline tex="P_2(x_2, y_2)" /> ভিন্ন বিন্দুগামী রেখার ওপর যেকোনো বিন্দু <MathInline tex="P(x, y)" /> নিলে সমরেখতার শর্ত:
        </p>
        <MathBlock tex="\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0 \implies x(y_1 - y_2) + y(x_2 - x_1) + (x_1y_2 - x_2y_1) = 0" />
        <p>
          এখানে <MathInline tex="a = y_1 - y_2,\ b = x_2 - x_1,\ c = x_1y_2 - x_2y_1" /> ধ্রুবক বসালেই <MathInline tex="ax + by + c = 0" /> পাওয়া যায়।
        </p>
      </WorkedBox>

      {/* SECTION 2 */}
      <Heading id="form-conversion">২. সাধারণ সমীকরণ থেকে ৩টি আদর্শ আকারে রূপান্তর ও একই রেখার শর্ত</Heading>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>আদর্শ আকার</th>
              <th>রূপান্তরের প্রক্রিয়া</th>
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
            <tr>
              <td><strong>একই রেখার শর্ত</strong></td>
              <td><MathInline tex="a_1x+b_1y+c_1=0" /> ও <MathInline tex="a_2x+b_2y+c_2=0" /></td>
              <td><MathInline tex="\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <ConverterSim isDark={isDark} />

      <WorkedBox title="বিস্তারিত উদাহরণ (লম্ব আকারে রূপান্তর — ২ পদ্ধতিতেই জিরো-স্কিপ সমাধান)">
        <p>
          <strong>প্রশ্ন:</strong> <MathInline tex="3x + \sqrt{3}y + 2 = 0" /> এবং <MathInline tex="x\cos\alpha + y\sin\alpha = p" /> একই রেখার
          সমীকরণ হলে <MathInline tex="\alpha" /> ও <MathInline tex="p" />-এর মান নির্ণয় করো।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ১ (ডান পাশ ধনাত্মক করা):</strong> ধ্রুবক পদ ডানে নিয়ে <MathInline tex="-1" /> দিয়ে গুণ করি যাতে ডান পাশ ধনাত্মক (<MathInline tex="p > 0" />) হয়:
        </p>
        <MathBlock tex="3x + \sqrt{3}y = -2 \implies -3x - \sqrt{3}y = 2" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ২ (<MathInline tex="\sqrt{a^2 + b^2}" /> দিয়ে ভাগ):</strong> এখানে{' '}
          <MathInline tex="\sqrt{(-3)^2 + (-\sqrt{3})^2} = \sqrt{9 + 3} = \sqrt{12} = 2\sqrt{3}" />। উভয় পক্ষকে <MathInline tex="2\sqrt{3}" /> দিয়ে ভাগ করে:
        </p>
        <MathBlock tex="\left(-\frac{3}{2\sqrt{3}}\right)x + \left(-\frac{\sqrt{3}}{2\sqrt{3}}\right)y = \frac{2}{2\sqrt{3}} \implies \left(-\frac{\sqrt{3}}{2}\right)x + \left(-\frac{1}{2}\right)y = \frac{1}{\sqrt{3}}" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ৩ (তুলনা ও চতুর্ভাগ নির্ণয়):</strong> অতএব <MathInline tex="p = \frac{1}{\sqrt{3}}" />,{' '}
          <MathInline tex="\cos\alpha = -\frac{\sqrt{3}}{2} < 0" /> এবং <MathInline tex="\sin\alpha = -\frac{1}{2} < 0" />।
          উভয়েই ঋণাত্মক হওয়ায় <MathInline tex="\alpha" /> অবস্থিত <strong>৩য় চতুর্ভাগে</strong>:
        </p>
        <MathBlock tex="\alpha = 180^\circ + 30^\circ = 210^\circ, \qquad p = \frac{1}{\sqrt{3}}" />
      </WorkedBox>

      {/* SECTION 3 */}
      <Heading id="parametric-form">৩. সরলরেখার পরামিতিক সমীকরণ</Heading>

      <p>
        সরলরেখার ওপর যেকোনো বিন্দুর স্থানাঙ্ক <MathInline tex="(x, y)" />-কে একটি মাত্র তৃতীয় চলক বা <strong>পরামিতি (<MathInline tex="t" />)</strong>-এর
        মাধ্যমে প্রকাশ করলে তাকে পরামিতিক সমীকরণ বলে। <MathInline tex="t" /> অপসারণ করলেই কার্তেসীয় সমীকরণ পাওয়া যায়।
      </p>

      <ParametricLineSim isDark={isDark} />

      <Callout type="tip" title="পরামিতিক রেখার দ্রুত ঢাল শর্টকাট">
        <p>
          <MathInline tex="x = x_0 + pt" /> এবং <MathInline tex="y = y_0 + qt" /> হলে সরাসরি ঢাল{' '}
          <strong><MathInline tex="m = \frac{q}{p}" /></strong>। যেমন: <MathInline tex="x = t - 3,\ y = 4t + 1" /> থেকে{' '}
          <MathInline tex="t = x + 3 \implies y = 4(x+3) + 1 = 4x + 13" />, যার ঢাল <MathInline tex="m = \frac{4}{1} = 4" />।
        </p>
      </Callout>

      {/* SECTION 4 */}
      <Heading id="segment-division">৪. প্যাটার্ন ৩: খণ্ডিত অংশের বিভক্তকরণ ও সমত্রিখণ্ডন</Heading>

      <p>
        কোনো সরলরেখা <MathInline tex="\frac{x}{a} + \frac{y}{b} = 1" /> অক্ষদ্বয়কে <MathInline tex="A(a, 0)" /> ও{' '}
        <MathInline tex="B(0, b)" /> বিন্দুতে ছেদ করলে, খণ্ডিত অংশ <MathInline tex="AB" />-এর ওপর অন্তর্বিভক্তকরণ সূত্র প্রয়োগ করে
        সমীকরণ বা মূলবিন্দুগামী সমত্রিখণ্ডন রেখাদ্বয় বের করা হয়।
      </p>

      <TrisectionSim isDark={isDark} />

      <WorkedBox title="বিস্তারিত উদাহরণ (অক্ষদ্বয়ের খণ্ডিত অংশের সমত্রিখণ্ডন — জিরো-স্কিপ সমাধান)">
        <p>
          <strong>প্রশ্ন:</strong> <MathInline tex="x + 3y - 12 = 0" /> সরলরেখার অক্ষদ্বয়ের মধ্যবর্তী খণ্ডিত অংশের সমত্রিখণ্ডন বিন্দুদ্বয়ের সাথে
          মূলবিন্দুর সংযোজক সরলরেখাদ্বয়ের সমীকরণ নির্ণয় করো।
        </p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ১ (ছেদবিন্দু <MathInline tex="A, B" /> নির্ণয়):</strong> সমীকরণটিকে ছেদিতাংশ আকারে সাজাই:
        </p>
        <MathBlock tex="x + 3y = 12 \implies \frac{x}{12} + \frac{y}{4} = 1 \implies A(12, 0) \text{ এবং } B(0, 4)" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ২ (সমত্রিখণ্ডন বিন্দু <MathInline tex="P" /> [১:২] ও <MathInline tex="Q" /> [২:১]):</strong>
        </p>
        <MathBlock tex="P = \left(\frac{1 \cdot 0 + 2 \cdot 12}{1 + 2},\ \frac{1 \cdot 4 + 2 \cdot 0}{1 + 2}\right) = \left(\frac{24}{3},\ \frac{4}{3}\right) = \left(8,\ \frac{4}{3}\right)" />
        <MathBlock tex="Q = \left(\frac{2 \cdot 0 + 1 \cdot 12}{2 + 1},\ \frac{2 \cdot 4 + 1 \cdot 0}{2 + 1}\right) = \left(\frac{12}{3},\ \frac{8}{3}\right) = \left(4,\ \frac{8}{3}\right)" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          <strong>ধাপ ৩ (মূলবিন্দু <MathInline tex="O(0, 0)" /> ও <MathInline tex="P, Q" />-এর সংযোজক রেখাদ্বয়):</strong>
        </p>
        <MathBlock tex="OP:\ y = \frac{4/3}{8}x = \frac{4}{24}x = \frac{1}{6}x \implies x - 6y = 0" />
        <MathBlock tex="OQ:\ y = \frac{8/3}{4}x = \frac{8}{12}x = \frac{2}{3}x \implies 2x - 3y = 0" />
      </WorkedBox>

      {/* SECTION 5 */}
      <Heading id="geometric-apps">৫. সামান্তরিক, ত্রিভুজের ক্ষেত্রফল ও প্যাটার্ন এক্স-রে চিট-শিট</Heading>

      <ParaTriFig />

      <WorkedBox title="বিস্তারিত উদাহরণ: সামান্তরিক OABC ও তিন রেখার ত্রিভুজের ক্ষেত্রফল">
        <p>
          <strong>(ক) সামান্তরিক <MathInline tex="OABC" /> (চিত্র ২ক):</strong> <MathInline tex="OA" /> রেখা <MathInline tex="x" />-অক্ষ বরাবর,{' '}
          <MathInline tex="OC" /> রেখা <MathInline tex="y = 2x" /> এবং <MathInline tex="B(4, 2)" />।
        </p>
        <MathBlock tex="BC \parallel OA \text{ ও } B(4,2) \text{ বিন্দুগামী} \implies BC: y = 2" />
        <MathBlock tex="C = (y = 2x) \cap (y = 2) \implies 2x = 2 \implies x = 1 \implies C(1, 2)" />
        <MathBlock tex="\text{সামান্তরিকের বিপরীত বাহু } OA = CB = 4 - 1 = 3 \implies A(3, 0)" />
        <MathBlock tex="\text{কর্ণ } AC:\ \frac{x - 3}{3 - 1} = \frac{y - 0}{0 - 2} \implies \frac{x - 3}{2} = \frac{y}{-2} \implies x - 3 = -y \implies x + y - 3 = 0" />

        <p className="pt-3 border-t border-[var(--card-border)]">
          <strong>(খ) রেখাত্রয়ের ত্রিভুজ (চিত্র ২খ):</strong> <MathInline tex="y = mx,\ y = m_1x" /> এবং <MathInline tex="y = b" />{' '}
          (<MathInline tex="m_1 > m > 0" />)-এর ছেদবিন্দুগুলো <MathInline tex="O(0,0),\ A\left(\frac{b}{m}, b\right),\ B\left(\frac{b}{m_1}, b\right)" />।
        </p>
        <MathBlock tex="\text{ভূমি } AB = \frac{b}{m} - \frac{b}{m_1} = b\left(\frac{1}{m} - \frac{1}{m_1}\right), \qquad \text{লম্ব উচ্চতা} = b" />
        <MathBlock tex="\Delta = \frac{1}{2} \times AB \times b = \frac{1}{2} \cdot b\left(\frac{1}{m} - \frac{1}{m_1}\right) \cdot b = \frac{b^2}{2}\left(\frac{1}{m} - \frac{1}{m_1}\right) \text{ বর্গএকক}" />
      </WorkedBox>

      <Callout type="analogy" title="লম্ব আকার ও অক্ষত্রিভুজের ক্ষেত্রফল সুপার-সূত্র">
        <p>
          <MathInline tex="x\cos\alpha + y\sin\alpha = p" /> রেখাটি অক্ষদ্বয়ের সাথে যে ত্রিভুজ গঠন করে তার ক্ষেত্রফল:{' '}
          <strong><MathInline tex="\Delta = \frac{1}{2}|(p\sec\alpha)(p\csc\alpha)| = \frac{p^2}{|\sin 2\alpha|}" /></strong>।
          যেমন: <MathInline tex="\Delta = 18,\ \alpha = 45^\circ \implies p^2 = 18\sin 90^\circ = 18 \implies p = 3\sqrt{2} \implies \mathbf{x + y = 6}" />।
        </p>
      </Callout>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>প্রশ্নে কী দেখবে (Signal)</th>
              <th>প্যাটার্ন</th>
              <th>প্রথম পদক্ষেপ (Action)</th>
              <th>কমন ভুল (Trap)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>অক্ষের সমান্তরাল / মূলবিন্দুগামী</td>
              <td className="font-semibold">প্যাটার্ন ০</td>
              <td><MathInline tex="y = \pm b,\ x = \pm a,\ y = mx" /></td>
              <td>নিচে/বামে ঋণাত্মক চিহ্ন ভুলে যাওয়া</td>
            </tr>
            <tr>
              <td>বিন্দু + ঢাল/কোণ বা গ্রাফ</td>
              <td className="font-semibold">প্যাটার্ন ১</td>
              <td><MathInline tex="\theta" /> বের করে <MathInline tex="y - y_1 = m(x - x_1)" /></td>
              <td><MathInline tex="y" />-অক্ষের সাথে কোণে ২ কেস (<MathInline tex="\pm" />) না নেওয়া</td>
            </tr>
            <tr>
              <td>সমরেখতা / ত্রিভুজের মধ্যমা</td>
              <td className="font-semibold">প্যাটার্ন ২</td>
              <td>মধ্যবিন্দু ও দুই-বিন্দু সূত্র</td>
              <td>বিয়োগের ক্রম উল্টে ফেলা</td>
            </tr>
            <tr>
              <td>খণ্ডিত অংশের বিভক্ত / সমত্রিখণ্ডন</td>
              <td className="font-semibold">প্যাটার্ন ৩</td>
              <td><MathInline tex="A(a,0), B(0,b)" /> ধরে <MathInline tex="m_1:m_2" /></td>
              <td><MathInline tex="x" />-অক্ষ ও <MathInline tex="y" />-অক্ষের অনুপাতের দিক গুলিয়ে ফেলা</td>
            </tr>
            <tr>
              <td>ছেদিতাংশ শর্ত / <MathInline tex="\Delta" /> ও <MathInline tex="\alpha" /></td>
              <td className="font-semibold">প্যাটার্ন ৪</td>
              <td><MathInline tex="\frac{x}{a}+\frac{y}{b}=1" /> বা <MathInline tex="\Delta = \frac{p^2}{|\sin 2\alpha|}" /></td>
              <td><MathInline tex="a=0, b=0" /> অবাস্তব মূল বাদ না দেওয়া</td>
            </tr>
            <tr>
              <td>একই সরলরেখা সূচিত করে</td>
              <td className="font-semibold">প্যাটার্ন ৫</td>
              <td><MathInline tex="\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}" /></td>
              <td>ধ্রুবক দুই রেখায় ভিন্ন পাশে রেখে অনুপাত নেওয়া</td>
            </tr>
            <tr>
              <td>কর্ণ / ৩ রেখার ত্রিভুজ / রম্বস</td>
              <td className="font-semibold">প্যাটার্ন ৬</td>
              <td>শীর্ষ বের করা বা <MathInline tex="(x_1 \pm r\cos\theta, y_1 \pm r\sin\theta)" /></td>
              <td>রম্বসের ২য় কর্ণে লম্ব ঢাল <MathInline tex="-1/m" /> না নেওয়া</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 6 */}
      <Heading id="graph-plotting">৬. লেখচিত্রে সরলরেখা উপস্থাপন ও গ্রাফ চেনা</Heading>

      <p>
        দুই চলকের একঘাত সমীকরণ <MathInline tex="ax + by + c = 0" /> (<MathInline tex="a \neq 0, b \neq 0" />) একটি <strong>যোগাশ্রী ফাংশন (Linear Function)</strong>{' '}
        এবং <strong>এক-এক (One-to-One)</strong>। সরলরেখার লেখচিত্র আঁকতে ন্যূনতম <strong>দুইটি বিন্দু</strong> প্রয়োজন।
      </p>

      <GraphLabSim isDark={isDark} />

      {/* SECTION 7: QUIZ */}
      <Heading id="quiz">৭. নিজেকে যাচাই করুন (২৫টি MCQ)</Heading>
      <QuizSection questions={LECTURE_07_QUIZ} title="লেকচার ৭ কুইজ — সাধারণ সমীকরণ, রূপান্তর ও লেখচিত্র" />
    </article>
  );
}
