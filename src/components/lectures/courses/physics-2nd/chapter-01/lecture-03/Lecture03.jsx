"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import CpCvAndMixtureSim from './animations/CpCvAndMixtureSim.jsx';
import ProcessesSlopeAndAdiabaticSim from './animations/ProcessesSlopeAndAdiabaticSim.jsx';
import IsoVsAdiabaticWorkSim from './animations/IsoVsAdiabaticWorkSim.jsx';
import { LECTURE_03_QUIZ } from './quizData.js';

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

export default function Lecture03({ isDark }) {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৩</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          মোলার আপেক্ষিক তাপ (<MathInline tex="C_P, C_V" />) ও চারটি তাপগতীয় প্রক্রিয়া
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="molar-heat">১. মোলার আপেক্ষিক তাপ (<MathInline tex="C_P, C_V" />) ও <MathInline tex="C_P > C_V" /></Heading>

      <p>
        কঠিন বা তরল পদার্থের ক্ষেত্রে <MathInline tex="1\text{ kg}" /> ভরের তাপমাত্রা <MathInline tex="1\text{ K}" /> বাড়াতে
        প্রয়োজনীয় তাপকে <strong>আপেক্ষিক তাপ (<MathInline tex="s = \frac{\Delta Q}{m\Delta T}" />)</strong> বলে (একক:{' '}
        <MathInline tex="\text{J kg}^{-1}\text{K}^{-1}" />)। কিন্তু গ্যাসের ক্ষেত্রে ভর (<MathInline tex="\text{kg}" />)-এর বদলে
        পদার্থের পরিমাণ <strong>মোল (<MathInline tex="n" />)</strong> এককে মাপা অনেক বেশি সুবিধাজনক।
      </p>

      <p>
        <strong>মোলার আপেক্ষিক তাপ বা মোলার তাপধারণ ক্ষমতা (<MathInline tex="C" />):</strong>{' '}
        <MathInline tex="1\text{ mol}" /> গ্যাসের তাপমাত্রা <MathInline tex="1\text{ K}" /> বৃদ্ধি করতে যে পরিমাণ তাপশক্তির
        প্রয়োজন হয়, তাকে ওই গ্যাসের মোলার আপেক্ষিক তাপ বলে। যদি <MathInline tex="n" /> মোল গ্যাসের তাপমাত্রা{' '}
        <MathInline tex="\Delta T" /> কেলভিন বাড়াতে <MathInline tex="\Delta Q" /> জুল তাপ লাগে:
      </p>

      <MathBlock tex="C = \frac{\Delta Q}{n\Delta T} \qquad \text{(একক: } \text{J mol}^{-1}\text{K}^{-1}\text{)}" />

      <p className="text-sm text-[var(--muted)]">
        <em>অনুধাবন:</em> কোনো গ্যাসের মোলার আপেক্ষিক তাপ <MathInline tex="20.8\text{ J mol}^{-1}\text{K}^{-1}" /> বলতে বোঝায়,
        <MathInline tex="1\text{ mol}" /> ওই গ্যাসের তাপমাত্রা <MathInline tex="1\text{ K}" /> বৃদ্ধি করতে{' '}
        <MathInline tex="20.8\text{ J}" /> তাপশক্তির প্রয়োজন হয়।
      </p>

      <p>
        <strong>গ্যাসের মোলার আপেক্ষিক তাপ দুই প্রকার কেন?</strong> তাপমাত্রা পরিবর্তনের জন্য কঠিন ও তরল পদার্থের চাপ ও
        আয়তনের পরিবর্তন অতি নগণ্য হওয়ায় তা উপেক্ষা করা হয়। কিন্তু গ্যাসের ক্ষেত্রে তাপ দিলে{' '}
        <strong>চাপ (<MathInline tex="P" />) ও আয়তন (<MathInline tex="V" />) উভয়ই ব্যাপকভাবে পরিবর্তিত হয়</strong>। তাই
        একবার আয়তন স্থির রেখে এবং আরেকবার চাপ স্থির রেখে ২টি মোলার আপেক্ষিক তাপ সংজ্ঞায়িত করা হয়:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">১. স্থির আয়তনে মোলার আপেক্ষিক তাপ (<MathInline tex="C_V" />)</div>
          <p className="text-[var(--muted)]">
            আয়তন স্থির রেখে <MathInline tex="1\text{ mol}" /> গ্যাসের তাপমাত্রা <MathInline tex="1\text{ K}" /> বাড়াতে প্রয়োজনীয় তাপ:
          </p>
          <p className="font-mono font-semibold"><MathInline tex="C_V = \frac{\Delta Q_V}{n\Delta T} \implies Q_V = nC_V\Delta T" /></p>
          <p className="text-[var(--muted)]">
            স্থির আয়তনে <MathInline tex="dW = 0" /> হওয়ায় <MathInline tex="dQ_V = dU = nC_V dT" />। আর <MathInline tex="\Delta U" />{' '}
            পথ-নিরপেক্ষ হওয়ায় <strong>যেকোনো প্রক্রিয়াতেই <MathInline tex="\Delta U = nC_V\Delta T" /></strong> খাটে!
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">২. স্থির চাপে মোলার আপেক্ষিক তাপ (<MathInline tex="C_P" />)</div>
          <p className="text-[var(--muted)]">
            চাপ স্থির রেখে <MathInline tex="1\text{ mol}" /> গ্যাসের তাপমাত্রা <MathInline tex="1\text{ K}" /> বাড়াতে প্রয়োজনীয় তাপ:
          </p>
          <p className="font-mono font-semibold"><MathInline tex="C_P = \frac{\Delta Q_P}{n\Delta T} \implies Q_P = nC_P\Delta T" /></p>
          <p className="text-[var(--muted)]">
            এখানে গ্যাসের তাপমাত্রা বাড়ার সাথে সাথে পিস্টন ওপরে উঠে আয়তন প্রসারণজনিত বাহ্যিক কাজও সম্পন্ন হয়।
          </p>
        </div>
      </div>

      <Callout type="info" title="গুরুত্বপূর্ণ প্রশ্ন: সর্বদা Cp > Cv হয় কেন? (ভৌত ও গাণিতিক ব্যাখ্যা)">
        <p>
          স্থির আয়তনে পিস্টন আবদ্ধ থাকায় কোনো বাহ্যিক কাজ হয় না (<MathInline tex="dW = 0" />)—প্রদত্ত পুরো তাপ (<MathInline tex="dQ_V" />)
          কেবল গ্যাসের তাপমাত্রা বাড়ায়। কিন্তু স্থির চাপে পিস্টন মুক্ত থাকায় সমান তাপ দিলে তার একটি অংশ তাপমাত্রা বাড়ায় এবং
          বাকি অংশ পিস্টন ঠেলে <strong>বাহ্যিক কাজ (আয়তন প্রসারণ)</strong> করতে ব্যয় হয়। ফলে সমান{' '}
          <MathInline tex="1\text{ K}" /> তাপমাত্রা বাড়াতে স্থির চাপে সবসময় বেশি তাপ লাগে (<MathInline tex="dQ_P > dQ_V" />)।
        </p>
        <p>
          গাণিতিকভাবে নির্দিষ্ট <MathInline tex="dT" />-এর জন্য <MathInline tex="C \propto dQ \implies \frac{C_P}{C_V} = \frac{dQ_P}{dQ_V} > 1 \implies \mathbf{C_P > C_V}" />।
        </p>
      </Callout>

      {/* SECTION 2 */}
      <Heading id="mayer-gamma">২. <MathInline tex="C_P - C_V = R" /> প্রমাণ, <MathInline tex="\gamma" /> ও গ্যাস মিশ্রণ</Heading>

      <h3 className="text-base sm:text-lg font-bold mt-3 mb-2">আদর্শ গ্যাসের ক্ষেত্রে মেয়ারের সম্পর্ক (<MathInline tex="C_P - C_V = R" />) প্রতিপাদন</h3>

      <p>
        ধরি, ঘর্ষণহীন পিস্টনযুক্ত সিলিন্ডারে <MathInline tex="1\text{ mol}" /> আদর্শ গ্যাস প্রাথমিক অবস্থা{' '}
        <MathInline tex="(P, V, T, U)" />-তে আছে। চাপ <MathInline tex="P" /> স্থির রেখে এতে <MathInline tex="dQ" /> পরিমাণ
        তাপ দেওয়ায় অন্তঃস্থ শক্তি <MathInline tex="dU" />, আয়তন <MathInline tex="dV" /> এবং তাপমাত্রা <MathInline tex="dT" />{' '}
        পরিমাণ বৃদ্ধি পেল।
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>তাপগতিবিদ্যার প্রথম সূত্রানুসারে: <MathInline tex="dQ = dU + P\,dV" /></li>
        <li><MathInline tex="1\text{ mol}" /> গ্যাসের অন্তঃস্থ শক্তি বৃদ্ধি: <MathInline tex="dU = C_V\,dT" /> &nbsp;--- (১)</li>
        <li>স্থির চাপে <MathInline tex="1\text{ mol}" /> গ্যাসে প্রযুক্ত তাপ: <MathInline tex="dQ = C_P\,dT" /> &nbsp;--- (২)</li>
        <li>
          আদর্শ গ্যাস সমীকরণ <MathInline tex="PV = RT" />-কে <MathInline tex="T" />-এর সাপেক্ষে অন্তরীকরণ করে (<MathInline tex="P" /> ও <MathInline tex="R" /> স্থির):
          <MathInline tex="\frac{d}{dT}(PV) = \frac{d}{dT}(RT) \implies P\frac{dV}{dT} = R \implies P\,dV = R\,dT" /> &nbsp;--- (৩)
        </li>
      </ul>

      <p>(১), (২) ও (৩) প্রথম সূত্রে বসিয়ে এবং উভয় পক্ষকে <MathInline tex="dT" /> দিয়ে ভাগ করে পাই:</p>
      <MathBlock tex="C_P\,dT = C_V\,dT + R\,dT \implies C_P = C_V + R \implies \mathbf{C_P - C_V = R}" />

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2"><MathInline tex="\gamma" /> (গামা)-এর সংজ্ঞা, তাৎপর্য ও <MathInline tex="R, f" />-এর সম্পর্ক</h3>

      <p>
        স্থির চাপে গ্যাসের মোলার আপেক্ষিক তাপ (<MathInline tex="C_P" />) ও স্থির আয়তনে মোলার আপেক্ষিক তাপ (<MathInline tex="C_V" />)-এর
        অনুপাতকে <strong><MathInline tex="\gamma" /> (গামা)</strong> বলে: <MathInline tex="\gamma = \dfrac{C_P}{C_V}" /> (সর্বদা <MathInline tex="\gamma > 1" />)।
      </p>

      <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
        <li><strong>শব্দের বেগ নির্ণয়ে (ল্যাপ্লাস সংশোধন):</strong> <MathInline tex="v = \sqrt{\dfrac{\gamma P}{\rho}}" /> (<MathInline tex="P" /> = বায়ুর চাপ, <MathInline tex="\rho" /> = বায়ুর ঘনত্ব)।</li>
        <li><strong>রুদ্ধতাপীয় সমীকরণে:</strong> <MathInline tex="PV^\gamma = \text{ধ্রুবক}" />।</li>
        <li><strong>গ্যাসের আণবিক গঠন ও যোজ্যতা নির্ণয়ে:</strong> <MathInline tex="\gamma" /> মেপেই গ্যাসটি এক-, দ্বি- নাকি বহু-পারমাণবিক তা চেনা যায়।</li>
      </ul>

      <p className="mt-2">
        <strong><MathInline tex="R" /> ও <MathInline tex="\gamma" />-এর মাধ্যমে <MathInline tex="C_V, C_P" />:</strong>{' '}
        <MathInline tex="C_P - C_V = R" />-কে <MathInline tex="C_V" /> দিয়ে ভাগ করলে{' '}
        <MathInline tex="\gamma - 1 = \frac{R}{C_V}" />। আবার <MathInline tex="1\text{ mol}" /> গ্যাসের অন্তঃস্থ শক্তি{' '}
        <MathInline tex="U = \frac{f}{2}RT" />-কে <MathInline tex="T" />-এর সাপেক্ষে অন্তরীকরণ করলে{' '}
        <MathInline tex="C_V = \frac{dU}{dT} = \frac{f}{2}R" />। তাই:
      </p>

      <MathBlock tex="C_V = \frac{R}{\gamma - 1} = \frac{f}{2}R, \qquad C_P = \frac{\gamma R}{\gamma - 1} = \left(1 + \frac{f}{2}\right)R, \qquad \gamma = 1 + \frac{2}{f}" />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>গ্যাসের ধরন</th>
              <th>উদাহরণ</th>
              <th><MathInline tex="f" /></th>
              <th><MathInline tex="C_V" /> (<MathInline tex="\text{J mol}^{-1}\text{K}^{-1}" />)</th>
              <th><MathInline tex="C_P" /> (<MathInline tex="\text{J mol}^{-1}\text{K}^{-1}" />)</th>
              <th><MathInline tex="\gamma" /></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">এক-পারমাণবিক</td>
              <td>He, Ne, Ar</td>
              <td className="font-mono">3</td>
              <td className="font-mono"><MathInline tex="\frac{3}{2}R \approx 12.47" /></td>
              <td className="font-mono"><MathInline tex="\frac{5}{2}R \approx 20.78" /></td>
              <td className="font-mono font-bold">1.67 (5/3)</td>
            </tr>
            <tr>
              <td className="font-semibold">দ্বি-পারমাণবিক</td>
              <td>H₂, O₂, N₂, Cl₂</td>
              <td className="font-mono">5</td>
              <td className="font-mono"><MathInline tex="\frac{5}{2}R \approx 20.78" /></td>
              <td className="font-mono"><MathInline tex="\frac{7}{2}R \approx 29.10" /></td>
              <td className="font-mono font-bold">1.40 (7/5)</td>
            </tr>
            <tr>
              <td className="font-semibold">বহু-পারমাণবিক</td>
              <td>NH₃, CH₄, O₃, CO₂</td>
              <td className="font-mono">6</td>
              <td className="font-mono"><MathInline tex="3R \approx 24.94" /></td>
              <td className="font-mono"><MathInline tex="4R \approx 33.26" /></td>
              <td className="font-mono font-bold">1.33 (4/3)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">একাধিক আদর্শ গ্যাসের মিশ্রণের সূত্র (ওজনযুক্ত গড়)</h3>
      <p>
        <MathInline tex="n_1" /> মোল প্রথম গ্যাস (<MathInline tex="f_1, C_{V1}, C_{P1}" />) ও <MathInline tex="n_2" /> মোল
        দ্বিতীয় গ্যাস (<MathInline tex="f_2, C_{V2}, C_{P2}" />) মেশালে (মনে রাখতে হবে, মিশ্রণের <MathInline tex="\gamma" />{' '}
        কখনোই সাধারণ গড় <MathInline tex="\frac{\gamma_1 + \gamma_2}{2}" /> নয়!):
      </p>
      <MathBlock tex="f_{\text{mix}} = \frac{n_1 f_1 + n_2 f_2}{n_1 + n_2}, \qquad C_{V,\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}, \qquad C_{P,\text{mix}} = \frac{n_1 C_{P1} + n_2 C_{P2}}{n_1 + n_2}" />
      <MathBlock tex="\gamma_{\text{mix}} = \frac{C_{P,\text{mix}}}{C_{V,\text{mix}}} = \frac{n_1 C_{P1} + n_2 C_{P2}}{n_1 C_{V1} + n_2 C_{V2}} = 1 + \frac{2}{f_{\text{mix}}}" />

      <CpCvAndMixtureSim isDark={isDark} />

      {/* SECTION 3 */}
      <Heading id="isobaric-isochoric">৩. চারটি তাপগতীয় প্রক্রিয়া: সমচাপ ও সমআয়তন প্রক্রিয়া</Heading>

      <p>
        কোনো সিস্টেমের তিনটি তাপগতীয় স্থানাঙ্ক (<MathInline tex="P, V, T" />)-এর পরিবর্তনের ধরন অনুযায়ী তাপগতীয় প্রক্রিয়া{' '}
        <strong>৪ প্রকার</strong>: (১) সমচাপ, (২) সমআয়তন, (৩) সমোষ্ণ এবং (৪) রুদ্ধতাপীয় প্রক্রিয়া। নিচে প্রতিটি প্রক্রিয়ার
        পূর্ণাঙ্গ বিশ্লেষণ দেওয়া হলো।
      </p>

      <div className="space-y-4 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="text-base sm:text-lg font-bold text-[var(--fg)]">১। সমচাপ প্রক্রিয়া (Isobaric Process)</h3>
          <p className="text-sm sm:text-base text-[var(--muted)]">
            যে তাপগতীয় প্রক্রিয়ায় সিস্টেমের <strong>চাপ (<MathInline tex="P" />) সর্বদা স্থির</strong> থাকে
            (<MathInline tex="\Delta P = 0" />), তাকে সমচাপ প্রক্রিয়া বলে। স্থির চাপে অবাধে নড়াচড়া করতে সক্ষম পিস্টনযুক্ত
            সিলিন্ডারে তাপ দিলে বা নিলে এ প্রক্রিয়া ঘটে।
          </p>
          <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--muted)]">
            <li><strong>গ্যাস সূত্র (চার্লসের সূত্র):</strong> <MathInline tex="\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}" /> (অর্থাৎ <MathInline tex="V \propto T" />)।</li>
            <li><strong>কৃতকাজ ও প্রথম সূত্র:</strong> <MathInline tex="W = P(V_2 - V_1) = P\Delta V = nR\Delta T" />; <MathInline tex="\Delta U = nC_V\Delta T" />; <MathInline tex="Q = \Delta U + P\Delta V = nC_P\Delta T" />।</li>
            <li><strong>লেখচিত্র ও ঢাল:</strong> <MathInline tex="P\text{–}V" /> গ্রাফ হলো <MathInline tex="V" />-অক্ষের সমান্তরাল অনুভূমিক সরলরেখা (ঢাল <MathInline tex="\frac{dP}{dV} = 0" />); <MathInline tex="V\text{–}T" /> গ্রাফ মূলবিন্দুগামী সরলরেখা; <MathInline tex="T\text{–}P" /> গ্রাফ <MathInline tex="T" />-অক্ষের সমান্তরাল উল্লম্ব রেখা।</li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="text-base sm:text-lg font-bold text-[var(--fg)]">২। সমআয়তন প্রক্রিয়া (Isochoric Process)</h3>
          <p className="text-sm sm:text-base text-[var(--muted)]">
            যে তাপগতীয় প্রক্রিয়ায় সিস্টেমের <strong>আয়তন (<MathInline tex="V" />) সর্বদা স্থির</strong> থাকে
            (<MathInline tex="\Delta V = 0" />), তাকে সমআয়তন বা ধ্রুব-আয়তন প্রক্রিয়া বলে। সিলিন্ডারের পিস্টনকে দৃঢ়ভাবে আবদ্ধ
            (লক) রাখলে এ প্রক্রিয়া অর্জিত হয়।
          </p>
          <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--muted)]">
            <li><strong>গ্যাস সূত্র (চাপীয় সূত্র):</strong> <MathInline tex="\dfrac{P_1}{T_1} = \dfrac{P_2}{T_2}" /> (অর্থাৎ <MathInline tex="P \propto T" />)।</li>
            <li>
              <strong>কৃতকাজ ও প্রথম সূত্র:</strong> আয়তন স্থির বলে <MathInline tex="dV = 0 \implies \mathbf{dW = P\,dV = 0}" />!
              তাই প্রথম সূত্র থেকে <MathInline tex="\mathbf{dQ = dU = nC_V dT}" />—অর্থাৎ <strong>প্রযুক্ত সম্পূর্ণ তাপশক্তিই কেবল অভ্যন্তরীণ শক্তি বৃদ্ধিতে ব্যয় হয়</strong>।
            </li>
            <li>
              <strong>বাস্তব উদাহরণ:</strong> <strong>চলন্ত সাইকেল বা গাড়ির টায়ারের ভেতরের বাতাস!</strong> চলার সময় টায়ারের আয়তন প্রায় স্থির থাকে, অথচ রাস্তার ঘর্ষণে তাপ উৎপন্ন হয়ে ভেতরের গ্যাসের চাপ, তাপমাত্রা ও অভ্যন্তরীণ শক্তি বৃদ্ধি পায়।
            </li>
            <li><strong>লেখচিত্র ও ঢাল:</strong> <MathInline tex="P\text{–}V" /> গ্রাফ <MathInline tex="P" />-অক্ষের সমান্তরাল উল্লম্ব রেখা (ঢাল <MathInline tex="\frac{dP}{dV} = \infty" />); <MathInline tex="P\text{–}T" /> গ্রাফ মূলবিন্দুগামী সরলরেখা; <MathInline tex="\frac{P}{T}" /> বনাম <MathInline tex="P" /> বা <MathInline tex="T" /> গ্রাফ অনুভূমিক সরলরেখা।</li>
          </ul>
        </div>
      </div>

      {/* SECTION 4 */}
      <Heading id="isothermal-adiabatic">৪. সমোষ্ণ ও রুদ্ধতাপীয় প্রক্রিয়া (শর্ত, বৈশিষ্ট্য ও বাস্তব ঘটনা)</Heading>

      <h3 className="text-base sm:text-lg font-bold mt-3 mb-2">৩। সমোষ্ণ প্রক্রিয়া (Isothermal Process)</h3>
      <p>
        ইংরেজি <strong>Iso</strong> অর্থ <em>সমান</em> এবং <strong>Therm</strong> অর্থ <em>তাপমাত্রা</em>। যে তাপগতীয়
        প্রক্রিয়ায় সিস্টেমের <strong>তাপমাত্রা (<MathInline tex="T" />) সর্বদা ধ্রুব থাকে (<MathInline tex="\Delta T = 0" />)</strong>,
        তাকে সমোষ্ণ প্রক্রিয়া বলে।
      </p>
      <p>
        <strong>কীভাবে তাপমাত্রা স্থির থাকে?</strong> তাপ-সুপরিবাহী সিলিন্ডারে আবদ্ধ গ্যাসকে খুব ধীরে ধীরে প্রসারিত করলে গ্যাস
        নিজে কাজ করে ঠাণ্ডা হতে চায়—কিন্তু প্রক্রিয়াটি ধীর হওয়ায় পরিপার্শ্ব থেকে তাপ ভেতরে ঢুকে তাপমাত্রা স্থির রাখে (সমোষ্ণ
        প্রসারণ)। আবার ধীরে ধীরে সংকুচিত করলে উৎপন্ন বাড়তি তাপ বাইরে বেরিয়ে গিয়ে তাপমাত্রা স্থির রাখে (সমোষ্ণ সংকোচন)।
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <div className="font-bold mb-1.5">সমোষ্ণ পরিবর্তনের ৪টি শর্ত</div>
          <ol className="list-decimal pl-5 space-y-1 text-[var(--muted)]">
            <li>গ্যাসকে অবশ্যই একটি <strong>তাপ-সুপরিবাহী</strong> পাত্রে রাখতে হবে।</li>
            <li>পাত্রের চারপাশের মাধ্যমের তাপগ্রাহিতা বা তাপধারণ ক্ষমতা <strong>উচ্চ</strong> হতে হবে।</li>
            <li>চাপ ও আয়তনের পরিবর্তন অত্যন্ত <strong>ধীরে ধীরে</strong> সংঘটিত করতে হবে।</li>
            <li>তাপমাত্রা স্থির রাখার জন্য প্রয়োজনীয় তাপ গ্রহণ বা বর্জনের উপযোগী ব্যবস্থা থাকতে হবে।</li>
          </ol>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <div className="font-bold mb-1.5">সমোষ্ণ পরিবর্তনের ৫টি বৈশিষ্ট্য</div>
          <ol className="list-decimal pl-5 space-y-1 text-[var(--muted)]">
            <li>অন্তঃস্থ শক্তির কোনো পরিবর্তন হয় না (<MathInline tex="dU = 0, dT = 0" />)।</li>
            <li>এটি একটি ধীর ও প্রত্যাগামী (Reversible) প্রক্রিয়া।</li>
            <li>প্রয়োজনমতো তাপ গ্রহণ বা বর্জন করে তাপমাত্রা ধ্রুব রাখে।</li>
            <li>বয়েলের সূত্র মেনে চলে: <strong><MathInline tex="PV = \text{ধ্রুবক}" /></strong> (<MathInline tex="P_1 V_1 = P_2 V_2" />)।</li>
            <li><MathInline tex="P\text{–}V" /> লেখ আয়তাকার অধিবৃত্ত (অপেক্ষাকৃত কম খাড়া; উচ্চতর <MathInline tex="T_1 > T_2 > T_3" /> রেখা ওপরে থাকে; <MathInline tex="PV\text{–}V" /> ও <MathInline tex="T\text{–}V" /> রেখা অনুভূমিক)।</li>
          </ol>
        </div>
      </div>

      <Callout type="info" title="সমোষ্ণ প্রক্রিয়ার ৩টি ক্লাসিক অনুধাবন প্রশ্ন">
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>অভ্যন্তরীণ শক্তির পরিবর্তন শূন্য কেন?</strong> মেয়ারের প্রকল্প অনুসারে আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি শুধু তাপমাত্রার ওপর নির্ভর করে। সমোষ্ণ প্রক্রিয়ায় <MathInline tex="\Delta T = 0" /> বলে <MathInline tex="\Delta U = nC_V\Delta T = 0" />।</li>
          <li><strong>কোন প্রক্রিয়ায় তাপ সম্পূর্ণরূপে কাজে পরিণত হয়?</strong> সমোষ্ণ প্রক্রিয়ায়! কারণ <MathInline tex="dU = 0" /> হওয়ায় প্রথম সূত্র দাঁড়ায় <strong><MathInline tex="dQ = dW" /></strong>।</li>
          <li><strong>সমোষ্ণ প্রক্রিয়ায় গ্যাসের আপেক্ষিক তাপ অসীম কেন?</strong> <MathInline tex="C = \dfrac{\Delta Q}{n\Delta T} = \dfrac{\Delta Q}{0} = \mathbf{\infty}" /> (তাপ দিলেও তাপমাত্রা বাড়ে না!)।</li>
        </ul>
      </Callout>

      <h3 className="text-base sm:text-lg font-bold mt-6 mb-2">৪। রুদ্ধতাপীয় প্রক্রিয়া (Adiabatic Process)</h3>
      <p>
        গ্রিক শব্দ <strong>a</strong> (<em>না</em>) + <strong>dia</strong> (<em>সর্বত্র</em>) + <strong>bates</strong> (<em>তাপ</em>)
        অর্থাৎ <em>তাপ প্রবেশ বা নির্গমন হয় না</em>। যে তাপগতীয় প্রক্রিয়ায় সিস্টেম থেকে কোনো তাপ বাইরে যায় না বা বাইরে থেকেও
        কোনো তাপ সিস্টেমে আসে না (<strong><MathInline tex="dQ = 0" /></strong>), তাকে রুদ্ধতাপীয় প্রক্রিয়া বলে।
      </p>
      <p>
        প্রথম সূত্রে <MathInline tex="dQ = 0" /> বসালে পাই: <strong><MathInline tex="0 = dU + dW \implies dW = -dU" /></strong>।
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>রুদ্ধতাপীয় সংকোচন (সিস্টেম উষ্ণ হয়):</strong> গ্যাসকে তাপ-অন্তরক পাত্রে হঠাৎ সংকুচিত করলে বাইরে থেকে গ্যাসের
          ওপর কাজ হয় (<MathInline tex="dW" /> ঋণাত্মক), ফলে <MathInline tex="dU = -dW" /> ধনাত্মক হয়ে অভ্যন্তরীণ শক্তি ও তাপমাত্রা
          বেড়ে যায়। <em>উদাহরণ: সাইকেলের টায়ারে দ্রুত হাওয়া ভরার সময় পাম্পার ও বাতাস গরম হয়ে ওঠে।</em>
        </li>
        <li>
          <strong>রুদ্ধতাপীয় প্রসারণ (সিস্টেম শীতল হয়):</strong> গ্যাস হঠাৎ প্রসারিত হলে নিজের অভ্যন্তরীণ শক্তি খরচ করে কাজ
          করে (<MathInline tex="dW" /> ধনাত্মক), ফলে <MathInline tex="dU" /> ঋণাত্মক হয়ে তাপমাত্রা কমে যায়। <em>উদাহরণ: সাইকেল বা গাড়ির টায়ার হঠাৎ ফেটে গেলে যে বাতাস বের হয় তা ঠাণ্ডা লাগে!</em>
        </li>
      </ul>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <div className="font-bold mb-1.5">রুদ্ধতাপীয় পরিবর্তনের ৩টি শর্ত</div>
          <ol className="list-decimal pl-5 space-y-1 text-[var(--muted)]">
            <li>গ্যাসকে অবশ্যই <strong>তাপ-কুপরিবাহী</strong> পাত্রে রাখতে হবে।</li>
            <li>পাত্রের চারপাশের মাধ্যমের তাপগ্রাহিতা <strong>কম</strong> হতে হবে।</li>
            <li>চাপ ও আয়তনের পরিবর্তন অত্যন্ত <strong>দ্রুত/হঠাৎ</strong> করতে হবে যেন তাপ বিনিময়ের সুযোগ না থাকে।</li>
          </ol>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
          <div className="font-bold mb-1.5">রুদ্ধতাপীয় পরিবর্তনের ৬টি বৈশিষ্ট্য</div>
          <ol className="list-decimal pl-5 space-y-1 text-[var(--muted)]">
            <li>এটি বিচ্ছিন্ন সিস্টেম; তাপের আদান-প্রদান হয় না (<MathInline tex="dQ = 0" />, এবং প্রত্যাবর্তী হলে এন্ট্রপি ধ্রুব <MathInline tex="\Delta S = 0" />)।</li>
            <li>এই পরিবর্তনে তাপমাত্রা ও অভ্যন্তরীণ শক্তি অবশ্যই পরিবর্তিত হয়।</li>
            <li>এটি একটি অত্যন্ত দ্রুত বা আকস্মিক প্রক্রিয়া।</li>
            <li>আদর্শ গ্যাসের সমীকরণ: <strong><MathInline tex="PV^\gamma = \text{ধ্রুবক}" /></strong>।</li>
            <li>রুদ্ধতাপীয় লেখ সমোষ্ণ লেখ অপেক্ষা <strong><MathInline tex="\gamma" /> গুণ বেশি খাড়া</strong>।</li>
            <li>আপেক্ষিক তাপ শূন্য: <MathInline tex="C = \dfrac{\Delta Q}{n\Delta T} = \dfrac{0}{n\Delta T} = \mathbf{0}" />।</li>
          </ol>
        </div>
      </div>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">একনজরে ৪টি তাপগতীয় প্রক্রিয়ার তুলনামূলক ছক</h3>
      <div className="overflow-x-auto my-3 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>বিষয়বস্তু</th>
              <th>সমআয়তন (Isochoric)</th>
              <th>সমচাপ (Isobaric)</th>
              <th>সমোষ্ণ (Isothermal)</th>
              <th>রুদ্ধতাপীয় (Adiabatic)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">চেনার উপায়</td>
              <td>দৃঢ় আবদ্ধ পিস্টন; চলন্ত টায়ার</td>
              <td>স্থির চাপে মুক্ত পিস্টন</td>
              <td>সুপরিবাহী পাত্র, খুব ধীরে</td>
              <td>কুপরিবাহী পাত্র, হঠাৎ; টায়ার ফাটা</td>
            </tr>
            <tr>
              <td className="font-semibold">ধ্রুব রাশি</td>
              <td><MathInline tex="V" /> ধ্রুব (<MathInline tex="\Delta V=0" />)</td>
              <td><MathInline tex="P" /> ধ্রুব (<MathInline tex="\Delta P=0" />)</td>
              <td><MathInline tex="T" /> ধ্রুব (<MathInline tex="\Delta T=0" />)</td>
              <td><MathInline tex="Q, S" /> ধ্রুব (<MathInline tex="\Delta Q=0" />)</td>
            </tr>
            <tr>
              <td className="font-semibold">গ্যাস সূত্র</td>
              <td><MathInline tex="\frac{P_1}{T_1} = \frac{P_2}{T_2}" /></td>
              <td><MathInline tex="\frac{V_1}{T_1} = \frac{V_2}{T_2}" /></td>
              <td><MathInline tex="P_1 V_1 = P_2 V_2" /></td>
              <td><MathInline tex="PV^\gamma, TV^{\gamma-1}, T^\gamma P^{1-\gamma}" /> ধ্রুব</td>
            </tr>
            <tr>
              <td className="font-semibold">প্রথম সূত্র</td>
              <td><MathInline tex="W=0;\; Q=\Delta U" /></td>
              <td><MathInline tex="Q=\Delta U + P\Delta V" /></td>
              <td><MathInline tex="\Delta U=0;\; Q=W" /></td>
              <td><MathInline tex="Q=0;\; W=-\Delta U" /></td>
            </tr>
            <tr>
              <td className="font-semibold">আপেক্ষিক তাপ</td>
              <td><MathInline tex="C_V" /></td>
              <td><MathInline tex="C_P" /></td>
              <td><strong>অসীম (<MathInline tex="\infty" />)</strong></td>
              <td><strong>শূন্য (0)</strong></td>
            </tr>
            <tr>
              <td className="font-semibold"><MathInline tex="P\text{–}V" /> ঢাল</td>
              <td><MathInline tex="\infty" /> (উল্লম্ব)</td>
              <td><MathInline tex="0" /> (অনুভূমিক)</td>
              <td><MathInline tex="-\frac{P}{V}" /></td>
              <td><MathInline tex="-\gamma\frac{P}{V}" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 5 */}
      <Heading id="adiabatic-proofs">৫. ঢাল (<MathInline tex="\gamma" /> গুণ খাড়া) ও রুদ্ধতাপীয় সমীকরণসমূহ</Heading>

      <h3 className="text-base sm:text-lg font-bold mt-3 mb-2">প্রমাণ: রুদ্ধতাপীয় রেখা সমোষ্ণ রেখা অপেক্ষা <MathInline tex="\gamma" /> গুণ খাড়া</h3>
      <p>কোনো <MathInline tex="P\text{–}V" /> লেখের ঢাল হলো <MathInline tex="\dfrac{dP}{dV}" />। উভয় সমীকরণকে <MathInline tex="V" />-এর সাপেক্ষে অন্তরীকরণ করে পাই:</p>
      <MathBlock tex="\text{সমোষ্ণ } (PV = \text{ধ্রুবক}) \implies P\cdot 1 + V\frac{dP}{dV} = 0 \implies \left(\frac{dP}{dV}\right)_T = -\frac{P}{V}" />
      <MathBlock tex="\text{রুদ্ধতাপ } (PV^\gamma = \text{ধ্রুবক}) \implies P\gamma V^{\gamma-1} + V^\gamma\frac{dP}{dV} = 0 \implies \frac{\gamma P}{V} + \frac{dP}{dV} = 0 \implies \left(\frac{dP}{dV}\right)_Q = -\gamma\frac{P}{V}" />
      <MathBlock tex="\therefore \quad \frac{\text{রুদ্ধতাপীয় রেখার ঢাল}}{\text{সমোষ্ণ রেখার ঢাল}} = \frac{-\gamma(P/V)}{-(P/V)} = \mathbf{\gamma} \qquad [\because \gamma > 1]" />

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">রুদ্ধতাপীয় ৪টি সমীকরণের ধাপে ধাপে প্রতিপাদন</h3>
      <p>
        <strong>(১) <MathInline tex="PV^\gamma = \text{ধ্রুবক}" />:</strong> <MathInline tex="1\text{ mol}" /> গ্যাসে
        রুদ্ধতাপীয় শর্ত <MathInline tex="dQ = C_V\,dT + P\,dV = 0" /> এবং <MathInline tex="PV = RT \implies V\,dP + P\,dV = R\,dT \implies dT = \frac{V\,dP + P\,dV}{R}" />{' '}
        বসিয়ে (<MathInline tex="R = C_P - C_V" />):
      </p>
      <MathBlock tex="C_V(V\,dP + P\,dV) + (C_P - C_V)P\,dV = 0 \implies C_V V\,dP + C_P P\,dV = 0" />
      <MathBlock tex="\text{উভয় পক্ষকে } C_V PV \text{ দিয়ে ভাগ করে: } \frac{dP}{P} + \gamma\frac{dV}{V} = 0 \xrightarrow{\text{সমাকলন}} \ln P + \gamma\ln V = \ln K \implies \mathbf{P_1 V_1^\gamma = P_2 V_2^\gamma}" />

      <p>
        <strong>(২) <MathInline tex="TV^{\gamma-1} = \text{ধ্রুবক}" />:</strong> <MathInline tex="P = \frac{RT}{V}" /> বসিয়ে:{' '}
        <MathInline tex="\frac{RT}{V}\cdot V^\gamma = K \implies \mathbf{T_1 V_1^{\gamma-1} = T_2 V_2^{\gamma-1}}" />।
      </p>
      <p>
        <strong>(৩) <MathInline tex="T^\gamma P^{1-\gamma} = \text{ধ্রুবক}" />:</strong> <MathInline tex="V = \frac{RT}{P}" /> বসিয়ে:{' '}
        <MathInline tex="P\left(\frac{RT}{P}\right)^\gamma = K \implies T^\gamma P^{1-\gamma} = \text{ধ্রুবক} \implies \mathbf{T_1 P_1^{\frac{1-\gamma}{\gamma}} = T_2 P_2^{\frac{1-\gamma}{\gamma}}}" />।
      </p>
      <p>
        <strong>(৪) ঘনত্বের সাথে সম্পর্ক (<MathInline tex="P\rho^{-\gamma} = \text{ধ্রুবক}" />):</strong>{' '}
        <MathInline tex="V = \frac{m}{\rho}" /> বসিয়ে: <MathInline tex="P\left(\frac{m}{\rho}\right)^\gamma = K \implies \mathbf{\frac{P_1}{\rho_1^\gamma} = \frac{P_2}{\rho_2^\gamma}}" />।
      </p>

      <ProcessesSlopeAndAdiabaticSim isDark={isDark} />

      {/* SECTION 6 */}
      <Heading id="work-derivations">৬. সমোষ্ণ ও রুদ্ধতাপীয় প্রসারণ-সংকোচনে কৃতকাজের প্রমাণ</Heading>

      <h3 className="text-base sm:text-lg font-bold mt-3 mb-2">(ক) সমোষ্ণ প্রসারণ ও সংকোচনে কৃতকাজ</h3>
      <p>স্থির তাপমাত্রা <MathInline tex="T" />-তে <MathInline tex="n" /> মোল গ্যাসের আয়তন <MathInline tex="V_1 \to V_2" /> পরিবর্তনে (<MathInline tex="P = \frac{nRT}{V}" />):</p>
      <MathBlock tex="W = \int_{V_1}^{V_2} P\,dV = \int_{V_1}^{V_2} \frac{nRT}{V}\,dV = nRT\Big[\ln V\Big]_{V_1}^{V_2} = \mathbf{nRT\ln\left(\frac{V_2}{V_1}\right)} = 2.303\,nRT\log_{10}\left(\frac{V_2}{V_1}\right) = \mathbf{nRT\ln\left(\frac{P_1}{P_2}\right)}" />
      <p className="text-sm text-[var(--muted)]">
        প্রসারণে (<MathInline tex="V_2 > V_1" />) <MathInline tex="W" /> ধনাত্মক (<MathInline tex="+" />); সংকোচনে (<MathInline tex="V_2 < V_1" />)
        <MathInline tex="W" /> ঋণাত্মক (<MathInline tex="-" />)। শুধু গ্যাসের ওপর কৃতকাজের ধনাত্মক মান:{' '}
        <MathInline tex="W_{\text{সংকোচন}} = -nRT\ln\frac{V_2}{V_1} = nRT\ln\frac{V_1}{V_2}" />।
      </p>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">(খ) রুদ্ধতাপীয় প্রসারণ ও সংকোচনে কৃতকাজ</h3>
      <p>রুদ্ধতাপীয় প্রক্রিয়ায় <MathInline tex="PV^\gamma = K \implies P = KV^{-\gamma}" /> বসিয়ে সমাকলন করে (<MathInline tex="K = P_1 V_1^\gamma = P_2 V_2^\gamma" />):</p>
      <MathBlock tex="W = \int_{V_1}^{V_2} K V^{-\gamma}\,dV = \frac{1}{1-\gamma}\Big(P_2 V_2^\gamma \cdot V_2^{1-\gamma} - P_1 V_1^\gamma \cdot V_1^{1-\gamma}\Big) = \frac{P_1 V_1 - P_2 V_2}{\gamma - 1}" />
      <MathBlock tex="\therefore \quad \mathbf{W = \frac{nR}{\gamma - 1}(T_1 - T_2) = \frac{nR}{1 - \gamma}(T_2 - T_1) = n C_V (T_1 - T_2) = -\Delta U}" />
      <p className="text-sm text-[var(--muted)]">
        প্রসারণে (<MathInline tex="T_1 > T_2" />) কাজ ধনাত্মক; সংকোচনে (<MathInline tex="T_2 > T_1" />) কাজ ঋণাত্মক (এবং শুধু
        গ্যাসের ওপর কৃতকাজের ধনাত্মক মান: <MathInline tex="W_{\text{সংকোচন}} = \frac{P_2 V_2 - P_1 V_1}{\gamma - 1} = \frac{nR}{\gamma - 1}(T_2 - T_1)" />)।
      </p>

      <IsoVsAdiabaticWorkSim isDark={isDark} />

      <Callout type="warning" title="প্রসারণ বনাম সংকোচনে কৃতকাজের ক্রম (গুরুত্বপূর্ণ!)">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>সমান প্রসারণে:</strong> <MathInline tex="W_{\text{সমচাপ}} > W_{\text{সমোষ্ণ}} > W_{\text{রুদ্ধতাপীয়}} > W_{\text{সমআয়তন}}\,(0)" /></li>
          <li><strong>সমান সংকোচনে (কাজের মান):</strong> <MathInline tex="|W_{\text{রুদ্ধতাপীয়}}| > |W_{\text{সমোষ্ণ}}| > |W_{\text{সমচাপ}}|" /></li>
        </ul>
      </Callout>

      {/* SECTION 7 */}
      <Heading id="comparison">৭. সমোষ্ণ বনাম রুদ্ধতাপীয় প্রক্রিয়ার ১০টি মূল পার্থক্য</Heading>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>ক্রমিক</th>
              <th>সমোষ্ণ প্রক্রিয়া (Isothermal)</th>
              <th>রুদ্ধতাপীয় প্রক্রিয়া (Adiabatic)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>১</td><td>প্রয়োজনমতো তাপ প্রয়োগ বা প্রত্যাহার করতে হয়।</td><td>তাপ প্রয়োগ বা প্রত্যাহার করতে হয় না।</td></tr>
            <tr><td>২</td><td>তাপমাত্রা ধ্রুব (<MathInline tex="\Delta T = 0" />)।</td><td>তাপ ধ্রুব (<MathInline tex="\Delta Q = 0" />)।</td></tr>
            <tr><td>৩</td><td>সিস্টেমটি বদ্ধ সিস্টেম।</td><td>সিস্টেমটি বিচ্ছিন্ন সিস্টেম।</td></tr>
            <tr><td>৪</td><td>পাত্রটি তাপের সুপরিবাহী হওয়া প্রয়োজন।</td><td>পাত্রটি তাপের কুপরিবাহী হওয়া প্রয়োজন।</td></tr>
            <tr><td>৫</td><td>এটি ধীর প্রক্রিয়া।</td><td>এটি দ্রুত বা হঠাৎ প্রক্রিয়া।</td></tr>
            <tr><td>৬</td><td>চারপাশের মাধ্যমের তাপগ্রাহিতা উচ্চ হতে হয়।</td><td>চারপাশের মাধ্যমের তাপগ্রাহিতা নিম্ন হতে হয়।</td></tr>
            <tr><td>৭</td><td>অভ্যন্তরীণ শক্তি ধ্রুব (<MathInline tex="\Delta U = 0" />)।</td><td>অভ্যন্তরীণ শক্তি ধ্রুব নয় (<MathInline tex="\Delta U \neq 0" />)।</td></tr>
            <tr><td>৮</td><td>গ্যাসের আপেক্ষিক তাপ অসীম (<MathInline tex="\infty" />)।</td><td>গ্যাসের আপেক্ষিক তাপ শূন্য (<MathInline tex="0" />)।</td></tr>
            <tr><td>৯</td><td><MathInline tex="PV = \text{ধ্রুবক}" /> মেনে চলে।</td><td><MathInline tex="PV^\gamma = \text{ধ্রুবক}" /> মেনে চলে।</td></tr>
            <tr><td>১০</td><td>লেখ কম খাড়া; ঢাল <MathInline tex="-\frac{P}{V}" />।</td><td>লেখ <MathInline tex="\gamma" /> গুণ বেশি খাড়া; ঢাল <MathInline tex="-\gamma\frac{P}{V}" />।</td></tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 8 */}
      <Heading id="math-problems">৮. সূত্রাবলি, গাণিতিক উদাহরণ ও কুইজ</Heading>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>বিষয়</th>
              <th>মূল সূত্র</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">মোলার আপেক্ষিক তাপ ও <MathInline tex="\gamma" /></td>
              <td><MathInline tex="C_P - C_V = R;\quad C_V = \frac{R}{\gamma-1} = \frac{f}{2}R;\quad C_P = \frac{\gamma R}{\gamma-1};\quad \gamma = 1 + \frac{2}{f}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">গ্যাস মিশ্রণ</td>
              <td><MathInline tex="f_{\text{mix}} = \frac{n_1 f_1 + n_2 f_2}{n_1 + n_2};\quad \gamma_{\text{mix}} = \frac{n_1 C_{P1} + n_2 C_{P2}}{n_1 C_{V1} + n_2 C_{V2}} = 1 + \frac{2}{f_{\text{mix}}}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">রুদ্ধতাপীয় সমীকরণসমূহ</td>
              <td><MathInline tex="P_1 V_1^\gamma = P_2 V_2^\gamma;\quad T_1 V_1^{\gamma-1} = T_2 V_2^{\gamma-1};\quad T_1 P_1^{\frac{1-\gamma}{\gamma}} = T_2 P_2^{\frac{1-\gamma}{\gamma}};\quad \frac{P_1}{\rho_1^\gamma} = \frac{P_2}{\rho_2^\gamma}" /></td>
            </tr>
            <tr>
              <td className="font-semibold">সমোষ্ণ ও রুদ্ধতাপীয় কৃতকাজ</td>
              <td><MathInline tex="W_{\text{iso}} = nRT\ln\frac{V_2}{V_1} = nRT\ln\frac{P_1}{P_2};\quad W_{\text{ad}} = \frac{P_1 V_1 - P_2 V_2}{\gamma-1} = \frac{nR}{\gamma-1}(T_1 - T_2)" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="space-y-3 my-4 text-sm sm:text-base">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ১ (γ থেকে সরাসরি Cv ও Cp নির্ণয়)</div>
          <p className="text-[var(--muted)]">
            <strong>(ক)</strong> <MathInline tex="\gamma = \frac{3}{2}" /> হলে: <MathInline tex="C_V = \frac{R}{3/2 - 1} = \mathbf{2R}" /> এবং <MathInline tex="C_P = \frac{3}{2}(2R) = \mathbf{3R}" />।
          </p>
          <p className="text-[var(--muted)]">
            <strong>(খ)</strong> CO₂-এর <MathInline tex="\gamma = 1.33, R = 8.31" /> হলে: <MathInline tex="C_V = \frac{8.31}{0.33} = \mathbf{25.18}" /> এবং <MathInline tex="C_P = 25.18 + 8.31 = \mathbf{33.49\text{ J mol}^{-1}\text{K}^{-1}}" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ২ (ঘনত্ব থেকে R বের করে O₂-এর Cv ও Cp এবং কিলোক্যালরি এককে He)</div>
          <p className="text-[var(--muted)]">
            <strong>(ক)</strong> স্বাভাবিক চাপে (<MathInline tex="1.013\times 10^5\text{ Pa}" />) ও <MathInline tex="273\text{ K}" />-এ অক্সিজেনের ঘনত্ব{' '}
            <MathInline tex="1.428\text{ kg m}^{-3}" /> (<MathInline tex="M = 32\times 10^{-3}\text{ kg mol}^{-1}, \gamma = 1.4" />):
          </p>
          <MathBlock tex="R = \frac{PM}{\rho T} = 8.315\text{ J mol}^{-1}\text{K}^{-1} \implies C_V = \frac{8.315}{0.4} = \mathbf{20.79}, \quad C_P = \mathbf{29.10\text{ J mol}^{-1}\text{K}^{-1}}" />
          <p className="text-[var(--muted)]">
            <strong>(খ)</strong> STP-তে <MathInline tex="1\text{ kmol He}" /> (<MathInline tex="V = 22.42\text{ m}^3" />)-এর{' '}
            <MathInline tex="C_V = 3.0\text{ kcal kg-mol}^{-1}\text{K}^{-1} = 12.6\text{ J mol}^{-1}\text{K}^{-1}" /> হলে{' '}
            <MathInline tex="C_P = 12.6 + 8.32 = \mathbf{20.92\text{ J mol}^{-1}\text{K}^{-1}}" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৩ (গ্যাস মিশ্রণে মোল সংখ্যার অনুপাত)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="n_1" /> মোল এক-পারমাণবিক (<MathInline tex="f_1=3" />) ও <MathInline tex="n_2" /> মোল দ্বি-পারমাণবিক
            (<MathInline tex="f_2=5" />) গ্যাসের মিশ্রণের <MathInline tex="\gamma_{\text{mix}} = \frac{3}{2}" /> হলে:
          </p>
          <MathBlock tex="1 + \frac{2}{f_{\text{mix}}} = \frac{3}{2} \implies f_{\text{mix}} = 4 = \frac{3n_1 + 5n_2}{n_1 + n_2} \implies \mathbf{n_1 = n_2}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৪ (হঠাৎ প্রসারণে তাপমাত্রা ও হঠাৎ সংকোচনে চাপ)</div>
          <p className="text-[var(--muted)]">
            <strong>(ক)</strong> <MathInline tex="137^\circ\text{C}" /> (<MathInline tex="410\text{ K}" />) তাপমাত্রার গ্যাস হঠাৎ ৫ গুণ প্রসারিত হলে (<MathInline tex="\gamma=1.4" />):
          </p>
          <MathBlock tex="T_2 = 410\left(\frac{1}{5}\right)^{0.4} = 215.38\text{ K} = \mathbf{-57.62^\circ\text{C}}" />
          <p className="text-[var(--muted)]">
            <strong>(খ)</strong> <MathInline tex="1\text{ atm}" /> চাপে গ্যাসকে হঠাৎ সংকুচিত করে অর্ধেক আয়তন করলে:{' '}
            <MathInline tex="P_2 = 1\times 2^{1.4}\text{ atm} = 2.64\text{ atm} = \mathbf{2.67\times 10^5\text{ Pa}}" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৫ (CO₂ চেম্বার বিস্ফোরণে ঘনত্বের পরিবর্তন)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="1\text{ atm}" /> চাপে <MathInline tex="100\text{ kg m}^{-3}" /> ঘনত্বের CO₂ (<MathInline tex="\gamma=1.33" />)
            চেম্বার <MathInline tex="2\text{ atm}" /> চাপে হঠাৎ ফেটে গেলে ঘনত্বের পরিবর্তন কত?
          </p>
          <MathBlock tex="\rho_2 = \rho_1\left(\frac{P_2}{P_1}\right)^{\frac{1}{\gamma}} = 100 \times 2^{\frac{1}{1.33}} = 168.4\text{ kg m}^{-3} \implies \Delta\rho = \mathbf{68.4\text{ kg m}^{-3}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৬ (সমোষ্ণ কৃতকাজ ও একই চাপ পেতে প্রসারণ অনুপাত)</div>
          <p className="text-[var(--muted)]">
            <strong>(ক)</strong> <MathInline tex="T = 400\text{ K}" />-এ <MathInline tex="4\text{ mol}" /> গ্যাস সমোষ্ণ প্রক্রিয়ায় দ্বিগুণ হলে:{' '}
            <MathInline tex="W = 4\times 8.314\times 400\ln 2 = \mathbf{9220.5\text{ J}}" />।
          </p>
          <p className="text-[var(--muted)]">
            <strong>(খ)</strong> রুদ্ধতাপে (<MathInline tex="\gamma=1.4" />) দ্বিগুণ প্রসারণে যে চাপ হয় (<MathInline tex="P_1/2^{1.4}" />),
            সমোষ্ণে সেই চাপ পেতে প্রসারণ অনুপাত <MathInline tex="\frac{V_{\text{iso}}}{V_1} = 2^{1.4} = \mathbf{2.64}" /> গুণ।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৭ (যৌথ সমোষ্ণ ও রুদ্ধতাপীয় প্রসারণে মোট কাজ)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="300\text{ K}, 10^6\text{ Pa}, 0.001\text{ m}^3" /> গ্যাস (<MathInline tex="\gamma=1.4" />)-কে প্রথমে সমোষ্ণ
            ও পরে রুদ্ধতাপীয় প্রক্রিয়ায় প্রতিবার দ্বিগুণ (<MathInline tex="1:2" />) প্রসারিত করলে (<MathInline tex="nRT_1 = P_1V_1 = 1000\text{ J}" />):
          </p>
          <MathBlock tex="W_1 = 1000\ln 2 = 693.15\text{ J}, \quad T_2 = 300(0.5)^{0.4} = 227.36\text{ K}, \quad W_2 = \frac{1000/300}{0.4}(300-227.36) = 605.33\text{ J}" />
          <MathBlock tex="\therefore \; W_{\text{total}} = 693.15 + 605.33 = \mathbf{1298.48\text{ J}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৮ (৩-ধাপের প্রসারণ-সংকোচনে চূড়ান্ত আয়তন শর্টকাট)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="T_1" /> তাপমাত্রায় <MathInline tex="2\text{ m}^3" /> গ্যাসকে রুদ্ধতাপীয় প্রসারণে <MathInline tex="4\text{ m}^3" />,
            তারপর সমোষ্ণ প্রসারণে <MathInline tex="10\text{ m}^3" />, এবং শেষে রুদ্ধতাপীয় সংকোচনে আবার <MathInline tex="T_1" />-এ আনলে:
          </p>
          <MathBlock tex="\frac{V_2}{V_1} = \frac{V_3}{V_4} \implies \frac{4}{2} = \frac{10}{V_4} \implies V_4 = \mathbf{5\text{ m}^3}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৯ (শতাংশ পরিবর্তন ও পরিবাহী বনাম অপরিবাহী সিলিন্ডার)</div>
          <p className="text-[var(--muted)]">
            <strong>(ক)</strong> রুদ্ধতাপে (<MathInline tex="\gamma=1.4" />) আয়তন <MathInline tex="0.5\%" /> কমলে চাপের পরিবর্তন:{' '}
            <MathInline tex="\frac{dP}{P} = -\gamma\frac{dV}{V} = -1.4(-0.5\%) = \mathbf{+0.7\%}" />।
          </p>
          <p className="text-[var(--muted)]">
            <strong>(খ)</strong> <MathInline tex="600\text{ K}" />-এ <MathInline tex="1\text{ mol He}" /> (<MathInline tex="\gamma=1.67" />)-এর
            চাপ অর্ধেক করলে পরিবাহী (সমোষ্ণ) সিলিন্ডারে কাজ <MathInline tex="W_1 = RT\ln 2 = \mathbf{3457.7\text{ J}}" />, আর অপরিবাহী
            (রুদ্ধতাপীয়) সিলিন্ডারে <MathInline tex="T_2 = 454.34\text{ K} \implies W_2 = \mathbf{1807.5\text{ J}}" /> (<MathInline tex="W_1 > W_2" />)।
          </p>
        </div>
      </div>

      <QuizSection questions={LECTURE_03_QUIZ} title="নিজেকে যাচাই করুন" />
    </article>
  );
}
