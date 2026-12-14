"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import TriangleLawSim from './animations/TriangleLawSim.jsx';
import HangingFrameSim from './animations/HangingFrameSim.jsx';
import PolygonLawSim from './animations/PolygonLawSim.jsx';
import ParallelogramProofSim from './animations/ParallelogramProofSim.jsx';
import SpecialCasesSim from './animations/SpecialCasesSim.jsx';
import VectorSubtractionSim from './animations/VectorSubtractionSim.jsx';
import VectorAlgebraLawsSim from './animations/VectorAlgebraLawsSim.jsx';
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

export default function Lecture02({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ২</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          ভেক্টরের জ্যামিতিক যোগ-বিয়োগ ও সামান্তরিক সূত্র
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="triangle-law">১. সাধারণ নিয়ম ও ত্রিভুজ সূত্র</Heading>

      <p>
        একই জাতীয় দুই বা ততোধিক ভেক্টরকে যোগ করলে যে একটিমাত্র নতুন ভেক্টর পাওয়া যায়, তাকে তাদের <strong>লব্ধি (<MathInline tex="\vec{R}" />)</strong> বলে।
        ভেক্টর যোগের জ্যামিতিক নিয়ম পাঁচটি: সাধারণ নিয়ম, ত্রিভুজ সূত্র, বহুভুজ সূত্র, সামান্তরিক সূত্র ও উপাংশ সূত্র। প্রথম তিনটি
        কেবল স্কেল-চাঁদা দিয়ে আঁকার ওপর নির্ভরশীল বলে সূক্ষ্ম ভগ্নাংশ মান পাওয়া কঠিন, কিন্তু পরের দুটির সরাসরি গাণিতিক সমীকরণ
        থাকায় নির্ভুল মান পাওয়া যায়।
      </p>

      <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
        <li>
          <strong>সাধারণ নিয়ম (Head-to-Tail):</strong> প্রথম ভেক্টর <MathInline tex="\vec{P}" />-এর শীর্ষবিন্দুতে দ্বিতীয়
          ভেক্টর <MathInline tex="\vec{Q}" />-এর পাদবিন্দু বসিয়ে প্রথমটির পাদবিন্দু থেকে দ্বিতীয়টির শীর্ষবিন্দু যোগ করলে লব্ধি
          পাওয়া যায়।
        </li>
        <li>
          <strong>ত্রিভুজ সূত্র:</strong> কোনো ত্রিভুজের দুটি সন্নিহিত বাহু যদি একইক্রমে দুটি একই জাতীয় ভেক্টর{' '}
          <MathInline tex="\vec{P}" /> ও <MathInline tex="\vec{Q}" /> নির্দেশ করে, তবে তৃতীয় বাহুটি{' '}
          <strong>বিপরীতক্রমে</strong> তাদের লব্ধি <MathInline tex="\vec{R}" /> নির্দেশ করবে:
          <MathInline tex="\;\overrightarrow{OA} + \overrightarrow{AB} = \overrightarrow{OB} \implies \vec{P} + \vec{Q} = \vec{R}" />।
        </li>
      </ul>

      <Callout type="tip" title="ত্রিভুজের তিন বাহু একইক্রমে হলে লব্ধি শূন্য হয় কেন?">
        <p>
          কোনো কণা <MathInline tex="B \to A \to C \to B" /> পথে ঘুরে আবার ঠিক শুরুর বিন্দুতে ফিরে এলে নিট সরণ শূন্য হয়।
          ত্রিভুজ সূত্র থেকেও পাই: <MathInline tex="\overrightarrow{BA} + \overrightarrow{AC} = \overrightarrow{BC}" />, বা{' '}
          <MathInline tex="\overrightarrow{BA} + \overrightarrow{AC} + \overrightarrow{CB} = \vec{0}" />। সাধারণভাবে, তিনটি
          ভেক্টরের যেকোনো দুটির লব্ধি তৃতীয়টির সমান ও বিপরীতমুখী হলে (<MathInline tex="\vec{P} + \vec{Q} = -\vec{R}" />)
          তাদের লব্ধি শূন্য হয়।
        </p>
      </Callout>

      <TriangleLawSim isDark={isDark} />

      {/* SECTION 2 */}
      <Heading id="hanging-frame">২. ত্রিভুজ সূত্রের বাস্তব প্রয়োগ: ঝুলন্ত ছবির টান</Heading>

      <p>
        দেয়ালের পেরেক <MathInline tex="L" /> থেকে <MathInline tex="2x" /> দৈর্ঘ্যের সুতা দিয়ে <MathInline tex="2a" /> প্রস্থের
        একটি ছবির ফ্রেম (ওজন <MathInline tex="W = mg" />) ঝুলানো আছে। পেরেকে সুতা দুটির মধ্যবর্তী কোণ <MathInline tex="2\alpha" />{' '}
        হলে সাম্যাবস্থায় দুটি সুতার টান <MathInline tex="\vec{T}, \vec{T}" /> এবং ওজন <MathInline tex="\vec{W}" /> মিলে
        একটি বদ্ধ বলের ত্রিভুজ গঠন করে (<MathInline tex="\vec{T} + \vec{T} + \vec{W} = \vec{0}" />)।
      </p>

      <MathBlock tex="\frac{T}{\sin\alpha} = \frac{W}{\sin(180^\circ - 2\alpha)} = \frac{W}{2\sin\alpha\cos\alpha} \implies T = \frac{W}{2\cos\alpha}" />

      <p>
        সমকোণী ত্রিভুজ থেকে <MathInline tex="\cos\alpha = \frac{\sqrt{x^2 - a^2}}{x}" /> বসিয়ে পাই:
      </p>

      <MathBlock tex="T = \frac{Wx}{2\sqrt{x^2 - a^2}} = \frac{W}{2\sqrt{1 - \frac{a^2}{x^2}}}" />

      <p>
        অর্থাৎ সুতার দৈর্ঘ্য <MathInline tex="x" /> যত <strong>বড় হবে</strong>, কোণ <MathInline tex="\alpha" /> তত ছোট হবে,{' '}
        <MathInline tex="\cos\alpha" /> তত বড় হবে এবং সুতার টান <MathInline tex="T" /> তত <strong>কমে যাবে</strong>—ফলে ছবি
        ছিঁড়ে পড়ার ঝুঁকি কমবে!
      </p>

      <HangingFrameSim isDark={isDark} />

      {/* SECTION 3 */}
      <Heading id="polygon-law">৩. বহুভুজ সূত্র ও বদ্ধ বহুভুজে শূন্য লব্ধি</Heading>

      <p>
        দুইয়ের অধিক ভেক্টরের একটির শীর্ষবিন্দুতে পরেরটির পাদবিন্দু বসিয়ে একইক্রমে সাজালে, প্রথম ভেক্টরের পাদবিন্দু থেকে শেষ
        ভেক্টরের শীর্ষবিন্দু যোগকারী বাহুটি <strong>বিপরীতক্রমে</strong> সবগুলো ভেক্টরের লব্ধি নির্দেশ করে। এটি আসলে পরপর
        ত্রিভুজ সূত্রেরই প্রয়োগ:
      </p>

      <MathBlock tex="\vec{F} = \vec{A} + \vec{B} + \vec{C} + \vec{D} + \vec{E}" />

      <p>
        যদি চারটি ভেক্টর <MathInline tex="\vec{P}, \vec{Q}, \vec{R}, \vec{S}" /> একইক্রমে একটি <strong>বদ্ধ চতুর্ভুজ</strong>{' '}
        তৈরি করে, তবে তাদের লব্ধি শূন্য: <MathInline tex="\vec{P} + \vec{Q} + \vec{R} + \vec{S} = \vec{0}" />।
      </p>

      <PolygonLawSim isDark={isDark} />

      {/* SECTION 4 */}
      <Heading id="parallelogram-proof">৪. সামান্তরিক সূত্রের মান ও দিকের প্রমাণ</Heading>

      <p>
        <strong>বিবৃতি:</strong> কোনো সামান্তরিকের একটি কৌণিক বিন্দু <MathInline tex="O" /> থেকে অঙ্কিত সন্নিহিত বাহু দুটি যদি
        একই সময়ে ক্রিয়ারত দুটি একই জাতীয় ভেক্টর <MathInline tex="\vec{P}" /> ও <MathInline tex="\vec{Q}" />-এর মান ও দিক
        নির্দেশ করে, তবে ওই বিন্দু থেকে অঙ্কিত সামান্তরিকের কর্ণ <MathInline tex="\overrightarrow{OC}" /> তাদের লব্ধি{' '}
        <MathInline tex="\vec{R}" />-এর মান ও দিক নির্দেশ করবে।
      </p>

      <ParallelogramProofSim isDark={isDark} />

      <div className="space-y-3">
        <p>
          <strong>(ক) লব্ধির মানের প্রমাণ:</strong> ধরি, <MathInline tex="OA = P" />, <MathInline tex="OB = AC = Q" />,{' '}
          <MathInline tex="OC = R" /> এবং অন্তর্ভুক্ত কোণ <MathInline tex="\angle AOB = \alpha" />। <MathInline tex="C" />{' '}
          থেকে বর্ধিত <MathInline tex="OA" />-এর ওপর <MathInline tex="CD" /> লম্ব আঁকি। যেহেতু <MathInline tex="OB \parallel AC" />,
          তাই <MathInline tex="\angle DAC = \alpha" />।
        </p>

        <p>সমকোণী ত্রিভুজ <MathInline tex="\triangle ODC" />-এ পিথাগোরাস প্রয়োগ করে পাই:</p>
        <MathBlock tex="OC^2 = OD^2 + CD^2 = (OA + AD)^2 + CD^2 = OA^2 + 2 \cdot OA \cdot AD + (AD^2 + CD^2)" />

        <p>
          আবার ছোট সমকোণী ত্রিভুজ <MathInline tex="\triangle ADC" /> থেকে{' '}
          <MathInline tex="AD^2 + CD^2 = AC^2" /> এবং <MathInline tex="AD = AC\cos\alpha = Q\cos\alpha" /> বসিয়ে পাই:
        </p>
        <MathBlock tex="R^2 = P^2 + Q^2 + 2PQ\cos\alpha \implies R = \sqrt{P^2 + Q^2 + 2PQ\cos\alpha}" />

        <p>
          <strong>(খ) লব্ধির দিকের প্রমাণ:</strong> লব্ধি <MathInline tex="\vec{R}" /> যদি <MathInline tex="\vec{P}" />-এর
          সাথে <MathInline tex="\theta" /> কোণ তৈরি করে, তবে <MathInline tex="\triangle ADC" /> থেকে{' '}
          <MathInline tex="CD = Q\sin\alpha" /> ও <MathInline tex="AD = Q\cos\alpha" /> নিয়ে বড় ত্রিভুজ{' '}
          <MathInline tex="\triangle ODC" />-এ পাই:
        </p>
        <MathBlock tex="\tan\theta = \frac{CD}{OD} = \frac{CD}{OA + AD} = \frac{Q\sin\alpha}{P + Q\cos\alpha} \implies \theta = \tan^{-1}\left(\frac{Q\sin\alpha}{P + Q\cos\alpha}\right)" />
      </div>

      <Callout type="info" title="মনে রাখার সহজ কৌশল ও জরুরি নোট">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>লব্ধি <strong>যার সাথে কোণ <MathInline tex="\theta" /></strong> করবে (এখানে <MathInline tex="P" />), হরে সে একা থাকবে।</li>
          <li>কোণ <MathInline tex="\alpha" /> সূক্ষ্মকোণ বা স্থূলকোণ—উভয় ক্ষেত্রেই সূত্র দুটি নির্ভুলভাবে প্রযোজ্য।</li>
          <li>একবারে সামান্তরিক সূত্র দিয়ে ২টির বেশি ভেক্টর যোগ করা যায় না, তবে পর্যায়ক্রমে একাধিকবার প্রয়োগ করে করা যায়।</li>
        </ul>
      </Callout>

      {/* SECTION 5 */}
      <Heading id="special-cases">৫. বিশেষ ক্ষেত্র, সর্বোচ্চ ও সর্বনিম্ন লব্ধি</Heading>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>কোণ (<MathInline tex="\alpha" />)</th>
              <th><MathInline tex="P \ne Q" /> হলে লব্ধি ও আকার</th>
              <th><MathInline tex="P = Q" /> হলে লব্ধি, কোণ ও আকার</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono font-bold">0°</td>
              <td><MathInline tex="R_{\max} = P + Q" /> (একই রেখা)</td>
              <td><MathInline tex="R_{\max} = 2P,\; \theta = 0^\circ" /> (একই রেখা)</td>
            </tr>
            <tr>
              <td className="font-mono font-bold">30°</td>
              <td><MathInline tex="R = \sqrt{P^2 + Q^2 + \sqrt{3}PQ}" /> (সামান্তরিক)</td>
              <td><MathInline tex="R = P\sqrt{2+\sqrt{3}},\; \theta = 15^\circ" /> (রম্বস)</td>
            </tr>
            <tr>
              <td className="font-mono font-bold">45°</td>
              <td><MathInline tex="R = \sqrt{P^2 + Q^2 + \sqrt{2}PQ}" /> (সামান্তরিক)</td>
              <td><MathInline tex="R = P\sqrt{2+\sqrt{2}},\; \theta = 22.5^\circ" /> (রম্বস)</td>
            </tr>
            <tr>
              <td className="font-mono font-bold">60°</td>
              <td><MathInline tex="R = \sqrt{P^2 + Q^2 + PQ}" /> (সামান্তরিক)</td>
              <td><MathInline tex="R = \sqrt{3}P,\; \theta = 30^\circ" /> (রম্বস)</td>
            </tr>
            <tr>
              <td className="font-mono font-bold">90°</td>
              <td><MathInline tex="R = \sqrt{P^2 + Q^2}" /> (আয়তক্ষেত্র)</td>
              <td><MathInline tex="R = \sqrt{2}P,\; \theta = 45^\circ" /> (বর্গক্ষেত্র)</td>
            </tr>
            <tr>
              <td className="font-mono font-bold">120°</td>
              <td><MathInline tex="R = \sqrt{P^2 + Q^2 - PQ}" /> (সামান্তরিক)</td>
              <td><MathInline tex="R = P,\; \theta = 60^\circ" /> (রম্বস)</td>
            </tr>
            <tr>
              <td className="font-mono font-bold">180°</td>
              <td><MathInline tex="R_{\min} = |P - Q|" /> (বড়টির দিকে)</td>
              <td><MathInline tex="R_{\min} = 0" /> (শূন্য ভেক্টর)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <MathBlock tex="|P - Q| \le R \le (P + Q)" />

      <p>
        যেহেতু সর্বনিম্ন লব্ধি <MathInline tex="R_{\min} = |P - Q|" />, তাই দুটি <strong>অসমান সমজাতীয় ভেক্টরের লব্ধি কখনোই শূন্য হতে পারে না</strong>।
      </p>

      <SpecialCasesSim isDark={isDark} />

      {/* SECTION 6 */}
      <Heading id="vector-subtraction">৬. ভেক্টরের বিয়োগ (ত্রিভুজ ও সামান্তরিক পদ্ধতি)</Heading>

      <p>
        একটি ভেক্টর <MathInline tex="\vec{A}" /> থেকে অপর ভেক্টর <MathInline tex="\vec{B}" /> বিয়োগ করা মানে হলো{' '}
        <MathInline tex="\vec{A}" />-এর সাথে <MathInline tex="\vec{B}" />-এর বিপরীত ভেক্টর <MathInline tex="(-\vec{B})" />{' '}
        যোগ করা: <MathInline tex="\vec{A} - \vec{B} = \vec{A} + (-\vec{B})" />। যেহেতু <MathInline tex="\vec{A}" /> ও{' '}
        <MathInline tex="-\vec{B}" />-এর মধ্যবর্তী কোণ <MathInline tex="(180^\circ - \alpha)" />, তাই:
      </p>

      <MathBlock tex="|\vec{A} - \vec{B}| = \sqrt{A^2 + B^2 + 2AB\cos(180^\circ - \alpha)} = \sqrt{A^2 + B^2 - 2AB\cos\alpha}" />

      <VectorSubtractionSim isDark={isDark} />

      {/* SECTION 7 */}
      <Heading id="algebra-laws">৭. বিনিময়, সংযোগ ও বণ্টন সূত্রের প্রমাণ</Heading>

      <VectorAlgebraLawsSim isDark={isDark} />

      <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
        <li>
          <strong>বিনিময় সূত্র (<MathInline tex="\vec{P} + \vec{Q} = \vec{Q} + \vec{P}" />):</strong>{' '}
          <MathInline tex="OABC" /> সামান্তরিকের <MathInline tex="\triangle OAB" /> থেকে <MathInline tex="\vec{P} + \vec{Q} = \vec{R}" />{' '}
          এবং <MathInline tex="\triangle OCB" /> থেকে <MathInline tex="\vec{Q} + \vec{P} = \vec{R}" />। তুলনা করে প্রমাণিত।
        </li>
        <li>
          <strong>সংযোগ সূত্র (<MathInline tex="(\vec{A} + \vec{B}) + \vec{C} = \vec{A} + (\vec{B} + \vec{C})" />):</strong>{' '}
          প্রথমে <MathInline tex="\triangle OPQ" /> ও <MathInline tex="\triangle OQR" /> থেকে{' '}
          <MathInline tex="(\vec{A} + \vec{B}) + \vec{C} = \vec{D}" />, আবার <MathInline tex="\triangle PQR" /> ও{' '}
          <MathInline tex="\triangle OPR" /> থেকে <MathInline tex="\vec{A} + (\vec{B} + \vec{C}) = \vec{D}" />।
        </li>
        <li>
          <strong>বণ্টন সূত্র (<MathInline tex="m(\vec{A} + \vec{B}) = m\vec{A} + m\vec{B}" />):</strong> সদৃশকোণী ত্রিভুজ{' '}
          <MathInline tex="\triangle OPQ" /> ও <MathInline tex="\triangle ORS" /> থেকে অনুরূপ বাহুর অনুপাত{' '}
          <MathInline tex="m" /> হওয়ায় <MathInline tex="\overrightarrow{OR} = m\vec{A}" />,{' '}
          <MathInline tex="\overrightarrow{RS} = m\vec{B}" /> এবং <MathInline tex="\overrightarrow{OS} = m(\vec{A}+\vec{B})" />।
          তাই <MathInline tex="m(\vec{A} + \vec{B}) = m\vec{A} + m\vec{B}" />।
        </li>
      </ul>

      {/* SECTION 8 */}
      <Heading id="worked-examples">৮. হাতে-কলমে গাণিতিক উদাহরণ</Heading>

      <div className="space-y-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--fg)]">উদাহরণ ১: সমান ভেক্টরের লব্ধি অন্তর্ভুক্ত কোণকে সমদ্বিখণ্ডিত করে</h3>
          <MathBlock tex="\tan\theta = \frac{Q\sin\alpha}{Q + Q\cos\alpha} = \frac{\sin\alpha}{1 + \cos\alpha} = \frac{2\sin\frac{\alpha}{2}\cos\frac{\alpha}{2}}{2\cos^2\frac{\alpha}{2}} = \tan\frac{\alpha}{2} \implies \theta = \frac{\alpha}{2}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--fg)]">উদাহরণ ২: সমান ভেক্টরের লব্ধি √2 গুণ বা √3 গুণ হওয়ার শর্ত</h3>
          <p className="text-sm text-[var(--muted)]">
            প্রত্যেকটির মান <MathInline tex="a" /> হলে <MathInline tex="R^2 = 2a^2(1 + \cos\alpha)" />।
          </p>
          <MathBlock tex="R = \sqrt{2}a \implies \cos\alpha = 0 \implies \alpha = 90^\circ; \qquad R = \sqrt{3}a \implies \cos\alpha = \frac{1}{2} \implies \alpha = 60^\circ" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--fg)]">উদাহরণ ৩: সর্বোচ্চ ও সর্বনিম্ন লব্ধি থেকে 90° কোণে লব্ধি নির্ণয়</h3>
          <p className="text-sm text-[var(--muted)]">
            সর্বোচ্চ লব্ধি <MathInline tex="14\text{ N}" /> ও সর্বনিম্ন লব্ধি <MathInline tex="2\text{ N}" /> হলে{' '}
            <MathInline tex="90^\circ" /> কোণে লব্ধি কত?
          </p>
          <MathBlock tex="P + Q = 14,\; P - Q = 2 \implies P = 8\text{ N},\; Q = 6\text{ N} \implies R_{90^\circ} = \sqrt{8^2 + 6^2} = 10\text{ N}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--fg)]">উদাহরণ ৪: 120° কোণে দুটি 6 N বলের লব্ধি ও দিক</h3>
          <MathBlock tex="R = \sqrt{6^2 + 6^2 + 2(6)(6)\cos 120^\circ} = 6\text{ N}, \qquad \theta = \tan^{-1}\left(\frac{6\sin 120^\circ}{6 + 6\cos 120^\circ}\right) = 60^\circ" />
        </div>
      </div>

      {/* SECTION 9 */}
      <Heading id="quiz">৯. নিজেকে যাচাই করো (কুইজ)</Heading>
      <QuizSection questions={LECTURE_02_QUIZ} title="লেকচার ২ কুইজ — ভেক্টর যোগ-বিয়োগ ও সামান্তরিক সূত্র" />
    </article>
  );
}
