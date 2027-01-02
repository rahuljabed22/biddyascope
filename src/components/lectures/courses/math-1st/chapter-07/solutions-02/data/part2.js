export const PATTERN_5 = {
  "id": "pattern-5",
  "gate": "গেট ২ / ৩ · ভাষা-বদল",
  "title": "প্যাটার্ন ৫: tan/cot → sin/cos রূপান্তর ও বর্গ-অনুসিদ্ধান্ত (সমস্যা ২৬–২৯)",
  "litmusTest": "একপক্ষে আছে tan বা cot-এর যোগ-বিয়োগ, অথচ অন্যপক্ষে (বা শর্তে) আছে sin 2A, sin²A − sin²B, 1 − 4 sin²α, বা cos A = cos B cos C (সাথে A + B + C = π)।",
  "signal": "বামপক্ষে tan/cot ভগ্নাংশ বা যোগ-বিয়োগ, কিন্তু ডানপক্ষে sin/cos ও বর্গ-বিয়োগফল।",
  "action": "সব tan/cot-কে sin/cos বা cos/sin ভেঙে ল.সা.গু করো → লবে উল্টো sin(X ± Y) সূত্র এবং হরে sin²A − sin²B বা cos²B − sin²A অনুসিদ্ধান্ত বসাও (সমস্যা ২৯-এ A + B + C = π ব্যবহার করো)।",
  "trap": "হরে sin(A+B)sin(A−B) = sin²A − sin²B এবং cos(A+B)cos(A−B) = cos²B − sin²A গুলিয়ে ফেলা।",
  "formulas": [
    {
      "tex": "\\sin(A+B)\\sin(A-B) = \\sin^2 A - \\sin^2 B, \\qquad \\cos(A+B)\\cos(A-B) = \\cos^2 B - \\sin^2 A",
      "note": "tan/cot ভেঙে ল.সা.গু করলেই হরে এই অনুসিদ্ধান্ত তৈরি হয়"
    }
  ],
  "problems": [
    {
      "num": 26,
      "q": "প্রমাণ করো: $\\frac{\\tan\\left(\\frac{\\pi}{4} + \\theta\\right) - \\tan\\left(\\frac{\\pi}{4} - \\theta\\right)}{\\tan\\left(\\frac{\\pi}{4} + \\theta\\right) + \\tan\\left(\\frac{\\pi}{4} - \\theta\\right)} = \\sin 2\\theta$",
      "given": "বামপক্ষে $\\tan$ কিন্তু ডানপক্ষে $\\sin 2\\theta$ আছে।",
      "logic": "ডানপক্ষে $\\sin$ থাকায় বামপক্ষের সব $\\tan$-কে $\\frac{\\sin}{\\cos}$-এ ভেঙে ল.সা.গু করব—হরের সাধারণ অংশ কেটে গিয়ে সরাসরি $\\frac{\\sin(A-B)}{\\sin(A+B)}$ চলে আসবে!",
      "steps": [
        {
          "note": "ধাপ ১ — ধরি $A = \\frac{\\pi}{4} + \\theta$ এবং $B = \\frac{\\pi}{4} - \\theta$। প্রতিটি $\\tan$-কে $\\frac{\\sin}{\\cos}$ লিখি:",
          "tex": "\\text{বামপক্ষ} = \\frac{\\frac{\\sin A}{\\cos A} - \\frac{\\sin B}{\\cos B}}{\\frac{\\sin A}{\\cos A} + \\frac{\\sin B}{\\cos B}} = \\frac{\\frac{\\sin A\\cos B - \\cos A\\sin B}{\\cos A\\cos B}}{\\frac{\\sin A\\cos B + \\cos A\\sin B}{\\cos A\\cos B}}"
        },
        {
          "note": "ধাপ ২ — উভয় হরের $\\cos A\\cos B$ কাটাকাটি করে উল্টো $\\sin(A\\mp B)$ সূত্র বসাই:",
          "tex": "= \\frac{\\sin A\\cos B - \\cos A\\sin B}{\\sin A\\cos B + \\cos A\\sin B} = \\frac{\\sin(A - B)}{\\sin(A + B)}"
        },
        {
          "note": "ধাপ ৩ — $A$ ও $B$-এর মান বসিয়ে দিই ($A - B = 2\\theta$ এবং $A + B = \\frac{\\pi}{2}$):",
          "tex": "= \\frac{\\sin\\left\\{\\left(\\frac{\\pi}{4}+\\theta\\right) - \\left(\\frac{\\pi}{4}-\\theta\\right)\\right\\}}{\\sin\\left\\{\\left(\\frac{\\pi}{4}+\\theta\\right) + \\left(\\frac{\\pi}{4}-\\theta\\right)\\right\\}} = \\frac{\\sin 2\\theta}{\\sin\\frac{\\pi}{2}} = \\frac{\\sin 2\\theta}{1} = \\sin 2\\theta = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "\\sin 2\\theta \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 27,
      "q": "প্রমাণ করো: $\\tan\\left(\\alpha + \\frac{\\pi}{3}\\right) + \\tan\\left(\\alpha - \\frac{\\pi}{3}\\right) = \\frac{4\\sin 2\\alpha}{1 - 4\\sin^2\\alpha}$",
      "given": "বামপক্ষে $\\tan$-এর যোগফল এবং ডানপক্ষে $\\sin 2\\alpha$ ও $\\sin^2\\alpha$ আছে।",
      "logic": "বামপক্ষকে $\\frac{\\sin}{\\cos}$-এ ভেঙে ল.সা.গু করব—লবে সরাসরি $\\sin 2\\alpha$ এবং হরে অনুসিদ্ধান্ত $\\cos(A+B)\\cos(A-B) = \\cos^2 B - \\sin^2 A$ বসাব!",
      "steps": [
        {
          "note": "ধাপ ১ — $\\frac{\\sin}{\\cos}$ ভেঙে ল.সা.গু করি:",
          "tex": "\\text{বামপক্ষ} = \\frac{\\sin\\left(\\alpha+\\frac{\\pi}{3}\\right)\\cos\\left(\\alpha-\\frac{\\pi}{3}\\right) + \\cos\\left(\\alpha+\\frac{\\pi}{3}\\right)\\sin\\left(\\alpha-\\frac{\\pi}{3}\\right)}{\\cos\\left(\\alpha+\\frac{\\pi}{3}\\right)\\cos\\left(\\alpha-\\frac{\\pi}{3}\\right)}"
        },
        {
          "note": "ধাপ ২ — লবে $\\sin(X + Y)$ সূত্র এবং হরে $\\cos(A+B)\\cos(A-B) = \\cos^2 B - \\sin^2 A$ (যেখানে $A = \\alpha, B = \\frac{\\pi}{3}$) বসাই:",
          "tex": "= \\frac{\\sin\\left\\{\\left(\\alpha+\\frac{\\pi}{3}\\right) + \\left(\\alpha-\\frac{\\pi}{3}\\right)\\right\\}}{\\cos^2\\frac{\\pi}{3} - \\sin^2\\alpha} = \\frac{\\sin 2\\alpha}{\\left(\\frac{1}{2}\\right)^2 - \\sin^2\\alpha}"
        },
        {
          "note": "ধাপ ৩ — হরে ল.সা.গু $4$ নিয়ে উল্টে গুণ করি:",
          "tex": "= \\frac{\\sin 2\\alpha}{\\frac{1}{4} - \\sin^2\\alpha} = \\frac{\\sin 2\\alpha}{\\frac{1 - 4\\sin^2\\alpha}{4}} = \\frac{4\\sin 2\\alpha}{1 - 4\\sin^2\\alpha} = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "\\frac{4\\sin 2\\alpha}{1 - 4\\sin^2\\alpha} \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 28,
      "q": "প্রমাণ করো: $\\cot(A + B) + \\cot(A - B) = \\frac{\\sin 2A}{\\sin^2 A - \\sin^2 B}$",
      "given": "বামপক্ষে $\\cot$-এর যোগফল এবং ডানপক্ষে $\\sin 2A$ ও $\\sin^2 A - \\sin^2 B$ আছে।",
      "logic": "$\\cot$-কে $\\frac{\\cos}{\\sin}$ ভেঙে ল.সা.গু করলেই লবে $\\sin 2A$ এবং হরে অনুসিদ্ধান্ত $\\sin(A+B)\\sin(A-B) = \\sin^2 A - \\sin^2 B$ চলে আসবে!",
      "steps": [
        {
          "note": "ধাপ ১ — $\\frac{\\cos}{\\sin}$ ভেঙে ল.সা.গু করি:",
          "tex": "\\text{বামপক্ষ} = \\frac{\\cos(A+B)}{\\sin(A+B)} + \\frac{\\cos(A-B)}{\\sin(A-B)} = \\frac{\\sin(A-B)\\cos(A+B) + \\cos(A-B)\\sin(A+B)}{\\sin(A+B)\\sin(A-B)}"
        },
        {
          "note": "ধাপ ২ — লবে $\\sin(X + Y)$ সূত্র এবং হরে $\\sin(A+B)\\sin(A-B) = \\sin^2 A - \\sin^2 B$ বসাই:",
          "tex": "= \\frac{\\sin\\{(A - B) + (A + B)\\}}{\\sin^2 A - \\sin^2 B} = \\frac{\\sin 2A}{\\sin^2 A - \\sin^2 B} = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "\\frac{\\sin 2A}{\\sin^2 A - \\sin^2 B} \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 29,
      "q": "যদি $A + B + C = \\pi$ এবং $\\cos A = \\cos B\\cos C$ হয়, তবে প্রমাণ করো যে: (i) $\\tan A = \\tan B + \\tan C$, (ii) $\\tan B\\tan C = 2$",
      "given": "$A + B + C = \\pi$ এবং $\\cos A = \\cos B\\cos C$।",
      "logic": "$A + B + C = \\pi$ থেকে $B + C = \\pi - A$ এবং $A = \\pi - (B + C)$—এই দুটি সম্পর্ক বসালেই দুটি প্রমাণই ৩ লাইনে হয়ে যাবে!",
      "steps": [
        {
          "note": "ধাপ ১ [(i)-এর প্রমাণ] — ডানপক্ষ থেকে শুরু করে $\\frac{\\sin}{\\cos}$ ভেঙে ল.সা.গু করি:",
          "tex": "\\text{ডানপক্ষ} = \\tan B + \\tan C = \\frac{\\sin B}{\\cos B} + \\frac{\\sin C}{\\cos C} = \\frac{\\sin B\\cos C + \\cos B\\sin C}{\\cos B\\cos C} = \\frac{\\sin(B + C)}{\\cos B\\cos C}"
        },
        {
          "note": "ধাপ ২ — লবে $B + C = \\pi - A$ এবং হরে দেওয়া মান $\\cos B\\cos C = \\cos A$ বসাই:",
          "tex": "= \\frac{\\sin(\\pi - A)}{\\cos A} = \\frac{\\sin A}{\\cos A} = \\tan A = \\text{বামপক্ষ} \\quad [(i)\\text{ প্রমাণিত}]"
        },
        {
          "note": "ধাপ ৩ [(ii)-এর প্রমাণ] — $A = \\pi - (B + C)$ নিয়ে উভয় পক্ষে $\\cos$ নিই:",
          "tex": "\\cos A = \\cos\\{\\pi - (B + C)\\} = -\\cos(B + C) = -(\\cos B\\cos C - \\sin B\\sin C) = -\\cos B\\cos C + \\sin B\\sin C"
        },
        {
          "note": "ধাপ ৪ — বামপক্ষে দেওয়া মান $\\cos A = \\cos B\\cos C$ বসিয়ে পক্ষান্তর ও ভাগ করি:",
          "tex": "\\cos B\\cos C = -\\cos B\\cos C + \\sin B\\sin C \\implies 2\\cos B\\cos C = \\sin B\\sin C \\implies \\frac{\\sin B\\sin C}{\\cos B\\cos C} = 2 \\implies \\tan B\\tan C = 2"
        }
      ],
      "ans": "(i)\\;\\tan A = \\tan B + \\tan C, \\qquad (ii)\\;\\tan B\\tan C = 2 \\;(\\text{প্রমাণিত})"
    }
  ]
};

export const PATTERN_6 = {
  "id": "pattern-6",
  "gate": "গেট ২ · শুধু-tan সমীকরণ",
  "title": "প্যাটার্ন ৬: ম্যাজিক tan আর-গুণন — A+B=C ও A+B=45° (সমস্যা ৩০–৩৬)",
  "litmusTest": "পুরো প্রশ্নে একমাত্র ত্রিকোণমিতিক অনুপাত tan (কোনো ভগ্নাংশ দেওয়া নেই), এবং কোণগুলোর মধ্যে (বড় কোণ = ছোট₁ + ছোট₂) অথবা (কোণ₁ + কোণ₂ = 45°)।",
  "signal": "tan 70° = tan 20° + 2 tan 50°, tan 5A tan 3A tan 2A, অথবা tan 35° + tan 10° + tan 35° tan 10° = 1।",
  "action": "কখনোই LHS দিয়ে শুরু করবে না! সরাসরি \"বড় কোণ = ছোট₁ + ছোট₂\" (বা A + B = 45°) লিখে উভয় পক্ষে tan নাও → tan(A + B) সূত্র বসিয়ে আর-গুণন করো → ৯০° জোড়া (tan 70° tan 20° = 1) বসিয়ে পক্ষান্তর করো।",
  "trap": "বামপক্ষ থেকে অযথা শুরু করতে গিয়ে আটকে যাওয়া, অথবা ৯০° পরিপূরক জোড়ার গুণফল = 1 খেয়াল না করা।",
  "formulas": [
    {
      "tex": "A + B = C \\implies \\tan C - \\tan A - \\tan B = \\tan A\\tan B\\tan C",
      "note": "বড় কোণ = ছোট দুটির যোগফল ধরে tan নিলেই আর-গুণনে উত্তর"
    },
    {
      "tex": "A + B = 45^\\circ \\implies \\tan A + \\tan B + \\tan A\\tan B = 1 \\implies (1+\\tan A)(1+\\tan B) = 2",
      "note": "৪৫° জোড়ার স্থায়ী চাবি"
    }
  ],
  "problems": [
    {
      "num": 30,
      "q": "প্রমাণ করো: $\\tan 70^\\circ = \\tan 20^\\circ + 2\\tan 50^\\circ$",
      "given": "প্রশ্নে তিনটি কোণ আছে: $70^\\circ, 50^\\circ, 20^\\circ$।",
      "logic": "লক্ষ করো: $70^\\circ = 50^\\circ + 20^\\circ$ এবং সাথে $70^\\circ + 20^\\circ = 90^\\circ$ ($\\implies \\tan 70^\\circ\\tan 20^\\circ = 1$)! তাই $70^\\circ = 50^\\circ + 20^\\circ$ দিয়ে শুরু করলেই ৩ লাইনে প্রমাণ!",
      "steps": [
        {
          "note": "ধাপ ১ — আমরা জানি $70^\\circ = 50^\\circ + 20^\\circ$। উভয় পক্ষে $\\tan$ নিই এবং $\\tan(A + B)$ সূত্র বসাই:",
          "tex": "\\tan 70^\\circ = \\tan(50^\\circ + 20^\\circ) = \\frac{\\tan 50^\\circ + \\tan 20^\\circ}{1 - \\tan 50^\\circ\\tan 20^\\circ}"
        },
        {
          "note": "ধাপ ২ — আর-গুণন (Cross-multiply) করি:",
          "tex": "\\tan 70^\\circ - \\tan 70^\\circ\\tan 20^\\circ\\tan 50^\\circ = \\tan 50^\\circ + \\tan 20^\\circ"
        },
        {
          "note": "ধাপ ৩ — যেহেতু $\\tan 70^\\circ = \\tan(90^\\circ - 20^\\circ) = \\cot 20^\\circ$, তাই $\\tan 70^\\circ\\tan 20^\\circ = \\cot 20^\\circ\\tan 20^\\circ = 1$ বসাই:",
          "tex": "\\tan 70^\\circ - (1)\\cdot\\tan 50^\\circ = \\tan 50^\\circ + \\tan 20^\\circ"
        },
        {
          "note": "ধাপ ৪ — $-\\tan 50^\\circ$-কে ডানপক্ষে নিয়ে যাই:",
          "tex": "\\therefore \\tan 70^\\circ = \\tan 20^\\circ + \\tan 50^\\circ + \\tan 50^\\circ = \\tan 20^\\circ + 2\\tan 50^\\circ"
        }
      ],
      "ans": "\\tan 70^\\circ = \\tan 20^\\circ + 2\\tan 50^\\circ \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 31,
      "q": "প্রমাণ করো: $\\tan 54^\\circ = \\tan 36^\\circ + 2\\tan 18^\\circ$",
      "given": "তিনটি কোণ: $54^\\circ, 36^\\circ, 18^\\circ$।",
      "logic": "সমস্যা ৩০-এর হুবহু জমজ অঙ্ক! এখানে $54^\\circ = 36^\\circ + 18^\\circ$ এবং $54^\\circ + 36^\\circ = 90^\\circ \\implies \\tan 54^\\circ\\tan 36^\\circ = 1$!",
      "steps": [
        {
          "note": "ধাপ ১ — $54^\\circ = 36^\\circ + 18^\\circ$ নিয়ে উভয় পক্ষে $\\tan$ প্রয়োগ করি:",
          "tex": "\\tan 54^\\circ = \\tan(36^\\circ + 18^\\circ) = \\frac{\\tan 36^\\circ + \\tan 18^\\circ}{1 - \\tan 36^\\circ\\tan 18^\\circ}"
        },
        {
          "note": "ধাপ ২ — আর-গুণন করি:",
          "tex": "\\tan 54^\\circ - \\tan 54^\\circ\\tan 36^\\circ\\tan 18^\\circ = \\tan 36^\\circ + \\tan 18^\\circ"
        },
        {
          "note": "ধাপ ৩ — যেহেতু $\\tan 54^\\circ = \\tan(90^\\circ - 36^\\circ) = \\cot 36^\\circ$, তাই $\\tan 54^\\circ\\tan 36^\\circ = 1$ বসাই এবং পক্ষান্তর করি:",
          "tex": "\\tan 54^\\circ - (1)\\cdot\\tan 18^\\circ = \\tan 36^\\circ + \\tan 18^\\circ \\implies \\tan 54^\\circ = \\tan 36^\\circ + 2\\tan 18^\\circ"
        }
      ],
      "ans": "\\tan 54^\\circ = \\tan 36^\\circ + 2\\tan 18^\\circ \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 32,
      "q": "প্রমাণ করো: $\\tan\\frac{\\pi}{20} + \\tan\\frac{\\pi}{5} + \\tan\\frac{\\pi}{20}\\tan\\frac{\\pi}{5} = 1$",
      "given": "দুটি কোণ $\\frac{\\pi}{20}$ ($9^\\circ$) এবং $\\frac{\\pi}{5}$ ($36^\\circ$)।",
      "logic": "যোগ করে দেখো: $\\frac{\\pi}{20} + \\frac{\\pi}{5} = \\frac{\\pi + 4\\pi}{20} = \\frac{5\\pi}{20} = \\frac{\\pi}{4}$ ($45^\\circ$)! ব্যস, $\\tan\\left(\\frac{\\pi}{20}+\\frac{\\pi}{5}\\right) = \\tan\\frac{\\pi}{4} = 1$ দিয়েই প্রমাণ শেষ!",
      "steps": [
        {
          "note": "ধাপ ১ — কোণ দুটির যোগফল বের করি:",
          "tex": "\\frac{\\pi}{20} + \\frac{\\pi}{5} = \\frac{\\pi + 4\\pi}{20} = \\frac{5\\pi}{20} = \\frac{\\pi}{4}"
        },
        {
          "note": "ধাপ ২ — উভয় পক্ষে $\\tan$ নিই ($\\tan\\frac{\\pi}{4} = 1$):",
          "tex": "\\tan\\left(\\frac{\\pi}{20} + \\frac{\\pi}{5}\\right) = \\tan\\frac{\\pi}{4} \\implies \\frac{\\tan\\frac{\\pi}{20} + \\tan\\frac{\\pi}{5}}{1 - \\tan\\frac{\\pi}{20}\\tan\\frac{\\pi}{5}} = 1"
        },
        {
          "note": "ধাপ ৩ — আর-গুণন ও পক্ষান্তর করে পাই:",
          "tex": "\\tan\\frac{\\pi}{20} + \\tan\\frac{\\pi}{5} = 1 - \\tan\\frac{\\pi}{20}\\tan\\frac{\\pi}{5} \\implies \\tan\\frac{\\pi}{20} + \\tan\\frac{\\pi}{5} + \\tan\\frac{\\pi}{20}\\tan\\frac{\\pi}{5} = 1"
        }
      ],
      "ans": "1 \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 33,
      "q": "প্রমাণ করো: $\\tan 5A\\tan 3A\\tan 2A = \\tan 5A - \\tan 3A - \\tan 2A$",
      "given": "তিনটি কোণ $5A, 3A, 2A$।",
      "logic": "বড় কোণ $5A = 3A + 2A$ নিয়ে উভয় পক্ষে $\\tan$ বসিয়ে আর-গুণন করলেই ২ লাইনে প্রমাণ!",
      "steps": [
        {
          "note": "ধাপ ১ — আমরা জানি $5A = 3A + 2A$। উভয় পক্ষে $\\tan$ নিই:",
          "tex": "\\tan 5A = \\tan(3A + 2A) = \\frac{\\tan 3A + \\tan 2A}{1 - \\tan 3A\\tan 2A}"
        },
        {
          "note": "ধাপ ২ — আর-গুণন করি:",
          "tex": "\\tan 5A - \\tan 5A\\tan 3A\\tan 2A = \\tan 3A + \\tan 2A"
        },
        {
          "note": "ধাপ ৩ — পক্ষান্তর করে সাজিয়ে লিখি:",
          "tex": "\\therefore \\tan 5A\\tan 3A\\tan 2A = \\tan 5A - \\tan 3A - \\tan 2A"
        }
      ],
      "ans": "\\tan 5A\\tan 3A\\tan 2A = \\tan 5A - \\tan 3A - \\tan 2A \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 34,
      "q": "প্রমাণ করো: $\\tan 35^\\circ + \\tan 10^\\circ + \\tan 35^\\circ\\tan 10^\\circ = 1$",
      "given": "দুটি কোণ $35^\\circ$ ও $10^\\circ$।",
      "logic": "$35^\\circ + 10^\\circ = 45^\\circ$! তাই $\\tan(35^\\circ + 10^\\circ) = \\tan 45^\\circ = 1$ দিয়েই ৩ লাইনে প্রমাণ।",
      "steps": [
        {
          "note": "ধাপ ১ — $\\tan(35^\\circ + 10^\\circ) = \\tan 45^\\circ = 1$ লিখে সূত্র বসাই:",
          "tex": "\\frac{\\tan 35^\\circ + \\tan 10^\\circ}{1 - \\tan 35^\\circ\\tan 10^\\circ} = 1"
        },
        {
          "note": "ধাপ ২ — আর-গুণন ও পক্ষান্তর করি:",
          "tex": "\\tan 35^\\circ + \\tan 10^\\circ = 1 - \\tan 35^\\circ\\tan 10^\\circ \\implies \\tan 35^\\circ + \\tan 10^\\circ + \\tan 35^\\circ\\tan 10^\\circ = 1"
        }
      ],
      "ans": "1 \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 35,
      "q": "দেখাও যে, $\\tan 36^\\circ + \\tan 9^\\circ + \\tan 36^\\circ\\tan 9^\\circ = 1$",
      "given": "দুটি কোণ $36^\\circ$ ও $9^\\circ$।",
      "logic": "$36^\\circ + 9^\\circ = 45^\\circ$! আগের অঙ্কের মতোই $\\tan(36^\\circ + 9^\\circ) = 1$ নিয়ে আর-গুণন করব।",
      "steps": [
        {
          "note": "ধাপ ১ — আমরা জানি $\\tan 45^\\circ = 1$, অর্থাৎ $\\tan(36^\\circ + 9^\\circ) = 1$:",
          "tex": "\\frac{\\tan 36^\\circ + \\tan 9^\\circ}{1 - \\tan 36^\\circ\\tan 9^\\circ} = 1"
        },
        {
          "note": "ধাপ ২ — আর-গুণন ও পক্ষান্তর করে পাই:",
          "tex": "\\tan 36^\\circ + \\tan 9^\\circ = 1 - \\tan 36^\\circ\\tan 9^\\circ \\implies \\tan 36^\\circ + \\tan 9^\\circ + \\tan 36^\\circ\\tan 9^\\circ = 1"
        }
      ],
      "ans": "1 \\;(\\text{দেখানো হলো})"
    },
    {
      "num": 36,
      "q": "যদি $A + B = \\frac{\\pi}{4}$ হয়, তবে দেখাও যে, $(1 + \\tan A)(1 + \\tan B) = 2$",
      "given": "দেওয়া আছে, $A + B = \\frac{\\pi}{4}$ ($45^\\circ$)।",
      "logic": "আগে $\\tan A + \\tan B + \\tan A\\tan B = 1$ প্রমাণ করব, তারপর উভয় পক্ষে $1$ যোগ করে উৎপাদকে বিশ্লেষণ করলেই $(1+\\tan A)(1+\\tan B) = 2$!",
      "steps": [
        {
          "note": "ধাপ ১ — দেওয়া শর্তের উভয় পক্ষে $\\tan$ নিই ($\\tan\\frac{\\pi}{4} = 1$):",
          "tex": "\\tan(A + B) = \\tan\\frac{\\pi}{4} \\implies \\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B} = 1"
        },
        {
          "note": "ধাপ ২ — আর-গুণন ও পক্ষান্তর করি:",
          "tex": "\\tan A + \\tan B = 1 - \\tan A\\tan B \\implies \\tan A + \\tan B + \\tan A\\tan B = 1"
        },
        {
          "note": "ধাপ ৩ — উভয় পক্ষে $1$ যোগ করে জোড়ায় জোড়ায় কমন নিই:",
          "tex": "1 + \\tan A + \\tan B + \\tan A\\tan B = 1 + 1 \\implies 1(1 + \\tan A) + \\tan B(1 + \\tan A) = 2"
        },
        {
          "note": "ধাপ ৪ — $(1 + \\tan A)$ কমন নিয়ে পাই:",
          "tex": "\\therefore (1 + \\tan A)(1 + \\tan B) = 2"
        }
      ],
      "ans": "(1 + \\tan A)(1 + \\tan B) = 2 \\;(\\text{দেখানো হলো})"
    }
  ]
};

export const PATTERN_7 = {
  "id": "pattern-7",
  "gate": "গেট ২ · ৪৫° হ্যাক",
  "title": "প্যাটার্ন ৭: ৪৫° হ্যাক — (cos θ ± sin θ) / (cos θ ∓ sin θ) (সমস্যা ৩৭–৪১)",
  "litmusTest": "ভগ্নাংশের লব ও হরে একই দুটি পদ কিন্তু বিপরীত চিহ্ন (+/−), এবং পদ দুটির কোণ সমান অথবা কোণ দুটির যোগফল ঠিক 90° (যেমন 75°+15°=90°, 27°+63°=90°)।",
  "signal": "(cos θ ± sin θ)/(cos θ ∓ sin θ) অথবা ৯০° পরিপূরক দুটি sin বা দুটি cos-এর ভগ্নাংশ, উত্তরে tan(45° ± θ) বা ±√3।",
  "action": "(১) দুটিই sin বা cos হলে বড় কোণটিকে (90° − θ) বদলে cos θ ± sin θ চেহারায় আনো → (২) cos θ সামনে এনে লব ও হরকে cos θ দিয়ে ভাগ করো → (৩) 1 = tan 45° লিখে tan(45° ± θ) সূত্র বসাও!",
  "trap": "হরে (sin θ − cos θ) থাকলে বাইরে মাইনাস কমন না নেওয়া—যেমন সমস্যা ৪০-এ (cos 75° − cos 15°) = −(cos 15° − sin 15°)!",
  "formulas": [
    {
      "tex": "\\frac{\\cos\\theta \\pm \\sin\\theta}{\\cos\\theta \\mp \\sin\\theta} = \\frac{1 \\pm \\tan\\theta}{1 \\mp \\tan\\theta} = \\tan(45^\\circ \\pm \\theta)",
      "note": "লব ও হরকে cos θ দিয়ে ভাগ করে 1 = tan 45° বসালেই ১ লাইনে সূত্র"
    }
  ],
  "problems": [
    {
      "num": 37,
      "q": "প্রমাণ করো: $\\frac{\\cos 8^\\circ + \\sin 8^\\circ}{\\cos 8^\\circ - \\sin 8^\\circ} = \\tan 53^\\circ$",
      "given": "লব ও হরে একই কোণ $8^\\circ$-এর $\\cos$ ও $\\sin$ যোগ-বিয়োগ আছে।",
      "logic": "সরাসরি লব ও হরকে $\\cos 8^\\circ$ দিয়ে ভাগ করে $\\tan(45^\\circ + 8^\\circ) = \\tan 53^\\circ$ বানাব।",
      "steps": [
        {
          "note": "ধাপ ১ — বামপক্ষের লব ও হরকে $\\cos 8^\\circ$ দিয়ে ভাগ করি:",
          "tex": "\\text{বামপক্ষ} = \\frac{\\frac{\\cos 8^\\circ}{\\cos 8^\\circ} + \\frac{\\sin 8^\\circ}{\\cos 8^\\circ}}{\\frac{\\cos 8^\\circ}{\\cos 8^\\circ} - \\frac{\\sin 8^\\circ}{\\cos 8^\\circ}} = \\frac{1 + \\tan 8^\\circ}{1 - \\tan 8^\\circ}"
        },
        {
          "note": "ধাপ ২ — লবের $1$-কে $\\tan 45^\\circ$ এবং হরের $\\tan 8^\\circ$-এর সাথে $\\tan 45^\\circ (=1)$ গুণ আকারে লিখি:",
          "tex": "= \\frac{\\tan 45^\\circ + \\tan 8^\\circ}{1 - \\tan 45^\\circ\\tan 8^\\circ} = \\tan(45^\\circ + 8^\\circ) = \\tan 53^\\circ = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "\\tan 53^\\circ \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 38,
      "q": "প্রমাণ করো: $\\frac{\\cos 25^\\circ + \\sin 25^\\circ}{\\cos 25^\\circ - \\sin 25^\\circ} = \\cot 20^\\circ$",
      "given": "লব ও হরে $25^\\circ$-এর $\\cos$ ও $\\sin$ আছে, আর ডানপক্ষে $\\cot 20^\\circ$।",
      "logic": "$45^\\circ$ হ্যাক চালালে আসবে $\\tan(45^\\circ + 25^\\circ) = \\tan 70^\\circ$, যাকে $\\tan(90^\\circ - 20^\\circ) = \\cot 20^\\circ$ লিখলেই প্রমাণ!",
      "steps": [
        {
          "note": "ধাপ ১ — লব ও হরকে $\\cos 25^\\circ$ দিয়ে ভাগ করি:",
          "tex": "\\text{বামপক্ষ} = \\frac{1 + \\tan 25^\\circ}{1 - \\tan 25^\\circ} = \\frac{\\tan 45^\\circ + \\tan 25^\\circ}{1 - \\tan 45^\\circ\\tan 25^\\circ} = \\tan(45^\\circ + 25^\\circ) = \\tan 70^\\circ"
        },
        {
          "note": "ধাপ ২ — $70^\\circ = 90^\\circ - 20^\\circ$ বসাই:",
          "tex": "= \\tan(90^\\circ - 20^\\circ) = \\cot 20^\\circ = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "\\cot 20^\\circ \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 39,
      "q": "প্রমাণ করো: $\\frac{\\sin 75^\\circ + \\sin 15^\\circ}{\\sin 75^\\circ - \\sin 15^\\circ} = \\sqrt{3}$",
      "given": "লব ও হরে দুটিই $\\sin$ অনুপাত, এবং $75^\\circ + 15^\\circ = 90^\\circ$!",
      "logic": "প্রথমে বড় কোণ $\\sin 75^\\circ = \\cos 15^\\circ$ বানাব, তারপর $45^\\circ$ হ্যাক চালালেই $\\tan(45^\\circ + 15^\\circ) = \\tan 60^\\circ = \\sqrt{3}$!",
      "steps": [
        {
          "note": "ধাপ ১ — $\\sin 75^\\circ = \\sin(90^\\circ - 15^\\circ) = \\cos 15^\\circ$ বসিয়ে দিই:",
          "tex": "\\text{বামপক্ষ} = \\frac{\\cos 15^\\circ + \\sin 15^\\circ}{\\cos 15^\\circ - \\sin 15^\\circ}"
        },
        {
          "note": "ধাপ ২ — লব ও হরকে $\\cos 15^\\circ$ দিয়ে ভাগ করি এবং $1 = \\tan 45^\\circ$ বসাই:",
          "tex": "= \\frac{1 + \\tan 15^\\circ}{1 - \\tan 15^\\circ} = \\frac{\\tan 45^\\circ + \\tan 15^\\circ}{1 - \\tan 45^\\circ\\tan 15^\\circ} = \\tan(45^\\circ + 15^\\circ) = \\tan 60^\\circ = \\sqrt{3} = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "\\sqrt{3} \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 40,
      "q": "প্রমাণ করো: $\\frac{\\cos 75^\\circ + \\cos 15^\\circ}{\\cos 75^\\circ - \\cos 15^\\circ} = -\\sqrt{3}$",
      "given": "লব ও হরে দুটিই $\\cos$ অনুপাত ($75^\\circ + 15^\\circ = 90^\\circ$), আর ডানপক্ষে মাইনাস চিহ্নসহ $-\\sqrt{3}$ আছে!",
      "logic": "$\\cos 75^\\circ = \\sin 15^\\circ$ বসালে হরে আসবে $(\\sin 15^\\circ - \\cos 15^\\circ)$—এখান থেকে একটি মাইনাস কমন নিলেই $-\\frac{\\cos 15^\\circ + \\sin 15^\\circ}{\\cos 15^\\circ - \\sin 15^\\circ} = -\\tan 60^\\circ = -\\sqrt{3}$!",
      "steps": [
        {
          "note": "ধাপ ১ — $\\cos 75^\\circ = \\cos(90^\\circ - 15^\\circ) = \\sin 15^\\circ$ বসাই:",
          "tex": "\\text{বামপক্ষ} = \\frac{\\sin 15^\\circ + \\cos 15^\\circ}{\\sin 15^\\circ - \\cos 15^\\circ}"
        },
        {
          "note": "ধাপ ২ — হর থেকে মাইনাস ($-$) কমন নিয়ে $\\cos 15^\\circ$-কে সামনে আনি (এটাই মূল সতর্কতা!):",
          "tex": "= -\\frac{\\cos 15^\\circ + \\sin 15^\\circ}{\\cos 15^\\circ - \\sin 15^\\circ}"
        },
        {
          "note": "ধাপ ৩ — লব ও হরকে $\\cos 15^\\circ$ দিয়ে ভাগ করে $\\tan(45^\\circ + 15^\\circ)$ বসাই:",
          "tex": "= -\\frac{1 + \\tan 15^\\circ}{1 - \\tan 15^\\circ} = -\\tan(45^\\circ + 15^\\circ) = -\\tan 60^\\circ = -\\sqrt{3} = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "-\\sqrt{3} \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 41,
      "q": "প্রমাণ করো: $\\frac{\\cos 27^\\circ - \\cos 63^\\circ}{\\cos 27^\\circ + \\cos 63^\\circ} = \\tan 18^\\circ$",
      "given": "লব ও হরে দুটি $\\cos$, এবং $27^\\circ + 63^\\circ = 90^\\circ$!",
      "logic": "$\\cos 63^\\circ = \\sin 27^\\circ$ বসালেই $\\frac{\\cos 27^\\circ - \\sin 27^\\circ}{\\cos 27^\\circ + \\sin 27^\\circ} = \\tan(45^\\circ - 27^\\circ) = \\tan 18^\\circ$!",
      "steps": [
        {
          "note": "ধাপ ১ — $\\cos 63^\\circ = \\cos(90^\\circ - 27^\\circ) = \\sin 27^\\circ$ বসাই:",
          "tex": "\\text{বামপক্ষ} = \\frac{\\cos 27^\\circ - \\sin 27^\\circ}{\\cos 27^\\circ + \\sin 27^\\circ}"
        },
        {
          "note": "ধাপ ২ — লব ও হরকে $\\cos 27^\\circ$ দিয়ে ভাগ করে $1 = \\tan 45^\\circ$ বসাই:",
          "tex": "= \\frac{1 - \\tan 27^\\circ}{1 + \\tan 27^\\circ} = \\frac{\\tan 45^\\circ - \\tan 27^\\circ}{1 + \\tan 45^\\circ\\tan 27^\\circ} = \\tan(45^\\circ - 27^\\circ) = \\tan 18^\\circ = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "\\tan 18^\\circ \\;(\\text{প্রমাণিত})"
    }
  ]
};

export const PATTERN_8 = {
  "id": "pattern-8",
  "gate": "গেট ৩ · tan(α±β) টার্গেট",
  "title": "প্যাটার্ন ৮: tan/cot উল্টো-জোড়া ও সরাসরি tan(α ± β) প্রতিস্থাপন (সমস্যা ৪২–৪৪)",
  "litmusTest": "শর্তে tan বা cot দেওয়া আছে, এবং প্রমাণ করতে বলেছে সরাসরি tan(α ± β) বা cot(α ± β)-এর মান।",
  "signal": "একই জোড়ার cot α ± cot β ও tan α ± tan β দেওয়া, অথবা tan β-এর ভগ্নাংশ মান দিয়ে tan(α − β) চাওয়া।",
  "action": "(১) একই জোড়ার cot ও tan থাকলে cot = 1/tan লিখে ল.সা.গু করলেই tan α tan β বের হবে → (২) এরপর সরাসরি tan(α ± β) বা cot(α ± β) সূত্রে মান বসিয়ে ল.সা.গু করো।",
  "trap": "সমস্যা ৪৪-এ ল.সা.গু করার পর লবে sin α কমন নিয়ে sin²α + cos²α = 1 না বসানো।",
  "formulas": [
    {
      "tex": "\\cot\\alpha + \\cot\\beta = \\frac{\\tan\\alpha + \\tan\\beta}{\\tan\\alpha\\tan\\beta}, \\qquad \\tan(\\alpha \\pm \\beta) = \\frac{\\tan\\alpha \\pm \\tan\\beta}{1 \\mp \\tan\\alpha\\tan\\beta}",
      "note": "প্রথমে tan α tan β বের করে সরাসরি tan(α ± β) সূত্রে বসাও"
    }
  ],
  "problems": [
    {
      "num": 42,
      "q": "যদি $\\cot\\alpha + \\cot\\beta = a$, $\\tan\\alpha + \\tan\\beta = b$ এবং $\\alpha + \\beta = \\theta$ হয়, তবে প্রমাণ করো যে, $\\tan\\theta = \\frac{ab}{a - b}$",
      "given": "$\\cot\\alpha + \\cot\\beta = a$, $\\tan\\alpha + \\tan\\beta = b$ এবং $\\alpha + \\beta = \\theta$।",
      "logic": "$\\tan\\theta = \\tan(\\alpha + \\beta)$ বের করতে আমাদের দরকার $\\tan\\alpha + \\tan\\beta$ (যা $b$ দেওয়া আছে) এবং $\\tan\\alpha\\tan\\beta$। প্রথম সমীকরণের $\\cot$-কে $\\frac{1}{\\tan}$ বানিয়ে ল.সা.গু করলেই $\\tan\\alpha\\tan\\beta = \\frac{b}{a}$ বেরিয়ে আসবে!",
      "steps": [
        {
          "note": "ধাপ ১ — প্রথম সমীকরণে $\\cot = \\frac{1}{\\tan}$ বসিয়ে ল.সা.গু করি:",
          "tex": "\\cot\\alpha + \\cot\\beta = a \\implies \\frac{1}{\\tan\\alpha} + \\frac{1}{\\tan\\beta} = a \\implies \\frac{\\tan\\beta + \\tan\\alpha}{\\tan\\alpha\\tan\\beta} = a"
        },
        {
          "note": "ধাপ ২ — লবে $\\tan\\alpha + \\tan\\beta = b$ বসিয়ে $\\tan\\alpha\\tan\\beta$-এর মান বের করি:",
          "tex": "\\frac{b}{\\tan\\alpha\\tan\\beta} = a \\implies \\tan\\alpha\\tan\\beta = \\frac{b}{a}"
        },
        {
          "note": "ধাপ ৩ — এবার $\\tan\\theta = \\tan(\\alpha + \\beta)$ সূত্রে $\\tan\\alpha + \\tan\\beta = b$ এবং $\\tan\\alpha\\tan\\beta = \\frac{b}{a}$ বসাই:",
          "tex": "\\tan\\theta = \\tan(\\alpha + \\beta) = \\frac{\\tan\\alpha + \\tan\\beta}{1 - \\tan\\alpha\\tan\\beta} = \\frac{b}{1 - \\frac{b}{a}}"
        },
        {
          "note": "ধাপ ৪ — হরে ল.সা.গু $a$ নিয়ে উল্টে গুণ করি:",
          "tex": "= \\frac{b}{\\frac{a - b}{a}} = \\frac{ab}{a - b} \\quad (\\text{প্রমাণিত})"
        }
      ],
      "ans": "\\tan\\theta = \\frac{ab}{a - b} \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 43,
      "q": "যদি $\\tan\\alpha - \\tan\\beta = a$ এবং $\\cot\\beta - \\cot\\alpha = b$ হয়, তবে প্রমাণ করো যে, $\\cot(\\alpha - \\beta) = \\frac{1}{a} + \\frac{1}{b}$",
      "given": "$\\tan\\alpha - \\tan\\beta = a$ এবং $\\cot\\beta - \\cot\\alpha = b$।",
      "logic": "দ্বিতীয় সমীকরণ থেকে $\\tan\\alpha\\tan\\beta = \\frac{a}{b}$ বের করে $\\cot(\\alpha - \\beta) = \\frac{1 + \\tan\\alpha\\tan\\beta}{\\tan\\alpha - \\tan\\beta}$ সূত্রে বসিয়ে আলাদা ভাগ করলেই ডানপক্ষ!",
      "steps": [
        {
          "note": "ধাপ ১ — দ্বিতীয় সমীকরণে $\\cot = \\frac{1}{\\tan}$ বসিয়ে ল.সা.গু করি:",
          "tex": "\\cot\\beta - \\cot\\alpha = b \\implies \\frac{1}{\\tan\\beta} - \\frac{1}{\\tan\\alpha} = b \\implies \\frac{\\tan\\alpha - \\tan\\beta}{\\tan\\alpha\\tan\\beta} = b"
        },
        {
          "note": "ধাপ ২ — লবে $\\tan\\alpha - \\tan\\beta = a$ বসিয়ে পাই:",
          "tex": "\\frac{a}{\\tan\\alpha\\tan\\beta} = b \\implies \\tan\\alpha\\tan\\beta = \\frac{a}{b}"
        },
        {
          "note": "ধাপ ৩ — এবার $\\cot(\\alpha - \\beta) = \\frac{1}{\\tan(\\alpha - \\beta)}$ সূত্রে মান বসাই ও আলাদা ভাগ করি:",
          "tex": "\\cot(\\alpha - \\beta) = \\frac{1 + \\tan\\alpha\\tan\\beta}{\\tan\\alpha - \\tan\\beta} = \\frac{1 + \\frac{a}{b}}{a} = \\frac{1}{a} + \\frac{\\frac{a}{b}}{a} = \\frac{1}{a} + \\frac{1}{b}"
        }
      ],
      "ans": "\\cot(\\alpha - \\beta) = \\frac{1}{a} + \\frac{1}{b} \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 44,
      "q": "যদি $\\tan\\beta = \\frac{n\\sin\\alpha\\cos\\alpha}{1 - n\\sin^2\\alpha}$ হয়, তবে দেখাও যে, $\\tan(\\alpha - \\beta) = (1 - n)\\tan\\alpha$",
      "given": "$\\tan\\beta = \\frac{n\\sin\\alpha\\cos\\alpha}{1 - n\\sin^2\\alpha}$।",
      "logic": "বামপক্ষ $\\tan(\\alpha - \\beta) = \\frac{\\tan\\alpha - \\tan\\beta}{1 + \\tan\\alpha\\tan\\beta}$-এ $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$ এবং $\\tan\\beta$-এর মান বসিয়ে ল.সা.গু করলেই হরের $\\sin^2\\alpha$ কেটে গিয়ে ম্যাজিকের মতো $(1-n)\\tan\\alpha$ চলে আসবে!",
      "steps": [
        {
          "note": "ধাপ ১ — বামপক্ষে $\\tan(\\alpha - \\beta)$ সূত্র লিখে $\\tan\\alpha$ ও $\\tan\\beta$-এর মান বসাই:",
          "tex": "\\tan(\\alpha - \\beta) = \\frac{\\tan\\alpha - \\tan\\beta}{1 + \\tan\\alpha\\tan\\beta} = \\frac{\\frac{\\sin\\alpha}{\\cos\\alpha} - \\frac{n\\sin\\alpha\\cos\\alpha}{1 - n\\sin^2\\alpha}}{1 + \\frac{\\sin\\alpha}{\\cos\\alpha}\\cdot\\frac{n\\sin\\alpha\\cos\\alpha}{1 - n\\sin^2\\alpha}}"
        },
        {
          "note": "ধাপ ২ — লবে ল.সা.গু $\\cos\\alpha(1 - n\\sin^2\\alpha)$ এবং হরে $\\cos\\alpha$ কেটে ল.সা.গু $(1 - n\\sin^2\\alpha)$ নিই:",
          "tex": "= \\frac{\\frac{\\sin\\alpha(1 - n\\sin^2\\alpha) - n\\sin\\alpha\\cos^2\\alpha}{\\cos\\alpha(1 - n\\sin^2\\alpha)}}{\\frac{1 - n\\sin^2\\alpha + n\\sin^2\\alpha}{1 - n\\sin^2\\alpha}}"
        },
        {
          "note": "ধাপ ৩ — লবে $\\sin\\alpha$ কমন নিয়ে $\\sin^2\\alpha + \\cos^2\\alpha = 1$ এবং হরে $-n\\sin^2\\alpha + n\\sin^2\\alpha = 0$ বসাই:",
          "tex": "= \\frac{\\sin\\alpha\\{1 - n(\\sin^2\\alpha + \\cos^2\\alpha)\\}}{\\cos\\alpha} \\times \\frac{1 - n\\sin^2\\alpha}{1 - n\\sin^2\\alpha} = \\frac{\\sin\\alpha(1 - n)}{\\cos\\alpha} = (1 - n)\\tan\\alpha"
        }
      ],
      "ans": "(1 - n)\\tan\\alpha \\;(\\text{দেখানো হলো})"
    }
  ]
};
