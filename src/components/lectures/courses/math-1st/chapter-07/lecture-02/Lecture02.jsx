"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import CompoundRectSim from './animations/CompoundRectSim.jsx';
import AngleBuilderSim from './animations/AngleBuilderSim.jsx';
import TanMagicSim from './animations/TanMagicSim.jsx';
import ComponendoXRaySim from './animations/ComponendoXRaySim.jsx';
import { LECTURE_02_QUIZ } from './quizData.js';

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

export default function Lecture02({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Clean Minimal Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ২</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          যৌগিক কোণের ত্রিকোণমিতিক অনুপাত ও ৭-প্যাটার্ন এক্স-রে সিস্টেম
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="intro">১. যৌগিক কোণ কী? এবং সবচেয়ে বড় ভুল</Heading>

      <p>
        দুই বা ততোধিক কোণের যোগফল বা বিয়োগফলকে <strong>যৌগিক কোণ (Compound Angle)</strong> বলে। যেমন:{' '}
        <MathInline tex="A + B" />, <MathInline tex="A - B" />, <MathInline tex="A + B + C" />,{' '}
        <MathInline tex="A - B + C" /> ইত্যাদি।
      </p>

      <Callout type="warning" title="সবচেয়ে কমন ভুল: sin(A + B) ≠ sin A + sin B">
        <p>
          বীজগণিতে <MathInline tex="k(A+B) = kA + kB" /> হলেও ত্রিকোণমিতিতে <MathInline tex="\sin" /> কোনো সংখ্যা নয়,
          বরং একটি ফাংশন। যাচাই করো: <MathInline tex="A = 30^\circ, B = 60^\circ" /> হলে বামপক্ষ{' '}
          <MathInline tex="\sin(30^\circ+60^\circ) = \sin 90^\circ = 1" />, কিন্তু ডানপক্ষ{' '}
          <MathInline tex="\sin 30^\circ + \sin 60^\circ = 0.5 + 0.866 = 1.366 > 1" /> (যা অসম্ভব!)।
        </p>
      </Callout>

      {/* SECTION 2 */}
      <Heading id="sin-cos-proof">২. sin(A ± B) এবং cos(A ± B)-এর সম্পূর্ণ জ্যামিতিক প্রমাণ</Heading>

      <p>
        একটি মাত্র আয়তক্ষেত্র <MathInline tex="PQRS" />-এর ভেতর অতিভুজ <MathInline tex="QT = 1" /> একক বসালেই{' '}
        <MathInline tex="\sin(A+B)" /> এবং <MathInline tex="\cos(A+B)" /> দুটি সূত্রই সরাসরি চোখে দেখা যায়! নিচের লাইভ
        সিমুলেশনে <MathInline tex="A" /> ও <MathInline tex="B" /> স্লাইডার সরিয়ে দেখো:
      </p>

      {/* Co-located Visual #1 */}
      <CompoundRectSim isDark={isDark} />

      <WorkedBox title="জ্যামিতিক প্রমাণ ক (আয়তক্ষেত্র পদ্ধতি): sin(A+B) ও cos(A+B)">
        <p>
          <strong>অঙ্কন:</strong> ধরি, <MathInline tex="PQRS" /> আয়তক্ষেত্রে <MathInline tex="\triangle QOT" /> একটি
          সমকোণী ত্রিভুজ, যেখানে <MathInline tex="\angle TOQ = 90^\circ" />, <MathInline tex="\angle OQT = A" />,{' '}
          <MathInline tex="\angle OQP = B" /> এবং অতিভুজ <MathInline tex="QT = 1" /> একক।
        </p>
        <p>
          <strong>কোণ যাচাই:</strong> <MathInline tex="\triangle OPQ" />-এ <MathInline tex="\angle POQ = 90^\circ - B" />।
          তাই সরলকোণ থেকে <MathInline tex="\angle TOS = 180^\circ - 90^\circ - (90^\circ - B) = B" />। আবার নিচে{' '}
          <MathInline tex="\angle TQR = 90^\circ - (A + B)" />, তাই <MathInline tex="\angle QTR = A + B" />।
        </p>
        <p><strong>চারটি বাহুর দৈর্ঘ্য নির্ণয়:</strong></p>
        <MathBlock tex="\triangle QOT \text{ হতে: } OT = QT\sin A = \sin A, \qquad OQ = QT\cos A = \cos A" />
        <MathBlock tex="\triangle OPQ \text{ হতে: } OP = OQ\sin B = \cos A\sin B, \qquad PQ = OQ\cos B = \cos A\cos B" />
        <MathBlock tex="\triangle OST \text{ হতে: } OS = OT\cos B = \sin A\cos B, \qquad ST = OT\sin B = \sin A\sin B" />
        <p>
          <strong>চূড়ান্ত প্রমাণ:</strong> আয়তক্ষেত্রের বিপরীত বাহু সমান (<MathInline tex="QR = PS = OS + OP" /> এবং{' '}
          <MathInline tex="RS = PQ" />), তাই <MathInline tex="\triangle QTR" /> হতে:
        </p>
        <MathBlock tex="\sin(A + B) = \frac{QR}{QT} = \frac{PS}{1} = OS + OP = \sin A\cos B + \cos A\sin B" />
        <MathBlock tex="\cos(A + B) = \frac{TR}{QT} = \frac{RS - ST}{1} = PQ - ST = \cos A\cos B - \sin A\sin B" />
      </WorkedBox>

      <WorkedBox title="জ্যামিতিক প্রমাণ খ (মূল লম্ব-অঙ্কন পদ্ধতি) ও বিয়োগসূত্র">
        <p>
          <strong>অঙ্কন:</strong> ধরি, ঘূর্ণায়মান রশ্মি <MathInline tex="\angle XOY = A" /> এবং একই দিকে আরও ঘুরে{' '}
          <MathInline tex="\angle YOZ = B" /> কোণ তৈরি করে (<MathInline tex="\angle XOZ = A+B < 90^\circ" />)।{' '}
          <MathInline tex="OZ" />-এর ওপর <MathInline tex="P" /> বিন্দু নিয়ে <MathInline tex="OX" /> ও{' '}
          <MathInline tex="OY" />-এর ওপর যথাক্রমে <MathInline tex="PQ" /> ও <MathInline tex="PR" /> লম্ব আঁকি। এবার{' '}
          <MathInline tex="R" /> থেকে <MathInline tex="OX" /> ও <MathInline tex="PQ" />-এর ওপর যথাক্রমে{' '}
          <MathInline tex="RS" /> ও <MathInline tex="RT" /> লম্ব আঁকি।
        </p>
        <p>
          যেহেতু <MathInline tex="RT \parallel OX" />, তাই একান্তর <MathInline tex="\angle TRO = \angle XOR = A" />,
          এবং <MathInline tex="\triangle PRT" />-এ <MathInline tex="\angle RPT = 90^\circ - \angle PRT = \angle TRO = A" />।
          এখন <MathInline tex="\triangle POQ" /> হতে (<MathInline tex="TQ = RS, QS = RT" />):
        </p>
        <MathBlock tex="\sin(A+B) = \frac{PQ}{OP} = \frac{RS + PT}{OP} = \frac{RS}{OR}\cdot\frac{OR}{OP} + \frac{PT}{PR}\cdot\frac{PR}{OP} = \sin A\cos B + \cos A\sin B" />
        <MathBlock tex="\cos(A+B) = \frac{OQ}{OP} = \frac{OS - TR}{OP} = \frac{OS}{OR}\cdot\frac{OR}{OP} - \frac{TR}{PR}\cdot\frac{PR}{OP} = \cos A\cos B - \sin A\sin B" />
        <p className="pt-2 border-t border-[var(--card-border)]">
          <strong>বিয়োগসূত্র (<MathInline tex="B" />-এর স্থানে <MathInline tex="-B" /> বসিয়ে):</strong> যেহেতু{' '}
          <MathInline tex="\cos(-B) = \cos B" /> ও <MathInline tex="\sin(-B) = -\sin B" />, তাই:
        </p>
        <MathBlock tex="\sin(A - B) = \sin A\cos B - \cos A\sin B, \qquad \cos(A - B) = \cos A\cos B + \sin A\sin B" />
      </WorkedBox>

      <Callout type="analogy" title="মনে রাখার সহজ ছন্দ: sin ভদ্র, cos উল্টো-স্বভাবের!">
        <p>
          <strong><MathInline tex="\sin" /> মিশুক ও সৎ:</strong> <MathInline tex="\cos" />-এর সাথে মিশে থাকে (
          <MathInline tex="\sin\cos, \cos\sin" />) এবং চিহ্ন ঠিক রাখে (<MathInline tex="+ \to +, - \to -" />)।
        </p>
        <p>
          <strong><MathInline tex="\cos" /> উল্টো-স্বভাবের:</strong> আগে নিজেরা বসে (<MathInline tex="\cos\cos" />),
          পরে <MathInline tex="\sin\sin" />, আর মাঝের চিহ্ন <strong>উল্টে দেয়</strong> (<MathInline tex="+ \to -, - \to +" />)।
        </p>
      </Callout>

      {/* SECTION 3 */}
      <Heading id="tan-cot-proof">৩. tan(A ± B), cot(A ± B)-এর প্রমাণ ও অজানা কোণের মান</Heading>

      <WorkedBox title="সম্পূর্ণ প্রমাণ: tan(A ± B) এবং cot(A ± B)">
        <p>
          <strong>১. <MathInline tex="\tan(A \pm B)" />:</strong> লব ও হরের প্রতিটি পদকে{' '}
          <MathInline tex="\cos A\cos B" /> দিয়ে ভাগ করি:
        </p>
        <MathBlock tex="\tan(A \pm B) = \frac{\sin A\cos B \pm \cos A\sin B}{\cos A\cos B \mp \sin A\sin B} = \frac{\frac{\sin A\cos B}{\cos A\cos B} \pm \frac{\cos A\sin B}{\cos A\cos B}}{\frac{\cos A\cos B}{\cos A\cos B} \mp \frac{\sin A\sin B}{\cos A\cos B}} = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B}" />
        <p>
          <strong>২. <MathInline tex="\cot(A \pm B)" />:</strong> লব ও হরের প্রতিটি পদকে{' '}
          <MathInline tex="\sin A\sin B" /> দিয়ে ভাগ করি:
        </p>
        <MathBlock tex="\cot(A + B) = \frac{\cot A\cot B - 1}{\cot B + \cot A}, \qquad \cot(A - B) = \frac{\cot A\cot B + 1}{\cot B - \cot A}" />
      </WorkedBox>

      <Callout type="warning" title="কমন ভুল: cot(A − B)-এর হরে cot B − cot A!">
        <p>
          বেশিরভাগ শিক্ষার্থী <MathInline tex="\cot(A - B)" />-এর নিচে ভুলে <MathInline tex="\cot A - \cot B" /> লিখে
          ফেলে—কিন্তু সঠিকটি হলো <strong><MathInline tex="\cot B - \cot A" /></strong>! (সন্দেহ হলে{' '}
          <MathInline tex="\cot(A - B) = \frac{1}{\tan(A - B)}" /> দিয়ে করলে কখনোই চিহ্ন ভুল হবে না।)
        </p>
      </Callout>

      {/* Co-located Visual #2 */}
      <AngleBuilderSim />

      {/* SECTION 4 */}
      <Heading id="corollaries">৪. ৫টি মহা-গুরুত্বপূর্ণ অনুসিদ্ধান্ত (সম্পূর্ণ প্রমাণসহ)</Heading>

      <WorkedBox title="বর্গ-বিয়োগফল ও তিন-কোণের সূত্র (সরাসরি অঙ্কে প্রয়োগযোগ্য)">
        <p><strong>অনুসিদ্ধান্ত ১:</strong></p>
        <MathBlock tex="\begin{aligned}\sin(A+B)\sin(A-B) &= (\sin A\cos B + \cos A\sin B)(\sin A\cos B - \cos A\sin B) \\ &= \sin^2 A\cos^2 B - \cos^2 A\sin^2 B = \sin^2 A(1-\sin^2 B) - (1-\sin^2 A)\sin^2 B \\ &= \sin^2 A - \sin^2 B = \cos^2 B - \cos^2 A\end{aligned}" />
        <p><strong>অনুসিদ্ধান্ত ২:</strong></p>
        <MathBlock tex="\cos(A+B)\cos(A-B) = \cos^2 A\cos^2 B - \sin^2 A\sin^2 B = \cos^2 A - \sin^2 B = \cos^2 B - \sin^2 A = \cos^2 A + \cos^2 B - 1" />
        <p><strong>অনুসিদ্ধান্ত ৩, ৪ ও ৫ (তিনটি কোণ <MathInline tex="A+B+C" />):</strong></p>
        <MathBlock tex="\sin(A+B+C) = \cos A\cos B\cos C(\tan A + \tan B + \tan C - \tan A\tan B\tan C)" />
        <MathBlock tex="\cos(A+B+C) = \cos A\cos B\cos C(1 - \tan B\tan C - \tan C\tan A - \tan A\tan B)" />
        <MathBlock tex="\tan(A+B+C) = \frac{\tan A + \tan B + \tan C - \tan A\tan B\tan C}{1 - \tan B\tan C - \tan C\tan A - \tan A\tan B}" />
      </WorkedBox>

      {/* SECTION 5 */}
      <Heading id="pattern-1-2">৫. প্যাটার্ন ১ ও ২: জোড়া ত্রিভুজ এবং ডিগ্রি-মিনিটের মুখোশ খোলা</Heading>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>প্যাটার্ন ১ (সরাসরি সূত্র ও জোড়া ত্রিভুজ):</strong> <MathInline tex="15^\circ, 75^\circ, 105^\circ" />{' '}
          থাকলে <MathInline tex="45^\circ \pm 30^\circ" /> ভাঙো। আর দুটি সূক্ষ্মকোণের অনুপাত (<MathInline tex="\cos A = \frac{4}{5}, \sin B = \frac{5}{13}" />)
          থাকলে দুটি পাইথাগোরীয় ত্রিভুজ এঁকে মান বসাও।
        </li>
        <li>
          <strong>প্যাটার্ন ২ (ছদ্মবেশী রিভার্স-সূত্র):</strong> ডিগ্রি-মিনিটের অদ্ভুত কোণ দেখলেই মনে রাখো{' '}
          <strong><MathInline tex="1^\circ = 60'" /></strong>, তাই <MathInline tex="90^\circ = 89^\circ 60'" /> এবং{' '}
          <MathInline tex="180^\circ = 179^\circ 60'" />। যে দুটি কোণের যোগফল <MathInline tex="90^\circ" /> বা{' '}
          <MathInline tex="180^\circ" />, তার একটির মুখোশ খুললেই উল্টো সূত্র মিলে যাবে!
        </li>
      </ul>

      <WorkedBox title="বিস্তারিত উদাহরণ (প্যাটার্ন ২ — ডিগ্রি-মিনিটের মুখোশ খোলা)">
        <p><strong>প্রশ্ন:</strong> <MathInline tex="\sin 78^\circ 19' \cos 18^\circ 19' - \sin 11^\circ 41' \sin 18^\circ 19'" />-এর মান নির্ণয় করো।</p>
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          লক্ষ করো: <MathInline tex="78^\circ 19' + 11^\circ 41' = 89^\circ 60' = 90^\circ" />! তাই{' '}
          <MathInline tex="11^\circ 41' = 90^\circ - 78^\circ 19'" /> বসাই:
        </p>
        <MathBlock tex="\sin 11^\circ 41' = \sin(90^\circ - 78^\circ 19') = \cos 78^\circ 19'" />
        <MathBlock tex="\text{প্রদত্ত রাশি} = \sin 78^\circ 19'\cos 18^\circ 19' - \cos 78^\circ 19'\sin 18^\circ 19' = \sin(78^\circ 19' - 18^\circ 19') = \sin 60^\circ = \frac{\sqrt{3}}{2}" />
      </WorkedBox>

      {/* SECTION 6 */}
      <Heading id="pattern-3">৬. প্যাটার্ন ৩: সরাসরি বিস্তার, sin/cos রূপান্তর ও বর্গ-অনুসিদ্ধান্ত</Heading>

      <p>
        বামপক্ষে <MathInline tex="\tan/\cot" />-এর যোগ-বিয়োগ অথচ ডানপক্ষে <MathInline tex="\sin, \cos" /> বা{' '}
        <MathInline tex="\sin^2 A - \sin^2 B" /> থাকলে সাথে সাথে <MathInline tex="\frac{\sin}{\cos}" /> বা{' '}
        <MathInline tex="\frac{\cos}{\sin}" /> ভেঙে ল.সা.গু করো! আর ভগ্নাংশের লবে <MathInline tex="\sin(B-C)" /> ও
        হরে <MathInline tex="\cos B\cos C" /> থাকলে বিস্তার করে আলাদা ভাগ করলেই টেলিস্কোপিং হয়ে ০ আসে।
      </p>

      <WorkedBox title="বিস্তারিত উদাহরণ (প্যাটার্ন ৩)">
        <p><strong>প্রশ্ন:</strong> প্রমাণ করো যে, <MathInline tex="\cot(A+B) + \cot(A-B) = \frac{\sin 2A}{\sin^2 A - \sin^2 B}" />।</p>
        <MathBlock tex="\text{বামপক্ষ} = \frac{\cos(A+B)}{\sin(A+B)} + \frac{\cos(A-B)}{\sin(A-B)} = \frac{\sin(A-B)\cos(A+B) + \cos(A-B)\sin(A+B)}{\sin(A+B)\sin(A-B)}" />
        <p className="text-xs sm:text-sm text-[var(--muted)]">
          লবে সরাসরি <MathInline tex="\sin(X+Y)" /> সূত্র এবং হরে অনুসিদ্ধান্ত <MathInline tex="\sin(A+B)\sin(A-B) = \sin^2 A - \sin^2 B" /> বসাই:
        </p>
        <MathBlock tex="= \frac{\sin\{(A-B)+(A+B)\}}{\sin^2 A - \sin^2 B} = \frac{\sin 2A}{\sin^2 A - \sin^2 B} = \text{ডানপক্ষ}" />
      </WorkedBox>

      {/* SECTION 7 */}
      <Heading id="pattern-4-5">৭. প্যাটার্ন ৪ ও ৫: ম্যাজিক tan (A+B=C) এবং ৪৫° হ্যাক</Heading>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>প্যাটার্ন ৪ (ম্যাজিক <MathInline tex="\tan" />):</strong> তিনটি কোণের <MathInline tex="\tan" /> থাকলে
          এবং দুটোর যোগফল তৃতীয়টির সমান (অথবা <MathInline tex="45^\circ" />) হলে, <strong>বড় কোণ = ছোট দুটির যোগফল</strong>{' '}
          লিখে উভয় পক্ষে <MathInline tex="\tan" /> নিয়ে আর-গুণন করো!
        </li>
        <li>
          <strong>প্যাটার্ন ৫ (<MathInline tex="45^\circ" /> হ্যাক):</strong> লব ও হরে{' '}
          <MathInline tex="\frac{\cos\theta \pm \sin\theta}{\cos\theta \mp \sin\theta}" /> দেখলে লব ও হরকে{' '}
          <MathInline tex="\cos\theta" /> দিয়ে ভাগ করে <MathInline tex="1 = \tan 45^\circ" /> বসালেই সরাসরি{' '}
          <strong><MathInline tex="\tan(45^\circ \pm \theta)" /></strong>!
        </li>
      </ul>

      {/* Co-located Visual #3 */}
      <TanMagicSim />

      {/* SECTION 8 */}
      <Heading id="pattern-6-7">৮. প্যাটার্ন ৬ ও ৭: বিয়োজন-যোজন, উচ্চতর প্রমাণ ও মাস্টার চিট-শিট</Heading>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>প্যাটার্ন ৬ (<MathInline tex="\tan/\cot" /> উল্টো সম্পর্ক ও <MathInline tex="A+B+C=\pi" />):</strong>{' '}
          <MathInline tex="\cot\alpha \pm \cot\beta" />-কে <MathInline tex="\frac{1}{\tan}" /> বানিয়ে ল.সা.গু করলেই{' '}
          <MathInline tex="\tan\alpha\tan\beta" /> বের হয়। আর <MathInline tex="\cos\alpha\cos\beta - \sin\alpha\sin\beta = 1" />{' '}
          থাকলে সাথে সাথে <MathInline tex="\cos(\alpha+\beta) = 1 \implies \alpha = -\beta" />!
        </li>
        <li>
          <strong>প্যাটার্ন ৭ (বিস্তার, বিয়োজন-যোজন ও ভর্তি-ক্লাসিক):</strong> বাইরে <MathInline tex="a, b" /> সহগ থাকলে
          বিস্তার করে চলক আলাদা করো; <MathInline tex="\frac{k-1}{k+1}" /> দেখলে <MathInline tex="\frac{\sin\theta\cos\varphi}{\cos\theta\sin\varphi} = \frac{k}{1}" />{' '}
          লিখে <strong>বিয়োজন-যোজন</strong> করো!
        </li>
      </ul>

      {/* Co-located Visual #4 */}
      <ComponendoXRaySim />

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
              <td><MathInline tex="15^\circ, 75^\circ, 105^\circ" /> বা ২ অনুপাত</td>
              <td className="font-semibold">প্যাটার্ন ১</td>
              <td><MathInline tex="45^\circ \pm 30^\circ" /> বা ২টি সমকোণী ত্রিভুজ</td>
              <td><MathInline tex="\cot(A-B)" />-এর হরে <MathInline tex="\cot B - \cot A" /></td>
            </tr>
            <tr>
              <td>ডিগ্রি-মিনিট বা <MathInline tex="(x+120^\circ)" /></td>
              <td className="font-semibold">প্যাটার্ন ২</td>
              <td><MathInline tex="90^\circ = 89^\circ 60'" /> দিয়ে মুখোশ খোলো</td>
              <td>মিনিট যোগে <MathInline tex="60' = 1^\circ" /> ভুলে <MathInline tex="100" /> ধরা</td>
            </tr>
            <tr>
              <td><MathInline tex="\tan/\cot" /> যোগ <MathInline tex="\to \sin/\cos" /></td>
              <td className="font-semibold">প্যাটার্ন ৩</td>
              <td><MathInline tex="\sin/\cos" /> ভেঙে ল.সা.গু / আলাদা ভাগ</td>
              <td>হরে <MathInline tex="\sin^2 A - \sin^2 B" /> অনুসিদ্ধান্ত না চেনা</td>
            </tr>
            <tr>
              <td>৩টি <MathInline tex="\tan" /> (<MathInline tex="A+B=C" /> বা <MathInline tex="45^\circ" />)</td>
              <td className="font-semibold">প্যাটার্ন ৪</td>
              <td>বড় কোণ <MathInline tex="= A+B \to \tan \to" /> আর-গুণন</td>
              <td><MathInline tex="\tan 70^\circ \tan 20^\circ = 1" /> না দেখা</td>
            </tr>
            <tr>
              <td><MathInline tex="\frac{\cos\theta \pm \sin\theta}{\cos\theta \mp \sin\theta}" /></td>
              <td className="font-semibold">প্যাটার্ন ৫</td>
              <td><MathInline tex="\cos\theta" /> দিয়ে ভাগ <MathInline tex="\to \tan(45^\circ \pm \theta)" /></td>
              <td><MathInline tex="\sin 75^\circ, \sin 15^\circ" />-এ আগে <MathInline tex="90^\circ-\theta" /></td>
            </tr>
            <tr>
              <td><MathInline tex="\cot\alpha+\cot\beta = a" />, <MathInline tex="\cos(\alpha+\beta)=1" /></td>
              <td className="font-semibold">প্যাটার্ন ৬</td>
              <td><MathInline tex="\tan\alpha\tan\beta = \frac{b}{a}" /> বা <MathInline tex="\alpha = -\beta" /></td>
              <td><MathInline tex="\cos(\alpha+\beta)=1" />-কে চিনতে না পারা</td>
            </tr>
            <tr>
              <td><MathInline tex="\frac{k-1}{k+1}" /> বা <MathInline tex="a\cos(x+\alpha)" /></td>
              <td className="font-semibold">প্যাটার্ন ৭</td>
              <td>বিস্তার করে আলাদা / বিয়োজন-যোজন</td>
              <td>রিভার্স-<MathInline tex="\tan" /> না দেখে অযথা বিস্তার</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 9: QUIZ */}
      <Heading id="quiz">৯. নিজেকে যাচাই করুন (২৫টি MCQ)</Heading>
      <QuizSection questions={LECTURE_02_QUIZ} title="যৌগিক কোণ ও ৭-প্যাটার্ন কুইজ" />
    </article>
  );
}
