# 04 · gesture-pose-trainer

> Record gestures or exercise moves in the browser, train a small temporal model, and get live feedback and rep counts.

**Status:** PLAN (not built yet). **Difficulty:** Medium-High (estimate). **Time:** about 5–6 weeks part-time (estimate).

## Problem
Single-frame pose tools cannot tell what a move means. A move is a sequence over time. This project collects landmark sequences, trains a temporal classifier, and runs it live. Keep it non-medical: fitness-style and gesture use only.

## What makes it advanced
- MediaPipe landmarks run in the browser, in a Web Worker.
- You build your own labeled dataset in the app. No Kaggle download.
- You train a PyTorch temporal model (LSTM or small Transformer) and compare it to a simple baseline.
- You export the trained model to run live (ONNX Runtime Web; verify op support).
- You test generalization on people not in the training data.

## Architecture
```mermaid
flowchart LR
  Cam[Webcam] --> UI[Next.js + TypeScript]
  UI --> MP[MediaPipe Tasks Vision<br/>WASM, Web Worker]
  MP --> LM[Landmark sequences]
  LM -->|record + label| API[FastAPI]
  API --> DB[(Neon Postgres: sessions)]
  API --> TR[PyTorch trainer<br/>baseline + LSTM/Transformer]
  TR --> ONNX[ONNX model]
  ONNX --> UI
  LM --> LIVE[Live classifier + rep counter]
  LIVE --> UI
```

## Tech stack
| Layer | Choice |
|---|---|
| Frontend | Next.js + TypeScript, `@mediapipe/tasks-vision`, Web Worker |
| Landmarks | MediaPipe pose and hand landmarkers (Apache-2.0 doc samples per notes; verify model terms) |
| Training | PyTorch: baseline (logistic regression or small MLP) vs LSTM/Transformer |
| Backend | FastAPI + PyTorch (store sequences, train jobs, eval) |
| Serving | ONNX Runtime Web in the browser |

## Cost table (all free)
| Item | Tool | Cost |
|---|---|---|
| Training compute | Local CPU or Kaggle free GPU (landmark data is small) | $0 |
| Landmark extraction | MediaPipe in the browser | $0 |
| Frontend hosting | Vercel Hobby (non-commercial only) | $0 |
| API hosting | Render free (sleeps after 15 min) | $0 |
| Database | Neon free tier | $0 |
| Data | Self-recorded sequences; optional public set | $0 |

## Datasets and licenses
| Dataset | Use | License note |
|---|---|---|
| Self-recorded sequences | Main training and test data | You own it; get written consent from every volunteer |
| Public gesture or action sets (e.g. a sign or exercise set) | Optional extra | Verify license before use |

Store landmarks only, not video. This lowers privacy risk.

## Build plan (weekly milestones)
| Week | Goal | Done when |
|---|---|---|
| 1 | Repo, CI, MediaPipe landmarks drawn live | Skeleton overlay works |
| 2 | Recording UI, labels, FastAPI storage | 5+ gestures recorded |
| 3 | Data pipeline: normalize, window, split by person | No person appears in both train and test |
| 4 | Train baseline and temporal model; log experiments | Comparison table started |
| 5 | Export to ONNX, live classifier, rep counter | Live prediction in browser |
| 6 | Test with new volunteers, error analysis, demo, write-up | Demo checklist complete |

## Evaluation plan
Report only measured numbers.
- Split by person, never by random frame. Otherwise results leak.
- Classification: accuracy, macro-F1, confusion matrix.
- Rep counting: mean absolute error vs hand-counted reps on [N] sets.
- Latency: landmark time + model time per frame, FPS, p95.
- Robustness: lighting, camera angle, distance, clothing.

| Model | Macro-F1 | Accuracy | Params | p95 ms |
|---|---|---|---|---|
| Baseline | | | | |
| LSTM | | | | |
| Transformer | | | | |

| Rep counting | MAE | Sets |
|---|---|---|
| [exercise] | | |

## License and risk traps
- Do not give medical advice or diagnosis. Say "not medical" in the app.
- Body and hand data is personal. Get consent, store landmarks only, and offer delete.
- Check MediaPipe model and asset terms (only doc code samples are confirmed Apache-2.0 in notes).
- MediaPipe detection can block the UI thread: use a Web Worker.
- Random frame splits give fake high scores.
- Small self-made datasets overfit: report variance over seeds.
- Vercel Hobby is non-commercial only.

## Limitations (fill after building)
- [Number of people and gestures in the dataset]
- [Poor lighting, partial body, side view]
- [Gestures it confuses]

## Demo checklist
- [ ] Live demo link works in a clean browser
- [ ] GIF showing a gesture and the rep counter
- [ ] Consent note and "not medical" note visible
- [ ] Person-wise split confirmed in the code
- [ ] Results tables filled with real numbers
- [ ] Quickstart tested from a fresh clone
- [ ] CI green; no raw video committed

## Resume bullet templates
- Built a gesture and exercise trainer with [MediaPipe, PyTorch, Next.js]; the temporal model reached [macro-F1] vs [baseline] on [N] unseen people.
- Counted reps with [MAE] error over [N] sets at [FPS] in the browser.
- Designed a person-wise evaluation and found [failure mode], improving [metric] by [Δ].
- Shipped CI ([tests, lint]) and an ONNX export so the model runs live on-device.
