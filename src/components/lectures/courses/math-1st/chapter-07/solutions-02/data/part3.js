export const PATTERN_9 = {
  "id": "pattern-9",
  "gate": "গেট ৩ · সহগ (a, b) দর্পণ জুটি",
  "title": "প্যাটার্ন ৯: সহগ (a, b) দর্পণ জুটি — বিস্তার-ভাগ বনাম আর-গুণন-কমন (সমস্যা ৪৫–৪৯)",
  "litmusTest": "শর্তে দুটি সহগ a ও b আছে: (৯ক) শর্তে যৌগিক কোণ ও উত্তরে একক tan/cot হলে বিস্তার করে ভাগ করো; (৯খ) ঠিক উল্টো—শর্তে একক tan θ বা cot θ ও উত্তরে যৌগিক sin(θ ± x) হলে আর-গুণন করে a, b কমন নাও!",
  "signal": "(৯ক) a cos(x+α) = b cos(x−α) → tan x; (৯খ) tan θ = (a sin x + b sin y)/(a cos x + b cos y) → a sin(θ−x) + b sin(θ−y) = 0।",
  "action": "দিক ১ (৯ক): যৌগিক কোণ বিস্তার করো → কাঙ্ক্ষিত চলক (sin x, cos x) দুই পাশে আলাদা করো → ভাগ করে tan/cot বানাও। দিক ২ (৯খ): tan/cot-কে sin/cos লিখে আর-গুণন করো → a ও b কমন নিলেই ভেতরে উল্টো sin(θ ± x)!",
  "trap": "৯(ক) ও ৯(খ)-এর দিক গুলিয়ে ফেলা—মনে রাখো: যৌগিক শর্তে থাকলে ভাঙবে, আর যৌগিক উত্তরে থাকলে আর-গুণন করে জোড়া বাঁধবে!",
  "formulas": [
    {
      "tex": "a\\sin/\\cos(\\text{যৌগিক}) = b\\sin/\\cos(\\text{যৌগিক}) \\xrightarrow{\\text{বিস্তার + ভাগ}} \\tan/\\cot(\\text{একক})",
      "note": "দিক ১ (৯ক): সমস্যা ৪৫–৪৭"
    },
    {
      "tex": "\\tan/\\cot\\theta = \\frac{a\\dots \\pm b\\dots}{a\\dots \\pm b\\dots} \\xrightarrow{\\text{আর-গুণন + কমন}} a\\sin(\\theta\\pm x) \\pm b\\sin(\\theta\\pm y) = 0",
      "note": "দিক ২ (৯খ): সমস্যা ৪৮–৪৯ (ঠিক দর্পণ উল্টো!)"
    }
  ],
  "problems": [
    {
      "num": 45,
      "q": "যদি $a\\cos(x + \\alpha) = b\\cos(x - \\alpha)$ হয়, তবে প্রমাণ করো যে, $(a + b)\\tan x = (a - b)\\cot\\alpha$",
      "given": "$a\\cos(x + \\alpha) = b\\cos(x - \\alpha)$।",
      "logic": "উভয় পক্ষে $\\cos(x \\pm \\alpha)$ বিস্তার করে $\\cos x\\cos\\alpha$ ও $\\sin x\\sin\\alpha$ আলাদা করব, তারপর উভয় পক্ষকে $\\cos x\\sin\\alpha$ দিয়ে ভাগ করলেই প্রমাণ!",
      "steps": [
        {
          "note": "ধাপ ১ — উভয় পক্ষে $\\cos(x \\pm \\alpha)$ বিস্তার করি:",
          "tex": "a(\\cos x\\cos\\alpha - \\sin x\\sin\\alpha) = b(\\cos x\\cos\\alpha + \\sin x\\sin\\alpha)"
        },
        {
          "note": "ধাপ ২ — গুণ করে $\\cos x\\cos\\alpha$ বামপক্ষে এবং $\\sin x\\sin\\alpha$ ডানপক্ষে সাজাই:",
          "tex": "a\\cos x\\cos\\alpha - b\\cos x\\cos\\alpha = a\\sin x\\sin\\alpha + b\\sin x\\sin\\alpha \\implies (a - b)\\cos x\\cos\\alpha = (a + b)\\sin x\\sin\\alpha"
        },
        {
          "note": "ধাপ ৩ — প্রমাণে $\\tan x = \\frac{\\sin x}{\\cos x}$ ও $\\cot\\alpha = \\frac{\\cos\\alpha}{\\sin\\alpha}$ আনতে উভয় পক্ষকে $\\cos x\\sin\\alpha$ দিয়ে ভাগ করি:",
          "tex": "(a - b)\\frac{\\cos x\\cos\\alpha}{\\cos x\\sin\\alpha} = (a + b)\\frac{\\sin x\\sin\\alpha}{\\cos x\\sin\\alpha} \\implies (a + b)\\tan x = (a - b)\\cot\\alpha"
        }
      ],
      "ans": "(a + b)\\tan x = (a - b)\\cot\\alpha \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 46,
      "q": "যদি $a\\sin(x + \\theta) = b\\sin(x - \\theta)$ হয়, তবে প্রমাণ করো যে, $(a - b)\\tan x + (a + b)\\tan\\theta = 0$",
      "given": "$a\\sin(x + \\theta) = b\\sin(x - \\theta)$।",
      "logic": "উভয় পক্ষে $\\sin(x \\pm \\theta)$ বিস্তার করে সব পদ একপাশে এনে $\\cos x\\cos\\theta$ দিয়ে ভাগ করলেই $\\tan x$ ও $\\tan\\theta$ চলে আসবে!",
      "steps": [
        {
          "note": "ধাপ ১ — $\\sin(x \\pm \\theta)$ বিস্তার করি:",
          "tex": "a(\\sin x\\cos\\theta + \\cos x\\sin\\theta) = b(\\sin x\\cos\\theta - \\cos x\\sin\\theta)"
        },
        {
          "note": "ধাপ ২ — সব পদ বামপক্ষে এনে কমন নিই:",
          "tex": "(a - b)\\sin x\\cos\\theta + (a + b)\\cos x\\sin\\theta = 0"
        },
        {
          "note": "ধাপ ৩ — উভয় পক্ষকে $\\cos x\\cos\\theta$ দিয়ে ভাগ করি:",
          "tex": "(a - b)\\frac{\\sin x\\cos\\theta}{\\cos x\\cos\\theta} + (a + b)\\frac{\\cos x\\sin\\theta}{\\cos x\\cos\\theta} = 0 \\implies (a - b)\\tan x + (a + b)\\tan\\theta = 0"
        }
      ],
      "ans": "(a - b)\\tan x + (a + b)\\tan\\theta = 0 \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 47,
      "q": "যদি $a\\sin(\\theta + \\alpha) = b\\sin(\\theta + \\beta)$ হয়, তবে দেখাও যে, $\\cot\\theta = \\frac{a\\cos\\alpha - b\\cos\\beta}{b\\sin\\beta - a\\sin\\alpha}$",
      "given": "$a\\sin(\\theta + \\alpha) = b\\sin(\\theta + \\beta)$।",
      "logic": "উভয় পক্ষে $\\sin$ বিস্তার করে $\\cos\\theta$ যুক্ত পদগুলো বামে এবং $\\sin\\theta$ যুক্ত পদগুলো ডানে নিয়ে $\\frac{\\cos\\theta}{\\sin\\theta} = \\cot\\theta$ বের করব!",
      "steps": [
        {
          "note": "ধাপ ১ — উভয় পক্ষে $\\sin(X + Y)$ বিস্তার করি:",
          "tex": "a(\\sin\\theta\\cos\\alpha + \\cos\\theta\\sin\\alpha) = b(\\sin\\theta\\cos\\beta + \\cos\\theta\\sin\\beta)"
        },
        {
          "note": "ধাপ ২ — $\\cos\\theta$ বামপক্ষে এবং $\\sin\\theta$ ডানপক্ষে এনে কমন নিই:",
          "tex": "b\\cos\\theta\\sin\\beta - a\\cos\\theta\\sin\\alpha = a\\sin\\theta\\cos\\alpha - b\\sin\\theta\\cos\\beta \\implies \\cos\\theta(b\\sin\\beta - a\\sin\\alpha) = \\sin\\theta(a\\cos\\alpha - b\\cos\\beta)"
        },
        {
          "note": "ধাপ ৩ — পক্ষান্তর করে $\\frac{\\cos\\theta}{\\sin\\theta} = \\cot\\theta$ বের করি:",
          "tex": "\\frac{\\cos\\theta}{\\sin\\theta} = \\frac{a\\cos\\alpha - b\\cos\\beta}{b\\sin\\beta - a\\sin\\alpha} \\implies \\cot\\theta = \\frac{a\\cos\\alpha - b\\cos\\beta}{b\\sin\\beta - a\\sin\\alpha}"
        }
      ],
      "ans": "\\cot\\theta = \\frac{a\\cos\\alpha - b\\cos\\beta}{b\\sin\\beta - a\\sin\\alpha} \\;(\\text{দেখানো হলো})"
    },
    {
      "num": 48,
      "q": "$\\tan\\theta = \\frac{a\\sin x + b\\sin y}{a\\cos x + b\\cos y}$ হলে দেখাও যে, $a\\sin(\\theta - x) + b\\sin(\\theta - y) = 0$",
      "given": "$\\tan\\theta = \\frac{a\\sin x + b\\sin y}{a\\cos x + b\\cos y}$।",
      "logic": "বামপক্ষে $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ লিখে আর-গুণন করে $a$ ও $b$-এর পদগুলো একসাথে কমন নিলেই উল্টো $\\sin(\\theta - x)$ ও $\\sin(\\theta - y)$ চলে আসবে!",
      "steps": [
        {
          "note": "ধাপ ১ — $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ লিখে আর-গুণন করি:",
          "tex": "\\frac{\\sin\\theta}{\\cos\\theta} = \\frac{a\\sin x + b\\sin y}{a\\cos x + b\\cos y} \\implies a\\sin\\theta\\cos x + b\\sin\\theta\\cos y = a\\cos\\theta\\sin x + b\\cos\\theta\\sin y"
        },
        {
          "note": "ধাপ ২ — সব পদ বামপক্ষে এনে $a$ ও $b$ কমন নিই:",
          "tex": "a(\\sin\\theta\\cos x - \\cos\\theta\\sin x) + b(\\sin\\theta\\cos y - \\cos\\theta\\sin y) = 0"
        },
        {
          "note": "ধাপ ৩ — উল্টো $\\sin(A - B)$ সূত্র প্রয়োগ করি:",
          "tex": "a\\sin(\\theta - x) + b\\sin(\\theta - y) = 0 \\quad (\\text{দেখানো হলো})"
        }
      ],
      "ans": "a\\sin(\\theta - x) + b\\sin(\\theta - y) = 0 \\;(\\text{দেখানো হলো})"
    },
    {
      "num": 49,
      "q": "$\\cot\\theta = \\frac{a\\cos x - b\\cos y}{a\\sin x + b\\sin y}$ হলে দেখাও যে, $\\frac{\\sin(\\theta - x)}{\\sin(\\theta + y)} = \\frac{b}{a}$",
      "given": "$\\cot\\theta = \\frac{a\\cos x - b\\cos y}{a\\sin x + b\\sin y}$।",
      "logic": "সমস্যা ৪৮-এর মতোই $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$ লিখে আর-গুণন করে $a$-এর পদ বামে ও $b$-এর পদ ডানে সাজাব!",
      "steps": [
        {
          "note": "ধাপ ১ — $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$ লিখে আর-গুণন করি:",
          "tex": "\\frac{\\cos\\theta}{\\sin\\theta} = \\frac{a\\cos x - b\\cos y}{a\\sin x + b\\sin y} \\implies a\\sin x\\cos\\theta + b\\sin y\\cos\\theta = a\\sin\\theta\\cos x - b\\sin\\theta\\cos y"
        },
        {
          "note": "ধাপ ২ — $a$-এর পদ বামপক্ষে এবং $b$-এর পদ ডানপক্ষে এনে কমন নিই:",
          "tex": "a(\\sin\\theta\\cos x - \\cos\\theta\\sin x) = b(\\sin\\theta\\cos y + \\cos\\theta\\sin y)"
        },
        {
          "note": "ধাপ ৩ — উল্টো $\\sin(\\theta - x)$ ও $\\sin(\\theta + y)$ সূত্র বসিয়ে অনুপাত বের করি:",
          "tex": "a\\sin(\\theta - x) = b\\sin(\\theta + y) \\implies \\frac{\\sin(\\theta - x)}{\\sin(\\theta + y)} = \\frac{b}{a}"
        }
      ],
      "ans": "\\frac{\\sin(\\theta - x)}{\\sin(\\theta + y)} = \\frac{b}{a} \\;(\\text{দেখানো হলো})"
    }
  ]
};

export const PATTERN_10 = {
  "id": "pattern-10",
  "gate": "গেট ৩ · অনুপাত চিহ্ন",
  "title": "প্যাটার্ন ১০: অনুপাত ও বিয়োজন-যোজন ইঞ্জিন (সমস্যা ৫০–৫১)",
  "litmusTest": "প্রমাণে (k − 1)/(k + 1) বা (x − y)/(x + y) (লবে বিয়োগ, হরে যোগ) দেখা যাচ্ছে এবং শর্তে দুটি কোণের যোগফল ধ্রুবক (θ + φ = α) ও দুটি tan-এর অনুপাত দেওয়া আছে।",
  "signal": "θ + φ = α এবং tan θ : tan φ = k : 1 (বা x : y) → প্রমাণে (k − 1)/(k + 1) বা (x − y)/(x + y)।",
  "action": "(১) tan θ / tan φ = k / 1 কে sin, cos ভেঙে (sin θ cos φ)/(cos θ sin φ) = k / 1 লেখো → (২) উভয় পক্ষে বিয়োজন-যোজন (লব − হর)/(লব + হর) করো → (৩) sin(θ − φ)/sin(θ + φ)-এ ধ্রুবক যোগফল বসাও!",
  "trap": "লবে বিয়োগ আর হরে যোগ ঠিক না রাখলে (k − 1)/(k + 1) উল্টে যায়।",
  "formulas": [
    {
      "tex": "\\frac{\\sin\\theta\\cos\\varphi}{\\cos\\theta\\sin\\varphi} = \\frac{k}{1} \\xrightarrow{\\text{বিয়োজন-যোজন}} \\frac{\\sin(\\theta - \\varphi)}{\\sin(\\theta + \\varphi)} = \\frac{k - 1}{k + 1}",
      "note": "প্রমাণে (k−1)/(k+1) দেখামাত্রই ১০০% ওভারশিওর বিয়োজন-যোজন!"
    }
  ],
  "problems": [
    {
      "num": 50,
      "q": "যদি $\\theta + \\varphi = \\alpha$ এবং $\\tan\\theta = k\\tan\\varphi$ হয়, তবে প্রমাণ করো যে, $\\sin(\\theta - \\varphi) = \\frac{k - 1}{k + 1}\\sin\\alpha$",
      "given": "$\\theta + \\varphi = \\alpha$ এবং $\\tan\\theta = k\\tan\\varphi$।",
      "logic": "প্রমাণে $\\frac{k - 1}{k + 1}$ দেখামাত্রই বুঝবে এখানে **বিয়োজন-যোজন** করতে হবে! আগে $\\frac{\\tan\\theta}{\\tan\\varphi} = \\frac{k}{1}$-কে $\\sin, \\cos$-এ ভাঙো।",
      "steps": [
        {
          "note": "ধাপ ১ — দেওয়া শর্তকে অনুপাতে লিখে $\\tan = \\frac{\\sin}{\\cos}$ বসাই:",
          "tex": "\\frac{\\tan\\theta}{\\tan\\varphi} = \\frac{k}{1} \\implies \\frac{\\frac{\\sin\\theta}{\\cos\\theta}}{\\frac{\\sin\\varphi}{\\cos\\varphi}} = \\frac{k}{1} \\implies \\frac{\\sin\\theta\\cos\\varphi}{\\cos\\theta\\sin\\varphi} = \\frac{k}{1}"
        },
        {
          "note": "ধাপ ২ — উভয় পক্ষে **বিয়োজন-যোজন** ($\\frac{\\text{লব} - \\text{হর}}{\\text{লব} + \\text{হর}}$) প্রয়োগ করি:",
          "tex": "\\frac{\\sin\\theta\\cos\\varphi - \\cos\\theta\\sin\\varphi}{\\sin\\theta\\cos\\varphi + \\cos\\theta\\sin\\varphi} = \\frac{k - 1}{k + 1}"
        },
        {
          "note": "ধাপ ৩ — লবে $\\sin(\\theta - \\varphi)$ ও হরে $\\sin(\\theta + \\varphi)$ সূত্র বসিয়ে $\\theta + \\varphi = \\alpha$ বসাই:",
          "tex": "\\frac{\\sin(\\theta - \\varphi)}{\\sin(\\theta + \\varphi)} = \\frac{k - 1}{k + 1} \\implies \\frac{\\sin(\\theta - \\varphi)}{\\sin\\alpha} = \\frac{k - 1}{k + 1} \\implies \\sin(\\theta - \\varphi) = \\frac{k - 1}{k + 1}\\sin\\alpha"
        }
      ],
      "ans": "\\sin(\\theta - \\varphi) = \\frac{k - 1}{k + 1}\\sin\\alpha \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 51,
      "q": "$\\theta$ কোণকে $\\alpha$ ও $\\beta$ অংশে এমনভাবে বিভক্ত করা হলো যেন $\\tan\\alpha : \\tan\\beta = x : y$ হয়; প্রমাণ করো যে, $\\sin(\\alpha - \\beta) = \\frac{x - y}{x + y}\\sin\\theta$",
      "given": "$\\alpha + \\beta = \\theta$ এবং $\\frac{\\tan\\alpha}{\\tan\\beta} = \\frac{x}{y}$।",
      "logic": "সমস্যা ৫০-এর হুবহু জমজ অঙ্ক! প্রমাণে $\\frac{x - y}{x + y}$ থাকায় $\\frac{\\sin\\alpha\\cos\\beta}{\\cos\\alpha\\sin\\beta} = \\frac{x}{y}$ লিখে **বিয়োজন-যোজন** করব!",
      "steps": [
        {
          "note": "ধাপ ১ — দেওয়া অনুপাতকে $\\sin, \\cos$-এ ভাঙি:",
          "tex": "\\frac{\\tan\\alpha}{\\tan\\beta} = \\frac{x}{y} \\implies \\frac{\\sin\\alpha\\cos\\beta}{\\cos\\alpha\\sin\\beta} = \\frac{x}{y}"
        },
        {
          "note": "ধাপ ২ — উভয় পক্ষে বিয়োজন-যোজন করে উল্টো সূত্র ও $\\alpha + \\beta = \\theta$ বসাই:",
          "tex": "\\frac{\\sin\\alpha\\cos\\beta - \\cos\\alpha\\sin\\beta}{\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta} = \\frac{x - y}{x + y} \\implies \\frac{\\sin(\\alpha - \\beta)}{\\sin(\\alpha + \\beta)} = \\frac{x - y}{x + y} \\implies \\sin(\\alpha - \\beta) = \\frac{x - y}{x + y}\\sin\\theta"
        }
      ],
      "ans": "\\sin(\\alpha - \\beta) = \\frac{x - y}{x + y}\\sin\\theta \\;(\\text{প্রমাণিত})"
    }
  ]
};

export const PATTERN_11 = {
  "id": "pattern-11",
  "gate": "গেট ৩ · ৩টি বিশেষ সিগনেচার",
  "title": "প্যাটার্ন ১১: ৩টি বিশেষ বীজগাণিতিক রত্ন — R-পদ্ধতি ও বর্গ-সমষ্টি (সমস্যা ৫২–৫৪)",
  "litmusTest": "৩টি ইউনিক সিগনেচার: (ক) উত্তরে √(a² + b²) (সমস্যা ৫২); (খ) দুটি সমীকরণের বামে cos A ও sin A (সমস্যা ৫৩); (গ) তিনটি চক্রক্রমিক cos-এর যোগফল = −3/2 (সমস্যা ৫৪)।",
  "signal": "a cos θ + b sin θ → √(a²+b²); অথবা √2 cos A ও √2 sin A; অথবা Σ cos(β − γ) = −3/2।",
  "action": "৫২: √(a²+b²) কমন নিয়ে R-পদ্ধতি; ৫৩: (i)² + (ii)² করে cos²A + sin²A = 1 দিয়ে A অপসারণ; ৫৪: ২ গুণ করে 3 = Σ(cos² + sin²) বসিয়ে (Σ cos α)² + (Σ sin α)² = 0 প্রমাণ।",
  "trap": "সমস্যা ৫৩-এ sin B − sin³B = sin B cos²B না বসিয়ে বর্গ করলে অঙ্ক অযথা অনেক বড় হয়ে যায়।",
  "formulas": [
    {
      "tex": "a\\cos\\theta + b\\sin\\theta = \\sqrt{a^2+b^2}\\cos(\\theta - \\alpha) \\quad \\left(\\tan\\alpha = \\frac{b}{a}\\right)",
      "note": "হারমোনিক সংযোজন (R-পদ্ধতি — সমস্যা ৫২)"
    },
    {
      "tex": "(\\sum\\cos\\alpha)^2 + (\\sum\\sin\\alpha)^2 = 0 \\implies \\sum\\cos\\alpha = 0,\\; \\sum\\sin\\alpha = 0",
      "note": "বাস্তব বর্গের সমষ্টি শূন্য হলে প্রতিটি বর্গ শূন্য (সমস্যা ৫৪)"
    }
  ],
  "problems": [
    {
      "num": 52,
      "q": "যদি $\\tan\\alpha = \\frac{b}{a}$ হয়, তবে প্রমাণ করো যে, $a\\cos\\theta + b\\sin\\theta = \\sqrt{a^2 + b^2}\\cos(\\theta - \\alpha)$",
      "given": "$\\tan\\alpha = \\frac{b}{a}$ (অর্থাৎ লম্ব $= b$, ভূমি $= a$)।",
      "logic": "এটিকে বলে **হারমোনিক সংযোজন** ($R$-পদ্ধতি)। $\\tan\\alpha = \\frac{b}{a}$ থেকে অতিভুজ $\\sqrt{a^2 + b^2}$ বের করে বামপক্ষ থেকে $\\sqrt{a^2 + b^2}$ কমন নিলেই ভেতরে $\\cos(\\theta - \\alpha)$ তৈরি হবে!",
      "steps": [
        {
          "note": "ধাপ ১ — $\\tan\\alpha = \\frac{b}{a}$ হওয়ায় সমকোণী ত্রিভুজের অতিভুজ $= \\sqrt{a^2 + b^2}$। তাই:",
          "tex": "\\cos\\alpha = \\frac{a}{\\sqrt{a^2 + b^2}}, \\qquad \\sin\\alpha = \\frac{b}{\\sqrt{a^2 + b^2}}"
        },
        {
          "note": "ধাপ ২ — বামপক্ষ থেকে $\\sqrt{a^2 + b^2}$ কমন নিই (অর্থাৎ প্রতিটি পদকে $\\sqrt{a^2 + b^2}$ দিয়ে ভাগ করি):",
          "tex": "\\text{বামপক্ষ} = a\\cos\\theta + b\\sin\\theta = \\sqrt{a^2 + b^2}\\left(\\frac{a}{\\sqrt{a^2 + b^2}}\\cos\\theta + \\frac{b}{\\sqrt{a^2 + b^2}}\\sin\\theta\\right)"
        },
        {
          "note": "ধাপ ৩ — ধাপ ১-এর মান বসিয়ে উল্টো $\\cos(\\theta - \\alpha)$ সূত্র প্রয়োগ করি:",
          "tex": "= \\sqrt{a^2 + b^2}(\\cos\\theta\\cos\\alpha + \\sin\\theta\\sin\\alpha) = \\sqrt{a^2 + b^2}\\cos(\\theta - \\alpha) = \\text{ডানপক্ষ}"
        }
      ],
      "ans": "\\sqrt{a^2 + b^2}\\cos(\\theta - \\alpha) \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 53,
      "q": "যদি $\\sqrt{2}\\cos A = \\cos B + \\cos^3 B$ এবং $\\sqrt{2}\\sin A = \\sin B - \\sin^3 B$ হয়, তবে প্রমাণ করো যে, $\\csc(A - B) = \\pm 3$",
      "given": "(১) $\\sqrt{2}\\cos A = \\cos B + \\cos^3 B$ এবং (২) $\\sqrt{2}\\sin A = \\sin B - \\sin^3 B$।",
      "logic": "দুর্দান্ত কৌশল: প্রথমে ২য় সমীকরণে $\\sin B - \\sin^3 B = \\sin B(1 - \\sin^2 B) = \\sin B\\cos^2 B$ লিখব! তারপর (১)² + (২)² করলে $A$ গায়েব হয়ে $\\cos^2 B = \\frac{2}{3}$ বের হবে, আর $\\sqrt{2}\\sin(A - B)$ হিসাব করলেই $\\cos^3 B$ পদ কেটে গিয়ে $-\\sin B\\cos B$ থাকবে!",
      "steps": [
        {
          "note": "ধাপ ১ — দেওয়া দুটি সমীকরণ সাজিয়ে লিখি ($1 - \\sin^2 B = \\cos^2 B$):",
          "tex": "\\sqrt{2}\\cos A = \\cos B(1 + \\cos^2 B) \\;\\cdots(i), \\qquad \\sqrt{2}\\sin A = \\sin B(1 - \\sin^2 B) = \\sin B\\cos^2 B \\;\\cdots(ii)"
        },
        {
          "note": "ধাপ ২ — $(i)^2 + (ii)^2$ করে বামপক্ষে $\\cos^2 A + \\sin^2 A = 1$ এবং ডানপক্ষে $\\sin^2 B = 1 - \\cos^2 B$ বসাই:",
          "tex": "2(\\cos^2 A + \\sin^2 A) = \\cos^2 B(1 + \\cos^2 B)^2 + \\sin^2 B\\cos^4 B"
        },
        {
          "note": "ধাপ ৩ — ডানপক্ষে $\\cos^2 B$ কমন নিয়ে বিস্তার করি (লক্ষ করো $\\cos^4 B$ পুরোপুরি কেটে যাবে!):",
          "tex": "2 = \\cos^2 B\\left[(1 + 2\\cos^2 B + \\cos^4 B) + (1 - \\cos^2 B)\\cos^2 B\\right] = \\cos^2 B(1 + 3\\cos^2 B)"
        },
        {
          "note": "ধাপ ৪ — দ্বিঘাত সমীকরণ সমাধান করি ($3\\cos^4 B + \\cos^2 B - 2 = 0$):",
          "tex": "3\\cos^4 B + 3\\cos^2 B - 2\\cos^2 B - 2 = 0 \\implies (3\\cos^2 B - 2)(\\cos^2 B + 1) = 0"
        },
        {
          "note": "ধাপ ৫ — যেহেতু $\\cos^2 B + 1 \\neq 0$, তাই $\\cos^2 B = \\frac{2}{3}$ এবং $\\sin^2 B = 1 - \\frac{2}{3} = \\frac{1}{3}$:",
          "tex": "\\cos B = \\pm\\sqrt{\\frac{2}{3}}, \\qquad \\sin B = \\pm\\frac{1}{\\sqrt{3}}"
        },
        {
          "note": "ধাপ ৬ — এবার $\\sqrt{2}\\sin(A - B) = (\\sqrt{2}\\sin A)\\cos B - (\\sqrt{2}\\cos A)\\sin B$-এ $(i)$ ও $(ii)$ বসাই:",
          "tex": "\\sqrt{2}\\sin(A - B) = (\\sin B\\cos^2 B)\\cos B - (\\cos B + \\cos^3 B)\\sin B = \\sin B\\cos^3 B - \\sin B\\cos B - \\sin B\\cos^3 B = -\\sin B\\cos B"
        },
        {
          "note": "ধাপ ৭ — $\\sin B$ ও $\\cos B$-এর মান বসিয়ে উল্টে দিই ($\\sqrt{2}$ কেটে যায়!):",
          "tex": "\\sin(A - B) = -\\frac{1}{\\sqrt{2}}\\left(\\pm\\frac{1}{\\sqrt{3}}\\right)\\left(\\pm\\sqrt{\\frac{2}{3}}\\right) = \\pm\\frac{1}{3} \\implies \\csc(A - B) = \\frac{1}{\\sin(A - B)} = \\pm 3"
        }
      ],
      "ans": "\\csc(A - B) = \\pm 3 \\;(\\text{প্রমাণিত})"
    },
    {
      "num": 54,
      "q": "যদি $\\cos(\\beta - \\gamma) + \\cos(\\gamma - \\alpha) + \\cos(\\alpha - \\beta) = -\\frac{3}{2}$ হয়, তবে দেখাও যে, $\\sum\\cos\\alpha = 0$ এবং $\\sum\\sin\\alpha = 0$",
      "given": "$\\cos(\\beta - \\gamma) + \\cos(\\gamma - \\alpha) + \\cos(\\alpha - \\beta) = -\\frac{3}{2}$। (এখানে $\\sum\\cos\\alpha = \\cos\\alpha + \\cos\\beta + \\cos\\gamma$।)",
      "logic": "বাস্তব সংখ্যার বর্গের সমষ্টি শূন্য হলে প্রতিটি বর্গ আলাদাভাবে শূন্য হয়! তাই উভয় পক্ষে $2$ গুণ করে বামে $3$-কে $(\\cos^2\\alpha+\\sin^2\\alpha)+(\\cos^2\\beta+\\sin^2\\beta)+(\\cos^2\\gamma+\\sin^2\\gamma)$ লিখলেই দুটি পূর্ণবর্গ $(a+b+c)^2$ তৈরি হবে!",
      "steps": [
        {
          "note": "ধাপ ১ — উভয় পক্ষে $2$ গুণ করে $-3$-কে বামপক্ষে নিয়ে আসি:",
          "tex": "3 + 2\\cos(\\beta - \\gamma) + 2\\cos(\\gamma - \\alpha) + 2\\cos(\\alpha - \\beta) = 0"
        },
        {
          "note": "ধাপ ২ — $3 = 1 + 1 + 1$-এর স্থানে তিনটি $(\\cos^2 + \\sin^2)$ এবং প্রতিটি $\\cos(X - Y)$ বিস্তার করি:",
          "tex": "\\begin{aligned}(\\cos^2\\alpha+\\sin^2\\alpha) + (\\cos^2\\beta+\\sin^2\\beta) + (\\cos^2\\gamma+\\sin^2\\gamma) \\\\ + 2(\\cos\\beta\\cos\\gamma+\\sin\\beta\\sin\\gamma) + 2(\\cos\\gamma\\cos\\alpha+\\sin\\gamma\\sin\\alpha) + 2(\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta) = 0\\end{aligned}"
        },
        {
          "note": "ধাপ ৩ — $\\cos$-এর সব পদ একসাথে এবং $\\sin$-এর সব পদ একসাথে সাজিয়ে $(x+y+z)^2$ সূত্র লিখি:",
          "tex": "(\\cos\\alpha + \\cos\\beta + \\cos\\gamma)^2 + (\\sin\\alpha + \\sin\\beta + \\sin\\gamma)^2 = 0"
        },
        {
          "note": "ধাপ ৪ — যেহেতু দুটি বাস্তব রাশির বর্গের যোগফল শূন্য, তাই প্রতিটি রাশি পৃথকভাবে শূন্য হতে হবে:",
          "tex": "\\cos\\alpha + \\cos\\beta + \\cos\\gamma = 0 \\implies \\sum\\cos\\alpha = 0, \\qquad \\sin\\alpha + \\sin\\beta + \\sin\\gamma = 0 \\implies \\sum\\sin\\alpha = 0"
        }
      ],
      "ans": "\\sum\\cos\\alpha = 0 \\;\\text{এবং}\\; \\sum\\sin\\alpha = 0 \\;(\\text{দেখানো হলো})"
    }
  ]
};
