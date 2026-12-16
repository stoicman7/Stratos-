# STRATOS — Strategic Intelligence Engine

STRATOS is an offline-first strategic decision and learning laboratory for web and Android. It combines practical calculators with guided, beginner-oriented courses. The same interface is used by the browser app and Capacitor Android wrapper.

## Core laboratories
- Decision analysis: weighted criteria, expected value, regret and a decision journal.
- 2-player game theory: payoff matrices, best responses, Nash equilibria and mixed-equilibrium candidates.
- Strategy arena: repeated Prisoner's Dilemma with adaptive baseline agents.
- Negotiation: BATNA, reservation values, ZOPA and weighted Nash bargaining.
- Bayesian reasoning: posterior updating and Bayes factors.
- Behavioral economics, risk simulation, forecasting, adversarial analysis and strategy design.
- Systems thinking: causal-link mapping and discrete system dynamics.

## Advanced Strategy School
Every advanced laboratory includes a guided course, worked examples, glossary and an interactive tool:
1. **Multi-player and Bayesian games** — enumerate pure Nash equilibria in finite games with up to six players; solve pure Bayesian Nash equilibria for two players, two types and two actions each.
2. **Auctions, mechanism design and coalition games** — compare first-price and second-price single-item auctions; calculate three-player Shapley allocations from coalition values.
3. **Minimax and robust decisions** — compare maximin, minimax regret, expected value and Hurwicz criteria over multiple states.
4. **Linear and integer programming** — two-phase simplex for continuous non-negative LPs, plus branch-and-bound for all-integer variables.
5. **Evolutionary stability** — simulate two-strategy replicator dynamics and test the two-strategy ESS conditions.
6. **Causal inference and counterfactuals** — compare crude and stratified standardized effects; calculate potential outcomes under an illustrative structural model.
7. **Sensitivity and robustness maps** — sweep two uncertain inputs and show where strategy rankings change.
8. **Multi-agent scenario simulator** — simulate heterogeneous agents in a repeated public-goods environment.

## Technical architecture
- engine.js: pure mathematical functions, isolated from UI, storage and network.
- app.js: original laboratories and local workspace logic.
- advanced.js: advanced labs and learning courses.
- styles.css: responsive black, graphite and signal-red visual system.
- sw.js + manifest.webmanifest: offline-capable progressive web app.
- Capacitor 6 wraps the same web application as an Android APK. Android 8.1 (API 27) is within the intended compatibility range; test on the actual handset before relying on device-specific WebView behavior.
- Calculations run locally. No AI API, account or server is required.

## Run and test
- Web: serve the repository root with a static HTTP server, or enable GitHub Pages using GitHub Actions.
- Install dependencies: npm install
- Run mathematical tests: npm test
- Check JavaScript syntax: npm run check
- Prepare Android assets: npm run android:prepare
- Generate the Android project: npm run android:add
- Sync after web changes: npm run android:sync
- Build a debug APK from the generated Android project.

GitHub Actions validates the JavaScript and mathematical tests, prepares the Capacitor web bundle, deploys the Pages app, and builds a downloadable debug APK artifact.

## Assumptions and limitations
- The N-player solver enumerates pure-strategy equilibria only. The Bayesian solver covers two players, two types and two actions with independent type distributions; it enumerates pure Bayesian Nash equilibria.
- Auction calculations compare submitted bids under standard single-item rules; they do not optimize bids or model collusion, reserve prices, or risk preferences. Shapley allocations depend on entered coalition values.
- Robust decision rules are conditional on the states and probabilities supplied. Grid comparisons are not probabilities unless a probability distribution is explicitly applied.
- The LP solver supports linear objectives, linear constraints (≤, ≥, =) and non-negative continuous variables. The integer extension uses branch-and-bound with a finite node limit and currently treats all variables as integers.
- Replicator dynamics use a fixed two-strategy payoff matrix and deterministic integration. The public-goods model is illustrative, not a calibrated agent-based forecast.
- The stratified effect assumes measured strata are sufficient to adjust confounding. The counterfactual calculator is a structural-model illustration, not observed truth. Causal diagrams and calculations do not prove causality.
- Simulations and optimization results are only as reliable as their input data and assumptions. Validate high-stakes decisions independently.
