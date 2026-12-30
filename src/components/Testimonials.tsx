import { Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const AVATAR_GRADS = [
  'from-violet-500 to-fuchsia-500',
  'from-indigo-500 to-violet-500',
  'from-fuchsia-500 to-pink-500',
  'from-violet-600 to-indigo-500',
  'from-purple-500 to-violet-500',
  'from-fuchsia-600 to-purple-500',
];

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section id="testimonials" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-violet-400 uppercase">{t.testimonials.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-[42px] sm:leading-[1.12]">
            {t.testimonials.title}{' '}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              {t.testimonials.titleAccent}
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">{t.testimonials.subtitle}</p>
        </div>

        <div className="mt-14 gap-5 md:columns-2 lg:columns-3">
          {t.testimonials.items.map((item, i) => (
            <figure
              key={item.name}
              className="mb-5 break-inside-avoid rounded-3xl border border-white/[0.08] bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/[0.05]"
            >
              <span className="flex gap-1 text-amber-400" aria-label="5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </span>
              <blockquote className="mt-4 text-[15px] leading-relaxed text-slate-200">“{item.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${AVATAR_GRADS[i % AVATAR_GRADS.length]} text-sm font-bold text-white shadow-lg transition-transform duration-500 hover:rotate-[360deg]`}
                  aria-hidden="true"
                >
                  {item.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{item.name}</span>
                  <span className="block text-xs text-slate-500">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
