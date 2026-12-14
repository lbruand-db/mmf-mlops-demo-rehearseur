---
version: 1
title: "MMF MLOps on Databricks: drift, detection, and per-series selection"
---

## Section: The setup {#setup}

### Annotation: One bundle, four jobs {#intro}
---
timestamp: 40
color: #1b3139
autopause: true
---

A small but complete forecasting pipeline: about 200 M5 products, one low-volume department (HOBBIES_2) standing in for a spare-parts family. MMF does the forecasting; the scheduling, monitoring and selection around it are what we built. All four jobs come from one Asset Bundle: setup, shock, fast-forward (the timeline) and a paused weekly tick. Time is simulated; everything else is real.

### Annotation: The shock, in the data {#shock}
---
timestamp: 46847
color: #ff3621
---

Query Q1: weekly demand of the spare-parts family, from `sales_full`.

### Annotation: Demand collapses on 1 March {#shock-result}
---
timestamp: 146500
color: #ff3621
autopause: true
---

5 to 8 units a week until the end of February, then 1 to 4 from the week of 2016-02-29. A design change retires the part, and demand drops to a third. That is the regime change we want to catch.

## Section: What MMF writes {#outputs}

### Annotation: Local models live in a Delta table {#local-models}
---
timestamp: 151251
color: #618793
autopause: true
---

`scoring_output` holds the forecasts as arrays, one row per series, and a `model_pickle` column of type binary. For local models, MMF stores the fitted model here, as a pickle: there is no registry entry behind it. Governance, lineage and versioning of local models are your job, and the Delta table is your registry. Global and foundation models are registered in Unity Catalog.

### Annotation: Every forecast meets its actual {#forecast-vs-actual}
---
timestamp: 159969
color: #618793
---

MMF backtests by refitting at many past dates. We explode the backtest windows into `forecast_vs_actual`: one row per series, model, forecast date and horizon day, with `yhat`, `y_actual` and `error`. About 230,000 pairs. Every metric, the dashboard and the alert read from here.

## Section: Monitoring {#monitoring}

### Annotation: The shock shows up on the dashboard {#dashboard}
---
timestamp: 176000
color: #ffab00
autopause: true
---

Weekly WAPE and bias by department, one-week horizon. Calm until March, then one line jumps: the spare-parts family, with a positive bias, so we over-forecast and would keep stocking a part nobody buys. It comes back down because MMF re-tests every model at every window on the latest data. Monitoring tells you when to re-run, instead of waiting for the next scheduled run.

### Annotation: The alert query is specific {#alert}
---
timestamp: 205400
color: #ffab00
autopause: true
---

Query Q2, the query behind the alert: one-week WAPE above 2.5 on slices with enough samples. All 10 rows are the spare-parts family, all with a positive bias; no other department appears. A Databricks SQL alert on this query would trigger an early re-run of the forecast job (not wired in this demo).

## Section: The selection adapts {#selection}

### Annotation: No promotion: the selection adapts {#selection-result}
---
timestamp: 258800
color: #00b379
autopause: true
---

Query Q3, MMF's own selection step: for each series, the model with the lowest backtest error, here per window. On the spare-parts family, Croston wins 2 windows out of 42 before the shock and 21 out of 56 after. Nobody promoted it: the next run's best-model table picks it. What you govern is the list of models, the metric and the selection rule, and that is code in the bundle.

### Annotation: The honest split {#wrap}
---
timestamp: 319000
color: #1b3139
autopause: true
---

None of this loop is built into MMF. MMF trains, backtests, writes forecasts to Delta, and registers global and foundation models. We added the timeline table, the metrics, the dashboard, the alert query and the best-model query. That is what to plan for when you move from a demo to production.
