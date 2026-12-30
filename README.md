# Polash Flow

AI automation for calm teams — chat, workflows, reports and integrations
in English, বাংলা and Banglish. Dark violet landing page with a working
interactive demo, monthly/yearly pricing toggle, animated stats and a
full English ⇄ বাংলা language switch (saved on this device).

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Structure

- `src/App.tsx` — page composition (Navbar → Footer)
- `src/context/LanguageContext.tsx` — EN/BN translations + provider
- `src/components/` — Navbar, Hero, Stats, Features, HowItWorks, Demo,
  Pricing, Testimonials, CTA, Footer
