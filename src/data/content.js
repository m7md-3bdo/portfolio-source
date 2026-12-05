/*
 * Site data. Bilingual fields are { en, ar } objects, resolved with pick() from useLanguage().
 * Every URL, screenshot and technology here comes from information Mohamed supplied —
 * nothing is invented. Leave `code` / `tech` out when they are not confirmed.
 */

export const CONTACT = {
  whatsapp: '201025478940',
  whatsappDisplay: '+20 102 547 8940',
  whatsappLink: (message) => `https://wa.me/201025478940${message ? `?text=${encodeURIComponent(message)}` : ''}`,
  email: 'mohamed.eidalatony1744@gmail.com',
  github: 'https://github.com/m7md-3bdo',
  linkedin: 'https://www.linkedin.com/in/mohamed-abdelwahab-dev/',
};

export const NAV_SECTIONS = ['home', 'about', 'skills', 'projects', 'journey', 'contact'];

export const SKILL_GROUPS = [
  {
    id: 'A',
    title: { en: 'Foundations', ar: 'الأساسيات' },
    note: { en: 'Structure, style and behaviour.', ar: 'البنية والتنسيق والسلوك.' },
    items: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'B',
    title: { en: 'Layout & responsive', ar: 'التخطيط والتجاوب' },
    note: { en: 'Interfaces that hold together on any screen.', ar: 'واجهات متماسكة على أي شاشة.' },
    items: [{ en: 'Responsive Web Design', ar: 'التصميم المتجاوب' }, 'Flexbox', 'Media Queries', 'Bootstrap'],
  },
  {
    id: 'C',
    title: { en: 'React apps', ar: 'تطبيقات React' },
    note: { en: 'Component-based apps, from idea to deploy.', ar: 'تطبيقات مبنية بالـ components من الفكرة حتى النشر.' },
    items: ['React', 'React Router', 'Vite'],
  },
  {
    id: 'D',
    title: { en: 'Also in my projects', ar: 'أدوات استخدمتها أيضًا' },
    note: { en: 'Backend services, 3D and deployment.', ar: 'خدمات الباك إند والـ 3D والنشر.' },
    items: ['Supabase', 'PostgreSQL', 'Cloudflare Workers', 'Three.js', 'PWA', 'REST API', 'GitHub Pages'],
    soft: true,
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'masroof-lite',
    layout: 'a',
    title: 'Masroof Lite',
    type: 'personal',
    url: 'masroof-app-bice.vercel.app',
    live: 'https://masroof-app-bice.vercel.app/',
    code: 'https://github.com/m7md-3bdo/masroof-lite',
    image: { src: 'img/masroof-lite.jpg', w: 1800, h: 1022 },
    altImage: { src: 'img/masroof-lite-2.jpg', w: 1400, h: 794 },
    alt: {
      en: 'Masroof Lite dashboard in Arabic showing the available balance, monthly expenses and savings cards',
      ar: 'لوحة مصروف لايت باللغة العربية تعرض الرصيد المتاح ومصروفات الشهر والتحويش',
    },
    desc: {
      en: 'An Arabic personal finance and expense manager. It keeps the month in one view: what you can still spend, what you spent and what you saved — without confusing numbers.',
      ar: 'تطبيق عربي لإدارة المصروفات والميزانية الشخصية. يعرض الشهر كله في شاشة واحدة: المتاح للصرف، وما صرفته، وما ادّخرته — بدون أرقام مربكة.',
    },
    features: [
      { en: 'Monthly dashboard with available balance', ar: 'لوحة شهرية بالرصيد المتاح للصرف' },
      { en: 'Expense log with month-to-month comparison', ar: 'سجل مصروفات مع مقارنة بين الشهور' },
      { en: 'Groups and savings tracking', ar: 'مجموعات ومتابعة للتحويش' },
      { en: 'JSON backup & restore, optional offline copy', ar: 'نسخ احتياطي واستيراد JSON ونسخة محلية للعمل دون إنترنت' },
    ],
    tech: ['React', 'Vite', 'Supabase', 'Cloudflare'],
  },
  {
    id: 'aboesmail',
    layout: 'b',
    title: 'AboEsmail',
    titleSoft: 'Online Coach',
    type: 'client',
    url: 'm7md-3bdo.github.io/abo_esmail',
    live: 'https://m7md-3bdo.github.io/abo_esmail/',
    code: 'https://github.com/m7md-3bdo/abo_esmail',
    image: { src: 'img/aboesmail.jpg', w: 1800, h: 1019 },
    altImage: { src: 'img/aboesmail-2.jpg', w: 1400, h: 794 },
    alt: {
      en: "AboEsmail Online Coaching hero with the headline 'Built for your next level' and a 3D dumbbell",
      ar: 'واجهة موقع AboEsmail للتدريب أونلاين مع عنوان رئيسي ودمبل ثلاثي الأبعاد',
    },
    desc: {
      en: 'A modern, responsive website for an online fitness coach — training programs, nutrition plans and coaching packages, presented in both Arabic and English.',
      ar: 'موقع حديث ومتجاوب لمدرّب لياقة أونلاين — برامج تدريب وخطط تغذية وباقات تدريب، بالعربية والإنجليزية.',
    },
    features: [
      { en: 'Interactive 3D dumbbell built with Three.js', ar: 'دمبل تفاعلي ثلاثي الأبعاد باستخدام Three.js' },
      { en: 'Packages, pricing and package detail pages', ar: 'الباقات والأسعار وصفحات تفاصيل لكل باقة' },
      { en: 'Arabic & English language support', ar: 'دعم اللغتين العربية والإنجليزية' },
      { en: 'WhatsApp booking with pre-filled messages', ar: 'حجز عبر واتساب برسائل جاهزة' },
    ],
    tech: ['React 19', 'Vite', 'Three.js', 'React Router', 'CSS3', 'GitHub Pages'],
  },
  {
    id: 'masroof-note',
    layout: 'c',
    title: 'Masroof Note',
    type: 'client',
    url: 'masroof-note.m7md-abdelwahab.workers.dev',
    live: 'https://masroof-note.m7md-abdelwahab.workers.dev/',
    code: 'https://github.com/m7md-3bdo/masroof-note',
    image: { src: 'img/masroof-note.jpg', w: 1800, h: 1014 },
    alt: {
      en: 'Masroof Note dark dashboard in Arabic with balance, monthly income and expenses, savings goal and latest transactions',
      ar: 'لوحة مصروف نوت الداكنة بالعربية تعرض الرصيد ودخل ومصروفات الشهر وهدف الادخار وآخر المعاملات',
    },
    desc: {
      en: 'A personal finance app for organising income, expenses, recurring transactions and savings goals — a darker, more detailed take on tracking money.',
      ar: 'تطبيق للمالية الشخصية لتنظيم الدخل والمصروفات والمعاملات المتكررة وأهداف الادخار — نسخة أعمق وأكثر تفصيلًا لمتابعة الفلوس.',
    },
    features: [
      { en: 'Financial dashboard with monthly & quarterly reports', ar: 'لوحة مالية مع تقارير شهرية وربع سنوية' },
      { en: 'Recurring transactions and categories', ar: 'معاملات متكررة وتصنيفات' },
      { en: 'Savings goals with progress tracking', ar: 'أهداف ادخار مع متابعة التقدّم' },
      { en: 'CSV / JSON export and multi-user sign-in', ar: 'تصدير CSV / JSON وتسجيل دخول لأكثر من مستخدم' },
    ],
    tech: ['React 19', 'Vite', 'Supabase', 'PostgreSQL', 'Cloudflare Workers', 'REST API'],
  },
];

export const MORE_PROJECTS = [
  {
    id: 'todo',
    num: '04',
    wide: true,
    title: { en: 'To-Do List', ar: 'قائمة المهام' },
    subtitle: 'على القهوة النهارده',
    live: 'https://m7md-3bdo.github.io/To-Do_LIst/',
    code: 'https://github.com/m7md-3bdo/To-Do_LIst',
    image: { src: 'img/todo.jpg', w: 1600, h: 908 },
    alt: {
      en: 'Coffee-themed Arabic to-do app with a glass of tea that fills as tasks are completed',
      ar: 'تطبيق مهام بطابع القهوة مع كوب شاي يمتلئ كلما أنهيت مهمة',
    },
    desc: {
      en: 'A coffee-themed task manager in vanilla JavaScript: a glass of tea fills up as you finish tasks. Categories, due dates, pinned tasks, subtasks, a 25-minute focus timer, streaks, light and dark mode — and it works offline.',
      ar: 'مدير مهام بطابع القهوة بـ JavaScript خالص: كوب الشاي يمتلئ كلما أنهيت مهمة. تصنيفات ومواعيد ومهام مثبّتة ومهام فرعية ومؤقّت تركيز ٢٥ دقيقة وسلاسل أيام ووضع فاتح وداكن — ويعمل دون إنترنت.',
    },
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'soundwave',
    num: '05',
    title: { en: 'SoundWave', ar: 'SoundWave' },
    live: 'https://m7md-3bdo.github.io/SoundWave/',
    code: 'https://github.com/m7md-3bdo/SoundWave',
    image: { src: 'img/soundwave.jpg', w: 960, h: 540 },
    alt: {
      en: "SoundWave dark headphones landing page with the headline 'Hear Every Detail'",
      ar: 'صفحة SoundWave الداكنة لسماعات الرأس بعنوان Hear Every Detail',
    },
    desc: {
      en: 'A dark, modern website for headphones and audio products — hero section, product cards, about sections, hover effects and a contact form.',
      ar: 'موقع داكن وحديث لسماعات الرأس ومنتجات الصوت — قسم رئيسي وبطاقات منتجات وأقسام تعريفية وتأثيرات تمرير ونموذج تواصل.',
    },
    tech: ['HTML', 'CSS'],
  },
];

export const JOURNEY = [
  {
    tag: { en: 'Studying', ar: 'أدرس حاليًا' },
    live: true,
    title: { en: 'Faculty of Computers and Informatics — Tanta University', ar: 'كلية الحاسبات والمعلومات — جامعة طنطا' },
    sub: { en: 'Computer Science Department', ar: 'قسم علوم الحاسب' },
    desc: {
      en: 'Building my foundation in programming and computer science.',
      ar: 'أبني أساسي في البرمجة وعلوم الحاسب.',
    },
  },
  {
    tag: { en: 'In training', ar: 'في التدريب' },
    live: true,
    title: { en: 'DEPI Front-End Development', ar: 'تدريب DEPI لتطوير الواجهات الأمامية' },
    sub: { en: 'Digital Egypt Pioneers Initiative', ar: 'مبادرة رواد مصر الرقمية' },
    desc: {
      en: 'Hands-on front-end training focused on turning designs into real, working interfaces.',
      ar: 'تدريب عملي في الواجهات الأمامية يركّز على تحويل التصاميم إلى واجهات حقيقية تعمل.',
    },
  },
  {
    tag: { en: 'First step', ar: 'البداية' },
    title: { en: 'My first portfolio', ar: 'أول بورتفوليو لي' },
    desc: {
      en: 'A personal website in HTML and CSS — intro, skills, projects, hover effects and media queries for different screens.',
      ar: 'موقع شخصي بـ HTML وCSS — تعريف ومهارات ومشاريع وتأثيرات تمرير وMedia Queries لمختلف الشاشات.',
    },
    links: [
      { href: 'https://m7md-3bdo.github.io/Mohamed_3bdrlwahab_Portfolio/', label: { en: 'See version 1', ar: 'شاهد النسخة الأولى' } },
      { href: 'https://github.com/m7md-3bdo/Mohamed_3bdrlwahab_Portfolio', label: { en: 'Code', ar: 'الكود' } },
    ],
  },
  {
    tag: { en: 'Second portfolio', ar: 'البورتفوليو الثاني' },
    title: { en: 'DevFolio — rebuilt with Bootstrap', ar: 'DevFolio — باستخدام Bootstrap' },
    desc: {
      en: 'My second personal portfolio, rebuilt with Bootstrap.',
      ar: 'البورتفوليو الشخصي الثاني لي، أعدت بناءه باستخدام Bootstrap.',
    },
    links: [
      { href: 'https://m7md-3bdo.github.io/DevFolio-Portfolio/', label: { en: 'See version 2', ar: 'شاهد النسخة الثانية' } },
      { href: 'https://github.com/m7md-3bdo/DevFolio-Portfolio', label: { en: 'Code', ar: 'الكود' } },
    ],
  },
  {
    tag: { en: 'Leveling up', ar: 'خطوة للأمام' },
    title: { en: 'From pages to interactions', ar: 'من الصفحات إلى التفاعل' },
    desc: {
      en: 'SoundWave and the coffee-themed to-do list: richer layouts, more JavaScript and more care for how things respond.',
      ar: 'SoundWave وقائمة المهام بطابع القهوة: تخطيطات أغنى، وJavaScript أكثر، واهتمام أكبر بكيفية استجابة العناصر.',
    },
  },
  {
    tag: { en: 'Now', ar: 'الآن' },
    live: true,
    title: { en: 'Into React and real apps', ar: 'إلى React والتطبيقات الحقيقية' },
    desc: {
      en: 'Masroof Lite, Masroof Note and AboEsmail Coaching — React apps with sign-in, real data, bilingual interfaces and 3D, built for myself and for clients.',
      ar: 'مصروف لايت ومصروف نوت وAboEsmail Coaching — تطبيقات React بتسجيل دخول وبيانات حقيقية وواجهات ثنائية اللغة وعناصر ثلاثية الأبعاد، لي وللعملاء.',
    },
  },
];
