# STRATOS — Strategic Intelligence and Learning Laboratory

STRATOS is an offline-first decision-science and strategic-learning application. It combines a practical analytical workspace with courses that teach the mathematics behind the tools. The browser application is the primary product; the Android wrapper uses the same web code.

## What the application contains

### 29 analytical laboratories
The core application covers decision analysis, strategic interaction, negotiation, Bayesian reasoning, behavioral economics, operations research, adversarial analysis, system dynamics, risk, forecasting, strategy design and causal reasoning.

The advanced strategy platform adds a Strategic Workbench, applied Strategy Challenges, sequential and correlated games, market design, networks and scheduling, portfolios and tail risk, and causal-method laboratories.

### Deep Strategy School
The Strategy School now has **26 courses and 133 lessons**: 7 beginner preparation courses with 38 plain-language lessons, followed by 19 formal theory courses with 95 lessons. The beginner pathway starts from zero and teaches the language, intuition and basic mathematics needed for the formal curriculum. The curriculum includes:

- Decision theory, expected utility, risk aversion, multi-attribute value and value of information.
- Normal-form games, dominance, Nash equilibrium, mixed strategies and finite bimatrix support enumeration.
- Bayesian games with types, conditional beliefs, joint priors and Bayesian Nash equilibrium.
- Sequential and repeated games, backward induction, subgame perfection and discounted cooperation.
- Bargaining, incentive compatibility, auctions, VCG and cooperative game theory.
- Linear and integer optimization, duality, shadow prices and sensitivity.
- Causal inference, potential outcomes, directed acyclic graphs, DiD, IV, RD and weighting.
- Behavioral economics, robustness, evolutionary games, risk simulation, systems dynamics, forecasting, portfolios, networks, scheduling and strategic execution.

Formal lessons contain statements, step-by-step derivations, worked examples, common pitfalls and graded knowledge checks. Beginner lessons add plain-language explanations, everyday analogies, vocabulary cards and guided formula walkthroughs. Formal courses link back to the specific beginner courses that prepare their prerequisites. Learners can save notes and mark lessons studied. The course catalogue now has text search and progress filters for both pathways: not started, in-progress and completed courses. Progress, notes and exercise results are stored locally in the browser. The original shorter course catalogue remains available as a reference library.

## Mathematical engine and solver scope

The mathematical engine contains pure functions; it does not depend on the DOM, local storage or network services.

- **N-player pure Nash:** finite normal-form games with 2–6 players, 2–5 actions per player and up to 20,000 profiles. It checks unilateral pure-action deviations.
- **N-player mixed Nash candidates:** numerical support search for 2–4 players, 2–3 actions per player and up to 256 profiles. It uses deterministic multi-start Newton iterations on mixed-strategy indifference equations, then verifies every candidate against all unilateral pure-action deviations. It is bounded and not globally complete; a zero-result search does not prove no mixed equilibrium exists.
- **Bimatrix Nash:** two-player games with rectangular payoff matrices. Every non-empty row/column support pair is checked by linear best-response feasibility programs. Unequal support sizes are allowed. For a fixed support, each player's feasible mixture set is a convex polytope; the solver returns a representative interior strategy and coordinate-wise probability maxima, so it can expose continua rather than pretending a single representative is the whole equilibrium set. Enumeration is subject to a support-pair limit and numerical LP tolerance.
- **Correlated equilibrium:** the current welfare-maximizing correlated-equilibrium implementation is limited to 2×2 games.
- **Bayesian pure Nash:** two players, each with 1–6 types and 2–5 actions, using a supplied joint type-probability matrix that may be correlated. It enumerates pure type-contingent strategy profiles up to 20,000 profiles.
- **Bayesian mixed Nash candidates:** converts each positive-probability type into a type-agent with conditional expected payoffs, preserving correlated type priors. The current numerical search is limited to 2–4 active type agents, 2–3 actions per type and 256 action profiles. It uses the bounded mixed N-player search and is not globally complete. Zero-prior types are unrestricted and returned as null.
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
- **stratos-course-content.js:** the unified 7-course beginner and 19-course formal curriculum (134 lessons total).
- **learning.js:** course rendering, guided practice, worked examples, grading, local progress and notes.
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

GitHub Actions checks JavaScript syntax, runs the test suite and verifies the offline/Capacitor bundle. The Pages workflow gives each retry attempt a unique artifact name, preventing stale artifacts from making the deploy step ambiguous. The Android APK workflow is manual-only so normal browser development does not trigger APK builds.

## Important assumptions and limitations

- A solver can be mathematically correct and still be inappropriate for a real problem if the inputs or model assumptions are wrong.
- The pure N-player and pure Bayesian solvers enumerate pure strategies only. Their mixed-search counterparts are bounded numerical candidate searches, not complete equilibrium enumerators; absence of a returned candidate does not establish non-existence.
- The bimatrix solver checks all non-empty support pairs within its configured limit. For continua, it reports a representative strategy and a description of the corresponding best-response polytope rather than listing infinitely many points.
- EDD minimizes maximum lateness in the standard single-machine setting; it does not generally minimize total or weighted tardiness.
- Simulation precision does not remove model uncertainty. More Monte Carlo draws reduce sampling noise, not misspecification.
- Causal association, a numerical causal estimate or a diagram does not by itself establish causation. Identification assumptions and uncertainty analysis remain essential.
- Workbench records are snapshots of inputs and visible outputs at the time they are saved; they do not automatically recalculate when another laboratory changes.
- Treat financial and other high-stakes outputs as educational analysis, not as individualized recommendations.
