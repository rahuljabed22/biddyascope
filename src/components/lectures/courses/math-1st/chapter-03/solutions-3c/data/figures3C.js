// Exact 1:1 Euclidean GeoPlot diagrams for ALL 25 problems of Solution Sheet 3(C)

const SQRT3 = Math.sqrt(3);

export const FIGURES_3C = {
  1: {
    bounds: [-10.5, 6.5, -2.5, 7.5],
    polygons: [{ pts: [[5, 6], [-9, 1], [-3, -1]], fill: 'primary', stroke: 'primary' }],
    lines: [{ a: 1, b: 3, c: 6, color: 'muted', dash: true, label: 'BC: x + 3y + 6 = 0', t: 0.25, dy: 14 }],
    segments: [{ from: [5, 6], to: [2.1, -2.7], color: 'danger', width: 2.2, label: 'h = 29/√10', dx: 24, dy: 0 }],
    rightAngles: [{ v: [2.1, -2.7], p1: [-3, -1], p2: [5, 6], color: 'danger', size: 7 }],
    points: [
      { x: 5, y: 6, label: 'A(5, 6)', color: 'primary', pos: 'tr' },
      { x: -9, y: 1, label: 'B(−9, 1)', color: 'primary', pos: 'tl' },
      { x: -3, y: -1, label: 'C(−3, −1)', color: 'primary', pos: 'bl' },
    ],
    caption: 'চিত্র: △ABC = 29 বর্গএকক এবং A থেকে বর্ধিত BC-এর ওপর লম্ব h = 29/√10 একক',
  },
  2: {
    bounds: [-4.5, 6.5, -9.5, 10.5],
    polygons: [{ pts: [[-3, -2], [-3, 9], [5, -8]], fill: 'primary', stroke: 'primary' }],
    segments: [{ from: [-3, 9], to: [-8.28, 1.96], color: 'danger', dash: true, width: 2 }],
    points: [
      { x: -3, y: -2, label: 'A(−3, −2)', color: 'primary', pos: 'l' },
      { x: -3, y: 9, label: 'B(−3, 9)', color: 'primary', pos: 'tr' },
      { x: 5, y: -8, label: 'C(5, −8)', color: 'primary', pos: 'br' },
    ],
    caption: 'চিত্র: △ABC = 44 বর্গএকক, CA = 10 ⇒ B হতে CA-এর ওপর লম্ব h = 44/5 একক',
  },
  3: {
    bounds: [-0.8, 4.2, -0.6, 2.8],
    polygons: [{ pts: [[3, SQRT3], [1.8, 0.8], [0, 2]], fill: 'success', stroke: 'success' }],
    segments: [{ from: [3, 0], to: [0, 2], color: 'primary', width: 2.2 }],
    points: [
      { x: 3, y: 0, label: 'A(3, 0)', color: 'primary', pos: 'b' },
      { x: 0, y: 2, label: 'B(0, 2)', color: 'primary', pos: 'tl' },
      { x: 3, y: SQRT3, label: 'P(3, √3)', color: 'danger', pos: 'tr' },
      { x: 1.8, y: 0.8, label: 'Q(9/5, 4/5) [2:3]', color: 'success', pos: 'bl' },
    ],
    caption: 'চিত্র: ছায়াযুক্ত △PQB-এর ক্ষেত্রফল = 9√3 / 10 বর্গএকক',
  },
  4: {
    bounds: [-0.6, 4.8, -0.6, 3.8],
    polygons: [{ pts: [[0, 0], [8 / 3, 1], [4 / 3, 2]], fill: 'success', stroke: 'success' }],
    segments: [{ from: [4, 0], to: [0, 3], color: 'primary', width: 2.3 }],
    points: [
      { x: 4, y: 0, label: 'A(4, 0)', color: 'primary', pos: 'b' },
      { x: 0, y: 3, label: 'B(0, 3)', color: 'primary', pos: 'tl' },
      { x: 8 / 3, y: 1, label: 'P(8/3, 1)', color: 'danger', pos: 'tr' },
      { x: 4 / 3, y: 2, label: 'Q(4/3, 2)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: সমত্রিখণ্ডক P, Q ও মূলবিন্দু O দ্বারা গঠিত △OPQ = 2 বর্গএকক',
  },
  5: {
    bounds: [-0.6, 4.8, -2.8, 0.8],
    polygons: [{ pts: [[0, 0], [8 / 3, -2 / 3], [4 / 3, -4 / 3]], fill: 'success', stroke: 'success' }],
    segments: [{ from: [4, 0], to: [0, -2], color: 'primary', width: 2.3 }],
    points: [
      { x: 4, y: 0, label: 'A(4, 0)', color: 'primary', pos: 'tr' },
      { x: 0, y: -2, label: 'B(0, −2)', color: 'primary', pos: 'bl' },
      { x: 8 / 3, y: -2 / 3, label: 'P(8/3, −2/3)', color: 'danger', pos: 'br' },
      { x: 4 / 3, y: -4 / 3, label: 'Q(4/3, −4/3)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: ৪র্থ চতুর্ভাগে সমত্রিখণ্ডক P, Q নিয়ে গঠিত △OPQ = 4/3 বর্গএকক',
  },
  6: {
    bounds: [-1.5, 11.5, -6.2, 6.2],
    polygons: [{ pts: [[0, 5], [0, -5], [10, 0]], fill: 'primary', stroke: 'primary' }],
    points: [
      { x: 0, y: 5, label: 'A(0, 5)', color: 'danger', pos: 'tr' },
      { x: 0, y: -5, label: 'B(0, −5)', color: 'danger', pos: 'br' },
      { x: 10, y: 0, label: 'C(10, 0)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: ভূমি AB = 10 ও উচ্চতা OC = 10 ⇒ △ABC = 50 বর্গএকক',
  },
  7: {
    bounds: [-0.5, 3.2, -0.5, 2.2],
    polygons: [{ pts: [[0, 0], [2.5, 0], [0, 1.5]], fill: 'primary', stroke: 'primary' }],
    rightAngles: [{ v: [0, 0], p1: [2.5, 0], p2: [0, 1.5], color: 'muted', size: 7 }],
    points: [
      { x: 2.5, y: 0, label: 'A(5/2, 0)', color: 'primary', pos: 'b' },
      { x: 0, y: 1.5, label: 'B(0, 3/2)', color: 'primary', pos: 'tl' },
      { x: 5 / 6, y: 0.5, label: 'G(5/6, 1/2)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: সমকোণী △OAB-এর ক্ষেত্রফল 15/8 বর্গএকক এবং ভরকেন্দ্র G(5/6, 1/2)',
  },
  8: {
    bounds: [-3, 3, -3, 3],
    lines: [{ a: 1, b: 1, c: 0, color: 'primary', label: 'x + y = 0 (যেহেতু a + b = 0)', t: 0.25, dy: -12 }],
    points: [
      { x: 2, y: -2, label: '(a, b)', color: 'danger', pos: 'br' },
      { x: -2, y: 2, label: '(b, a)', color: 'success', pos: 'tl' },
      { x: 0.5, y: -0.5, label: '(1/a, 1/b)', color: 'purple', pos: 'tr' },
    ],
    caption: 'চিত্র: তিনটি বিন্দু সমরেখ হলে a + b = 0 (উদাহরণ: a = 2, b = −2)',
  },
  9: {
    bounds: [-4.5, 6.5, -5.5, 5.5],
    lines: [{ a: 1, b: -1, c: -1, color: 'primary', label: 'x − y − 1 = 0', t: 0.72, dy: -12 }],
    points: [
      { x: 1, y: 0, label: '(1, 0) [x=1]', color: 'danger', pos: 'br' },
      { x: 5, y: 4, label: '(5, 4)', color: 'primary', pos: 'tl' },
      { x: -3, y: -4, label: '(−3, −4)', color: 'primary', pos: 'tl' },
    ],
    caption: 'চিত্র: (5, 4) ও (−3, −4) সংযোজক রেখা x-অক্ষকে (1, 0)-এ ছেদ করে ⇒ x = 1',
  },
  10: {
    bounds: [-0.5, 7.5, -0.5, 5],
    lines: [{ a: 2, b: -3, c: -3, color: 'primary', label: 't = 2 ⇒ সমরেখ: 2x − 3y = 3', t: 0.55, dy: -12 }],
    points: [
      { x: 3, y: 1, label: 'A(3, 1)', color: 'danger', pos: 'br' },
      { x: 5, y: 3, label: 'B(5, 3)', color: 'success', pos: 'tl' },
      { x: 6, y: 4, label: 'C(6, 4)', color: 'purple', pos: 'tl' },
    ],
    caption: 'চিত্র: t = 2 (বা −1/2) বসালে ক্ষেত্রফল ½(2t² − 3t − 2) = 0 হয়ে বিন্দু তিনটি সমরেখ হয়',
  },
  11: {
    bounds: [0.5, 3.8, -3.2, 1.5],
    lines: [{ a: 3, b: -1, c: -7, color: 'primary', label: 'a = 1/2 ⇒ 3x − y = 7', t: 0.25, dx: 24 }],
    points: [
      { x: 2, y: -1, label: '(2, −1)', color: 'danger', pos: 'tl' },
      { x: 1.5, y: -2.5, label: '(3/2, −5/2)', color: 'success', pos: 'br' },
      { x: 2.5, y: 0.5, label: '(5/2, 1/2)', color: 'purple', pos: 'tr' },
    ],
    caption: 'চিত্র: ক্ষেত্রফল ½(2a − 1) = 0 ⇒ a = 1/2 হলে তিনটি বিন্দু একই সরলরেখায় থাকে',
  },
  12: {
    bounds: [-4, 3.5, -2.5, 9],
    lines: [{ a: 2, b: 3, c: -10, color: 'primary', label: 'a = −1 ⇒ 2x + 3y = 10', t: 0.72, dy: -12 }],
    points: [
      { x: -1, y: 4, label: '(−1, 4)', color: 'danger', pos: 'tr' },
      { x: 2, y: -2, label: '(2, −2)', color: 'success', pos: 'r' },
      { x: -3, y: 8, label: '(−3, 8)', color: 'purple', pos: 'tr' },
    ],
    caption: 'চিত্র: সমরেখ শর্ত থেকে a = −1 অথবা 1/2 (চিত্রে a = −1 কেস দেখানো হয়েছে)',
  },
  13: {
    bounds: [-5.5, 16.5, -3.5, 9],
    polygons: [
      { pts: [[3, 4], [-4, 5], [6, -2]], fill: 'primary', stroke: 'primary' },
      { pts: [[3, 4], [15, 5], [6, 7.5]], fill: 'success', stroke: 'success' },
    ],
    points: [
      { x: 3, y: 4, label: 'A(3, 4)', color: 'fg', pos: 'tl' },
      { x: -4, y: 5, label: 'B₁(−4, 5)', color: 'primary', pos: 'tl' },
      { x: 6, y: -2, label: 'C₁(6, −2)', color: 'primary', pos: 'br' },
      { x: 15, y: 5, label: 'B₂(15, 5)', color: 'success', pos: 'br' },
      { x: 6, y: 7.5, label: 'C₂(6, 15/2)', color: 'success', pos: 't' },
    ],
    caption: 'চিত্র: t = −2 ও t = 15/2 উভয় মানের জন্যই △ABC-এর ক্ষেত্রফল 19½ বর্গএকক',
  },
  14: {
    bounds: [0, 16, 0, 16],
    lines: [{ a: 1, b: 1, c: -15, color: 'success', label: 'x + y = 15', t: 0.45, dy: -12 }],
    polygons: [{ pts: [[7, 8], [1, 2], [2, 1]], fill: 'primary', stroke: 'primary' }],
    points: [
      { x: 1, y: 2, label: 'B(1, 2)', color: 'primary', pos: 'tl' },
      { x: 2, y: 1, label: 'C(2, 1)', color: 'primary', pos: 'br' },
      { x: 7, y: 8, label: 'A(x, y)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: △ABC = 6 বর্গএকক হলে শীর্ষ A(x, y) সর্বদা x + y = 15 রেখায় থাকে',
  },
  15: {
    bounds: [-4.5, 7, -0.5, 5.5],
    lines: [{ a: 1, b: -5, c: 0, color: 'success', label: 'x − 5y = 0', t: 0.72, dy: 12 }],
    polygons: [{ pts: [[5, 1], [2, 4], [-3, 3]], fill: 'primary', stroke: 'primary' }],
    points: [
      { x: 2, y: 4, label: 'B(2, 4)', color: 'primary', pos: 'tr' },
      { x: -3, y: 3, label: 'C(−3, 3)', color: 'primary', pos: 'tl' },
      { x: 5, y: 1, label: 'A(x, y)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: △ABC = 9 বর্গএকক হলে A(x, y) বিন্দু x − 5y = 0 রেখায় অবস্থান করে',
  },
  16: {
    bounds: [-0.5, 8.5, -2, 6.5],
    polygons: [
      { pts: [[1, -1], [4, 1], [3, 3]], fill: 'primary', stroke: 'primary' },
      { pts: [[4, 2], [7, 4], [6, 6]], fill: 'success', stroke: 'success' },
    ],
    points: [
      { x: 1, y: -1, label: 'P=1 (Δ=4)', color: 'primary', pos: 'b' },
      { x: 4, y: 2, label: 'P=4 (Δ=4)', color: 'success', pos: 'br' },
    ],
    caption: 'চিত্র: P বদলালে ত্রিভুজটি কেবল সমান্তরালভাবে সরে যায়, আকার ও ক্ষেত্রফল (= 4) অপরিবর্তিত থাকে!',
  },
  17: {
    bounds: [-1, 5, -3.5, 4.5],
    polygons: [{ pts: [[0, 0], [3 * Math.cos(0.6), -3 * Math.sin(0.6)], [3 * Math.sin(0.6), 3 * Math.cos(0.6)]], fill: 'success', stroke: 'primary' }],
    rightAngles: [{ v: [0, 0], p1: [3 * Math.cos(0.6), -3 * Math.sin(0.6)], p2: [3 * Math.sin(0.6), 3 * Math.cos(0.6)], color: 'danger' }],
    points: [
      { x: 0, y: 0, label: 'O(0, 0)', color: 'fg', pos: 'l' },
      { x: 3 * Math.cos(0.6), y: -3 * Math.sin(0.6), label: 'A (OA = a)', color: 'danger', pos: 'br' },
      { x: 3 * Math.sin(0.6), y: 3 * Math.cos(0.6), label: 'B (OB = a)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: α = β হলে ∠AOB = 90° হয় এবং ক্ষেত্রফল সর্বোচ্চ ½ a² বর্গএকক হয়',
  },
  18: {
    bounds: [-0.6, 5.5, -0.6, 4.5],
    polygons: [{ pts: [[0, 0], [4.5, 2], [2, 3.8]], fill: 'primary', stroke: 'primary' }],
    segments: [
      { from: [4.5, 2], to: [4.5, 0], color: 'muted', dash: true, width: 1.5, label: 'y₁', dx: 10 },
      { from: [2, 3.8], to: [2, 0], color: 'muted', dash: true, width: 1.5, label: 'y₂', dx: -10 },
    ],
    rightAngles: [
      { v: [4.5, 0], p1: [0, 0], p2: [4.5, 2], color: 'muted', size: 6.5 },
      { v: [2, 0], p1: [0, 0], p2: [2, 3.8], color: 'muted', size: 6.5 },
    ],
    points: [
      { x: 4.5, y: 2, label: 'A(x₁, y₁)', color: 'danger', pos: 'tr' },
      { x: 2, y: 3.8, label: 'B(x₂, y₂)', color: 'danger', pos: 'tl' },
      { x: 4.5, y: 0, label: 'M', color: 'muted', pos: 'b' },
      { x: 2, y: 0, label: 'N', color: 'muted', pos: 'b' },
    ],
    caption: 'চিত্র: △OAB = △OBN + ট্রাপিজিয়াম BNMA − △OAM = ½|x₁y₂ − x₂y₁|',
  },
  19: {
    bounds: [-4.5, 4.5, -2, 6],
    polygons: [
      { pts: [[3, 5], [-3, 3], [-1, -1]], fill: 'primary', opacity: 0.1, stroke: 'primary' },
      { pts: [[-2, 1], [1, 2], [0, 4]], fill: 'success', opacity: 0.22, stroke: 'success' },
    ],
    points: [
      { x: 3, y: 5, label: 'A(3,5)', color: 'primary', pos: 'tr' },
      { x: -3, y: 3, label: 'B(−3,3)', color: 'primary', pos: 'tl' },
      { x: -1, y: -1, label: 'C(−1,−1)', color: 'primary', pos: 'b' },
      { x: -2, y: 1, label: 'D(−2,1)', color: 'danger', pos: 'bl' },
      { x: 1, y: 2, label: 'E(1,2)', color: 'danger', pos: 'br' },
      { x: 0, y: 4, label: 'F(0,4)', color: 'danger', pos: 't' },
    ],
    caption: 'চিত্র: △ABC = 14 এবং মধ্যবিন্দু-ত্রিভুজ △DEF = 7/2 ⇒ △ABC = 4△DEF',
  },
  20: {
    bounds: [-3.5, 14.5, -4.5, 10.5],
    polygons: [
      { pts: [[4, -3], [13, 0], [-2, 9]], fill: 'primary', opacity: 0.1, stroke: 'primary' },
      { pts: [[3, 6], [2, 1], [10, -1]], fill: 'success', opacity: 0.22, stroke: 'success' },
    ],
    points: [
      { x: 4, y: -3, label: 'A(4,−3)', color: 'primary', pos: 'b' },
      { x: 13, y: 0, label: 'B(13,0)', color: 'primary', pos: 'r' },
      { x: -2, y: 9, label: 'C(−2,9)', color: 'primary', pos: 'tl' },
      { x: 3, y: 6, label: 'D(3,6)', color: 'danger', pos: 'tr' },
      { x: 2, y: 1, label: 'E(2,1)', color: 'danger', pos: 'l' },
      { x: 10, y: -1, label: 'F(10,−1)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: △ABC = 63 এবং 2:1 বিভক্তিকৃত △DEF = 21 ⇒ অনুপাত 3 : 1',
  },
  21: {
    bounds: [-12.5, 14.5, -1, 8.5],
    polygons: [
      { pts: [[3, 0], [0, 7], [1, 1]], fill: 'primary', opacity: 0.18, stroke: 'primary' },
      { pts: [[13, 3], [2, 3], [-11, 2]], fill: 'success', opacity: 0.18, stroke: 'success' },
    ],
    points: [
      { x: 4 / 3, y: 8 / 3, label: 'সাধারণ ভরকেন্দ্র G(4/3, 8/3)', color: 'danger', pos: 'tr' },
      { x: 0, y: 7, label: '(0,7)', color: 'primary', pos: 'tl' },
      { x: 13, y: 3, label: '(13,3)', color: 'success', pos: 'tr' },
      { x: -11, y: 2, label: '(−11,2)', color: 'success', pos: 'tl' },
    ],
    caption: 'চিত্র: দুটি ত্রিভুজেরই ক্ষেত্রফল 11/2 বর্গএকক এবং উভয়ের ভরকেন্দ্র G(4/3, 8/3)',
  },
  22: {
    bounds: [-2, 6.5, -1, 11],
    polygons: [
      { pts: [[5, 10], [-1, 6], [3, -2]], fill: 'primary', opacity: 0.1, stroke: 'primary' },
      { pts: [[1, 2], [4, 4], [2, 8]], fill: 'success', opacity: 0.22, stroke: 'success' },
    ],
    points: [
      { x: 1, y: 2, label: 'D(1, 2)', color: 'danger', pos: 'bl' },
      { x: 4, y: 4, label: 'E(4, 4)', color: 'danger', pos: 'r' },
      { x: 2, y: 8, label: 'F(2, 8)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: বাহুর মধ্যবিন্দু △DEF = 8 ⇒ মূল △ABC = 4 × 8 = 32 বর্গএকক',
  },
  23: {
    bounds: [-1, 6, 0, 9.5],
    polygons: [{ pts: [[1, 2], [4, 4], [2, 8]], fill: 'purple', opacity: 0.2, stroke: 'purple' }],
    points: [
      { x: 1, y: 2, label: 'P(1, 2)', color: 'danger', pos: 'bl' },
      { x: 4, y: 4, label: 'Q(4, 4)', color: 'danger', pos: 'r' },
      { x: 2, y: 8, label: 'R(2, 8)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: মধ্যমাগুলোর মধ্যবিন্দু △PQR = 8 (বাহু 1/4 গুণ) ⇒ △ABC = 16 × 8 = 128 বর্গএকক',
  },
  24: {
    bounds: [-6.5, 8.5, -5.5, 7.5],
    polygons: [{ pts: [[1, 2], [-5, 6], [7, -4], [3, -2]], fill: 'warning', opacity: 0.14, stroke: 'primary' }],
    points: [
      { x: 1, y: 2, label: 'A(1, 2)', color: 'primary', pos: 'tr' },
      { x: -5, y: 6, label: 'B(−5, 6)', color: 'primary', pos: 'tl' },
      { x: 7, y: -4, label: 'C(7, −4)', color: 'primary', pos: 'br' },
      { x: 3, y: -2, label: 'D(3, −2) [k=3]', color: 'danger', pos: 'bl' },
    ],
    caption: 'চিত্র: k = 3 হলে চতুর্ভুজ ABCD-এর বীজগাণিতিক ক্ষেত্রফল শূন্য হয়',
  },
  25: {
    bounds: [-11.5, 6.5, -5, 3],
    lines: [
      { a: 1, b: -3, c: -2, color: 'primary', label: 'CD: x − 3y − 2 = 0', t: 0.25, dy: -12 },
      { a: 1, b: -2, c: -1, color: 'success', dash: true, label: 'AB: x − 2y − 1 = 0', t: 0.78, dy: 12 },
    ],
    points: [
      { x: 3, y: 1, label: 'A(3, 1)', color: 'success', pos: 'tl' },
      { x: 1, y: 0, label: 'B(1, 0)', color: 'success', pos: 'br' },
      { x: 5, y: 1, label: 'C(5, 1)', color: 'primary', pos: 'tr' },
      { x: -10, y: -4, label: 'D(−10, −4)', color: 'primary', pos: 'br' },
      { x: -1, y: -1, label: 'P(−1, −1) [2:1 বহিঃ]', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: CD রেখা AB রেখাংশকে P(−1, −1) বিন্দুতে 2 : 1 অনুপাতে বহির্বিভক্ত করে',
  },
};
