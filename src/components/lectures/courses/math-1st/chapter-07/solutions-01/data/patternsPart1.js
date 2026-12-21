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
      note: 'ধাপ ২ ও ৩: 360° (2π) বাদ দিয়ে চতুর্ভাগ দেখে আসল অনুপাতের চিহ্ন বসাও; n বিজোড় হলে কো-ফাংশনে বদলাও',
    },
  ],
  problems: [
    {
      num: 1,
      q: 'মান নির্ণয় করো: $\\sec 3630^\\circ$',
      given: 'প্রদত্ত কোণ $= 3630^\\circ$ (যা $360^\\circ$-এর চেয়ে অনেক বড়)।',
      logic: 'যেকোনো কোণ $360^\\circ$-এর বড় হলে প্রথমে $360^\\circ$ দিয়ে ভাগ করে পূর্ণ ঘূর্ণন বাদ দিতে হয়, কারণ প্রতি $360^\\circ$ ঘুরলে রশ্মি ঠিক শুরুর অবস্থানে ফিরে আসে।',
      steps: [
        {
          note: 'ধাপ ১ — $3630^\\circ$-কে $360^\\circ$ দিয়ে ভাগ করি: $360^\\circ \\times 10 = 3600^\\circ$ এবং ভাগশেষ $= 3630^\\circ - 3600^\\circ = 30^\\circ$।',
          tex: '\\sec 3630^\\circ = \\sec(10 \\times 360^\\circ + 30^\\circ)',
        },
        {
          note: 'ধাপ ২ — আমরা জানি $\\sec(k \\times 360^\\circ + \\theta) = \\sec\\theta$ (১ম চতুর্ভাগে সব অনুপাত ধনাত্মক)। তাই ১০টি পূর্ণ ঘূর্ণন বাদ দিই:',
          tex: '= \\sec 30^\\circ',
        },
        {
          note: 'ধাপ ৩ — আমরা জানি $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$, এবং $\\sec\\theta = \\frac{1}{\\cos\\theta}$। তাই:',
          tex: '= \\frac{1}{\\cos 30^\\circ} = \\frac{1}{\\frac{\\sqrt{3}}{2}} = \\frac{2}{\\sqrt{3}}',
        },
      ],
      ans: '\\frac{2}{\\sqrt{3}}',
    },
    {
      num: 2,
      q: 'মান নির্ণয় করো: $\\cot(-1575^\\circ)$',
      given: 'প্রদত্ত কোণ $= -1575^\\circ$ (একটি বড় ঋণাত্মক কোণ)।',
      logic: 'আগে ভেতরের মাইনাস চিহ্ন সরাতে হবে ($\\cot$ মাইনাস হজম করতে পারে না), তারপর $360^\\circ$-এর পূর্ণ গুণিতক বাদ দিয়ে $n \\times 90^\\circ \\pm \\theta$ আকারে ভাঙব।',
      steps: [
        {
          note: 'ধাপ ১ — যেহেতু $\\cot(-\\theta) = -\\cot\\theta$, তাই মাইনাস চিহ্ন বাইরে নিয়ে আসি:',
          tex: '\\cot(-1575^\\circ) = -\\cot(1575^\\circ)',
        },
        {
          note: 'ধাপ ২ — $1575^\\circ$-কে $360^\\circ$ দিয়ে ভাগ করি: $4 \\times 360^\\circ = 1440^\\circ$, ভাগশেষ $= 1575^\\circ - 1440^\\circ = 135^\\circ$।',
          tex: '= -\\cot(4 \\times 360^\\circ + 135^\\circ) = -\\cot(135^\\circ)',
        },
        {
          note: 'ধাপ ৩ — $135^\\circ$-কে $90^\\circ$-এর গুণিতকে সাজাই: $135^\\circ = 1 \\times 90^\\circ + 45^\\circ$।',
          tex: '= -\\cot(1 \\times 90^\\circ + 45^\\circ)',
        },
        {
          note: 'ধাপ ৪ — $135^\\circ$ কোণটি ২য় চতুর্ভাগে অবস্থিত, যেখানে আসল অনুপাত $\\cot$ ঋণাত্মক ($-$)। আর $n = 1$ (বিজোড়) হওয়ায় $\\cot$ বদলে $\\tan$ হবে:',
          tex: '= -(-\\tan 45^\\circ) = +\\tan 45^\\circ = 1',
        },
      ],
      ans: '1',
    },
    {
      num: 3,
      q: 'মান নির্ণয় করো: $\\cos\\left(\\frac{5\\pi}{2} - \\frac{19\\pi}{3}\\right)$',
      given: 'বন্ধনীর ভেতরে দুটি রেডিয়ান ভগ্নাংশের বিয়োগ রয়েছে।',
      logic: 'প্রথমে বন্ধনীর ভেতরের ভগ্নাংশ দুটি ল.সা.গু করে একটি কোণে নিয়ে আসব, তারপর $\\cos(-\\theta) = +\\cos\\theta$ সূত্র ব্যবহার করে $2\\pi$-এর গুণিতকে ভাঙব।',
      steps: [
        {
          note: 'ধাপ ১ — বন্ধনীর ভেতরের বিয়োগ সম্পন্ন করি ($2$ এবং $3$-এর ল.সা.গু $= 6$):',
          tex: '\\frac{5\\pi}{2} - \\frac{19\\pi}{3} = \\frac{3 \\times 5\\pi - 2 \\times 19\\pi}{6} = \\frac{15\\pi - 38\\pi}{6} = -\\frac{23\\pi}{6}',
        },
        {
          note: 'ধাপ ২ — প্রদত্ত রাশিতে বসিয়ে দিই এবং $\\cos(-\\theta) = +\\cos\\theta$ (মাইনাস হজম করে) প্রয়োগ করি:',
          tex: '\\cos\\left(-\\frac{23\\pi}{6}\\right) = +\\cos\\left(\\frac{23\\pi}{6}\\right)',
        },
        {
          note: 'ধাপ ৩ — লব $23$-এর সবচেয়ে কাছের $6$-এর গুণিতক হলো $24$ ($24 - 1 = 23$)। তাই ভগ্নাংশটিকে আলাদা করে ভাঙি:',
          tex: '= \\cos\\left(\\frac{24\\pi - \\pi}{6}\\right) = \\cos\\left(\\frac{24\\pi}{6} - \\frac{\\pi}{6}\\right) = \\cos\\left(4\\pi - \\frac{\\pi}{6}\\right)',
        },
        {
          note: 'ধাপ ৪ — $4\\pi = 2 \\times 2\\pi$ (২টি পূর্ণ ঘূর্ণন)। তাই $4\\pi - \\frac{\\pi}{6}$ হলো ৪র্থ চতুর্ভাগে (সেখানে $\\cos$ ধনাত্মক) এবং পূর্ণ $\\pi$-এর গুণিতকে অনুপাত অপরিবর্তিত থাকে:',
          tex: '= +\\cos\\frac{\\pi}{6} = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}',
        },
      ],
      ans: '\\frac{\\sqrt{3}}{2}',
    },
    {
      num: 4,
      q: 'মান নির্ণয় করো: $\\sin 780^\\circ \\cos 390^\\circ + \\sin(-330^\\circ)\\cos(-300^\\circ)$',
      given: 'মোট ৪টি আলাদা ত্রিকোণমিতিক পদ গুণ ও যোগ আকারে আছে।',
      logic: 'একবারে সবগুলো করতে গেলে চিহ্নে ভুল হতে পারে—তাই আগে ৪টি পদকে আলাদাভাবে ৩-ধাপের নিয়মে সরল করে তারপর মূল রাশিতে মান বসাব।',
      steps: [
        {
          note: 'ধাপ ১ — প্রথম পদ $\\sin 780^\\circ$ ($2 \\times 360^\\circ = 720^\\circ$, ভাগশেষ $60^\\circ$):',
          tex: '\\sin 780^\\circ = \\sin(2 \\times 360^\\circ + 60^\\circ) = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}',
        },
        {
          note: 'ধাপ ২ — দ্বিতীয় পদ $\\cos 390^\\circ$ ($1 \\times 360^\\circ = 360^\\circ$, ভাগশেষ $30^\\circ$):',
          tex: '\\cos 390^\\circ = \\cos(1 \\times 360^\\circ + 30^\\circ) = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}',
        },
        {
          note: 'ধাপ ৩ — তৃতীয় পদ $\\sin(-330^\\circ)$ (মাইনাস বাইরে আসে; $330^\\circ = 360^\\circ - 30^\\circ$ ৪র্থ ঘরে, যেখানে $\\sin$ ঋণাত্মক):',
          tex: '\\sin(-330^\\circ) = -\\sin 330^\\circ = -\\sin(360^\\circ - 30^\\circ) = -(-\\sin 30^\\circ) = +\\sin 30^\\circ = \\frac{1}{2}',
        },
        {
          note: 'ধাপ ৪ — চতুর্থ পদ $\\cos(-300^\\circ)$ ($\\cos$ মাইনাস হজম করে; $300^\\circ = 360^\\circ - 60^\\circ$ ৪র্থ ঘরে, যেখানে $\\cos$ ধনাত্মক):',
          tex: '\\cos(-300^\\circ) = +\\cos 300^\\circ = \\cos(360^\\circ - 60^\\circ) = +\\cos 60^\\circ = \\frac{1}{2}',
        },
        {
          note: 'ধাপ ৫ — এবার চারটি মান মূল রাশিতে বসিয়ে গুণ ও যোগ করি:',
          tex: '\\text{প্রদত্ত রাশি} = \\left(\\frac{\\sqrt{3}}{2} \\times \\frac{\\sqrt{3}}{2}\\right) + \\left(\\frac{1}{2} \\times \\frac{1}{2}\\right) = \\frac{3}{4} + \\frac{1}{4} = \\frac{3 + 1}{4} = \\frac{4}{4} = 1',
        },
      ],
      ans: '1',
    },
    {
      num: 5,
      q: 'মান নির্ণয় করো: $\\tan\\frac{17\\pi}{4}\\cos\\left(-\\frac{11\\pi}{4}\\right) + \\sec\\left(-\\frac{34\\pi}{3}\\right)\\csc\\left(\\frac{25\\pi}{6}\\right)$',
      given: '৪টি রেডিয়ান কোণের ত্রিকোণমিতিক অনুপাত গুণ ও যোগ আকারে আছে।',
      logic: 'প্রতিটি রেডিয়ান ভগ্নাংশের লবকে হরের নিকটতম গুণিতকের যোগ/বিয়োগে ভাঙব যাতে পূর্ণ $\\pi$-এর গুণিতক পাওয়া যায়।',
      steps: [
        {
          note: 'ধাপ ১ — প্রথম পদ ($17 = 16 + 1$; $4\\pi + \\frac{\\pi}{4}$ হলো ১ম চতুর্ভাগে):',
          tex: '\\tan\\frac{17\\pi}{4} = \\tan\\left(\\frac{16\\pi + \\pi}{4}\\right) = \\tan\\left(4\\pi + \\frac{\\pi}{4}\\right) = +\\tan\\frac{\\pi}{4} = 1',
        },
        {
          note: 'ধাপ ২ — দ্বিতীয় পদ ($\\cos$ মাইনাস হজম করে; $11 = 12 - 1$; $3\\pi - \\frac{\\pi}{4} = 2\\pi + (\\pi - \\frac{\\pi}{4})$ হলো ২য় চতুর্ভাগে, সেখানে $\\cos$ ঋণাত্মক):',
          tex: '\\cos\\left(-\\frac{11\\pi}{4}\\right) = \\cos\\frac{11\\pi}{4} = \\cos\\left(\\frac{12\\pi - \\pi}{4}\\right) = \\cos\\left(3\\pi - \\frac{\\pi}{4}\\right) = -\\cos\\frac{\\pi}{4} = -\\frac{1}{\\sqrt{2}}',
        },
        {
          note: 'ধাপ ৩ — তৃতীয় পদ ($\\sec$ মাইনাস হজম করে; $34 = 33 + 1$; $11\\pi + \\frac{\\pi}{3} = 10\\pi + (\\pi + \\frac{\\pi}{3})$ হলো ৩য় চতুর্ভাগে, সেখানে $\\sec$ ঋণাত্মক):',
          tex: '\\sec\\left(-\\frac{34\\pi}{3}\\right) = \\sec\\frac{34\\pi}{3} = \\sec\\left(\\frac{33\\pi + \\pi}{3}\\right) = \\sec\\left(11\\pi + \\frac{\\pi}{3}\\right) = -\\sec\\frac{\\pi}{3} = -2',
        },
        {
          note: 'ধাপ ৪ — চতুর্থ পদ ($25 = 24 + 1$; $4\\pi + \\frac{\\pi}{6}$ হলো ১ম চতুর্ভাগে):',
          tex: '\\csc\\frac{25\\pi}{6} = \\csc\\left(\\frac{24\\pi + \\pi}{6}\\right) = \\csc\\left(4\\pi + \\frac{\\pi}{6}\\right) = +\\csc\\frac{\\pi}{6} = 2',
        },
        {
          note: 'ধাপ ৫ — চারটি মান প্রদত্ত রাশিতে বসিয়ে সরল করি:',
          tex: '\\text{মান} = (1)\\left(-\\frac{1}{\\sqrt{2}}\\right) + (-2)(2) = -\\frac{1}{\\sqrt{2}} - 4 = -\\left(4 + \\frac{1}{\\sqrt{2}}\\right)',
        },
      ],
      ans: '-\\left(4 + \\frac{1}{\\sqrt{2}}\\right)',
    },
    {
      num: 6,
      q: 'যদি $\\alpha = \\frac{11\\pi}{4}$ হয়, তবে $\\sin^2\\alpha - \\cos^2\\alpha - 2\\tan\\alpha - \\sec^2\\alpha$-এর মান নির্ণয় করো।',
      given: 'দেওয়া আছে, $\\alpha = \\frac{11\\pi}{4}$।',
      logic: 'আগে $\\alpha$ কোন চতুর্ভাগে অবস্থিত তা নির্ণয় করে $\\sin\\alpha, \\cos\\alpha, \\tan\\alpha, \\sec\\alpha$-এর আলাদা আলাদা মান বের করব, তারপর রাশিতে বসাব।',
      steps: [
        {
          note: 'ধাপ ১ — $\\alpha$-কে পূর্ণ $\\pi$-এর মাধ্যমে ভাঙি ($11 = 12 - 1$):',
          tex: '\\alpha = \\frac{11\\pi}{4} = \\frac{12\\pi - \\pi}{4} = 3\\pi - \\frac{\\pi}{4} = 2\\pi + \\left(\\pi - \\frac{\\pi}{4}\\right)',
        },
        {
          note: 'ধাপ ২ — যেহেতু $\\left(\\pi - \\frac{\\pi}{4}\\right)$ ২য় চতুর্ভাগে (এখানে শুধু $\\sin, \\csc$ ধনাত্মক; $\\cos, \\tan, \\sec$ ঋণাত্মক), তাই চারটি অনুপাতের মান:',
          tex: '\\sin\\alpha = +\\sin\\frac{\\pi}{4} = \\frac{1}{\\sqrt{2}}, \\qquad \\cos\\alpha = -\\cos\\frac{\\pi}{4} = -\\frac{1}{\\sqrt{2}}',
        },
        {
          note: 'ধাপ ৩ — একইভাবে $\\tan\\alpha$ ও $\\sec\\alpha$-এর মান:',
          tex: '\\tan\\alpha = -\\tan\\frac{\\pi}{4} = -1, \\qquad \\sec\\alpha = -\\sec\\frac{\\pi}{4} = -\\sqrt{2}',
        },
        {
          note: 'ধাপ ৪ — প্রদত্ত রাশিতে মানগুলো বসাই এবং সাবধানে বর্গ ও চিহ্নের গুণ করি:',
          tex: '\\sin^2\\alpha - \\cos^2\\alpha - 2\\tan\\alpha - \\sec^2\\alpha = \\left(\\frac{1}{\\sqrt{2}}\\right)^2 - \\left(-\\frac{1}{\\sqrt{2}}\\right)^2 - 2(-1) - (-\\sqrt{2})^2',
        },
        {
          note: 'ধাপ ৫ — বর্গ ও যোগ-বিয়োগ সম্পন্ন করি:',
          tex: '= \\frac{1}{2} - \\frac{1}{2} + 2 - 2 = 0',
        },
      ],
      ans: '0',
    },
    {
      num: 7,
      q: 'মান নির্ণয় করো: $\\csc 1230^\\circ$',
      given: 'প্রদত্ত কোণ $= 1230^\\circ$।',
      logic: '$360^\\circ$ দিয়ে ভাগ করে পূর্ণ ঘূর্ণন ছাটাই করব, তারপর অবশিষ্ট কোণটিকে $90^\\circ$-এর গুণিতকে ভাঙব।',
      steps: [
        {
          note: 'ধাপ ১ — $3 \\times 360^\\circ = 1080^\\circ$, ভাগশেষ $= 1230^\\circ - 1080^\\circ = 150^\\circ$।',
          tex: '\\csc 1230^\\circ = \\csc(3 \\times 360^\\circ + 150^\\circ) = \\csc 150^\\circ',
        },
        {
          note: 'ধাপ ২ — $150^\\circ = 2 \\times 90^\\circ - 30^\\circ$ (২য় চতুর্ভাগ, যেখানে $\\csc$ ধনাত্মক; আর $n = 2$ জোড় হওয়ায় অনুপাত বদলাবে না):',
          tex: '= \\csc(2 \\times 90^\\circ - 30^\\circ) = +\\csc 30^\\circ = \\frac{1}{\\sin 30^\\circ} = \\frac{1}{\\frac{1}{2}} = 2',
        },
      ],
      ans: '2',
    },
    {
      num: 8,
      q: 'মান নির্ণয় করো: $\\sin 1890^\\circ \\cot 1320^\\circ + \\csc(-1305^\\circ)\\sec(-2580^\\circ)$',
      given: 'চারটি বড় ডিগ্রি কোণের অনুপাত গুণ ও যোগ আকারে আছে।',
      logic: 'আলাদাভাবে প্রতিটি কোণ থেকে $360^\\circ$-এর পূর্ণ গুণিতক বাদ দিয়ে প্রতিটি পদের মান বের করব।',
      steps: [
        {
          note: 'ধাপ ১ — প্রথম পদ ($5 \\times 360^\\circ = 1800^\\circ$, ভাগশেষ $90^\\circ$):',
          tex: '\\sin 1890^\\circ = \\sin(5 \\times 360^\\circ + 90^\\circ) = \\sin 90^\\circ = 1',
        },
        {
          note: 'ধাপ ২ — দ্বিতীয় পদ ($3 \\times 360^\\circ = 1080^\\circ$, ভাগশেষ $240^\\circ = 180^\\circ + 60^\\circ$, ৩য় ঘরে $\\cot$ ধনাত্মক):',
          tex: '\\cot 1320^\\circ = \\cot(3 \\times 360^\\circ + 240^\\circ) = \\cot(2 \\times 90^\\circ + 60^\\circ) = +\\cot 60^\\circ = \\frac{1}{\\sqrt{3}}',
        },
        {
          note: 'ধাপ ৩ — তৃতীয় পদ (মাইনাস বাইরে আসে; $3 \\times 360^\\circ = 1080^\\circ$, ভাগশেষ $225^\\circ = 180^\\circ + 45^\\circ$, ৩য় ঘরে $\\csc$ ঋণাত্মক):',
          tex: '\\csc(-1305^\\circ) = -\\csc 1305^\\circ = -\\csc(3 \\times 360^\\circ + 225^\\circ) = -\\csc(180^\\circ + 45^\\circ) = -(-\\csc 45^\\circ) = +\\sqrt{2}',
        },
        {
          note: 'ধাপ ৪ — চতুর্থ পদ ($\\sec$ মাইনাস হজম করে; $7 \\times 360^\\circ = 2520^\\circ$, ভাগশেষ $60^\\circ$):',
          tex: '\\sec(-2580^\\circ) = +\\sec 2580^\\circ = \\sec(7 \\times 360^\\circ + 60^\\circ) = \\sec 60^\\circ = 2',
        },
        {
          note: 'ধাপ ৫ — চারটি মান মূল রাশিতে বসিয়ে পাই:',
          tex: '\\text{মান} = (1)\\left(\\frac{1}{\\sqrt{3}}\\right) + (\\sqrt{2})(2) = \\frac{1}{\\sqrt{3}} + 2\\sqrt{2}',
        },
      ],
      ans: '\\frac{1}{\\sqrt{3}} + 2\\sqrt{2}',
    },
    {
      num: 9,
      q: 'মান নির্ণয় করো: $\\sec\\left(\\frac{\\pi}{2}-\\theta\\right)\\sec\\left(\\frac{\\pi}{2}+\\theta\\right) + \\tan\\left(\\frac{\\pi}{2}+\\theta\\right)\\tan\\left(\\frac{3\\pi}{2}+\\theta\\right)$',
      given: 'চারটি সংযুক্ত কোণই $\\frac{\\pi}{2}$ ($90^\\circ$)-এর বিজোড় গুণিতক আকারে দেওয়া আছে।',
      logic: 'প্রতিটি কোণকে বিজোড় গুণিতকের নিয়মে কো-ফাংশনে রূপান্তর করব (চতুর্ভাগ দেখে পুরনো অনুপাতের চিহ্ন বসাব), তারপর $\\csc^2\\theta - \\cot^2\\theta = 1$ অভেদ লাগাব।',
      steps: [
        {
          note: 'ধাপ ১ — প্রথম পদ ($\\frac{\\pi}{2} - \\theta$ হলো ১ম ঘরে, সব $+$; বিজোড় হওয়ায় $\\sec \\to \\csc$):',
          tex: '\\sec\\left(\\frac{\\pi}{2}-\\theta\\right) = +\\csc\\theta',
        },
        {
          note: 'ধাপ ২ — দ্বিতীয় পদ ($\\frac{\\pi}{2} + \\theta$ হলো ২য় ঘরে, সেখানে আসল অনুপাত $\\sec$ ঋণাত্মক; বিজোড় হওয়ায় $\\sec \\to \\csc$):',
          tex: '\\sec\\left(\\frac{\\pi}{2}+\\theta\\right) = -\\csc\\theta',
        },
        {
          note: 'ধাপ ৩ — তৃতীয় পদ ($\\frac{\\pi}{2} + \\theta$ ২য় ঘরে, $\\tan$ ঋণাত্মক; বিজোড় হওয়ায় $\\tan \\to \\cot$):',
          tex: '\\tan\\left(\\frac{\\pi}{2}+\\theta\\right) = -\\cot\\theta',
        },
        {
          note: 'ধাপ ৪ — চতুর্থ পদ ($\\frac{3\\pi}{2} + \\theta$ ৪র্থ ঘরে, $\\tan$ ঋণাত্মক; $n = 3$ বিজোড় হওয়ায় $\\tan \\to \\cot$):',
          tex: '\\tan\\left(\\frac{3\\pi}{2}+\\theta\\right) = -\\cot\\theta',
        },
        {
          note: 'ধাপ ৫ — চারটি মান বসিয়ে গুণ ও মাইনাস কমন নিয়ে অভেদ প্রয়োগ করি ($\\csc^2\\theta - \\cot^2\\theta = 1$):',
          tex: '(\\csc\\theta)(-\\csc\\theta) + (-\\cot\\theta)(-\\cot\\theta) = -\\csc^2\\theta + \\cot^2\\theta = -(\\csc^2\\theta - \\cot^2\\theta) = -1',
        },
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
      note: 'দুটি কেসেই একই ধ্রুবক উত্তর আসবে; নৈর্ব্যক্তিকে সরাসরি n = 0 বসালেই ২ সেকেন্ডে উত্তর',
    },
  ],
  problems: [
    {
      num: 10,
      q: '$\\cos\\left(2n\\pi \\pm \\frac{\\pi}{4}\\right)$-এর মান নির্ণয় করো, যেখানে $n$ পূর্ণসংখ্যা।',
      given: 'এখানে $n \\in \\mathbb{Z}$ (যেকোনো পূর্ণসংখ্যা—জোড় বা বিজোড় হতে পারে)।',
      logic: 'সকল পূর্ণসংখ্যাকে দুই ভাগে ভাগ করা যায়: জোড় ($n = 2m$) এবং বিজোড় ($n = 2m+1$)। উভয় ক্ষেত্রেই মান নির্ণয় করে দেখাব উত্তর একই আসে।',
      steps: [
        {
          note: 'ধাপ ১ (কেস ১) — যখন $n$ জোড় সংখ্যা, অর্থাৎ $n = 2m$ ($m \\in \\mathbb{Z}$)। তখন $2n\\pi = 4m\\pi$ হলো $2\\pi$-এর পূর্ণ গুণিতক:',
          tex: '\\cos\\left(2(2m)\\pi \\pm \\frac{\\pi}{4}\\right) = \\cos\\left(4m\\pi \\pm \\frac{\\pi}{4}\\right)',
        },
        {
          note: '$4m\\pi + \\frac{\\pi}{4}$ হলো ১ম ঘরে ও $4m\\pi - \\frac{\\pi}{4}$ হলো ৪র্থ ঘরে—উভয় ঘরেই $\\cos$ ধনাত্মক:',
          tex: '= \\cos\\left(\\pm\\frac{\\pi}{4}\\right) = +\\cos\\frac{\\pi}{4} = \\frac{1}{\\sqrt{2}}',
        },
        {
          note: 'ধাপ ২ (কেস ২) — যখন $n$ বিজোড় সংখ্যা, অর্থাৎ $n = 2m + 1$ ($m \\in \\mathbb{Z}$):',
          tex: '\\cos\\left(2(2m+1)\\pi \\pm \\frac{\\pi}{4}\\right) = \\cos\\left\\{(4m + 2)\\pi \\pm \\frac{\\pi}{4}\\right\\}',
        },
        {
          note: 'যেহেতু $(4m + 2)$ সর্বদা একটি জোড় সংখ্যা, তাই $(4m+2)\\pi$ হলো $2\\pi$-এর পূর্ণ গুণিতক—অর্থাৎ কোণটি আবারও ১ম বা ৪র্থ ঘরেই অবস্থিত:',
          tex: '= \\cos\\frac{\\pi}{4} = \\frac{1}{\\sqrt{2}}',
        },
        {
          note: 'ধাপ ৩ (সিদ্ধান্ত) — $n$ জোড় বা বিজোড় যাই হোক, মান অপরিবর্তিত থাকে।',
          tex: '\\therefore \\cos\\left(2n\\pi \\pm \\frac{\\pi}{4}\\right) = \\frac{1}{\\sqrt{2}}',
        },
      ],
      ans: '\\frac{1}{\\sqrt{2}}',
    },
    {
      num: 11,
      q: 'মান নির্ণয় করো: $\\sin\\left\\{n\\pi + (-1)^n \\frac{\\pi}{6}\\right\\}$, যেখানে $n$ পূর্ণসংখ্যা।',
      given: 'এখানে $n$ একটি পূর্ণসংখ্যা এবং ভেতরে $(-1)^n$ রয়েছে।',
      logic: '$n$ জোড় হলে $(-1)^n = +1$ এবং বিজোড় হলে $(-1)^n = -1$। তাই $n = 2m$ ও $n = 2m+1$ দুটি কেস আলাদা করে হিসাব করব।',
      steps: [
        {
          note: 'ধাপ ১ (কেস ১) — যখন $n$ জোড় সংখ্যা ($n = 2m, \\; m \\in \\mathbb{Z}$), তখন $(-1)^{2m} = +1$:',
          tex: '\\sin\\left\\{2m\\pi + (-1)^{2m}\\frac{\\pi}{6}\\right\\} = \\sin\\left(2m\\pi + \\frac{\\pi}{6}\\right)',
        },
        {
          note: '$2m\\pi$ পূর্ণ চক্কর, তাই কোণটি ১ম চতুর্ভাগে ($\\sin$ ধনাত্মক) এবং পূর্ণ $\\pi$-এর গুণিতকে অনুপাত বদলায় না:',
          tex: '= +\\sin\\frac{\\pi}{6} = \\sin 30^\\circ = \\frac{1}{2}',
        },
        {
          note: 'ধাপ ২ (কেস ২) — যখন $n$ বিজোড় সংখ্যা ($n = 2m + 1, \\; m \\in \\mathbb{Z}$), তখন $(-1)^{2m+1} = -1$:',
          tex: '\\sin\\left\\{(2m+1)\\pi + (-1)^{2m+1}\\frac{\\pi}{6}\\right\\} = \\sin\\left\\{(2m+1)\\pi - \\frac{\\pi}{6}\\right\\}',
        },
        {
          note: 'এবার $(2m+1)\\pi$-কে $2m\\pi + \\pi$ হিসেবে ভেঙে $2m\\pi$ (পূর্ণ চক্কর) বাদ দিই:',
          tex: '= \\sin\\left\\{2m\\pi + \\left(\\pi - \\frac{\\pi}{6}\\right)\\right\\} = \\sin\\left(\\pi - \\frac{\\pi}{6}\\right)',
        },
        {
          note: '$\\left(\\pi - \\frac{\\pi}{6}\\right)$ হলো ২য় চতুর্ভাগে, সেখানেও $\\sin$ ধনাত্মক! তাই:',
          tex: '= +\\sin\\frac{\\pi}{6} = \\frac{1}{2}',
        },
      ],
      ans: '\\frac{1}{2}',
    },
    {
      num: 12,
      q: 'মান নির্ণয় করো: $\\tan\\left\\{\\frac{n\\pi}{2} + (-1)^n \\frac{\\pi}{4}\\right\\}$, যেখানে $n$ শূন্য বা ধনাত্মক পূর্ণসংখ্যা।',
      given: 'এখানে $n \\in \\{0, 1, 2, 3, \\dots\\}$ এবং কোণের মধ্যে $\\frac{n\\pi}{2}$ আছে।',
      logic: '$n = 2m$ ও $n = 2m+1$ দুটি কেস ধরব। মজার ব্যাপার হলো, বিজোড় কেসে $\\frac{\\pi}{2} - \\frac{\\pi}{4} = \\frac{\\pi}{4}$ হয়ে আবার জোড় কেসের চেহারায় চলে আসবে!',
      steps: [
        {
          note: 'ধাপ ১ (কেস ১) — যখন $n$ শূন্য বা জোড় ($n = 2m$, যেখানে $m = 0, 1, 2, \\dots$), তখন $(-1)^{2m} = +1$:',
          tex: '\\tan\\left\\{\\frac{2m\\pi}{2} + (-1)^{2m}\\frac{\\pi}{4}\\right\\} = \\tan\\left(m\\pi + \\frac{\\pi}{4}\\right)',
        },
        {
          note: 'এখানে $m$ জোড় হলে কোণটি ১ম চতুর্ভাগে, আর $m$ বিজোড় হলে ৩য় চতুর্ভাগে পড়ে—উভয় চতুর্ভাগেই $\\tan$ ধনাত্মক! তাই:',
          tex: '= +\\tan\\frac{\\pi}{4} = 1',
        },
        {
          note: 'ধাপ ২ (কেস ২) — যখন $n$ বিজোড় ($n = 2m + 1$, যেখানে $m = 0, 1, 2, \\dots$), তখন $(-1)^{2m+1} = -1$:',
          tex: '\\tan\\left\\{\\frac{(2m+1)\\pi}{2} + (-1)^{2m+1}\\frac{\\pi}{4}\\right\\} = \\tan\\left(\\frac{2m\\pi}{2} + \\frac{\\pi}{2} - \\frac{\\pi}{4}\\right)',
        },
        {
          note: 'ভেতরের $\\frac{\\pi}{2} - \\frac{\\pi}{4}$ বিয়োগ করি ($\\frac{2\\pi - \\pi}{4} = \\frac{\\pi}{4}$):',
          tex: '= \\tan\\left(m\\pi + \\frac{\\pi}{4}\\right)',
        },
        {
          note: 'আগের মতোই যেকোনো পূর্ণসংখ্যা $m$-এর জন্য কোণটি ১ম বা ৩য় চতুর্ভাগে অবস্থিত (উভয় ঘরে $\\tan$ ধনাত্মক):',
          tex: '= +\\tan\\frac{\\pi}{4} = 1',
        },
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
      given: '৪টি $\\tan$ পদ গুণ আকারে আছে এবং প্রতিটির হর $12$।',
      logic: 'সবচেয়ে ছোট কোণ $\\frac{\\pi}{12}$-কে বেস ধরে বাকি ৩টিকে $\\frac{\\pi}{2} = \\frac{6\\pi}{12}$ ও $\\pi = \\frac{12\\pi}{12}$-এর মাধ্যমে ভাঙব।',
      steps: [
        {
          note: 'ধাপ ১ — প্রতিটি বড় কোণের ভগ্নাংশ ভাঙা দেখাই:',
          tex: '\\frac{5\\pi}{12} = \\frac{6\\pi - \\pi}{12} = \\frac{\\pi}{2} - \\frac{\\pi}{12}, \\quad \\frac{7\\pi}{12} = \\frac{6\\pi + \\pi}{12} = \\frac{\\pi}{2} + \\frac{\\pi}{12}, \\quad \\frac{11\\pi}{12} = \\frac{12\\pi - \\pi}{12} = \\pi - \\frac{\\pi}{12}',
        },
        {
          note: 'ধাপ ২ — প্রদত্ত রাশিতে কোণগুলো বসিয়ে দিই:',
          tex: '= \\tan\\frac{\\pi}{12}\\cdot\\tan\\left(\\frac{\\pi}{2}-\\frac{\\pi}{12}\\right)\\cdot\\tan\\left(\\frac{\\pi}{2}+\\frac{\\pi}{12}\\right)\\cdot\\tan\\left(\\pi-\\frac{\\pi}{12}\\right)',
        },
        {
          note: 'ধাপ ৩ — চতুর্ভাগ ও বিজোড়/জোড় নিয়ম প্রয়োগ করি ($\\frac{\\pi}{2}-\\theta$ ১ম ঘরে $+$; $\\frac{\\pi}{2}+\\theta$ ও $\\pi-\\theta$ ২য় ঘরে $-$):',
          tex: '= \\tan\\frac{\\pi}{12} \\cdot \\left(+\\cot\\frac{\\pi}{12}\\right) \\cdot \\left(-\\cot\\frac{\\pi}{12}\\right) \\cdot \\left(-\\tan\\frac{\\pi}{12}\\right)',
        },
        {
          note: 'ধাপ ৪ — দুটি মাইনাস গুণ হয়ে প্লাস হয় ($(-)(-) = +$) এবং $\\tan\\theta \\cdot \\cot\\theta = 1$:',
          tex: '= \\left(\\tan\\frac{\\pi}{12}\\cdot\\cot\\frac{\\pi}{12}\\right) \\times \\left(\\cot\\frac{\\pi}{12}\\cdot\\tan\\frac{\\pi}{12}\\right) = 1 \\times 1 = 1',
        },
      ],
      ans: '1',
    },
    {
      num: 14,
      q: 'মান নির্ণয় করো: $\\tan 18^\\circ + \\cos 102^\\circ + \\tan 162^\\circ + \\cos 438^\\circ$',
      given: 'দুটি $\\tan$ পদ এবং দুটি $\\cos$ পদ যোগ আকারে আছে।',
      logic: 'যোগফল সিরিজে আমাদের লক্ষ্য হলো ১৮০°-এর জোড়া বানিয়ে কাটাকাটি করা। প্রথমে $438^\\circ$ ছোট করে তারপর ১৮০°-এর দুটি জোড়া দেখাব।',
      steps: [
        {
          note: 'ধাপ ১ — বড় কোণ $438^\\circ$ থেকে $360^\\circ$ বাদ দিই ($438^\\circ - 360^\\circ = 78^\\circ$):',
          tex: '\\cos 438^\\circ = \\cos(360^\\circ + 78^\\circ) = \\cos 78^\\circ',
        },
        {
          note: 'ধাপ ২ — এখন দুটি ১৮০°-এর জোড়া স্পষ্ট: $18^\\circ + 162^\\circ = 180^\\circ$ এবং $102^\\circ + 78^\\circ = 180^\\circ$। তাই $162^\\circ$ ও $102^\\circ$-কে $(180^\\circ - \\theta)$ লিখি:',
          tex: '\\tan 162^\\circ = \\tan(180^\\circ - 18^\\circ) = -\\tan 18^\\circ, \\qquad \\cos 102^\\circ = \\cos(180^\\circ - 78^\\circ) = -\\cos 78^\\circ',
        },
        {
          note: '(কারণ $180^\\circ - \\theta$ হলো ২য় চতুর্ভাগে, সেখানে $\\tan$ এবং $\\cos$ উভয়েই ঋণাত্মক, এবং $180^\\circ = 2 \\times 90^\\circ$ জোড়।) এবার সব মান মূল রাশিতে বসাই:',
          tex: '\\text{প্রদত্ত রাশি} = \\tan 18^\\circ + (-\\cos 78^\\circ) + (-\\tan 18^\\circ) + \\cos 78^\\circ',
        },
        {
          note: 'ধাপ ৩ — সমজাতীয় পদগুলো পাশাপাশি সাজিয়ে বিয়োগ করি:',
          tex: '= (\\tan 18^\\circ - \\tan 18^\\circ) + (\\cos 78^\\circ - \\cos 78^\\circ) = 0 + 0 = 0',
        },
      ],
      ans: '0',
    },
    {
      num: 15,
      q: 'মান নির্ণয় করো: $\\tan 15^\\circ + \\tan 45^\\circ + \\tan 75^\\circ + \\dots + \\tan 165^\\circ$',
      given: 'কোণগুলো $15^\\circ$ থেকে শুরু হয়ে $165^\\circ$ পর্যন্ত সমান্তর ধারায় বাড়ছে।',
      logic: 'সাধারণ অন্তর $d = 45^\\circ - 15^\\circ = 30^\\circ$ হওয়ায় মোট পদ মাত্র ৬টি! ৬টি পদই পুরোপুরি লিখে শেষ ৩টিকে $(180^\\circ - \\theta)$ বানালেই সব কেটে ০ হবে।',
      steps: [
        {
          note: 'ধাপ ১ — $30^\\circ$ করে বাড়িয়ে ধারাটির সব ৬টি পদ সম্পূর্ণভাবে লিখি:',
          tex: '= \\tan 15^\\circ + \\tan 45^\\circ + \\tan 75^\\circ + \\tan 105^\\circ + \\tan 135^\\circ + \\tan 165^\\circ',
        },
        {
          note: 'ধাপ ২ — শেষ ৩টি কোণকে $(180^\\circ - \\theta)$ আকারে প্রকাশ করি ($105^\\circ = 180^\\circ - 75^\\circ$, $135^\\circ = 180^\\circ - 45^\\circ$, $165^\\circ = 180^\\circ - 15^\\circ$):',
          tex: '= \\tan 15^\\circ + \\tan 45^\\circ + \\tan 75^\\circ + \\tan(180^\\circ-75^\\circ) + \\tan(180^\\circ-45^\\circ) + \\tan(180^\\circ-15^\\circ)',
        },
        {
          note: 'ধাপ ৩ — ২য় চতুর্ভাগে $\\tan(180^\\circ - \\theta) = -\\tan\\theta$ বসিয়ে দিই:',
          tex: '= \\tan 15^\\circ + \\tan 45^\\circ + \\tan 75^\\circ - \\tan 75^\\circ - \\tan 45^\\circ - \\tan 15^\\circ',
        },
        {
          note: 'ধাপ ৪ — বিপরীত চিহ্নের জোড়াগুলো পাশাপাশি সাজিয়ে বিয়োগ করি:',
          tex: '= (\\tan 15^\\circ - \\tan 15^\\circ) + (\\tan 45^\\circ - \\tan 45^\\circ) + (\\tan 75^\\circ - \\tan 75^\\circ) = 0 + 0 + 0 = 0',
        },
      ],
      ans: '0',
    },
    {
      num: 16,
      q: 'মান নির্ণয় করো: $\\cot\\frac{\\pi}{20}\\cot\\frac{3\\pi}{20}\\cot\\frac{5\\pi}{20}\\cot\\frac{7\\pi}{20}\\cot\\frac{9\\pi}{20}$',
      given: '৫টি $\\cot$ পদ গুণ আকারে আছে এবং সবগুলোর হর $20$।',
      logic: 'এখানে $\\frac{\\pi}{2} = \\frac{10\\pi}{20}$, অর্থাৎ ৫টি কোণই $90^\\circ$-এর ছোট (সব ১ম চতুর্ভাগে ধনাত্মক)। শেষ ২টিকে $\\frac{\\pi}{2} - \\theta$ লিখলেই প্রথম ২টির সাথে জোড়া মিলবে!',
      steps: [
        {
          note: 'ধাপ ১ — মাঝের কোণ ও শেষ দুটি কোণ ভাঙি:',
          tex: '\\frac{5\\pi}{20} = \\frac{\\pi}{4}, \\qquad \\frac{7\\pi}{20} = \\frac{10\\pi - 3\\pi}{20} = \\frac{\\pi}{2} - \\frac{3\\pi}{20}, \\qquad \\frac{9\\pi}{20} = \\frac{10\\pi - \\pi}{20} = \\frac{\\pi}{2} - \\frac{\\pi}{20}',
        },
        {
          note: 'ধাপ ২ — প্রদত্ত রাশিতে বসিয়ে দিই:',
          tex: '= \\cot\\frac{\\pi}{20} \\cdot \\cot\\frac{3\\pi}{20} \\cdot \\cot\\frac{\\pi}{4} \\cdot \\cot\\left(\\frac{\\pi}{2}-\\frac{3\\pi}{20}\\right) \\cdot \\cot\\left(\\frac{\\pi}{2}-\\frac{\\pi}{20}\\right)',
        },
        {
          note: 'ধাপ ৩ — যেহেতু $\\cot\\left(\\frac{\\pi}{2}-\\alpha\\right) = \\tan\\alpha$ এবং $\\cot\\frac{\\pi}{4} = 1$:',
          tex: '= \\cot\\frac{\\pi}{20} \\cdot \\cot\\frac{3\\pi}{20} \\cdot 1 \\cdot \\tan\\frac{3\\pi}{20} \\cdot \\tan\\frac{\\pi}{20}',
        },
        {
          note: 'ধাপ ৪ — বিপরীত অনুপাতের জোড়াগুলো সাজিয়ে গুণ করি ($\\cot\\alpha \\cdot \\tan\\alpha = 1$):',
          tex: '= \\left(\\cot\\frac{\\pi}{20}\\cdot\\tan\\frac{\\pi}{20}\\right) \\times \\left(\\cot\\frac{3\\pi}{20}\\cdot\\tan\\frac{3\\pi}{20}\\right) \\times 1 = 1 \\times 1 \\times 1 = 1',
        },
      ],
      ans: '1',
    },
    {
      num: 17,
      q: '$\\theta = \\frac{\\pi}{20}$ হলে দেখাও যে, $\\cot\\theta\\cot 3\\theta\\cot 5\\theta \\cdots \\cot 19\\theta = -1$',
      given: 'দেওয়া আছে, $\\theta = \\frac{\\pi}{20}$। বামপক্ষে $1\\theta$ থেকে $19\\theta$ পর্যন্ত সব বিজোড় গুণিতক (মোট ১০টি পদ) গুণ আকারে আছে।',
      logic: '$\\theta = \\frac{\\pi}{20}$ হওয়ায় $10\\theta = \\frac{\\pi}{2}$ ($90^\\circ$) এবং $20\\theta = \\pi$ ($180^\\circ$)। প্রথম ৫টি পদ ১ম চতুর্ভাগে ($+$) এবং পরের ৫টি পদ ২য় চতুর্ভাগে ($-$)। সব ১০টি পদ লিখে এক-এক করে রূপান্তর করব!',
      steps: [
        {
          note: 'ধাপ ১ — দেওয়া শর্ত $\\theta = \\frac{\\pi}{20}$ থেকে গুরুত্বপূর্ণ মানগুলো বের করে নিই:',
          tex: '5\\theta = \\frac{5\\pi}{20} = \\frac{\\pi}{4}, \\qquad 10\\theta = \\frac{10\\pi}{20} = \\frac{\\pi}{2}, \\qquad 15\\theta = \\frac{15\\pi}{20} = \\frac{3\\pi}{4}, \\qquad 20\\theta = \\pi',
        },
        {
          note: 'ধাপ ২ — বামপক্ষের সব ১০টি পদ সম্পূর্ণভাবে লিখি:',
          tex: '\\text{বামপক্ষ} = \\cot\\theta\\cot 3\\theta\\cot 5\\theta\\cot 7\\theta\\cot 9\\theta\\cot 11\\theta\\cot 13\\theta\\cot 15\\theta\\cot 17\\theta\\cot 19\\theta',
        },
        {
          note: 'ধাপ ৩ — ১ম চতুর্ভাগের শেষ দুটি ($7\\theta, 9\\theta$) ও মাঝের $5\\theta$ রূপান্তর করি ($10\\theta = \\frac{\\pi}{2}$):',
          tex: '\\cot 5\\theta = \\cot\\frac{\\pi}{4} = 1, \\quad \\cot 7\\theta = \\cot(10\\theta - 3\\theta) = \\cot\\left(\\frac{\\pi}{2}-3\\theta\\right) = \\tan 3\\theta, \\quad \\cot 9\\theta = \\cot\\left(\\frac{\\pi}{2}-\\theta\\right) = \\tan\\theta',
        },
        {
          note: 'ধাপ ৪ — ২য় চতুর্ভাগের প্রথম তিনটি ($11\\theta, 13\\theta, 15\\theta$) রূপান্তর করি (২য় ঘরে $\\cot$ ঋণাত্মক!):',
          tex: '\\cot 11\\theta = \\cot\\left(\\frac{\\pi}{2}+\\theta\\right) = -\\tan\\theta, \\quad \\cot 13\\theta = \\cot\\left(\\frac{\\pi}{2}+3\\theta\\right) = -\\tan 3\\theta, \\quad \\cot 15\\theta = \\cot\\left(\\pi - \\frac{\\pi}{4}\\right) = -1',
        },
        {
          note: 'ধাপ ৫ — ২য় চতুর্ভাগের শেষ দুটি ($17\\theta, 19\\theta$) রূপান্তর করি ($20\\theta = \\pi$):',
          tex: '\\cot 17\\theta = \\cot(20\\theta - 3\\theta) = \\cot(\\pi - 3\\theta) = -\\cot 3\\theta, \\quad \\cot 19\\theta = \\cot(\\pi - \\theta) = -\\cot\\theta',
        },
        {
          note: 'ধাপ ৬ — সব ১০টি মান বামপক্ষে বসিয়ে জোড়া সাজিয়ে গুণ করি:',
          tex: '\\text{বামপক্ষ} = (\\cot\\theta\\tan\\theta)(\\cot 3\\theta\\tan 3\\theta)(1) \\cdot (-\\tan\\theta)(-\\cot\\theta) \\cdot (-\\tan 3\\theta)(-\\cot 3\\theta) \\cdot (-1)',
        },
        {
          note: 'প্রতি জোড়া $+1$, আর শেষের $(-1)$ মিলে:',
          tex: '= (1)(1)(1)(+1)(+1)(-1) = -1 = \\text{ডানপক্ষ} \\quad (\\text{দেখানো হলো})',
        },
      ],
      ans: '-1 \\;(\\text{দেখানো হলো})',
    },
    {
      num: 18,
      q: '$A = \\frac{\\pi}{12}$ হলে প্রমাণ করো যে, $\\tan A \\tan 3A \\tan 5A \\tan 7A \\tan 11A = 1$',
      given: 'দেওয়া আছে, $A = \\frac{\\pi}{12}$। বামপক্ষে ৫টি পদ গুণ আকারে আছে (খেয়াল করো, এখানে $9A$ নেই)।',
      logic: '$6A = \\frac{\\pi}{2}$ ও $12A = \\pi$ ব্যবহার করে প্রতিটি পদকে $A$-এর মাধ্যমে রূপান্তর করব। ২য় চতুর্ভাগে দুটি পদ ($7A, 11A$) থাকায় $(-)(-) = +1$ হবে!',
      steps: [
        {
          note: 'ধাপ ১ — দেওয়া শর্ত $A = \\frac{\\pi}{12}$ থেকে পাই:',
          tex: '3A = \\frac{3\\pi}{12} = \\frac{\\pi}{4}, \\qquad 6A = \\frac{6\\pi}{12} = \\frac{\\pi}{2}, \\qquad 12A = \\frac{12\\pi}{12} = \\pi',
        },
        {
          note: 'ধাপ ২ — ১ম চতুর্ভাগের পদ দুটি ($3A, 5A$) সরল করি:',
          tex: '\\tan 3A = \\tan\\frac{\\pi}{4} = 1, \\qquad \\tan 5A = \\tan(6A - A) = \\tan\\left(\\frac{\\pi}{2} - A\\right) = +\\cot A',
        },
        {
          note: 'ধাপ ৩ — ২য় চতুর্ভাগের পদ দুটি ($7A, 11A$) সরল করি (২য় চতুর্ভাগে $\\tan$ ঋণাত্মক):',
          tex: '\\tan 7A = \\tan(6A + A) = \\tan\\left(\\frac{\\pi}{2} + A\\right) = -\\cot A, \\qquad \\tan 11A = \\tan(12A - A) = \\tan(\\pi - A) = -\\tan A',
        },
        {
          note: 'ধাপ ৪ — সব মান বামপক্ষে বসিয়ে জোড়া গুণ করি:',
          tex: '\\text{বামপক্ষ} = \\tan A \\cdot (1) \\cdot (\\cot A) \\cdot (-\\cot A) \\cdot (-\\tan A) = (\\tan A\\cot A) \\cdot (+1) \\cdot (\\cot A\\tan A) = 1 \\times 1 = 1 = \\text{ডানপক্ষ}',
        },
      ],
      ans: '1 \\;(\\text{প্রমাণিত})',
    },
  ],
};
