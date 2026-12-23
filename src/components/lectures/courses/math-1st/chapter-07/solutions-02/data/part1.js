export const PATTERN_1 = {
  id: 'pattern-1',
  title: 'প্যাটার্ন ১: সরাসরি যৌগিক সূত্র ও জোড়া ত্রিভুজ প্রয়োগ (সমস্যা ১–৯)',
  signal: 'অচেনা কোণ (15°, 75°, 105°, 195°, 375°) অথবা দুটি সূক্ষ্মকোণ A ও B-এর দুটি অনুপাত দেওয়া থাকবে।',
  action: 'অচেনা কোণকে 30°, 45°, 60°-এর যোগ/বিয়োগে ভেঙে সূত্র বসাও (করণী নিরসন করো); আর দুটি অনুপাত থাকলে দুটি সমকোণী ত্রিভুজ এঁকে বাকি মান বের করে সূত্রে বসাও।',
  trap: 'cos(A − B)-এর মাঝে ভুলে মাইনাস লেখা, অথবা cot(A − B)-এর হরে (cot B − cot A)-এর বদলে (cot A − cot B) লেখা।',
  formulas: [
    {
      tex: '\\sin(A\\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B, \\qquad \\cos(A\\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B',
      note: 'sin চিহ্ন ঠিক রাখে; cos চিহ্ন উল্টে দেয়',
    },
    {
      tex: '\\tan(A\\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}, \\qquad \\cot(A-B) = \\frac{\\cot A\\cot B + 1}{\\cot B - \\cot A}',
      note: 'cot(A − B)-এর নিচে আগে cot B, পরে cot A',
    },
  ],
  problems: [
    {
      num: 1,
      q: 'মান নির্ণয় করো: $\\cos 15^\\circ$',
      given: 'প্রদত্ত কোণ $= 15^\\circ$ (যা আদর্শ কোণ নয়)।',
      logic: '$15^\\circ$-কে দুটি পরিচিত আদর্শ কোণের বিয়োগফল $45^\\circ - 30^\\circ$ লিখে $\\cos(A - B)$ সূত্র প্রয়োগ করব।',
      steps: [
        {
          note: 'ধাপ ১ — $15^\\circ = 45^\\circ - 30^\\circ$ লিখে $\\cos(A - B) = \\cos A\\cos B + \\sin A\\sin B$ সূত্র বসাই (সতর্কতা: $\\cos$ ভেতরের $-$ চিহ্নকে $+$ করে দেয়!):',
          tex: '\\cos 15^\\circ = \\cos(45^\\circ - 30^\\circ) = \\cos 45^\\circ\\cos 30^\\circ + \\sin 45^\\circ\\sin 30^\\circ',
        },
        {
          note: 'ধাপ ২ — আদর্শ মান বসাই ($\\cos 45^\\circ = \\sin 45^\\circ = \\frac{1}{\\sqrt{2}}$, $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$, $\\sin 30^\\circ = \\frac{1}{2}$):',
          tex: '= \\left(\\frac{1}{\\sqrt{2}} \\times \\frac{\\sqrt{3}}{2}\\right) + \\left(\\frac{1}{\\sqrt{2}} \\times \\frac{1}{2}\\right) = \\frac{\\sqrt{3}}{2\\sqrt{2}} + \\frac{1}{2\\sqrt{2}}',
        },
        {
          note: 'ধাপ ৩ — সমহর $2\\sqrt{2}$ ল.সা.গু নিয়ে যোগ করি (করণী নিরসনের জন্য লব ও হরকে $\\sqrt{2}$ দিয়ে গুণ করলেও চলে):',
          tex: '= \\frac{\\sqrt{3} + 1}{2\\sqrt{2}} = \\frac{\\sqrt{2}(\\sqrt{3}+1)}{2\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}',
        },
      ],
      ans: '\\frac{\\sqrt{3}+1}{2\\sqrt{2}} \\;\\text{বা}\\; \\frac{\\sqrt{6}+\\sqrt{2}}{4}',
    },
    {
      num: 2,
      q: 'মান নির্ণয় করো: $\\sin 105^\\circ$',
      given: 'প্রদত্ত কোণ $= 105^\\circ$।',
      logic: '$105^\\circ = 60^\\circ + 45^\\circ$ লিখে $\\sin(A + B)$ সূত্র বসাব, তারপর হর থেকে $\\sqrt{2}$ সরাতে লব ও হরকে $\\sqrt{2}$ দিয়ে গুণ করব।',
      steps: [
        {
          note: 'ধাপ ১ — $105^\\circ$-কে $60^\\circ + 45^\\circ$ ভেঙে $\\sin(A + B) = \\sin A\\cos B + \\cos A\\sin B$ বসাই:',
          tex: '\\sin 105^\\circ = \\sin(60^\\circ + 45^\\circ) = \\sin 60^\\circ\\cos 45^\\circ + \\cos 60^\\circ\\sin 45^\\circ',
        },
        {
          note: 'ধাপ ২ — আদর্শ মান বসাই:',
          tex: '= \\frac{\\sqrt{3}}{2}\\cdot\\frac{1}{\\sqrt{2}} + \\frac{1}{2}\\cdot\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{3}}{2\\sqrt{2}} + \\frac{1}{2\\sqrt{2}} = \\frac{\\sqrt{3} + 1}{2\\sqrt{2}}',
        },
        {
          note: 'ধাপ ৩ — করণী নিরসনের জন্য লব ও হরকে $\\sqrt{2}$ দিয়ে গুণ করি ($\\sqrt{2}\\cdot\\sqrt{2} = 2$, তাই $2\\sqrt{2}\\cdot\\sqrt{2} = 4$):',
          tex: '= \\frac{\\sqrt{2}(\\sqrt{3} + 1)}{2\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}',
        },
      ],
      ans: '\\frac{\\sqrt{6} + \\sqrt{2}}{4}',
    },
    {
      num: 3,
      q: 'মান নির্ণয় করো: $\\csc 375^\\circ$',
      given: 'প্রদত্ত কোণ $= 375^\\circ$ (যা $360^\\circ$-এর বড়)।',
      logic: 'আগে $360^\\circ$ ছাটাই করে $\\csc 15^\\circ = \\frac{1}{\\sin 15^\\circ}$ বানাব, তারপর $\\sin 15^\\circ$-এর মান বের করে উল্টে দিয়ে অনুবন্ধী $(\\sqrt{6}+\\sqrt{2})$ দিয়ে গুণ করব।',
      steps: [
        {
          note: 'ধাপ ১ — পূর্ণ ঘূর্ণন $360^\\circ$ বাদ দিই এবং $\\csc\\theta = \\frac{1}{\\sin\\theta}$ লিখি:',
          tex: '\\csc 375^\\circ = \\csc(360^\\circ + 15^\\circ) = \\csc 15^\\circ = \\frac{1}{\\sin 15^\\circ}',
        },
        {
          note: 'ধাপ ২ — $\\sin 15^\\circ = \\sin(45^\\circ - 30^\\circ)$ বের করি:',
          tex: '\\sin 15^\\circ = \\sin 45^\\circ\\cos 30^\\circ - \\cos 45^\\circ\\sin 30^\\circ = \\frac{1}{\\sqrt{2}}\\cdot\\frac{\\sqrt{3}}{2} - \\frac{1}{\\sqrt{2}}\\cdot\\frac{1}{2} = \\frac{\\sqrt{3}-1}{2\\sqrt{2}} = \\frac{\\sqrt{6}-\\sqrt{2}}{4}',
        },
        {
          note: 'ধাপ ৩ — এবার উল্টে দিয়ে লব ও হরকে হরের অনুবন্ধী $(\\sqrt{6}+\\sqrt{2})$ দিয়ে গুণ করি ($a^2 - b^2 = 6 - 2 = 4$):',
          tex: '\\csc 375^\\circ = \\frac{4}{\\sqrt{6} - \\sqrt{2}} = \\frac{4(\\sqrt{6} + \\sqrt{2})}{(\\sqrt{6}-\\sqrt{2})(\\sqrt{6}+\\sqrt{2})} = \\frac{4(\\sqrt{6}+\\sqrt{2})}{6 - 2} = \\frac{4(\\sqrt{6}+\\sqrt{2})}{4} = \\sqrt{6} + \\sqrt{2}',
        },
      ],
      ans: '\\sqrt{6} + \\sqrt{2}',
    },
    {
      num: 4,
      q: 'মান নির্ণয় করো: $\\cos 75^\\circ$',
      given: 'প্রদত্ত কোণ $= 75^\\circ$।',
      logic: '$75^\\circ = 45^\\circ + 30^\\circ$ লিখে $\\cos(A+B)$ সূত্র প্রয়োগ করব।',
      steps: [
        {
          note: 'ধাপ ১ — $\\cos(A + B) = \\cos A\\cos B - \\sin A\\sin B$ বসাই (সতর্কতা: ভেতরে $+$ থাকলে ডানে $-$ বসে!):',
          tex: '\\cos 75^\\circ = \\cos(45^\\circ + 30^\\circ) = \\cos 45^\\circ\\cos 30^\\circ - \\sin 45^\\circ\\sin 30^\\circ',
        },
        {
          note: 'ধাপ ২ — আদর্শ মান বসিয়ে বিয়োগ করি:',
          tex: '= \\frac{1}{\\sqrt{2}}\\cdot\\frac{\\sqrt{3}}{2} - \\frac{1}{\\sqrt{2}}\\cdot\\frac{1}{2} = \\frac{\\sqrt{3} - 1}{2\\sqrt{2}}',
        },
        {
          note: 'ধাপ ৩ — লব ও হরকে $\\sqrt{2}$ দিয়ে গুণ করে করণী নিরসন করি:',
          tex: '= \\frac{\\sqrt{2}(\\sqrt{3} - 1)}{2\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{\\sqrt{6} - \\sqrt{2}}{4} = \\frac{1}{4}(\\sqrt{6} - \\sqrt{2})',
        },
      ],
      ans: '\\frac{1}{4}(\\sqrt{6} - \\sqrt{2})',
    },
    {
      num: 5,
      q: 'মান নির্ণয় করো: $\\tan 15^\\circ$',
      given: 'প্রদত্ত কোণ $= 15^\\circ$।',
      logic: '$15^\\circ = 45^\\circ - 30^\\circ$ ধরে $\\tan(A - B)$ সূত্র বসাব, তারপর হরের অনুবন্ধী $(\\sqrt{3} - 1)$ দিয়ে লব ও হরকে গুণ করে সরল করব।',
      steps: [
        {
          note: 'ধাপ ১ — $\\tan(A - B) = \\frac{\\tan A - \\tan B}{1 + \\tan A\\tan B}$ সূত্র বসাই:',
          tex: '\\tan 15^\\circ = \\tan(45^\\circ - 30^\\circ) = \\frac{\\tan 45^\\circ - \\tan 30^\\circ}{1 + \\tan 45^\\circ\\tan 30^\\circ}',
        },
        {
          note: 'ধাপ ২ — $\\tan 45^\\circ = 1$ এবং $\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$ বসিয়ে লব ও হরে $\\sqrt{3}$ ল.সা.গু করি:',
          tex: '= \\frac{1 - \\frac{1}{\\sqrt{3}}}{1 + 1\\cdot\\frac{1}{\\sqrt{3}}} = \\frac{\\frac{\\sqrt{3} - 1}{\\sqrt{3}}}{\\frac{\\sqrt{3} + 1}{\\sqrt{3}}} = \\frac{\\sqrt{3} - 1}{\\sqrt{3} + 1}',
        },
        {
          note: 'ধাপ ৩ — হর থেকে রুট সরাতে লব ও হরকে $(\\sqrt{3} - 1)$ দিয়ে গুণ করি:',
          tex: '= \\frac{(\\sqrt{3} - 1)^2}{(\\sqrt{3})^2 - 1^2} = \\frac{3 - 2\\sqrt{3} + 1}{3 - 1} = \\frac{4 - 2\\sqrt{3}}{2} = \\frac{2(2 - \\sqrt{3})}{2} = 2 - \\sqrt{3}',
        },
      ],
      ans: '2 - \\sqrt{3}',
    },
    {
      num: 6,
      q: 'মান নির্ণয় করো: $\\sin 195^\\circ$',
      given: 'প্রদত্ত কোণ $= 195^\\circ$ (৩য় চতুর্ভাগে অবস্থিত)।',
      logic: 'এটি দুটি উপায়ে করা যায়—সবচেয়ে সহজ হলো $195^\\circ = 180^\\circ + 15^\\circ$ লিখে $-\\sin 15^\\circ$ বানানো, অথবা $135^\\circ + 60^\\circ$ লেখা।',
      steps: [
        {
          note: 'ধাপ ১ — $195^\\circ = 180^\\circ + 15^\\circ$ (৩য় চতুর্ভাগে $\\sin$ ঋণাত্মক, $180^\\circ$ জোড় গুণিতক):',
          tex: '\\sin 195^\\circ = \\sin(180^\\circ + 15^\\circ) = -\\sin 15^\\circ',
        },
        {
          note: 'ধাপ ২ — $\\sin 15^\\circ = \\sin(45^\\circ - 30^\\circ)$ সূত্র বিস্তার করি:',
          tex: '= -(\\sin 45^\\circ\\cos 30^\\circ - \\cos 45^\\circ\\sin 30^\\circ) = -\\left(\\frac{1}{\\sqrt{2}}\\cdot\\frac{\\sqrt{3}}{2} - \\frac{1}{\\sqrt{2}}\\cdot\\frac{1}{2}\\right)',
        },
        {
          note: 'ধাপ ৩ — মাইনাস ভেতরে গুণ করে সাজিয়ে লিখি:',
          tex: '= -\\left(\\frac{\\sqrt{3} - 1}{2\\sqrt{2}}\\right) = \\frac{1 - \\sqrt{3}}{2\\sqrt{2}} = \\frac{\\sqrt{2} - \\sqrt{6}}{4}',
        },
      ],
      ans: '\\frac{1 - \\sqrt{3}}{2\\sqrt{2}}',
    },
    {
      num: 7,
      q: 'মান নির্ণয় করো: $\\cot 105^\\circ$',
      given: 'প্রদত্ত কোণ $= 105^\\circ$ (২য় চতুর্ভাগে, তাই উত্তর ঋণাত্মক আসবে)।',
      logic: '$105^\\circ = 60^\\circ + 45^\\circ$ ধরে $\\cot(A + B)$ সূত্র বসাব।',
      steps: [
        {
          note: 'ধাপ ১ — $\\cot(A + B) = \\frac{\\cot A\\cot B - 1}{\\cot B + \\cot A}$ সূত্র প্রয়োগ করি:',
          tex: '\\cot 105^\\circ = \\cot(60^\\circ + 45^\\circ) = \\frac{\\cot 60^\\circ\\cot 45^\\circ - 1}{\\cot 45^\\circ + \\cot 60^\\circ}',
        },
        {
          note: 'ধাপ ২ — $\\cot 60^\\circ = \\frac{1}{\\sqrt{3}}$ এবং $\\cot 45^\\circ = 1$ বসিয়ে ল.সা.গু করি:',
          tex: '= \\frac{\\frac{1}{\\sqrt{3}}\\cdot 1 - 1}{1 + \\frac{1}{\\sqrt{3}}} = \\frac{\\frac{1 - \\sqrt{3}}{\\sqrt{3}}}{\\frac{\\sqrt{3} + 1}{\\sqrt{3}}} = \\frac{1 - \\sqrt{3}}{1 + \\sqrt{3}}',
        },
        {
          note: 'ধাপ ৩ — করণী নিরসন করতে চাইলে লব ও হরকে $(\\sqrt{3} - 1)$ দিয়ে গুণ করলে পাই:',
          tex: '= -\\frac{\\sqrt{3}-1}{\\sqrt{3}+1} = -(2 - \\sqrt{3}) = \\sqrt{3} - 2',
        },
      ],
      ans: '\\frac{1 - \\sqrt{3}}{1 + \\sqrt{3}} \\;\\text{বা}\\; \\sqrt{3} - 2',
    },
    {
      num: 8,
      q: '$A$ ও $B$ ধনাত্মক সূক্ষ্মকোণ এবং $\\cos A = \\frac{4}{5}, \\sin B = \\frac{5}{13}$ হলে $\\sin(A - B)$ ও $\\cos(A + B)$-এর মান নির্ণয় করো।',
      given: '$A, B$ ধনাত্মক সূক্ষ্মকোণ (অর্থাৎ উভয়ই ১ম চতুর্ভাগে, তাই সব অনুপাত ধনাত্মক!), $\\cos A = \\frac{4}{5}$ এবং $\\sin B = \\frac{5}{13}$।',
      logic: 'দুটি আলাদা সমকোণী ত্রিভুজ (অথবা $\\sin^2+\\cos^2=1$) থেকে $\\sin A$ ও $\\cos B$ বের করে সরাসরি $\\sin(A-B)$ এবং $\\cos(A+B)$-এর সূত্রে বসাব।',
      steps: [
        {
          note: 'ধাপ ১ — কোণ $A$-এর জন্য ($\\cos A = \\frac{4}{5}$, ত্রয়ী $(3,4,5)$):',
          tex: '\\sin A = \\sqrt{1 - \\cos^2 A} = \\sqrt{1 - \\left(\\frac{4}{5}\\right)^2} = \\sqrt{1 - \\frac{16}{25}} = \\sqrt{\\frac{9}{25}} = \\frac{3}{5}',
        },
        {
          note: 'ধাপ ২ — কোণ $B$-এর জন্য ($\\sin B = \\frac{5}{13}$, ত্রয়ী $(5,12,13)$):',
          tex: '\\cos B = \\sqrt{1 - \\sin^2 B} = \\sqrt{1 - \\left(\\frac{5}{13}\\right)^2} = \\sqrt{1 - \\frac{25}{169}} = \\sqrt{\\frac{144}{169}} = \\frac{12}{13}',
        },
        {
          note: 'ধাপ ৩ — $\\sin(A - B)$ নির্ণয় করি ($5 \\times 13 = 65$):',
          tex: '\\sin(A - B) = \\sin A\\cos B - \\cos A\\sin B = \\left(\\frac{3}{5}\\times\\frac{12}{13}\\right) - \\left(\\frac{4}{5}\\times\\frac{5}{13}\\right) = \\frac{36}{65} - \\frac{20}{65} = \\frac{16}{65}',
        },
        {
          note: 'ধাপ ৪ — $\\cos(A + B)$ নির্ণয় করি (ভেতরে $+$ থাকলে ডানে $-$ বসে!):',
          tex: '\\cos(A + B) = \\cos A\\cos B - \\sin A\\sin B = \\left(\\frac{4}{5}\\times\\frac{12}{13}\\right) - \\left(\\frac{3}{5}\\times\\frac{5}{13}\\right) = \\frac{48}{65} - \\frac{15}{65} = \\frac{33}{65}',
        },
      ],
      ans: '\\sin(A-B) = \\frac{16}{65}, \\qquad \\cos(A+B) = \\frac{33}{65}',
    },
    {
      num: 9,
      q: '$A$ ও $B$ ধনাত্মক সূক্ষ্মকোণ এবং $\\tan A = \\frac{2}{11}, \\tan B = \\frac{7}{24}$ হলে $\\cot(A - B)$ এবং $\\tan(A + B)$-এর মান নির্ণয় করো।',
      given: '$\\tan A = \\frac{2}{11}$ এবং $\\tan B = \\frac{7}{24}$।',
      logic: '$\\cot(A - B)$-কে সরাসরি $\\frac{1}{\\tan(A-B)} = \\frac{1 + \\tan A\\tan B}{\\tan A - \\tan B}$ দিয়ে করলে $\\cot$ সূত্রে চিহ্ন ভুল হওয়ার কোনো ঝুঁকিই থাকে না!',
      steps: [
        {
          note: 'ধাপ ১ — $\\cot(A - B) = \\frac{1}{\\tan(A-B)} = \\frac{1 + \\tan A\\tan B}{\\tan A - \\tan B}$-এ মান বসাই ($11 \\times 24 = 264$):',
          tex: '\\cot(A - B) = \\frac{1 + \\frac{2}{11}\\cdot\\frac{7}{24}}{\\frac{2}{11} - \\frac{7}{24}} = \\frac{1 + \\frac{14}{264}}{\\frac{48 - 77}{264}}',
        },
        {
          note: 'ধাপ ২ — লবে ল.সা.গু $264$ নিয়ে উভয় হরের $264$ কাটাকাটি করি:',
          tex: '= \\frac{\\frac{264 + 14}{264}}{\\frac{-29}{264}} = \\frac{278}{-29} = -\\frac{278}{29}',
        },
        {
          note: 'ধাপ ৩ — এবার $\\tan(A + B) = \\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B}$-এ মান বসাই:',
          tex: '\\tan(A + B) = \\frac{\\frac{2}{11} + \\frac{7}{24}}{1 - \\frac{2}{11}\\cdot\\frac{7}{24}} = \\frac{\\frac{48 + 77}{264}}{\\frac{264 - 14}{264}} = \\frac{125}{250} = \\frac{1}{2}',
        },
      ],
      ans: '\\cot(A - B) = -\\frac{278}{29}, \\qquad \\tan(A + B) = \\frac{1}{2}',
    },
  ],
};

export const PATTERN_2 = {
  id: 'pattern-2',
  title: 'প্যাটার্ন ২: ছদ্মবেশী রিভার্স-সূত্র — ডিগ্রি-মিনিট ও মুখোশ খোলা (সমস্যা ১০–১৬)',
  signal: 'ডিগ্রি-মিনিটের অদ্ভুত কোণ (যেমন 78°19′, 11°41′) অথবা দুটি বড় গুণফল যোগ-বিয়োগ হয়ে থাকে।',
  action: 'মনে রাখো 1° = 60′, তাই 90° = 89°60′ এবং 180° = 179°60′। যে দুটি কোণের যোগফল 90° বা 180° (বা অন্তর 90°/360°), সেটির মুখোশ খুললেই উল্টো যৌগিক সূত্র মিলে যাবে!',
  trap: 'মিনিট যোগ-বিয়োগ করার সময় 60′ = 1° না ধরে ভুলে দশমিকের মতো 100 ধরে ফেলা, অথবা 90°+θ-এ cos-এর মাইনাস চিহ্ন বাদ দেওয়া।',
  formulas: [
    {
      tex: "1^\\circ = 60', \\qquad 90^\\circ = 89^\\circ 60', \\qquad 180^\\circ = 179^\\circ 60'",
      note: 'ডিগ্রি-মিনিটের মুখোশ খোলার চাবি',
    },
  ],
  problems: [
    {
      num: 10,
      q: "মান নির্ণয় করো: $\\cos 17^\\circ 40'\\sin 77^\\circ 40' + \\cos 107^\\circ 40'\\sin 12^\\circ 20'$",
      given: "প্রথম পদে $17^\\circ 40'$ ও $77^\\circ 40'$; দ্বিতীয় পদে $107^\\circ 40'$ ও $12^\\circ 20'$ আছে।",
      logic: "লক্ষ করো: $107^\\circ 40' = 90^\\circ + 17^\\circ 40'$ এবং $12^\\circ 20' + 77^\\circ 40' = 89^\\circ 60' = 90^\\circ$! দ্বিতীয় পদের কোণ দুটির মুখোশ খুললেই সরাসরি $\\sin(A - B)$ সূত্র চলে আসবে!",
      steps: [
        {
          note: "ধাপ ১ — দ্বিতীয় পদের কোণ দুটিকে $90^\\circ$-এর মাধ্যমে ভেঙে দেখি ($89^\\circ 60' - 77^\\circ 40' = 12^\\circ 20'$):",
          tex: "\\cos 107^\\circ 40' = \\cos(90^\\circ + 17^\\circ 40') = -\\sin 17^\\circ 40' \\quad [\\text{২য় ঘরে }\\cos\\text{ ঋণাত্মক}]",
        },
        {
          note: "একইভাবে $\\sin 12^\\circ 20'$ রূপান্তর করি:",
          tex: "\\sin 12^\\circ 20' = \\sin(90^\\circ - 77^\\circ 40') = \\cos 77^\\circ 40'",
        },
        {
          note: "ধাপ ২ — মান দুটি মূল রাশিতে বসিয়ে সাজিয়ে লিখি:",
          tex: "= \\sin 77^\\circ 40'\\cos 17^\\circ 40' + (-\\sin 17^\\circ 40')(\\cos 77^\\circ 40') = \\sin 77^\\circ 40'\\cos 17^\\circ 40' - \\cos 77^\\circ 40'\\sin 17^\\circ 40'",
        },
        {
          note: "ধাপ ৩ — উল্টো সূত্র $\\sin A\\cos B - \\cos A\\sin B = \\sin(A - B)$ প্রয়োগ করি:",
          tex: "= \\sin(77^\\circ 40' - 17^\\circ 40') = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}",
        },
      ],
      ans: '\\frac{\\sqrt{3}}{2}',
    },
    {
      num: 11,
      q: "মান নির্ণয় করো: $\\sin 78^\\circ 19'\\cos 18^\\circ 19' - \\sin 11^\\circ 41'\\sin 18^\\circ 19'$",
      given: "কোণগুলো হলো $78^\\circ 19'$, $18^\\circ 19'$ এবং $11^\\circ 41'$।",
      logic: "দুই পদেই $18^\\circ 19'$ কমন আছে! আর বাকি কোণ দুটির যোগফল $78^\\circ 19' + 11^\\circ 41' = 89^\\circ 60' = 90^\\circ$। তাই $\\sin 11^\\circ 41'$-কে $\\cos 78^\\circ 19'$ বানালেই $\\sin(A - B)$ মিলে যাবে!",
      steps: [
        {
          note: "ধাপ ১ — $11^\\circ 41' = 89^\\circ 60' - 78^\\circ 19' = 90^\\circ - 78^\\circ 19'$:",
          tex: "\\sin 11^\\circ 41' = \\sin(90^\\circ - 78^\\circ 19') = \\cos 78^\\circ 19'",
        },
        {
          note: "ধাপ ২ — মূল রাশিতে বসিয়ে $\\sin(A - B)$ সূত্র প্রয়োগ করি:",
          tex: "= \\sin 78^\\circ 19'\\cos 18^\\circ 19' - \\cos 78^\\circ 19'\\sin 18^\\circ 19' = \\sin(78^\\circ 19' - 18^\\circ 19') = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}",
        },
      ],
      ans: '\\frac{\\sqrt{3}}{2}',
    },
    {
      num: 12,
      q: "মান নির্ণয় করো: $\\cos 30^\\circ 32'\\cos 29^\\circ 28' - \\sin 149^\\circ 28'\\sin 29^\\circ 28'$",
      given: "দুই পদেই $29^\\circ 28'$ কমন; বাকি দুটি কোণ $30^\\circ 32'$ এবং $149^\\circ 28'$।",
      logic: "যোগ করে দেখো: $149^\\circ 28' + 30^\\circ 32' = 179^\\circ 60' = 180^\\circ$! তাই $\\sin 149^\\circ 28' = \\sin(180^\\circ - 30^\\circ 32') = +\\sin 30^\\circ 32'$ বসালেই $\\cos(A + B)$ সূত্র!",
      steps: [
        {
          note: "ধাপ ১ — $149^\\circ 28' = 179^\\circ 60' - 30^\\circ 32' = 180^\\circ - 30^\\circ 32'$ (২য় চতুর্ভাগে $\\sin$ ধনাত্মক):",
          tex: "\\sin 149^\\circ 28' = \\sin(180^\\circ - 30^\\circ 32') = +\\sin 30^\\circ 32'",
        },
        {
          note: "ধাপ ২ — মূল রাশিতে বসিয়ে উল্টো $\\cos(A + B)$ সূত্র লাগাই ($30^\\circ 32' + 29^\\circ 28' = 59^\\circ 60' = 60^\\circ$):",
          tex: "= \\cos 30^\\circ 32'\\cos 29^\\circ 28' - \\sin 30^\\circ 32'\\sin 29^\\circ 28' = \\cos(30^\\circ 32' + 29^\\circ 28') = \\cos 60^\\circ = \\frac{1}{2}",
        },
      ],
      ans: '\\frac{1}{2}',
    },
    {
      num: 13,
      q: "মান নির্ণয় করো: $\\frac{\\tan 65^\\circ 35' - \\cot 69^\\circ 25'}{1 + \\tan 65^\\circ 35'\\cot 69^\\circ 25'}$",
      given: "ভগ্নাংশের ভেতর $\\tan 65^\\circ 35'$ এবং $\\cot 69^\\circ 25'$ রয়েছে।",
      logic: "রাশিটির চেহারা হুবহু $\\frac{\\tan A - \\tan B}{1 + \\tan A\\tan B} = \\tan(A - B)$-এর মতো—শুধু $\\cot 69^\\circ 25'$-কে $\\tan(90^\\circ - 69^\\circ 25')$-এ বদলে নিলেই কাজ শেষ!",
      steps: [
        {
          note: "ধাপ ১ — $90^\\circ - 69^\\circ 25' = 89^\\circ 60' - 69^\\circ 25' = 20^\\circ 35'$:",
          tex: "\\cot 69^\\circ 25' = \\cot(90^\\circ - 20^\\circ 35') = \\tan 20^\\circ 35'",
        },
        {
          note: "ধাপ ২ — মূল রাশিতে বসিয়ে $\\tan(A - B)$ সূত্র বসাই ($65^\\circ 35' - 20^\\circ 35' = 45^\\circ$):",
          tex: "= \\frac{\\tan 65^\\circ 35' - \\tan 20^\\circ 35'}{1 + \\tan 65^\\circ 35'\\tan 20^\\circ 35'} = \\tan(65^\\circ 35' - 20^\\circ 35') = \\tan 45^\\circ = 1",
        },
      ],
      ans: '1',
    },
    {
      num: 14,
      q: "মান নির্ণয় করো: $\\sin 28^\\circ 32'\\sin 88^\\circ 32' + \\sin 61^\\circ 28'\\sin 1^\\circ 28'$",
      given: "সবগুলো অনুপাতই $\\sin$ আকারে দেওয়া আছে।",
      logic: "লক্ষ করো: $88^\\circ 32' + 1^\\circ 28' = 89^\\circ 60' = 90^\\circ$ এবং $61^\\circ 28' + 28^\\circ 32' = 89^\\circ 60' = 90^\\circ$! বড় কোণ দুটিকে $(90^\\circ - \\theta)$ লিখলেই $\\sin A\\cos B + \\cos A\\sin B = \\sin(A + B)$ চলে আসবে!",
      steps: [
        {
          note: "ধাপ ১ — বড় দুটি কোণকে $(90^\\circ - \\theta)$ দিয়ে $\\cos$-এ রূপান্তর করি:",
          tex: "\\sin 88^\\circ 32' = \\sin(90^\\circ - 1^\\circ 28') = \\cos 1^\\circ 28', \\qquad \\sin 61^\\circ 28' = \\sin(90^\\circ - 28^\\circ 32') = \\cos 28^\\circ 32'",
        },
        {
          note: "ধাপ ২ — মান দুটি বসিয়ে $\\sin(A + B)$ সূত্র প্রয়োগ করি ($28^\\circ 32' + 1^\\circ 28' = 29^\\circ 60' = 30^\\circ$):",
          tex: "= \\sin 28^\\circ 32'\\cos 1^\\circ 28' + \\cos 28^\\circ 32'\\sin 1^\\circ 28' = \\sin(28^\\circ 32' + 1^\\circ 28') = \\sin 30^\\circ = \\frac{1}{2}",
        },
      ],
      ans: '\\frac{1}{2}',
    },
    {
      num: 15,
      q: 'প্রমাণ করো: $\\cos(x - 60^\\circ)\\cos(x - 30^\\circ) - \\sin(x - 60^\\circ)\\sin(x + 330^\\circ) = \\sin 2x$',
      given: 'প্রথম পদে $(x - 60^\\circ)$ ও $(x - 30^\\circ)$; দ্বিতীয় পদে $(x - 60^\\circ)$ ও $(x + 330^\\circ)$ আছে।',
      logic: 'লক্ষ করো, $x + 330^\\circ = 360^\\circ + (x - 30^\\circ)$! অর্থাৎ $(x + 330^\\circ)$ আসলে $(x - 30^\\circ)$-এর ছদ্মবেশ! বসালেই সরাসরি $\\cos(A + B)$ সূত্র!',
      steps: [
        {
          note: 'ধাপ ১ — $x + 330^\\circ$-কে $360^\\circ$-এর মাধ্যমে ভেঙে মুখোশ খুলি:',
          tex: '\\sin(x + 330^\\circ) = \\sin\\{360^\\circ + (x - 30^\\circ)\\} = \\sin(x - 30^\\circ)',
        },
        {
          note: 'ধাপ ২ — বামপক্ষে বসিয়ে $\\cos A\\cos B - \\sin A\\sin B = \\cos(A + B)$ সূত্র লাগাই:',
          tex: '\\text{বামপক্ষ} = \\cos(x - 60^\\circ)\\cos(x - 30^\\circ) - \\sin(x - 60^\\circ)\\sin(x - 30^\\circ) = \\cos\\{(x - 60^\\circ) + (x - 30^\\circ)\\}',
        },
        {
          note: 'ধাপ ৩ — ভেতরে যোগ করে পাই $\\cos(2x - 90^\\circ)$; মাইনাস কমন নিয়ে $\\cos(-\\theta) = \\cos\\theta$ বসাই:',
          tex: '= \\cos(2x - 90^\\circ) = \\cos\\{-(90^\\circ - 2x)\\} = \\cos(90^\\circ - 2x) = \\sin 2x = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\sin 2x \\;(\\text{প্রমাণিত})',
    },
    {
      num: 16,
      q: 'প্রমাণ করো: $\\sin x\\sin(x + 30^\\circ) + \\cos x\\sin(x + 120^\\circ) = \\frac{\\sqrt{3}}{2}$',
      given: 'কোণগুলোর মধ্যে $(x + 30^\\circ)$ এবং $(x + 120^\\circ)$ আছে, যাদের অন্তর ঠিক $90^\\circ$!',
      logic: '$(x + 120^\\circ) = 90^\\circ + (x + 30^\\circ)$ বসালেই $\\sin$ বদলে $\\cos(x + 30^\\circ)$ হয়ে যাবে, তখন সরাসরি $\\cos(A - B)$ সূত্র!',
      steps: [
        {
          note: 'ধাপ ১ — $\\sin(x + 120^\\circ)$-এর মুখোশ খুলি (২য় চতুর্ভাগে $\\sin$ ধনাত্মক, $90^\\circ$ বিজোড়):',
          tex: '\\sin(x + 120^\\circ) = \\sin\\{90^\\circ + (x + 30^\\circ)\\} = +\\cos(x + 30^\\circ)',
        },
        {
          note: 'ধাপ ২ — বামপক্ষে বসিয়ে সাজিয়ে $\\cos A\\cos B + \\sin A\\sin B = \\cos(A - B)$ সূত্র বসাই:',
          tex: '\\text{বামপক্ষ} = \\cos(x + 30^\\circ)\\cos x + \\sin(x + 30^\\circ)\\sin x = \\cos\\{(x + 30^\\circ) - x\\} = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2} = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\frac{\\sqrt{3}}{2} \\;(\\text{প্রমাণিত})',
    },
  ],
};
