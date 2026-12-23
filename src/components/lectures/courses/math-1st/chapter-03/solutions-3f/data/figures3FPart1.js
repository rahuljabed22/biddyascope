// Exact 1:1 Euclidean GeoPlot specifications for Solution Sheet 3(F) — Problems 1 to 45

const SQRT3 = Math.sqrt(3);
const SQRT5 = Math.sqrt(5);

export const FIGURES_3F_PART1 = {
  // ===== PATTERN 0 (1–8) =====
  1: {
    bounds: [-4, 6, -5, 3],
    lines: [
      { a: 1, b: -1, c: -4, color: 'primary', label: 'x−y−4=0', t: 0.78, dy: -8 },
      { a: 1, b: 1, c: 2, color: 'purple', label: 'x+y+2=0', t: 0.24, dy: -8 },
    ],
    points: [
      { x: 1, y: -3, label: '(1, −3)', color: 'danger', pos: 'r' },
    ],
    caption: 'চিত্র: x − y − 4 = 0 ও x + y + 2 = 0 রেখাদ্বয়ের ছেদবিন্দু (1, −3)',
  },
  2: {
    bounds: [-2, 6, -2, 6],
    lines: [
      { a: 11, b: 2, c: -33, color: 'primary', label: '11x+2y−33=0', t: 0.26, dx: 36, dy: 0 },
    ],
    points: [
      { x: 3, y: 0, label: '(3, 0)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: 11x + 2y − 33 = 0 রেখা x-অক্ষকে (y = 0) (3, 0) বিন্দুতে ছেদ করে',
  },
  3: {
    bounds: [-3, 5, -2, 5],
    lines: [
      { a: 2, b: -3, c: 4, color: 'primary', dash: true, label: '2x − 3y + 4 = 0', t: 0.25, dy: -8 },
      { a: 1, b: 1, c: -3, color: 'purple', dash: true, label: 'x + y − 3 = 0', t: 0.78, dy: -8 },
      { a: 2, b: -1, c: 0, color: 'success', width: 2.5, label: '2x−y=0', t: 0.84, dx: 26, dy: 4 },
    ],
    points: [
      { x: 0, y: 0, label: 'O(0,0)', color: 'warning', pos: 'br' },
      { x: 1, y: 2, label: '(1, 2)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: মূলবিন্দু O(0, 0) ও L₁, L₂-এর ছেদবিন্দু (1, 2) দিয়ে যায় 2x − y = 0',
  },
  4: {
    bounds: [-1, 7, -1, 7],
    lines: [
      { a: 1, b: 2, c: -6, color: 'primary', dash: true, label: 'x/a+y/b=1', t: 0.78, dy: -7 },
      { a: 2, b: 1, c: -6, color: 'purple', dash: true, label: 'x/b+y/a=1', t: 0.22, dx: 30, dy: 0 },
      { a: 1, b: -1, c: 0, color: 'success', width: 2.5, label: 'x−y=0', t: 0.76, dx: -18, dy: -8 },
    ],
    points: [
      { x: 6, y: 0, label: '(a,0)', color: 'primary', pos: 'b' },
      { x: 0, y: 3, label: '(0,b)', color: 'primary', pos: 'l' },
      { x: 3, y: 0, label: '(b,0)', color: 'purple', pos: 'b' },
      { x: 0, y: 6, label: '(0,a)', color: 'purple', pos: 'r' },
      { x: 2, y: 2, label: 'ছেদবিন্দু', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: প্রতিসম রেখাদ্বয়ের ছেদবিন্দু ও মূলবিন্দুগামী রেখা সর্বদা x − y = 0 (উদাহরণ: a=6, b=3)',
  },
  5: {
    bounds: [-2, 7, -6, 4],
    lines: [
      { a: 4, b: 3, c: -8, color: 'primary', dash: true, label: '4x+3y=8', t: 0.2, dx: 24, dy: -6 },
      { a: 1, b: 1, c: -1, color: 'purple', dash: true, label: 'x+y=1', t: 0.2, dx: -18, dy: 8 },
      { a: 4, b: 5, c: 0, color: 'success', width: 2.5, label: '4x+5y=0', t: 0.85, dx: -16, dy: 14 },
    ],
    points: [
      { x: 0, y: 0, label: 'O', color: 'warning', pos: 'tr' },
      { x: 5, y: -4, label: '(5, −4)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: মূলবিন্দু O ও রেখাদ্বয়ের ছেদবিন্দু (5, −4) দিয়ে যায় 4x + 5y = 0',
  },
  6: {
    bounds: [-9, 3, -2, 7],
    lines: [
      { a: 3, b: 5, c: -2, color: 'primary', label: '3x+5y−2=0', t: 0.8, dy: -7 },
      { a: 2, b: 3, c: 0, color: 'purple', label: '2x+3y=0', t: 0.78, dy: 12 },
      { a: 1, b: 1, c: 2, color: 'success', label: 'ax+by+1=0', t: 0.2, dx: 26, dy: 8 },
    ],
    points: [
      { x: -6, y: 4, label: '(−6, 4)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: তিনটি সমবিন্দু রেখা একই বিন্দু (−6, 4) দিয়ে যায় ⇒ 6a − 4b = 1',
  },
  7: {
    bounds: [-3, 5, -3, 5],
    lines: [
      { a: 2, b: -3, c: 1, color: 'primary', label: 'ax+by+c=0', t: 0.82, dy: -7 },
      { a: -3, b: 1, c: 2, color: 'purple', label: 'bx+cy+a=0', t: 0.78, dx: 30, dy: 0 },
      { a: 1, b: 2, c: -3, color: 'success', label: 'cx+ay+b=0', t: 0.22, dy: -8 },
    ],
    points: [
      { x: 1, y: 1, label: '(1, 1)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: a + b + c = 0 হলে চক্রক্রমিক রেখাত্রয় (1, 1) বিন্দুতে সমবিন্দু হয় (যেমন a=2, b=−3, c=1)',
  },
  8: {
    bounds: [-4, 6, -1, 6],
    lines: [
      { a: 2, b: 3, c: -10, color: 'primary', label: '2x + 3y − 10 = 0', t: 0.82, dy: -8 },
      { a: 1, b: -2, c: 5, color: 'purple', label: 'x − 2y + 5 = 0', t: 0.22, dy: -8 },
      { a: 3, b: 1, c: -5, color: 'success', dash: true, label: 'k=1: 3x + y = 5', t: 0.76, dx: 20, dy: 0 },
      { a: 1, b: 5, c: -15, color: 'warning', dash: true, label: 'k=−1: x + 5y = 15', t: 0.82, dy: 10 },
    ],
    points: [
      { x: 5 / 7, y: 20 / 7, label: 'স্থির (5/7, 20/7)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: k-এর যেকোনো মানের জন্য L₁ + kL₂ = 0 রেখাটি স্থির বিন্দু (5/7, 20/7) দিয়ে যায়',
  },

  // ===== PATTERN 1 (9–15) =====
  9: {
    bounds: [-4, 4, -3, 3],
    lines: [
      { a: 10, b: 11, c: 12, color: 'primary', label: '10x+11y+12=0', t: 0.35, dx: -14, dy: 12 },
      { a: 10, b: 11, c: -13, color: 'success', label: '10x+11y−13=0', t: 0.65, dx: 14, dy: -8 },
    ],
    caption: 'চিত্র: উভয় রেখার ঢাল m₁ = m₂ = −10/11 সমান ⇒ রেখাদ্বয় পরস্পর সমান্তরাল',
  },
  10: {
    bounds: [-4, 4, -4, 3],
    lines: [
      { a: 5, b: 4, c: 6, color: 'primary', label: '5x+4y+6=0', t: 0.22, dx: 28, dy: -4 },
      { a: 8, b: -10, c: -5, color: 'success', label: '8x − 10y − 5 = 0 (k=16/15)', t: 0.76, dy: -9 },
    ],
    rightAngles: [
      { v: [-20 / 41, -73 / 82], p1: [-20 / 41 + 4, -73 / 82 - 5], p2: [-20 / 41 + 5, -73 / 82 + 4], color: 'danger' },
    ],
    points: [
      { x: -20 / 41, y: -73 / 82, color: 'danger', r: 3.5 },
    ],
    caption: 'চিত্র: k = 16/15 হলে 5x + 4y + 6 = 0 ও 3kx − 4y − 2 = 0 পরস্পর 90° কোণে লম্ব',
  },
  11: {
    bounds: [-6, 7, -1, 8],
    lines: [
      { a: 1, b: -3, c: 13, color: 'primary', label: 'x − 3y + 13 = 0', t: 0.74, dy: -8 },
      { a: 3, b: 1, c: 7, color: 'success', label: '3x + y + 7 = 0', t: 0.78, dx: 22, dy: 0 },
    ],
    rightAngles: [
      { v: [-3.4, 3.2], p1: [-3.4 + 3, 3.2 + 1], p2: [-3.4 + 1, 3.2 - 3], color: 'danger' },
    ],
    points: [
      { x: 2, y: 5, label: '(2,5)', color: 'primary', pos: 'br' },
      { x: 5, y: 6, label: '(5,6)', color: 'primary', pos: 'br' },
      { x: -4, y: 5, label: '(−4,5)', color: 'success', pos: 'tr' },
      { x: -3, y: 2, label: '(−3,2)', color: 'success', pos: 'r' },
    ],
    caption: 'চিত্র: m₁ = 1/3 এবং m₂ = −3 ⇒ m₁·m₂ = −1, তাই রেখাদ্বয় পরস্পর লম্ব',
  },
  12: {
    bounds: [-5, 7, -3, 9],
    polygons: [
      { pts: [[1, -2], [-3, 0], [1, 8], [5, 6]], fill: 'primary', opacity: 0.14, stroke: 'primary' },
    ],
    segments: [
      { from: [1, -2], to: [1, 8], color: 'warning', dash: true, width: 1.4 },
      { from: [-3, 0], to: [5, 6], color: 'warning', dash: true, width: 1.4 },
    ],
    rightAngles: [
      { v: [1, -2], p1: [-3, 0], p2: [5, 6], color: 'danger' },
    ],
    points: [
      { x: 1, y: -2, label: 'A(1,−2)', color: 'primary', pos: 'b' },
      { x: -3, y: 0, label: 'B(−3,0)', color: 'primary', pos: 'l' },
      { x: 5, y: 6, label: 'C(5,6)', color: 'primary', pos: 'r' },
      { x: 1, y: 8, label: 'D(1,8)', color: 'danger', pos: 't' },
      { x: 1, y: 3, label: 'M', color: 'warning', pos: 'r', r: 3 },
    ],
    caption: 'চিত্র: AB ⊥ AC (∠A = 90°) এবং কর্ণদ্বয়ের মধ্যবিন্দু সমান ⇒ ৪র্থ শীর্ষ D(1, 8)',
  },
  13: {
    bounds: [-1, 7, -3, 5],
    polygons: [
      { pts: [[1, 1], [3, 4], [5, -2]], fill: 'primary', opacity: 0.12, stroke: 'primary' },
    ],
    segments: [
      { from: [2, 2.5], to: [3, -0.5], color: 'success', width: 2.6, label: 'DE', dx: -12, dy: 4 },
      { from: [3, 4], to: [5, -2], color: 'danger', width: 2.4, label: 'BC', dx: 12, dy: 0 },
    ],
    points: [
      { x: 1, y: 1, label: 'A(1,1)', color: 'primary', pos: 'l' },
      { x: 3, y: 4, label: 'B(3,4)', color: 'primary', pos: 't' },
      { x: 5, y: -2, label: 'C(5,−2)', color: 'primary', pos: 'r' },
      { x: 2, y: 2.5, label: 'D(2, 5/2)', color: 'success', pos: 'tl' },
      { x: 3, y: -0.5, label: 'E(3, −1/2)', color: 'success', pos: 'bl' },
    ],
    caption: 'চিত্র: মধ্যবিন্দু সংযোজক DE: 6x + 2y − 17 = 0 রেখা BC-এর সমান্তরাল (m = −3) ও অর্ধেক (√10 = ½·2√10)',
  },
  14: {
    bounds: [-5, 5, -4, 3],
    lines: [
      { a: 1, b: 2, c: 3, color: 'primary', label: 'x+2y+3=0', t: 0.32, dy: 12 },
      { a: 1, b: 2, c: -1, color: 'success', label: 'x+2y−1=0', t: 0.72, dy: -8 },
    ],
    points: [
      { x: 1, y: -2, label: '(1,−2)', color: 'primary', pos: 'br', r: 3.2 },
      { x: -5, y: 3, color: 'success', r: 3.2 },
    ],
    caption: 'চিত্র: পরামিতি t অপসারণে রেখাদ্বয় x + 2y + 3 = 0 ও x + 2y − 1 = 0 (উভয়ের ঢাল −1/2 ⇒ সমান্তরাল)',
  },
  15: {
    bounds: [-6, 3, -6, 3],
    lines: [
      { a: 2, b: -1, c: 1, color: 'primary', label: '2x−y+1=0', t: 0.75, dx: 28, dy: 0 },
      { a: 1, b: 2, c: 8, color: 'success', label: 'x+2y+8=0', t: 0.25, dy: -9 },
    ],
    rightAngles: [
      { v: [-2, -3], p1: [-1, -1], p2: [0, -4], color: 'danger' },
    ],
    points: [
      { x: -2, y: -3, label: '(−2, −3)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: m₁·m₂ = 2·(−1/2) = −1 এবং রেখাদ্বয় (−2, −3) বিন্দুতে সমকোণে ছেদ করে',
  },

  // ===== PATTERN 2 (16–25) =====
  16: {
    bounds: [-4, 5, -2, 5],
    lines: [
      { a: 3, b: -4, c: 8, color: 'primary', dash: true, label: '3x−4y+8=0', t: 0.35, dy: -8 },
      { a: 3, b: -4, c: 5, color: 'success', width: 2.5, label: '3x−4y+5=0', t: 0.72, dy: 13 },
    ],
    points: [
      { x: 1, y: 2, label: '(1, 2)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: 3x − 4y + 8 = 0-এর সমান্তরাল ও (1, 2) বিন্দুগামী রেখা 3x − 4y + 5 = 0',
  },
  17: {
    bounds: [-4, 8, -5, 3],
    lines: [
      { a: 2, b: 11, c: -2, color: 'primary', dash: true, label: '2x+11y−2=0', t: 0.72, dy: -8 },
      { a: 2, b: 11, c: 25, color: 'success', width: 2.5, label: '2x+11y+25=0', t: 0.35, dy: 13 },
    ],
    points: [
      { x: 4, y: -3, label: '(4, −3)', color: 'danger', pos: 'b' },
    ],
    caption: 'চিত্র: 2x + 11y − 2 = 0-এর সমান্তরাল ও (4, −3) বিন্দুগামী রেখা 2x + 11y + 25 = 0',
  },
  18: {
    bounds: [-2, 8, -5, 4],
    lines: [
      { a: 4, b: 3, c: -6, color: 'primary', dash: true, label: '4x+3y=6', t: 0.25, dx: 24, dy: 0 },
      { a: 1, b: -2, c: -7, color: 'purple', dash: true, label: 'x−2y=7', t: 0.8, dy: 12 },
      { a: 0, b: 1, c: 2, color: 'success', width: 2.5, label: 'y+2=0', t: 0.25, dy: 12 },
    ],
    points: [
      { x: 3, y: -2, label: '(3, −2)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: ছেদবিন্দু (3, −2) দিয়ে যায় ও x-অক্ষের সমান্তরাল অনুভূমিক রেখা y + 2 = 0',
  },
  19: {
    bounds: [-2, 6, -2, 5],
    lines: [
      { a: 2, b: -7, c: 11, color: 'primary', dash: true, label: '2x − 7y + 11 = 0', t: 0.78, dy: -8 },
      { a: 1, b: 3, c: -8, color: 'purple', dash: true, label: 'x + 3y − 8 = 0', t: 0.78, dy: 10 },
      { a: 13, b: 0, c: -23, color: 'success', width: 2.5, label: '13x−23=0', t: 0.22, dx: 28, dy: 0 },
    ],
    points: [
      { x: 23 / 13, y: 27 / 13, label: '(23/13, 27/13)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: ছেদবিন্দু দিয়ে যায় ও y-অক্ষের সমান্তরাল উল্লম্ব রেখা 13x − 23 = 0',
  },
  20: {
    bounds: [-3, 4, -2, 4],
    lines: [
      { a: 2, b: -3, c: 4, color: 'primary', dash: true, label: '2x − 3y + 4 = 0', t: 0.78, dy: -8 },
      { a: 3, b: 3, c: -5, color: 'purple', dash: true, label: '3x + 3y − 5 = 0', t: 0.78, dy: 10 },
      { a: 5, b: 0, c: -1, color: 'success', width: 2.5, label: '5x−1=0', t: 0.22, dx: 24, dy: 0 },
    ],
    points: [
      { x: 0.2, y: 22 / 15, label: '(1/5, 22/15)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: y-অক্ষের সমান্তরাল ও L₁, L₂-এর ছেদবিন্দুগামী উল্লম্ব রেখা 5x − 1 = 0',
  },
  21: {
    bounds: [-1, 6, -1, 7],
    lines: [
      { a: 2, b: -1, c: -1, color: 'muted', dash: true, label: '2x−y=1', t: 0.8, dx: 22, dy: 0 },
      { a: 3, b: -4, c: 6, color: 'purple', dash: true, label: '3x−4y+6=0', t: 0.2, dy: -8 },
      { a: 4, b: 3, c: -6, color: 'primary', dash: true, label: '4x+3y=6', t: 0.72, dx: -22, dy: 4 },
      { a: 4, b: 3, c: -17, color: 'success', width: 2.5, label: '4x+3y=17', t: 0.3, dx: 26, dy: -4 },
    ],
    points: [
      { x: 2, y: 3, label: '(2, 3)', color: 'danger', pos: 'tr' },
      { x: 17 / 4, y: 0, label: 'a=17/4', color: 'success', pos: 'b' },
      { x: 0, y: 17 / 3, label: 'b=17/3', color: 'success', pos: 'r' },
    ],
    caption: 'চিত্র: ছেদবিন্দু (2, 3) দিয়ে 4x + 3y = 6-এর সমান্তরাল রেখা 4x + 3y = 17 ⇒ a = 17/4, b = 17/3',
  },
  22: {
    bounds: [-5, 2, -1.5, 4],
    polygons: [
      { pts: [[0, 0], [-3, 0], [-4, 2], [-1, 2]], fill: 'primary', opacity: 0.14, stroke: 'primary' },
    ],
    lines: [
      { a: 1, b: -1, c: 3, color: 'success', width: 2.5, label: 'কর্ণ PR: y=x+3', t: 0.8, dx: -16, dy: -8 },
    ],
    points: [
      { x: 0, y: 0, label: 'O(0,0)', color: 'muted', pos: 'br' },
      { x: -3, y: 0, label: 'P(−3,0)', color: 'danger', pos: 'b' },
      { x: -4, y: 2, label: 'Q(−4,2)', color: 'primary', pos: 'tl' },
      { x: -1, y: 2, label: 'R(−1,2)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: OPQR সামান্তরিকের R(−1, 2) ও P(−3, 0) সংযোজক কর্ণ PR: y = x + 3',
  },
  23: {
    bounds: [-6, 12, -3, 8],
    lines: [
      { a: 1, b: 15, c: 24, color: 'primary', dash: true, label: 'x+15y+24=0', t: 0.35, dy: 12 },
      { a: 1, b: 15, c: -93, color: 'success', width: 2.5, label: 'x+15y−93=0', t: 0.72, dy: -8 },
    ],
    points: [
      { x: 3, y: 6, label: '(3, 6)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: (3, 6) বিন্দুগামী ও x + 15y + 24 = 0-এর সমান্তরাল রেখা x + 15y − 93 = 0',
  },
  24: {
    bounds: [-1, 5.5, -1, 4.5],
    polygons: [
      { pts: [[0, 0], [3, 0], [4, 3], [1, 3]], fill: 'primary', opacity: 0.14, stroke: 'primary' },
    ],
    lines: [
      { a: 3, b: 2, c: -9, color: 'success', width: 2.5, label: 'কর্ণ AB: 3x+2y=9', t: 0.25, dx: 30, dy: -6 },
    ],
    points: [
      { x: 0, y: 0, label: 'O', color: 'muted', pos: 'bl' },
      { x: 3, y: 0, label: 'B(3,0)', color: 'danger', pos: 'br' },
      { x: 4, y: 3, label: 'C(4,3)', color: 'primary', pos: 'tr' },
      { x: 1, y: 3, label: 'A(1,3)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: OBCA সামান্তরিকের A(1, 3) ও B(3, 0) শীর্ষদ্বয় দিয়ে কর্ণ AB: 3x + 2y − 9 = 0',
  },
  25: {
    bounds: [-1, 14, -1, 9.5],
    polygons: [
      { pts: [[0, 0], [8, 8 / 3], [4, 16 / 3]], fill: 'success', opacity: 0.2, stroke: 'success' },
    ],
    lines: [
      { a: 2, b: 3, c: -12, color: 'primary', dash: true, label: 'AB: 2x+3y=12', t: 0.72, dx: -16, dy: 12 },
      { a: 2, b: 3, c: -24, color: 'purple', width: 2.2, label: 'CD: 2x+3y=24', t: 0.22, dx: 34, dy: -6 },
    ],
    points: [
      { x: 0, y: 0, label: 'O', color: 'muted', pos: 'bl' },
      { x: 12, y: 0, label: 'C(12,0)', color: 'purple', pos: 'b' },
      { x: 0, y: 8, label: 'D(0,8)', color: 'purple', pos: 'r' },
      { x: 6, y: 4, label: '(6,4)', color: 'warning', pos: 'tr', r: 3.2 },
      { x: 8, y: 8 / 3, label: 'P(8, 8/3)', color: 'danger', pos: 'tr' },
      { x: 4, y: 16 / 3, label: 'Q(4, 16/3)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: CD-এর সমত্রিখণ্ডক P ও Q নিয়ে গঠিত ছায়াযুক্ত △OPQ-এর ক্ষেত্রফল = 16 বর্গএকক',
  },

  // ===== PATTERN 3 (26–37) =====
  26: {
    bounds: [-2, 6, -2, 6.5],
    lines: [
      { a: 3, b: 12, c: -7, color: 'primary', label: '3x+12y−7=0', t: 0.78, dy: 12 },
      { a: 4, b: -1, c: -3, color: 'success', width: 2.5, label: '4x−y−3=0', t: 0.78, dx: 26, dy: 0 },
    ],
    rightAngles: [
      { v: [43 / 51, 19 / 51], p1: [43 / 51 + 4, 19 / 51 - 1], p2: [43 / 51 + 1, 19 / 51 + 4], color: 'danger' },
    ],
    points: [
      { x: 2, y: 5, label: '(2, 5)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: (2, 5) বিন্দুগামী ও 3x + 12y − 7 = 0-এর ওপর লম্ব রেখা 4x − y − 3 = 0',
  },
  27: {
    bounds: [-5, 3, -4, 3],
    lines: [
      { a: 11, b: -2, c: 7, color: 'primary', label: '2y=11x+7', t: 0.78, dx: 24, dy: 0 },
      { a: 2, b: 11, c: 17, color: 'success', width: 2.5, label: '2x+11y+17=0', t: 0.25, dy: -9 },
    ],
    rightAngles: [
      { v: [-111 / 125, -173 / 125], p1: [-111 / 125 + 2, -173 / 125 + 11], p2: [-111 / 125 - 11, -173 / 125 + 2], color: 'danger' },
    ],
    points: [
      { x: -3, y: -1, label: '(−3, −1)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: (−3, −1) বিন্দুগামী ও 2y = 11x + 7-এর ওপর লম্ব রেখা 2x + 11y + 17 = 0',
  },
  28: {
    bounds: [-5, 4, -4, 4],
    lines: [
      { a: 4, b: 5, c: -2, color: 'primary', label: '4x+5y−2=0', t: 0.75, dy: -8 },
      { a: 5, b: -4, c: 7, color: 'success', width: 2.5, label: '5x−4y+7=0', t: 0.75, dx: 26, dy: 0 },
    ],
    rightAngles: [
      { v: [-27 / 41, 38 / 41], p1: [-27 / 41 + 5, 38 / 41 - 4], p2: [-27 / 41 + 4, 38 / 41 + 5], color: 'danger' },
    ],
    points: [
      { x: -3, y: -2, label: '(−3, −2)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: (−3, −2) বিন্দুগামী ও 4x + 5y − 2 = 0-এর ওপর লম্ব রেখা 5x − 4y + 7 = 0',
  },
  29: {
    bounds: [-1, 8, -5, 3],
    lines: [
      { a: 2, b: 11, c: -2, color: 'primary', label: '2x+11y−2=0', t: 0.25, dy: -8 },
      { a: 11, b: -2, c: -50, color: 'success', width: 2.5, label: '11x−2y−50=0', t: 0.72, dx: 30, dy: 0 },
    ],
    rightAngles: [
      { v: [554 / 125, -78 / 125], p1: [554 / 125 - 11, -78 / 125 + 2], p2: [554 / 125 - 2, -78 / 125 - 11], color: 'danger' },
    ],
    points: [
      { x: 4, y: -3, label: '(4, −3)', color: 'danger', pos: 'l' },
    ],
    caption: 'চিত্র: (4, −3) বিন্দুগামী ও 2x + 11y − 2 = 0-এর ওপর লম্ব রেখা 11x − 2y − 50 = 0',
  },
  30: {
    bounds: [-2, 7, -4, 6],
    lines: [
      { a: 3, b: -4, c: -12, color: 'primary', label: 'x/a − y/b = 1', t: 0.25, dy: 14 },
      { a: 4, b: 3, c: -16, color: 'success', width: 2.5, label: 'ax + by = a²', t: 0.28, dx: 26, dy: -6 },
    ],
    rightAngles: [
      { v: [4, 0], p1: [0, -3], p2: [1, 4], color: 'danger' },
    ],
    points: [
      { x: 4, y: 0, label: '(a, 0)', color: 'danger', pos: 'tr' },
      { x: 0, y: -3, label: '(0, −b)', color: 'primary', pos: 'l' },
    ],
    caption: 'চিত্র: x-অক্ষের ছেদবিন্দু (a, 0)-তে x/a − y/b = 1-এর ওপর লম্ব রেখা ax + by = a²',
  },
  31: {
    bounds: [-3, 6, -2, 6],
    lines: [
      { a: 2, b: -1, c: 1, color: 'primary', label: 'AB: y=2x+1', t: 0.22, dx: -24, dy: 0 },
      { a: 4, b: -1, c: -1, color: 'purple', dash: true, label: 'AC: y=4x−1', t: 0.8, dx: 26, dy: 0 },
      { a: 1, b: 2, c: -7, color: 'success', width: 2.5, label: 'AP: x+2y=7', t: 0.78, dy: -8 },
    ],
    rightAngles: [
      { v: [1, 3], p1: [2, 5], p2: [3, 2], color: 'danger' },
    ],
    points: [
      { x: 1, y: 3, label: 'A(1, 3)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: AB ও AC-এর ছেদবিন্দু A(1, 3)-তে AB-এর ওপর লম্ব রেখা AP: x + 2y = 7',
  },
  32: {
    bounds: [-1, 7, -1, 6],
    segments: [
      { from: [5, 4], to: [5, 0], color: 'muted', dash: true, width: 1.5, label: 'PA', dx: 10, dy: 0 },
      { from: [5, 4], to: [0, 4], color: 'muted', dash: true, width: 1.5, label: 'PB', dx: 0, dy: -7 },
    ],
    lines: [
      { a: 4, b: 5, c: -20, color: 'primary', label: 'AB: 4x+5y=20', t: 0.24, dx: -14, dy: 12 },
      { a: 5, b: -4, c: -9, color: 'success', width: 2.5, label: '5x−4y−9=0', t: 0.82, dx: 24, dy: 0 },
    ],
    rightAngles: [
      { v: [5, 0], p1: [0, 0], p2: [5, 4], color: 'muted', size: 6.5 },
      { v: [0, 4], p1: [0, 0], p2: [5, 4], color: 'muted', size: 6.5 },
      { v: [125 / 41, 64 / 41], p1: [5, 0], p2: [5, 4], color: 'danger' },
    ],
    points: [
      { x: 5, y: 4, label: 'P(5,4)', color: 'danger', pos: 'tr' },
      { x: 5, y: 0, label: 'A(5,0)', color: 'primary', pos: 'b' },
      { x: 0, y: 4, label: 'B(0,4)', color: 'primary', pos: 'tl' },
    ],
    caption: 'চিত্র: লম্বের পাদবিন্দু A(5, 0) ও B(0, 4) সংযোজক AB-এর ওপর P-গামী লম্ব 5x − 4y − 9 = 0',
  },
  33: {
    bounds: [-2, 10, -2, 10],
    lines: [
      { a: 3, b: 8, c: -24, color: 'primary', label: '3x+8y−24=0', t: 0.78, dy: -8 },
      { a: 8, b: -3, c: 0, color: 'success', width: 2.5, label: '8x−3y=0', t: 0.72, dx: 26, dy: 0 },
    ],
    rightAngles: [
      { v: [72 / 73, 192 / 73], p1: [8, 0], p2: [3, 8], color: 'danger' },
    ],
    points: [
      { x: 0, y: 0, label: 'O(0,0)', color: 'warning', pos: 'bl' },
      { x: 3, y: 8, label: '(3, 8)', color: 'danger', pos: 'r' },
    ],
    caption: 'চিত্র: (3, 8) বিন্দুগামী লম্ব রেখা 8x − 3y = 0 মূলবিন্দু O দিয়ে যায়!',
  },
  34: {
    bounds: [-1, 12, -2, 7],
    segments: [
      { from: [10, 0], to: [0, 5], color: 'primary', width: 2.2, label: 'AB', dx: -16, dy: -8 },
    ],
    lines: [
      { a: 2, b: -1, c: -10, color: 'success', width: 2.5, label: 'CD: 2x−y−10=0', t: 0.78, dx: 26, dy: 0 },
    ],
    rightAngles: [
      { v: [6, 2], p1: [0, 5], p2: [7, 4], color: 'danger' },
    ],
    points: [
      { x: 10, y: 0, label: 'A(10,0)', color: 'primary', pos: 'b' },
      { x: 0, y: 5, label: 'B(0,5)', color: 'primary', pos: 'tr' },
      { x: 6, y: 2, label: 'C(6,2) [2:3]', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: AB-কে 2 : 3 অনুপাতে অন্তর্বিভক্তকারী C(6, 2)-তে লম্ব রেখা CD: 2x − y − 10 = 0',
  },
  35: {
    bounds: [0, 9.5, 0, 6.5],
    polygons: [
      { pts: [[2, 5], [3, 1], [8, 4]], fill: 'primary', opacity: 0.12, stroke: 'primary' },
    ],
    segments: [
      { from: [2, 5], to: [137 / 34, 55 / 34], color: 'success', width: 1.9, label: 'AD', dx: -12, dy: 2 },
      { from: [3, 1], to: [134 / 37, 175 / 37], color: 'purple', width: 1.9, label: 'BE', dx: 12, dy: 8 },
    ],
    rightAngles: [
      { v: [137 / 34, 55 / 34], p1: [8, 4], p2: [2, 5], color: 'success', size: 6.5 },
      { v: [134 / 37, 175 / 37], p1: [8, 4], p2: [3, 1], color: 'purple', size: 6.5 },
    ],
    points: [
      { x: 2, y: 5, label: 'A(2,5)', color: 'primary', pos: 'tl' },
      { x: 3, y: 1, label: 'B(3,1)', color: 'primary', pos: 'b' },
      { x: 8, y: 4, label: 'C(8,4)', color: 'primary', pos: 'r' },
      { x: 76 / 23, y: 65 / 23, label: 'H(76/23, 65/23)', color: 'danger', pos: 'r' },
    ],
    caption: 'চিত্র: উচ্চতা AD ও BE-এর ছেদবিন্দু ত্রিভুজের লম্বকেন্দ্র H(76/23, 65/23)',
  },
  36: {
    bounds: [-3, 4, 1, 7],
    lines: [
      { a: 7, b: -1, c: -5, color: 'primary', label: '7x−y=5', t: 0.22, dx: 24, dy: 0 },
      { a: 1, b: 7, c: -34, color: 'success', dash: true, label: 'x+7y=34', t: 0.85, dy: -8 },
    ],
    segments: [
      { from: [-1, 5], to: [69 / 50, 233 / 50], color: 'danger', width: 2.5, label: 'PN=17√2/10', dx: 0, dy: -9 },
    ],
    rightAngles: [
      { v: [69 / 50, 233 / 50], p1: [1, 2], p2: [-1, 5], color: 'danger' },
    ],
    points: [
      { x: -1, y: 5, label: 'P(−1,5)', color: 'danger', pos: 'tl' },
      { x: 69 / 50, y: 233 / 50, label: 'N(69/50, 233/50)', color: 'success', pos: 'br' },
    ],
    caption: 'চিত্র: পাদবিন্দু N(69/50, 233/50) বের করে দূরত্ব PN = 17√2 / 10 একক',
  },
  37: {
    bounds: [-4.5, 4, -5.5, 1.5],
    lines: [
      { a: 1, b: -SQRT5, c: -2 * SQRT5, color: 'primary', label: 'AB: x − √5y = 2√5', t: 0.78, dy: -8 },
      { a: SQRT5, b: 1, c: 4 + 2 * SQRT5, color: 'success', width: 2.5, label: '√5x+y+4+2√5=0', t: 0.22, dx: 42, dy: 0 },
    ],
    rightAngles: [
      { v: [-2.412, -3.079], p1: [0, -2], p2: [-2, -4], color: 'danger' },
    ],
    points: [
      { x: SQRT5, y: -1, label: 'A(√5,−1)', color: 'primary', pos: 'tr' },
      { x: 0, y: -2, label: 'B(0,−2)', color: 'primary', pos: 'br' },
      { x: -2, y: -4, label: 'C(−2,−4)', color: 'danger', pos: 'r' },
    ],
    caption: 'চিত্র: a = √5 নির্ণয় করে C(−2, −4) বিন্দুগামী AB-এর ওপর লম্ব রেখা √5x + y + 4 + 2√5 = 0',
  },

  // ===== PATTERN 4 (38–45) =====
  38: {
    bounds: [0, 8, -1, 6],
    segments: [
      { from: [2, 1], to: [6, 3], color: 'primary', width: 2.3, label: 'AB', dx: 18, dy: 12 },
    ],
    lines: [
      { a: 2, b: 1, c: -10, color: 'success', width: 2.5, label: '2x+y=10', t: 0.24, dx: 26, dy: 0 },
    ],
    rightAngles: [
      { v: [4, 2], p1: [6, 3], p2: [3, 4], color: 'danger' },
    ],
    points: [
      { x: 2, y: 1, label: 'A(2,1)', color: 'primary', pos: 'bl' },
      { x: 6, y: 3, label: 'B(6,3)', color: 'primary', pos: 'tr' },
      { x: 4, y: 2, label: 'M(4,2)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: AB-এর মধ্যবিন্দু M(4, 2) দিয়ে অঙ্কিত লম্বদ্বিখণ্ডক 2x + y = 10',
  },
  39: {
    bounds: [-2, 7, -1, 13.5],
    segments: [
      { from: [2, 1], to: [5, 2], color: 'primary', width: 2.3 },
    ],
    lines: [
      { a: 3, b: 1, c: -12, color: 'success', width: 2.5, label: '3x+y=12', t: 0.55, dx: 28, dy: 0 },
    ],
    rightAngles: [
      { v: [3.5, 1.5], p1: [5, 2], p2: [3, 3], color: 'danger', size: 7 },
    ],
    points: [
      { x: 2, y: 1, label: 'A(2,1)', color: 'primary', pos: 'bl' },
      { x: 5, y: 2, label: 'B(5,2)', color: 'primary', pos: 'r' },
      { x: 3.5, y: 1.5, label: 'M(7/2, 3/2)', color: 'warning', pos: 'br' },
      { x: 0, y: 12, label: '(0, 12)', color: 'danger', pos: 'r' },
    ],
    caption: 'চিত্র: AB-এর লম্বদ্বিখণ্ডক 3x + y = 12 রেখা y-অক্ষকে (0, 12) বিন্দুতে ছেদ করে',
  },
  40: {
    bounds: [-1, 7, -1, 7],
    segments: [
      { from: [1, 2], to: [5, 4], color: 'primary', width: 2.3 },
    ],
    lines: [
      { a: 2, b: 1, c: -9, color: 'success', width: 2.5, label: '(a−c)x+(b−d)y=½(a²+b²−c²−d²)', t: 0.22, dx: 30, dy: 0 },
    ],
    rightAngles: [
      { v: [3, 3], p1: [5, 4], p2: [2, 5], color: 'danger' },
    ],
    points: [
      { x: 1, y: 2, label: 'A(a, b)', color: 'primary', pos: 'bl' },
      { x: 5, y: 4, label: 'B(c, d)', color: 'primary', pos: 'tr' },
      { x: 3, y: 3, label: 'M((a+c)/2, (b+d)/2)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: A(a, b) ও B(c, d)-এর মধ্যবিন্দু M দিয়ে লম্বদ্বিখণ্ডক (a−c)x + (b−d)y = ½(a²+b²−c²−d²)',
  },
  41: {
    bounds: [-6, 7, 1, 11.5],
    segments: [
      { from: [4, 5], to: [-4, 10], color: 'primary', width: 2.3 },
    ],
    lines: [
      { a: 24, b: -15, c: 68, color: 'success', width: 2.5, label: '24x−15y+68=0', t: 0.25, dx: 36, dy: 6 },
    ],
    rightAngles: [
      { v: [4 / 3, 20 / 3], p1: [-4, 10], p2: [4 / 3 + 5, 20 / 3 + 8], color: 'danger' },
    ],
    points: [
      { x: 4, y: 5, label: 'A(4,5)', color: 'primary', pos: 'br' },
      { x: -4, y: 10, label: 'B(−4,10)', color: 'primary', pos: 'tr' },
      { x: 4 / 3, y: 20 / 3, label: 'P(4/3, 20/3) [1:2]', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: AB-কে 1 : 2 অনুপাতে অন্তর্বিভক্তকারী P(4/3, 20/3)-তে লম্ব রেখা 24x − 15y + 68 = 0',
  },
  42: {
    bounds: [-10, 6, -7, 5],
    segments: [
      { from: [4, 3], to: [-8, -5], color: 'primary', width: 2.3 },
    ],
    lines: [
      { a: 3, b: 2, c: 8, color: 'success', width: 2.5, label: '3x+2y+8=0', t: 0.22, dx: 30, dy: 0 },
    ],
    rightAngles: [
      { v: [-2, -1], p1: [4, 3], p2: [-4, 2], color: 'danger' },
    ],
    points: [
      { x: 4, y: 3, label: 'P(4,3)', color: 'primary', pos: 'tr' },
      { x: -8, y: -5, label: 'Q(−8,−5)', color: 'primary', pos: 'br' },
      { x: -2, y: -1, label: 'M(−2,−1)', color: 'warning', pos: 'br' },
      { x: -8 / 3, y: 0, label: '(−8/3, 0)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: PQ-এর লম্বদ্বিখণ্ডক 3x + 2y + 8 = 0, x-অক্ষকে (−8/3, 0) বিন্দুতে ছেদ করে (দৈর্ঘ্য 8/3)',
  },
  43: {
    bounds: [-2, 6, 0, 6],
    segments: [
      { from: [1, 5], to: [2, 2], color: 'primary', width: 2.3 },
    ],
    lines: [
      { a: 1, b: -3, c: 9, color: 'success', width: 2.5, label: 'x−3y+9=0', t: 0.78, dy: -8 },
    ],
    rightAngles: [
      { v: [1.5, 3.5], p1: [1, 5], p2: [4.5, 4.5], color: 'danger' },
    ],
    points: [
      { x: 1, y: 5, label: 'A(1,5)', color: 'primary', pos: 'tl' },
      { x: 2, y: 2, label: 'B(2,2)', color: 'primary', pos: 'br' },
      { x: 1.5, y: 3.5, label: 'M(3/2, 7/2)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: A(1, 5) ও B(2, 2)-এর মধ্যবিন্দু M(3/2, 7/2)-তে লম্বদ্বিখণ্ডক x − 3y + 9 = 0',
  },
  44: {
    bounds: [-2, 8, -3, 7],
    segments: [
      { from: [3, -2], to: [5, 6], color: 'primary', width: 2.3 },
    ],
    lines: [
      { a: 1, b: 4, c: -12, color: 'success', width: 2.5, label: 'x+4y=12', t: 0.78, dy: -8 },
    ],
    rightAngles: [
      { v: [4, 2], p1: [5, 6], p2: [0, 3], color: 'danger' },
    ],
    points: [
      { x: 3, y: -2, label: 'A(3,−2)', color: 'primary', pos: 'br' },
      { x: 5, y: 6, label: 'B(5,6)', color: 'primary', pos: 'tr' },
      { x: 4, y: 2, label: 'M(4,2)', color: 'warning', pos: 'br' },
      { x: 0, y: 3, label: '(0, 3)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: AB-এর লম্ব সমদ্বিখণ্ডক x + 4y = 12 রেখা y-অক্ষকে (0, 3) বিন্দুতে ছেদ করে',
  },
  45: {
    bounds: [-1, 7, 0, 7.5],
    segments: [
      { from: [1, 2], to: [5, 6], color: 'primary', width: 2.3 },
    ],
    lines: [
      { a: 1, b: 1, c: -5, color: 'success', width: 2.3, label: 'x+y−5=0', t: 0.25, dx: -16, dy: -8 },
      { a: 1, b: 1, c: -7, color: 'purple', width: 2.3, label: 'x+y−7=0', t: 0.76, dx: 20, dy: -6 },
    ],
    rightAngles: [
      { v: [2, 3], p1: [3, 4], p2: [1, 4], color: 'success', size: 6.5 },
      { v: [3, 4], p1: [4, 5], p2: [2, 5], color: 'purple', size: 6.5 },
    ],
    points: [
      { x: 1, y: 2, label: 'A(1,2)', color: 'primary', pos: 'bl' },
      { x: 4, y: 5, label: 'B(4,5)', color: 'primary', pos: 'br' },
      { x: 3, y: 4, label: 'C₁(3,4)', color: 'success', pos: 'r' },
      { x: 5, y: 6, label: 'C₂(5,6)', color: 'purple', pos: 'tr' },
      { x: 2, y: 3, label: 'M₁', color: 'danger', pos: 'bl', r: 3 },
    ],
    caption: 'চিত্র: অন্তঃস্থ C₁(3, 4) ও বহিঃস্থ C₂(5, 6) দুই কেসেই লম্বদ্বিখণ্ডক: x + y − 5 = 0 এবং x + y − 7 = 0',
  },
};
