"use client";

import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';

export default function QuizSection({
  questions = [],
  title = 'ঝটপট নিজেকে যাচাই করুন (ইন্টারেক্টিভ কুইজ)',
}) {
  const [selected, setSelected] = useState({});

  const answeredCount = Object.keys(selected).length;
  const correctCount = questions.reduce(
    (acc, item, idx) => acc + (selected[idx] === item.answer ? 1 : 0),
    0
  );

  const choose = (qIdx, optIdx) => {
    if (selected[qIdx] !== undefined) return;
    setSelected((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const reset = () => setSelected({});

  if (!questions.length) return null;

  return (
    <div className="my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-2.5">
          <Award className="w-5 h-5 text-[var(--primary)]" />
          <div>
            <h3 className="text-lg font-bold text-[var(--fg)]">{title}</h3>
            <p className="text-xs text-[var(--muted)]">
              যেকোনো অপশনে ক্লিক করলেই সাথে সাথে ব্যাখ্যাসহ উত্তর দেখাবে
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--card)] border border-[var(--card-border)] text-[var(--fg)]">
            স্কোর: {correctCount} / {questions.length}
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
        {questions.map((item, qIdx) => {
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
                      btnStyle =
                        'border-[var(--card-border)] bg-[var(--surface)] text-[var(--muted)] opacity-60';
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
