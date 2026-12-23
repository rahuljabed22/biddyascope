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
      given: 'চারটি $\\cos^2$ পদ যোগ আকারে আছে, যাদের হর $7$ অথবা $14$।',
      logic: 'সবচেয়ে ছোট কোণ $\\frac{\\pi}{7} = \\frac{2\\pi}{14}$-কে বেস ধরব। এখানে $\\frac{\\pi}{2} = \\frac{7\\pi}{14}$ ও $\\pi = \\frac{7\\pi}{7}$। প্রতিটি কোণ ভাঙলে দুটি $(\\cos^2 + \\sin^2 = 1)$ জোড়া তৈরি হবে।',
      steps: [
        {
          note: 'ধাপ ১ — বড় তিনটি কোণকে $\\frac{\\pi}{7}$-এর মাধ্যমে ভেঙে দেখাই:',
          tex: '\\frac{5\\pi}{14} = \\frac{7\\pi - 2\\pi}{14} = \\frac{7\\pi}{14} - \\frac{2\\pi}{14} = \\frac{\\pi}{2} - \\frac{\\pi}{7}',
        },
        {
          note: 'একইভাবে $\\frac{8\\pi}{7}$ ও $\\frac{9\\pi}{14}$-কে ভাঙি:',
          tex: '\\frac{8\\pi}{7} = \\frac{7\\pi + \\pi}{7} = \\pi + \\frac{\\pi}{7}, \\qquad \\frac{9\\pi}{14} = \\frac{7\\pi + 2\\pi}{14} = \\frac{\\pi}{2} + \\frac{\\pi}{7}',
        },
        {
          note: 'ধাপ ২ — মূল রাশিতে কোণগুলো বসিয়ে দিই:',
          tex: '= \\cos^2\\frac{\\pi}{7} + \\cos^2\\left(\\frac{\\pi}{2}-\\frac{\\pi}{7}\\right) + \\cos^2\\left(\\pi+\\frac{\\pi}{7}\\right) + \\cos^2\\left(\\frac{\\pi}{2}+\\frac{\\pi}{7}\\right)',
        },
        {
          note: 'ধাপ ৩ — সংযুক্ত কোণের সূত্র প্রয়োগ করি ($\\frac{\\pi}{2}$ বিজোড় হওয়ায় $\\cos \\to \\sin$, আর বর্গের ভেতরে মাইনাস প্লাস হয়ে যায়):',
          tex: '= \\cos^2\\frac{\\pi}{7} + \\left(+\\sin\\frac{\\pi}{7}\\right)^2 + \\left(-\\cos\\frac{\\pi}{7}\\right)^2 + \\left(-\\sin\\frac{\\pi}{7}\\right)^2',
        },
        {
          note: 'ধাপ ৪ — দুটি জোড়া তৈরি করে $\\cos^2\\alpha + \\sin^2\\alpha = 1$ বসাই:',
          tex: '= \\left(\\cos^2\\frac{\\pi}{7} + \\sin^2\\frac{\\pi}{7}\\right) + \\left(\\cos^2\\frac{\\pi}{7} + \\sin^2\\frac{\\pi}{7}\\right) = 1 + 1 = 2',
        },
      ],
      ans: '2',
    },
    {
      num: 20,
      q: 'মান নির্ণয় করো: $\\sin^2\\frac{\\pi}{7} + \\sin^2\\frac{5\\pi}{14} + \\sin^2\\frac{8\\pi}{7} + \\sin^2\\frac{9\\pi}{14}$',
      given: 'চারটি $\\sin^2$ পদ যোগ আকারে আছে।',
      logic: 'সমস্যা ১৯-এর মতোই $\\frac{\\pi}{7}$-কে বেস কোণ ধরে বাকি ৩টিকে $\\frac{\\pi}{2}$ ও $\\pi$-এর মাধ্যমে ভাঙব।',
      steps: [
        {
          note: 'ধাপ ১ — কোণ তিনটি $\\frac{\\pi}{7}$-এর মাধ্যমে ভাঙি:',
          tex: '\\frac{5\\pi}{14} = \\frac{7\\pi - 2\\pi}{14} = \\frac{\\pi}{2} - \\frac{\\pi}{7}, \\qquad \\frac{8\\pi}{7} = \\pi + \\frac{\\pi}{7}, \\qquad \\frac{9\\pi}{14} = \\frac{7\\pi + 2\\pi}{14} = \\frac{\\pi}{2} + \\frac{\\pi}{7}',
        },
        {
          note: 'ধাপ ২ — প্রদত্ত রাশিতে বসাই:',
          tex: '= \\sin^2\\frac{\\pi}{7} + \\sin^2\\left(\\frac{\\pi}{2}-\\frac{\\pi}{7}\\right) + \\sin^2\\left(\\pi+\\frac{\\pi}{7}\\right) + \\sin^2\\left(\\frac{\\pi}{2}+\\frac{\\pi}{7}\\right)',
        },
        {
          note: 'ধাপ ৩ — প্রতিটি পদকে সরল করি ($\\sin(\\frac{\\pi}{2}\\pm\\alpha) = \\cos\\alpha$, $\\sin(\\pi+\\alpha) = -\\sin\\alpha$):',
          tex: '= \\sin^2\\frac{\\pi}{7} + \\cos^2\\frac{\\pi}{7} + \\left(-\\sin\\frac{\\pi}{7}\\right)^2 + \\cos^2\\frac{\\pi}{7}',
        },
        {
          note: 'ধাপ ৪ — জোড়া বেঁধে যোগফল নির্ণয়:',
          tex: '= \\left(\\sin^2\\frac{\\pi}{7} + \\cos^2\\frac{\\pi}{7}\\right) + \\left(\\sin^2\\frac{\\pi}{7} + \\cos^2\\frac{\\pi}{7}\\right) = 1 + 1 = 2',
        },
      ],
      ans: '2',
    },
    {
      num: 21,
      q: 'মান নির্ণয় করো: $\\cos^2\\frac{\\pi}{8} + \\cos^2\\frac{3\\pi}{8} + \\cos^2\\frac{5\\pi}{8} + \\cos^2\\frac{7\\pi}{8}$',
      given: 'চারটি $\\cos^2$ পদের প্রতিটির হর $8$।',
      logic: 'এখানে $\\frac{\\pi}{2} = \\frac{4\\pi}{8}$ এবং $\\pi = \\frac{8\\pi}{8}$। বেস কোণ $\\frac{\\pi}{8}$ ধরে বাকি ৩টিকে সাজাব।',
      steps: [
        {
          note: 'ধাপ ১ — কোণ তিনটি ভাঙি:',
          tex: '\\frac{3\\pi}{8} = \\frac{4\\pi - \\pi}{8} = \\frac{\\pi}{2} - \\frac{\\pi}{8}, \\qquad \\frac{5\\pi}{8} = \\frac{4\\pi + \\pi}{8} = \\frac{\\pi}{2} + \\frac{\\pi}{8}, \\qquad \\frac{7\\pi}{8} = \\frac{8\\pi - \\pi}{8} = \\pi - \\frac{\\pi}{8}',
        },
        {
          note: 'ধাপ ২ — মূল রাশিতে বসিয়ে দিই:',
          tex: '= \\cos^2\\frac{\\pi}{8} + \\cos^2\\left(\\frac{\\pi}{2}-\\frac{\\pi}{8}\\right) + \\cos^2\\left(\\frac{\\pi}{2}+\\frac{\\pi}{8}\\right) + \\cos^2\\left(\\pi-\\frac{\\pi}{8}\\right)',
        },
        {
          note: 'ধাপ ৩ — রূপান্তর করি (বর্গ থাকায় মাইনাসগুলো প্লাস হয়ে যায়):',
          tex: '= \\cos^2\\frac{\\pi}{8} + \\sin^2\\frac{\\pi}{8} + \\left(-\\sin\\frac{\\pi}{8}\\right)^2 + \\left(-\\cos\\frac{\\pi}{8}\\right)^2',
        },
        {
          note: 'ধাপ ৪ — দুটি জোড়া যোগ করি:',
          tex: '= \\left(\\cos^2\\frac{\\pi}{8} + \\sin^2\\frac{\\pi}{8}\\right) + \\left(\\sin^2\\frac{\\pi}{8} + \\cos^2\\frac{\\pi}{8}\\right) = 1 + 1 = 2',
        },
      ],
      ans: '2',
    },
    {
      num: 22,
      q: 'মান নির্ণয় করো: $\\sin^2\\frac{\\pi}{4} + \\sin^2\\frac{3\\pi}{4} + \\sin^2\\frac{5\\pi}{4} + \\sin^2\\frac{7\\pi}{4}$',
      given: 'চারটি $\\sin^2$ পদের প্রতিটির হর $4$।',
      logic: 'এখানে সবগুলো কোণই $\\frac{\\pi}{4}$ ($45^\\circ$)-এর সংযুক্ত কোণ! সরাসরি $\\pi$ ও $2\\pi$-এর মাধ্যমে ভাঙলেই প্রতিটির মান $\\left(\\frac{1}{\\sqrt{2}}\\right)^2 = \\frac{1}{2}$ পাওয়া যাবে।',
      steps: [
        {
          note: 'ধাপ ১ — বড় তিনটি কোণকে $\\pi$ ও $2\\pi$-এর মাধ্যমে ভাঙি:',
          tex: '\\frac{3\\pi}{4} = \\pi - \\frac{\\pi}{4}, \\qquad \\frac{5\\pi}{4} = \\pi + \\frac{\\pi}{4}, \\qquad \\frac{7\\pi}{4} = 2\\pi - \\frac{\\pi}{4}',
        },
        {
          note: 'ধাপ ২ — প্রদত্ত রাশিতে বসাই:',
          tex: '= \\sin^2\\frac{\\pi}{4} + \\sin^2\\left(\\pi - \\frac{\\pi}{4}\\right) + \\sin^2\\left(\\pi + \\frac{\\pi}{4}\\right) + \\sin^2\\left(2\\pi - \\frac{\\pi}{4}\\right)',
        },
        {
          note: 'ধাপ ৩ — প্রতিটি পদে পূর্ণ $\\pi$-এর গুণিতক থাকায় $\\sin$ অপরিবর্তিত থাকে এবং বর্গ থাকায় সব $+$:',
          tex: '= \\sin^2\\frac{\\pi}{4} + \\sin^2\\frac{\\pi}{4} + \\left(-\\sin\\frac{\\pi}{4}\\right)^2 + \\left(-\\sin\\frac{\\pi}{4}\\right)^2 = 4\\sin^2\\frac{\\pi}{4}',
        },
        {
          note: 'ধাপ ৪ — $\\sin\\frac{\\pi}{4} = \\frac{1}{\\sqrt{2}}$ মান বসিয়ে পাই:',
          tex: '= 4 \\times \\left(\\frac{1}{\\sqrt{2}}\\right)^2 = 4 \\times \\frac{1}{2} = 2',
        },
      ],
      ans: '2',
    },
    {
      num: 23,
      q: 'মান নির্ণয় করো: $\\cos^2\\frac{\\pi}{24} + \\cos^2\\frac{19\\pi}{24} + \\cos^2\\frac{31\\pi}{24} + \\cos^2\\frac{37\\pi}{24}$',
      given: 'চারটি $\\cos^2$ পদের প্রতিটির হর $24$।',
      logic: 'বিশেষ ট্রিক: এখানে চারটি কোণ একটাই বেস কোণে পড়ে না, বরং **দুটি আলাদা বেস জোড়া** আছে! লক্ষ করো, $\\frac{\\pi}{2} = \\frac{12\\pi}{24}$ এবং $\\frac{3\\pi}{2} = \\frac{36\\pi}{24}$। তাই যাদের লবের অন্তর $12$ বা $36$, তারাই জোড়া!',
      steps: [
        {
          note: 'ধাপ ১ — ১ম ও ৪র্থ কোণের লবের অন্তর $37 - 1 = 36$, তাই $\\frac{37\\pi}{24}$-কে $\\frac{3\\pi}{2}$ দিয়ে ভাঙি:',
          tex: '\\frac{37\\pi}{24} = \\frac{36\\pi + \\pi}{24} = \\frac{36\\pi}{24} + \\frac{\\pi}{24} = \\frac{3\\pi}{2} + \\frac{\\pi}{24}',
        },
        {
          note: 'ধাপ ২ — ২য় ও ৩য় কোণের লবের অন্তর $31 - 19 = 12$, তাই $\\frac{31\\pi}{24}$-কে $\\frac{\\pi}{2}$ দিয়ে ভাঙি:',
          tex: '\\frac{31\\pi}{24} = \\frac{12\\pi + 19\\pi}{24} = \\frac{12\\pi}{24} + \\frac{19\\pi}{24} = \\frac{\\pi}{2} + \\frac{19\\pi}{24}',
        },
        {
          note: 'ধাপ ৩ — প্রদত্ত রাশিতে বসিয়ে দিই:',
          tex: '= \\cos^2\\frac{\\pi}{24} + \\cos^2\\frac{19\\pi}{24} + \\cos^2\\left(\\frac{\\pi}{2} + \\frac{19\\pi}{24}\\right) + \\cos^2\\left(\\frac{3\\pi}{2} + \\frac{\\pi}{24}\\right)',
        },
        {
          note: 'ধাপ ৪ — বিজোড় গুণিতকে $\\cos^2 \\to \\sin^2$ হয়ে যায়:',
          tex: '= \\cos^2\\frac{\\pi}{24} + \\cos^2\\frac{19\\pi}{24} + \\sin^2\\frac{19\\pi}{24} + \\sin^2\\frac{\\pi}{24}',
        },
        {
          note: 'ধাপ ৫ — সমকোণী জোড়া দুটি পাশাপাশি সাজিয়ে যোগ করি:',
          tex: '= \\left(\\cos^2\\frac{\\pi}{24} + \\sin^2\\frac{\\pi}{24}\\right) + \\left(\\cos^2\\frac{19\\pi}{24} + \\sin^2\\frac{19\\pi}{24}\\right) = 1 + 1 = 2',
        },
      ],
      ans: '2',
    },
    {
      num: 24,
      q: 'মান নির্ণয় করো: $\\sec^2\\frac{14\\pi}{17} - \\sec^2\\frac{39\\pi}{17} + \\cot^2\\frac{41\\pi}{34} - \\cot^2\\frac{23\\pi}{34}$',
      given: 'দুটি $\\sec^2$ পদ (হর $17$) এবং দুটি $\\cot^2$ পদ (হর $34$) যোগ-বিয়োগ আকারে আছে।',
      logic: 'আমাদের চেনা সূত্র হলো $\\sec^2\\alpha - \\tan^2\\alpha = 1$। তাই $\\sec^2$ দুটিকে পূর্ণ $\\pi$-তে ভেঙে অপরিবর্তিত রাখব, আর $\\cot^2$ দুটিকে $\\frac{\\pi}{2} = \\frac{17\\pi}{34}$ ও $\\frac{3\\pi}{2} = \\frac{51\\pi}{34}$-এ ভেঙে $\\tan^2$ বানাব!',
      steps: [
        {
          note: 'ধাপ ১ — প্রথম পদ $\\sec^2\\frac{14\\pi}{17}$ ($14 = 17 - 3$):',
          tex: '\\sec^2\\frac{14\\pi}{17} = \\sec^2\\left(\\frac{17\\pi - 3\\pi}{17}\\right) = \\sec^2\\left(\\pi - \\frac{3\\pi}{17}\\right) = \\left(-\\sec\\frac{3\\pi}{17}\\right)^2 = \\sec^2\\frac{3\\pi}{17}',
        },
        {
          note: 'ধাপ ২ — দ্বিতীয় পদ $\\sec^2\\frac{39\\pi}{17}$ ($39 = 34 + 5$, যেখানে $\\frac{34\\pi}{17} = 2\\pi$):',
          tex: '\\sec^2\\frac{39\\pi}{17} = \\sec^2\\left(\\frac{34\\pi + 5\\pi}{17}\\right) = \\sec^2\\left(2\\pi + \\frac{5\\pi}{17}\\right) = \\sec^2\\frac{5\\pi}{17}',
        },
        {
          note: 'ধাপ ৩ — তৃতীয় পদ $\\cot^2\\frac{41\\pi}{34}$ ($41 = 51 - 10$, যেখানে $\\frac{51\\pi}{34} = \\frac{3\\pi}{2}$ ও $\\frac{10\\pi}{34} = \\frac{5\\pi}{17}$):',
          tex: '\\cot^2\\frac{41\\pi}{34} = \\cot^2\\left(\\frac{51\\pi - 10\\pi}{34}\\right) = \\cot^2\\left(\\frac{3\\pi}{2} - \\frac{5\\pi}{17}\\right) = \\tan^2\\frac{5\\pi}{17}',
        },
        {
          note: 'ধাপ ৪ — চতুর্থ পদ $\\cot^2\\frac{23\\pi}{34}$ ($23 = 17 + 6$, যেখানে $\\frac{17\\pi}{34} = \\frac{\\pi}{2}$ ও $\\frac{6\\pi}{34} = \\frac{3\\pi}{17}$):',
          tex: '\\cot^2\\frac{23\\pi}{34} = \\cot^2\\left(\\frac{17\\pi + 6\\pi}{34}\\right) = \\cot^2\\left(\\frac{\\pi}{2} + \\frac{3\\pi}{17}\\right) = \\left(-\\tan\\frac{3\\pi}{17}\\right)^2 = \\tan^2\\frac{3\\pi}{17}',
        },
        {
          note: 'ধাপ ৫ — চারটি মান প্রদত্ত রাশিতে বসিয়ে দুটি $(\\sec^2\\alpha - \\tan^2\\alpha = 1)$ জোড়া তৈরি করি:',
          tex: '= \\sec^2\\frac{3\\pi}{17} - \\sec^2\\frac{5\\pi}{17} + \\tan^2\\frac{5\\pi}{17} - \\tan^2\\frac{3\\pi}{17}',
        },
        {
          note: 'জোড়া সাজিয়ে মান বসাই:',
          tex: '= \\left(\\sec^2\\frac{3\\pi}{17} - \\tan^2\\frac{3\\pi}{17}\\right) - \\left(\\sec^2\\frac{5\\pi}{17} - \\tan^2\\frac{5\\pi}{17}\\right) = 1 - 1 = 0',
        },
      ],
      ans: '0',
    },
    {
      num: 25,
      q: 'মান নির্ণয় করো: $\\sin^2\\frac{\\pi}{12} + \\sin^2\\frac{3\\pi}{12} + \\sin^2\\frac{5\\pi}{12} + \\sin^2\\frac{7\\pi}{12} + \\sin^2\\frac{9\\pi}{12} + \\sin^2\\frac{11\\pi}{12}$',
      given: '৬টি $\\sin^2$ পদ যোগ আকারে আছে, প্রতিটির হর $12$।',
      logic: 'এখানে $\\frac{\\pi}{2} = \\frac{6\\pi}{12}$ এবং $\\pi = \\frac{12\\pi}{12}$। মাঝের দুটি পদ ($\\frac{3\\pi}{12}$ ও $\\frac{9\\pi}{12}$) হলো $45^\\circ$-এর গুণিতক, আর বাকি ৪টি $\\frac{\\pi}{12}$-এর মাধ্যমে দুটি পূর্ণ জোড়া বানাবে।',
      steps: [
        {
          note: 'ধাপ ১ — প্রতিটি কোণ ভেঙে দেখাই:',
          tex: '\\frac{3\\pi}{12} = \\frac{\\pi}{4}, \\quad \\frac{5\\pi}{12} = \\frac{\\pi}{2} - \\frac{\\pi}{12}, \\quad \\frac{7\\pi}{12} = \\frac{\\pi}{2} + \\frac{\\pi}{12}, \\quad \\frac{9\\pi}{12} = \\frac{3\\pi}{4} = \\pi - \\frac{\\pi}{4}, \\quad \\frac{11\\pi}{12} = \\pi - \\frac{\\pi}{12}',
        },
        {
          note: 'ধাপ ২ — প্রদত্ত রাশিতে বসিয়ে দিই:',
          tex: '= \\sin^2\\frac{\\pi}{12} + \\sin^2\\frac{\\pi}{4} + \\sin^2\\left(\\frac{\\pi}{2}-\\frac{\\pi}{12}\\right) + \\sin^2\\left(\\frac{\\pi}{2}+\\frac{\\pi}{12}\\right) + \\sin^2\\left(\\pi-\\frac{\\pi}{4}\\right) + \\sin^2\\left(\\pi-\\frac{\\pi}{12}\\right)',
        },
        {
          note: 'ধাপ ৩ — সংযুক্ত কোণ রূপান্তর করি ($\\sin^2\\frac{\\pi}{4} = \\frac{1}{2}$):',
          tex: '= \\sin^2\\frac{\\pi}{12} + \\frac{1}{2} + \\cos^2\\frac{\\pi}{12} + \\cos^2\\frac{\\pi}{12} + \\frac{1}{2} + \\sin^2\\frac{\\pi}{12}',
        },
        {
          note: 'ধাপ ৪ — তিনটি জোড়া পাশাপাশি সাজিয়ে যোগ করি:',
          tex: '= \\left(\\sin^2\\frac{\\pi}{12} + \\cos^2\\frac{\\pi}{12}\\right) + \\left(\\frac{1}{2} + \\frac{1}{2}\\right) + \\left(\\cos^2\\frac{\\pi}{12} + \\sin^2\\frac{\\pi}{12}\\right) = 1 + 1 + 1 = 3',
        },
      ],
      ans: '3',
    },
    {
      num: 26,
      q: 'দেখাও যে, $\\sin^2 15^\\circ + \\sin^2 20^\\circ + \\sin^2 25^\\circ + \\dots + \\sin^2 75^\\circ = \\frac{13}{2}$',
      given: 'কোণগুলো $15^\\circ$ থেকে $75^\\circ$ পর্যন্ত $5^\\circ$ অন্তরে (সমান্তর ধারায়) আছে।',
      logic: 'আগে মোট পদসংখ্যা $N$ বের করব, তারপর ১৩টি পদই সম্পূর্ণ লিখে প্রথম ৬টি ও শেষ ৬টির মধ্যে ৯০°-এর ৬টি জোড়া ($=6$) এবং মাঝের একা $\\sin^2 45^\\circ = \\frac{1}{2}$ দেখাব।',
      steps: [
        {
          note: 'ধাপ ১ — প্রথম পদ $a = 15^\\circ$, শেষ পদ $l = 75^\\circ$, সাধারণ অন্তর $d = 5^\\circ$। মোট পদসংখ্যা:',
          tex: 'N = \\frac{75 - 15}{5} + 1 = \\frac{60}{5} + 1 = 12 + 1 = 13\\text{টি পদ}',
        },
        {
          note: 'ধাপ ২ — সব ১৩টি পদ পরিষ্কারভাবে লিখি:',
          tex: '\\begin{aligned}\\text{বামপক্ষ} &= (\\sin^2 15^\\circ + \\sin^2 20^\\circ + \\sin^2 25^\\circ + \\sin^2 30^\\circ + \\sin^2 35^\\circ + \\sin^2 40^\\circ) \\\\ &\\quad + \\sin^2 45^\\circ + (\\sin^2 50^\\circ + \\sin^2 55^\\circ + \\sin^2 60^\\circ + \\sin^2 65^\\circ + \\sin^2 70^\\circ + \\sin^2 75^\\circ)\\end{aligned}',
        },
        {
          note: 'ধাপ ৩ — শেষ ৬টির প্রতিটিকে $(90^\\circ - \\theta)$ লিখি (কারণ $\\sin^2(90^\\circ - \\theta) = \\cos^2\\theta$):',
          tex: '\\begin{aligned}\\sin^2 50^\\circ = \\cos^2 40^\\circ,\\quad \\sin^2 55^\\circ = \\cos^2 35^\\circ,\\quad \\sin^2 60^\\circ = \\cos^2 30^\\circ \\\\ \\sin^2 65^\\circ = \\cos^2 25^\\circ,\\quad \\sin^2 70^\\circ = \\cos^2 20^\\circ,\\quad \\sin^2 75^\\circ = \\cos^2 15^\\circ\\end{aligned}',
        },
        {
          note: 'ধাপ ৪ — ৬টি জোড়া একসাথে সাজিয়ে মান বসাই:',
          tex: '\\begin{aligned}\\text{বামপক্ষ} &= (\\sin^2 15^\\circ+\\cos^2 15^\\circ) + (\\sin^2 20^\\circ+\\cos^2 20^\\circ) + (\\sin^2 25^\\circ+\\cos^2 25^\\circ) \\\\ &\\quad + (\\sin^2 30^\\circ+\\cos^2 30^\\circ) + (\\sin^2 35^\\circ+\\cos^2 35^\\circ) + (\\sin^2 40^\\circ+\\cos^2 40^\\circ) + \\sin^2 45^\\circ\\end{aligned}',
        },
        {
          note: 'ধাপ ৫ — প্রতিটি জোড়া $= 1$ এবং $\\sin^2 45^\\circ = \\left(\\frac{1}{\\sqrt{2}}\\right)^2 = \\frac{1}{2}$:',
          tex: '= (1 + 1 + 1 + 1 + 1 + 1) + \\frac{1}{2} = 6 + \\frac{1}{2} = \\frac{12 + 1}{2} = \\frac{13}{2} = \\text{ডানপক্ষ}',
        },
      ],
      ans: '\\frac{13}{2} \\;(\\text{দেখানো হলো})',
    },
    {
      num: 27,
      q: 'দেখাও যে, $\\cos^2 3^\\circ + \\cos^2 9^\\circ + \\cos^2 15^\\circ + \\dots + \\cos^2 177^\\circ = 15$',
      given: 'কোণগুলো $3^\\circ$ থেকে $177^\\circ$ পর্যন্ত সাধারণ অন্তর $d = 9^\\circ - 3^\\circ = 6^\\circ$ হারে বাড়ছে।',
      logic: 'আগে মোট পদসংখ্যা $N = 30$ বের করব। তারপর ৩০টি পদকে প্রথম ১৫টি ($3^\\circ \\dots 87^\\circ$) এবং শেষ ১৫টি ($93^\\circ \\dots 177^\\circ$) ভাগে ভাগ করব। শেষ ১৫টির প্রতিটি কোণ প্রথম ১৫টির চেয়ে ঠিক $90^\\circ$ বড়—তাই সরাসরি ১৫টি $(\\cos^2\\alpha + \\sin^2\\alpha) = 15$!',
      steps: [
        {
          note: 'ধাপ ১ — মোট পদসংখ্যা নির্ণয় করি ($a = 3^\\circ, l = 177^\\circ, d = 6^\\circ$):',
          tex: 'N = \\frac{177 - 3}{6} + 1 = \\frac{174}{6} + 1 = 29 + 1 = 30\\text{টি পদ}',
        },
        {
          note: 'ধাপ ২ — লক্ষ করো, $3 + 6k = 90 \\implies 6k = 87$ (পূর্ণসংখ্যা নয়), অর্থাৎ $90^\\circ$ এই ধারায় নেই! ৩০টি পদকে সমান দুই ভাগে লিখি:',
          tex: '\\text{প্রথম ১৫টি: } 3^\\circ, 9^\\circ, 15^\\circ, \\dots, 87^\\circ \\qquad | \\qquad \\text{শেষ ১৫টি: } 93^\\circ, 99^\\circ, 105^\\circ, \\dots, 177^\\circ',
        },
        {
          note: 'ধাপ ৩ — শেষ ১৫টি কোণের প্রতিটিকে $(90^\\circ + \\alpha)$ আকারে ভাঙি ($\\cos^2(90^\\circ + \\alpha) = (-\\sin\\alpha)^2 = \\sin^2\\alpha$):',
          tex: '\\cos^2 93^\\circ = \\cos^2(90^\\circ + 3^\\circ) = \\sin^2 3^\\circ, \\quad \\cos^2 99^\\circ = \\sin^2 9^\\circ, \\;\\dots,\\; \\cos^2 177^\\circ = \\cos^2(90^\\circ + 87^\\circ) = \\sin^2 87^\\circ',
        },
        {
          note: 'ধাপ ৪ — এবার প্রথম ১৫টির সাথে শেষ ১৫টির এক-এক জোড়া বাঁধি:',
          tex: '\\text{বামপক্ষ} = (\\cos^2 3^\\circ + \\sin^2 3^\\circ) + (\\cos^2 9^\\circ + \\sin^2 9^\\circ) + \\dots + (\\cos^2 87^\\circ + \\sin^2 87^\\circ)',
        },
        {
          note: 'ধাপ ৫ — মোট ১৫টি জোড়া এবং প্রতিটির মান $1$:',
          tex: '= \\underbrace{1 + 1 + \\dots + 1}_{\\text{১৫ বার}} = 15 \\times 1 = 15 = \\text{ডানপক্ষ}',
        },
      ],
      ans: '15 \\;(\\text{দেখানো হলো})',
    },
    {
      num: 28,
      q: 'দেখাও যে, $\\cos^2 10^\\circ + \\cos^2 20^\\circ + \\cos^2 30^\\circ + \\dots + \\cos^2 80^\\circ = 4$',
      given: 'কোণগুলো $10^\\circ$ থেকে $80^\\circ$ পর্যন্ত $10^\\circ$ অন্তরে আছে (মোট ৮টি পদ)।',
      logic: '৮টি পদই সম্পূর্ণ লিখে শেষ ৪টিকে $(90^\\circ - \\theta)$ বানালেই ৪টি পূর্ণ জোড়া $= 4$ পাওয়া যাবে (এখানে কোনো একা পদ নেই)।',
      steps: [
        {
          note: 'ধাপ ১ — ধারাটির সব ৮টি পদ স্পষ্ট করে লিখি:',
          tex: '\\text{বামপক্ষ} = \\cos^2 10^\\circ + \\cos^2 20^\\circ + \\cos^2 30^\\circ + \\cos^2 40^\\circ + \\cos^2 50^\\circ + \\cos^2 60^\\circ + \\cos^2 70^\\circ + \\cos^2 80^\\circ',
        },
        {
          note: 'ধাপ ২ — শেষ ৪টিকে $(90^\\circ - \\theta)$ আকারে ভাঙি ($\\cos^2(90^\\circ - \\theta) = \\sin^2\\theta$):',
          tex: '\\cos^2 50^\\circ = \\sin^2 40^\\circ, \\quad \\cos^2 60^\\circ = \\sin^2 30^\\circ, \\quad \\cos^2 70^\\circ = \\sin^2 20^\\circ, \\quad \\cos^2 80^\\circ = \\sin^2 10^\\circ',
        },
        {
          note: 'ধাপ ৩ — ৪টি ৯০°-জোড়া সাজিয়ে যোগ করি:',
          tex: '= (\\cos^2 10^\\circ+\\sin^2 10^\\circ) + (\\cos^2 20^\\circ+\\sin^2 20^\\circ) + (\\cos^2 30^\\circ+\\sin^2 30^\\circ) + (\\cos^2 40^\\circ+\\sin^2 40^\\circ)',
        },
        {
          note: 'প্রতিটি জোড়া $= 1$:',
          tex: '= 1 + 1 + 1 + 1 = 4 = \\text{ডানপক্ষ}',
        },
      ],
      ans: '4 \\;(\\text{দেখানো হলো})',
    },
  ],
};

export const PATTERN_4 = {
  id: 'pattern-4',
  title: 'প্যাটার্ন ৪: একটি অনুপাত + চতুর্ভাগ শর্ত (সমস্যা ২৯–৩৪)',
  signal: 'একটি অনুপাত এবং চতুর্ভাগ নির্ধারণের শর্ত দিয়ে একটি বড় ভগ্নাংশের মান জানতে চায়।',
  formulas: [
    {
      tex: '(3, 4, 5), \\quad (5, 12, 13), \\quad (8, 15, 17), \\quad (7, 24, 25)',
      note: 'ধাপ ১: চতুর্ভাগ লক → ধাপ ২: পিথাগোরাস দিয়ে ৩য় বাহু ও চিহ্নসহ মান → ধাপ ৩: রাশির (−θ) ঝেড়ে লব ও হর আলাদাভাবে সরল করো',
    },
  ],
  problems: [
    {
      num: 29,
      q: 'যদি $\\tan\\theta = \\frac{5}{12}$ এবং $\\sin\\theta$ ঋণাত্মক হয়, তবে $\\frac{\\sin\\theta + \\cos(-\\theta)}{\\sec(-\\theta) + \\tan\\theta}$-এর মান নির্ণয় করো।',
      given: 'দেওয়া আছে, $\\tan\\theta = +\\frac{5}{12}$ এবং $\\sin\\theta < 0$ (ঋণাত্মক)।',
      logic: 'প্রথমে দুটি শর্তের কমন চতুর্ভাগ লক করব, তারপর পিথাগোরাসের উপপাদ্যে অতিভুজ বের করে প্রতিটি অনুপাতের সঠিক চিহ্ন বসাব, শেষে লব ও হর আলাদাভাবে ল.সা.গু করব।',
      steps: [
        {
          note: 'ধাপ ১ (চতুর্ভাগ লক) — $\\tan\\theta > 0$ হয় ১ম ও ৩য় ঘরে; আর $\\sin\\theta < 0$ হয় ৩য় ও ৪র্থ ঘরে। দুটি শর্ত একসাথে সত্য শুধু **৩য় চতুর্ভাগে**! তাই ৩য় ঘরে শুধু $\\tan, \\cot$ ধনাত্মক এবং বাকি চারজন ($\\sin, \\cos, \\sec, \\csc$) ঋণাত্মক।',
          tex: '\\theta \\in \\text{৩য় চতুর্ভাগ} \\implies \\sin\\theta < 0,\\; \\cos\\theta < 0,\\; \\sec\\theta < 0',
        },
        {
          note: 'ধাপ ২ (পিথাগোরাসের উপপাদ্য) — $\\tan\\theta = \\frac{\\text{লম্ব}}{\\text{ভূমি}} = \\frac{5}{12}$, তাই লম্ব $= 5$ ও ভূমি $= 12$:',
          tex: '\\text{অতিভুজ} = \\sqrt{\\text{লম্ব}^2 + \\text{ভূমি}^2} = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13',
        },
        {
          note: 'ধাপ ৩ — ৩য় চতুর্ভাগের চিহ্নসহ প্রয়োজনীয় অনুপাতগুলো লিখি:',
          tex: '\\sin\\theta = -\\frac{5}{13}, \\qquad \\cos\\theta = -\\frac{12}{13}, \\qquad \\sec\\theta = \\frac{1}{\\cos\\theta} = -\\frac{13}{12}, \\qquad \\tan\\theta = +\\frac{5}{12}',
        },
        {
          note: 'ধাপ ৪ (মাইনাস সরানো) — যেহেতু $\\cos(-\\theta) = +\\cos\\theta$ এবং $\\sec(-\\theta) = +\\sec\\theta$, তাই প্রদত্ত রাশিটি দাঁড়ায়:',
          tex: '\\frac{\\sin\\theta + \\cos(-\\theta)}{\\sec(-\\theta) + \\tan\\theta} = \\frac{\\sin\\theta + \\cos\\theta}{\\sec\\theta + \\tan\\theta}',
        },
        {
          note: 'ধাপ ৫ — লব এবং হর আলাদাভাবে মান বসিয়ে ল.সা.গু করি:',
          tex: '\\text{লব} = -\\frac{5}{13} + \\left(-\\frac{12}{13}\\right) = \\frac{-5 - 12}{13} = -\\frac{17}{13}, \\qquad \\text{হর} = -\\frac{13}{12} + \\frac{5}{12} = \\frac{-13 + 5}{12} = -\\frac{8}{12}',
        },
        {
          note: 'ধাপ ৬ — লবকে হর দিয়ে ভাগ করি (ভাগকে গুণ করে ভগ্নাংশ উল্টে দিই এবং $4$ দিয়ে কাটাকাটি করি):',
          tex: '\\text{মান} = \\frac{-\\frac{17}{13}}{-\\frac{8}{12}} = \\left(-\\frac{17}{13}\\right) \\times \\left(-\\frac{12}{8}\\right) = \\frac{17 \\times 3}{13 \\times 2} = \\frac{51}{26}',
        },
      ],
      ans: '\\frac{51}{26}',
    },
    {
      num: 30,
      q: 'যদি $\\tan\\theta = \\frac{5}{12}$ এবং $\\cos\\theta$ ধনাত্মক হয়, তবে $\\frac{\\sin\\theta + \\cos(-\\theta)}{\\sec(-\\theta) + \\tan\\theta}$-এর মান নির্ণয় করো।',
      given: 'দেওয়া আছে, $\\tan\\theta = +\\frac{5}{12}$ এবং $\\cos\\theta > 0$ (ধনাত্মক)।',
      logic: 'লক্ষ করো, সমস্যা ২৯-এর সাথে এর পার্থক্য মাত্র এক শব্দে! এখানে $\\cos\\theta > 0$ হওয়ায় ঘর বদলে **১ম চতুর্ভাগ** হয়ে যাবে এবং সব অনুপাত ধনাত্মক হবে।',
      steps: [
        {
          note: 'ধাপ ১ (চতুর্ভাগ লক) — $\\tan\\theta > 0$ হয় ১ম ও ৩য় ঘরে; আর $\\cos\\theta > 0$ হয় ১ম ও ৪র্থ ঘরে। কমন ঘর = **১ম চতুর্ভাগ** (এখানে সব অনুপাত ধনাত্মক)।',
          tex: '\\theta \\in \\text{১ম চতুর্ভাগ} \\implies \\text{সব ৬টি অনুপাতই ধনাত্মক } (+)',
        },
        {
          note: 'ধাপ ২ (পিথাগোরাস) — লম্ব $= 5$, ভূমি $= 12 \\implies \\text{অতিভুজ} = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13$। তাই:',
          tex: '\\sin\\theta = +\\frac{5}{13}, \\qquad \\cos\\theta = +\\frac{12}{13}, \\qquad \\sec\\theta = +\\frac{13}{12}, \\qquad \\tan\\theta = +\\frac{5}{12}',
        },
        {
          note: 'ধাপ ৩ — প্রদত্ত রাশি থেকে $(-\\theta)$ সরালে পাই $\\frac{\\sin\\theta + \\cos\\theta}{\\sec\\theta + \\tan\\theta}$। এবার লব ও হর আলাদাভাবে বের করি:',
          tex: '\\text{লব} = \\frac{5}{13} + \\frac{12}{13} = \\frac{5 + 12}{13} = \\frac{17}{13}, \\qquad \\text{হর} = \\frac{13}{12} + \\frac{5}{12} = \\frac{13 + 5}{12} = \\frac{18}{12} = \\frac{3}{2}',
        },
        {
          note: 'ধাপ ৪ — লবকে হর দিয়ে ভাগ করি:',
          tex: '\\text{মান} = \\frac{\\frac{17}{13}}{\\frac{3}{2}} = \\frac{17}{13} \\times \\frac{2}{3} = \\frac{34}{39}',
        },
      ],
      ans: '\\frac{34}{39}',
    },
    {
      num: 31,
      q: 'যদি $\\sin\\theta = \\frac{5}{13}$ এবং $\\frac{\\pi}{2} < \\theta < \\pi$ হয়, তবে $\\frac{\\tan\\theta + \\sec(-\\theta)}{\\cot\\theta + \\csc(-\\theta)}$-এর মান নির্ণয় করো।',
      given: 'দেওয়া আছে, $\\sin\\theta = \\frac{5}{13}$ এবং $\\frac{\\pi}{2} < \\theta < \\pi$ (অর্থাৎ $90^\\circ < \\theta < 180^\\circ$)।',
      logic: '$\\theta$ সরাসরি **২য় চতুর্ভাগে** (শুধু $\\sin$ ও $\\csc$ ধনাত্মক)। এখানে বড় ফাঁদ হলো $\\csc(-\\theta) = -\\csc\\theta$—এটা খুব সাবধানে লিখতে হবে!',
      steps: [
        {
          note: 'ধাপ ১ (চতুর্ভাগ লক ও ভূমি নির্ণয়) — $\\sin\\theta = \\frac{\\text{লম্ব}}{\\text{অতিভুজ}} = \\frac{5}{13}$, তাই লম্ব $= 5$, অতিভুজ $= 13$:',
          tex: '\\text{ভূমি} = \\sqrt{\\text{অতিভুজ}^2 - \\text{লম্ব}^2} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12',
        },
        {
          note: 'ধাপ ২ — ২য় চতুর্ভাগে শুধু $\\sin$ ও $\\csc$ ধনাত্মক; $\\tan, \\cot, \\cos, \\sec$ সবাই ঋণাত্মক:',
          tex: '\\tan\\theta = -\\frac{5}{12}, \\qquad \\sec\\theta = -\\frac{13}{12}, \\qquad \\cot\\theta = -\\frac{12}{5}, \\qquad \\csc\\theta = +\\frac{13}{5}',
        },
        {
          note: 'ধাপ ৩ — প্রদত্ত রাশির ঋণাত্মক কোণ সরাই ($\\sec(-\\theta) = +\\sec\\theta$, কিন্তু $\\csc(-\\theta) = -\\csc\\theta$):',
          tex: '\\frac{\\tan\\theta + \\sec(-\\theta)}{\\cot\\theta + \\csc(-\\theta)} = \\frac{\\tan\\theta + \\sec\\theta}{\\cot\\theta - \\csc\\theta}',
        },
        {
          note: 'ধাপ ৪ — লব ও হরের মান আলাদাভাবে ল.সা.গু করে বের করি:',
          tex: '\\text{লব} = -\\frac{5}{12} + \\left(-\\frac{13}{12}\\right) = \\frac{-5 - 13}{12} = -\\frac{18}{12} = -\\frac{3}{2}',
        },
        {
          note: 'হরের হিসাব:',
          tex: '\\text{হর} = -\\frac{12}{5} - \\left(+\\frac{13}{5}\\right) = \\frac{-12 - 13}{5} = -\\frac{25}{5} = -5',
        },
        {
          note: 'ধাপ ৫ — লবকে হর দিয়ে ভাগ করি:',
          tex: '\\text{মান} = \\frac{-\\frac{3}{2}}{-5} = \\left(-\\frac{3}{2}\\right) \\times \\left(-\\frac{1}{5}\\right) = \\frac{3}{10}',
        },
      ],
      ans: '\\frac{3}{10}',
    },
    {
      num: 32,
      q: '$\\tan\\theta = \\frac{5}{12}$ এবং $\\pi < \\theta < \\frac{3\\pi}{2}$ হলে $\\sin(-\\theta) + \\cos\\theta$-এর মান নির্ণয় করো।',
      given: 'দেওয়া আছে, $\\tan\\theta = \\frac{5}{12}$ এবং $180^\\circ < \\theta < 270^\\circ$।',
      logic: '$\\theta$ হলো **৩য় চতুর্ভাগে**, তাই $\\sin\\theta$ ও $\\cos\\theta$ উভয়েই ঋণাত্মক হবে। আর $\\sin(-\\theta) = -\\sin\\theta$ হওয়ায় সামনে একটি অতিরিক্ত মাইনাস আসবে।',
      steps: [
        {
          note: 'ধাপ ১ — লম্ব $= 5$, ভূমি $= 12 \\implies \\text{অতিভুজ} = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13$। ৩য় চতুর্ভাগে $\\sin$ ও $\\cos$ উভয়েই ঋণাত্মক:',
          tex: '\\sin\\theta = -\\frac{5}{13}, \\qquad \\cos\\theta = -\\frac{12}{13}',
        },
        {
          note: 'ধাপ ২ — প্রদত্ত রাশিতে $\\sin(-\\theta) = -\\sin\\theta$ বসাই:',
          tex: '\\sin(-\\theta) + \\cos\\theta = -\\sin\\theta + \\cos\\theta',
        },
        {
          note: 'ধাপ ৩ — মান বসিয়ে চিহ্ন ও ল.সা.গু হিসাব করি:',
          tex: '= -\\left(-\\frac{5}{13}\\right) + \\left(-\\frac{12}{13}\\right) = +\\frac{5}{13} - \\frac{12}{13} = \\frac{5 - 12}{13} = -\\frac{7}{13}',
        },
      ],
      ans: '-\\frac{7}{13}',
    },
    {
      num: 33,
      q: '$\\sin\\theta = \\frac{3}{5}$ এবং $\\frac{\\pi}{2} < \\theta < \\pi$ হলে $\\frac{\\cot\\theta + \\cos(-\\theta)}{\\csc(-\\theta) + \\tan\\theta}$-এর মান নির্ণয় করো।',
      given: 'দেওয়া আছে, $\\sin\\theta = \\frac{3}{5}$ এবং $\\theta$ হলো **২য় চতুর্ভাগে** ($90^\\circ < \\theta < 180^\\circ$)।',
      logic: 'আগে পিথাগোরাস দিয়ে ভূমি বের করব, ২য় চতুর্ভাগের চিহ্নসহ ৪টি অনুপাত লিখব, তারপর $(-\\theta)$ ঝেড়ে লব ও হর আলাদাভাবে ল.সা.গু করে ভাগ করব।',
      steps: [
        {
          note: 'ধাপ ১ — লম্ব $= 3$, অতিভুজ $= 5 \\implies$ পিথাগোরাস থেকে ভূমি:',
          tex: '\\text{ভূমি} = \\sqrt{5^2 - 3^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4',
        },
        {
          note: 'ধাপ ২ — ২য় চতুর্ভাগে শুধু $\\sin, \\csc$ ধনাত্মক এবং বাকি চারটি ঋণাত্মক:',
          tex: '\\cos\\theta = -\\frac{4}{5}, \\qquad \\tan\\theta = -\\frac{3}{4}, \\qquad \\cot\\theta = -\\frac{4}{3}, \\qquad \\csc\\theta = +\\frac{5}{3}',
        },
        {
          note: 'ধাপ ৩ — প্রদত্ত রাশি থেকে $(-\\theta)$ সরাই ($\\cos(-\\theta) = \\cos\\theta$ এবং $\\csc(-\\theta) = -\\csc\\theta$):',
          tex: '\\frac{\\cot\\theta + \\cos(-\\theta)}{\\csc(-\\theta) + \\tan\\theta} = \\frac{\\cot\\theta + \\cos\\theta}{-\\csc\\theta + \\tan\\theta}',
        },
        {
          note: 'ধাপ ৪ — লবের ল.সা.গু করি ($3$ ও $5$-এর ল.সা.গু $15$):',
          tex: '\\text{লব} = -\\frac{4}{3} + \\left(-\\frac{4}{5}\\right) = -\\frac{4}{3} - \\frac{4}{5} = \\frac{-20 - 12}{15} = -\\frac{32}{15}',
        },
        {
          note: 'ধাপ ৫ — হরের ল.সা.গু করি ($3$ ও $4$-এর ল.সা.গু $12$):',
          tex: '\\text{হর} = -\\left(+\\frac{5}{3}\\right) + \\left(-\\frac{3}{4}\\right) = -\\frac{5}{3} - \\frac{3}{4} = \\frac{-20 - 9}{12} = -\\frac{29}{12}',
        },
        {
          note: 'ধাপ ৬ — লবকে হর দিয়ে ভাগ করি ($3$ দিয়ে $12$ ও $15$-কে কাটাকাটি করে পাই $4$ ও $5$):',
          tex: '\\text{মান} = \\frac{-\\frac{32}{15}}{-\\frac{29}{12}} = \\frac{32}{15} \\times \\frac{12}{29} = \\frac{32 \\times 4}{5 \\times 29} = \\frac{128}{145}',
        },
      ],
      ans: '\\frac{128}{145}',
    },
    {
      num: 34,
      q: '$\\tan\\theta = \\frac{24}{7}$ হলে $\\frac{3\\sin(-\\theta) - \\cos\\theta + \\frac{1}{2\\sec(-\\theta)}}{4\\csc\\theta + \\cot(-\\theta)}$-এর মান নির্ণয় করো।',
      given: 'দেওয়া আছে $\\tan\\theta = +\\frac{24}{7}$, কিন্তু কোনো নির্দিষ্ট চতুর্ভাগ বলা নেই!',
      logic: 'চতুর্ভাগ বলা না থাকায় $\\tan\\theta > 0$ এর দুটি ঘর (**১ম চতুর্ভাগ ও ৩য় চতুর্ভাগ**) নিয়েই দুটি আলাদা উত্তর দেখাতে হবে। আগে রাশিটিকে যতদূর সম্ভব সরল করে নিলে হিসাব অনেক ছোট হয়ে যাবে।',
      steps: [
        {
          note: 'ধাপ ১ (রাশি সরলীকরণ) — $\\sin(-\\theta) = -\\sin\\theta$, $\\cot(-\\theta) = -\\cot\\theta$ এবং $\\frac{1}{2\\sec(-\\theta)} = \\frac{1}{2\\sec\\theta} = \\frac{1}{2}\\cos\\theta$:',
          tex: '\\text{প্রদত্ত রাশি} = \\frac{-3\\sin\\theta - \\cos\\theta + \\frac{1}{2}\\cos\\theta}{4\\csc\\theta - \\cot\\theta} = \\frac{-3\\sin\\theta - \\frac{1}{2}\\cos\\theta}{4\\csc\\theta - \\cot\\theta}',
        },
        {
          note: 'ধাপ ২ (পিথাগোরাস) — লম্ব $= 24$, ভূমি $= 7 \\implies$ অতিভুজ:',
          tex: '\\text{অতিভুজ} = \\sqrt{24^2 + 7^2} = \\sqrt{576 + 49} = \\sqrt{625} = 25',
        },
        {
          note: 'ধাপ ৩ (কেস ১ — $\\theta$ ১ম চতুর্ভাগে, সব অনুপাত ধনাত্মক) — $\\sin\\theta = \\frac{24}{25}, \\cos\\theta = \\frac{7}{25}, \\csc\\theta = \\frac{25}{24}, \\cot\\theta = \\frac{7}{24}$:',
          tex: '\\text{লব} = -3\\left(\\frac{24}{25}\\right) - \\frac{1}{2}\\left(\\frac{7}{25}\\right) = -\\frac{72}{25} - \\frac{7}{50} = \\frac{-144 - 7}{50} = -\\frac{151}{50}',
        },
        {
          note: 'কেস ১-এর হর ও চূড়ান্ত ভাগফল:',
          tex: '\\text{হর} = 4\\left(\\frac{25}{24}\\right) - \\frac{7}{24} = \\frac{100 - 7}{24} = \\frac{93}{24} = \\frac{31}{8} \\implies \\text{মান} = -\\frac{151}{50} \\times \\frac{8}{31} = -\\frac{604}{775}',
        },
        {
          note: 'ধাপ ৪ (কেস ২ — $\\theta$ ৩য় চতুর্ভাগে, শুধু $\\tan, \\cot$ ধনাত্মক) — $\\sin\\theta = -\\frac{24}{25}, \\cos\\theta = -\\frac{7}{25}, \\csc\\theta = -\\frac{25}{24}, \\cot\\theta = +\\frac{7}{24}$:',
          tex: '\\text{লব} = -3\\left(-\\frac{24}{25}\\right) - \\frac{1}{2}\\left(-\\frac{7}{25}\\right) = +\\frac{72}{25} + \\frac{7}{50} = \\frac{144 + 7}{50} = +\\frac{151}{50}',
        },
        {
          note: 'কেস ২-এর হর ও চূড়ান্ত ভাগফল:',
          tex: '\\text{হর} = 4\\left(-\\frac{25}{24}\\right) - \\frac{7}{24} = \\frac{-100 - 7}{24} = -\\frac{107}{24} \\implies \\text{মান} = \\frac{151}{50} \\times \\left(-\\frac{24}{107}\\right) = -\\frac{1812}{2675}',
        },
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
      given: 'দেওয়া আছে, $x = r\\sin(\\theta + 45^\\circ)$ এবং $y = r\\sin(\\theta - 45^\\circ)$।',
      logic: 'লক্ষ করো, দুটি কোণের বিয়োগফল $= (\\theta + 45^\\circ) - (\\theta - 45^\\circ) = 90^\\circ$! তাই দ্বিতীয় কোণটিকে প্রথম কোণের মাধ্যমে লিখে $y$-কে $\\cos(\\theta+45^\\circ)$ বানিয়ে ফেলব, তারপর বর্গ করে যোগ করব।',
      steps: [
        {
          note: 'ধাপ ১ — $(\\theta - 45^\\circ)$-কে $(\\theta + 45^\\circ)$ ও $90^\\circ$-এর মাধ্যমে প্রকাশ করি (চেক করো: $\\theta + 45^\\circ - 90^\\circ = \\theta - 45^\\circ$):',
          tex: '\\theta - 45^\\circ = (\\theta + 45^\\circ) - 90^\\circ = -\\left\\{90^\\circ - (\\theta + 45^\\circ)\\right\\}',
        },
        {
          note: 'ধাপ ২ — $y$-এর সমীকরণে বসিয়ে প্রথমে $\\sin(-\\alpha) = -\\sin\\alpha$ এবং তারপর $\\sin(90^\\circ - \\alpha) = \\cos\\alpha$ প্রয়োগ করি:',
          tex: 'y = r\\sin\\left[-\\left\\{90^\\circ - (\\theta + 45^\\circ)\\right\\}\\right] = -r\\sin\\left\\{90^\\circ - (\\theta + 45^\\circ)\\right\\} = -r\\cos(\\theta + 45^\\circ)',
        },
        {
          note: 'ধাপ ৩ — এবার বামপক্ষে $x$ এবং $y$-এর মান বসিয়ে বর্গ করি:',
          tex: 'x^2 + y^2 = \\left\\{r\\sin(\\theta + 45^\\circ)\\right\\}^2 + \\left\\{-r\\cos(\\theta + 45^\\circ)\\right\\}^2 = r^2\\sin^2(\\theta + 45^\\circ) + r^2\\cos^2(\\theta + 45^\\circ)',
        },
        {
          note: 'ধাপ ৪ — $r^2$ কমন নিয়ে $\\sin^2\\alpha + \\cos^2\\alpha = 1$ বসাই:',
          tex: '= r^2\\left\\{\\sin^2(\\theta + 45^\\circ) + \\cos^2(\\theta + 45^\\circ)\\right\\} = r^2 \\times 1 = r^2 = \\text{ডানপক্ষ}',
        },
      ],
      ans: 'x^2 + y^2 = r^2 \\;(\\text{প্রমাণিত})',
    },
    {
      num: 36,
      q: 'যোগফল নির্ণয় করো: $\\sin\\theta + \\sin(\\pi+\\theta) + \\sin(2\\pi+\\theta) + \\dots$ $(n+1)$ পদ পর্যন্ত।',
      given: 'ধারাটির প্রথম পদ $\\sin\\theta$, প্রতি পদে কোণ $\\pi$ করে বাড়ছে এবং মোট পদসংখ্যা $(n + 1)$।',
      logic: 'প্রতিটি পদের চিহ্ন নির্ণয় করে দেখব ধারাটি $+\\sin\\theta - \\sin\\theta + \\sin\\theta - \\dots$ আকার নেয়। তাই মোট পদসংখ্যা $(n+1)$ জোড় না বিজোড়, তার ওপর দুটি আলাদা উত্তর আসবে।',
      steps: [
        {
          note: 'ধাপ ১ — ধারাটির প্রথম চারটি পদ সংযুক্ত কোণের নিয়মে ভেঙে দেখি:',
          tex: '\\sin\\theta = +\\sin\\theta, \\quad \\sin(\\pi+\\theta) = -\\sin\\theta, \\quad \\sin(2\\pi+\\theta) = +\\sin\\theta, \\quad \\sin(3\\pi+\\theta) = -\\sin\\theta',
        },
        {
          note: 'ধাপ ২ — অর্থাৎ পুরো ধারাটি দাঁড়ায়:',
          tex: 'S = \\sin\\theta - \\sin\\theta + \\sin\\theta - \\sin\\theta + \\dots \\quad [(n+1)\\text{ পদ পর্যন্ত}]',
        },
        {
          note: 'ধাপ ৩ (কেস ১ — যখন $n$ বিজোড় সংখ্যা) — তখন মোট পদসংখ্যা $(n + 1)$ হবে একটি **জোড় সংখ্যা**। ফলে সব পদ জোড়ায় জোড়ায় কেটে যায়:',
          tex: 'S = (\\sin\\theta - \\sin\\theta) + (\\sin\\theta - \\sin\\theta) + \\dots + (\\sin\\theta - \\sin\\theta) = 0 + 0 + \\dots + 0 = 0',
        },
        {
          note: 'ধাপ ৪ (কেস ২ — যখন $n$ জোড় সংখ্যা) — তখন মোট পদসংখ্যা $(n + 1)$ হবে একটি **বিজোড় সংখ্যা**। ফলে প্রথম $n$-টি পদ কেটে $0$ হয় এবং শেষ $(n+1)$-তম পদ $+\\sin\\theta$ বেঁচে থাকে:',
          tex: 'S = \\underbrace{(\\sin\\theta - \\sin\\theta) + \\dots + (\\sin\\theta - \\sin\\theta)}_{n\\text{টি পদ } = \\; 0} + \\sin\\theta = \\sin\\theta',
        },
      ],
      ans: '0 \\;(\\text{যখন } n \\text{ বিজোড়}), \\quad \\sin\\theta \\;(\\text{যখন } n \\text{ জোড়})',
    },
    {
      num: 37,
      q: 'যোগফল নির্ণয় করো: $\\tan\\theta + \\tan(\\pi+\\theta) + \\tan(2\\pi+\\theta) + \\dots + \\tan(n\\pi+\\theta)$',
      given: 'ধারাটি $0\\pi + \\theta$ থেকে শুরু হয়ে $n\\pi + \\theta$ পর্যন্ত চলেছে।',
      logic: 'প্রতিটি পূর্ণ $\\pi$ যোগ করলে $\\tan$-এর মান কখনোই ঋণাত্মক হয় না (১ম বা ৩য় ঘরে থাকে)। আর সাবধানে পদসংখ্যা গুনতে হবে: $0$ থেকে $n$ পর্যন্ত মোট পদ $(n+1)$টি!',
      steps: [
        {
          note: 'ধাপ ১ — ধারাটির প্রতিটি পদ ভেঙে দেখি ($\\pi+\\theta$ ৩য় ঘরে $+$, $2\\pi+\\theta$ ১ম ঘরে $+$, $\\dots$):',
          tex: '\\tan(\\pi+\\theta) = \\tan\\theta, \\quad \\tan(2\\pi+\\theta) = \\tan\\theta, \\quad \\dots, \\quad \\tan(n\\pi+\\theta) = \\tan\\theta',
        },
        {
          note: 'ধাপ ২ — পদসংখ্যা গণনা: $\\tan(0\\cdot\\pi + \\theta)$ থেকে $\\tan(n\\cdot\\pi + \\theta)$ পর্যন্ত মোট পদ $= n - 0 + 1 = (n + 1)$টি।',
          tex: 'S = \\underbrace{\\tan\\theta + \\tan\\theta + \\tan\\theta + \\dots + \\tan\\theta}_{(n+1)\\text{টি পদ}}',
        },
        {
          note: 'ধাপ ৩ — একই রাশি $(n+1)$ বার যোগ করলে:',
          tex: 'S = (n + 1)\\tan\\theta',
        },
      ],
      ans: '(n + 1)\\tan\\theta',
    },
    {
      num: 38,
      q: 'যদি $ABCD$ বৃত্তস্থ চতুর্ভুজের কোণসমূহ যথাক্রমে $A, B, C, D$ হয়, তবে দেখাও যে, $\\cos A + \\cos B + \\cos C + \\cos D = 0$',
      given: '$ABCD$ একটি বৃত্তস্থ চতুর্ভুজ, যার চারটি কোণ ক্রমানুসারে $A, B, C, D$।',
      logic: 'বৃত্তস্থ চতুর্ভুজের যেকোনো দুটি বিপরীত কোণের সমষ্টি $\\pi$ ($180^\\circ$)। তাই $C$ ও $D$-কে $A$ ও $B$-এর মাধ্যমে বসালেই ২য় চতুর্ভাগে ঋণাত্মক হয়ে সব কেটে ০ হবে।',
      steps: [
        {
          note: 'ধাপ ১ — বৃত্তস্থ চতুর্ভুজের বিপরীত কোণের জ্যামিতিক ধর্ম থেকে পাই:',
          tex: 'A + C = \\pi \\implies C = \\pi - A \\qquad \\text{এবং} \\qquad B + D = \\pi \\implies D = \\pi - B',
        },
        {
          note: 'ধাপ ২ — বামপক্ষে $C$ এবং $D$-এর মান বসিয়ে দিই:',
          tex: '\\text{বামপক্ষ} = \\cos A + \\cos B + \\cos(\\pi - A) + \\cos(\\pi - B)',
        },
        {
          note: 'ধাপ ৩ — যেহেতু $(\\pi - A)$ ও $(\\pi - B)$ ২য় চতুর্ভাগে (সেখানে $\\cos$ ঋণাত্মক) এবং $\\pi = 2 \\times \\frac{\\pi}{2}$ জোড়:',
          tex: '= \\cos A + \\cos B + (-\\cos A) + (-\\cos B)',
        },
        {
          note: 'ধাপ ৪ — সমজাতীয় বিপরীত পদগুলো বিয়োগ করে পাই:',
          tex: '= (\\cos A - \\cos A) + (\\cos B - \\cos B) = 0 + 0 = 0 = \\text{ডানপক্ষ}',
        },
      ],
      ans: '0 \\;(\\text{দেখানো হলো})',
    },
    {
      num: 39,
      q: 'যদি $ABCD$ বৃত্তস্থ চতুর্ভুজের কোণসমূহ যথাক্রমে $A, B, C, D$ হয়, তবে দেখাও যে, $\\tan A + \\tan B + \\tan C + \\tan D = 0$',
      given: '$ABCD$ একটি বৃত্তস্থ চতুর্ভুজ, যার কোণসমূহ $A, B, C, D$।',
      logic: 'সমস্যা ৩৮-এর মতোই $C = \\pi - A$ ও $D = \\pi - B$ বসাব। ২য় চতুর্ভাগে $\\tan$ ঋণাত্মক হওয়ায় সব কেটে ০ হবে।',
      steps: [
        {
          note: 'ধাপ ১ — বৃত্তস্থ চতুর্ভুজের বিপরীত কোণের সমষ্টি $\\pi$ হওয়ায়:',
          tex: 'A + C = \\pi \\implies C = \\pi - A \\qquad \\text{এবং} \\qquad B + D = \\pi \\implies D = \\pi - B',
        },
        {
          note: 'ধাপ ২ — বামপক্ষে $C$ ও $D$-এর মান বসাই:',
          tex: '\\text{বামপক্ষ} = \\tan A + \\tan B + \\tan(\\pi - A) + \\tan(\\pi - B)',
        },
        {
          note: 'ধাপ ৩ — ২য় চতুর্ভাগে $\\tan(\\pi - \\theta) = -\\tan\\theta$ প্রয়োগ করি:',
          tex: '= \\tan A + \\tan B - \\tan A - \\tan B = (\\tan A - \\tan A) + (\\tan B - \\tan B) = 0 = \\text{ডানপক্ষ}',
        },
      ],
      ans: '0 \\;(\\text{দেখানো হলো})',
    },
  ],
};
