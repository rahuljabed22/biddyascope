"use client";

import React, { useEffect, useRef, useState } from 'react';

const makeSteam = () =>
  Array.from({ length: 16 }, () => ({
    rx: 0.15 + Math.random() * 0.7,
    ry: 0.2 + Math.random() * 0.7,
    vx: (Math.random() - 0.5) * 0.4,
    vy: -(0.35 + Math.random() * 0.45),
  }));

export default function SystemsAndInternalEnergySim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState(1); // 1 = Systems, 2 = Internal Energy + State Function
  const [sysMode, setSysMode] = useState('open');
  const [sysStats, setSysStats] = useState({ mass: 100, temp: 90 });

  const [fVal, setFVal] = useState(5);
  const [pathMode, setPathMode] = useState('1');

  const physRef = useRef({
    mass: 100,
    temp: 90,
    time: 0,
    prog: 0,
    uiTick: 0,
    steam: makeSteam(),
  });

  const stateRef = useRef({ tab, sysMode, fVal, pathMode, isDark });
  stateRef.current = { tab, sysMode, fVal, pathMode, isDark };

  const resetSys = (nextMode) => {
    if (nextMode) setSysMode(nextMode);
    physRef.current.mass = 100;
    physRef.current.temp = 90;
    physRef.current.steam = makeSteam();
    setSysStats({ mass: 100, temp: 90 });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const compact = w < 410;
      const st = stateRef.current;
      const dark = st.isDark;
      const fg = dark ? '#f8fafc' : '#0f172a';
      const muted = dark ? '#94a3b8' : '#475569';
      const card = dark ? '#1e293b' : '#f8fafc';
      const border = dark ? '#334155' : '#cbd5e1';
      const primary = dark ? '#3b82f6' : '#2563eb';
      const boxBg = dark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.025)';

      ctx.clearRect(0, 0, w, h);

      if (st.tab === 1) {
        const P = physRef.current;
        const m = st.sysMode;
        const cupW = compact ? 94 : 112;
        const cupH = compact ? 104 : 112;
        const cx = compact ? w * 0.34 : w * 0.3;
        const cupX = cx - cupW / 2;
        const cupY = 86;

        ctx.fillStyle = muted;
        ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText('পরিপার্শ্ব (25°C)', 12, 20);

        if (m === 'isolated') {
          ctx.fillStyle = dark ? '#3f3f46' : '#cbd5e1';
          ctx.fillRect(cupX - 12, cupY - 10, cupW + 24, cupH + 20);
          ctx.strokeStyle = muted;
          ctx.lineWidth = 1.8;
          ctx.strokeRect(cupX - 12, cupY - 10, cupW + 24, cupH + 20);
        }

        ctx.fillStyle = card;
        ctx.fillRect(cupX, cupY, cupW, cupH);

        const liqH = (P.mass / 100) * (cupH - 18);
        const tNorm = Math.max(0, Math.min(1, (P.temp - 25) / 65));
        const hue = 210 - tNorm * 195;
        ctx.fillStyle = `hsla(${hue.toFixed(0)}, 82%, 52%, ${dark ? 0.42 : 0.32})`;
        ctx.fillRect(cupX + 2, cupY + cupH - liqH, cupW - 4, liqH - 2);

        ctx.strokeStyle = fg;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cupX, cupY);
        ctx.lineTo(cupX, cupY + cupH);
        ctx.lineTo(cupX + cupW, cupY + cupH);
        ctx.lineTo(cupX + cupW, cupY);
        ctx.stroke();

        if (m === 'closed' || m === 'isolated') {
          ctx.fillStyle = m === 'isolated' ? '#64748b' : primary;
          ctx.fillRect(cupX - 5, cupY - 8, cupW + 10, 8);
        }

        ctx.fillStyle = `hsl(${hue.toFixed(0)}, 85%, 55%)`;
        for (const p of P.steam) {
          const px = cupX + p.rx * cupW;
          let py;
          if (m === 'open') {
            py = cupY + p.ry * cupH;
          } else {
            py = cupY + Math.max(0.08, Math.min(0.9, p.ry)) * cupH;
          }
          ctx.globalAlpha = py < cupY ? Math.max(0.15, 1 - (cupY - py) / 60) : 0.9;
          ctx.beginPath();
          ctx.arc(px, py, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (m !== 'isolated' && P.temp > 27) {
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 1.8;
          const shift = (P.time * 22) % 20;
          for (const side of [-1, 1]) {
            for (let row = 0; row < 3; row++) {
              const wy = cupY + 24 + row * 28;
              const sx = side < 0 ? cupX - 6 - shift : cupX + cupW + 6 + shift;
              ctx.beginPath();
              ctx.moveTo(sx, wy);
              ctx.lineTo(sx + side * 10, wy - 3);
              ctx.lineTo(sx + side * 16, wy + 3);
              ctx.stroke();
            }
          }
        }

        ctx.fillStyle = fg;
        ctx.font = `600 ${compact ? 11 : 12}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        const titles = { open: 'খোলা চায়ের কাপ', closed: 'ঢাকনা বন্ধ কাপ', isolated: 'আদর্শ থার্মোফ্লাস্ক' };
        ctx.fillText(titles[m], cx, h - 14);

        // Right meters
        const rx = Math.round(w * (compact ? 0.58 : 0.54));
        const rw = w - rx - 12;
        const drawMeter = (y, title, val, pct, col, badge) => {
          ctx.fillStyle = boxBg;
          ctx.strokeStyle = border;
          ctx.lineWidth = 1;
          ctx.fillRect(rx, y, rw, 82);
          ctx.strokeRect(rx, y, rw, 82);

          ctx.fillStyle = fg;
          ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
          ctx.textAlign = 'left';
          ctx.fillText(title, rx + 8, y + 18);

          ctx.textAlign = 'right';
          ctx.font = 'bold 11.5px monospace';
          ctx.fillStyle = col;
          ctx.fillText(val, rx + rw - 8, y + 18);

          ctx.fillStyle = border;
          ctx.fillRect(rx + 8, y + 30, rw - 16, 10);
          ctx.fillStyle = col;
          ctx.fillRect(rx + 8, y + 30, Math.max(4, (rw - 16) * pct), 10);

          ctx.textAlign = 'left';
          ctx.font = `600 ${compact ? 10 : 11}px "Noto Sans Bengali", sans-serif`;
          ctx.fillStyle = muted;
          ctx.fillText(badge, rx + 8, y + 64);
        };

        drawMeter(
          34,
          'ভর (Mass)',
          `${P.mass.toFixed(0)}%`,
          P.mass / 100,
          primary,
          m === 'open' ? 'ভর বিনিময় হচ্ছে' : 'ভর স্থির'
        );
        drawMeter(
          132,
          'তাপ / শক্তি',
          `${P.temp.toFixed(1)}°C`,
          (P.temp - 20) / 75,
          '#ef4444',
          m === 'isolated' ? 'শক্তি স্থির' : 'শক্তি বিনিময় হচ্ছে'
        );
      } else {
        // Tab 2: Degrees of freedom molecule + P-V State Function
        const P = physRef.current;
        const pad = 10;
        const leftW = compact ? Math.round(w * 0.36) : Math.min(165, Math.round(w * 0.38));
        const rx = pad + leftW + 8;
        const rw = w - rx - pad;

        // Compute current point & temperature on P-V graph
        const gx = rx + 26;
        const gy = pad + 28;
        const gw = rw - 38;
        const gh = h - pad * 2 - 60;
        const x1 = gx + gw * 0.18;
        const y1 = gy + gh * 0.72;
        const x2 = gx + gw * 0.84;
        const y2 = gy + gh * 0.22;

        const quad = (t, cx, cy, ax, ay, bx, by) => ({
          x: (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * cx + t * t * bx,
          y: (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * cy + t * t * by,
        });

        let pt;
        let curT;
        if (st.pathMode === '1') {
          pt = quad(P.prog, gx + gw * 0.3, gy + gh * 0.14, x1, y1, x2, y2);
          curT = 300 + P.prog * 200;
        } else if (st.pathMode === '2') {
          pt = quad(P.prog, gx + gw * 0.7, gy + gh * 0.82, x1, y1, x2, y2);
          curT = 300 + P.prog * 200;
        } else {
          if (P.prog < 0.5) {
            const t2 = P.prog * 2;
            pt = quad(t2, gx + gw * 0.3, gy + gh * 0.14, x1, y1, x2, y2);
            curT = 300 + t2 * 200;
          } else {
            const t2 = (P.prog - 0.5) * 2;
            pt = quad(1 - t2, gx + gw * 0.7, gy + gh * 0.82, x1, y1, x2, y2);
            curT = 500 - t2 * 200;
          }
        }

        // Left: Molecule Box
        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.lineWidth = 1;
        ctx.fillRect(pad, pad, leftW, h - pad * 2);
        ctx.strokeRect(pad, pad, leftW, h - pad * 2);

        ctx.fillStyle = fg;
        ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(`অণু (f = ${st.fVal})`, pad + leftW / 2, pad + 18);

        const mcx = pad + leftW / 2 + Math.cos(P.time * (curT / 150)) * (compact ? 13 : 18);
        const mcy = h / 2 + Math.sin(P.time * (curT / 120) * 1.2) * 14;
        const rot = P.time * (curT / 110);

        if (st.fVal === 3) {
          ctx.fillStyle = primary;
          ctx.beginPath();
          ctx.arc(mcx, mcy, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 10.5px sans-serif';
          ctx.fillText('He', mcx, mcy + 4);
        } else if (st.fVal === 5) {
          const dx = Math.cos(rot) * 14;
          const dy = Math.sin(rot) * 14;
          ctx.strokeStyle = muted;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(mcx - dx, mcy - dy);
          ctx.lineTo(mcx + dx, mcy + dy);
          ctx.stroke();
          for (const s of [-1, 1]) {
            ctx.fillStyle = '#f97316';
            ctx.beginPath();
            ctx.arc(mcx + s * dx, mcy + s * dy, 8.5, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          const a1 = rot;
          const a2 = rot + 2.0;
          const p1x = mcx + Math.cos(a1) * 16;
          const p1y = mcy + Math.sin(a1) * 16;
          const p2x = mcx + Math.cos(a2) * 16;
          const p2y = mcy + Math.sin(a2) * 16;
          ctx.strokeStyle = muted;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(mcx, mcy);
          ctx.lineTo(p1x, p1y);
          ctx.moveTo(mcx, mcy);
          ctx.lineTo(p2x, p2y);
          ctx.stroke();
          ctx.fillStyle = '#10b981';
          ctx.beginPath();
          ctx.arc(mcx, mcy, 8.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#a855f7';
          ctx.beginPath();
          ctx.arc(p1x, p1y, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(p2x, p2y, 6.5, 0, Math.PI * 2);
          ctx.fill();
        }

        const Unow = (st.fVal / 2) * 8.314 * curT;
        ctx.fillStyle = primary;
        ctx.font = 'bold 11px monospace';
        ctx.fillText(`U=${Unow.toFixed(0)}J`, pad + leftW / 2, h - pad - 10);

        // Right: P-V Graph
        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.fillRect(rx, pad, rw, h - pad * 2);
        ctx.strokeRect(rx, pad, rw, h - pad * 2);

        ctx.fillStyle = fg;
        ctx.font = `600 ${compact ? 10.5 : 11.5}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('P–V গ্রাফ (ΔU পথ-নিরপেক্ষ)', rx + rw / 2, pad + 18);

        ctx.strokeStyle = muted;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gy + gh);
        ctx.lineTo(gx + gw, gy + gh);
        ctx.stroke();

        ctx.fillStyle = muted;
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText('P', gx - 10, gy + 10);
        ctx.fillText('V', gx + gw - 2, gy + gh + 14);

        // Path 1
        ctx.strokeStyle = st.pathMode === '1' || st.pathMode === 'cycle' ? primary : border;
        ctx.lineWidth = st.pathMode === '1' || st.pathMode === 'cycle' ? 2.6 : 1.4;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(gx + gw * 0.3, gy + gh * 0.14, x2, y2);
        ctx.stroke();

        // Path 2
        ctx.strokeStyle = st.pathMode === '2' || st.pathMode === 'cycle' ? '#10b981' : border;
        ctx.lineWidth = st.pathMode === '2' || st.pathMode === 'cycle' ? 2.6 : 1.4;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(gx + gw * 0.7, gy + gh * 0.82, x2, y2);
        ctx.stroke();

        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(x1, y1, 4, 0, Math.PI * 2);
        ctx.arc(x2, y2, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = 'bold 10.5px sans-serif';
        ctx.fillText('① 300K', x1, y1 + 15);
        ctx.fillText('② 500K', x2 - 6, y2 - 8);

        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5.5, 0, Math.PI * 2);
        ctx.fill();

        const dU = st.pathMode === 'cycle' ? 0 : (st.fVal / 2) * 8.314 * 200;
        ctx.fillStyle = st.pathMode === 'cycle' ? '#10b981' : primary;
        ctx.font = 'bold 11.5px monospace';
        ctx.fillText(st.pathMode === 'cycle' ? 'মোট ΔU = 0 J' : `ΔU = +${dU.toFixed(0)} J`, rx + rw / 2, h - pad - 10);
      }
    };

    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
      lastTs = ts;
      const P = physRef.current;
      P.time += dt * 1.3;
      P.prog = (P.prog + dt * 0.25) % 1;

      if (stateRef.current.tab === 1) {
        const m = stateRef.current.sysMode;
        if (m === 'open') {
          P.mass = Math.max(45, P.mass - dt * 3.5);
          P.temp = Math.max(25, P.temp - (P.temp - 25) * dt * 0.16);
        } else if (m === 'closed') {
          P.temp = Math.max(25, P.temp - (P.temp - 25) * dt * 0.13);
        }
        for (const p of P.steam) {
          if (m === 'open') {
            p.ry += p.vy * 0.015;
            p.rx += Math.sin(P.time * 2 + p.vy * 8) * 0.004;
            if (p.ry < -0.5) {
              p.ry = 0.85;
              p.rx = 0.15 + Math.random() * 0.7;
            }
          } else {
            p.ry += p.vy * 0.012;
            p.rx += p.vx * 0.012;
            if (p.ry < 0.08 || p.ry > 0.9) p.vy *= -1;
            if (p.rx < 0.08 || p.rx > 0.92) p.vx *= -1;
          }
        }
        P.uiTick += dt;
        if (P.uiTick > 0.18) {
          P.uiTick = 0;
          setSysStats({ mass: P.mass, temp: P.temp });
        }
      }

      draw();
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const btnCls = (active) =>
    `min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
      active
        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
        : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
    }`;

  const dUVal = pathMode === 'cycle' ? 0 : (fVal / 2) * 8.314 * 200;

  return (
    <div className="my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar" role="tablist">
          <button type="button" onClick={() => setTab(1)} className={`${btnCls(tab === 1)} shrink-0`}>
            তাপীয় সিস্টেম ল্যাব
          </button>
          <button type="button" onClick={() => setTab(2)} className={`${btnCls(tab === 2)} shrink-0`}>
            অভ্যন্তরীণ শক্তি ও পথ
          </button>
        </div>
        {tab === 1 && (
          <button
            type="button"
            onClick={() => resetSys()}
            className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] cursor-pointer"
          >
            ↺ রিসেট
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-start">
        <div className="md:col-span-7">
          <canvas
            ref={canvasRef}
            className="w-full h-[265px] sm:h-[280px] block rounded-xl bg-[var(--card)] border border-[var(--card-border)]"
          />
        </div>

        <div className="md:col-span-5 space-y-2.5 text-xs">
          {tab === 1 ? (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-1.5">
                <button type="button" onClick={() => resetSys('open')} className={btnCls(sysMode === 'open')}>উন্মুক্ত</button>
                <button type="button" onClick={() => resetSys('closed')} className={btnCls(sysMode === 'closed')}>বদ্ধ</button>
                <button type="button" onClick={() => resetSys('isolated')} className={btnCls(sysMode === 'isolated')}>বিচ্ছিন্ন</button>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">অবশিষ্ট ভর</span>
                  <span className="font-mono font-bold">{sysStats.mass.toFixed(0)}%</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">বর্তমান তাপমাত্রা</span>
                  <span className="font-mono font-bold">{sysStats.temp.toFixed(1)}°C</span>
                </div>
                <p className="pt-1 text-[var(--muted)] leading-relaxed">
                  {sysMode === 'open'
                    ? 'উন্মুক্ত সিস্টেমে পরিবেশের সাথে ভর (বাষ্প) ও তাপশক্তি উভয়ই বিনিময় হয়।'
                    : sysMode === 'closed'
                      ? 'বদ্ধ সিস্টেমে ভর বিনিময় হয় না (১০০% স্থির), কিন্তু তাপশক্তি বিনিময় হয়।'
                      : 'বিচ্ছিন্ন সিস্টেমে ভর বা শক্তি কোনোটিই বিনিময় হয় না।'}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-1.5">
                <button type="button" onClick={() => setFVal(3)} className={btnCls(fVal === 3)}>এক-পরমাণু (3)</button>
                <button type="button" onClick={() => setFVal(5)} className={btnCls(fVal === 5)}>দ্বি-পরমাণু (5)</button>
                <button type="button" onClick={() => setFVal(6)} className={btnCls(fVal === 6)}>বহু-পরমাণু (6)</button>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <button type="button" onClick={() => setPathMode('1')} className={btnCls(pathMode === '1')}>পথ ১</button>
                <button type="button" onClick={() => setPathMode('2')} className={btnCls(pathMode === '2')}>পথ ২</button>
                <button type="button" onClick={() => setPathMode('cycle')} className={btnCls(pathMode === 'cycle')}>চক্র</button>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between py-1 border-b border-[var(--card-border)]">
                  <span className="text-[var(--muted)]">মোট ΔU (1 mol)</span>
                  <span className="font-mono font-bold text-[var(--primary)]">
                    {pathMode === 'cycle' ? '0 J' : `+${dUVal.toFixed(0)} J`}
                  </span>
                </div>
                <p className="pt-1 text-[var(--muted)] leading-relaxed">
                  {pathMode === 'cycle'
                    ? 'চক্রাকার প্রক্রিয়ায় শুরু ও শেষ বিন্দু একই হওয়ায় মোট অভ্যন্তরীণ শক্তির পরিবর্তন ΔU = 0।'
                    : `পথ ১ ও পথ ২ ভিন্ন হলেও শুরু (300 K) ও শেষ (500 K) তাপমাত্রা একই হওয়ায় ΔU = (f/2)nRΔT হুবহু সমান (+${dUVal.toFixed(0)} J)!`}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
