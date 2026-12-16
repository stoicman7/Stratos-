# STRATOS — Strategic Intelligence Engine

STRATOS is an offline-first strategic decision science laboratory for the web and Android. The same responsive interface is used by the browser app and the Capacitor Android wrapper.

## Laboratories
- Decision analysis: weighted multi-criteria ranking, expected value, regret and a decision journal.
- Game theory: 2×2 bimatrix payoff analysis, best responses, pure Nash equilibria and interior mixed-equilibrium candidates.
- Strategy arena: repeated Prisoner's Dilemma tournament with cooperation, defection, Tit-for-Tat, Generous Tit-for-Tat, Grim Trigger, Pavlov and random agents.
- Negotiation: BATNA/reservation values, ZOPA feasibility and weighted Nash surplus allocation.
- Bayesian reasoning: posterior updating and Bayes factors, with conditional-independence assumptions made explicit.
- Behavioral economics: prospect-theory value function and a cognitive-bias inspection checklist.
- Operations research: exact 0/1 knapsack optimization by dynamic programming.
- Adversarial analysis: red-team review, counter-move prompts and failure-mode priority scoring.
- Risk simulation: seeded Monte Carlo simulation using a triangular outcome distribution.
- Forecasting: timestamped probability forecasts and Brier scoring.
- Strategy design: OODA canvas, pre-mortem and saved strategy plans.
- Causal systems: causal-link mapping with explicit direction, polarity and delay.
- System dynamics: a discrete logistic stock-flow simulator with trajectory visualization.
- Knowledge library: definitions, assumptions and interpretation notes.

## Technical architecture
- `engine.js`: pure mathematical functions with no UI, storage or network dependencies.
- `app.js`: responsive application UI and local workspace logic.
- `styles.css`: scientific navy/blue design system.
- `sw.js` + `manifest.webmanifest`: offline-capable progressive web app.
- Capacitor 6: wraps the same web application as an Android APK. Android 8.1 (API 27) is within the intended compatibility range; test on the actual handset before relying on device-specific WebView behavior.
- All core calculations run locally. No AI API, account or server is required.

## Run and test
- Web: open the GitHub Pages deployment once Pages is enabled, or serve the repository root with any static HTTP server.
- Install dependencies: `npm install`
- Run mathematical tests: `npm test`
- Check JavaScript syntax: `npm run check`
- Prepare Android assets: `npm run android:prepare`
- Generate the Android project: `npm run android:add`
- Sync after web changes: `npm run android:sync`
- Build a debug APK with Android Studio/Gradle from the generated `android/` directory.

GitHub Actions validates the engine, prepares the web bundle, deploys the web app to Pages, and builds a downloadable debug APK artifact. The APK artifact appears under the successful Android workflow run.

## Scientific integrity and scope
STRATOS separates mathematical results from scenario assumptions. Equilibria are not automatically fair or socially optimal; Monte Carlo results are conditional on the chosen distribution; Bayesian repeated evidence assumes conditional independence unless modeled otherwise; risk-priority numbers are ordinal heuristics; causal diagrams do not prove causality. The current release is a functional prototype, not a validated forecasting or optimization authority. Always inspect assumptions and verify consequential decisions independently.
