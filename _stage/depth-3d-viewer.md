# 03 · depth-3d-viewer

> Turn one webcam frame or photo into a live 3D point cloud, fully in the browser.

**Status:** PLAN (not built yet). **Difficulty:** Medium (estimate). **Time:** about 4–5 weeks part-time (estimate).

## Problem
A single camera gives a flat image. Depth models can guess distance from one image. This project turns that guess into an interactive 3D view and checks how good it is.

## What makes it advanced
- Runs Depth Anything V2 Small through ONNX Runtime Web, on-device.
- Builds a point cloud with camera geometry (pinhole model), not a simple height map.
- Renders with three.js, using GPU buffers for speed.
- Measures depth quality against a public depth dataset.
- Compares FP32, FP16 and INT8 speed and quality.

## Architecture
```mermaid
flowchart LR
  Cam[Webcam / photo] --> UI[Next.js + TypeScript]
  UI --> W[Web Worker]
  W --> ORT[ONNX Runtime Web<br/>WebGPU or WASM]
  ORT --> D[Depth Anything V2 Small]
  D --> PC[Back-projection<br/>depth to XYZ]
  PC --> T[three.js point cloud]
  T --> UI
  UI -->|save scene, run eval| API[FastAPI]
  API --> EV[Depth eval: AbsRel, RMSE]
  API --> DB[(Neon Postgres)]
```

## Tech stack
| Layer | Choice |
|---|---|
| Frontend | Next.js + TypeScript, three.js, Web Worker |
| In-browser inference | ONNX Runtime Web (WebGPU, WASM) |
| Model | Depth Anything V2 Small only (Apache-2.0) |
| Backend | FastAPI + PyTorch (offline eval, ONNX export checks, saved scenes) |
| Storage | Neon Postgres, files in Vercel/HF Hub as needed (verify limits) |

An ONNX export of the Small model exists on Hugging Face (onnx-community/depth-anything-v2-small, per notes). Verify the export before relying on it.

## Cost table (all free)
| Item | Tool | Cost |
|---|---|---|
| Model weights | Depth Anything V2 Small | $0 |
| Compute for eval | Kaggle free GPU or local CPU | $0 |
| Frontend hosting | Vercel Hobby (non-commercial only) | $0 |
| API hosting | Render free (sleeps after 15 min) | $0 |
| Database | Neon free tier | $0 |
| Data | Public depth datasets (below) | $0 |

## Datasets and licenses
| Dataset | Use | License note |
|---|---|---|
| NYU Depth V2 | Indoor depth eval | Verify license |
| KITTI | Outdoor depth eval | Verify license (often non-commercial) |
| Your own photos | Demo scenes | You own them |

## Build plan (weekly milestones)
| Week | Goal | Done when |
|---|---|---|
| 1 | Repo, CI, run model in Python, check ONNX export | Depth map matches PyTorch output |
| 2 | Run ONNX in a Web Worker on photos | Depth image shows in the page |
| 3 | Back-project to a point cloud; three.js viewer with orbit controls | Rotating 3D scene |
| 4 | Webcam mode, colors, smoothing across frames, benchmarks | Live loop at a measured FPS |
| 5 | FastAPI eval on NYU/KITTI samples; polish, demo, write-up | Demo checklist complete |

## Evaluation plan
Report only measured numbers.
- Depth quality: AbsRel, RMSE, and delta<1.25 on [N] images. Note that this model predicts relative depth, so you must align scale and shift first. State exactly how (verify method).
- Speed: FPS, latency p50 / p95, model size, first-load time.
- Precision: FP32 vs FP16 vs INT8 quality change.
- Visual: side-by-side photos with failure cases.

| Backend | Precision | Device | FPS | p95 ms | AbsRel |
|---|---|---|---|---|---|
| WebGPU | FP16 | [device] | | | |
| WASM | INT8 | [device] | | | |

## License and risk traps
- Use Depth Anything V2 Small only. Base, Large and Giant are CC-BY-NC-4.0 (no commercial use).
- Relative depth is not metric depth. Do not claim real distances in meters unless you calibrate.
- Camera intrinsics are unknown for a webcam. Your 3D shape will be approximate. Say so.
- Some WebGPU operators may be missing; keep a WASM fallback.
- Vercel Hobby is non-commercial only.
- Check dataset licenses before you list them.

## Limitations (fill after building)
- [Glass, mirrors, thin objects, sky]
- [Scale and shift drift between frames]
- [Mobile browser support]

## Demo checklist
- [ ] Live demo link works in a clean browser
- [ ] GIF of the rotating point cloud at the top
- [ ] Sample photos for users without a webcam
- [ ] Privacy note: the webcam stays on the device
- [ ] Results table filled with real numbers
- [ ] Quickstart tested from a fresh clone
- [ ] CI green; no secrets or big files committed

## Resume bullet templates
- Built an in-browser 3D point-cloud viewer with [Depth Anything V2 Small, ONNX Runtime Web, three.js] running at [FPS] on [device].
- Reduced model latency from [A] to [B] ms (p95) with [FP16/INT8], with [Δ] AbsRel change on [N] images.
- Evaluated depth quality on [NYU/KITTI subset] and documented [failure modes].
- Deployed free at [link] with CI and a reproducible export script.
