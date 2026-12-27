# Yang-Hao Li (Mysti) — Portfolio

Static bilingual (English / Traditional Chinese) engineering portfolio built with React, TypeScript, Vite, Tailwind CSS, HTML5 Canvas, and locally bundled interactive demos.

## Featured Cases

- **AE Factory** (`/cases/ae-factory`) — Portable AI coding workflow, skill supply-chain hardening, playbook ablation & controlled paired takeover receipts, regression benchmarking, and verification speedup.
- **Q_bridge M1** (`/cases/qbridge-m1`) — Daily market digest pipeline turning 20+ public finance episodes into cited records, including an interactive 22-episode static daily reader.
- **Q_bridge M2** (`/cases/qbridge-m2`) — Strategy research lab integrating open-source backtest tooling and public Taiwan market data, featuring an interactive 843-trade backtest explorer and TradingView Lightweight Charts pivot replay.
- **ASpot · avalon-ai · WP** (`/cases/factory-testbed`) — Automation testbed for Docker Compose, GitHub Actions CI, and readable PRs under tight token budgets, with three static in-browser demos.
- **Biomedical Signals** (`/cases/biomedical-signals`) — Graduate thesis methodology walkthrough (multimodal EEG/HRV/respiration/GSR denoising, LOOCV, game-theoretic SHAP, and wearable PPG motion filtering; synthetic illustrations only, no patient data).

## Local Development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## Production Build

```bash
pnpm build
pnpm lint
```

100% static output (`dist/`, `base: '/'`) with zero backend, zero analytics, and zero external CDN dependencies.
