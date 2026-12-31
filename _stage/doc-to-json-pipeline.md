# 05 · doc-to-json-pipeline

> Upload a receipt or invoice, see detected layout boxes, and get clean structured JSON with field-level accuracy numbers.

**Status:** PLAN (not built yet). **Difficulty:** High (estimate). **Time:** about 6–7 weeks part-time (estimate).

## Problem
Documents are images or PDFs, but software needs fields like date, total and vendor. This project builds a pipeline that finds the layout, reads the text, and returns JSON that is checked against a schema.

## What makes it advanced
- Two stages: layout detection, then OCR or a vision-language step.
- You fine-tune a layout detector on a public layout dataset.
- Output is validated JSON (schema checks and retries), not free text.
- Next.js shows boxes over the page so users can fix errors.
- You measure field-level F1 and compare a classic OCR route with a VLM route.

## Architecture
```mermaid
flowchart LR
  U[User uploads PDF/image] --> UI[Next.js + TypeScript<br/>box overlay + JSON editor]
  UI --> API[FastAPI]
  API --> PRE[Pre-process: render, deskew]
  PRE --> LAY[Layout detector<br/>fine-tuned PyTorch]
  LAY --> OCR[OCR route]
  LAY --> VLM[VLM route e.g. Florence-2]
  OCR --> EXT[Field extraction + schema validation]
  VLM --> EXT
  EXT --> JSON[Structured JSON]
  JSON --> UI
  JSON --> EV[Field-level F1 eval]
  API --> DB[(Neon Postgres)]
```

## Tech stack
| Layer | Choice |
|---|---|
| Frontend | Next.js + TypeScript, PDF/image viewer, canvas boxes |
| Backend | FastAPI + PyTorch, Pydantic schema validation |
| Layout model | Fine-tuned detector (for example RF-DETR Nano/Small, Apache-2.0 per notes) |
| Text step | One OCR engine (verify license) and Florence-2 (MIT per notes) |
| Storage | Neon Postgres for results and eval runs |

## Cost table (all free)
| Item | Tool | Cost |
|---|---|---|
| Training compute | Kaggle free GPU (about 30 h/week; verify) | $0 |
| Backup compute | Colab free | $0 |
| Model weights | HF Hub model repo (verify limits) | $0 |
| Frontend hosting | Vercel Hobby (non-commercial only) | $0 |
| API hosting | Render free: 512 MB RAM, so light work only (verify) | $0 |
| Database | Neon free tier | $0 |
| Data | Public layout and receipt datasets | $0 |

## Datasets and licenses
| Dataset | Use | License note |
|---|---|---|
| DocLayNet | Layout training (80,863 pages, 28 GiB per notes) | License not confirmed: verify license |
| Receipt/invoice sets (e.g. SROIE, CORD) | Field extraction eval | Verify license |
| Synthetic invoices you generate | Extra training and tests | You own them |
| Your own sample receipts | Demo | Remove personal data first |

DocLayNet is large. Use a subset on Kaggle, and check disk limits (verify).

## Build plan (weekly milestones)
| Week | Goal | Done when |
|---|---|---|
| 1 | Repo, CI, schema for fields, FastAPI skeleton | Upload endpoint works |
| 2 | Data prep: DocLayNet subset, label mapping | Training set loads |
| 3 | Fine-tune layout detector on Kaggle | Layout mAP logged |
| 4 | OCR route plus rule-based field extraction | JSON for 10 test docs |
| 5 | VLM route; schema validation and retry | Both routes comparable |
| 6 | Next.js box overlay and editable JSON | Users can correct fields |
| 7 | Full eval, error analysis, demo, write-up | Demo checklist complete |

## Evaluation plan
Report only measured numbers. Hold out a test set before tuning.
- Layout: mAP, and per-class AP (table, title, text, etc.).
- Fields: precision, recall and F1 per field and overall (exact match and fuzzy match; state which).
- Validity: share of outputs that pass the JSON schema on the first try.
- Speed: seconds per page per route; peak memory.
- Error analysis: bad scans, handwriting, odd layouts.

| Route | Field F1 | Valid JSON % | Sec/page |
|---|---|---|---|
| OCR + rules | | | |
| VLM (Florence-2) | | | |

| Layout class | AP |
|---|---|
| [class] | |

## License and risk traps
- Verify the DocLayNet license before you list it or ship weights trained on it.
- Verify the license of every OCR engine and receipt dataset.
- Pretrained detectors may carry dataset limits. Notes warn some checkpoints used Objects365 (not cleared for commercial use). Prefer checkpoints you fine-tune yourself.
- Documents hold personal data. Do not upload real invoices to the public demo. Use synthetic or cleaned samples.
- Do not store uploads by default; add a delete option.
- Render free (512 MB RAM) cannot run large models: precompute demo results or run offline.
- Vercel Hobby is non-commercial only.

## Limitations (fill after building)
- [Languages and fonts tested]
- [Scan quality and rotation limits]
- [Layouts that break the field rules]

## Demo checklist
- [ ] Live demo link works in a clean browser
- [ ] GIF: upload, boxes, then JSON
- [ ] Only synthetic or cleaned sample documents in the demo
- [ ] Results tables filled with real numbers
- [ ] Schema file and example JSON in the repo
- [ ] Quickstart tested from a fresh clone
- [ ] CI green; no secrets or datasets committed

## Resume bullet templates
- Built a document-to-JSON pipeline with [layout detector, OCR/Florence-2, FastAPI, Next.js] that reached [field F1] on [N] held-out documents.
- Fine-tuned a layout model to [mAP] on [N] pages of [dataset subset].
- Raised first-try valid-JSON rate from [A]% to [B]% with [schema checks and retries].
- Compared [OCR route vs VLM route]: [F1] vs [F1] at [sec/page]; deployed free at [link].
