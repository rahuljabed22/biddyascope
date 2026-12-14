"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import { FourLociFig, ParametricConicsFig } from './animations/ProofFigures.jsx';
import LocusTracerSim from './animations/LocusTracerSim.jsx';
import ParametricLocusSim from './animations/ParametricLocusSim.jsx';
import { LECTURE_05_QUIZ } from './quizData.js';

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

export default function Lecture05({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৫</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          সঞ্চারপথ (Locus) ও পরামিতিক সঞ্চারপথ
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="locus-concept">১. সঞ্চারপথের ধারণা ও ৪-ধাপ কৌশল</Heading>

      <p>
        কোনো সমতলে এক বা একাধিক <strong>নির্দিষ্ট জ্যামিতিক শর্ত</strong> মেনে চলমান বিন্দুসমূহের সেট যে পথ তৈরি করে,
        তাকে ওই শর্তসাপেক্ষে বিন্দুটির <strong>সঞ্চারপথ (Locus)</strong> বলে। আর ওই শর্তকে <MathInline tex="x" /> ও{' '}
        <MathInline tex="y" />-এর বীজগাণিতিক সম্পর্কে প্রকাশ করলে তাকে <strong>সঞ্চারপথের সমীকরণ</strong> বলে।
      </p>

      <Callout type="tip" title="সঞ্চারপথের সমীকরণ নির্ণয়ের ৪-ধাপ কৌশল">
        <ol className="list-decimal pl-5 space-y-1">
          <li>সঞ্চারপথের ওপর চলমান যেকোনো বিন্দু <strong><MathInline tex="P(x, y)" /></strong> ধরুন।</li>
          <li>প্রদত্ত জ্যামিতিক শর্তটিকে <MathInline tex="x, y" /> দিয়ে গাণিতিক সমীকরণে লিখুন।</li>
          <li>বর্গমূল (<MathInline tex="\sqrt{\cdot}" />) বা পরমমান (<MathInline tex="|\cdot|" />) থাকলে উভয় পাশে বর্গ করে তাড়ান।</li>
          <li>সরল করে পরিচ্ছন্ন বীজগাণিতিক সমীকরণে সাজান (আর <em>অন্তরফল</em> বললে অবশ্যই <MathInline tex="\pm" /> নিন)।</li>
        </ol>
      </Callout>

      <FourLociFig />

      {/* SECTION 2 */}
      <Heading id="distance-angle-loci">২. দূরত্ব, অনুপাত ও সমকোণ-ভিত্তিক সঞ্চারপথ</Heading>

      <div className="space-y-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ১ (ধ্রুব দূরত্ব): <MathInline tex="(4, 0)" /> বিন্দু থেকে সর্বদা <MathInline tex="3" /> একক দূরত্বে অবস্থিত বিন্দুর সঞ্চারপথ নির্ণয় করুন।
          </h3>
          <p className="text-sm text-[var(--muted)]">
            শর্তমতে <MathInline tex="\sqrt{(x - 4)^2 + y^2} = 3 \implies (x - 4)^2 + y^2 = 9 \implies \mathbf{x^2 + y^2 - 8x + 7 = 0}" /> (বৃত্ত)।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ২ (অক্ষ ও বিন্দু থেকে অনুপাত): <MathInline tex="y" />-অক্ষ হতে দূরত্ব <MathInline tex="(4, -1)" /> হতে দূরত্বের অর্ধেক হলে সঞ্চারপথ কত?
          </h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="\sqrt{(x - 4)^2 + (y + 1)^2} = 2|x| \implies x^2 - 8x + 16 + y^2 + 2y + 1 = 4x^2 \implies \mathbf{3x^2 - y^2 + 8x - 2y - 17 = 0}" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ৩ (সমকোণ শর্ত): <MathInline tex="A(0, 4)" /> ও <MathInline tex="B(0, 6)" /> চলমান বিন্দু <MathInline tex="P" />-তে সমকোণ উৎপন্ন করলে সঞ্চারপথ কত?
          </h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="PA^2 + PB^2 = AB^2 \implies x^2 + (y - 4)^2 + x^2 + (y - 6)^2 = 4 \implies 2x^2 + 2y^2 - 20y + 48 = 0 \implies \mathbf{x^2 + y^2 - 10y + 24 = 0}" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h3 className="font-bold text-sm sm:text-base">
            উদাহরণ ৪ (বর্গের অন্তরফল — <MathInline tex="\pm" /> সতর্কতা): <MathInline tex="(a, 0)" /> ও <MathInline tex="(0, a)" /> হতে দূরত্বের বর্গের অন্তরফল <MathInline tex="2a" /> হলে সঞ্চারপথ কত?
          </h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="PA^2 - PB^2 = \pm 2a \implies -2ax + 2ay = \pm 2a \implies \mathbf{x - y \pm 1 = 0}" /> (দুইটি সমান্তরাল সরলরেখা)।
          </p>
        </div>
      </div>

      <LocusTracerSim isDark={isDark} />

      {/* SECTION 3 */}
      <Heading id="median-area-loci">৩. মধ্যমা ও ক্ষেত্রফল-ভিত্তিক সঞ্চারপথ</Heading>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h4 className="font-bold text-[var(--fg)]">মধ্যমার দৈর্ঘ্য স্থির</h4>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            <MathInline tex="A(x,y), B(-6,-3), C(6,3)" /> ত্রিভুজে <MathInline tex="BC" />-এর মধ্যবিন্দু <MathInline tex="D(0,0)" />।
            মধ্যমা <MathInline tex="AD = 5" /> হলে <MathInline tex="\sqrt{x^2 + y^2} = 5 \implies \mathbf{x^2 + y^2 = 25}" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <h4 className="font-bold text-[var(--fg)]">ক্ষেত্রফলের শর্ত (একই পার্শ্বে)</h4>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            <MathInline tex="O(0,0), A(3,5), B(2,6), C(x,y)" />; <MathInline tex="B, C" /> রেখা <MathInline tex="OA" />-এর একই পাশে ও{' '}
            <MathInline tex="\triangle OAC = 2\triangle OAB" /> হলে <MathInline tex="\frac{1}{2}(3y - 5x) = 2 \cdot 4 \implies \mathbf{5x - 3y + 16 = 0}" />।
          </p>
        </div>
      </div>

      {/* SECTION 4 */}
      <Heading id="parametric-loci">৪. পরামিতিক সঞ্চারপথ ও পরামিতি অপসারণ</Heading>

      <p>
        চলমান বিন্দুর স্থানাঙ্ক <MathInline tex="(x, y)" /> তৃতীয় একটি চলক বা <strong>পরামিতি (<MathInline tex="t" /> বা <MathInline tex="\theta" />)</strong>-এর
        মাধ্যমে দেওয়া থাকলে, ওই পরামিতিকে সম্পূর্ণ অপসারণ (Eliminate) করে কার্তেসীয় সঞ্চারপথ নির্ণয় করা হয়।
      </p>

      <ParametricConicsFig />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>পরামিতিক বিন্দু</th>
              <th>অপসারণের কৌশল</th>
              <th>সঞ্চারপথ ও আকার</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono"><MathInline tex="(t - 1,\ 2t + 3)" /></td>
              <td><MathInline tex="t = x + 1" /> বসিয়ে</td>
              <td><MathInline tex="2x - y + 5 = 0" /> (সরলরেখা)</td>
            </tr>
            <tr>
              <td className="font-mono"><MathInline tex="(at^2,\ 2at)" /></td>
              <td><MathInline tex="t = \frac{y}{2a}" /> বসিয়ে</td>
              <td><MathInline tex="y^2 = 4ax" /> (পরাবৃত্ত)</td>
            </tr>
            <tr>
              <td className="font-mono"><MathInline tex="(a\cos t,\ a\sin t)" /></td>
              <td><MathInline tex="\cos^2 t + \sin^2 t = 1" /></td>
              <td><MathInline tex="x^2 + y^2 = a^2" /> (বৃত্ত)</td>
            </tr>
            <tr>
              <td className="font-mono"><MathInline tex="(a\cos t,\ b\sin t)" /></td>
              <td><MathInline tex="\cos^2 t + \sin^2 t = 1" /></td>
              <td><MathInline tex="\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1" /> (উপবৃত্ত)</td>
            </tr>
            <tr>
              <td className="font-mono"><MathInline tex="(a\sec t,\ b\tan t)" /></td>
              <td><MathInline tex="\sec^2 t - \tan^2 t = 1" /></td>
              <td><MathInline tex="\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1" /> (অধিবৃত্ত)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="analogy" title="গুরুত্বপূর্ণ প্রমাণ: (a(1+t²)/(1−t²), 2at/(1−t²)) একটি নির্দিষ্ট অধিবৃত্ত">
        <p>
          <strong>ত্রিকোণমিতিক পদ্ধতি:</strong> <MathInline tex="t = \tan\theta" /> ধরে পাই{' '}
          <MathInline tex="\frac{x}{a} = \frac{1+\tan^2\theta}{1-\tan^2\theta} = \sec 2\theta" /> এবং{' '}
          <MathInline tex="\frac{y}{a} = \frac{2\tan\theta}{1-\tan^2\theta} = \tan 2\theta" />।
          বর্গ করে বিয়োগ করলে <MathInline tex="\frac{x^2}{a^2} - \frac{y^2}{a^2} = \sec^2 2\theta - \tan^2 2\theta = 1 \implies \mathbf{x^2 - y^2 = a^2}" />।
        </p>
        <p>
          <strong>বীজগাণিতিক শর্টকাট:</strong> সরাসরি{' '}
          <MathInline tex="x^2 - y^2 = a^2\frac{(1+t^2)^2 - 4t^2}{(1-t^2)^2} = a^2\frac{(1-t^2)^2}{(1-t^2)^2} = a^2" />।
        </p>
      </Callout>

      <ParametricLocusSim isDark={isDark} />

      {/* SECTION 5: QUIZ */}
      <Heading id="quiz">৫. নিজেকে যাচাই করুন (কুইজ)</Heading>
      <QuizSection questions={LECTURE_05_QUIZ} title="লেকচার ৫ কুইজ — সঞ্চারপথ ও পরামিতিক সঞ্চারপথ" />
    </article>
  );
}
