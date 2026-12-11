# Everpix Lab — Can you save Everpix?

A self-contained interactive university Cloud Computing case study. Independent and unaffiliated with Everpix or AWS.

## Run locally

```sh
python -m http.server 8000
```

Open http://localhost:8000/ (ES modules require HTTP; do not open index.html using file://). No packages, backend, account, CDN or paid APIs. All paths are relative and work under a GitHub Pages project subdirectory.

## Publish

In repository Settings → Pages, choose Deploy from a branch, main, / (root). Save. The expected project URL is https://hadifadl.github.io/everpix-lab/ after deployment. The connector does not configure Pages settings.

## Modules

Historical story, representative interactive architecture, original monthly data explorer, 12-turn startup simulator with reproducible events and forecasts, postmortem, saved run comparisons, cloud break-even lab, FinOps playbook, AI economics calculator, knowledge assessment, instructor scenarios, CSV/JSON export and methodology. Browser local storage saves decisions and progress; no information leaves the device.

## Source structure

- index.html: semantic app shell
- styles.css: responsive light/dark design, reduced motion
- app.js: module navigation, SVG chart rendering, controls, quizzes and exports
- model.mjs: pure simulation, seeded events, calculators and score
- data/*.csv: selected original Everpix metrics
- data/history.js: local CSV text and original paths (bundled to avoid runtime fetch)
- tests/model.test.mjs: dependency-free model checks

## Historical source

https://github.com/everpix/Everpix-Intelligence (founders' published business data; individual source links in the methodology). Contemporary reporting corroborates the shutdown and impending bill. Original data are attributed to Everpix; repository code license is not a claim of ownership over third-party data. Monthly aggregate operating expense and cash series are not supplied. Historical metric definitions vary (signup counts vs active accounts, peak subscribers vs conversion, sales vs accrued revenue). The original lifetime P&L has an arithmetic discrepancy; values reproduced as reported.

## Model

All simulation assumptions are fictional and visible in model.mjs and the methodology screen. Annual cohorts separate receipts from recognized monthly revenue; storage accumulates over turns. The simulation does not establish that Everpix could have survived. See methodology for exact limitations and formulas. The score is a heuristic, not calibrated.

## Tests

```sh
node --test tests/model.test.mjs
```

Manual browser smoke test: open all modules, change sliders, compare historical data with different units, advance/undo a month, reload, save/compare a run, export CSV/JSON, switch themes, and check quiz feedback and mobile layout. 

## From Cloud to Storm redesign

The redesign branch adds an interactive cloud growth experiment, an editorial historical timeline, a keyboard-selectable SVG infrastructure graph, metric-driven mission control, a fictional event dispatch, profit/loss zones, AI request flow, and a chronological postmortem. `storm.css` and `design.mjs` contain the presentation layer. Existing data, scoring, simulation and storage keys are unchanged. Theme is dark by default for new visitors; stored preferences are respected. Motion preference defaults to System, following the operating system. Explicit On enables animations even when the device requests reduced motion; Off disables them. Visual thresholds are descriptive classroom cues, not new simulation rules. The architecture capacity and homepage unit economics are illustrative. For review, check out the redesign branch and serve locally; main remains the production branch.

Visual checks: slide homepage growth, select all nine architecture nodes via mouse/keyboard, scroll historical chapters, compare projected vs actual mission state, test profit/loss zones, move AI sliders, inspect turning points, and toggle motion/theme/navigation.

## Approved visual direction — Eclipse / Archive / Mission Control

The review branch now uses a single active stylesheet, `eclipse.css`, with shared typography, spacing, semantic color tokens, accessible controls and responsive breakpoints. The older CSS files are retained for reference but are not loaded.

- **Eclipse**: atmospheric violet eclipse illustration, spacious landing page, historical evidence strip, three learning paths and a separate interactive growth experiment.
- **The Archive**: paper-toned editorial dossier inside the Eclipse shell, serif headlines, documented milestones, source references and historical financial evidence. The cover illustration is explicitly conceptual.
- **Mission Control**: teal-accented simulation workspace, top-level mission status, separate business and infrastructure decision tabs, explicit forecasts, actual metrics/chart/history tabs and postmortem navigation. Hidden panels preserve their controls and values. The simulation engine, scoring, history datasets and saved-run keys are unchanged.

Archive paper and Mission Control use scoped palettes; the shell and general modules share Eclipse. Light mode is supported; the archive remains paper-toned intentionally. No remote fonts or external dependencies are required.

### Animated data rain

Eclipse illustrations now render falling data packets, occasional binary digits, fading trails, and a subtle cloud pulse. The packet count follows the existing illustrative workload level; fall speed responds to calm/warning/critical financial signals. Insolvency leaves a faint static trace. SVG clips the particles to the illustration and the global motion setting controls animation: System follows the device preference, On explicitly enables motion, and Off disables it. Changing a founder decision does not restart the actual-state cloud animation.

Motion regression check: a Chromium SVG fixture using the production animation and motion rules was checked in all six combinations of System/On/Off and reduced-motion/no-preference; all passed. Shutdown remains static even when On is selected.
