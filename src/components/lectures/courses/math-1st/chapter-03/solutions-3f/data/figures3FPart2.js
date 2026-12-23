// Exact 1:1 Euclidean GeoPlot specifications for Solution Sheet 3(F) — Problems 46 to 79

const SQRT3 = Math.sqrt(3);

export const FIGURES_3F_PART2 = {
  // ===== PATTERN 5 (46–65) =====
  46: {
    bounds: [-5, 4, -2, 6],
    lines: [
      { a: 3, b: -1, c: 7, color: 'primary', label: '3x−y+7=0', t: 0.82, dx: 26, dy: 0 },
      { a: 5, b: 3, c: -1, color: 'purple', label: '5x+3y−1=0', t: 0.78, dx: 28, dy: 0 },
    ],
    angles: [
      { v: [-10 / 7, 19 / 7], deg1: 71.57, deg2: 120.96, r: 22, label: 'θ', color: 'warning' },
    ],
    points: [
      { x: -10 / 7, y: 19 / 7, color: 'danger', r: 3.5 },
    ],
    caption: 'চিত্র: 3x − y + 7 = 0 (m₁=3) ও 5x + 3y − 1 = 0 (m₂=−5/3)-এর অন্তর্ভুক্ত কোণ θ = tan⁻¹(±7/6)',
  },
  47: {
    bounds: [-11, 4, -11, 2],
    lines: [
      { a: 1, b: -SQRT3, c: -7, color: 'primary', label: 'x−√3y=7 (30°)', t: 0.78, dy: 13 },
      { a: SQRT3, b: -1, c: 5, color: 'purple', label: '√3x−y+5=0 (60°)', t: 0.78, dx: -30, dy: -6 },
    ],
    angles: [
      { v: [-3.5 - 2.5 * SQRT3, -3.5 * SQRT3 - 2.5], deg1: 30, deg2: 60, r: 26, label: '30°', color: 'warning' },
    ],
    points: [
      { x: -3.5 - 2.5 * SQRT3, y: -3.5 * SQRT3 - 2.5, color: 'danger', r: 3.5 },
    ],
    caption: 'চিত্র: ঢাল 1/√3 (30°) ও √3 (60°) রেখাদ্বয়ের অন্তর্গত সূক্ষ্মকোণ 60° − 30° = 30°',
  },
  48: {
    bounds: [-5, 10, -4, 9.5],
    lines: [
      { a: 3, b: 4, c: -11, color: 'primary', label: '3x+4y=11', t: 0.25, dx: -16, dy: 12 },
      { a: 1, b: -7, c: 43, color: 'success', width: 2.3, label: 'x−7y+43=0', t: 0.24, dy: -8 },
      { a: 7, b: 1, c: -49, color: 'purple', width: 2.3, label: '7x+y−49=0', t: 0.78, dx: 28, dy: 0 },
    ],
    rightAngles: [
      { v: [6, 7], p1: [-1, 6], p2: [7, 0], color: 'muted', size: 7 },
    ],
    angles: [
      { v: [-3.8, 5.6], deg1: -36.87, deg2: 8.13, r: 22, label: '45°', color: 'warning' },
      { v: [7.4, -2.8], deg1: 98.13, deg2: 143.13, r: 22, label: '45°', color: 'warning' },
    ],
    points: [
      { x: 6, y: 7, label: '(6, 7)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: (6, 7) বিন্দুগামী দুটি রেখা 3x + 4y = 11-এর সাথে প্রত্যেকে 45° কোণ করে (নিজেরা 90°)',
  },
  49: {
    bounds: [-1, 11.5, -4, 6],
    lines: [
      { a: 1, b: 4, c: -2, color: 'primary', label: 'CD: x + 4y = 2', t: 0.82, dy: 12 },
      { a: 3, b: -5, c: -7, color: 'success', width: 2.3, label: '3x−5y−7=0', t: 0.8, dy: -8 },
      { a: 5, b: 3, c: -23, color: 'purple', width: 2.3, label: '5x+3y−23=0', t: 0.22, dx: 30, dy: 0 },
    ],
    rightAngles: [
      { v: [4, 1], p1: [9, 4], p2: [1, 6], color: 'muted', size: 7 },
    ],
    points: [
      { x: 10, y: -2, label: 'C(10,−2)', color: 'primary', pos: 'tl' },
      { x: 2, y: 0, label: 'D(2,0)', color: 'primary', pos: 'bl' },
      { x: 4, y: 1, label: '(4, 1)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: (4, 1) বিন্দুগামী 3x − 5y − 7 = 0 ও 5x + 3y − 23 = 0 রেখা দুটি CD-এর সাথে 45° কোণ করে',
  },
  50: {
    bounds: [-2, 6.5, 1, 8.5],
    polygons: [
      { pts: [[3, 4], [1.5 + 0.5 * SQRT3, 5.5 + 0.5 * SQRT3], [1.5 - 0.5 * SQRT3, 5.5 - 0.5 * SQRT3]], fill: 'warning', opacity: 0.14 },
    ],
    lines: [
      { a: 1, b: -1, c: 4, color: 'primary', label: 'x−y+4=0', t: 0.84, dy: -8 },
      { a: 2 + SQRT3, b: 1, c: -(10 + 3 * SQRT3), color: 'success', width: 2.3, label: '(2+√3)x+y=10+3√3', t: 0.22, dx: 24, dy: 0 },
      { a: 2 - SQRT3, b: 1, c: -(10 - 3 * SQRT3), color: 'purple', width: 2.3, label: '(2−√3)x+y=10−3√3', t: 0.78, dy: -8 },
    ],
    angles: [
      { v: [3, 4], deg1: 105, deg2: 165, r: 18, label: '60°', color: 'warning' },
    ],
    points: [
      { x: 3, y: 4, label: '(3, 4)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: (3, 4) বিন্দুগামী দুটি রেখা x − y + 4 = 0-এর সাথে 60° কোণ করে একটি সমবাহু ত্রিভুজ গড়ে',
  },
  51: {
    bounds: [-3, 6, -2, 5],
    lines: [
      { a: 1, b: -2, c: 1, color: 'primary', label: 'x−2y+1=0', t: 0.8, dy: 12 },
      { a: 3, b: -1, c: -1, color: 'success', width: 2.3, label: '3x−y−1=0', t: 0.82, dx: 26, dy: 0 },
      { a: 1, b: 3, c: -7, color: 'purple', width: 2.3, label: 'x+3y−7=0', t: 0.22, dy: -8 },
    ],
    rightAngles: [
      { v: [1, 2], p1: [2, 5], p2: [4, 1], color: 'muted', size: 7 },
    ],
    points: [
      { x: 1, y: 2, label: '(1, 2)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: (1, 2) বিন্দুগামী 3x − y − 1 = 0 ও x + 3y − 7 = 0 রেখা দুটি x − 2y + 1 = 0-এর সাথে 45° কোণ করে',
  },
  52: {
    bounds: [-1, 9, -2, 7],
    lines: [
      { a: 5, b: 9, c: -27, color: 'primary', label: '5x+9y=27', t: 0.22, dy: -8 },
      { a: 2, b: -7, c: 18, color: 'success', width: 2.3, label: '2x−7y+18=0', t: 0.25, dy: -8 },
      { a: 7, b: 2, c: -43, color: 'purple', width: 2.3, label: '7x+2y−43=0', t: 0.82, dx: 28, dy: 0 },
    ],
    rightAngles: [
      { v: [5, 4], p1: [-2, 2], p2: [7, -3], color: 'muted', size: 7 },
    ],
    points: [
      { x: 5, y: 4, label: '(5, 4)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: (5, 4) বিন্দুগামী 2x − 7y + 18 = 0 ও 7x + 2y − 43 = 0 রেখাদ্বয় মূল রেখার সাথে 45° কোণে আনত',
  },
  53: {
    bounds: [0, 12, -9, 1],
    lines: [
      { a: SQRT3, b: 1, c: -1, color: 'primary', label: '√3x+y=1', t: 0.25, dx: 24, dy: 0 },
      { a: 0, b: 1, c: 7, color: 'success', width: 2.4, label: 'y+7=0', t: 0.25, dy: -8 },
      { a: SQRT3, b: -1, c: -(7 + 6 * SQRT3), color: 'purple', width: 2.4, label: '√3x−y−7−6√3=0', t: 0.72, dx: 20, dy: 8 },
    ],
    angles: [
      { v: [6, -7], deg1: 0, deg2: 60, r: 20, label: '60°', color: 'warning' },
    ],
    points: [
      { x: 6, y: -7, label: '(6, −7)', color: 'danger', pos: 'b' },
    ],
    caption: 'চিত্র: (6, −7) বিন্দুগামী অনুভূমিক y + 7 = 0 এবং √3x − y − 7 − 6√3 = 0 রেখা দুটি 60° কোণ তৈরি করে',
  },
  54: {
    bounds: [-2, 6, -1, 6],
    lines: [
      { a: 2, b: 1, c: -7, color: 'primary', label: '2x+y=7', t: 0.78, dx: 22, dy: 0 },
      { a: 1, b: 3, c: -10, color: 'success', width: 2.3, label: 'x+3y−10=0', t: 0.78, dy: -8 },
      { a: 3, b: -1, c: 0, color: 'purple', width: 2.3, label: '3x−y=0', t: 0.22, dx: -18, dy: 0 },
    ],
    rightAngles: [
      { v: [1, 3], p1: [4, 2], p2: [0, 0], color: 'muted', size: 7 },
    ],
    points: [
      { x: 1, y: 3, label: '(1, 3)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: (1, 3) বিন্দুগামী x + 3y − 10 = 0 ও 3x − y = 0 রেখাদ্বয় 2x + y = 7-এর সাথে 45° কোণে আনত',
  },
  55: {
    bounds: [-3, 3.5, -2.5, 2.5],
    lines: [
      { a: 1, b: -2, c: -1, color: 'primary', dash: true, label: 'x − 2y − 1 = 0', t: 0.82, dy: 12 },
      { a: 2, b: 3, c: 2, color: 'purple', dash: true, label: '2x + 3y + 2 = 0', t: 0.22, dy: -8 },
      { a: 7, b: -7, c: -3, color: 'success', width: 2.5, label: '7x−7y−3=0', t: 0.78, dx: -24, dy: -8 },
    ],
    angles: [
      { v: [3 / 7, 0], deg1: 0, deg2: 45, r: 20, label: '45°', color: 'warning' },
    ],
    points: [
      { x: -1 / 7, y: -4 / 7, label: '(−1/7, −4/7)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: ছেদবিন্দু (−1/7, −4/7) দিয়ে tan 45° = 1 ঢালে যায় 7x − 7y − 3 = 0',
  },
  56: {
    bounds: [-3, 3, -1.5, 3.5],
    lines: [
      { a: 5, b: -9, c: 13, color: 'muted', dash: true, label: '5x − 9y + 13 = 0', t: 0.82, dy: -8 },
      { a: 9, b: -5, c: 11, color: 'muted', dash: true, label: '9x − 5y + 11 = 0', t: 0.22, dx: -18, dy: 0 },
      { a: 7, b: -7, c: 12, color: 'success', width: 2.4, label: '7x−7y+12=0', t: 0.78, dx: -24, dy: -8 },
      { a: 2, b: 2, c: -1, color: 'purple', width: 2.4, label: '2x+2y−1=0', t: 0.78, dx: 24, dy: 4 },
    ],
    angles: [
      { v: [-12 / 7, 0], deg1: 0, deg2: 45, r: 17, label: '45°', color: 'warning' },
      { v: [0.5, 0], deg1: 315, deg2: 360, r: 17, label: '45°', color: 'warning' },
    ],
    points: [
      { x: -17 / 28, y: 31 / 28, label: '(−17/28, 31/28)', color: 'danger', pos: 't' },
    ],
    caption: 'চিত্র: ছেদবিন্দুগামী ও x-অক্ষের সাথে ±45° কোণকারী দুটি রেখা: 7x − 7y + 12 = 0 ও 2x + 2y − 1 = 0',
  },
  57: {
    bounds: [-3, 6, -2, 5],
    lines: [
      { a: 2, b: -3, c: 0, color: 'primary', label: '3y=2x', t: 0.82, dy: -6 },
      { a: 7, b: -4, c: 0, color: 'success', width: 2.4, label: '4y=7x', t: 0.82, dx: 22, dy: 0 },
      { a: 1, b: -8, c: 0, color: 'purple', width: 2.4, label: '8y=x', t: 0.84, dy: 12 },
    ],
    angles: [
      { v: [0, 0], deg1: 7.13, deg2: 33.69, r: 28, label: 'θ', color: 'warning' },
      { v: [0, 0], deg1: 33.69, deg2: 60.26, r: 24, label: 'θ', color: 'warning' },
    ],
    points: [
      { x: 0, y: 0, label: 'O(0,0)', color: 'danger', pos: 'bl' },
    ],
    caption: 'চিত্র: মূলবিন্দুগামী 4y = 7x এবং 8y = x রেখা দুটি 3y = 2x-এর দুই পাশে θ = tan⁻¹(1/2) কোণ করে',
  },
  58: {
    bounds: [-3, 4, -3, 5],
    lines: [
      { a: 2, b: 1, c: 0, color: 'primary', label: 'y=−2x', t: 0.22, dx: -18, dy: 0 },
      { a: 1, b: 3, c: 0, color: 'muted', dash: true, label: 'x + 3y = 0 (বর্জন)', t: 0.8, dy: 12 },
      { a: 3, b: -1, c: 0, color: 'success', width: 2.6, label: 'y=3x (m>0)', t: 0.8, dx: 26, dy: 0 },
    ],
    angles: [
      { v: [0, 0], deg1: 71.57, deg2: 116.57, r: 24, label: '45°', color: 'warning' },
    ],
    points: [
      { x: 0, y: 0, label: 'O', color: 'danger', pos: 'bl' },
    ],
    caption: 'চিত্র: y = −2x-এর সাথে 45° কোণে ধনাত্মক ঢালবিশিষ্ট একমাত্র মূলবিন্দুগামী রেখা y = 3x',
  },
  59: {
    bounds: [-1, 6, -2.5, 3.5],
    polygons: [
      { pts: [[1, 2], [0.56, -1.08], [3.64, -1.52], [4.08, 1.56]], fill: 'primary', opacity: 0.14, stroke: 'primary' },
    ],
    lines: [
      { a: 3, b: -4, c: -6, color: 'warning', width: 2.1, dash: true, label: 'কর্ণ BD: 3x−4y=6', t: 0.82, dy: 12 },
      { a: 7, b: -1, c: -5, color: 'success', width: 2.4, label: '7x−y−5=0', t: 0.2, dx: -26, dy: 0 },
      { a: 1, b: 7, c: -15, color: 'purple', width: 2.4, label: 'x+7y−15=0', t: 0.82, dy: -8 },
    ],
    rightAngles: [
      { v: [1, 2], p1: [0.56, -1.08], p2: [4.08, 1.56], color: 'danger', size: 7.5 },
    ],
    angles: [
      { v: [0.56, -1.08], deg1: 36.87, deg2: 81.87, r: 18, label: '45°', color: 'warning' },
    ],
    points: [
      { x: 1, y: 2, label: 'A(1,2)', color: 'danger', pos: 'tl' },
      { x: 0.56, y: -1.08, label: 'B', color: 'primary', pos: 'bl' },
      { x: 3.64, y: -1.52, label: 'C', color: 'muted', pos: 'br' },
      { x: 4.08, y: 1.56, label: 'D', color: 'primary', pos: 'tr' },
    ],
    caption: 'চিত্র: ABCD বর্গের প্রতিটি বাহু কর্ণ BD-এর সাথে 45° কোণ করে ⇒ বাহুদ্বয় 7x − y − 5 = 0 ও x + 7y − 15 = 0',
  },
  60: {
    bounds: [-5, 4, -2, 5.5],
    lines: [
      { a: 3, b: -4, c: 12, color: 'primary', label: 'AB: 3x − 4y + 12 = 0', t: 0.25, dy: -8 },
      { a: 7, b: -1, c: 9, color: 'success', width: 2.3, label: '7x−y+9=0', t: 0.82, dx: 26, dy: 0 },
      { a: 1, b: 7, c: -13, color: 'purple', width: 2.3, label: 'x+7y−13=0', t: 0.78, dy: 12 },
    ],
    rightAngles: [
      { v: [-1, 2], p1: [0, 9], p2: [6, 1], color: 'muted', size: 7 },
    ],
    points: [
      { x: -4, y: 0, label: 'A(−4,0)', color: 'primary', pos: 'b' },
      { x: 0, y: 3, label: 'B(0,3)', color: 'primary', pos: 'tr' },
      { x: -1, y: 2, label: '(−1, 2)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: (−1, 2) বিন্দুগামী 7x − y + 9 = 0 ও x + 7y − 13 = 0 রেখা দুটি AB-এর সাথে 45° কোণ করে',
  },
  61: {
    bounds: [-1, 7, -3, 4.5],
    lines: [
      { a: 3, b: 4, c: -12, color: 'primary', label: 'AC: 3x + 4y = 12', t: 0.28, dy: -8 },
      { a: 1, b: -7, c: -4, color: 'success', width: 2.4, label: 'x−7y−4=0', t: 0.22, dy: 12 },
      { a: 7, b: 1, c: -28, color: 'purple', width: 2.4, label: '7x+y−28=0', t: 0.24, dx: 28, dy: 0 },
    ],
    angles: [
      { v: [4, 0], deg1: 98.13, deg2: 143.13, r: 22, label: '45°', color: 'warning' },
      { v: [4, 0], deg1: 143.13, deg2: 188.13, r: 26, label: '45°', color: 'warning' },
    ],
    points: [
      { x: 4, y: 0, label: 'A(4,0)', color: 'danger', pos: 'br' },
      { x: 0, y: 3, label: 'C(0,3)', color: 'primary', pos: 'tr' },
    ],
    caption: 'চিত্র: A(4, 0) বিন্দুতেই AC-এর দুই পাশে 45° কোণে x − 7y − 4 = 0 এবং 7x + y − 28 = 0',
  },
  62: {
    bounds: [-2, 6, -4, 4],
    lines: [
      { a: 2, b: -1, c: 1, color: 'primary', label: '2x−y+1=0', t: 0.78, dx: -26, dy: 0 },
      { a: 1, b: -1, c: -3, color: 'success', width: 2.3, label: 'x−y−3=0', t: 0.8, dy: 12 },
      { a: 7, b: -1, c: -15, color: 'purple', width: 2.3, label: '7x−y−15=0', t: 0.78, dx: 28, dy: 0 },
    ],
    points: [
      { x: 2, y: -1, label: 'L(2, −1)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: L(2, −1) বিন্দুগামী x − y − 3 = 0 ও 7x − y − 15 = 0 রেখা দুটি মূল রেখার সাথে tan⁻¹(1/3) কোণ করে',
  },
  63: {
    bounds: [-2, 5, -3, 4],
    lines: [
      { a: 1, b: -1, c: 0, color: 'primary', label: 'y=x (45°)', t: 0.82, dy: -8 },
      { a: 2 + SQRT3, b: -1, c: -(3 + SQRT3), color: 'success', width: 2.3, label: '(2+√3)x−y=3+√3', t: 0.78, dx: 24, dy: 0 },
      { a: 2 - SQRT3, b: -1, c: -(3 - SQRT3), color: 'purple', width: 2.3, label: '(2−√3)x−y=3−√3', t: 0.8, dy: 12 },
    ],
    angles: [
      { v: [1, -1], deg1: 15, deg2: 75, r: 20, label: '60°', color: 'warning' },
    ],
    points: [
      { x: 1, y: -1, label: 'P(1, −1)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: P(1, −1) দিয়ে y = x (45°)-এর সাথে ±30° কোণে 75° ও 15° নতিকোণের রেখাদ্বয়',
  },
  64: {
    bounds: [-8, 8, -5, 9],
    lines: [
      { a: 1, b: 1, c: 7, color: 'primary', label: 'x+y=−7', t: 0.72, dy: 12 },
      { a: SQRT3 - 2, b: -1, c: 11 - 3 * SQRT3, color: 'success', width: 2.3, label: '(√3−2)x−y=3√3−11', t: 0.24, dy: -8 },
      { a: 2 + SQRT3, b: 1, c: -(11 + 3 * SQRT3), color: 'purple', width: 2.3, label: '(2+√3)x+y=11+3√3', t: 0.25, dx: 26, dy: 0 },
    ],
    angles: [
      { v: [3, 5], deg1: 105, deg2: 165, r: 20, label: '60°', color: 'warning' },
    ],
    points: [
      { x: 3, y: 5, label: '(3, 5)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: (3, 5) বিন্দুগামী ও x + y = −7 (135°)-এর সাথে 30° কোণকারী 105° ও 165° রেখাদ্বয়',
  },
  65: {
    bounds: [-2, 5, -3, 5],
    lines: [
      { a: 4, b: 1, c: -4, color: 'primary', label: 'AB: 4x + y = 4', t: 0.22, dx: 18, dy: 0 },
      { a: 3, b: 5, c: 2, color: 'success', width: 2.4, label: '3x + 5y + 2 = 0', t: 0.8, dy: 12 },
      { a: 5, b: -3, c: -8, color: 'purple', width: 2.4, label: '5x − 3y − 8 = 0', t: 0.8, dx: 24, dy: 0 },
    ],
    rightAngles: [
      { v: [1, -1], p1: [4, 4], p2: [6, -4], color: 'danger' },
    ],
    points: [
      { x: 1, y: 0, label: 'A(1,0)', color: 'primary', pos: 'tr' },
      { x: 0, y: 4, label: 'B(0,4)', color: 'primary', pos: 'tl' },
      { x: 1, y: -1, label: '(1,−1)', color: 'danger', pos: 'bl' },
    ],
    caption: 'চিত্র: AB-এর দুই পাশে 45° + 45° = 90° ⇒ m₁·m₂ = (−3/5)(5/3) = −1 (পরস্পর লম্ব)',
  },

  // ===== PATTERN 6 (66–79) =====
  66: {
    bounds: [-1, 10.5, -2, 10],
    lines: [
      { a: 7, b: 13, c: -87, color: 'muted', dash: true, label: '7x + 13y = 87', t: 0.24, dy: -8 },
      { a: 5, b: -8, c: 7, color: 'muted', dash: true, label: '5x − 8y + 7 = 0', t: 0.22, dy: 12 },
      { a: 1, b: 1, c: -9, color: 'success', width: 2.4, label: 'x+y=9', t: 0.78, dx: 18, dy: -6 },
      { a: 1, b: -1, c: -1, color: 'purple', width: 2.4, label: 'x−y=1', t: 0.78, dx: 18, dy: 10 },
    ],
    points: [
      { x: 5, y: 4, label: '(5, 4)', color: 'danger', pos: 'tr' },
      { x: 9, y: 0, label: '(9,0)', color: 'success', pos: 'b', r: 3 },
      { x: 0, y: 9, label: '(0,9)', color: 'success', pos: 'r', r: 3 },
      { x: 1, y: 0, label: '(1,0)', color: 'purple', pos: 'b', r: 3 },
    ],
    caption: 'চিত্র: ছেদবিন্দু (5, 4) দিয়ে সমান সাংখ্য মানের ছেদকবিশিষ্ট দুটি রেখা x + y = 9 এবং x − y = 1',
  },
  67: {
    bounds: [-0.4, 1.0, -0.3, 1.0],
    lines: [
      { a: 3, b: -4, c: 1, color: 'primary', dash: true, label: '3x − 4y + 1 = 0', t: 0.8, dy: -8 },
      { a: 5, b: 1, c: -1, color: 'purple', dash: true, label: '5x + y = 1', t: 0.25, dx: 18, dy: 0 },
      { a: 23, b: 23, c: -11, color: 'success', width: 2.5, label: '23x+23y=11', t: 0.78, dx: 24, dy: -6 },
    ],
    points: [
      { x: 3 / 23, y: 8 / 23, label: '(3/23, 8/23)', color: 'danger', pos: 'tr' },
      { x: 11 / 23, y: 0, label: 'a=11/23', color: 'success', pos: 'b', r: 3 },
      { x: 0, y: 11 / 23, label: 'b=11/23', color: 'success', pos: 'r', r: 3 },
    ],
    caption: 'চিত্র: একই চিহ্নের সমান ছেদক (a = b = 11/23) বিশিষ্ট একমাত্র রেখা 23x + 23y = 11',
  },
  68: {
    bounds: [-2, 4, -2, 4],
    lines: [
      { a: 5, b: -4, c: -1, color: 'muted', dash: true, label: '5x − 4y − 1 = 0', t: 0.82, dx: 18, dy: 0 },
      { a: -8, b: 7, c: 1, color: 'muted', dash: true, label: '−8x + 7y + 1 = 0', t: 0.2, dx: -20, dy: 0 },
      { a: 4, b: 3, c: -5, color: 'primary', label: '4x+3y−5=0', t: 0.24, dx: 26, dy: -6 },
      { a: 3, b: -4, c: 1, color: 'success', width: 2.5, label: '3x−4y+1=0', t: 0.78, dy: 12 },
    ],
    rightAngles: [
      { v: [17 / 25, 19 / 25], p1: [17 / 25 + 4, 19 / 25 + 3], p2: [17 / 25 + 3, 19 / 25 - 4], color: 'danger' },
    ],
    points: [
      { x: 1, y: 1, label: '(1, 1)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: ছেদবিন্দু (1, 1) দিয়ে 4x + 3y − 5 = 0-এর ওপর লম্ব রেখা 3x − 4y + 1 = 0',
  },
  69: {
    bounds: [-1.5, 4, -1.5, 3.5],
    lines: [
      { a: 4, b: -3, c: -1, color: 'muted', dash: true, label: '4x − 3y = 1', t: 0.82, dx: 18, dy: 0 },
      { a: 2, b: -5, c: 3, color: 'muted', dash: true, label: '2x − 5y + 3 = 0', t: 0.82, dy: 12 },
      { a: 1, b: 1, c: -2, color: 'success', width: 2.4, label: 'x+y−2=0', t: 0.25, dx: 20, dy: -6 },
      { a: 1, b: -1, c: 0, color: 'purple', width: 2.4, label: 'x−y=0', t: 0.78, dx: -18, dy: -8 },
    ],
    angles: [
      { v: [0, 0], deg1: 0, deg2: 45, r: 18, label: '45°', color: 'warning' },
      { v: [2, 0], deg1: 135, deg2: 180, r: 18, label: '45°', color: 'warning' },
    ],
    points: [
      { x: 1, y: 1, label: '(1, 1)', color: 'danger', pos: 't' },
    ],
    caption: 'চিত্র: ছেদবিন্দু (1, 1) দিয়ে অক্ষদ্বয়ের সাথে সমান (45°) কোণকারী রেখাদ্বয় x + y − 2 = 0 ও x − y = 0',
  },
  70: {
    bounds: [-1, 10, -5, 4],
    lines: [
      { a: 1, b: -2, c: -8, color: 'purple', dash: true, label: 'CD: x − 2y = 8', t: 0.25, dy: 12 },
      { a: 1, b: 2, c: -4, color: 'primary', label: 'AB: x+2y=4', t: 0.24, dy: -8 },
      { a: 2, b: -1, c: -13, color: 'success', width: 2.5, label: '2x−y−13=0', t: 0.8, dx: 26, dy: 0 },
    ],
    rightAngles: [
      { v: [6, -1], p1: [0, 2], p2: [7, 1], color: 'danger' },
    ],
    points: [
      { x: 0, y: -4, label: 'C(0,−4)', color: 'purple', pos: 'r' },
      { x: 8, y: 0, label: 'D(8,0)', color: 'purple', pos: 'tl' },
      { x: 6, y: -1, label: 'E(6, −1)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: AB ও CD-এর ছেদবিন্দু E(6, −1)-তে AB-এর ওপর লম্ব রেখা 2x − y − 13 = 0',
  },
  71: {
    bounds: [-1, 4.5, -1, 3.5],
    lines: [
      { a: 2, b: 1, c: -3, color: 'primary', label: '2x+y−3=0', t: 0.22, dx: 26, dy: 0 },
      { a: 1, b: -2, c: -1, color: 'success', dash: true, label: 'লম্ব: x − 2y = 1', t: 0.82, dy: -8 },
    ],
    segments: [
      { from: [3, 1], to: [7 / 5, 1 / 5], color: 'danger', width: 2.4 },
    ],
    rightAngles: [
      { v: [7 / 5, 1 / 5], p1: [0, 3], p2: [3, 1], color: 'danger' },
    ],
    points: [
      { x: 3, y: 1, label: 'P(3,1)', color: 'danger', pos: 'tr' },
      { x: 7 / 5, y: 1 / 5, label: 'N(7/5, 1/5)', color: 'success', pos: 'bl' },
    ],
    caption: 'চিত্র: P(3, 1) হতে 2x + y − 3 = 0-এর ওপর অঙ্কিত লম্বের পাদবিন্দু N(7/5, 1/5)',
  },
  72: {
    bounds: [-1, 4, -0.5, 4],
    lines: [
      { a: 4, b: 3, c: -7, color: 'primary', label: '4x+3y−7=0', t: 0.82, dx: 28, dy: 0 },
      { a: 3, b: -4, c: 6, color: 'success', dash: true, label: 'লম্ব: 3x − 4y + 6 = 0', t: 0.24, dy: -8 },
    ],
    segments: [
      { from: [2, 3], to: [2 / 5, 9 / 5], color: 'danger', width: 2.5, label: 'PN = 2', dx: 0, dy: -8 },
    ],
    rightAngles: [
      { v: [2 / 5, 9 / 5], p1: [1.75, 0], p2: [2, 3], color: 'danger' },
    ],
    points: [
      { x: 2, y: 3, label: 'P(2,3)', color: 'danger', pos: 'tr' },
      { x: 2 / 5, y: 9 / 5, label: 'N(2/5, 9/5)', color: 'success', pos: 'bl' },
    ],
    caption: 'চিত্র: পাদবিন্দু N(2/5, 9/5) এবং লম্ব দূরত্ব PN = 2 একক',
  },
  73: {
    bounds: [0, 5.5, 0, 6],
    lines: [
      { a: 3, b: 1, c: -10, color: 'primary', label: 'AB: 3x+y=10', t: 0.78, dx: 28, dy: 0 },
      { a: 1, b: -3, c: 11, color: 'success', dash: true, label: 'লম্ব: x − 3y + 11 = 0', t: 0.22, dy: -8 },
    ],
    segments: [
      { from: [4, 5], to: [1.9, 4.3], color: 'danger', width: 2.4 },
    ],
    rightAngles: [
      { v: [1.9, 4.3], p1: [3, 1], p2: [4, 5], color: 'danger' },
    ],
    points: [
      { x: 2, y: 4, label: 'A(2,4)', color: 'primary', pos: 'bl' },
      { x: 3, y: 1, label: 'B(3,1)', color: 'primary', pos: 'r' },
      { x: 4, y: 5, label: 'C(4,5)', color: 'danger', pos: 'tr' },
      { x: 1.9, y: 4.3, label: 'N(19/10, 43/10)', color: 'success', pos: 'tl' },
    ],
    caption: 'চিত্র: C(4, 5) হতে AB রেখার ওপর অঙ্কিত লম্বের পাদবিন্দু N(19/10, 43/10)',
  },
  74: {
    bounds: [-0.8, 4.2, -0.6, 4.8],
    lines: [
      { a: 4, b: 3, c: -12, color: 'primary', label: 'AB: 4x+3y=12', t: 0.25, dx: 28, dy: -6 },
      { a: 3, b: -4, c: -2, color: 'success', dash: true, label: 'CD: 3x − 4y − 2 = 0', t: 0.22, dy: 10 },
    ],
    segments: [
      { from: [2, 1], to: [54 / 25, 28 / 25], color: 'danger', width: 2.5 },
    ],
    rightAngles: [
      { v: [54 / 25, 28 / 25], p1: [0, 4], p2: [2, 1], color: 'danger', size: 6.5 },
    ],
    points: [
      { x: 3, y: 0, label: 'A(3,0)', color: 'primary', pos: 'b' },
      { x: 0, y: 4, label: 'B(0,4)', color: 'primary', pos: 'r' },
      { x: 2, y: 1, label: 'C(2,1)', color: 'danger', pos: 'bl' },
      { x: 54 / 25, y: 28 / 25, label: 'D(54/25, 28/25)', color: 'success', pos: 'tr' },
    ],
    caption: 'চিত্র: C(2, 1) থেকে AB-এর ওপর অঙ্কিত লম্ব CD-এর পাদবিন্দু D(54/25, 28/25)',
  },
  75: {
    bounds: [0, 5.5, 0.5, 6],
    lines: [
      { a: 1, b: -1, c: 1, color: 'primary', label: 'AB: x−y+1=0', t: 0.8, dy: -8 },
      { a: 1, b: 1, c: -5, color: 'success', dash: true, label: 'x+y=5', t: 0.82, dy: 12 },
    ],
    segments: [
      { from: [3, 2], to: [2, 3], color: 'danger', width: 2.5 },
    ],
    rightAngles: [
      { v: [2, 3], p1: [4, 5], p2: [3, 2], color: 'danger' },
    ],
    points: [
      { x: 1, y: 2, label: 'A(1,2)', color: 'primary', pos: 'tl' },
      { x: 4, y: 5, label: 'B(4,5)', color: 'primary', pos: 'tl' },
      { x: 3, y: 2, label: 'P(3,2)', color: 'danger', pos: 'br' },
      { x: 2, y: 3, label: 'N(2,3)', color: 'success', pos: 'tl' },
    ],
    caption: 'চিত্র: P(3, 2) থেকে AB-এর ওপর অঙ্কিত লম্বের পাদবিন্দু N(2, 3)',
  },
  76: {
    bounds: [-3, 7, -3.5, 5.5],
    lines: [
      { a: 1, b: -2, c: 7, color: 'primary', label: 'x−2y+7=0', t: 0.82, dy: -8 },
      { a: 1, b: 1, c: -3, color: 'success', dash: true, label: 'লম্বদ্বিখণ্ডক: x + y = 3', t: 0.78, dx: 30, dy: 0 },
    ],
    segments: [
      { from: [-1 / 3, 10 / 3], to: [5, -1], color: 'warning', dash: true, width: 1.8, label: 'PA', dx: 10, dy: -6 },
      { from: [-1 / 3, 10 / 3], to: [4, -2], color: 'warning', dash: true, width: 1.8, label: 'PB', dx: -12, dy: 8 },
    ],
    points: [
      { x: 5, y: -1, label: 'A(5,−1)', color: 'purple', pos: 'r' },
      { x: 4, y: -2, label: 'B(4,−2)', color: 'purple', pos: 'b' },
      { x: -1 / 3, y: 10 / 3, label: 'P(−1/3, 10/3)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: x − 2y + 7 = 0 ও AB-এর লম্বদ্বিখণ্ডকের ছেদবিন্দু P(−1/3, 10/3) হতে PA = PB',
  },
  77: {
    bounds: [-4, 4, 0, 5.5],
    lines: [
      { a: 4, b: -2, c: 7, color: 'primary', label: '4x−2y+7=0', t: 0.82, dx: 26, dy: 0 },
      { a: 8, b: -2, c: 7, color: 'success', dash: true, label: 'লম্বদ্বিখণ্ডক: 8x − 2y + 7 = 0', t: 0.22, dx: 26, dy: 0 },
    ],
    segments: [
      { from: [0, 3.5], to: [2, 3], color: 'warning', dash: true, width: 1.8, label: 'PA', dx: 0, dy: 12 },
      { from: [0, 3.5], to: [-2, 4], color: 'warning', dash: true, width: 1.8, label: 'PB', dx: 0, dy: -7 },
    ],
    points: [
      { x: 2, y: 3, label: 'A(2,3)', color: 'purple', pos: 'br' },
      { x: -2, y: 4, label: 'B(−2,4)', color: 'purple', pos: 'tl' },
      { x: 0, y: 3.5, label: 'P(0, 7/2)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: 4x − 2y + 7 = 0 রেখায় P(0, 7/2) বিন্দুটি A(2, 3) ও B(−2, 4) হতে সমদূরবর্তী (PA = PB)',
  },
  78: {
    bounds: [-2, 3, -3.5, 6],
    lines: [
      { a: 6, b: -1, c: -2, color: 'primary', width: 2.5, label: 'y = 6x − 2', t: 0.78, dx: 28, dy: 0 },
    ],
    points: [
      { x: 0, y: -2, label: '(0, −2)', color: 'danger', pos: 'r' },
      { x: 1 / 3, y: 0, label: '(1/3, 0)', color: 'warning', pos: 'br' },
      { x: 1, y: 4, label: '(1, 4)', color: 'success', pos: 'r' },
    ],
    caption: 'চিত্র: (0, −2), (1/3, 0) ও (1, 4) বিন্দু যোগ করে প্রাপ্ত y = 6x − 2-এর লেখচিত্র',
  },
  79: {
    bounds: [-1, 6, -1, 6.5],
    polygons: [
      { pts: [[0, 0], [4, 0], [0, 5]], fill: 'success', opacity: 0.2, stroke: 'success' },
    ],
    lines: [
      { a: 5, b: 4, c: -20, color: 'primary', width: 2.5, label: '5x+4y=20', t: 0.55, dx: 26, dy: -6 },
    ],
    rightAngles: [
      { v: [0, 0], p1: [4, 0], p2: [0, 5], color: 'muted', size: 7 },
    ],
    points: [
      { x: 0, y: 0, label: 'O', color: 'muted', pos: 'bl' },
      { x: 4, y: 0, label: 'A(4, 0)', color: 'danger', pos: 'b' },
      { x: 0, y: 5, label: 'B(0, 5)', color: 'danger', pos: 'r' },
    ],
    caption: 'চিত্র: 5x + 4y = 20 রেখার লেখচিত্র এবং অক্ষদ্বয়ের সাথে গঠিত △OAB-এর ক্ষেত্রফল = ½ × 4 × 5 = 10 বর্গএকক',
  },
};
