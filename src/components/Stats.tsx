import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

function CountUp({ to, decimals, suffix }: { to: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1600, 1);
          setValue(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref}>
      {value.toFixed(decimals)}
      <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  const { t } = useLanguage();

  return (
    <section id="stats" className="relative border-y border-white/[0.06] bg-white/[0.015] py-12 sm:py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4">
        {t.stats.items.map((item) => (
          <div key={item.label} className="group text-center sm:text-left">
            <p className="text-3xl font-extrabold tracking-tight text-white transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-4xl">
              <CountUp to={item.value} decimals={item.decimals} suffix={item.suffix} />
            </p>
            <p className="mt-1.5 text-sm text-slate-400">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
