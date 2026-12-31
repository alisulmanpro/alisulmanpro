# 09 – MuJoCo RL Control Dashboard

> Train robots to move with reinforcement learning, and watch training live in a web dashboard with 3D replay.

**Status:** PLAN (not built yet). **Difficulty:** Medium (estimate). **Time:** 3–5 weeks part-time; the dashboard adds about 1–2 weeks the first time (estimates, not sourced).

## Problem
Most RL portfolios show a reward curve in a notebook. Real work needs fair algorithm comparison, ablations, robustness checks, and a way to inspect what the agent actually does. This project trains control policies in MuJoCo and shows them live.

## What makes it advanced
- Compares PPO, SAC (and maybe TD3) with several seeds.
- Reward-shaping ablations and domain randomization.
- Robustness test under changed dynamics (a free "sim-to-sim gap" proxy for sim-to-real).
- Live telemetry over WebSocket, saved runs, and a three.js replay scrubber.
- Reproducible runs: pinned versions, seeds, one command.

## Architecture
```mermaid
flowchart LR
  subgraph Local_or_Kaggle
    SIM[MuJoCo + Gymnasium env] <--> SB3[Stable-Baselines3 PPO/SAC]
    SB3 --> LOG[(Runs: Parquet/SQLite + trajectories)]
  end
  SB3 -->|episode reward, state| API[FastAPI]
  API -->|WebSocket live| UI[Next.js dashboard]
  API -->|REST run metadata| UI
  LOG --> API
  UI --> TH[three.js replay + URDF loader]
  UI --> CH[Charts: reward, ablations]
```

## Tech stack
| Layer | Choice |
|---|---|
| Frontend | Next.js + TypeScript, charts, three.js, urdf-loaders (Apache-2.0) |
| Backend | FastAPI (WebSocket + REST) + PyTorch |
| RL | Stable-Baselines3 (MIT), Gymnasium (MIT) |
| Simulator | MuJoCo (Apache-2.0); CPU is enough for small envs |
| Optional | MuJoCo Playground (Apache-2.0; GPU recommended for big parallel runs) |
| Python | MuJoCo pip needs Python 3.11+; Playground 3.12+ (verify). Use a fresh venv. |

## Cost: everything is $0
| Item | Plan | Cost |
|---|---|---|
| Training compute | Laptop CPU for small envs; Kaggle/Colab free GPU for heavy runs (verify quotas) | $0 |
| Frontend hosting | Vercel Hobby (non-commercial; verify) or Cloudflare Pages | $0 |
| Backend hosting | Do not host the simulator in the cloud. Run it locally. Host only saved runs; Render free is 512 MB and sleeps (verify). | $0 |
| Replay data | Saved trajectories as static files | $0 |
| Simulator and assets | Open source | $0 |

### OPTIONAL hardware (not needed)
No hardware is needed. If you later want a real-world step, a cheap robot is optional, approx. $30–60 (estimate, verify). Not part of the plan.

## Datasets and simulators
- No dataset needed. Environments come from Gymnasium MuJoCo tasks (MIT) and MuJoCo (Apache-2.0; docs CC BY 4.0).
- Robot model files: check each model's license (verify license) before you commit them.
- Prefer MuJoCo over PyBullet for new work (PyBullet's tracker is closed; zlib license).

## Build plan (weekly milestones)
1. **Week 1:** Repo, pinned env, CI. Train PPO on one easy env. Log seeds.
2. **Week 2:** Add SAC and a harder env. Multi-seed runner. Save trajectories.
3. **Week 3:** FastAPI WebSocket for live reward and state. Next.js live chart.
4. **Week 4:** three.js replay with URDF loader, scrubber, run browser. Ablations (reward terms, domain randomization).
5. **Week 5:** Robustness test with changed mass/friction. Eval report, README, GIF, deploy static replay.

## Evaluation plan
Use at least [N] seeds and report mean and spread. Evaluate with a fixed set of episodes.

| Algorithm | Env | Mean return | Std (seeds) | Success rate | Train steps | Wall time |
|---|---|---|---|---|---|---|
| PPO | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| SAC | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |

| Ablation / perturbation | Mean return | Success rate |
|---|---|---|
| No reward term [x] | [ ] | [ ] |
| Domain randomization on | [ ] | [ ] |
| Mass/friction +[x]% | [ ] | [ ] |

Also report: sample efficiency curves, dashboard stream latency, failure episode clips.

## License and risk traps
- MuJoCo model assets can have their own licenses. Verify each.
- Single-seed results are misleading. Use several seeds.
- Evaluating on training episodes inflates numbers.
- Do not host long sim jobs on free web hosts. They sleep and have little RAM.
- Vercel Hobby is non-commercial; fine for a portfolio, verify terms.
- Do not claim "sim-to-real" without hardware. Say "sim-to-sim robustness".
- Do not invent numbers. Leave blanks until measured.

## Limitations (fill in after testing)
- [ ] Envs where training failed or was unstable
- [ ] Seeds that diverged
- [ ] Reward hacking found
- [ ] No real-robot validation

## Demo checklist
- [ ] Live dashboard URL with prerecorded runs (works without a running sim)
- [ ] Short GIF of live training stream plus replay
- [ ] Video of the trained policy
- [ ] One-command train and eval, tested from fresh clone
- [ ] Results tables match code output
- [ ] Failure section written

## Resume bullet templates
- Trained [PPO/SAC] control policies in MuJoCo with Stable-Baselines3, reaching [X] mean return vs [Y] baseline over [N] seeds on [env].
- Built a live dashboard (FastAPI WebSocket, Next.js, three.js) streaming training telemetry at [X] ms latency with trajectory replay.
- Ran [N] reward and randomization ablations; [change] improved robustness by [Δ] under [perturbation].
- Open-sourced a reproducible pipeline ([link]) with one-command train/eval.
