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
        <strong>মোলার আপেক্ষিক তাপ বা মোলার তাপধারণ ক্ষমতা (<MathInline tex="C" />):</strong>{' '}
        <MathInline tex="1\text{ mol}" /> গ্যাসের তাপমাত্রা <MathInline tex="1\text{ K}" /> বৃদ্ধি করতে প্রয়োজনীয় তাপশক্তিকে
        ওই গ্যাসের মোলার আপেক্ষিক তাপ বলে। সূত্র:{' '}
        <MathInline tex="C = \dfrac{\Delta Q}{n\Delta T}" /> (একক: <MathInline tex="\text{J mol}^{-1}\text{K}^{-1}" />)।
      </p>

      <p>
        <strong>গ্যাসের মোলার আপেক্ষিক তাপ ২ প্রকার কেন?</strong> কঠিন ও তরলে তাপ দিলে চাপ ও আয়তনের পরিবর্তন নগণ্য; কিন্তু
        গ্যাসে তাপ দিলে <strong>চাপ (<MathInline tex="P" />) ও আয়তন (<MathInline tex="V" />) উভয়ই ব্যাপকভাবে পরিবর্তিত হয়</strong>।
        তাই একবার আয়তন স্থির রেখে এবং আরেকবার চাপ স্থির রেখে ২টি মোলার আপেক্ষিক তাপ সংজ্ঞায়িত করা হয়:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1">
          <div className="font-bold">১. স্থির আয়তনে মোলার আপেক্ষিক তাপ (<MathInline tex="C_V" />)</div>
          <p className="text-[var(--muted)]">
            আয়তন স্থির রেখে <MathInline tex="1\text{ mol}" /> গ্যাসের তাপমাত্রা <MathInline tex="1\text{ K}" /> বাড়াতে প্রয়োজনীয় তাপ:
            <MathInline tex="Q_V = nC_V\Delta T" />। স্থির আয়তনে <MathInline tex="dW = 0" /> হওয়ায় যেকোনো প্রক্রিয়াতেই{' '}
            <strong><MathInline tex="\Delta U = nC_V\Delta T" /></strong>।
          </p>
        </div>
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1">
          <div className="font-bold">২. স্থির চাপে মোলার আপেক্ষিক তাপ (<MathInline tex="C_P" />)</div>
          <p className="text-[var(--muted)]">
            চাপ স্থির রেখে <MathInline tex="1\text{ mol}" /> গ্যাসের তাপমাত্রা <MathInline tex="1\text{ K}" /> বাড়াতে প্রয়োজনীয় তাপ:
            <MathInline tex="Q_P = nC_P\Delta T" />।
          </p>
        </div>
      </div>

      <Callout type="info" title="গুরুত্বপূর্ণ প্রশ্ন: সর্বদা Cp > Cv হয় কেন?">
        <p>
          স্থির আয়তনে পিস্টন আবদ্ধ থাকায় কোনো বাহ্যিক কাজ হয় না (<MathInline tex="dW = 0" />)—প্রদত্ত পুরো তাপই কেবল গ্যাসের
          তাপমাত্রা বাড়ায়। কিন্তু স্থির চাপে পিস্টন মুক্ত থাকায় তাপমাত্রা বাড়ানোর পাশাপাশি পিস্টন ঠেলে{' '}
          <strong>বাহ্যিক কাজ (আয়তন প্রসারণ)</strong> করতে অতিরিক্ত তাপ লাগে। তাই সমান <MathInline tex="1\text{ K}" />{' '}
          তাপমাত্রা বৃদ্ধিতে <MathInline tex="dQ_P > dQ_V \implies C_P > C_V" />।
        </p>
      </Callout>

      {/* SECTION 2 */}
      <Heading id="mayer-gamma">২. <MathInline tex="C_P - C_V = R" /> প্রমাণ, <MathInline tex="\gamma" /> ও গ্যাস মিশ্রণ</Heading>

      <p>
        ঘর্ষণহীন পিস্টনযুক্ত সিলিন্ডারে <MathInline tex="1\text{ mol}" /> আদর্শ গ্যাসে স্থির চাপ <MathInline tex="P" />-তে{' '}
        <MathInline tex="dQ" /> তাপ দিলে তাপমাত্রা <MathInline tex="dT" />, আয়তন <MathInline tex="dV" /> এবং অন্তঃস্থ শক্তি{' '}
        <MathInline tex="dU" /> বৃদ্ধি পায়। প্রথম সূত্র <MathInline tex="dQ = dU + P\,dV" />-এ:
      </p>

      <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
        <li>অন্তঃস্থ শক্তি বৃদ্ধি: <MathInline tex="dU = C_V\,dT" /></li>
        <li>স্থির চাপে প্রযুক্ত তাপ: <MathInline tex="dQ = C_P\,dT" /></li>
        <li><MathInline tex="PV = RT" />-কে <MathInline tex="T" />-এর সাপেক্ষে অন্তরীকরণ করে (<MathInline tex="P" /> স্থির): <MathInline tex="P\frac{dV}{dT} = R \implies P\,dV = R\,dT" /></li>
      </ul>

      <MathBlock tex="C_P\,dT = C_V\,dT + R\,dT \implies \mathbf{C_P - C_V = R}" />

      <p>
        <strong><MathInline tex="\gamma" /> (গামা)-এর সংজ্ঞা ও গুরুত্ব:</strong> স্থির চাপে ও স্থির আয়তনে মোলার আপেক্ষিক
        তাপের অনুপাত <MathInline tex="\gamma = \dfrac{C_P}{C_V}" /> (সর্বদা <MathInline tex="\gamma > 1" />)। এটি (১) বায়ুতে
        শব্দের বেগ <MathInline tex="v = \sqrt{\frac{\gamma P}{\rho}}" />, (২) রুদ্ধতাপীয় সমীকরণ <MathInline tex="PV^\gamma = \text{ধ্রুবক}" />,
        এবং (৩) গ্যাসের আণবিক গঠন নির্ণয়ে ব্যবহৃত হয়।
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

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">একাধিক আদর্শ গ্যাসের মিশ্রণের সূত্র</h3>
      <MathBlock tex="f_{\text{mix}} = \frac{n_1 f_1 + n_2 f_2}{n_1 + n_2}, \qquad \gamma_{\text{mix}} = \frac{n_1 C_{P1} + n_2 C_{P2}}{n_1 C_{V1} + n_2 C_{V2}} = 1 + \frac{2}{f_{\text{mix}}}" />

      <CpCvAndMixtureSim isDark={isDark} />

      {/* SECTION 3 */}
      <Heading id="four-processes">৩. চারটি তাপগতীয় প্রক্রিয়ার গভীর বিশ্লেষণ</Heading>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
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
              <td>দৃঢ় আবদ্ধ পিস্টন; চলন্ত গাড়ির টায়ার</td>
              <td>স্থির চাপে মুক্ত পিস্টন</td>
              <td>সুপরিবাহী পাত্র, খুব ধীরে</td>
              <td>কুপরিবাহী পাত্র, হঠাৎ/দ্রুত; টায়ার ফাটা</td>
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

      <Callout type="tip" title="গুরুত্বপূর্ণ অনুধাবন ও বাস্তব ঘটনা">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>কোন প্রক্রিয়ায় তাপ সম্পূর্ণ কাজে পরিণত হয়?</strong> সমোষ্ণ প্রক্রিয়ায় (<MathInline tex="\Delta T = 0 \implies \Delta U = 0 \implies dQ = dW" />)।</li>
          <li><strong>সমোষ্ণ আপেক্ষিক তাপ অসীম ও রুদ্ধতাপীয় শূন্য কেন?</strong> <MathInline tex="C = \frac{\Delta Q}{n\Delta T}" />। সমোষ্ণে <MathInline tex="\Delta T = 0 \implies C = \infty" />; রুদ্ধতাপীয়ে <MathInline tex="\Delta Q = 0 \implies C = 0" />।</li>
          <li><strong>রুদ্ধতাপীয় প্রসারণে শীতল ও সংকোচনে উষ্ণ হয় কেন?</strong> <MathInline tex="dW = -dU" />। প্রসারণে গ্যাস নিজ অন্তঃস্থ শক্তি ভেঙে কাজ করে (টায়ার ফাটা বাতাস ঠাণ্ডা), আর সংকোচনে বাইরের কাজ অন্তঃস্থ শক্তি বাড়ায় (পাম্পার গরম)।</li>
        </ul>
      </Callout>

      {/* SECTION 4 */}
      <Heading id="adiabatic-proofs">৪. ঢাল (<MathInline tex="\gamma" /> গুণ খাড়া) ও রুদ্ধতাপীয় সমীকরণসমূহ</Heading>

      <h3 className="text-base sm:text-lg font-bold mt-3 mb-2">প্রমাণ: রুদ্ধতাপীয় রেখা সমোষ্ণ রেখা অপেক্ষা <MathInline tex="\gamma" /> গুণ খাড়া</h3>
      <MathBlock tex="\text{সমোষ্ণ } (PV = \text{ধ্রুবক}) \xrightarrow{\frac{d}{dV}} P + V\frac{dP}{dV} = 0 \implies \left(\frac{dP}{dV}\right)_T = -\frac{P}{V}" />
      <MathBlock tex="\text{রুদ্ধতাপ } (PV^\gamma = \text{ধ্রুবক}) \xrightarrow{\frac{d}{dV}} P\gamma V^{\gamma-1} + V^\gamma\frac{dP}{dV} = 0 \implies \left(\frac{dP}{dV}\right)_Q = -\gamma\frac{P}{V}" />
      <MathBlock tex="\therefore \quad \frac{\text{রুদ্ধতাপীয় রেখার ঢাল}}{\text{সমোষ্ণ রেখার ঢাল}} = \frac{-\gamma(P/V)}{-(P/V)} = \mathbf{\gamma} \qquad [\because \gamma > 1]" />

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">রুদ্ধতাপীয় ৪টি সমীকরণের প্রতিপাদন</h3>
      <p>
        <MathInline tex="1\text{ mol}" /> গ্যাসে রুদ্ধতাপীয় শর্ত <MathInline tex="dQ = C_V\,dT + P\,dV = 0" /> এবং{' '}
        <MathInline tex="PV = RT \implies dT = \frac{V\,dP + P\,dV}{R}" /> বসিয়ে (<MathInline tex="R = C_P - C_V" />):
      </p>
      <MathBlock tex="C_V(V\,dP + P\,dV) + (C_P - C_V)P\,dV = 0 \implies C_V V\,dP + C_P P\,dV = 0 \implies \frac{dP}{P} + \gamma\frac{dV}{V} = 0" />
      <MathBlock tex="\text{সমাকলন করে: } \ln P + \gamma\ln V = \ln K \implies \mathbf{PV^\gamma = \text{ধ্রুবক}} \; (P_1 V_1^\gamma = P_2 V_2^\gamma)" />
      <p>
        এতে <MathInline tex="P = \frac{RT}{V}" />, <MathInline tex="V = \frac{RT}{P}" /> এবং <MathInline tex="V = \frac{m}{\rho}" />{' '}
        বসিয়ে বাকি ৩টি সম্পর্ক পাওয়া যায়:
      </p>
      <MathBlock tex="T_1 V_1^{\gamma - 1} = T_2 V_2^{\gamma - 1}, \qquad T_1 P_1^{\frac{1-\gamma}{\gamma}} = T_2 P_2^{\frac{1-\gamma}{\gamma}}, \qquad \frac{P_1}{\rho_1^\gamma} = \frac{P_2}{\rho_2^\gamma}" />

      <ProcessesSlopeAndAdiabaticSim isDark={isDark} />

      {/* SECTION 5 */}
      <Heading id="work-derivations">৫. সমোষ্ণ ও রুদ্ধতাপীয় কৃতকাজের প্রমাণ</Heading>

      <h3 className="text-base sm:text-lg font-bold mt-3 mb-2">(ক) সমোষ্ণ প্রসারণ ও সংকোচনে কৃতকাজ</h3>
      <MathBlock tex="W = \int_{V_1}^{V_2} P\,dV = \int_{V_1}^{V_2} \frac{nRT}{V}\,dV = nRT\Big[\ln V\Big]_{V_1}^{V_2} = \mathbf{nRT\ln\left(\frac{V_2}{V_1}\right)} = \mathbf{nRT\ln\left(\frac{P_1}{P_2}\right)}" />
      <p className="text-sm text-[var(--muted)]">
        প্রসারণে (<MathInline tex="V_2 > V_1" />) <MathInline tex="W" /> ধনাত্মক (<MathInline tex="+" />); সংকোচনে (<MathInline tex="V_2 < V_1" />)
        <MathInline tex="W" /> ঋণাত্মক (<MathInline tex="-" />)। শুধু গ্যাসের ওপর কৃতকাজের ধনাত্মক মান:{' '}
        <MathInline tex="W_{\text{সংকোচন}} = -nRT\ln\frac{V_2}{V_1} = nRT\ln\frac{V_1}{V_2}" />।
      </p>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">(খ) রুদ্ধতাপীয় প্রসারণ ও সংকোচনে কৃতকাজ</h3>
      <MathBlock tex="W = \int_{V_1}^{V_2} K V^{-\gamma}\,dV = \frac{1}{1-\gamma}\Big(P_2 V_2^\gamma \cdot V_2^{1-\gamma} - P_1 V_1^\gamma \cdot V_1^{1-\gamma}\Big) = \frac{P_1 V_1 - P_2 V_2}{\gamma - 1}" />
      <MathBlock tex="\therefore \quad \mathbf{W = \frac{nR}{\gamma - 1}(T_1 - T_2) = n C_V (T_1 - T_2) = -\Delta U}" />
      <p className="text-sm text-[var(--muted)]">
        প্রসারণে (<MathInline tex="T_1 > T_2" />) কাজ ধনাত্মক; সংকোচনে (<MathInline tex="T_2 > T_1" />) কাজ ঋণাত্মক (এবং শুধু
        ধনাত্মক মান: <MathInline tex="W_{\text{সংকোচন}} = \frac{nR}{\gamma - 1}(T_2 - T_1)" />)।
      </p>

      <IsoVsAdiabaticWorkSim isDark={isDark} />

      <Callout type="warning" title="প্রসারণ বনাম সংকোচনে কৃতকাজের ক্রম (গুরুত্বপূর্ণ!)">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>সমান প্রসারণে:</strong> <MathInline tex="W_{\text{সমচাপ}} > W_{\text{সমোষ্ণ}} > W_{\text{রুদ্ধতাপীয়}} > W_{\text{সমআয়তন}}\,(0)" /></li>
          <li><strong>সমান সংকোচনে (কাজের মান):</strong> <MathInline tex="|W_{\text{রুদ্ধতাপীয়}}| > |W_{\text{সমোষ্ণ}}| > |W_{\text{সমচাপ}}|" /></li>
        </ul>
      </Callout>

      {/* SECTION 6 */}
      <Heading id="comparison">৬. সমোষ্ণ বনাম রুদ্ধতাপীয় প্রক্রিয়ার ১০টি মূল পার্থক্য</Heading>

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

      {/* SECTION 7 */}
      <Heading id="math-problems">৭. সূত্রাবলি, গাণিতিক উদাহরণ ও কুইজ</Heading>

      <div className="space-y-3 my-4 text-sm sm:text-base">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ১ (ঘনত্ব থেকে R বের করে O₂-এর Cv ও Cp)</div>
          <p className="text-[var(--muted)]">
            স্বাভাবিক চাপে (<MathInline tex="1.013\times 10^5\text{ Pa}" />) ও <MathInline tex="273\text{ K}" />-এ অক্সিজেনের ঘনত্ব{' '}
            <MathInline tex="1.428\text{ kg m}^{-3}" /> (<MathInline tex="M = 32\times 10^{-3}\text{ kg mol}^{-1}, \gamma = 1.4" />)।
          </p>
          <MathBlock tex="R = \frac{PM}{\rho T} = 8.315\text{ J mol}^{-1}\text{K}^{-1} \implies C_V = \frac{8.315}{0.4} = \mathbf{20.79}, \quad C_P = \mathbf{29.10\text{ J mol}^{-1}\text{K}^{-1}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ২ (গ্যাস মিশ্রণে মোল সংখ্যার অনুপাত)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="n_1" /> মোল এক-পারমাণবিক (<MathInline tex="f_1=3" />) ও <MathInline tex="n_2" /> মোল দ্বি-পারমাণবিক
            (<MathInline tex="f_2=5" />) গ্যাসের মিশ্রণের <MathInline tex="\gamma_{\text{mix}} = \frac{3}{2}" /> হলে:
          </p>
          <MathBlock tex="1 + \frac{2}{f_{\text{mix}}} = \frac{3}{2} \implies f_{\text{mix}} = 4 = \frac{3n_1 + 5n_2}{n_1 + n_2} \implies \mathbf{n_1 = n_2}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৩ (CO₂ চেম্বার বিস্ফোরণে ঘনত্বের পরিবর্তন)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="1\text{ atm}" /> চাপে <MathInline tex="100\text{ kg m}^{-3}" /> ঘনত্বের CO₂ (<MathInline tex="\gamma=1.33" />)
            চেম্বার <MathInline tex="2\text{ atm}" /> চাপে হঠাৎ ফেটে গেলে ঘনত্বের পরিবর্তন কত?
          </p>
          <MathBlock tex="\rho_2 = \rho_1\left(\frac{P_2}{P_1}\right)^{\frac{1}{\gamma}} = 100 \times 2^{\frac{1}{1.33}} = 168.4\text{ kg m}^{-3} \implies \Delta\rho = \mathbf{68.4\text{ kg m}^{-3}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৪ (যৌথ সমোষ্ণ ও রুদ্ধতাপীয় প্রসারণে মোট কাজ)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="300\text{ K}, 10^6\text{ Pa}, 0.001\text{ m}^3" /> গ্যাস (<MathInline tex="\gamma=1.4" />)-কে প্রথমে সমোষ্ণ
            ও পরে রুদ্ধতাপীয় প্রক্রিয়ায় প্রতিবার দ্বিগুণ (<MathInline tex="1:2" />) প্রসারিত করলে (<MathInline tex="nRT_1 = P_1V_1 = 1000\text{ J}" />):
          </p>
          <MathBlock tex="W_1 = 1000\ln 2 = 693.15\text{ J}, \quad T_2 = 300(0.5)^{0.4} = 227.36\text{ K}, \quad W_2 = \frac{1000/300}{0.4}(300-227.36) = 605.33\text{ J}" />
          <MathBlock tex="\therefore \; W_{\text{total}} = 693.15 + 605.33 = \mathbf{1298.48\text{ J}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৫ (৩-ধাপের প্রসারণ-সংকোচনে চূড়ান্ত আয়তন শর্টকাট)</div>
          <p className="text-[var(--muted)]">
            <MathInline tex="T_1" /> তাপমাত্রায় <MathInline tex="2\text{ m}^3" /> গ্যাসকে রুদ্ধতাপীয় প্রসারণে <MathInline tex="4\text{ m}^3" />,
            তারপর সমোষ্ণ প্রসারণে <MathInline tex="10\text{ m}^3" />, এবং শেষে রুদ্ধতাপীয় সংকোচনে আবার <MathInline tex="T_1" />-এ আনলে:
          </p>
          <MathBlock tex="\frac{V_2}{V_1} = \frac{V_3}{V_4} \implies \frac{4}{2} = \frac{10}{V_4} \implies V_4 = \mathbf{5\text{ m}^3}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">উদাহরণ ৬ (শতাংশ পরিবর্তন ও পরিবাহী বনাম অপরিবাহী সিলিন্ডার)</div>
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
