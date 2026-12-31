# 20 · MLOps Drift Loop

> A forecasting service with conformal prediction intervals, drift detection, a model registry and CI quality gates. You inject drift and show the alerts fire.

**Status:** PLAN (not built yet). All numbers below are empty placeholders.
**Difficulty:** Advanced. **Estimated time:** 7–9 weeks part-time (estimate, verify against your pace).

## Problem
Models decay after deployment. Most portfolios stop at a trained model. This project closes the loop: forecast with calibrated uncertainty, detect drift, retrain, and block bad models in CI.

## What makes it advanced
- **MAPIE** conformal prediction gives intervals with a coverage target.
- **River** (online drift, e.g. ADWIN) and **Evidently** (reports) detect drift.
- **MLflow** registry versions and promotes models.
- **GitHub Actions** gates block a model if coverage or error is worse than a threshold.
- You **inject drift on purpose** and show the alert, retrain and recovery. The notes list this as a stronger hiring signal.
- It combines MLOps with a modeling task, as the notes recommend for a flagship.

## Architecture
```mermaid
flowchart LR
  A[Time-series data] --> B[Train LightGBM quantile + MAPIE]
  B --> C[MLflow registry: staging/prod]
  C --> D[FastAPI /forecast /health]
  S[Stream replay + injected drift] --> D
  D --> M[River ADWIN + Evidently report]
  M -->|drift alert| R[Retrain job]
  R --> B
  P[Pull request] --> G[GitHub Actions gates:<br/>tests, coverage, MAE]
  G --> C
  U[Next.js: fan chart, coverage monitor,<br/>drift timeline] --> D
```

## Tech stack
- **Modeling:** Python, LightGBM (quantile), MAPIE (1.6.0, Oct 2026, BSD-3), optional statsforecast/sktime (verify).
- **Drift:** River (0.27.0, Nov 2026, needs Python 3.11+), Evidently (0.7.23, Sep 2026, Apache-2.0; API changes across minors, pin it).
- **MLOps:** MLflow (3.19.0, Dec 2026), optional DVC (not checked, verify).
- **Backend:** FastAPI (`/forecast`, `/drift`, `/metrics`, SSE stream).
- **Frontend:** Next.js + TypeScript fan chart, coverage gauge, drift timeline.
- **CI:** GitHub Actions. Docker.

## Cost table (everything $0)
| Item | Choice | Cost | Note |
|---|---|---|---|
| Training compute | Local CPU / GitHub Actions runner | $0 | Notes estimate 1–4 hours for time-series models (unverified). Check Actions free minutes (verify). |
| Backend hosting | Render free | $0 | Spins down after 15 min; cold start about 1 min. Ephemeral disk, so store artifacts elsewhere. |
| Frontend hosting | Vercel Hobby | $0 | Verify non-commercial terms. |
| Metadata DB | Neon free Postgres | $0 | 1 GB; avoid Render free Postgres (expires in 30 days). |
| Tracking/registry | MLflow with SQLite; artifacts in repo or HF Hub | $0 | MLflow has no free hosting; keep it local or in CI artifacts. |
| Data | Public time-series | $0 | See licenses. |

## Datasets and licenses
| Dataset | Use | License note |
|---|---|---|
| ETT / Electricity / UCI energy load | Main forecast data | Verify license. |
| M4 / M5 (optional) | Benchmark | Verify license (M5 is on Kaggle; check terms). |
| NAB or credit-card fraud (ULB) | Optional stream anomaly test | Notes report ODbL for fraud data on Kaggle; verify. |
Names are from general knowledge in the notes; no license page was checked.

## Build plan
- **Week 1:** Repo, Docker, CI skeleton. Load data. Build naive and seasonal-naive baselines. Define a time-ordered split (no leakage).
- **Week 2:** LightGBM quantile model. Add MAPIE conformal intervals. Measure empirical coverage.
- **Week 3:** FastAPI `/forecast`. Log runs to MLflow. Register models; use stages/aliases (check current MLflow API).
- **Week 4:** Stream simulator that replays data and **injects drift** (level shift, variance change, seasonality break).
- **Week 5:** River ADWIN on errors and features; Evidently drift report. Tune alert thresholds; measure detection delay and false alarms.
- **Week 6:** Retrain job triggered by alert. Re-calibrate conformal intervals. Compare models before promotion.
- **Week 7:** GitHub Actions gates: unit tests, coverage within tolerance, error not worse than the current model. Show a failing PR that gets blocked.
- **Week 8:** Next.js dashboard: fan chart, coverage monitor, drift timeline, "waking up" state.
- **Week 9:** Deploy, README results, GIF of the drift demo, blog post.

## Evaluation plan
| Model | MAE / MASE | Pinball loss | Coverage at [90]% target | Interval width |
|---|---|---|---|---|
| Seasonal naive | [ ] | [ ] | [ ] | [ ] |
| LightGBM point | [ ] | n/a | n/a | n/a |
| LightGBM + MAPIE | [ ] | [ ] | [ ] | [ ] |

| Drift experiment | Value |
|---|---|
| Drift type injected | [ ] |
| Detection delay (steps) ADWIN / Evidently | [ ] |
| False alarms per [N] steps | [ ] |
| Coverage before drift / during / after retrain | [ ] / [ ] / [ ] |
| Error before / after retrain | [ ] / [ ] |
| CI gate: PRs blocked / passed | [ ] / [ ] |
| API p95 latency (ms) | [ ] |
Include simple baselines honestly; the notes warn that simple baselines often win.

## License and risk traps
- Conformal coverage assumes exchangeability. Drift breaks it. Say so and show it.
- Use time-ordered splits. Random splits leak the future.
- Evidently API changes between versions. Pin it and test the import in CI.
- Render free disk is ephemeral. Do not store the registry there.
- MLflow is not hosted for free. Do not claim a live registry unless you host it (verify options).
- Check GitHub Actions free-minute limits before heavy jobs.
- Check dataset terms before publishing derived data.

## Limitations (fill in after building)
- [Injected drift is synthetic, not real production drift]
- [Retrain trigger thresholds tuned on one dataset]
- [Single-series vs. many-series scale]

## Demo checklist
- [ ] Live link; "waking up" state
- [ ] One-click "inject drift" button; alert shows
- [ ] Coverage falls, then recovers after retrain
- [ ] Screenshot of a blocked PR in the README
- [ ] Results tables filled with real numbers
- [ ] Quickstart tested from a fresh clone; CI green

## Resume bullets (replace brackets with your measured numbers)
- Built a forecasting service with MAPIE conformal intervals reaching [X]% coverage at a [90]% target on [dataset].
- Injected [drift type] and detected it in [N] steps with River/Evidently ([F] false alarms); retraining restored coverage to [Y]%.
- Added MLflow registry and GitHub Actions gates that blocked [N] regressing models.
- Deployed FastAPI and Next.js on free tiers ([link]); p95 latency [ms].
