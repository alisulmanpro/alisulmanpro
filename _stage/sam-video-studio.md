# 02 · sam-video-studio

> Click an object once, then segment and track it through a whole video with SAM 2.1.

**Status:** PLAN (not built yet). **Difficulty:** High (estimate). **Time:** about 5–7 weeks part-time (estimate).

## Problem
Cutting an object out of every frame of a video is slow by hand. Promptable video segmentation makes it a few clicks. This project builds a simple studio around that idea, with honest timing and quality numbers.

## What makes it advanced
- Uses SAM 2.1, a promptable video segmentation model with memory across frames.
- Clicks and boxes become prompts. Masks propagate forward and backward.
- A job queue and mask storage in FastAPI, not a notebook.
- An export feature: mask video, per-frame PNG masks, COCO-style JSON.
- You measure quality and speed on a public video segmentation set.

## Architecture
```mermaid
flowchart LR
  U[User] --> UI[Next.js + TypeScript<br/>video player + click canvas]
  UI -->|clips, prompts| API[FastAPI]
  API --> Q[Job queue]
  Q --> SAM[SAM 2.1 tiny/small<br/>PyTorch]
  SAM --> M[Masks per frame]
  M --> S[(Storage + Postgres)]
  S --> API
  API -->|mask stream| UI
  UI --> EX[Export: mask video / PNG / JSON]
```

## Tech stack
| Layer | Choice |
|---|---|
| Frontend | Next.js + TypeScript, HTML5 video, canvas mask overlay |
| Backend | FastAPI + PyTorch, background worker |
| Model | SAM 2.1 tiny or small (Apache-2.0 per notes) |
| Storage | Local disk in dev; Neon Postgres for metadata |
| Eval | Python scripts for J&F style metrics (verify exact metric definitions) |

SAM 2.1 sizes from notes: tiny 38.9M, small 46M, base_plus 80.8M, large 224.4M parameters.

## Cost table (all free)
| Item | Tool | Cost |
|---|---|---|
| Model weights | SAM 2.1 checkpoints (Apache-2.0) | $0 |
| Dev and heavy runs | Kaggle free GPU (about 30 h/week; verify) | $0 |
| Backup compute | Colab free | $0 |
| Frontend hosting | Vercel Hobby (non-commercial only) | $0 |
| Live demo | Precomputed example clips + recorded video (see trap below) | $0 |
| Database | Neon free tier | $0 |
| Data | Public video segmentation benchmark clips | $0 |

## Datasets and licenses
| Dataset | Use | License note |
|---|---|---|
| DAVIS 2017 | Video object segmentation eval | Verify license |
| MOSE or YouTube-VOS | Harder eval clips | Verify license and access terms |
| Your own short clips | Demo videos | You own them; no faces of others without consent |

## Build plan (weekly milestones)
| Week | Goal | Done when |
|---|---|---|
| 1 | Repo, CI, run SAM 2.1 tiny on Kaggle for one clip | Mask video saved |
| 2 | FastAPI: upload, frame extraction, job queue | Upload returns a job ID |
| 3 | Next.js player with click-to-prompt canvas | Click sends a prompt |
| 4 | Propagate masks, show overlay, add correction clicks | User fixes a bad frame |
| 5 | Export formats; eval script on DAVIS-style clips | Metrics table filled |
| 6 | Speed tests (tiny vs small, clip length, resolution) | Timing table filled |
| 7 | Deploy front end, record demo, write-up | Demo checklist complete |

## Evaluation plan
Report only measured numbers. Use the same clips and prompts for each model size.
- Quality: region similarity and boundary accuracy (J and F) on [N] clips.
- Prompt cost: number of clicks needed to reach [target quality].
- Speed: seconds per frame, peak memory, max clip length that fits.
- Failure rate: share of clips where the object is lost.

| Model | J | F | Sec/frame | Peak mem | Clips |
|---|---|---|---|---|---|
| SAM 2.1 tiny | | | | | |
| SAM 2.1 small | | | | | |

## License and risk traps
- SAM 2 code and checkpoints are Apache-2.0 per notes. Re-check the model card on download day.
- Free hosts cannot run SAM well. Render free has 512 MB RAM. HF free compute Spaces may need a paid plan to create (notes show conflicting sources; verify).
- So: run heavy jobs on Kaggle or locally, and ship the public demo as precomputed examples or a recorded video.
- Check each eval dataset license before you list it.
- Do not publish clips with people who have not agreed.
- Vercel Hobby is non-commercial only.

## Limitations (fill after building)
- [Objects that vanish and reappear]
- [Fast motion, thin structures, similar nearby objects]
- [Longest clip tested and memory limits]

## Demo checklist
- [ ] Demo link or video works in a clean browser
- [ ] GIF of click-to-track at the top of the README
- [ ] At least 3 precomputed example clips
- [ ] Metrics table filled with real numbers
- [ ] Export files open correctly in other tools
- [ ] Quickstart tested from a fresh clone
- [ ] CI green; no secrets or large videos committed

## Resume bullet templates
- Built a video segmentation studio with [SAM 2.1, FastAPI, Next.js] that tracks objects from [N] clicks, reaching [J&F] on [N] clips.
- Compared [tiny vs small] models: [X] sec/frame vs [Y] sec/frame with [Δ] quality change.
- Designed an export pipeline ([mask video, PNG, JSON]) and a job queue that handled [N] jobs without failure.
- Added CI ([tests, lint]) and a one-command setup for reproducible runs.
