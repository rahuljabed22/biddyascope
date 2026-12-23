export const PATTERN_6 = {
  id: 'pattern-6',
  title: 'প্যাটার্ন ৬: tan/cot উল্টো সম্পর্ক ও A+B+C=π কৌশল (সমস্যা ৩৬–৪২)',
  signal: 'cot α ± cot β ও tan α ± tan β একসাথে দেওয়া, অথবা cos α cos β − sin α sin β = 1, অথবা A + B + C = π।',
  action: '(১) cot-কে 1/tan বানিয়ে ল.সা.গু করলেই tan α tan β বের হয় → (২) cos α cos β − sin α sin β = 1 দেখলেই cos(α+β) = 1 ⇒ α = −β বসাও → (৩) sin(α+γ)/sin α থাকলে বিস্তার করে আলাদা ভাগ করো।',
  trap: 'cos α cos β − sin α sin β = 1-কে যৌগিক সূত্র cos(α+β) হিসেবে চিনতে না পেরে অযথা বর্গ করতে যাওয়া।',
  formulas: [
    {
      tex: '\\cot\\alpha + \\cot\\beta = \\frac{\\tan\\alpha + \\tan\\beta}{\\tan\\alpha\\tan\\beta}, \\qquad \\cos(\\alpha+\\beta) = 1 \\implies \\alpha = -\\beta',
      note: 'দুটি সবচেয়ে কার্যকর রূপান্তর চাবি',
    },
  ],
  problems: [
    {
      num: 36,
      q: 'যদি $\\cot\\alpha + \\cot\\beta = a$, $\\tan\\alpha + \\tan\\beta = b$ এবং $\\alpha + \\beta = \\theta$ হয়, তবে প্রমাণ করো যে, $\\tan\\theta = \\frac{ab}{a - b}$',
      given: '$\\cot\\alpha + \\cot\\beta = a$, $\\tan\\alpha + \\tan\\beta = b$ এবং $\\alpha + \\beta = \\theta$।',
      logic: '$\\tan\\theta = \\tan(\\alpha + \\beta)$ বের করতে আমাদের দরকার $\\tan\\alpha + \\tan\\beta$ (যা $b$ দেওয়া আছে) এবং $\\tan\\alpha\\tan\\beta$। প্রথম সমীকরণের $\\cot$-কে $\\frac{1}{\\tan}$ বানিয়ে ল.সা.গু করলেই $\\tan\\alpha\\tan\\beta = \\frac{b}{a}$ বেরিয়ে আসবে!',
      steps: [
        {
          note: 'ধাপ ১ — প্রথম সমীকরণে $\\cot = \\frac{1}{\\tan}$ বসিয়ে ল.সা.গু করি:',
          tex: '\\cot\\alpha + \\cot\\beta = a \\implies \\frac{1}{\\tan\\alpha} + \\frac{1}{\\tan\\beta} = a \\implies \\frac{\\tan\\beta + \\tan\\alpha}{\\tan\\alpha\\tan\\beta} = a',
        },
        {
          note: 'ধাপ ২ — লবে $\\tan\\alpha + \\tan\\beta = b$ বসিয়ে $\\tan\\alpha\\tan\\beta$-এর মান বের করি:',
          tex: '\\frac{b}{\\tan\\alpha\\tan\\beta} = a \\implies \\tan\\alpha\\tan\\beta = \\frac{b}{a}',
        },
        {
          note: 'ধাপ ৩ — এবার $\\tan\\theta = \\tan(\\alpha + \\beta)$ সূত্রে $\\tan\\alpha + \\tan\\beta = b$ এবং $\\tan\\alpha\\tan\\beta = \\frac{b}{a}$ বসাই:',
          tex: '\\tan\\theta = \\tan(\\alpha + \\beta) = \\frac{\\tan\\alpha + \\tan\\beta}{1 - \\tan\\alpha\\tan\\beta} = \\frac{b}{1 - \\frac{b}{a}}',
        },
        {
          note: 'ধাপ ৪ — হরে ল.সা.গু $a$ নিয়ে উল্টে গুণ করি:',
          tex: '= \\frac{b}{\\frac{a - b}{a}} = \\frac{ab}{a - b} \\quad (\\text{প্রমাণিত})',
        },
      ],
      ans: '\\tan\\theta = \\frac{ab}{a - b} \\;(\\text{প্রমাণিত})',
    },
    {
      num: 37,
      q: 'যদি $\\tan\\alpha - \\tan\\beta = a$ এবং $\\cot\\beta - \\cot\\alpha = b$ হয়, তবে প্রমাণ করো যে, $\\cot(\\alpha - \\beta) = \\frac{1}{a} + \\frac{1}{b}$',
      given: '$\\tan\\alpha - \\tan\\beta = a$ এবং $\\cot\\beta - \\cot\\alpha = b$।',
      logic: 'দ্বিতীয় সমীকরণ থেকে $\\tan\\alpha\\tan\\beta = \\frac{a}{b}$ বের করে $\\cot(\\alpha - \\beta) = \\frac{1 + \\tan\\alpha\\tan\\beta}{\\tan\\alpha - \\tan\\beta}$ সূত্রে বসিয়ে আলাদা ভাগ করলেই ডানপক্ষ!',
      steps: [
        {
          note: 'ধাপ ১ — দ্বিতীয় সমীকরণে $\\cot = \\frac{1}{\\tan}$ বসিয়ে ল.সা.গু করি:',
          tex: '\\cot\\beta - \\cot\\alpha = b \\implies \\frac{1}{\\tan\\beta} - \\frac{1}{\\tan\\alpha} = b \\implies \\frac{\\tan\\alpha - \\tan\\beta}{\\tan\\alpha\\tan\\beta} = b',
        },
        {
          note: 'ধাপ ২ — লবে $\\tan\\alpha - \\tan\\beta = a$ বসিয়ে পাই:',
          tex: '\\frac{a}{\\tan\\alpha\\tan\\beta} = b \\implies \\tan\\alpha\\tan\\beta = \\frac{a}{b}',
        },
        {
          note: 'ধাপ ৩ — এবার $\\cot(\\alpha - \\beta) = \\frac{1}{\\tan(\\alpha - \\beta)}$ সূত্রে মান বসাই ও আলাদা ভাগ করি:',
          tex: '\\cot(\\alpha - \\beta) = \\frac{1 + \\tan\\alpha\\tan\\beta}{\\tan\\alpha - \\tan\\beta} = \\frac{1 + \\frac{a}{b}}{a} = \\frac{1}{a} + \\frac{\\frac{a}{b}}{a} = \\frac{1}{a} + \\frac{1}{b}',
        },
      ],
      ans: '\\cot(\\alpha - \\beta) = \\frac{1}{a} + \\frac{1}{b} \\;(\\text{প্রমাণিত})',
    },
    {
      num: 38,
      q: 'যদি $\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = 1$ হয়, তবে দেখাও যে, $1 + \\cot\\alpha\\tan\\beta = 0$',
      given: '$\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = 1$।',
      logic: 'বামপক্ষটি সরাসরি $\\cos(\\alpha + \\beta)$! তাই $\\cos(\\alpha + \\beta) = 1 = \\cos 0^\\circ \\implies \\alpha = -\\beta$ বসালেই ২ লাইনে প্রমাণ!',
      steps: [
        {
          note: 'ধাপ ১ — প্রদত্ত শর্তের বামপক্ষে উল্টো $\\cos(\\alpha + \\beta)$ সূত্র বসাই:',
          tex: '\\cos(\\alpha + \\beta) = 1 = \\cos 0^\\circ \\implies \\alpha + \\beta = 0 \\implies \\alpha = -\\beta',
        },
        {
          note: 'ধাপ ২ — বামপক্ষে $\\alpha = -\\beta$ বসিয়ে দিই ($\\cot(-\\beta) = -\\cot\\beta$):',
          tex: '\\text{বামপক্ষ} = 1 + \\cot(-\\beta)\\tan\\beta = 1 - \\cot\\beta\\tan\\beta = 1 - 1 = 0 = \\text{ডানপক্ষ}',
        },
      ],
      ans: '0 \\;(\\text{দেখানো হলো})',
    },
    {
      num: 39,
      q: 'যদি $\\frac{\\sin(\\alpha + \\gamma)}{\\sin\\alpha} = \\frac{2\\sin(\\beta + \\gamma)}{\\sin\\beta}$ হয়, তবে প্রমাণ করো যে, $\\cot\\alpha - \\cot\\gamma = 2\\cot\\beta$',
      given: '$\\frac{\\sin(\\alpha + \\gamma)}{\\sin\\alpha} = \\frac{2\\sin(\\beta + \\gamma)}{\\sin\\beta}$।',
      logic: 'উভয় পক্ষের লব বিস্তার করে হর দিয়ে আলাদা আলাদা ভাগ করব, তারপর উভয় পক্ষকে $\\sin\\gamma$ দিয়ে ভাগ করলেই সরাসরি $\\cot$ চলে আসবে!',
      steps: [
        {
          note: 'ধাপ ১ — উভয় পক্ষের লবে $\\sin(X + Y)$ সূত্র বিস্তার করি:',
          tex: '\\frac{\\sin\\alpha\\cos\\gamma + \\cos\\alpha\\sin\\gamma}{\\sin\\alpha} = 2\\left(\\frac{\\sin\\beta\\cos\\gamma + \\cos\\beta\\sin\\gamma}{\\sin\\beta}\\right)',
        },
        {
          note: 'ধাপ ২ — লবের প্রতিটি পদকে হর দিয়ে আলাদা ভাগ করি:',
          tex: '\\cos\\gamma + \\cot\\alpha\\sin\\gamma = 2(\\cos\\gamma + \\cot\\beta\\sin\\gamma) = 2\\cos\\gamma + 2\\cot\\beta\\sin\\gamma',
        },
        {
          note: 'ধাপ ৩ — $\\cos\\gamma$-কে একপাশে নিই ($2\\cos\\gamma - \\cos\\gamma = \\cos\\gamma$):',
          tex: '\\cot\\alpha\\sin\\gamma - \\cos\\gamma = 2\\cot\\beta\\sin\\gamma',
        },
        {
          note: 'ধাপ ৪ — উভয় পক্ষকে $\\sin\\gamma$ দিয়ে ভাগ করে পাই ($\\frac{\\cos\\gamma}{\\sin\\gamma} = \\cot\\gamma$):',
          tex: '\\cot\\alpha - \\cot\\gamma = 2\\cot\\beta \\quad (\\text{প্রমাণিত})',
        },
      ],
      ans: '\\cot\\alpha - \\cot\\gamma = 2\\cot\\beta \\;(\\text{প্রমাণিত})',
    },
    {
      num: 40,
      q: 'যদি $\\tan\\beta = \\frac{2\\sin\\alpha\\sin\\gamma}{\\sin(\\alpha + \\gamma)}$ হয়, তবে প্রমাণ করো যে, $\\cot\\gamma + \\cot\\alpha = 2\\cot\\beta$',
      given: '$\\tan\\beta = \\frac{2\\sin\\alpha\\sin\\gamma}{\\sin(\\alpha + \\gamma)}$।',
      logic: 'প্রমাণে $\\cot\\beta$ আছে! তাই প্রথমে উভয় পক্ষকে **ব্যস্তকরণ (উল্টে)** করে $\\cot\\beta$ আনব, তারপর লবে $\\sin(\\alpha+\\gamma)$ বিস্তার করে আলাদা ভাগ করব!',
      steps: [
        {
          note: 'ধাপ ১ — উভয় পক্ষকে উল্টে (ব্যস্তকরণ করে) পাই ($\\frac{1}{\\tan\\beta} = \\cot\\beta$):',
          tex: '\\cot\\beta = \\frac{\\sin(\\alpha + \\gamma)}{2\\sin\\alpha\\sin\\gamma} \\implies 2\\cot\\beta = \\frac{\\sin(\\alpha + \\gamma)}{\\sin\\alpha\\sin\\gamma}',
        },
        {
          note: 'ধাপ ২ — ডানপক্ষের লব বিস্তার করে হর দিয়ে আলাদা আলাদা ভাগ করি:',
          tex: '2\\cot\\beta = \\frac{\\sin\\alpha\\cos\\gamma + \\cos\\alpha\\sin\\gamma}{\\sin\\alpha\\sin\\gamma} = \\frac{\\sin\\alpha\\cos\\gamma}{\\sin\\alpha\\sin\\gamma} + \\frac{\\cos\\alpha\\sin\\gamma}{\\sin\\alpha\\sin\\gamma} = \\cot\\gamma + \\cot\\alpha',
        },
      ],
      ans: '\\cot\\gamma + \\cot\\alpha = 2\\cot\\beta \\;(\\text{প্রমাণিত})',
    },
    {
      num: 41,
      q: '$\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = 1$ হলে দেখাও যে, $\\sin\\alpha\\csc\\beta + \\cos\\alpha\\sec\\beta = 0$',
      given: '$\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = 1$।',
      logic: 'সমস্যা ৩৮-এর মতোই শর্ত থেকে $\\cos(\\alpha+\\beta) = 1 \\implies \\alpha = -\\beta$ বসিয়ে দিলেই বামপক্ষ $-1 + 1 = 0$!',
      steps: [
        {
          note: 'ধাপ ১ — শর্ত থেকে পাই:',
          tex: '\\cos(\\alpha + \\beta) = 1 = \\cos 0^\\circ \\implies \\alpha + \\beta = 0 \\implies \\alpha = -\\beta',
        },
        {
          note: 'ধাপ ২ — বামপক্ষে $\\alpha = -\\beta$ বসাই ($\\sin(-\\beta) = -\\sin\\beta$, $\\cos(-\\beta) = +\\cos\\beta$):',
          tex: '\\text{বামপক্ষ} = \\sin(-\\beta)\\csc\\beta + \\cos(-\\beta)\\sec\\beta = (-\\sin\\beta)\\cdot\\frac{1}{\\sin\\beta} + (\\cos\\beta)\\cdot\\frac{1}{\\cos\\beta} = -1 + 1 = 0',
        },
      ],
      ans: '0 \\;(\\text{দেখানো হলো})',
    },
    {
      num: 42,
      q: 'যদি $A + B + C = \\pi$ এবং $\\cos A = \\cos B\\cos C$ হয়, তবে প্রমাণ করো যে: (i) $\\tan A = \\tan B + \\tan C$, (ii) $\\tan B\\tan C = 2$',
      given: '$A + B + C = \\pi$ এবং $\\cos A = \\cos B\\cos C$।',
      logic: '$A + B + C = \\pi$ থেকে $B + C = \\pi - A$ এবং $A = \\pi - (B + C)$—এই দুটি সম্পর্ক বসালেই দুটি প্রমাণই ৩ লাইনে হয়ে যাবে!',
      steps: [
        {
          note: 'ধাপ ১ [(i)-এর প্রমাণ] — ডানপক্ষ থেকে শুরু করে $\\frac{\\sin}{\\cos}$ ভেঙে ল.সা.গু করি:',
          tex: '\\text{ডানপক্ষ} = \\tan B + \\tan C = \\frac{\\sin B}{\\cos B} + \\frac{\\sin C}{\\cos C} = \\frac{\\sin B\\cos C + \\cos B\\sin C}{\\cos B\\cos C} = \\frac{\\sin(B + C)}{\\cos B\\cos C}',
        },
        {
          note: 'ধাপ ২ — লবে $B + C = \\pi - A$ এবং হরে দেওয়া মান $\\cos B\\cos C = \\cos A$ বসাই:',
          tex: '= \\frac{\\sin(\\pi - A)}{\\cos A} = \\frac{\\sin A}{\\cos A} = \\tan A = \\text{বামপক্ষ} \\quad [(i)\\text{ প্রমাণিত}]',
        },
        {
          note: 'ধাপ ৩ [(ii)-এর প্রমাণ] — $A = \\pi - (B + C)$ নিয়ে উভয় পক্ষে $\\cos$ নিই:',
          tex: '\\cos A = \\cos\\{\\pi - (B + C)\\} = -\\cos(B + C) = -(\\cos B\\cos C - \\sin B\\sin C) = -\\cos B\\cos C + \\sin B\\sin C',
        },
        {
          note: 'ধাপ ৪ — বামপক্ষে দেওয়া মান $\\cos A = \\cos B\\cos C$ বসিয়ে পক্ষান্তর ও ভাগ করি:',
          tex: '\\cos B\\cos C = -\\cos B\\cos C + \\sin B\\sin C \\implies 2\\cos B\\cos C = \\sin B\\sin C \\implies \\frac{\\sin B\\sin C}{\\cos B\\cos C} = 2 \\implies \\tan B\\tan C = 2',
        },
      ],
      ans: '(i)\\;\\tan A = \\tan B + \\tan C, \\qquad (ii)\\;\\tan B\\tan C = 2 \\;(\\text{প্রমাণিত})',
    },
  ],
};

export const PATTERN_7 = {
  id: 'pattern-7',
  title: 'প্যাটার্ন ৭: বিস্তার, বিয়োজন-যোজন ও ভর্তি-ক্লাসিক রত্ন (সমস্যা ৪৩–৫৪)',
  signal: 'বাইরে a, b সহগসহ cos(x±α), অথবা tan θ = k tan φ ও (k−1)/(k+1), অথবা বিশেষ বর্গ-যোগ/হারমোনিক প্রমাণ।',
  action: '(ক) a cos(x+α) = b cos(x−α) থাকলে বিস্তার করে x ও α আলাদা করো → (খ) (k−1)/(k+1) দেখলে sin/cos ভেঙে বিয়োজন-যোজন করো → (গ) রিভার্স-tan, R-পদ্ধতি ও বর্গ-সমষ্টি = 0 কৌশল ব্যবহার করো।',
  trap: 'সমস্যা ৫১-এ রিভার্স tan(A+B) না দেখে বিস্তার করা, এবং সমস্যা ৫৩-এ (1−sin²B) = cos²B না বসিয়ে জটিল করে ফেলা।',
  formulas: [
    {
      tex: '\\frac{P}{Q} = \\frac{k}{1} \\xrightarrow{\\text{বিয়োজন-যোজন}} \\frac{P - Q}{P + Q} = \\frac{k - 1}{k + 1}',
      note: 'যেখানেই প্রমাণে (k−1)/(k+1) বা (x−y)/(x+y) দেখবে, সেখানেই বিয়োজন-যোজন!',
    },
  ],
  problems: [
    {
      num: 43,
      q: 'যদি $a\\cos(x + \\alpha) = b\\cos(x - \\alpha)$ হয়, তবে প্রমাণ করো যে, $(a + b)\\tan x = (a - b)\\cot\\alpha$',
      given: '$a\\cos(x + \\alpha) = b\\cos(x - \\alpha)$।',
      logic: 'উভয় পক্ষে $\\cos(x \\pm \\alpha)$ বিস্তার করে $\\cos x\\cos\\alpha$ ও $\\sin x\\sin\\alpha$ আলাদা করব, তারপর উভয় পক্ষকে $\\cos x\\sin\\alpha$ দিয়ে ভাগ করলেই প্রমাণ!',
      steps: [
        {
          note: 'ধাপ ১ — উভয় পক্ষে $\\cos(x \\pm \\alpha)$ বিস্তার করি:',
          tex: 'a(\\cos x\\cos\\alpha - \\sin x\\sin\\alpha) = b(\\cos x\\cos\\alpha + \\sin x\\sin\\alpha)',
        },
        {
          note: 'ধাপ ২ — গুণ করে $\\cos x\\cos\\alpha$ বামপক্ষে এবং $\\sin x\\sin\\alpha$ ডানপক্ষে সাজাই:',
          tex: 'a\\cos x\\cos\\alpha - b\\cos x\\cos\\alpha = a\\sin x\\sin\\alpha + b\\sin x\\sin\\alpha \\implies (a - b)\\cos x\\cos\\alpha = (a + b)\\sin x\\sin\\alpha',
        },
        {
          note: 'ধাপ ৩ — প্রমাণে $\\tan x = \\frac{\\sin x}{\\cos x}$ ও $\\cot\\alpha = \\frac{\\cos\\alpha}{\\sin\\alpha}$ আনতে উভয় পক্ষকে $\\cos x\\sin\\alpha$ দিয়ে ভাগ করি:',
          tex: '(a - b)\\frac{\\cos x\\cos\\alpha}{\\cos x\\sin\\alpha} = (a + b)\\frac{\\sin x\\sin\\alpha}{\\cos x\\sin\\alpha} \\implies (a + b)\\tan x = (a - b)\\cot\\alpha',
        },
      ],
      ans: '(a + b)\\tan x = (a - b)\\cot\\alpha \\;(\\text{প্রমাণিত})',
    },
    {
      num: 44,
      q: 'যদি $a\\sin(x + \\theta) = b\\sin(x - \\theta)$ হয়, তবে প্রমাণ করো যে, $(a - b)\\tan x + (a + b)\\tan\\theta = 0$',
      given: '$a\\sin(x + \\theta) = b\\sin(x - \\theta)$।',
      logic: 'উভয় পক্ষে $\\sin(x \\pm \\theta)$ বিস্তার করে সব পদ একপাশে এনে $\\cos x\\cos\\theta$ দিয়ে ভাগ করলেই $\\tan x$ ও $\\tan\\theta$ চলে আসবে!',
      steps: [
        {
          note: 'ধাপ ১ — $\\sin(x \\pm \\theta)$ বিস্তার করি:',
          tex: 'a(\\sin x\\cos\\theta + \\cos x\\sin\\theta) = b(\\sin x\\cos\\theta - \\cos x\\sin\\theta)',
        },
        {
          note: 'ধাপ ২ — সব পদ বামপক্ষে এনে কমন নিই:',
          tex: '(a - b)\\sin x\\cos\\theta + (a + b)\\cos x\\sin\\theta = 0',
        },
        {
          note: 'ধাপ ৩ — উভয় পক্ষকে $\\cos x\\cos\\theta$ দিয়ে ভাগ করি:',
          tex: '(a - b)\\frac{\\sin x\\cos\\theta}{\\cos x\\cos\\theta} + (a + b)\\frac{\\cos x\\sin\\theta}{\\cos x\\cos\\theta} = 0 \\implies (a - b)\\tan x + (a + b)\\tan\\theta = 0',
        },
      ],
      ans: '(a - b)\\tan x + (a + b)\\tan\\theta = 0 \\;(\\text{প্রমাণিত})',
    },
    {
      num: 45,
      q: 'যদি $a\\sin(\\theta + \\alpha) = b\\sin(\\theta + \\beta)$ হয়, তবে দেখাও যে, $\\cot\\theta = \\frac{a\\cos\\alpha - b\\cos\\beta}{b\\sin\\beta - a\\sin\\alpha}$',
      given: '$a\\sin(\\theta + \\alpha) = b\\sin(\\theta + \\beta)$।',
      logic: 'উভয় পক্ষে $\\sin$ বিস্তার করে $\\cos\\theta$ যুক্ত পদগুলো বামে এবং $\\sin\\theta$ যুক্ত পদগুলো ডানে নিয়ে $\\frac{\\cos\\theta}{\\sin\\theta} = \\cot\\theta$ বের করব!',
      steps: [
        {
          note: 'ধাপ ১ — উভয় পক্ষে $\\sin(X + Y)$ বিস্তার করি:',
          tex: 'a(\\sin\\theta\\cos\\alpha + \\cos\\theta\\sin\\alpha) = b(\\sin\\theta\\cos\\beta + \\cos\\theta\\sin\\beta)',
        },
        {
          note: 'ধাপ ২ — $\\cos\\theta$ বামপক্ষে এবং $\\sin\\theta$ ডানপক্ষে এনে কমন নিই:',
          tex: 'b\\cos\\theta\\sin\\beta - a\\cos\\theta\\sin\\alpha = a\\sin\\theta\\cos\\alpha - b\\sin\\theta\\cos\\beta \\implies \\cos\\theta(b\\sin\\beta - a\\sin\\alpha) = \\sin\\theta(a\\cos\\alpha - b\\cos\\beta)',
        },
        {
          note: 'ধাপ ৩ — পক্ষান্তর করে $\\frac{\\cos\\theta}{\\sin\\theta} = \\cot\\theta$ বের করি:',
          tex: '\\frac{\\cos\\theta}{\\sin\\theta} = \\frac{a\\cos\\alpha - b\\cos\\beta}{b\\sin\\beta - a\\sin\\alpha} \\implies \\cot\\theta = \\frac{a\\cos\\alpha - b\\cos\\beta}{b\\sin\\beta - a\\sin\\alpha}',
        },
      ],
      ans: '\\cot\\theta = \\frac{a\\cos\\alpha - b\\cos\\beta}{b\\sin\\beta - a\\sin\\alpha} \\;(\\text{দেখানো হলো})',
    },
    {
      num: 46,
      q: 'যদি $\\theta + \\varphi = \\alpha$ এবং $\\tan\\theta = k\\tan\\varphi$ হয়, তবে প্রমাণ করো যে, $\\sin(\\theta - \\varphi) = \\frac{k - 1}{k + 1}\\sin\\alpha$',
      given: '$\\theta + \\varphi = \\alpha$ এবং $\\tan\\theta = k\\tan\\varphi$।',
      logic: 'প্রমাণে $\\frac{k - 1}{k + 1}$ দেখামাত্রই বুঝবে এখানে **বিয়োজন-যোজন** করতে হবে! আগে $\\frac{\\tan\\theta}{\\tan\\varphi} = \\frac{k}{1}$-কে $\\sin, \\cos$-এ ভাঙো।',
      steps: [
        {
          note: 'ধাপ ১ — দেওয়া শর্তকে অনুপাতে লিখে $\\tan = \\frac{\\sin}{\\cos}$ বসাই:',
          tex: '\\frac{\\tan\\theta}{\\tan\\varphi} = \\frac{k}{1} \\implies \\frac{\\frac{\\sin\\theta}{\\cos\\theta}}{\\frac{\\sin\\varphi}{\\cos\\varphi}} = \\frac{k}{1} \\implies \\frac{\\sin\\theta\\cos\\varphi}{\\cos\\theta\\sin\\varphi} = \\frac{k}{1}',
        },
        {
          note: 'ধাপ ২ — উভয় পক্ষে **বিয়োজন-যোজন** ($\\frac{\\text{লব} - \\text{হর}}{\\text{লব} + \\text{হর}}$) প্রয়োগ করি:',
          tex: '\\frac{\\sin\\theta\\cos\\varphi - \\cos\\theta\\sin\\varphi}{\\sin\\theta\\cos\\varphi + \\cos\\theta\\sin\\varphi} = \\frac{k - 1}{k + 1}',
        },
        {
          note: 'ধাপ ৩ — লবে $\\sin(\\theta - \\varphi)$ ও হরে $\\sin(\\theta + \\varphi)$ সূত্র বসিয়ে $\\theta + \\varphi = \\alpha$ বসাই:',
          tex: '\\frac{\\sin(\\theta - \\varphi)}{\\sin(\\theta + \\varphi)} = \\frac{k - 1}{k + 1} \\implies \\frac{\\sin(\\theta - \\varphi)}{\\sin\\alpha} = \\frac{k - 1}{k + 1} \\implies \\sin(\\theta - \\varphi) = \\frac{k - 1}{k + 1}\\sin\\alpha',
        },
      ],
      ans: '\\sin(\\theta - \\varphi) = \\frac{k - 1}{k + 1}\\sin\\alpha \\;(\\text{প্রমাণিত})',
    },
    {
      num: 47,
      q: 'যদি $\\tan\\beta = \\frac{n\\sin\\alpha\\cos\\alpha}{1 - n\\sin^2\\alpha}$ হয়, তবে দেখাও যে, $\\tan(\\alpha - \\beta) = (1 - n)\\tan\\alpha$',
      given: '$\\tan\\beta = \\frac{n\\sin\\alpha\\cos\\alpha}{1 - n\\sin^2\\alpha}$।',
      logic: 'বামপক্ষ $\\tan(\\alpha - \\beta) = \\frac{\\tan\\alpha - \\tan\\beta}{1 + \\tan\\alpha\\tan\\beta}$-এ $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$ এবং $\\tan\\beta$-এর মান বসিয়ে ল.সা.গু করলেই হরের $\\sin^2\\alpha$ কেটে গিয়ে ম্যাজিকের মতো $(1-n)\\tan\\alpha$ চলে আসবে!',
      steps: [
        {
          note: 'ধাপ ১ — বামপক্ষে $\\tan(\\alpha - \\beta)$ সূত্র লিখে $\\tan\\alpha$ ও $\\tan\\beta$-এর মান বসাই:',
          tex: '\\tan(\\alpha - \\beta) = \\frac{\\tan\\alpha - \\tan\\beta}{1 + \\tan\\alpha\\tan\\beta} = \\frac{\\frac{\\sin\\alpha}{\\cos\\alpha} - \\frac{n\\sin\\alpha\\cos\\alpha}{1 - n\\sin^2\\alpha}}{1 + \\frac{\\sin\\alpha}{\\cos\\alpha}\\cdot\\frac{n\\sin\\alpha\\cos\\alpha}{1 - n\\sin^2\\alpha}}',
        },
        {
          note: 'ধাপ ২ — লবে ল.সা.গু $\\cos\\alpha(1 - n\\sin^2\\alpha)$ এবং হরে $\\cos\\alpha$ কেটে ল.সা.গু $(1 - n\\sin^2\\alpha)$ নিই:',
          tex: '= \\frac{\\frac{\\sin\\alpha(1 - n\\sin^2\\alpha) - n\\sin\\alpha\\cos^2\\alpha}{\\cos\\alpha(1 - n\\sin^2\\alpha)}}{\\frac{1 - n\\sin^2\\alpha + n\\sin^2\\alpha}{1 - n\\sin^2\\alpha}}',
        },
        {
          note: 'ধাপ ৩ — লবে $\\sin\\alpha$ কমন নিয়ে $\\sin^2\\alpha + \\cos^2\\alpha = 1$ এবং হরে $-n\\sin^2\\alpha + n\\sin^2\\alpha = 0$ বসাই:',
          tex: '= \\frac{\\sin\\alpha\\{1 - n(\\sin^2\\alpha + \\cos^2\\alpha)\\}}{\\cos\\alpha} \\times \\frac{1 - n\\sin^2\\alpha}{1 - n\\sin^2\\alpha} = \\frac{\\sin\\alpha(1 - n)}{\\cos\\alpha} = (1 - n)\\tan\\alpha',
        },
      ],
      ans: '(1 - n)\\tan\\alpha \\;(\\text{দেখানো হলো})',
    },
    {
      num: 48,
      q: '$\\tan\\theta = \\frac{a\\sin x + b\\sin y}{a\\cos x + b\\cos y}$ হলে দেখাও যে, $a\\sin(\\theta - x) + b\\sin(\\theta - y) = 0$',
      given: '$\\tan\\theta = \\frac{a\\sin x + b\\sin y}{a\\cos x + b\\cos y}$।',
      logic: 'বামপক্ষে $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ লিখে আর-গুণন করে $a$ ও $b$-এর পদগুলো একসাথে কমন নিলেই উল্টো $\\sin(\\theta - x)$ ও $\\sin(\\theta - y)$ চলে আসবে!',
      steps: [
        {
          note: 'ধাপ ১ — $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ লিখে আর-গুণন করি:',
          tex: '\\frac{\\sin\\theta}{\\cos\\theta} = \\frac{a\\sin x + b\\sin y}{a\\cos x + b\\cos y} \\implies a\\sin\\theta\\cos x + b\\sin\\theta\\cos y = a\\cos\\theta\\sin x + b\\cos\\theta\\sin y',
        },
        {
          note: 'ধাপ ২ — সব পদ বামপক্ষে এনে $a$ ও $b$ কমন নিই:',
          tex: 'a(\\sin\\theta\\cos x - \\cos\\theta\\sin x) + b(\\sin\\theta\\cos y - \\cos\\theta\\sin y) = 0',
        },
        {
          note: 'ধাপ ৩ — উল্টো $\\sin(A - B)$ সূত্র প্রয়োগ করি:',
          tex: 'a\\sin(\\theta - x) + b\\sin(\\theta - y) = 0 \\quad (\\text{দেখানো হলো})',
        },
      ],
      ans: 'a\\sin(\\theta - x) + b\\sin(\\theta - y) = 0 \\;(\\text{দেখানো হলো})',
    },
    {
      num: 49,
      q: '$\\cot\\theta = \\frac{a\\cos x - b\\cos y}{a\\sin x + b\\sin y}$ হলে দেখাও যে, $\\frac{\\sin(\\theta - x)}{\\sin(\\theta + y)} = \\frac{b}{a}$',
      given: '$\\cot\\theta = \\frac{a\\cos x - b\\cos y}{a\\sin x + b\\sin y}$।',
      logic: 'সমস্যা ৪৮-এর মতোই $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$ লিখে আর-গুণন করে $a$-এর পদ বামে ও $b$-এর পদ ডানে সাজাব!',
      steps: [
        {
          note: 'ধাপ ১ — $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$ লিখে আর-গুণন করি:',
          tex: '\\frac{\\cos\\theta}{\\sin\\theta} = \\frac{a\\cos x - b\\cos y}{a\\sin x + b\\sin y} \\implies a\\sin x\\cos\\theta + b\\sin y\\cos\\theta = a\\sin\\theta\\cos x - b\\sin\\theta\\cos y',
        },
        {
          note: 'ধাপ ২ — $a$-এর পদ বামপক্ষে এবং $b$-এর পদ ডানপক্ষে এনে কমন নিই:',
          tex: 'a(\\sin\\theta\\cos x - \\cos\\theta\\sin x) = b(\\sin\\theta\\cos y + \\cos\\theta\\sin y)',
        },
        {
          note: 'ধাপ ৩ — উল্টো $\\sin(\\theta - x)$ ও $\\sin(\\theta + y)$ সূত্র বসিয়ে অনুপাত বের করি:',
          tex: 'a\\sin(\\theta - x) = b\\sin(\\theta + y) \\implies \\frac{\\sin(\\theta - x)}{\\sin(\\theta + y)} = \\frac{b}{a}',
        },
      ],
      ans: '\\frac{\\sin(\\theta - x)}{\\sin(\\theta + y)} = \\frac{b}{a} \\;(\\text{দেখানো হলো})',
    },
    {
      num: 50,
      q: '$\\theta$ কোণকে $\\alpha$ ও $\\beta$ অংশে এমনভাবে বিভক্ত করা হলো যেন $\\tan\\alpha : \\tan\\beta = x : y$ হয়; প্রমাণ করো যে, $\\sin(\\alpha - \\beta) = \\frac{x - y}{x + y}\\sin\\theta$',
      given: '$\\alpha + \\beta = \\theta$ এবং $\\frac{\\tan\\alpha}{\\tan\\beta} = \\frac{x}{y}$।',
      logic: 'সমস্যা ৪৬-এর হুবহু জমজ অঙ্ক! প্রমাণে $\\frac{x - y}{x + y}$ থাকায় $\\frac{\\sin\\alpha\\cos\\beta}{\\cos\\alpha\\sin\\beta} = \\frac{x}{y}$ লিখে **বিয়োজন-যোজন** করব!',
      steps: [
        {
          note: 'ধাপ ১ — দেওয়া অনুপাতকে $\\sin, \\cos$-এ ভাঙি:',
          tex: '\\frac{\\tan\\alpha}{\\tan\\beta} = \\frac{x}{y} \\implies \\frac{\\sin\\alpha\\cos\\beta}{\\cos\\alpha\\sin\\beta} = \\frac{x}{y}',
        },
        {
          note: 'ধাপ ২ — উভয় পক্ষে বিয়োজন-যোজন করে উল্টো সূত্র ও $\\alpha + \\beta = \\theta$ বসাই:',
          tex: '\\frac{\\sin\\alpha\\cos\\beta - \\cos\\alpha\\sin\\beta}{\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta} = \\frac{x - y}{x + y} \\implies \\frac{\\sin(\\alpha - \\beta)}{\\sin(\\alpha + \\beta)} = \\frac{x - y}{x + y} \\implies \\sin(\\alpha - \\beta) = \\frac{x - y}{x + y}\\sin\\theta',
        },
      ],
      ans: '\\sin(\\alpha - \\beta) = \\frac{x - y}{x + y}\\sin\\theta \\;(\\text{প্রমাণিত})',
    },
    {
      num: 51,
      q: 'যদি $\\sin\\alpha = \\frac{m^2 - n^2}{m^2 + n^2}$ হয়, তবে দেখাও যে, $\\frac{\\tan(\\alpha - \\beta) + \\tan\\beta}{1 - \\tan(\\alpha - \\beta)\\tan\\beta} = \\frac{m^2 - n^2}{2mn}$',
      given: '$\\sin\\alpha = \\frac{m^2 - n^2}{m^2 + n^2}$।',
      logic: 'চোখ কান খোলা রাখো! বামপক্ষটি আসলে সরাসরি $\\tan(A + B) = \\tan\\{(\\alpha - \\beta) + \\beta\\} = \\tan\\alpha$! এরপর $\\sin\\alpha$ থেকে পিথাগোরাসে ভূমি $= 2mn$ বের করলেই ২ লাইনে প্রমাণ!',
      steps: [
        {
          note: 'ধাপ ১ — বামপক্ষে $A = \\alpha - \\beta$ ও $B = \\beta$ ধরে উল্টো $\\tan(A + B)$ সূত্র প্রয়োগ করি:',
          tex: '\\text{বামপক্ষ} = \\frac{\\tan(\\alpha - \\beta) + \\tan\\beta}{1 - \\tan(\\alpha - \\beta)\\tan\\beta} = \\tan\\{(\\alpha - \\beta) + \\beta\\} = \\tan\\alpha',
        },
        {
          note: 'ধাপ ২ — দেওয়া আছে $\\sin\\alpha = \\frac{m^2 - n^2}{m^2 + n^2}$, এখান থেকে $\\cos\\alpha = \\sqrt{1 - \\sin^2\\alpha}$ বের করি:',
          tex: '\\cos\\alpha = \\sqrt{1 - \\left(\\frac{m^2 - n^2}{m^2 + n^2}\\right)^2} = \\frac{\\sqrt{(m^2 + n^2)^2 - (m^2 - n^2)^2}}{m^2 + n^2} = \\frac{\\sqrt{4m^2 n^2}}{m^2 + n^2} = \\frac{2mn}{m^2 + n^2}',
        },
        {
          note: '(বীজগণিত সূত্র: $(p + q)^2 - (p - q)^2 = 4pq$)। ধাপ ৩ — এবার $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$ বসাই:',
          tex: '\\text{বামপক্ষ} = \\tan\\alpha = \\frac{\\frac{m^2 - n^2}{m^2 + n^2}}{\\frac{2mn}{m^2 + n^2}} = \\frac{m^2 - n^2}{2mn} = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\frac{m^2 - n^2}{2mn} \\;(\\text{দেখানো হলো})',
    },
    {
      num: 52,
      q: 'যদি $\\tan\\alpha = \\frac{b}{a}$ হয়, তবে প্রমাণ করো যে, $a\\cos\\theta + b\\sin\\theta = \\sqrt{a^2 + b^2}\\cos(\\theta - \\alpha)$',
      given: '$\\tan\\alpha = \\frac{b}{a}$ (অর্থাৎ লম্ব $= b$, ভূমি $= a$)।',
      logic: 'এটিকে বলে **হারমোনিক সংযোজন** ($R$-পদ্ধতি)। $\\tan\\alpha = \\frac{b}{a}$ থেকে অতিভুজ $\\sqrt{a^2 + b^2}$ বের করে বামপক্ষ থেকে $\\sqrt{a^2 + b^2}$ কমন নিলেই ভেতরে $\\cos(\\theta - \\alpha)$ তৈরি হবে!',
      steps: [
        {
          note: 'ধাপ ১ — $\\tan\\alpha = \\frac{b}{a}$ হওয়ায় সমকোণী ত্রিভুজের অতিভুজ $= \\sqrt{a^2 + b^2}$। তাই:',
          tex: '\\cos\\alpha = \\frac{a}{\\sqrt{a^2 + b^2}}, \\qquad \\sin\\alpha = \\frac{b}{\\sqrt{a^2 + b^2}}',
        },
        {
          note: 'ধাপ ২ — বামপক্ষ থেকে $\\sqrt{a^2 + b^2}$ কমন নিই (অর্থাৎ প্রতিটি পদকে $\\sqrt{a^2 + b^2}$ দিয়ে ভাগ করি):',
          tex: '\\text{বামপক্ষ} = a\\cos\\theta + b\\sin\\theta = \\sqrt{a^2 + b^2}\\left(\\frac{a}{\\sqrt{a^2 + b^2}}\\cos\\theta + \\frac{b}{\\sqrt{a^2 + b^2}}\\sin\\theta\\right)',
        },
        {
          note: 'ধাপ ৩ — ধাপ ১-এর মান বসিয়ে উল্টো $\\cos(\\theta - \\alpha)$ সূত্র প্রয়োগ করি:',
          tex: '= \\sqrt{a^2 + b^2}(\\cos\\theta\\cos\\alpha + \\sin\\theta\\sin\\alpha) = \\sqrt{a^2 + b^2}\\cos(\\theta - \\alpha) = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\sqrt{a^2 + b^2}\\cos(\\theta - \\alpha) \\;(\\text{প্রমাণিত})',
    },
    {
      num: 53,
      q: 'যদি $\\sqrt{2}\\cos A = \\cos B + \\cos^3 B$ এবং $\\sqrt{2}\\sin A = \\sin B - \\sin^3 B$ হয়, তবে প্রমাণ করো যে, $\\csc(A - B) = \\pm 3$',
      given: '(১) $\\sqrt{2}\\cos A = \\cos B + \\cos^3 B$ এবং (২) $\\sqrt{2}\\sin A = \\sin B - \\sin^3 B$।',
      logic: 'দুর্দান্ত কৌশল: প্রথমে ২য় সমীকরণে $\\sin B - \\sin^3 B = \\sin B(1 - \\sin^2 B) = \\sin B\\cos^2 B$ লিখব! তারপর (১)² + (২)² করলে $A$ গায়েব হয়ে $\\cos^2 B = \\frac{2}{3}$ বের হবে, আর $\\sqrt{2}\\sin(A - B)$ হিসাব করলেই $\\cos^3 B$ পদ কেটে গিয়ে $-\\sin B\\cos B$ থাকবে!',
      steps: [
        {
          note: 'ধাপ ১ — দেওয়া দুটি সমীকরণ সাজিয়ে লিখি ($1 - \\sin^2 B = \\cos^2 B$):',
          tex: '\\sqrt{2}\\cos A = \\cos B(1 + \\cos^2 B) \\;\\cdots(i), \\qquad \\sqrt{2}\\sin A = \\sin B(1 - \\sin^2 B) = \\sin B\\cos^2 B \\;\\cdots(ii)',
        },
        {
          note: 'ধাপ ২ — $(i)^2 + (ii)^2$ করে বামপক্ষে $\\cos^2 A + \\sin^2 A = 1$ এবং ডানপক্ষে $\\sin^2 B = 1 - \\cos^2 B$ বসাই:',
          tex: '2(\\cos^2 A + \\sin^2 A) = \\cos^2 B(1 + \\cos^2 B)^2 + \\sin^2 B\\cos^4 B',
        },
        {
          note: 'ধাপ ৩ — ডানপক্ষে $\\cos^2 B$ কমন নিয়ে বিস্তার করি (লক্ষ করো $\\cos^4 B$ পুরোপুরি কেটে যাবে!):',
          tex: '2 = \\cos^2 B\\left[(1 + 2\\cos^2 B + \\cos^4 B) + (1 - \\cos^2 B)\\cos^2 B\\right] = \\cos^2 B(1 + 3\\cos^2 B)',
        },
        {
          note: 'ধাপ ৪ — দ্বিঘাত সমীকরণ সমাধান করি ($3\\cos^4 B + \\cos^2 B - 2 = 0$):',
          tex: '3\\cos^4 B + 3\\cos^2 B - 2\\cos^2 B - 2 = 0 \\implies (3\\cos^2 B - 2)(\\cos^2 B + 1) = 0',
        },
        {
          note: 'ধাপ ৫ — যেহেতু $\\cos^2 B + 1 \\neq 0$, তাই $\\cos^2 B = \\frac{2}{3}$ এবং $\\sin^2 B = 1 - \\frac{2}{3} = \\frac{1}{3}$:',
          tex: '\\cos B = \\pm\\sqrt{\\frac{2}{3}}, \\qquad \\sin B = \\pm\\frac{1}{\\sqrt{3}}',
        },
        {
          note: 'ধাপ ৬ — এবার $\\sqrt{2}\\sin(A - B) = (\\sqrt{2}\\sin A)\\cos B - (\\sqrt{2}\\cos A)\\sin B$-এ $(i)$ ও $(ii)$ বসাই:',
          tex: '\\sqrt{2}\\sin(A - B) = (\\sin B\\cos^2 B)\\cos B - (\\cos B + \\cos^3 B)\\sin B = \\sin B\\cos^3 B - \\sin B\\cos B - \\sin B\\cos^3 B = -\\sin B\\cos B',
        },
        {
          note: 'ধাপ ৭ — $\\sin B$ ও $\\cos B$-এর মান বসিয়ে উল্টে দিই ($\\sqrt{2}$ কেটে যায়!):',
          tex: '\\sin(A - B) = -\\frac{1}{\\sqrt{2}}\\left(\\pm\\frac{1}{\\sqrt{3}}\\right)\\left(\\pm\\sqrt{\\frac{2}{3}}\\right) = \\pm\\frac{1}{3} \\implies \\csc(A - B) = \\frac{1}{\\sin(A - B)} = \\pm 3',
        },
      ],
      ans: '\\csc(A - B) = \\pm 3 \\;(\\text{প্রমাণিত})',
    },
    {
      num: 54,
      q: 'যদি $\\cos(\\beta - \\gamma) + \\cos(\\gamma - \\alpha) + \\cos(\\alpha - \\beta) = -\\frac{3}{2}$ হয়, তবে দেখাও যে, $\\sum\\cos\\alpha = 0$ এবং $\\sum\\sin\\alpha = 0$',
      given: '$\\cos(\\beta - \\gamma) + \\cos(\\gamma - \\alpha) + \\cos(\\alpha - \\beta) = -\\frac{3}{2}$। (এখানে $\\sum\\cos\\alpha = \\cos\\alpha + \\cos\\beta + \\cos\\gamma$।)',
      logic: 'বাস্তব সংখ্যার বর্গের সমষ্টি শূন্য হলে প্রতিটি বর্গ আলাদাভাবে শূন্য হয়! তাই উভয় পক্ষে $2$ গুণ করে বামে $3$-কে $(\\cos^2\\alpha+\\sin^2\\alpha)+(\\cos^2\\beta+\\sin^2\\beta)+(\\cos^2\\gamma+\\sin^2\\gamma)$ লিখলেই দুটি পূর্ণবর্গ $(a+b+c)^2$ তৈরি হবে!',
      steps: [
        {
          note: 'ধাপ ১ — উভয় পক্ষে $2$ গুণ করে $-3$-কে বামপক্ষে নিয়ে আসি:',
          tex: '3 + 2\\cos(\\beta - \\gamma) + 2\\cos(\\gamma - \\alpha) + 2\\cos(\\alpha - \\beta) = 0',
        },
        {
          note: 'ধাপ ২ — $3 = 1 + 1 + 1$-এর স্থানে তিনটি $(\\cos^2 + \\sin^2)$ এবং প্রতিটি $\\cos(X - Y)$ বিস্তার করি:',
          tex: '\\begin{aligned}(\\cos^2\\alpha+\\sin^2\\alpha) + (\\cos^2\\beta+\\sin^2\\beta) + (\\cos^2\\gamma+\\sin^2\\gamma) \\\\ + 2(\\cos\\beta\\cos\\gamma+\\sin\\beta\\sin\\gamma) + 2(\\cos\\gamma\\cos\\alpha+\\sin\\gamma\\sin\\alpha) + 2(\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta) = 0\\end{aligned}',
        },
        {
          note: 'ধাপ ৩ — $\\cos$-এর সব পদ একসাথে এবং $\\sin$-এর সব পদ একসাথে সাজিয়ে $(x+y+z)^2$ সূত্র লিখি:',
          tex: '(\\cos\\alpha + \\cos\\beta + \\cos\\gamma)^2 + (\\sin\\alpha + \\sin\\beta + \\sin\\gamma)^2 = 0',
        },
        {
          note: 'ধাপ ৪ — যেহেতু দুটি বাস্তব রাশির বর্গের যোগফল শূন্য, তাই প্রতিটি রাশি পৃথকভাবে শূন্য হতে হবে:',
          tex: '\\cos\\alpha + \\cos\\beta + \\cos\\gamma = 0 \\implies \\sum\\cos\\alpha = 0, \\qquad \\sin\\alpha + \\sin\\beta + \\sin\\gamma = 0 \\implies \\sum\\sin\\alpha = 0',
        },
      ],
      ans: '\\sum\\cos\\alpha = 0 \\;\\text{এবং}\\; \\sum\\sin\\alpha = 0 \\;(\\text{দেখানো হলো})',
    },
  ],
};
