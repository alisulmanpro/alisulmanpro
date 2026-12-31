# 12 · path-planning-benchmark

> **Status: PLAN.** Nothing here is built yet. All numbers are placeholders.

**Pitch:** A fair benchmark of A*, RRT*, and PRM, plus a learned heuristic, with an interactive visualizer that runs in the browser.

## Problem
Planning papers and tutorials show one pretty path. They rarely compare planners on the same maps, seeds, and time budgets. This project builds one fair test bench and shows when each planner wins.

## What makes it advanced
- Three planner families (graph search, sampling, roadmap) written and tested side by side.
- A learned heuristic (PyTorch) that guides A* or RRT*, tested against the classic one.
- Reproducible runs: fixed seeds, fixed budgets, same scenarios.
- Planners run in the browser, so the demo costs nothing to host.

## Architecture
```mermaid
flowchart LR
  S[Scenario generator: 2D maps + MuJoCo/PyBullet arm] --> P[Planners: A*, RRT*, PRM]
  M[Learned heuristic - PyTorch] --> P
  P --> B[Benchmark runner]
  B --> DB[(Results: Parquet/SQLite)]
  DB --> F[FastAPI]
  F --> W[Next.js + TypeScript dashboard]
  W --> V[Client-side planner visualizer - canvas / three.js]
```
Data flow: the runner writes results. FastAPI serves them. The web app plots them. A TypeScript port of the planners runs live in the browser.

## Tech stack
- **Planners/ML:** Python, NumPy, PyTorch
- **Simulation (optional arm demo):** MuJoCo or PyBullet
- **Backend:** FastAPI, SQLite/Parquet
- **Frontend:** Next.js + TypeScript, canvas or three.js
- **Packaging:** Docker, GitHub Actions

## Cost table (all $0)
| Item | Choice | Cost |
|---|---|---|
| Training compute | CPU is enough for a small heuristic; Kaggle/Colab GPU optional (limits vary, verify) | $0 |
| Hosting (frontend) | Vercel Hobby (verify terms) or static host | $0 |
| Hosting (backend) | Render free: sleeps after 15 min, ~1 min cold start. Or skip it: ship results as static JSON | $0 |
| Data | Generated maps; public grid maps (verify license) | $0 |

No hardware needed.

## Datasets and simulators
| Item | License note |
|---|---|
| Generated 2D maps (your code) | Yours |
| Public grid-map benchmarks (e.g. MovingAI) | Verify license |
| MuJoCo | Apache-2.0 (source), per the notes |
| PyBullet / Bullet | zlib. Tracker closed, low-maintenance signal. Prefer MuJoCo |
| urdf-loaders (three.js) | Apache-2.0 |

## Build plan (weekly milestones; estimates)
1. **Week 1:** Scenario format, map generator, collision check. Write A* and tests.
2. **Week 2:** Write RRT* and PRM. Add the benchmark runner with seeds and time budgets.
3. **Week 3:** Generate training data from solved scenarios. Train the learned heuristic. Check it is admissible-ish, or state clearly that it is not.
4. **Week 4:** Compare classic vs learned on held-out maps. Run ablations.
5. **Week 5:** Build the Next.js visualizer: draw maps, step through planners, show the search tree.
6. **Week 6:** Results dashboard, optional arm demo, Docker, CI, README, GIF.

## Evaluation plan
Use held-out maps never seen in training. Report mean and spread over seeds.

| Planner | Success rate | Path cost | Time to first path (ms) | Nodes expanded | Memory |
|---|---|---|---|---|---|
| A* (classic) | [ ] | [ ] | [ ] | [ ] | [ ] |
| A* + learned heuristic | [ ] | [ ] | [ ] | [ ] | [ ] |
| RRT* | [ ] | [ ] | [ ] | [ ] | [ ] |
| PRM | [ ] | [ ] | [ ] | [ ] | [ ] |

Also report: map difficulty slices (open, maze, narrow gaps), path-cost vs time curves, and failure cases.

## License and risk traps
- Check the license of every public map set before you redistribute it.
- Leakage risk: do not test the learned heuristic on maps from its training set.
- A learned heuristic can break A* optimality. Say so in the README.
- Risk: classic A* may win. Report that honestly.
- Python and TypeScript planners must give matching results. Test this.

## Limitations
- [2D focus; arm demo limited to N joints]
- [Static obstacles only]
- [Fill after evaluation]

## Demo checklist
- [ ] Live visualizer link (works without a backend)
- [ ] 10–20 s GIF of planners racing on one map
- [ ] Results page with the table above filled by code, not by hand
- [ ] `make bench` reproduces the table from a fresh clone
- [ ] CI green; tests for each planner

## Resume bullet templates
- Implemented A*, RRT*, and PRM and benchmarked them on [N] maps; a PyTorch learned heuristic cut nodes expanded by [X]% vs [baseline] at [Y]% path-cost change.
- Built a browser visualizer in Next.js + TypeScript that runs planners client-side, deployed free at [link].
- Wrote a reproducible harness (seeds, budgets, CI) so one command regenerates all [N] results.

## Difficulty and time (estimates)
- Difficulty: **Medium**
- Time: **2–3 weeks** by the notes' estimate for the core; **about 6 weeks** with learned heuristic and dashboard (estimate; verify against your pace)
