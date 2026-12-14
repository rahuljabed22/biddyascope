"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import RelativeVelocitySim from './animations/RelativeVelocitySim.jsx';
import RiverBoatRaceSim from './animations/RiverBoatRaceSim.jsx';
import RiverAngleExplorerSim from './animations/RiverAngleExplorerSim.jsx';
import RainUmbrellaSim from './animations/RainUmbrellaSim.jsx';
import CarRearGlassSim from './animations/CarRearGlassSim.jsx';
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
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৩</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          আপেক্ষিক বেগ — নদী-নৌকা এবং বৃষ্টি-ছাতার সকল সমস্যা
        </h1>
      </header>

      {/* SECTION 1 */}
      <Heading id="relative-velocity">১. আপেক্ষিক বেগের মূল ধারণা ও সূত্র</Heading>

      <p>
        একটি স্থির বা গতিশীল বস্তুর সাপেক্ষে অপর কোনো বস্তুর বেগকে <strong>আপেক্ষিক বেগ</strong> বলে। চলন্ত ট্রেন থেকে
        বাইরের স্থির গাছপালাকে পেছন দিকে ছুটতে দেখা, কিংবা পাশাপাশি একই বেগে চলা দুটি সাইকেলের একে অপরকে স্থির মনে হওয়া—সবই
        আপেক্ষিক বেগের বাস্তব উদাহরণ।
      </p>

      <Callout type="tip" title="এক লাইনের গোল্ডেন রুল">
        <p>
          <strong>যার সাপেক্ষে বেগ বের করবে, তার বেগকে ঠিক উল্টে (ঋণাত্মক করে) অন্যটির সাথে ভেক্টর যোগ করে দাও!</strong>
        </p>
      </Callout>

      <p>
        <MathInline tex="A" /> বস্তুর বেগ <MathInline tex="\vec{v}_A" /> এবং <MathInline tex="B" /> বস্তুর বেগ{' '}
        <MathInline tex="\vec{v}_B" /> (মধ্যবর্তী কোণ <MathInline tex="\alpha" />) হলে,{' '}
        <strong><MathInline tex="B" />-এর সাপেক্ষে <MathInline tex="A" />-এর আপেক্ষিক বেগ:</strong>
      </p>

      <MathBlock tex="\vec{v}_{AB} = \vec{v}_A - \vec{v}_B = \vec{v}_A + (-\vec{v}_B)" />
      <MathBlock tex="v_{AB} = \sqrt{v_A^2 + v_B^2 - 2v_Av_B\cos\alpha} \qquad \text{এবং} \qquad \tan\theta = \frac{v_B\sin\alpha}{v_A - v_B\cos\alpha}" />

      <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base">
        <li>একই দিকে (<MathInline tex="\alpha = 0^\circ" />): <MathInline tex="v_{AB} = |v_A - v_B|" /></li>
        <li>পরস্পর লম্ব (<MathInline tex="\alpha = 90^\circ" />): <MathInline tex="v_{AB} = \sqrt{v_A^2 + v_B^2}" /></li>
        <li>বিপরীত দিকে (<MathInline tex="\alpha = 180^\circ" />): <MathInline tex="v_{AB} = v_A + v_B" /></li>
      </ul>

      <RelativeVelocitySim isDark={isDark} />

      {/* SECTION 2 */}
      <Heading id="river-shortest">২. নদী-নৌকা: ন্যূনতম দূরত্ব বনাম ন্যূনতম সময়</Heading>

      <p>
        ধরি, নদীর প্রস্থ <MathInline tex="d" />, স্রোতের বেগ <MathInline tex="u" />, স্থির পানিতে নৌকার বেগ{' '}
        <MathInline tex="v" />, স্রোতের সাথে নৌকা চালনার কোণ <MathInline tex="\alpha" />, লব্ধি বেগ{' '}
        <MathInline tex="w" /> এবং স্রোতের সাথে লব্ধির কোণ <MathInline tex="\theta" />। স্রোতহীন নদীতে সময়{' '}
        <MathInline tex="t = \frac{d}{v}" />। স্রোত থাকলে দুটি প্রধান কেস:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--primary)]">কেস ১: ন্যূনতম দূরত্বে (সোজাসুজি পারাপার)</h3>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            ঠিক বিপরীত পাড়ে পৌঁছাতে হলে লব্ধি স্রোতের সাথে <MathInline tex="\theta = 90^\circ" /> হতে হবে। তাই স্রোতের
            সাথে স্থূলকোণে (<MathInline tex="\alpha > 90^\circ" />, অবশ্যই <MathInline tex="v > u" />) রওনা দিতে হবে:
          </p>
          <MathBlock tex="\cos\alpha = -\frac{u}{v}, \quad w = \sqrt{v^2 - u^2}, \quad t = \frac{d}{\sqrt{v^2 - u^2}}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--success)]">কেস ২: ন্যূনতম সময়ে (সবচেয়ে তাড়াতাড়ি)</h3>
          <p className="text-xs sm:text-sm text-[var(--muted)]">
            স্রোতের সাথে ঠিক <MathInline tex="\alpha = 90^\circ" /> কোণে (সোজা ওপারের দিকে) মুখ করে চালালে সময় সর্বনিম্ন
            হয়, যদিও স্রোত নৌকাকে কিছুটা ডানে ভাসিয়ে নেয়:
          </p>
          <MathBlock tex="t_{\min} = \frac{d}{v}, \quad w = \sqrt{u^2 + v^2}, \quad x = u \cdot t_{\min} = \frac{u}{v}d" />
        </div>
      </div>

      <RiverBoatRaceSim isDark={isDark} />

      {/* SECTION 3 */}
      <Heading id="river-general">৩. যেকোনো কোণে নৌকা ও তীর বরাবর সরণ</Heading>

      <p>
        নৌকাটি স্রোতের সাথে যেকোনো কোণ <MathInline tex="\alpha" />-এ রওনা দিলে নৌকার বেগ দুটি উপাংশে ভাগ হয়:
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li>
          <strong>প্রস্থ বরাবর (উল্লম্ব) বেগ <MathInline tex="v_y = v\sin\alpha" />:</strong> একমাত্র এই উপাংশই নৌকাকে ওপারে
          নিয়ে যায় (স্রোতের উল্লম্ব উপাংশ <MathInline tex="u\sin 0^\circ = 0" />)। তাই পারাপারের সময়:
          <MathInline tex="\; t = \frac{d}{v\sin\alpha}" /> (অথবা লব্ধি পথ <MathInline tex="d' = \frac{d}{\sin\theta}" />{' '}
          হলে <MathInline tex="t = \frac{d'}{w}" />)।
        </li>
        <li>
          <strong>তীর বরাবর (আনুভূমিক) মোট বেগ <MathInline tex="v_x' = u + v\cos\alpha" />:</strong> ফলে তীর বরাবর পার্শ্ব
          সরণ <MathInline tex="x = (u + v\cos\alpha)t" /> (অথবা <MathInline tex="x = \frac{d}{\tan\theta}" />)।
        </li>
        <li>
          <strong>অনুকূল ও প্রতিকূল বেগ:</strong> স্রোতের অনুকূলে <MathInline tex="v + u" /> এবং প্রতিকূলে{' '}
          <MathInline tex="v - u" />।
        </li>
      </ul>

      <RiverAngleExplorerSim isDark={isDark} />

      {/* SECTION 4 */}
      <Heading id="rain-umbrella">৪. বৃষ্টি, বাতাস ও ছাতা ধরার কোণ</Heading>

      <p>
        বাতাস না থাকলে খাড়া নিচে পড়া বৃষ্টির বেগ <MathInline tex="\vec{v}" /> এবং আনুভূমিক পথে চলন্ত ব্যক্তির বেগ{' '}
        <MathInline tex="\vec{u}" /> হলে ব্যক্তির সাপেক্ষে বৃষ্টির আপেক্ষিক বেগ <MathInline tex="\vec{w} = \vec{v} - \vec{u}" />।
        যেহেতু <MathInline tex="\vec{v}" /> ও <MathInline tex="-\vec{u}" /> পরস্পর লম্ব:
      </p>

      <MathBlock tex="w = \sqrt{v^2 + u^2} \qquad \text{এবং উল্লম্বের সাথে সামনের দিকে ছাতার কোণ,} \qquad \tan\theta = \frac{u}{v}" />

      <p>
        যদি আনুভূমিক বাতাস (<MathInline tex="\vec{v}_w" />) বইতে থাকে, তবে মোট আপেক্ষিক বেগ{' '}
        <MathInline tex="\vec{w} = \vec{v}_r + \vec{v}_w - \vec{v}_m" />। বাতাস ও ব্যক্তি একই দিকে সমান বেগে চললে (
        <MathInline tex="v_w = v_m" />) ব্যক্তির কাছে বৃষ্টি আবার একদম খাড়া (<MathInline tex="0^\circ" />) মনে হয়!
      </p>

      <RainUmbrellaSim isDark={isDark} />

      <Callout type="info" title="দুটি গুরুত্বপূর্ণ অনুধাবনমূলক প্রশ্ন">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>বাতাসের প্রবাহের দিকে দৌড়ালে বাতাসের বেগ কম মনে হয় কেন?</strong> একই দিকে চলায় আপেক্ষিক বেগ{' '}
            <MathInline tex="|\vec{v}_A - \vec{v}_P|" /> বিয়োগ হয়ে কমে যায়।
          </li>
          <li>
            <strong>বায়ু স্থির থাকলেও সাইকেল আরোহী বাতাসের ঝাপটা পায় কেন?</strong> স্থির বায়ুর সাপেক্ষে গতিশীল আরোহীর
            আপেক্ষিক বেগ ঠিক বিপরীত দিকে (<MathInline tex="-\vec{v}_c" />) ক্রিয়া করে।
          </li>
        </ul>
      </Callout>

      {/* SECTION 5 */}
      <Heading id="car-rear-glass">৫. গাড়ির পেছনের গ্লাস ভিজবে কিনা?</Heading>

      <p>
        বৃষ্টির মধ্যে গাড়ি সামনে চললে সামনের গ্লাস সবসময় ভেজে। কিন্তু <strong>পেছনের গ্লাস ভিজবে কিনা</strong>, তা ঠিক হয়
        গাড়ির ছাদের সাথে বৃষ্টির আপেক্ষিক কোণ <MathInline tex="\theta" /> এবং পেছনের গ্লাসের কোণ <MathInline tex="\theta'" />-এর
        তুলনা করে:
      </p>

      <MathBlock tex="\tan\theta = \frac{v_r}{v_c} \quad \text{(বাতাস থাকলে নিচে } |v_c - v_w| \text{ বসবে)}" />

      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
        <li><strong>যদি <MathInline tex="\theta > \theta'" /> হয়:</strong> বৃষ্টি গ্লাসের চেয়ে বেশি খাড়া → <strong>পেছনের গ্লাস ভিজবে!</strong></li>
        <li><strong>যদি <MathInline tex="\theta \le \theta'" /> হয়:</strong> বৃষ্টি গ্লাসের ওপর দিয়ে পেরিয়ে যাবে → <strong>পেছনের গ্লাস শুকনো থাকবে!</strong></li>
      </ul>

      <CarRearGlassSim isDark={isDark} />

      {/* SECTION 6 */}
      <Heading id="worked-examples">৬. হাতে-কলমে বোর্ড ও ভর্তি-মানের গাণিতিক উদাহরণ</Heading>

      <div className="space-y-4">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--fg)]">উদাহরণ ১: অনুকূল-প্রতিকূল থেকে সোজাসুজি নদী পারাপার</h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="3\text{ km}" /> প্রশস্ত নদীতে সাঁতারুর বেগ অনুকূলে <MathInline tex="18\text{ km h}^{-1}" /> ও
            প্রতিকূলে <MathInline tex="6\text{ km h}^{-1}" />। সোজাসুজি অপর পাড়ে পৌঁছাতে কোণ, লব্ধি বেগ ও সময় কত?
          </p>
          <MathBlock tex="v + u = 18,\; v - u = 6 \implies v = 12\text{ km h}^{-1},\; u = 6\text{ km h}^{-1}" />
          <MathBlock tex="\cos\alpha = -\frac{6}{12} = -\frac{1}{2} \implies \alpha = 120^\circ, \quad w = \sqrt{12^2 - 6^2} = \sqrt{108} \approx 10.39\text{ km h}^{-1}" />
          <MathBlock tex="t = \frac{3}{10.39}\text{ h} = \frac{3 \times 60}{10.39}\text{ min} \approx 17.32\text{ min}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--fg)]">উদাহরণ ২: ন্যূনতম পথ বনাম ন্যূনতম সময়ের ব্যবধান</h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="d = 500\text{ m} = 0.5\text{ km}" />, নৌকা <MathInline tex="v = 5\text{ km h}^{-1}" />, স্রোত{' '}
            <MathInline tex="u = 3\text{ km h}^{-1}" />। দুটি নৌকার পৌঁছানোর সময়ের ব্যবধান কত?
          </p>
          <MathBlock tex="t_1 = \frac{0.5}{\sqrt{5^2 - 3^2}} = 0.125\text{ h} = 7.5\text{ min}, \qquad t_2 = \frac{0.5}{5} = 0.1\text{ h} = 6.0\text{ min}" />
          <MathBlock tex="\therefore \Delta t = t_1 - t_2 = 7.5 - 6.0 = 1.5\text{ min}" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--fg)]">উদাহরণ ৩: আপেক্ষিক বেগ থেকে বৃষ্টির প্রকৃত বেগ নির্ণয়</h3>
          <p className="text-sm text-[var(--muted)]">
            <MathInline tex="2\text{ km h}^{-1}" /> বেগে হাঁটা ব্যক্তির মনে হচ্ছে বৃষ্টি খাড়া নিচে{' '}
            <MathInline tex="2\text{ km h}^{-1}" /> বেগে পড়ছে। বৃষ্টির প্রকৃত বেগ ও দিক নির্ণয় করো।
          </p>
          <MathBlock tex="\vec{v} = \vec{u} + \vec{w} \implies v = \sqrt{2^2 + 2^2} = 2\sqrt{2}\text{ km h}^{-1}, \qquad \tan\theta = \frac{2}{2} = 1 \implies \theta = 45^\circ" />
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2">
          <h3 className="font-bold text-base text-[var(--fg)]">উদাহরণ ৪: গাড়ির সামনের ও পেছনের গ্লাস ভেজার বিশ্লেষণ</h3>
          <p className="text-sm text-[var(--muted)]">
            গাড়ির বেগ <MathInline tex="\vec{v}_c = 18\hat{i}\text{ m s}^{-1}" />, বৃষ্টি{' '}
            <MathInline tex="\vec{v}_r = -12\hat{j}\text{ m s}^{-1}" /> এবং পেছনের গ্লাস ছাদের সাথে{' '}
            <MathInline tex="30^\circ" /> কোণে হেলানো। সামনের গ্লাসে বৃষ্টির বেগ কত এবং পেছনের গ্লাস ভিজবে কিনা?
          </p>
          <MathBlock tex="R = \sqrt{18^2 + 12^2} = 6\sqrt{13} \approx 21.63\text{ m s}^{-1}" />
          <MathBlock tex="\tan\theta = \frac{12}{18} \implies \theta = 33.69^\circ > 30^\circ \implies \text{পেছনের গ্লাস অবশ্যই ভিজবে!}" />
        </div>
      </div>

      {/* SECTION 7 */}
      <Heading id="quiz">৭. নিজেকে যাচাই করো (কুইজ)</Heading>
      <QuizSection questions={LECTURE_03_QUIZ} title="লেকচার ৩ কুইজ — আপেক্ষিক বেগ, নদী-নৌকা ও বৃষ্টি-ছাতা" />
    </article>
  );
}
