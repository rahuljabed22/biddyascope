"use client";

import React, { memo } from 'react';

const COLORS = {
  primary: 'var(--primary)',
  success: 'var(--success)',
  warning: 'var(--warning)',
  danger: 'var(--danger)',
  purple: 'var(--purple)',
  muted: 'var(--muted)',
  fg: 'var(--fg)',
};

function col(c, fallback = 'var(--primary)') {
  if (!c) return fallback;
  return COLORS[c] || c;
}

// Clip infinite line a*x + b*y + c = 0 to rectangle [xmin, xmax] x [ymin, ymax]
function clipLine(a, b, c, xmin, xmax, ymin, ymax) {
  const pts = [];
  const eps = 1e-9;

  if (Math.abs(b) > eps) {
    const yL = (-c - a * xmin) / b;
    if (yL >= ymin - eps && yL <= ymax + eps) pts.push([xmin, yL]);
    const yR = (-c - a * xmax) / b;
    if (yR >= ymin - eps && yR <= ymax + eps) pts.push([xmax, yR]);
  }
  if (Math.abs(a) > eps) {
    const xB = (-c - b * ymin) / a;
    if (xB >= xmin - eps && xB <= xmax + eps) pts.push([xB, ymin]);
    const xT = (-c - b * ymax) / a;
    if (xT >= xmin - eps && xT <= xmax + eps) pts.push([xT, ymax]);
  }

  // Deduplicate close corner intersections
  const uniq = [];
  for (const p of pts) {
    if (!uniq.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-4)) {
      uniq.push(p);
    }
  }
  if (uniq.length < 2) return null;
  return [uniq[0], uniq[1]];
}

// Compute 1:1 equal-aspect world bounds covering all points/segments/polygons/bounds
function computeViewport(spec, W, H, pad) {
  let xMin = Infinity;
  let xMax = -Infinity;
  let yMin = Infinity;
  let yMax = -Infinity;

  const include = (x, y) => {
    if (Number.isFinite(x) && Number.isFinite(y)) {
      if (x < xMin) xMin = x;
      if (x > xMax) xMax = x;
      if (y < yMin) yMin = y;
      if (y > yMax) yMax = y;
    }
  };

  if (spec.bounds && spec.bounds.length === 4) {
    [xMin, xMax, yMin, yMax] = spec.bounds;
  } else {
    include(0, 0);
    (spec.points || []).forEach((p) => include(p.x, p.y));
    (spec.segments || []).forEach((s) => {
      include(s.from[0], s.from[1]);
      include(s.to[0], s.to[1]);
    });
    (spec.polygons || []).forEach((poly) => {
      poly.pts.forEach(([x, y]) => include(x, y));
    });
    if (!Number.isFinite(xMin)) {
      xMin = -5; xMax = 5; yMin = -4; yMax = 4;
    }
    const spanX = Math.max(4, xMax - xMin);
    const spanY = Math.max(3, yMax - yMin);
    xMin -= spanX * 0.25;
    xMax += spanX * 0.25;
    yMin -= spanY * 0.25;
    yMax += spanY * 0.25;
  }

  const innerW = W - pad * 2;
  const innerH = H - pad * 2;
  const cxW = (xMin + xMax) / 2;
  const cyW = (yMin + yMax) / 2;
  const rawSpanX = Math.max(1e-3, xMax - xMin);
  const rawSpanY = Math.max(1e-3, yMax - yMin);

  // Enforce 1:1 Euclidean aspect ratio so 90° and 45° look exact!
  const scale = Math.min(innerW / rawSpanX, innerH / rawSpanY);
  const halfW = innerW / (2 * scale);
  const halfH = innerH / (2 * scale);

  const vxMin = cxW - halfW;
  const vxMax = cxW + halfW;
  const vyMin = cyW - halfH;
  const vyMax = cyW + halfH;

  const toX = (x) => pad + (x - vxMin) * scale;
  const toY = (y) => H - pad - (y - vyMin) * scale;

  return { vxMin, vxMax, vyMin, vyMax, scale, toX, toY };
}

function niceStep(span) {
  const raw = span / 6;
  const mag = 10 ** Math.floor(Math.log10(Math.max(raw, 1e-3)));
  const norm = raw / mag;
  if (norm <= 1.5) return mag;
  if (norm <= 3.5) return 2 * mag;
  if (norm <= 7.5) return 5 * mag;
  return 10 * mag;
}

const POS_OFFSETS = {
  tr: [6, -6, 'start'],
  tl: [-6, -6, 'end'],
  br: [6, 13, 'start'],
  bl: [-6, 13, 'end'],
  t: [0, -8, 'middle'],
  b: [0, 15, 'middle'],
  r: [7, 4, 'start'],
  l: [-7, 4, 'end'],
};

const GeoPlot = memo(function GeoPlot({ spec }) {
  if (!spec) return null;

  const W = 340;
  const H = 205;
  const pad = 16;
  const { vxMin, vxMax, vyMin, vyMax, toX, toY } = computeViewport(spec, W, H, pad);

  const step = niceStep(Math.max(vxMax - vxMin, vyMax - vyMin));
  const gxStart = Math.ceil(vxMin / step) * step;
  const gyStart = Math.ceil(vyMin / step) * step;
  const gridX = [];
  for (let x = gxStart; x <= vxMax + 1e-6; x += step) {
    if (Math.abs(x) > 1e-6) gridX.push(x);
  }
  const gridY = [];
  for (let y = gyStart; y <= vyMax + 1e-6; y += step) {
    if (Math.abs(y) > 1e-6) gridY.push(y);
  }

  const hasXAxis = vyMin <= 0 && vyMax >= 0;
  const hasYAxis = vxMin <= 0 && vxMax >= 0;
  const ox = toX(0);
  const oy = toY(0);

  return (
    <figure className="my-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--surface)] p-2.5 sm:p-3">
      <div className="w-full flex justify-center">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full max-w-[420px] h-auto block select-none"
          role="img"
          aria-label={spec.caption || 'জ্যামিতিক চিত্র'}
        >
          {/* Subtle Grid */}
          {gridX.map((x, i) => (
            <line
              key={`gx-${i}`}
              x1={toX(x)}
              y1={pad}
              x2={toX(x)}
              y2={H - pad}
              stroke="var(--card-border)"
              strokeWidth="0.7"
              opacity="0.7"
            />
          ))}
          {gridY.map((y, i) => (
            <line
              key={`gy-${i}`}
              x1={pad}
              y1={toY(y)}
              x2={W - pad}
              y2={toY(y)}
              stroke="var(--card-border)"
              strokeWidth="0.7"
              opacity="0.7"
            />
          ))}

          {/* Coordinate Axes */}
          {hasXAxis && (
            <>
              <line x1={pad - 4} y1={oy} x2={W - pad + 4} y2={oy} stroke="var(--muted)" strokeWidth="1.25" />
              <text x={W - pad + 2} y={Math.max(12, oy - 5)} textAnchor="end" fontSize="10.5" fontWeight="700" fill="var(--muted)">
                X
              </text>
            </>
          )}
          {hasYAxis && (
            <>
              <line x1={ox} y1={pad - 4} x2={ox} y2={H - pad + 4} stroke="var(--muted)" strokeWidth="1.25" />
              <text x={Math.min(W - 14, ox + 5)} y={pad + 8} fontSize="10.5" fontWeight="700" fill="var(--muted)">
                Y
              </text>
            </>
          )}
          {hasXAxis && hasYAxis && (
            <text x={Math.max(6, ox - 11)} y={Math.min(H - 4, oy + 12)} fontSize="10" fontWeight="600" fill="var(--muted)">
              O
            </text>
          )}

          {/* Shaded Polygons */}
          {(spec.polygons || []).map((poly, i) => (
            <polygon
              key={`poly-${i}`}
              points={poly.pts.map(([x, y]) => `${toX(x).toFixed(1)},${toY(y).toFixed(1)}`).join(' ')}
              fill={col(poly.fill || 'primary')}
              fillOpacity={poly.opacity ?? 0.14}
              stroke={poly.stroke ? col(poly.stroke) : 'none'}
              strokeWidth={poly.stroke ? 1.5 : 0}
            />
          ))}

          {/* Infinite Straight Lines: ax + by + c = 0 */}
          {(spec.lines || []).map((ln, i) => {
            const clipped = clipLine(ln.a, ln.b, ln.c, vxMin, vxMax, vyMin, vyMax);
            if (!clipped) return null;
            const [[x1, y1], [x2, y2]] = clipped;
            const px1 = toX(x1);
            const py1 = toY(y1);
            const px2 = toX(x2);
            const py2 = toY(y2);
            const strokeCol = col(ln.color || 'primary');

            // Smart label placement along the line (t = 0.25 or 0.72, configurable via ln.t)
            const lt = ln.t ?? 0.72;
            const lx = Math.max(14, Math.min(W - 14, px1 + (px2 - px1) * lt + (ln.dx || 0)));
            const ly = Math.max(14, Math.min(H - 8, py1 + (py2 - py1) * lt + (ln.dy ?? -6)));

            return (
              <g key={`ln-${i}`}>
                <line
                  x1={px1}
                  y1={py1}
                  x2={px2}
                  y2={py2}
                  stroke={strokeCol}
                  strokeWidth={ln.width || 2.1}
                  strokeDasharray={ln.dash ? '5,3' : undefined}
                />
                {ln.label && (
                  <text
                    x={lx}
                    y={ly}
                    textAnchor={ln.anchor || 'middle'}
                    fontSize="10.5"
                    fontWeight="700"
                    fill={strokeCol}
                  >
                    {ln.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Finite Line Segments */}
          {(spec.segments || []).map((seg, i) => {
            const px1 = toX(seg.from[0]);
            const py1 = toY(seg.from[1]);
            const px2 = toX(seg.to[0]);
            const py2 = toY(seg.to[1]);
            const strokeCol = col(seg.color || 'success');
            const mx = (px1 + px2) / 2 + (seg.dx || 0);
            const my = (py1 + py2) / 2 + (seg.dy ?? -6);
            return (
              <g key={`seg-${i}`}>
                <line
                  x1={px1}
                  y1={py1}
                  x2={px2}
                  y2={py2}
                  stroke={strokeCol}
                  strokeWidth={seg.width || 2.2}
                  strokeDasharray={seg.dash ? '4,3' : undefined}
                />
                {seg.label && (
                  <text x={mx} y={my} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={strokeCol}>
                    {seg.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Right Angle Markers (pixel-space exact squares) */}
          {(spec.rightAngles || []).map((ra, i) => {
            const vx = toX(ra.v[0]);
            const vy = toY(ra.v[1]);
            const d1x = toX(ra.p1[0]) - vx;
            const d1y = toY(ra.p1[1]) - vy;
            const d2x = toX(ra.p2[0]) - vx;
            const d2y = toY(ra.p2[1]) - vy;
            const n1 = Math.hypot(d1x, d1y) || 1;
            const n2 = Math.hypot(d2x, d2y) || 1;
            const s = ra.size || 8.5;
            const u1x = (d1x / n1) * s;
            const u1y = (d1y / n1) * s;
            const u2x = (d2x / n2) * s;
            const u2y = (d2y / n2) * s;
            const path = `M ${vx + u1x} ${vy + u1y} L ${vx + u1x + u2x} ${vy + u1y + u2y} L ${vx + u2x} ${vy + u2y}`;
            return <path key={`ra-${i}`} d={path} fill="none" stroke={col(ra.color || 'danger')} strokeWidth="1.4" />;
          })}

          {/* Angle Arcs (counter-clockwise math degrees) */}
          {(spec.angles || []).map((ang, i) => {
            const vx = toX(ang.v[0]);
            const vy = toY(ang.v[1]);
            const r = ang.r || 20;
            const a1 = (ang.deg1 * Math.PI) / 180;
            const a2 = (ang.deg2 * Math.PI) / 180;
            const sx = vx + r * Math.cos(a1);
            const sy = vy - r * Math.sin(a1);
            const ex = vx + r * Math.cos(a2);
            const ey = vy - r * Math.sin(a2);
            let sweep = ang.deg2 - ang.deg1;
            while (sweep < 0) sweep += 360;
            const largeArc = sweep > 180 ? 1 : 0;
            const mid = a1 + ((sweep * Math.PI) / 180) / 2;
            const lx = vx + (r + 12) * Math.cos(mid);
            const ly = vy - (r + 12) * Math.sin(mid) + 3.5;
            const strokeCol = col(ang.color || 'warning');
            return (
              <g key={`ang-${i}`}>
                <path
                  d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 ${largeArc} 0 ${ex.toFixed(1)} ${ey.toFixed(1)}`}
                  fill="none"
                  stroke={strokeCol}
                  strokeWidth="1.8"
                />
                {ang.label && (
                  <text x={lx} y={ly} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={strokeCol}>
                    {ang.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Plotted Points with Collision-Safe Clamped Labels */}
          {(spec.points || []).map((pt, i) => {
            const px = toX(pt.x);
            const py = toY(pt.y);
            const ptCol = col(pt.color || 'danger');
            const [oxL, oyL, anchor] = POS_OFFSETS[pt.pos || 'tr'] || POS_OFFSETS.tr;
            const lx = Math.max(8, Math.min(W - 8, px + oxL));
            const ly = Math.max(12, Math.min(H - 5, py + oyL));
            return (
              <g key={`pt-${i}`}>
                <circle cx={px} cy={py} r={pt.r || 4} fill={ptCol} stroke="var(--surface)" strokeWidth="1.4" />
                {pt.label && (
                  <text x={lx} y={ly} textAnchor={anchor} fontSize="10.5" fontWeight="700" fill="var(--fg)">
                    {pt.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      {spec.caption && (
        <figcaption className="text-[11px] sm:text-xs text-center text-[var(--muted)] mt-1.5 leading-snug">
          {spec.caption}
        </figcaption>
      )}
    </figure>
  );
});

export default GeoPlot;
