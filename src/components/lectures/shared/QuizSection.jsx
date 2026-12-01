"use client";

import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';

const PAGE_SIZE = 5;

export default function QuizSection({
  questions = [],
  title = 'নিজেকে যাচাই করুন',
}) {
  const [selected, setSelected] = useState({});
  const [page, setPage] = useState(0);
  const [showAll, setShowAll] = useState(false);

  if (!questions.length) return null;

  const totalPages = Math.ceil(questions.length / PAGE_SIZE);
  const answeredCount = Object.keys(selected).length;
  const correctCount = questions.reduce(
    (acc, item, idx) => acc + (selected[idx] === item.answer ? 1 : 0),
    0
  );

  const visibleList = showAll
    ? questions.map((item, idx) => ({ item, idx }))
    : questions
        .slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE)
        .map((item, localIdx) => ({ item, idx: page * PAGE_SIZE + localIdx }));

  const choose = (qIdx, optIdx) => {
    if (selected[qIdx] !== undefined) return;
    setSelected((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const reset = () => {
    setSelected({});
    setPage(0);
  };

  return (
    <div className="my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-[var(--primary)] shrink-0" />
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[var(--fg)]">{title}</h3>
            <p className="text-xs text-[var(--muted)]">
              মোট {questions.length}টি প্রশ্ন · উত্তর দেওয়া হয়েছে {answeredCount}টি
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-[var(--card)] border border-[var(--card-border)] text-[var(--fg)]">
            স্কোর: {correctCount}/{questions.length}
          </span>
          {questions.length > PAGE_SIZE && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="min-h-[34px] px-2.5 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
            >
              {showAll ? '৫টি করে দেখুন' : 'সব একসাথে'}
            </button>
          )}
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={reset}
              className="min-h-[34px] inline-flex items-center gap-1 px-2.5 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              রিসেট
            </button>
          )}
        </div>
      </div>

      {/* Questions list */}
      <div className="space-y-4">
        {visibleList.map(({ item, idx: qIdx }) => {
          const picked = selected[qIdx];
          const isAnswered = picked !== undefined;
          return (
            <div key={qIdx} className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-3.5 sm:p-4">
              <p className="font-semibold text-sm sm:text-base text-[var(--fg)] mb-3 leading-snug">{item.q}</p>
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
                      className={`min-h-[42px] flex items-start gap-2 text-left text-xs sm:text-sm px-3 py-2.5 rounded-lg border transition-colors ${btnStyle} ${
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

      {/* Pagination controls for mobile comfort */}
      {!showAll && totalPages > 1 && (
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--card-border)]">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="min-h-[38px] px-3.5 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            ← আগের ৫টি
          </button>
          <span className="text-xs font-mono text-[var(--muted)]">
            পৃষ্ঠা {page + 1} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            className="min-h-[38px] px-3.5 rounded-lg text-xs font-medium border border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            পরের ৫টি →
          </button>
        </div>
      )}
    </div>
  );
}
