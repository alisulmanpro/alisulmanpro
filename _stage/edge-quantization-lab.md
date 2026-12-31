# 08 – Edge Quantization Lab

> One model, many formats, real latency numbers. See exactly what quantization buys and what it costs.

**Status:** PLAN (not built yet). **Difficulty:** Medium (estimate). **Time:** 3–5 weeks part-time (estimate).

## Problem
Many portfolios stop at "model accuracy". Real systems care about size, speed and accuracy together. This lab takes one detector or classifier, converts it to several formats, and benchmarks each one the same way. It reports p50, p95 and p99 latency, not only the average.

## What makes it advanced
- Systematic comparison: FP32, FP16, INT8 (dynamic and static), maybe pruned.
- Same model on several runtimes: PyTorch CPU, ONNX Runtime CPU (FastAPI), ONNX Runtime Web (WebGPU and WASM).
- Tail latency (p95/p99), warm-up handling, many runs.
- Accuracy-vs-size-vs-speed trade-off chart.
- Reproducible results dashboard.

## Architecture
```mermaid
flowchart LR
  M[Trained model PyTorch] --> EX[ONNX export]
  EX --> Q[Quantize: FP16 / INT8 dyn / INT8 static]
  Q --> B1[Bench: ORT CPU in FastAPI]
  Q --> B2[Bench: ORT Web WebGPU / WASM]
  M --> B0[Bench: PyTorch CPU]
  B0 --> R[(Results JSON)]
  B1 --> R
  B2 -->|browser posts results| API[FastAPI]
  API --> R
  R --> UI[Next.js dashboard: tables, charts]
```

## Tech stack
| Layer | Choice |
|---|---|
| Frontend | Next.js + TypeScript, Web Worker benchmark runner, charts |
| Backend | FastAPI + PyTorch + ONNX Runtime |
| Model to test | A small model you trained or fine-tuned (for example from project 06 or 07) or an Apache/MIT one (RF-DETR Nano–Large Apache-2.0) |
| Runtimes | PyTorch CPU, ONNX Runtime CPU, ONNX Runtime Web (WebGPU, WASM) |
| Notes | WASM covers all operators; GPU backends only a subset |

## Cost: everything is $0
| Item | Plan | Cost |
|---|---|---|
| Training / calibration compute | Kaggle free GPU (about 30 h/week, verify) or your laptop CPU | $0 |
| Frontend hosting | Vercel Hobby (non-commercial; verify) or Cloudflare Pages | $0 |
| Backend hosting | Render free (512 MB, sleeps; verify). Run big CPU benchmarks locally, store the results only. | $0 |
| Weights | HF Hub model repo | $0 |
| Data | Small calibration and eval set from public data | $0 |

## Datasets and licenses
- Use the dataset your chosen model was trained on, or COCO subset: verify license.
- Open Images V7: annotations CC BY 4.0, images verify per image.
- Calibration set for static INT8: small, from the training distribution. Keep it separate from the test set.

## Build plan (weekly milestones)
1. **Week 1:** Pick the model. Set up repo and CI. Export to ONNX. Check output matches PyTorch.
2. **Week 2:** Benchmark harness: warm-up runs, fixed input, many iterations, p50/p95/p99, saved JSON and hardware info.
3. **Week 3:** Add FP16 and INT8 (dynamic, static). Evaluate accuracy for each.
4. **Week 4:** Browser benchmark in a Web Worker (WebGPU vs WASM). Post results to FastAPI. Dashboard.
5. **Week 5:** Optional: pruning or batching study. Write the trade-off analysis. README, GIF, deploy.

## Evaluation plan
Run on the same machine, same inputs, same count. Record CPU model, browser and versions.

| Variant / runtime | Accuracy (mAP or top-1) | Size (MB) | p50 (ms) | p95 (ms) | p99 (ms) |
|---|---|---|---|---|---|
| PyTorch CPU FP32 | [ ] | [ ] | [ ] | [ ] | [ ] |
| ORT CPU FP32 | [ ] | [ ] | [ ] | [ ] | [ ] |
| ORT CPU INT8 static | [ ] | [ ] | [ ] | [ ] | [ ] |
| ORT Web WASM | [ ] | [ ] | [ ] | [ ] | [ ] |
| ORT Web WebGPU | [ ] | [ ] | [ ] | [ ] | [ ] |

Also report: number of runs, warm-up count, variance across devices, accuracy drop with confidence intervals, memory use.

## License and risk traps
- If you use YOLO, the repo must be public under AGPL-3.0 (YOLOv5/v8/YOLO11 etc.).
- Depth Anything V2 Base/Large/Giant are CC-BY-NC-4.0. Only Small is Apache-2.0.
- YOLO-NAS pretrained weights have a separate restricted license.
- Timing traps: no warm-up, tiny run counts, reporting only the mean, comparing different inputs.
- Browser numbers vary by device and driver. Say which device.
- Free hosts are noisy. Do not benchmark on them.
- Do not invent numbers. Leave blanks until measured.

## Limitations (fill in after testing)
- [ ] Devices tested and not tested
- [ ] Operators that failed on WebGPU
- [ ] Accuracy loss on [classes/conditions]
- [ ] Results valid only for [model/version]

## Demo checklist
- [ ] Live dashboard with stored results (works even if backend is asleep)
- [ ] "Run benchmark in your browser" button
- [ ] One-command local benchmark script, tested from fresh clone
- [ ] Charts match the JSON in the repo
- [ ] GIF and a short write-up of the trade-offs
- [ ] Hardware and version details listed

## Resume bullet templates
- Built a quantization and latency benchmark lab (PyTorch, ONNX Runtime, ONNX Runtime Web) with a Next.js dashboard reporting p50/p95/p99 across [N] variants.
- Cut model size by [X]% and p95 latency from [A] ms to [B] ms using [INT8/FP16], with [Δ] accuracy change on [N] samples.
- Compared WebGPU vs WASM, finding [X] speedup on [device].
- Published a reproducible benchmark ([link]) with one-command runs.
