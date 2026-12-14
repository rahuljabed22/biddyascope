"use client";

import React, { useEffect, useRef, useState } from 'react';

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.6) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 3) return;
  const a = Math.atan2(dy, dx);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  const h = 9;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - h * Math.cos(a - 0.38), y2 - h * Math.sin(a - 0.38));
  ctx.lineTo(x2 - h * Math.cos(a + 0.38), y2 - h * Math.sin(a + 0.38));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function fmtVec(x, y) {
  const sy = y >= 0 ? `+ ${y}ĵ` : `− ${Math.abs(y)}ĵ`;
  return `${x}î ${sy}`;
}

export default function PositionDisplacementSim({ isDark }) {
  const [P, setP] = useState({ x: 2, y: 4 });
  const [Q, setQ] = useState({ x: 6, y: 2 });
  const canvasRef = useRef(null);
  const dragRef = useRef(null);

  const getMetrics = (w, h) => {
    const ox = 46;
    const oy = h - 28;
    const unit = Math.min(Math.min(44, (w - 72) / 8), Math.min(34, (h - 50) / 5));
    return { ox, oy, unit };
  };

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = 215;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const muted = isDark ? '#94a3b8' : '#475569';
      const grid = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)';
      const axis = isDark ? 'rgba(255,255,255,0.32)' : 'rgba(0,0,0,0.32)';
      const pCol = '#3b82f6';
      const qCol = '#f59e0b';
      const dCol = '#10b981';

      const m = getMetrics(w, h);
      const maxX = Math.floor((w - m.ox - 16) / m.unit);
      const maxY = Math.floor((m.oy - 14) / m.unit);

      ctx.strokeStyle = grid;
      ctx.lineWidth = 1;
      for (let i = 0; i <= maxX; i++) {
        const x = m.ox + i * m.unit;
        ctx.beginPath(); ctx.moveTo(x, 12); ctx.lineTo(x, m.oy); ctx.stroke();
        if (i > 0) {
          ctx.fillStyle = muted;
          ctx.font = '12px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(i, x, m.oy + 16);
        }
      }
      for (let j = 0; j <= maxY; j++) {
        const y = m.oy - j * m.unit;
        ctx.beginPath(); ctx.moveTo(m.ox, y); ctx.lineTo(w - 14, y); ctx.stroke();
        if (j > 0) {
          ctx.fillStyle = muted;
          ctx.font = '12px monospace';
          ctx.textAlign = 'right';
          ctx.fillText(j, m.ox - 8, y + 4);
        }
      }

      ctx.strokeStyle = axis;
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(m.ox, m.oy); ctx.lineTo(w - 14, m.oy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(m.ox, m.oy); ctx.lineTo(m.ox, 12); ctx.stroke();

      ctx.fillStyle = muted;
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'right'; ctx.fillText('O(0,0)', m.ox - 5, m.oy + 16);
      ctx.fillText('X', w - 14, m.oy - 6);
      ctx.textAlign = 'left'; ctx.fillText('Y', m.ox + 6, 18);

      const sp = { x: m.ox + P.x * m.unit, y: m.oy - P.y * m.unit };
      const sq = { x: m.ox + Q.x * m.unit, y: m.oy - Q.y * m.unit };

      drawArrow(ctx, m.ox, m.oy, sp.x, sp.y, pCol, 2.6);
      drawArrow(ctx, m.ox, m.oy, sq.x, sq.y, qCol, 2.6);

      const dx = Q.x - P.x;
      const dy = Q.y - P.y;
      if (dx !== 0 || dy !== 0) {
        drawArrow(ctx, sp.x, sp.y, sq.x, sq.y, dCol, 3.2);
        ctx.fillStyle = dCol;
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Δr⃗ = r⃗₂ − r⃗₁', (sp.x + sq.x) / 2, Math.max(16, (sp.y + sq.y) / 2 - 10));
      }

      ctx.font = 'bold 12px sans-serif';
      ctx.fillStyle = pCol; ctx.textAlign = 'right';
      ctx.fillText('r⃗₁', (m.ox + sp.x) / 2 - 8, (m.oy + sp.y) / 2);
      ctx.fillStyle = qCol; ctx.textAlign = 'left';
      ctx.fillText('r⃗₂', (m.ox + sq.x) / 2 + 8, (m.oy + sq.y) / 2 + 12);

      [
        { pt: sp, col: pCol, lbl: `P(${P.x},${P.y})` },
        { pt: sq, col: qCol, lbl: `Q(${Q.x},${Q.y})` },
      ].forEach((item) => {
        ctx.fillStyle = item.col;
        ctx.beginPath(); ctx.arc(item.pt.x, item.pt.y, 7, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = item.col;
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(item.lbl, item.pt.x, Math.max(16, item.pt.y - 12));
      });
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [P, Q, isDark]);

  const dx = Q.x - P.x;
  const dy = Q.y - P.y;
  const dist = Math.hypot(dx, dy);

  return (
    <div className="my-5 rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--card-border)] text-xs sm:text-sm">
        <span className="text-[var(--muted)]">
          বিন্দু <strong className="text-[var(--primary)]">P</strong> ও <strong className="text-[var(--warning)]">Q</strong> আঙুল বা মাউস দিয়ে টেনে সরাও:
        </span>
        <button
          type="button"
          onClick={() => {
            setP({ x: 2, y: 4 });
            setQ({ x: 6, y: 2 });
          }}
          className="min-h-[38px] px-3 rounded-lg text-xs font-semibold border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
        >
          রিসেট
        </button>
      </div>

      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const m = getMetrics(rect.width, rect.height);
          const dP = Math.hypot(x - (m.ox + P.x * m.unit), y - (m.oy - P.y * m.unit));
          const dQ = Math.hypot(x - (m.ox + Q.x * m.unit), y - (m.oy - Q.y * m.unit));
          if (dP < 28 && dP <= dQ) dragRef.current = 'P';
          else if (dQ < 28) dragRef.current = 'Q';
          if (dragRef.current) e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!dragRef.current) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const m = getMetrics(rect.width, rect.height);
          const maxX = Math.max(6, Math.floor((rect.width - m.ox - 20) / m.unit));
          const maxY = Math.max(4, Math.floor((m.oy - 18) / m.unit));
          const gx = Math.max(0, Math.min(maxX, Math.round((e.clientX - rect.left - m.ox) / m.unit)));
          const gy = Math.max(0, Math.min(maxY, Math.round((m.oy - (e.clientY - rect.top)) / m.unit)));
          if (dragRef.current === 'P') setP({ x: gx, y: gy });
          else setQ({ x: gx, y: gy });
        }}
        onPointerUp={() => {
          dragRef.current = null;
        }}
        className="w-full block rounded-xl border border-[var(--card-border)] bg-[var(--card)] cursor-grab"
        style={{ height: 215, touchAction: 'none' }}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
        <div className="px-2.5 py-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-[var(--primary)]">
          r⃗₁ = {fmtVec(P.x, P.y)}
        </div>
        <div className="px-2.5 py-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-[var(--warning)]">
          r⃗₂ = {fmtVec(Q.x, Q.y)}
        </div>
        <div className="px-2.5 py-2 rounded-lg border border-[var(--card-border)] bg-[var(--card)] font-bold text-[var(--success)]">
          {dist === 0 ? 'Δr⃗ = 0⃗ (শূন্য সরণ!)' : `Δr⃗ = ${fmtVec(dx, dy)} (মান ${dist.toFixed(2)})`}
        </div>
      </div>
    </div>
  );
}
