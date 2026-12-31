# 01 · browser-detect-track

> Real-time object detection and tracking that runs fully in the browser, with a reproducible WebGPU vs WASM benchmark.

**Status:** PLAN (not built yet). **Difficulty:** Medium-High (estimate). **Time:** about 5–6 weeks part-time (estimate).

## Problem
Most CV demos send video to a server. That costs money and adds delay. This project asks one question: how fast and how accurate can detection plus tracking be when everything runs on the user's device?

## What makes it advanced
- You fine-tune a modern detector (RF-DETR Nano), not a tutorial model.
- You export to ONNX and run it with ONNX Runtime Web.
- You add multi-object tracking (ByteTrack-style) in TypeScript.
- You publish a benchmark: WebGPU vs WASM, latency p50/p95, FPS, tracking quality.
- Inference runs in a Web Worker so the UI stays smooth.

## Architecture
```mermaid
flowchart LR
  Cam[Webcam / video file] --> UI[Next.js + TypeScript UI]
  UI --> W[Web Worker]
  W --> ORT[ONNX Runtime Web<br/>WebGPU or WASM]
  ORT --> DET[RF-DETR Nano ONNX]
  DET --> TRK[ByteTrack in TS]
  TRK --> UI
  UI -->|upload clip, results| API[FastAPI]
  API --> OFF[Offline tracker + MOTA/HOTA eval]
  OFF --> DB[(Neon Postgres)]
  Kaggle[Kaggle/Colab fine-tune] --> HUB[HF Hub model repo]
  HUB --> UI
```

## Tech stack
| Layer | Choice |
|---|---|
| Frontend | Next.js + TypeScript, Web Worker, Canvas overlay |
| In-browser inference | ONNX Runtime Web (WebGPU, WASM backends) |
| Model | RF-DETR Nano (Apache-2.0 per notes) |
| Tracking | ByteTrack-style tracker (verify license of any reference code) |
| Backend | FastAPI + PyTorch (training, offline eval, upload API) |
| Storage | Neon Postgres for benchmark runs |

## Cost table (all free)
| Item | Tool | Cost |
|---|---|---|
| Training compute | Kaggle free GPU (about 30 h/week per notes; verify) | $0 |
| Backup training | Colab free (quota unpublished) | $0 |
| Model hosting | Hugging Face Hub model repo (verify limits) | $0 |
| Frontend hosting | Vercel Hobby (non-commercial use only) | $0 |
| API hosting | Render free (sleeps after 15 min; about 1 min wake) | $0 |
| Database | Neon free tier | $0 |
| Data | COCO / Open Images subset | $0 |

## Datasets and licenses
| Dataset | Use | License note |
|---|---|---|
| COCO | Fine-tune and detection eval | Verify license (not confirmed in notes) |
| Open Images V7 | Extra classes | Annotations CC BY 4.0; images listed CC BY 2.0, verify per image |
| MOT-style tracking clips | Tracking eval (MOTA/HOTA) | Verify license; or record and label your own short clips |

## Build plan (weekly milestones)
| Week | Goal | Done when |
|---|---|---|
| 1 | Set up repo, CI, Next.js shell, webcam capture | Webcam shows on the page |
| 2 | Fine-tune RF-DETR Nano on a COCO subset (Kaggle) | Model card and training log saved |
| 3 | Export ONNX (FP16/INT8 tests) and run in a Web Worker | Boxes drawn live on a clip |
| 4 | Add ByteTrack in TypeScript, track IDs on screen | IDs stay stable on test clips |
| 5 | Benchmark WebGPU vs WASM on 2–3 devices; add FastAPI offline eval | Results table filled |
| 6 | Polish, demo GIF, write-up, deploy | Demo checklist complete |

## Evaluation plan
Report only measured numbers. Use fixed seeds and the same clips for every run.
- Detection: mAP on held-out set, per-class AP for weak classes.
- Tracking: MOTA, HOTA, ID switches.
- Speed: FPS, latency p50 / p95, first-load time, model size.
- Quantization: accuracy change vs FP32 and speed change.

| Backend | Model format | Device | FPS | p50 ms | p95 ms | mAP |
|---|---|---|---|---|---|---|
| WebGPU | FP16 | [device] | | | | |
| WASM | INT8 | [device] | | | | |
| FastAPI CPU | FP32 | [device] | | | | |

| Tracker | MOTA | HOTA | ID switches |
|---|---|---|---|
| ByteTrack-style | | | |

## License and risk traps
- Do not use Ultralytics YOLO: it is AGPL-3.0 and forces the whole app open.
- Use only RF-DETR sizes under Apache-2.0 (Nano to Large detection per notes). Atto/Femto/Pico/XL/2XL fall under Roboflow PML 1.0.
- ONNX Runtime Web: WASM supports all operators; GPU backends only a subset. An op may not run on WebGPU.
- Vercel Hobby is non-commercial only. Fine for a portfolio.
- Render free has 512 MB RAM: do not run PyTorch there. Run heavy work in the browser or on Kaggle.
- Check the ByteTrack code license before copying anything (not verified).

## Limitations (fill after building)
- [Known failure modes: small objects, occlusion, low light]
- [Browsers and devices where WebGPU does not work]
- [Classes not covered by the fine-tuning set]

## Demo checklist
- [ ] Live demo link works in a clean browser
- [ ] 10–20 s GIF at the top of the README
- [ ] "Waking up" message for the sleeping API
- [ ] Benchmark table filled with real numbers
- [ ] Quickstart tested from a fresh clone
- [ ] CI green; no secrets or large binaries committed
- [ ] README numbers match the code output

## Resume bullet templates
- Built a browser-native detection and tracking app with [RF-DETR Nano, ONNX Runtime Web, Next.js], reaching [mAP] and [FPS] on [device].
- Cut inference latency from [A] to [B] ms (p95) using [FP16/INT8 and WebGPU], with [Δ] accuracy change; deployed free at [link].
- Benchmarked [N] backend/device pairs and found [finding]; tracker reached [HOTA] on [N] clips.
- Shipped CI with [tests, lint, eval check] and a one-command reproducible training run.
