export const PATTERN_3 = {
  id: 'pattern-3',
  title: 'প্যাটার্ন ৩: বর্গ-ধারা ও সমান্তর ধারা (সমস্যা ১৯–২৮)',
  signal: 'sin²/cos²-এর যোগফল ধারা অথবা sec² ও cot²-এর মিশ্র যোগ-বিয়োগ।',
  formulas: [
    {
      tex: '\\sin^2\\alpha + \\cos^2\\alpha = 1, \\qquad \\sec^2\\alpha - \\tan^2\\alpha = 1',
      note: 'বর্গ থাকায় চতুর্ভাগের চিহ্নের চিন্তা নেই—শুধু ৯০°-এর বিজোড় গুণিতকে কো-ফাংশন বানাও',
    },
    {
      tex: 'N = \\frac{\\text{শেষ কোণ} - \\text{প্রথম কোণ}}{d} + 1',
      note: 'সমান্তর ধারায় মোট পদসংখ্যা N বের করে ৯০° জোড়া গুনে নাও',
    },
  ],
  problems: [
    {
      num: 19,
      q: 'মান নির্ণয় করো: $\\cos^2\\frac{\\pi}{7} + \\cos^2\\frac{5\\pi}{14} + \\cos^2\\frac{8\\pi}{7} + \\cos^2\\frac{9\\pi}{14}$',
      logic: 'বেস কোণ $\\frac{\\pi}{7} = \\frac{2\\pi}{14}$ ধরে $\\frac{\\pi}{2} = \\frac{7\\pi}{14}$-এর যোগ-বিয়োগে ভাঙো।',
      steps: [
        { note: 'প্রতিটি কোণকে $\\frac{\\pi}{7}$-এর মাধ্যমে প্রকাশ করি:', tex: '= \\cos^2\\frac{\\pi}{7} + \\cos^2\\left(\\frac{\\pi}{2}-\\frac{\\pi}{7}\\right) + \\cos^2\\left(\\pi+\\frac{\\pi}{7}\\right) + \\cos^2\\left(\\frac{\\pi}{2}+\\frac{\\pi}{7}\\right)' },
        { note: 'বিজোড় $\\frac{\\pi}{2}$ অংশে $\\cos^2 \\to \\sin^2$ এবং বর্গ থাকায় সব $+$:', tex: '= \\cos^2\\frac{\\pi}{7} + \\sin^2\\frac{\\pi}{7} + \\cos^2\\frac{\\pi}{7} + \\sin^2\\frac{\\pi}{7} = 1 + 1 = 2' },
      ],
      ans: '2',
    },
    {
      num: 20,
      q: 'মান নির্ণয় করো: $\\sin^2\\frac{\\pi}{7} + \\sin^2\\frac{5\\pi}{14} + \\sin^2\\frac{8\\pi}{7} + \\sin^2\\frac{9\\pi}{14}$',
      logic: 'সমস্যা ১৯-এর হুবহু একইভাবে $\\frac{\\pi}{7}$-কে বেস কোণ ধরে দুটি $(\\sin^2 + \\cos^2 = 1)$ জোড়া তৈরি করো।',
      steps: [
        { note: 'কোণগুলোকে $\\frac{\\pi}{2}$ ও $\\pi$-এর মাধ্যমে ভাঙি:', tex: '= \\sin^2\\frac{\\pi}{7} + \\sin^2\\left(\\frac{\\pi}{2}-\\frac{\\pi}{7}\\right) + \\sin^2\\left(\\pi+\\frac{\\pi}{7}\\right) + \\sin^2\\left(\\frac{\\pi}{2}+\\frac{\\pi}{7}\\right)' },
        { note: 'রূপান্তর ও জোড়া যোগফল:', tex: '= \\left(\\sin^2\\frac{\\pi}{7} + \\cos^2\\frac{\\pi}{7}\\right) + \\left(\\sin^2\\frac{\\pi}{7} + \\cos^2\\frac{\\pi}{7}\\right) = 1 + 1 = 2' },
      ],
      ans: '2',
    },
    {
      num: 21,
      q: 'মান নির্ণয় করো: $\\cos^2\\frac{\\pi}{8} + \\cos^2\\frac{3\\pi}{8} + \\cos^2\\frac{5\\pi}{8} + \\cos^2\\frac{7\\pi}{8}$',
      logic: 'এখানে $\\frac{\\pi}{2} = \\frac{4\\pi}{8}$ ও $\\pi = \\frac{8\\pi}{8}$। বেস কোণ $\\frac{\\pi}{8}$ ধরে ভাঙো।',
      steps: [
        { note: 'কোণগুলো সাজাই:', tex: '= \\cos^2\\frac{\\pi}{8} + \\cos^2\\left(\\frac{\\pi}{2}-\\frac{\\pi}{8}\\right) + \\cos^2\\left(\\frac{\\pi}{2}+\\frac{\\pi}{8}\\right) + \\cos^2\\left(\\pi-\\frac{\\pi}{8}\\right)' },
        { note: 'রূপান্তর করে জোড়া যোগফল:', tex: '= \\left(\\cos^2\\frac{\\pi}{8} + \\sin^2\\frac{\\pi}{8}\\right) + \\left(\\sin^2\\frac{\\pi}{8} + \\cos^2\\frac{\\pi}{8}\\right) = 1 + 1 = 2' },
      ],
      ans: '2',
    },
    {
      num: 22,
      q: 'মান নির্ণয় করো: $\\sin^2\\frac{\\pi}{4} + \\sin^2\\frac{3\\pi}{4} + \\sin^2\\frac{5\\pi}{4} + \\sin^2\\frac{7\\pi}{4}$',
      logic: 'চারটি কোণই $\\frac{\\pi}{4}$ ($45^\\circ$)-এর সংযুক্ত কোণ; বর্গ করায় প্রতিটির মান $\\frac{1}{2}$!',
      steps: [
        { note: 'প্রতিটি কোণকে $\\frac{\\pi}{4}$-এর মাধ্যমে লিখি:', tex: '= \\sin^2\\frac{\\pi}{4} + \\sin^2\\left(\\pi-\\frac{\\pi}{4}\\right) + \\sin^2\\left(\\pi+\\frac{\\pi}{4}\\right) + \\sin^2\\left(2\\pi-\\frac{\\pi}{4}\\right)' },
        { note: 'চারটিই $+\\sin^2\\frac{\\pi}{4} = \\frac{1}{2}$:', tex: '= \\frac{1}{2} + \\frac{1}{2} + \\frac{1}{2} + \\frac{1}{2} = 2' },
      ],
      ans: '2',
    },
    {
      num: 23,
      q: 'মান নির্ণয় করো: $\\cos^2\\frac{\\pi}{24} + \\cos^2\\frac{19\\pi}{24} + \\cos^2\\frac{31\\pi}{24} + \\cos^2\\frac{37\\pi}{24}$',
      logic: 'বিশেষ ট্রিক: দুটি কোণের বিয়োগফল $\\frac{\\pi}{2} = \\frac{12\\pi}{24}$ বা $\\frac{3\\pi}{2} = \\frac{36\\pi}{24}$ খুঁজো—এখানে দুটি আলাদা বেস-জোড়া আছে!',
      steps: [
        { note: '১ম ও ৪র্থ ($37 - 1 = 36$), এবং ২য় ও ৩য় ($31 - 19 = 12$) জোড়া বাঁধি:', tex: '\\frac{37\\pi}{24} = \\frac{3\\pi}{2} + \\frac{\\pi}{24}, \\qquad \\frac{31\\pi}{24} = \\frac{\\pi}{2} + \\frac{19\\pi}{24}' },
        { note: 'মান বসিয়ে বিজোড় গুণিতকে $\\cos^2 \\to \\sin^2$:', tex: '= \\cos^2\\frac{\\pi}{24} + \\cos^2\\frac{19\\pi}{24} + \\sin^2\\frac{19\\pi}{24} + \\sin^2\\frac{\\pi}{24}' },
        { note: 'দুটি পূর্ণ জোড়া যোগ করি:', tex: '= \\left(\\cos^2\\frac{\\pi}{24} + \\sin^2\\frac{\\pi}{24}\\right) + \\left(\\cos^2\\frac{19\\pi}{24} + \\sin^2\\frac{19\\pi}{24}\\right) = 1 + 1 = 2' },
      ],
      ans: '2',
    },
    {
      num: 24,
      q: 'মান নির্ণয় করো: $\\sec^2\\frac{14\\pi}{17} - \\sec^2\\frac{39\\pi}{17} + \\cot^2\\frac{41\\pi}{34} - \\cot^2\\frac{23\\pi}{34}$',
      logic: '$\\cot^2$-এর কোণ দুটিকে $\\frac{\\pi}{2}$ ও $\\frac{3\\pi}{2}$-এ ভাঙলেই $\\tan^2$ হবে, তখন দুটি $(\\sec^2 - \\tan^2 = 1)$ জোড়া মিলবে!',
      steps: [
        { note: '$\\sec^2$-এর দুটি কোণকে পূর্ণ $\\pi$-এর মাধ্যমে ভাঙি:', tex: '\\sec^2\\left(\\pi - \\frac{3\\pi}{17}\\right) = \\sec^2\\frac{3\\pi}{17}, \\qquad \\sec^2\\left(2\\pi + \\frac{5\\pi}{17}\\right) = \\sec^2\\frac{5\\pi}{17}' },
        { note: '$\\cot^2$-এর দুটি কোণকে $\\frac{3\\pi}{2} = \\frac{51\\pi}{34}$ ও $\\frac{\\pi}{2} = \\frac{17\\pi}{34}$ দিয়ে ভাঙি:', tex: '\\cot^2\\left(\\frac{3\\pi}{2}-\\frac{5\\pi}{17}\\right) = \\tan^2\\frac{5\\pi}{17}, \\qquad \\cot^2\\left(\\frac{\\pi}{2}+\\frac{3\\pi}{17}\\right) = \\tan^2\\frac{3\\pi}{17}' },
        { note: 'মূল রাশিতে বসিয়ে দুটি $(\\sec^2 - \\tan^2)$ জোড়া তৈরি করি:', tex: '= \\left(\\sec^2\\frac{3\\pi}{17} - \\tan^2\\frac{3\\pi}{17}\\right) - \\left(\\sec^2\\frac{5\\pi}{17} - \\tan^2\\frac{5\\pi}{17}\\right) = 1 - 1 = 0' },
      ],
      ans: '0',
    },
    {
      num: 25,
      q: 'মান নির্ণয় করো: $\\sin^2\\frac{\\pi}{12} + \\sin^2\\frac{3\\pi}{12} + \\sin^2\\frac{5\\pi}{12} + \\sin^2\\frac{7\\pi}{12} + \\sin^2\\frac{9\\pi}{12} + \\sin^2\\frac{11\\pi}{12}$',
      logic: 'এখানে $\\frac{\\pi}{2} = \\frac{6\\pi}{12}$ ও $\\pi = \\frac{12\\pi}{12}$। মাঝের $\\frac{3\\pi}{12}$ ও $\\frac{9\\pi}{12}$ প্রতিটি $\\frac{1}{2}$, বাকি ৪টি মিলে দুটি পূর্ণ জোড়া!',
      steps: [
        { note: 'প্রতিটি পদকে $\\frac{\\pi}{12}$ ও $\\frac{\\pi}{4}$-এর মাধ্যমে ভাঙি:', tex: '= \\sin^2\\frac{\\pi}{12} + \\sin^2\\frac{\\pi}{4} + \\sin^2\\left(\\frac{\\pi}{2}-\\frac{\\pi}{12}\\right) + \\sin^2\\left(\\frac{\\pi}{2}+\\frac{\\pi}{12}\\right) + \\sin^2\\left(\\pi-\\frac{\\pi}{4}\\right) + \\sin^2\\left(\\pi-\\frac{\\pi}{12}\\right)' },
        { note: '৩টি জোড়া যোগ করি:', tex: '= \\left(\\sin^2\\frac{\\pi}{12}+\\cos^2\\frac{\\pi}{12}\\right) + \\left(\\frac{1}{2}+\\frac{1}{2}\\right) + \\left(\\cos^2\\frac{\\pi}{12}+\\sin^2\\frac{\\pi}{12}\\right) = 1 + 1 + 1 = 3' },
      ],
      ans: '3',
    },
    {
      num: 26,
      q: 'দেখাও যে, $\\sin^2 15^\\circ + \\sin^2 20^\\circ + \\sin^2 25^\\circ + \\dots + \\sin^2 75^\\circ = \\frac{13}{2}$',
      logic: 'সাধারণ অন্তর $5^\\circ$, মোট পদ $N = 13$টি। ৬টি ৯০°-জোড়া ($=6$) + মাঝের একা $\\sin^2 45^\\circ = \\frac{1}{2}$!',
      steps: [
        { note: 'মোট পদসংখ্যা নির্ণয়:', tex: 'N = \\frac{75 - 15}{5} + 1 = 13\\text{টি পদ (প্রথম ৬টি, একা }45^\\circ\\text{, শেষ ৬টি)}' },
        { note: 'শেষ ৬টি কোণকে $(90^\\circ - \\theta)$ লিখি ($75^\\circ \\to \\cos^2 15^\\circ, \\dots, 50^\\circ \\to \\cos^2 40^\\circ$):', tex: '\\text{বামপক্ষ} = (\\sin^2 15^\\circ + \\cos^2 15^\\circ) + \\dots + (\\sin^2 40^\\circ + \\cos^2 40^\\circ) + \\sin^2 45^\\circ' },
        { note: '৬টি জোড়া ও মাঝের পদের যোগফল:', tex: '= 6 \\times 1 + \\left(\\frac{1}{\\sqrt{2}}\\right)^2 = 6 + \\frac{1}{2} = \\frac{13}{2} = \\text{ডানপক্ষ}' },
      ],
      ans: '\\frac{13}{2} \\;(\\text{দেখানো হলো})',
    },
    {
      num: 27,
      q: 'দেখাও যে, $\\cos^2 3^\\circ + \\cos^2 9^\\circ + \\cos^2 15^\\circ + \\dots + \\cos^2 177^\\circ = 15$',
      logic: 'মোট পদ $N = 30$টি ($90^\\circ$ নেই)। শেষ ১৫টির প্রতিটি কোণ প্রথম ১৫টির চেয়ে ঠিক $90^\\circ$ বড় $\\implies$ ১৫টি পূর্ণ $(\\cos^2\\alpha + \\sin^2\\alpha) = 15$!',
      steps: [
        { note: 'সাধারণ অন্তর $d = 6^\\circ$; মোট পদসংখ্যা:', tex: 'N = \\frac{177 - 3}{6} + 1 = 30\\text{টি পদ (প্রথম ১৫টি: }3^\\circ\\dots 87^\\circ\\text{, শেষ ১৫টি: }93^\\circ\\dots 177^\\circ\\text{)}' },
        { note: 'শেষ ১৫টির প্রতিটিকে $(90^\\circ + \\alpha)$ আকারে লিখি:', tex: '\\cos^2 93^\\circ = \\cos^2(90^\\circ + 3^\\circ) = \\sin^2 3^\\circ, \\;\\dots,\\; \\cos^2 177^\\circ = \\cos^2(90^\\circ + 87^\\circ) = \\sin^2 87^\\circ' },
        { note: '১৫টি জোড়া যোগ করে পাই:', tex: '\\text{বামপক্ষ} = (\\cos^2 3^\\circ + \\sin^2 3^\\circ) + \\dots + (\\cos^2 87^\\circ + \\sin^2 87^\\circ) = 15 \\times 1 = 15 = \\text{ডানপক্ষ}' },
      ],
      ans: '15 \\;(\\text{দেখানো হলো})',
    },
    {
      num: 28,
      q: 'দেখাও যে, $\\cos^2 10^\\circ + \\cos^2 20^\\circ + \\cos^2 30^\\circ + \\dots + \\cos^2 80^\\circ = 4$',
      logic: 'মোট ৮টি পদ ($45^\\circ$ নেই), তাই প্রথম ৪টি ও শেষ ৪টি মিলে সরাসরি ৪টি ৯০°-জোড়া $= 4$।',
      steps: [
        { note: 'শেষ ৪টিকে $(90^\\circ - \\theta)$ লিখি:', tex: '\\cos^2 80^\\circ = \\sin^2 10^\\circ,\\; \\cos^2 70^\\circ = \\sin^2 20^\\circ,\\; \\cos^2 60^\\circ = \\sin^2 30^\\circ,\\; \\cos^2 50^\\circ = \\sin^2 40^\\circ' },
        { note: '৪টি জোড়া যোগ করি:', tex: '\\text{বামপক্ষ} = (\\cos^2 10^\\circ+\\sin^2 10^\\circ)+(\\cos^2 20^\\circ+\\sin^2 20^\\circ)+(\\cos^2 30^\\circ+\\sin^2 30^\\circ)+(\\cos^2 40^\\circ+\\sin^2 40^\\circ) = 4' },
      ],
      ans: '4 \\;(\\text{দেখানো হলো})',
    },
  ],
};

export const PATTERN_4 = {
  id: 'pattern-4',
  title: 'প্যাটার্ন ৪: একটি অনুপাত + চতুর্ভাগ শর্ত (সমস্যা ২৯–৩৪)',
  signal: 'একটি অনুপাত এবং চতুর্ভাগ নির্ধারণের শর্ত দিয়ে বড় ভগ্নাংশের মান জানতে চায়।',
  formulas: [
    {
      tex: '(3, 4, 5), \\quad (5, 12, 13), \\quad (8, 15, 17), \\quad (7, 24, 25)',
      note: 'আগে রাশির (−θ) সরাও → শর্ত দুটির কমন চতুর্ভাগ লক করো → পাইথাগোরীয় ত্রয়ী ও ASTC চিহ্ন বসাও',
    },
  ],
  problems: [
    {
      num: 29,
      q: 'যদি $\\tan\\theta = \\frac{5}{12}$ এবং $\\sin\\theta$ ঋণাত্মক হয়, তবে $\\frac{\\sin\\theta + \\cos(-\\theta)}{\\sec(-\\theta) + \\tan\\theta}$-এর মান নির্ণয় করো।',
      logic: '$\\tan > 0$ (১ম বা ৩য় ঘর) এবং $\\sin < 0$ (৩য় বা ৪র্থ ঘর) $\\implies$ কমন ঘর **৩য় চতুর্ভাগ**! ত্রয়ী $(5, 12, 13)$।',
      steps: [
        { note: 'ধাপ ১ — ৩য় চতুর্ভাগ লক ও সমকোণী ত্রিভুজ ($\\text{অতিভুজ} = \\sqrt{5^2+12^2} = 13$):', tex: '\\sin\\theta = -\\frac{5}{13}, \\quad \\cos\\theta = -\\frac{12}{13}, \\quad \\sec\\theta = -\\frac{13}{12}, \\quad \\tan\\theta = +\\frac{5}{12}' },
        { note: 'ধাপ ২ — মাইনাস ঝেড়ে ($\\cos(-\\theta)=\\cos\\theta$, $\\sec(-\\theta)=\\sec\\theta$) মান বসাই:', tex: '\\frac{\\sin\\theta + \\cos\\theta}{\\sec\\theta + \\tan\\theta} = \\frac{-\\frac{5}{13} - \\frac{12}{13}}{-\\frac{13}{12} + \\frac{5}{12}} = \\frac{-\\frac{17}{13}}{-\\frac{8}{12}} = \\frac{17}{13} \\times \\frac{12}{8} = \\frac{51}{26}' },
      ],
      ans: '\\frac{51}{26}',
    },
    {
      num: 30,
      q: 'যদি $\\tan\\theta = \\frac{5}{12}$ এবং $\\cos\\theta$ ধনাত্মক হয়, তবে $\\frac{\\sin\\theta + \\cos(-\\theta)}{\\sec(-\\theta) + \\tan\\theta}$-এর মান নির্ণয় করো।',
      logic: '$\\tan > 0$ ও $\\cos > 0$ $\\implies$ কমন ঘর **১ম চতুর্ভাগ** (সব অনুপাতই ধনাত্মক)! ত্রয়ী $(5, 12, 13)$।',
      steps: [
        { note: 'ধাপ ১ — ১ম চতুর্ভাগে সব অনুপাত ধনাত্মক:', tex: '\\sin\\theta = \\frac{5}{13}, \\quad \\cos\\theta = \\frac{12}{13}, \\quad \\sec\\theta = \\frac{13}{12}, \\quad \\tan\\theta = \\frac{5}{12}' },
        { note: 'ধাপ ২ — রাশিতে মান বসাই:', tex: '\\frac{\\sin\\theta + \\cos\\theta}{\\sec\\theta + \\tan\\theta} = \\frac{\\frac{5}{13} + \\frac{12}{13}}{\\frac{13}{12} + \\frac{5}{12}} = \\frac{\\frac{17}{13}}{\\frac{18}{12}} = \\frac{17}{13} \\times \\frac{2}{3} = \\frac{34}{39}' },
      ],
      ans: '\\frac{34}{39}',
    },
    {
      num: 31,
      q: 'যদি $\\sin\\theta = \\frac{5}{13}$ এবং $\\frac{\\pi}{2} < \\theta < \\pi$ হয়, তবে $\\frac{\\tan\\theta + \\sec(-\\theta)}{\\cot\\theta + \\csc(-\\theta)}$-এর মান নির্ণয় করো।',
      logic: '$\\frac{\\pi}{2} < \\theta < \\pi$ মানে সরাসরি **২য় চতুর্ভাগ** (শুধু $\\sin, \\csc$ ধনাত্মক)। সতর্কতা: $\\csc(-\\theta) = -\\csc\\theta$!',
      steps: [
        { note: 'ধাপ ১ — ত্রয়ী $(5, 12, 13)$ থেকে ২য় চতুর্ভাগের মান:', tex: '\\tan\\theta = -\\frac{5}{12}, \\quad \\sec\\theta = -\\frac{13}{12}, \\quad \\cot\\theta = -\\frac{12}{5}, \\quad \\csc\\theta = +\\frac{13}{5}' },
        { note: 'ধাপ ২ — মাইনাস সরিয়ে ($\\sec(-\\theta)=\\sec\\theta$, $\\csc(-\\theta)=-\\csc\\theta$) মান বসাই:', tex: '\\frac{\\tan\\theta + \\sec\\theta}{\\cot\\theta - \\csc\\theta} = \\frac{-\\frac{5}{12} - \\frac{13}{12}}{-\\frac{12}{5} - \\frac{13}{5}} = \\frac{-\\frac{18}{12}}{-\\frac{25}{5}} = \\frac{-\\frac{3}{2}}{-5} = \\frac{3}{10}' },
      ],
      ans: '\\frac{3}{10}',
    },
    {
      num: 32,
      q: '$\\tan\\theta = \\frac{5}{12}$ এবং $\\pi < \\theta < \\frac{3\\pi}{2}$ হলে $\\sin(-\\theta) + \\cos\\theta$-এর মান নির্ণয় করো।',
      logic: '$\\pi < \\theta < \\frac{3\\pi}{2}$ মানে **৩য় চতুর্ভাগ** ($\\sin, \\cos$ উভয়েই ঋণাত্মক)। ত্রয়ী $(5, 12, 13)$।',
      steps: [
        { note: '৩য় চতুর্ভাগে $\\sin\\theta$ ও $\\cos\\theta$-এর মান:', tex: '\\sin\\theta = -\\frac{5}{13}, \\qquad \\cos\\theta = -\\frac{12}{13}' },
        { note: '$\\sin(-\\theta) = -\\sin\\theta$ বসিয়ে হিসাব করি:', tex: '\\sin(-\\theta) + \\cos\\theta = -\\sin\\theta + \\cos\\theta = -\\left(-\\frac{5}{13}\\right) + \\left(-\\frac{12}{13}\\right) = \\frac{5 - 12}{13} = -\\frac{7}{13}' },
      ],
      ans: '-\\frac{7}{13}',
    },
    {
      num: 33,
      q: '$\\sin\\theta = \\frac{3}{5}$ এবং $\\frac{\\pi}{2} < \\theta < \\pi$ হলে $\\frac{\\cot\\theta + \\cos(-\\theta)}{\\csc(-\\theta) + \\tan\\theta}$-এর মান নির্ণয় করো।',
      logic: '**২য় চতুর্ভাগ** ও ত্রয়ী $(3, 4, 5)$। আগে রাশি থেকে $(-\\theta)$ ঝেড়ে তারপর ভগ্নাংশ ল.সা.গু করো।',
      steps: [
        { note: '২য় চতুর্ভাগে $(3, 4, 5)$ ত্রিভুজ থেকে অনুপাতসমূহ:', tex: '\\cos\\theta = -\\frac{4}{5}, \\quad \\tan\\theta = -\\frac{3}{4}, \\quad \\cot\\theta = -\\frac{4}{3}, \\quad \\csc\\theta = +\\frac{5}{3}' },
        { note: 'মাইনাস সরিয়ে লব ও হর আলাদাভাবে বের করি:', tex: '\\text{লব} = \\cot\\theta + \\cos\\theta = -\\frac{4}{3} - \\frac{4}{5} = -\\frac{32}{15}, \\qquad \\text{হর} = -\\csc\\theta + \\tan\\theta = -\\frac{5}{3} - \\frac{3}{4} = -\\frac{29}{12}' },
        { note: 'লবকে হর দিয়ে ভাগ করি:', tex: '\\frac{-\\frac{32}{15}}{-\\frac{29}{12}} = \\frac{32}{15} \\times \\frac{12}{29} = \\frac{32 \\times 4}{5 \\times 29} = \\frac{128}{145}' },
      ],
      ans: '\\frac{128}{145}',
    },
    {
      num: 34,
      q: '$\\tan\\theta = \\frac{24}{7}$ হলে $\\frac{3\\sin(-\\theta) - \\cos\\theta + \\frac{1}{2\\sec(-\\theta)}}{4\\csc\\theta + \\cot(-\\theta)}$-এর মান নির্ণয় করো।',
      logic: 'সতর্কতা! চতুর্ভাগ উল্লেখ নেই—তাই $\\tan > 0$ এর দুটি ঘর (**১ম ও ৩য়**) নিয়েই দুটি কেস দেখাতে হবে। ত্রয়ী $(7, 24, 25)$।',
      steps: [
        { note: 'আগে মাইনাস সরিয়ে এবং $\\frac{1}{\\sec\\theta} = \\cos\\theta$ বসিয়ে রাশি সরল করি:', tex: '\\frac{-3\\sin\\theta - \\cos\\theta + \\frac{1}{2}\\cos\\theta}{4\\csc\\theta - \\cot\\theta} = \\frac{-3\\sin\\theta - \\frac{1}{2}\\cos\\theta}{4\\csc\\theta - \\cot\\theta}' },
        { note: 'কেস ১ (১ম চতুর্ভাগ — সব $+$): $\\sin\\theta = \\frac{24}{25}, \\cos\\theta = \\frac{7}{25}, \\csc\\theta = \\frac{25}{24}, \\cot\\theta = \\frac{7}{24}$:', tex: '\\frac{-\\frac{72}{25} - \\frac{7}{50}}{\\frac{100}{24} - \\frac{7}{24}} = \\frac{-\\frac{151}{50}}{\\frac{93}{24}} = -\\frac{151}{50} \\times \\frac{8}{31} = -\\frac{604}{775}' },
        { note: 'কেস ২ (৩য় চতুর্ভাগ — শুধু $\\tan, \\cot$ ধনাত্মক):', tex: '\\frac{+\\frac{151}{50}}{-\\frac{100}{24} - \\frac{7}{24}} = \\frac{\\frac{151}{50}}{-\\frac{107}{24}} = -\\frac{151 \\times 12}{25 \\times 107} = -\\frac{1812}{2675}' },
      ],
      ans: '-\\frac{604}{775} \\;(\\text{১ম ঘর}) \\;\\text{অথবা}\\; -\\frac{1812}{2675} \\;(\\text{৩য় ঘর})',
    },
  ],
};

export const PATTERN_5 = {
  id: 'pattern-5',
  title: 'প্যাটার্ন ৫: পর্যায়বৃত্ত ধারা, বৃত্তস্থ চতুর্ভুজ ও ৯০° কোণ-অন্তর (সমস্যা ৩৫–৩৯)',
  signal: '(n+1) পদ পর্যন্ত ধারা, বৃত্তস্থ চতুর্ভুজের কোণ অথবা (θ ± 45°) আকারের দুটি সমীকরণ।',
  formulas: [
    {
      tex: '\\sin(k\\pi+\\theta) = (-1)^k\\sin\\theta, \\qquad \\tan(k\\pi+\\theta) = \\tan\\theta',
      note: 'π অন্তরে sin চিহ্ন বদলায় কিন্তু tan সর্বদা অপরিবর্তিত থাকে',
    },
    {
      tex: 'A + C = \\pi,\\; B + D = \\pi \\implies C = \\pi - A,\\; D = \\pi - B',
      note: 'বৃত্তস্থ চতুর্ভুজের বিপরীত কোণদ্বয়ের সমষ্টি ১৮০° (π)',
    },
  ],
  problems: [
    {
      num: 35,
      q: 'যদি $x = r\\sin(\\theta + 45^\\circ)$ এবং $y = r\\sin(\\theta - 45^\\circ)$ হয়, তবে প্রমাণ করো যে, $x^2 + y^2 = r^2$।',
      logic: 'কোণ দুটির বিয়োগফল $(\\theta+45^\\circ) - (\\theta-45^\\circ) = 90^\\circ$! তাই $y$-কে $-r\\cos(\\theta+45^\\circ)$ বানালেই এক লাইনে প্রমাণ!',
      steps: [
        { note: '$(\\theta - 45^\\circ)$-কে $(\\theta + 45^\\circ)$-এর মাধ্যমে লিখি:', tex: '\\theta - 45^\\circ = (\\theta + 45^\\circ) - 90^\\circ = -\\left\\{90^\\circ - (\\theta + 45^\\circ)\\right\\}' },
        { note: '$y$-এর রাশিতে বসিয়ে সরল করি:', tex: 'y = r\\sin\\left[-\\left\\{90^\\circ - (\\theta + 45^\\circ)\\right\\}\\right] = -r\\sin\\left\\{90^\\circ - (\\theta + 45^\\circ)\\right\\} = -r\\cos(\\theta + 45^\\circ)' },
        { note: 'এবার বর্গ করে যোগ করি:', tex: 'x^2 + y^2 = r^2\\sin^2(\\theta+45^\\circ) + r^2\\cos^2(\\theta+45^\\circ) = r^2(1) = r^2' },
      ],
      ans: 'x^2 + y^2 = r^2 \\;(\\text{প্রমাণিত})',
    },
    {
      num: 36,
      q: 'যোগফল নির্ণয় করো: $\\sin\\theta + \\sin(\\pi+\\theta) + \\sin(2\\pi+\\theta) + \\dots$ $(n+1)$ পদ পর্যন্ত।',
      logic: 'প্রতিটি পদে চিহ্ন পাল্টে $+\\sin\\theta - \\sin\\theta + \\sin\\theta - \\dots$ হয়। তাই মোট পদসংখ্যা $(n+1)$ জোড় না বিজোড় তা দেখলেই উত্তর!',
      steps: [
        { note: 'প্রতিটি পদ ভেঙে লিখি ($\\sin(\\pi+\\theta)=-\\sin\\theta$, $\\sin(2\\pi+\\theta)=+\\sin\\theta$):', tex: 'S = \\sin\\theta - \\sin\\theta + \\sin\\theta - \\sin\\theta + \\dots \\quad [(n+1)\\text{ পদ পর্যন্ত}]' },
        { note: 'কেস ১ — যখন $n$ বিজোড়, তখন মোট পদ $(n+1)$ জোড় হওয়ায় সব জোড়ায় জোড়ায় কেটে যায়:', tex: 'S = (\\sin\\theta - \\sin\\theta) + (\\sin\\theta - \\sin\\theta) + \\dots = 0' },
        { note: 'কেস ২ — যখন $n$ জোড়, তখন মোট পদ $(n+1)$ বিজোড় হওয়ায় শেষ পদটি বেঁচে থাকে:', tex: 'S = 0 + 0 + \\dots + \\sin\\theta = \\sin\\theta' },
      ],
      ans: '0 \\;(\\text{যখন } n \\text{ বিজোড়}), \\quad \\sin\\theta \\;(\\text{যখন } n \\text{ জোড়})',
    },
    {
      num: 37,
      q: 'যোগফল নির্ণয় করো: $\\tan\\theta + \\tan(\\pi+\\theta) + \\tan(2\\pi+\\theta) + \\dots + \\tan(n\\pi+\\theta)$',
      logic: '$\\tan(k\\pi + \\theta) = +\\tan\\theta$ সবসময়ই ধনাত্মক! আর $k = 0$ থেকে $n$ পর্যন্ত মোট পদ আছে $(n+1)$টি।',
      steps: [
        { note: 'প্রতিটি পদই $\\tan\\theta$-এর সমান (কারণ $k\\pi+\\theta$ ১ম বা ৩য় চতুর্ভাগে):', tex: 'S = \\underbrace{\\tan\\theta + \\tan\\theta + \\tan\\theta + \\dots + \\tan\\theta}_{(n+1)\\text{ বার}}' },
        { note: '$(n+1)$ বার যোগ করে পাই:', tex: 'S = (n + 1)\\tan\\theta' },
      ],
      ans: '(n + 1)\\tan\\theta',
    },
    {
      num: 38,
      q: 'যদি $ABCD$ বৃত্তস্থ চতুর্ভুজের কোণসমূহ যথাক্রমে $A, B, C, D$ হয়, তবে দেখাও যে, $\\cos A + \\cos B + \\cos C + \\cos D = 0$',
      logic: 'বৃত্তস্থ চতুর্ভুজে $C = \\pi - A$ এবং $D = \\pi - B$ বসালেই ২য় চতুর্ভাগে $\\cos$ ঋণাত্মক হয়ে সব কেটে ০!',
      steps: [
        { note: 'বৃত্তস্থ চতুর্ভুজের বিপরীত কোণের সমষ্টি $\\pi$:', tex: 'A + C = \\pi \\implies C = \\pi - A, \\qquad B + D = \\pi \\implies D = \\pi - B' },
        { note: 'বামপক্ষে $C$ ও $D$-এর মান বসাই:', tex: '\\text{বামপক্ষ} = \\cos A + \\cos B + \\cos(\\pi - A) + \\cos(\\pi - B) = \\cos A + \\cos B - \\cos A - \\cos B = 0' },
      ],
      ans: '0 \\;(\\text{দেখানো হলো})',
    },
    {
      num: 39,
      q: 'যদি $ABCD$ বৃত্তস্থ চতুর্ভুজের কোণসমূহ যথাক্রমে $A, B, C, D$ হয়, তবে দেখাও যে, $\\tan A + \\tan B + \\tan C + \\tan D = 0$',
      logic: 'সমস্যা ৩৮-এর মতোই $C = \\pi - A$ ও $D = \\pi - B$ বসাও; ২য় চতুর্ভাগে $\\tan$ ঋণাত্মক হওয়ায় সব কেটে ০!',
      steps: [
        { note: 'বিপরীত কোণের সম্পর্ক:', tex: 'C = \\pi - A, \\qquad D = \\pi - B' },
        { note: 'বামপক্ষে বসিয়ে সরল করি:', tex: '\\text{বামপক্ষ} = \\tan A + \\tan B + \\tan(\\pi - A) + \\tan(\\pi - B) = \\tan A + \\tan B - \\tan A - \\tan B = 0' },
      ],
      ans: '0 \\;(\\text{দেখানো হলো})',
    },
  ],
};
