# 17 · Flow-Matching Generator

> A small flow-matching (rectified-flow) image generator trained from scratch, with an interactive Next.js sampler for steps, guidance and solver choice.

**Status:** PLAN (not built yet). All numbers below are empty placeholders.
**Difficulty:** Advanced. **Estimated time:** 7–9 weeks part-time (estimate, verify against your pace).

## Problem
Generative models look like black boxes. Plain "DDPM on CIFAR-10" posts are everywhere and do not stand out. This project builds a modern flow-matching model on a small dataset and makes its sampling choices visible and testable.

## What makes it advanced
- You write the training objective, the U-Net (or small DiT), EMA and classifier-free guidance (CFG).
- You compare samplers (Euler, Heun, DDIM-style) and step counts.
- You report **FID on a fixed number of samples** and show quality vs. step count.
- You stream intermediate denoising frames from FastAPI to the browser.
- The notes say GANs are out of fashion. Diffusion/flow-matching with a clear twist is a stronger choice.

## Architecture
```mermaid
flowchart LR
  A[Dataset 64x64] --> B[Flow-matching training<br/>Kaggle/Colab GPU]
  B --> C[EMA checkpoint]
  C --> D[Export: ONNX or PyTorch CPU]
  U[Next.js sampler UI<br/>steps, CFG, seed, solver] --> E[FastAPI /sample SSE]
  E --> D
  D --> F[Intermediate frames]
  F --> E --> U
  B --> G[MLflow metrics: loss, FID]
```

## Tech stack
- **Model/training:** Python, PyTorch, mixed precision, EMA, CFG with label dropout.
- **Serving:** FastAPI with Server-Sent Events (SSE) for frame streaming.
- **Frontend:** Next.js + TypeScript, sliders for steps / guidance scale / seed, frame viewer.
- **Metrics:** FID (library choice: verify), MLflow or W&B free tier.
- **Dev:** Docker, pytest (shape and determinism tests), GitHub Actions.

## Cost table (everything $0)
| Item | Choice | Cost | Note |
|---|---|---|---|
| Training compute | Kaggle GPU (about 30 h/week, 12 h sessions) | $0 | Notes estimate 6–15 GPU-hours total (unverified). |
| Backup compute | Colab free T4 / Lightning free credits (about 15/month) | $0 | Limits vary; Lightning figures are third-party. |
| Inference | CPU on Render free, small model | $0 | Cold start about 1 min. A GPU is not needed if the model is small (verify speed). |
| Optional GPU demo | HF ZeroGPU | $0 | 5 min/day free quota; needs Gradio Space; verify current rules. |
| Frontend hosting | Vercel Hobby | $0 | Verify non-commercial terms. |
| Data | Oxford Flowers / CelebA 64x64 | $0 | See licenses. |

## Datasets and licenses
| Dataset | Use | License note |
|---|---|---|
| Oxford Flowers (102) | Main, small and clean | Verify license. |
| CelebA 64x64 | Optional | Verify terms; notes flag CelebA terms as unchecked. Faces raise privacy risk. |
| CIFAR-10 | Sanity check only | Verify license. |
Names come from general knowledge in the notes. Prefer Flowers to avoid face data.

## Build plan
- **Week 1:** Repo, Docker, CI. Data loader. Implement the flow-matching loss and a tiny model; overfit one batch.
- **Week 2:** Train a small run on CIFAR-10 as a sanity check. Add EMA, mixed precision, checkpoint/resume.
- **Week 3:** Switch to Flowers at 64x64. Add class conditioning and CFG (label dropout).
- **Week 4:** Main training run on Kaggle. Log samples and loss each epoch.
- **Week 5:** Implement samplers (Euler, Heun, one more). Run step-count and guidance sweeps.
- **Week 6:** Compute FID on [N] fixed samples for each setting. Run ablations (EMA on/off, CFG scale).
- **Week 7:** FastAPI `/sample` with SSE frames. Measure CPU time per sample.
- **Week 8:** Next.js sampler UI: sliders, live frames, side-by-side solver compare.
- **Week 9:** Deploy, README results, GIF, blog post, model card.

## Evaluation plan
| Setting | Steps | CFG scale | FID ([N] samples) | Time/sample (CPU, s) |
|---|---|---|---|---|
| Euler | [ ] | [ ] | [ ] | [ ] |
| Heun | [ ] | [ ] | [ ] | [ ] |
| Other solver | [ ] | [ ] | [ ] | [ ] |
| EMA off (ablation) | [ ] | [ ] | [ ] | [ ] |

| Other metric | Value |
|---|---|
| Train GPU-hours | [ ] |
| Parameters | [ ] |
| Precision/recall for generative models (optional) | [ ] |
| Nearest-neighbor check vs. train set (memorization) | [ ] |
Fix the seed and sample count for every FID. Show a grid of samples and failures.

## License and risk traps
- Face datasets (CelebA) carry privacy and terms risk. Verify before a public demo.
- Do not claim "state of the art". Small models give weak FID.
- FID depends on sample count and feature network. State both.
- Memorization: check that samples are not copies of training images.
- Free GPU sessions end. Save checkpoints often (Kaggle 12 h cap).
- A "DDPM from scratch" copy is common. Differentiate with sampler and CFG analysis.

## Limitations (fill in after building)
- [Resolution and dataset size]
- [Failure modes in samples]
- [FID reliability at small N]

## Demo checklist
- [ ] Live link works; shows a "waking up" state
- [ ] Sliders change steps, guidance and seed
- [ ] Denoising frames stream in the browser
- [ ] GIF in README; sample grid image
- [ ] FID table filled with real numbers
- [ ] Model card and data card
- [ ] Quickstart tested from a fresh clone

## Resume bullets (replace brackets with your measured numbers)
- Implemented a flow-matching generator with EMA and classifier-free guidance in PyTorch; trained on [dataset] in [N] free GPU-hours, FID [X] at [S] steps ([N] samples).
- Compared [K] ODE solvers and step counts; [solver] matched FID within [Δ] using [fewer] steps.
- Built a FastAPI SSE sampler and Next.js UI streaming denoising frames; [t] s per sample on a free CPU host ([link]).
- Ran memorization and ablation checks that found [finding].
