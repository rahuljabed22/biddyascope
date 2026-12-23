// Exact 1:1 Euclidean GeoPlot diagrams for ALL 20 problems of Solution Sheet 3(D)

function sampleCurveY(xMin, xMax, fn, n = 48) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const x = xMin + ((xMax - xMin) * i) / n;
    const y = fn(x);
    if (Number.isFinite(y)) pts.push([x, y]);
  }
  return pts;
}

function sampleCurveX(yMin, yMax, fn, n = 48) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const y = yMin + ((yMax - yMin) * i) / n;
    const x = fn(y);
    if (Number.isFinite(x)) pts.push([x, y]);
  }
  return pts;
}

export const FIGURES_3D = {
  1: {
    bounds: [-4.5, 4.5, -4, 4],
    circles: [{ cx: 0, cy: 0, r: 3, color: 'primary', label: 'x² + y² = a²', deg: 42 }],
    segments: [{ from: [0, 0], to: [3 * Math.cos(0.73), 3 * Math.sin(0.73)], color: 'danger', dash: true, label: 'a', dx: -10, dy: -8 }],
    points: [
      { x: 0, y: 0, label: 'O(0, 0)', color: 'fg', pos: 'bl' },
      { x: 3 * Math.cos(0.73), y: 3 * Math.sin(0.73), label: 'P(x, y)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: মূলবিন্দু হতে সর্বদা a একক দূরত্বে চলমান বিন্দুর সঞ্চারপথ বৃত্ত x² + y² = a²',
  },
  2: {
    bounds: [-4.5, 4.5, -4.2, 4.2],
    curves: [
      { pts: sampleCurveX(-4, 4, (y) => (y * y) / 4), color: 'primary', label: 'y² = +4ax', t: 0.78, dx: 42, dy: -12 },
      { pts: sampleCurveX(-4, 4, (y) => -(y * y) / 4), color: 'purple', label: 'y² = −4ax', t: 0.78, dx: -42, dy: -12 },
    ],
    points: [{ x: 0, y: 0, label: 'O(0,0)', color: 'danger', pos: 'b' }],
    caption: 'চিত্র: y² = ±4ax — ডানমুখী ও বামমুখী জোড়া পরাবৃত্ত (উদাহরণ: a = 1)',
  },
  3: {
    bounds: [-4.5, 8.5, -4.5, 7],
    curves: [
      // x^2 - 3y^2 - 4x - 6y + 13 = 0 => (x-2)^2 - 3(y+1)^2 = -12 => 3(y+1)^2 - (x-2)^2 = 12 => y = -1 ± sqrt(4 + (x-2)^2/3)
      { pts: sampleCurveY(-4, 8, (x) => -1 + Math.sqrt(4 + ((x - 2) ** 2) / 3)), color: 'primary', label: 'x²−3y²−4x−6y+13=0', t: 0.78, dx: 18, dy: 20 },
      { pts: sampleCurveY(-4, 8, (x) => -1 - Math.sqrt(4 + ((x - 2) ** 2) / 3)), color: 'primary' },
    ],
    points: [
      { x: 2, y: 3, label: 'A(2, 3)', color: 'danger', pos: 'tr' },
      { x: 2, y: 1, label: 'শীর্ষ (2, 1)', color: 'success', pos: 'br' },
    ],
    caption: 'চিত্র: PA = 2|y| শর্তে উৎপন্ন অধিবৃত্ত x² − 3y² − 4x − 6y + 13 = 0',
  },
  4: {
    bounds: [-2.5, 2.5, -4.5, 4.5],
    curves: [
      // y^2 = 8x^2 + 4x - 4 = 8(x+1/4)^2 - 9/2 => x >= 1/2 or x <= -1
      { pts: sampleCurveX(-4.2, 4.2, (y) => (-4 + Math.sqrt(16 + 32 * (y * y + 4))) / 16), color: 'primary', label: 'y²−8x²−4x+4=0', t: 0.78, dx: 36, dy: -8 },
      { pts: sampleCurveX(-4.2, 4.2, (y) => (-4 - Math.sqrt(16 + 32 * (y * y + 4))) / 16), color: 'primary' },
    ],
    points: [
      { x: 2, y: 0, label: 'A(2, 0)', color: 'danger', pos: 'br' },
      { x: 0.5, y: 0, label: '(1/2, 0)', color: 'success', pos: 'tr' },
    ],
    caption: 'চিত্র: PA = 3|x| শর্তে উৎপন্ন অধিবৃত্ত y² − 8x² − 4x + 4 = 0',
  },
  5: {
    bounds: [-3, 7, -6, 4],
    circles: [{ cx: 2, cy: -1, r: 4, color: 'primary', label: 'x²+y²−4x+2y−11=0', deg: 35 }],
    segments: [{ from: [2, -1], to: [6, -1], color: 'danger', dash: true, label: 'r = 4', dy: -10 }],
    points: [{ x: 2, y: -1, label: 'C(2, −1)', color: 'danger', pos: 'bl' }],
    caption: 'চিত্র: C(2, −1) কেন্দ্র ও r = 4 ব্যাসার্ধবিশিষ্ট বৃত্ত x² + y² − 4x + 2y − 11 = 0',
  },
  6: {
    bounds: [-0.5, 5.8, -0.5, 5.8],
    segments: [{ from: [1, 2], to: [3, 4], color: 'muted', dash: true, width: 1.8 }],
    lines: [{ a: 1, b: 1, c: -5, color: 'primary', label: 'x + y − 5 = 0', t: 0.25, dx: 24, dy: -10 }],
    rightAngles: [{ v: [2, 3], p1: [3, 4], p2: [1, 4], color: 'danger', size: 7 }],
    points: [
      { x: 1, y: 2, label: 'A(1, 2)', color: 'primary', pos: 'bl' },
      { x: 3, y: 4, label: 'B(3, 4)', color: 'primary', pos: 'tr' },
      { x: 2, y: 3, label: 'M(2, 3)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: A(1, 2) ও B(3, 4) হতে সমদূরবর্তী বিন্দুর সঞ্চারপথ লম্বদ্বিখণ্ডক x + y − 5 = 0',
  },
  7: {
    bounds: [-1.5, 5, -1.5, 5],
    lines: [
      { a: 1, b: -1, c: 1, color: 'primary', label: 'x − y + 1 = 0', t: 0.72, dy: -12 },
      { a: 1, b: -1, c: -1, color: 'purple', label: 'x − y − 1 = 0', t: 0.72, dy: 12 },
    ],
    points: [
      { x: 3, y: 0, label: 'A(a, 0)', color: 'danger', pos: 'br' },
      { x: 0, y: 3, label: 'B(0, a)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: |PA² − PB²| = 2a ⇒ সমান্তরাল জোড়া সরলরেখা x − y ± 1 = 0 (উদাহরণ: a = 3)',
  },
  8: {
    bounds: [-3.5, 9.5, -17.5, -4.5],
    circles: [{ cx: 3, cy: -11, r: 5, color: 'primary', label: 'x²+y²−6x+22y+105=0', deg: 38 }],
    segments: [{ from: [3, -11], to: [8, -11], color: 'danger', dash: true, label: 'r = 5', dy: -10 }],
    points: [{ x: 3, y: -11, label: 'C(3, −11)', color: 'danger', pos: 'bl' }],
    caption: 'চিত্র: C(3, −11) কেন্দ্র ও r = 5 ব্যাসার্ধবিশিষ্ট বৃত্ত x² + y² − 6x + 22y + 105 = 0',
  },
  9: {
    bounds: [-5.5, 7.5, -5.5, 7.5],
    circles: [{ cx: 1, cy: 1, r: 5, color: 'primary', label: 'x²+y²−2x−2y−23=0', deg: 35 }],
    segments: [{ from: [1, 1], to: [6, 1], color: 'danger', dash: true, label: 'r = 5', dy: -10 }],
    points: [{ x: 1, y: 1, label: 'C(1, 1)', color: 'danger', pos: 'bl' }],
    caption: 'চিত্র: C(1, 1) কেন্দ্র ও r = 5 ব্যাসার্ধবিশিষ্ট বৃত্ত x² + y² − 2x − 2y − 23 = 0',
  },
  10: {
    bounds: [-3.5, 5.5, -3, 3.5],
    lines: [{ a: 8, b: 0, c: -12, color: 'success', label: '2cx = c² − a²', t: 0.72, dx: 26, dy: 0 }],
    points: [
      { x: 2, y: 0, label: 'A(a, 0)', color: 'primary', pos: 'br' },
      { x: -2, y: 0, label: 'B(−a, 0)', color: 'primary', pos: 'bl' },
      { x: 4, y: 0, label: 'C(c, 0)', color: 'purple', pos: 'br' },
      { x: 1.5, y: 2, label: 'P(x, y)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: PA² + PB² = 2PC² ⇒ উল্লম্ব সরলরেখা 2cx = c² − a² (উদাহরণ: a=2, c=4)',
  },
  11: {
    bounds: [-2, 10, -2.5, 7.5],
    // 5x^2+5y^2-44x-22y+49=0 => (x-4.4)^2 + (y-2.2)^2 = 4.4^2+2.2^2-9.8 = 19.36+4.84-9.8 = 14.4 => r = 3.795
    circles: [{ cx: 4.4, cy: 2.2, r: Math.sqrt(14.4), color: 'primary', label: '5x²+5y²−44x−22y+49=0', deg: 35 }],
    points: [
      { x: 2, y: 3, label: 'A(2, 3)', color: 'danger', pos: 'tl' },
      { x: -1, y: 4, label: 'B(−1, 4)', color: 'purple', pos: 'tl' },
      { x: 4.4, y: 2.2, label: 'কেন্দ্র (22/5, 11/5)', color: 'success', pos: 'br' },
    ],
    caption: 'চিত্র: PA : PB = 2 : 3 শর্তে প্রাপ্ত অ্যাপোলোনিয়াস বৃত্ত 5x² + 5y² − 44x − 22y + 49 = 0',
  },
  12: {
    bounds: [-1, 5.5, -0.5, 5.5],
    circles: [{ cx: 2, cy: 2, r: 2, color: 'primary', label: 'x²+y²−ax−2by+b²=0', deg: 35 }],
    segments: [
      { from: [4, 2], to: [2, 4], color: 'success', width: 1.8 },
      { from: [0, 2], to: [2, 4], color: 'success', width: 1.8 },
      { from: [0, 2], to: [4, 2], color: 'muted', dash: true, width: 1.5 },
    ],
    rightAngles: [{ v: [2, 4], p1: [0, 2], p2: [4, 2], color: 'danger', size: 7 }],
    points: [
      { x: 4, y: 2, label: 'A(a, b)', color: 'primary', pos: 'br' },
      { x: 0, y: 2, label: 'B(0, b)', color: 'primary', pos: 'bl' },
      { x: 2, y: 4, label: 'P(x, y)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: ∠APB = 90° ⇒ AB ব্যাসবিশিষ্ট বৃত্ত x² + y² − ax − 2by + b² = 0',
  },
  13: {
    bounds: [-0.5, 6.5, -0.5, 6.5],
    circles: [{ cx: 3, cy: 3, r: Math.sqrt(5), color: 'primary', label: 'x²+y²−(a+c)x−(b+d)y+ac+bd=0', deg: 35 }],
    segments: [
      { from: [1, 2], to: [5, 4], color: 'muted', dash: true, width: 1.5 },
      { from: [1, 2], to: [2, 5], color: 'success', width: 1.9 },
      { from: [5, 4], to: [2, 5], color: 'success', width: 1.9 },
    ],
    rightAngles: [{ v: [2, 5], p1: [1, 2], p2: [5, 4], color: 'danger', size: 7 }],
    points: [
      { x: 1, y: 2, label: 'A(a, b)', color: 'primary', pos: 'bl' },
      { x: 5, y: 4, label: 'C(c, d)', color: 'primary', pos: 'br' },
      { x: 2, y: 5, label: 'B(x, y)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: অতিভুজ AC-কে ব্যাস ধরে অঙ্কিত বৃত্তই সমকোণ শীর্ষ B-এর সঞ্চারপথ',
  },
  14: {
    bounds: [-7.5, 7.5, -6, 6],
    circles: [{ cx: 0, cy: 0, r: 5, color: 'primary', label: 'x² + y² = 25', deg: 42 }],
    segments: [
      { from: [-6, -3], to: [6, 3], color: 'purple', width: 2.2 },
      { from: [0, 0], to: [3, 4], color: 'danger', dash: true, width: 2, label: 'AD = 5', dx: -14, dy: 0 },
    ],
    points: [
      { x: -6, y: -3, label: 'B(−6, −3)', color: 'purple', pos: 'bl' },
      { x: 6, y: 3, label: 'C(6, 3)', color: 'purple', pos: 'tr' },
      { x: 0, y: 0, label: 'D(0, 0)', color: 'fg', pos: 'br' },
      { x: 3, y: 4, label: 'A(x, y)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: BC-এর মধ্যবিন্দু D(0, 0) ও মধ্যমা AD = 5 ⇒ সঞ্চারপথ x² + y² = 25',
  },
  15: {
    bounds: [-8.5, 8.5, -8, 8],
    circles: [{ cx: 0, cy: 0, r: 7, color: 'primary', label: 'x² + y² = 49', deg: 40 }],
    segments: [
      { from: [-6, -3], to: [6, 3], color: 'purple', width: 2.2 },
      { from: [0, 0], to: [0, 7], color: 'danger', dash: true, width: 2, label: 'AD = 7', dx: -18, dy: 0 },
    ],
    points: [
      { x: -6, y: -3, label: 'B(−6, −3)', color: 'purple', pos: 'bl' },
      { x: 6, y: 3, label: 'C(6, 3)', color: 'purple', pos: 'br' },
      { x: 0, y: 0, label: 'D(0, 0)', color: 'fg', pos: 'br' },
      { x: 0, y: 7, label: 'A(x, y)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: BC-এর মধ্যবিন্দু D(0, 0) ও মধ্যমা AD = 7 ⇒ সঞ্চারপথ x² + y² = 49',
  },
  16: {
    bounds: [-4, 6, -1, 10],
    lines: [
      { a: 5, b: -3, c: 0, color: 'primary', label: 'OA: 5x − 3y = 0', t: 0.72, dx: 24, dy: 0 },
      { a: 5, b: -3, c: 16, color: 'success', width: 2.5, label: '5x − 3y + 16 = 0', t: 0.35, dy: -12 },
    ],
    polygons: [{ pts: [[0, 0], [3, 5], [2, 6]], fill: 'warning', opacity: 0.2, stroke: 'warning' }],
    points: [
      { x: 3, y: 5, label: 'A(3, 5)', color: 'primary', pos: 'br' },
      { x: 2, y: 6, label: 'B(2, 6)', color: 'warning', pos: 'tl' },
      { x: 1, y: 7, label: 'C(x, y)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: OA-এর একই পাশে ΔOAC = 2ΔOAB হলে C সর্বদা OA-এর সমান্তরাল 5x − 3y + 16 = 0 রেখায় থাকে',
  },
  17: {
    bounds: [-1, 5.5, -4.5, 4.5],
    curves: [{ pts: sampleCurveX(-4.2, 4.2, (y) => (y * y) / 4), color: 'primary', label: 'y² = 4ax', t: 0.78, dx: 36, dy: -10 }],
    points: [
      { x: 0, y: 0, label: 't=0 (0,0)', color: 'fg', pos: 'bl' },
      { x: 1, y: 2, label: 't=1 (a, 2a)', color: 'danger', pos: 'tl' },
      { x: 4, y: -4, label: 't=−2 (4a, −4a)', color: 'success', pos: 'bl' },
    ],
    caption: 'চিত্র: পরামিতিক বিন্দু (at², 2at) হতে t অপসারণে পরাবৃত্ত y² = 4ax',
  },
  18: {
    bounds: [-4.5, 4.5, -4, 4],
    circles: [{ cx: 0, cy: 0, r: 3, color: 'primary', label: 'x² + y² = a²', deg: 42 }],
    segments: [{ from: [0, 0], to: [3 * Math.cos(0.73), 3 * Math.sin(0.73)], color: 'danger', dash: true, label: 'a', dx: -10, dy: -8 }],
    angles: [{ v: [0, 0], deg1: 0, deg2: 42, r: 22, label: 't', color: 'warning' }],
    points: [{ x: 3 * Math.cos(0.73), y: 3 * Math.sin(0.73), label: 'P(a cos t, a sin t)', color: 'danger', pos: 'tr' }],
    caption: 'চিত্র: (a cos t, a sin t) হতে t অপসারণে বৃত্ত x² + y² = a²',
  },
  19: {
    bounds: [-4, 3, -1, 7],
    lines: [{ a: 2, b: -1, c: 5, color: 'primary', label: '2x − y + 5 = 0', t: 0.72, dx: 26, dy: 0 }],
    points: [
      { x: -1, y: 3, label: 't=0 (−1, 3)', color: 'danger', pos: 'br' },
      { x: 0, y: 5, label: 't=1 (0, 5)', color: 'success', pos: 'tl' },
    ],
    caption: 'চিত্র: পরামিতিক বিন্দু (t − 1, 2t + 3)-এর সঞ্চারপথ সরলরেখা 2x − y + 5 = 0',
  },
  20: {
    bounds: [-1.5, 5.5, -5.5, 3],
    lines: [{ a: 5, b: -3, c: -13, color: 'primary', label: '5x − 3y − 13 = 0', t: 0.72, dx: 28, dy: 0 }],
    points: [
      { x: 2, y: -1, label: 't=0 (2, −1)', color: 'warning', pos: 'tl' },
      { x: 13 / 5, y: 0, label: 'x-ছেদক (13/5, 0)', color: 'danger', pos: 'br' },
      { x: 0, y: -13 / 3, label: 'y-ছেদক (0, −13/3)', color: 'success', pos: 'r' },
    ],
    caption: 'চিত্র: (3t + 2, 5t − 1)-এর সঞ্চারপথ 5x − 3y − 13 = 0 (ছেদিতাংশ 13/5 ও −13/3)',
  },
};
