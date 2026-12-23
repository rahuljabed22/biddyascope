export const PATTERN_0 = {
  id: 'pattern-0',
  title: 'প্যাটার্ন ০: কার্তেসীয় বিন্দু থেকে পোলার স্থানাঙ্ক (সমস্যা ১–৮)',
  signal: 'একটি কার্তেসীয় বিন্দু (x, y) দেওয়া থাকে এবং তার পোলার স্থানাঙ্ক (r, θ) নির্ণয় করতে বলা হয়।',
  formulas: [
    {
      tex: 'r = \\sqrt{x^2 + y^2}, \\qquad \\alpha = \\tan^{-1}\\left|\\frac{y}{x}\\right|',
      note: 'আগে ব্যাসার্ধ ভেক্টর r ও সূক্ষ্মকোণ α বের করো, তারপর চতুর্ভাগ দেখে θ ঠিক করো!',
    },
    {
      tex: '\\text{১ম: } \\alpha,\\quad \\text{২য়: } \\pi-\\alpha,\\quad \\text{৩য়: } \\pi+\\alpha \\text{ বা } -(\\pi-\\alpha),\\quad \\text{৪র্থ: } 2\\pi-\\alpha \\text{ বা } -\\alpha',
      note: 'চতুর্ভাগ না দেখে সরাসরি tan⁻¹(y/x) বসালে ২য় ও ৩য় চতুর্ভাগে কোণ ভুল হবে',
    },
  ],
  problems: [
    {
      num: 1,
      q: '$(1, 0)$ বিন্দুটির পোলার স্থানাঙ্ক নির্ণয় করো।',
      given: 'কার্তেসীয় স্থানাঙ্ক $(x, y) = (1, 0)$।',
      logic: 'বিন্দুটি ধনাত্মক $x$-অক্ষের ওপর অবস্থিত ($x > 0, y = 0$)। তাই ব্যাসার্ধ $r = 1$ এবং কোণ $\\theta = 0$।',
      steps: [
        {
          note: 'ধাপ ১ — ব্যাসার্ধ ভেক্টর $r = \\sqrt{x^2 + y^2}$ বের করি:',
          tex: 'r = \\sqrt{1^2 + 0^2} = \\sqrt{1} = 1',
        },
        {
          note: 'ধাপ ২ — ধনাত্মক $x$-অক্ষের ওপর অবস্থিত হওয়ায় ভেক্টর কোণ $\\theta = 0$:',
          tex: '\\theta = \\tan^{-1}\\left(\\frac{0}{1}\\right) = 0 \\implies (r, \\theta) = (1, 0)',
        },
      ],
      ans: '(1, 0)',
    },
    {
      num: 2,
      q: '$\\left(\\frac{5\\sqrt{2}}{2},\\ \\frac{-5\\sqrt{2}}{2}\\right)$ বিন্দুটির পোলার স্থানাঙ্ক নির্ণয় করো।',
      given: '$x = \\frac{5\\sqrt{2}}{2} > 0$ এবং $y = -\\frac{5\\sqrt{2}}{2} < 0$ (৪র্থ চতুর্ভাগ)।',
      logic: '$r = \\sqrt{x^2 + y^2}$ বের করব। যেহেতু বিন্দুটি ৪র্থ চতুর্ভাগে, তাই $\\theta = -\\alpha$ অথবা $2\\pi - \\alpha$ হবে।',
      steps: [
        {
          note: 'ধাপ ১ — ব্যাসার্ধ ভেক্টর $r$ নির্ণয় করি:',
          tex: 'r = \\sqrt{\\left(\\frac{5\\sqrt{2}}{2}\\right)^2 + \\left(-\\frac{5\\sqrt{2}}{2}\\right)^2} = \\sqrt{\\frac{50}{4} + \\frac{50}{4}} = \\sqrt{\\frac{100}{4}} = \\sqrt{25} = 5',
        },
        {
          note: 'ধাপ ২ — সূক্ষ্মকোণ $\\alpha = \\tan^{-1}\\left|\\frac{y}{x}\\right|$ বের করি:',
          tex: '\\alpha = \\tan^{-1}\\left|\\frac{-5\\sqrt{2}/2}{5\\sqrt{2}/2}\\right| = \\tan^{-1}(1) = \\frac{\\pi}{4}',
        },
        {
          note: 'ধাপ ৩ — ৪র্থ চতুর্ভাগে থাকায় $\\theta = -\\frac{\\pi}{4}$ অথবা $2\\pi - \\frac{\\pi}{4} = \\frac{7\\pi}{4}$:',
          tex: '(r, \\theta) = \\left(5,\\ -\\frac{\\pi}{4}\\right) \\;\\text{অথবা}\\; \\left(5,\\ \\frac{7\\pi}{4}\\right)',
        },
      ],
      ans: '\\left(5,\\ -\\frac{\\pi}{4}\\right) \\;\\text{অথবা}\\; \\left(5,\\ \\frac{7\\pi}{4}\\right)',
    },
    {
      num: 3,
      q: '$(-4, -4)$ বিন্দুটির পোলার স্থানাঙ্ক নির্ণয় করো।',
      given: '$x = -4 < 0$ এবং $y = -4 < 0$ (৩য় চতুর্ভাগ)।',
      logic: 'উভয় স্থানাঙ্ক ঋণাত্মক হওয়ায় বিন্দুটি ৩য় চতুর্ভাগে। তাই $\\theta = \\pi + \\alpha$ (বা $-(\\pi - \\alpha)$)।',
      steps: [
        {
          note: 'ধাপ ১ — ব্যাসার্ধ ভেক্টর $r$ নির্ণয় করি:',
          tex: 'r = \\sqrt{(-4)^2 + (-4)^2} = \\sqrt{16 + 16} = \\sqrt{32} = 4\\sqrt{2}',
        },
        {
          note: 'ধাপ ২ — সূক্ষ্মকোণ $\\alpha$ নির্ণয় করি:',
          tex: '\\alpha = \\tan^{-1}\\left|\\frac{-4}{-4}\\right| = \\tan^{-1}(1) = \\frac{\\pi}{4}',
        },
        {
          note: 'ধাপ ৩ — ৩য় চতুর্ভাগে $\\theta = \\pi + \\frac{\\pi}{4} = \\frac{5\\pi}{4}$ (অথবা $-\\pi + \\frac{\\pi}{4} = -\\frac{3\\pi}{4}$):',
          tex: '(r, \\theta) = \\left(4\\sqrt{2},\\ \\frac{5\\pi}{4}\\right) \\;\\text{অথবা}\\; \\left(4\\sqrt{2},\\ -\\frac{3\\pi}{4}\\right)',
        },
      ],
      ans: '\\left(4\\sqrt{2},\\ \\frac{5\\pi}{4}\\right) \\;\\text{অথবা}\\; \\left(4\\sqrt{2},\\ -\\frac{3\\pi}{4}\\right)',
    },
    {
      num: 4,
      q: '$(-2, -\\sqrt{2})$ বিন্দুটির পোলার স্থানাঙ্ক নির্ণয় করো।',
      given: '$x = -2 < 0$ এবং $y = -\\sqrt{2} < 0$ (৩য় চতুর্ভাগ)।',
      logic: '$r$ বের করে ৩য় চতুর্ভাগের নিয়ম $\\theta = 180^\\circ + \\tan^{-1}\\left|\\frac{y}{x}\\right|$ বসাব।',
      steps: [
        {
          note: 'ধাপ ১ — ব্যাসার্ধ $r$ নির্ণয় করি:',
          tex: 'r = \\sqrt{(-2)^2 + (-\\sqrt{2})^2} = \\sqrt{4 + 2} = \\sqrt{6}',
        },
        {
          note: 'ধাপ ২ — সূক্ষ্মকোণ $\\alpha$ বের করি:',
          tex: '\\alpha = \\tan^{-1}\\left|\\frac{-\\sqrt{2}}{-2}\\right| = \\tan^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right) \\approx 35.26^\\circ',
        },
        {
          note: 'ধাপ ৩ — ৩য় চতুর্ভাগে $\\theta = 180^\\circ + 35.26^\\circ = 215.26^\\circ$ (অথবা $-(180^\\circ - 35.26^\\circ) = -144.74^\\circ$):',
          tex: '(r, \\theta) = (\\sqrt{6},\\ 215.26^\\circ) \\;\\text{অথবা}\\; (\\sqrt{6},\\ -144.74^\\circ)',
        },
      ],
      ans: '(\\sqrt{6},\\ 215.26^\\circ) \\;\\text{অথবা}\\; (\\sqrt{6},\\ -144.74^\\circ)',
    },
    {
      num: 5,
      q: '$(3, \\sqrt{3})$ বিন্দুটির পোলার স্থানাঙ্ক নির্ণয় করো।',
      given: '$x = 3 > 0$ এবং $y = \\sqrt{3} > 0$ (১ম চতুর্ভাগ)।',
      logic: '১ম চতুর্ভাগে $\\theta = \\alpha = \\tan^{-1}\\left(\\frac{y}{x}\\right)$।',
      steps: [
        {
          note: 'ধাপ ১ — ব্যাসার্ধ $r$ নির্ণয় করি:',
          tex: 'r = \\sqrt{3^2 + (\\sqrt{3})^2} = \\sqrt{9 + 3} = \\sqrt{12} = 2\\sqrt{3}',
        },
        {
          note: 'ধাপ ২ — ১ম চতুর্ভাগে কোণ $\\theta$:',
          tex: '\\theta = \\tan^{-1}\\left(\\frac{\\sqrt{3}}{3}\\right) = \\tan^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right) = 30^\\circ = \\frac{\\pi}{6}',
        },
      ],
      ans: '(2\\sqrt{3},\\ 30^\\circ)',
    },
    {
      num: 6,
      q: '$(-1, \\sqrt{3})$ বিন্দুটির পোলার স্থানাঙ্ক নির্ণয় করো।',
      given: '$x = -1 < 0$ এবং $y = \\sqrt{3} > 0$ (২য় চতুর্ভাগ)।',
      logic: '২য় চতুর্ভাগে ভুজ ঋণাত্মক ও কোটি ধনাত্মক, তাই $\\theta = \\pi - \\alpha$।',
      steps: [
        {
          note: 'ধাপ ১ — ব্যাসার্ধ $r$ নির্ণয় করি:',
          tex: 'r = \\sqrt{(-1)^2 + (\\sqrt{3})^2} = \\sqrt{1 + 3} = \\sqrt{4} = 2',
        },
        {
          note: 'ধাপ ২ — সূক্ষ্মকোণ $\\alpha = \\tan^{-1}\\left|\\frac{\\sqrt{3}}{-1}\\right| = \\tan^{-1}(\\sqrt{3}) = \\frac{\\pi}{3}$। ২য় চতুর্ভাগে:',
          tex: '\\theta = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3} \\implies (r, \\theta) = \\left(2,\\ \\frac{2\\pi}{3}\\right)',
        },
      ],
      ans: '\\left(2,\\ \\frac{2\\pi}{3}\\right)',
    },
    {
      num: 7,
      q: '$(5, -5)$ বিন্দুটির পোলার স্থানাঙ্ক নির্ণয় করো।',
      given: '$x = 5 > 0$ এবং $y = -5 < 0$ (৪র্থ চতুর্ভাগ)।',
      logic: '৪র্থ চতুর্ভাগে $\\theta = -\\alpha$ অথবা $2\\pi - \\alpha$।',
      steps: [
        {
          note: 'ধাপ ১ — ব্যাসার্ধ $r$:',
          tex: 'r = \\sqrt{5^2 + (-5)^2} = \\sqrt{25 + 25} = \\sqrt{50} = 5\\sqrt{2}',
        },
        {
          note: 'ধাপ ২ — সূক্ষ্মকোণ $\\alpha = \\tan^{-1}\\left|\\frac{-5}{5}\\right| = \\frac{\\pi}{4}$। ৪র্থ চতুর্ভাগে:',
          tex: '\\theta = -\\frac{\\pi}{4} \\;\\text{অথবা}\\; 2\\pi - \\frac{\\pi}{4} = \\frac{7\\pi}{4}',
        },
      ],
      ans: '\\left(5\\sqrt{2},\\ -\\frac{\\pi}{4}\\right) \\;\\text{অথবা}\\; \\left(5\\sqrt{2},\\ \\frac{7\\pi}{4}\\right)',
    },
    {
      num: 8,
      q: '$(-\\sqrt{3}, -1)$ বিন্দুটির পোলার স্থানাঙ্ক নির্ণয় করো।',
      given: '$x = -\\sqrt{3} < 0$ এবং $y = -1 < 0$ (৩য় চতুর্ভাগ)।',
      logic: '৩য় চতুর্ভাগে $\\theta = \\pi + \\alpha$ অথবা $-(\\pi - \\alpha)$।',
      steps: [
        {
          note: 'ধাপ ১ — ব্যাসার্ধ $r$:',
          tex: 'r = \\sqrt{(-\\sqrt{3})^2 + (-1)^2} = \\sqrt{3 + 1} = \\sqrt{4} = 2',
        },
        {
          note: 'ধাপ ২ — সূক্ষ্মকোণ $\\alpha = \\tan^{-1}\\left|\\frac{-1}{-\\sqrt{3}}\\right| = \\tan^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right) = \\frac{\\pi}{6}$। ৩য় চতুর্ভাগে:',
          tex: '\\theta = \\pi + \\frac{\\pi}{6} = \\frac{7\\pi}{6} \\;\\text{অথবা}\\; -\\left(\\pi - \\frac{\\pi}{6}\\right) = -\\frac{5\\pi}{6}',
        },
      ],
      ans: '\\left(2,\\ \\frac{7\\pi}{6}\\right) \\;\\text{অথবা}\\; \\left(2,\\ -\\frac{5\\pi}{6}\\right)',
    },
  ],
};

export const PATTERN_1 = {
  id: 'pattern-1',
  title: 'প্যাটার্ন ১: কার্তেসীয় সমীকরণ থেকে পোলার সমীকরণ (সমস্যা ৯–১৩)',
  signal: 'x ও y-যুক্ত একটি সমীকরণ দিয়ে তাকে r ও θ-যুক্ত পোলার আকারে প্রকাশ করতে বলা হয়।',
  formulas: [
    {
      tex: 'x = r\\cos\\theta, \\qquad y = r\\sin\\theta, \\qquad x^2 + y^2 = r^2',
      note: 'প্রতিটি x, y এবং x² + y²-এর বদলে ওপরের মানগুলো বসিয়ে সরল করো',
    },
  ],
  problems: [
    {
      num: 9,
      q: '$y = mx + c$ সমীকরণটিকে পোলার আকারে প্রকাশ করো।',
      given: 'কার্তেসীয় সমীকরণ $y = mx + c$।',
      logic: '$x = r\\cos\\theta$ ও $y = r\\sin\\theta$ বসিয়ে $r$-যুক্ত পদ বামে এনে উভয় পক্ষকে $\\cos\\theta$ দ্বারা ভাগ করব।',
      steps: [
        {
          note: 'ধাপ ১ — $x = r\\cos\\theta$ এবং $y = r\\sin\\theta$ বসাই:',
          tex: 'r\\sin\\theta = m(r\\cos\\theta) + c \\implies r(\\sin\\theta - m\\cos\\theta) = c',
        },
        {
          note: 'ধাপ ২ — উভয় পক্ষকে $\\cos\\theta$ দিয়ে ভাগ করি ($\\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta, \\frac{1}{\\cos\\theta} = \\sec\\theta$):',
          tex: 'r(\\tan\\theta - m) = c\\sec\\theta',
        },
      ],
      ans: 'r(\\tan\\theta - m) = c\\sec\\theta',
    },
    {
      num: 10,
      q: '$x^2 + y^2 = a^2$ সমীকরণটিকে পোলার আকারে প্রকাশ করো।',
      given: 'বৃত্তের কার্তেসীয় সমীকরণ $x^2 + y^2 = a^2$।',
      logic: 'সরাসরি $x^2 + y^2 = r^2$ বসিয়ে দিলেই পোলার আকার পাওয়া যাবে।',
      steps: [
        {
          note: 'ধাপ ১ — $x = r\\cos\\theta, y = r\\sin\\theta$ বসাই:',
          tex: 'r^2\\cos^2\\theta + r^2\\sin^2\\theta = a^2 \\implies r^2(\\cos^2\\theta + \\sin^2\\theta) = a^2',
        },
        {
          note: 'ধাপ ২ — যেহেতু $\\cos^2\\theta + \\sin^2\\theta = 1$:',
          tex: 'r^2 = a^2 \\;\\text{(অর্থাৎ } r = a\\text{)}',
        },
      ],
      ans: 'r^2 = a^2',
    },
    {
      num: 11,
      q: '$xy = c^2$ সমীকরণটিকে পোলার আকারে প্রকাশ করো।',
      given: 'আয়তাকার অধিবৃত্ত $xy = c^2$।',
      logic: '$x = r\\cos\\theta, y = r\\sin\\theta$ বসিয়ে উভয় পক্ষকে $2$ দ্বারা গুণ করলে $2\\sin\\theta\\cos\\theta = \\sin 2\\theta$ সূত্র তৈরি হবে।',
      steps: [
        {
          note: 'ধাপ ১ — $x = r\\cos\\theta$ ও $y = r\\sin\\theta$ বসাই:',
          tex: '(r\\cos\\theta)(r\\sin\\theta) = c^2 \\implies r^2\\sin\\theta\\cos\\theta = c^2',
        },
        {
          note: 'ধাপ ২ — উভয় পক্ষকে $2$ দিয়ে গুণ করে $2\\sin\\theta\\cos\\theta = \\sin 2\\theta$ বসাই:',
          tex: 'r^2(2\\sin\\theta\\cos\\theta) = 2c^2 \\implies r^2\\sin 2\\theta = 2c^2',
        },
      ],
      ans: 'r^2\\sin 2\\theta = 2c^2',
    },
    {
      num: 12,
      q: '$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ সমীকরণটিকে পোলার আকারে প্রকাশ করো।',
      given: 'উপবৃত্তের কার্তেসীয় সমীকরণ $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$।',
      logic: '$x = r\\cos\\theta, y = r\\sin\\theta$ বসিয়ে $a^2b^2$ দিয়ে গুণ করে ভগ্নাংশ মুক্ত করব।',
      steps: [
        {
          note: 'ধাপ ১ — $x = r\\cos\\theta$ ও $y = r\\sin\\theta$ বসাই:',
          tex: '\\frac{r^2\\cos^2\\theta}{a^2} + \\frac{r^2\\sin^2\\theta}{b^2} = 1',
        },
        {
          note: 'ধাপ ২ — উভয় পক্ষকে $a^2b^2$ দ্বারা গুণ করে $r^2$ কমন নিই:',
          tex: 'r^2 b^2\\cos^2\\theta + r^2 a^2\\sin^2\\theta = a^2 b^2 \\implies r^2(b^2\\cos^2\\theta + a^2\\sin^2\\theta) = a^2 b^2',
        },
      ],
      ans: 'r^2(b^2\\cos^2\\theta + a^2\\sin^2\\theta) = a^2 b^2',
    },
    {
      num: 13,
      q: '$x^2 + y^2 - 3y = 0$ সমীকরণটিকে পোলার আকারে প্রকাশ করো।',
      given: 'বৃত্তের সমীকরণ $x^2 + y^2 - 3y = 0$।',
      logic: '$x^2 + y^2 = r^2$ এবং $y = r\\sin\\theta$ বসিয়ে $r$ দিয়ে ভাগ করব।',
      steps: [
        {
          note: 'ধাপ ১ — $x^2 + y^2 = r^2$ এবং $y = r\\sin\\theta$ বসাই:',
          tex: 'r^2 - 3r\\sin\\theta = 0 \\implies r(r - 3\\sin\\theta) = 0',
        },
        {
          note: 'ধাপ ২ — যেহেতু $r = 3\\sin\\theta$ সমীকরণটি $\\theta = 0$-এ $r = 0$ (মূলবিন্দু)-কেও অন্তর্ভুক্ত করে, তাই নির্ণেয় পোলার সমীকরণ:',
          tex: 'r = 3\\sin\\theta',
        },
      ],
      ans: 'r = 3\\sin\\theta',
    },
  ],
};

export const PATTERN_2 = {
  id: 'pattern-2',
  title: 'প্যাটার্ন ২: পোলার থেকে কার্তেসীয় বিন্দু ও সমীকরণ (সমস্যা ১৪–২২)',
  signal: 'পোলার বিন্দু (r, θ) বা পোলার সমীকরণ দিয়ে কার্তেসীয় (x, y) স্থানাঙ্ক বা সমীকরণ বের করতে বলা হয়।',
  formulas: [
    {
      tex: 'x = r\\cos\\theta, \\quad y = r\\sin\\theta; \\qquad r = \\sqrt{x^2+y^2}, \\quad \\cos\\theta = \\frac{x}{r}, \\quad \\sin\\theta = \\frac{y}{r}',
      note: 'বিন্দু রূপান্তরে সরাসরি r cos θ ও r sin θ বসাও; সমীকরণে r cos θ → x, r sin θ → y বানাও',
    },
  ],
  problems: [
    {
      num: 14,
      q: '$\\left(2,\\ -\\frac{\\pi}{6}\\right)$ বিন্দুটির কার্তেসীয় স্থানাঙ্ক নির্ণয় করো।',
      given: 'পোলার স্থানাঙ্ক $r = 2$ এবং $\\theta = -\\frac{\\pi}{6} = -30^\\circ$।',
      logic: '$x = r\\cos\\theta$ ও $y = r\\sin\\theta$-এ মান বসিয়ে $\\cos(-\\theta)=\\cos\\theta$ ও $\\sin(-\\theta)=-\\sin\\theta$ প্রয়োগ করব।',
      steps: [
        {
          note: 'ধাপ ১ — ভুজ $x$ নির্ণয় করি:',
          tex: 'x = 2\\cos\\left(-\\frac{\\pi}{6}\\right) = 2\\cos\\frac{\\pi}{6} = 2 \\cdot \\frac{\\sqrt{3}}{2} = \\sqrt{3}',
        },
        {
          note: 'ধাপ ২ — কোটি $y$ নির্ণয় করি:',
          tex: 'y = 2\\sin\\left(-\\frac{\\pi}{6}\\right) = -2\\sin\\frac{\\pi}{6} = -2 \\cdot \\frac{1}{2} = -1 \\implies (\\sqrt{3}, -1)',
        },
      ],
      ans: '(\\sqrt{3}, -1)',
    },
    {
      num: 15,
      q: '$\\left(4,\\ \\frac{11\\pi}{6}\\right)$ বিন্দুটির কার্তেসীয় স্থানাঙ্ক নির্ণয় করো।',
      given: '$r = 4$ এবং $\\theta = \\frac{11\\pi}{6} = 2\\pi - \\frac{\\pi}{6} = 330^\\circ$।',
      logic: '$2\\pi - \\frac{\\pi}{6}$ ৪র্থ চতুর্ভাগে—এখানে $\\cos$ ধনাত্মক ও $\\sin$ ঋণাত্মক।',
      steps: [
        {
          note: 'ধাপ ১ — ভুজ $x$ নির্ণয় করি:',
          tex: 'x = 4\\cos\\left(2\\pi - \\frac{\\pi}{6}\\right) = 4\\cos\\frac{\\pi}{6} = 4 \\cdot \\frac{\\sqrt{3}}{2} = 2\\sqrt{3}',
        },
        {
          note: 'ধাপ ২ — কোটি $y$ নির্ণয় করি:',
          tex: 'y = 4\\sin\\left(2\\pi - \\frac{\\pi}{6}\\right) = -4\\sin\\frac{\\pi}{6} = -4 \\cdot \\frac{1}{2} = -2 \\implies (2\\sqrt{3}, -2)',
        },
      ],
      ans: '(2\\sqrt{3}, -2)',
    },
    {
      num: 16,
      q: '$(4, 30^\\circ)$ বিন্দুটির কার্তেসীয় স্থানাঙ্ক নির্ণয় করো।',
      given: '$r = 4$ এবং $\\theta = 30^\\circ$।',
      logic: '১ম চতুর্ভাগের সরাসরি ত্রিকোণমিতিক মান বসাব।',
      steps: [
        {
          note: 'ধাপ ১ — ভুজ $x$ ও কোটি $y$:',
          tex: 'x = 4\\cos 30^\\circ = 4 \\cdot \\frac{\\sqrt{3}}{2} = 2\\sqrt{3}, \\qquad y = 4\\sin 30^\\circ = 4 \\cdot \\frac{1}{2} = 2',
        },
      ],
      ans: '(2\\sqrt{3}, 2)',
    },
    {
      num: 17,
      q: '$(2, 225^\\circ)$ বিন্দুটির কার্তেসীয় স্থানাঙ্ক নির্ণয় করো।',
      given: '$r = 2$ এবং $\\theta = 225^\\circ = 180^\\circ + 45^\\circ$ (৩য় চতুর্ভাগ)।',
      logic: '৩য় চতুর্ভাগে $\\cos$ ও $\\sin$ উভয়ই ঋণাত্মক।',
      steps: [
        {
          note: 'ধাপ ১ — ভুজ $x$ নির্ণয় করি:',
          tex: 'x = 2\\cos(180^\\circ + 45^\\circ) = -2\\cos 45^\\circ = -2 \\cdot \\frac{1}{\\sqrt{2}} = -\\sqrt{2}',
        },
        {
          note: 'ধাপ ২ — কোটি $y$ নির্ণয় করি:',
          tex: 'y = 2\\sin(180^\\circ + 45^\\circ) = -2\\sin 45^\\circ = -2 \\cdot \\frac{1}{\\sqrt{2}} = -\\sqrt{2}',
        },
      ],
      ans: '(-\\sqrt{2}, -\\sqrt{2})',
    },
    {
      num: 18,
      q: '$r\\cos(\\theta - \\alpha) = k$ সমীকরণটিকে কার্তেসীয় আকারে প্রকাশ করো।',
      given: 'পোলার সমীকরণ $r\\cos(\\theta - \\alpha) = k$।',
      logic: '$\\cos(\\theta - \\alpha) = \\cos\\theta\\cos\\alpha + \\sin\\theta\\sin\\alpha$ ভেঙে $r$ ভেতরে গুণ করে দিলেই $r\\cos\\theta = x$ এবং $r\\sin\\theta = y$ চলে আসবে!',
      steps: [
        {
          note: 'ধাপ ১ — যৌগিক কোণের সূত্র $\\cos(\\theta - \\alpha)$ বিস্তার করি:',
          tex: 'r(\\cos\\theta\\cos\\alpha + \\sin\\theta\\sin\\alpha) = k \\implies (r\\cos\\theta)\\cos\\alpha + (r\\sin\\theta)\\sin\\alpha = k',
        },
        {
          note: 'ধাপ ২ — $r\\cos\\theta = x$ এবং $r\\sin\\theta = y$ বসিয়ে পাই:',
          tex: 'x\\cos\\alpha + y\\sin\\alpha = k',
        },
      ],
      ans: 'x\\cos\\alpha + y\\sin\\alpha = k',
    },
    {
      num: 19,
      q: '$r = 2a\\cos\\theta$ সমীকরণটিকে কার্তেসীয় আকারে প্রকাশ করো।',
      given: 'পোলার সমীকরণ $r = 2a\\cos\\theta$।',
      logic: 'উভয় পক্ষকে $r$ দ্বারা গুণ করলেই বামে $r^2 = x^2 + y^2$ এবং ডানে $r\\cos\\theta = x$ তৈরি হবে!',
      steps: [
        {
          note: 'ধাপ ১ — উভয় পক্ষকে $r$ দিয়ে গুণ করি:',
          tex: 'r^2 = 2a(r\\cos\\theta)',
        },
        {
          note: 'ধাপ ২ — $r^2 = x^2 + y^2$ ও $r\\cos\\theta = x$ বসিয়ে বামে সাজাই:',
          tex: 'x^2 + y^2 = 2ax \\implies x^2 + y^2 - 2ax = 0',
        },
      ],
      ans: 'x^2 + y^2 - 2ax = 0',
    },
    {
      num: 20,
      q: '$r^2\\cos 2\\theta = 0$ সমীকরণটিকে কার্তেসীয় আকারে প্রকাশ করো।',
      given: 'পোলার সমীকরণ $r^2\\cos 2\\theta = 0$।',
      logic: '$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$ বসালেই সরাসরি $(r\\cos\\theta)^2 - (r\\sin\\theta)^2 = x^2 - y^2$ পাওয়া যাবে।',
      steps: [
        {
          note: 'ধাপ ১ — $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$ বসাই:',
          tex: 'r^2(\\cos^2\\theta - \\sin^2\\theta) = 0 \\implies (r\\cos\\theta)^2 - (r\\sin\\theta)^2 = 0',
        },
        {
          note: 'ধাপ ২ — $r\\cos\\theta = x$ ও $r\\sin\\theta = y$ বসাই:',
          tex: 'x^2 - y^2 = 0',
        },
      ],
      ans: 'x^2 - y^2 = 0',
    },
    {
      num: 21,
      q: '$r(1 + \\cos\\theta) = 2$ সমীকরণটিকে কার্তেসীয় আকারে প্রকাশ করো।',
      given: 'পোলার সমীকরণ $r(1 + \\cos\\theta) = 2$।',
      logic: 'বন্ধনী ভেঙে $r + r\\cos\\theta = 2 \\implies r = 2 - x$ লিখে উভয় পক্ষ বর্গ করব।',
      steps: [
        {
          note: 'ধাপ ১ — বন্ধনী ভেঙে $r\\cos\\theta = x$ বসাই:',
          tex: 'r + r\\cos\\theta = 2 \\implies r + x = 2 \\implies r = 2 - x',
        },
        {
          note: 'ধাপ ২ — উভয় পক্ষ বর্গ করে $r^2 = x^2 + y^2$ বসাই:',
          tex: 'r^2 = (2 - x)^2 \\implies x^2 + y^2 = 4 - 4x + x^2',
        },
        {
          note: 'ধাপ ৩ — উভয় পাশ থেকে $x^2$ বাদ দিয়ে সাজাই:',
          tex: 'y^2 = 4 - 4x = -4(x - 1)',
        },
      ],
      ans: 'y^2 = -4(x - 1)',
    },
    {
      num: 22,
      q: '$r = b\\sin 2\\theta$ সমীকরণটিকে কার্তেসীয় আকারে প্রকাশ করো।',
      given: 'পোলার সমীকরণ $r = b\\sin 2\\theta$।',
      logic: '$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$ লিখে উভয় পক্ষকে $r^2$ দ্বারা গুণ করলে $r^3 = 2b(r\\cos\\theta)(r\\sin\\theta)$ হবে!',
      steps: [
        {
          note: 'ধাপ ১ — $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$ বসাই এবং উভয় পক্ষকে $r^2$ দ্বারা গুণ করি:',
          tex: 'r = 2b\\sin\\theta\\cos\\theta \\implies r^3 = 2b(r\\cos\\theta)(r\\sin\\theta)',
        },
        {
          note: 'ধাপ ২ — $r = (x^2 + y^2)^{\\frac{1}{2}}$, $r\\cos\\theta = x$ এবং $r\\sin\\theta = y$ বসাই:',
          tex: '(x^2 + y^2)^{\\frac{3}{2}} = 2bxy',
        },
      ],
      ans: '(x^2 + y^2)^{\\frac{3}{2}} = 2bxy',
    },
  ],
};
