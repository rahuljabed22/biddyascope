"use client";

import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';

const QUESTIONS = [
  {
    q: '১. 3p পূর্ণ হওয়ার পর পটাশিয়াম (Z = 19)-এর ১৯তম ইলেকট্রন 3d-তে না গিয়ে 4s-এ কেন ঢোকে?',
    options: [
      'কারণ 4s-এ ১০টি ইলেকট্রন ধরতে পারে',
      'কারণ (n+l) নিয়মে 4s-এর শক্তি কম (4 < 5) এবং গোলকাকার হওয়ায় এর অনুপ্রবেশ বেশি',
      'কারণ ৩য় কক্ষে কোনো d-উপকক্ষ নেই',
      'কারণ 4s-এর প্রধান কোয়ান্টাম সংখ্যা 3d-এর চেয়ে ছোট',
    ],
    answer: 1,
    explain:
      '4s-এর (n+l) = 4+0 = 4, আর 3d-এর (n+l) = 3+2 = 5। তাছাড়া গোলকাকার 4s নিউক্লিয়াসের খুব কাছে অনুপ্রবেশ করে বলে এর শক্তি 3d-এর চেয়ে কম।',
  },
  {
    q: '২. নিচের কোন দুটি মৌল d-ব্লক হওয়া সত্ত্বেও অবস্থান্তর (Transition) মৌল নয়?',
    options: [
      'Fe এবং Cu',
      'Cr এবং Mn',
      'Sc এবং Zn',
      'Co এবং Ni',
    ],
    answer: 2,
    explain:
      'অবস্থান্তর হতে হলে স্থিতিশীল আয়নে (n-1)d¹⁻⁹ ns⁰ থাকতে হয়। কিন্তু Sc³⁺-এ 3d⁰ (একদম ফাঁকা) এবং Zn²⁺-এ 3d¹⁰ (পুরোপুরি ভরা)—তাই Sc ও Zn অবস্থান্তর নয়।',
  },
  {
    q: '৩. হিলিয়াম (He, Z = 2) মৌলটির ব্লক এবং আধুনিক পর্যায় সারণিতে গ্রুপ কোনটি?',
    options: [
      'p-ব্লক, গ্রুপ ১৮',
      's-ব্লক, গ্রুপ ২',
      's-ব্লক, গ্রুপ ১৮',
      'p-ব্লক, গ্রুপ ২',
    ],
    answer: 2,
    explain:
      'He-এর বিন্যাস 1s²—শেষ ইলেকট্রন s-এ ঢোকায় সে s-ব্লক মৌল। কিন্তু প্রথম কক্ষ পূর্ণ হয়ে নিষ্ক্রিয় হওয়ায় একে গ্রুপ ১৮-তে রাখা হয়েছে।',
  },
  {
    q: '৪. পর্যায় সারণিতে টেলুরিয়াম (Te, ভর ১২৭.৬) কেন আয়োডিন (I, ভর ১২৬.৯)-এর আগে বসে?',
    options: [
      'Te-এর নিউট্রন সংখ্যা কম',
      'Te-এর পারমাণবিক সংখ্যা (প্রোটন সংখ্যা, Z = 52) I-এর (Z = 53) চেয়ে ১টি কম',
      'Te-এর বাইরের কক্ষে ইলেকট্রন বেশি',
      'Te একটি নিষ্ক্রিয় গ্যাস',
    ],
    answer: 1,
    explain:
      'মোসলের X-ray পরীক্ষার পর প্রমাণিত হয়েছে যে আধুনিক পর্যায় সারণির ভিত্তি ভর নয়, প্রোটন সংখ্যা (Z)। Te (52)-এর Z কম হওয়ায় সে আগে বসে।',
  },
  {
    q: '৫. ল্যান্থানাইড সিরিজের ১৪টি মৌল (Ce থেকে Lu) প্রায় একই ধর্ম ও +3 যোজ্যতা দেখায় কেন?',
    options: [
      'কারণ নতুন ইলেকট্রন বাইরের ৬ষ্ঠ কক্ষে ঢোকে',
      'কারণ নতুন ইলেকট্রন ভেতরের 4f উপকক্ষে ঢোকে, ফলে বাইরের 6s² কক্ষ অপরিবর্তিত থাকে',
      'কারণ এরা সবাই নিষ্ক্রিয় গ্যাস',
      'কারণ এদের পারমাণবিক ভর সমান',
    ],
    answer: 1,
    explain:
      'নতুন ইলেকট্রনগুলো ভেতরের n=4 কক্ষের 4f উপকক্ষে জমা হয়, আর বাইরের যোজ্যতা কক্ষ একই থাকায় সব ল্যান্থানাইডের রাসায়নিক ধর্ম ও যোজ্যতা (+3) প্রায় এক হয়।',
  },
];

export default function QuizSection() {
  const [selected, setSelected] = useState({});

  const answeredCount = Object.keys(selected).length;
  const correctCount = QUESTIONS.reduce(
    (acc, item, idx) => acc + (selected[idx] === item.answer ? 1 : 0),
    0
  );

  const choose = (qIdx, optIdx) => {
    if (selected[qIdx] !== undefined) return;
    setSelected((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const reset = () => setSelected({});

  return (
    <div className="my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-2.5">
          <Award className="w-5 h-5 text-[var(--primary)]" />
          <div>
            <h3 className="text-lg font-bold text-[var(--fg)]">ঝটপট নিজেকে যাচাই করুন (ইন্টারেক্টিভ কুইজ)</h3>
            <p className="text-xs text-[var(--muted)]">যেকোনো অপশনে ক্লিক করলেই সাথে সাথে ব্যাখ্যাসহ উত্তর দেখাবে</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--card)] border border-[var(--card-border)] text-[var(--fg)]">
            স্কোর: {correctCount} / {QUESTIONS.length}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              আবার দিন
            </button>
          )}
        </div>
      </div>

      <div className="space-y-5">
        {QUESTIONS.map((item, qIdx) => {
          const picked = selected[qIdx];
          const isAnswered = picked !== undefined;
          return (
            <div key={qIdx} className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4">
              <p className="font-semibold text-sm sm:text-base text-[var(--fg)] mb-3">{item.q}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.options.map((opt, oIdx) => {
                  const isCorrect = oIdx === item.answer;
                  const isPicked = picked === oIdx;
                  let btnStyle =
                    'border-[var(--card-border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--primary)]';
                  if (isAnswered) {
                    if (isCorrect) {
                      btnStyle =
                        'border-[var(--success)] bg-emerald-500/10 text-[var(--fg)] font-medium';
                    } else if (isPicked) {
                      btnStyle =
                        'border-[var(--danger)] bg-red-500/10 text-[var(--fg)]';
                    } else {
                      btnStyle = 'border-[var(--card-border)] bg-[var(--surface)] text-[var(--muted)] opacity-60';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => choose(qIdx, oIdx)}
                      className={`flex items-start gap-2 text-left text-xs sm:text-sm px-3 py-2.5 rounded-lg border transition-colors ${btnStyle} ${
                        !isAnswered ? 'cursor-pointer' : 'cursor-default'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {isAnswered && isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                        ) : isAnswered && isPicked && !isCorrect ? (
                          <XCircle className="w-4 h-4 text-[var(--danger)]" />
                        ) : (
                          <span className="inline-block w-4 h-4 rounded-full border border-[var(--border)] text-center text-[10px] leading-4 font-mono">
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                        )}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-3 pt-2.5 border-t border-[var(--card-border)] text-xs sm:text-sm text-[var(--muted)]">
                  <span className="font-semibold text-[var(--fg)]">ব্যাখ্যা: </span>
                  {item.explain}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
