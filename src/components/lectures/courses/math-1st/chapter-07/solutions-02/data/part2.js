export const PATTERN_3 = {
  id: 'pattern-3',
  title: 'প্যাটার্ন ৩: সরাসরি বিস্তার, sin/cos রূপান্তর ও বর্গ-অনুসিদ্ধান্ত (সমস্যা ১৭–২৩)',
  signal: 'বামপক্ষে (A ± B)-এর যোগ/বিয়োগ বা tan/cot ভগ্নাংশ, অথচ ডানপক্ষে 0, sin 2A বা (sin²A − sin²B)।',
  action: 'ভগ্নাংশের লবে sin(B−C) ও হরে cosB cosC থাকলে বিস্তার করে আলাদা ভাগ করো; আর tan/cot থেকে sin/cos প্রমাণে sin/cos ভেঙে ল.সা.গু করলেই বর্গ-অনুসিদ্ধান্ত চলে আসবে।',
  trap: 'হরের sin(A+B)sin(A−B) = sin²A − sin²B এবং cos(A+B)cos(A−B) = cos²A − sin²B (বা cos²B − sin²A) গুলিয়ে ফেলা।',
  formulas: [
    {
      tex: '\\sin(A+B)\\sin(A-B) = \\sin^2 A - \\sin^2 B, \\qquad \\cos(A+B)\\cos(A-B) = \\cos^2 B - \\sin^2 A',
      note: 'tan/cot ল.সা.গু করলেই হরে এই দুটি অনুসিদ্ধান্ত তৈরি হয়',
    },
  ],
  problems: [
    {
      num: 17,
      q: 'প্রমাণ করো: $\\cos A + \\cos(120^\\circ - A) + \\cos(120^\\circ + A) = 0$',
      given: '$\\cos A$-এর সাথে $\\cos(120^\\circ - A)$ ও $\\cos(120^\\circ + A)$ যোগ আকারে আছে।',
      logic: 'শেষ দুটি পদ সরাসরি $\\cos(X \\mp Y)$ সূত্রে বিস্তার করলে $\\sin 120^\\circ\\sin A$ অংশ দুটি কেটে যাবে এবং $\\cos 120^\\circ = -\\frac{1}{2}$ বসালেই উত্তর ০!',
      steps: [
        {
          note: 'ধাপ ১ — $\\cos(120^\\circ - A)$ এবং $\\cos(120^\\circ + A)$ বিস্তার করি:',
          tex: '\\text{বামপক্ষ} = \\cos A + (\\cos 120^\\circ\\cos A + \\sin 120^\\circ\\sin A) + (\\cos 120^\\circ\\cos A - \\sin 120^\\circ\\sin A)',
        },
        {
          note: 'ধাপ ২ — $+\\sin 120^\\circ\\sin A$ এবং $-\\sin 120^\\circ\\sin A$ কাটাকাটি হয়ে যায়:',
          tex: '= \\cos A + 2\\cos 120^\\circ\\cos A',
        },
        {
          note: 'ধাপ ৩ — $\\cos 120^\\circ = \\cos(180^\\circ - 60^\\circ) = -\\cos 60^\\circ = -\\frac{1}{2}$ বসাই:',
          tex: '= \\cos A + 2\\left(-\\frac{1}{2}\\right)\\cos A = \\cos A - \\cos A = 0 = \\text{ডানপক্ষ}',
        },
      ],
      ans: '0 \\;(\\text{প্রমাণিত})',
    },
    {
      num: 18,
      q: 'প্রমাণ করো: $\\frac{\\sin(B - C)}{\\cos B\\cos C} + \\frac{\\sin(C - A)}{\\cos C\\cos A} + \\frac{\\sin(A - B)}{\\cos A\\cos B} = 0$',
      given: 'চক্রক্রমিকভাবে ৩টি ভগ্নাংশ যোগ আকারে আছে।',
      logic: 'প্রতিটি ভগ্নাংশের লব বিস্তার করে হর দিয়ে আলাদা আলাদা ভাগ করলেই $\\tan B - \\tan C$ আকার নেবে এবং সব পদ টেলিস্কোপিং হয়ে কেটে ০ হবে!',
      steps: [
        {
          note: 'ধাপ ১ — প্রথম ভগ্নাংশটি ভেঙে আলাদা ভাগ করি:',
          tex: '\\frac{\\sin(B - C)}{\\cos B\\cos C} = \\frac{\\sin B\\cos C - \\cos B\\sin C}{\\cos B\\cos C} = \\frac{\\sin B\\cos C}{\\cos B\\cos C} - \\frac{\\cos B\\sin C}{\\cos B\\cos C} = \\tan B - \\tan C',
        },
        {
          note: 'ধাপ ২ — অনুরূপভাবে ২য় ও ৩য় ভগ্নাংশ থেকে পাই:',
          tex: '\\frac{\\sin(C - A)}{\\cos C\\cos A} = \\tan C - \\tan A, \\qquad \\frac{\\sin(A - B)}{\\cos A\\cos B} = \\tan A - \\tan B',
        },
        {
          note: 'ধাপ ৩ — তিনটি মান বামপক্ষে যোগ করলে প্রতিটি পদ তার বিপরীত চিহ্নের সাথে কেটে যায়:',
          tex: '\\text{বামপক্ষ} = (\\tan B - \\tan C) + (\\tan C - \\tan A) + (\\tan A - \\tan B) = 0 = \\text{ডানপক্ষ}',
        },
      ],
      ans: '0 \\;(\\text{প্রমাণিত})',
    },
    {
      num: 19,
      q: 'প্রমাণ করো: $\\frac{\\cos(45^\\circ + A) + \\cos(45^\\circ - A)}{\\cos(45^\\circ - A) - \\cos(45^\\circ + A)} = \\cot A$',
      given: 'লবে $\\cos(45^\\circ \\pm A)$-এর যোগফল এবং হরে বিয়োগফল আছে।',
      logic: 'সরাসরি $\\cos(45^\\circ \\pm A)$ বিস্তার করলেই লবে শুধু $\\cos A$ আর হরে শুধু $\\sin A$ বেঁচে থাকবে!',
      steps: [
        {
          note: 'ধাপ ১ — লব এবং হরে $\\cos(45^\\circ \\pm A)$ বিস্তার করি:',
          tex: '\\text{লব} = (\\cos 45^\\circ\\cos A - \\sin 45^\\circ\\sin A) + (\\cos 45^\\circ\\cos A + \\sin 45^\\circ\\sin A) = 2\\cos 45^\\circ\\cos A',
        },
        {
          note: 'ধাপ ২ — হরের বিস্তার (সতর্কতা: মাইনাস চিহ্ন বন্ধনীর ভেতরের সব চিহ্ন বদলে দেয়!):',
          tex: '\\text{হর} = (\\cos 45^\\circ\\cos A + \\sin 45^\\circ\\sin A) - (\\cos 45^\\circ\\cos A - \\sin 45^\\circ\\sin A) = 2\\sin 45^\\circ\\sin A',
        },
        {
          note: 'ধাপ ৩ — ভাগ করি ($\\cos 45^\\circ = \\sin 45^\\circ = \\frac{1}{\\sqrt{2}}$ হওয়ায় কেটে যায়):',
          tex: '\\text{বামপক্ষ} = \\frac{2\\cos 45^\\circ\\cos A}{2\\sin 45^\\circ\\sin A} = \\frac{\\cos A}{\\sin A} = \\cot A = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\cot A \\;(\\text{প্রমাণিত})',
    },
    {
      num: 20,
      q: 'প্রমাণ করো: $\\frac{\\tan\\left(\\frac{\\pi}{4} + \\theta\\right) - \\tan\\left(\\frac{\\pi}{4} - \\theta\\right)}{\\tan\\left(\\frac{\\pi}{4} + \\theta\\right) + \\tan\\left(\\frac{\\pi}{4} - \\theta\\right)} = \\sin 2\\theta$',
      given: 'বামপক্ষে $\\tan$ কিন্তু ডানপক্ষে $\\sin 2\\theta$ আছে।',
      logic: 'ডানপক্ষে $\\sin$ থাকায় বামপক্ষের সব $\\tan$-কে $\\frac{\\sin}{\\cos}$-এ ভেঙে ল.সা.গু করব—হরের সাধারণ অংশ কেটে গিয়ে সরাসরি $\\frac{\\sin(A-B)}{\\sin(A+B)}$ চলে আসবে!',
      steps: [
        {
          note: 'ধাপ ১ — ধরি $A = \\frac{\\pi}{4} + \\theta$ এবং $B = \\frac{\\pi}{4} - \\theta$। প্রতিটি $\\tan$-কে $\\frac{\\sin}{\\cos}$ লিখি:',
          tex: '\\text{বামপক্ষ} = \\frac{\\frac{\\sin A}{\\cos A} - \\frac{\\sin B}{\\cos B}}{\\frac{\\sin A}{\\cos A} + \\frac{\\sin B}{\\cos B}} = \\frac{\\frac{\\sin A\\cos B - \\cos A\\sin B}{\\cos A\\cos B}}{\\frac{\\sin A\\cos B + \\cos A\\sin B}{\\cos A\\cos B}}',
        },
        {
          note: 'ধাপ ২ — উভয় হরের $\\cos A\\cos B$ কাটাকাটি করে উল্টো $\\sin(A\\mp B)$ সূত্র বসাই:',
          tex: '= \\frac{\\sin A\\cos B - \\cos A\\sin B}{\\sin A\\cos B + \\cos A\\sin B} = \\frac{\\sin(A - B)}{\\sin(A + B)}',
        },
        {
          note: 'ধাপ ৩ — $A$ ও $B$-এর মান বসিয়ে দিই ($A - B = 2\\theta$ এবং $A + B = \\frac{\\pi}{2}$):',
          tex: '= \\frac{\\sin\\left\\{\\left(\\frac{\\pi}{4}+\\theta\\right) - \\left(\\frac{\\pi}{4}-\\theta\\right)\\right\\}}{\\sin\\left\\{\\left(\\frac{\\pi}{4}+\\theta\\right) + \\left(\\frac{\\pi}{4}-\\theta\\right)\\right\\}} = \\frac{\\sin 2\\theta}{\\sin\\frac{\\pi}{2}} = \\frac{\\sin 2\\theta}{1} = \\sin 2\\theta = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\sin 2\\theta \\;(\\text{প্রমাণিত})',
    },
    {
      num: 21,
      q: 'প্রমাণ করো: $2\\sin\\left(\\frac{\\pi}{4} + A\\right)\\cos\\left(\\frac{\\pi}{4} + B\\right) = \\cos(A + B) + \\sin(A - B)$',
      given: 'বামপক্ষে $\\sin\\left(\\frac{\\pi}{4}+A\\right)$ ও $\\cos\\left(\\frac{\\pi}{4}+B\\right)$-এর গুণফল আছে।',
      logic: 'দুটি পদই বিস্তার করে $\\frac{1}{\\sqrt{2}}$ কমন নিলে $2 \\times \\frac{1}{\\sqrt{2}} \\times \\frac{1}{\\sqrt{2}} = 1$ হয়ে যাবে! তারপর সাধারণ গুণ করে সাজালেই ডানপক্ষ!',
      steps: [
        {
          note: 'ধাপ ১ — দুটি পদকে যৌগিক কোণের সূত্রে বিস্তার করি ($\\sin\\frac{\\pi}{4} = \\cos\\frac{\\pi}{4} = \\frac{1}{\\sqrt{2}}$):',
          tex: '\\sin\\left(\\frac{\\pi}{4}+A\\right) = \\frac{1}{\\sqrt{2}}(\\cos A + \\sin A), \\qquad \\cos\\left(\\frac{\\pi}{4}+B\\right) = \\frac{1}{\\sqrt{2}}(\\cos B - \\sin B)',
        },
        {
          note: 'ধাপ ২ — বামপক্ষে বসিয়ে $2 \\cdot \\frac{1}{\\sqrt{2}} \\cdot \\frac{1}{\\sqrt{2}} = 1$ সরল করি এবং বন্ধনী দুটি গুণ করি:',
          tex: '\\text{বামপক্ষ} = 2\\cdot\\frac{1}{2}(\\cos A + \\sin A)(\\cos B - \\sin B) = \\cos A\\cos B - \\cos A\\sin B + \\sin A\\cos B - \\sin A\\sin B',
        },
        {
          note: 'ধাপ ৩ — $\\cos(A+B)$ এবং $\\sin(A-B)$-এর জোড়া আলাদা করে সাজাই:',
          tex: '= (\\cos A\\cos B - \\sin A\\sin B) + (\\sin A\\cos B - \\cos A\\sin B) = \\cos(A + B) + \\sin(A - B) = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\cos(A + B) + \\sin(A - B) \\;(\\text{প্রমাণিত})',
    },
    {
      num: 22,
      q: 'প্রমাণ করো: $\\tan\\left(\\alpha + \\frac{\\pi}{3}\\right) + \\tan\\left(\\alpha - \\frac{\\pi}{3}\\right) = \\frac{4\\sin 2\\alpha}{1 - 4\\sin^2\\alpha}$',
      given: 'বামপক্ষে $\\tan$-এর যোগফল এবং ডানপক্ষে $\\sin 2\\alpha$ ও $\\sin^2\\alpha$ আছে।',
      logic: 'বামপক্ষকে $\\frac{\\sin}{\\cos}$-এ ভেঙে ল.সা.গু করব—লবে সরাসরি $\\sin 2\\alpha$ এবং হরে অনুসিদ্ধান্ত $\\cos(A+B)\\cos(A-B) = \\cos^2 B - \\sin^2 A$ বসাব!',
      steps: [
        {
          note: 'ধাপ ১ — $\\frac{\\sin}{\\cos}$ ভেঙে ল.সা.গু করি:',
          tex: '\\text{বামপক্ষ} = \\frac{\\sin\\left(\\alpha+\\frac{\\pi}{3}\\right)\\cos\\left(\\alpha-\\frac{\\pi}{3}\\right) + \\cos\\left(\\alpha+\\frac{\\pi}{3}\\right)\\sin\\left(\\alpha-\\frac{\\pi}{3}\\right)}{\\cos\\left(\\alpha+\\frac{\\pi}{3}\\right)\\cos\\left(\\alpha-\\frac{\\pi}{3}\\right)}',
        },
        {
          note: 'ধাপ ২ — লবে $\\sin(X + Y)$ সূত্র এবং হরে $\\cos(A+B)\\cos(A-B) = \\cos^2 B - \\sin^2 A$ (যেখানে $A = \\alpha, B = \\frac{\\pi}{3}$) বসাই:',
          tex: '= \\frac{\\sin\\left\\{\\left(\\alpha+\\frac{\\pi}{3}\\right) + \\left(\\alpha-\\frac{\\pi}{3}\\right)\\right\\}}{\\cos^2\\frac{\\pi}{3} - \\sin^2\\alpha} = \\frac{\\sin 2\\alpha}{\\left(\\frac{1}{2}\\right)^2 - \\sin^2\\alpha}',
        },
        {
          note: 'ধাপ ৩ — হরে ল.সা.গু $4$ নিয়ে উল্টে গুণ করি:',
          tex: '= \\frac{\\sin 2\\alpha}{\\frac{1}{4} - \\sin^2\\alpha} = \\frac{\\sin 2\\alpha}{\\frac{1 - 4\\sin^2\\alpha}{4}} = \\frac{4\\sin 2\\alpha}{1 - 4\\sin^2\\alpha} = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\frac{4\\sin 2\\alpha}{1 - 4\\sin^2\\alpha} \\;(\\text{প্রমাণিত})',
    },
    {
      num: 23,
      q: 'প্রমাণ করো: $\\cot(A + B) + \\cot(A - B) = \\frac{\\sin 2A}{\\sin^2 A - \\sin^2 B}$',
      given: 'বামপক্ষে $\\cot$-এর যোগফল এবং ডানপক্ষে $\\sin 2A$ ও $\\sin^2 A - \\sin^2 B$ আছে।',
      logic: '$\\cot$-কে $\\frac{\\cos}{\\sin}$ ভেঙে ল.সা.গু করলেই লবে $\\sin 2A$ এবং হরে অনুসিদ্ধান্ত $\\sin(A+B)\\sin(A-B) = \\sin^2 A - \\sin^2 B$ চলে আসবে!',
      steps: [
        {
          note: 'ধাপ ১ — $\\frac{\\cos}{\\sin}$ ভেঙে ল.সা.গু করি:',
          tex: '\\text{বামপক্ষ} = \\frac{\\cos(A+B)}{\\sin(A+B)} + \\frac{\\cos(A-B)}{\\sin(A-B)} = \\frac{\\sin(A-B)\\cos(A+B) + \\cos(A-B)\\sin(A+B)}{\\sin(A+B)\\sin(A-B)}',
        },
        {
          note: 'ধাপ ২ — লবে $\\sin(X + Y)$ সূত্র এবং হরে $\\sin(A+B)\\sin(A-B) = \\sin^2 A - \\sin^2 B$ বসাই:',
          tex: '= \\frac{\\sin\\{(A - B) + (A + B)\\}}{\\sin^2 A - \\sin^2 B} = \\frac{\\sin 2A}{\\sin^2 A - \\sin^2 B} = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\frac{\\sin 2A}{\\sin^2 A - \\sin^2 B} \\;(\\text{প্রমাণিত})',
    },
  ],
};

export const PATTERN_4 = {
  id: 'pattern-4',
  title: 'প্যাটার্ন ৪: ম্যাজিক tan আইডেন্টিটি — A+B=C এবং A+B=45° (সমস্যা ২৪–৩০)',
  signal: 'প্রশ্নে ৩টি কোণের tan থাকবে যাদের মধ্যে ছোট দুটির যোগফল বড় কোণটির সমান (অথবা দুটি কোণের যোগফল 45°)।',
  action: 'সবসময় "বড় কোণ = ছোট কোণ ১ + ছোট কোণ ২" লিখে উভয় পক্ষে tan নাও → tan(A+B) সূত্র বসিয়ে আর-গুণন করো → ৯০° জোড়া (tan 70° tan 20° = 1) বসিয়ে পক্ষান্তর করো!',
  trap: 'বামপক্ষ থেকে অযথা শুরু করতে গিয়ে আটকে যাওয়া; অথবা tan 70°·tan 20° = 1 হওয়ার কারণ (70°+20°=90°) খেয়াল না করা।',
  formulas: [
    {
      tex: 'A + B = 45^\\circ \\implies \\tan A + \\tan B + \\tan A\\tan B = 1 \\implies (1+\\tan A)(1+\\tan B) = 2',
      note: '৪৫°-এর জোড়া দেখলেই সরাসরি এই রূপান্তর কাজে লাগে',
    },
  ],
  problems: [
    {
      num: 24,
      q: 'প্রমাণ করো: $\\tan 70^\\circ = \\tan 20^\\circ + 2\\tan 50^\\circ$',
      given: 'প্রশ্নে তিনটি কোণ আছে: $70^\\circ, 50^\\circ, 20^\\circ$।',
      logic: 'লক্ষ করো: $70^\\circ = 50^\\circ + 20^\\circ$ এবং সাথে $70^\\circ + 20^\\circ = 90^\\circ$ ($\\implies \\tan 70^\\circ\\tan 20^\\circ = 1$)! তাই $70^\\circ = 50^\\circ + 20^\\circ$ দিয়ে শুরু করলেই ৩ লাইনে প্রমাণ!',
      steps: [
        {
          note: 'ধাপ ১ — আমরা জানি $70^\\circ = 50^\\circ + 20^\\circ$। উভয় পক্ষে $\\tan$ নিই এবং $\\tan(A + B)$ সূত্র বসাই:',
          tex: '\\tan 70^\\circ = \\tan(50^\\circ + 20^\\circ) = \\frac{\\tan 50^\\circ + \\tan 20^\\circ}{1 - \\tan 50^\\circ\\tan 20^\\circ}',
        },
        {
          note: 'ধাপ ২ — আর-গুণন (Cross-multiply) করি:',
          tex: '\\tan 70^\\circ - \\tan 70^\\circ\\tan 20^\\circ\\tan 50^\\circ = \\tan 50^\\circ + \\tan 20^\\circ',
        },
        {
          note: 'ধাপ ৩ — যেহেতু $\\tan 70^\\circ = \\tan(90^\\circ - 20^\\circ) = \\cot 20^\\circ$, তাই $\\tan 70^\\circ\\tan 20^\\circ = \\cot 20^\\circ\\tan 20^\\circ = 1$ বসাই:',
          tex: '\\tan 70^\\circ - (1)\\cdot\\tan 50^\\circ = \\tan 50^\\circ + \\tan 20^\\circ',
        },
        {
          note: 'ধাপ ৪ — $-\\tan 50^\\circ$-কে ডানপক্ষে নিয়ে যাই:',
          tex: '\\therefore \\tan 70^\\circ = \\tan 20^\\circ + \\tan 50^\\circ + \\tan 50^\\circ = \\tan 20^\\circ + 2\\tan 50^\\circ',
        },
      ],
      ans: '\\tan 70^\\circ = \\tan 20^\\circ + 2\\tan 50^\\circ \\;(\\text{প্রমাণিত})',
    },
    {
      num: 25,
      q: 'প্রমাণ করো: $\\tan 54^\\circ = \\tan 36^\\circ + 2\\tan 18^\\circ$',
      given: 'তিনটি কোণ: $54^\\circ, 36^\\circ, 18^\\circ$।',
      logic: 'সমস্যা ২৪-এর হুবহু জমজ অঙ্ক! এখানে $54^\\circ = 36^\\circ + 18^\\circ$ এবং $54^\\circ + 36^\\circ = 90^\\circ \\implies \\tan 54^\\circ\\tan 36^\\circ = 1$!',
      steps: [
        {
          note: 'ধাপ ১ — $54^\\circ = 36^\\circ + 18^\\circ$ নিয়ে উভয় পক্ষে $\\tan$ প্রয়োগ করি:',
          tex: '\\tan 54^\\circ = \\tan(36^\\circ + 18^\\circ) = \\frac{\\tan 36^\\circ + \\tan 18^\\circ}{1 - \\tan 36^\\circ\\tan 18^\\circ}',
        },
        {
          note: 'ধাপ ২ — আর-গুণন করি:',
          tex: '\\tan 54^\\circ - \\tan 54^\\circ\\tan 36^\\circ\\tan 18^\\circ = \\tan 36^\\circ + \\tan 18^\\circ',
        },
        {
          note: 'ধাপ ৩ — যেহেতু $\\tan 54^\\circ = \\tan(90^\\circ - 36^\\circ) = \\cot 36^\\circ$, তাই $\\tan 54^\\circ\\tan 36^\\circ = 1$ বসাই এবং পক্ষান্তর করি:',
          tex: '\\tan 54^\\circ - (1)\\cdot\\tan 18^\\circ = \\tan 36^\\circ + \\tan 18^\\circ \\implies \\tan 54^\\circ = \\tan 36^\\circ + 2\\tan 18^\\circ',
        },
      ],
      ans: '\\tan 54^\\circ = \\tan 36^\\circ + 2\\tan 18^\\circ \\;(\\text{প্রমাণিত})',
    },
    {
      num: 26,
      q: 'প্রমাণ করো: $\\tan\\frac{\\pi}{20} + \\tan\\frac{\\pi}{5} + \\tan\\frac{\\pi}{20}\\tan\\frac{\\pi}{5} = 1$',
      given: 'দুটি কোণ $\\frac{\\pi}{20}$ ($9^\\circ$) এবং $\\frac{\\pi}{5}$ ($36^\\circ$)।',
      logic: 'যোগ করে দেখো: $\\frac{\\pi}{20} + \\frac{\\pi}{5} = \\frac{\\pi + 4\\pi}{20} = \\frac{5\\pi}{20} = \\frac{\\pi}{4}$ ($45^\\circ$)! ব্যস, $\\tan\\left(\\frac{\\pi}{20}+\\frac{\\pi}{5}\\right) = \\tan\\frac{\\pi}{4} = 1$ দিয়েই প্রমাণ শেষ!',
      steps: [
        {
          note: 'ধাপ ১ — কোণ দুটির যোগফল বের করি:',
          tex: '\\frac{\\pi}{20} + \\frac{\\pi}{5} = \\frac{\\pi + 4\\pi}{20} = \\frac{5\\pi}{20} = \\frac{\\pi}{4}',
        },
        {
          note: 'ধাপ ২ — উভয় পক্ষে $\\tan$ নিই ($\\tan\\frac{\\pi}{4} = 1$):',
          tex: '\\tan\\left(\\frac{\\pi}{20} + \\frac{\\pi}{5}\\right) = \\tan\\frac{\\pi}{4} \\implies \\frac{\\tan\\frac{\\pi}{20} + \\tan\\frac{\\pi}{5}}{1 - \\tan\\frac{\\pi}{20}\\tan\\frac{\\pi}{5}} = 1',
        },
        {
          note: 'ধাপ ৩ — আর-গুণন ও পক্ষান্তর করে পাই:',
          tex: '\\tan\\frac{\\pi}{20} + \\tan\\frac{\\pi}{5} = 1 - \\tan\\frac{\\pi}{20}\\tan\\frac{\\pi}{5} \\implies \\tan\\frac{\\pi}{20} + \\tan\\frac{\\pi}{5} + \\tan\\frac{\\pi}{20}\\tan\\frac{\\pi}{5} = 1',
        },
      ],
      ans: '1 \\;(\\text{প্রমাণিত})',
    },
    {
      num: 27,
      q: 'প্রমাণ করো: $\\tan 5A\\tan 3A\\tan 2A = \\tan 5A - \\tan 3A - \\tan 2A$',
      given: 'তিনটি কোণ $5A, 3A, 2A$।',
      logic: 'বড় কোণ $5A = 3A + 2A$ নিয়ে উভয় পক্ষে $\\tan$ বসিয়ে আর-গুণন করলেই ২ লাইনে প্রমাণ!',
      steps: [
        {
          note: 'ধাপ ১ — আমরা জানি $5A = 3A + 2A$। উভয় পক্ষে $\\tan$ নিই:',
          tex: '\\tan 5A = \\tan(3A + 2A) = \\frac{\\tan 3A + \\tan 2A}{1 - \\tan 3A\\tan 2A}',
        },
        {
          note: 'ধাপ ২ — আর-গুণন করি:',
          tex: '\\tan 5A - \\tan 5A\\tan 3A\\tan 2A = \\tan 3A + \\tan 2A',
        },
        {
          note: 'ধাপ ৩ — পক্ষান্তর করে সাজিয়ে লিখি:',
          tex: '\\therefore \\tan 5A\\tan 3A\\tan 2A = \\tan 5A - \\tan 3A - \\tan 2A',
        },
      ],
      ans: '\\tan 5A\\tan 3A\\tan 2A = \\tan 5A - \\tan 3A - \\tan 2A \\;(\\text{প্রমাণিত})',
    },
    {
      num: 28,
      q: 'প্রমাণ করো: $\\tan 35^\\circ + \\tan 10^\\circ + \\tan 35^\\circ\\tan 10^\\circ = 1$',
      given: 'দুটি কোণ $35^\\circ$ ও $10^\\circ$।',
      logic: '$35^\\circ + 10^\\circ = 45^\\circ$! তাই $\\tan(35^\\circ + 10^\\circ) = \\tan 45^\\circ = 1$ দিয়েই ৩ লাইনে প্রমাণ।',
      steps: [
        {
          note: 'ধাপ ১ — $\\tan(35^\\circ + 10^\\circ) = \\tan 45^\\circ = 1$ লিখে সূত্র বসাই:',
          tex: '\\frac{\\tan 35^\\circ + \\tan 10^\\circ}{1 - \\tan 35^\\circ\\tan 10^\\circ} = 1',
        },
        {
          note: 'ধাপ ২ — আর-গুণন ও পক্ষান্তর করি:',
          tex: '\\tan 35^\\circ + \\tan 10^\\circ = 1 - \\tan 35^\\circ\\tan 10^\\circ \\implies \\tan 35^\\circ + \\tan 10^\\circ + \\tan 35^\\circ\\tan 10^\\circ = 1',
        },
      ],
      ans: '1 \\;(\\text{প্রমাণিত})',
    },
    {
      num: 29,
      q: 'দেখাও যে, $\\tan 36^\\circ + \\tan 9^\\circ + \\tan 36^\\circ\\tan 9^\\circ = 1$',
      given: 'দুটি কোণ $36^\\circ$ ও $9^\\circ$।',
      logic: '$36^\\circ + 9^\\circ = 45^\\circ$! আগের অঙ্কের মতোই $\\tan(36^\\circ + 9^\\circ) = 1$ নিয়ে আর-গুণন করব।',
      steps: [
        {
          note: 'ধাপ ১ — আমরা জানি $\\tan 45^\\circ = 1$, অর্থাৎ $\\tan(36^\\circ + 9^\\circ) = 1$:',
          tex: '\\frac{\\tan 36^\\circ + \\tan 9^\\circ}{1 - \\tan 36^\\circ\\tan 9^\\circ} = 1',
        },
        {
          note: 'ধাপ ২ — আর-গুণন ও পক্ষান্তর করে পাই:',
          tex: '\\tan 36^\\circ + \\tan 9^\\circ = 1 - \\tan 36^\\circ\\tan 9^\\circ \\implies \\tan 36^\\circ + \\tan 9^\\circ + \\tan 36^\\circ\\tan 9^\\circ = 1',
        },
      ],
      ans: '1 \\;(\\text{দেখানো হলো})',
    },
    {
      num: 30,
      q: 'যদি $A + B = \\frac{\\pi}{4}$ হয়, তবে দেখাও যে, $(1 + \\tan A)(1 + \\tan B) = 2$',
      given: 'দেওয়া আছে, $A + B = \\frac{\\pi}{4}$ ($45^\\circ$)।',
      logic: 'আগে $\\tan A + \\tan B + \\tan A\\tan B = 1$ প্রমাণ করব, তারপর উভয় পক্ষে $1$ যোগ করে উৎপাদকে বিশ্লেষণ করলেই $(1+\\tan A)(1+\\tan B) = 2$!',
      steps: [
        {
          note: 'ধাপ ১ — দেওয়া শর্তের উভয় পক্ষে $\\tan$ নিই ($\\tan\\frac{\\pi}{4} = 1$):',
          tex: '\\tan(A + B) = \\tan\\frac{\\pi}{4} \\implies \\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B} = 1',
        },
        {
          note: 'ধাপ ২ — আর-গুণন ও পক্ষান্তর করি:',
          tex: '\\tan A + \\tan B = 1 - \\tan A\\tan B \\implies \\tan A + \\tan B + \\tan A\\tan B = 1',
        },
        {
          note: 'ধাপ ৩ — উভয় পক্ষে $1$ যোগ করে জোড়ায় জোড়ায় কমন নিই:',
          tex: '1 + \\tan A + \\tan B + \\tan A\\tan B = 1 + 1 \\implies 1(1 + \\tan A) + \\tan B(1 + \\tan A) = 2',
        },
        {
          note: 'ধাপ ৪ — $(1 + \\tan A)$ কমন নিয়ে পাই:',
          tex: '\\therefore (1 + \\tan A)(1 + \\tan B) = 2',
        },
      ],
      ans: '(1 + \\tan A)(1 + \\tan B) = 2 \\;(\\text{দেখানো হলো})',
    },
  ],
};

export const PATTERN_5 = {
  id: 'pattern-5',
  title: 'প্যাটার্ন ৫: ৪৫° হ্যাক — (cos θ ± sin θ) / (cos θ ∓ sin θ) (সমস্যা ৩১–৩৫)',
  signal: 'লব ও হরে একই কোণের cos ও sin-এর যোগ-বিয়োগ, অথবা ৯০° পরিপূরক দুটি sin বা দুটি cos-এর যোগ-বিয়োগ।',
  action: '(১) দুটিই sin বা cos হলে বড়টিকে 90° − θ লিখে cos θ ± sin θ চেহারায় আনো → (২) লব ও হরকে cos θ দিয়ে ভাগ করো → (৩) প্রথম 1-কে tan 45° লিখে tan(45° ± θ) সূত্র বসাও!',
  trap: 'হরে (sin θ − cos θ) থাকলে মাইনাস কমন না নেওয়া—যেমন সমস্যা ৩৪-এ (cos 75° − cos 15°) = −(cos 15° − sin 15°)!',
  formulas: [
    {
      tex: '\\frac{\\cos\\theta \\pm \\sin\\theta}{\\cos\\theta \\mp \\sin\\theta} = \\frac{1 \\pm \\tan\\theta}{1 \\mp \\tan\\theta} = \\tan(45^\\circ \\pm \\theta)',
      note: 'লব ও হরকে cos θ দিয়ে ভাগ করে 1 = tan 45° বসালেই ১ লাইনে সূত্র',
    },
  ],
  problems: [
    {
      num: 31,
      q: 'প্রমাণ করো: $\\frac{\\cos 8^\\circ + \\sin 8^\\circ}{\\cos 8^\\circ - \\sin 8^\\circ} = \\tan 53^\\circ$',
      given: 'লব ও হরে একই কোণ $8^\\circ$-এর $\\cos$ ও $\\sin$ যোগ-বিয়োগ আছে।',
      logic: 'সরাসরি লব ও হরকে $\\cos 8^\\circ$ দিয়ে ভাগ করে $\\tan(45^\\circ + 8^\\circ) = \\tan 53^\\circ$ বানাব।',
      steps: [
        {
          note: 'ধাপ ১ — বামপক্ষের লব ও হরকে $\\cos 8^\\circ$ দিয়ে ভাগ করি:',
          tex: '\\text{বামপক্ষ} = \\frac{\\frac{\\cos 8^\\circ}{\\cos 8^\\circ} + \\frac{\\sin 8^\\circ}{\\cos 8^\\circ}}{\\frac{\\cos 8^\\circ}{\\cos 8^\\circ} - \\frac{\\sin 8^\\circ}{\\cos 8^\\circ}} = \\frac{1 + \\tan 8^\\circ}{1 - \\tan 8^\\circ}',
        },
        {
          note: 'ধাপ ২ — লবের $1$-কে $\\tan 45^\\circ$ এবং হরের $\\tan 8^\\circ$-এর সাথে $\\tan 45^\\circ (=1)$ গুণ আকারে লিখি:',
          tex: '= \\frac{\\tan 45^\\circ + \\tan 8^\\circ}{1 - \\tan 45^\\circ\\tan 8^\\circ} = \\tan(45^\\circ + 8^\\circ) = \\tan 53^\\circ = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\tan 53^\\circ \\;(\\text{প্রমাণিত})',
    },
    {
      num: 32,
      q: 'প্রমাণ করো: $\\frac{\\cos 25^\\circ + \\sin 25^\\circ}{\\cos 25^\\circ - \\sin 25^\\circ} = \\cot 20^\\circ$',
      given: 'লব ও হরে $25^\\circ$-এর $\\cos$ ও $\\sin$ আছে, আর ডানপক্ষে $\\cot 20^\\circ$।',
      logic: '$45^\\circ$ হ্যাক চালালে আসবে $\\tan(45^\\circ + 25^\\circ) = \\tan 70^\\circ$, যাকে $\\tan(90^\\circ - 20^\\circ) = \\cot 20^\\circ$ লিখলেই প্রমাণ!',
      steps: [
        {
          note: 'ধাপ ১ — লব ও হরকে $\\cos 25^\\circ$ দিয়ে ভাগ করি:',
          tex: '\\text{বামপক্ষ} = \\frac{1 + \\tan 25^\\circ}{1 - \\tan 25^\\circ} = \\frac{\\tan 45^\\circ + \\tan 25^\\circ}{1 - \\tan 45^\\circ\\tan 25^\\circ} = \\tan(45^\\circ + 25^\\circ) = \\tan 70^\\circ',
        },
        {
          note: 'ধাপ ২ — $70^\\circ = 90^\\circ - 20^\\circ$ বসাই:',
          tex: '= \\tan(90^\\circ - 20^\\circ) = \\cot 20^\\circ = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\cot 20^\\circ \\;(\\text{প্রমাণিত})',
    },
    {
      num: 33,
      q: 'প্রমাণ করো: $\\frac{\\sin 75^\\circ + \\sin 15^\\circ}{\\sin 75^\\circ - \\sin 15^\\circ} = \\sqrt{3}$',
      given: 'লব ও হরে দুটিই $\\sin$ অনুপাত, এবং $75^\\circ + 15^\\circ = 90^\\circ$!',
      logic: 'প্রথমে বড় কোণ $\\sin 75^\\circ = \\cos 15^\\circ$ বানাব, তারপর $45^\\circ$ হ্যাক চালালেই $\\tan(45^\\circ + 15^\\circ) = \\tan 60^\\circ = \\sqrt{3}$!',
      steps: [
        {
          note: 'ধাপ ১ — $\\sin 75^\\circ = \\sin(90^\\circ - 15^\\circ) = \\cos 15^\\circ$ বসিয়ে দিই:',
          tex: '\\text{বামপক্ষ} = \\frac{\\cos 15^\\circ + \\sin 15^\\circ}{\\cos 15^\\circ - \\sin 15^\\circ}',
        },
        {
          note: 'ধাপ ২ — লব ও হরকে $\\cos 15^\\circ$ দিয়ে ভাগ করি এবং $1 = \\tan 45^\\circ$ বসাই:',
          tex: '= \\frac{1 + \\tan 15^\\circ}{1 - \\tan 15^\\circ} = \\frac{\\tan 45^\\circ + \\tan 15^\\circ}{1 - \\tan 45^\\circ\\tan 15^\\circ} = \\tan(45^\\circ + 15^\\circ) = \\tan 60^\\circ = \\sqrt{3} = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\sqrt{3} \\;(\\text{প্রমাণিত})',
    },
    {
      num: 34,
      q: 'প্রমাণ করো: $\\frac{\\cos 75^\\circ + \\cos 15^\\circ}{\\cos 75^\\circ - \\cos 15^\\circ} = -\\sqrt{3}$',
      given: 'লব ও হরে দুটিই $\\cos$ অনুপাত ($75^\\circ + 15^\\circ = 90^\\circ$), আর ডানপক্ষে মাইনাস চিহ্নসহ $-\\sqrt{3}$ আছে!',
      logic: '$\\cos 75^\\circ = \\sin 15^\\circ$ বসালে হরে আসবে $(\\sin 15^\\circ - \\cos 15^\\circ)$—এখান থেকে একটি মাইনাস কমন নিলেই $-\\frac{\\cos 15^\\circ + \\sin 15^\\circ}{\\cos 15^\\circ - \\sin 15^\\circ} = -\\tan 60^\\circ = -\\sqrt{3}$!',
      steps: [
        {
          note: 'ধাপ ১ — $\\cos 75^\\circ = \\cos(90^\\circ - 15^\\circ) = \\sin 15^\\circ$ বসাই:',
          tex: '\\text{বামপক্ষ} = \\frac{\\sin 15^\\circ + \\cos 15^\\circ}{\\sin 15^\\circ - \\cos 15^\\circ}',
        },
        {
          note: 'ধাপ ২ — হর থেকে মাইনাস ($-$) কমন নিয়ে $\\cos 15^\\circ$-কে সামনে আনি (এটাই মূল সতর্কতা!):',
          tex: '= -\\frac{\\cos 15^\\circ + \\sin 15^\\circ}{\\cos 15^\\circ - \\sin 15^\\circ}',
        },
        {
          note: 'ধাপ ৩ — লব ও হরকে $\\cos 15^\\circ$ দিয়ে ভাগ করে $\\tan(45^\\circ + 15^\\circ)$ বসাই:',
          tex: '= -\\frac{1 + \\tan 15^\\circ}{1 - \\tan 15^\\circ} = -\\tan(45^\\circ + 15^\\circ) = -\\tan 60^\\circ = -\\sqrt{3} = \\text{ডানপক্ষ}',
        },
      ],
      ans: '-\\sqrt{3} \\;(\\text{প্রমাণিত})',
    },
    {
      num: 35,
      q: 'প্রমাণ করো: $\\frac{\\cos 27^\\circ - \\cos 63^\\circ}{\\cos 27^\\circ + \\cos 63^\\circ} = \\tan 18^\\circ$',
      given: 'লব ও হরে দুটি $\\cos$, এবং $27^\\circ + 63^\\circ = 90^\\circ$!',
      logic: '$\\cos 63^\\circ = \\sin 27^\\circ$ বসালেই $\\frac{\\cos 27^\\circ - \\sin 27^\\circ}{\\cos 27^\\circ + \\sin 27^\\circ} = \\tan(45^\\circ - 27^\\circ) = \\tan 18^\\circ$!',
      steps: [
        {
          note: 'ধাপ ১ — $\\cos 63^\\circ = \\cos(90^\\circ - 27^\\circ) = \\sin 27^\\circ$ বসাই:',
          tex: '\\text{বামপক্ষ} = \\frac{\\cos 27^\\circ - \\sin 27^\\circ}{\\cos 27^\\circ + \\sin 27^\\circ}',
        },
        {
          note: 'ধাপ ২ — লব ও হরকে $\\cos 27^\\circ$ দিয়ে ভাগ করে $1 = \\tan 45^\\circ$ বসাই:',
          tex: '= \\frac{1 - \\tan 27^\\circ}{1 + \\tan 27^\\circ} = \\frac{\\tan 45^\\circ - \\tan 27^\\circ}{1 + \\tan 45^\\circ\\tan 27^\\circ} = \\tan(45^\\circ - 27^\\circ) = \\tan 18^\\circ = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\tan 18^\\circ \\;(\\text{প্রমাণিত})',
    },
  ],
};
