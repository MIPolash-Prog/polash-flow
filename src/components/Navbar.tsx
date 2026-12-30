import { useEffect, useState } from 'react';
import { ArrowRight, Menu, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#features', label: t.nav.features },
    { href: '#how', label: t.nav.how },
    { href: '#demo', label: t.nav.demo },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#testimonials', label: t.nav.testimonials },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 transition-all duration-300 sm:px-6 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div
          className={`pointer-events-none absolute inset-0 border-b transition-opacity duration-300 ${
            scrolled ? 'border-white/10 bg-[#05060f]/80 opacity-100 backdrop-blur-xl' : 'opacity-0'
          }`}
          aria-hidden="true"
        />

        <a href="#home" className="group relative flex items-center gap-2.5" aria-label={t.brandName}>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/30 transition-transform duration-300 group-hover:rotate-[15deg] group-hover:scale-110">
            <Sparkles className="h-4.5 w-4.5 text-white" />
          </span>
          <span className="text-[17px] font-bold tracking-tight text-white">
            Polash <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Flow</span>
          </span>
        </a>

        <nav className="relative hidden items-center gap-7 text-sm font-medium text-slate-400 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex h-9 items-center rounded-full border border-white/10 bg-white/5 px-3.5 text-[13px] font-semibold text-slate-200 backdrop-blur transition hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white"
            aria-label={lang === 'en' ? 'বাংলায় দেখুন' : 'View in English'}
          >
            {lang === 'en' ? 'বাংলা' : 'EN'}
          </button>
          <a
            href="#cta"
            className="group hidden h-9 items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 text-[13px] font-semibold text-white shadow-lg shadow-violet-500/30 transition-all hover:scale-[1.03] hover:shadow-violet-500/50 active:scale-[0.98] sm:inline-flex"
          >
            {t.nav.cta}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 backdrop-blur transition md:hidden"
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="mx-4 rounded-3xl border border-white/10 bg-[#0a0b1e]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
          aria-label="Mobile"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cta"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-3 text-sm font-semibold text-white"
          >
            {t.nav.cta} <ArrowRight className="h-4 w-4" />
          </a>
        </nav>
      )}
    </header>
  );
}
