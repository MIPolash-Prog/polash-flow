import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export type Lang = 'en' | 'bn';

const en = {
  brandName: 'Polash Flow',
  nav: {
    features: 'Features',
    how: 'How it works',
    demo: 'Live demo',
    pricing: 'Pricing',
    testimonials: 'Reviews',
    cta: 'Start free',
    search: 'Search',
  },
  hero: {
    badge: 'New · Flow AI 2.0 understands বাংলা & Banglish',
    titleStart: 'Turn busywork into',
    titleAccent: 'calm flow.',
    subtitle:
      'Polash Flow is the AI workspace that chats, automates and reports for your team — so you can spend your hours on the work that actually matters.',
    primary: 'Start free today',
    secondary: 'Try the live demo',
    note: 'Free 14 days · No credit card · Cancel anytime',
    ratingText: 'teams run calmer with Polash Flow',
    mock: {
      windowTitle: 'Polash Flow · Tuesday, 9:24 AM',
      panelTitle: 'Today’s flow',
      tasksDone: 'Tasks automated',
      activeLabel: 'Active teammates',
      message1: 'Morning, team! I’ve prepared today’s reports and queued the follow-ups. ☕',
      message2: 'Perfect — ship it. 🚀',
      chartLabel: 'Hours saved this week',
    },
  },
  stats: {
    items: [
      { value: 48, decimals: 0, suffix: 'k+', label: 'Teams flowing daily' },
      { value: 12, decimals: 0, suffix: 'M+', label: 'Tasks automated' },
      { value: 99.99, decimals: 2, suffix: '%', label: 'Uptime, guaranteed' },
      { value: 4.9, decimals: 1, suffix: '/5', label: 'Average user rating' },
    ],
  },
  features: {
    eyebrow: 'Features',
    title: 'Everything flows here.',
    titleAccent: 'Nothing clutters.',
    subtitle: 'One calm workspace that replaces the tab-switching, copy-pasting and status-chasing.',
    cards: [
      { title: 'An assistant that listens', desc: 'Chat naturally in English, বাংলা or Banglish. Polash drafts, summarizes and answers in seconds.' },
      { title: 'Workflows on autopilot', desc: 'Describe the routine once — reports, reminders and follow-ups run themselves every day.' },
      { title: 'Reports you’ll actually read', desc: 'Clean dashboards and weekly summaries, written in plain language your whole team understands.' },
      { title: 'Plays well with your stack', desc: 'Connects with the calendars, docs and chats you already use. No migration required.' },
      { title: 'Private by design', desc: 'Encrypted end to end, never sold, and deletable in one tap. Your data stays yours.' },
      { title: 'Support that shows up', desc: 'Real humans, fast answers, and guides in English and বাংলা whenever you need a hand.' },
    ],
  },
  how: {
    eyebrow: 'How it works',
    title: 'Flowing in three small steps.',
    subtitle: 'No setup maze, no training videos. If you can send a message, you can run Polash Flow.',
    steps: [
      { title: 'Connect your tools', desc: 'Link your calendar, docs and chat in a few taps. Polash learns how your team already works.' },
      { title: 'Say it in your words', desc: '“Every Monday, summarize last week and draft the client update.” That’s the whole setup.' },
      { title: 'Watch it flow', desc: 'Polash prepares, reminds and reports on schedule. You approve everything with one tap.' },
    ],
  },
  demo: {
    eyebrow: 'Live demo',
    title: 'Try asking Polash anything.',
    subtitle: 'This little demo runs right here in your browser. Type below — or tap a suggestion.',
    bullets: [
      'Answers in English, বাংলা & Banglish',
      'Drafts emails, plans and summaries',
      'Turns busywork into a calm flow',
    ],
    placeholder: 'Ask Polash Flow…',
    send: 'Send',
    initial: 'Hi there! I’m Polash Flow. Ask me to plan, write, summarize or automate something.',
    typing: 'Polash is thinking',
    chips: ['Automate my weekly reports', 'Write a launch email', 'Summarize my meetings'],
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Simple pricing.',
    titleAccent: 'No surprises.',
    subtitle: 'Start free. Upgrade when your team is ready. Cancel anytime.',
    monthly: 'Monthly',
    yearly: 'Yearly',
    yearlySave: '−20%',
    perMonth: '/mo',
    billedYearly: 'billed yearly',
    mostPopular: 'Most loved',
    plans: [
      {
        name: 'Starter',
        desc: 'For trying things out.',
        monthly: 0,
        yearly: 0,
        popular: false,
        cta: 'Get started',
        features: ['1 workspace', 'Basic AI chat', '3 active workflows', 'Community support'],
      },
      {
        name: 'Team',
        desc: 'Everything a growing team needs.',
        monthly: 15,
        yearly: 12,
        popular: true,
        cta: 'Start 14-day free trial',
        features: ['Unlimited workflows', 'Reports & automations', 'All integrations', 'Up to 25 teammates'],
      },
      {
        name: 'Business',
        desc: 'For companies that run on flow.',
        monthly: 39,
        yearly: 31,
        popular: false,
        cta: 'Talk to sales',
        features: ['Everything in Team', 'SSO & advanced security', 'Unlimited teammates', 'Priority human support'],
      },
    ],
  },
  testimonials: {
    eyebrow: 'Loved by teams',
    title: 'Real teams.',
    titleAccent: 'Real relief.',
    subtitle: 'From two-person startups to Dhaka’s busiest operations teams.',
    items: [
      { quote: 'Polash Flow quietly took over our Monday reporting. I got my Sunday evenings back — and the reports are better than mine ever were.', name: 'Nusrat Jahan', role: 'Operations Lead, Dhaka' },
      { quote: 'It caught a clash between a client deadline and our launch, then drafted the update before I even noticed. That alone paid for the year.', name: 'Daniel Kim', role: 'Product Manager' },
      { quote: 'Setup took one coffee. My whole team — including the laptop-skeptics — uses it every single day now.', name: 'Sara Mitchell', role: 'Founder, Studio North' },
      { quote: 'The weekly summary reads like a calm colleague wrote it. Our standups went from 40 minutes to 10.', name: 'Tanvir Ahmed', role: 'Engineering Manager' },
      { quote: 'Privacy mattered most to us. Polash is crystal clear about what it can see, and that earned our trust fast.', name: 'Lina Park', role: 'Head of People' },
      { quote: 'We automated 200 hours of busywork a month. It honestly feels like hiring the calmest teammate alive.', name: 'James Okafor', role: 'COO, Finlytic' },
    ],
  },
  cta: {
    titleStart: 'Bring your team into',
    titleAccent: 'flow.',
    subtitle: 'Join 48,000+ teams who let Polash Flow handle the busywork. Free for 14 days — no credit card, no chaos.',
    placeholder: 'you@team.com',
    button: 'Start free',
    note: 'Free 14 days · No credit card required',
    success: 'You’re in! Check your inbox to launch your workspace.',
  },
  footer: {
    tagline: 'AI automation for calm teams',
    description: 'Chat, workflows, reports and integrations — one quiet workspace for teams who’d rather flow than chase.',
    columns: [
      { title: 'Product', links: ['Features', 'Live demo', 'Pricing', 'How it works'] },
      { title: 'Company', links: ['About', 'Careers', 'Blog', 'Contact'] },
      { title: 'Resources', links: ['Help center', 'Reviews', 'Status', 'Community'] },
    ],
    rights: '© 2026 Polash Flow. Made with care in Dhaka.',
  },
};

type Dict = typeof en;

const bn: Dict = {
  brandName: 'Polash Flow',
  nav: {
    features: 'ফিচার',
    how: 'কীভাবে কাজ করে',
    demo: 'লাইভ ডেমো',
    pricing: 'মূল্য',
    testimonials: 'রিভিউ',
    cta: 'ফ্রি শুরু করুন',
    search: 'খুঁজুন',
  },
  hero: {
    badge: 'নতুন · Flow AI 2.0 বাংলা ও Banglish বোঝে',
    titleStart: 'ব্যস্ততাকে বদলে দিন',
    titleAccent: 'শান্ত ফ্লোতে।',
    subtitle: 'Polash Flow হলো সেই AI ওয়ার্কস্পেস যা আপনার টিমের হয়ে চ্যাট করে, অটোমেট করে আর রিপোর্ট বানায় — যাতে আপনি সময় দিতে পারেন আসল গুরুত্বপূর্ণ কাজে।',
    primary: 'আজই ফ্রি শুরু করুন',
    secondary: 'লাইভ ডেমো দেখুন',
    note: '১৪ দিন ফ্রি · ক্রেডিট কার্ড লাগবে না · যেকোনো সময় বাতিল',
    ratingText: 'টিম Polash Flow দিয়ে শান্তভাবে কাজ করে',
    mock: {
      windowTitle: 'Polash Flow · মঙ্গলবার, সকাল ৯:২৪',
      panelTitle: 'আজকের ফ্লো',
      tasksDone: 'অটোমেট করা টাস্ক',
      activeLabel: 'সক্রিয় টিমমেট',
      message1: 'সুপ্রভাত, টিম! আজকের রিপোর্ট তৈরি আর ফলো-আপ কিউ করে রেখেছি। ☕',
      message2: 'দারুণ — পাঠিয়ে দাও। 🚀',
      chartLabel: 'এ সপ্তাহে বাঁচানো সময়',
    },
  },
  stats: {
    items: [
      { value: 48, decimals: 0, suffix: 'k+', label: 'টিম প্রতিদিন ফ্লোতে' },
      { value: 12, decimals: 0, suffix: 'M+', label: 'টাস্ক অটোমেট হয়েছে' },
      { value: 99.99, decimals: 2, suffix: '%', label: 'আপটাইমের গ্যারান্টি' },
      { value: 4.9, decimals: 1, suffix: '/5', label: 'গড় ব্যবহারকারী রেটিং' },
    ],
  },
  features: {
    eyebrow: 'ফিচারসমূহ',
    title: 'সবকিছু এখানেই ফ্লো করে।',
    titleAccent: 'অপ্রয়োজনীয় কিছু নয়।',
    subtitle: 'একটি শান্ত ওয়ার্কস্পেস যা ট্যাব-বদলানো, কপি-পেস্ট আর স্ট্যাটাসের পেছনে ছোটা—সব বদলে দেয়।',
    cards: [
      { title: 'শোনার মতো অ্যাসিস্ট্যান্ট', desc: 'English, বাংলা বা Banglish-এ স্বাভাবিকভাবে কথা বলুন। Polash কয়েক সেকেন্ডে ড্রাফট, সামারি আর উত্তর তৈরি করে দেয়।' },
      { title: 'অটোপাইলটে ওয়ার্কফ্লো', desc: 'রুটিনটি একবার বলে দিন — রিপোর্ট, রিমাইন্ডার আর ফলো-আপ প্রতিদিন নিজে নিজেই চলবে।' },
      { title: 'আসলেই পড়ার মতো রিপোর্ট', desc: 'পরিষ্কার ড্যাশবোর্ড আর সাপ্তাহিক সামারি, সহজ ভাষায় লেখা যা পুরো টিম বুঝবে।' },
      { title: 'আপনার টুলের সঙ্গে মিলে যায়', desc: 'আপনার ইতিমধ্যে ব্যবহৃত ক্যালেন্ডার, ডকস আর চ্যাটের সঙ্গে যুক্ত হয়। মাইগ্রেশন লাগে না।' },
      { title: 'নকশাতেই গোপনীয়', desc: 'এন্ড-টু-এন্ড এনক্রিপ্টেড, কখনো বিক্রি হয় না, এক ট্যাপে মুছে ফেলা যায়। আপনার ডেটা আপনারই।' },
      { title: 'পাশে থাকা সাপোর্ট', desc: 'আসল মানুষ, দ্রুত উত্তর, আর দরকার হলে English ও বাংলায় গাইড।' },
    ],
  },
  how: {
    eyebrow: 'কীভাবে কাজ করে',
    title: 'তিনটি ছোট ধাপে ফ্লো।',
    subtitle: 'কোনো সেটআপের ঝামেলা নয়, কোনো ট্রেনিং ভিডিও নয়। মেসেজ পাঠাতে পারলেই Polash Flow চালাতে পারবেন।',
    steps: [
      { title: 'আপনার টুল যুক্ত করুন', desc: 'কয়েক ট্যাপে ক্যালেন্ডার, ডকস আর চ্যাট যুক্ত করুন। আপনার টিম কীভাবে কাজ করে Polash শিখে নেবে।' },
      { title: 'নিজের ভাষায় বলুন', desc: '“প্রতি সোমবার, গত সপ্তাহের সামারি করে ক্লায়েন্ট আপডেটের ড্রাফট বানাও।” এটাই পুরো সেটআপ।' },
      { title: 'ফ্লো দেখুন', desc: 'Polash ঠিক সময়ে তৈরি করে, মনে করিয়ে দেয় আর রিপোর্ট পাঠায়। আপনি এক ট্যাপে অনুমোদন দেবেন।' },
    ],
  },
  demo: {
    eyebrow: 'লাইভ ডেমো',
    title: 'Polash-কে যেকোনো কিছু জিজ্ঞেস করুন।',
    subtitle: 'এই ছোট ডেমোটি সরাসরি আপনার ব্রাউজারেই চলে। নিচে টাইপ করুন — অথবা একটি সাজেশনে ট্যাপ করুন।',
    bullets: [
      'English, বাংলা ও Banglish-এ উত্তর দেয়',
      'ইমেইল, পরিকল্পনা ও সামারি ড্রাফট করে',
      'ব্যস্ততার কাজকে শান্ত ফ্লোতে বদলে দেয়',
    ],
    placeholder: 'Polash Flow-কে জিজ্ঞেস করুন…',
    send: 'পাঠান',
    initial: 'হ্যালো! আমি Polash Flow। পরিকল্পনা, লেখা, সামারি বা অটোমেশনের জন্য আমাকে জিজ্ঞেস করুন।',
    typing: 'Polash ভাবছে',
    chips: ['আমার সাপ্তাহিক রিপোর্ট অটোমেট করো', 'লঞ্চের ইমেইল লিখে দাও', 'আমার মিটিং সামারি করো'],
  },
  pricing: {
    eyebrow: 'মূল্য',
    title: 'সহজ মূল্য।',
    titleAccent: 'কোনো চমক নয়।',
    subtitle: 'ফ্রি শুরু করুন। টিম প্রস্তুত হলে আপগ্রেড করুন। যেকোনো সময় বাতিল করুন।',
    monthly: 'মাসিক',
    yearly: 'বার্ষিক',
    yearlySave: '−২০%',
    perMonth: '/মাস',
    billedYearly: 'বার্ষিক বিল',
    mostPopular: 'সবার প্রিয়',
    plans: [
      {
        name: 'Starter',
        desc: 'চেষ্টা করে দেখার জন্য।',
        monthly: 0,
        yearly: 0,
        popular: false,
        cta: 'শুরু করুন',
        features: ['১টি ওয়ার্কস্পেস', 'বেসিক AI চ্যাট', '৩টি সক্রিয় ওয়ার্কফ্লো', 'কমিউনিটি সাপোর্ট'],
      },
      {
        name: 'Team',
        desc: 'বেড়ে ওঠা টিমের জন্য সবকিছু।',
        monthly: 15,
        yearly: 12,
        popular: true,
        cta: '১৪ দিনের ফ্রি ট্রায়াল শুরু করুন',
        features: ['সীমাহীন ওয়ার্কফ্লো', 'রিপোর্ট ও অটোমেশন', 'সব ইন্টিগ্রেশন', '২৫ জন টিমমেট পর্যন্ত'],
      },
      {
        name: 'Business',
        desc: 'ফ্লোতে চলা কোম্পানির জন্য।',
        monthly: 39,
        yearly: 31,
        popular: false,
        cta: 'সেলসের সঙ্গে কথা বলুন',
        features: ['Team-এর সবকিছু', 'SSO ও উন্নত নিরাপত্তা', 'সীমাহীন টিমমেট', 'প্রায়োরিটি মানুষের সাপোর্ট'],
      },
    ],
  },
  testimonials: {
    eyebrow: 'টিমদের ভালোবাসা',
    title: 'আসল টিম।',
    titleAccent: 'আসল স্বস্তি।',
    subtitle: 'দুইজনের স্টার্টআপ থেকে ঢাকার ব্যস্ত অপারেশন টিম পর্যন্ত।',
    items: [
      { quote: 'Polash Flow চুপচাপ আমাদের সোমবারের রিপোর্টিংয়ের কাজটি নিয়ে নিয়েছে। সান্ধ্যের সময়গুলো ফিরে পেয়েছি — আর রিপোর্টগুলো আমার চেয়ে ভালো হয়।', name: 'নুসরাত জাহান', role: 'অপারেশন লিড, ঢাকা' },
      { quote: 'ক্লায়েন্ট ডেডলাইন আর আমাদের লঞ্চের সংঘাত এটি ধরে ফেলেছিল, আমি খেয়াল করার আগেই আপডেট ড্রাফট করে দিয়েছিল। শুধু এটাই বছরের মূল্য উসুল করে দিয়েছে।', name: 'Daniel Kim', role: 'প্রোডাক্ট ম্যানেজার' },
      { quote: 'সেটআপ লেগেছে এক কাপ কফির সময়। আমার পুরো টিম — ল্যাপটপ-সন্দেহবাদীরাও — এখন প্রতিদিন এটি ব্যবহার করে।', name: 'Sara Mitchell', role: 'প্রতিষ্ঠাতা, Studio North' },
      { quote: 'সাপ্তাহিক সামারি এমনভাবে লেখা যেন শান্ত এক সহকর্মী লিখেছে। আমাদের স্ট্যান্ডআপ ৪০ মিনিট থেকে ১০ মিনিটে নেমে এসেছে।', name: 'তানভীর আহমেদ', role: 'ইঞ্জিনিয়ারিং ম্যানেজার' },
      { quote: 'আমাদের কাছে গোপনীয়তাই ছিল সবচেয়ে জরুরি। Polash কী দেখতে পারে তা নিয়ে একদম পরিষ্কার, আর সেটাই দ্রুত আস্থা এনেছে।', name: 'Lina Park', role: 'হেড অফ পিপল' },
      { quote: 'আমরা মাসে ২০০ ঘণ্টার ব্যস্ততার কাজ অটোমেট করেছি। সত্যি বলতে, সবচেয়ে শান্ত টিমমেট নিয়োগ পাওয়ার মতো অনুভূতি।', name: 'James Okafor', role: 'COO, Finlytic' },
    ],
  },
  cta: {
    titleStart: 'আপনার টিমকে নিয়ে আসুন',
    titleAccent: 'ফ্লোতে।',
    subtitle: '৪৮,০০০+ টিমের সঙ্গে যোগ দিন যারা ব্যস্ততার কাজ Polash Flow-কে করতে দেয়। ১৪ দিন ফ্রি — ক্রেডিট কার্ড নয়, বিশৃঙ্খলাও নয়।',
    placeholder: 'you@team.com',
    button: 'ফ্রি শুরু করুন',
    note: '১৪ দিন ফ্রি · ক্রেডিট কার্ড লাগবে না',
    success: 'হয়ে গেছে! আপনার ওয়ার্কস্পেস চালু করতে ইনবক্স চেক করুন।',
  },
  footer: {
    tagline: 'শান্ত টিমের জন্য AI অটোমেশন',
    description: 'চ্যাট, ওয়ার্কফ্লো, রিপোর্ট আর ইন্টিগ্রেশন — যারা ধাওয়া করতে চায় না, ফ্লো করতে চায়, তাদের জন্য এক শান্ত ওয়ার্কস্পেস।',
    columns: [
      { title: 'প্রোডাক্ট', links: ['ফিচার', 'লাইভ ডেমো', 'মূল্য', 'কীভাবে কাজ করে'] },
      { title: 'কোম্পানি', links: ['আমাদের সম্পর্কে', 'ক্যারিয়ার', 'ব্লগ', 'যোগাযোগ'] },
      { title: 'রিসোর্স', links: ['হেল্প সেন্টার', 'রিভিউ', 'স্ট্যাটাস', 'কমিউনিটি'] },
    ],
    rights: '© ২০২৬ Polash Flow। ঢাকায় যত্নে তৈরি।',
  },
};

const TRANSLATIONS: Record<Lang, Dict> = { en, bn };

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: Dict;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'polash_flow_lang_v1';

function readInitialLang(): Lang {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'bn' ? 'bn' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.body.classList.toggle('lang-bn', lang === 'bn');
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // storage unavailable — language still works in-memory
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang((prev) => (prev === 'en' ? 'bn' : 'en')),
      t: TRANSLATIONS[lang],
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
