export const PATTERN_0 = {
  id: 'pattern-0',
  title: 'প্যাটার্ন ০: সরাসরি ৩-ধাপের কোণ-রূপান্তর ইঞ্জিন (সমস্যা ১–৯)',
  signal: 'বড় ডিগ্রি/রেডিয়ান কোণ, ঋণাত্মক কোণ অথবা একাধিক কোণের সরাসরি মান নির্ণয়।',
  formulas: [
    {
      tex: '\\cos(-\\theta) = \\cos\\theta,\\; \\sec(-\\theta) = \\sec\\theta \\quad (\\text{বাকি ৪টিতে মাইনাস বাইরে আসে})',
      note: 'ধাপ ১: ভেতরে ঋণাত্মক কোণ থাকলে আগে মাইনাস সরাও',
    },
    {
      tex: 'n \\times 90^\\circ \\pm \\theta \\;\\text{বা}\\; n\\cdot\\frac{\\pi}{2} \\pm \\theta',
      note: 'ধাপ ২ ও ৩: 360° বাদ দিয়ে চতুর্ভাগ দেখে আসল অনুপাতের চিহ্ন বসাও; n বিজোড় হলে কো-ফাংশনে বদলাও',
    },
  ],
  problems: [
    {
      num: 1,
      q: 'মান নির্ণয় করো: $\\sec 3630^\\circ$',
      logic: '$3630^\\circ$-কে $360^\\circ$ দিয়ে ভাগ করে পূর্ণ ঘূর্ণন বাদ দিলেই সূক্ষ্মকোণ পাওয়া যাবে।',
      steps: [
        { note: '৩৬৩০°-কে ৩৬০° দিয়ে ভাগ করি ($10 \\times 360^\\circ = 3600^\\circ$, ভাগশেষ $30^\\circ$):', tex: '\\sec 3630^\\circ = \\sec(10 \\times 360^\\circ + 30^\\circ)' },
        { note: '৩৬০°-এর পূর্ণ গুণিতক বাদ দিয়ে ১ম চতুর্ভাগে:', tex: '= \\sec 30^\\circ = \\frac{1}{\\cos 30^\\circ} = \\frac{2}{\\sqrt{3}}' },
      ],
      ans: '\\frac{2}{\\sqrt{3}}',
    },
    {
      num: 2,
      q: 'মান নির্ণয় করো: $\\cot(-1575^\\circ)$',
      logic: 'আগে মাইনাস বাইরে আনো (কারণ $\\cot$ মাইনাস হজম করতে পারে না), তারপর $360^\\circ$ ছাটাই করে $90^\\circ$-এর গুণিতকে ভাঙো।',
      steps: [
        { note: 'ধাপ ১ — মাইনাস বাইরে আনি:', tex: '\\cot(-1575^\\circ) = -\\cot(1575^\\circ)' },
        { note: 'ধাপ ২ — $4 \\times 360^\\circ = 1440^\\circ$ বাদ দিই (ভাগশেষ $135^\\circ$):', tex: '= -\\cot(4 \\times 360^\\circ + 135^\\circ) = -\\cot 135^\\circ' },
        { note: 'ধাপ ৩ — $135^\\circ = 1 \\times 90^\\circ + 45^\\circ$ (২য় চতুর্ভাগে $\\cot$ ঋণাত্মক এবং $n=1$ বিজোড়):', tex: '= -\\cot(1 \\times 90^\\circ + 45^\\circ) = -(-\\tan 45^\\circ) = +\\tan 45^\\circ = 1' },
      ],
      ans: '1',
    },
    {
      num: 3,
      q: 'মান নির্ণয় করো: $\\cos\\left(\\frac{5\\pi}{2} - \\frac{19\\pi}{3}\\right)$',
      logic: 'বন্ধনীর ভেতরে আগে ল.সা.গু করে একটি ভগ্নাংশে আনো, তারপর $\\cos$ মাইনাস হজম করে পূর্ণ $2\\pi$-এর কাছাকাছি ভাঙবে।',
      steps: [
        { note: 'বন্ধনীর ভেতরে বিয়োগ ($2$ ও $3$-এর ল.সা.গু $6$):', tex: '\\frac{5\\pi}{2} - \\frac{19\\pi}{3} = \\frac{15\\pi - 38\\pi}{6} = -\\frac{23\\pi}{6}' },
        { note: '$\\cos(-\\theta) = +\\cos\\theta$ (মাইনাস হজম করে):', tex: '\\cos\\left(-\\frac{23\\pi}{6}\\right) = \\cos\\left(\\frac{23\\pi}{6}\\right)' },
        { note: '$23$-এর নিকটতম $6$-এর গুণিতক $24$ ধরে ভাঙি ($4\\pi - \\frac{\\pi}{6}$ হলো ৪র্থ চতুর্ভাগে, সেখানে $\\cos$ ধনাত্মক):', tex: '= \\cos\\left(\\frac{24\\pi - \\pi}{6}\\right) = \\cos\\left(4\\pi - \\frac{\\pi}{6}\\right) = \\cos\\frac{\\pi}{6} = \\frac{\\sqrt{3}}{2}' },
      ],
      ans: '\\frac{\\sqrt{3}}{2}',
    },
    {
      num: 4,
      q: 'মান নির্ণয় করো: $\\sin 780^\\circ \\cos 390^\\circ + \\sin(-330^\\circ)\\cos(-300^\\circ)$',
      logic: 'চারটি অনুপাতকে আলাদাভাবে $360^\\circ$-এর গুণিতকে সরল করে মূল রাশিতে বসাও।',
      steps: [
        { note: 'প্রথম দুটি পদ সরল করি:', tex: '\\sin 780^\\circ = \\sin(2\\times 360^\\circ + 60^\\circ) = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}, \\quad \\cos 390^\\circ = \\cos(360^\\circ + 30^\\circ) = \\frac{\\sqrt{3}}{2}' },
        { note: 'ঋণাত্মক কোণের দুটি পদ সরল করি ($360^\\circ - \\theta$ ৪র্থ চতুর্ভাগে):', tex: '\\sin(-330^\\circ) = -\\sin(360^\\circ - 30^\\circ) = -(-\\sin 30^\\circ) = \\frac{1}{2}, \\quad \\cos(-300^\\circ) = \\cos(360^\\circ - 60^\\circ) = \\frac{1}{2}' },
        { note: 'সব মান মূল রাশিতে বসাই:', tex: '\\text{মান} = \\frac{\\sqrt{3}}{2}\\cdot\\frac{\\sqrt{3}}{2} + \\frac{1}{2}\\cdot\\frac{1}{2} = \\frac{3}{4} + \\frac{1}{4} = 1' },
      ],
      ans: '1',
    },
    {
      num: 5,
      q: 'মান নির্ণয় করো: $\\tan\\frac{17\\pi}{4}\\cos\\left(-\\frac{11\\pi}{4}\\right) + \\sec\\left(-\\frac{34\\pi}{3}\\right)\\csc\\left(\\frac{25\\pi}{6}\\right)$',
      logic: 'প্রতিটি রেডিয়ান কোণের লবকে হরের নিকটতম গুণিতকের যোগ বা বিয়োগ আকারে ভেঙে চতুর্ভাগ অনুযায়ী মান বের করো।',
      steps: [
        { note: 'প্রথম পদ দুটি সরল করি ($3\\pi - \\frac{\\pi}{4}$ হলো ২য় চতুর্ভাগে):', tex: '\\tan\\frac{17\\pi}{4} = \\tan\\left(4\\pi + \\frac{\\pi}{4}\\right) = 1, \\qquad \\cos\\left(-\\frac{11\\pi}{4}\\right) = \\cos\\left(3\\pi - \\frac{\\pi}{4}\\right) = -\\frac{1}{\\sqrt{2}}' },
        { note: 'শেষ পদ দুটি সরল করি ($11\\pi + \\frac{\\pi}{3}$ হলো ৩য় চতুর্ভাগে, সেখানে $\\sec$ ঋণাত্মক):', tex: '\\sec\\left(-\\frac{34\\pi}{3}\\right) = \\sec\\left(11\\pi + \\frac{\\pi}{3}\\right) = -\\sec\\frac{\\pi}{3} = -2, \\qquad \\csc\\frac{25\\pi}{6} = \\csc\\left(4\\pi + \\frac{\\pi}{6}\\right) = 2' },
        { note: 'মূল রাশিতে মান বসাই:', tex: '\\text{মান} = 1\\cdot\\left(-\\frac{1}{\\sqrt{2}}\\right) + (-2)(2) = -\\frac{1}{\\sqrt{2}} - 4 = -\\left(4 + \\frac{1}{\\sqrt{2}}\\right)' },
      ],
      ans: '-\\left(4 + \\frac{1}{\\sqrt{2}}\\right)',
    },
    {
      num: 6,
      q: 'যদি $\\alpha = \\frac{11\\pi}{4}$ হয়, তবে $\\sin^2\\alpha - \\cos^2\\alpha - 2\\tan\\alpha - \\sec^2\\alpha$-এর মান নির্ণয় করো।',
      logic: 'আগে $\\alpha = \\frac{11\\pi}{4}$-এর চতুর্ভাগ বের করে চারটি অনুপাতের সঠিক চিহ্নসহ মান বসাও।',
      steps: [
        { note: '$\\alpha$-এর অবস্থান নির্ণয় ($3\\pi - \\frac{\\pi}{4}$ হলো ২য় চতুর্ভাগে, সেখানে শুধু $\\sin, \\csc$ ধনাত্মক):', tex: '\\alpha = \\frac{11\\pi}{4} = \\frac{12\\pi - \\pi}{4} = 3\\pi - \\frac{\\pi}{4}' },
        { note: 'চারটি অনুপাতের মান:', tex: '\\sin\\alpha = \\frac{1}{\\sqrt{2}}, \\quad \\cos\\alpha = -\\frac{1}{\\sqrt{2}}, \\quad \\tan\\alpha = -1, \\quad \\sec\\alpha = -\\sqrt{2}' },
        { note: 'প্রদত্ত রাশিতে মান বসিয়ে হিসাব করি:', tex: '\\left(\\frac{1}{\\sqrt{2}}\\right)^2 - \\left(-\\frac{1}{\\sqrt{2}}\\right)^2 - 2(-1) - (-\\sqrt{2})^2 = \\frac{1}{2} - \\frac{1}{2} + 2 - 2 = 0' },
      ],
      ans: '0',
    },
    {
      num: 7,
      q: 'মান নির্ণয় করো: $\\csc 1230^\\circ$',
      logic: '$3 \\times 360^\\circ = 1080^\\circ$ বাদ দিয়ে অবশিষ্ট $150^\\circ$-কে $(180^\\circ - 30^\\circ)$ আকারে ভাঙো।',
      steps: [
        { note: 'পূর্ণ ঘূর্ণন বাদ দিই:', tex: '\\csc 1230^\\circ = \\csc(3 \\times 360^\\circ + 150^\\circ) = \\csc 150^\\circ' },
        { note: '২য় চতুর্ভাগে $\\csc$ ধনাত্মক এবং $180^\\circ = 2 \\times 90^\\circ$ (জোড়):', tex: '= \\csc(180^\\circ - 30^\\circ) = +\\csc 30^\\circ = 2' },
      ],
      ans: '2',
    },
    {
      num: 8,
      q: 'মান নির্ণয় করো: $\\sin 1890^\\circ \\cot 1320^\\circ + \\csc(-1305^\\circ)\\sec(-2580^\\circ)$',
      logic: 'প্রতিটি কোণ থেকে $360^\\circ$-এর পূর্ণ গুণিতক বাদ দিয়ে সূক্ষ্মকোণে নিয়ে এসো।',
      steps: [
        { note: 'প্রথম দুটি অনুপাত ($5\\times 360^\\circ = 1800^\\circ$, $3\\times 360^\\circ = 1080^\\circ$):', tex: '\\sin 1890^\\circ = \\sin 90^\\circ = 1, \\qquad \\cot 1320^\\circ = \\cot(180^\\circ + 60^\\circ) = \\cot 60^\\circ = \\frac{1}{\\sqrt{3}}' },
        { note: 'শেষ দুটি অনুপাত ($7\\times 360^\\circ = 2520^\\circ$):', tex: '\\csc(-1305^\\circ) = -\\csc(180^\\circ + 45^\\circ) = +\\sqrt{2}, \\qquad \\sec(-2580^\\circ) = \\sec 60^\\circ = 2' },
        { note: 'মান বসিয়ে যোগ করি:', tex: '(1)\\left(\\frac{1}{\\sqrt{3}}\\right) + (\\sqrt{2})(2) = \\frac{1}{\\sqrt{3}} + 2\\sqrt{2}' },
      ],
      ans: '\\frac{1}{\\sqrt{3}} + 2\\sqrt{2}',
    },
    {
      num: 9,
      q: 'মান নির্ণয় করো: $\\sec\\left(\\frac{\\pi}{2}-\\theta\\right)\\sec\\left(\\frac{\\pi}{2}+\\theta\\right) + \\tan\\left(\\frac{\\pi}{2}+\\theta\\right)\\tan\\left(\\frac{3\\pi}{2}+\\theta\\right)$',
      logic: 'সবগুলোই $\\frac{\\pi}{2}$-এর বিজোড় গুণিতক, তাই প্রতিটিই কো-ফাংশনে বদলে $\\csc^2\\theta - \\cot^2\\theta = 1$ সূত্র দেবে।',
      steps: [
        { note: 'চারটি সংযুক্ত কোণের রূপান্তর:', tex: '\\sec\\left(\\frac{\\pi}{2}-\\theta\\right) = \\csc\\theta, \\quad \\sec\\left(\\frac{\\pi}{2}+\\theta\\right) = -\\csc\\theta' },
        { note: '২য় ও ৪র্থ উভয় চতুর্ভাগেই $\\tan$ ঋণাত্মক:', tex: '\\tan\\left(\\frac{\\pi}{2}+\\theta\\right) = -\\cot\\theta, \\quad \\tan\\left(\\frac{3\\pi}{2}+\\theta\\right) = -\\cot\\theta' },
        { note: 'মান বসিয়ে অভেদ প্রয়োগ করি:', tex: '(\\csc\\theta)(-\\csc\\theta) + (-\\cot\\theta)(-\\cot\\theta) = -\\csc^2\\theta + \\cot^2\\theta = -(\\csc^2\\theta - \\cot^2\\theta) = -1' },
      ],
      ans: '-1',
    },
  ],
};

export const PATTERN_1 = {
  id: 'pattern-1',
  title: 'প্যাটার্ন ১: nπ বা nπ/2 ও (−1)ⁿ মিশ্রিত রাশি (সমস্যা ১০–১২)',
  signal: 'কোণের ভেতর পূর্ণসংখ্যা n এবং তার সাথে ± বা (−1)ⁿ থাকবে।',
  formulas: [
    {
      tex: '\\text{কেস ১: } n = 2m \\;(\\text{জোড়}) \\quad \\text{এবং} \\quad \\text{কেস ২: } n = 2m + 1 \\;(\\text{বিজোড়})',
      note: 'দুটি কেসেই একই ধ্রুবক উত্তর আসবে; নৈর্ব্যক্তিকে সরাসরি n = 0 বসালেই উত্তর',
    },
  ],
  problems: [
    {
      num: 10,
      q: '$\\cos\\left(2n\\pi \\pm \\frac{\\pi}{4}\\right)$-এর মান নির্ণয় করো, যেখানে $n$ পূর্ণসংখ্যা।',
      logic: '$n$ জোড় ($2m$) এবং বিজোড় ($2m+1$) উভয় ক্ষেত্রেই $2n\\pi$ হলো $2\\pi$-এর পূর্ণ গুণিতক, তাই কোণটি ১ম বা ৪র্থ চতুর্ভাগে থাকে।',
      steps: [
        { note: 'কেস ১ — যখন $n = 2m$ (জোড়, $m \\in \\mathbb{Z}$):', tex: '\\cos\\left(4m\\pi \\pm \\frac{\\pi}{4}\\right) = \\cos\\left(\\pm\\frac{\\pi}{4}\\right) = \\cos\\frac{\\pi}{4} = \\frac{1}{\\sqrt{2}}' },
        { note: 'কেস ২ — যখন $n = 2m + 1$ (বিজোড়, $m \\in \\mathbb{Z}$):', tex: '\\cos\\left\\{(4m+2)\\pi \\pm \\frac{\\pi}{4}\\right\\} = \\cos\\frac{\\pi}{4} = \\frac{1}{\\sqrt{2}}' },
      ],
      ans: '\\frac{1}{\\sqrt{2}}',
    },
    {
      num: 11,
      q: 'মান নির্ণয় করো: $\\sin\\left\\{n\\pi + (-1)^n \\frac{\\pi}{6}\\right\\}$, যেখানে $n$ পূর্ণসংখ্যা।',
      logic: 'জোড় $n$-এ কোণটি ১ম ঘরে ($2m\\pi + \\frac{\\pi}{6}$) আর বিজোড় $n$-এ ২য় ঘরে ($\\pi - \\frac{\\pi}{6}$)—উভয় ঘরেই $\\sin$ ধনাত্মক!',
      steps: [
        { note: 'কেস ১ — যখন $n = 2m$ (জোড়), তখন $(-1)^{2m} = +1$:', tex: '\\sin\\left(2m\\pi + \\frac{\\pi}{6}\\right) = +\\sin\\frac{\\pi}{6} = \\frac{1}{2}' },
        { note: 'কেস ২ — যখন $n = 2m + 1$ (বিজোড়), তখন $(-1)^{2m+1} = -1$:', tex: '\\sin\\left\\{(2m+1)\\pi - \\frac{\\pi}{6}\\right\\} = \\sin\\left(2m\\pi + \\pi - \\frac{\\pi}{6}\\right) = \\sin\\left(\\pi - \\frac{\\pi}{6}\\right) = \\frac{1}{2}' },
      ],
      ans: '\\frac{1}{2}',
    },
    {
      num: 12,
      q: 'মান নির্ণয় করো: $\\tan\\left\\{\\frac{n\\pi}{2} + (-1)^n \\frac{\\pi}{4}\\right\\}$, যেখানে $n$ শূন্য বা ধনাত্মক পূর্ণসংখ্যা।',
      logic: 'বিজোড় কেসে $\\frac{(2m+1)\\pi}{2} - \\frac{\\pi}{4} = m\\pi + \\frac{\\pi}{2} - \\frac{\\pi}{4} = m\\pi + \\frac{\\pi}{4}$ হয়ে জোড় কেসের হুবহু সমান হয়ে যায়!',
      steps: [
        { note: 'কেস ১ — যখন $n = 2m$ (জোড়, $m = 0,1,2,\\dots$):', tex: '\\tan\\left(\\frac{2m\\pi}{2} + \\frac{\\pi}{4}\\right) = \\tan\\left(m\\pi + \\frac{\\pi}{4}\\right) = \\tan\\frac{\\pi}{4} = 1' },
        { note: 'কেস ২ — যখন $n = 2m + 1$ (বিজোড়):', tex: '\\tan\\left\\{\\frac{(2m+1)\\pi}{2} - \\frac{\\pi}{4}\\right\\} = \\tan\\left(m\\pi + \\frac{\\pi}{2} - \\frac{\\pi}{4}\\right) = \\tan\\left(m\\pi + \\frac{\\pi}{4}\\right) = 1' },
      ],
      ans: '1',
    },
  ],
};

export const PATTERN_2 = {
  id: 'pattern-2',
  title: 'প্যাটার্ন ২: tan/cot (ও cos) গুণফল ও যোগফল সিরিজ (সমস্যা ১৩–১৮)',
  signal: 'ক্রমবর্ধমান কোণের অনেকগুলো tan, cot বা cos গুণ অথবা যোগ আকারে থাকে।',
  formulas: [
    {
      tex: 'A + B = 90^\\circ \\implies \\tan A \\cdot \\tan B = 1 \\quad \\text{এবং} \\quad \\cot A \\cdot \\cot B = 1',
      note: 'গুণফল সিরিজে ৯০° জোড়া খুঁজো এবং ২য় চতুর্ভাগে কয়টি মাইনাস আছে তা গুনে নাও',
    },
    {
      tex: 'A + B = 180^\\circ \\implies \\tan A + \\tan B = 0 \\quad \\text{এবং} \\quad \\cos A + \\cos B = 0',
      note: 'যোগফল সিরিজে ১৮০° জোড়া খুঁজো—প্রতি জোড়া কেটে ০ হয়ে যাবে',
    },
  ],
  problems: [
    {
      num: 13,
      q: 'মান নির্ণয় করো: $\\tan\\frac{\\pi}{12}\\tan\\frac{5\\pi}{12}\\tan\\frac{7\\pi}{12}\\tan\\frac{11\\pi}{12}$',
      logic: 'বেস কোণ $\\frac{\\pi}{12}$ ধরে বাকি তিনটি কোণকে $\\frac{\\pi}{2}$ ও $\\pi$-এর মাধ্যমে সাজাও।',
      steps: [
        { note: 'চারটি কোণকে $\\frac{\\pi}{12}$-এর সংযুক্ত কোণে প্রকাশ করি:', tex: '\\tan\\frac{\\pi}{12}\\cdot\\tan\\left(\\frac{\\pi}{2}-\\frac{\\pi}{12}\\right)\\cdot\\tan\\left(\\frac{\\pi}{2}+\\frac{\\pi}{12}\\right)\\cdot\\tan\\left(\\pi-\\frac{\\pi}{12}\\right)' },
        { note: 'শেষের দুটি ২য় চতুর্ভাগে ঋণাত্মক ($- \\times - = +$):', tex: '= \\tan\\frac{\\pi}{12}\\cdot\\cot\\frac{\\pi}{12}\\cdot\\left(-\\cot\\frac{\\pi}{12}\\right)\\cdot\\left(-\\tan\\frac{\\pi}{12}\\right)' },
        { note: 'জোড়া বেঁধে গুণফল নির্ণয়:', tex: '= \\left(\\tan\\frac{\\pi}{12}\\cot\\frac{\\pi}{12}\\right)\\left(\\cot\\frac{\\pi}{12}\\tan\\frac{\\pi}{12}\\right) = 1 \\times 1 = 1' },
      ],
      ans: '1',
    },
    {
      num: 14,
      q: 'মান নির্ণয় করো: $\\tan 18^\\circ + \\cos 102^\\circ + \\tan 162^\\circ + \\cos 438^\\circ$',
      logic: 'যোগফল সিরিজ $\\implies$ আগে $438^\\circ$ থেকে $360^\\circ$ বাদ দিয়ে তারপর $180^\\circ$-এর দুটি জোড়া বানাও।',
      steps: [
        { note: 'বড় কোণ $438^\\circ$ সরল করি ও $180^\\circ$ জোড়া সাজাই:', tex: '\\cos 438^\\circ = \\cos(360^\\circ + 78^\\circ) = \\cos 78^\\circ' },
        { note: '$162^\\circ = 180^\\circ - 18^\\circ$ এবং $102^\\circ = 180^\\circ - 78^\\circ$ বসাই:', tex: '= \\tan 18^\\circ + \\cos(180^\\circ - 78^\\circ) + \\tan(180^\\circ - 18^\\circ) + \\cos 78^\\circ' },
        { note: '২য় চতুর্ভাগে $\\cos$ ও $\\tan$ ঋণাত্মক হওয়ায় সব কেটে ০:', tex: '= \\tan 18^\\circ - \\cos 78^\\circ - \\tan 18^\\circ + \\cos 78^\\circ = 0' },
      ],
      ans: '0',
    },
    {
      num: 15,
      q: 'মান নির্ণয় করো: $\\tan 15^\\circ + \\tan 45^\\circ + \\tan 75^\\circ + \\dots + \\tan 165^\\circ$',
      logic: 'সাধারণ অন্তর $30^\\circ$ হওয়ায় মোট পদ মাত্র ৬টি; প্রথম ৩টির সাথে শেষ ৩টির $180^\\circ$ জোড়া বাঁধলেই সব ০!',
      steps: [
        { note: 'সব ৬টি পদ লিখি:', tex: '= \\tan 15^\\circ + \\tan 45^\\circ + \\tan 75^\\circ + \\tan 105^\\circ + \\tan 135^\\circ + \\tan 165^\\circ' },
        { note: 'শেষ ৩টিকে $(180^\\circ - \\theta)$ আকারে ভাঙি:', tex: '= \\tan 15^\\circ + \\tan 45^\\circ + \\tan 75^\\circ + \\tan(180^\\circ-75^\\circ) + \\tan(180^\\circ-45^\\circ) + \\tan(180^\\circ-15^\\circ)' },
        { note: 'প্রতিটি জোড়া কাটাকাটি হয়ে ০:', tex: '= (\\tan 15^\\circ - \\tan 15^\\circ) + (\\tan 45^\\circ - \\tan 45^\\circ) + (\\tan 75^\\circ - \\tan 75^\\circ) = 0' },
      ],
      ans: '0',
    },
    {
      num: 16,
      q: 'মান নির্ণয় করো: $\\cot\\frac{\\pi}{20}\\cot\\frac{3\\pi}{20}\\cot\\frac{5\\pi}{20}\\cot\\frac{7\\pi}{20}\\cot\\frac{9\\pi}{20}$',
      logic: 'সব ৫টি কোণই ১ম চতুর্ভাগে; $\\frac{10\\pi}{20} = \\frac{\\pi}{2}$ ধরে শেষ ২টিকে ভেঙে $\\tan$ বানাও এবং মাঝের $\\cot\\frac{\\pi}{4} = 1$।',
      steps: [
        { note: 'শেষ দুটি কোণকে $\\frac{\\pi}{2} - \\theta$ লিখি এবং মাঝের কোণ সরল করি:', tex: '= \\cot\\frac{\\pi}{20}\\cdot\\cot\\frac{3\\pi}{20}\\cdot\\cot\\frac{\\pi}{4}\\cdot\\cot\\left(\\frac{\\pi}{2}-\\frac{3\\pi}{20}\\right)\\cdot\\cot\\left(\\frac{\\pi}{2}-\\frac{\\pi}{20}\\right)' },
        { note: 'কো-ফাংশনে বদলে জোড়া গুণ করি:', tex: '= \\left(\\cot\\frac{\\pi}{20}\\tan\\frac{\\pi}{20}\\right)\\left(\\cot\\frac{3\\pi}{20}\\tan\\frac{3\\pi}{20}\\right)\\cdot 1 = 1 \\times 1 \\times 1 = 1' },
      ],
      ans: '1',
    },
    {
      num: 17,
      q: '$\\theta = \\frac{\\pi}{20}$ হলে দেখাও যে, $\\cot\\theta\\cot 3\\theta\\cot 5\\theta \\cdots \\cot 19\\theta = -1$',
      logic: '$10\\theta = \\frac{\\pi}{2}$ ও $20\\theta = \\pi$। প্রথম ৫টি পদ ১ম ঘরে ($+1$), আর পরের ৫টি পদ ২য় ঘরে (বিজোড় সংখ্যক মাইনাস, মাঝে $\\cot 15\\theta = -1$) $\\implies$ উত্তর $-1$!',
      steps: [
        { note: 'শর্ত থেকে পাই: $5\\theta = \\frac{\\pi}{4}$, $10\\theta = \\frac{\\pi}{2}$, $15\\theta = \\frac{3\\pi}{4}$, $20\\theta = \\pi$। ১ম ৫টি পদ:', tex: '(\\cot\\theta\\cot 9\\theta)(\\cot 3\\theta\\cot 7\\theta)\\cot 5\\theta = (\\cot\\theta\\tan\\theta)(\\cot 3\\theta\\tan 3\\theta)(1) = +1' },
        { note: 'শেষ ৫টি পদ ($11\\theta = \\frac{\\pi}{2}+\\theta$, $19\\theta = \\pi-\\theta$, ইত্যাদি — সব ২য় চতুর্ভাগে ঋণাত্মক):', tex: '\\cot 11\\theta\\cot 19\\theta = (-\\tan\\theta)(-\\cot\\theta) = +1, \\quad \\cot 13\\theta\\cot 17\\theta = (-\\tan 3\\theta)(-\\cot 3\\theta) = +1' },
        { note: 'একা পদ $\\cot 15\\theta = \\cot\\frac{3\\pi}{4} = -1$। মোট গুণফল:', tex: '\\text{বামপক্ষ} = (+1) \\times (+1) \\times (+1) \\times (-1) = -1 = \\text{ডানপক্ষ}' },
      ],
      ans: '-1 \\;(\\text{দেখানো হলো})',
    },
    {
      num: 18,
      q: '$A = \\frac{\\pi}{12}$ হলে প্রমাণ করো যে, $\\tan A \\tan 3A \\tan 5A \\tan 7A \\tan 11A = 1$',
      logic: '$6A = \\frac{\\pi}{2}$ ও $12A = \\pi$। এখানে $9A$ না থাকায় ২য় চতুর্ভাগে পদ মাত্র ২টি (জোড় সংখ্যক মাইনাস $\\implies +1$)!',
      steps: [
        { note: '$3A = \\frac{\\pi}{4}$, $6A = \\frac{\\pi}{2}$, $12A = \\pi$ বসিয়ে প্রতিটি পদ ভাঙি:', tex: '\\tan 3A = 1, \\quad \\tan 5A = \\tan\\left(\\frac{\\pi}{2}-A\\right) = \\cot A' },
        { note: '২য় চতুর্ভাগের দুটি পদ ($7A$ ও $11A$):', tex: '\\tan 7A = \\tan\\left(\\frac{\\pi}{2}+A\\right) = -\\cot A, \\quad \\tan 11A = \\tan(\\pi - A) = -\\tan A' },
        { note: 'বামপক্ষে সব গুণ করে পাই:', tex: '\\text{বামপক্ষ} = \\tan A \\cdot 1 \\cdot \\cot A \\cdot (-\\cot A)(-\\tan A) = (1)(+1) = 1 = \\text{ডানপক্ষ}' },
      ],
      ans: '1 \\;(\\text{প্রমাণিত})',
    },
  ],
};
