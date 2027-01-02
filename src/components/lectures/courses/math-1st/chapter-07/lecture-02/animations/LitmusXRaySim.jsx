"use client";

import React, { useState } from 'react';
import { RotateCcw, CheckCircle2 } from 'lucide-react';

const TREE = {
  start: {
    q: 'ধাপ ১ (মূল গেট): প্রশ্নটি দেখতে কোন ধরনের?',
    hint: 'প্রশ্নের শুরুতে কী লেখা আছে তা দেখে যেকোনো একটি বাছো:',
    opts: [
      { label: 'ক) "মান নির্ণয় করো" (কোনো "যদি" শর্ত বা ডানপক্ষ নেই)', next: 'gate1' },
      { label: 'খ) সরাসরি প্রমাণ: বামপক্ষ = ডানপক্ষ (কোনো "যদি ... হয়" শর্ত নেই)', next: 'gate2' },
      { label: 'গ) শর্তসাপেক্ষ প্রমাণ: "যদি ... হয়, তবে প্রমাণ করো / দেখাও যে ..."', next: 'gate3' },
    ],
  },
  gate1: {
    q: 'গেট ১ লিটমাস টেস্ট: প্রশ্নে কয়টি কোণ বা পদ আছে?',
    hint: 'তিনটির যেকোনো একটি স্পষ্টভাবে মিলে যাবে:',
    opts: [
      { label: '১) একটিই অচেনা কোণ (15°, 75°, 105°, 195°, 375° — ১৫°-এর বিজোড় গুণিতক)', result: 'P1A' },
      { label: '২) দুটি কোণ A ও B-এর ভগ্নাংশ মান দেওয়া (cos A = 4/5, sin B = 5/13)', result: 'P1B' },
      { label: '৩) লম্বা গুণ-যোগ (□·□ ± □·□) বা ডিগ্রি-মিনিট (78°19′, 11°41′) বা (tan − cot)/(1 + tan·cot)', result: 'P2' },
    ],
  },
  gate2: {
    q: 'গেট ২ লিটমাস টেস্ট (ক্রমানুসারে প্রথম যেটা মেলে):',
    hint: 'সরাসরি প্রমাণে ঠিক এই ৬টি সিগন্যালের একটিই থাকবে:',
    opts: [
      { label: '১) বামপক্ষে □·□ ± □·□ এবং কোণগুলোর অন্তর/যোগফল 90°, 180° বা 360°', result: 'P2' },
      { label: '২) পুরো প্রশ্নে শুধুই tan, আর (বড় কোণ = ছোট₁ + ছোট₂) অথবা (কোণ₁ + কোণ₂ = 45°)', result: 'P6' },
      { label: '৩) ভগ্নাংশে (cos θ ± sin θ)/(cos θ ∓ sin θ) বা ৯০°-পরিপূরক দুটি sin / দুটি cos', result: 'P7' },
      { label: '৪) ভগ্নাংশের লবে sin(B−C) আর হরে ঠিক ওই কোণগুলোর গুণফল cos B cos C', result: 'P4' },
      { label: '৫) বামপক্ষে tan/cot-এর যোগ-বিয়োগ, অথচ ডানপক্ষে sin 2A বা (sin²A − sin²B)', result: 'P5' },
      { label: '৬) পরিচিত ধ্রুবক কোণের জোড়া (120° ± A) বা (45° ± A) প্রতিসমভাবে আছে', result: 'P3' },
    ],
  },
  gate3: {
    q: 'গেট ৩ লিটমাস টেস্ট ("যদি ... হয়" শর্তসাপেক্ষ প্রমাণ):',
    hint: 'শর্ত ও প্রমাণের চেহারা মিলিয়ে একটি বেছে নাও — ০% কনফিউশন:',
    opts: [
      { label: '১) শর্তে cos α cos β − sin α sin β = 1 অথবা বামপক্ষে (tan A + tan B)/(1 − tan A tan B)', result: 'P2' },
      { label: '২) প্রমাণে (k−1)/(k+1) বা (x−y)/(x+y) (লবে বিয়োগ, হরে যোগ) দেখা যাচ্ছে', result: 'P10' },
      { label: '৩) ভগ্নাংশে sin(α+γ) একপাশে আর sin α বা sin α sin γ অন্যপাশে (উত্তরে cot যোগ-বিয়োগ)', result: 'P4' },
      { label: '৪) শর্তে tan/cot দেওয়া, আর উত্তরে সরাসরি tan(α±β) বা cot(α±β) চেয়েছে', result: 'P8' },
      { label: '৫) শর্তে a sin/cos(যৌগিক) = b sin/cos(যৌগিক) → উত্তরে একক tan/cot', result: 'P9A' },
      { label: '৬) ঠিক উল্টো! শর্তে একক tan θ বা cot θ = (a... ± b...)/(a... ± b...) → উত্তরে যৌগিক sin(θ±x)', result: 'P9B' },
      { label: '৭) A + B + C = π এবং cos A = cos B cos C দেওয়া আছে', result: 'P5' },
      { label: '৮) বিশেষ ৩ রত্ন: উত্তরে √(a²+b²), অথবা ২ সমীকরণে cos A ও sin A, অথবা Σcos(β−γ) = −3/2', result: 'P11' },
    ],
  },
};

const RESULTS = {
  P1A: {
    badge: 'প্যাটার্ন ১(ক) · একক অচেনা কোণ ভাঙা',
    nums: 'সমস্যা ১–৭',
    test: 'কোণটি ১৫°-এর বিজোড় গুণিতক (15°, 75°, 105°, 195°, 375°)।',
    steps: '১) ১৮০°/৩৬০° ছাটাই করো → ২) 45° ± 30° বা 60° + 45° ভেঙে সূত্র বসাও → ৩) হরে রুট থাকলে অনুবন্ধী দিয়ে করণী নিরসন করো।',
    trap: 'cos(A − B)-এর মাঝে ভুলে (−) লেখা, বা cot(A − B)-এর হরে (cot B − cot A) উল্টে ফেলা।',
  },
  P1B: {
    badge: 'প্যাটার্ন ১(খ) · জোড়া সমকোণী ত্রিভুজ',
    nums: 'সমস্যা ৮–৯',
    test: 'দুটি সূক্ষ্মকোণ A ও B-এর দুটি ভগ্নাংশ অনুপাত দিয়ে যৌগিক কোণের মান চেয়েছে।',
    steps: '১) A ও B-এর জন্য দুটি আলাদা ত্রিভুজ থেকে বাকি মান বের করো → ২) সরাসরি sin/cos/tan(A ± B) সূত্রে বসাও।',
    trap: 'cot(A − B) বের করতে 1/tan(A − B) ব্যবহার করলে চিহ্ন ভুলের শূন্য ঝুঁকি।',
  },
  P2: {
    badge: 'প্যাটার্ন ২ · উল্টো-সূত্র সংকোচন ও মুখোশ খোলা',
    nums: 'সমস্যা ১০–১৯',
    test: '□·□ ± □·□ বা (tan A ± tan B)/(1 ∓ tan A tan B) কাঠামো, এবং কোণগুলোর যোগ/অন্তর 90° (89°60′), 180° (179°60′) বা 360° (অথবা শর্তে cos α cos β − sin α sin β = 1)।',
    steps: '১) কখনো বিস্তার নয়! → ২) 90°/180°/360° দিয়ে মুখোশ খোলো → ৩) বড় রাশি গুটিয়ে একক কোণ (যেমন α = −β বা tan α) বানাও।',
    trap: 'মিনিট যোগ-বিয়োগে 60′ = 1° ভুলে 100 ধরা, অথবা সূত্রের ডানপক্ষ না চিনে অযথা বিস্তার করা।',
  },
  P3: {
    badge: 'প্যাটার্ন ৩ · প্রতিসম সরাসরি বিস্তার',
    nums: 'সমস্যা ২০–২২',
    test: 'পরিচিত ধ্রুবক কোণের (120°, 45°, π/4) সাথে (+A) ও (−A) প্রতিসমভাবে আছে।',
    steps: '১) দ্বিধা ছাড়াই প্রতিটি যৌগিক কোণ বিস্তার করো → ২) বিপরীত চিহ্নের পদগুলো কাটাকাটি হবে → ৩) cos 120° = −1/2 বা cos 45° = 1/√2 বসাও।',
    trap: 'হরের বিয়োগে বন্ধনীর বাইরের মাইনাস ভেতরের সব পদের চিহ্ন না বদলানো।',
  },
  P4: {
    badge: 'প্যাটার্ন ৪ · লব বিস্তার → হর দিয়ে আলাদা ভাগ',
    nums: 'সমস্যা ২৩–২৫',
    test: 'ভগ্নাংশের একপাশে sin(X ± Y) আর অন্যপাশে ঠিক সেই কোণগুলোর একক গুণফল (cos X cos Y, sin X sin Y বা sin X)।',
    steps: '১) sin(X ± Y) নিচে থাকলে আগে ব্যস্তকরণ করে ওপরে তোলো (সমস্যা ২৫) → ২) লব বিস্তার করে হর দিয়ে আলাদা আলাদা ভাগ করো → ৩) সাথে সাথে tan/cot চলে আসবে!',
    trap: 'আলাদা ভাগ না করে ল.সা.গু করতে গেলে অঙ্ক জটিল হয়ে আটকে যায়।',
  },
  P5: {
    badge: 'প্যাটার্ন ৫ · tan/cot → sin/cos রূপান্তর + ল.সা.গু',
    nums: 'সমস্যা ২৬–২৯',
    test: 'একপক্ষে tan/cot-এর যোগ-বিয়োগ, অথচ অন্যপক্ষে sin 2A, sin²A − sin²B, বা cos A = cos B cos C।',
    steps: '১) সব tan/cot-কে sin/cos বা cos/sin ভেঙে ল.সা.গু করো → ২) লবে উল্টো sin(X±Y) ও হরে বর্গ-অনুসিদ্ধান্ত বসাও (সমস্যা ২৯-এ A+B+C=π)।',
    trap: 'হরে sin(A+B)sin(A−B) = sin²A − sin²B এবং cos(A+B)cos(A−B) = cos²B − sin²A গুলিয়ে ফেলা।',
  },
  P6: {
    badge: 'প্যাটার্ন ৬ · ম্যাজিক tan আর-গুণন (A+B=C এবং A+B=45°)',
    nums: 'সমস্যা ৩০–৩৬',
    test: 'পুরো প্রশ্নে শুধুই tan, এবং (বড় কোণ = ছোট₁ + ছোট₂) অথবা (কোণ₁ + কোণ₂ = 45°)।',
    steps: '১) কখনো LHS দিয়ে শুরু নয়! → ২) "বড় কোণ = A + B" বা "A + B = 45°" লিখে উভয় পক্ষে tan নাও → ৩) আর-গুণন করো → ৪) ৯০° জোড়া (= 1) বসাও।',
    trap: 'বামপক্ষ থেকে শুরু করতে যাওয়া, অথবা ৯০° পরিপূরক জোড়ার গুণফল = 1 না দেখা।',
  },
  P7: {
    badge: 'প্যাটার্ন ৭ · ৪৫° হ্যাক — (cos θ ± sin θ)/(cos θ ∓ sin θ)',
    nums: 'সমস্যা ৩৭–৪১',
    test: 'লব ও হরে একই পদ কিন্তু বিপরীত চিহ্ন (+/−), এবং কোণ দুটি সমান বা যোগফল ৯০°।',
    steps: '১) দুটিই sin বা cos হলে বড়টিকে 90°−θ বদলে cos θ ± sin θ বানাও → ২) cos θ সামনে এনে লব ও হরকে cos θ দিয়ে ভাগ করো → ৩) tan(45° ± θ) বসাও।',
    trap: 'হরে (sin θ − cos θ) এলে বাইরে (−) কমন না নেওয়া (সমস্যা ৪০)।',
  },
  P8: {
    badge: 'প্যাটার্ন ৮ · tan/cot উল্টো-জোড়া ও সরাসরি tan(α ± β)',
    nums: 'সমস্যা ৪২–৪৪',
    test: 'শর্তে tan/cot দেওয়া, এবং প্রমাণে সরাসরি tan(α ± β) বা cot(α ± β) বের করতে বলেছে।',
    steps: '১) একই জোড়ার cot ও tan থাকলে cot = 1/tan ল.সা.গু করে tan α tan β বের করো → ২) সরাসরি tan(α ± β) বা cot(α ± β) সূত্রে মান বসাও।',
    trap: 'সমস্যা ৪৪-এ ল.সা.গু করার পর sin²α + cos²α = 1 কমন না নেওয়া।',
  },
  P9A: {
    badge: 'প্যাটার্ন ৯(ক) · সহগ a, b — ফরওয়ার্ড বিস্তার ও ভাগ',
    nums: 'সমস্যা ৪৫–৪৭',
    test: 'শর্তে যৌগিক কোণ [a sin/cos(যৌগিক) = b sin/cos(যৌগিক)], কিন্তু উত্তরে একক tan x বা cot θ।',
    steps: '১) উভয় পক্ষের যৌগিক কোণ বিস্তার করো → ২) কাঙ্ক্ষিত চলক (sin x ও cos x) দুই পাশে আলাদা করে কমন নাও → ৩) ভাগ করে tan x বা cot θ বের করো।',
    trap: 'দুই পাশে চলক আলাদা করার সময় a ও b-এর চিহ্ন অদল-বদল করে ফেলা।',
  },
  P9B: {
    badge: 'প্যাটার্ন ৯(খ) · সহগ a, b — রিভার্স আর-গুণন ও কমন',
    nums: 'সমস্যা ৪৮–৪৯',
    test: '৯(ক)-এর ঠিক দর্পণ উল্টো! শর্তে একক tan θ বা cot θ = (a... ± b...)/(a... ± b...), আর উত্তরে যৌগিক sin(θ ± x)।',
    steps: '১) tan θ = sin θ/cos θ (বা cot θ) লিখে আর-গুণন করো → ২) a-এর পদ একসাথে ও b-এর পদ একসাথে কমন নাও → ৩) ভেতরে নিজেই উল্টো sin(θ ± x)!',
    trap: 'ডানপক্ষের ভগ্নাংশে অযথা সূত্র খুঁজতে যাওয়া—আর-গুণন করলেই ২ লাইনে উত্তর।',
  },
  P10: {
    badge: 'প্যাটার্ন ১০ · অনুপাত ও বিয়োজন-যোজন',
    nums: 'সমস্যা ৫০–৫১',
    test: 'প্রমাণে (k − 1)/(k + 1) বা (x − y)/(x + y) দেখা যাচ্ছে এবং শর্তে θ + φ = α ও tan θ : tan φ = k : 1।',
    steps: '১) tan θ / tan φ = k / 1 কে sin, cos ভেঙে (sin θ cos φ)/(cos θ sin φ) = k/1 বানাও → ২) বিয়োজন-যোজন করো → ৩) sin(θ + φ)-এ α বসাও।',
    trap: 'লবে বিয়োগ ও হরে যোগ ঠিক না রাখলে (k−1)/(k+1) উল্টে যায়।',
  },
  P11: {
    badge: 'প্যাটার্ন ১১ · ৩টি বিশেষ বীজগাণিতিক রত্ন',
    nums: 'সমস্যা ৫২–৫৪',
    test: '৩টি ইউনিক সিগনেচার: (ক) উত্তরে √(a²+b²) [৫২], (খ) ২ সমীকরণে cos A ও sin A [৫৩], (গ) Σcos(β−γ) = −3/2 [৫৪]।',
    steps: '৫২: √(a²+b²) কমন → ৫৩: (i)²+(ii)² করে A গায়েব → ৫৪: ২ গুণ করে (Σcos)² + (Σsin)² = 0 বানাও।',
    trap: '৫৩-এ sin B − sin³B = sin B cos²B না লিখে বর্গ করলে হিসাব অনেক বড় হয়ে যায়।',
  },
};

const REAL_SAMPLES = [
  { id: 'সমস্যা ২৩', expr: 'sin(B−C)/(cosB cosC) + sin(C−A)/(cosC cosA) + sin(A−B)/(cosA cosB) = 0', pat: 'P4', why: 'লবে যৌগিক sin(B−C), হরে ঠিক ওই দুটি কোণের গুণফল cosB cosC → আলাদা ভাগ করলেই tan B − tan C হয়ে টেলিস্কোপিং!' },
  { id: 'সমস্যা ২৫', expr: 'tan β = (2 sin α sin γ) / sin(α + γ) ⇒ cot γ + cot α = 2 cot β', pat: 'P4', why: 'উল্টে দিলেই 2 cot β = sin(α+γ)/(sin α sin γ) — হুবহু সমস্যা ২৩-এর জমজ (লবে যৌগিক, হরে একক গুণফল → আলাদা ভাগ)!' },
  { id: 'সমস্যা ৩০', expr: 'tan 70° = tan 20° + 2 tan 50°', pat: 'P6', why: 'শুধু tan আছে এবং 70° = 50° + 20° (সাথে 70°+20°=90° ⇒ tan 70° tan 20° = 1) → বামপক্ষ নয়, সরাসরি 70° = 50° + 20° ধরে tan!' },
  { id: 'সমস্যা ৪০', expr: '(cos 75° + cos 15°)/(cos 75° − cos 15°) = −√3', pat: 'P7', why: 'লব-হরে বিপরীত চিহ্ন (+/−) ও 75° + 15° = 90° → cos 75° = sin 15° বসিয়ে হর থেকে (−) কমন নিলেই ৪৫° হ্যাক!' },
  { id: 'সমস্যা ১৭', expr: 'cos α cos β − sin α sin β = 1 ⇒ 1 + cot α tan β = 0', pat: 'P2', why: 'শর্তটিই সরাসরি cos(α + β) = 1 সূত্রের ডানপক্ষ! গুটিয়ে α = −β বসালেই ২ লাইনে ০!' },
  { id: 'সমস্যা ১৯', expr: 'sin α = (m²−n²)/(m²+n²) ⇒ [tan(α−β)+tan β]/[1−tan(α−β)tan β] = (m²−n²)/(2mn)', pat: 'P2', why: 'বামপক্ষটি সরাসরি tan{(α−β)+β} = tan α! বিস্তার না করে গুটিয়ে পিথাগোরাস!' },
  { id: 'সমস্যা ৪৫', expr: 'a cos(x + α) = b cos(x − α) ⇒ (a + b) tan x = (a − b) cot α', pat: 'P9A', why: 'শর্তে যৌগিক কোণ, উত্তরে একক tan x ও cot α → বিস্তার করে x ও α আলাদা করে ভাগ!' },
  { id: 'সমস্যা ৪৮', expr: 'tan θ = (a sin x + b sin y)/(a cos x + b cos y) ⇒ a sin(θ−x) + b sin(θ−y) = 0', pat: 'P9B', why: 'সমস্যা ৪৫-এর ঠিক উল্টো! শর্তে একক tan θ, উত্তরে যৌগিক sin(θ−x) → sin/cos লিখে আর-গুণন করে a, b কমন!' },
  { id: 'সমস্যা ৫০', expr: 'θ + φ = α, tan θ = k tan φ ⇒ sin(θ − φ) = [(k−1)/(k+1)] sin α', pat: 'P10', why: 'উত্তরে (k−1)/(k+1) দেখামাত্রই ১০০% ওভারশিওর: sin/cos ভেঙে বিয়োজন-যোজন!' },
  { id: 'সমস্যা ৫৩', expr: '√2 cos A = cos B + cos³B, √2 sin A = sin B − sin³B ⇒ cosec(A−B) = ±3', pat: 'P11', why: 'দুই সমীকরণের বামে cos A ও sin A → (i)² + (ii)² করলেই cos²A + sin²A = 1 হয়ে A গায়েব!' },
];

export default function LitmusXRaySim() {
  const [mode, setMode] = useState('tree');
  const [history, setHistory] = useState(['start']);
  const [activeResult, setActiveResult] = useState(null);
  const [sampleIdx, setSampleIdx] = useState(0);

  const node = TREE[history[history.length - 1]];
  const res = activeResult ? RESULTS[activeResult] : null;
  const sample = REAL_SAMPLES[sampleIdx];
  const sampleRes = RESULTS[sample.pat];

  const pickOpt = (opt) => {
    if (opt.next) {
      setHistory((prev) => [...prev, opt.next]);
      setActiveResult(null);
    } else if (opt.result) {
      setActiveResult(opt.result);
    }
  };

  const jumpHistory = (idx) => {
    setHistory((prev) => prev.slice(0, idx + 1));
    setActiveResult(null);
  };

  const resetTree = () => {
    setHistory(['start']);
    setActiveResult(null);
  };

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="text-sm font-bold text-[var(--fg)]">
          ওভারশিওর লিটমাস টেস্ট ও প্যাটার্ন এক্স-রে ল্যাব
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setMode('tree')}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg font-semibold border cursor-pointer transition-colors ${
              mode === 'tree'
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            ১. ৩-গেট ডিসিশন ট্রি
          </button>
          <button
            type="button"
            onClick={() => setMode('lab')}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg font-semibold border cursor-pointer transition-colors ${
              mode === 'lab'
                ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
            }`}
          >
            ২. আসল অঙ্কে লিটমাস চেক
          </button>
        </div>
      </div>

      {mode === 'tree' ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted)]">
            {history.map((id, i) => {
              const name =
                id === 'start'
                  ? 'শুরু'
                  : id === 'gate1'
                  ? 'গেট ১ (মান নির্ণয়)'
                  : id === 'gate2'
                  ? 'গেট ২ (সরাসরি প্রমাণ)'
                  : 'গেট ৩ (শর্তসাপেক্ষ)';
              return (
                <React.Fragment key={id}>
                  {i > 0 && <span className="opacity-50">→</span>}
                  <button
                    type="button"
                    onClick={() => jumpHistory(i)}
                    className="underline hover:text-[var(--fg)] cursor-pointer"
                  >
                    {name}
                  </button>
                </React.Fragment>
              );
            })}
            {res && (
              <>
                <span className="opacity-50">→</span>
                <span className="font-bold text-[var(--success)]">{res.badge}</span>
              </>
            )}
          </div>

          {res ? (
            <div className="rounded-xl border border-[var(--success)]/40 bg-[var(--card)] p-4 space-y-2.5 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
                <span className="inline-flex items-center gap-1.5 font-bold text-[var(--success)]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ১০০% নিশ্চিত · {res.badge}
                </span>
                <span className="font-mono text-xs text-[var(--muted)]">{res.nums}</span>
              </div>
              <div>
                <strong className="text-[var(--primary)]">লিটমাস টেস্ট: </strong>
                <span className="text-[var(--fg)]">{res.test}</span>
              </div>
              <div>
                <strong className="text-[var(--success)]">কোনটার পরে কী করবে: </strong>
                <span className="text-[var(--fg)]">{res.steps}</span>
              </div>
              <div>
                <strong className="text-[var(--warning)]">কমন ভুল (Trap): </strong>
                <span className="text-[var(--muted)]">{res.trap}</span>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div>
                <div className="font-bold text-sm text-[var(--fg)]">{node.q}</div>
                <div className="text-xs text-[var(--muted)] mt-0.5">{node.hint}</div>
              </div>
              <div className="space-y-1.5">
                {node.opts.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => pickOpt(opt)}
                    className="w-full min-h-[42px] text-left px-3.5 py-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)] hover:border-[var(--primary)] text-xs sm:text-sm text-[var(--fg)] transition-colors cursor-pointer"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={resetTree}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-xs font-medium text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              নতুন প্রশ্ন টেস্ট করো
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-xs text-[var(--muted)]">
            যেকোনো একটি অঙ্ক বাছো — দেখো ঠিক কোন <strong>লিটমাস টেস্ট</strong> পাস করে ১০০% নিশ্চিত করে এটি কোন প্যাটার্ন:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {REAL_SAMPLES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSampleIdx(idx)}
                className={`min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                  idx === sampleIdx
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
                    : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)]'
                }`}
              >
                {s.id}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 space-y-2.5 text-xs sm:text-sm">
            <div className="pb-2 border-b border-[var(--card-border)] space-y-1">
              <div className="text-xs font-semibold text-[var(--muted)]">{sample.id}:</div>
              <div className="font-mono font-bold text-[var(--fg)] break-words">{sample.expr}</div>
            </div>
            <div className="pl-3 border-l-2 border-[var(--success)] space-y-1">
              <div className="font-bold text-[var(--success)]">✓ পাস করা লিটমাস টেস্ট → {sampleRes.badge}</div>
              <div className="text-[var(--fg)]">{sample.why}</div>
            </div>
            <div>
              <strong className="text-[var(--primary)]">কার্যপদ্ধতি: </strong>
              <span className="text-[var(--fg)]">{sampleRes.steps}</span>
            </div>
            <div>
              <strong className="text-[var(--warning)]">সতর্কতা (Trap): </strong>
              <span className="text-[var(--muted)]">{sampleRes.trap}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
