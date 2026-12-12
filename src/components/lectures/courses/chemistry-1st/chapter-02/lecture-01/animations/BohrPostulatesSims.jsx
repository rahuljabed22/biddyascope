"use client";

import React, { useState, useRef, useEffect } from 'react';

/* 1. Postulate 1: Ramp vs Staircase Quantized Orbits */
const STEP_COORDS = {
  1: { x: 42, y: 103, e: 'E₁ = −13.60 eV (স্থায়ী ভূমি স্তর)' },
  2: { x: 87, y: 77, e: 'E₂ = −3.40 eV' },
  3: { x: 132, y: 51, e: 'E₃ = −1.51 eV' },
  4: { x: 182, y: 25, e: 'E₄ = −0.85 eV' },
};

export function BohrStaircaseSim() {
  const [step, setStep] = useState(1);
  const [rampPos, setRampPos] = useState({ x: 195, y: 19 });

  useEffect(() => {
    let rafId = 0;
    let t = 0;
    const anim = () => {
      t = (t + 0.008) % 1;
      const ease = t * t;
      setRampPos({ x: 195 - ease * 160, y: 27 + ease * 80 - 8 });
      rafId = requestAnimationFrame(anim);
    };
    rafId = requestAnimationFrame(anim);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const sc = STEP_COORDS[step];

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <span className="font-bold text-[var(--fg)]">কোয়ান্টায়িত শক্তিস্তর কী? (র‍্যাম্প বনাম সিঁড়ি উপমা)</span>
        <div className="flex flex-wrap gap-1.5">
          {[1, 2, 3, 4].map((n) => {
            const act = step === n;
            const lbl = ['K', 'L', 'M', 'N'][n - 1];
            return (
              <button
                key={n}
                type="button"
                onClick={() => setStep(n)}
                className={`min-h-[38px] px-2.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                  act
                    ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                    : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)]'
                }`}
              >
                n={n} ({lbl})
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
          <div className="flex justify-between pb-1">
            <span className="font-bold text-[var(--danger)]">রাদারফোর্ড (ঢালু র‍্যাম্প)</span>
            <span className="text-[var(--muted)]">অবিচ্ছিন্ন শক্তি</span>
          </div>
          <svg viewBox="0 0 240 136" className="w-full h-[136px] block">
            <line x1="25" y1="112" x2="215" y2="112" stroke="var(--border)" strokeWidth="1.5" />
            <polygon
              points="25,112 205,22 205,112"
              fill="color-mix(in srgb, var(--danger) 14%, transparent)"
              stroke="var(--danger)"
              strokeWidth="2"
            />
            <circle cx={rampPos.x} cy={rampPos.y} r="8" fill="var(--danger)" />
            <text x="120" y="131" textAnchor="middle" fill="var(--muted)" fontSize="11.5">
              যেকোনো উচ্চতায় → গড়িয়ে নিচে পড়ে যায়
            </text>
          </svg>
        </div>

        <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]">
          <div className="flex flex-wrap justify-between gap-1 pb-1">
            <span className="font-bold text-[var(--success)]">বোর মডেল (সিঁড়ির ধাপ)</span>
            <span className="font-mono font-bold text-[var(--primary)]">{sc.e}</span>
          </div>
          <svg viewBox="0 0 240 136" className="w-full h-[136px] block">
            <polyline
              points="20,112 65,112 65,86 110,86 110,60 155,60 155,34 210,34 210,112"
              fill="color-mix(in srgb, var(--success) 13%, transparent)"
              stroke="var(--success)"
              strokeWidth="2"
            />
            <text x="42" y="106" textAnchor="middle" fill="var(--muted)" fontSize="11">n=1</text>
            <text x="87" y="80" textAnchor="middle" fill="var(--muted)" fontSize="11">n=2</text>
            <text x="132" y="54" textAnchor="middle" fill="var(--muted)" fontSize="11">n=3</text>
            <text x="182" y="28" textAnchor="middle" fill="var(--muted)" fontSize="11">n=4</text>
            <circle
              cx={sc.x}
              cy={sc.y}
              r="8"
              fill="var(--primary)"
              style={{ transition: 'cx 0.35s ease, cy 0.35s ease' }}
            />
            <text x="120" y="131" textAnchor="middle" fill="var(--muted)" fontSize="11.5">
              শুধু নির্দিষ্ট ধাপে স্থির; মাঝে শূন্যে নয়
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

/* 2. Postulate 2: Standing Wave Quantization (2πr = nλ) */
export function StandingWaveSim({ isDark }) {
  const [nVal, setNVal] = useState(3.0);
  const nRef = useRef(3.0);
  const canvasRef = useRef(null);

  useEffect(() => {
    nRef.current = nVal;
  }, [nVal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let phase = 0;

    const getVar = (n, fb) =>
      getComputedStyle(document.documentElement).getPropertyValue(n).trim() || fb;

    const draw = () => {
      const n = nRef.current;
      const W = 230;
      const H = 205;
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== W * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2;
      const cy = H / 2;
      const R = 68;
      const amp = 13 * Math.cos(phase);
      const isInt = Math.abs(n - Math.round(n)) < 0.01;

      const cOk = getVar('--success', '#059669');
      const cBad = getVar('--danger', '#dc2626');
      const cBorder = getVar('--border', '#94a3b8');

      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = cBorder;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(cx, cy, 9, 0, Math.PI * 2);
      ctx.fillStyle = cBad;
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('+', cx, cy + 4);

      const turns = isInt ? 1 : 2;
      const totalSteps = 240 * turns;
      ctx.beginPath();
      for (let i = 0; i <= totalSteps; i++) {
        const theta = (i / 240) * Math.PI * 2;
        const r = R + amp * Math.sin(n * theta);
        const x = cx + r * Math.cos(theta);
        const y = cy + r * Math.sin(theta);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = isInt ? cOk : cBad;
      ctx.lineWidth = isInt ? 2.6 : 1.7;
      ctx.stroke();

      if (!isInt) {
        const x0 = cx + R;
        const xEnd = cx + (R + amp * Math.sin(n * Math.PI * 2));
        ctx.beginPath();
        ctx.arc(x0, cy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = cBad;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(xEnd, cy, 4.5, 0, Math.PI * 2);
        ctx.strokeStyle = cBad;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      phase += 0.06;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isDark]);

  const isInt = Math.abs(nVal - Math.round(nVal)) < 0.01;
  const k = Math.round(nVal);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <label className="flex items-center gap-2 flex-1 min-w-[180px]">
          <span className="text-xs text-[var(--muted)] shrink-0">তরঙ্গ সংখ্যা (n):</span>
          <input
            type="range"
            min="1"
            max="5"
            step="0.1"
            value={nVal}
            onChange={(ev) => setNVal(Math.round(+ev.target.value * 10) / 10)}
            className="max-w-[160px]"
          />
          <span className="font-mono font-bold text-sm text-[var(--primary)] w-10">{nVal.toFixed(1)}</span>
        </label>
        <div className="flex flex-wrap gap-1.5">
          {[
            [2, 'n = 2 ✓', false],
            [2.5, 'n = 2.5 ✗', true],
            [3, 'n = 3 ✓', false],
            [4, 'n = 4 ✓', false],
          ].map(([val, lbl, isDanger]) => (
            <button
              key={lbl}
              type="button"
              onClick={() => setNVal(val)}
              className={`min-h-[38px] px-2.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                isDanger
                  ? 'border-[var(--danger)] text-[var(--danger)] bg-[var(--card)]'
                  : 'border-[var(--card-border)] text-[var(--fg)] bg-[var(--card)] hover:border-[var(--primary)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-5 flex justify-center">
          <canvas ref={canvasRef} className="w-[230px] h-[205px]" />
        </div>
        <div className="sm:col-span-7 space-y-2 text-xs sm:text-sm">
          <div
            className="p-2.5 rounded-xl border font-semibold"
            style={{
              color: isInt ? 'var(--success)' : 'var(--danger)',
              borderColor: isInt ? 'var(--success)' : 'var(--danger)',
              backgroundColor: `color-mix(in srgb, ${isInt ? 'var(--success)' : 'var(--danger)'} 12%, transparent)`,
            }}
          >
            {isInt
              ? `✓ অনুমোদিত স্থায়ী কক্ষপথ! ঠিক ${k}টি পূর্ণ তরঙ্গ বৃত্তে মিলে গেছে।`
              : `✗ নিষিদ্ধ কক্ষপথ! n = ${nVal.toFixed(1)} হওয়ায় তরঙ্গের মাথা-লেজ মিলছে না (ধ্বংসাত্মক ব্যতিচার)।`}
          </div>
          <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-1">
            <div className="text-[var(--muted)] text-xs">কক্ষপথের পরিধি ও তরঙ্গদৈর্ঘ্য:</div>
            <div className="font-mono font-bold text-[var(--fg)]">
              2πr = {isInt ? `${k} λ (পূর্ণসংখ্যা ✓)` : `${nVal.toFixed(1)} λ (ভগ্নাংশ ✗)`}
            </div>
            <div className="text-[var(--muted)] text-xs pt-1">বোরের কৌণিক ভরবেগ:</div>
            <div className="font-mono font-bold text-[var(--primary)]">
              {isInt ? `mvr = ${k} × (h / 2π)` : 'স্থায়ী কক্ষপথ অসম্ভব!'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Postulate 3: Quantum Jump & Live Hydrogen Line Spectrum */
const B_RADII = [0, 26, 44, 62, 80, 96];
const B_ENERGIES = [0, -13.6, -3.4, -1.51, -0.85, -0.54];

function getTransInfo(n1, n2) {
  const hi = Math.max(n1, n2);
  const lo = Math.min(n1, n2);
  const dE = Math.abs(B_ENERGIES[hi] - B_ENERGIES[lo]);
  const lam = Math.round(1239.84 / dE);
  let color = '#a855f7';
  let region = 'অতিবেগুনি (UV — অদৃশ্য)';
  if (lo === 2 && hi === 3) {
    color = '#ef4444';
    region = 'দৃশ্যমান লাল আলো';
  } else if (lo === 2 && hi === 4) {
    color = '#06b6d4';
    region = 'দৃশ্যমান আকাশি-নীল আলো';
  } else if (lo === 2 && hi === 5) {
    color = '#6366f1';
    region = 'দৃশ্যমান নীল-বেগুনি আলো';
  } else if (lo >= 3) {
    color = '#f97316';
    region = 'অবলোহিত (IR — অদৃশ্য)';
  }
  return { dE, lam, color, region };
}

function drawWavyPhoton(ctx, cx, cy, r1, r2, ang, color, dir) {
  const steps = 28;
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = r1 + (r2 - r1) * t;
    const perp = Math.sin(t * Math.PI * 5) * 4.5;
    const x = cx + r * Math.cos(ang) - perp * Math.sin(ang);
    const y = cy + r * Math.sin(ang) + perp * Math.cos(ang);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  const tipR = dir === 'out' ? r2 : r1;
  const tx = cx + tipR * Math.cos(ang);
  const ty = cy + tipR * Math.sin(ang);
  const aDir = dir === 'out' ? ang : ang + Math.PI;
  ctx.beginPath();
  ctx.moveTo(tx, ty);
  ctx.lineTo(tx - 7 * Math.cos(aDir - 0.5), ty - 7 * Math.sin(aDir - 0.5));
  ctx.lineTo(tx - 7 * Math.cos(aDir + 0.5), ty - 7 * Math.sin(aDir + 0.5));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function QuantumJumpSpectrumSim({ isDark }) {
  const [curN, setCurN] = useState(3);
  const [lastJump, setLastJump] = useState(null);
  const canvasRef = useRef(null);
  const stateRef = useRef({ curN: 3, curR: B_RADII[3], targetR: B_RADII[3], angle: 0, photon: null });

  const jumpTo = (nextN) => {
    const s = stateRef.current;
    if (nextN === s.curN) return;
    const oldN = s.curN;
    const info = getTransInfo(oldN, nextN);
    const isAbsorb = nextN > oldN;
    s.curN = nextN;
    s.targetR = B_RADII[nextN];
    s.photon = {
      dir: isAbsorb ? 'in' : 'out',
      p: 0,
      color: info.color,
      ang: s.angle,
      rInner: B_RADII[oldN],
    };
    setCurN(nextN);
    setLastJump({ oldN, nextN, isAbsorb, ...info });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;

    const getVar = (n, fb) =>
      getComputedStyle(document.documentElement).getPropertyValue(n).trim() || fb;

    const draw = () => {
      const s = stateRef.current;
      const W = 235;
      const H = 205;
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== W * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2;

      const cBorder = getVar('--border', '#94a3b8');
      const cDanger = getVar('--danger', '#dc2626');
      const cPri = getVar('--primary', '#2563eb');
      const cMuted = getVar('--muted', '#64748b');

      s.curR += (s.targetR - s.curR) * 0.14;

      for (let i = 1; i <= 5; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, B_RADII[i], 0, Math.PI * 2);
        ctx.strokeStyle = i === s.curN ? cPri : cBorder;
        ctx.lineWidth = i === s.curN ? 1.8 : 1;
        ctx.globalAlpha = i === s.curN ? 0.95 : 0.42;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.font = '11px monospace';
      ctx.fillStyle = cMuted;
      for (let i = 1; i <= 5; i++) {
        ctx.fillText(String(i), cx + B_RADII[i] * 0.72, cy + B_RADII[i] * 0.72);
      }

      ctx.beginPath();
      ctx.arc(cx, cy, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = cDanger;
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('+', cx, cy + 4);
      ctx.textAlign = 'left';

      if (s.photon) {
        s.photon.p += 0.032;
        if (s.photon.p >= 1) {
          s.photon = null;
        } else {
          const span = 28;
          if (s.photon.dir === 'out') {
            const rStart = s.photon.rInner + s.photon.p * (112 - s.photon.rInner);
            drawWavyPhoton(ctx, cx, cy, Math.max(s.photon.rInner, rStart - span), rStart, s.photon.ang, s.photon.color, 'out');
          } else {
            const rHead = 112 - s.photon.p * (112 - s.photon.rInner);
            drawWavyPhoton(ctx, cx, cy, rHead, Math.min(112, rHead + span), s.photon.ang, s.photon.color, 'in');
          }
        }
      }

      s.angle += 0.035 * (44 / s.curR);
      const ex = cx + s.curR * Math.cos(s.angle);
      const ey = cy + s.curR * Math.sin(s.angle);
      ctx.beginPath();
      ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = cPri;
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('−', ex, ey + 3.5);
      ctx.textAlign = 'left';

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isDark]);

  const litKey = lastJump && !lastJump.isAbsorb && lastJump.nextN === 2 ? `${lastJump.oldN}2` : '';

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3 text-xs sm:text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <span className="font-bold text-[var(--fg)]">কক্ষপথ বদলে কোয়ান্টাম জাম্প ও রেখা বর্ণালি দেখো:</span>
        <div className="flex flex-wrap gap-1.5">
          {[1, 2, 3, 4, 5].map((n) => {
            const act = curN === n;
            const sh = ['K', 'L', 'M', 'N', 'O'][n - 1];
            return (
              <button
                key={n}
                type="button"
                onClick={() => jumpTo(n)}
                className={`min-h-[38px] px-2.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                  act
                    ? 'bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--primary)]'
                    : 'bg-[var(--card)] text-[var(--fg)] border-[var(--card-border)] hover:border-[var(--primary)]'
                }`}
              >
                n={n} ({sh})
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-5 flex justify-center">
          <canvas ref={canvasRef} className="w-[235px] h-[205px]" />
        </div>

        <div className="sm:col-span-7 space-y-2.5 text-xs">
          <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-1">
            {lastJump ? (
              <>
                <div
                  className="font-bold text-sm"
                  style={{ color: lastJump.isAbsorb ? 'var(--warning)' : lastJump.color }}
                >
                  {lastJump.isAbsorb
                    ? `শক্তি শোষণ: n = ${lastJump.oldN} → n = ${lastJump.nextN} (উপরে লাফ)`
                    : `শক্তি বিকিরণ: n = ${lastJump.oldN} → n = ${lastJump.nextN} (নিচে লাফ)`}
                </div>
                <div className="font-mono text-[var(--primary)]">
                  ΔE = hν = {lastJump.dE.toFixed(2)} eV · λ = {lastJump.lam} nm ({lastJump.region})
                </div>
                <div className="text-[var(--muted)]">
                  {lastJump.isAbsorb
                    ? 'ফোটন শোষণ করে উত্তেজিত স্তরে উঠেছে → পরমাণুর স্থায়িত্ব কমেছে।'
                    : 'নির্দিষ্ট ফোটন বিকিরণ করে নিচে নেমেছে → পরমাণুর স্থায়িত্ব বেড়েছে!'}
                </div>
              </>
            ) : (
              <>
                <div className="font-bold text-sm text-[var(--fg)]">বর্তমান অবস্থান: n = 3 (M কক্ষপথ)</div>
                <div className="font-mono text-[var(--primary)]">n = 2 বা n = 1 চাপো → ফোটন বিকিরণ দেখো!</div>
                <div className="text-[var(--muted)]">
                  উপরে উঠলে শক্তি শোষিত হয় (স্থিতি কমে); নিচে নামলে আলো বিকিরিত হয় (স্থিতি বাড়ে)।
                </div>
              </>
            )}
          </div>

          <div className="p-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card)] space-y-1.5">
            <div className="flex justify-between text-[var(--muted)]">
              <span>দৃশ্যমান হাইড্রোজেন রেখা বর্ণালি (n → 2)</span>
              <span className="font-mono font-bold text-[var(--fg)]">
                {lastJump ? `${lastJump.lam} nm` : '—'}
              </span>
            </div>
            <div className="relative h-6 w-full rounded overflow-hidden" style={{ background: '#0b1120' }}>
              <div
                className="absolute top-0 bottom-0 w-1.5 transition-opacity duration-300"
                style={{ left: '18%', background: '#6366f1', opacity: litKey === '52' ? 1 : 0.24, boxShadow: '0 0 8px #6366f1' }}
              />
              <div
                className="absolute top-0 bottom-0 w-1.5 transition-opacity duration-300"
                style={{ left: '41%', background: '#06b6d4', opacity: litKey === '42' ? 1 : 0.24, boxShadow: '0 0 8px #06b6d4' }}
              />
              <div
                className="absolute top-0 bottom-0 w-1.5 transition-opacity duration-300"
                style={{ left: '82%', background: '#ef4444', opacity: litKey === '32' ? 1 : 0.24, boxShadow: '0 0 8px #ef4444' }}
              />
            </div>
            <div className="flex justify-between font-mono text-[11px] text-[var(--muted)]">
              <span>434 nm (5→2)</span>
              <span>486 nm (4→2)</span>
              <span>656 nm (3→2)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
