import { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CTA() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="cta" className="relative pb-24 sm:pb-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[36px] border border-violet-400/25 bg-gradient-to-br from-violet-600/[0.22] via-[#0b0c1e] to-fuchsia-600/[0.16] px-6 py-16 text-center sm:px-12 sm:py-24">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="animate-pulse-glow absolute -top-32 left-1/2 h-72 w-[560px] -translate-x-1/2 rounded-full bg-violet-500/30 blur-[100px]" />
            <Sparkles className="animate-float-y absolute top-10 left-[12%] h-6 w-6 text-violet-300/60" />
            <Sparkles className="animate-float-y absolute right-[14%] bottom-12 h-5 w-5 text-fuchsia-300/60 [animation-delay:1.2s]" />
          </div>

          <div className="relative mx-auto max-w-xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-[40px] sm:leading-[1.14]">
              {t.cta.titleStart}{' '}
              <span className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                {t.cta.titleAccent}
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-slate-300/80">{t.cta.subtitle}</p>

            {submitted ? (
              <p className="animate-fade-up mx-auto mt-9 inline-flex max-w-md items-center gap-2.5 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-300">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                {t.cta.success}
              </p>
            ) : (
              <form
                className="mx-auto mt-9 flex max-w-md flex-col gap-2.5 sm:flex-row sm:items-center sm:rounded-full sm:border sm:border-white/15 sm:bg-black/30 sm:p-1.5 sm:backdrop-blur"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSubmitted(true);
                }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.cta.placeholder}
                  aria-label={t.cta.placeholder}
                  className="h-12 flex-1 rounded-full border border-white/15 bg-black/30 px-5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400/60 focus:outline-none sm:h-10 sm:border-0 sm:bg-transparent"
                />
                <button
                  type="submit"
                  className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 text-sm font-semibold text-white shadow-xl shadow-violet-500/30 transition-all hover:scale-[1.03] active:scale-[0.98] sm:h-10"
                >
                  {t.cta.button}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            )}

            <p className="mt-4 text-xs font-medium text-slate-400">{t.cta.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
