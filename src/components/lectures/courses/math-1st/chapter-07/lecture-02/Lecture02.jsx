"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import CompoundRectSim from './animations/CompoundRectSim.jsx';
import AngleBuilderSim from './animations/AngleBuilderSim.jsx';
import LitmusXRaySim from './animations/LitmusXRaySim.jsx';
import TanMagicSim from './animations/TanMagicSim.jsx';
import ComponendoXRaySim from './animations/ComponendoXRaySim.jsx';
import { LECTURE_02_QUIZ } from './quizData.js';
import { PATTERN_DEEP_GUIDES } from './patternGuideData.js';

function MathSpanText({ text }) {
  if (!text) return null;
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <>
      {parts.map((part, idx) =>
        part.startsWith('$') && part.endsWith('$') && part.length > 2 ? (
          <MathInline key={idx} tex={part.slice(1, -1)} />
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

function RichMathText({ text }) {
  if (!text) return null;
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="text-[var(--fg)] font-semibold">
              <MathSpanText text={part.slice(2, -2)} />
            </strong>
          );
        }
        return <MathSpanText key={idx} text={part} />;
      })}
    </>
  );
}

function PatternDeepSection({ guide, afterSlot }) {
  return (
    <section id={guide.id} className="scroll-mt-16 pt-7 pb-5 border-b border-[var(--card-border)] space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b-2 border-[var(--fg)]/15">
        <h3 className="text-lg sm:text-xl font-bold text-[var(--fg)]">{guide.title}</h3>
        <span className="text-xs font-semibold text-[var(--muted)]">
          {guide.gate} · {guide.range}
        </span>
      </div>

      {/* 1. Why it works (Deep Simple Intuition) */}
      <div className="space-y-2 text-[15.5px] sm:text-base leading-relaxed text-[var(--fg)]">
        <div className="font-bold text-[var(--primary)]">সহজ ভাষায় বুঝে নাও (কেন এটা কাজ করে):</div>
        {guide.why.map((para, i) => (
          <p key={i} className="text-[var(--fg)]/95">
            <RichMathText text={para} />
          </p>
        ))}
      </div>

      {/* 2. Litmus Test & Roadmap side-by-side on desktop (open left-rail, zero nested boxes) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 pt-1">
        <div className="pl-3.5 border-l-2 border-[var(--primary)] space-y-1.5 text-[14.5px] sm:text-[15.5px]">
          <div className="font-bold text-[var(--primary)]">কী দেখে চিনবে (৫ সেকেন্ড টেস্ট):</div>
          <ul className="list-disc pl-4 space-y-1.5 text-[var(--muted)]">
            {guide.litmus.map((item, i) => (
              <li key={i}>
                <RichMathText text={item} />
              </li>
            ))}
          </ul>
        </div>

        <div className="pl-3.5 border-l-2 border-[var(--success)] space-y-1.5 text-[14.5px] sm:text-[15.5px]">
          <div className="font-bold text-[var(--success)]">ধাপে ধাপে কী করবে:</div>
          <ul className="list-disc pl-4 space-y-1.5 text-[var(--muted)]">
            {guide.roadmap.map((item, i) => (
              <li key={i}>
                <RichMathText text={item} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3. Common Trap */}
      <div className="pl-3.5 border-l-2 border-[var(--warning)] text-[14.5px] sm:text-[15.5px] text-[var(--muted)] leading-relaxed">
        <strong className="text-[var(--warning)]">কমন ভুল ও বাঁচার উপায়: </strong>
        <RichMathText text={guide.trap} />
      </div>

      {/* 4. Co-located Interactive Simulation (if assigned to this pattern) */}
      {afterSlot}

      {/* 5. Inline Zero-Skip Worked Example(s) — Demo 3 Split on Desktop */}
      <div className="space-y-4 pt-1">
        {guide.examples.map((ex, eIdx) => (
          <div key={eIdx} className="pt-3 border-t border-dashed border-[var(--card-border)] space-y-2">
            <div className="text-sm font-bold text-[var(--primary)]">{ex.label}</div>
            <div className="font-semibold text-[15.5px] sm:text-base text-[var(--fg)] leading-relaxed">
              প্রশ্ন: <RichMathText text={ex.q} />
            </div>
            <div className="text-sm sm:text-[15px] text-[var(--muted)]">
              <strong className="text-[var(--fg)]">চেনার কারণ: </strong>
              <RichMathText text={ex.check} />
            </div>
            <div className="border-t border-[var(--card-border)]/70 divide-y divide-dashed divide-[var(--card-border)]/80">
              {ex.steps.map((st, sIdx) => (
                <div
                  key={sIdx}
                  className="py-1.5 sm:py-2 md:grid md:grid-cols-[minmax(200px,35%)_1fr] md:gap-4 md:items-center"
                >
                  <div className="text-sm text-[var(--muted)] leading-relaxed md:pr-4 md:border-r md:border-[var(--card-border)]">
                    <RichMathText text={st.note} />
                  </div>
                  <MathBlock tex={st.tex} className="!my-0 !py-0.5 text-[15px] sm:text-base" />
                </div>
              ))}
            </div>
            <div className="pt-1 flex items-center justify-between gap-2 text-sm">
              <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                <span className="font-bold text-[var(--success)]">উত্তর:</span>
                <span className="font-semibold text-[var(--fg)] overflow-x-auto">
                  <MathInline tex={ex.ans} />
                </span>
              </div>
              <span className="text-[var(--muted)] select-none shrink-0" aria-hidden="true">∎</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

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

export default function Lecture02({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Clean Minimal Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ২</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          যৌগিক কোণের ত্রিকোণমিতিক অনুপাত ও ১১-প্যাটার্ন লিটমাস এক্স-রে সিস্টেম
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

      {/* SECTION 5: 3-GATE LITMUS SYSTEM */}
      <Heading id="litmus-system">৫. ৩-গেটের ওভারশিওর লিটমাস টেস্ট সিস্টেম</Heading>

      <p>
        যৌগিক কোণের যেকোনো প্রশ্ন হাতে পেয়ে মুখস্থ বা অনুমান নয়—মাত্র <strong>৩টি মূল গেট</strong> ও কয়েকটি{' '}
        <strong>হ্যাঁ/না লিটমাস টেস্ট</strong> চালালেই ৫ সেকেন্ডে ১০০% ওভারশিওর হয়ে যাবে অঙ্কটি ঠিক কোন পদ্ধতিতে করতে হবে:
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>গেট ১ — “মান নির্ণয় করো”</strong> (কোনো “যদি” শর্ত বা ডানপক্ষ নেই) → শুধু{' '}
          <strong>প্যাটার্ন ১</strong> (একক অচেনা কোণ / জোড়া ত্রিভুজ) অথবা <strong>প্যাটার্ন ২</strong> (মুখোশ খুলে উল্টো সংকোচন)।
        </li>
        <li>
          <strong>গেট ২ — সরাসরি প্রমাণ (<MathInline tex="\text{বামপক্ষ} = \text{ডানপক্ষ}" />)</strong> → শুধু{' '}
          <strong>প্যাটার্ন ২, ৩, ৪, ৫, ৬, ৭</strong>।
        </li>
        <li>
          <strong>গেট ৩ — শর্তসাপেক্ষ প্রমাণ (“যদি … হয়, তবে প্রমাণ করো”)</strong> → শুধু{' '}
          <strong>প্যাটার্ন ২(খ), ৪, ৫, ৮, ৯, ১০, ১১</strong>।
        </li>
      </ul>

      {/* Co-located Visual #3: Interactive 3-Gate Litmus Decision Tree */}
      <LitmusXRaySim />

      {/* DEEP 11-PATTERN PLAYBOOK — EACH PATTERN WITH FULL EXPLANATION + INLINE WORKED EXAMPLE */}
      {PATTERN_DEEP_GUIDES.map((guide) => {
        let afterSlot = null;
        if (guide.id === 'pat-7') afterSlot = <TanMagicSim />;
        if (guide.id === 'pat-10') afterSlot = <ComponendoXRaySim />;
        return <PatternDeepSection key={guide.id} guide={guide} afterSlot={afterSlot} />;
      })}

      {/* SECTION 6: CONFUSION BREAKERS & MASTER TABLE */}
      <Heading id="confusion-breakers">৬. ৪টি কনফিউশন ব্রেকার ও ১১-প্যাটার্ন মাস্টার চিট-শিট</Heading>

      <Callout type="tip" title="৪টি কনফিউশন ব্রেকার (যেখানে দুটি প্যাটার্ন গুলিয়ে যেতে পারে)">
        <p>
          <strong>১. প্যাটার্ন ৪ বনাম ৫ বনাম ৮:</strong> ভগ্নাংশের লবে যৌগিক <MathInline tex="\sin" /> ও হরে একক গুণফল → <strong>প্যাটার্ন ৪</strong> (আলাদা ভাগ); বামপক্ষে <MathInline tex="\tan/\cot" /> ও ডানপক্ষে <MathInline tex="\sin/\cos" /> → <strong>প্যাটার্ন ৫</strong> (<MathInline tex="\frac{\sin}{\cos}" /> ল.সা.গু); উত্তরে সরাসরি <MathInline tex="\tan(\alpha \pm \beta)" /> → <strong>প্যাটার্ন ৮</strong>।
        </p>
        <p>
          <strong>২. প্যাটার্ন ২ বনাম ৬:</strong> ভগ্নাংশ <MathInline tex="\frac{\tan A\pm\tan B}{1\mp\tan A\tan B}" /> প্রশ্নেই দেওয়া থাকলে → <strong>প্যাটার্ন ২</strong> (গুটিয়ে লেখো); ভগ্নাংশ না থেকে ৩টি <MathInline tex="\tan" /> সমীকরণে থাকলে → <strong>প্যাটার্ন ৬</strong> (নিজে <MathInline tex="C=A+B" /> ধরে <MathInline tex="\tan" /> নিয়ে আর-গুণন)।
        </p>
        <p>
          <strong>৩. প্যাটার্ন ৯(ক) বনাম ৯(খ):</strong> যৌগিক কোণ <strong>শর্তে</strong> থাকলে বিস্তার করে ভাগ (৯ক); আর যৌগিক কোণ <strong>উত্তরে</strong> থাকলে আর-গুণন করে <MathInline tex="a, b" /> কমন (৯খ)।
        </p>
        <p>
          <strong>৪. প্যাটার্ন ২ বনাম ৩:</strong> <MathInline tex="\square\cdot\square \pm \square\cdot\square" /> কাঠামো থাকলে কখনো বিস্তার নয় (<strong>প্যাটার্ন ২</strong>); আলাদা <MathInline tex="\cos(120^\circ \pm A)" /> বা <MathInline tex="\cos(45^\circ \pm A)" /> থাকলে সরাসরি বিস্তার (<strong>প্যাটার্ন ৩</strong>)।
        </p>
      </Callout>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>প্যাটার্ন</th>
              <th>ওভারশিওর লিটমাস টেস্ট (৫ সেকেন্ড)</th>
              <th>প্রথম পদক্ষেপ (Action)</th>
              <th>সতর্কতা (Trap)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">১. একক কোণ ও ত্রিভুজ</td>
              <td><MathInline tex="15^\circ, 75^\circ, 105^\circ, 195^\circ, 375^\circ" /> বা ২ অনুপাত</td>
              <td><MathInline tex="45^\circ \pm 30^\circ" /> বা ২টি সমকোণী ত্রিভুজ</td>
              <td><MathInline tex="\cot(A-B)" />-এর হরে <MathInline tex="\cot B - \cot A" /></td>
            </tr>
            <tr>
              <td className="font-semibold">২. উল্টো সংকোচন</td>
              <td><MathInline tex="\square\cdot\square \pm \square\cdot\square" />, ডিগ্রি-মিনিট, বা <MathInline tex="\cos(\alpha+\beta)=1" /></td>
              <td><MathInline tex="90^\circ/180^\circ/360^\circ" /> মুখোশ খুলে গুটিয়ে নাও</td>
              <td>মিনিট যোগে <MathInline tex="60'=1^\circ" />; অযথা বিস্তার নয়</td>
            </tr>
            <tr>
              <td className="font-semibold">৩. প্রতিসম বিস্তার</td>
              <td><MathInline tex="(120^\circ \pm A)" /> বা <MathInline tex="(45^\circ \pm A)" /> জোড়া</td>
              <td>সরাসরি সূত্র খুলে বিপরীত পদ কাটো</td>
              <td>হরের বিয়োগে বন্ধনীর ভেতরের চিহ্ন</td>
            </tr>
            <tr>
              <td className="font-semibold">৪. আলাদা ভাগ</td>
              <td>লবে <MathInline tex="\sin(X\pm Y)" />, হরে একক গুণফল</td>
              <td>নিচে থাকলে উল্টাও → লব ভেঙে আলাদা ভাগ</td>
              <td>আলাদা ভাগ না করে ল.সা.গু করতে যাওয়া</td>
            </tr>
            <tr>
              <td className="font-semibold">৫. <MathInline tex="\sin/\cos" /> ল.সা.গু</td>
              <td><MathInline tex="\tan/\cot" /> যোগ → <MathInline tex="\sin 2A, \sin^2-\sin^2" /></td>
              <td><MathInline tex="\frac{\sin}{\cos}" /> ভেঙে ল.সা.গু ও বর্গ-অনুসিদ্ধান্ত</td>
              <td><MathInline tex="\sin^2 A-\sin^2 B" /> বনাম <MathInline tex="\cos^2 B-\sin^2 A" /></td>
            </tr>
            <tr>
              <td className="font-semibold">৬. ম্যাজিক <MathInline tex="\tan" /></td>
              <td>শুধু <MathInline tex="\tan" />, <MathInline tex="C=A+B" /> বা <MathInline tex="A+B=45^\circ" /></td>
              <td>বড় কোণ <MathInline tex="=A+B \to \tan \to" /> আর-গুণন</td>
              <td>LHS থেকে শুরু নয়; <MathInline tex="90^\circ" /> জোড়া <MathInline tex="=1" /></td>
            </tr>
            <tr>
              <td className="font-semibold">৭. ৪৫° হ্যাক</td>
              <td><MathInline tex="\frac{\cos\theta\pm\sin\theta}{\cos\theta\mp\sin\theta}" /> বা <MathInline tex="90^\circ" />-জোড়া</td>
              <td><MathInline tex="\cos\theta" /> দিয়ে ভাগ → <MathInline tex="\tan(45^\circ \pm \theta)" /></td>
              <td>হরে <MathInline tex="\sin\theta-\cos\theta" /> হলে <MathInline tex="(-)" /> কমন</td>
            </tr>
            <tr>
              <td className="font-semibold">৮. <MathInline tex="\tan/\cot" /> জোড়া</td>
              <td>শর্তে <MathInline tex="\tan/\cot" /> → উত্তরে <MathInline tex="\tan(\alpha\pm\beta)" /></td>
              <td><MathInline tex="\cot=\frac{1}{\tan}" /> দিয়ে <MathInline tex="\tan\alpha\tan\beta" /> বের করে সূত্র</td>
              <td>ল.সা.গু-র পর <MathInline tex="\sin^2+\cos^2=1" /> কমন</td>
            </tr>
            <tr>
              <td className="font-semibold">৯. সহগ দর্পণ জুটি</td>
              <td>৯ক: শর্তে যৌগিক; ৯খ: উত্তরে যৌগিক</td>
              <td>৯ক: বিস্তার ও ভাগ · ৯খ: আর-গুণন ও <MathInline tex="a,b" /> কমন</td>
              <td>দিক (বিস্তার বনাম আর-গুণন) গুলিয়ে ফেলা</td>
            </tr>
            <tr>
              <td className="font-semibold">১০. বিয়োজন-যোজন</td>
              <td>উত্তরে <MathInline tex="\frac{k-1}{k+1}" /> বা <MathInline tex="\frac{x-y}{x+y}" /></td>
              <td><MathInline tex="\frac{\sin\theta\cos\varphi}{\cos\theta\sin\varphi} = \frac{k}{1}" />-এ বিয়োজন-যোজন</td>
              <td>লবে বিয়োগ, হরে যোগ ক্রম ঠিক রাখা</td>
            </tr>
            <tr>
              <td className="font-semibold">১১. ৩ বিশেষ রত্ন</td>
              <td><MathInline tex="\sqrt{a^2+b^2}" /> / ২ সমীকরণে <MathInline tex="\cos A,\sin A" /> / <MathInline tex="-\frac{3}{2}" /></td>
              <td><MathInline tex="R" />-কমন / <MathInline tex="(i)^2+(ii)^2" /> / <MathInline tex="(\sum\cos)^2+(\sum\sin)^2=0" /></td>
              <td><MathInline tex="\sin B-\sin^3 B=\sin B\cos^2 B" /> না বসানো</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 7: QUIZ */}
      <Heading id="quiz">৭. নিজেকে যাচাই করুন (২৫টি MCQ)</Heading>
      <QuizSection questions={LECTURE_02_QUIZ} title="যৌগিক কোণ ও ১১-প্যাটার্ন লিটমাস কুইজ" />
    </article>
  );
}
