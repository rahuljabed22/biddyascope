// Dedicated 1-to-1 GeoPlot specs for Exercise 3(G), Problems 1–29
// Every straight line carries its explicit equation; global zero-overlap engine places pills cleanly.

const SQRT2 = Math.SQRT2;
const SQRT3 = Math.sqrt(3);
const SQRT5 = Math.sqrt(5);
const SQRT13 = Math.sqrt(13);

export const FIGURES_3G_PART1 = {
  1: {
    bounds: [-2, 6, -4.5, 5.5],
    lines: [
      { a: 4, b: -5, c: 7, color: 'primary', label: '4x − 5y + 7 = 0' },
    ],
    segments: [
      { from: [3, 4], to: [1, -3], color: 'muted', dash: true },
    ],
    points: [
      { x: 3, y: 4, label: 'P(3, 4) (−)', color: 'danger', pos: 'tl' },
      { x: 1, y: -3, label: 'Q(1, −3) (+)', color: 'success', pos: 'br' },
      { x: 0, y: 0, label: 'O(0,0) (+)', color: 'primary', pos: 'bl' },
    ],
    caption: 'চিত্র: P ও Q রেখাটির বিপরীত পার্শ্বে এবং Q(1, −3) মূলবিন্দুর (+) পার্শ্বে অবস্থিত',
  },
  2: {
    bounds: [-4, 5, -5.5, 2],
    lines: [
      { a: 1, b: 4, c: 6, color: 'primary', label: 'x + 4y + 6 = 0' },
    ],
    segments: [
      { from: [-1, -2], to: [3, -4], color: 'success', dash: true },
    ],
    points: [
      { x: -1, y: -2, label: '(−1, −2)', color: 'danger', pos: 'bl' },
      { x: 3, y: -4, label: '(3, −4)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: (−1, −2) ও (3, −4) বিন্দুদ্বয় x + 4y + 6 = 0-এর একই (ঋণাত্মক) পার্শ্বে',
  },
  3: {
    bounds: [-1, 5.5, -3.5, 2],
    lines: [
      { a: 4, b: -3, c: -10, color: 'primary', label: '4x − 3y − 10 = 0' },
    ],
    segments: [
      { from: [3, -2], to: [1.72, -1.04], color: 'danger', label: 'd = 8/5' },
    ],
    rightAngles: [
      { v: [1.72, -1.04], p1: [3, -2], p2: [4, 2], color: 'danger', size: 7 },
    ],
    points: [
      { x: 3, y: -2, label: 'P(3, −2)', color: 'warning', pos: 'br' },
    ],
    caption: 'চিত্র: P(3, −2) হতে 4x − 3y − 10 = 0 রেখার লম্ব দূরত্ব 8/5 একক',
  },
  4: {
    bounds: [-2.5, 2, -1.5, 3.5],
    lines: [
      { a: 12, b: -5, c: 13, color: 'primary', label: '12x − 5y + 13 = 0' },
    ],
    segments: [
      { from: [0, 0], to: [-12 / 13, 5 / 13], color: 'danger', label: 'd₀ = 1' },
    ],
    rightAngles: [
      { v: [-12 / 13, 5 / 13], p1: [0, 0], p2: [0, 2.6], color: 'danger', size: 7 },
    ],
    points: [
      { x: 0, y: 0, label: 'O(0, 0)', color: 'warning', pos: 'br' },
    ],
    caption: 'চিত্র: মূলবিন্দু O(0, 0) হতে 12x − 5y + 13 = 0-এর লম্ব দূরত্ব 1 একক',
  },
  5: {
    bounds: [-2, 6, -4.5, 4.5],
    lines: [
      { a: 2 / SQRT3, b: -2, c: -4, color: 'primary', label: 'x secθ − y cscθ = k' },
      { a: SQRT3 / 2, b: -0.5, c: -2, color: 'success', label: 'x cosθ − y sinθ = k cos2θ' },
    ],
    segments: [
      { from: [0, 0], to: [1.5 * SQRT3 / 2, -1.5 / 2], color: 'danger', label: 'p' },
      { from: [0, 0], to: [SQRT3, -1], color: 'warning', label: "p'" },
    ],
    points: [
      { x: 0, y: 0, label: 'O(0, 0)', color: 'danger', pos: 'tl' },
    ],
    caption: "চিত্র: মূলবিন্দু হতে রেখাদ্বয়ের লম্ব দৈর্ঘ্য p ও p' হলে 4p² + p'² = k² (নমুনা θ = 30°, k = 4)",
  },
  6: {
    bounds: [-2, 5.5, -2.5, 4.5],
    lines: [
      { a: 2, b: 3, c: -6, color: 'success', width: 2.4, label: 'bx + ay = ab (লম্ব)' },
      { a: 3, b: -2, c: -6, color: 'primary', label: 'ax − by = ab' },
      { a: 3, b: -2, c: 0, color: 'purple', label: 'ax − by = 0' },
    ],
    rightAngles: [
      { v: [12 / 13, 18 / 13], p1: [30 / 13, 6 / 13], p2: [0, 0], color: 'danger', size: 7 },
    ],
    points: [
      { x: 30 / 13, y: 6 / 13, label: 'ছেদবিন্দু P', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: bx + ay = ab নিজেই ax − by = 0-এর ওপর লম্ব (নমুনা a = 3, b = 2)',
  },
  7: {
    bounds: [-8, 8, -8, 8],
    lines: [
      { a: 1, b: 1, c: 8, color: 'primary', label: 'AC: x + y + 8 = 0' },
    ],
    segments: [
      { from: [6, 6], to: [-4, -4], color: 'danger', label: 'd = 10√2' },
    ],
    rightAngles: [
      { v: [-4, -4], p1: [6, 6], p2: [-2, -6], color: 'danger', size: 7.5 },
    ],
    points: [
      { x: 6, y: 6, label: 'P(6, 6)', color: 'warning', pos: 'tl' },
      { x: -2, y: -6, label: 'A(−2, −6)', color: 'primary', pos: 'br' },
      { x: -6, y: -2, label: 'C(−6, −2)', color: 'primary', pos: 'tl' },
    ],
    caption: 'চিত্র: (6, 6) বিন্দু হতে AC (x + y + 8 = 0) রেখার লম্ব দূরত্ব 10√2 একক',
  },
  8: {
    bounds: [-5, 5, -2.5, 4.5],
    lines: [
      { a: 3 * 0.5, b: 4 * SQRT3 / 2, c: -12, color: 'primary', label: 'bx cosθ + ay sinθ = ab' },
    ],
    segments: [
      { from: [SQRT5, 0], to: [2.71, 2.75], color: 'success', label: 'p₁' },
      { from: [-SQRT5, 0], to: [-1.18, 3.84], color: 'danger', label: 'p₂' },
    ],
    points: [
      { x: SQRT5, y: 0, label: '(c, 0)', color: 'success', pos: 'br' },
      { x: -SQRT5, y: 0, label: '(−c, 0)', color: 'danger', pos: 'bl' },
    ],
    caption: 'চিত্র: (±c, 0) বিন্দুদ্বয় হতে রেখাটির লম্বদ্বয়ের গুণফল p₁p₂ = b² (যখন a² = b² + c²)',
  },
  9: {
    bounds: [-4, 4.5, -3.5, 2.5],
    lines: [
      { a: SQRT2, b: -3 / SQRT2, c: -6, color: 'primary', label: '2x cosα − 3y sinα = 6' },
    ],
    segments: [
      { from: [SQRT5, 0], to: [2.85, -0.92], color: 'success', label: 'p₁' },
      { from: [-SQRT5, 0], to: [-0.25, -2.99], color: 'danger', label: 'p₂' },
    ],
    points: [
      { x: SQRT5, y: 0, label: '(√5, 0)', color: 'success', pos: 'tr' },
      { x: -SQRT5, y: 0, label: '(−√5, 0)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: (±√5, 0) হতে 2x cosα − 3y sinα = 6 রেখার লম্বদ্বয়ের গুণফল সর্বদা 4 (α-বর্জিত)',
  },
  10: {
    bounds: [-3.5, 4, -4, 3.5],
    lines: [
      { a: 2, b: -3, c: 4, color: 'primary', label: '2x − 3y + 4 = 0' },
      { a: 6, b: 4, c: -7, color: 'purple', label: '6x + 4y − 7 = 0' },
    ],
    segments: [
      { from: [-0.5, -2], to: [-0.5 - 18 / 13, -2 + 27 / 13], color: 'success', label: 'd₁ = 9/√13' },
      { from: [-0.5, -2], to: [-0.5 + 108 / 52, -2 + 72 / 52], color: 'danger', label: 'd₂ = 9/√13' },
    ],
    points: [
      { x: -0.5, y: -2, label: '(−½, −2)', color: 'warning', pos: 'b' },
    ],
    caption: 'চিত্র: (−½, −2) বিন্দুটি উভয় রেখা হতে সমান 9/√13 একক দূরত্বে অবস্থিত',
  },
  11: {
    bounds: [-3, 3, -3, 3],
    lines: [
      { a: 3, b: -4, c: 1, color: 'primary', label: '3x − 4y + 1 = 0' },
      { a: 4, b: 3, c: 1, color: 'purple', label: '4x + 3y + 1 = 0' },
      { a: 1, b: 7, c: 0, color: 'success', dash: true, label: 'a + 7b = 0' },
      { a: 7, b: -1, c: 2, color: 'danger', dash: true, label: '7a − b + 2 = 0' },
    ],
    points: [
      { x: -1 / 25, y: 1 / 25, label: 'ছেদবিন্দু', color: 'warning', pos: 'tr' },
    ],
    caption: 'চিত্র: সমদূরবর্তী বিন্দু (a, b) রেখাদ্বয়ের দুটি কোণের সমদ্বিখণ্ডকের ওপর অবস্থিত',
  },
  12: {
    bounds: [-1, 7.5, -0.5, 6.5],
    lines: [
      { a: 2, b: 3, c: -14, color: 'primary', label: '2x + 3y − 14 = 0' },
      { a: 1, b: -2, c: -1, color: 'muted', dash: true, label: 'দিক: x − 2y − 1 = 0' },
    ],
    segments: [
      { from: [3, 5], to: [1, 4], color: 'danger', width: 2.6, label: 'PQ = √5' },
    ],
    points: [
      { x: 3, y: 5, label: 'P(3, 5)', color: 'warning', pos: 'tr' },
      { x: 1, y: 4, label: 'Q(1, 4)', color: 'success', pos: 'tl' },
    ],
    caption: 'চিত্র: x − 2y − 1 = 0-এর সমান্তরালে P(3, 5) হতে 2x + 3y − 14 = 0-এর দূরত্ব PQ = √5',
  },
  13: {
    bounds: [-3.5, 3, -1.5, 4],
    lines: [
      { a: 3, b: 1, c: 4, color: 'primary', label: '3x + y + 4 = 0' },
      { a: 3, b: -4, c: 8, color: 'muted', dash: true, label: 'দিক: 3x − 4y + 8 = 0' },
    ],
    segments: [
      { from: [1, 2], to: [-1.4, 0.2], color: 'danger', width: 2.6, label: 'PQ = 3' },
    ],
    points: [
      { x: 1, y: 2, label: 'P(1, 2)', color: 'warning', pos: 'tr' },
      { x: -1.4, y: 0.2, label: 'Q(−7/5, 1/5)', color: 'success', pos: 'bl' },
    ],
    caption: 'চিত্র: 3x − 4y + 8 = 0-এর সমান্তরালে P(1, 2) হতে 3x + y + 4 = 0-এর দূরত্ব 3 একক',
  },
  14: {
    bounds: [-4, 4, -1, 4.5],
    lines: [
      { a: 7, b: -12, c: 20, color: 'primary', label: '7x − 12y + 20 = 0' },
      { a: 7, b: -12, c: 13, color: 'success', label: '7x − 12y + 13 = 0' },
    ],
    segments: [
      { from: [0, 20 / 12], to: [49 / 193, 20 / 12 - 84 / 193], color: 'danger', label: 'd = 7/√193' },
    ],
    caption: 'চিত্র: সমান্তরাল রেখাদ্বয়ের মধ্যবর্তী লম্ব দূরত্ব 7/√193 একক',
  },
  15: {
    bounds: [-4, 4, -2, 5],
    lines: [
      { a: 0, b: 5, c: -7, color: 'primary', width: 2.4, label: '5y = 7' },
      { a: 0, b: 5, c: 3, color: 'danger', dash: true, label: '5y + 3 = 0' },
      { a: 0, b: 5, c: -17, color: 'success', dash: true, label: '5y − 17 = 0' },
    ],
    segments: [
      { from: [-1.5, 1.4], to: [-1.5, 3.4], color: 'warning', label: '2' },
      { from: [1.5, 1.4], to: [1.5, -0.6], color: 'warning', label: '2' },
    ],
    caption: 'চিত্র: 5y = 7 (y = 1.4) রেখার উভয় পাশে 2 একক দূরত্বে 5y − 17 = 0 ও 5y + 3 = 0',
  },
  16: {
    bounds: [-4, 9, -4, 9],
    lines: [
      { a: 5, b: 9, c: -27, color: 'primary', width: 2.4, label: '5x + 9y = 27' },
      { a: 5, b: 9, c: -27 - 4 * Math.sqrt(106), color: 'success', dash: true, label: '5x+9y−27−4√106=0' },
      { a: 5, b: 9, c: -27 + 4 * Math.sqrt(106), color: 'danger', dash: true, label: '5x+9y−27+4√106=0' },
    ],
    caption: 'চিত্র: 5x + 9y = 27 রেখার উভয় পাশে 4 একক দূরবর্তী সমান্তরাল রেখাদ্বয়',
  },
  17: {
    bounds: [-3, 7, -5, 4],
    lines: [
      { a: 4, b: -3, c: -8, color: 'primary', width: 2.4, label: '4x − 3y = 8' },
      { a: 4, b: -3, c: 2, color: 'success', dash: true, label: '4x − 3y + 2 = 0' },
      { a: 4, b: -3, c: -18, color: 'danger', dash: true, label: '4x − 3y − 18 = 0' },
    ],
    caption: 'চিত্র: 4x − 3y = 8 রেখার উভয় পাশে 2 একক দূরবর্তী রেখাদ্বয় 4x − 3y + 2 = 0 ও 4x − 3y − 18 = 0',
  },
  18: {
    bounds: [-3.5, 6.5, -3.5, 5],
    lines: [
      { a: 8, b: 15, c: -12, color: 'primary', width: 2.3, label: '8x + 15y − 12 = 0' },
      { a: 8, b: 15, c: 22, color: 'danger', dash: true, label: '8x + 15y + 22 = 0' },
      { a: 8, b: 15, c: -46, color: 'success', dash: true, label: '8x + 15y − 46 = 0' },
    ],
    points: [
      { x: 0, y: 0, label: 'O(0, 0)', color: 'warning', pos: 'bl' },
    ],
    caption: 'চিত্র: 2 একক দূরবর্তী সমান্তরাল রেখাদ্বয়ের মূলবিন্দু হতে লম্ব দূরত্ব 22/17 ও 46/17 একক',
  },
  19: {
    bounds: [-12, 14, -12, 10],
    lines: [
      { a: 3, b: 4, c: -7, color: 'muted', dash: true, label: '3x + 4y = 7' },
      { a: 6, b: 8, c: 85, color: 'danger', label: '6x + 8y + 85 = 0' },
      { a: 6, b: 8, c: -65, color: 'success', label: '6x + 8y − 65 = 0' },
    ],
    points: [
      { x: 1, y: -2, label: 'P(1, −2)', color: 'warning', pos: 'tr' },
    ],
    caption: 'চিত্র: P(1, −2) হতে 7.5 একক দূরবর্তী ও 3x + 4y = 7-এর সমান্তরাল রেখাদ্বয়',
  },
  20: {
    bounds: [-2, 9, -2, 7],
    lines: [
      { a: 3, b: 4, c: -12, color: 'primary', width: 2.4, label: 'AB: 3x + 4y − 12 = 0' },
      { a: 3, b: 4, c: 0, color: 'success', dash: true, label: '3x + 4y = 0' },
      { a: 3, b: 4, c: -24, color: 'danger', dash: true, label: '3x + 4y − 24 = 0' },
    ],
    points: [
      { x: 4, y: 0, label: 'A(4, 0)', color: 'primary', pos: 'br' },
      { x: 0, y: 3, label: 'B(0, 3)', color: 'primary', pos: 'tl' },
    ],
    caption: 'চিত্র: AB হতে 12/5 একক দূরে 3x + 4y = 0 (মূলবিন্দুগামী) ও 3x + 4y − 24 = 0',
  },
  21: {
    bounds: [-3, 10, -2.5, 8],
    lines: [
      { a: 3, b: 4, c: -12, color: 'primary', width: 2.4, label: 'AB: 3x + 4y − 12 = 0' },
      { a: 3, b: 4, c: 3, color: 'success', dash: true, label: '3x + 4y + 3 = 0' },
      { a: 3, b: 4, c: -27, color: 'danger', dash: true, label: '3x + 4y − 27 = 0' },
    ],
    points: [
      { x: 4, y: 0, label: 'A(4, 0)', color: 'primary', pos: 'br' },
      { x: 0, y: 3, label: 'B(0, 3)', color: 'primary', pos: 'tl' },
    ],
    caption: 'চিত্র: AB হতে 3 একক দূরবর্তী সমান্তরাল রেখাদ্বয় 3x + 4y + 3 = 0 ও 3x + 4y − 27 = 0',
  },
  22: {
    bounds: [-12, 12, -11, 11],
    lines: [
      { a: 2, b: -3, c: 0, color: 'primary', width: 2.4, label: '2x − 3y = 0' },
      { a: 2, b: -3, c: 26, color: 'success', dash: true, label: '2x − 3y + 26 = 0' },
      { a: 2, b: -3, c: -26, color: 'danger', dash: true, label: '2x − 3y − 26 = 0' },
    ],
    caption: 'চিত্র: 2x − 3y = 0 হতে 2√13 একক দূরত্বে k = +26 ও k = −26',
  },
  23: {
    bounds: [-3, 5, -3, 3.5],
    lines: [
      { a: 4, b: -3, c: 2, color: 'primary', label: '4x − 3y + 2 = 0' },
      { a: 8, b: -6, c: -9, color: 'success', label: '8x − 6y − 9 = 0' },
    ],
    segments: [
      { from: [0, 2 / 3], to: [52 / 50, 2 / 3 - 39 / 50], color: 'danger', label: 'd = 13/10' },
    ],
    caption: 'চিত্র: সহগ সমান করলে মধ্যবর্তী দূরত্ব d = 13/10 একক',
  },
  24: {
    bounds: [-3, 6.5, -3, 7],
    lines: [
      { a: 4, b: 3, c: -8, color: 'primary', width: 2.4, label: '4x + 3y − 8 = 0' },
      { a: 4, b: 3, c: 2, color: 'success', dash: true, label: '4x + 3y + 2 = 0' },
      { a: 4, b: 3, c: -18, color: 'danger', dash: true, label: '4x + 3y − 18 = 0' },
    ],
    points: [
      { x: 2, y: 0, label: '(2, 0)', color: 'primary', pos: 'br' },
      { x: 0, y: 8 / 3, label: '(0, 8/3)', color: 'primary', pos: 'tl' },
    ],
    caption: 'চিত্র: 4x + 3y − 8 = 0 রেখার 2 একক দূরবর্তী সমান্তরাল রেখাদ্বয়',
  },
  25: {
    bounds: [-3, 9.5, -2, 9],
    circles: [
      { cx: 0, cy: 0, r: 6, color: 'muted', dash: true, label: 'ব্যাসার্ধ r = 6' },
    ],
    lines: [
      { a: 0, b: 1, c: -6, color: 'success', width: 2.3, label: 'y = 6' },
      { a: 4, b: 3, c: -30, color: 'primary', width: 2.3, label: '4x + 3y − 30 = 0' },
    ],
    points: [
      { x: 3, y: 6, label: 'P(3, 6)', color: 'danger', pos: 'tr' },
      { x: 0, y: 0, label: 'O(0, 0)', color: 'primary', pos: 'bl' },
    ],
    caption: 'চিত্র: (3, 6) বিন্দুগামী ও মূলবিন্দু হতে 6 একক দূরবর্তী দুটি স্পর্শক রেখা y = 6 ও 4x + 3y = 30',
  },
  26: {
    bounds: [-7, 7, -7, 7],
    circles: [
      { cx: 0, cy: 0, r: 4, color: 'muted', dash: true, label: 'ব্যাসার্ধ 4' },
    ],
    lines: [
      { a: 1, b: 1, c: -4 * SQRT2, color: 'success', label: 'x + y − 4√2 = 0' },
      { a: 1, b: 1, c: 4 * SQRT2, color: 'danger', label: 'x + y + 4√2 = 0' },
    ],
    points: [
      { x: 0, y: 0, label: 'O(0, 0)', color: 'primary', pos: 'tr' },
    ],
    caption: 'চিত্র: ঢাল −1 ও মূলবিন্দু হতে 4 একক দূরবর্তী রেখাদ্বয় x + y ± 4√2 = 0',
  },
  27: {
    bounds: [-6, 15, -6, 14],
    circles: [
      { cx: 5, cy: 4, r: 7, color: 'muted', dash: true, label: 'ব্যাসার্ধ 7' },
    ],
    lines: [
      { a: 1, b: -1, c: -1 + 7 * SQRT2, color: 'success', label: 'x − y − 1 + 7√2 = 0' },
      { a: 1, b: -1, c: -1 - 7 * SQRT2, color: 'danger', label: 'x − y − 1 − 7√2 = 0' },
    ],
    points: [
      { x: 5, y: 4, label: 'P(5, 4)', color: 'warning', pos: 'br' },
    ],
    caption: 'চিত্র: 45° নতিকোণে (5, 4) হতে 7 একক দূরবর্তী রেখাদ্বয়',
  },
  28: {
    bounds: [-8, 18, -5, 8],
    lines: [
      { a: 3, b: 4, c: -15, color: 'primary', width: 2.4, label: '3x + 4y = 15' },
    ],
    segments: [
      { from: [15, 0], to: [15 - 18 / 5, -24 / 5], color: 'success', dash: true, label: '6' },
      { from: [-5, 0], to: [-5 + 18 / 5, 24 / 5], color: 'danger', dash: true, label: '6' },
    ],
    points: [
      { x: 15, y: 0, label: '(15, 0)', color: 'success', pos: 'tr' },
      { x: -5, y: 0, label: '(−5, 0)', color: 'danger', pos: 'bl' },
    ],
    caption: 'চিত্র: x-অক্ষের ওপর (15, 0) ও (−5, 0) বিন্দুদ্বয় হতে 3x + 4y = 15-এর লম্ব দূরত্ব 6 একক',
  },
  29: {
    bounds: [-6, 8, -12, 6],
    lines: [
      { a: 4, b: -3, c: -10, color: 'primary', width: 2.4, label: '4x − 3y − 10 = 0' },
    ],
    segments: [
      { from: [0, 10 / 3], to: [16 / 5, 10 / 3 - 12 / 5], color: 'success', dash: true, label: '4' },
      { from: [0, -10], to: [-16 / 5, -10 + 12 / 5], color: 'danger', dash: true, label: '4' },
    ],
    points: [
      { x: 0, y: 10 / 3, label: '(0, 10/3)', color: 'success', pos: 'tl' },
      { x: 0, y: -10, label: '(0, −10)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: y-অক্ষের ওপর (0, 10/3) ও (0, −10) বিন্দুদ্বয় হতে 4x − 3y − 10 = 0-এর লম্ব দূরত্ব 4 একক',
  },
};
