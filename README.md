# STRATOS — Strategic Intelligence and Learning Laboratory

STRATOS is an offline-first decision-science and strategic-learning application. It combines a practical analytical workspace with courses that teach the mathematics behind the tools. The browser application is the primary product; the Android wrapper uses the same web code.

## What the application contains

### 29 analytical laboratories
The core application covers decision analysis, strategic interaction, negotiation, Bayesian reasoning, behavioral economics, operations research, adversarial analysis, system dynamics, risk, forecasting, strategy design and causal reasoning.

The advanced strategy platform adds a Strategic Workbench, applied Strategy Challenges, sequential and correlated games, market design, networks and scheduling, portfolios and tail risk, and causal-method laboratories.

### Deep Strategy School
The Strategy School now has **19 structured theory courses containing 95 lessons**. The curriculum includes:

- Decision theory, expected utility, risk aversion, multi-attribute value and value of information.
- Normal-form games, dominance, Nash equilibrium, mixed strategies and finite bimatrix support enumeration.
- Bayesian games with types, conditional beliefs, joint priors and Bayesian Nash equilibrium.
- Sequential and repeated games, backward induction, subgame perfection and discounted cooperation.
- Bargaining, incentive compatibility, auctions, VCG and cooperative game theory.
- Linear and integer optimization, duality, shadow prices and sensitivity.
- Causal inference, potential outcomes, directed acyclic graphs, DiD, IV, RD and weighting.
- Behavioral economics, robustness, evolutionary games, risk simulation, systems dynamics, forecasting, portfolios, networks, scheduling and strategic execution.

Lessons contain formal statements, step-by-step derivations, worked examples, common pitfalls and graded knowledge checks with explanations. Learners can save their own notes and mark lessons studied. Progress, notes and exercise results are stored locally in the browser. The original shorter course catalogue remains available as a reference library.

## Mathematical engine and solver scope

The mathematical engine contains pure functions; it does not depend on the DOM, local storage or network services.

- **N-player pure Nash:** finite normal-form games with 2–6 players, 2–5 actions per player and up to 20,000 profiles. It checks unilateral pure-action deviations; it does not enumerate mixed N-player equilibria.
- **Bimatrix Nash:** two-player games with rectangular payoff matrices. Support enumeration searches isolated equilibria with equal-sized supports and is complete for non-degenerate finite bimatrix games, subject to a support-pair computation limit. Degenerate games can have unequal supports or continua; the solver may not enumerate every equilibrium in those cases.
- **Correlated equilibrium:** the current welfare-maximizing correlated-equilibrium implementation is limited to 2×2 games.
- **Bayesian Nash:** two players, each with 1–6 types and 2–5 actions, using a supplied joint type-probability matrix that may be correlated. It enumerates pure type-contingent strategy profiles up to 20,000 profiles; it does not enumerate mixed Bayesian equilibria.
- **Extensive-form games:** finite, two-player, perfect-information game trees solved by backward induction.
- **Auctions and VCG:** simple single-item submitted-bid comparisons and a two-item VCG allocation example. These are not general strategic auction solvers.
- **Optimization:** two-phase simplex for continuous non-negative linear programs; branch-and-bound for integer programs, currently treating all decision variables as integers and enforcing a finite node limit.
- **Portfolio analysis:** two-asset mean-variance calculations with an analytical minimum-variance weight and a coarse visualization grid.
- **Causal tools:** educational estimators and point calculations. The current causal laboratories do not provide a complete inference workflow with standard errors, confidence intervals and design-specific diagnostics.

Every numerical result is conditional on the model, data, assumptions and limitations stated in the relevant laboratory or course.

## Architecture

- **engine.js:** mathematical functions, independent of UI and browser storage.
- **app.js:** core laboratories, local workspace and application navigation.
- **advanced.js:** advanced strategy laboratories and their original guided content.
- **platform.js:** Strategic Workbench, challenges and integrated analytical tools.
- **learning.js:** deep courses, derivations, worked examples, grading, local progress and notes.
- **styles.css:** responsive interface.
- **sw.js** and **manifest.webmanifest:** offline-capable progressive web app.
- Capacitor packages the same web application for Android. The browser version remains the primary development target.

All calculations and learning records operate locally. No AI API, account or application server is required.

## Run and test

- Serve the repository root with a static HTTP server, or use the GitHub Pages deployment.
- Install dependencies: npm install
- Run all mathematical and integration tests: npm test
- Check JavaScript syntax: npm run check
- Prepare Capacitor web assets: npm run android:prepare
- Generate or synchronize the Android project only when needed: npm run android:add or npm run android:sync

GitHub Actions checks JavaScript syntax, runs the test suite and verifies the offline/Capacitor bundle. GitHub Pages deploys the browser application. The Android APK workflow is manual-only so normal browser development does not trigger APK builds.

## Important assumptions and limitations

- A solver can be mathematically correct and still be inappropriate for a real problem if the inputs or model assumptions are wrong.
- The N-player and Bayesian solvers are pure-strategy enumerators; absence of a pure equilibrium does not establish that no mixed equilibrium exists.
- The bimatrix support solver explicitly warns about degeneracy and its equal-support enumeration limit.
- EDD minimizes maximum lateness in the standard single-machine setting; it does not generally minimize total or weighted tardiness.
- Simulation precision does not remove model uncertainty. More Monte Carlo draws reduce sampling noise, not misspecification.
- Causal association, a numerical causal estimate or a diagram does not by itself establish causation. Identification assumptions and uncertainty analysis remain essential.
- Workbench records are snapshots of inputs and visible outputs at the time they are saved; they do not automatically recalculate when another laboratory changes.
- Treat financial and other high-stakes outputs as educational analysis, not as individualized recommendations.
