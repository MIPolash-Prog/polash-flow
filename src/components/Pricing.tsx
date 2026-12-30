import { useEffect, useRef, useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

function AnimatedPrice({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const from = prevRef.current;
    prevRef.current = value;
    if (from === value) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / 420, 1);
      setDisplay(Math.round(from + (value - from) * p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <>{display}</>;
}

export default function Pricing() {
  const { t } = useLanguage();
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="relative border-y border-white/[0.06] bg-white/[0.015] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-20 left-1/2 h-72 w-[560px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-violet-400 uppercase">{t.pricing.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-[42px] sm:leading-[1.12]">
            {t.pricing.title}{' '}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              {t.pricing.titleAccent}
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">{t.pricing.subtitle}</p>

          {/* Billing toggle */}
          <div className="relative mt-8 inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur">
            {[
              { label: t.pricing.monthly, active: !yearly, onClick: () => setYearly(false) },
              { label: t.pricing.yearly, active: yearly, onClick: () => setYearly(true) },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={opt.onClick}
                aria-pressed={opt.active}
                className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  opt.active
                    ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {opt.label}
                {opt.label === t.pricing.yearly && (
                  <span className={`ml-1.5 text-[11px] font-bold ${opt.active ? 'text-white/85' : 'text-fuchsia-400'}`}>
                    {t.pricing.yearlySave}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {t.pricing.plans.map((plan) => {
            const price = yearly ? plan.yearly : plan.monthly;
            return (
              <article
                key={plan.name}
                className={`relative flex flex-col rounded-[28px] border p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                  plan.popular
                    ? 'border-violet-400/40 bg-gradient-to-b from-violet-500/[0.14] to-white/[0.03] shadow-2xl shadow-violet-500/20 lg:scale-[1.04]'
                    : 'border-white/[0.08] bg-white/[0.03] hover:border-white/20'
                }`}
              >
                {plan.popular && (
                  <span className="animate-float-y absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-3.5 py-1.5 text-[11px] font-bold whitespace-nowrap text-white shadow-lg shadow-violet-500/40">
                    <Sparkles className="h-3 w-3" /> {t.pricing.mostPopular}
                  </span>
                )}

                <h3 className="text-lg font-bold tracking-tight text-white">{plan.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{plan.desc}</p>

                <p className="mt-6 flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold tracking-tight text-white">
                    $<AnimatedPrice value={price} />
                  </span>
                  <span className="text-sm text-slate-400">{t.pricing.perMonth}</span>
                </p>
                <p className="mt-1 h-4 text-xs text-slate-500">
                  {yearly && price > 0 ? t.pricing.billedYearly : ''}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#cta"
                  className={`mt-8 inline-flex h-11 items-center justify-center rounded-full text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] ${
                    plan.popular
                      ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-xl shadow-violet-500/30'
                      : 'border border-white/15 bg-white/5 text-white hover:border-violet-400/50 hover:bg-violet-500/10'
                  }`}
                >
                  {plan.cta}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
