# 15 · compression-pipeline

> **Status: PLAN.** Nothing here is built yet. All numbers are placeholders.

**Pitch:** Shrink one model with pruning, distillation, and quantization, then compare accuracy, latency, and size in a live trade-off dashboard.

## Problem
Big models are hard to run on cheap hardware. Teams need to know how much accuracy they lose for each gain in speed and size. This project measures that on one model, with honest numbers.

## What makes it advanced
- Three compression methods, alone and combined.
- Real measurements: accuracy, latency (p50/p95), size, memory.
- Models served side by side (FP32, pruned, distilled, INT8) with ONNX Runtime.
- A Pareto chart and a live A/B inference page.
- The pipeline is one command and is tested in CI.

## Architecture
```mermaid
flowchart LR
  D[Dataset: CIFAR-100 or ImageNette] --> B[Baseline model - PyTorch]
  B --> P[Pruning]
  B --> K[Distillation: teacher to student]
  B --> Q[Quantization: INT8 / INT4]
  P --> X[Export to ONNX]
  K --> X
  Q --> X
  X --> BM[Benchmark: accuracy, latency, size]
  BM --> DB[(Results store)]
  X --> F[FastAPI: ONNX Runtime serving]
  DB --> F
  F --> W[Next.js + TypeScript: Pareto chart + live A/B]
```
Data flow: train and compress on a free GPU. Export to ONNX. Benchmark on CPU, the same place you serve. The dashboard reads the results.

## Tech stack
- **ML:** PyTorch, ONNX, ONNX Runtime
- **Tracking:** MLflow (Apache-style license per notes) or W&B free tier (verify)
- **Backend:** FastAPI
- **Frontend:** Next.js + TypeScript, charts
- **Packaging:** Docker, GitHub Actions

## Cost table (all $0)
| Item | Choice | Cost |
|---|---|---|
| Training compute | Kaggle (about 30 GPU-h/week; third-party, verify) or Colab free (variable). Estimated need: 3–8 GPU-h (estimate) | $0 |
| Hosting (frontend) | Vercel Hobby (verify terms) | $0 |
| Hosting (backend) | Render free: sleeps after 15 min, ~1 min cold start; RAM unlisted, so keep models small | $0 |
| Model storage | HF Hub or repo (verify limits) | $0 |
| Data | CIFAR-100 or ImageNette (verify license) | $0 |

## Datasets
| Item | License note |
|---|---|
| CIFAR-100 | Verify license |
| ImageNette | Verify license (derived from ImageNet) |
| Pretrained baseline weights | Verify license before reuse |

## Build plan (weekly milestones; estimates)
1. **Week 1:** Train or fine-tune a baseline ResNet. Fix seeds. Set up the benchmark harness (warm-up, repeated timing, p50/p95).
2. **Week 2:** Pruning: unstructured and structured. Fine-tune after pruning. Note that unstructured sparsity often gives no real speedup on CPU. Test this.
3. **Week 3:** Distillation to a smaller student. Compare soft-label loss variants.
4. **Week 4:** Quantization: post-training and quantization-aware. INT8 first; INT4 only if tooling supports it (verify).
5. **Week 5:** Combine methods. Export all variants to ONNX. Check output parity.
6. **Week 6:** FastAPI serving with ONNX Runtime. Results API.
7. **Week 7:** Next.js Pareto chart and live A/B page.
8. **Week 8:** CI gate on accuracy drop, Docker, README, GIF.

## Evaluation plan
Measure on the same CPU, with warm-up, over [N] runs. State the hardware.

| Variant | Top-1 acc | Size (MB) | Latency p50 / p95 (ms) | Throughput | Memory |
|---|---|---|---|---|---|
| FP32 baseline | [ ] | [ ] | [ ] | [ ] | [ ] |
| Pruned | [ ] | [ ] | [ ] | [ ] | [ ] |
| Distilled student | [ ] | [ ] | [ ] | [ ] | [ ] |
| INT8 | [ ] | [ ] | [ ] | [ ] | [ ] |
| Combined | [ ] | [ ] | [ ] | [ ] | [ ] |

Also: accuracy per class, calibration check, and which method gave the best trade-off at each size.

## License and risk traps
- Check licenses of pretrained weights and datasets before publishing models.
- Latency on a laptop is not latency on your host. Report both if you can.
- Do not cherry-pick the best seed. Report spread.
- Risk: pruning may give smaller files but no speedup. Say so if true.
- Risk: pickle files are unsafe. Use safetensors or ONNX.

## Limitations
- [One model family; one dataset]
- [CPU latency only]
- [Fill after evaluation]

## Demo checklist
- [ ] Live Pareto chart
- [ ] Live A/B: same image through two variants, with timings
- [ ] 10–20 s GIF
- [ ] "Waking up" state for the sleeping backend
- [ ] `make compress` and `make bench` documented
- [ ] Model card for each released variant

## Resume bullet templates
- Compressed a [model] with pruning, distillation, and INT8 quantization: [X]x smaller and [Y]x faster on CPU for [Δ] pt top-1 change on [dataset].
- Built an ONNX Runtime serving API and a Next.js Pareto dashboard comparing [N] variants, deployed free at [link].
- Added a CI accuracy gate and reproducible benchmark so each export is checked automatically.

## Difficulty and time (estimates)
- Difficulty: **Medium–High**
- Time: **5–8 weeks** at 10–15 h/week (estimate; not from the notes, verify against your pace)
