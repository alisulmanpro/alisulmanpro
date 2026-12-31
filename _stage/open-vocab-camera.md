# 06 – Open-Vocab Camera ("Find Anything")

> Type any phrase. A live camera finds it. A small distilled detector makes it run in real time in the browser.

**Status:** PLAN (not built yet). **Difficulty:** High (estimate). **Time:** 6–8 weeks part-time (estimate, verify against your own pace).

## Problem
Normal detectors only know a fixed list of classes. Open-vocabulary models (OWLv2, Grounding DINO) find things from text, but they are too heavy for a live camera. This project closes that gap. A big "teacher" labels frames from text prompts. A small "student" detector learns from those labels and runs fast.

## What makes it advanced
- Uses two open-vocabulary teachers and compares them.
- Knowledge distillation from teacher to a small closed-set detector.
- Speed vs accuracy trade-off, measured and reported.
- Browser inference with ONNX Runtime Web (WebGPU/WASM) in a Web Worker.
- Honest evaluation: teacher labels are noisy, so some labels are checked by hand.

## Architecture
```mermaid
flowchart LR
  Cam[Webcam in Next.js] --> W[Web Worker: ONNX Runtime Web]
  W --> UI[Boxes + text prompt UI]
  UI -->|prompt, upload| API[FastAPI]
  API --> T[Teacher: OWLv2 / Grounding DINO on PyTorch]
  T --> PL[Pseudo-labels]
  PL --> TR[Student training on Kaggle/Colab]
  TR --> ONNX[ONNX export FP16/INT8]
  ONNX --> HF[HF Hub model repo]
  HF --> W
  API --> EV[Eval dashboard]
```

## Tech stack
| Layer | Choice |
|---|---|
| Frontend | Next.js + TypeScript, `getUserMedia`, Web Worker |
| In-browser inference | ONNX Runtime Web (WebGPU, WASM fallback) |
| Backend | FastAPI + PyTorch (teacher inference, pseudo-labeling, eval) |
| Teachers | OWLv2 (Apache-2.0), Grounding DINO (Apache-2.0) |
| Student | RF-DETR Nano/Small (Apache-2.0 sizes only) or similar small detector (verify license) |

## Cost: everything is $0
| Item | Plan | Cost |
|---|---|---|
| Training compute | Kaggle free GPU (about 30 h/week, verify current quota); Colab free as backup | $0 |
| Frontend hosting | Vercel Hobby (non-commercial use; verify terms) or Cloudflare Pages | $0 |
| Backend hosting | Render free (512 MB RAM, sleeps after 15 min; verify). Keep only light work here. | $0 |
| Model weights | Hugging Face Hub model repo | $0 |
| Data | Public datasets below | $0 |
Note: heavy teacher inference runs offline on Kaggle/Colab, not on the free web host.

## Datasets and licenses
- COCO images: verify license before listing.
- Open Images V7: annotations CC BY 4.0; images listed as CC BY 2.0 — verify per image.
- Objects365-trained checkpoints (some Grounding DINO / RT-DETR weights): not cleared for commercial use. Prefer clean checkpoints; verify.
- Your own unlabeled camera frames: you own them. Avoid faces of other people.

## Build plan (weekly milestones)
1. **Week 1:** Set up repo, CI, Next.js shell, FastAPI health route. Run OWLv2 and Grounding DINO on 50 images.
2. **Week 2:** Write the pseudo-labeling script. Add a text-prompt → boxes endpoint. Save outputs as COCO JSON.
3. **Week 3:** Pick the class list. Build a small hand-checked validation set. Measure teacher quality.
4. **Week 4:** Train the student on pseudo-labels on Kaggle. Log seeds and configs.
5. **Week 5:** Add distillation tricks (confidence filter, ablation of threshold). Export to ONNX FP16/INT8.
6. **Week 6:** Build the browser demo with a Web Worker. Compare WebGPU vs WASM.
7. **Week 7:** Eval dashboard, error analysis, failure gallery.
8. **Week 8:** README, demo GIF, model card, polish. Deploy.

## Evaluation plan
Report every number from your own runs. Use a hand-checked test set the student never saw.

| Model | mAP (hand-checked set) | Latency p50/p95 (ms) | Size (MB) | Device |
|---|---|---|---|---|
| Teacher OWLv2 | [ ] | [ ] | [ ] | [ ] |
| Teacher Grounding DINO | [ ] | [ ] | [ ] | [ ] |
| Student FP32 | [ ] | [ ] | [ ] | [ ] |
| Student INT8/FP16 | [ ] | [ ] | [ ] | [ ] |

Also report: teacher-vs-student agreement, per-class AP, WebGPU vs WASM FPS, seeds (at least 3) with spread.

## License and risk traps
- Do **not** use Ultralytics YOLO as the student unless the repo is public under AGPL-3.0 and you say so. YOLO-World is GPL-3.0.
- RF-DETR Atto/Femto/Pico/XL/2XL are under Roboflow PML 1.0, not Apache. Use Nano–Large only.
- Objects365-trained checkpoints: check before reuse.
- Student can inherit teacher mistakes. Do not hide this.
- Do not claim "finds anything". Claim a tested class list.
- Render free cannot run PyTorch models. Keep inference in the browser or offline.
- Do not invent benchmark numbers. Leave blanks until measured.

## Limitations (fill in after testing)
- [ ] Classes where the student fails
- [ ] Lighting / motion blur failures
- [ ] Prompts the teacher misreads
- [ ] Browsers/devices that cannot run WebGPU

## Demo checklist
- [ ] Live URL works in a clean browser; a "waking up" state for the sleeping backend
- [ ] 10–20 s demo GIF at the top of the README
- [ ] Fallback video if the demo is down
- [ ] One-command quickstart tested from a fresh clone
- [ ] Results table matches code output
- [ ] Model card and failure section linked
- [ ] No secrets or large binaries in git

## Resume bullet templates
- Built an open-vocabulary "find anything" camera with Next.js and FastAPI, distilling [OWLv2/Grounding DINO] into a [student] that runs at [X] FPS in-browser.
- Cut model size from [A] MB to [B] MB and p95 latency from [C] ms to [D] ms with [FP16/INT8], with [Δ] mAP change on a [N]-image hand-checked set.
- Measured teacher–student agreement of [X]% and documented [failure mode] in an error analysis.
- Deployed free on [host] with a reproducible Kaggle training run ([link]).
