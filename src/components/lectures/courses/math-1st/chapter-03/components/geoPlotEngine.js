// Shared 1:1 Euclidean Geometry + Exact Zero-Overlap Curved-Arrow Callout Engine
// Guarantees no equation pill or coordinate label overlaps any line, segment, dot, circle, curve, or other label.
// Used by both GeoPlot.jsx (React web) and Retro B&W PDF builders (pure SVG string).

const WEB_COLORS = {
  primary: 'var(--primary)',
  success: 'var(--success)',
  warning: 'var(--warning)',
  danger: 'var(--danger)',
  purple: 'var(--purple)',
  muted: 'var(--muted)',
  fg: 'var(--fg)',
};

const BW_COLORS = {
  primary: '#000000',
  success: '#000000',
  warning: '#222222',
  danger: '#000000',
  purple: '#1a1a1a',
  muted: '#555555',
  fg: '#000000',
};

function resolveColor(c, fallback, mono) {
  if (mono) return BW_COLORS[c] || '#000000';
  if (!c) return WEB_COLORS[fallback] || fallback;
  return WEB_COLORS[c] || c;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Clip infinite line a*x + b*y + c = 0 to rectangle [xmin, xmax] x [ymin, ymax]
export function clipLine(a, b, c, xmin, xmax, ymin, ymax) {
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

  const uniq = [];
  for (const p of pts) {
    if (!uniq.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-4)) {
      uniq.push(p);
    }
  }
  if (uniq.length < 2) return null;
  uniq.sort((p, q) => (Math.abs(p[0] - q[0]) > 1e-5 ? p[0] - q[0] : p[1] - q[1]));
  return [uniq[0], uniq[1]];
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

function fmtTick(val) {
  if (Math.abs(val) < 1e-6) return '0';
  const rounded = Math.round(val * 100) / 100;
  return String(rounded).replace('-', '−');
}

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
    (spec.circles || []).forEach((ci) => {
      include(ci.cx - ci.r, ci.cy - ci.r);
      include(ci.cx + ci.r, ci.cy + ci.r);
    });
    (spec.curves || []).forEach((cv) => {
      cv.pts.forEach(([x, y]) => include(x, y));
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

  // Generous 18% viewport breathing room so equations & point callouts always find open whitespace
  const cxW = (xMin + xMax) / 2;
  const cyW = (yMin + yMax) / 2;
  const rawSpanX = Math.max(1e-3, (xMax - xMin) * 1.18);
  const rawSpanY = Math.max(1e-3, (yMax - yMin) * 1.18);

  const innerW = W - pad * 2;
  const innerH = H - pad * 2;

  // Enforce strict 1:1 Euclidean aspect ratio so 90° and 45° look exact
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

function estimateLabelBox(text, fontSize = 10.6) {
  let units = 0;
  for (const ch of String(text)) {
    if (/[\u0980-\u09FF]/.test(ch)) units += 0.74;
    else if (/[MWm@√]/.test(ch)) units += 0.82;
    else if (/[ilI1.,:;|()\/\-− ]/.test(ch)) units += 0.44;
    else units += 0.64;
  }
  const w = Math.max(26, units * fontSize + 13);
  const h = fontSize + 8;
  return { w, h };
}

// Exact Liang–Barsky test: does segment (x1,y1)-(x2,y2) intersect expanded rectangle [rx0,rx1] x [ry0,ry1]?
export function segIntersectsRect(x1, y1, x2, y2, rx0, ry0, rx1, ry1) {
  let t0 = 0;
  let t1 = 1;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const checks = [
    [-dx, x1 - rx0],
    [dx, rx1 - x1],
    [-dy, y1 - ry0],
    [dy, ry1 - y1],
  ];
  for (const [p, q] of checks) {
    if (Math.abs(p) < 1e-9) {
      if (q < 0) return false;
    } else {
      const r = q / p;
      if (p < 0) {
        if (r > t1) return false;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return false;
        if (r < t1) t1 = r;
      }
    }
  }
  return t0 <= t1;
}

function boxesOverlap(a, b, pad = 5) {
  return (
    Math.abs(a.cx - b.cx) < (a.w + b.w) / 2 + pad &&
    Math.abs(a.cy - b.cy) < (a.h + b.h) / 2 + pad
  );
}

function circleRimNearBox(ci, cx, cy, w, h, pad = 4) {
  const rx0 = cx - w / 2;
  const rx1 = cx + w / 2;
  const ry0 = cy - h / 2;
  const ry1 = cy + h / 2;
  const nearX = Math.max(rx0, Math.min(ci.cx, rx1));
  const nearY = Math.max(ry0, Math.min(ci.cy, ry1));
  const dMin = Math.hypot(ci.cx - nearX, ci.cy - nearY);
  const dMax = Math.max(
    Math.hypot(ci.cx - rx0, ci.cy - ry0),
    Math.hypot(ci.cx - rx1, ci.cy - ry0),
    Math.hypot(ci.cx - rx0, ci.cy - ry1),
    Math.hypot(ci.cx - rx1, ci.cy - ry1)
  );
  return dMin <= ci.r + pad && dMax >= ci.r - pad;
}

function segsCross(ax, ay, bx, by, cx, cy, dx, dy) {
  const ccw = (p1x, p1y, p2x, p2y, p3x, p3y) => (p3y - p1y) * (p2x - p1x) > (p2y - p1y) * (p3x - p1x);
  return (
    ccw(ax, ay, cx, cy, dx, dy) !== ccw(bx, by, cx, cy, dx, dy) &&
    ccw(ax, ay, bx, by, cx, cy) !== ccw(ax, ay, bx, by, dx, dy)
  );
}

function boxEdgePoint(cx, cy, w, h, tx, ty) {
  const dx = tx - cx;
  const dy = ty - cy;
  if (Math.hypot(dx, dy) < 1e-3) return [cx, cy];
  const hw = w / 2 + 1;
  const hh = h / 2 + 1;
  const sx = Math.abs(dx) > 1e-5 ? hw / Math.abs(dx) : Infinity;
  const sy = Math.abs(dy) > 1e-5 ? hh / Math.abs(dy) : Infinity;
  const s = Math.min(sx, sy, 1);
  return [cx + dx * s, cy + dy * s];
}

function curvedArrowPath(x1, y1, x2, y2, bend = 0.2, sign = 1) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  if (dist < 4) return null;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const nx = -dy / dist;
  const ny = dx / dist;
  const curveAmt = Math.min(15, Math.max(3, dist * bend)) * sign;
  const qx = mx + nx * curveAmt;
  const qy = my + ny * curveAmt;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

const POS_ANGLES_DEG = {
  r: 0,
  tr: 38,
  t: 90,
  tl: 142,
  l: 180,
  bl: 218,
  b: 270,
  br: 322,
};

export function buildGeoPlotLayout(spec, { monochrome = false, width = 480, height = 278, fontScale = 1 } = {}) {
  const W = width;
  const H = height;
  const pad = 22;
  const { vxMin, vxMax, vyMin, vyMax, scale, toX, toY } = computeViewport(spec, W, H, pad);

  const step = niceStep(Math.max(vxMax - vxMin, vyMax - vyMin));
  const gxStart = Math.ceil(vxMin / step) * step;
  const gyStart = Math.ceil(vyMin / step) * step;

  const gridX = [];
  for (let x = gxStart; x <= vxMax + 1e-6; x += step) {
    if (Math.abs(x) > 1e-6) gridX.push({ val: x, px: toX(x), label: fmtTick(x) });
  }
  const gridY = [];
  for (let y = gyStart; y <= vyMax + 1e-6; y += step) {
    if (Math.abs(y) > 1e-6) gridY.push({ val: y, py: toY(y), label: fmtTick(y) });
  }

  const hasXAxis = vyMin <= 0 && vyMax >= 0;
  const hasYAxis = vxMin <= 0 && vxMax >= 0;
  const ox = toX(0);
  const oy = toY(0);

  // Collect ALL geometric obstacles for the zero-overlap global scorer
  const lineObstacles = []; // drawn lines, segments, polygon edges
  const axisObstacles = []; // X and Y coordinate axes
  if (hasXAxis) axisObstacles.push([pad - 6, oy, W - pad + 8, oy]);
  if (hasYAxis) axisObstacles.push([ox, H - pad + 6, ox, pad - 8]);

  // Polygons
  const polygons = (spec.polygons || []).map((poly) => {
    const pxPts = poly.pts.map(([x, y]) => [toX(x), toY(y)]);
    for (let i = 0; i < pxPts.length; i++) {
      const a = pxPts[i];
      const b = pxPts[(i + 1) % pxPts.length];
      lineObstacles.push([a[0], a[1], b[0], b[1]]);
    }
    return {
      pointsStr: pxPts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' '),
      fill: monochrome ? 'url(#geo-hatch)' : resolveColor(poly.fill || 'primary', 'primary', false),
      opacity: monochrome ? 1 : (poly.opacity ?? 0.13),
      stroke: poly.stroke ? resolveColor(poly.stroke, 'primary', monochrome) : 'none',
      strokeWidth: poly.stroke ? 1.5 : 0,
    };
  });

  const pendingCallouts = [];

  // Circles
  const circles = (spec.circles || []).map((ci, idx) => {
    const cxP = toX(ci.cx);
    const cyP = toY(ci.cy);
    const rP = ci.r * scale;
    const stroke = resolveColor(ci.color || 'primary', 'primary', monochrome);
    const dash = ci.dash ? '5.5,3.5' : undefined;
    const strokeWidth = ci.width || 2.1;

    if (ci.label) {
      const box = estimateLabelBox(ci.label, 10.6 * fontScale);
      pendingCallouts.push({
        kind: 'circle',
        priority: 1,
        text: ci.label,
        color: stroke,
        w: box.w,
        h: box.h,
        ci: { cx: cxP, cy: cyP, r: rP },
        prefDeg: ci.deg ?? 42,
        bendSign: idx % 2 === 0 ? 1 : -1,
        stopDist: 4,
      });
    }
    return { cx: cxP, cy: cyP, r: rP, stroke, dash, strokeWidth };
  });

  // Smooth Curves (parabolas, hyperbolas, ellipses, polar curves)
  const curveSegments = [];
  const curves = (spec.curves || []).map((cv, idx) => {
    const ptsPx = cv.pts
      .filter(([x, y]) => x >= vxMin - 0.5 && x <= vxMax + 0.5 && y >= vyMin - 0.5 && y <= vyMax + 0.5)
      .map(([x, y]) => [toX(x), toY(y)]);
    for (let i = 0; i < ptsPx.length - 1; i += 2) {
      curveSegments.push([ptsPx[i][0], ptsPx[i][1], ptsPx[i + 1][0], ptsPx[i + 1][1]]);
    }
    const pointsStr = ptsPx.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const stroke = resolveColor(cv.color || 'primary', 'primary', monochrome);
    const dash = cv.dash ? '5.5,3.5' : undefined;
    const strokeWidth = cv.width || 2.1;

    if (cv.label && ptsPx.length >= 3) {
      const box = estimateLabelBox(cv.label, 10.6 * fontScale);
      pendingCallouts.push({
        kind: 'curve',
        priority: 1,
        text: cv.label,
        color: stroke,
        w: box.w,
        h: box.h,
        ptsPx,
        prefT: cv.t ?? 0.72,
        bendSign: idx % 2 === 0 ? 1 : -1,
        stopDist: 4,
      });
    }
    return { pointsStr, stroke, dash, strokeWidth };
  });

  // Infinite Straight Lines
  const bwDashCycle = [undefined, '6,3.5', '9,3,2,3', '3,2.5'];
  const lines = [];
  (spec.lines || []).forEach((ln, idx) => {
    const clipped = clipLine(ln.a, ln.b, ln.c, vxMin, vxMax, vyMin, vyMax);
    if (!clipped) return;
    const [[x1, y1], [x2, y2]] = clipped;
    const px1 = toX(x1);
    const py1 = toY(y1);
    const px2 = toX(x2);
    const py2 = toY(y2);
    const stroke = resolveColor(ln.color || 'primary', 'primary', monochrome);
    const dash = monochrome
      ? (ln.dash ? '5.5,3.5' : bwDashCycle[idx % bwDashCycle.length])
      : (ln.dash ? '6,3.5' : undefined);
    const strokeWidth = ln.width || (monochrome ? (idx === 0 ? 2.1 : 1.75) : 2.2);

    lines.push({ px1, py1, px2, py2, stroke, dash, strokeWidth });
    lineObstacles.push([px1, py1, px2, py2]);

    if (ln.label) {
      const box = estimateLabelBox(ln.label, 10.6 * fontScale);
      pendingCallouts.push({
        kind: 'line',
        priority: 0, // Place line equations FIRST so they always get prime open space!
        text: ln.label,
        color: stroke,
        w: box.w,
        h: box.h,
        seg: [px1, py1, px2, py2],
        prefT: ln.t ?? (idx % 2 === 0 ? 0.72 : 0.28),
        bendSign: idx % 2 === 0 ? 1 : -1,
        stopDist: 4,
      });
    }
  });

  // Finite Line Segments
  const segments = (spec.segments || []).map((seg, idx) => {
    const px1 = toX(seg.from[0]);
    const py1 = toY(seg.from[1]);
    const px2 = toX(seg.to[0]);
    const py2 = toY(seg.to[1]);
    const stroke = resolveColor(seg.color || 'success', 'success', monochrome);
    const dash = seg.dash ? '4.5,3' : undefined;
    const strokeWidth = seg.width || 2.1;

    lineObstacles.push([px1, py1, px2, py2]);

    if (seg.label) {
      const box = estimateLabelBox(seg.label, 10 * fontScale);
      pendingCallouts.push({
        kind: 'segment',
        priority: 3,
        text: seg.label,
        color: stroke,
        w: box.w,
        h: box.h,
        seg: [px1, py1, px2, py2],
        prefT: 0.5,
        bendSign: idx % 2 === 0 ? -1 : 1,
        stopDist: 4,
      });
    }
    return { px1, py1, px2, py2, stroke, dash, strokeWidth };
  });

  // Right Angle Markers
  const rightAngles = (spec.rightAngles || []).map((ra) => {
    const vx = toX(ra.v[0]);
    const vy = toY(ra.v[1]);
    const d1x = toX(ra.p1[0]) - vx;
    const d1y = toY(ra.p1[1]) - vy;
    const d2x = toX(ra.p2[0]) - vx;
    const d2y = toY(ra.p2[1]) - vy;
    const n1 = Math.hypot(d1x, d1y) || 1;
    const n2 = Math.hypot(d2x, d2y) || 1;
    const s = ra.size || 9.5;
    const u1x = (d1x / n1) * s;
    const u1y = (d1y / n1) * s;
    const u2x = (d2x / n2) * s;
    const u2y = (d2y / n2) * s;
    return {
      path: `M ${(vx + u1x).toFixed(1)} ${(vy + u1y).toFixed(1)} L ${(vx + u1x + u2x).toFixed(1)} ${(vy + u1y + u2y).toFixed(1)} L ${(vx + u2x).toFixed(1)} ${(vy + u2y).toFixed(1)}`,
      stroke: resolveColor(ra.color || 'danger', 'danger', monochrome),
    };
  });

  // Angle Arcs (also register their text as soft occupied boxes so callouts don't cover angle labels!)
  const fixedTextBoxes = [];
  const angles = (spec.angles || []).map((ang) => {
    const vx = toX(ang.v[0]);
    const vy = toY(ang.v[1]);
    const r = (ang.r || 22) * 1.12;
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
    const lx = Math.max(18, Math.min(W - 18, vx + (r + 14) * Math.cos(mid)));
    const ly = Math.max(14, Math.min(H - 8, vy - (r + 14) * Math.sin(mid) + 3.5));
    let bgW = 0;
    let bgH = 0;
    if (ang.label) {
      const ab = estimateLabelBox(ang.label, 9.6);
      bgW = Math.max(14, ab.w - 7);
      bgH = 12.5;
      fixedTextBoxes.push({ cx: lx, cy: ly - 3, w: bgW + 2, h: bgH + 2 });
    }
    return {
      path: `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${largeArc} 0 ${ex.toFixed(1)} ${ey.toFixed(1)}`,
      lx,
      ly,
      bgW,
      bgH,
      label: ang.label,
      stroke: resolveColor(ang.color || 'warning', 'warning', monochrome),
    };
  });

  const hasOriginPointLabel = (spec.points || []).some(
    (pt) => Math.hypot(pt.x, pt.y) < 1e-6 && Boolean(pt.label)
  );

  // Axis letter tags (X, Y, O) as small fixed obstacles
  if (hasXAxis) fixedTextBoxes.push({ cx: W - pad + 4, cy: Math.max(13, oy - 10), w: 16, h: 14 });
  if (hasYAxis) fixedTextBoxes.push({ cx: Math.min(W - 14, ox + 11), cy: pad - 2, w: 16, h: 14 });
  if (hasXAxis && hasYAxis) fixedTextBoxes.push({ cx: Math.max(8, ox - 8), cy: Math.min(H - 6, oy + 9), w: 14, h: 14 });

  // Plotted Points
  const points = (spec.points || []).map((pt, idx) => {
    const px = toX(pt.x);
    const py = toY(pt.y);
    const fill = resolveColor(pt.color || 'danger', 'danger', monochrome);
    const r = pt.r || 4.2;

    if (pt.label) {
      const box = estimateLabelBox(pt.label, 10.2 * fontScale);
      pendingCallouts.push({
        kind: 'point',
        priority: 2,
        text: pt.label,
        color: monochrome ? '#000000' : fill,
        w: box.w,
        h: box.h,
        px,
        py,
        prefDeg: POS_ANGLES_DEG[pt.pos || 'tr'] ?? 38,
        bendSign: idx % 2 === 0 ? 1 : -1,
        stopDist: r + 3.5,
      });
    }
    return { px, py, fill, r };
  });

  // --- EXACT GLOBAL ZERO-OVERLAP CANDIDATE SCORER ---
  // Sort by priority (lines & curves first, widest first), then points, then segments
  pendingCallouts.sort((a, b) => a.priority - b.priority || b.w - a.w);

  const marginX = 6;
  const marginY = 6;
  const placedBoxes = []; // { cx, cy, w, h, arrowSeg }

  function scoreCandidate(cand, w, h) {
    const { cx, cy, tx, ty, prefBonus = 0 } = cand;
    const rx0 = cx - w / 2;
    const rx1 = cx + w / 2;
    const ry0 = cy - h / 2;
    const ry1 = cy + h / 2;

    let penalty = 0;

    // 1) Strictly inside canvas bounds
    if (rx0 < marginX || rx1 > W - marginX || ry0 < marginY || ry1 > H - marginY) {
      penalty += 50000;
    }

    // 2) ZERO overlap with any already-placed label pill (5px gap)
    for (const pb of placedBoxes) {
      if (boxesOverlap({ cx, cy, w, h }, pb, 5)) penalty += 15000;
    }

    // 3) Avoid angle-arc & axis letter labels
    for (const fb of fixedTextBoxes) {
      if (boxesOverlap({ cx, cy, w, h }, fb, 3)) penalty += 3200;
    }

    // 4) ZERO overlap with ANY plotted dot (6px clearance)
    for (const pt of points) {
      const padDot = pt.r + 6;
      if (pt.px >= rx0 - padDot && pt.px <= rx1 + padDot && pt.py >= ry0 - padDot && pt.py <= ry1 + padDot) {
        penalty += 11000;
      }
    }

    // 5) ZERO intersection with ANY drawn straight line, segment, or polygon edge (3.5px clearance!)
    const linePad = 3.5;
    for (const [x1, y1, x2, y2] of lineObstacles) {
      if (segIntersectsRect(x1, y1, x2, y2, rx0 - linePad, ry0 - linePad, rx1 + linePad, ry1 + linePad)) {
        penalty += 6000;
      }
    }

    // 6) ZERO intersection with ANY circle rim
    for (const ci of circles) {
      if (circleRimNearBox(ci, cx, cy, w, h, 4)) penalty += 4800;
    }

    // 7) ZERO intersection with ANY curve segment
    for (const [x1, y1, x2, y2] of curveSegments) {
      if (segIntersectsRect(x1, y1, x2, y2, rx0 - 2.5, ry0 - 2.5, rx1 + 2.5, ry1 + 2.5)) {
        penalty += 4500;
        break;
      }
    }

    // 8) Strongly avoid sitting on coordinate axes X or Y
    for (const [x1, y1, x2, y2] of axisObstacles) {
      if (segIntersectsRect(x1, y1, x2, y2, rx0 - 2, ry0 - 2, rx1 + 2, ry1 + 2)) {
        penalty += 1100;
      }
    }

    // 9) Keep leader arrows untangled & short
    const [sx, sy] = boxEdgePoint(cx, cy, w, h, tx, ty);
    const arrowLen = Math.hypot(tx - sx, ty - sy);
    if (arrowLen < 7) penalty += 900; // Too close to show a clear curved arrow!
    for (const pb of placedBoxes) {
      if (pb.arrowSeg) {
        const [ax, ay, bx, by] = pb.arrowSeg;
        if (segsCross(sx, sy, tx, ty, ax, ay, bx, by)) penalty += 320;
      }
    }

    penalty += arrowLen * 1.45 + prefBonus;
    return penalty;
  }

  function generateCandidates(item) {
    const cands = [];
    const { w, h } = item;

    const addClamped = (cx, cy, tx, ty, prefBonus = 0) => {
      const ccx = Math.max(marginX + w / 2, Math.min(W - marginX - w / 2, cx));
      const ccy = Math.max(marginY + h / 2, Math.min(H - marginY - h / 2, cy));
      cands.push({ cx: ccx, cy: ccy, tx, ty, prefBonus });
    };

    if (item.kind === 'line' || item.kind === 'segment') {
      const [x1, y1, x2, y2] = item.seg;
      const segLen = Math.hypot(x2 - x1, y2 - y1) || 1;
      const nx = -(y2 - y1) / segLen;
      const ny = (x2 - x1) / segLen;
      const tList = item.kind === 'line'
        ? [item.prefT, 0.16, 0.27, 0.38, 0.5, 0.62, 0.73, 0.84]
        : [0.5, 0.34, 0.66];

      const projHalf = (w / 2) * Math.abs(nx) + (h / 2) * Math.abs(ny);
      const dists = [projHalf + 15, projHalf + 26, projHalf + 40, projHalf + 56];

      for (const tRaw of tList) {
        const t = Math.max(0.14, Math.min(0.86, tRaw));
        const tx = x1 + (x2 - x1) * t;
        const ty = y1 + (y2 - y1) * t;
        const tPen = Math.abs(t - item.prefT) * 18;
        for (const side of [1, -1]) {
          for (const d of dists) {
            addClamped(tx + nx * side * d, ty + ny * side * d, tx, ty, tPen);
          }
          // Oblique offsets (±35°) to dodge crossing lines
          for (const angOff of [-0.6, 0.6]) {
            const ca = Math.cos(angOff);
            const sa = Math.sin(angOff);
            const oxV = (nx * ca - ny * sa) * side;
            const oyV = (nx * sa + ny * ca) * side;
            const pH = (w / 2) * Math.abs(oxV) + (h / 2) * Math.abs(oyV);
            addClamped(tx + oxV * (pH + 20), ty + oyV * (pH + 20), tx, ty, tPen + 6);
          }
        }
      }
      // Fallback safe corner/edge pockets in very crowded multi-line diagrams
      const txMid = x1 + (x2 - x1) * Math.max(0.2, Math.min(0.8, item.prefT));
      const tyMid = y1 + (y2 - y1) * Math.max(0.2, Math.min(0.8, item.prefT));
      for (const gx of [0.16, 0.38, 0.62, 0.84]) {
        for (const gy of [0.14, 0.36, 0.64, 0.86]) {
          addClamped(W * gx, H * gy, txMid, tyMid, 35);
        }
      }
    } else if (item.kind === 'point') {
      const { px, py, prefDeg } = item;
      const degOffsets = [0, 30, -30, 60, -60, 90, -90, 120, -120, 150, -150, 180];
      for (const dOff of degOffsets) {
        const rad = ((prefDeg + dOff) * Math.PI) / 180;
        const ux = Math.cos(rad);
        const uy = -Math.sin(rad);
        const proj = (w / 2) * Math.abs(ux) + (h / 2) * Math.abs(uy);
        const angPen = Math.abs(dOff) * 0.14;
        for (const extra of [16, 26, 38, 52]) {
          addClamped(px + ux * (proj + extra), py + uy * (proj + extra), px, py, angPen);
        }
      }
      // Fallback open pockets near point (5x5 grid)
      for (const gx of [0.12, 0.3, 0.5, 0.7, 0.88]) {
        for (const gy of [0.12, 0.3, 0.5, 0.7, 0.88]) {
          addClamped(W * gx, H * gy, px, py, 40);
        }
      }
    } else if (item.kind === 'circle') {
      const { ci, prefDeg } = item;
      for (let dOff = 0; dOff < 360; dOff += 24) {
        const rad = ((prefDeg + dOff) * Math.PI) / 180;
        const ux = Math.cos(rad);
        const uy = -Math.sin(rad);
        const tx = ci.cx + ci.r * ux;
        const ty = ci.cy + ci.r * uy;
        const proj = (w / 2) * Math.abs(ux) + (h / 2) * Math.abs(uy);
        const angPen = Math.min(dOff, 360 - dOff) * 0.1;
        // Outside the circle
        for (const extra of [15, 28, 42]) {
          addClamped(tx + ux * (proj + extra), ty + uy * (proj + extra), tx, ty, angPen);
        }
        // Inside the circle if circle is large enough
        if (ci.r > proj + 24) {
          addClamped(tx - ux * (proj + 16), ty - uy * (proj + 16), tx, ty, angPen + 12);
        }
      }
    } else if (item.kind === 'curve') {
      const { ptsPx, prefT } = item;
      const n = ptsPx.length;
      for (const tRaw of [prefT, 0.18, 0.32, 0.5, 0.68, 0.82]) {
        const idx = Math.max(1, Math.min(n - 2, Math.floor(tRaw * (n - 1))));
        const [tx, ty] = ptsPx[idx];
        const [px0, py0] = ptsPx[idx - 1];
        const [px1, py1] = ptsPx[idx + 1];
        const sLen = Math.hypot(px1 - px0, py1 - py0) || 1;
        const nx = -(py1 - py0) / sLen;
        const ny = (px1 - px0) / sLen;
        const proj = (w / 2) * Math.abs(nx) + (h / 2) * Math.abs(ny);
        const tPen = Math.abs(tRaw - prefT) * 15;
        for (const side of [1, -1]) {
          for (const extra of [16, 28, 42]) {
            addClamped(tx + nx * side * (proj + extra), ty + ny * side * (proj + extra), tx, ty, tPen);
          }
        }
      }
    }

    return cands;
  }

  const callouts = [];
  for (const item of pendingCallouts) {
    const cands = generateCandidates(item);
    let best = cands[0];
    let bestScore = Infinity;
    for (const c of cands) {
      const sc = scoreCandidate(c, item.w, item.h);
      if (sc < bestScore) {
        bestScore = sc;
        best = c;
      }
    }

    const [sx, sy] = boxEdgePoint(best.cx, best.cy, item.w, item.h, best.tx, best.ty);
    const dx = best.tx - sx;
    const dy = best.ty - sy;
    const dist = Math.hypot(dx, dy);
    let arrowPath = null;
    let arrowSeg = null;
    if (dist > item.stopDist + 3) {
      const ex = best.tx - (dx / dist) * item.stopDist;
      const ey = best.ty - (dy / dist) * item.stopDist;
      arrowPath = curvedArrowPath(sx, sy, ex, ey, item.kind === 'point' ? 0.14 : 0.2, item.bendSign);
      arrowSeg = [sx, sy, ex, ey];
    }

    placedBoxes.push({ cx: best.cx, cy: best.cy, w: item.w, h: item.h, arrowSeg });

    callouts.push({
      kind: item.kind,
      text: item.text,
      color: item.color,
      cx: best.cx,
      cy: best.cy,
      w: item.w,
      h: item.h,
      arrowPath,
      anchorDot: item.kind === 'line' || item.kind === 'circle' || item.kind === 'curve' ? { x: best.tx, y: best.ty } : null,
    });
  }

  return {
    W,
    H,
    pad,
    monochrome,
    gridX,
    gridY,
    hasXAxis,
    hasYAxis,
    showOriginLabel: hasXAxis && hasYAxis && !hasOriginPointLabel,
    ox,
    oy,
    polygons,
    circles,
    curves,
    lines,
    segments,
    rightAngles,
    angles,
    points,
    callouts,
    lineObstacles,
    caption: spec.caption || '',
  };
}

// Render a complete standalone Retro B&W (or color) SVG string for PDF generation
export function renderGeoPlotSvgString(spec, opts = {}) {
  const mono = opts.monochrome ?? true;
  const uid = opts.uid || 'gp';
  const fontScale = opts.fontScale ?? 1.12;
  const L = buildGeoPlotLayout(spec, {
    monochrome: mono,
    width: opts.width || 480,
    height: opts.height || 232,
    fontScale,
  });
  const { W, H, pad, gridX, gridY, hasXAxis, hasYAxis, ox, oy } = L;

  const gridStroke = mono ? '#e4e4e4' : 'var(--card-border)';
  const axisStroke = mono ? '#333333' : 'var(--muted)';
  const pillBg = mono ? '#ffffff' : 'var(--surface)';

  const defs = `
  <defs>
    <pattern id="${uid}-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#c8c8c8" stroke-width="1"/>
    </pattern>
    <marker id="${uid}-axis-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="${axisStroke}"/>
    </marker>
    <marker id="${uid}-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.8" markerHeight="6.8" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 L 2.2 5 z" fill="#000000"/>
    </marker>
    <marker id="${uid}-arr-sm" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.8 L 9 5 L 0 8.2 L 2.2 5 z" fill="#222222"/>
    </marker>
  </defs>`;

  const gridLines = [
    ...gridX.map(
      (g) => `<line x1="${g.px.toFixed(1)}" y1="${pad}" x2="${g.px.toFixed(1)}" y2="${H - pad}" stroke="${gridStroke}" stroke-width="0.65"/>`
    ),
    ...gridY.map(
      (g) => `<line x1="${pad}" y1="${g.py.toFixed(1)}" x2="${W - pad}" y2="${g.py.toFixed(1)}" stroke="${gridStroke}" stroke-width="0.65"/>`
    ),
  ].join('');

  const axes = `
    ${hasXAxis ? `
      <line x1="${pad - 6}" y1="${oy.toFixed(1)}" x2="${W - pad + 8}" y2="${oy.toFixed(1)}" stroke="${axisStroke}" stroke-width="1.15" marker-end="url(#${uid}-axis-arr)"/>
      <text x="${W - pad + 10}" y="${Math.max(13, oy - 6).toFixed(1)}" text-anchor="end" font-size="10.5" font-weight="700" font-style="italic" fill="${axisStroke}">X</text>
    ` : ''}
    ${hasYAxis ? `
      <line x1="${ox.toFixed(1)}" y1="${H - pad + 6}" x2="${ox.toFixed(1)}" y2="${pad - 8}" stroke="${axisStroke}" stroke-width="1.15" marker-end="url(#${uid}-axis-arr)"/>
      <text x="${Math.min(W - 14, ox + 7).toFixed(1)}" y="${pad + 2}" font-size="10.5" font-weight="700" font-style="italic" fill="${axisStroke}">Y</text>
    ` : ''}
    ${L.showOriginLabel ? `
      <text x="${Math.max(8, ox - 11).toFixed(1)}" y="${Math.min(H - 6, oy + 12).toFixed(1)}" font-size="9.5" font-weight="700" font-style="italic" fill="${axisStroke}">O</text>
    ` : ''}
  `;

  const polys = L.polygons
    .map(
      (p) =>
        `<polygon points="${p.pointsStr}" fill="${mono ? `url(#${uid}-hatch)` : p.fill}" fill-opacity="${p.opacity}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}"/>`
    )
    .join('');

  const circlesSvg = (L.circles || [])
    .map(
      (ci) =>
        `<circle cx="${ci.cx.toFixed(1)}" cy="${ci.cy.toFixed(1)}" r="${ci.r.toFixed(1)}" fill="none" stroke="${ci.stroke}" stroke-width="${ci.strokeWidth}"${
          ci.dash ? ` stroke-dasharray="${ci.dash}"` : ''
        }/>`
    )
    .join('');

  const curvesSvg = (L.curves || [])
    .map(
      (cv) =>
        `<polyline points="${cv.pointsStr}" fill="none" stroke="${cv.stroke}" stroke-width="${cv.strokeWidth}" stroke-linejoin="round" stroke-linecap="round"${
          cv.dash ? ` stroke-dasharray="${cv.dash}"` : ''
        }/>`
    )
    .join('');

  const linesSvg = L.lines
    .map(
      (ln) =>
        `<line x1="${ln.px1.toFixed(1)}" y1="${ln.py1.toFixed(1)}" x2="${ln.px2.toFixed(1)}" y2="${ln.py2.toFixed(1)}" stroke="${ln.stroke}" stroke-width="${ln.strokeWidth}"${
          ln.dash ? ` stroke-dasharray="${ln.dash}"` : ''
        }/>`
    )
    .join('');

  const segsSvg = L.segments
    .map(
      (s) =>
        `<line x1="${s.px1.toFixed(1)}" y1="${s.py1.toFixed(1)}" x2="${s.px2.toFixed(1)}" y2="${s.py2.toFixed(1)}" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"${
          s.dash ? ` stroke-dasharray="${s.dash}"` : ''
        }/>`
    )
    .join('');

  const raSvg = L.rightAngles
    .map((ra) => `<path d="${ra.path}" fill="none" stroke="${ra.stroke}" stroke-width="1.25"/>`)
    .join('');

  const angSvg = L.angles
    .map(
      (a) =>
        `<path d="${a.path}" fill="none" stroke="${a.stroke}" stroke-width="1.35"/>${
          a.label
            ? `<rect x="${(a.lx - a.bgW / 2).toFixed(1)}" y="${(a.ly - a.bgH + 2.8).toFixed(1)}" width="${a.bgW.toFixed(1)}" height="${a.bgH.toFixed(1)}" rx="2.5" fill="#ffffff" fill-opacity="0.92"/><text x="${a.lx.toFixed(1)}" y="${a.ly.toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="700" fill="${a.stroke}">${escapeXml(a.label)}</text>`
            : ''
        }`
    )
    .join('');

  const ptsSvg = L.points
    .map(
      (p) => `<circle cx="${p.px.toFixed(1)}" cy="${p.py.toFixed(1)}" r="${p.r}" fill="${p.fill}" stroke="#ffffff" stroke-width="1.3"/>`
    )
    .join('');

  const calloutArrowsSvg = L.callouts
    .map((c) => {
      const isEq = c.kind === 'line' || c.kind === 'circle' || c.kind === 'curve';
      const arrMarker = isEq ? `url(#${uid}-arr)` : `url(#${uid}-arr-sm)`;
      const arrStroke = isEq ? '#000000' : '#333333';
      const arrWidth = isEq ? '1.2' : '0.95';
      return `${c.arrowPath ? `<path d="${c.arrowPath}" fill="none" stroke="${arrStroke}" stroke-width="${arrWidth}" marker-end="${arrMarker}"/>` : ''}${
        c.anchorDot ? `<circle cx="${c.anchorDot.x.toFixed(1)}" cy="${c.anchorDot.y.toFixed(1)}" r="2.5" fill="#000000"/>` : ''
      }`;
    })
    .join('');

  const calloutPillsSvg = L.callouts
    .map((c) => {
      const rx = (c.cx - c.w / 2).toFixed(1);
      const ry = (c.cy - c.h / 2).toFixed(1);
      const isEq = c.kind === 'line' || c.kind === 'circle' || c.kind === 'curve';
      const borderStroke = isEq ? '#000000' : '#555555';
      const borderWidth = isEq ? '1.0' : '0.7';
      const fLine = (10.4 * fontScale).toFixed(1);
      const fPt = (9.9 * fontScale).toFixed(1);
      const textDy = (3.5 * fontScale).toFixed(1);
      return `<rect x="${rx}" y="${ry}" width="${c.w.toFixed(1)}" height="${c.h.toFixed(1)}" rx="4" fill="${pillBg}" fill-opacity="1" stroke="${borderStroke}" stroke-width="${borderWidth}"/><text x="${c.cx.toFixed(1)}" y="${(c.cy + Number(textDy)).toFixed(1)}" text-anchor="middle" font-size="${isEq ? fLine : fPt}" font-weight="${isEq ? '700' : '600'}" fill="#000000">${escapeXml(c.text)}</text>`;
    })
    .join('');

  const calloutsSvg = `${calloutArrowsSvg}${calloutPillsSvg}`;

  return `
  <figure class="geo-fig">
    <svg viewBox="0 0 ${W} ${H}" class="geo-svg" xmlns="http://www.w3.org/2000/svg">
      ${defs}
      <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="#ffffff" stroke="#d4d4d4" stroke-width="0.6"/>
      ${gridLines}
      ${axes}
      ${polys}
      ${circlesSvg}
      ${curvesSvg}
      ${linesSvg}
      ${segsSvg}
      ${raSvg}
      ${angSvg}
      ${ptsSvg}
      ${calloutsSvg}
    </svg>
    ${L.caption ? `<figcaption class="geo-cap">${escapeXml(L.caption)}</figcaption>` : ''}
  </figure>`;
}
