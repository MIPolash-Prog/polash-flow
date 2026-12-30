import { useEffect, useRef, useState } from 'react';
import { Check, Send, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Lang } from '../context/LanguageContext';

interface DemoMessage {
  role: 'user' | 'assistant';
  text: string;
}

function replyFor(prompt: string, lang: Lang): string {
  const p = prompt.toLowerCase();
  const bn = lang === 'bn';

  if (/report|weekly|রিপোর্ট/.test(p)) {
    return bn
      ? 'হয়ে গেছে! আপনার সাপ্তাহিক রিপোর্টটি অটোমেট করে দিলাম: প্রতি সোমবার সকাল ৯টায় আগের সপ্তাহের সংখ্যা, অগ্রগতি আর পরের পদক্ষেপগুলো নিয়ে একটি সামারি তৈরি হয়ে আপনার ইনবক্সে যাবে। আপনি শুধু এক ট্যাপে অনুমোদন দেবেন।'
      : 'Done! I’ve automated your weekly report: every Monday at 9 AM it will summarize last week’s numbers, progress and next steps, and land in your inbox. You just approve with one tap.';
  }
  if (/email|launch|mail|ইমেইল|লঞ্চ/.test(p)) {
    return bn
      ? 'একটি লঞ্চ ইমেইলের খসড়া তৈরি করলাম:\n\n“বিষয়: আমাদের নতুন ফিচার এসেছে 🚀\n\nহ্যালো! আমরা Polash Flow-তে আরও শান্ত ও দ্রুত কাজ করার জন্য নতুন অটোমেশন এনেছি। একবার দেখে নিন — আশা করি এটি আপনার দিনটাকে আরও সহজ করবে।”\n\nচাইলে আমি এটাকে বাংলাতেও অনুবাদ করে দিতে পারি।'
      : 'Here’s a launch email draft:\n\n“Subject: Our new feature is live 🚀\n\nHello! We’ve added calmer, faster automations to Polash Flow. Take a look — we think it’ll make your day a little lighter.”\n\nWant me to translate it to বাংলা too?';
  }
  if (/meeting|summary|summarize|মিটিং|সামারি/.test(p)) {
    return bn
      ? 'আপনার মিটিং সামারি:\n\n• সিদ্ধান্ত: রিপোর্টিং অটোমেট করা হবে\n• দায়িত্ব: টিম লিড — শুক্রবারের মধ্যে সেটআপ\n• পরের ধাপ: সোমবার সকাল ৯টায় প্রথম অটো-রিপোর্ট\n\nচাইলে এটি নোট হিসেবে সেভ করে রাখতে পারি।'
      : 'Your meeting summary:\n\n• Decision: reporting will be automated\n• Owner: team lead — setup by Friday\n• Next step: first auto-report lands Monday 9 AM\n\nI can save this as a note if you’d like.';
  }
  if (/price|pricing|cost|দাম|মূল্য/.test(p)) {
    return bn
      ? 'আমাদের Team প্ল্যানটি সবচেয়ে জনপ্রিয় — মাসে $15 (বার্ষিক প্ল্যানে $12/মাস)। Starter সম্পূর্ণ ফ্রি। নিচের Pricing সেকশনে সব বিবরণ দেখতে পারবেন।'
      : 'Our Team plan is the most loved — $15/mo ($12/mo billed yearly). Starter is completely free. Scroll to Pricing for the full breakdown.';
  }
  if (/hello|hi|hey|হ্যালো|হাই/.test(p)) {
    return bn
      ? 'হ্যালো! আজ কী করতে পারি — রিপোর্ট অটোমেট করা, ইমেইল লেখা, নাকি মিটিং সামারি করা?'
      : 'Hello! What can I do for you today — automate a report, draft an email, or summarize a meeting?';
  }
  return bn
    ? `“${prompt}” — এটি আমি সামলে নিচ্ছি।\n\nসংক্ষেপে: প্রথমে মূল লক্ষ্যটি ঠিক করুন, তারপর ২–৩টি ছোট ধাপে কাজটি ভাগ করুন। চাইলে আমি এখনই একটি খসড়া বা পরিকল্পনা তৈরি করে দিতে পারি — শুধু বলুন কোন অংশটি দিয়ে শুরু করব।`
    : `On it — “${prompt}” is very doable.\n\nIn short: define the goal, split it into 2–3 small steps, and let automation carry the routine parts. Tell me where to start and I’ll draft the first version right away.`;
}

export default function Demo() {
  const { t, lang } = useLanguage();
  const [messages, setMessages] = useState<DemoMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setMessages([{ role: 'assistant', text: t.demo.initial }]);
    setTyping(false);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setDraft('');
    setTyping(true);
    timerRef.current = window.setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'assistant', text: replyFor(text, lang) }]);
      setTyping(false);
    }, 750);
  };

  return (
    <section id="demo" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[130px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-violet-400 uppercase">{t.demo.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-[42px] sm:leading-[1.12]">
            {t.demo.title}
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-400">{t.demo.subtitle}</p>
          <ul className="mt-7 space-y-3">
            {t.demo.bullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-3 text-sm text-slate-300">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {bullet}
              </li>
            ))}
          </ul>
        </div>

        {/* Demo window */}
        <div className="relative">
          <div
            className="absolute -inset-x-6 -top-8 -bottom-10 rounded-full bg-gradient-to-r from-violet-600/25 via-fuchsia-500/15 to-transparent blur-3xl"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/60 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <i className="block h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <i className="block h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <i className="block h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                <Sparkles className="h-3.5 w-3.5 text-fuchsia-400" /> Polash Flow AI
              </span>
              <span className="w-10" aria-hidden="true" />
            </div>

            <div ref={scrollRef} className="nice-scroll h-80 space-y-3.5 overflow-y-auto px-4 py-5 sm:px-5">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[86%] rounded-3xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'ml-auto rounded-br-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/25'
                      : 'rounded-bl-lg border border-white/10 bg-white/[0.06] text-slate-100'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {typing && (
                <div className="inline-flex items-center gap-1.5 rounded-3xl rounded-bl-lg border border-white/10 bg-white/[0.06] px-4 py-3" aria-label={t.demo.typing}>
                  <i className="typing-dot block h-1.5 w-1.5 rounded-full bg-violet-300" />
                  <i className="typing-dot block h-1.5 w-1.5 rounded-full bg-violet-300" />
                  <i className="typing-dot block h-1.5 w-1.5 rounded-full bg-violet-300" />
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 px-4 pb-3 sm:px-5">
              {t.demo.chips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => send(chip)}
                  className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              className="flex items-center gap-2 border-t border-white/[0.07] bg-black/25 p-3 sm:p-4"
              onSubmit={(e) => {
                e.preventDefault();
                send(draft);
              }}
            >
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={t.demo.placeholder}
                aria-label={t.demo.placeholder}
                className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!draft.trim() || typing}
                aria-label={t.demo.send}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30 transition-all hover:scale-105 active:scale-95 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
