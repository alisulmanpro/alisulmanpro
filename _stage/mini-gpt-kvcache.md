# 14 · mini-gpt-kvcache

> **Status: PLAN.** Nothing here is built yet. All numbers are placeholders.

**Pitch:** A small GPT built from scratch with RoPE, GQA, and a KV-cache, scaled to train on free GPUs, with a Next.js viewer that shows tokens, probabilities, and attention live.

## Problem
"GPT from scratch" tutorials are common. Few show why inference is fast or slow. This project builds the modern pieces by hand and measures what each one buys you.

## What makes it advanced
- Modern parts: RoPE, GQA, RMSNorm, your own BPE tokenizer.
- A KV-cache you write yourself, with a cache vs no-cache latency benchmark.
- Ablations: GQA vs full multi-head attention, with and without cache.
- An interactive attention and token-probability viewer.
- Honest scale: about 10–30M parameters, so it fits free GPU limits.

## Architecture
```mermaid
flowchart LR
  D[Dataset subset] --> TK[BPE tokenizer - trained by you]
  TK --> TR[Trainer - PyTorch, checkpoints]
  TR --> CK[(Weights + metrics)]
  CK --> API[FastAPI: SSE token stream]
  API --> KV[Inference engine with KV-cache]
  API --> W[Next.js + TypeScript: chat, attention heatmap, loss curve]
```
Data flow: train on Kaggle or Colab. Save checkpoints and metrics to the HF Hub or W&B (a Kaggle notebook cannot call your local server). FastAPI loads the weights on CPU and streams tokens with Server-Sent Events.

## Tech stack
- **Model/training:** PyTorch, own tokenizer
- **Backend:** FastAPI, SSE streaming
- **Frontend:** Next.js + TypeScript, charts, attention heatmaps
- **Tracking:** MLflow or W&B free tier (verify)
- **Packaging:** Docker, GitHub Actions

## Cost table (all $0)
| Item | Choice | Cost |
|---|---|---|
| Training compute | Kaggle: about 30 GPU-h/week, 12 h sessions, T4 x2 (third-party; verify). Colab free is variable. Lightning about 15 credits/month (third-party; verify) | $0 |
| Inference hosting | CPU backend on Render free (sleeps after 15 min, ~1 min cold start; RAM unlisted, verify). Keep the model small | $0 |
| Frontend hosting | Vercel Hobby (verify terms) | $0 |
| Weights storage | HF Hub model repo (verify limits) | $0 |
| Data | TinyStories or a FineWeb-Edu subset (verify license) | $0 |

Plan for checkpoint and resume: Kaggle caps sessions at 12 h and Lightning at 4 h.

## Datasets
| Item | License note |
|---|---|
| TinyStories | Verify license |
| FineWeb-Edu subset | Verify license |
| Your tokenizer and weights | Yours; add a model card |

## Build plan (weekly milestones; estimates)
1. **Week 1:** BPE tokenizer. Data pipeline. Tiny GPT block with tests.
2. **Week 2:** Add RoPE, RMSNorm, and GQA. Unit-test each against a reference.
3. **Week 3:** First training run on a small config. Loss curve. Checkpoint and resume.
4. **Week 4:** Full run on Kaggle (about 4–12 h; estimate). Sample text. Model card.
5. **Week 5:** Write the KV-cache. Test that cached and uncached outputs match. Benchmark latency.
6. **Week 6:** FastAPI SSE streaming. Return per-step top-k probabilities and attention weights.
7. **Week 7:** Next.js chat and attention viewer. Live loss curve from stored metrics.
8. **Week 8:** Ablation table, Docker, CI, README, GIF, blog post.

## Evaluation plan
| Metric | MHA, no cache | GQA, no cache | GQA + KV-cache |
|---|---|---|---|
| Validation loss / perplexity | [ ] | [ ] | [ ] |
| Params | [ ] | [ ] | [ ] |
| Latency per token p50 / p95 (ms) | [ ] | [ ] | [ ] |
| Throughput (tokens/s) | [ ] | [ ] | [ ] |
| KV memory at length L | [ ] | [ ] | [ ] |
| Training time (GPU-h) | [ ] | [ ] | n/a |

Also: output match test (cache vs no cache), sample generations (good and bad), and latency vs sequence length.

## License and risk traps
- Do not copy nanoGPT or nanochat code. Cite them if you borrow ideas. Check their licenses.
- Unmodified tutorial forks look generic. The benchmarks and viewer are your difference.
- Check the dataset license before you publish weights.
- Full nanochat-scale training is out of free range. Stay small.
- Free hosts sleep. Keep a GIF and add a "waking up" state.
- ZeroGPU is for Gradio Spaces and gives about 5 min/day on free accounts (per notes). It is not needed here.

## Limitations
- [Small model; weak reasoning and facts]
- [Trained on N tokens only]
- [Fill after evaluation]

## Demo checklist
- [ ] Live link and a 10–20 s GIF of streaming plus attention heatmap
- [ ] Model card (use HF section names: uses, limits, training, evaluation)
- [ ] Safetensors weights on the HF Hub
- [ ] Quickstart tested from a fresh clone
- [ ] Numbers in README match code output

## Resume bullet templates
- Built a [N]M-parameter GPT from scratch in PyTorch (RoPE, GQA, RMSNorm, custom BPE), reaching [X] validation perplexity in [Y] GPU-hours on free GPUs.
- Implemented a KV-cache that cut p95 per-token latency from [A] to [B] ms at [L] tokens, with outputs verified identical.
- Shipped a FastAPI SSE + Next.js viewer showing live attention and token probabilities at [link].

## Difficulty and time (estimates)
- Difficulty: **Medium–High**
- Time: **6–8 weeks** at 10–15 h/week (estimate; not from the notes, verify against your pace)
