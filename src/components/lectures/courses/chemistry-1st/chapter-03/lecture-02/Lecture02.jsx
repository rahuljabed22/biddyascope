"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import SBlockPart1Sim from './animations/SBlockPart1Sim.jsx';
import SBlockPart2Sim from './animations/SBlockPart2Sim.jsx';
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
      {/* Simple Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ২</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          s-ব্লক মৌলসমূহের পরিচয়, ভৌত ধর্ম ও রাসায়নিক বিক্রিয়া
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="intro">১. s-ব্লক মৌল ও ১৪টি মৌলের পরিচয়</Heading>

      <p>
        কোনো মৌলের ইলেকট্রন বিন্যাস করার সময় <strong>সর্বশেষ ইলেকট্রনটি</strong> যদি <MathInline tex="s" />-উপকক্ষে
        প্রবেশ করে, তবে তাকে <strong><MathInline tex="s" />-ব্লক মৌল</strong> বলে। এদের বহিঃস্তরের সাধারণ ইলেকট্রন
        বিন্যাস <MathInline tex="ns^{1\text{–}2}" /> (এখানে <MathInline tex="n = 1, 2, 3\dots" /> হলো প্রধান শক্তিস্তর সংখ্যা)।
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>শ্রেণি</th>
              <th>মৌলসমূহ (মোট ১৪টি)</th>
              <th>বিন্যাস</th>
              <th>পরিচিতি</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">গ্রুপ ১ (৭টি)</td>
              <td className="font-mono">H, Li, Na, K, Rb, Cs, Fr</td>
              <td className="font-mono"><MathInline tex="ns^1" /></td>
              <td>H বাদে ৬টি <strong>ক্ষার ধাতু</strong></td>
            </tr>
            <tr>
              <td className="font-semibold">গ্রুপ ২ (৬টি)</td>
              <td className="font-mono">Be, Mg, Ca, Sr, Ba, Ra</td>
              <td className="font-mono"><MathInline tex="ns^2" /></td>
              <td>সব ৬টিই <strong>মৃৎক্ষার ধাতু</strong></td>
            </tr>
            <tr>
              <td className="font-semibold">গ্রুপ ১৮ (১টি)</td>
              <td className="font-mono">He</td>
              <td className="font-mono"><MathInline tex="1s^2" /></td>
              <td>নিষ্ক্রিয় গ্যাস (s-ব্লক)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>ক্ষার ধাতু কেন?</strong> H বাদে গ্রুপ ১-এর ধাতুগুলো পানির সাথে স্বতঃস্ফূর্ত বিক্রিয়া করে তীব্র ক্ষার
          (<MathInline tex="\text{MOH}" />) ও <MathInline tex="\text{H}_2" /> গ্যাস তৈরি করে। Cs বাদে সবাই উজ্জ্বল রুপালি,
          আর Cs সোনালি-রুপালি। এদের মধ্যে <strong>Fr(87)</strong> সবচেয়ে সক্রিয় তেজস্ক্রিয় ধাতু (অর্ধায়ুকাল মাত্র ২২ মিনিট)।
          জীবজগতে <MathInline tex="\text{Na}^+" /> ও <MathInline tex="\text{K}^+" /> আয়ন কোষ ও স্নায়ু সংকেতে অপরিহার্য।
        </li>
        <li>
          <strong>মৃৎক্ষার ধাতু কেন?</strong> মাটিতে বা ভূত্বকে <strong>Ca (৩.২৫%)</strong> ও <strong>Mg (২.৩৫%)</strong>-এর
          অক্সাইড প্রচুর পরিমাণে পাওয়া যায় এবং এদের অক্সাইড ও হাইড্রোক্সাইড ক্ষারধর্মী।
        </li>
      </ul>

      <Callout type="warning" title="দুটি গুরুত্বপূর্ণ ব্যতিক্রম">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>হিলিয়াম (He):</strong> বিন্যাস <MathInline tex="1s^2" /> হওয়ায় এটি s-ব্লক মৌল; কিন্তু ১ম কক্ষ পূর্ণ
            হয়ে নিষ্ক্রিয় থাকায় একে গ্রুপ ২-এ না রেখে <strong>গ্রুপ ১৮-তে</strong> স্থান দেওয়া হয়েছে।
          </li>
          <li>
            <strong>শেষে <MathInline tex="ns^1" /> থাকলেই s-ব্লক নয়:</strong> Cr(24), Cu(29), Mo(42), Ag(47), Pt(78), Au(79),
            Rg(111)-এর শেষে <MathInline tex="ns^1" /> থাকলেও এরা d-ব্লক। s-ব্লক হওয়ার শর্ত হলো: ভেতরের{' '}
            <MathInline tex="(n-1)" /> কক্ষে কোনো d-ইলেকট্রন থাকা যাবে না এবং <MathInline tex="(n-1)s^2(n-1)p^6" /> পূর্ণ
            থাকতে হবে (H, He, Li, Be বাদে)।
          </li>
        </ul>
      </Callout>

      <Callout type="tip" title="মৌলগুলো মনে রাখার সহজ ছন্দ">
        <p><strong>গ্রুপ ১:</strong> <em>"হায়! (H) লিনা (Li, Na) কে (K) রুবি (Rb) ছুয়ে (Cs) ফেলেছে (Fr)"</em></p>
        <p><strong>গ্রুপ ২:</strong> <em>"বিরিয়ানি (Be) মোগলাই (Mg) কাবাব (Ca) সরিয়ে (Sr) বাটিতে (Ba) রাখ (Ra)"</em></p>
      </Callout>

      {/* SECTION 2 */}
      <Heading id="properties">২. মূল বৈশিষ্ট্য ও চুম্বক ধর্ম</Heading>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-sm">
        {[
          ['১. নরম ধাতু ও নিষ্কাশন', 'অত্যন্ত সক্রিয় হওয়ায় প্রকৃতিতে মুক্ত অবস্থায় থাকে না। এদের গলিত ক্লোরাইডের তড়িৎ বিশ্লেষণ করে নিষ্কাশন করা হয়।'],
          ['২. চুম্বক ধর্ম (পরমাণু বনাম ক্যাটায়ন)', 'ns¹ পরমাণুতে ১টি বিজোড় e⁻ থাকায় প্যারাম্যাগনেটিক; ns² পরমাণু ডায়াম্যাগনেটিক। তবে সব s-ব্লক ক্যাটায়নে (Na⁺, Mg²⁺) কোনো বিজোড় e⁻ না থাকায় এরা সবাই ডায়াম্যাগনেটিক ও বর্ণহীন।'],
          ['৩. কেন Na²⁺ বা K²⁺ হয় না?', 'গ্রুপ ১ মৌল ১টি e⁻ ছেড়ে M⁺ হয়েই আগের নিষ্ক্রিয় গ্যাসের স্থিতিশীল বিন্যাস পায়। এরপর ২য় e⁻ সরাতে অস্বাভাবিক বেশি শক্তি লাগে, তাই M²⁺ গঠিত হয় না।'],
          ['৪. তীব্র বিজারক ও সুপরিবাহী', 'নিম্ন আয়নীকরণ বিভব ও উচ্চ তড়িৎ ধনাত্মকতার কারণে এরা সহজেই e⁻ ত্যাগ করে উত্তম বিজারক হিসেবে কাজ করে এবং গলিত/দ্রবণে তাপ ও তড়িৎ পরিবহন করে।'],
          ['৫. আয়নিক বনাম সমযোজী যৌগ', 'Li ও Be ছাড়া বাকিরা আয়নিক যৌগ বানায়। Be অত্যন্ত ছোট বলে BeO, BeCl₂, BeF₂, BeSO₄, BeCO₃, BeH₂, Be₂C সবই সমযোজী। আর LiCl, LiBr, LiI পোলার সমযোজী ও জৈব দ্রাবকে (ইথানল, প্রোপানন, ইথার) দ্রবণীয়।'],
          ['৬. হাইড্রোক্সাইডের ক্ষারধর্ম', 'M–O–H অণুতে ধাতু (M) ও অক্সিজেনের (O) তড়িৎ ঋণাত্মকতার পার্থক্য O ও H-এর চেয়ে বেশি হওয়ায় M–O বন্ধন সহজে ভেঙে OH⁻ আয়ন তৈরি করে। Be(OH)₂, Mg(OH)₂, Ca(OH)₂ ছাড়া বাকি সব হাইড্রোক্সাইড পানিতে দ্রবণীয়।'],
        ].map(([title, desc]) => (
          <div key={title} className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
            <h3 className="font-bold text-sm text-[var(--fg)] mb-1">{title}</h3>
            <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      <p className="text-sm text-[var(--muted)]">
        ক্ষার ধাতুর লবণগুলো সাধারণত <strong>সাদা</strong> হয় (কারণ ক্যাটায়ন বর্ণহীন)। তবে{' '}
        <MathInline tex="\text{Na}_2\text{CrO}_4" /> (কমলা/হলুদ), <MathInline tex="\text{K}_2\text{Cr}_2\text{O}_7" /> (কমলা)
        ও <MathInline tex="\text{KMnO}_4" /> (গোলাপি/বেগুনি) রঙিন হয়—এখানে রঙ আসে ঋণাত্মক অ্যানায়ন থেকে, ধাতব ক্যাটায়ন থেকে নয়।
      </p>

      <Callout type="analogy" title="গভীর লজিক: Li ও Be কেন সমযোজী হয়, আর Be(OH)₂, Mg(OH)₂, Ca(OH)₂ কম গোলে কেন?">
        <p>
          <strong>১. চার্জ ঘনত্ব ও পোলারায়ন (<MathInline tex="\text{চার্জ ঘনত্ব} = \frac{q}{V}" />):</strong> সাধারণ
          আয়নিক যৌগে ধাতু পুরোপুরি ইলেকট্রন দান করে (পানিতে গোলে), আর সমযোজী যৌগে ইলেকট্রন মাঝখানে শেয়ার হয় (জৈব দ্রাবকে গোলে)।
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Be কেন সমযোজী?</strong> ক্ষুদে Be থেকে ২টি ইলেকট্রন খুলে <MathInline tex="\text{Be}^{2+}" /> বানাতে
            বিশাল শক্তি (<MathInline tex="899 + 1757 = 2656\text{ kJ/mol}" />) লাগে। আর অত্যন্ত ক্ষুদ্র জায়গায়{' '}
            <MathInline tex="+2" /> চার্জ ঘন হয়ে থাকায় এটি পাশের ঋণাত্মক আয়নের ইলেকট্রন মেঘকে প্রচণ্ড জোরে টেনে
            মাঝখানে আনে (তীব্র পোলারায়ন) ⇒ সমযোজী বন্ধন তৈরি হয়।
          </li>
          <li>
            <strong>LiCl, LiBr, LiI কেন জৈব দ্রাবকে গোলে?</strong> ছোট <MathInline tex="\text{Li}^+" /> আয়নের উচ্চ
            চার্জ ঘনত্ব হ্যালাইড আয়নকে পোলারাইজড করে সমযোজী চরিত্র দেয়—তাই এরা ইথানল, প্রোপানন ও ইথারের মতো জৈব
            দ্রাবকে গুলে যায় (কিন্তু খাঁটি আয়নিক NaCl ওখানে গোলে না)।
          </li>
        </ul>
        <p className="pt-1">
          <strong>২. হাইড্রোক্সাইডের দ্রাব্যতা (<MathInline tex="U \propto \frac{|q_+ \cdot q_-|}{r_+ + r_-}" />):</strong>{' '}
          গ্রুপ ১-এ চার্জ মাত্র <MathInline tex="+1" /> ও ক্যাটায়ন বড় বলে ভাঙার খরচ কম—তাই সব MOH সহজে গোলে। কিন্তু গ্রুপ ২-এর
          ওপরের ৩টিতে চার্জ <MathInline tex="+2" /> (দ্বিগুণ টান) এবং ক্যাটায়ন ও <MathInline tex="\text{OH}^-" /> দুটোই ছোট
          হওয়ায় ল্যাটিস খরচ খুব বেশি! তাই <strong>Be(OH)₂</strong> অদ্রবণীয়, <strong>Mg(OH)₂</strong> প্রায় অদ্রবণীয়
          (<em>Milk of Magnesia</em>) ও <strong>Ca(OH)₂</strong> স্বল্প দ্রবণীয় (<em>চুনের পানি</em>)। নিচে নামলে
          ক্যাটায়ন বড় হয়ে ল্যাটিস খরচ দ্রুত কমে যাওয়ায় <strong>Sr(OH)₂</strong> ও <strong>Ba(OH)₂</strong> আবার সহজেই গোলে।
        </p>
      </Callout>

      {/* SECTION 3 */}
      <Heading id="physical-trends">৩. কাঠিন্য, গলনাঙ্ক, ঘনত্ব ও আয়নীকরণ</Heading>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>গ্রুপ ১</th>
              <th>গলনাঙ্ক (°C)</th>
              <th>ঘনত্ব</th>
              <th>১ম IE</th>
              <th>গ্রুপ ২</th>
              <th>গলনাঙ্ক (°C)</th>
              <th>ঘনত্ব</th>
              <th>১ম IE</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="font-semibold">Li</td><td>180.5</td><td>0.534</td><td>520.3</td><td className="font-semibold">Be</td><td>1277</td><td>1.84</td><td>899.5</td></tr>
            <tr><td className="font-semibold">Na</td><td>97.8</td><td><strong>0.972</strong></td><td>495.8</td><td className="font-semibold">Mg</td><td>650</td><td>1.74</td><td>737.7</td></tr>
            <tr><td className="font-semibold">K</td><td>63.7</td><td><strong>0.859 ★</strong></td><td>418.9</td><td className="font-semibold">Ca</td><td>838</td><td>1.55</td><td>598.8</td></tr>
            <tr><td className="font-semibold">Rb</td><td>38.9</td><td>1.53</td><td>403.0</td><td className="font-semibold">Sr</td><td>768</td><td>2.54</td><td>549.5</td></tr>
            <tr><td className="font-semibold">Cs</td><td><strong>28.5</strong></td><td>1.90</td><td>375.7</td><td className="font-semibold">Ba</td><td>714</td><td>3.75</td><td>502.9</td></tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">কাঠিন্য ও গলনাঙ্ক: গ্রুপ ২ কেন শক্ত, আর নিচে নামলে নরম হয় কেন?</h3>
      <p>
        ধাতুর ভেতরে পরমাণুগুলো ইলেকট্রন ছেড়ে ধনাত্মক আয়ন (<MathInline tex="\text{M}^+" /> বা <MathInline tex="\text{M}^{2+}" />)
        হয়, আর মুক্ত ইলেকট্রনগুলো তাদের মাঝে <strong>আঠার (glue)</strong> মতো ছড়িয়ে থাকে। এই আকর্ষণই{' '}
        <strong>ধাতব বন্ধন</strong>, যা কুলম্বের সূত্র মেনে চলে:
      </p>

      <MathBlock tex="F \propto \frac{q_1 \cdot q_2}{r^2}" />

      <p className="text-sm text-[var(--muted)]">
        এখানে <MathInline tex="F" /> = আকর্ষণ বল, <MathInline tex="q_1, q_2" /> = দুই চার্জের মান এবং{' '}
        <MathInline tex="r" /> = মধ্যকার দূরত্ব।
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>গ্রুপ ১ বনাম গ্রুপ ২:</strong> গ্রুপ ১-এ মাত্র <strong>১টি</strong> আঠা ইলেকট্রন (<MathInline tex="+1" />) ও বড়
          আকার (<MathInline tex="r" /> বড়) → টান <MathInline tex="F" /> দুর্বল, তাই ছুরি দিয়ে কাটা যায়। গ্রুপ ২-এ{' '}
          <strong>২টি</strong> ইলেকট্রন (<MathInline tex="+2" />) ও ছোট আকার → বন্ধন শক্তিশালী, তাই এরা অনেক শক্ত ও উচ্চ গলনাঙ্কবিশিষ্ট।
        </li>
        <li>
          <strong>নিচে নামলে গলনাঙ্ক কমে:</strong> দূরত্ব <MathInline tex="r" /> বাড়ে ও ভেতরের ইলেকট্রনের বিকর্ষণ বাড়ায়
          ধাতব বন্ধন দুর্বল হয়। তাই Li গলতে <MathInline tex="180.5^\circ\text{C}" /> লাগলেও বিশাল <strong>Cs মাত্র{' '}
          <MathInline tex="28.5^\circ\text{C}" /></strong>-তেই (গ্রীষ্মের সাধারণ তাপে) তরল হয়ে যায়।
        </li>
      </ul>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">ঘনত্বের ব্যতিক্রম: পটাশিয়াম ভারী হয়েও সোডিয়ামের চেয়ে হালকা কেন?</h3>
      <p>
        ঘনত্বের সূত্র <MathInline tex="\rho = \dfrac{m}{V}" /> (এখানে <MathInline tex="\rho" /> = ঘনত্ব,{' '}
        <MathInline tex="m" /> = ভর, <MathInline tex="V" /> = আয়তন)। ১ কেজি লোহা ছোট জায়গায় থাকে তাই ঘন, কিন্তু ১ কেজি
        তুলা বিশাল জায়গা নেয় বলে হালকা!
      </p>
      <p>
        Na থেকে K-এ ভর বাড়ে <MathInline tex="23 \to 39" /> (প্রায় ১.৭ গুণ), কিন্তু K-এ নতুন ৪র্থ কক্ষ শুরু হওয়ায় এবং
        ভেতরের <MathInline tex="3d" /> ফাঁকা থাকায় ব্যাসার্ধ হঠাৎ অনেক বাড়ে। গোলকের আয়তন <MathInline tex="r^3" /> হারে
        বাড়ে বলে আয়তন <MathInline tex="27.7 \to 45.3\text{ cm}^3" /> হয়ে যায়। তাই{' '}
        <strong><MathInline tex="\rho_{\text{Na}} (0.972) > \rho_{\text{K}} (0.859)\text{ g cm}^{-3}" /></strong>। আর
        Li, Na, K-এর ঘনত্ব পানির (<MathInline tex="1.0" />) চেয়ে কম বলে এরা <strong>পানিতে ভাসে</strong>।
      </p>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">শিল্ডিং ও ১ম বনাম ২য় আয়নীকরণ বিভবের উল্টো খেলা</h3>
      <Callout type="analogy" title="আগুনের চুলা উপমা ও Na বনাম Mg">
        <p>
          মাঝখানের নিউক্লিয়াসকে <strong>আগুনের চুলা</strong> ভাবুন। নিচে নামলে মাঝখানে নতুন নতুন পূর্ণ কক্ষ দাঁড়িয়ে
          চুলার টান আড়াল করে ও বাইরের ইলেকট্রনকে ঠেলে দেয়—একেই <strong>শিল্ডিং বা আবরণী প্রভাব</strong> বলে। তাই
          নিচে নামলে ১ম আয়নীকরণ বিভব কমে।
        </p>
        <p>
          <strong>১ম বনাম ২য় আয়নীকরণ বিভব:</strong> ১ম ইলেকট্রন ছাড়তে Mg (<MathInline tex="738" />) এর চেয়ে Na
          (<MathInline tex="496\text{ kJ/mol}" />)-এর শক্তি কম লাগে। কিন্তু ১ম ইলেকট্রন ছাড়ার পর{' '}
          <strong><MathInline tex="\text{Na}^+" /> নিয়ন গ্যাসের স্থিতিশীল তালা</strong> পেয়ে যায়—তাই ২য় ইলেকট্রন খুলতে
          বিশাল শক্তি (<MathInline tex="4562\text{ kJ/mol}" />) লাগে! অন্যদিকে <MathInline tex="\text{Mg}^+" /> নিজের
          শেষ ইলেকট্রনটি ছেড়ে নিয়ন হতে চায় বলে ২য় আয়নীকরণ শক্তি অনেক কম (<MathInline tex="1451\text{ kJ/mol}" />)।
        </p>
      </Callout>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">হাইড্রেশন এনথালপি: ছোট আয়ন বেশি তাপ ছাড়ে কেন?</h3>
      <p>
        পানির অণু (<MathInline tex="\text{H}_2\text{O}" />) ছোট চুম্বকের মতো—অক্সিজেন প্রান্তে আংশিক ঋণাত্মক (
        <MathInline tex="\delta^-" />) ও হাইড্রোজেন প্রান্তে আংশিক ধনাত্মক (<MathInline tex="\delta^+" />) চার্জ থাকে।
        ধাতব আয়ন পানিতে পড়লে পানির <MathInline tex="\delta^-" /> মাথাকে টেনে জড়িয়ে ধরে যে তাপশক্তি ছাড়ে, তাকে{' '}
        <strong>হাইড্রেশন এনথালপি</strong> বলে।
      </p>
      <p>
        ছোট <MathInline tex="\text{Be}^{2+}" /> আয়নের অল্প জায়গায় পুরো <MathInline tex="+2" /> চার্জ ঘন হয়ে থাকায়
        পানির অণু খুব কাছে আসতে পারে (<MathInline tex="r" /> ছোট) এবং তীব্র আকর্ষণে বিপুল তাপ নির্গত হয়। নিচে নামলে আয়ন
        বড় হয় বলে হাইড্রেশন শক্তি কমে:
      </p>
      <MathBlock tex="\text{Be}^{2+}\,(2455) > \text{Mg}^{2+}\,(1920) > \text{Ca}^{2+}\,(1620) > \text{Sr}^{2+}\,(1480) > \text{Ba}^{2+}\,(1360)\;\text{kJ mol}^{-1}" />

      {/* SECTION 4 */}
      <Heading id="solubility">৪. দ্রাব্যতার গাণিতিক রহস্য: কার্বনেট ও হাইড্রোক্সাইড</Heading>

      <p>
        কোনো লবণ পানিতে গুলে যাওয়া মানেই হলো <strong>"খরচ বনাম আয়"</strong>-এর হিসাব:
      </p>
      <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
        <li>
          <strong>ভাঙার খরচ — ল্যাটিস এনথালপি (<MathInline tex="U" />):</strong> কঠিন অবস্থায় ধনাত্মক (<MathInline tex="r_+" />)
          ও ঋণাত্মক (<MathInline tex="r_-" />) আয়ন গায়ে লেগে থাকে, তাই কেন্দ্রের দূরত্ব <MathInline tex="(r_+ + r_-)" />।
        </li>
        <li>
          <strong>পানিতে আয় — হাইড্রেশন এনথালপি (<MathInline tex="H" />):</strong> পানিতে পড়লে আয়ন দুটি আলাদা হয়ে যায়,
          তাই প্রতিটি আয়ন নিজের ব্যাসার্ধ ও চার্জের বর্গ (<MathInline tex="q^2" />) অনুযায়ী আলাদা আয় দেয়!
        </li>
      </ul>

      <MathBlock tex="U = \frac{10000}{r_+ + r_-} \qquad \text{এবং} \qquad H = n_+ \cdot \frac{1000 \cdot q_+^2}{r_+} + n_- \cdot \frac{1000 \cdot q_-^2}{r_-}" />

      <p className="text-sm text-[var(--muted)]">
        এখানে <MathInline tex="n_+, n_-" /> = সংকেতে ক্যাটায়ন ও অ্যানায়নের সংখ্যা; <MathInline tex="q_+, q_-" /> = চার্জ
        (গ্রুপ ১-এ <MathInline tex="1^2=1" />, গ্রুপ ২-এ <MathInline tex="2^2=4" />); <MathInline tex="r_+, r_-" /> = আকার।
      </p>

      <Callout type="analogy" title="একই ৪টি স্থির মাপ দিয়ে ৪টি লবণের শতকরা (%) অঙ্ক">
        <p>
          ধরি: গ্রুপ ২ ক্যাটায়ন (<MathInline tex="q_+=2" />) নিচে নামলে <MathInline tex="r_+: 4 \to 12" />; গ্রুপ ১ ক্যাটায়ন
          (<MathInline tex="q_+=1" />) <MathInline tex="r_+: 8 \to 16" />; বড় কার্বনেট (<MathInline tex="q_-=2" />) <MathInline tex="r_-=12" />;
          ছোট হাইড্রোক্সাইড (<MathInline tex="q_-=1" />) <MathInline tex="r_-=3" />।
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>১. গ্রুপ ২ কার্বনেট (<MathInline tex="\text{MCO}_3" /> ও <MathInline tex="\text{MSO}_4" />):</strong>{' '}
            খরচ <MathInline tex="U" /> কমে <MathInline tex="625 \to 417" /> (<strong>৩৩%</strong>), কিন্তু আয় <MathInline tex="H" /> কমে{' '}
            <MathInline tex="1333 \to 666" /> (<strong>৫০% — বড় লোকসান!</strong>) ⇒ <strong>দ্রাব্যতা কমে ↓</strong>।
          </li>
          <li>
            <strong>২. গ্রুপ ২ হাইড্রোক্সাইড (<MathInline tex="\text{M(OH)}_2" />):</strong>{' '}
            খরচ <MathInline tex="U" /> কমে <MathInline tex="1429 \to 667" /> (<strong>৫৩% — বড় লাভ!</strong>), আয় <MathInline tex="H" /> কমে{' '}
            <MathInline tex="1667 \to 1000" /> (<strong>৪০%</strong>) ⇒ <strong>দ্রাব্যতা বাড়ে ↑</strong>।
          </li>
          <li>
            <strong>৩. গ্রুপ ১ কার্বনেট (<MathInline tex="\text{M}_2\text{CO}_3" />):</strong>{' '}
            খরচ <MathInline tex="U" /> কমে <MathInline tex="500 \to 357" /> (<strong>২৯%</strong>), আয় <MathInline tex="H" /> কমে{' '}
            <MathInline tex="583 \to 458" /> (<strong>২১%</strong>; কারণ <MathInline tex="q_+=1" /> ও ২টি বড় ক্যাটায়ন) ⇒ <strong>দ্রাব্যতা বাড়ে ↑</strong>।
          </li>
          <li>
            <strong>৪. গ্রুপ ১ হাইড্রোক্সাইড (<MathInline tex="\text{MOH}" />):</strong>{' '}
            খরচ <MathInline tex="U" /> কমে <MathInline tex="909 \to 526" /> (<strong>৪২%</strong>), আয় <MathInline tex="H" /> কমে{' '}
            <MathInline tex="458 \to 395.5" /> (<strong>১৪%</strong>) ⇒ <strong>দ্রাব্যতা বাড়ে ↑</strong>।
          </li>
        </ul>
      </Callout>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>যৌগ</th>
              <th>খরচ (<MathInline tex="U" />) কমল</th>
              <th>আয় (<MathInline tex="H" />) কমল</th>
              <th>ওপর → নিচ দ্রাব্যতা</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="font-semibold">MCO₃, MSO₄ (গ্রুপ ২)</td><td>৩৩%</td><td className="font-bold text-[var(--danger)]">৫০%</td><td className="font-bold">কমে ↓</td></tr>
            <tr><td className="font-semibold">M(OH)₂ (গ্রুপ ২)</td><td className="font-bold text-[var(--success)]">৫৩%</td><td>৪০%</td><td className="font-bold">বাড়ে ↑</td></tr>
            <tr><td className="font-semibold">M₂CO₃ (গ্রুপ ১)</td><td className="font-bold text-[var(--success)]">২৯%</td><td>২১%</td><td className="font-bold">বাড়ে ↑</td></tr>
            <tr><td className="font-semibold">MOH (গ্রুপ ১)</td><td className="font-bold text-[var(--success)]">৪২%</td><td>১৪%</td><td className="font-bold">বাড়ে ↑</td></tr>
          </tbody>
        </table>
      </div>

      {/* SECTION 5 */}
      <Heading id="flame-test">৫. শিখা পরীক্ষা ও Be, Mg-এর ব্যতিক্রম</Heading>

      <p>
        শিখা পরীক্ষায় ধাতব লবণকে প্রথমে <strong>গাঢ় HCl</strong>-এ সিক্ত করা হয় (উদ্বায়ী ধাতব ক্লোরাইড তৈরির জন্য),
        তারপর প্লাটিনাম তারে নিয়ে বুনসেন শিখায় ধরা হয়। তাপে ইলেকট্রন উচ্চ শক্তিস্তরে উত্তেজিত হয়ে আবার নিচে নামার সময়
        নির্দিষ্ট রঙের <strong>দৃশ্যমান আলো</strong> বিকিরণ করে।
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>আয়ন</th>
              <th>শিখার বর্ণ</th>
              <th>আয়ন</th>
              <th>শিখার বর্ণ</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="font-mono font-semibold">Li⁺</td><td>উজ্জ্বল লাল (ক্রিমসন)</td><td className="font-mono font-semibold">Be²⁺</td><td className="text-[var(--danger)] font-semibold">কোনো বর্ণ নেই ✕</td></tr>
            <tr><td className="font-mono font-semibold">Na⁺</td><td>সোনালি হলুদ</td><td className="font-mono font-semibold">Mg²⁺</td><td className="text-[var(--danger)] font-semibold">কোনো বর্ণ নেই ✕</td></tr>
            <tr><td className="font-mono font-semibold">K⁺</td><td>বেগুনি (Lilac)</td><td className="font-mono font-semibold">Ca²⁺</td><td>ইটের মতো লাল</td></tr>
            <tr><td className="font-mono font-semibold">Rb⁺</td><td>লালচে বেগুনি</td><td className="font-mono font-semibold">Sr²⁺</td><td>টকটকে লাল (ক্রিমসন)</td></tr>
            <tr><td className="font-mono font-semibold">Cs⁺</td><td>নীল (Blue)</td><td className="font-mono font-semibold">Ba²⁺</td><td>হলুদাভ / কাঁচা আপেল সবুজ</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        <strong>Be ও Mg বর্ণ দেয় না কেন?</strong> এদের আকার খুব ছোট এবং আয়নীকরণ শক্তি অত্যন্ত বেশি (<MathInline tex="899.5" /> ও{' '}
        <MathInline tex="737.7\text{ kJ/mol}" />)। বুনসেন শিখার সাধারণ তাপে এদের দৃঢ়ভাবে বাঁধা যোজ্যতা ইলেকট্রন উচ্চ
        শক্তিস্তরে উত্তেজিত হতেই পারে না।
      </p>

      <SBlockPart1Sim isDark={isDark} />

      {/* SECTION 6 */}
      <Heading id="reducing-power">৬. জলীয় দ্রবণে Li কেন সবচেয়ে শক্তিশালী বিজারক?</Heading>

      <p>
        যে পরমাণু যত সহজে ইলেকট্রন দান করে, সে তত শক্তিশালী <strong>বিজারক</strong>। আর জলীয় দ্রবণে ইলেকট্রন ত্যাগের
        প্রবণতা মাপা হয় <strong>প্রমাণ জারণ বিভব (<MathInline tex="E_{\text{ox}}" />)</strong> দিয়ে।
      </p>

      <p>
        গ্যাসীয় অবস্থায় Cs-এর আয়নীকরণ শক্তি সবচেয়ে কম (<MathInline tex="376" />), কিন্তু <strong>পানিতে</strong> কঠিন ধাতু
        থেকে দ্রবীভূত আয়ন (<MathInline tex="\text{M}(s) \to \text{M}^+(aq) + e^-" />) হতে <strong>৩টি ধাপ</strong> লাগে:
        (১) ঊর্ধ্বপাতন (খরচ, <MathInline tex="+" />), (২) আয়নীকরণ (খরচ, <MathInline tex="+" />), এবং (৩) হাইড্রেশন (ক্যাশব্যাক বা লাভ, <MathInline tex="-" />)।
      </p>

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>ধাপ (<MathInline tex="\text{kJ mol}^{-1}" />)</th>
              <th>Li (ছোট)</th>
              <th>Na (মাঝারি)</th>
              <th>Cs (বড়)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>১. ঊর্ধ্বপাতন (খরচ)</td><td>+161</td><td>+108</td><td>+79</td></tr>
            <tr><td>২. আয়নীকরণ (খরচ)</td><td>+520</td><td>+496</td><td>+376</td></tr>
            <tr><td className="font-semibold">মোট খরচ (১ + ২)</td><td className="font-semibold">+681</td><td>+604</td><td>+455</td></tr>
            <tr><td className="font-semibold">৩. হাইড্রেশন (ক্যাশব্যাক)</td><td className="font-bold text-[var(--success)]">−520</td><td>−405</td><td>−263</td></tr>
            <tr><td className="font-bold">ফাইনাল নিট খরচ</td><td className="font-bold text-[var(--primary)]">+161 ★ (সর্বনিম্ন)</td><td>+199 (সর্বোচ্চ)</td><td>+192</td></tr>
            <tr><td className="font-bold">প্রমাণ জারণ বিভব (<MathInline tex="E_{\text{ox}}" />)</td><td className="font-bold">+3.04 V (১ম)</td><td>+2.71 V</td><td>+2.99 V</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        ক্ষুদ্র <MathInline tex="\text{Li}^+" /> আয়নের বিপুল হাইড্রেশন ক্যাশব্যাক (<MathInline tex="-520" />) এর প্রাথমিক
        বেশি খরচকে পুরোপুরি পুষিয়ে দেয়। ফলে নিট খরচ সবার চেয়ে কম (<MathInline tex="+161" />) হওয়ায় জলীয় দ্রবণে{' '}
        <strong>Li সবচেয়ে শক্তিশালী বিজারক</strong>।
      </p>

      {/* SECTION 7 */}
      <Heading id="group1-reactions">৭. গ্রুপ ১-এর রাসায়নিক বিক্রিয়া ও Li-এর ব্যতিক্রম</Heading>

      <h3 className="text-base sm:text-lg font-bold mt-4 mb-2">বায়ুর অক্সিজেনের সাথে ৩ ধরনের অক্সাইড</h3>
      <p>
        নিয়ন্ত্রিত অক্সিজেনে সব ক্ষার ধাতুই মনোঅক্সাইড (<MathInline tex="4\text{M}+\text{O}_2 \to 2\text{M}_2\text{O}" />)
        বানায়। কিন্তু <strong>অতিরিক্ত অক্সিজেনে</strong> ক্যাটায়নের আকার অনুযায়ী ৩ ধরনের অক্সাইড তৈরি হয়:
      </p>
      <div className="overflow-x-auto my-3 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>ধাতু</th>
              <th>যৌগ ও অক্সাইড আয়ন</th>
              <th>বিক্রিয়া</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="font-semibold">Li</td><td><MathInline tex="\text{Li}_2\text{O}" /> · মনোঅক্সাইড (<MathInline tex="\text{O}^{2-}" />)</td><td className="font-mono"><MathInline tex="4\text{Li} + \text{O}_2 \xrightarrow{\Delta} 2\text{Li}_2\text{O}" /></td></tr>
            <tr><td className="font-semibold">Na</td><td><MathInline tex="\text{Na}_2\text{O}_2" /> · পারঅক্সাইড (<MathInline tex="\text{O}_2^{2-}" />)</td><td className="font-mono"><MathInline tex="2\text{Na} + \text{O}_2 \xrightarrow{300^\circ\text{C}} \text{Na}_2\text{O}_2" /></td></tr>
            <tr><td className="font-semibold">K, Rb, Cs</td><td><MathInline tex="\text{KO}_2, \text{RbO}_2, \text{CsO}_2" /> · সুপারঅক্সাইড (<MathInline tex="\text{O}_2^-" />)</td><td className="font-mono"><MathInline tex="\text{K} + \text{O}_2 \xrightarrow{280^\circ\text{C}} \text{KO}_2" /></td></tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">পানির সাথে বিস্ফোরণ ও কেরোসিনে সংরক্ষণ</h3>
      <p>
        মুক্ত বাতাসে Na বা K রাখলে ৩ ধাপে অক্সাইড (<MathInline tex="\text{Na}_2\text{O}" />) → হাইড্রোক্সাইড (
        <MathInline tex="\text{NaOH}" />) → কার্বনেট (<MathInline tex="\text{Na}_2\text{CO}_3" />) তৈরি হয়ে বিবর্ণ হয়ে
        যায়। আর পানির সংস্পর্শে এলেই প্রচণ্ড তাপোৎপাদী বিক্রিয়ায় উৎপন্ন <MathInline tex="\text{H}_2" /> গ্যাসে আগুন ধরে
        বিস্ফোরণ ঘটে:
      </p>
      <MathBlock tex="2\text{Na}(s) + 2\text{H}_2\text{O}(l) \longrightarrow 2\text{NaOH}(aq) + \text{H}_2(g) + \text{তাপ}" />
      <p>
        তাই এদের সাধারণ রিয়েজেন্ট বোতলে না রেখে <strong>কেরোসিন বা পেট্রোলিয়ামের নিচে</strong> সংরক্ষণ করা হয়। ক্ষারকত্বের
        ক্রম: <MathInline tex="\text{CsOH} > \text{RbOH} > \text{KOH} > \text{NaOH} > \text{LiOH}" />।
      </p>

      <h3 className="text-base sm:text-lg font-bold mt-5 mb-2">হ্যালোজেন, হাইড্রোজেন ও অন্যান্য মৌলের সাথে বিক্রিয়া</h3>
      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>হ্যালোজেন (<MathInline tex="2\text{M}+\text{X}_2 \to 2\text{MX}" />):</strong> ধাতুর সক্রিয়তা{' '}
          <MathInline tex="\text{Li} < \text{Na} < \text{K} < \text{Rb} < \text{Cs}" />; হ্যালোজেনের সক্রিয়তা{' '}
          <MathInline tex="\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2" />; স্থায়িত্ব{' '}
          <MathInline tex="\text{MF} > \text{MCl} > \text{MBr} > \text{MI}" />; আয়নিক ধর্ম{' '}
          <MathInline tex="\text{CsI} > \text{RbI} > \text{KI} > \text{NaI} > \text{LiI}" />। ছোট আয়ন দুটির তীব্র আকর্ষণে{' '}
          <strong>LiF পানিতে স্বল্প দ্রবণীয়</strong>।
        </li>
        <li>
          <strong>হাইড্রোজেন (ধাতব হাইড্রাইড):</strong> <MathInline tex="400^\circ\text{C}" />-এ{' '}
          <MathInline tex="2\text{M}+\text{H}_2 \to 2\text{M}^+\text{H}^-" />, তবে Li-এর জন্য লাগে{' '}
          <strong><MathInline tex="800^\circ\text{C}" /></strong>। স্থায়িত্ব:{' '}
          <MathInline tex="\text{LiH} > \text{NaH} > \text{KH} > \text{RbH} > \text{CsH}" />।
        </li>
        <li>
          <strong>সালফার, ফসফরাস, পারদ ও নাইট্রোজেন:</strong>{' '}
          <MathInline tex="16\text{Na}+\text{S}_8 \xrightarrow{\Delta} 8\text{Na}_2\text{S}" />;{' '}
          <MathInline tex="12\text{Na}+\text{P}_4 \xrightarrow{\Delta} 4\text{Na}_3\text{P}" />;{' '}
          <MathInline tex="\text{Na}+\text{Hg} \to \text{NaHg}" /> (অ্যামালগাম); এবং একমাত্র Li নাইট্রোজেনের সাথে{' '}
          <MathInline tex="6\text{Li}+\text{N}_2 \xrightarrow{\Delta} 2\text{Li}_3\text{N}" /> বানায়।
        </li>
      </ul>

      <Callout type="warning" title="লিথিয়ামের (Li) ব্যতিক্রমধর্মী আচরণ (৫টি কারণ ও ৮টি অমিল)">
        <p>
          <strong>৫টি কারণ:</strong> (১) অতি ক্ষুদ্র আকার, (২) উচ্চ পোলারায়ন ক্ষমতা, (৩) ফাঁকা d-অরবিটালের অনুপস্থিতি,
          (৪) উচ্চ আয়নীকরণ বিভব এবং (৫) উচ্চ হাইড্রেশন এনথালপি।
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>সবচেয়ে কম সক্রিয়; বায়ুতে সহজে বিবর্ণ হয় না।</li>
          <li>অক্সিজেনে শুধু মনোঅক্সাইড (<MathInline tex="\text{Li}_2\text{O}" />) বানায়—পারঅক্সাইড বা সুপারঅক্সাইড নয়।</li>
          <li>সবচেয়ে শক্ত এবং সর্বোচ্চ গলনাঙ্ক (<MathInline tex="180.5^\circ\text{C}" />) ও স্ফুটনাঙ্ক (<MathInline tex="1342^\circ\text{C}" />)।</li>
          <li>একমাত্র ক্ষার ধাতু যা <MathInline tex="\text{N}_2" />-এর সাথে নাইট্রাইড (<MathInline tex="\text{Li}_3\text{N}" />) বানায়।</li>
          <li>
            <strong>নাইট্রেটের তাপীয় বিয়োজন:</strong> অন্য ক্ষার নাইট্রেট ভাঙে{' '}
            <MathInline tex="2\text{MNO}_3 \xrightarrow{\Delta} 2\text{MNO}_2 + \text{O}_2" />, কিন্তু লিথিয়াম নাইট্রেট ভাঙে{' '}
            <strong><MathInline tex="4\text{LiNO}_3 \xrightarrow{\Delta} 2\text{Li}_2\text{O} + 4\text{NO}_2 + \text{O}_2" /></strong> (বাদামি ধোঁয়া)!
          </li>
          <li>অন্যান্য ক্ষার হাইড্রোক্সাইড তীব্র ক্ষার হলেও <strong>LiOH দুর্বল ক্ষার</strong>।</li>
          <li><MathInline tex="\text{LiCl}" /> ডাইহাইড্রেট (<MathInline tex="\text{LiCl}\cdot 2\text{H}_2\text{O}" />) বানায়; NaCl, KCl, CsCl বানায় না।</li>
          <li>পানির সাথে অন্যান্য ক্ষার ধাতুর তুলনায় খুব ধীরে বিক্রিয়া করে।</li>
        </ol>
      </Callout>

      <SBlockPart2Sim isDark={isDark} />

      {/* SECTION 8 */}
      <Heading id="group2-reactions">৮. গ্রুপ ২-এর রাসায়নিক বিক্রিয়া ও কুইজ</Heading>

      <div className="space-y-3 my-4 text-sm sm:text-base">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1">
          <div className="font-bold">১. হাইড্রাইড ও বিজারণ ধর্ম</div>
          <p className="text-[var(--muted)]">
            Be ছাড়া বাকিরা সরাসরি <MathInline tex="\text{H}_2" />-এর সাথে হাইড্রাইড বানায়:{' '}
            <MathInline tex="\text{M} + \text{H}_2 \xrightarrow{\Delta} \text{MH}_2" /> (Mg, Ca, Sr, Ba)। বিজারণ ধর্ম নিচে বাড়ে (Be → Ba)।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1">
          <div className="font-bold">২. অক্সিজেনের সাথে বিক্রিয়া</div>
          <p className="text-[var(--muted)]">
            ধীরে মনোঅক্সাইড (<MathInline tex="2\text{M}+\text{O}_2 \xrightarrow{\Delta} 2\text{MO}" />) বানায়। বড় ক্যাটায়ন{' '}
            <MathInline tex="500^\circ\text{C}" />-এ পারঅক্সাইড বানায়:{' '}
            <MathInline tex="2\text{BaO}+\text{O}_2 \xrightarrow{500^\circ\text{C}} 2\text{BaO}_2" /> ও{' '}
            <MathInline tex="2\text{SrO}+\text{O}_2 \xrightarrow{500^\circ\text{C}} 2\text{SrO}_2" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1">
          <div className="font-bold">৩. নাইট্রোজেনের সাথে (নাইট্রাইড ও অ্যামোনিয়া)</div>
          <p className="text-[var(--muted)]">
            উচ্চ তাপে <MathInline tex="3\text{M}+\text{N}_2 \xrightarrow{\Delta} \text{M}_3\text{N}_2" />।{' '}
            <MathInline tex="\text{Be}_3\text{N}_2" /> সমযোজী তাই উদ্বায়ী, বাকিরা কেলাসাকার। পানিতে এরা{' '}
            <strong>অ্যামোনিয়া (<MathInline tex="\text{NH}_3" />)</strong> দেয়:{' '}
            <MathInline tex="\text{Ca}_3\text{N}_2 + 6\text{H}_2\text{O} \to 3\text{Ca(OH)}_2 + 2\text{NH}_3(g)" />।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1">
          <div className="font-bold">৪. হ্যালোজেন ও ৫. পানির সাথে বিক্রিয়া</div>
          <p className="text-[var(--muted)]">
            হ্যালোজেনে <MathInline tex="\text{M}+\text{X}_2 \xrightarrow{\Delta} \text{MX}_2" />। পানির সাথে{' '}
            <strong>Be বিক্রিয়াই করে না</strong>; <strong>Mg</strong> কেবল গরম পানি/বাষ্পে{' '}
            <MathInline tex="\text{MgO}" /> বা <MathInline tex="\text{Mg(OH)}_2 + \text{H}_2" /> দেয়; আর{' '}
            <strong>Ca, Sr, Ba</strong> ঠান্ডা পানিতেই <MathInline tex="\text{M(OH)}_2 + \text{H}_2" /> উৎপন্ন করে।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-1.5">
          <div className="font-bold">৬. কার্বনের সাথে: ধাতব কার্বাইড ও হাইড্রোকার্বন</div>
          <p className="text-[var(--muted)]">
            উচ্চ তাপে <MathInline tex="2\text{BeO}+3\text{C} \xrightarrow{2000^\circ\text{C}} \text{Be}_2\text{C}+2\text{CO}" />{' '}
            এবং <MathInline tex="\text{Ca}+2\text{C} \xrightarrow{1100^\circ\text{C}} \text{CaC}_2" /> (বা{' '}
            <MathInline tex="\text{CaO}+3\text{C} \xrightarrow{2000^\circ\text{C}} \text{CaC}_2+\text{CO}" />) তৈরি হয়।
            পানির সাথে এদের বিক্রিয়া অত্যন্ত গুরুত্বপূর্ণ:
          </p>
          <MathBlock tex="\text{Be}_2\text{C} + 4\text{H}_2\text{O} \longrightarrow \mathbf{\text{CH}_4}\;(\text{মিথেন}) + 2\text{Be(OH)}_2" />
          <MathBlock tex="\text{CaC}_2 + 2\text{H}_2\text{O} \longrightarrow \mathbf{\text{CH}\equiv\text{CH}}\;(\text{ইথাইন}) + \text{Ca(OH)}_2" />
        </div>
      </div>

      <QuizSection questions={LECTURE_02_QUIZ} title="নিজেকে যাচাই করুন" />
    </article>
  );
}
