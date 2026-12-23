// Exact 1:1 Euclidean GeoPlot diagrams for ALL 31 problems of Solution Sheet 3(B)

export const FIGURES_3B = {
  1: {
    bounds: [0, 4.5, 1, 7],
    segments: [{ from: [1, 2], to: [3, 6], color: 'primary', width: 2.4 }],
    points: [
      { x: 1, y: 2, label: 'A(1, 2)', color: 'primary', pos: 'bl' },
      { x: 3, y: 6, label: 'B(3, 6)', color: 'primary', pos: 'tr' },
      { x: 1.8, y: 3.6, label: 'R(9/5, 18/5) [2:3]', color: 'danger', pos: 'r' },
    ],
    caption: 'চিত্র: A(1, 2) ও B(3, 6) সংযোজক রেখাংশকে 2 : 3 অনুপাতে অন্তর্বিভক্তকারী বিন্দু R(9/5, 18/5)',
  },
  2: {
    bounds: [-8.5, -2.5, -5.5, 6.5],
    segments: [
      { from: [-6, 2], to: [-7, 5], color: 'primary', width: 2.5 },
      { from: [-6, 2], to: [-4, -4], color: 'danger', dash: true, width: 2.1 },
    ],
    points: [
      { x: -6, y: 2, label: 'A(−6, 2)', color: 'primary', pos: 'r' },
      { x: -7, y: 5, label: 'B(−7, 5)', color: 'primary', pos: 'tl' },
      { x: -4, y: -4, label: 'R(−4, −4) [2:3 বহিঃ]', color: 'danger', pos: 'r' },
    ],
    caption: 'চিত্র: AB-কে 2 : 3 অনুপাতে বহির্বিভক্তকারী বিন্দু R(−4, −4) [AR : BR = 2 : 3]',
  },
  3: {
    bounds: [-1, 7.5, 0, 4],
    segments: [
      { from: [2, 2], to: [6, 2], color: 'primary', width: 2.5 },
      { from: [0, 2], to: [2, 2], color: 'purple', dash: true, width: 2 },
    ],
    points: [
      { x: 0, y: 2, label: 'Q(0, 2) [বহিঃ]', color: 'purple', pos: 'tl' },
      { x: 2, y: 2, label: 'A(a, 2)', color: 'primary', pos: 'b' },
      { x: 3, y: 2, label: 'P(2ab/(a+b), 2)', color: 'danger', pos: 't' },
      { x: 6, y: 2, label: 'B(b, 2)', color: 'primary', pos: 'b' },
    ],
    caption: 'চিত্র: y = 2 রেখায় a : b অনুপাতে অন্তর্বিভক্তকারী P ও বহির্বিভক্তকারী Q(0, 2) (উদাহরণ: a=2, b=6)',
  },
  4: {
    bounds: [-3.5, 8.5, -1.5, 4.5],
    segments: [
      { from: [-2, 3], to: [1, 2], color: 'primary', width: 2.5 },
      { from: [1, 2], to: [7, 0], color: 'danger', dash: true, width: 2.1 },
    ],
    points: [
      { x: -2, y: 3, label: 'A(−2, 3)', color: 'primary', pos: 'tl' },
      { x: 1, y: 2, label: 'B(1, 2)', color: 'primary', pos: 'tr' },
      { x: 7, y: 0, label: 'R(7, 0) [3:2 বহিঃ]', color: 'danger', pos: 'b' },
    ],
    caption: 'চিত্র: A(−2, 3) ও B(1, 2)-কে 3 : 2 অনুপাতে বহির্বিভক্তকারী বিন্দু R(7, 0)',
  },
  5: {
    bounds: [0, 7, -2, 7],
    segments: [{ from: [5, -1], to: [1, 5], color: 'primary', width: 2.4 }],
    points: [
      { x: 5, y: -1, label: 'A(a+b, b−a)', color: 'primary', pos: 'br' },
      { x: 1, y: 5, label: 'B(a−b, b+a)', color: 'primary', pos: 'tl' },
      { x: 3, y: 2, label: 'M(a, b)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: A(a+b, b−a) ও B(a−b, b+a)-এর মধ্যবিন্দু M(a, b)',
  },
  6: {
    bounds: [1.5, 8.5, 3.5, 8.5],
    segments: [{ from: [7, 7], to: [3, 5], color: 'primary', width: 2.4 }],
    points: [
      { x: 7, y: 7, label: 'A(7, 7)', color: 'primary', pos: 'tr' },
      { x: 3, y: 5, label: 'B(3, 5)', color: 'primary', pos: 'bl' },
      { x: 5, y: 6, label: 'M(5, 6)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: A(7, 7) ও B(3, 5)-এর সমদ্বিখণ্ডক মধ্যবিন্দু M(5, 6)',
  },
  7: {
    bounds: [-3.5, 7.5, -9.5, 5.5],
    segments: [
      { from: [-2, 4], to: [4, -5], color: 'primary', width: 2.5, label: 'AB (3 অংশ)', dx: 24, dy: -6 },
      { from: [4, -5], to: [6, -8], color: 'danger', dash: true, width: 2.3, label: 'BC (1 অংশ)', dx: 24, dy: 4 },
    ],
    points: [
      { x: -2, y: 4, label: 'A(−2, 4)', color: 'primary', pos: 'tl' },
      { x: 4, y: -5, label: 'B(4, −5)', color: 'warning', pos: 'bl' },
      { x: 6, y: -8, label: 'C(6, −8)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: B(4, −5) বিন্দু AC-কে 3 : 1 অনুপাতে অন্তর্বিভক্ত করে ⇒ C(6, −8)',
  },
  8: {
    bounds: [-4.5, 6, -2.5, 5],
    segments: [
      { from: [-3, -1], to: [2, 2], color: 'primary', width: 2.5, label: 'AB (2 অংশ)', dy: -12 },
      { from: [2, 2], to: [4.5, 3.5], color: 'danger', dash: true, width: 2.3, label: 'BC (1)', dy: 12 },
    ],
    points: [
      { x: -3, y: -1, label: 'A(−3, −1)', color: 'primary', pos: 'bl' },
      { x: 2, y: 2, label: 'B(2, 2)', color: 'warning', pos: 'br' },
      { x: 4.5, y: 3.5, label: 'C(9/2, 7/2)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: B(2, 2) বিন্দু AC-কে 2 : 1 অনুপাতে অন্তর্বিভক্ত করে ⇒ C(9/2, 7/2)',
  },
  9: {
    bounds: [-15, 22, -13, 23],
    segments: [
      { from: [8, 10], to: [18, 20], color: 'primary', width: 2.6 },
      { from: [-12, -10], to: [8, 10], color: 'purple', dash: true, width: 1.9 },
    ],
    points: [
      { x: -12, y: -10, label: 'R(−12,−10)', color: 'purple', pos: 'r' },
      { x: 8, y: 10, label: 'A(8,10)', color: 'primary', pos: 'tl' },
      { x: 12, y: 14, label: 'Q(12,14)', color: 'success', pos: 'br' },
      { x: 13, y: 15, label: 'P(13,15)', color: 'warning', pos: 'tl' },
      { x: 18, y: 20, label: 'B(18,20)', color: 'primary', pos: 'br' },
    ],
    caption: 'চিত্র: PQ = √2, PR = 25√2, PB = 5√2 ⇒ PQ · PR = 50 = PB²',
  },
  10: {
    bounds: [-3.5, 8.5, -2.5, 6.5],
    segments: [{ from: [7, 5], to: [-2, -1], color: 'primary', width: 2.5 }],
    points: [
      { x: 7, y: 5, label: 'A(7, 5)', color: 'primary', pos: 'tr' },
      { x: 4, y: 3, label: 'P(4, 3) [1:2]', color: 'danger', pos: 'tl' },
      { x: 1, y: 1, label: 'Q(1, 1) [2:1]', color: 'success', pos: 'br' },
      { x: -2, y: -1, label: 'B(−2, −1)', color: 'primary', pos: 'bl' },
    ],
    caption: 'চিত্র: A(7, 5) ও B(−2, −1) রেখাংশের সমত্রিখণ্ডক বিন্দুদ্বয় P(4, 3) ও Q(1, 1)',
  },
  11: {
    bounds: [-4.5, 7.5, -3.5, 5.5],
    segments: [{ from: [-3, -2], to: [6, 4], color: 'primary', width: 2.5 }],
    points: [
      { x: -3, y: -2, label: 'A(−3, −2)', color: 'primary', pos: 'bl' },
      { x: 0, y: 0, label: 'P(0, 0)', color: 'danger', pos: 'tl' },
      { x: 3, y: 2, label: 'Q(3, 2)', color: 'success', pos: 'br' },
      { x: 6, y: 4, label: 'B(6, 4)', color: 'primary', pos: 'tr' },
    ],
    caption: 'চিত্র: সমত্রিখণ্ডক বিন্দুদ্বয়ের একটি মূলবিন্দু P(0, 0) এবং অপরটি Q(3, 2)',
  },
  12: {
    bounds: [-2.2, 3.2, -3, 5],
    segments: [{ from: [2, -2], to: [-1, 4], color: 'primary', width: 2.5 }],
    points: [
      { x: 2, y: -2, label: 'A(2, −2)', color: 'primary', pos: 'br' },
      { x: 1, y: 0, label: 'P(1, 0) [x-অক্ষ]', color: 'danger', pos: 'tr' },
      { x: 0, y: 2, label: 'Q(0, 2) [y-অক্ষ]', color: 'success', pos: 'tr' },
      { x: -1, y: 4, label: 'B(−1, 4)', color: 'primary', pos: 'tl' },
    ],
    caption: 'চিত্র: x-অক্ষ P(1, 0)-এ ও y-অক্ষ Q(0, 2)-এ AB রেখাংশকে সমান তিন ভাগে ভাগ করে',
  },
  13: {
    bounds: [-3.5, 14.5, -0.5, 8.5],
    segments: [{ from: [-2, 1], to: [13, 7], color: 'primary', width: 2.5 }],
    points: [
      { x: -2, y: 1, label: 'A(−2, 1)', color: 'danger', pos: 'bl' },
      { x: 3, y: 3, label: 'P(3, 3)', color: 'primary', pos: 'tl' },
      { x: 8, y: 5, label: 'Q(8, 5)', color: 'primary', pos: 'br' },
      { x: 13, y: 7, label: 'B(13, 7)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: P হলো AQ-এর মধ্যবিন্দু ও Q হলো PB-এর মধ্যবিন্দু ⇒ A(−2, 1), B(13, 7)',
  },
  14: {
    bounds: [-6, 5.5, -2, 6.5],
    lines: [{ a: 1, b: 1, c: 0, color: 'success', dash: true, label: 'x + y tan((α+β)/2) = 0', t: 0.25, dy: -12 }],
    segments: [
      { from: [4.33, 2.5], to: [1, 1.73], color: 'primary', width: 2.4 },
      { from: [1, 1.73], to: [-2.33, 2.33], color: 'danger', dash: true, width: 2 },
    ],
    points: [
      { x: 4.33, y: 2.5, label: 'A(a cosα, a sinα)', color: 'primary', pos: 'br' },
      { x: 1, y: 1.73, label: 'B(b cosβ, b sinβ)', color: 'primary', pos: 'tr' },
      { x: -2.33, y: 2.33, label: 'C(x, y)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: AC : CB = a : b বহির্বিভক্তকারী বিন্দু C সর্বদা x + y tan((α+β)/2) = 0 রেখায় থাকে',
  },
  15: {
    bounds: [1.5, 12.5, -2.5, 6.5],
    polygons: [{ pts: [[3, 5], [7, -1], [11, 2]], fill: 'primary', stroke: 'primary' }],
    points: [
      { x: 3, y: 5, label: 'A(3, 5)', color: 'primary', pos: 'tl' },
      { x: 7, y: -1, label: 'B(7, −1)', color: 'primary', pos: 'b' },
      { x: 11, y: 2, label: 'C(11, 2)', color: 'danger', pos: 'r' },
      { x: 7, y: 2, label: 'G(7, 2)', color: 'success', pos: 't' },
    ],
    caption: 'চিত্র: ভরকেন্দ্র G(7, 2) এবং শীর্ষ A(3, 5), B(7, −1) হতে প্রাপ্ত ৩য় শীর্ষ C(11, 2)',
  },
  16: {
    bounds: [-0.5, 5.5, -3.2, 4.5],
    polygons: [{ pts: [[1, 2], [4, 4], [1, -2]], fill: 'primary', stroke: 'primary' }],
    points: [
      { x: 1, y: 2, label: 'A(at₁², 2at₁)', color: 'primary', pos: 'tl' },
      { x: 4, y: 4, label: 'B(at₂², 2at₂)', color: 'primary', pos: 'tr' },
      { x: 1, y: -2, label: 'C(at₃², 2at₃)', color: 'primary', pos: 'bl' },
      { x: 2, y: 0, label: 'G (x-অক্ষে, y=0)', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: ভরকেন্দ্র G x-অক্ষের ওপর (y = 0) ⇒ t₁ + t₂ + t₃ = 0',
  },
  17: {
    bounds: [-4.5, 6.5, 0.5, 7.2],
    polygons: [{ pts: [[-3, 4], [5, 2], [1, 6]], fill: 'primary', stroke: 'primary' }],
    points: [
      { x: -3, y: 4, label: 'A(−3, 4)', color: 'primary', pos: 'bl' },
      { x: 5, y: 2, label: 'B(5, 2)', color: 'primary', pos: 'br' },
      { x: 1, y: 6, label: 'C(1, 6)', color: 'danger', pos: 't' },
      { x: 1, y: 4, label: 'G(1, 4)', color: 'success', pos: 'b' },
    ],
    caption: 'চিত্র: ভরকেন্দ্র G(1, 4) হতে প্রাপ্ত তৃতীয় শীর্ষ C(1, 6)',
  },
  18: {
    bounds: [0.5, 7.5, 0, 6],
    polygons: [{ pts: [[3, 5], [2, 1], [6, 3]], fill: 'primary', stroke: 'primary' }],
    segments: [{ from: [3, 5], to: [4, 2], color: 'danger', width: 2.3 }],
    points: [
      { x: 3, y: 5, label: 'A(3, 5)', color: 'primary', pos: 't' },
      { x: 2, y: 1, label: 'B(2, 1)', color: 'primary', pos: 'bl' },
      { x: 6, y: 3, label: 'C(6, 3)', color: 'primary', pos: 'r' },
      { x: 4, y: 2, label: 'D(4, 2)', color: 'success', pos: 'br' },
      { x: 11 / 3, y: 3, label: 'G(11/3, 3) [2:1]', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: ভরকেন্দ্র G(11/3, 3) মধ্যমা AD-কে ঠিক 2 : 1 অনুপাতে অন্তর্বিভক্ত করে',
  },
  19: {
    bounds: [-6.5, 8.5, -11.5, 8.5],
    segments: [{ from: [7, 7], to: [-5, -10], color: 'primary', width: 2.5 }],
    points: [
      { x: 7, y: 7, label: 'A(7, 7)', color: 'primary', pos: 'tr' },
      { x: -5, y: -10, label: 'B(−5, −10)', color: 'primary', pos: 'bl' },
      { x: 35 / 17, y: 0, label: 'P(35/17, 0) [7:10]', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: x-অক্ষ AB-কে 7 : 10 অনুপাতে P(35/17, 0) বিন্দুতে অন্তর্বিভক্ত করে',
  },
  20: {
    bounds: [-1, 5, -6, 4],
    segments: [{ from: [2, -5], to: [2, 3], color: 'primary', width: 2.5 }],
    points: [
      { x: 2, y: -5, label: 'A(2, −5)', color: 'primary', pos: 'br' },
      { x: 2, y: 3, label: 'B(2, 3)', color: 'primary', pos: 'tr' },
      { x: 2, y: 0, label: 'P(2, 0) [5:3]', color: 'danger', pos: 'r' },
    ],
    caption: 'চিত্র: উল্লম্ব রেখাংশ AB-কে x-অক্ষ (2, 0) বিন্দুতে 5 : 3 অনুপাতে বিভক্ত করে',
  },
  21: {
    bounds: [-3.5, 5.5, -8.5, 4.5],
    segments: [{ from: [-2, 3], to: [4, -7], color: 'primary', width: 2.5 }],
    points: [
      { x: -2, y: 3, label: 'A(−2, 3)', color: 'primary', pos: 'tl' },
      { x: 4, y: -7, label: 'B(4, −7)', color: 'primary', pos: 'br' },
      { x: -0.2, y: 0, label: 'x-অক্ষ (3:7)', color: 'danger', pos: 'bl' },
      { x: 0, y: -1 / 3, label: 'y-অক্ষ (1:2)', color: 'success', pos: 'tr' },
    ],
    caption: 'চিত্র: AB-কে x-অক্ষ 3 : 7 এবং y-অক্ষ 1 : 2 অনুপাতে অন্তর্বিভক্ত করে',
  },
  22: {
    bounds: [-4.5, 3.5, -2.5, 6.5],
    segments: [{ from: [-3, -1], to: [2, 5], color: 'primary', width: 2.5 }],
    points: [
      { x: -3, y: -1, label: 'A(−3, −1)', color: 'primary', pos: 'bl' },
      { x: 2, y: 5, label: 'B(2, 5)', color: 'primary', pos: 'tr' },
      { x: -13 / 6, y: 0, label: 'x-অক্ষ (1:5)', color: 'danger', pos: 'tl' },
      { x: 0, y: 13 / 5, label: 'y-অক্ষ (3:2)', color: 'success', pos: 'br' },
    ],
    caption: 'চিত্র: AB-কে x-অক্ষ 1 : 5 এবং y-অক্ষ 3 : 2 অনুপাতে অন্তর্বিভক্ত করে',
  },
  23: {
    bounds: [-9.5, 5.5, -6.5, 4.5],
    segments: [{ from: [4, 3], to: [-8, -5], color: 'primary', width: 2.5 }],
    points: [
      { x: 4, y: 3, label: 'P(4, 3)', color: 'primary', pos: 'tr' },
      { x: -8, y: -5, label: 'Q(−8, −5)', color: 'primary', pos: 'bl' },
      { x: -0.5, y: 0, label: 'R(−1/2, 0) [3:5]', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: PQ রেখাংশকে x-অক্ষ 3 : 5 অনুপাতে অন্তর্বিভক্ত করে',
  },
  24: {
    bounds: [-0.8, 10, -0.5, 5.5],
    segments: [
      { from: [0, 0], to: [6, 3], color: 'primary', width: 2.6 },
      { from: [6, 3], to: [9, 4.5], color: 'purple', dash: true, width: 2.1 },
    ],
    points: [
      { x: 0, y: 0, label: 'A(0, 0)', color: 'fg', pos: 'bl' },
      { x: 4.5, y: 2.25, label: 'B [k:1 অন্তঃ]', color: 'success', pos: 'tl' },
      { x: 6, y: 3, label: 'C(x, y)', color: 'primary', pos: 'br' },
      { x: 9, y: 4.5, label: 'D [k:1 বহিঃ]', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: সমহার বিভক্তি (Harmonic Division) ⇒ 1/AB + 1/AD = 2/AC (উদাহরণ: k = 3)',
  },
  25: {
    bounds: [-3.5, 5.5, -7.5, 4.5],
    segments: [{ from: [-2, -6], to: [4, 3], color: 'primary', width: 2.5 }],
    points: [
      { x: -2, y: -6, label: 'A(−2, −6)', color: 'primary', pos: 'bl' },
      { x: 4, y: 3, label: 'M(4, 3)', color: 'primary', pos: 'tr' },
      { x: 2, y: 0, label: 'P(2, 0) [2:1]', color: 'danger', pos: 'br' },
    ],
    caption: 'চিত্র: A(−2, −6) ও M(4, 3)-কে x-অক্ষ (2, 0) বিন্দুতে 2 : 1 অনুপাতে অন্তর্বিভক্ত করে',
  },
  26: {
    bounds: [0.5, 10.5, -4.5, 3.5],
    polygons: [{ pts: [[3, 2], [2, -1], [8, -3], [9, 0]], fill: 'primary', stroke: 'primary' }],
    segments: [
      { from: [3, 2], to: [8, -3], color: 'warning', dash: true, width: 1.4 },
      { from: [2, -1], to: [9, 0], color: 'warning', dash: true, width: 1.4 },
    ],
    points: [
      { x: 3, y: 2, label: 'A(3, 2)', color: 'primary', pos: 'tl' },
      { x: 2, y: -1, label: 'B(2, −1)', color: 'primary', pos: 'bl' },
      { x: 8, y: -3, label: 'C(8, −3)', color: 'primary', pos: 'br' },
      { x: 9, y: 0, label: 'D(9, 0)', color: 'danger', pos: 'tr' },
    ],
    caption: 'চিত্র: ABCD আয়তক্ষেত্রের ৪র্থ শীর্ষ D(9, 0) এবং ক্ষেত্রফল = √10 × 2√10 = 20 বর্গএকক',
  },
  27: {
    bounds: [-7, 11, -8, 10],
    polygons: [{ pts: [[8, 8], [9, -5], [-4, -6], [-5, 7]], fill: 'success', stroke: 'primary' }],
    segments: [
      { from: [8, 8], to: [-4, -6], color: 'warning', dash: true, width: 1.4 },
      { from: [9, -5], to: [-5, 7], color: 'warning', dash: true, width: 1.4 },
    ],
    points: [
      { x: 8, y: 8, label: 'A(8, 8)', color: 'primary', pos: 'tr' },
      { x: 9, y: -5, label: 'B(9, −5)', color: 'primary', pos: 'br' },
      { x: -4, y: -6, label: 'C(−4, −6)', color: 'primary', pos: 'bl' },
      { x: -5, y: 7, label: 'D(−5, 7)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: বর্গক্ষেত্র ABCD-এর ৪র্থ শীর্ষ D(−5, 7) এবং ক্ষেত্রফল AB² = 170 বর্গএকক',
  },
  28: {
    bounds: [-3.5, 2.5, -2.2, 7.2],
    polygons: [{ pts: [[-2, -1], [1, 3], [1, 6], [-2, 2]], fill: 'primary', stroke: 'primary' }],
    segments: [
      { from: [-2, -1], to: [1, 6], color: 'warning', dash: true, width: 1.4 },
      { from: [1, 3], to: [-2, 2], color: 'warning', dash: true, width: 1.4 },
    ],
    points: [
      { x: -2, y: -1, label: 'A(−2, −1)', color: 'primary', pos: 'bl' },
      { x: 1, y: 3, label: 'B(1, 3)', color: 'primary', pos: 'r' },
      { x: 1, y: 6, label: 'C(1, 6)', color: 'primary', pos: 'tr' },
      { x: -2, y: 2, label: 'D(−2, 2)', color: 'danger', pos: 'tl' },
    ],
    caption: 'চিত্র: সামান্তরিক ABCD-এর ৪র্থ শীর্ষ D(−2, 2)',
  },
  29: {
    bounds: [0.5, 10.5, 3.5, 13.5],
    polygons: [{ pts: [[2, 5], [5, 9], [9, 12], [6, 8]], fill: 'purple', stroke: 'primary' }],
    segments: [
      { from: [2, 5], to: [9, 12], color: 'warning', dash: true, width: 1.5 },
      { from: [5, 9], to: [6, 8], color: 'danger', dash: true, width: 1.5 },
    ],
    points: [
      { x: 2, y: 5, label: 'A(2, 5)', color: 'primary', pos: 'bl' },
      { x: 5, y: 9, label: 'B(5, 9)', color: 'primary', pos: 'tl' },
      { x: 9, y: 12, label: 'C(9, 12)', color: 'danger', pos: 'tr' },
      { x: 6, y: 8, label: 'D(6, 8)', color: 'primary', pos: 'br' },
    ],
    caption: 'চিত্র: রম্বস ABCD-এর ৪র্থ শীর্ষ C(9, 12) এবং ক্ষেত্রফল ½ × 7√2 × √2 = 7 বর্গএকক',
  },
  30: {
    bounds: [3.5, 10.5, -1.5, 5.5],
    polygons: [{ pts: [[5, 0], [9, 0], [9, 4], [5, 4]], fill: 'success', stroke: 'primary' }],
    segments: [
      { from: [5, 0], to: [9, 4], color: 'primary', dash: true, width: 1.8 },
      { from: [5, 4], to: [9, 0], color: 'danger', dash: true, width: 1.8 },
    ],
    rightAngles: [{ v: [7, 2], p1: [9, 4], p2: [5, 4], color: 'warning', size: 7 }],
    points: [
      { x: 5, y: 0, label: 'A(5, 0)', color: 'primary', pos: 'bl' },
      { x: 9, y: 4, label: 'C(9, 4)', color: 'primary', pos: 'tr' },
      { x: 5, y: 4, label: 'B(5, 4)', color: 'danger', pos: 'tl' },
      { x: 9, y: 0, label: 'D(9, 0)', color: 'danger', pos: 'br' },
      { x: 7, y: 2, label: 'M(7,2)', color: 'warning', pos: 'r', r: 3 },
    ],
    caption: 'চিত্র: কর্ণ AC-এর মধ্যবিন্দু M(7, 2)-এ লম্ব সমদ্বিখণ্ডিত অপর কর্ণের প্রান্তদ্বয় (5, 4) ও (9, 0)',
  },
  31: {
    bounds: [-3.5, 11.5, -4.5, 10.5],
    polygons: [
      { pts: [[2, 1], [6, 5], [10, 1], [6, -3]], fill: 'primary', stroke: 'primary' },
      { pts: [[2, 1], [6, 5], [2, 9], [-2, 5]], fill: 'success', stroke: 'success' },
    ],
    points: [
      { x: 2, y: 1, label: 'A(2,1)', color: 'fg', pos: 'bl' },
      { x: 6, y: 5, label: 'B(6,5)', color: 'fg', pos: 'tr' },
      { x: 10, y: 1, label: 'C₁(10,1)', color: 'danger', pos: 'r' },
      { x: 6, y: -3, label: 'D₁(6,−3)', color: 'danger', pos: 'b' },
      { x: 2, y: 9, label: 'C₂(2,9)', color: 'success', pos: 't' },
      { x: -2, y: 5, label: 'D₂(−2,5)', color: 'success', pos: 'l' },
    ],
    caption: 'চিত্র: AB-এর দুই পাশে দুটি সমাধান: {(10, 1), (6, −3)} অথবা {(2, 9), (−2, 5)}',
  },
};
