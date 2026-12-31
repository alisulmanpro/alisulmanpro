# 18 · Graph Neural Network Lab

> A GNN lab with a hand-written message-passing layer, trained on OGB or molecule data, with an interactive graph and molecule viewer.

**Status:** PLAN (not built yet). All numbers below are empty placeholders.
**Difficulty:** Advanced. **Estimated time:** 5–7 weeks part-time (estimate, verify against your pace).

## Problem
Many real systems are graphs: molecules, citations, networks. Most portfolios only run a library GNN on Cora. This project builds GNNs properly on a larger benchmark and lets users explore predictions.

## What makes it advanced
- You write your own message-passing layer, then compare to a library layer.
- You train GraphSAGE and GAT (and optionally a GIN) on **OGB** data, using the official splits.
- You run an ablation on depth, aggregation and over-smoothing.
- You serve predictions from a SMILES string (RDKit) and show attention weights.
- The notes say Cora is too small to impress.

## Architecture
```mermaid
flowchart LR
  A[OGB ogbg-molhiv<br/>or ogbn-arxiv] --> B[Preprocess + official split]
  B --> C[GNN training<br/>custom MP layer]
  C --> D[Checkpoint + ONNX/TorchScript]
  U[Next.js: draw/paste SMILES<br/>graph viewer] --> E[FastAPI /predict]
  E --> R[RDKit: SMILES to graph]
  R --> D
  D --> X[Prediction + attention weights]
  X --> E --> U
```

## Tech stack
- **Modeling:** Python, PyTorch, PyTorch Geometric or DGL (choose one; verify current versions), OGB library.
- **Chemistry:** RDKit (SMILES parsing, drawing).
- **Backend:** FastAPI (`/predict`, `/graph`, `/health`).
- **Frontend:** Next.js + TypeScript, graph rendering library (your choice, verify), molecule drawing via RDKit SVG.
- **Tracking:** MLflow or W&B free tier.
- **Dev:** Docker, pytest, GitHub Actions.

## Cost table (everything $0)
| Item | Choice | Cost | Note |
|---|---|---|---|
| Training compute | Kaggle GPU or CPU | $0 | Notes estimate 1–5 hours; often fits on CPU/small GPU (unverified). |
| Backup compute | Colab free T4 | $0 | Variable limits. |
| Backend hosting | Render free | $0 | Cold start about 1 min; keep model small. |
| Frontend hosting | Vercel Hobby | $0 | Verify non-commercial terms. |
| Data | OGB downloads | $0 | See licenses. |
| Tracking | MLflow local | $0 | |

## Datasets and licenses
| Dataset | Task | License note |
|---|---|---|
| ogbg-molhiv | Molecule property classification | Verify license (derived from MoleculeNet; check upstream terms). |
| ogbn-arxiv | Paper subject classification, node-level | Verify license. |
| QM9 (optional) | Molecule regression | Verify license. |
| Cora | Smoke test only | Verify license. |
Dataset names are from general knowledge in the notes. No license page was checked.

## Build plan
- **Week 1:** Repo, Docker, CI. Load OGB data with official splits. Build majority and MLP-on-features baselines.
- **Week 2:** Write your own message-passing layer. Unit-test it against a library layer on a tiny graph.
- **Week 3:** Train GraphSAGE and GAT on ogbg-molhiv. Log ROC-AUC across [N] seeds.
- **Week 4:** Ablations: depth, hidden size, aggregation, dropout. Measure over-smoothing (e.g. embedding similarity by depth).
- **Week 5:** Optional node-level run on ogbn-arxiv (mini-batch sampling). Error analysis by molecule size.
- **Week 6:** FastAPI `/predict` with RDKit. Next.js UI: paste SMILES, see molecule, score, attention.
- **Week 7:** Deploy, tests, model card, README results, GIF.

## Evaluation plan
Use the official OGB evaluator. Report mean ± std over [N] seeds.
| Model | ogbg-molhiv ROC-AUC (test) | Params | Train time |
|---|---|---|---|
| Baseline (MLP / fingerprint) | [ ] | [ ] | [ ] |
| GraphSAGE (yours) | [ ] | [ ] | [ ] |
| GAT | [ ] | [ ] | [ ] |
| Library layer (reference) | [ ] | [ ] | [ ] |

| Ablation | Value |
|---|---|
| Depth 1 / 2 / 3 / 4 / 5 | [ ] |
| Aggregation mean / sum / max | [ ] |
| Over-smoothing metric by depth | [ ] |
| API p95 latency per molecule (ms) | [ ] |
Add error analysis: which molecule sizes or scaffolds fail.

## License and risk traps
- Check upstream dataset terms (e.g. MoleculeNet sources) before redistribution.
- Do not claim drug discovery. This is a benchmark model, not medical advice.
- Use the official split. Random splits leak scaffolds and inflate scores.
- Do not copy leaderboard code unchanged. Cite what you adapt.
- Installing PyG/DGL on the host can be heavy. Export to ONNX/TorchScript or precompute if the image is too big (verify).
- Render free instance memory is unlisted; keep the model small.

## Limitations (fill in after building)
- [Class imbalance on molhiv]
- [Out-of-distribution molecules]
- [What attention weights do and do not explain]

## Demo checklist
- [ ] Live link; "waking up" state
- [ ] Paste SMILES, see structure and score
- [ ] Attention/graph view works
- [ ] Results table has real numbers with seeds
- [ ] Model card with limits
- [ ] Quickstart tested from a fresh clone

## Resume bullets (replace brackets with your measured numbers)
- Implemented a custom message-passing layer in PyTorch and matched a library layer within [Δ] ROC-AUC on ogbg-molhiv ([X] ± [σ] over [N] seeds).
- Ran [K] ablations on depth and aggregation; found [finding] about over-smoothing at depth [d].
- Shipped a FastAPI + RDKit prediction service and Next.js graph viewer; p95 latency [ms] on a free host ([link]).
- Dockerised training and CI with [tests] so results reproduce with one command.
