import { Link2, MessageSquareText, Rocket } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ICONS: LucideIcon[] = [Link2, MessageSquareText, Rocket];

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="how" className="relative border-y border-white/[0.06] bg-white/[0.015] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] text-violet-400 uppercase">{t.how.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-[42px] sm:leading-[1.12]">
            {t.how.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">{t.how.subtitle}</p>
        </div>

        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <div
            className="absolute top-8 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent md:block"
            aria-hidden="true"
          />
          {t.how.steps.map((step, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div key={step.title} className="group relative text-center md:text-left">
                <div className="relative mx-auto inline-flex md:mx-0">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-[22px] border border-violet-400/30 bg-[#0b0c1e] text-violet-300 shadow-lg shadow-violet-500/10 transition-all duration-300 group-hover:scale-110 group-hover:border-violet-400/60 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="absolute -top-2 -right-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-1.5 text-[10px] font-extrabold text-white shadow-lg shadow-violet-500/40">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-white">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-400 md:mx-0">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
