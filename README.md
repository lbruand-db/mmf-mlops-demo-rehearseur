# MMF MLOps demo: annotated replay

An interactive recorded walkthrough of the hands-on demo from the
"MLOps with MMF and MLflow" talk, built with
[rehearseur](https://github.com/lbruand/rehearseur) for annotated playback. It follows
the demo runbook, scenes 1 to 7 (the demo code is in a separate, private repository).

## Live replay

**[https://lbruand-db.github.io/mmf-mlops-demo-rehearseur/](https://lbruand-db.github.io/mmf-mlops-demo-rehearseur/)**

Jump straight to a moment with a deep link:

| Bookmark | Link |
|---|---|
| One bundle, four jobs | [`#intro`](https://lbruand-db.github.io/mmf-mlops-demo-rehearseur/#intro) |
| Demand collapses on 1 March | [`#shock-result`](https://lbruand-db.github.io/mmf-mlops-demo-rehearseur/#shock-result) |
| Local models live in a Delta table | [`#local-models`](https://lbruand-db.github.io/mmf-mlops-demo-rehearseur/#local-models) |
| Every forecast meets its actual | [`#forecast-vs-actual`](https://lbruand-db.github.io/mmf-mlops-demo-rehearseur/#forecast-vs-actual) |
| The shock shows up on the dashboard | [`#dashboard`](https://lbruand-db.github.io/mmf-mlops-demo-rehearseur/#dashboard) |
| The alert query is specific | [`#alert`](https://lbruand-db.github.io/mmf-mlops-demo-rehearseur/#alert) |
| No promotion: the selection adapts | [`#selection-result`](https://lbruand-db.github.io/mmf-mlops-demo-rehearseur/#selection-result) |
| The honest split | [`#wrap`](https://lbruand-db.github.io/mmf-mlops-demo-rehearseur/#wrap) |

What it shows, on M5 data with an injected shock on a spare-parts family:

1. **The setup**: one Asset Bundle, four jobs; the shock in the data.
2. **What MMF writes**: forecasts and pickled local models in `scoring_output`;
   `forecast_vs_actual` built from the backtest windows.
3. **Monitoring**: the AI/BI dashboard and the alert query.
4. **The selection adapts**: MMF re-tests every model on every run; on the shocked
   family the best model per series moves to Croston (2 → 21 windows). No promotion.

## Quick start

```bash
npm install
npm run dev
```

Use the table of contents to jump between the 10 bookmarks, or let it play.

## How it was recorded

The session was recorded on 2026-12-14 by injecting the rrweb recorder into the
Databricks UI and driving it through Chrome DevTools, using in-app navigation so the
whole demo is one document. Idle gaps longer than 1.5 s were shortened, so the replay
lasts about 5 minutes 20 seconds. Scene markers were turned into the annotation
timestamps in `public/mmf_mlops_demo.annotations.md`.

## Repository structure

```
mmf-mlops-demo-rehearseur/
├── src/App.jsx                         # RrwebPlayer with the recording and annotations
└── public/
    ├── mmf_mlops_demo.json             # rrweb recording (about 5 min)
    └── mmf_mlops_demo.annotations.md   # 10 bookmarks in 4 sections
```

## Replay fixes

Two things the raw recording needed, both applied here:

- **Result tables.** The SQL editor's result grid sits under a container that is
  `opacity: 0` until a script runs, which replay does not run. The recording's first
  snapshot carries one extra style rule (`.dg--root{opacity:1}`) so the tables show.
- **Dashboard charts.** The AI/BI charts are drawn on `<canvas>`. rehearseur builds its
  rrweb Replayer without canvas replay, so `vite.config.js` adds `UNSAFE_replayCanvas`
  to its options at build time. It is safe here: the recording is ours.

The recording shows the workspace URL, job names and the presenter's name from the
Databricks UI. Keep that in mind before publishing it.
