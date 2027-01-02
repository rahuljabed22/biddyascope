// Dedicated 1-to-1 GeoPlot specs for Exercise 3(G), Problems 30–57
// Every straight line carries its explicit equation; global zero-overlap engine places pills cleanly.

const SQRT2 = Math.SQRT2;
const SQRT3 = Math.sqrt(3);
const SQRT5 = Math.sqrt(5);
const SQRT13 = Math.sqrt(13);

export const FIGURES_3G_PART2 = {
  30: {
    bounds: [-3, 5, -6, 3],
    lines: [
      { a: 12, b: 5, c: -4, color: 'primary', label: '12x + 5y − 4 = 0' },
      { a: 3, b: 4, c: 7, color: 'purple', label: '3x + 4y + 7 = 0' },
      { a: 7, b: -9, c: -37, color: 'danger', dash: true, label: '7x − 9y − 37 = 0' },
      { a: 99, b: 77, c: 71, color: 'success', dash: true, label: '99x + 77y + 71 = 0' },
    ],
    caption: 'চিত্র: 12x + 5y = 4 ও 3x + 4y + 7 = 0-এর পরস্পর লম্ব সমদ্বিখণ্ডকদ্বয়',
  },
  31: {
    bounds: [-5, 3, -5, 3],
    lines: [
      { a: 3, b: -4, c: 3, color: 'primary', label: '3x − 4y + 3 = 0' },
      { a: 4, b: -3, c: 5, color: 'purple', label: '4x − 3y + 5 = 0' },
      { a: 1, b: 1, c: 2, color: 'danger', width: 2.5, dash: true, label: 'স্থূলকোণ: x + y + 2 = 0' },
    ],
    caption: 'চিত্র: a₁a₂ + b₁b₂ = +24 > 0 ⇒ (+) চিহ্নে স্থূলকোণের সমদ্বিখণ্ডক x + y + 2 = 0',
  },
  32: {
    bounds: [-3, 5, -1, 6],
    lines: [
      { a: 3, b: 2, c: -6, color: 'primary', label: '3x + 2y − 6 = 0' },
      { a: 2, b: 3, c: -8, color: 'purple', label: '2x + 3y − 8 = 0' },
      { a: 1, b: -1, c: 2, color: 'danger', width: 2.5, dash: true, label: 'স্থূলকোণ: x − y + 2 = 0' },
    ],
    angles: [
      { v: [-2, 0], deg1: 0, deg2: 45, r: 19, label: '45°', color: 'warning' },
    ],
    caption: 'চিত্র: স্থূলকোণের সমদ্বিখণ্ডক x − y + 2 = 0 ধনাত্মক x-অক্ষের সাথে 45° কোণ করে',
  },
  33: {
    bounds: [-7, 5, -2.5, 6.5],
    lines: [
      { a: 3, b: -4, c: 12, color: 'primary', label: '3x − 4y + 12 = 0' },
      { a: 8, b: 15, c: -12, color: 'purple', label: '8x + 15y − 12 = 0' },
      { a: 1, b: -13, c: 24, color: 'success', width: 2.5, dash: true, label: 'x − 13y + 24 = 0' },
      { a: 91, b: 7, c: 144, color: 'muted', dash: true, label: '91x + 7y + 144 = 0' },
    ],
    caption: 'চিত্র: ধনাত্মক ঢালের (m = 1/13) সমদ্বিখণ্ডকটি x-অক্ষের সাথে সূক্ষ্মকোণ উৎপন্ন করে',
  },
  34: {
    bounds: [-4, 4, -10.5, 2],
    lines: [
      { a: 15, b: -8, c: 3, color: 'primary', label: '15x − 8y + 3 = 0' },
      { a: 4, b: 3, c: 5, color: 'purple', label: '4x + 3y + 5 = 0' },
      { a: 1, b: -13, c: -10, color: 'success', dash: true, label: 'x − 13y − 10 = 0' },
      { a: 143, b: 11, c: 100, color: 'danger', dash: true, label: '143x + 11y + 100 = 0' },
    ],
    points: [
      { x: 0, y: -10 / 13, label: 'P(0, −10/13)', color: 'success', pos: 'tr' },
      { x: 0, y: -100 / 11, label: 'Q(0, −100/11)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: সমদ্বিখণ্ডকদ্বয় y-অক্ষকে P ও Q বিন্দুতে ছেদ করে ⇒ PQ = 1190/143 একক',
  },
  35: {
    bounds: [-2, 4, -2, 3.5],
    lines: [
      { a: 12, b: -5, c: 1, color: 'primary', label: '12x − 5y + 1 = 0' },
      { a: 5, b: 12, c: -16, color: 'purple', label: '5x + 12y − 16 = 0' },
      { a: 7, b: -17, c: 17, color: 'success', dash: true, label: '7x − 17y + 17 = 0' },
    ],
    points: [
      { x: 0, y: 1, label: '(0, 1)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: (0, 1) বিন্দুটি উভয় রেখা হতে সমান 4/13 দূরত্বে ⇒ সমদ্বিখণ্ডকের ওপর অবস্থিত',
  },
  36: {
    bounds: [-4, 2, -2, 4],
    lines: [
      { a: 2, b: 1, c: 3, color: 'primary', label: '2x + y + 3 = 0' },
      { a: 3, b: -4, c: 7, color: 'purple', label: '3x − 4y + 7 = 0' },
      { a: 2 * SQRT5 + 3, b: SQRT5 - 4, c: 3 * SQRT5 + 7, color: 'success', width: 2.5, dash: true, label: 'সূক্ষ্মকোণ সমদ্বিখণ্ডক' },
    ],
    caption: 'চিত্র: a₁a₂ + b₁b₂ = +2 > 0 ⇒ (−) চিহ্নে সূক্ষ্মকোণের সমদ্বিখণ্ডক',
  },
  37: {
    bounds: [-1, 6, -2, 4.5],
    lines: [
      { a: 1, b: 0, c: -3, color: 'primary', label: 'PA: x − 3 = 0' },
      { a: 2, b: 3, c: -6, color: 'purple', label: 'AB: 2x + 3y − 6 = 0' },
      { a: SQRT13 - 2, b: -3, c: 6 - 3 * SQRT13, color: 'success', dash: true, label: 'সমদ্বিখণ্ডক (+)' },
      { a: SQRT13 + 2, b: 3, c: -(6 + 3 * SQRT13), color: 'danger', dash: true, label: 'সমদ্বিখণ্ডক (−)' },
    ],
    points: [
      { x: 3, y: 0, label: 'A(3, 0)', color: 'primary', pos: 'br' },
      { x: 0, y: 2, label: 'B(0, 2)', color: 'purple', pos: 'tl' },
      { x: 3, y: SQRT3, label: 'P(3, √3)', color: 'warning', pos: 'tr' },
    ],
    caption: 'চিত্র: উল্লম্ব রেখা PA (x = 3) ও AB (2x + 3y = 6)-এর মধ্যবর্তী কোণের সমদ্বিখণ্ডকদ্বয়',
  },
  38: {
    bounds: [-2, 6, -2, 5.5],
    lines: [
      { a: 3, b: 2, c: -6, color: 'primary', label: '3x + 2y − 6 = 0' },
      { a: 2, b: -3, c: 0, color: 'purple', label: 'লম্ব: 2x − 3y = 0' },
      { a: 1, b: 5, c: -6, color: 'success', dash: true, label: 'x + 5y − 6 = 0' },
      { a: 5, b: -1, c: -6, color: 'danger', dash: true, label: '5x − y − 6 = 0' },
    ],
    caption: 'চিত্র: 3x + 2y − 6 = 0 ও এর লম্ব 2x − 3y = 0-এর সমদ্বিখণ্ডক x + 5y − 6 = 0 ও 5x − y − 6 = 0',
  },
  39: {
    bounds: [-2, 5, -2, 3.5],
    polygons: [
      { pts: [[0, 0], [3, 0], [0, 1.25]], fill: 'primary', opacity: 0.14, stroke: 'primary' },
    ],
    lines: [
      { a: 5, b: 12, c: -15, color: 'primary', label: '5x + 12y = 15' },
      { a: 1, b: 1, c: 0, color: 'danger', dash: true, label: 'x + y = 0' },
      { a: 5, b: -1, c: -15, color: 'success', dash: true, label: '5x − y − 15 = 0' },
      { a: 8, b: -12, c: 15, color: 'purple', dash: true, label: '8x − 12y + 15 = 0' },
    ],
    points: [
      { x: 3, y: 0, label: 'A(3, 0)', color: 'primary', pos: 'br' },
      { x: 0, y: 1.25, label: 'B(0, 5/4)', color: 'primary', pos: 'tl' },
    ],
    caption: 'চিত্র: △OAB-এর তিনটি কোণের বহির্দ্বিখণ্ডক x + y = 0, 5x − y − 15 = 0 ও 8x − 12y + 15 = 0',
  },
  40: {
    bounds: [-3.5, 3, -1, 4.5],
    polygons: [
      { pts: [[0, 0], [-5 / 3, 0], [0, 5 / 3]], fill: 'success', opacity: 0.16, stroke: 'success' },
    ],
    lines: [
      { a: 2, b: -1, c: 2, color: 'primary', label: '2x − y + 2 = 0' },
      { a: 1, b: -2, c: 3, color: 'purple', label: 'x − 2y + 3 = 0' },
      { a: 3, b: -3, c: 5, color: 'success', width: 2.5, dash: true, label: 'সূক্ষ্মকোণ: 3x − 3y + 5 = 0' },
    ],
    points: [
      { x: -5 / 3, y: 0, label: '(−5/3, 0)', color: 'danger', pos: 'b' },
      { x: 0, y: 5 / 3, label: '(0, 5/3)', color: 'danger', pos: 'r' },
    ],
    caption: 'চিত্র: সূক্ষ্মকোণের সমদ্বিখণ্ডক 3x − 3y + 5 = 0 অক্ষদ্বয়ের সাথে 25/18 বর্গ একক ত্রিভুজ গড়ে',
  },
  41: {
    bounds: [-3.5, 3.5, -2.5, 3.2],
    lines: [
      { a: 3, b: 4, c: -1, color: 'primary', label: '3x + 4y − 1 = 0' },
      { a: 5, b: -12, c: 3, color: 'purple', label: '5x − 12y + 3 = 0' },
      { a: 32, b: -4, c: 1, color: 'danger', width: 2.5, dash: true, label: '32x − 4y + 1 = 0' },
    ],
    caption: 'চিত্র: a₁a₂ + b₁b₂ = −33 < 0 ⇒ (−) চিহ্নে স্থূলকোণের সমদ্বিখণ্ডক 32x − 4y + 1 = 0',
  },
  42: {
    bounds: [-1, 7.5, -1, 6],
    lines: [
      { a: 1, b: -2, c: 0, color: 'primary', label: 'BC: x − 2y = 0' },
      { a: 2, b: 1, c: -5, color: 'purple', label: 'EB: 2x + y − 5 = 0' },
      { a: 1, b: 3, c: -5, color: 'success', dash: true, label: 'x + 3y − 5 = 0' },
      { a: 3, b: -1, c: -5, color: 'danger', dash: true, label: '3x − y − 5 = 0' },
    ],
    rightAngles: [
      { v: [2, 1], p1: [6, 3], p2: [1, 3], color: 'muted', size: 7 },
    ],
    points: [
      { x: 2, y: 1, label: 'B(2, 1)', color: 'warning', pos: 'b' },
      { x: 6, y: 3, label: 'C(6, 3)', color: 'primary', pos: 'br' },
    ],
    caption: 'চিত্র: ∠EBC = 90°-এর সমদ্বিখণ্ডকদ্বয় x + 3y − 5 = 0 এবং 3x − y − 5 = 0',
  },
  43: {
    bounds: [-7, 13, -7, 13],
    lines: [
      { a: 3, b: -2, c: -6, color: 'primary', label: 'AB: 3x − 2y − 6 = 0' },
      { a: 2, b: -3, c: 6, color: 'purple', label: 'BC: 2x − 3y + 6 = 0' },
      { a: 1, b: 1, c: -12, color: 'danger', dash: true, label: 'x + y − 12 = 0' },
      { a: 1, b: -1, c: 0, color: 'success', dash: true, label: 'x − y = 0' },
    ],
    rightAngles: [
      { v: [6, 6], p1: [9, 9], p2: [9, 3], color: 'warning', size: 7.5 },
    ],
    points: [
      { x: 6, y: 6, label: 'B(6, 6)', color: 'warning', pos: 'tl' },
    ],
    caption: 'চিত্র: ∠ABC-এর সমদ্বিখণ্ডকদ্বয় x + y − 12 = 0 ও x − y = 0 পরস্পর লম্ব (90°)',
  },
  44: {
    bounds: [-4, 4, -4, 4],
    lines: [
      { a: 4, b: 3, c: 0, color: 'primary', label: '4x + 3y = 0' },
      { a: 2, b: -1, c: 0, color: 'success', dash: true, label: '2x − y = 0 (m=2)' },
      { a: 1, b: 2, c: 0, color: 'danger', dash: true, label: 'x + 2y = 0 (m=−½)' },
    ],
    rightAngles: [
      { v: [0, 0], p1: [1, 2], p2: [2, -1], color: 'warning', size: 7.5 },
    ],
    caption: 'চিত্র: 4x + 3y = 0 ও x-অক্ষের (y = 0) সমদ্বিখণ্ডকদ্বয় 2x − y = 0 ও x + 2y = 0 পরস্পর লম্ব',
  },
  45: {
    bounds: [-1, 5, -1, 5],
    lines: [
      { a: 1, b: 1, c: -3, color: 'primary', label: 'CA: x + y − 3 = 0' },
      { a: 3, b: 2, c: -8, color: 'purple', label: 'CB: 3x + 2y − 8 = 0' },
      { a: SQRT13 - 3 * SQRT2, b: SQRT13 - 2 * SQRT2, c: 8 * SQRT2 - 3 * SQRT13, color: 'success', dash: true, label: 'অন্তর্দ্বিখণ্ডক' },
    ],
    points: [
      { x: 3, y: 0, label: 'A(3, 0)', color: 'primary', pos: 'br' },
      { x: 2, y: 1, label: 'C(2, 1)', color: 'warning', pos: 'tr' },
      { x: 0, y: 4, label: 'B(0, 4)', color: 'purple', pos: 'tl' },
    ],
    caption: 'চিত্র: CA ও CB রেখাদ্বয়ের মধ্যবর্তী ∠ACB-এর সমদ্বিখণ্ডক',
  },
  46: {
    bounds: [-12, 8, -4, 18],
    lines: [
      { a: 3, b: 8, c: -24, color: 'primary', label: '3x + 8y − 24 = 0' },
      { a: 8, b: 3, c: 48, color: 'purple', label: '8x + 3y + 48 = 0' },
      { a: 5, b: -5, c: 72, color: 'danger', width: 2.5, dash: true, label: 'স্থূলকোণ: 5x − 5y + 72 = 0' },
    ],
    points: [
      { x: 0, y: 72 / 5, label: '(0, 72/5)', color: 'success', pos: 'r' },
    ],
    caption: 'চিত্র: স্থূলকোণের সমদ্বিখণ্ডক 5x − 5y + 72 = 0 দ্বারা y-অক্ষের খণ্ডিতাংশ 72/5 একক',
  },
  47: {
    bounds: [-4, 4, -2, 4],
    lines: [
      { a: 4, b: -4, c: 6, color: 'primary', label: '4x − 4y + 6 = 0' },
      { a: 1, b: 7, c: -3, color: 'purple', label: 'x + 7y − 3 = 0' },
      { a: 8, b: -24, c: 21, color: 'success', width: 2.5, dash: true, label: 'সূক্ষ্মকোণ: 8x − 24y + 21 = 0' },
    ],
    caption: 'চিত্র: a₁a₂ + b₁b₂ < 0 ⇒ (+) চিহ্নে সূক্ষ্মকোণের সমদ্বিখণ্ডক 8x − 24y + 21 = 0',
  },
  48: {
    bounds: [-2, 16, -2, 16],
    polygons: [
      { pts: [[0, 4], [3, 0], [96 / 7, 100 / 7]], fill: 'primary', opacity: 0.12, stroke: 'primary' },
    ],
    circles: [
      { cx: 3, cy: 25 / 7, r: 15 / 7, color: 'success', dash: true, label: 'অন্তর্বৃত্ত' },
    ],
    lines: [
      { a: 4, b: 3, c: -12, color: 'primary', label: '4x + 3y = 12' },
      { a: 3, b: -4, c: 16, color: 'purple', label: '3x − 4y + 16 = 0' },
      { a: 4, b: -3, c: -12, color: 'warning', label: '4x − 3y = 12' },
    ],
    points: [
      { x: 0, y: 4, label: 'A(0,4)', color: 'primary', pos: 'tl' },
      { x: 3, y: 0, label: 'B(3,0)', color: 'primary', pos: 'br' },
      { x: 3, y: 25 / 7, label: 'I(3, 25/7)', color: 'danger', pos: 'r' },
    ],
    caption: 'চিত্র: তিনটি বাহু দ্বারা গঠিত ত্রিভুজের অন্তঃকেন্দ্র I(3, 25/7)',
  },
  49: {
    bounds: [-25, 6, -14, 7],
    polygons: [
      { pts: [[0, 0], [-22, -11], [-1, 3]], fill: 'primary', opacity: 0.13, stroke: 'primary' },
    ],
    lines: [
      { a: 3, b: 2, c: 0, color: 'danger', dash: true, label: '3x + 2y = 0' },
      { a: 2, b: 1, c: -1, color: 'success', dash: true, label: '2x + y − 1 = 0' },
    ],
    points: [
      { x: 0, y: 0, label: 'A(0,0)', color: 'primary', pos: 'tr' },
      { x: -22, y: -11, label: 'B(−22,−11)', color: 'primary', pos: 'tl' },
      { x: -1, y: 3, label: 'C(−1,3)', color: 'primary', pos: 'tl' },
      { x: 2, y: -3, label: 'H(2, −3)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: স্থূলকোণী ত্রিভুজটির লম্বকেন্দ্র H(2, −3) ত্রিভুজের বাইরে অবস্থিত',
  },
  50: {
    bounds: [-4, 8, -5, 8],
    polygons: [
      { pts: [[6, 1], [1, 6], [-2, -3]], fill: 'primary', opacity: 0.13, stroke: 'primary' },
    ],
    segments: [
      { from: [6, 1], to: [3, 2], color: 'danger', dash: true },
      { from: [1, 6], to: [3, 2], color: 'danger', dash: true },
      { from: [-2, -3], to: [3, 2], color: 'danger', dash: true },
    ],
    points: [
      { x: 6, y: 1, label: 'A(6, 1)', color: 'primary', pos: 'r' },
      { x: 1, y: 6, label: 'B(1, 6)', color: 'primary', pos: 'tl' },
      { x: 3, y: 2, label: 'লম্বকেন্দ্র P(3, 2)', color: 'warning', pos: 'r' },
      { x: -2, y: -3, label: 'C(−2, −3)', color: 'danger', pos: 'bl' },
    ],
    caption: 'চিত্র: A(6, 1), B(1, 6) ও লম্বকেন্দ্র P(3, 2) হতে প্রাপ্ত ৩য় শীর্ষ C(−2, −3)',
  },
  51: {
    bounds: [-1, 5.5, -1, 4.5],
    polygons: [
      { pts: [[0, 0], [4, 0], [0, 3]], fill: 'primary', opacity: 0.12, stroke: 'primary' },
    ],
    circles: [
      { cx: 1, cy: 1, r: 1, color: 'success', dash: true, label: 'অন্তর্বৃত্ত (r=1)' },
    ],
    lines: [
      { a: 1, b: -1, c: 0, color: 'danger', dash: true, label: 'x − y = 0' },
      { a: 1, b: 3, c: -4, color: 'success', dash: true, label: 'x + 3y − 4 = 0' },
      { a: 2, b: 1, c: -3, color: 'purple', dash: true, label: '2x + y − 3 = 0' },
    ],
    points: [
      { x: 4, y: 0, label: 'A(4, 0)', color: 'primary', pos: 'br' },
      { x: 0, y: 3, label: 'B(0, 3)', color: 'primary', pos: 'tl' },
      { x: 1, y: 1, label: 'I(1, 1)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: তিনটি অন্তর্দ্বিখণ্ডক I(1, 1) বিন্দুতে সমবিন্দু',
  },
  52: {
    bounds: [-8, 8, -2, 12],
    polygons: [
      { pts: [[-3, 0], [3, 0], [6, 6]], fill: 'primary', opacity: 0.12, stroke: 'primary' },
    ],
    circles: [
      { cx: 0, cy: 21 / 4, r: Math.hypot(3, 21 / 4), color: 'success', dash: true, label: 'পরিবৃত্ত' },
    ],
    points: [
      { x: -3, y: 0, label: 'A(−3,0)', color: 'primary', pos: 'bl' },
      { x: 3, y: 0, label: 'B(3,0)', color: 'primary', pos: 'br' },
      { x: 6, y: 6, label: 'C(6,6)', color: 'primary', pos: 'tr' },
      { x: 0, y: 21 / 4, label: 'O(0, 21/4)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: △ABC-এর পরিকেন্দ্র O(0, 21/4), যেখান থেকে OA = OB = OC',
  },
  53: {
    bounds: [-6, 7, -7, 7],
    polygons: [
      { pts: [[5, 1], [1, 5], [-4, -5]], fill: 'success', opacity: 0.14, stroke: 'success' },
    ],
    segments: [
      { from: [5, 1], to: [3, 2], color: 'danger', dash: true },
      { from: [1, 5], to: [3, 2], color: 'danger', dash: true },
      { from: [-4, -5], to: [3, 2], color: 'danger', dash: true },
    ],
    points: [
      { x: 5, y: 1, label: 'P(5, 1)', color: 'primary', pos: 'r' },
      { x: 1, y: 5, label: 'Q(1, 5)', color: 'primary', pos: 'tl' },
      { x: 3, y: 2, label: 'লম্বকেন্দ্র C(3, 2)', color: 'warning', pos: 'r' },
      { x: -4, y: -5, label: 'R(−4, −5)', color: 'danger', pos: 'bl' },
    ],
    caption: 'চিত্র: R(−4, −5) নির্ণয়ের পর △PQR-এর ক্ষেত্রফল = 30 বর্গ একক',
  },
  54: {
    bounds: [-15, 7, -16, 6],
    polygons: [
      { pts: [[0, 4], [96 / 25, -28 / 25], [-96 / 7, -100 / 7]], fill: 'primary', opacity: 0.12, stroke: 'primary' },
    ],
    circles: [
      { cx: 0, cy: -4 / 7, r: 96 / 35, color: 'success', dash: true, label: 'অন্তর্বৃত্ত' },
    ],
    lines: [
      { a: 4, b: 3, c: -12, color: 'primary', label: '4x + 3y − 12 = 0' },
      { a: 3, b: -4, c: -16, color: 'purple', label: '3x − 4y − 16 = 0' },
      { a: 4, b: -3, c: 12, color: 'warning', label: '4x − 3y + 12 = 0' },
    ],
    points: [
      { x: 0, y: 4, label: 'A(0, 4)', color: 'primary', pos: 'tr' },
      { x: 0, y: -4 / 7, label: 'I(0, −4/7)', color: 'danger', pos: 'r' },
    ],
    caption: 'চিত্র: y-অক্ষে প্রতিসম ত্রিভুজটির অন্তঃকেন্দ্র I(0, −4/7)',
  },
  55: {
    bounds: [-2.5, 4.5, -1, 4.5],
    lines: [
      { a: 4, b: 3, c: -7, color: 'primary', width: 2.5, label: 'দর্পণ: 4x + 3y − 7 = 0' },
    ],
    segments: [
      { from: [2, 3], to: [-1.2, 0.6], color: 'danger', dash: true, label: "PP' = 2d = 4" },
    ],
    rightAngles: [
      { v: [0.4, 1.8], p1: [2, 3], p2: [1.75, 0], color: 'muted', size: 7 },
    ],
    points: [
      { x: 2, y: 3, label: 'P(2, 3)', color: 'warning', pos: 'tr' },
      { x: -1.2, y: 0.6, label: "প্রতিবিম্ব P'", color: 'success', pos: 'bl' },
    ],
    caption: "চিত্র: P(2, 3) ও তার প্রতিবিম্ব P'-এর মধ্যবর্তী দূরত্ব 2d = 4 একক",
  },
  56: {
    bounds: [-5, 5, -1.5, 7.5],
    lines: [
      { a: 1, b: -1, c: 4, color: 'primary', label: 'x − y + 4 = 0' },
      { a: 1, b: 2, c: -4, color: 'purple', label: 'x + 2y − 4 = 0' },
    ],
    segments: [
      { from: [0, 0], to: [1, 6], color: 'danger', dash: true },
    ],
    points: [
      { x: 0, y: 0, label: 'O(0, 0)', color: 'success', pos: 'bl' },
      { x: 1, y: 6, label: 'P(1, 6)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: O(0, 0) ও P(1, 6) উভয় রেখারই বিপরীত পার্শ্বে ⇒ বিপ্রতীপ কোণে অবস্থিত',
  },
  57: {
    bounds: [-4, 4, -3, 4],
    lines: [
      { a: 2, b: 3, c: 5, color: 'primary', label: '2x + 3y + 5 = 0' },
      { a: 4, b: -6, c: -7, color: 'purple', label: '4x − 6y − 7 = 0' },
      { a: 8, b: 0, c: 3, color: 'danger', width: 2.5, dash: true, label: '8x + 3 = 0' },
    ],
    points: [
      { x: 1, y: 2, label: 'P(1, 2)', color: 'warning', pos: 'tr' },
    ],
    caption: 'চিত্র: f(1,2)·g(1,2) < 0 ⇒ (−) চিহ্নের সমদ্বিখণ্ডক 8x + 3 = 0',
  },
};
