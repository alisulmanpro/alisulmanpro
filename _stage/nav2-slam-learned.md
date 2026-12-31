# 11 · nav2-slam-learned

> **Status: PLAN.** Nothing here is built yet. All numbers are placeholders.

**Pitch:** A simulated TurtleBot3 builds a map with SLAM Toolbox, navigates with Nav2, and uses a small PyTorch model to improve local planning. A Next.js dashboard replays every mission.

## Problem
Classic ROS 2 navigation uses hand-tuned planners. They can be slow or unsafe in tight spaces. This project asks: can a small learned component beat a tuned baseline (DWB or MPPI) on a fixed set of test missions?

## What makes it advanced
- Real ROS 2 systems work (Gazebo, Nav2, SLAM Toolbox), not just a Python toy.
- A learned PyTorch module is compared fairly against a classic baseline.
- A live bridge streams robot data to a web dashboard.
- Mission replay with seeds, so results are reproducible.

## Honest platform note
**ROS 2 needs Linux.** Use Ubuntu, WSL2, or a Docker image. On Windows or macOS without Linux, plan for Docker or WSL2 and expect extra setup time. Gazebo's GUI is heavy on the CPU; run `headless:=True` when you can. Pick Jazzy (Ubuntu 24.04) as the safe default, but **verify** the current ROS 2 distro list. The notes could not confirm newer distros.

## Architecture
```mermaid
flowchart LR
  G[Gazebo + TurtleBot3] --> N[Nav2 + SLAM Toolbox]
  N --> L[Learned module - PyTorch]
  L --> N
  N --> R[rosbridge / ROS 2 node]
  R --> F[FastAPI: WebSocket + REST]
  F --> D[(SQLite / Parquet runs)]
  F --> W[Next.js dashboard + three.js]
```
Data flow: the sim runs locally or in Docker. A bridge node sends map, pose, and metrics to FastAPI. FastAPI logs runs. The dashboard replays them.

## Tech stack
- **Robotics:** ROS 2, Gazebo (modern), Nav2, SLAM Toolbox, TurtleBot3
- **Backend:** FastAPI, PyTorch, SQLite/Parquet
- **Frontend:** Next.js + TypeScript, three.js (URDF via `urdf-loaders`)
- **Packaging:** Docker, GitHub Actions

## Cost table (all $0)
| Item | Choice | Cost |
|---|---|---|
| Training compute | CPU on laptop; free Kaggle/Colab GPU if needed (limits vary, verify) | $0 |
| Simulator | Gazebo + ROS 2 (open source) | $0 |
| Frontend hosting | Vercel Hobby (verify terms) | $0 |
| Backend hosting | None needed; sim runs locally. Optional Render free (sleeps after 15 min, ~1 min cold start) | $0 |
| Data | Self-generated sim runs | $0 |

### OPTIONAL hardware (not required)
- ESP32 or 2WD obstacle-avoiding car with ultrasonic sensor: about $30–60 (**estimate, verify**).
- An old phone as camera/IMU: $0 if you already own one.

## Datasets and simulators
| Item | License note |
|---|---|
| ROS 2, Nav2 | Open source; verify license per package |
| SLAM Toolbox | LGPL-2.1. Fine as a ROS node dependency |
| Gazebo | Open source; verify license |
| TurtleBot3 models | Verify license |
| Your own logged runs | Yours; keep them in the repo or HF Hub |

## Build plan (weekly milestones; estimates)
1. **Week 1:** Set up Ubuntu/WSL/Docker. Run the Nav2 TurtleBot3 sim launch. Record a baseline mission.
2. **Week 2:** Run SLAM Toolbox. Save a map. Switch to localization and navigate.
3. **Week 3:** Write a mission runner that logs goals, paths, collisions, and time with fixed seeds.
4. **Week 4:** Collect data. Choose the learned part (a local planner or an obstacle classifier). Train it in PyTorch.
5. **Week 5:** Plug the model into Nav2 as a plugin or a node. Compare with DWB/MPPI.
6. **Week 6:** Build the FastAPI bridge and the Next.js map/pose view.
7. **Week 7:** Add mission replay and a results page. Write tests.
8. **Week 8:** Docker image, CI, README, GIF, blog post.

## Evaluation plan
Run N missions per map with fixed seeds. Report mean and spread over seeds.

| Metric | Baseline (DWB/MPPI) | Learned | Notes |
|---|---|---|---|
| Success rate | [ ] | [ ] | |
| Time to goal (s) | [ ] | [ ] | |
| Path length (m) | [ ] | [ ] | |
| Collisions / near misses | [ ] | [ ] | |
| Planner latency p95 (ms) | [ ] | [ ] | |
| Map quality vs ground truth | [ ] | [ ] | |

Also report: ablations, failure cases, and what did not work.

## License and risk traps
- SLAM Toolbox is LGPL-2.1. Link to it; do not copy its code into your repo without checking the terms.
- Do not commit third-party robot meshes or maps without checking their licenses.
- Isaac Sim needs an RTX 4080-class GPU. Do not use it as the main stack.
- Risk: ROS 2 setup eats weeks. Pin the distro and use Docker early.
- Risk: the learned planner may lose to the baseline. Report that honestly.

## Limitations
- [Sim only; no real-robot test]
- [Tested on N maps]
- [Fill after evaluation]

## Demo checklist
- [ ] 10–20 s GIF of a mission near the top of the README
- [ ] Screen recording of the full run (Gazebo is not hosted online)
- [ ] Live dashboard link (replays of saved runs)
- [ ] "Waking up" state if the backend sleeps
- [ ] Quickstart tested from a fresh clone with `docker run`
- [ ] Results table matches code output

## Resume bullet templates
- Built a ROS 2 navigation stack (Gazebo, Nav2, SLAM Toolbox) with a PyTorch [local planner/classifier], reaching [X]% mission success vs [Y]% for [DWB/MPPI] over [N] missions.
- Cut planner p95 latency from [A] to [B] ms with [method].
- Shipped a Next.js + FastAPI dashboard replaying [N] logged runs; Dockerised so results reproduce in one command.

## Difficulty and time (estimates)
- Difficulty: **High** (ROS/Ubuntu learning curve)
- Time: **5–8 weeks** at 10–15 h/week (estimate from notes; unverified)
