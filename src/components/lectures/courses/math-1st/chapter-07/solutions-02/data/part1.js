export const PATTERN_1 = {
  "id": "pattern-1",
  "gate": "গেট ১ · মান নির্ণয়",
  "title": "প্যাটার্ন ১: একক অচেনা কোণ ও জোড়া-ত্রিভুজ মান নির্ণয় (সমস্যা ১–৯)",
  "litmusTest": "প্রশ্নটি \"মান নির্ণয় করো\" এবং (ক) কোণটি ১৫°-এর বিজোড় গুণিতক (15°, 75°, 105°, 195°, 375°), অথবা (খ) দুটি কোণের ভগ্নাংশ মান দিয়ে যৌগিক কোণের মান চেয়েছে।",
  "signal": "একক অচেনা কোণ (15°, 75°, 105°, 195°, 375°) অথবা দুটি সূক্ষ্মকোণ A ও B-এর দুটি ভগ্নাংশ অনুপাত।",
  "action": "(ক) ১৮০°/৩৬০° ছাটাই করে 45° ± 30° বা 60° + 45° ভেঙে সূত্র বসাও (করণী নিরসন করো); (খ) দুটি সমকোণী ত্রিভুজ এঁকে বাকি অনুপাত বের করে সরাসরি সূত্রে বসাও।",
  "trap": "cos(A − B)-এর মাঝে ভুলে মাইনাস লেখা, অথবা cot(A − B)-এর হরে (cot B − cot A)-এর বদলে (cot A − cot B) লেখা।",
  "formulas": [
    {
      "tex": "\\sin(A\\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B, \\qquad \\cos(A\\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B",
      "note": "sin চিহ্ন ঠিক রাখে; cos চিহ্ন উল্টে দেয়"
    },
    {
      "tex": "\\tan(A\\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}, \\qquad \\cot(A-B) = \\frac{\\cot A\\cot B + 1}{\\cot B - \\cot A}",
      "note": "cot(A − B)-এর নিচে আগে cot B, পরে cot A"
    }
  ],
  "problems": [
    {
      "num": 1,
      "q": "মান নির্ণয় করো: $\\cos 15^\\circ$",
      "given": "প্রদত্ত কোণ $= 15^\\circ$ (যা আদর্শ কোণ নয়)।",
      "logic": "$15^\\circ$-কে দুটি পরিচিত আদর্শ কোণের বিয়োগফল $45^\\circ - 30^\\circ$ লিখে $\\cos(A - B)$ সূত্র প্রয়োগ করব।",
      "steps": [
        {
          "note": "ধাপ ১ — $15^\\circ = 45^\\circ - 30^\\circ$ লিখে $\\cos(A - B) = \\cos A\\cos B + \\sin A\\sin B$ সূত্র বসাই (সতর্কতা: $\\cos$ ভেতরের $-$ চিহ্নকে $+$ করে দেয়!):",
          "tex": "\\cos 15^\\circ = \\cos(45^\\circ - 30^\\circ) = \\cos 45^\\circ\\cos 30^\\circ + \\sin 45^\\circ\\sin 30^\\circ"
        },
        {
          "note": "ধাপ ২ — আদর্শ মান বসাই ($\\cos 45^\\circ = \\sin 45^\\circ = \\frac{1}{\\sqrt{2}}$, $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$, $\\sin 30^\\circ = \\frac{1}{2}$):",
          "tex": "= \\left(\\frac{1}{\\sqrt{2}} \\times \\frac{\\sqrt{3}}{2}\\right) + \\left(\\frac{1}{\\sqrt{2}} \\times \\frac{1}{2}\\right) = \\frac{\\sqrt{3}}{2\\sqrt{2}} + \\frac{1}{2\\sqrt{2}}"
        },
        {
          "note": "ধাপ ৩ — সমহর $2\\sqrt{2}$ ল.সা.গু নিয়ে যোগ করি (করণী নিরসনের জন্য লব ও হরকে $\\sqrt{2}$ দিয়ে গুণ করলেও চলে):",
          "tex": "= \\frac{\\sqrt{3} + 1}{2\\sqrt{2}} = \\frac{\\sqrt{2}(\\sqrt{3}+1)}{2\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}"
        }
      ],
      "ans": "\\frac{\\sqrt{3}+1}{2\\sqrt{2}} \\;\\text{বা}\\; \\frac{\\sqrt{6}+\\sqrt{2}}{4}"
    },
    {
      "num": 2,
      "q": "মান নির্ণয় করো: $\\sin 105^\\circ$",
      "given": "প্রদত্ত কোণ $= 105^\\circ$।",
      "logic": "$105^\\circ = 60^\\circ + 45^\\circ$ লিখে $\\sin(A + B)$ সূত্র বসাব, তারপর হর থেকে $\\sqrt{2}$ সরাতে লব ও হরকে $\\sqrt{2}$ দিয়ে গুণ করব।",
      "steps": [
        {
          "note": "ধাপ ১ — $105^\\circ$-কে $60^\\circ + 45^\\circ$ ভেঙে $\\sin(A + B) = \\sin A\\cos B + \\cos A\\sin B$ বসাই:",
          "tex": "\\sin 105^\\circ = \\sin(60^\\circ + 45^\\circ) = \\sin 60^\\circ\\cos 45^\\circ + \\cos 60^\\circ\\sin 45^\\circ"
        },
        {
          "note": "ধাপ ২ — আদর্শ মান বসাই:",
          "tex": "= \\frac{\\sqrt{3}}{2}\\cdot\\frac{1}{\\sqrt{2}} + \\frac{1}{2}\\cdot\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{3}}{2\\sqrt{2}} + \\frac{1}{2\\sqrt{2}} = \\frac{\\sqrt{3} + 1}{2\\sqrt{2}}"
        },
        {
          "note": "ধাপ ৩ — করণী নিরসনের জন্য লব ও হরকে $\\sqrt{2}$ দিয়ে গুণ করি ($\\sqrt{2}\\cdot\\sqrt{2} = 2$, তাই $2\\sqrt{2}\\cdot\\sqrt{2} = 4$):",
          "tex": "= \\frac{\\sqrt{2}(\\sqrt{3} + 1)}{2\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}"
        }
      ],
      "ans": "\\frac{\\sqrt{6} + \\sqrt{2}}{4}"
    },
    {
      "num": 3,
      "q": "মান নির্ণয় করো: $\\csc 375^\\circ$",
      "given": "প্রদত্ত কোণ $= 375^\\circ$ (যা $360^\\circ$-এর বড়)।",
      "logic": "আগে $360^\\circ$ ছাটাই করে $\\csc 15^\\circ = \\frac{1}{\\sin 15^\\circ}$ বানাব, তারপর $\\sin 15^\\circ$-এর মান বের করে উল্টে দিয়ে অনুবন্ধী $(\\sqrt{6}+\\sqrt{2})$ দিয়ে গুণ করব।",
      "steps": [
        {
          "note": "ধাপ ১ — পূর্ণ ঘূর্ণন $360^\\circ$ বাদ দিই এবং $\\csc\\theta = \\frac{1}{\\sin\\theta}$ লিখি:",
          "tex": "\\csc 375^\\circ = \\csc(360^\\circ + 15^\\circ) = \\csc 15^\\circ = \\frac{1}{\\sin 15^\\circ}"
        },
        {
          "note": "ধাপ ২ — $\\sin 15^\\circ = \\sin(45^\\circ - 30^\\circ)$ বের করি:",
          "tex": "\\sin 15^\\circ = \\sin 45^\\circ\\cos 30^\\circ - \\cos 45^\\circ\\sin 30^\\circ = \\frac{1}{\\sqrt{2}}\\cdot\\frac{\\sqrt{3}}{2} - \\frac{1}{\\sqrt{2}}\\cdot\\frac{1}{2} = \\frac{\\sqrt{3}-1}{2\\sqrt{2}} = \\frac{\\sqrt{6}-\\sqrt{2}}{4}"
        },
        {
          "note": "ধাপ ৩ — এবার উল্টে দিয়ে লব ও হরকে হরের অনুবন্ধী $(\\sqrt{6}+\\sqrt{2})$ দিয়ে গুণ করি ($a^2 - b^2 = 6 - 2 = 4$):",
          "tex": "\\csc 375^\\circ = \\frac{4}{\\sqrt{6} - \\sqrt{2}} = \\frac{4(\\sqrt{6} + \\sqrt{2})}{(\\sqrt{6}-\\sqrt{2})(\\sqrt{6}+\\sqrt{2})} = \\frac{4(\\sqrt{6}+\\sqrt{2})}{6 - 2} = \\frac{4(\\sqrt{6}+\\sqrt{2})}{4} = \\sqrt{6} + \\sqrt{2}"
        }
      ],
      "ans": "\\sqrt{6} + \\sqrt{2}"
    },
    {
      "num": 4,
      "q": "মান নির্ণয় করো: $\\cos 75^\\circ$",
      "given": "প্রদত্ত কোণ $= 75^\\circ$।",
      "logic": "$75^\\circ = 45^\\circ + 30^\\circ$ লিখে $\\cos(A+B)$ সূত্র প্রয়োগ করব।",
      "steps": [
        {
          "note": "ধাপ ১ — $\\cos(A + B) = \\cos A\\cos B - \\sin A\\sin B$ বসাই (সতর্কতা: ভেতরে $+$ থাকলে ডানে $-$ বসে!):",
          "tex": "\\cos 75^\\circ = \\cos(45^\\circ + 30^\\circ) = \\cos 45^\\circ\\cos 30^\\circ - \\sin 45^\\circ\\sin 30^\\circ"
        },
        {
          "note": "ধাপ ২ — আদর্শ মান বসিয়ে বিয়োগ করি:",
          "tex": "= \\frac{1}{\\sqrt{2}}\\cdot\\frac{\\sqrt{3}}{2} - \\frac{1}{\\sqrt{2}}\\cdot\\frac{1}{2} = \\frac{\\sqrt{3} - 1}{2\\sqrt{2}}"
        },
        {
          "note": "ধাপ ৩ — লব ও হরকে $\\sqrt{2}$ দিয়ে গুণ করে করণী নিরসন করি:",
          "tex": "= \\frac{\\sqrt{2}(\\sqrt{3} - 1)}{2\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{\\sqrt{6} - \\sqrt{2}}{4} = \\frac{1}{4}(\\sqrt{6} - \\sqrt{2})"
        }
      ],
      "ans": "\\frac{1}{4}(\\sqrt{6} - \\sqrt{2})"
    },
    {
      "num": 5,
      "q": "মান নির্ণয় করো: $\\tan 15^\\circ$",
      "given": "প্রদত্ত কোণ $= 15^\\circ$।",
      "logic": "$15^\\circ = 45^\\circ - 30^\\circ$ ধরে $\\tan(A - B)$ সূত্র বসাব, তারপর হরের অনুবন্ধী $(\\sqrt{3} - 1)$ দিয়ে লব ও হরকে গুণ করে সরল করব।",
      "steps": [
        {
          "note": "ধাপ ১ — $\\tan(A - B) = \\frac{\\tan A - \\tan B}{1 + \\tan A\\tan B}$ সূত্র বসাই:",
          "tex": "\\tan 15^\\circ = \\tan(45^\\circ - 30^\\circ) = \\frac{\\tan 45^\\circ - \\tan 30^\\circ}{1 + \\tan 45^\\circ\\tan 30^\\circ}"
        },
        {
          "note": "ধাপ ২ — $\\tan 45^\\circ = 1$ এবং $\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$ বসিয়ে লব ও হরে $\\sqrt{3}$ ল.সা.গু করি:",
          "tex": "= \\frac{1 - \\frac{1}{\\sqrt{3}}}{1 + 1\\cdot\\frac{1}{\\sqrt{3}}} = \\frac{\\frac{\\sqrt{3} - 1}{\\sqrt{3}}}{\\frac{\\sqrt{3} + 1}{\\sqrt{3}}} = \\frac{\\sqrt{3} - 1}{\\sqrt{3} + 1}"
        },
        {
          "note": "ধাপ ৩ — হর থেকে রুট সরাতে লব ও হরকে $(\\sqrt{3} - 1)$ দিয়ে গুণ করি:",
          "tex": "= \\frac{(\\sqrt{3} - 1)^2}{(\\sqrt{3})^2 - 1^2} = \\frac{3 - 2\\sqrt{3} + 1}{3 - 1} = \\frac{4 - 2\\sqrt{3}}{2} = \\frac{2(2 - \\sqrt{3})}{2} = 2 - \\sqrt{3}"
        }
      ],
      "ans": "2 - \\sqrt{3}"
    },
    {
      "num": 6,
      "q": "মান নির্ণয় করো: $\\sin 195^\\circ$",
      "given": "প্রদত্ত কোণ $= 195^\\circ$ (৩য় চতুর্ভাগে অবস্থিত)।",
      "logic": "এটি দুটি উপায়ে করা যায়—সবচেয়ে সহজ হলো $195^\\circ = 180^\\circ + 15^\\circ$ লিখে $-\\sin 15^\\circ$ বানানো, অথবা $135^\\circ + 60^\\circ$ লেখা।",
      "steps": [
        {
          "note": "ধাপ ১ — $195^\\circ = 180^\\circ + 15^\\circ$ (৩য় চতুর্ভাগে $\\sin$ ঋণাত্মক, $180^\\circ$ জোড় গুণিতক):",
          "tex": "\\sin 195^\\circ = \\sin(180^\\circ + 15^\\circ) = -\\sin 15^\\circ"
        },
        {
          "note": "ধাপ ২ — $\\sin 15^\\circ = \\sin(45^\\circ - 30^\\circ)$ সূত্র বিস্তার করি:",
          "tex": "= -(\\sin 45^\\circ\\cos 30^\\circ - \\cos 45^\\circ\\sin 30^\\circ) = -\\left(\\frac{1}{\\sqrt{2}}\\cdot\\frac{\\sqrt{3}}{2} - \\frac{1}{\\sqrt{2}}\\cdot\\frac{1}{2}\\right)"
        },
        {
          "note": "ধাপ ৩ — মাইনাস ভেতরে গুণ করে সাজিয়ে লিখি:",
          "tex": "= -\\left(\\frac{\\sqrt{3} - 1}{2\\sqrt{2}}\\right) = \\frac{1 - \\sqrt{3}}{2\\sqrt{2}} = \\frac{\\sqrt{2} - \\sqrt{6}}{4}"
        }
      ],
      "ans": "\\frac{1 - \\sqrt{3}}{2\\sqrt{2}}"
    },
    {
      "num": 7,
      "q": "মান নির্ণয় করো: $\\cot 105^\\circ$",
      "given": "প্রদত্ত কোণ $= 105^\\circ$ (২য় চতুর্ভাগে, তাই উত্তর ঋণাত্মক আসবে)।",
      "logic": "$105^\\circ = 60^\\circ + 45^\\circ$ ধরে $\\cot(A + B)$ সূত্র বসাব।",
      "steps": [
        {
          "note": "ধাপ ১ — $\\cot(A + B) = \\frac{\\cot A\\cot B - 1}{\\cot B + \\cot A}$ সূত্র প্রয়োগ করি:",
          "tex": "\\cot 105^\\circ = \\cot(60^\\circ + 45^\\circ) = \\frac{\\cot 60^\\circ\\cot 45^\\circ - 1}{\\cot 45^\\circ + \\cot 60^\\circ}"
        },
        {
          "note": "ধাপ ২ — $\\cot 60^\\circ = \\frac{1}{\\sqrt{3}}$ এবং $\\cot 45^\\circ = 1$ বসিয়ে ল.সা.গু করি:",
          "tex": "= \\frac{\\frac{1}{\\sqrt{3}}\\cdot 1 - 1}{1 + \\frac{1}{\\sqrt{3}}} = \\frac{\\frac{1 - \\sqrt{3}}{\\sqrt{3}}}{\\frac{\\sqrt{3} + 1}{\\sqrt{3}}} = \\frac{1 - \\sqrt{3}}{1 + \\sqrt{3}}"
        },
        {
          "note": "ধাপ ৩ — করণী নিরসন করতে চাইলে লব ও হরকে $(\\sqrt{3} - 1)$ দিয়ে গুণ করলে পাই:",
          "tex": "= -\\frac{\\sqrt{3}-1}{\\sqrt{3}+1} = -(2 - \\sqrt{3}) = \\sqrt{3} - 2"
        }
      ],
      "ans": "\\frac{1 - \\sqrt{3}}{1 + \\sqrt{3}} \\;\\text{বা}\\; \\sqrt{3} - 2"
    },
    {
      "num": 8,
      "q": "$A$ ও $B$ ধনাত্মক সূক্ষ্মকোণ এবং $\\cos A = \\frac{4}{5}, \\sin B = \\frac{5}{13}$ হলে $\\sin(A - B)$ ও $\\cos(A + B)$-এর মান নির্ণয় করো।",
      "given": "$A, B$ ধনাত্মক সূক্ষ্মকোণ (অর্থাৎ উভয়ই ১ম চতুর্ভাগে, তাই সব অনুপাত ধনাত্মক!), $\\cos A = \\frac{4}{5}$ এবং $\\sin B = \\frac{5}{13}$।",
      "logic": "দুটি আলাদা সমকোণী ত্রিভুজ (অথবা $\\sin^2+\\cos^2=1$) থেকে $\\sin A$ ও $\\cos B$ বের করে সরাসরি $\\sin(A-B)$ এবং $\\cos(A+B)$-এর সূত্রে বসাব।",
      "steps": [
        {
          "note": "ধাপ ১ — কোণ $A$-এর জন্য ($\\cos A = \\frac{4}{5}$, ত্রয়ী $(3,4,5)$):",
          "tex": "\\sin A = \\sqrt{1 - \\cos^2 A} = \\sqrt{1 - \\left(\\frac{4}{5}\\right)^2} = \\sqrt{1 - \\frac{16}{25}} = \\sqrt{\\frac{9}{25}} = \\frac{3}{5}"
        },
        {
          "note": "ধাপ ২ — কোণ $B$-এর জন্য ($\\sin B = \\frac{5}{13}$, ত্রয়ী $(5,12,13)$):",
          "tex": "\\cos B = \\sqrt{1 - \\sin^2 B} = \\sqrt{1 - \\left(\\frac{5}{13}\\right)^2} = \\sqrt{1 - \\frac{25}{169}} = \\sqrt{\\frac{144}{169}} = \\frac{12}{13}"
        },
        {
          "note": "ধাপ ৩ — $\\sin(A - B)$ নির্ণয় করি ($5 \\times 13 = 65$):",
          "tex": "\\sin(A - B) = \\sin A\\cos B - \\cos A\\sin B = \\left(\\frac{3}{5}\\times\\frac{12}{13}\\right) - \\left(\\frac{4}{5}\\times\\frac{5}{13}\\right) = \\frac{36}{65} - \\frac{20}{65} = \\frac{16}{65}"
        },
        {
          "note": "ধাপ ৪ — $\\cos(A + B)$ নির্ণয় করি (ভেতরে $+$ থাকলে ডানে $-$ বসে!):",
          "tex": "\\cos(A + B) = \\cos A\\cos B - \\sin A\\sin B = \\left(\\frac{4}{5}\\times\\frac{12}{13}\\right) - \\left(\\frac{3}{5}\\times\\frac{5}{13}\\right) = \\frac{48}{65} - \\frac{15}{65} = \\frac{33}{65}"
        }
      ],
      "ans": "\\sin(A-B) = \\frac{16}{65}, \\qquad \\cos(A+B) = \\frac{33}{65}"
    },
    {
      "num": 9,
      "q": "$A$ ও $B$ ধনাত্মক সূক্ষ্মকোণ এবং $\\tan A = \\frac{2}{11}, \\tan B = \\frac{7}{24}$ হলে $\\cot(A - B)$ এবং $\\tan(A + B)$-এর মান নির্ণয় করো।",
      "given": "$\\tan A = \\frac{2}{11}$ এবং $\\tan B = \\frac{7}{24}$।",
      "logic": "$\\cot(A - B)$-কে সরাসরি $\\frac{1}{\\tan(A-B)} = \\frac{1 + \\tan A\\tan B}{\\tan A - \\tan B}$ দিয়ে করলে $\\cot$ সূত্রে চিহ্ন ভুল হওয়ার কোনো ঝুঁকিই থাকে না!",
      "steps": [
        {
          "note": "ধাপ ১ — $\\cot(A - B) = \\frac{1}{\\tan(A-B)} = \\frac{1 + \\tan A\\tan B}{\\tan A - \\tan B}$-এ মান বসাই ($11 \\times 24 = 264$):",
          "tex": "\\cot(A - B) = \\frac{1 + \\frac{2}{11}\\cdot\\frac{7}{24}}{\\frac{2}{11} - \\frac{7}{24}} = \\frac{1 + \\frac{14}{264}}{\\frac{48 - 77}{264}}"
        },
        {
          "note": "ধাপ ২ — লবে ল.সা.গু $264$ নিয়ে উভয় হরের $264$ কাটাকাটি করি:",
          "tex": "= \\frac{\\frac{264 + 14}{264}}{\\frac{-29}{264}} = \\frac{278}{-29} = -\\frac{278}{29}"
        },
        {
          "note": "ধাপ ৩ — এবার $\\tan(A + B) = \\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B}$-এ মান বসাই:",
          "tex": "\\tan(A + B) = \\frac{\\frac{2}{11} + \\frac{7}{24}}{1 - \\frac{2}{11}\\cdot\\frac{7}{24}} = \\frac{\\frac{48 + 77}{264}}{\\frac{264 - 14}{264}} = \\frac{125}{250} = \\frac{1}{2}"
        }
      ],
      "ans": "\\cot(A - B) = -\\frac{278}{29}, \\qquad \\tan(A + B) = \\frac{1}{2}"
    }
  ]
};

export const PATTERN_2 = {
  "id": "pattern-2",
  "gate": "গেট ১ / ২ / ৩ · উল্টো সংকোচন",
  "title": "প্যাটার্ন ২: উল্টো-সূত্র সংকোচন ও মুখোশ খোলা (সমস্যা ১০–১৯)",
  "litmusTest": "রাশি বা শর্তে দুই জোড়া গুণফল (□·□ ± □·□) বা (tan A ± tan B)/(1 ∓ tan A tan B) কাঠামো আছে—এবং কোণগুলোর যোগ/অন্তর ঠিক 90° (89°60′), 180° (179°60′) বা 360° (অথবা শর্তটিই সরাসরি cos(α+β) = 1)।",
  "signal": "ডিগ্রি-মিনিটের অদ্ভুত কোণ, (x+120°)/(x+330°), cos α cos β − sin α sin β = 1, বা ভগ্নাংশে সরাসরি tan(A+B)-এর ডানপক্ষ।",
  "action": "কখনোই বিস্তার করবে না! আগে 90°/180°/360° দিয়ে একটি কোণের মুখোশ খোলো → তারপর বড় রাশিকে গুটিয়ে একক sin/cos/tan(A ± B) বানাও (যেমন α = −β বা tan α)।",
  "trap": "মিনিট যোগ-বিয়োগে 60′ = 1° ভুলে 100 ধরা, cos(90°+θ) = −sin θ-এর মাইনাস বাদ দেওয়া, অথবা সূত্রের ডানপক্ষ না চিনে অযথা বিস্তার করা।",
  "formulas": [
    {
      "tex": "1^\\circ = 60', \\qquad 90^\\circ = 89^\\circ 60', \\qquad 180^\\circ = 179^\\circ 60'",
      "note": "ডিগ্রি-মিনিটের মুখোশ খোলার চাবি"
    },
    {
      "tex": "\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = 1 \\implies \\cos(\\alpha+\\beta) = 1 \\implies \\alpha = -\\beta",
      "note": "লুকানো শর্ত গুটিয়ে ২ লাইনে সমাধান"
    }
  ],
  "problems": [
    {
      "num": 10,
      "q": "মান নির্ণয় করো: $\\cos 17^\\circ 40'\\sin 77^\\circ 40' + \\cos 107^\\circ 40'\\sin 12^\\circ 20'$",
      "given": "প্রথম পদে $17^\\circ 40'$ ও $77^\\circ 40'$; দ্বিতীয় পদে $107^\\circ 40'$ ও $12^\\circ 20'$ আছে।",
      "logic": "লক্ষ করো: $107^\\circ 40' = 90^\\circ + 17^\\circ 40'$ এবং $12^\\circ 20' + 77^\\circ 40' = 89^\\circ 60' = 90^\\circ$! দ্বিতীয় পদের কোণ দুটির মুখোশ খুললেই সরাসরি $\\sin(A - B)$ সূত্র চলে আসবে!",
      "steps": [
        {
          "note": "ধাপ ১ — দ্বিতীয় পদের কোণ দুটিকে $90^\\circ$-এর মাধ্যমে ভেঙে দেখি ($89^\\circ 60' - 77^\\circ 40' = 12^\\circ 20'$):",
          "tex": "\\cos 107^\\circ 40' = \\cos(90^\\circ + 17^\\circ 40') = -\\sin 17^\\circ 40' \\quad [\\text{২য় ঘরে }\\cos\\text{ ঋণাত্মক}]"
        },
        {
          "note": "একইভাবে $\\sin 12^\\circ 20'$ রূপান্তর করি:",
          "tex": "\\sin 12^\\circ 20' = \\sin(90^\\circ - 77^\\circ 40') = \\cos 77^\\circ 40'"
        },
        {
          "note": "ধাপ ২ — মান দুটি মূল রাশিতে বসিয়ে সাজিয়ে লিখি:",
          "tex": "= \\sin 77^\\circ 40'\\cos 17^\\circ 40' + (-\\sin 17^\\circ 40')(\\cos 77^\\circ 40') = \\sin 77^\\circ 40'\\cos 17^\\circ 40' - \\cos 77^\\circ 40'\\sin 17^\\circ 40'"
        },
        {
          "note": "ধাপ ৩ — উল্টো সূত্র $\\sin A\\cos B - \\cos A\\sin B = \\sin(A - B)$ প্রয়োগ করি:",
          "tex": "= \\sin(77^\\circ 40' - 17^\\circ 40') = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}"
        }
      ],
      "ans": "\\frac{\\sqrt{3}}{2}"
    },
    {
      "num": 11,
      "q": "মান নির্ণয় করো: $\\sin 78^\\circ 19'\\cos 18^\\circ 19' - \\sin 11^\\circ 41'\\sin 18^\\circ 19'$",
      "given": "কোণগুলো হলো $78^\\circ 19'$, $18^\\circ 19'$ এবং $11^\\circ 41'$।",
      "logic": "দুই পদেই $18^\\circ 19'$ কমন আছে! আর বাকি কোণ দুটির যোগফল $78^\\circ 19' + 11^\\circ 41' = 89^\\circ 60' = 90^\\circ$। তাই $\\sin 11^\\circ 41'$-কে $\\cos 78^\\circ 19'$ বানালেই $\\sin(A - B)$ মিলে যাবে!",
      "steps": [
        {
          "note": "ধাপ ১ — $11^\\circ 41' = 89^\\circ 60' - 78^\\circ 19' = 90^\\circ - 78^\\circ 19'$:",
          "tex": "\\sin 11^\\circ 41' = \\sin(90^\\circ - 78^\\circ 19') = \\cos 78^\\circ 19'"
        },
        {
          "note": "ধাপ ২ — মূল রাশিতে বসিয়ে $\\sin(A - B)$ সূত্র প্রয়োগ করি:",
          "tex": "= \\sin 78^\\circ 19'\\cos 18^\\circ 19' - \\cos 78^\\circ 19'\\sin 18^\\circ 19' = \\sin(78^\\circ 19' - 18^\\circ 19') = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}"
        }
      ],
      "ans": "\\frac{\\sqrt{3}}{2}"
    },
    {
      "num": 12,
      "q": "মান নির্ণয় করো: $\\cos 30^\\circ 32'\\cos 29^\\circ 28' - \\sin 149^\\circ 28'\\sin 29^\\circ 28'$",
      "given": "দুই পদেই $29^\\circ 28'$ কমন; বাকি দুটি কোণ $30^\\circ 32'$ এবং $149^\\circ 28'$।",
      "logic": "যোগ করে দেখো: $149^\\circ 28' + 30^\\circ 32' = 179^\\circ 60' = 180^\\circ$! তাই $\\sin 149^\\circ 28' = \\sin(180^\\circ - 30^\\circ 32') = +\\sin 30^\\circ 32'$ বসালেই $\\cos(A + B)$ সূত্র!",
      "steps": [
        {
          "note": "ধাপ ১ — $149^\\circ 28' = 179^\\circ 60' - 30^\\circ 32' = 180^\\circ - 30^\\circ 32'$ (২য় চতুর্ভাগে $\\sin$ ধনাত্মক):",
          "tex": "\\sin 149^\\circ 28' = \\sin(180^\\circ - 30^\\circ 32') = +\\sin 30^\\circ 32'"
        },
        {
          "note": "ধাপ ২ — মূল রাশিতে বসিয়ে উল্টো $\\cos(A + B)$ সূত্র লাগাই ($30^\\circ 32' + 29^\\circ 28' = 59^\\circ 60' = 60^\\circ$):",
          "tex": "= \\cos 30^\\circ 32'\\cos 29^\\circ 28' - \\sin 30^\\circ 32'\\sin 29^\\circ 28' = \\cos(30^\\circ 32' + 29^\\circ 28') = \\cos 60^\\circ = \\frac{1}{2}"
        }
      ],
      "ans": "\\frac{1}{2}"
    },
    {
      "num": 13,
      "q": "মান নির্ণয় করো: $\\frac{\\tan 65^\\circ 35' - \\cot 69^\\circ 25'}{1 + \\tan 65^\\circ 35'\\cot 69^\\circ 25'}$",
      "given": "ভগ্নাংশের ভেতর $\\tan 65^\\circ 35'$ এবং $\\cot 69^\\circ 25'$ রয়েছে।",
      "logic": "রাশিটির চেহারা হুবহু $\\frac{\\tan A - \\tan B}{1 + \\tan A\\tan B} = \\tan(A - B)$-এর মতো—শুধু $\\cot 69^\\circ 25'$-কে $\\tan(90^\\circ - 69^\\circ 25')$-এ বদলে নিলেই কাজ শেষ!",
      "steps": [
        {
          "note": "ধাপ ১ — $90^\\circ - 69^\\circ 25' = 89^\\circ 60' - 69^\\circ 25' = 20^\\circ 35'$:",
          "tex": "\\cot 69^\\circ 25' = \\cot(90^\\circ - 20^\\circ 35') = \\tan 20^\\circ 35'"
        },
        {
          "note": "ধাপ ২ — মূল রাশিতে বসিয়ে $\\tan(A - B)$ সূত্র বসাই ($65^\\circ 35' - 20^\\circ 35' = 45^\\circ$):",
          "tex": "= \\frac{\\tan 65^\\circ 35' - \\tan 20^\\circ 35'}{1 + \\tan 65^\\circ 35'\\tan 20^\\circ 35'} = \\tan(65^\\circ 35' - 20^\\circ 35') = \\tan 45^\\circ = 1"
        }
      ],
      "ans": "1"
    },
    {
      "num": 14,
      "q": "মান নির্ণয় করো: $\\sin 28^\\circ 32'\\sin 88^\\circ 32' + \\sin 61^\\circ 28'\\sin 1^\\circ 28'$",
      "given": "সবগুলো অনুপাতই $\\sin$ আকারে দেওয়া আছে।",
      "logic": "লক্ষ করো: $88^\\circ 32' + 1^\\circ 28' = 89^\\circ 60' = 90^\\circ$ এবং $61^\\circ 28' + 28^\\circ 32' = 89^\\circ 60' = 90^\\circ$! বড় কোণ দুটিকে $(90^\\circ - \\theta)$ লিখলেই $\\sin A\\cos B + \\cos A\\sin B = \\sin(A + B)$ চলে আসবে!",
      "steps": [
        {
          "note": "ধাপ ১ — বড় দুটি কোণকে $(90^\\circ - \\theta)$ দিয়ে $\\cos$-এ রূপান্তর করি:",
          "tex": "\\sin 88^\\circ 32' = \\sin(90^\\circ - 1^\\circ 28') = \\cos 1^\\circ 28', \\qquad \\sin 61^\\circ 28' = \\sin(90^\\circ - 28^\\circ 32') = \\cos 28^\\circ 32'"
        },
        {
          "note": "ধাপ ২ — মান দুটি বসিয়ে $\\sin(A + B)$ সূত্র প্রয়োগ করি ($28^\\circ 32' + 1^\\circ 28' = 29^\\circ 60' = 30^\\circ$):",
          "tex": "= \\sin 28^\\circ 32'\\cos 1^\\circ 28' + \\cos 28^\\circ 32'\\sin 1^\\circ 28' = \\sin(28^\\circ 32' + 1^\\circ 28') = \\sin 30^\\circ = \\frac{1}{2}"
        }
      ],
      "ans": "\\frac{1}{2}"
    },
    {
      "num": 15,
      "q": "প্রমাণ করো: $\\cos(x - 60^\\circ)\\cos(x - 30^\\circ) - \\sin(x - 60^\\circ)\\sin(x + 330^\\circ) = \\sin 2x$",
      "given": "প্রথম পদে $(x - 60^\\circ)$ ও $(x - 30^\\circ)$; দ্বিতীয় পদে $(x - 60^\\circ)$ ও $(x + 330^\\circ)$ আছে।",
      "logic": "লক্ষ করো, $x + 330^\\circ = 360^\\circ + (x - 30^\\circ)$! অর্থাৎ $(x + 330^\\circ)$ আসলে $(x - 30^\\circ)$-এর ছদ্মবেশ! বসালেই সরাসরি $\\cos(A + B)$ সূত্র!",
      "steps": [
        {
          "note": "ধাপ ১ — $x + 330^\\circ$-কে $360^\\circ$-এর মাধ্যমে ভেঙে মুখোশ খুলি:",
          "tex": "\\sin(x + 330^\\circ) = \\sin\\{360^\\circ + (x - 30^\\circ)\\} = \\sin(x - 30^\\circ)"
        },
        {
          "note": "ধাপ ২ — বামপক্ষে বসিয়ে $\\cos A\\cos B - \\sin A\\sin B = \\cos(A + B)$ সূত্র লাগাই:",
          "tex": "\\text{বামপক্ষ} = \\cos(x - 60^\\circ)\\cos(x - 30^\\circ) - \\sin(x - 60^\\circ)\\sin(x - 30^\\circ) = \\cos\\{(x - 60^\\circ) + (x - 30^\\circ)\\}"
        },
        {
          "note": "ধাপ ৩ — ভেতরে যোগ করে পাই $\\cos(2x - 90^\\circ)$; মাইনাস কমন নিয়ে $\\cos(-\\theta) = \\cos\\theta$ বসাই:",
          "tex": "= \\cos(2x - 90^\\circ) = \\cos\\{-(90^\\circ - 2x)\\} = \\cos(90^\\circ - 2x) = \\sin 2x = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "\\sin 2x \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 16,
      "q": "প্রমাণ করো: $\\sin x\\sin(x + 30^\\circ) + \\cos x\\sin(x + 120^\\circ) = \\frac{\\sqrt{3}}{2}$",
      "given": "কোণগুলোর মধ্যে $(x + 30^\\circ)$ এবং $(x + 120^\\circ)$ আছে, যাদের অন্তর ঠিক $90^\\circ$!",
      "logic": "$(x + 120^\\circ) = 90^\\circ + (x + 30^\\circ)$ বসালেই $\\sin$ বদলে $\\cos(x + 30^\\circ)$ হয়ে যাবে, তখন সরাসরি $\\cos(A - B)$ সূত্র!",
      "steps": [
        {
          "note": "ধাপ ১ — $\\sin(x + 120^\\circ)$-এর মুখোশ খুলি (২য় চতুর্ভাগে $\\sin$ ধনাত্মক, $90^\\circ$ বিজোড়):",
          "tex": "\\sin(x + 120^\\circ) = \\sin\\{90^\\circ + (x + 30^\\circ)\\} = +\\cos(x + 30^\\circ)"
        },
        {
          "note": "ধাপ ২ — বামপক্ষে বসিয়ে সাজিয়ে $\\cos A\\cos B + \\sin A\\sin B = \\cos(A - B)$ সূত্র বসাই:",
          "tex": "\\text{বামপক্ষ} = \\cos(x + 30^\\circ)\\cos x + \\sin(x + 30^\\circ)\\sin x = \\cos\\{(x + 30^\\circ) - x\\} = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2} = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "\\frac{\\sqrt{3}}{2} \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 17,
      "q": "যদি $\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = 1$ হয়, তবে দেখাও যে, $1 + \\cot\\alpha\\tan\\beta = 0$",
      "given": "$\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = 1$।",
      "logic": "বামপক্ষটি সরাসরি $\\cos(\\alpha + \\beta)$! তাই $\\cos(\\alpha + \\beta) = 1 = \\cos 0^\\circ \\implies \\alpha = -\\beta$ বসালেই ২ লাইনে প্রমাণ!",
      "steps": [
        {
          "note": "ধাপ ১ — প্রদত্ত শর্তের বামপক্ষে উল্টো $\\cos(\\alpha + \\beta)$ সূত্র বসাই:",
          "tex": "\\cos(\\alpha + \\beta) = 1 = \\cos 0^\\circ \\implies \\alpha + \\beta = 0 \\implies \\alpha = -\\beta"
        },
        {
          "note": "ধাপ ২ — বামপক্ষে $\\alpha = -\\beta$ বসিয়ে দিই ($\\cot(-\\beta) = -\\cot\\beta$):",
          "tex": "\\text{বামপক্ষ} = 1 + \\cot(-\\beta)\\tan\\beta = 1 - \\cot\\beta\\tan\\beta = 1 - 1 = 0 = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "0 \\;(\\text{দেখানো হলো})"
    },
    {
      "num": 18,
      "q": "$\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = 1$ হলে দেখাও যে, $\\sin\\alpha\\csc\\beta + \\cos\\alpha\\sec\\beta = 0$",
      "given": "$\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = 1$।",
      "logic": "সমস্যা ১৭-এর মতোই শর্ত থেকে $\\cos(\\alpha+\\beta) = 1 \\implies \\alpha = -\\beta$ বসিয়ে দিলেই বামপক্ষ $-1 + 1 = 0$!",
      "steps": [
        {
          "note": "ধাপ ১ — শর্ত থেকে পাই:",
          "tex": "\\cos(\\alpha + \\beta) = 1 = \\cos 0^\\circ \\implies \\alpha + \\beta = 0 \\implies \\alpha = -\\beta"
        },
        {
          "note": "ধাপ ২ — বামপক্ষে $\\alpha = -\\beta$ বসাই ($\\sin(-\\beta) = -\\sin\\beta$, $\\cos(-\\beta) = +\\cos\\beta$):",
          "tex": "\\text{বামপক্ষ} = \\sin(-\\beta)\\csc\\beta + \\cos(-\\beta)\\sec\\beta = (-\\sin\\beta)\\cdot\\frac{1}{\\sin\\beta} + (\\cos\\beta)\\cdot\\frac{1}{\\cos\\beta} = -1 + 1 = 0"
        }
      ],
      "ans": "0 \\;(\\text{দেখানো হলো})"
    },
    {
      "num": 19,
      "q": "যদি $\\sin\\alpha = \\frac{m^2 - n^2}{m^2 + n^2}$ হয়, তবে দেখাও যে, $\\frac{\\tan(\\alpha - \\beta) + \\tan\\beta}{1 - \\tan(\\alpha - \\beta)\\tan\\beta} = \\frac{m^2 - n^2}{2mn}$",
      "given": "$\\sin\\alpha = \\frac{m^2 - n^2}{m^2 + n^2}$।",
      "logic": "চোখ কান খোলা রাখো! বামপক্ষটি আসলে সরাসরি $\\tan(A + B) = \\tan\\{(\\alpha - \\beta) + \\beta\\} = \\tan\\alpha$! এরপর $\\sin\\alpha$ থেকে পিথাগোরাসে ভূমি $= 2mn$ বের করলেই ২ লাইনে প্রমাণ!",
      "steps": [
        {
          "note": "ধাপ ১ — বামপক্ষে $A = \\alpha - \\beta$ ও $B = \\beta$ ধরে উল্টো $\\tan(A + B)$ সূত্র প্রয়োগ করি:",
          "tex": "\\text{বামপক্ষ} = \\frac{\\tan(\\alpha - \\beta) + \\tan\\beta}{1 - \\tan(\\alpha - \\beta)\\tan\\beta} = \\tan\\{(\\alpha - \\beta) + \\beta\\} = \\tan\\alpha"
        },
        {
          "note": "ধাপ ২ — দেওয়া আছে $\\sin\\alpha = \\frac{m^2 - n^2}{m^2 + n^2}$, এখান থেকে $\\cos\\alpha = \\sqrt{1 - \\sin^2\\alpha}$ বের করি:",
          "tex": "\\cos\\alpha = \\sqrt{1 - \\left(\\frac{m^2 - n^2}{m^2 + n^2}\\right)^2} = \\frac{\\sqrt{(m^2 + n^2)^2 - (m^2 - n^2)^2}}{m^2 + n^2} = \\frac{\\sqrt{4m^2 n^2}}{m^2 + n^2} = \\frac{2mn}{m^2 + n^2}"
        },
        {
          "note": "(বীজগণিত সূত্র: $(p + q)^2 - (p - q)^2 = 4pq$)। ধাপ ৩ — এবার $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$ বসাই:",
          "tex": "\\text{বামপক্ষ} = \\tan\\alpha = \\frac{\\frac{m^2 - n^2}{m^2 + n^2}}{\\frac{2mn}{m^2 + n^2}} = \\frac{m^2 - n^2}{2mn} = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "\\frac{m^2 - n^2}{2mn} \\;(\\text{দেখানো হলো})"
    }
  ]
};

export const PATTERN_3 = {
  "id": "pattern-3",
  "gate": "গেট ২ · সরাসরি প্রমাণ",
  "title": "প্যাটার্ন ৩: প্রতিসম সরাসরি বিস্তার (সমস্যা ২০–২২)",
  "litmusTest": "পরিচিত আদর্শ ধ্রুবক কোণের (120°, 45°, π/4) সাথে (+A) ও (−A) প্রতিসমভাবে যোগ-বিয়োগ বা গুণ হয়ে আছে।",
  "signal": "cos(120° − A) + cos(120° + A), cos(45° ± A) ভগ্নাংশ, অথবা 2 sin(π/4 + A) cos(π/4 + B)।",
  "action": "দ্বিধা ছাড়াই প্রতিটি যৌগিক কোণের সূত্র খুলে দাও → বিপরীত চিহ্নের পদগুলো কাটাকাটি হবে → cos 120° = −1/2 বা cos 45° = 1/√2 বসিয়ে সরল করো।",
  "trap": "হরের বিয়োগে বন্ধনীর বাইরের মাইনাস ভেতরের সব পদের চিহ্ন না বদলানো।",
  "formulas": [
    {
      "tex": "\\cos(X - Y) + \\cos(X + Y) = 2\\cos X\\cos Y, \\qquad \\cos(X - Y) - \\cos(X + Y) = 2\\sin X\\sin Y",
      "note": "প্রতিসম (+A) ও (−A) বিস্তার করলেই বিপরীত পদ কেটে যায়"
    }
  ],
  "problems": [
    {
      "num": 20,
      "q": "প্রমাণ করো: $\\cos A + \\cos(120^\\circ - A) + \\cos(120^\\circ + A) = 0$",
      "given": "$\\cos A$-এর সাথে $\\cos(120^\\circ - A)$ ও $\\cos(120^\\circ + A)$ যোগ আকারে আছে।",
      "logic": "শেষ দুটি পদ সরাসরি $\\cos(X \\mp Y)$ সূত্রে বিস্তার করলে $\\sin 120^\\circ\\sin A$ অংশ দুটি কেটে যাবে এবং $\\cos 120^\\circ = -\\frac{1}{2}$ বসালেই উত্তর ০!",
      "steps": [
        {
          "note": "ধাপ ১ — $\\cos(120^\\circ - A)$ এবং $\\cos(120^\\circ + A)$ বিস্তার করি:",
          "tex": "\\text{বামপক্ষ} = \\cos A + (\\cos 120^\\circ\\cos A + \\sin 120^\\circ\\sin A) + (\\cos 120^\\circ\\cos A - \\sin 120^\\circ\\sin A)"
        },
        {
          "note": "ধাপ ২ — $+\\sin 120^\\circ\\sin A$ এবং $-\\sin 120^\\circ\\sin A$ কাটাকাটি হয়ে যায়:",
          "tex": "= \\cos A + 2\\cos 120^\\circ\\cos A"
        },
        {
          "note": "ধাপ ৩ — $\\cos 120^\\circ = \\cos(180^\\circ - 60^\\circ) = -\\cos 60^\\circ = -\\frac{1}{2}$ বসাই:",
          "tex": "= \\cos A + 2\\left(-\\frac{1}{2}\\right)\\cos A = \\cos A - \\cos A = 0 = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "0 \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 21,
      "q": "প্রমাণ করো: $\\frac{\\cos(45^\\circ + A) + \\cos(45^\\circ - A)}{\\cos(45^\\circ - A) - \\cos(45^\\circ + A)} = \\cot A$",
      "given": "লবে $\\cos(45^\\circ \\pm A)$-এর যোগফল এবং হরে বিয়োগফল আছে।",
      "logic": "সরাসরি $\\cos(45^\\circ \\pm A)$ বিস্তার করলেই লবে শুধু $\\cos A$ আর হরে শুধু $\\sin A$ বেঁচে থাকবে!",
      "steps": [
        {
          "note": "ধাপ ১ — লব এবং হরে $\\cos(45^\\circ \\pm A)$ বিস্তার করি:",
          "tex": "\\text{লব} = (\\cos 45^\\circ\\cos A - \\sin 45^\\circ\\sin A) + (\\cos 45^\\circ\\cos A + \\sin 45^\\circ\\sin A) = 2\\cos 45^\\circ\\cos A"
        },
        {
          "note": "ধাপ ২ — হরের বিস্তার (সতর্কতা: মাইনাস চিহ্ন বন্ধনীর ভেতরের সব চিহ্ন বদলে দেয়!):",
          "tex": "\\text{হর} = (\\cos 45^\\circ\\cos A + \\sin 45^\\circ\\sin A) - (\\cos 45^\\circ\\cos A - \\sin 45^\\circ\\sin A) = 2\\sin 45^\\circ\\sin A"
        },
        {
          "note": "ধাপ ৩ — ভাগ করি ($\\cos 45^\\circ = \\sin 45^\\circ = \\frac{1}{\\sqrt{2}}$ হওয়ায় কেটে যায়):",
          "tex": "\\text{বামপক্ষ} = \\frac{2\\cos 45^\\circ\\cos A}{2\\sin 45^\\circ\\sin A} = \\frac{\\cos A}{\\sin A} = \\cot A = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "\\cot A \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 22,
      "q": "প্রমাণ করো: $2\\sin\\left(\\frac{\\pi}{4} + A\\right)\\cos\\left(\\frac{\\pi}{4} + B\\right) = \\cos(A + B) + \\sin(A - B)$",
      "given": "বামপক্ষে $\\sin\\left(\\frac{\\pi}{4}+A\\right)$ ও $\\cos\\left(\\frac{\\pi}{4}+B\\right)$-এর গুণফল আছে।",
      "logic": "দুটি পদই বিস্তার করে $\\frac{1}{\\sqrt{2}}$ কমন নিলে $2 \\times \\frac{1}{\\sqrt{2}} \\times \\frac{1}{\\sqrt{2}} = 1$ হয়ে যাবে! তারপর সাধারণ গুণ করে সাজালেই ডানপক্ষ!",
      "steps": [
        {
          "note": "ধাপ ১ — দুটি পদকে যৌগিক কোণের সূত্রে বিস্তার করি ($\\sin\\frac{\\pi}{4} = \\cos\\frac{\\pi}{4} = \\frac{1}{\\sqrt{2}}$):",
          "tex": "\\sin\\left(\\frac{\\pi}{4}+A\\right) = \\frac{1}{\\sqrt{2}}(\\cos A + \\sin A), \\qquad \\cos\\left(\\frac{\\pi}{4}+B\\right) = \\frac{1}{\\sqrt{2}}(\\cos B - \\sin B)"
        },
        {
          "note": "ধাপ ২ — বামপক্ষে বসিয়ে $2 \\cdot \\frac{1}{\\sqrt{2}} \\cdot \\frac{1}{\\sqrt{2}} = 1$ সরল করি এবং বন্ধনী দুটি গুণ করি:",
          "tex": "\\text{বামপক্ষ} = 2\\cdot\\frac{1}{2}(\\cos A + \\sin A)(\\cos B - \\sin B) = \\cos A\\cos B - \\cos A\\sin B + \\sin A\\cos B - \\sin A\\sin B"
        },
        {
          "note": "ধাপ ৩ — $\\cos(A+B)$ এবং $\\sin(A-B)$-এর জোড়া আলাদা করে সাজাই:",
          "tex": "= (\\cos A\\cos B - \\sin A\\sin B) + (\\sin A\\cos B - \\cos A\\sin B) = \\cos(A + B) + \\sin(A - B) = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "\\cos(A + B) + \\sin(A - B) \\;(\\text{প্রমাণিত})"
    }
  ]
};

export const PATTERN_4 = {
  "id": "pattern-4",
  "gate": "গেট ২ / ৩ · লব-হর ম্যাচ",
  "title": "প্যাটার্ন ৪: লব বিস্তার → হর দিয়ে আলাদা ভাগ (সমস্যা ২৩–২৫)",
  "litmusTest": "ভগ্নাংশের একপাশে যৌগিক sin(X ± Y) আর অন্যপাশে ঠিক ওই কোণগুলোরই একক গুণফল (cos X cos Y, sin X sin Y, বা sin X) আছে—এবং উত্তরে 0 বা cot-এর যোগ-বিয়োগ।",
  "signal": "sin(B−C)/(cos B cos C), sin(α+γ)/sin α, বা tan β = (2 sin α sin γ)/sin(α+γ)।",
  "action": "(১) sin(X ± Y) নিচে থাকলে আগে ব্যস্তকরণ করে ওপরে তোলো (সমস্যা ২৫) → (২) লব বিস্তার করে হর দিয়ে আলাদা আলাদা ভাগ করো (P ± Q)/D = P/D ± Q/D → (৩) সাথে সাথে tan/cot চলে আসবে!",
  "trap": "আলাদা ভাগ না করে ল.সা.গু করতে যাওয়া, অথবা হরে sin(α+γ) থাকলে উল্টে না নেওয়া।",
  "formulas": [
    {
      "tex": "\\frac{\\sin(B - C)}{\\cos B\\cos C} = \\tan B - \\tan C, \\qquad \\frac{\\sin(\\alpha + \\gamma)}{\\sin\\alpha\\sin\\gamma} = \\cot\\gamma + \\cot\\alpha",
      "note": "লব বিস্তার করে আলাদা ভাগ করলেই সরাসরি tan বা cot!"
    }
  ],
  "problems": [
    {
      "num": 23,
      "q": "প্রমাণ করো: $\\frac{\\sin(B - C)}{\\cos B\\cos C} + \\frac{\\sin(C - A)}{\\cos C\\cos A} + \\frac{\\sin(A - B)}{\\cos A\\cos B} = 0$",
      "given": "চক্রক্রমিকভাবে ৩টি ভগ্নাংশ যোগ আকারে আছে।",
      "logic": "প্রতিটি ভগ্নাংশের লব বিস্তার করে হর দিয়ে আলাদা আলাদা ভাগ করলেই $\\tan B - \\tan C$ আকার নেবে এবং সব পদ টেলিস্কোপিং হয়ে কেটে ০ হবে!",
      "steps": [
        {
          "note": "ধাপ ১ — প্রথম ভগ্নাংশটি ভেঙে আলাদা ভাগ করি:",
          "tex": "\\frac{\\sin(B - C)}{\\cos B\\cos C} = \\frac{\\sin B\\cos C - \\cos B\\sin C}{\\cos B\\cos C} = \\frac{\\sin B\\cos C}{\\cos B\\cos C} - \\frac{\\cos B\\sin C}{\\cos B\\cos C} = \\tan B - \\tan C"
        },
        {
          "note": "ধাপ ২ — অনুরূপভাবে ২য় ও ৩য় ভগ্নাংশ থেকে পাই:",
          "tex": "\\frac{\\sin(C - A)}{\\cos C\\cos A} = \\tan C - \\tan A, \\qquad \\frac{\\sin(A - B)}{\\cos A\\cos B} = \\tan A - \\tan B"
        },
        {
          "note": "ধাপ ৩ — তিনটি মান বামপক্ষে যোগ করলে প্রতিটি পদ তার বিপরীত চিহ্নের সাথে কেটে যায়:",
          "tex": "\\text{বামপক্ষ} = (\\tan B - \\tan C) + (\\tan C - \\tan A) + (\\tan A - \\tan B) = 0 = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "0 \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 24,
      "q": "যদি $\\frac{\\sin(\\alpha + \\gamma)}{\\sin\\alpha} = \\frac{2\\sin(\\beta + \\gamma)}{\\sin\\beta}$ হয়, তবে প্রমাণ করো যে, $\\cot\\alpha - \\cot\\gamma = 2\\cot\\beta$",
      "given": "$\\frac{\\sin(\\alpha + \\gamma)}{\\sin\\alpha} = \\frac{2\\sin(\\beta + \\gamma)}{\\sin\\beta}$।",
      "logic": "উভয় পক্ষের লব বিস্তার করে হর দিয়ে আলাদা আলাদা ভাগ করব, তারপর উভয় পক্ষকে $\\sin\\gamma$ দিয়ে ভাগ করলেই সরাসরি $\\cot$ চলে আসবে!",
      "steps": [
        {
          "note": "ধাপ ১ — উভয় পক্ষের লবে $\\sin(X + Y)$ সূত্র বিস্তার করি:",
          "tex": "\\frac{\\sin\\alpha\\cos\\gamma + \\cos\\alpha\\sin\\gamma}{\\sin\\alpha} = 2\\left(\\frac{\\sin\\beta\\cos\\gamma + \\cos\\beta\\sin\\gamma}{\\sin\\beta}\\right)"
        },
        {
          "note": "ধাপ ২ — লবের প্রতিটি পদকে হর দিয়ে আলাদা ভাগ করি:",
          "tex": "\\cos\\gamma + \\cot\\alpha\\sin\\gamma = 2(\\cos\\gamma + \\cot\\beta\\sin\\gamma) = 2\\cos\\gamma + 2\\cot\\beta\\sin\\gamma"
        },
        {
          "note": "ধাপ ৩ — $\\cos\\gamma$-কে একপাশে নিই ($2\\cos\\gamma - \\cos\\gamma = \\cos\\gamma$):",
          "tex": "\\cot\\alpha\\sin\\gamma - \\cos\\gamma = 2\\cot\\beta\\sin\\gamma"
        },
        {
          "note": "ধাপ ৪ — উভয় পক্ষকে $\\sin\\gamma$ দিয়ে ভাগ করে পাই ($\\frac{\\cos\\gamma}{\\sin\\gamma} = \\cot\\gamma$):",
          "tex": "\\cot\\alpha - \\cot\\gamma = 2\\cot\\beta \\quad (\\text{প্রমাণিত})"
        }
      ],
      "ans": "\\cot\\alpha - \\cot\\gamma = 2\\cot\\beta \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 25,
      "q": "যদি $\\tan\\beta = \\frac{2\\sin\\alpha\\sin\\gamma}{\\sin(\\alpha + \\gamma)}$ হয়, তবে প্রমাণ করো যে, $\\cot\\gamma + \\cot\\alpha = 2\\cot\\beta$",
      "given": "$\\tan\\beta = \\frac{2\\sin\\alpha\\sin\\gamma}{\\sin(\\alpha + \\gamma)}$।",
      "logic": "প্রমাণে $\\cot\\beta$ আছে! তাই প্রথমে উভয় পক্ষকে **ব্যস্তকরণ (উল্টে)** করে $\\cot\\beta$ আনব, তারপর লবে $\\sin(\\alpha+\\gamma)$ বিস্তার করে আলাদা ভাগ করব!",
      "steps": [
        {
          "note": "ধাপ ১ — উভয় পক্ষকে উল্টে (ব্যস্তকরণ করে) পাই ($\\frac{1}{\\tan\\beta} = \\cot\\beta$):",
          "tex": "\\cot\\beta = \\frac{\\sin(\\alpha + \\gamma)}{2\\sin\\alpha\\sin\\gamma} \\implies 2\\cot\\beta = \\frac{\\sin(\\alpha + \\gamma)}{\\sin\\alpha\\sin\\gamma}"
        },
        {
          "note": "ধাপ ২ — ডানপক্ষের লব বিস্তার করে হর দিয়ে আলাদা আলাদা ভাগ করি:",
          "tex": "2\\cot\\beta = \\frac{\\sin\\alpha\\cos\\gamma + \\cos\\alpha\\sin\\gamma}{\\sin\\alpha\\sin\\gamma} = \\frac{\\sin\\alpha\\cos\\gamma}{\\sin\\alpha\\sin\\gamma} + \\frac{\\cos\\alpha\\sin\\gamma}{\\sin\\alpha\\sin\\gamma} = \\cot\\gamma + \\cot\\alpha"
        }
      ],
      "ans": "\\cot\\gamma + \\cot\\alpha = 2\\cot\\beta \\;(\\text{প্রমাণিত})"
    }
  ]
};
