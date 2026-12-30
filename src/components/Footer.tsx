import { Github, Linkedin, Sparkles, Twitter, Youtube } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const COLUMN_HREFS: string[][] = [
  ['#features', '#demo', '#pricing', '#how'],
  ['#home', '#home', '#home', '#cta'],
  ['#demo', '#testimonials', '#stats', '#testimonials'],
];

const SOCIALS = [
  { label: 'Twitter / X', Icon: Twitter },
  { label: 'GitHub', Icon: Github },
  { label: 'LinkedIn', Icon: Linkedin },
  { label: 'YouTube', Icon: Youtube },
];

export default function Footer() {
  const { t, toggleLang, lang } = useLanguage();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_repeat(3,0.7fr)]">
          <div>
            <a href="#home" className="group inline-flex items-center gap-2.5" aria-label={t.brandName}>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/30 transition-transform duration-300 group-hover:rotate-[15deg]">
                <Sparkles className="h-4.5 w-4.5 text-white" />
              </span>
              <span className="text-[17px] font-bold tracking-tight text-white">
                Polash <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Flow</span>
              </span>
            </a>
            <p className="mt-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">{t.footer.tagline}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">{t.footer.description}</p>
            <div className="mt-5 flex items-center gap-2">
              {SOCIALS.map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#home"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-400 transition-all hover:-translate-y-0.5 hover:border-violet-400/50 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <button
                type="button"
                onClick={toggleLang}
                className="ml-1 inline-flex h-9 items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 text-[13px] font-semibold text-slate-300 transition hover:border-violet-400/50 hover:text-white"
                aria-label={lang === 'en' ? 'বাংলায় দেখুন' : 'View in English'}
              >
                {lang === 'en' ? 'বাংলা' : 'EN'}
              </button>
            </div>
          </div>

          {t.footer.columns.map((column, colIdx) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-sm font-bold tracking-wide text-white">{column.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link, i) => (
                  <li key={link}>
                    <a
                      href={COLUMN_HREFS[colIdx]?.[i] ?? '#home'}
                      className="text-sm text-slate-400 transition hover:text-violet-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] py-7 text-xs text-slate-500 sm:flex-row">
          <span>{t.footer.rights}</span>
          <span className="font-mono-code text-[11px]">English · বাংলা · Banglish</span>
        </div>
      </div>

      <div
        className="pointer-events-none -mb-[2vw] text-center text-[18vw] leading-[0.8] font-extrabold tracking-tight text-transparent select-none"
        style={{
          WebkitTextStroke: '1px rgba(139, 92, 246, 0.22)',
        }}
        aria-hidden="true"
      >
        Flow
      </div>
    </footer>
  );
}
