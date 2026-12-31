# 10 – Imitation Pick-and-Place (LeRobot)

> Teach a simulated robot arm to pick and place from demonstrations, using ACT and Diffusion policies.

**Status:** PLAN (not built yet). **Difficulty:** High (estimate). **Time:** 6–10 weeks part-time (estimate, unsourced).

## Problem
Hand-coding robot motion does not scale. Imitation learning learns a policy from demonstrations, often from camera images. This project trains and compares ACT and Diffusion policies in simulation and shows success rates per checkpoint.

## What makes it advanced
- Visuomotor policies (camera in, actions out), not only state-based RL.
- Two policy families compared: ACT and Diffusion.
- Uses the LeRobot framework (Apache-2.0) and its dataset format on the Hugging Face Hub.
- Evaluation by many episodes with fixed seeds, per checkpoint.
- Dashboard showing camera frames, actions and success rate.

## Architecture
```mermaid
flowchart LR
  D[Sim demos: LeRobot dataset] --> TR[Train ACT / Diffusion on Kaggle/Colab GPU]
  TR --> CK[(Checkpoints on HF Hub)]
  CK --> EVAL[lerobot-eval in simulation, N episodes]
  EVAL --> R[(Results + rollout videos)]
  R --> API[FastAPI]
  API -->|REST + WebSocket| UI[Next.js dashboard]
  UI --> V[Video, frames, success per checkpoint]
  UI --> T[three.js trajectory view]
```

## Tech stack
| Layer | Choice |
|---|---|
| Frontend | Next.js + TypeScript, video player, charts, three.js |
| Backend | FastAPI + PyTorch (serves stored rollouts; runs short evals locally) |
| Robot learning | LeRobot (Apache-2.0): ACT, Diffusion Policy |
| Simulation | A LeRobot-supported sim benchmark (notes list LIBERO and MetaWorld via `lerobot-eval`) or MuJoCo (Apache-2.0); verify exact env support |
| Hosting of assets | HF Hub (datasets, checkpoints) |

## Cost: everything is $0
| Item | Plan | Cost |
|---|---|---|
| Training compute | Kaggle free GPU (about 30 h/week, verify); Colab free as backup. Start with small data and short runs. | $0 |
| Frontend hosting | Vercel Hobby (non-commercial; verify) or Cloudflare Pages | $0 |
| Backend hosting | Serve stored results only; Render free sleeps and has 512 MB (verify) | $0 |
| Datasets / checkpoints | Public HF Hub datasets or self-recorded sim demos | $0 |
| Simulator | Open source | $0 |

### OPTIONAL hardware (not needed)
LeRobot lists the SO-101 as a low-cost arm. A real arm is optional, approx. $100–250 (estimate, verify price). Not required. The plan works fully in simulation.

## Datasets and simulators
- LeRobot code: Apache-2.0.
- Sim demo datasets on the HF Hub: verify license on each dataset card.
- LIBERO and MetaWorld benchmarks: verify license of each.
- Self-made demos (scripted or teleoperated in sim): you own them. Best for a distinct project.
- Note: MuJoCo Playground has a pick-cube task with a wrist-camera variant, useful as a reference (Apache-2.0).

## Build plan (weekly milestones)
1. **Weeks 1–2:** Fresh venv, install LeRobot, run its sim eval on a released checkpoint. Read the dataset format.
2. **Weeks 3–4:** Choose the task. Collect or download demos. Inspect data quality.
3. **Weeks 5–6:** Train ACT on Kaggle. Save checkpoints. Run a first eval.
4. **Weeks 7–8:** Train Diffusion Policy. Compare ACT vs Diffusion. Ablate data amount and camera setup.
5. **Week 9:** Dashboard: rollout videos, success vs checkpoint, failure clips.
6. **Week 10:** Error analysis, README, GIF, model cards, deploy.

## Evaluation plan
Use a fixed set of [N] evaluation episodes with different seeds. Never evaluate on training demos.

| Policy | Demos used | Success rate | Mean steps to finish | Inference time (ms) | Train time |
|---|---|---|---|---|---|
| ACT | [ ] | [ ] | [ ] | [ ] | [ ] |
| Diffusion | [ ] | [ ] | [ ] | [ ] | [ ] |

| Ablation | Success rate |
|---|---|
| Fewer demos ([x]) | [ ] |
| No wrist camera | [ ] |
| Object position shifted | [ ] |

Also report: success per checkpoint, confidence interval, categorized failures (missed grasp, drop, wrong place).

## License and risk traps
- Check each dataset card and benchmark license. Do not assume.
- Python version limits: LeRobot/Playground need recent Python (verify). Use a fresh venv.
- Free GPU sessions are time-limited. Save checkpoints often.
- Small eval counts give noisy success rates. Use enough episodes.
- Sim success does not mean real-world success. Do not claim it.
- If you add an optional arm, do not mix real and sim numbers in one table.
- Do not invent numbers. Leave blanks until measured.

## Limitations (fill in after testing)
- [ ] Tasks and objects not covered
- [ ] Sensitivity to camera and lighting
- [ ] Failure modes of each policy
- [ ] No real-robot validation (unless you add the optional arm)

## Demo checklist
- [ ] Live dashboard URL with stored rollouts
- [ ] 10–20 s GIF: robot picks and places
- [ ] Side-by-side video: ACT vs Diffusion, success and failure
- [ ] One-command eval from a published checkpoint, tested from fresh clone
- [ ] Results tables match code output
- [ ] Dataset and model cards linked

## Resume bullet templates
- Trained ACT and Diffusion policies with LeRobot on [N] simulated demonstrations, reaching [X]% success over [M] episodes vs [Y]% for [baseline].
- Built a dashboard (FastAPI, Next.js, three.js) showing rollouts and success per checkpoint across [K] checkpoints.
- Ran ablations on demo count and camera setup; [change] moved success by [Δ] points.
- Released checkpoints and dataset card on Hugging Face ([link]) with a one-command eval.
