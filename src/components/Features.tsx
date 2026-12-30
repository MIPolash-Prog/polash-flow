import { BarChart3, Blocks, Bot, Headset, ShieldCheck, Workflow } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ICONS: LucideIcon[] = [Bot, Workflow, BarChart3, Blocks, ShieldCheck, Headset];

export default function Features() {
  const { t } = useLanguage();

  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/3 -left-32 h-72 w-72 rounded-full bg-violet-600/10 blur-[110px]" />
        <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-violet-400 uppercase">{t.features.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-[42px] sm:leading-[1.12]">
            {t.features.title}{' '}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              {t.features.titleAccent}
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">{t.features.subtitle}</p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {t.features.cards.map((card, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <article
                key={card.title}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-400/40 hover:bg-violet-500/[0.06] hover:shadow-2xl hover:shadow-violet-500/10"
              >
                <div
                  className="pointer-events-none absolute -top-16 -right-16 h-36 w-36 rounded-full bg-violet-500/0 blur-3xl transition-all duration-500 group-hover:bg-violet-500/25"
                  aria-hidden="true"
                />
                <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon className="h-5.5 w-5.5" />
                </span>
                <h3 className="relative mt-5 text-lg font-bold tracking-tight text-white">{card.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-slate-400">{card.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
