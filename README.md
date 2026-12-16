# STRATOS — Strategic Intelligence Engine

STRATOS is an offline-first strategic decision science laboratory for the web and Android.

## Product principles
- Mathematical results are deterministic, transparent, and computed locally.
- AI is optional and never the source of mathematical truth.
- Every model exposes assumptions, limitations, and reproducible parameters.
- Responsive interface: desktop command-center layout and phone-first navigation.
- Compatible web app and Android APK, with Android 8.1 as a compatibility target.

## Initial laboratories
1. Decision analysis: weighted criteria, expected utility, regret, sensitivity.
2. Game theory: payoff matrices, best responses, pure Nash equilibria, mixed equilibrium for 2x2 zero-sum games.
3. Strategy tournaments: repeated Prisoner's Dilemma with configurable strategy agents.
4. Bayesian updating: binary hypotheses, likelihood ratios, sequential evidence.
5. Risk simulation: Monte Carlo outcomes, percentiles, downside probability.
6. Negotiation: BATNA, reservation values, ZOPA, Nash bargaining.
7. Forecasting: Brier score and calibration history.
8. Strategy design: OODA, pre-mortem, red-team and contingency planning.
9. Systems thinking: causal graphs and feedback-loop mapping.
10. Knowledge library: definitions, formulas, assumptions, and worked examples.

## Development
The initial release uses vanilla JavaScript, HTML and CSS to keep the web app lightweight and avoid a large runtime. Capacitor packages the same web application for Android. Core calculations run offline.

## Build
- Web: serve the repository root or deploy it as a static site.
- Android: run npm install, npx cap sync android, then build with Gradle.
- GitHub Actions is configured to build a debug APK artifact.

## Scientific integrity
STRATOS distinguishes mathematical outputs from scenario assumptions. A Nash equilibrium is not automatically a socially desirable outcome; Monte Carlo outputs are conditional on chosen distributions; forecasts are scored only when outcomes are resolved. The app is an analytical aid, not an oracle.