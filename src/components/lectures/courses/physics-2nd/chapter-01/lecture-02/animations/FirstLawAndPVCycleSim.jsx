"use client";

import React, { useEffect, useRef, useState } from 'react';

const makeMols = () =>
  Array.from({ length: 14 }, () => ({
    rx: 0.1 + Math.random() * 0.8,
    ry: 0.1 + Math.random() * 0.8,
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 2,
  }));

export default function FirstLawAndPVCycleSim({ isDark }) {
  const canvasRef = useRef(null);
  const [tab, setTab] = useState(1); // 1 = First Law Piston, 2 = P-V Cycle Work
  const [dQ, setDQ] = useState(800);
  const [dW, setDW] = useState(300);
  const [pvMode, setPvMode] = useState('cw'); // 'cw', 'ccw', 'isobar'
  const [playing, setPlaying] = useState(true);

  const animRef = useRef({ t: 0, mols: makeMols() });
  const stateRef = useRef({ tab, dQ, dW, pvMode, playing, isDark });
  stateRef.current = { tab, dQ, dW, pvMode, playing, isDark };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTs = 0;

    const fmt = (v) => (v > 0 ? '+' : '') + v + ' J';

    const drawArrowMid = (x1, y1, x2, y2, col) => {
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const ang = Math.atan2(y2 - y1, x2 - x1);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(mx + 5.5 * Math.cos(ang), my + 5.5 * Math.sin(ang));
      ctx.lineTo(mx - 5.5 * Math.cos(ang - 0.55), my - 5.5 * Math.sin(ang - 0.55));
      ctx.lineTo(mx - 5.5 * Math.cos(ang + 0.55), my - 5.5 * Math.sin(ang + 0.55));
      ctx.closePath();
      ctx.fill();
    };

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
      const border = dark ? '#334155' : '#cbd5e1';
      const primary = dark ? '#3b82f6' : '#2563eb';
      const boxBg = dark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.025)';

      ctx.clearRect(0, 0, w, h);

      if (st.tab === 1) {
        const dU = st.dQ - st.dW;
        const pad = 10;
        const leftW = compact ? Math.round(w * 0.4) : Math.min(175, Math.round(w * 0.42));
        const rx = pad + leftW + 8;
        const rw = w - rx - pad;

        // Left: Cylinder + Piston
        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.lineWidth = 1;
        ctx.fillRect(pad, pad, leftW, h - pad * 2);
        ctx.strokeRect(pad, pad, leftW, h - pad * 2);

        const cylW = Math.max(54, Math.min(84, leftW - 26));
        const cylX = pad + (leftW - cylW) / 2;
        const cylTop = pad + 30;
        const cylH = h - pad * 2 - 70;
        const cylBot = cylTop + cylH;

        const wFrac = (st.dW + 800) / 2000;
        const gasH = Math.max(24, 26 + wFrac * (cylH - 34));
        const pY = cylBot - gasH;

        const uNorm = Math.max(0, Math.min(1, (dU + 800) / 1600));
        const hue = 215 - uNorm * 200;
        ctx.fillStyle = `hsla(${hue.toFixed(0)}, 82%, 52%, 0.2)`;
        ctx.fillRect(cylX + 2, pY, cylW - 4, gasH - 1);

        const spd = 0.008 + uNorm * 0.028;
        ctx.fillStyle = `hsl(${hue.toFixed(0)}, 82%, 52%)`;
        for (const m of animRef.current.mols) {
          m.rx += m.vx * spd;
          m.ry += m.vy * spd;
          if (m.rx < 0.08 || m.rx > 0.92) m.vx *= -1;
          if (m.ry < 0.08 || m.ry > 0.92) m.vy *= -1;
          m.rx = Math.max(0.08, Math.min(0.92, m.rx));
          m.ry = Math.max(0.08, Math.min(0.92, m.ry));
          ctx.beginPath();
          ctx.arc(cylX + 4 + m.rx * (cylW - 8), pY + 4 + m.ry * (gasH - 8), 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.strokeStyle = muted;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cylX, cylTop);
        ctx.lineTo(cylX, cylBot);
        ctx.lineTo(cylX + cylW, cylBot);
        ctx.lineTo(cylX + cylW, cylTop);
        ctx.stroke();

        ctx.fillStyle = muted;
        ctx.fillRect(cylX + 2, pY - 8, cylW - 4, 8);
        ctx.fillRect(cylX + cylW / 2 - 2.5, pY - 22, 5, 14);

        ctx.fillStyle = st.dW > 0 ? '#10b981' : st.dW < 0 ? '#ef4444' : muted;
        ctx.font = `600 ${compact ? 10 : 11.5}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(st.dW > 0 ? '↑ প্রসারণ (+W)' : st.dW < 0 ? '↓ সংকোচন (−W)' : 'স্থির V (W=0)', pad + leftW / 2, pad + 17);

        ctx.fillStyle = st.dQ > 0 ? '#f97316' : st.dQ < 0 ? '#0ea5e9' : muted;
        ctx.fillText(st.dQ > 0 ? 'তাপ গ্রহণ (+ΔQ)' : st.dQ < 0 ? 'তাপ বর্জন (−ΔQ)' : 'ΔQ = 0', pad + leftW / 2, cylBot + 22);

        // Right: Energy Balance Bars
        ctx.fillStyle = boxBg;
        ctx.strokeStyle = border;
        ctx.fillRect(rx, pad, rw, h - pad * 2);
        ctx.strokeRect(rx, pad, rw, h - pad * 2);

        ctx.fillStyle = fg;
        ctx.font = `600 ${compact ? 11 : 12}px "Noto Sans Bengali", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('ΔQ = ΔU + ΔW', rx + rw / 2, pad + 20);

        const zeroX = rx + rw * 0.5;
        const maxBar = rw * 0.36;
        ctx.strokeStyle = muted;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(zeroX, pad + 34);
        ctx.lineTo(zeroX, h - pad - 42);
        ctx.stroke();
        ctx.setLineDash([]);

        const rows = [
          { label: 'ΔQ', val: st.dQ, color: '#f97316', y: pad + 60 },
          { label: 'ΔU', val: dU, color: primary, y: pad + 112 },
          { label: 'ΔW', val: st.dW, color: '#10b981', y: pad + 164 },
        ];
        for (const r of rows) {
          ctx.fillStyle = fg;
          ctx.font = 'bold 11.5px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(r.label, rx + 8, r.y + 4);
          const len = Math.max(-maxBar, Math.min(maxBar, (r.val / 1500) * maxBar));
          ctx.fillStyle = r.val >= 0 ? r.color : '#ef4444';
          if (len >= 0) ctx.fillRect(zeroX, r.y - 9, Math.max(2, len), 18);
          else ctx.fillRect(zeroX + len, r.y - 9, Math.max(2, -len), 18);
          ctx.fillStyle = fg;
          ctx.textAlign = 'right';
          ctx.font = `bold ${compact ? 10.5 : 11.5}px monospace`;
          ctx.fillText(fmt(r.val), rx + rw - 8, r.y + 4);
        }

        ctx.fillStyle = dU >= 0 ? '#10b981' : '#ef4444';
        ctx.font = 'bold 11.5px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`ΔU = ${fmt(dU)}`, rx + rw / 2, h - pad - 12);
      } else {
        // Tab 2: P-V Cycle Work
        const gx = 46;
        const gy = 26;
        const gw = w - 72;
        const gh = h - 70;
        const gBot = gy + gh;

        ctx.strokeStyle = muted;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gBot);
        ctx.lineTo(gx + gw, gBot);
        ctx.stroke();

        ctx.fillStyle = fg;
        ctx.font = 'bold 11.5px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('P (Pa)', gx - 18, gy + 10);
        ctx.fillText('V (m³)', gx + gw + 4, gBot + 16);

        const mapX = (v) => gx + (v / 4) * gw;
        const mapY = (p) => gBot - (p / 50) * gh;

        ctx.fillStyle = muted;
        ctx.font = '11px monospace';
        ctx.fillText('1', mapX(1), gBot + 15);
        ctx.fillText('3', mapX(3), gBot + 15);
        ctx.textAlign = 'right';
        ctx.fillText('10', gx - 7, mapY(10) + 4);
        ctx.fillText('40', gx - 7, mapY(40) + 4);

        const A = { x: mapX(1), y: mapY(10) };
        const B = { x: mapX(3), y: mapY(10) };
        const C = { x: mapX(3), y: mapY(40) };
        const prog = animRef.current.t;

        if (st.pvMode === 'isobar') {
          const P1 = { x: mapX(1), y: mapY(30) };
          const P2 = { x: mapX(3), y: mapY(30) };
          const cx = P1.x + prog * (P2.x - P1.x);

          ctx.fillStyle = 'rgba(16,185,129,0.22)';
          ctx.fillRect(P1.x, P1.y, cx - P1.x, gBot - P1.y);
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(P1.x, P1.y);
          ctx.lineTo(P2.x, P2.y);
          ctx.stroke();
          drawArrowMid(P1.x, P1.y, P2.x, P2.y, '#10b981');

          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(cx, P1.y, 5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#10b981';
          ctx.font = 'bold 12px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('W = PΔV = 30 × (3 − 1) = +60 J', (P1.x + P2.x) / 2, (P1.y + gBot) / 2);
        } else {
          const isCW = st.pvMode === 'cw';
          const col = isCW ? '#10b981' : '#ef4444';
          ctx.fillStyle = isCW ? 'rgba(16,185,129,0.22)' : 'rgba(239,68,68,0.2)';
          ctx.beginPath();
          ctx.moveTo(A.x, A.y);
          ctx.lineTo(B.x, B.y);
          ctx.lineTo(C.x, C.y);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.5;
          ctx.stroke();

          const verts = isCW ? [A, C, B] : [A, B, C];
          drawArrowMid(verts[0].x, verts[0].y, verts[1].x, verts[1].y, col);
          drawArrowMid(verts[1].x, verts[1].y, verts[2].x, verts[2].y, col);
          drawArrowMid(verts[2].x, verts[2].y, verts[0].x, verts[0].y, col);

          const seg = Math.floor(prog * 3);
          const f = prog * 3 - seg;
          const p0 = verts[seg % 3];
          const p1 = verts[(seg + 1) % 3];
          ctx.fillStyle = primary;
          ctx.beginPath();
          ctx.arc(p0.x + f * (p1.x - p0.x), p0.y + f * (p1.y - p0.y), 5.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = fg;
          ctx.font = 'bold 11.5px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('A', A.x - 10, A.y + 4);
          ctx.fillText('B', B.x + 11, B.y + 4);
          ctx.fillText('C', C.x + 11, C.y - 4);

          ctx.fillStyle = col;
          ctx.font = 'bold 12px monospace';
          ctx.fillText(
            `${isCW ? 'Clockwise' : 'Anticlockwise'}: W = ${isCW ? '+30 J' : '−30 J'}`,
            gx + gw / 2,
            h - 10
          );
        }
      }
    };

    const loop = (ts) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
      lastTs = ts;
      if (stateRef.current.playing) animRef.current.t = (animRef.current.t + dt * 0.24) % 1;
      draw();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const dU = dQ - dW;
  const btnCls = (active) =>
    `min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
      active
        ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]'
        : 'border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]'
    }`;

  return (
    <div className="my-6 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)]">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar" role="tablist">
          <button type="button" onClick={() => setTab(1)} className={`${btnCls(tab === 1)} shrink-0`}>
            প্রথম সূত্র পিস্টন ল্যাব
          </button>
          <button type="button" onClick={() => setTab(2)} className={`${btnCls(tab === 2)} shrink-0`}>
            P–V চক্র ও কৃতকাজ
          </button>
        </div>
        {tab === 2 && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="min-h-[38px] px-3 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
          >
            {playing ? '⏸ থামাও' : '▶ চালাও'}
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
              <label className="block space-y-1.5">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>তাপ (ΔQ)</span>
                  <span className="font-mono font-bold text-[var(--fg)]">{dQ > 0 ? `+${dQ}` : dQ} J</span>
                </div>
                <input type="range" min="-800" max="1200" step="50" value={dQ} onChange={(e) => setDQ(parseInt(e.target.value, 10))} />
              </label>

              <label className="block space-y-1.5">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>কৃতকাজ (ΔW)</span>
                  <span className="font-mono font-bold text-[var(--fg)]">{dW > 0 ? `+${dW}` : dW} J</span>
                </div>
                <input type="range" min="-800" max="1200" step="50" value={dW} onChange={(e) => setDW(parseInt(e.target.value, 10))} />
              </label>

              <div className="grid grid-cols-2 gap-1.5">
                <button type="button" onClick={() => { setDQ(-500); setDW(-800); }} className={btnCls(dQ === -500 && dW === -800)}>
                  সংকোচন (+ΔU)
                </button>
                <button type="button" onClick={() => { setDQ(800); setDW(1200); }} className={btnCls(dQ === 800 && dW === 1200)}>
                  বেশি কাজ (−ΔU)
                </button>
              </div>

              <div className="flex justify-between py-1 border-t border-[var(--card-border)]">
                <span className="text-[var(--muted)]">অন্তঃস্থ পরিবর্তন (ΔU)</span>
                <span className={`font-mono font-bold ${dU >= 0 ? 'text-[var(--success)]' : 'text-[var(--danger)]'}`}>
                  {dU > 0 ? `+${dU}` : dU} J
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-1.5">
                <button type="button" onClick={() => setPvMode('cw')} className={btnCls(pvMode === 'cw')}>Clockwise</button>
                <button type="button" onClick={() => setPvMode('ccw')} className={btnCls(pvMode === 'ccw')}>Anticlockwise</button>
                <button type="button" onClick={() => setPvMode('isobar')} className={btnCls(pvMode === 'isobar')}>সমচাপ</button>
              </div>
              <p className="text-[var(--muted)] leading-relaxed">
                {pvMode === 'cw'
                  ? 'Clockwise চক্রে (A→C→B→A) উপরের পথে প্রসারণ (+50 J) ও নিচের পথে সংকোচন (−20 J) হওয়ায় মোট কৃতকাজ ধনাত্মক (+30 J)!'
                  : pvMode === 'ccw'
                    ? 'Anticlockwise চক্রে (A→B→C→A) উপরের পথে সংকোচন (−50 J) ও নিচের পথে প্রসারণ (+20 J) হওয়ায় মোট কৃতকাজ ঋণাত্মক (−30 J)!'
                    : 'সমচাপ প্রসারণে আয়তক্ষেত্রের ক্ষেত্রফলই কৃতকাজ: W = P × ΔV = 30 × (3 − 1) = +60 J।'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
