"use client";

import React from 'react';
import { MathInline, MathBlock } from '../../../../shared/MathText.jsx';
import Callout from '../../../../shared/Callout.jsx';
import QuizSection from '../../../../shared/QuizSection.jsx';
import BoyleProblemPatternsWidget from './animations/BoyleProblemPatternsWidget.jsx';
import CharlesGayLussacThresholds from './animations/CharlesGayLussacThresholds.jsx';
import MoleBridgeCalculator from './animations/MoleBridgeCalculator.jsx';
import ReactionBalancerSim from './animations/ReactionBalancerSim.jsx';
import ReactionProductPredictor from './animations/ReactionProductPredictor.jsx';
import VapourDensityScaleSim from './animations/VapourDensityScaleSim.jsx';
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

function SubHeading({ children }) {
  return <h3 className="pt-4 pb-1 text-base sm:text-lg font-bold text-[var(--fg)]">{children}</h3>;
}

function ProblemCard({ num, title, question, children }) {
  return (
    <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2 text-sm">
      <div className="font-bold text-[var(--fg)] leading-snug">
        <span className="text-[var(--primary)] mr-1.5">{num}.</span>
        {title && <span className="mr-1.5">({title})</span>}
        {question}
      </div>
      <div className="text-[var(--muted)] space-y-1.5 leading-relaxed">{children}</div>
    </div>
  );
}

export default function Lecture03() {
  return (
    <article className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--fg)]">
      {/* Ultra-Clean Header */}
      <header className="pb-5 border-b border-[var(--card-border)]">
        <div className="text-sm font-semibold text-[var(--primary)] mb-1">লেকচার ৩</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--fg)] leading-snug">
          গ্যাস সূত্রসমূহের সম্পূর্ণ গাণিতিক সমাধান, বিক্রিয়া কৌশল ও বাষ্পঘনত্ব
        </h1>
      </header>

      <p>
        লেকচার ১ ও ২-এ শেখা সবগুলো গ্যাস সূত্র (বয়েল, চার্লস, গে-লুসাক, অ্যাভোগাড্রো, সমন্বয় সূত্র ও আদর্শ গ্যাস
        সমীকরণ) পুরোপুরি আয়ত্তে আনতে আজ আমরা প্রতিটি সূত্রের সব ধরনের গাণিতিক সমস্যা ধাপে ধাপে সমাধান করব—পাশাপাশি
        বিক্রিয়া সমতা করার শর্টকাট, উৎপাদ অনুমানের ৬টি নিয়ম এবং বাষ্পঘনত্ব (<MathInline tex="M = 2D" />) গভীরভাবে শিখব।
      </p>

      {/* ==================== SECTION 1: BOYLE ==================== */}
      <Heading id="boyle-problems">১. বয়েলের সূত্রের গাণিতিক অনুশীলন (১৩টি সমস্যা)</Heading>

      <p>
        স্থির তাপমাত্রায় সবগুলো অঙ্কে মূলত দুটি সূত্র ব্যবহৃত হয়: <MathInline tex="P_1 V_1 = P_2 V_2" /> এবং ঘনত্বের
        ক্ষেত্রে <MathInline tex="\frac{P_1}{d_1} = \frac{P_2}{d_2}" />। নিচের ৫-ধরনের ভিজ্যুয়াল গাইডে ক্লিক করে প্রতিটি
        কৌশল ও ফাঁদ দেখে নাও:
      </p>

      <BoyleProblemPatternsWidget />

      <div className="space-y-3 my-4">
        <ProblemCard
          num="সমস্যা ১"
          question={
            <>
              স্থির তাপমাত্রায় <MathInline tex="1.3\text{ atm}" /> চাপে <MathInline tex="500\text{ mL}" /> আয়তনের গ্যাসকে{' '}
              <MathInline tex="1\text{ atm}" /> চাপে আনা হলো। বর্তমানে এর আয়তন কত?
            </>
          }
        >
          <p>
            <MathInline tex="V_2 = \frac{P_1 V_1}{P_2} = \frac{1.3 \times 500}{1} = \mathbf{650\text{ mL}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ২"
          question={
            <>
              স্থির তাপমাত্রায় গ্যাসের আয়তন <MathInline tex="540\text{ mL}" /> থেকে হ্রাস করে{' '}
              <MathInline tex="320\text{ mL}" /> করা হলো। প্রাথমিক চাপ <MathInline tex="63.3\text{ kPa}" /> হলে শেষ চাপ কত?
            </>
          }
        >
          <p>
            <MathInline tex="P_2 = \frac{63.3 \times 540}{320} = \mathbf{106.82\text{ kPa}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৩"
          question={
            <>
              <MathInline tex="35.0\text{ m}^3" /> পাত্রে নাইট্রোজেন গ্যাস <MathInline tex="175\text{ kPa}" /> চাপ দেয়।
              একই তাপমাত্রায় <MathInline tex="50.0\text{ m}^3" /> পাত্রে স্থানান্তরিত করলে চাপ কত হবে?
            </>
          }
        >
          <p>
            <MathInline tex="P_2 = \frac{175 \times 35.0}{50.0} = \mathbf{122.5\text{ kPa}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৪"
          question={
            <>
              <MathInline tex="25^\circ\text{C}" /> তাপমাত্রায় <MathInline tex="125\text{ cm}^3" /> পাত্রে গ্যাসের চাপ{' '}
              <MathInline tex="99.99\text{ kPa}" />। একই তাপমাত্রায় <MathInline tex="150\text{ cm}^3" /> পাত্রে নিলে চাপ কত?
            </>
          }
        >
          <p>
            <MathInline tex="P_2 = \frac{99.99 \times 125}{150} = \mathbf{83.325\text{ kPa}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৫"
          question={
            <>
              স্থির তাপমাত্রায় <MathInline tex="100\text{ kPa}" /> চাপে গ্যাসের আয়তন <MathInline tex="1\text{ L}" />।{' '}
              <MathInline tex="125\text{ kPa}" /> চাপে আয়তন কত?
            </>
          }
        >
          <p>
            <MathInline tex="V_2 = \frac{100 \times 1}{125} = \mathbf{0.8\text{ L}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৬"
          title="মার্বেল সমস্যা"
          question={
            <>
              স্থির তাপমাত্রায় <MathInline tex="1000\text{ kPa}" /> চাপে মার্বেলসহ গ্যাসের আয়তন{' '}
              <MathInline tex="150\text{ cm}^3" /> এবং <MathInline tex="1500\text{ kPa}" /> চাপে{' '}
              <MathInline tex="120\text{ cm}^3" /> হলে মার্বেলের আয়তন কত?
            </>
          }
        >
          <p>ধরি, মার্বেলের স্থির আয়তন <MathInline tex="x\text{ cm}^3" />। বয়েলের সূত্র শুধু গ্যাসে বসিয়ে:</p>
          <MathBlock tex="1000(150 - x) = 1500(120 - x) \implies 2(150 - x) = 3(120 - x) \implies x = \mathbf{60\text{ cm}^3}" />
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৭"
          title="নির্গত গ্যাস"
          question={
            <>
              <MathInline tex="25^\circ\text{C}" /> তাপমাত্রায় <MathInline tex="50\text{ L}" /> সিলিন্ডার{' '}
              <MathInline tex="15\text{ atm}" /> চাপে বায়ুপূর্ণ। <MathInline tex="1\text{ atm}" /> বায়ুমণ্ডলে মুখ খুলে দিলে
              কত লিটার বায়ু বের হয়ে যাবে?
            </>
          }
        >
          <p>
            <MathInline tex="1\text{ atm}" /> চাপে মোট আয়তন <MathInline tex="V_2 = \frac{15 \times 50}{1} = 750\text{ L}" />।
            সিলিন্ডারে <MathInline tex="50\text{ L}" /> অবশিষ্ট থাকায় <strong>নির্গত বায়ু</strong>{' '}
            <MathInline tex="= 750 - 50 = \mathbf{700\text{ L}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৮"
          title="বাস্তব বেলুন ভর্তি"
          question={
            <>
              <MathInline tex="10\text{ atm}" /> চাপে <MathInline tex="50\text{ L H}_2" /> ভর্তি সিলিন্ডার থেকে{' '}
              <MathInline tex="2\text{ atm}" /> চাপে <MathInline tex="2\text{ L}" /> আয়তনের কতটি বেলুন বাস্তবে ভর্তি করা যাবে?
            </>
          }
        >
          <p>
            বাস্তবে <MathInline tex="2\text{ atm}" /> চাপে <MathInline tex="50\text{ L}" /> সিলিন্ডারেই থেকে যাবে। তাই{' '}
            <MathInline tex="10 \times 50 = 2(50 + 2n) \implies 4n = 400 \implies n = \mathbf{100\text{টি}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৯"
          title="চাপের বৃদ্ধি"
          question={
            <>
              স্থির তাপমাত্রায় <MathInline tex="1\text{ atm}" /> চাপে <MathInline tex="100\text{ cm}^3" /> গ্যাসের আয়তন
              কমিয়ে <MathInline tex="50\text{ cm}^3" /> করতে কত চাপ বৃদ্ধি করা হয়েছিল?
            </>
          }
        >
          <p>
            <MathInline tex="P_2 = \frac{1 \times 100}{50} = 2\text{ atm}" />। সুতরাং <strong>চাপের বৃদ্ধি</strong>{' '}
            <MathInline tex="\Delta P = 2 - 1 = \mathbf{1\text{ atm}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ১০"
          title="ভগ্নাংশ হ্রাস"
          question={
            <>
              <MathInline tex="25^\circ\text{C}" /> ও <MathInline tex="1\text{ atm}" /> চাপে কোনো গ্যাসের আয়তন
              এক-তৃতীয়াংশ হ্রাস করতে চাপের কী পরিবর্তন ঘটাতে হবে?
            </>
          }
        >
          <p>
            <MathInline tex="V_2 = V - \frac{V}{3} = \frac{2V}{3}" /> এবং <MathInline tex="P_1 = 760\text{ mm(Hg)}" />।
            সুতরাং <MathInline tex="P_2 = \frac{760 \times V}{2V/3} = 1140\text{ mm(Hg)}" />।
          </p>
          <p>
            তাই চাপের বৃদ্ধি <MathInline tex="\Delta P = 1140 - 760 = \mathbf{380\text{ mm(Hg)}}" /> (বা{' '}
            <MathInline tex="0.5\text{ atm}" /> বৃদ্ধি)।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ১১"
          title="বেলুন ফাটার উচ্চতা"
          question={
            <>
              <MathInline tex="1.75\text{ atm}" /> চাপে <MathInline tex="2.5\text{ m}^3\text{ H}_2" /> ভর্তি একটি বেলুনের
              আয়তন এর সর্বোচ্চ প্রসারণ ক্ষমতার <MathInline tex="\frac{5}{7}" /> অংশ। প্রতি মিটার উচ্চতায় বায়ুচাপ{' '}
              <MathInline tex="0.5\text{ mm(Hg)}" /> কমলে কত উচ্চতায় বেলুনটি ফাটবে?
            </>
          }
        >
          <p>
            ১) সর্বোচ্চ আয়তন <MathInline tex="V_2 = 2.5 \times \frac{7}{5} = 3.5\text{ m}^3" />।{' '}
            ২) ফাটার চাপ <MathInline tex="P_2 = \frac{1.75 \times 2.5}{3.5} = 1.25\text{ atm}" />।
          </p>
          <p>
            ৩) চাপ হ্রাস <MathInline tex="\Delta P = 0.5\text{ atm} = 0.5 \times 760 = 380\text{ mm(Hg)}" />।{' '}
            ৪) উচ্চতা <MathInline tex="H = \frac{380}{0.5} = \mathbf{760\text{ m}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ১২"
          title="ঘনত্ব ও চাপ"
          question={
            <>
              <MathInline tex="25^\circ\text{C}" /> ও <MathInline tex="1.01\text{ atm}" /> চাপে গ্যাসের ঘনত্ব{' '}
              <MathInline tex="2.5\text{ g L}^{-1}" />। একই তাপমাত্রায় <MathInline tex="780\text{ mm(Hg)}" /> চাপে ঘনত্ব কত?
            </>
          }
        >
          <p>
            <MathInline tex="P_1 = 1.01 \times 760 = 767.6\text{ mm(Hg)}" />। সুতরাং{' '}
            <MathInline tex="d_2 = \frac{780 \times 2.5}{767.6} = \mathbf{2.54\text{ g L}^{-1}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ১৩"
          title="ঘনত্ব ও চাপ"
          question={
            <>
              <MathInline tex="25^\circ\text{C}" /> ও <MathInline tex="1\text{ atm}" /> চাপে নাইট্রোজেনের ঘনত্ব{' '}
              <MathInline tex="1.13\text{ g L}^{-1}" />। একই তাপমাত্রায় চাপ তিনগুণ করলে ঘনত্ব কত?
            </>
          }
        >
          <p>
            স্থির তাপমাত্রায় <MathInline tex="d \propto P" />। তাই{' '}
            <MathInline tex="d_2 = 3 \times 1.13 = \mathbf{3.39\text{ g L}^{-1}}" />।
          </p>
        </ProblemCard>
      </div>

      {/* ==================== SECTION 2: CHARLES & GAY-LUSSAC ==================== */}
      <Heading id="charles-gl-problems">২. চার্লস ও গে-লুসাকের গাণিতিক অনুশীলন (১১টি সমস্যা)</Heading>

      <p>
        চার্লসের (<MathInline tex="\frac{V_1}{T_1} = \frac{V_2}{T_2}" />) ও গে-লুসাকের (
        <MathInline tex="\frac{P_1}{T_1} = \frac{P_2}{T_2}" />) প্রতিটি অঙ্কে তাপমাত্রা সবসময় আগে কেলভিনে (
        <MathInline tex="T = t + 273" />) নিতে হয়। নিচের লাইভ থ্রেশহোল্ড স্লাইডারে বেলুন ফাটা, সিলিন্ডার বিস্ফোরণ ও
        সেফটি ভালভের সীমা যাচাই করে নাও:
      </p>

      <CharlesGayLussacThresholds />

      <div className="space-y-3 my-4">
        <ProblemCard
          num="সমস্যা ১৪"
          question={
            <>
              স্থির চাপে <MathInline tex="0^\circ\text{C}" /> থেকে তাপমাত্রা কত বাড়ালে গ্যাসের আয়তন দ্বিগুণ হবে?
            </>
          }
        >
          <p>
            <MathInline tex="T_2 = 2 \times 273 = 546\text{ K} = 273^\circ\text{C}" />। বৃদ্ধি{' '}
            <MathInline tex="= 273 - 0 = \mathbf{273^\circ\text{C}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ১৫"
          question={
            <>
              স্থির চাপে <MathInline tex="25^\circ\text{C}" /> হতে কত ডিগ্রি সেলসিয়াসে উন্নীত করলে আয়তন দ্বিগুণ হবে?
            </>
          }
        >
          <p>
            <MathInline tex="T_2 = 2 \times (25 + 273) = 596\text{ K} \implies t_2 = 596 - 273 = \mathbf{323^\circ\text{C}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ১৬"
          question={
            <>
              স্থির চাপে <MathInline tex="0.75\text{ L}" /> গ্যাসকে <MathInline tex="27^\circ\text{C}" /> থেকে{' '}
              <MathInline tex="15^\circ\text{C}" />-এ শীতল করলে আয়তন কত হবে?
            </>
          }
        >
          <p>
            <MathInline tex="V_2 = \frac{0.75 \times 288}{300} = \mathbf{0.72\text{ L}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ১৭"
          question={
            <>
              স্থির চাপে ও <MathInline tex="20^\circ\text{C}" /> তাপমাত্রায় <MathInline tex="1600\text{ mL}" /> চেতনানাশক
              গ্যাস রোগীর শরীরে (<MathInline tex="37^\circ\text{C}" />) প্রবেশ করালে আয়তন কত হবে?
            </>
          }
        >
          <p>
            <MathInline tex="V_2 = \frac{1600 \times 310}{293} = \mathbf{1692.83\text{ mL}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ১৮"
          question={
            <>
              স্থির চাপে <MathInline tex="100^\circ\text{C}" /> তাপমাত্রায় নিয়ন গ্যাসের আয়তন <MathInline tex="200\text{ mL}" />।{' '}
              <MathInline tex="0^\circ\text{C}" />-এ আয়তন কত?
            </>
          }
        >
          <p>
            <MathInline tex="V_2 = \frac{200 \times 273}{373} = \mathbf{146.38\text{ mL}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ১৯"
          question={
            <>
              <MathInline tex="25^\circ\text{C}" /> তাপমাত্রায় গ্যাসের আয়তন <MathInline tex="480\text{ cm}^3" />। স্থির চাপে
              আয়তন আরও <MathInline tex="120\text{ cm}^3" /> বৃদ্ধি করতে তাপমাত্রা কত বৃদ্ধি করতে হবে?
            </>
          }
        >
          <p>
            নতুন আয়তন <MathInline tex="V_2 = 480 + 120 = 600\text{ cm}^3" />।{' '}
            <MathInline tex="T_2 = \frac{600 \times 298}{480} = 372.5\text{ K}" />। সুতরাং বৃদ্ধি{' '}
            <MathInline tex="\Delta T = 372.5 - 298 = \mathbf{74.5^\circ\text{C}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ২০"
          title="বেলুন ফাটবে কি?"
          question={
            <>
              <MathInline tex="0^\circ\text{C}" /> তাপমাত্রায় একটি বেলুন <MathInline tex="980\text{ cm}^3" /> ফোলানো হলো,
              যা সর্বোচ্চ আয়তনের <MathInline tex="\frac{7}{8}" /> অংশ। <MathInline tex="35^\circ\text{C}" /> তাপমাত্রায়
              রাখলে বেলুনটি ফাটবে কি?
            </>
          }
        >
          <p>
            সর্বোচ্চ আয়তন <MathInline tex="V_2 = 980 \times \frac{8}{7} = 1120\text{ cm}^3" />। ফাটার তাপমাত্রা{' '}
            <MathInline tex="T_2 = \frac{1120 \times 273}{980} = 312\text{ K} = \mathbf{39^\circ\text{C}}" />। যেহেতু{' '}
            <MathInline tex="35^\circ\text{C} < 39^\circ\text{C}" />, তাই <strong>ফাটবে না</strong>।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ২১"
          title="গে-লুসাক: সিলিন্ডার বিস্ফোরণ"
          question={
            <>
              <MathInline tex="300\text{ atm}" /> সহ্যসীমার নাইট্রোজেন সিলিন্ডার <MathInline tex="25^\circ\text{C}" /> ও{' '}
              <MathInline tex="250\text{ atm}" /> চাপে পূর্ণ করা হলো। কত তাপমাত্রায় এটি বিস্ফোরিত হবে?
            </>
          }
        >
          <p>
            <MathInline tex="T_2 = \frac{300 \times 298}{250} = 357.6\text{ K} \implies t_2 = 357.6 - 273 = \mathbf{84.6^\circ\text{C}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ২২"
          question={
            <>
              <MathInline tex="300\text{ atm}" /> সহ্যসীমার অক্সিজেন সিলিন্ডার <MathInline tex="150\text{ atm}" /> ও{' '}
              <MathInline tex="27^\circ\text{C}" />-এ পূর্ণ করা হলো। কত তাপমাত্রায় বিস্ফোরিত হবে?
            </>
          }
        >
          <p>
            <MathInline tex="T_2 = \frac{300 \times 300}{150} = 600\text{ K} \implies t_2 = \mathbf{327^\circ\text{C}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ২৩"
          title="গলবে নাকি বিস্ফোরিত হবে?"
          question={
            <>
              লৌহ সিলিন্ডারে <MathInline tex="250\text{ kPa}" /> ও <MathInline tex="300\text{ K}" />-এ হিলিয়াম আছে।
              সহ্যসীমা <MathInline tex="1000\text{ kPa}" /> ও গলনাঙ্ক <MathInline tex="1800\text{ K}" /> হলে গলনাঙ্কে চাপ
              কত এবং কী ঘটবে?
            </>
          }
        >
          <p>
            <MathInline tex="P_2 = \frac{250 \times 1800}{300} = \mathbf{1500\text{ kPa}}" />। যেহেতু{' '}
            <MathInline tex="1500 > 1000\text{ kPa}" />, তাই গলার আগেই <strong>বিস্ফোরিত হবে</strong>।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ২৪"
          title="সেফটি ভালভ"
          question={
            <>
              <MathInline tex="23^\circ\text{C}" /> ও <MathInline tex="0.99\text{ atm}" /> চাপে মিথেন ভর্তি সিলিন্ডারের
              ভালভ <MathInline tex="1000\text{ torr}" /> চাপে খোলে। <MathInline tex="100^\circ\text{C}" /> ফুটন্ত পানিতে
              রাখলে ভালভ খুলবে কি?
            </>
          }
        >
          <p>
            <MathInline tex="P_1 = 0.99 \times 760 = 752.4\text{ torr}" />। নতুন চাপ{' '}
            <MathInline tex="P_2 = \frac{752.4 \times 373}{296} = \mathbf{948.13\text{ torr}} < 1000\text{ torr}" />। তাই{' '}
            <strong>ভালভ খুলবে না</strong>।
          </p>
        </ProblemCard>
      </div>

      {/* ==================== SECTION 3: AVOGADRO ==================== */}
      <Heading id="avogadro-problems">৩. অ্যাভোগাড্রো সংখ্যার গাণিতিক অনুশীলন (১৬টি সমস্যা)</Heading>

      <p>
        মাস্টার ব্রিজ: <MathInline tex="n = \frac{w}{M} = \frac{N}{N_A} = \frac{V_{\text{STP (L)}}}{22.414}" /> (যেখানে{' '}
        <MathInline tex="N_A = 6.022 \times 10^{23}" />)। নিচের ইন্টারেক্টিভ ক্যালকুলেটরে যেকোনো পদার্থ ও ভর যাচাই করে দেখো:
      </p>

      <MoleBridgeCalculator />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table text-xs sm:text-sm">
          <thead>
            <tr>
              <th>ক্রমিক</th>
              <th>প্রশ্ন</th>
              <th>ধাপ ও চূড়ান্ত উত্তর</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-mono">২৫ (ক)</td>
              <td><MathInline tex="90\text{ g}" /> পানিতে মোল ও অণু কত?</td>
              <td><MathInline tex="n = \frac{90}{18} = \mathbf{5\text{ mol}}" />; <MathInline tex="N = 5 N_A = \mathbf{3.011 \times 10^{24}}" />টি অণু</td>
            </tr>
            <tr>
              <td className="font-mono">২৫ (খ)</td>
              <td><MathInline tex="5\text{ g}" /> পানিতে (<MathInline tex="\text{H}=1.008" />) <MathInline tex="\text{H}" /> ও <MathInline tex="\text{O}" /> পরমাণু?</td>
              <td><MathInline tex="N_{\text{O}} = \frac{5}{18.016}N_A = \mathbf{1.671 \times 10^{23}}" />; <MathInline tex="N_{\text{H}} = 2N_{\text{O}} = \mathbf{3.343 \times 10^{23}}" /></td>
            </tr>
            <tr>
              <td className="font-mono">২৫ (গ)</td>
              <td><MathInline tex="1.0\text{ g}" /> অক্সিজেনে পরমাণু কতটি?</td>
              <td><MathInline tex="\frac{1.0}{16} \times 6.022 \times 10^{23} = \mathbf{3.764 \times 10^{22}}" />টি পরমাণু</td>
            </tr>
            <tr>
              <td className="font-mono">২৫ (ঘ)</td>
              <td><MathInline tex="16\text{ g O}_2" /> গ্যাসে অণু কতটি?</td>
              <td><MathInline tex="\frac{16}{32} \times 6.022 \times 10^{23} = \mathbf{3.011 \times 10^{23}}" />টি অণু</td>
            </tr>
            <tr>
              <td className="font-mono">২৫ (ঙ)</td>
              <td><MathInline tex="5\text{ g CO}_2" /> গ্যাসে অণু কতটি?</td>
              <td><MathInline tex="\frac{5}{44} \times 6.022 \times 10^{23} = \mathbf{6.843 \times 10^{22}}" />টি অণু</td>
            </tr>
            <tr>
              <td className="font-mono">২৫ (চ)</td>
              <td>STP-তে <MathInline tex="2.2\text{ g CO}_2" />-এর আয়তন?</td>
              <td><MathInline tex="\frac{2.2}{44} \times 22.414 = \mathbf{1.12\text{ L}}" /></td>
            </tr>
            <tr>
              <td className="font-mono">২৫ (ছ)</td>
              <td>STP-তে <MathInline tex="2\text{ g CH}_4" />-এ অণু কতটি?</td>
              <td><MathInline tex="\frac{2}{16} \times 6.022 \times 10^{23} = \mathbf{7.528 \times 10^{22}}" />টি অণু</td>
            </tr>
            <tr>
              <td className="font-mono">২৬ (ক)</td>
              <td>STP-তে <MathInline tex="10\text{ mL NH}_3" />-এর ভর?</td>
              <td><MathInline tex="\frac{10\times 10^{-3}}{22.414} \times 17 = \mathbf{7.585 \times 10^{-3}\text{ g}}" /></td>
            </tr>
            <tr>
              <td className="font-mono">২৬ (খ)</td>
              <td>STP-তে <MathInline tex="1\text{ mL N}_2" />-এ অণু কতটি?</td>
              <td><MathInline tex="\frac{6.022 \times 10^{23}}{22414} = \mathbf{2.687 \times 10^{19}}" />টি অণু</td>
            </tr>
            <tr>
              <td className="font-mono">২৬ (গ)</td>
              <td>STP-তে <MathInline tex="2\text{ L CH}_4" />-এ অণু কতটি?</td>
              <td><MathInline tex="\frac{2}{22.414} \times 6.022 \times 10^{23} = \mathbf{5.373 \times 10^{22}}" />টি অণু</td>
            </tr>
            <tr>
              <td className="font-mono">২৬ (ঘ)</td>
              <td>STP-তে <MathInline tex="200\text{ mL}" /> গ্যাসে অণু কতটি?</td>
              <td><MathInline tex="\frac{0.2}{22.414} \times 6.022 \times 10^{23} = \mathbf{5.373 \times 10^{21}}" />টি অণু</td>
            </tr>
            <tr>
              <td className="font-mono">২৬ (ঙ)</td>
              <td><MathInline tex="1\text{ g}" /> কার্বনে পরমাণু কতটি?</td>
              <td><MathInline tex="\frac{1}{12} \times 6.022 \times 10^{23} = \mathbf{5.018 \times 10^{22}}" />টি পরমাণু</td>
            </tr>
            <tr>
              <td className="font-mono">২৭ (ক)</td>
              <td><MathInline tex="300" /> স্বাক্ষরে <MathInline tex="30\text{ mg}" /> গ্রাফাইট ⇒ প্রতি স্বাক্ষরে C?</td>
              <td><MathInline tex="\frac{30\times 10^{-3}}{12 \times 300} N_A = \mathbf{5.018 \times 10^{18}}" />টি পরমাণু</td>
            </tr>
            <tr>
              <td className="font-mono">২৭ (খ)</td>
              <td><MathInline tex="500" /> স্বাক্ষরে <MathInline tex="55.6\text{ mg}" /> গ্রাফাইট ⇒ প্রতি স্বাক্ষরে C?</td>
              <td><MathInline tex="\frac{55.6\times 10^{-3}}{12 \times 500} N_A = \mathbf{5.580 \times 10^{18}}" />টি পরমাণু</td>
            </tr>
            <tr>
              <td className="font-mono">২৮ (ক)</td>
              <td>প্রতি ঘণ্টায় <MathInline tex="1\text{ mg}" /> পানি বাষ্পীভূত ⇒ প্রতি ঘণ্টায় অণু?</td>
              <td><MathInline tex="\frac{10^{-3}}{18} N_A = \mathbf{3.346 \times 10^{19}}" />টি অণু</td>
            </tr>
            <tr>
              <td className="font-mono">২৮ (খ)</td>
              <td>প্রতি ঘণ্টায় <MathInline tex="10\text{ mg}" /> ওজন হারালে প্রতি সেকেন্ডে অণু?</td>
              <td><MathInline tex="\frac{10\times 10^{-3}}{18 \times 3600} N_A = \mathbf{9.293 \times 10^{16}}" />টি অণু</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ==================== SECTION 4: REACTION SHORTCUTS (SIDE NOTES 1 & 2) ==================== */}
      <Heading id="reaction-shortcuts">৪. বিক্রিয়ার উৎপাদ অনুমান ও সমতা করার ৩টি শর্টকাট</Heading>

      <p>
        গ্যাস সূত্রের অনেক অঙ্কে (যেমন প্রোপেন দহন, <MathInline tex="\text{CaCO}_3 + \text{HCl}" />,{' '}
        <MathInline tex="\text{Na}_2\text{S} + \text{HCl}" />) বিক্রিয়া নিজে লিখে সমতা (Balance) করতে হয়। শত শত বিক্রিয়া
        মুখস্থ না করে নিচের <strong>৬টি উৎপাদ প্যাটার্ন</strong> ও <strong>৩টি সমতা শর্টকাট</strong> জানলেই কয়েক সেকেন্ডে
        নিজেই নির্ভুল বিক্রিয়া লিখতে পারবে!
      </p>

      <SubHeading>(ক) কোন বিক্রিয়ায় কী উৎপাদ তৈরি হবে? — ৬টি গোল্ডেন প্যাটার্ন ও ক্রস-বিনিময় নিয়ম</SubHeading>

      <p>
        যেকোনো দুটি আয়নিক যৌগের বাম অংশ <strong>প্লাস (<MathInline tex="+" />)</strong> ও ডান অংশ{' '}
        <strong>মাইনাস (<MathInline tex="-" />)</strong>। বিক্রিয়া ঘটলে <strong>পার্টনার বদল</strong> হয়:{' '}
        <MathInline tex="A^+B^- + C^+D^- \to A^+D^- + C^+B^-" />। এরপর নতুন সংকেত লিখতে দুজনের যোজনী{' '}
        <strong>কোণাকুণি পায়ের নিচে ক্রস-বিনিময়</strong> করে বসাতে হয়—যেমন <MathInline tex="\text{Ca}^{2+}" /> ও{' '}
        <MathInline tex="\text{Cl}^- \to \text{CaCl}_2" />, <MathInline tex="\text{H}^+" /> ও{' '}
        <MathInline tex="\text{S}^{2-} \to \text{H}_2\text{S}" />, <MathInline tex="\text{Al}^{3+}" /> ও{' '}
        <MathInline tex="\text{SO}_4^{2-} \to \text{Al}_2(\text{SO}_4)_3" /> (চার্জ সমান হলে কাটাকাটি হয়, যেমন{' '}
        <MathInline tex="\text{CaO}" />)।
      </p>

      <ReactionProductPredictor />

      <SubHeading>(খ) যেকোনো বিক্রিয়া সমতা (Balance) করার ৩টি সিক্রেট শর্টকাট</SubHeading>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 text-xs sm:text-sm">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-1.5">
          <div className="font-bold text-[var(--primary)]">১. CHO রুল (সব দহন বিক্রিয়া)</div>
          <p className="text-[var(--muted)]">
            সবসময় আগে <MathInline tex="\text{C}" />, তারপর <MathInline tex="\text{H}" />, একদম শেষে{' '}
            <MathInline tex="\text{O}" /> মেলাও। মাস্টার সূত্র:{' '}
            <MathInline tex="\text{C}_x\text{H}_y\text{O}_z + \left(x + \frac{y}{4} - \frac{z}{2}\right)\text{O}_2 \to x\text{CO}_2 + \frac{y}{2}\text{H}_2\text{O}" />।
            ভগ্নাংশ এলে পুরো সমীকরণ <MathInline tex="\times 2" />!
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-1.5">
          <div className="font-bold text-[var(--primary)]">২. MINOH রুল (সাধারণ বিক্রিয়া)</div>
          <p className="text-[var(--muted)]">
            ক্রমানুসারে মেলাও: <strong>M</strong> (ধাতু) → <strong>I</strong> (বহুপরমাণুক মূলক যেমন{' '}
            <MathInline tex="\text{SO}_4^{2-}" />) → <strong>N</strong> (অন্য অধাতু) → <strong>O</strong> →{' '}
            <strong>H</strong>। মুক্ত মৌল সবার শেষে মেলাবে।
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 space-y-1.5">
          <div className="font-bold text-[var(--primary)]">৩. ABCD বীজগাণিতিক পদ্ধতি</div>
          <p className="text-[var(--muted)]">
            যেকোনো কঠিন বিক্রিয়ায় সামনে <MathInline tex="a, b, c, d" /> বসিয়ে সবচেয়ে জটিল যৌগটি <MathInline tex="a=1" /> ধরো।
            প্রতি মৌলে <em>(সামনের অক্ষর × পায়ের নিচের সংখ্যা)</em> সমান করে সমাধান করো, শেষে হরের ল.সা.গু দিয়ে গুণ করো!
          </p>
        </div>
      </div>

      <ReactionBalancerSim />

      {/* ==================== SECTION 5: COMBINED & IDEAL PART 1 ==================== */}
      <Heading id="combined-ideal-part1">৫. সমন্বয় ও আদর্শ গ্যাস অনুশীলন — ১ম ভাগ (২১টি সমস্যা)</Heading>

      <div className="space-y-3 my-4">
        <ProblemCard
          num="সমস্যা ২৯"
          title="বিক্রিয়া + STP"
          question={
            <>
              <MathInline tex="\text{CaCO}_3 + 2\text{HCl} \to \text{CaCl}_2 + \text{CO}_2 + \text{H}_2\text{O}" /> বিক্রিয়ায়{' '}
              <MathInline tex="33.7\text{ g CaCO}_3" /> থেকে কত গ্রাম <MathInline tex="\text{CO}_2" /> এবং STP-তে কত লিটার
              উৎপন্ন হবে?
            </>
          }
        >
          <p>
            <MathInline tex="n = \frac{33.7}{100} = 0.337\text{ mol}" />। ভর{' '}
            <MathInline tex="= 0.337 \times 44 = \mathbf{14.828\text{ g}}" />, STP আয়তন{' '}
            <MathInline tex="= 0.337 \times 22.414 = \mathbf{7.55\text{ L}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৩০"
          question={
            <>
              <MathInline tex="100^\circ\text{C}" /> ও <MathInline tex="1.0526\text{ atm}" /> চাপে{' '}
              <MathInline tex="\text{SO}_2" />-এর ঘনত্ব কত?
            </>
          }
        >
          <p>
            <MathInline tex="d = \frac{PM}{RT} = \frac{1.0526 \times 64}{0.082 \times 373} = \mathbf{2.203\text{ g L}^{-1}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৩১"
          question={
            <>
              <MathInline tex="27^\circ\text{C}" /> ও <MathInline tex="1\text{ atm}" /> চাপে <MathInline tex="20\text{ L}" />{' '}
              আয়তনে কত মোল মিথেন আছে?
            </>
          }
        >
          <p>
            <MathInline tex="n = \frac{1 \times 20}{0.082 \times 300} = \mathbf{0.813\text{ mol}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৩২"
          title="দহন বিক্রিয়া + PV=nRT"
          question={
            <>
              <MathInline tex="25^\circ\text{C}" /> ও <MathInline tex="4.5\text{ atm}" /> চাপে রাখা{' '}
              <MathInline tex="15.0\text{ L}" /> প্রোপেন (<MathInline tex="\text{C}_3\text{H}_8" />)-এর সম্পূর্ণ দহনে উৎপন্ন{' '}
              <MathInline tex="\text{CO}_2" />-এর STP আয়তন কত?
            </>
          }
        >
          <p>
            CHO রুলে: <MathInline tex="\text{C}_3\text{H}_8 + 5\text{O}_2 \to 3\text{CO}_2 + 4\text{H}_2\text{O}" /> (প্রতি ১ মোলে ৩ মোল <MathInline tex="\text{CO}_2" />)।
          </p>
          <p>
            <MathInline tex="n_{\text{C}_3\text{H}_8} = \frac{4.5 \times 15}{0.0821 \times 298} = 2.759\text{ mol} \implies n_{\text{CO}_2} = 3 \times 2.759 = 8.277\text{ mol}" />।
            STP আয়তন <MathInline tex="= 8.277 \times 22.414 = \mathbf{185.52\text{ L}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৩৩"
          question={
            <>
              <MathInline tex="30^\circ\text{C}" /> ও <MathInline tex="0.987\text{ atm}" /> চাপে{' '}
              <MathInline tex="1\text{ mL}" /> গ্যাসে কয়টি অণু থাকে?
            </>
          }
        >
          <p>
            <MathInline tex="n = \frac{0.987 \times 10^{-3}}{0.082 \times 303} = 3.9725 \times 10^{-5}\text{ mol} \implies N = n N_A = \mathbf{2.392 \times 10^{19}}" />টি।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৩৪"
          question={
            <>
              <MathInline tex="30^\circ\text{C}" /> ও <MathInline tex="95\text{ kPa}" /> চাপে <MathInline tex="250\text{ mL}" />{' '}
              গ্যাসের ভর <MathInline tex="0.2\text{ g}" />। আণবিক ভর কত?
            </>
          }
        >
          <p>
            <MathInline tex="M = \frac{0.2 \times 0.082 \times 303 \times 101.325}{95 \times 0.25} = \mathbf{21.2\text{ g mol}^{-1}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৩৫"
          question={
            <>
              <MathInline tex="25^\circ\text{C}" /> ও <MathInline tex="0.97\text{ atm}" /> চাপে <MathInline tex="2.50\text{ g}" />{' '}
              গ্যাস <MathInline tex="400\text{ mL}" /> আয়তন দখল করে। আণবিক ভর কত?
            </>
          }
        >
          <p>
            <MathInline tex="M = \frac{2.50 \times 0.082 \times 298}{0.97 \times 0.4} = \mathbf{157.45\text{ g mol}^{-1}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৩৬"
          question={
            <>
              <MathInline tex="20^\circ\text{C}" /> ও <MathInline tex="740\text{ mm(Hg)}" /> চাপে <MathInline tex="0.842\text{ g}" />{' '}
              গ্যাস <MathInline tex="400\text{ mL}" /> আয়তন দখল করে। আণবিক ভর কত?
            </>
          }
        >
          <p>
            <MathInline tex="M = \frac{0.842 \times 0.082 \times 293 \times 760}{740 \times 0.4} = \mathbf{51.942\text{ g mol}^{-1}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৩৭"
          question={
            <>
              <MathInline tex="18^\circ\text{C}" /> ও <MathInline tex="0.8\text{ atm}" /> চাপে গ্যাসের ঘনত্ব{' '}
              <MathInline tex="2.25\text{ g L}^{-1}" />। গ্রাম আণবিক ভর কত?
            </>
          }
        >
          <p>
            <MathInline tex="M = \frac{dRT}{P} = \frac{2.25 \times 0.082 \times 291}{0.8} = \mathbf{67.11\text{ g mol}^{-1}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৩৮"
          title="বিক্রিয়া ও গ্যাস শনাক্তকরণ"
          question={
            <>
              <MathInline tex="\text{Na}_2\text{S}" /> ও <MathInline tex="\text{HCl}" />-এর বিক্রিয়ায় উৎপন্ন দুর্গন্ধযুক্ত গ্যাসের
              STP-তে <MathInline tex="1.0\text{ L}" />-এর ভর <MathInline tex="1.52\text{ g}" />। আণবিক ভর, সংকেত ও নাম লেখো।
            </>
          }
        >
          <p>
            <MathInline tex="M = 1.52 \times 22.414 = \mathbf{34.069\text{ g mol}^{-1}}" />। বিক্রিয়া:{' '}
            <MathInline tex="\text{Na}_2\text{S} + 2\text{HCl} \to 2\text{NaCl} + \text{H}_2\text{S}\uparrow" />। গ্যাসটি{' '}
            <strong>হাইড্রোজেন সালফাইড (<MathInline tex="\text{H}_2\text{S}" />)</strong>।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৩৯"
          question={
            <>
              STP-তে মিথেন স্টোরেজ ট্যাংকের ধারণক্ষমতা <MathInline tex="1.0 \times 10^5\text{ L}" />। এতে কত মোল ও কত গ্রাম{' '}
              <MathInline tex="\text{CH}_4" /> আছে?
            </>
          }
        >
          <p>
            <MathInline tex="n = \frac{1.0 \times 10^5}{22.414} = \mathbf{4461.50\text{ mol}}" /> এবং ভর{' '}
            <MathInline tex="= 4461.497 \times 16 = \mathbf{71383.95\text{ g}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৪০"
          question={
            <>
              <MathInline tex="350\text{ mL}" /> এরোসল ক্যানে <MathInline tex="3.2\text{ g}" /> প্রোপেন (<MathInline tex="\text{C}_3\text{H}_8" />)
              ভর্তি আছে। <MathInline tex="20^\circ\text{C}" />-এ চাপ কত <MathInline tex="\text{atm}" />?
            </>
          }
        >
          <p>
            <MathInline tex="P = \frac{3.2 \times 0.08206 \times 293}{44 \times 0.35} = \mathbf{4.99\text{ atm}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৪১"
          question={
            <>
              <MathInline tex="25^\circ\text{C}" /> ও <MathInline tex="1.51 \times 10^4\text{ kPa}" /> চাপে{' '}
              <MathInline tex="43.8\text{ L}" /> সিলিন্ডারে কত মোল হিলিয়াম আছে?
            </>
          }
        >
          <p>
            <MathInline tex="P = \frac{1.51 \times 10^4}{101.325} = 149.025\text{ atm}" />। সুতরাং{' '}
            <MathInline tex="n = \frac{149.025 \times 43.8}{0.082 \times 298} = \mathbf{267.12\text{ mol}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৪২"
          title="কঠিন বস্তু + সমন্বয় সূত্র"
          question={
            <>
              <MathInline tex="17^\circ\text{C}" />-এ কঠিন বস্তুসহ গ্যাসের আয়তন <MathInline tex="100\text{ mL}" />।{' '}
              <MathInline tex="54^\circ\text{C}" /> ও দ্বিগুণ চাপে আয়তন <MathInline tex="59.3\text{ mL}" /> হলে কঠিন বস্তুর আয়তন কত?
            </>
          }
        >
          <p>
            <MathInline tex="\frac{P(100 - x)}{290} = \frac{2P(59.3 - x)}{327} \implies 253x = 1694 \implies x = \mathbf{6.696\text{ cm}^3}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৪৩"
          question={
            <>
              STP-তে গ্যাসের আয়তন <MathInline tex="910\text{ mL}" /> হলে <MathInline tex="728\text{ mm(Hg)}" /> ও{' '}
              <MathInline tex="27^\circ\text{C}" />-এ আয়তন কত?
            </>
          }
        >
          <p>
            <MathInline tex="V_2 = \frac{760 \times 0.91 \times 300}{273 \times 728} = \mathbf{1.044\text{ L}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৪৪"
          question={
            <>
              <MathInline tex="27^\circ\text{C}" /> ও <MathInline tex="5\text{ atm}" /> চাপে আয়তন <MathInline tex="1\text{ L}" />।{' '}
              <MathInline tex="24^\circ\text{C}" />-এ কত চাপে আয়তন <MathInline tex="1.5\text{ L}" /> হবে?
            </>
          }
        >
          <p>
            <MathInline tex="P_2 = \frac{5 \times 1 \times 297}{300 \times 1.5} = \mathbf{3.3\text{ atm}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৪৫"
          question={
            <>
              <MathInline tex="17^\circ\text{C}" /> ও <MathInline tex="0.987\text{ atm}" /> চাপে আয়তন <MathInline tex="1\text{ L}" />।
              কত ডিগ্রি সেলসিয়াসে ও <MathInline tex="1\text{ atm}" /> চাপে আয়তন <MathInline tex="1.2\text{ L}" /> হবে?
            </>
          }
        >
          <p>
            <MathInline tex="T_2 = \frac{1 \times 1.2 \times 290}{0.987 \times 1} = 352.58\text{ K} \implies t_2 = \mathbf{79.58^\circ\text{C}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৪৬"
          question={
            <>
              <MathInline tex="25^\circ\text{C}" /> থেকে তাপমাত্রা কত বাড়ালে আয়তন তিনগুণ হবে, যদি একই সাথে চাপ{' '}
              <MathInline tex="1\text{ atm}" /> থেকে <MathInline tex="0.5\text{ atm}" /> করা হয়?
            </>
          }
        >
          <p>
            <MathInline tex="T_2 = \frac{0.5 \times 3V \times 298}{1 \times V} = 447\text{ K}" />। সুতরাং বৃদ্ধি{' '}
            <MathInline tex="= 447 - 298 = \mathbf{149^\circ\text{C}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৪৭"
          question={
            <>
              <MathInline tex="25^\circ\text{C}" /> ও <MathInline tex="0.987\text{ atm}" /> চাপে বেলুনের আয়তন{' '}
              <MathInline tex="0.5\text{ L}" />। <MathInline tex="15^\circ\text{C}" /> ও <MathInline tex="0.93\text{ atm}" /> চাপে
              কী পরিবর্তন হবে?
            </>
          }
        >
          <p>
            <MathInline tex="V_2 = \frac{0.987 \times 0.5 \times 288}{298 \times 0.93} = 0.5128\text{ L} \implies \mathbf{0.0128\text{ L বৃদ্ধি পায়}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৪৮"
          title="কঠিন বস্তু + সমন্বয় সূত্র"
          question={
            <>
              <MathInline tex="20^\circ\text{C}" />-এ কঠিন বস্তুসহ আয়তন <MathInline tex="0.12\text{ dm}^3" />।{' '}
              <MathInline tex="47^\circ\text{C}" /> ও দ্বিগুণ চাপে আয়তন <MathInline tex="71.5\text{ cm}^3" /> হলে কঠিন বস্তুর আয়তন কত?
            </>
          }
        >
          <p>
            <MathInline tex="\frac{P(120 - x)}{293} = \frac{2P(71.5 - x)}{320} \implies 266x = 3499 \implies x = \mathbf{13.154\text{ cm}^3}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৪৯"
          title="কঠিন বস্তু + সমন্বয় সূত্র"
          question={
            <>
              <MathInline tex="27^\circ\text{C}" />-এ কঠিন বস্তুসহ আয়তন <MathInline tex="100\text{ mL}" />।{' '}
              <MathInline tex="54^\circ\text{C}" /> ও দ্বিগুণ চাপে আয়তন <MathInline tex="69.3\text{ mL}" /> হলে কঠিন বস্তুর আয়তন কত?
            </>
          }
        >
          <p>
            <MathInline tex="\frac{P(100 - x)}{300} = \frac{2P(69.3 - x)}{327} \implies 273x = 8880 \implies x = \mathbf{32.53\text{ cm}^3}" />।
          </p>
        </ProblemCard>
      </div>

      {/* ==================== SECTION 6: VAPOUR DENSITY & SPECIAL FORMULAS (SIDE NOTE 3) ==================== */}
      <Heading id="vapour-density-special">৬. বাষ্পঘনত্ব (M = 2D), পেষণ-গুণাঙ্ক ও তুলনামূলক সূত্র</Heading>

      <Callout type="analogy" title="দাঁড়িপাল্লার উপমা: সাধারণ ঘনত্ব (d) বনাম বাষ্পঘনত্ব (D)">
        <p>
          <strong>বাষ্পঘনত্ব (<MathInline tex="D" />)</strong> হলো একটি তুলনামূলক সংখ্যা—একই তাপমাত্রা ও চাপে কোনো গ্যাস
          পৃথিবীর সবচেয়ে হালকা গ্যাস <strong>হাইড্রোজেন (<MathInline tex="\text{H}_2" />)-এর চেয়ে ঠিক কত গুণ ভারী</strong>!
        </p>
        <p>
          যেমন দাঁড়িপাল্লার ডান পাশে ১টি <MathInline tex="\text{O}_2" /> বেলুন রাখলে তার ওজন মেলাতে বাম পাশে সমান
          মাপের ঠিক <strong>১৬টি <MathInline tex="\text{H}_2" /> বেলুন</strong> লাগে—তাই অক্সিজেনের{' '}
          <MathInline tex="D = 16" />।
        </p>
      </Callout>

      <p>
        <strong><MathInline tex="M = 2D" /> প্রমাণ:</strong> অ্যাভোগাড্রো সূত্র মতে সমআয়তনে উভয় গ্যাসে সমান সংখ্যক
        (<MathInline tex="N" />) অণু থাকে। তাই সমআয়তনের ভরের অনুপাত = ১টি করে অণুর ভরের অনুপাত = আণবিক ভরের অনুপাত:
      </p>

      <MathBlock tex="D = \frac{\text{গ্যাসের আণবিক ভর }(M)}{\text{H}_2\text{-এর আণবিক ভর }(2)} = \frac{M}{2} \implies \mathbf{M = 2D}" />

      <div className="overflow-x-auto my-4 rounded-xl border border-[var(--card-border)]">
        <table className="note-table">
          <thead>
            <tr>
              <th>বিষয়</th>
              <th>সাধারণ ঘনত্ব (<MathInline tex="d" />)</th>
              <th>বাষ্পঘনত্ব (<MathInline tex="D" />)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>অর্থ</strong></td>
              <td>প্রতি একক আয়তনে গ্যাসের ভর (<MathInline tex="\frac{w}{V}" />)</td>
              <td>সমআয়তন <MathInline tex="\text{H}_2" />-এর তুলনায় কত গুণ ভারী</td>
            </tr>
            <tr>
              <td><strong>একক</strong></td>
              <td><MathInline tex="\text{g L}^{-1}" /> বা <MathInline tex="\text{kg m}^{-3}" /></td>
              <td><strong>এককবিহীন</strong> (বিশুদ্ধ সংখ্যা)</td>
            </tr>
            <tr>
              <td><strong>তাপ-চাপে বদলায়?</strong></td>
              <td>হ্যাঁ (<MathInline tex="d = \frac{PM}{RT}" />)</td>
              <td><strong>না!</strong> একই গ্যাসের জন্য সর্বদা ধ্রুবক (<MathInline tex="D = \frac{M}{2}" />)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <VapourDensityScaleSim />

      <Callout type="info" title="আরও ৩টি সুপার-উপযোগী বিশেষ সূত্র">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>পেষণ-গুণাঙ্ক (<MathInline tex="Z" />) সহ সমীকরণ:</strong> <MathInline tex="PV = ZnRT" />। (চাপ <MathInline tex="\text{kPa}" /> ও <MathInline tex="R = 8.314" /> বসালে আয়তন সরাসরি লিটারে আসে!)</li>
          <li><strong>সমচাপ ও সমআয়তনে দুটি ভিন্ন গ্যাস তুলনা:</strong> <MathInline tex="\frac{w_1 T_1}{M_1} = \frac{w_2 T_2}{M_2}" /> (এতে <MathInline tex="P, V, R" /> লাগে না!)।</li>
          <li><strong>খোলা পাত্রে (<MathInline tex="P, V" /> স্থির) নির্গত মোল:</strong> <MathInline tex="n_1 T_1 = n_2 T_2 \implies \Delta n = n_1 - n_2 = n_1\frac{\Delta T}{T_2}" />।</li>
        </ul>
      </Callout>

      {/* ==================== SECTION 7: COMBINED & IDEAL PART 2 ==================== */}
      <Heading id="combined-ideal-part2">৭. আদর্শ গ্যাস ও তুলনামূলক অনুশীলন — ২য় ভাগ (১৪টি সমস্যা)</Heading>

      <div className="space-y-3 my-4">
        <ProblemCard
          num="সমস্যা ৫০"
          question={
            <>
              <MathInline tex="27^\circ\text{C}" /> ও <MathInline tex="75\text{ cm(Hg)}" /> চাপে{' '}
              <MathInline tex="25\text{ L}" /> আয়তনে কত মোল <MathInline tex="\text{CO}_2" /> আছে?
            </>
          }
        >
          <p>
            <MathInline tex="n = \frac{(75/76) \times 25}{0.082 \times 300} = \mathbf{1.0029\text{ mol}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৫১"
          question={
            <>
              <MathInline tex="27^\circ\text{C}" /> ও <MathInline tex="1.05\text{ atm}" /> চাপে গ্যাসের আয়তন{' '}
              <MathInline tex="3.5\text{ L}" />। STP-তে আয়তন ও মোল সংখ্যা কত?
            </>
          }
        >
          <p>
            STP আয়তন <MathInline tex="V_2 = \frac{1.05 \times 3.5 \times 273}{300 \times 1} = \mathbf{3.3443\text{ L}}" />,
            মোল <MathInline tex="n = \frac{3.3443}{22.414} = \mathbf{0.1492\text{ mol}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৫২"
          question={
            <>
              <MathInline tex="23^\circ\text{C}" /> ও <MathInline tex="7.08\text{ atm}" /> চাপে{' '}
              <MathInline tex="12.0\text{ L}" /> সিলিন্ডারে কত মোল <MathInline tex="\text{H}_2" /> আছে?
            </>
          }
        >
          <p>
            <MathInline tex="n = \frac{7.08 \times 12.0}{0.082 \times 296} = \mathbf{3.5003\text{ mol}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৫৩"
          question={
            <>
              <MathInline tex="100^\circ\text{C}" /> ও <MathInline tex="1.0526\text{ atm}" /> চাপে{' '}
              <MathInline tex="\text{CO}_2" />-এর ঘনত্ব কত?
            </>
          }
        >
          <p>
            <MathInline tex="d = \frac{1.0526 \times 44}{0.082 \times 373} = \mathbf{1.514\text{ g L}^{-1}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৫৪"
          question={
            <>
              <MathInline tex="100^\circ\text{C}" /> ও <MathInline tex="0.987\text{ atm}" /> চাপে{' '}
              <MathInline tex="0.802\text{ g}" /> তরল বাষ্পীভূত করলে <MathInline tex="0.35\text{ L}" /> হয়। আণবিক ভর কত?
            </>
          }
        >
          <p>
            <MathInline tex="M = \frac{0.802 \times 0.082 \times 373}{0.987 \times 0.35} = \mathbf{71.01\text{ g mol}^{-1}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৫৫"
          question={
            <>
              <MathInline tex="25^\circ\text{C}" /> ও <MathInline tex="0.921\text{ atm}" /> চাপে{' '}
              <MathInline tex="20\text{ g CO}_2" />-এর আয়তন কত?
            </>
          }
        >
          <p>
            <MathInline tex="V = \frac{20 \times 0.082 \times 298}{0.921 \times 44} = \mathbf{12.06\text{ L}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৫৬"
          title="বাষ্পঘনত্ব M = 2D"
          question={
            <>
              একটি গ্যাসের বাষ্পঘনত্ব <MathInline tex="15" />। <MathInline tex="25^\circ\text{C}" /> ও{' '}
              <MathInline tex="101.3\text{ kPa}" /> চাপে <MathInline tex="5.6\text{ g}" /> গ্যাসের আয়তন কত?
            </>
          }
        >
          <p>
            <MathInline tex="M = 2 \times 15 = 30\text{ g mol}^{-1}" />, <MathInline tex="P \approx 1\text{ atm}" />।
            সুতরাং <MathInline tex="V = \frac{5.6 \times 0.082 \times 298}{1 \times 30} = \mathbf{4.56\text{ L}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৫৭"
          question={
            <>
              <MathInline tex="27^\circ\text{C}" />-এ <MathInline tex="18\text{ g O}_2" /> গ্যাস{' '}
              <MathInline tex="4\text{ L}" /> স্থান দখল করলে চাপ কত?
            </>
          }
        >
          <p>
            <MathInline tex="P = \frac{18 \times 0.082 \times 300}{32 \times 4} = \mathbf{3.459\text{ atm}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৫৮"
          question={
            <>
              STP-তে <MathInline tex="3 \times 10^{-3}\text{ m}^3" /> গ্যাসের ভর <MathInline tex="4.5 \times 10^{-3}\text{ kg}" />।{' '}
              <MathInline tex="27^\circ\text{C}" /> ও <MathInline tex="101.99\text{ kPa}" /> চাপে{' '}
              <MathInline tex="4.0 \times 10^{-4}\text{ m}^3" /> গ্যাসের ভর কত?
            </>
          }
        >
          <p>
            STP আয়তন <MathInline tex="V_0 = \frac{101.99 \times 4.0\times 10^{-4} \times 273}{300 \times 101.325} = 3.664 \times 10^{-4}\text{ m}^3" />।
            সুতরাং ভর <MathInline tex="w = \frac{4.5\times 10^{-3}}{3\times 10^{-3}} \times 3.664\times 10^{-4} = \mathbf{5.496 \times 10^{-4}\text{ kg}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৫৯"
          title="এক নিঃশ্বাসে গ্যাসাণু"
          question={
            <>
              একজন লোক এক নিঃশ্বাসে <MathInline tex="27^\circ\text{C}" /> ও <MathInline tex="750\text{ mm(Hg)}" /> চাপে{' '}
              <MathInline tex="200\text{ mL}" /> বায়ু গ্রহণ করে। সে একবারে কতটি গ্যাসাণু গ্রহণ করে?
            </>
          }
        >
          <p>
            <MathInline tex="n = \frac{(750/760) \times 0.2}{0.082 \times 300} = 8.023 \times 10^{-3}\text{ mol} \implies N = n N_A = \mathbf{4.832 \times 10^{21}}" />টি।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৬০"
          title="পেষণ-গুণাঙ্ক Z"
          question={
            <>
              <MathInline tex="1\text{ mol CO}_2" /> গ্যাসের পেষণ-গুণাঙ্ক <MathInline tex="Z = 0.058" /> ধরা হলে{' '}
              <MathInline tex="27^\circ\text{C}" /> ও <MathInline tex="100\text{ kPa}" /> চাপে আয়তন কত?
            </>
          }
        >
          <p>
            <MathInline tex="V = \frac{ZnRT}{P} = \frac{0.058 \times 1 \times 8.314 \times 300}{100} = \mathbf{1.446\text{ L}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৬১"
          title="সমচাপ-সমআয়তনে তুলনা"
          question={
            <>
              <MathInline tex="1.4628\text{ g}" /> অজ্ঞাত গ্যাস <MathInline tex="37^\circ\text{C}" />-এ যে আয়তন দখল করে,
              একই চাপে ও <MathInline tex="17^\circ\text{C}" />-এ <MathInline tex="0.1839\text{ g H}_2" /> একই আয়তন দখল
              করে। গ্যাসটির আণবিক ভর ও পরিচয় নির্ণয় করো।
            </>
          }
        >
          <MathBlock tex="M_1 = \frac{w_1 T_1 M_2}{w_2 T_2} = \frac{1.4628 \times 310 \times 2.016}{0.1839 \times 290} = \mathbf{17.14\text{ g mol}^{-1}} \implies \text{অ্যামোনিয়া }(\text{NH}_3)" />
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৬২"
          title="খোলা পাত্রে নির্গত মোল"
          question={
            <>
              <MathInline tex="27^\circ\text{C}" />-এ পাত্রে <MathInline tex="18.5\text{ g CO}_2" /> আছে।{' '}
              <MathInline tex="37^\circ\text{C}" />-এ উত্তপ্ত করায় চাপ স্থির থেকে কত মোল গ্যাস বের হয়ে গেল?
            </>
          }
        >
          <p>
            <MathInline tex="n_1 = \frac{18.5}{44} = 0.42045\text{ mol}" />। নির্গত মোল{' '}
            <MathInline tex="\Delta n = n_1 \times \frac{\Delta T}{T_2} = 0.42045 \times \frac{10}{310} = \mathbf{1.36 \times 10^{-2}\text{ mol}}" />।
          </p>
        </ProblemCard>

        <ProblemCard
          num="সমস্যা ৬৩"
          title="সমচাপ-সমআয়তনে তুলনা"
          question={
            <>
              <MathInline tex="20^\circ\text{C}" /> ও নির্দিষ্ট চাপে <MathInline tex="0.17105\text{ g H}_2" /> যত আয়তন
              দখল করে, একই চাপে ও <MathInline tex="25^\circ\text{C}" />-এ <MathInline tex="3.7\text{ g}" /> অপর একটি গ্যাস
              সমআয়তন দখল করে। গ্যাসটির আণবিক ভর ও পরিচয় নির্ণয় করো।
            </>
          }
        >
          <MathBlock tex="M_2 = \frac{3.7 \times 298 \times 2.016}{0.17105 \times 293} = \mathbf{44.35\text{ g mol}^{-1}} \implies \text{কার্বন ডাই-অক্সাইড }(\text{CO}_2)" />
        </ProblemCard>
      </div>

      {/* ==================== SECTION 8: QUIZ ==================== */}
      <Heading id="quiz">৮. অনুশীলন কুইজ</Heading>
      <QuizSection questions={LECTURE_03_QUIZ} title="লেকচার ৩ — গাণিতিক ও কনসেপচুয়াল কুইজ (২৪টি প্রশ্ন)" />
    </article>
  );
}
