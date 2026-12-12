"use client";

import React, { useState } from 'react';

const FLOOR_INFO = {
  1: { name: 'ভূমি অবস্থা (Ground State)', floor: 'দালানের নিচতলা (শান্ত অবস্থা — কোনো লাফ দেয়নি)' },
  2: { name: '১ম উত্তেজিত অবস্থা (1st Excited)', floor: '১ম তলা (নিচতলা থেকে ১ ধাপ ওপরে, n = 1 + 1 = 2)' },
  3: { name: '২য় উত্তেজিত অবস্থা (2nd Excited)', floor: '২য় তলা (নিচতলা থেকে ২ ধাপ ওপরে, n = 2 + 1 = 3)' },
  4: { name: '৩য় উত্তেজিত অবস্থা (3rd Excited)', floor: '৩য় তলা (নিচতলা থেকে ৩ ধাপ ওপরে, n = 3 + 1 = 4)' },
};

const YS = { 1: 162, 2: 118, 3: 74, 4: 30 };
const LABELS = {
  1: 'n = 1 · ভূমি (নিচতলা)',
  2: 'n = 2 · ১ম উত্তেজিত (১ম তলা)',
  3: 'n = 3 · ২য় উত্তেজিত (২য় তলা)',
  4: 'n = 4 · ৩য় উত্তেজিত (৩য় তলা)',
};

function calcEnergy(z, n) {
  return (-13.6 * z * z) / (n * n);
}

export default function ExcitedStateElevatorSim() {
  const [z, setZ] = useState(2);
  const [curN, setCurN] = useState(3);

  const info = FLOOR_INFO[curN];
  const e1 = calcEnergy(z, 1);
  const en = calcEnergy(z, curN);
  const dE = en - e1;

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-1.5">
          {[
            [2, 'He⁺ (Z=2)'],
            [1, 'H (Z=1)'],
          ].map(([val, lbl]) => (
            <button
              key={val}
              type="button"
              onClick={() => setZ(val)}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                z === val
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            [1, 'ভূমি (n=1)'],
            [2, '১ম উত্তেজিত (n=2)'],
            [3, '২য় উত্তেজিত (n=3)'],
            [4, '৩য় উত্তেজিত (n=4)'],
          ].map(([val, lbl]) => (
            <button
              key={val}
              type="button"
              onClick={() => setCurN(val)}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-medium border cursor-pointer ${
                curN === val
                  ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                  : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-7">
          <svg
            viewBox="0 0 340 190"
            className="w-full h-[190px] rounded-xl border border-[var(--card-border)] bg-[var(--card)]"
          >
            {[1, 2, 3, 4].map((n) => {
              const y = YS[n];
              const act = n === curN;
              return (
                <g key={n}>
                  <line
                    x1="12"
                    y1={y}
                    x2="196"
                    y2={y}
                    stroke={act ? 'var(--primary)' : 'var(--border)'}
                    strokeWidth={act ? 3 : 1.5}
                  />
                  <text
                    x="16"
                    y={y - 6}
                    fill={act ? 'var(--primary)' : 'var(--muted)'}
                    fontSize="12"
                    fontWeight={act ? '700' : '400'}
                  >
                    {LABELS[n]}
                  </text>
                  <text
                    x="332"
                    y={y + 4}
                    textAnchor="end"
                    fill={act ? 'var(--warning)' : 'var(--muted)'}
                    fontSize="12"
                    fontFamily="monospace"
                    fontWeight={act ? '700' : '400'}
                  >
                    {calcEnergy(z, n).toFixed(2)} eV
                  </text>
                </g>
              );
            })}

            {curN > 1 && (
              <g>
                <line
                  x1="214"
                  y1={YS[1] - 6}
                  x2="214"
                  y2={YS[curN] + 10}
                  stroke="var(--primary)"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />
                <polygon
                  points={`214,${YS[curN] + 5} 209,${YS[curN] + 14} 219,${YS[curN] + 14}`}
                  fill="var(--primary)"
                />
                <text
                  x="222"
                  y={(YS[1] + YS[curN]) / 2 + 4}
                  fill="var(--primary)"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  +ΔE
                </text>
              </g>
            )}

            <circle cx="184" cy={YS[curN]} r="8.5" fill="var(--primary)" />
            <text x="184" y={YS[curN] + 4} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
              e⁻
            </text>
          </svg>
        </div>

        <div className="sm:col-span-5 space-y-2 text-xs">
          <div className="p-3 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-1.5">
            <div className="text-sm font-bold text-[var(--primary)]">
              {z === 2 ? 'He⁺' : 'H'}: {info.name}
            </div>
            <div className="text-[var(--muted)]">{info.floor}</div>
            <div className="pt-1.5 border-t border-[var(--card-border)] font-mono space-y-1">
              <div>
                শক্তি Eₙ = <strong className="text-sm text-[var(--warning)]">{en.toFixed(2)} eV</strong>
              </div>
              <div className="text-[var(--primary)]">
                {curN === 1
                  ? 'সবচেয়ে স্থিতিশীল শান্ত অবস্থায় আছে।'
                  : `n=1 থেকে উঠতে শোষিত শক্তি = +${dE.toFixed(2)} eV`}
              </div>
            </div>
          </div>
          <div className="px-3 py-2 rounded-xl border border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)]">
            শর্টকাট: <strong className="text-[var(--fg)] font-mono">k-তম উত্তেজিত ⇒ n = k + 1</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
