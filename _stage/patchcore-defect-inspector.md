# 07 – PatchCore Defect Inspector

> Learn what "normal" looks like from good images only. Flag and locate anything that is not.

**Status:** PLAN (not built yet). **Difficulty:** Medium–High (estimate). **Time:** 4–6 weeks part-time (estimate).

## Problem
In real inspection, defect images are rare and varied. You cannot train a normal classifier. Unsupervised anomaly detection uses only defect-free images. At test time it scores each image and draws a heatmap of the odd region.

## What makes it advanced
- Unsupervised learning on a real industrial task, not a toy.
- PatchCore: patch features from a pretrained backbone, a memory bank, coreset subsampling, nearest-neighbor scoring.
- Compared against PaDiM-style and a simple baseline.
- Both image-level and pixel-level metrics.
- Live inspection demo with heatmap overlays (upload and webcam).

## Architecture
```mermaid
flowchart LR
  Good[Good images only] --> FE[PyTorch backbone features]
  FE --> MB[Memory bank + coreset]
  MB --> IDX[Nearest-neighbor index]
  Test[Test image: upload / webcam] --> API[FastAPI]
  API --> FE2[Feature extraction]
  FE2 --> IDX
  IDX --> S[Anomaly score + heatmap]
  S --> UI[Next.js: overlay, threshold slider]
  S --> EV[Eval dashboard: AUROC, per-category]
```

## Tech stack
| Layer | Choice |
|---|---|
| Frontend | Next.js + TypeScript, canvas heatmap overlay, threshold slider |
| Backend | FastAPI + PyTorch (feature extraction, memory bank, scoring) |
| Search | FAISS or plain PyTorch nearest-neighbor (verify FAISS license/version) |
| Backbone | A pretrained CNN, for example WideResNet (verify weight license) |
| Tracking | MLflow (Apache-style license) or plain JSON logs |

## Cost: everything is $0
| Item | Plan | Cost |
|---|---|---|
| Training compute | Kaggle free GPU (about 30 h/week, verify); PatchCore needs no gradient training | $0 |
| Frontend hosting | Vercel Hobby (non-commercial; verify) or Cloudflare Pages | $0 |
| Backend hosting | Render free (512 MB, cold start about 1 min; verify). Ship a small memory bank or precomputed heatmaps. | $0 |
| Weights / artifacts | Hugging Face Hub model repo | $0 |
| Data | Public datasets below | $0 |

## Datasets and licenses
- MVTec AD: reported non-commercial research license. **Verify license** before use, and say so in the README.
- A second dataset (for example VisA): verify license.
- Your own: photograph 3–5 household objects, make a "good" set, add small damage on purpose. You own this data.
- Do not redistribute dataset images in the repo if the license forbids it. Use download scripts.

## Build plan (weekly milestones)
1. **Week 1:** Repo, CI, download script, data loaders. Simple baseline (for example pixel or autoencoder error).
2. **Week 2:** Implement PatchCore from the paper. Reproduce on 2–3 categories.
3. **Week 3:** Coreset subsampling and speed/memory study. Add a PaDiM-style comparison.
4. **Week 4:** FastAPI scoring endpoint and heatmap output. Next.js upload UI with threshold slider.
5. **Week 5:** Own-data test set and webcam mode. Error analysis.
6. **Week 6:** Eval dashboard, README, GIF, model card. Deploy.

## Evaluation plan
Use test images the memory bank never saw. Choose the threshold on a validation split, not on test.

| Method | Image AUROC | Pixel AUROC | Latency/img (ms) | Memory (MB) |
|---|---|---|---|---|
| Baseline | [ ] | [ ] | [ ] | [ ] |
| PaDiM-style | [ ] | [ ] | [ ] | [ ] |
| PatchCore (full bank) | [ ] | [ ] | [ ] | [ ] |
| PatchCore (coreset [x]%) | [ ] | [ ] | [ ] | [ ] |

Also report: per-category results, false-positive rate at a chosen recall, a sample of misses, own-data results kept separate.

## License and risk traps
- MVTec AD may be non-commercial. Verify. Do not present it as a product.
- Backbone weights: check license (some pretrained weights are research-only; verify).
- Near-perfect AUROC on MVTec is common. Do not oversell. Test on your own data too.
- Threshold chosen on test data is leakage. Avoid.
- This is not certified quality control. Do not claim it is safe for real production lines.
- Do not invent metrics. Leave blanks until measured.

## Limitations (fill in after testing)
- [ ] Defect types that are missed (for example very small or very large)
- [ ] Sensitivity to lighting and camera angle
- [ ] Needs aligned, consistent images
- [ ] Memory and speed limits on the free host

## Demo checklist
- [ ] Live URL works from a clean browser
- [ ] Sample images preloaded so no upload is needed
- [ ] 10–20 s GIF showing heatmap and threshold slider
- [ ] Fallback video
- [ ] Quickstart tested from fresh clone
- [ ] Results table matches code output
- [ ] Failure gallery included

## Resume bullet templates
- Built an unsupervised defect inspector (PatchCore) with FastAPI/PyTorch and a Next.js heatmap UI, reaching [X] image AUROC and [Y] pixel AUROC on [dataset/categories].
- Cut memory bank size by [X]% with coreset subsampling for a [Δ] AUROC change and [Z] ms/image.
- Collected [N] own images and reported [metric] to check generalization beyond the public benchmark.
- Documented [failure mode] and deployed the demo free on [host] ([link]).
