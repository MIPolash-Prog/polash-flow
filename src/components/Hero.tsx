import { ArrowRight, CheckCircle2, Play, Sparkles, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const BARS = [38, 62, 48, 78, 56, 92, 70];

export default function Hero() {
  const { t } = useLanguage();
  const mock = t.hero.mock;

  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-24">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="animate-pulse-glow absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[120px]" />
        <div className="absolute top-40 -left-40 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-[100px]" />
        <div className="absolute top-64 -right-40 h-72 w-72 rounded-full bg-indigo-500/20 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black_25%,transparent_75%)]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold text-violet-200 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-400" />
            </span>
            {t.hero.badge}
          </span>

          <h1 className="animate-fade-up-delay-1 mt-7 text-[42px] leading-[1.06] font-extrabold tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
            {t.hero.titleStart}{' '}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
              {t.hero.titleAccent}
            </span>
          </h1>

          <p className="animate-fade-up-delay-2 mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {t.hero.subtitle}
          </p>

          <div className="animate-fade-up-delay-2 mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#cta"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-7 text-sm font-semibold text-white shadow-xl shadow-violet-500/30 transition-all hover:scale-[1.03] hover:shadow-violet-500/50 active:scale-[0.98]"
            >
              {t.hero.primary}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#demo"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur transition-all hover:border-violet-400/40 hover:bg-violet-500/10"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              </span>
              {t.hero.secondary}
            </a>
          </div>

          <p className="animate-fade-up-delay-3 mt-4 text-xs font-medium text-slate-500">{t.hero.note}</p>

          <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="flex -space-x-2.5">
              {[
                ['N', 'from-violet-500 to-fuchsia-500'],
                ['A', 'from-indigo-500 to-violet-500'],
                ['S', 'from-fuchsia-500 to-pink-500'],
                ['T', 'from-violet-600 to-indigo-500'],
              ].map(([initial, grad]) => (
                <span
                  key={initial}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${grad} text-xs font-bold text-white ring-2 ring-[#05060f] transition-transform hover:-translate-y-1`}
                >
                  {initial}
                </span>
              ))}
            </span>
            <span className="flex items-center gap-1 text-amber-400" aria-label="5 stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            <span className="text-sm text-slate-400">
              <strong className="font-semibold text-white">48,000+</strong> {t.hero.ratingText}
            </span>
          </div>
        </div>

        {/* Product mock */}
        <div className="animate-fade-up-delay-3 relative mx-auto mt-16 max-w-4xl text-left sm:mt-20">
          <div
            className="absolute -inset-x-8 top-10 -bottom-10 rounded-full bg-gradient-to-r from-violet-600/30 via-fuchsia-500/20 to-indigo-600/30 blur-3xl"
            aria-hidden="true"
          />
          <div className="animate-float-y relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/60 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <i className="block h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <i className="block h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <i className="block h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </span>
              <span className="text-xs font-semibold text-slate-400">{mock.windowTitle}</span>
              <span className="hidden items-center gap-1 rounded-full bg-violet-500/15 px-2.5 py-1 text-[10px] font-bold text-violet-300 sm:inline-flex">
                <Sparkles className="h-3 w-3" /> FLOW AI
              </span>
            </div>

            <div className="grid gap-4 p-4 sm:p-5 md:grid-cols-[1.15fr_0.85fr]">
              {/* Chat side */}
              <div className="space-y-3">
                <p className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">{mock.panelTitle}</p>
                <div className="max-w-[88%] rounded-3xl rounded-bl-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-3 text-sm leading-relaxed text-white shadow-lg shadow-violet-500/25">
                  {mock.message1}
                </div>
                <div className="ml-auto max-w-[80%] rounded-3xl rounded-br-lg border border-white/10 bg-white/[0.07] px-4 py-3 text-sm text-slate-100">
                  {mock.message2}
                </div>
                <div className="flex items-center gap-2 pt-1 text-xs text-slate-400">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {mock.tasksDone}: <strong className="font-semibold text-white">1,284</strong>
                </div>
              </div>

              {/* Chart side */}
              <div className="rounded-3xl border border-white/[0.07] bg-black/25 p-4">
                <div className="flex items-baseline justify-between">
                  <p className="text-xs font-medium text-slate-400">{mock.chartLabel}</p>
                  <p className="text-lg font-bold text-white">37.4h</p>
                </div>
                <div className="mt-4 flex h-28 items-end gap-2" aria-hidden="true">
                  {BARS.map((h, i) => (
                    <div
                      key={i}
                      className="chart-bar flex-1 rounded-t-lg bg-gradient-to-t from-violet-600/70 to-fuchsia-400"
                      style={{ height: `${h}%`, animationDelay: `${i * 0.09}s` }}
                    />
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
                  <span className="text-xs text-slate-400">{mock.activeLabel}</span>
                  <span className="flex -space-x-2">
                    {['from-violet-500 to-fuchsia-500', 'from-indigo-500 to-cyan-400', 'from-fuchsia-500 to-amber-400'].map(
                      (grad, i) => (
                        <span
                          key={i}
                          className={`h-6 w-6 rounded-full bg-gradient-to-br ${grad} ring-2 ring-[#0a0b1e]`}
                        />
                      ),
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
