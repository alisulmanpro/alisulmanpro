# 19 · Causal Uplift Engine

> Predict who is *changed* by a treatment (not who will convert anyway), then simulate budget policies on a dashboard.

**Status:** PLAN (not built yet). All numbers below are empty placeholders.
**Difficulty:** Advanced. **Estimated time:** 6–8 weeks part-time (estimate, verify against your pace).

## Problem
A normal model predicts who will buy. A business wants to know who will buy **because** of an ad or email. Targeting the wrong people wastes budget. Uplift modeling estimates the treatment effect per person.

## What makes it advanced
- It uses causal inference, which is rare in junior portfolios (judgment in the notes, not measured).
- You compare several CATE/uplift learners (T-, S-, X-learner, causal forest, DR-learner) with **EconML**.
- You evaluate with **Qini and uplift curves**, not accuracy.
- You use **DoWhy** for the causal graph, refutation tests and sensitivity checks.
- You build a **policy simulator**: budget slider to expected incremental conversions.

## Architecture
```mermaid
flowchart LR
  A[Criteo Uplift / Hillstrom] --> B[Clean + RCT checks<br/>balance, propensity]
  B --> C[Learners: EconML + LightGBM]
  C --> D[Model artifacts]
  B --> E[DoWhy: graph, refuters]
  D --> F[FastAPI /score /policy]
  F --> G[Qini + policy curves]
  U[Next.js dashboard<br/>budget slider, segments] --> F
  G --> U
```

## Tech stack
- **Modeling:** Python, EconML (0.17.1, Nov 2026, MIT), DoWhy (0.14, Nov 2025, MIT; slower release pace), LightGBM, scikit-learn. CausalML optional (verify).
- **Backend:** FastAPI.
- **Frontend:** Next.js + TypeScript, charts for Qini curve and policy simulator.
- **Tracking:** MLflow (local).
- **Dev:** Docker, pytest, GitHub Actions. Pin versions in `requirements.txt`.

## Cost table (everything $0)
| Item | Choice | Cost | Note |
|---|---|---|---|
| Training compute | Local CPU or Kaggle/Colab CPU | $0 | Tree models; no GPU needed (judgment). Large data may need a sample. |
| Backend hosting | Render free | $0 | Cold start about 1 min; memory unlisted, keep artifacts small. |
| Frontend hosting | Vercel Hobby | $0 | Verify non-commercial terms. |
| Metadata DB (optional) | Neon free Postgres | $0 | 1 GB storage, scale-to-zero. |
| Data | Criteo Uplift, Hillstrom | $0 | See licenses. |

## Datasets and licenses
| Dataset | Use | License note |
|---|---|---|
| Criteo Uplift (large ad RCT) | Main | Reported CC BY-NC-SA in the notes. **Verify.** Non-commercial: fine for a portfolio, not for a product. |
| Hillstrom email (MineThatData) | Small, fast iteration | Verify terms. |
Neither license was checked in the research notes. Read the official pages and quote them in the README.

## Build plan
- **Week 1:** Repo, Docker, CI. Load Hillstrom. Check randomization (covariate balance). Define treatment, outcome, split.
- **Week 2:** Baselines: random targeting, "propensity to buy" model. Build the Qini/uplift evaluation code and test it.
- **Week 3:** Implement T-, S-, X-learner with LightGBM; add EconML causal forest / DR-learner.
- **Week 4:** Scale to a Criteo sample. Tune on a validation split. Log to MLflow.
- **Week 5:** DoWhy: causal graph, refutation tests (placebo, random common cause), sensitivity notes.
- **Week 6:** Policy simulator logic: rank by score, treat top-k, estimate incremental conversions and cost per incremental conversion with confidence intervals (bootstrap).
- **Week 7:** FastAPI `/score`, `/policy`. Next.js dashboard with budget slider and segment view.
- **Week 8:** Deploy, tests, model card, README results, GIF, blog post.

## Evaluation plan
Use a held-out RCT split. Never evaluate on the training rows.
| Method | Qini coeff. / AUUC | Uplift@[10]% | Notes |
|---|---|---|---|
| Random targeting | [ ] | [ ] | |
| Propensity-to-buy (non-causal) | [ ] | [ ] | |
| S-learner | [ ] | [ ] | |
| T-learner | [ ] | [ ] | |
| X-learner | [ ] | [ ] | |
| Causal forest / DR | [ ] | [ ] | |

| Other metric | Value |
|---|---|
| Incremental conversions at [budget] (95% CI) | [ ] |
| Cost per incremental conversion | [ ] |
| DoWhy refutation results | [ ] |
| Covariate balance (SMD) | [ ] |
| API p95 latency (ms) | [ ] |

## License and risk traps
- Criteo license is reported non-commercial. Verify and state it.
- Uplift scores are noisy. Show confidence intervals, not point claims.
- Outcomes are conversions in a past RCT. Do not claim real revenue gains.
- Targeting people with models can be unfair. Add a note on fairness and consent.
- Data is large. Use a documented sample and say how it was drawn.
- DoWhy refuters do not prove causality. Say what they cannot show.

## Limitations (fill in after building)
- [Only one RCT; no external validity check]
- [Features are anonymized, so little interpretability]
- [Simulator assumes a fixed treatment cost]

## Demo checklist
- [ ] Live link; "waking up" state
- [ ] Budget slider changes the curve
- [ ] Qini curve with all methods
- [ ] Results tables filled with real numbers and CIs
- [ ] Data license section matches official pages
- [ ] Quickstart tested from a fresh clone

## Resume bullets (replace brackets with your measured numbers)
- Built an uplift modeling pipeline (EconML, LightGBM) on [N] RCT rows; [learner] reached Qini [X] vs. [Y] for a propensity baseline.
- Ran DoWhy refutation and balance checks; found [finding].
- Shipped a FastAPI policy simulator and Next.js dashboard estimating [Z] incremental conversions at [budget] ([CI]).
- Pinned dependencies and added CI with [tests] and an evaluation check.
