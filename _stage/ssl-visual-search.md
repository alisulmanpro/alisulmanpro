# 16 · SSL Visual Search

> Train an image encoder with **no labels** (SimCLR/DINO-style), then search images by visual similarity with FAISS. Show how few labels you need.

**Status:** PLAN (not built yet). All numbers below are empty placeholders.
**Difficulty:** Advanced. **Estimated time:** 6–8 weeks part-time (estimate, verify against your pace).

## Problem
Labeling images is costly. Most portfolios use supervised CNNs on labeled data. This project asks: how good can image features get with no labels, and can they power a real search tool?

## What makes it advanced
- You implement the self-supervised loss yourself (NT-Xent for SimCLR, or a DINO-style teacher/student with EMA).
- You compare against a supervised baseline with a linear probe and a kNN eval.
- You plot a **label-efficiency curve** (accuracy vs. % of labels used).
- You build a vector search service (FAISS) and an embedding explorer (UMAP).
- It is unsupervised learning with a product around it, not a notebook.

## Architecture
```mermaid
flowchart LR
  A[Unlabeled images] --> B[Augment pipeline]
  B --> C[SSL training on Kaggle/Colab]
  C --> D[Encoder weights ONNX/PyTorch]
  D --> E[Embed gallery offline]
  E --> F[FAISS index file]
  G[Next.js UI: upload / click image] --> H[FastAPI /search]
  H --> D
  H --> F
  F --> H --> G
  E --> I[UMAP 2D points JSON] --> G
```

## Tech stack
- **Training:** Python, PyTorch (small ResNet-18 or small ViT), mixed precision.
- **Search:** FAISS (CPU), ONNX Runtime for CPU inference (verify export works).
- **Backend:** FastAPI (`/embed`, `/search`, `/health`).
- **Frontend:** Next.js + TypeScript, a scatter plot for the UMAP view (library: your choice, verify).
- **Tracking:** MLflow or Weights & Biases free tier (verify current limits).
- **Dev:** Docker, pytest, GitHub Actions.

## Cost table (everything $0)
| Item | Choice | Cost | Note |
|---|---|---|---|
| Training compute | Kaggle GPU (about 30 h/week, T4 x2, 12 h sessions) | $0 | Quota from notes; Kaggle docs say "30 hours or sometimes higher". Needs phone verification (third-party claim, verify). |
| Backup compute | Colab free T4 | $0 | Limits vary and are unpublished. |
| Backend hosting | Render free web service | $0 | Sleeps after 15 min; cold start about 1 min. 750 instance-hours/month. |
| Frontend hosting | Vercel Hobby | $0 | Check non-commercial terms (verify). |
| Index/weights storage | Hugging Face Hub repo or repo files | $0 | Keep the index small; verify size limits. |
| Data | STL-10 / CIFAR-100 | $0 | See licenses below. |
| Tracking | MLflow local (SQLite) | $0 | Software is free. |

## Datasets and licenses
| Dataset | Use | License note |
|---|---|---|
| STL-10 (96x96, 100k unlabeled images) | Main SSL data | Verify license / terms of use. |
| CIFAR-100 | Fast iteration, label-efficiency eval | Verify license. |
| ImageNette (optional) | Larger sanity check | Verify license. |
Dataset names come from general knowledge in the notes, not from a checked source.

## Build plan
- **Week 1:** Set up repo, Docker, CI. Load data. Build the augmentation pipeline. Train a **supervised ResNet-18 baseline** and record it.
- **Week 2:** Implement SimCLR (NT-Xent loss). Test on a tiny subset. Add checkpoint/resume (Kaggle 12 h cap).
- **Week 3:** Full SSL run on Kaggle. Log loss and kNN accuracy each N epochs. Run linear probe.
- **Week 4:** Add a DINO-style or MAE variant if time allows. Run ablations (augmentation strength, batch size, temperature).
- **Week 5:** Build the label-efficiency curve (1%, 10%, 100% labels) for SSL vs. supervised.
- **Week 6:** Embed gallery, build FAISS index, build FastAPI `/search`. Export encoder to ONNX; measure CPU latency.
- **Week 7:** Build Next.js UI: image upload, top-k results, UMAP explorer. Add a "server waking up" state.
- **Week 8:** Tests, model card, README results, demo GIF, deploy, blog post.

## Evaluation plan
Report mean ± std over [N] seeds where possible.
| Method | Linear probe acc. | kNN acc. | Labels used | Params |
|---|---|---|---|---|
| Supervised baseline | [ ] | [ ] | [ ] | [ ] |
| SimCLR (yours) | [ ] | [ ] | [ ] | [ ] |
| DINO/MAE variant (optional) | [ ] | [ ] | [ ] | [ ] |

| Search metric | Value |
|---|---|
| Recall@1 / @5 / @10 (same-class retrieval) | [ ] |
| mAP | [ ] |
| p50 / p95 search latency (ms, CPU, free host) | [ ] |
| Index size (MB), vectors count | [ ] |
| Label-efficiency curve (figure) | [link] |
Also report: ablation table, GPU-hours used, and failed runs.

## License and risk traps
- Check each dataset's terms before you show images in a public demo.
- Do not show images you have no right to display. Use dataset images only as allowed.
- SSL can collapse (all embeddings equal). Log embedding std to catch it.
- Render free is slow to wake. Keep a GIF fallback.
- Free GPU quotas change. Checkpoint often.
- Do not copy a public SimCLR repo unchanged. Cite any code you adapt.

## Limitations (fill in after building)
- [Where does search fail? e.g. texture vs. object confusion]
- [Domain shift to photos outside the dataset]
- [Small image size, small model]

## Demo checklist
- [ ] Live link works in a clean browser
- [ ] 10–20 s GIF in README
- [ ] Upload an image and get top-k results
- [ ] UMAP explorer opens and is clickable
- [ ] Results table filled with real numbers
- [ ] Quickstart tested from a fresh clone
- [ ] CI green; no secrets or big binaries committed
- [ ] Model card written

## Resume bullets (replace brackets with your measured numbers)
- Trained a [SimCLR/DINO-style] encoder on [N] unlabeled images with [PyTorch], reaching [X]% linear-probe accuracy vs. [Y]% supervised baseline.
- Showed [Z]% of labels gave [X]% accuracy with the SSL encoder via a label-efficiency study over [N] seeds.
- Built a FAISS search API (FastAPI) and Next.js explorer; Recall@[k] of [R], p95 latency [ms] on a free host ([link]).
- Exported the encoder to ONNX, cutting CPU latency from [A] to [B] ms with [Δ] accuracy change.
