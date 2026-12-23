// Exact 1:1 Euclidean GeoPlot diagrams for ALL 46 problems of Solution Sheet 3(A)

const SQRT2 = Math.SQRT2;
const SQRT3 = Math.sqrt(3);

function sampleHyperbola(c2, xMin, xMax, n = 40) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const x = xMin + ((xMax - xMin) * i) / n;
    pts.push([x, c2 / x]);
  }
  return pts;
}

function sampleEllipse(a, b, n = 72) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = (2 * Math.PI * i) / n;
    pts.push([a * Math.cos(t), b * Math.sin(t)]);
  }
  return pts;
}

function sampleParabolaX(yMin, yMax, fn, n = 50) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const y = yMin + ((yMax - yMin) * i) / n;
    pts.push([fn(y), y]);
  }
  return pts;
}

function sampleRose2(b, n = 120) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = (2 * Math.PI * i) / n;
    const r = b * Math.sin(2 * t);
    pts.push([r * Math.cos(t), r * Math.sin(t)]);
  }
  return pts;
}

export const FIGURES_3A = {
  // ===== PATTERN 0 (1–8) =====
  1: {
    bounds: [-0.8, 2.2, -1, 1.2],
    segments: [{ from: [0, 0], to: [1, 0], color: 'primary', width: 2.6, label: 'r = 1', dy: -14 }],
    points: [
      { x: 0, y: 0, label: 'O(0,0)', color: 'muted', pos: 'bl' },
      { x: 1, y: 0, label: 'P(1, 0) → (1, 0)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: ধনাত্মক x-অক্ষের ওপর P(1, 0) বিন্দুতে r = 1, θ = 0',
  },
  2: {
    bounds: [-2, 5.5, -5.5, 2],
    segments: [
      { from: [0, 0], to: [2.5 * SQRT2, -2.5 * SQRT2], color: 'primary', width: 2.5, label: 'r = 5', dx: -16, dy: 8 },
      { from: [2.5 * SQRT2, 0], to: [2.5 * SQRT2, -2.5 * SQRT2], color: 'muted', dash: true, width: 1.4 },
    ],
    angles: [{ v: [0, 0], deg1: 315, deg2: 360, r: 24, label: '−π/4', color: 'warning' }],
    points: [
      { x: 2.5 * SQRT2, y: -2.5 * SQRT2, label: '(5√2/2, −5√2/2)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: ৪র্থ চতুর্ভাগে r = 5 এবং θ = −π/4 (অথবা 7π/4)',
  },
  3: {
    bounds: [-5.5, 2, -5.5, 2],
    segments: [
      { from: [0, 0], to: [-4, -4], color: 'primary', width: 2.5, label: 'r = 4√2', dx: -22, dy: -8 },
      { from: [-4, 0], to: [-4, -4], color: 'muted', dash: true, width: 1.4 },
    ],
    angles: [{ v: [0, 0], deg1: 0, deg2: 225, r: 20, label: '5π/4', color: 'warning' }],
    points: [
      { x: -4, y: -4, label: '(−4, −4)', color: 'danger', pos: 'bl' },
    ],
    caption: 'চিত্র: ৩য় চতুর্ভাগে (−4, −4) বিন্দুতে r = 4√2 এবং θ = 5π/4 (বা −3π/4)',
  },
  4: {
    bounds: [-3.2, 1.5, -2.5, 1.5],
    segments: [
      { from: [0, 0], to: [-2, -SQRT2], color: 'primary', width: 2.5, label: 'r = √6', dx: 14, dy: 12 },
      { from: [-2, 0], to: [-2, -SQRT2], color: 'muted', dash: true, width: 1.4 },
    ],
    angles: [{ v: [0, 0], deg1: 0, deg2: 215.26, r: 19, label: '215.26°', color: 'warning' }],
    points: [
      { x: -2, y: -SQRT2, label: '(−2, −√2)', color: 'danger', pos: 'bl' },
    ],
    caption: 'চিত্র: ৩য় চতুর্ভাগে (−2, −√2) বিন্দুর পোলার স্থানাঙ্ক (√6, 215.26°)',
  },
  5: {
    bounds: [-1, 4.5, -1, 3],
    segments: [
      { from: [0, 0], to: [3, SQRT3], color: 'primary', width: 2.5, label: 'r = 2√3', dx: -16, dy: -12 },
      { from: [3, 0], to: [3, SQRT3], color: 'muted', dash: true, width: 1.4 },
    ],
    rightAngles: [{ v: [3, 0], p1: [0, 0], p2: [3, SQRT3], color: 'muted', size: 7 }],
    angles: [{ v: [0, 0], deg1: 0, deg2: 30, r: 28, label: '30°', color: 'warning' }],
    points: [
      { x: 3, y: SQRT3, label: '(3, √3)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: ১ম চতুর্ভাগে (3, √3) বিন্দুর পোলার স্থানাঙ্ক (2√3, 30°)',
  },
  6: {
    bounds: [-2.8, 2, -0.8, 2.8],
    segments: [
      { from: [0, 0], to: [-1, SQRT3], color: 'primary', width: 2.5, label: 'r = 2', dx: 12, dy: -6 },
      { from: [-1, 0], to: [-1, SQRT3], color: 'muted', dash: true, width: 1.4 },
    ],
    angles: [{ v: [0, 0], deg1: 0, deg2: 120, r: 22, label: '2π/3', color: 'warning' }],
    points: [
      { x: -1, y: SQRT3, label: '(−1, √3)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: ২য় চতুর্ভাগে (−1, √3) বিন্দুর পোলার স্থানাঙ্ক (2, 2π/3)',
  },
  7: {
    bounds: [-2, 6.5, -6.5, 2],
    segments: [
      { from: [0, 0], to: [5, -5], color: 'primary', width: 2.5, label: 'r = 5√2', dx: -22, dy: 10 },
      { from: [5, 0], to: [5, -5], color: 'muted', dash: true, width: 1.4 },
    ],
    angles: [{ v: [0, 0], deg1: 315, deg2: 360, r: 24, label: '−π/4', color: 'warning' }],
    points: [
      { x: 5, y: -5, label: '(5, −5)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: ৪র্থ চতুর্ভাগে (5, −5) বিন্দুতে r = 5√2 এবং θ = −π/4 (অথবা 7π/4)',
  },
  8: {
    bounds: [-3, 1.5, -2.2, 1.5],
    segments: [
      { from: [0, 0], to: [-SQRT3, -1], color: 'primary', width: 2.5, label: 'r = 2', dx: 12, dy: 12 },
      { from: [-SQRT3, 0], to: [-SQRT3, -1], color: 'muted', dash: true, width: 1.4 },
    ],
    angles: [{ v: [0, 0], deg1: 0, deg2: 210, r: 20, label: '7π/6', color: 'warning' }],
    points: [
      { x: -SQRT3, y: -1, label: '(−√3, −1)', color: 'danger', pos: 'bl' },
    ],
    caption: 'চিত্র: ৩য় চতুর্ভাগে (−√3, −1) বিন্দুর পোলার স্থানাঙ্ক (2, 7π/6) অথবা (2, −5π/6)',
  },

  // ===== PATTERN 1 (9–13) =====
  9: {
    bounds: [-3, 5, -1, 5.5],
    lines: [{ a: 1, b: -1.5, c: 3, color: 'primary', label: 'y = mx + c ⇔ r(tanθ−m) = c secθ', t: 0.65, dy: -16 }],
    segments: [{ from: [0, 0], to: [1.5, 3], color: 'success', dash: true, label: 'r', dx: -10, dy: 6 }],
    angles: [{ v: [0, 0], deg1: 0, deg2: 63.4, r: 22, label: 'θ', color: 'warning' }],
    points: [
      { x: 0, y: 2, label: '(0, c)', color: 'purple', pos: 'tl' },
      { x: 1.5, y: 3, label: 'P(r, θ)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: সরলরেখা y = mx + c-এর পোলার রূপ r(tan θ − m) = c sec θ',
  },
  10: {
    bounds: [-4.5, 4.5, -4, 4],
    circles: [{ cx: 0, cy: 0, r: 3, color: 'primary', label: 'x² + y² = a² ⇔ r = a', deg: 42 }],
    segments: [{ from: [0, 0], to: [3 * Math.cos(0.73), 3 * Math.sin(0.73)], color: 'danger', dash: true, label: 'a', dx: -8, dy: -8 }],
    points: [{ x: 0, y: 0, label: 'O(0,0)', color: 'danger', pos: 'bl' }],
    caption: 'চিত্র: মূলবিন্দুকেন্দ্রিক বৃত্ত x² + y² = a²-এর পোলার রূপ r² = a² (r = a)',
  },
  11: {
    bounds: [-5, 5, -5, 5],
    curves: [
      { pts: sampleHyperbola(2, 0.42, 4.8), color: 'primary', label: 'xy = c² ⇔ r²sin2θ = 2c²', t: 0.35, dx: 48, dy: 14 },
      { pts: sampleHyperbola(2, -4.8, -0.42), color: 'primary' },
    ],
    points: [
      { x: SQRT2, y: SQRT2, label: '(c, c)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: আয়তাকার অধিবৃত্ত xy = c²-এর পোলার সমীকরণ r² sin 2θ = 2c²',
  },
  12: {
    bounds: [-5, 5, -3.5, 3.5],
    curves: [{ pts: sampleEllipse(4, 2.5), color: 'primary', label: 'x²/a² + y²/b² = 1', t: 0.14, dx: 45, dy: -20 }],
    points: [
      { x: 4, y: 0, label: '(a, 0)', color: 'danger', pos: 'br' },
      { x: 0, y: 2.5, label: '(0, b)', color: 'success', pos: 'tl' },
    ],
    caption: 'চিত্র: উপবৃত্তটির পোলার আকার r²(b² cos²θ + a² sin²θ) = a²b²',
  },
  13: {
    bounds: [-3, 3, -0.8, 3.8],
    circles: [{ cx: 0, cy: 1.5, r: 1.5, color: 'primary', label: 'r = 3 sin θ (x²+y²−3y=0)', deg: 35 }],
    points: [
      { x: 0, y: 1.5, label: 'কেন্দ্র (0, 3/2)', color: 'danger', pos: 'r' },
      { x: 0, y: 3, label: '(0, 3)', color: 'success', pos: 'tl' },
    ],
    caption: 'চিত্র: y-অক্ষে কেন্দ্রবিশিষ্ট ও মূলবিন্দুগামী বৃত্ত x² + y² − 3y = 0 ⇔ r = 3 sin θ',
  },

  // ===== PATTERN 2 (14–22) =====
  14: {
    bounds: [-0.8, 3, -2, 1.2],
    segments: [
      { from: [0, 0], to: [SQRT3, -1], color: 'primary', width: 2.5, label: 'r = 2', dx: -10, dy: 12 },
      { from: [SQRT3, 0], to: [SQRT3, -1], color: 'muted', dash: true, width: 1.4 },
    ],
    angles: [{ v: [0, 0], deg1: 330, deg2: 360, r: 26, label: '−π/6', color: 'warning' }],
    points: [{ x: SQRT3, y: -1, label: '(√3, −1)', color: 'danger', pos: 'br' }],
    caption: 'চিত্র: পোলার (2, −π/6) ⇒ কার্তেসীয় (√3, −1)',
  },
  15: {
    bounds: [-1, 5, -3.2, 1.5],
    segments: [
      { from: [0, 0], to: [2 * SQRT3, -2], color: 'primary', width: 2.5, label: 'r = 4', dx: -10, dy: 12 },
      { from: [2 * SQRT3, 0], to: [2 * SQRT3, -2], color: 'muted', dash: true, width: 1.4 },
    ],
    angles: [{ v: [0, 0], deg1: 330, deg2: 360, r: 26, label: '11π/6', color: 'warning' }],
    points: [{ x: 2 * SQRT3, y: -2, label: '(2√3, −2)', color: 'danger', pos: 'br' }],
    caption: 'চিত্র: পোলার (4, 11π/6) ⇒ ৪র্থ চতুর্ভাগে কার্তেসীয় (2√3, −2)',
  },
  16: {
    bounds: [-1, 5, -1, 3.2],
    segments: [
      { from: [0, 0], to: [2 * SQRT3, 2], color: 'primary', width: 2.5, label: 'r = 4', dx: -14, dy: -10 },
      { from: [2 * SQRT3, 0], to: [2 * SQRT3, 2], color: 'muted', dash: true, width: 1.4 },
    ],
    angles: [{ v: [0, 0], deg1: 0, deg2: 30, r: 28, label: '30°', color: 'warning' }],
    points: [{ x: 2 * SQRT3, y: 2, label: '(2√3, 2)', color: 'danger', pos: 'tr' }],
    caption: 'চিত্র: পোলার (4, 30°) ⇒ ১ম চতুর্ভাগে কার্তেসীয় (2√3, 2)',
  },
  17: {
    bounds: [-2.6, 1.4, -2.4, 1.4],
    segments: [
      { from: [0, 0], to: [-SQRT2, -SQRT2], color: 'primary', width: 2.5, label: 'r = 2', dx: -14, dy: -10 },
      { from: [-SQRT2, 0], to: [-SQRT2, -SQRT2], color: 'muted', dash: true, width: 1.4 },
    ],
    angles: [{ v: [0, 0], deg1: 0, deg2: 225, r: 20, label: '225°', color: 'warning' }],
    points: [{ x: -SQRT2, y: -SQRT2, label: '(−√2, −√2)', color: 'danger', pos: 'bl' }],
    caption: 'চিত্র: পোলার (2, 225°) ⇒ ৩য় চতুর্ভাগে কার্তেসীয় (−√2, −√2)',
  },
  18: {
    bounds: [-1, 6, -1, 4.5],
    lines: [{ a: 3, b: 4, c: -12, color: 'primary', label: 'x cos α + y sin α = k', t: 0.35, dy: -14 }],
    segments: [{ from: [0, 0], to: [1.44, 1.92], color: 'danger', dash: true, label: 'k', dx: -10, dy: 4 }],
    rightAngles: [{ v: [1.44, 1.92], p1: [0, 0], p2: [4, 0], color: 'danger' }],
    angles: [{ v: [0, 0], deg1: 0, deg2: 53.13, r: 22, label: 'α', color: 'warning' }],
    points: [{ x: 1.44, y: 1.92, label: 'N', color: 'danger', pos: 'tr' }],
    caption: 'চিত্র: r cos(θ − α) = k পোলার রেখাটি অভিলম্ব আকার x cos α + y sin α = k নির্দেশ করে',
  },
  19: {
    bounds: [-1, 5.5, -2.8, 2.8],
    circles: [{ cx: 2, cy: 0, r: 2, color: 'primary', label: 'x² + y² − 2ax = 0', deg: 42 }],
    points: [
      { x: 2, y: 0, label: 'কেন্দ্র (a, 0)', color: 'danger', pos: 'b' },
      { x: 4, y: 0, label: '(2a, 0)', color: 'success', pos: 'tr' },
    ],
    caption: 'চিত্র: r = 2a cos θ হলো (a, 0) কেন্দ্র ও a ব্যাসার্ধবিশিষ্ট বৃত্ত x² + y² − 2ax = 0',
  },
  20: {
    bounds: [-4, 4, -3.5, 3.5],
    lines: [
      { a: 1, b: -1, c: 0, color: 'primary', label: 'x − y = 0', t: 0.78, dy: -12 },
      { a: 1, b: 1, c: 0, color: 'purple', label: 'x + y = 0', t: 0.78, dy: 12 },
    ],
    rightAngles: [{ v: [0, 0], p1: [2, 2], p2: [-2, 2], color: 'danger' }],
    points: [{ x: 0, y: 0, label: 'O(0,0)', color: 'danger', pos: 'b' }],
    caption: 'চিত্র: r² cos 2θ = 0 ⇔ x² − y² = 0 হলো পরস্পর লম্ব জোড়া সরলরেখা x − y = 0 এবং x + y = 0',
  },
  21: {
    bounds: [-4, 2.5, -4.5, 4.5],
    curves: [{ pts: sampleParabolaX(-4.2, 4.2, (y) => 1 - (y * y) / 4), color: 'primary', label: 'y² = −4(x − 1)', t: 0.78, dx: 44, dy: -12 }],
    points: [
      { x: 1, y: 0, label: 'শীর্ষ (1, 0)', color: 'danger', pos: 'tr' },
      { x: 0, y: 0, label: 'উপকেন্দ্র O(0,0)', color: 'success', pos: 'bl' },
    ],
    caption: 'চিত্র: r(1 + cos θ) = 2 হলো বামমুখী পরাবৃত্ত y² = −4(x − 1)',
  },
  22: {
    bounds: [-3.5, 3.5, -3.2, 3.2],
    curves: [{ pts: sampleRose2(2.6), color: 'primary', label: '(x²+y²)^(3/2) = 2bxy', t: 0.12, dx: 48, dy: -16 }],
    points: [{ x: 0, y: 0, label: 'O(0,0)', color: 'danger', pos: 'b' }],
    caption: 'চিত্র: চার-পাপড়ি গোলাপ বক্ররেখা r = b sin 2θ ⇔ (x² + y²)^(3/2) = 2bxy',
  },

  // ===== PATTERN 3 (23–38) =====
  23: {
    bounds: [-2, 8, -5.5, 5.5],
    segments: [{ from: [6, 4], to: [0, -4], color: 'primary', width: 2.5, label: 'AB = 10', dx: 18, dy: 4 }],
    points: [
      { x: 6, y: 4, label: 'A(6, 4)', color: 'danger', pos: 'tr' },
      { x: 0, y: -4, label: 'B(0, −4)', color: 'success', pos: 'bl' },
    ],
    caption: 'চিত্র: A(6, 4) ও B(0, −4)-এর মধ্যবর্তী দূরত্ব AB = √(6² + 8²) = 10 একক',
  },
  24: {
    bounds: [-1, 6, -6, 1],
    segments: [{ from: [5, -5], to: [2, -2], color: 'primary', width: 2.5, label: 'd = (a−b)√2', dx: 24, dy: -10 }],
    points: [
      { x: 5, y: -5, label: 'A(a, −a)', color: 'danger', pos: 'br' },
      { x: 2, y: -2, label: 'B(b, −b)', color: 'success', pos: 'tl' },
    ],
    caption: 'চিত্র: (a, −a) ও (b, −b) বিন্দুদ্বয়ের দূরত্ব (a − b)√2 (যেহেতু a > b)',
  },
  25: {
    bounds: [-2.5, 4.5, -0.5, 5],
    segments: [{ from: [3, 4], to: [-1, 1], color: 'primary', width: 2.5, label: 'AB = 5', dx: -10, dy: -12 }],
    points: [
      { x: 3, y: 4, label: 'A(3, 4)', color: 'danger', pos: 'tr' },
      { x: -1, y: 1, label: 'B(−1, 1)', color: 'success', pos: 'bl' },
    ],
    caption: 'চিত্র: (3, 4) ও (−1, 1)-এর দূরত্ব √(4² + 3²) = 5 একক',
  },
  26: {
    bounds: [-1, 8.5, -0.5, 6.5],
    segments: [
      { from: [0, 5], to: [29 / 7, 5], color: 'success', width: 2.2, label: '|a| = 29/7', dy: -12 },
      { from: [29 / 7, 5], to: [7, 2], color: 'purple', width: 2.2, label: 'PQ = 29/7', dx: 22, dy: -8 },
    ],
    rightAngles: [{ v: [0, 5], p1: [0, 0], p2: [29 / 7, 5], color: 'muted', size: 7 }],
    points: [
      { x: 29 / 7, y: 5, label: 'P(29/7, 5)', color: 'danger', pos: 'tr' },
      { x: 7, y: 2, label: 'Q(7, 2)', color: 'primary', pos: 'br' },
    ],
    caption: 'চিত্র: y-অক্ষ ও Q(7, 2) থেকে P(a, 5) সমদূরবর্তী ⇒ a = 29/7',
  },
  27: {
    bounds: [-1, 5.5, -0.5, 5.5],
    segments: [
      { from: [0, 4], to: [2, 4], color: 'success', width: 2.2, label: '2', dy: -10 },
      { from: [2, 4], to: [4, 4], color: 'purple', width: 2.2, label: '2', dy: -10 },
    ],
    points: [
      { x: 2, y: 4, label: 'P(2, 4)', color: 'danger', pos: 'b' },
      { x: 0, y: 4, label: '(0, 4) [k=0]', color: 'success', pos: 'tl' },
      { x: 4, y: 4, label: '(4, 4) [k=4]', color: 'purple', pos: 'tr' },
    ],
    caption: 'চিত্র: P(2, 4) থেকে 2 একক দূরে y = 4 রেখায় দুটি বিন্দু: k = 0 ও k = 4',
  },
  28: {
    bounds: [-7, 6.5, -11, 2],
    segments: [
      { from: [4, 0], to: [4, -65 / 7], color: 'success', width: 2.2, label: '|k|=65/7', dx: 24, dy: 0 },
      { from: [4, -65 / 7], to: [-5, -7], color: 'purple', width: 2.2, label: 'PQ=65/7', dx: -10, dy: 14 },
    ],
    rightAngles: [{ v: [4, 0], p1: [0, 0], p2: [4, -65 / 7], color: 'muted', size: 7 }],
    points: [
      { x: 4, y: -65 / 7, label: 'P(4, −65/7)', color: 'danger', pos: 'br' },
      { x: -5, y: -7, label: 'Q(−5, −7)', color: 'primary', pos: 'tl' },
    ],
    caption: 'চিত্র: x-অক্ষ ও Q(−5, −7) থেকে P(4, k) সমদূরবর্তী ⇒ k = −65/7',
  },
  29: {
    bounds: [-1, 5.5, -0.5, 8.2],
    segments: [{ from: [2, 1], to: [2, 7], color: 'primary', width: 2.3 }],
    points: [
      { x: 2, y: 4, label: '(2, 4)', color: 'warning', pos: 'r' },
      { x: 2, y: 7, label: '(2, 7) [+3]', color: 'danger', pos: 'r' },
      { x: 2, y: 1, label: '(2, 1) [−3]', color: 'success', pos: 'r' },
    ],
    caption: 'চিত্র: x = 2 রেখায় (2, 4) থেকে 3 একক ওপরে (2, 7) ও নিচে (2, 1)',
  },
  30: {
    bounds: [-0.5, 10.5, -0.5, 5.5],
    segments: [{ from: [1, 3], to: [9, 3], color: 'primary', width: 2.3 }],
    points: [
      { x: 5, y: 3, label: '(5, 3)', color: 'warning', pos: 't' },
      { x: 1, y: 3, label: '(1, 3) [−4]', color: 'success', pos: 'b' },
      { x: 9, y: 3, label: '(9, 3) [+4]', color: 'danger', pos: 'b' },
    ],
    caption: 'চিত্র: y = 3 রেখায় (5, 3) থেকে 4 একক বামে (1, 3) ও ডানে (9, 3)',
  },
  31: {
    bounds: [-0.5, 7.5, -7.5, 3.5],
    lines: [{ a: 1, b: 0, c: -5, color: 'muted', dash: true, label: 'x = 5', t: 0.2, dx: 20 }],
    segments: [
      { from: [2, -2], to: [5, 2], color: 'success', width: 2.3, label: '5', dx: -10, dy: -8 },
      { from: [2, -2], to: [5, -6], color: 'purple', width: 2.3, label: '5', dx: -10, dy: 10 },
    ],
    points: [
      { x: 2, y: -2, label: 'A(2, −2)', color: 'warning', pos: 'l' },
      { x: 5, y: 2, label: 'B₁(5, 2)', color: 'success', pos: 'tr' },
      { x: 5, y: -6, label: 'B₂(5, −6)', color: 'purple', pos: 'br' },
    ],
    caption: 'চিত্র: A(2, −2) থেকে 5 একক দূরত্বে x = 5 রেখায় দুটি বিন্দু: কোটি 2 অথবা −6',
  },
  32: {
    bounds: [-0.5, 6.5, -0.5, 7.2],
    lines: [{ a: 2, b: -1, c: 0, color: 'primary', label: 'y = 2x', t: 0.85, dx: -24, dy: 0 }],
    circles: [{ cx: 4, cy: 3, r: Math.sqrt(10), color: 'muted', dash: true, label: 'ব্যাসার্ধ √10', deg: 35 }],
    points: [
      { x: 4, y: 3, label: 'Q(4, 3)', color: 'warning', pos: 'br' },
      { x: 3, y: 6, label: '(3, 6)', color: 'danger', pos: 'tl' },
      { x: 1, y: 2, label: '(1, 2)', color: 'success', pos: 'tl' },
    ],
    caption: 'চিত্র: y = 2x রেখা ও Q(4, 3)-কেন্দ্রিক √10 ব্যাসার্ধের বৃত্তের ছেদবিন্দুদ্বয় (3, 6) ও (1, 2)',
  },
  33: {
    bounds: [-0.5, 7.5, -1, 6],
    segments: [
      { from: [6, 0], to: [1, 2], color: 'success', width: 2.2, label: 'PA = √29', dx: -10, dy: -10 },
      { from: [6, 0], to: [4, 5], color: 'purple', width: 2.2, label: 'PB = √29', dx: 18, dy: 0 },
    ],
    points: [
      { x: 1, y: 2, label: 'A(1, 2)', color: 'success', pos: 'tl' },
      { x: 4, y: 5, label: 'B(4, 5)', color: 'purple', pos: 'tr' },
      { x: 6, y: 0, label: 'P(6, 0)', color: 'danger', pos: 'b' },
    ],
    caption: 'চিত্র: x-অক্ষের ওপর P(6, 0) বিন্দু থেকে A(1, 2) ও B(4, 5) সমদূরবর্তী (√29 একক)',
  },
  34: {
    bounds: [-3.5, 7.5, -2.5, 8.5],
    circles: [{ cx: 2, cy: 3, r: 5, color: 'muted', dash: true, label: 'পরিবৃত্ত (R = 5)', deg: 20 }],
    segments: [
      { from: [2, 3], to: [5, 7], color: 'primary', dash: true, width: 1.5 },
      { from: [2, 3], to: [-1, -1], color: 'primary', dash: true, width: 1.5 },
      { from: [2, 3], to: [-2, 6], color: 'primary', dash: true, width: 1.5 },
    ],
    points: [
      { x: 2, y: 3, label: 'P(2, 3)', color: 'danger', pos: 'br' },
      { x: 5, y: 7, label: 'A(5, 7)', color: 'primary', pos: 'tr' },
      { x: -1, y: -1, label: 'B(−1, −1)', color: 'primary', pos: 'bl' },
      { x: -2, y: 6, label: 'C(−2, 6)', color: 'primary', pos: 'tl' },
    ],
    caption: 'চিত্র: A, B, C তিনটি বিন্দু হতে সমদূরবর্তী পরিকেন্দ্র P(2, 3) [PA = PB = PC = 5]',
  },
  35: {
    bounds: [-1, 7, -2, 6],
    lines: [{ a: 1, b: -2, c: 0, color: 'success', label: 'bx = ay', t: 0.78, dy: -12 }],
    segments: [
      { from: [4, 2], to: [5, -1], color: 'warning', dash: true, width: 1.7, label: 'PA', dx: 12 },
      { from: [4, 2], to: [1, 5], color: 'warning', dash: true, width: 1.7, label: 'PB', dx: -12 },
    ],
    points: [
      { x: 5, y: -1, label: 'A(a+b, b−a)', color: 'primary', pos: 'br' },
      { x: 1, y: 5, label: 'B(a−b, a+b)', color: 'primary', pos: 'tl' },
      { x: 4, y: 2, label: 'P(x, y)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: A ও B হতে সমদূরবর্তী বিন্দুর সঞ্চারপথ (লম্বদ্বিখণ্ডক) bx = ay (যেমন a=3, b=2)',
  },
  36: {
    bounds: [-8, 8, -5.2, 5.2],
    polygons: [
      { pts: [[0, -4], [0, 4], [4 * SQRT3, 0]], fill: 'primary', stroke: 'primary' },
      { pts: [[0, -4], [0, 4], [-4 * SQRT3, 0]], fill: 'success', stroke: 'success' },
    ],
    points: [
      { x: 0, y: 4, label: 'B(0, 4)', color: 'fg', pos: 't' },
      { x: 0, y: -4, label: 'A(0, −4)', color: 'fg', pos: 'b' },
      { x: 4 * SQRT3, y: 0, label: 'C₁(4√3, 0)', color: 'danger', pos: 'tr' },
      { x: -4 * SQRT3, y: 0, label: 'C₂(−4√3, 0)', color: 'success', pos: 'tl' },
    ],
    caption: 'চিত্র: AB-এর দুই পাশে দুটি সমবাহু ত্রিভুজের ৩য় শীর্ষবিন্দু (±4√3, 0)',
  },
  37: {
    bounds: [-1, 22, -9, 13],
    circles: [{ cx: 11, cy: 2, r: 10, color: 'primary', label: 'ব্যাসার্ধ R = 10', deg: 35 }],
    segments: [
      { from: [11, 2], to: [2, -1], color: 'warning', dash: true, width: 2, label: 'OM = √90', dy: 12 },
      { from: [1, 2], to: [3, -4], color: 'danger', width: 2.6, label: 'AB = 2√10', dx: -24, dy: 0 },
      { from: [11, 2], to: [1, 2], color: 'success', dash: true, width: 1.5, label: 'R=10', dy: -10 },
    ],
    rightAngles: [{ v: [2, -1], p1: [11, 2], p2: [1, 2], color: 'danger', size: 7 }],
    points: [
      { x: 11, y: 2, label: 'O(11, 2)', color: 'primary', pos: 'br' },
      { x: 2, y: -1, label: 'M(2, −1)', color: 'danger', pos: 'bl' },
    ],
    caption: 'চিত্র: সমকোণী △OMA-এ অর্ধ-জ্যা AM = √(100 − 90) = √10 ⇒ পূর্ণ জ্যা AB = 2√10',
  },
  38: {
    bounds: [-0.8, 5, -0.5, 6.2],
    segments: [
      { from: [0, 5], to: [13 / 4, 5], color: 'success', width: 2.2, label: '13/4', dy: -10 },
      { from: [13 / 4, 5], to: [2, 2], color: 'purple', width: 2.2, label: '13/4', dx: 16, dy: 4 },
    ],
    rightAngles: [{ v: [0, 5], p1: [0, 0], p2: [13 / 4, 5], color: 'muted', size: 7 }],
    points: [
      { x: 13 / 4, y: 5, label: 'P(13/4, 5)', color: 'danger', pos: 'tr' },
      { x: 2, y: 2, label: 'Q(2, 2)', color: 'primary', pos: 'br' },
    ],
    caption: 'চিত্র: y-অক্ষ ও Q(2, 2) থেকে P(a, 5) সমদূরবর্তী ⇒ a = 13/4',
  },

  // ===== PATTERN 4 (39–46) =====
  39: {
    bounds: [-0.5, 5.5, -3, 5],
    lines: [{ a: 2, b: -1, c: -4, color: 'primary', label: '2x − y − 4 = 0', t: 0.72, dx: 24, dy: 0 }],
    points: [
      { x: 1, y: -2, label: 'A(1, −2)', color: 'danger', pos: 'br' },
      { x: 2, y: 0, label: 'B(2, 0)', color: 'success', pos: 'tl' },
      { x: 4, y: 4, label: 'C(4, 4)', color: 'purple', pos: 'tl' },
    ],
    caption: 'চিত্র: AB + BC = √5 + 2√5 = 3√5 = AC ⇒ A, B, C সমরেখ',
  },
  40: {
    bounds: [-0.5, 6.5, -0.5, 7],
    lines: [{ a: 1, b: -1, c: 1, color: 'primary', label: 'x − y + 1 = 0', t: 0.65, dy: -12 }],
    points: [
      { x: 1, y: 2, label: 'A(1, 2)', color: 'danger', pos: 'br' },
      { x: 3, y: 4, label: 'B(3, 4)', color: 'success', pos: 'br' },
      { x: 5, y: 6, label: 'C(5, 6)', color: 'purple', pos: 'tl' },
    ],
    caption: 'চিত্র: AB + BC = 2√2 + 2√2 = 4√2 = AC ⇒ বিন্দু তিনটি সমরেখ',
  },
  41: {
    bounds: [-5.5, 2.5, 0.5, 8],
    polygons: [{ pts: [[1, 2], [-4, 2], [-4, 7]], fill: 'success', stroke: 'primary' }],
    rightAngles: [{ v: [-4, 2], p1: [1, 2], p2: [-4, 7], color: 'danger' }],
    points: [
      { x: 1, y: 2, label: 'A(1, 2)', color: 'danger', pos: 'br' },
      { x: -4, y: 2, label: 'B(−4, 2)', color: 'danger', pos: 'bl' },
      { x: -4, y: 7, label: 'C(−4, 7)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: AB = BC = 5, ∠B = 90° ⇒ সমকোণী সমদ্বিবাহু △ABC (ক্ষেত্রফল 12.5 বর্গএকক)',
  },
  42: {
    bounds: [0.5, 5, 3, 7],
    polygons: [{ pts: [[2, 4], [2, 6], [2 + SQRT3, 5]], fill: 'primary', stroke: 'primary' }],
    points: [
      { x: 2, y: 4, label: 'A(2, 4)', color: 'danger', pos: 'bl' },
      { x: 2, y: 6, label: 'B(2, 6)', color: 'danger', pos: 'tl' },
      { x: 2 + SQRT3, y: 5, label: 'C(2+√3, 5)', color: 'danger', pos: 'r' },
    ],
    caption: 'চিত্র: AB = BC = CA = 2 একক ⇒ △ABC একটি সমবাহু ত্রিভুজ',
  },
  43: {
    bounds: [-3.5, 4.5, -2.5, 3.5],
    polygons: [{ pts: [[-2, -1], [3, -1], [3, 2], [-2, 2]], fill: 'primary', stroke: 'primary' }],
    segments: [
      { from: [-2, -1], to: [3, 2], color: 'warning', dash: true, width: 1.5 },
      { from: [3, -1], to: [-2, 2], color: 'warning', dash: true, width: 1.5 },
    ],
    rightAngles: [{ v: [-2, -1], p1: [3, -1], p2: [-2, 2], color: 'danger', size: 7 }],
    points: [
      { x: -2, y: -1, label: 'A(−2,−1)', color: 'danger', pos: 'bl' },
      { x: 3, y: -1, label: 'B(3,−1)', color: 'danger', pos: 'br' },
      { x: 3, y: 2, label: 'C(3,2)', color: 'danger', pos: 'tr' },
      { x: -2, y: 2, label: 'D(−2,2)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: বিপরীত বাহু সমান (5 ও 3) এবং কর্ণ AC = BD = √34 ⇒ ABCD আয়তক্ষেত্র',
  },
  44: {
    bounds: [-4.5, 6.5, -4.5, 6.5],
    polygons: [{ pts: [[-3, -2], [4, -3], [5, 4], [-2, 5]], fill: 'success', stroke: 'primary' }],
    segments: [
      { from: [-3, -2], to: [5, 4], color: 'warning', dash: true, width: 1.5 },
      { from: [4, -3], to: [-2, 5], color: 'warning', dash: true, width: 1.5 },
    ],
    rightAngles: [{ v: [-3, -2], p1: [4, -3], p2: [-2, 5], color: 'danger', size: 7.5 }],
    points: [
      { x: -3, y: -2, label: 'A(−3,−2)', color: 'danger', pos: 'bl' },
      { x: 4, y: -3, label: 'B(4,−3)', color: 'danger', pos: 'br' },
      { x: 5, y: 4, label: 'C(5,4)', color: 'danger', pos: 'tr' },
      { x: -2, y: 5, label: 'D(−2,5)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: চার বাহু 5√2 এবং কর্ণ AC = BD = 10 ⇒ ABCD একটি বর্গক্ষেত্র',
  },
  45: {
    bounds: [4.5, 13.5, -2.5, 4.5],
    polygons: [{ pts: [[6, 1], [10, -1], [12, 1], [8, 3]], fill: 'primary', stroke: 'primary' }],
    segments: [
      { from: [6, 1], to: [12, 1], color: 'warning', dash: true, width: 1.5 },
      { from: [10, -1], to: [8, 3], color: 'warning', dash: true, width: 1.5 },
    ],
    points: [
      { x: 6, y: 1, label: 'A(6,1)', color: 'danger', pos: 'l' },
      { x: 10, y: -1, label: 'B(10,−1)', color: 'danger', pos: 'b' },
      { x: 12, y: 1, label: 'C(12,1)', color: 'danger', pos: 'r' },
      { x: 8, y: 3, label: 'D(8,3)', color: 'danger', pos: 't' },
    ],
    caption: 'চিত্র: বিপরীত বাহু সমান (√20 ও √8) কিন্তু কর্ণ AC = 6 ≠ BD = √20 ⇒ সামান্তরিক',
  },
  46: {
    bounds: [-15.5, -4.5, -8.5, -1.5],
    polygons: [{ pts: [[-10, -3], [-6, -5], [-10, -7], [-14, -5]], fill: 'purple', stroke: 'primary' }],
    segments: [
      { from: [-10, -3], to: [-10, -7], color: 'warning', dash: true, width: 1.5 },
      { from: [-6, -5], to: [-14, -5], color: 'warning', dash: true, width: 1.5 },
    ],
    rightAngles: [{ v: [-10, -5], p1: [-6, -5], p2: [-10, -3], color: 'danger', size: 7 }],
    points: [
      { x: -10, y: -3, label: 'A(−10,−3)', color: 'danger', pos: 't' },
      { x: -6, y: -5, label: 'B(−6,−5)', color: 'danger', pos: 'r' },
      { x: -10, y: -7, label: 'C(−10,−7)', color: 'danger', pos: 'b' },
      { x: -14, y: -5, label: 'D(−14,−5)', color: 'danger', pos: 'l' },
    ],
    caption: 'চিত্র: চার বাহু 2√5 এবং কর্ণ AC = 4 ≠ BD = 8 ⇒ ABCD একটি রম্বস',
  },
};
