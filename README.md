# ScopeCraft — Project Estimator & Technical Brief Builder

A local-first freelance project estimator and technical brief (ТЗ) configurator built with React, TypeScript, Vite, and Tailwind CSS.

**Live demo:** [ilyakhudoeshkogit.github.io/scopecraft-estimator](https://ilyakhudoeshkogit.github.io/scopecraft-estimator/)

## Features

- **4 Freelance Project Presets:** Landing Page / Promo Site, Web App / Mini-CRM, Telegram / AI Bot & Automation, and Corporate Portal / SPFx Web Part.
- **Interactive Scope Engine:** Toggleable feature modules with min–max hour ranges, category tags, and custom line items.
- **Live Pricing & Timeline Calculator:** Multi-currency support (`USD`, `EUR`, `BYN`, `RUB`) with proportional rate conversion, editable hourly rate, complexity tier (`MVP`, `Standard`, `Enterprise`), urgency tier (`Relaxed`, `Standard`, `Rush`), and exact `30% / 40% / 30%` milestone split with zero rounding drift.
- **Technical Brief (ТЗ) Builder & Export:** Live formatted brief preview with Print / Save PDF (`@media print`), Copy Markdown, Download `.md`, and Download `.json`.
- **Local-First Persistence & Bilingual UI:** Strict `localStorage` schema validation with length/range clamping, corrupt-storage guard, RU / EN switch, and Light / Dark Nordic mint-teal theme.
- **Zero External Requests:** 100% static client-side app with strict Content Security Policy and no third-party APIs or font CDNs.

## Tech Stack

- React 19 + TypeScript 5
- Vite 7 + Tailwind CSS 4
- Lucide React icons
- Vitest for unit testing
- GitHub Actions automated build, test, lint, and GitHub Pages deployment

## Local Development

```bash
npm ci
npm run dev
```

## Verification Scripts

```bash
npm run lint
npm test
npm run build
```

## License

MIT — Copyright (c) 2026 Ilya Khudoeshko. See [LICENSE](./LICENSE).
