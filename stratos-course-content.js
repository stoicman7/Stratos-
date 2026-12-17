/*
 * STRATOS — Rewritten Beginner-to-Advanced Course Content Data
 * Generated as a self-contained data file with zero runtime dependencies.
 * Preserves all 7 beginner course IDs and all 19 deep theory course IDs,
 * plus legacy renderer compatibility fields (concept, equation, derivation,
 * worked, exercise, pitfall) inside every lesson.
 */

window.StratosCourseContent = {
  "beginnerCourses": [
    {
      "id": "starter-thinking",
      "path": "beginner",
      "level": "Level A — Foundations",
      "title": "Thinking clearly: how to turn a real problem into a model",
      "intro": "Learn how to take a messy, everyday decision and turn it into a clear, structured question you can actually analyze—without any advanced math.",
      "prerequisites": "None. Start here.",
      "prerequisiteIds": [],
      "requiredKnowledge": [
        "Basic reading and everyday problem-solving"
      ],
      "whyThisComesNext": "Every mathematical tool in STRATOS only works after you clearly define what decision you face, what you care about, and what limits apply.",
      "outcomes": [
        "Explain what a model is and why leaving out details makes it useful",
        "Write a precise decision question instead of a vague worry",
        "Separate choices, goals, constraints and consequences",
        "Distinguish verified facts from assumptions and unknowns",
        "Build a complete simple decision table from scratch"
      ],
      "nextCourseIds": [
        "starter-math",
        "starter-probability",
        "starter-strategy",
        "starter-evidence"
      ],
      "units": [
        {
          "id": "starter-thinking-01",
          "title": "What is a model, and why do we use one?",
          "objective": "Explain what a model is in decision science and judge when leaving out a detail helps versus hurts.",
          "whyItMatters": "Real life has too many details to hold in your head at once. A good model keeps the details that actually change your decision and sets aside the rest.",
          "prerequisiteConcepts": [],
          "intuition": "Think of a city street map. It does not show every tree, crack in the sidewalk, or parked car. If it did, it would be too cluttered to read. A map is useful precisely because it is a simplified picture of reality built for one purpose: helping you get from A to B.",
          "analogy": "A subway map versus a satellite photograph.",
          "analogyLimit": "A map shows static connections, while a decision model also captures choices, goals, and what might happen next.",
          "concept": "A model is a deliberately simplified representation of a real situation built to answer a specific question. No model captures everything. Instead, you judge a model by whether it is clear, honest about what it ignores, and accurate enough to improve your decision.",
          "vocabulary": [
            {
              "term": "Model",
              "meaning": "A simplified picture of a real situation designed to help you answer a specific question."
            },
            {
              "term": "Abstraction",
              "meaning": "Choosing which details to leave out so the core problem stands out clearly."
            },
            {
              "term": "Scope",
              "meaning": "The boundary of what your model includes and what it intentionally leaves out."
            }
          ],
          "sections": [
            {
              "heading": "All models leave something out",
              "explanation": "When someone says 'that model is too simple,' ask: too simple for what? If you want to compare monthly bus passes versus buying a scooter, you do not need to model the exact weather on every Tuesday of next year."
            },
            {
              "heading": "What makes a detail worth keeping",
              "explanation": "Keep a detail if changing it would change which option you pick. Leave out details that affect every option equally or are too small to matter."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "You are choosing between taking the tram or a taxi to a morning exam in Constantine. Which details belong in your model: (a) travel time and reliability, (b) price in DZD, (c) the color of the tram seats?",
              "reasoning": [
                "Ask which details could change your choice between tram and taxi.",
                "Travel time and reliability directly affect whether you arrive on time.",
                "Price in DZD affects your budget: a taxi costs more than a tram ticket.",
                "The color of the tram seats does not affect arrival time, comfort enough to flip the choice, or cost."
              ],
              "answer": "Keep (a) travel time/reliability and (b) price in DZD. Leave out (c) seat color.",
              "interpretation": "A focused model with two key factors is far better than a noisy list of everything you can observe."
            }
          ],
          "guidedPractice": {
            "prompt": "A small bakery is deciding whether to stay open two extra hours each evening. Name two details to keep in the model and one detail to leave out.",
            "hints": [
              "Think about money coming in and money going out during those two hours.",
              "Ask whether the paint color on the delivery van affects evening sales."
            ],
            "solution": [
              "Keep expected extra bread/pastry sales (in DZD) during those two hours.",
              "Keep extra costs: electricity, ingredients, and staff wages for two extra hours.",
              "Leave out unrelated details like what supplier made the flour sacks."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "When is a simplified model actually useful?",
              "options": [
                "Only when it includes every single fact about the real world",
                "When it leaves out irrelevant details and keeps the factors that could change the decision",
                "Only when it uses complicated equations",
                "When it guarantees a 100% certain outcome"
              ],
              "answer": 1,
              "explanation": "A model that includes everything becomes as confusing as reality itself. Equations are optional; what matters is keeping decision-relevant facts and staying honest about limits."
            },
            {
              "type": "short-text",
              "prompt": "Give one example of a detail you would intentionally leave out when comparing two phone data plans.",
              "answer": "The phone company's logo color or office location.",
              "explanation": "Any detail that does not change price, data allowance, coverage, or contract terms can be left out without weakening the comparison."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A simpler model is always worse than a detailed one.",
              "correction": "Extra details add noise and make errors harder to spot. Add detail only when it could change your decision."
            }
          ],
          "summary": [
            "A model is a purposeful simplification of reality.",
            "Keep factors that can flip your choice; drop details that do not."
          ],
          "masteryChecklist": [
            "I can explain in one sentence why a map is a model.",
            "I can look at a real choice and separate relevant details from noise."
          ],
          "labConnections": [
            "Workbench"
          ],
          "derivation": [
            "Ask which details could change your choice between tram and taxi.",
            "Travel time and reliability directly affect whether you arrive on time.",
            "Price in DZD affects your budget: a taxi costs more than a tram ticket.",
            "The color of the tram seats does not affect arrival time, comfort enough to flip the choice, or cost."
          ],
          "worked": {
            "question": "You are choosing between taking the tram or a taxi to a morning exam in Constantine. Which details belong in your model: (a) travel time and reliability, (b) price in DZD, (c) the color of the tram seats?",
            "steps": [
              "Ask which details could change your choice between tram and taxi.",
              "Travel time and reliability directly affect whether you arrive on time.",
              "Price in DZD affects your budget: a taxi costs more than a tram ticket.",
              "The color of the tram seats does not affect arrival time, comfort enough to flip the choice, or cost."
            ],
            "answer": "Keep (a) travel time/reliability and (b) price in DZD. Leave out (c) seat color."
          },
          "exercise": {
            "type": "choice",
            "prompt": "When is a simplified model actually useful?",
            "answer": 1,
            "explanation": "A model that includes everything becomes as confusing as reality itself. Equations are optional; what matters is keeping decision-relevant facts and staying honest about limits.",
            "options": [
              "Only when it includes every single fact about the real world",
              "When it leaves out irrelevant details and keeps the factors that could change the decision",
              "Only when it uses complicated equations",
              "When it guarantees a 100% certain outcome"
            ]
          },
          "pitfall": "Common mistake: A simpler model is always worse than a detailed one. Correction: Extra details add noise and make errors harder to spot. Add detail only when it could change your decision."
        },
        {
          "id": "starter-thinking-02",
          "title": "Ask a precise question before doing any analysis",
          "objective": "Rewrite vague worries into specific, answerable decision questions.",
          "whyItMatters": "If your question is blurry, no calculation or chart can give you a useful answer.",
          "prerequisiteConcepts": [
            "starter-thinking-01: What a model is"
          ],
          "intuition": "Compare 'Should I do better with money?' with 'Should I put 50,000 DZD into a savings account or use it to buy a laptop that helps me freelance?' The first is a wish; the second is a choice you can actually evaluate.",
          "analogy": "Typing 'food' into a search engine versus 'open bakery within 1 km'.",
          "analogyLimit": "A decision question also specifies *who* is deciding and *over what time horizon*.",
          "concept": "A precise decision question names four things: (1) who is deciding, (2) the concrete options being compared, (3) the main goal or measure of success, and (4) the time horizon.",
          "vocabulary": [
            {
              "term": "Decision question",
              "meaning": "A clear question that names the decision-maker, the options, the goal, and the timeframe."
            },
            {
              "term": "Time horizon",
              "meaning": "The period over which you measure the results of a choice, such as one month, one year, or five years."
            }
          ],
          "sections": [
            {
              "heading": "From vague worry to concrete options",
              "explanation": "Replace words like 'better', 'good', or 'fix' with observable outcomes like 'lowest total cost over 12 months' or 'highest chance of passing the exam'."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Rewrite the vague question 'How do I improve my café?' into a precise decision question.",
              "reasoning": [
                "Who is deciding? The café owner.",
                "What concrete options exist? Keep current hours vs. open at 6:30 AM for commuters vs. add takeaway sandwiches.",
                "What is the goal? Increase monthly net profit (in DZD).",
                "What is the time horizon? Over the next 3 months."
              ],
              "answer": "Over the next 3 months, should the café owner keep current hours, open at 6:30 AM, or add takeaway sandwiches to maximize monthly net profit in DZD?",
              "interpretation": "Now you know exactly what data to gather: early-morning foot traffic, ingredient costs, and expected sandwich sales."
            }
          ],
          "guidedPractice": {
            "prompt": "A student asks: 'Should I study harder?' Add who, options, goal, and time horizon.",
            "hints": [
              "Pick two concrete study plans.",
              "Pick a clear goal like exam score or stress level."
            ],
            "solution": [
              "Decision-maker: the student.",
              "Options: study 2 hours daily with past exams vs. 4 hours daily re-reading notes.",
              "Goal: maximize final exam score while keeping sleep above 7 hours.",
              "Time horizon: the next 4 weeks."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which of the following is the best-formulated decision question?",
              "options": [
                "How can our team be more successful?",
                "Should our team hire one part-time developer or buy scheduling software to cut delivery delays over the next 6 months?",
                "Is software always good for business?",
                "Why are our customers unhappy?"
              ],
              "answer": 1,
              "explanation": "It names the decision-maker (our team), two specific options, a measurable goal (cut delivery delays), and a time horizon (6 months). The others are vague or descriptive."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A question asking 'why did X happen?' is the same as a decision question.",
              "correction": "Asking why describes the past; a decision question compares actions you can take next."
            }
          ],
          "summary": [
            "A precise decision question names: who, options, goal, and time horizon.",
            "Vague questions invite endless debate without clear action."
          ],
          "masteryChecklist": [
            "I can spot missing options or timeframes in a vague question.",
            "I can rewrite a personal or work worry as a sharp decision question."
          ],
          "labConnections": [
            "Workbench"
          ],
          "derivation": [
            "Who is deciding? The café owner.",
            "What concrete options exist? Keep current hours vs. open at 6:30 AM for commuters vs. add takeaway sandwiches.",
            "What is the goal? Increase monthly net profit (in DZD).",
            "What is the time horizon? Over the next 3 months."
          ],
          "worked": {
            "question": "Rewrite the vague question 'How do I improve my café?' into a precise decision question.",
            "steps": [
              "Who is deciding? The café owner.",
              "What concrete options exist? Keep current hours vs. open at 6:30 AM for commuters vs. add takeaway sandwiches.",
              "What is the goal? Increase monthly net profit (in DZD).",
              "What is the time horizon? Over the next 3 months."
            ],
            "answer": "Over the next 3 months, should the café owner keep current hours, open at 6:30 AM, or add takeaway sandwiches to maximize monthly net profit in DZD?"
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which of the following is the best-formulated decision question?",
            "answer": 1,
            "explanation": "It names the decision-maker (our team), two specific options, a measurable goal (cut delivery delays), and a time horizon (6 months). The others are vague or descriptive.",
            "options": [
              "How can our team be more successful?",
              "Should our team hire one part-time developer or buy scheduling software to cut delivery delays over the next 6 months?",
              "Is software always good for business?",
              "Why are our customers unhappy?"
            ]
          },
          "pitfall": "Common mistake: A question asking 'why did X happen?' is the same as a decision question. Correction: Asking why describes the past; a decision question compares actions you can take next."
        },
        {
          "id": "starter-thinking-03",
          "title": "Choices, goals, constraints and consequences",
          "objective": "Label the four building blocks of any decision problem without confusing goals with constraints.",
          "whyItMatters": "Many bad decisions happen because people treat a hard limit like a nice-to-have goal—or optimize the wrong thing while ignoring a limit.",
          "prerequisiteConcepts": [
            "starter-thinking-02: Precise decision questions"
          ],
          "intuition": "When planning a trip, your *choices* are where to go and how to travel. Your *goal* is maximum enjoyment. Your *constraint* is your maximum budget of 30,000 DZD and 3 vacation days. Your *consequence* is the actual trip experience and money spent.",
          "analogy": "Packing a suitcase: you choose what items to put in (choices), you want the best outfit options (goal), the suitcase cannot burst (constraint), and what you can actually wear when you arrive is the result (consequence).",
          "analogyLimit": "In real life, consequences often depend on uncertain events like weather or other people's reactions.",
          "concept": "Every decision model separates four distinct elements: (1) Choices (actions you control), (2) Goals/Objectives (what you want to maximize or minimize), (3) Constraints (hard rules or limits an option must obey), and (4) Consequences (the resulting outcomes).",
          "vocabulary": [
            {
              "term": "Choice (Action)",
              "meaning": "Something directly under your control that you can decide to do or not do."
            },
            {
              "term": "Goal (Objective)",
              "meaning": "The measure you want to make as high (or as low) as possible."
            },
            {
              "term": "Constraint",
              "meaning": "A hard limit or requirement that rules out unacceptable options."
            },
            {
              "term": "Consequence (Outcome)",
              "meaning": "What actually happens as a result of your choice."
            }
          ],
          "sections": [
            {
              "heading": "Hard limits vs. preferences",
              "explanation": "A constraint is binary: you either satisfy it (spend <= 30,000 DZD) or you break it. A goal is graded: more enjoyment or lower cost is better."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A workshop has a budget of 80,000 DZD to buy tools and wants to finish jobs as fast as possible. Classify: (1) buy electric saw vs. hand saw, (2) finish jobs quickly, (3) spend at most 80,000 DZD, (4) average job time drops by 30 minutes.",
              "reasoning": [
                "Buying an electric saw vs. hand saw is under the workshop's direct control -> Choice.",
                "Finishing jobs as fast as possible is what they want to improve -> Goal.",
                "Spending at most 80,000 DZD is a hard boundary -> Constraint.",
                "Average job time dropping by 30 minutes is the result of the choice -> Consequence."
              ],
              "answer": "(1) Choice, (2) Goal, (3) Constraint, (4) Consequence.",
              "interpretation": "Any tool combination costing 85,000 DZD is ruled out immediately by the constraint, even if it is fast."
            }
          ],
          "guidedPractice": {
            "prompt": "You are choosing an apartment to rent. Classify: 'rent must not exceed 35,000 DZD/month' and 'prefer a quiet street'.",
            "hints": [
              "Which one strictly disqualifies an apartment?",
              "Which one helps you rank two qualifying apartments?"
            ],
            "solution": [
              "'Rent must not exceed 35,000 DZD/month' is a constraint (hard limit).",
              "'Prefer a quiet street' is a goal (helps rank feasible apartments)."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "A delivery manager says: 'Trucks must carry no more than 2,000 kg.' What part of the decision model is this?",
              "options": [
                "A choice",
                "A goal",
                "A constraint",
                "An assumption"
              ],
              "answer": 2,
              "explanation": "It is a hard safety/physical limit that cannot be violated. Options exceeding 2,000 kg are infeasible."
            }
          ],
          "misconceptions": [
            {
              "misconception": "If something is important, call it a goal.",
              "correction": "Important limits that cannot be broken (safety, budget, legal rules) are constraints, not goals."
            }
          ],
          "summary": [
            "Separate what you control (choices), what you optimize (goals), what limits you (constraints), and what results (consequences)."
          ],
          "masteryChecklist": [
            "I can label choices, goals, constraints, and consequences in any short scenario."
          ],
          "labConnections": [
            "Optimization Lab",
            "Workbench"
          ],
          "derivation": [
            "Buying an electric saw vs. hand saw is under the workshop's direct control -> Choice.",
            "Finishing jobs as fast as possible is what they want to improve -> Goal.",
            "Spending at most 80,000 DZD is a hard boundary -> Constraint.",
            "Average job time dropping by 30 minutes is the result of the choice -> Consequence."
          ],
          "worked": {
            "question": "A workshop has a budget of 80,000 DZD to buy tools and wants to finish jobs as fast as possible. Classify: (1) buy electric saw vs. hand saw, (2) finish jobs quickly, (3) spend at most 80,000 DZD, (4) average job time drops by 30 minutes.",
            "steps": [
              "Buying an electric saw vs. hand saw is under the workshop's direct control -> Choice.",
              "Finishing jobs as fast as possible is what they want to improve -> Goal.",
              "Spending at most 80,000 DZD is a hard boundary -> Constraint.",
              "Average job time dropping by 30 minutes is the result of the choice -> Consequence."
            ],
            "answer": "(1) Choice, (2) Goal, (3) Constraint, (4) Consequence."
          },
          "exercise": {
            "type": "choice",
            "prompt": "A delivery manager says: 'Trucks must carry no more than 2,000 kg.' What part of the decision model is this?",
            "answer": 2,
            "explanation": "It is a hard safety/physical limit that cannot be violated. Options exceeding 2,000 kg are infeasible.",
            "options": [
              "A choice",
              "A goal",
              "A constraint",
              "An assumption"
            ]
          },
          "pitfall": "Common mistake: If something is important, call it a goal. Correction: Important limits that cannot be broken (safety, budget, legal rules) are constraints, not goals."
        },
        {
          "id": "starter-thinking-04",
          "title": "Facts, assumptions and unknowns",
          "objective": "Separate verified evidence from working guesses and open questions so hidden assumptions cannot ambush your decision.",
          "whyItMatters": "Most disastrous plans do not fail because of bad arithmetic; they fail because someone treated a hopeful guess as a proven fact.",
          "prerequisiteConcepts": [
            "starter-thinking-03: Choices, goals, constraints and consequences"
          ],
          "intuition": "When estimating a trip cost, the fuel price posted at the station today is a *fact*. Thinking traffic will be light on Thursday afternoon is an *assumption*. Whether your friend will actually be free on Saturday is an *unknown*.",
          "analogy": "Building a house: concrete measurements are facts, assuming it won't rain during pouring week is an assumption, and hidden pipes underground are unknowns.",
          "analogyLimit": "In models, you can still move forward with an assumption as long as you write it down and test what happens if it is wrong.",
          "concept": "A fact is directly verified and supported by evidence. An assumption is a working statement you temporarily treat as true so you can analyze the problem. An unknown is a missing piece of information whose true value you do not yet know.",
          "vocabulary": [
            {
              "term": "Fact",
              "meaning": "A verifiable statement backed by current observation or reliable records."
            },
            {
              "term": "Assumption",
              "meaning": "A working belief accepted temporarily to keep analysis moving, which should be tested."
            },
            {
              "term": "Unknown",
              "meaning": "A missing piece of information that could materially affect the result."
            }
          ],
          "sections": [
            {
              "heading": "Write assumptions down explicitly",
              "explanation": "Hidden assumptions are dangerous because you never notice when they break. Written assumptions become easy to check and update later."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A tutor plans to launch an online course. Classify: (a) 'I currently have 12 active students', (b) 'At least half of them will buy the video course', (c) 'How many new strangers will sign up next month?'",
              "reasoning": [
                "12 active students can be counted directly in the roster -> Fact.",
                "Predicting half will buy is a working guess -> Assumption.",
                "Next month's new stranger sign-ups are not yet known -> Unknown."
              ],
              "answer": "(a) Fact, (b) Assumption, (c) Unknown.",
              "interpretation": "Before spending money recording videos, the tutor should test assumption (b) by asking the 12 students directly."
            }
          ],
          "guidedPractice": {
            "prompt": "Identify one fact, one assumption, and one unknown when deciding whether to buy a used laptop.",
            "hints": [
              "What can you check right now?",
              "What are you hoping stays true for 2 years?"
            ],
            "solution": [
              "Fact: The seller's asking price is 65,000 DZD.",
              "Assumption: The battery will still hold a charge for 2 hours after a few months.",
              "Unknown: Whether the previous owner ever spilled liquid on the keyboard."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "A restaurant owner states: 'Customers will definitely pay 20% more if we change our menu font.' What is this statement?",
              "options": [
                "A verified fact",
                "An untested assumption",
                "A mathematical constraint",
                "A known consequence"
              ],
              "answer": 1,
              "explanation": "It is a prediction about future customer behavior without evidence backing it. Calling it an assumption flags that it should be tested first."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Good analysts make no assumptions.",
              "correction": "Every model of the future uses assumptions. Good analysts make them visible and check how sensitive the decision is to them."
            }
          ],
          "summary": [
            "Label facts, assumptions, and unknowns separately.",
            "Test the assumption that would hurt most if it turned out to be wrong."
          ],
          "masteryChecklist": [
            "I can spot an assumption disguised as a fact.",
            "I know why writing assumptions down protects me from surprises."
          ],
          "labConnections": [
            "Robustness Lab",
            "Workbench"
          ],
          "derivation": [
            "12 active students can be counted directly in the roster -> Fact.",
            "Predicting half will buy is a working guess -> Assumption.",
            "Next month's new stranger sign-ups are not yet known -> Unknown."
          ],
          "worked": {
            "question": "A tutor plans to launch an online course. Classify: (a) 'I currently have 12 active students', (b) 'At least half of them will buy the video course', (c) 'How many new strangers will sign up next month?'",
            "steps": [
              "12 active students can be counted directly in the roster -> Fact.",
              "Predicting half will buy is a working guess -> Assumption.",
              "Next month's new stranger sign-ups are not yet known -> Unknown."
            ],
            "answer": "(a) Fact, (b) Assumption, (c) Unknown."
          },
          "exercise": {
            "type": "choice",
            "prompt": "A restaurant owner states: 'Customers will definitely pay 20% more if we change our menu font.' What is this statement?",
            "answer": 1,
            "explanation": "It is a prediction about future customer behavior without evidence backing it. Calling it an assumption flags that it should be tested first.",
            "options": [
              "A verified fact",
              "An untested assumption",
              "A mathematical constraint",
              "A known consequence"
            ]
          },
          "pitfall": "Common mistake: Good analysts make no assumptions. Correction: Every model of the future uses assumptions. Good analysts make them visible and check how sensitive the decision is to them."
        },
        {
          "id": "starter-thinking-05",
          "title": "Build your first simple decision model",
          "objective": "Combine options, possible situations, and outcomes into a clear decision table and pick a sensible choice.",
          "whyItMatters": "A decision table is the simplest formal model in all of decision science. Every advanced tool in STRATOS builds directly on this idea.",
          "prerequisiteConcepts": [
            "starter-thinking-01 to 04"
          ],
          "intuition": "Put your options down the left side (rows) and the things that could happen across the top (columns). Inside each box, write what happens for that combination. Suddenly, you can see the whole problem at a glance.",
          "analogy": "A timetable where rows are buses and columns are stops—each cell tells you exactly what you get.",
          "analogyLimit": "A timetable is fixed; a decision table lets you compare which row gives the best outcomes across possible futures.",
          "concept": "A decision table lists feasible actions as rows, possible future situations (states of the world) as columns, and consequences (payoffs) in each cell.",
          "vocabulary": [
            {
              "term": "Decision table",
              "meaning": "A grid comparing each possible action against each possible future situation."
            },
            {
              "term": "State of the world",
              "meaning": "A possible future condition that affects your outcome and that you cannot control (such as rain vs. sun)."
            }
          ],
          "sections": [
            {
              "heading": "Five steps to your first model",
              "explanation": "1. Write the exact decision question. 2. List feasible options (rows). 3. List key uncertain situations (columns). 4. Fill in outcomes using honest estimates. 5. Compare rows carefully—notice if one option beats another in every column."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A street vendor decides whether to bring 50 umbrellas or 0 umbrellas to a market. Profit depends on Rain vs. Sun. Fill the table: Bring 50 -> +15,000 DZD if Rain, -5,000 DZD if Sun (storage/transport cost). Bring 0 -> 0 DZD in both.",
              "reasoning": [
                "Rows (actions): Bring 50 umbrellas, Bring 0 umbrellas.",
                "Columns (states): Rain, Sun.",
                "Notice neither option wins in every column: Bring 50 wins if Rain (+15,000 vs 0), Bring 0 wins if Sun (0 vs -5,000).",
                "To decide, the vendor next needs to think about *how likely* rain is (probability) or *how painful* a 5,000 DZD loss feels (risk preference)."
              ],
              "answer": "Bringing 50 earns +15,000 DZD on a rainy day or loses -5,000 DZD on a sunny day. Bringing 0 always earns 0 DZD.",
              "interpretation": "Even without picking a single winner yet, the table makes the exact trade-off crystal clear."
            }
          ],
          "guidedPractice": {
            "prompt": "Compare two internet packages: Plan A (fixed 2,500 DZD/month unlimited) vs. Plan B (1,200 DZD base + 200 DZD per extra GB). Build the outcomes for Low Use (0 extra GB) vs. High Use (10 extra GB).",
            "hints": [
              "Compute total cost for Plan B in both situations."
            ],
            "solution": [
              "Low Use (0 extra GB): Plan A = 2,500 DZD; Plan B = 1,200 DZD (Plan B cheaper).",
              "High Use (10 extra GB): Plan A = 2,500 DZD; Plan B = 1,200 + 10*200 = 3,200 DZD (Plan A cheaper)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "In the internet package example above, Plan B costs 1,200 DZD plus 200 DZD per extra GB. How many DZD does Plan B cost with 10 extra GB?",
              "answer": 3200,
              "tolerance": 0,
              "unit": "DZD",
              "explanation": "Base cost 1,200 DZD + (10 × 200 DZD) = 1,200 + 2,000 = 3,200 DZD."
            }
          ],
          "misconceptions": [
            {
              "misconception": "If a decision table doesn't tell me the winner with 100% certainty, it failed.",
              "correction": "A decision table reveals the trade-off and shows *what extra information* (like likelihood of rain) you need next."
            }
          ],
          "summary": [
            "Rows = choices you control; Columns = states you do not control; Cells = outcomes.",
            "This single structure prepares you for Probability, Game Theory, and Decision Theory."
          ],
          "masteryChecklist": [
            "I can draw a 2×2 decision table for a real choice and fill in every cell."
          ],
          "labConnections": [
            "Decision Lab",
            "Workbench"
          ],
          "derivation": [
            "Rows (actions): Bring 50 umbrellas, Bring 0 umbrellas.",
            "Columns (states): Rain, Sun.",
            "Notice neither option wins in every column: Bring 50 wins if Rain (+15,000 vs 0), Bring 0 wins if Sun (0 vs -5,000).",
            "To decide, the vendor next needs to think about *how likely* rain is (probability) or *how painful* a 5,000 DZD loss feels (risk preference)."
          ],
          "worked": {
            "question": "A street vendor decides whether to bring 50 umbrellas or 0 umbrellas to a market. Profit depends on Rain vs. Sun. Fill the table: Bring 50 -> +15,000 DZD if Rain, -5,000 DZD if Sun (storage/transport cost). Bring 0 -> 0 DZD in both.",
            "steps": [
              "Rows (actions): Bring 50 umbrellas, Bring 0 umbrellas.",
              "Columns (states): Rain, Sun.",
              "Notice neither option wins in every column: Bring 50 wins if Rain (+15,000 vs 0), Bring 0 wins if Sun (0 vs -5,000).",
              "To decide, the vendor next needs to think about *how likely* rain is (probability) or *how painful* a 5,000 DZD loss feels (risk preference)."
            ],
            "answer": "Bringing 50 earns +15,000 DZD on a rainy day or loses -5,000 DZD on a sunny day. Bringing 0 always earns 0 DZD."
          },
          "exercise": {
            "type": "number",
            "prompt": "In the internet package example above, Plan B costs 1,200 DZD plus 200 DZD per extra GB. How many DZD does Plan B cost with 10 extra GB?",
            "answer": 3200,
            "explanation": "Base cost 1,200 DZD + (10 × 200 DZD) = 1,200 + 2,000 = 3,200 DZD.",
            "tolerance": 0,
            "unit": "DZD"
          },
          "pitfall": "Common mistake: If a decision table doesn't tell me the winner with 100% certainty, it failed. Correction: A decision table reveals the trade-off and shows *what extra information* (like likelihood of rain) you need next."
        }
      ],
      "conceptMap": [
        "Real messy problem -> Precise decision question -> (Choices, Goals, Constraints, Consequences) -> (Facts vs Assumptions vs Unknowns) -> Simple Decision Table"
      ],
      "glossary": [
        {
          "term": "Model",
          "meaning": "A simplified representation of reality built for a specific decision."
        },
        {
          "term": "Constraint",
          "meaning": "A hard limit an option must satisfy."
        },
        {
          "term": "Assumption",
          "meaning": "A working belief treated as true temporarily until tested."
        }
      ],
      "notationSheet": [
        {
          "symbol": "<=",
          "meaning": "less than or equal to (often used to express a budget or capacity limit)"
        },
        {
          "symbol": "DZD",
          "meaning": "Algerian dinar (currency unit used in financial examples)"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "choice",
          "prompt": "Which sequence puts the modeling steps in the healthiest order?",
          "options": [
            "Pick a formula -> Buy data -> Decide what question to ask",
            "Write a precise question -> Separate choices/goals/constraints -> Flag assumptions -> Build a simple decision table",
            "List every detail in the world -> Run a solver -> Ignore unknowns"
          ],
          "answer": 1,
          "explanation": "Good modeling starts with clarity about the question and structure before any math or software is used."
        }
      ],
      "caseStudy": {
        "title": "Should a student buy a used laptop for freelance work?",
        "scenario": "Amine has 70,000 DZD saved and wants to know if buying a 55,000 DZD used laptop will pay for itself in 6 months.",
        "analysis": "Decision-maker: Amine. Options: Buy now vs. Wait and save. Goal: Net gain in DZD over 6 months. Constraint: Cash spent <= 70,000 DZD. Key assumption: He can find at least 2 freelance gigs per month.",
        "takeaway": "Writing the model down instantly reveals that his biggest unknown is *finding clients*, not the laptop price."
      },
      "bridge": "Next, move to `starter-math` to build comfort with numbers, averages, variables and equations, or jump to `starter-evidence` to learn how to check whether a claim is actually supported by facts."
    },
    {
      "id": "starter-math",
      "path": "beginner",
      "level": "Level A — Foundations",
      "title": "Math without fear: the language used in STRATOS",
      "intro": "Build a rock-solid working command of percentages, ratios, weighted averages, variables, simple equations, graphs, inequalities and summation notation—zero prior fluency assumed.",
      "prerequisites": "None (or complete `starter-thinking` first).",
      "prerequisiteIds": [],
      "requiredKnowledge": [
        "Basic addition, subtraction, multiplication and division"
      ],
      "whyThisComesNext": "Almost every formula in probability, game theory, optimization and economics is built out of fractions, weighted sums, variables and straight-line relationships.",
      "outcomes": [
        "Convert smoothly between fractions, decimals and percentages",
        "Compute ordinary averages and weighted averages accurately",
        "Read and substitute values into variables and formulas",
        "Rearrange simple linear equations to solve for an unknown",
        "Interpret inequalities, summation (Σ) notation and simple x-y graphs"
      ],
      "nextCourseIds": [
        "starter-probability",
        "starter-optimization",
        "deep-decision",
        "deep-optimization"
      ],
      "units": [
        {
          "id": "starter-math-01",
          "title": "Fractions, decimals and percentages",
          "objective": "Convert freely between fractions, decimals and percentages and compute percentage changes without confusion.",
          "whyItMatters": "Probabilities, discounts, growth rates, shares and returns are all expressed in these three interchangeable forms.",
          "prerequisiteConcepts": [
            "Basic multiplication and division"
          ],
          "intuition": "Imagine cutting a pizza into 4 equal slices and eating 1. As a fraction that is 1/4. As a decimal (divide 1 by 4) it is 0.25. As a percentage ('out of 100') it is 25%. All three name the exact same share.",
          "analogy": "Three languages for the same number: 1/2 (English), 0.5 (French), 50% (Arabic).",
          "analogyLimit": "A percentage always needs a clear base ('25% of what?'). Without a base, a percentage is meaningless.",
          "concept": "A fraction a/b compares a part to a whole. Dividing numerator by denominator gives a decimal. Multiplying a decimal by 100 gives a percentage.",
          "vocabulary": [
            {
              "term": "Fraction",
              "meaning": "A part divided by a whole, written a/b."
            },
            {
              "term": "Decimal",
              "meaning": "A number written using tenths, hundredths, and thousandths after a dot."
            },
            {
              "term": "Percentage",
              "meaning": "Parts per 100; the symbol % literally means 'divide by 100'."
            }
          ],
          "sections": [
            {
              "heading": "Order of operations matters",
              "explanation": "When reading an expression like 2 + 3 × 4, compute brackets first, then powers, then multiplication/division, then addition/subtraction. So 2 + 3 × 4 = 2 + 12 = 14 (not 20)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A jacket costs 4,000 DZD and is discounted by 15%. What is the final price?",
              "reasoning": [
                "Convert 15% to a decimal: 15 / 100 = 0.15.",
                "Find the discount amount: 0.15 × 4,000 = 600 DZD.",
                "Subtract from original price: 4,000 − 600 = 3,400 DZD."
              ],
              "answer": "3,400 DZD",
              "interpretation": "Shortcut: keeping 85% of the price means 0.85 × 4,000 = 3,400 DZD."
            },
            {
              "level": "intermediate",
              "question": "A shop's price rises from 1,000 DZD by 10%, then drops by 10%. What is the final price?",
              "reasoning": [
                "After +10%: 1,000 × 1.10 = 1,100 DZD.",
                "After −10% of the NEW price: 1,100 × 0.90 = 990 DZD."
              ],
              "answer": "990 DZD (not 1,000 DZD)",
              "interpretation": "The 10% decrease applies to a larger base (1,100), so it subtracts 110 DZD instead of 100 DZD."
            }
          ],
          "guidedPractice": {
            "prompt": "Convert 3/5 to a decimal and a percentage.",
            "hints": [
              "Divide 3 by 5.",
              "Multiply the result by 100."
            ],
            "solution": [
              "3 ÷ 5 = 0.6",
              "0.6 × 100% = 60%"
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "A monthly plan costs 2,000 DZD and increases by 25%. What is the new price in DZD?",
              "answer": 2500,
              "tolerance": 0,
              "unit": "DZD",
              "explanation": "25% of 2,000 is 0.25 × 2,000 = 500 DZD. New price = 2,000 + 500 = 2,500 DZD."
            },
            {
              "type": "choice",
              "prompt": "Which three values are all equal?",
              "options": [
                "1/4, 0.25, 25%",
                "1/5, 0.25, 20%",
                "3/4, 0.34, 34%",
                "1/2, 0.05, 5%"
              ],
              "answer": 0,
              "explanation": "1 ÷ 4 = 0.25, and 0.25 × 100% = 25%."
            }
          ],
          "misconceptions": [
            {
              "misconception": "+10% then −10% cancels back to 0%.",
              "correction": "They act on different bases, leaving you 1% lower (0.99 × start)."
            }
          ],
          "summary": [
            "Fraction -> Decimal (divide) -> Percentage (× 100).",
            "Always check what base a percentage applies to."
          ],
          "masteryChecklist": [
            "I can convert 1/4, 3/5, and 1/8 into decimals and percentages.",
            "I can compute a discount or increase in DZD."
          ],
          "labConnections": [],
          "derivation": [
            "Divide part by whole to find the share per 1 unit (a decimal).",
            "Multiply by 100 to express that share per 100 units (a percentage)."
          ],
          "worked": {
            "question": "A jacket costs 4,000 DZD and is discounted by 15%. What is the final price?",
            "steps": [
              "Convert 15% to a decimal: 15 / 100 = 0.15.",
              "Find the discount amount: 0.15 × 4,000 = 600 DZD.",
              "Subtract from original price: 4,000 − 600 = 3,400 DZD."
            ],
            "answer": "3,400 DZD"
          },
          "exercise": {
            "type": "number",
            "prompt": "A monthly plan costs 2,000 DZD and increases by 25%. What is the new price in DZD?",
            "answer": 2500,
            "explanation": "25% of 2,000 is 0.25 × 2,000 = 500 DZD. New price = 2,000 + 500 = 2,500 DZD.",
            "tolerance": 0,
            "unit": "DZD"
          },
          "pitfall": "Common mistake: +10% then −10% cancels back to 0%. Correction: They act on different bases, leaving you 1% lower (0.99 × start).",
          "equations": [
            {
              "expression": "percentage = (part / whole) × 100%",
              "questionAnswered": "What share of the whole is this part?",
              "symbolDefinitions": [
                {
                  "symbol": "part",
                  "meaning": "The smaller amount you are measuring",
                  "unit": "same unit as whole"
                },
                {
                  "symbol": "whole",
                  "meaning": "The total base amount",
                  "unit": "same unit as part"
                }
              ],
              "derivation": [
                "Divide part by whole to find the share per 1 unit (a decimal).",
                "Multiply by 100 to express that share per 100 units (a percentage)."
              ],
              "workedSubstitution": [
                "30 students passed out of 40.",
                "part / whole = 30 / 40 = 0.75",
                "0.75 × 100% = 75%"
              ],
              "interpretation": "75 out of every 100 students passed (3 out of 4).",
              "assumptions": [
                "whole must not be zero."
              ],
              "limitations": [
                "A 10% increase followed by a 10% decrease does NOT bring you back to where you started (100 -> 110 -> 99)."
              ]
            }
          ],
          "equation": "percentage = (part / whole) × 100%"
        },
        {
          "id": "starter-math-02",
          "title": "Averages: what does a typical value mean?",
          "objective": "Calculate the mean and explain when a single extreme value makes the mean misleading.",
          "whyItMatters": "Data summaries often report a single 'average.' Knowing how it works prevents you from being fooled by outliers.",
          "prerequisiteConcepts": [
            "starter-math-01: Fractions and division"
          ],
          "intuition": "If 4 friends share a bill by pooling all their money and splitting it evenly, each person gets the average (mean).",
          "analogy": "Leveling out piles of sand so every pile has the same height.",
          "analogyLimit": "The leveled height might not match any original pile—and one giant pile can lift the average far above everyone else's.",
          "concept": "The arithmetic mean adds all values and divides by the count of values. The median is the middle value when sorted. When one extreme value (an outlier) pulls the mean sharply up or down, the median better describes a typical case.",
          "vocabulary": [
            {
              "term": "Mean (Average)",
              "meaning": "Sum of all numbers divided by how many numbers there are."
            },
            {
              "term": "Median",
              "meaning": "The middle number after sorting all values from smallest to largest."
            },
            {
              "term": "Outlier",
              "meaning": "An unusually huge or tiny value far away from the rest of the data."
            }
          ],
          "sections": [
            {
              "heading": "When one giant value skews the room",
              "explanation": "Suppose 4 workers earn 40,000 DZD each and 1 director earns 440,000 DZD. The mean is 600,000 / 5 = 120,000 DZD—even though 4 out of 5 people earn only 40,000 DZD! The median is 40,000 DZD."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Find the mean of daily sales: 12,000; 15,000; 18,000; 15,000 DZD.",
              "reasoning": [
                "Total = 12,000 + 15,000 + 18,000 + 15,000 = 60,000 DZD.",
                "Divide by 4 days: 60,000 / 4 = 15,000 DZD."
              ],
              "answer": "15,000 DZD per day",
              "interpretation": "Sales averaged 15,000 DZD/day across those four days."
            }
          ],
          "guidedPractice": {
            "prompt": "Find the mean and median of: 2, 3, 4, 4, 37.",
            "hints": [
              "Sum all 5 values and divide by 5 for the mean.",
              "Pick the 3rd value in the sorted list for the median."
            ],
            "solution": [
              "Sum = 50; Mean = 50 / 5 = 10.",
              "Sorted: 2, 3, 4, 4, 37 -> Median (middle) = 4."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "What is the mean of 8, 12, 16, and 24?",
              "answer": 15,
              "tolerance": 0,
              "explanation": "(8 + 12 + 16 + 24) / 4 = 60 / 4 = 15."
            }
          ],
          "misconceptions": [
            {
              "misconception": "The average is always close to what most people experience.",
              "correction": "Outliers pull the mean sharply away from the typical value; check the median too."
            }
          ],
          "summary": [
            "Mean = total ÷ count.",
            "Check for outliers by comparing mean and median."
          ],
          "masteryChecklist": [
            "I can compute both mean and median and spot when an outlier distorts the mean."
          ],
          "labConnections": [],
          "derivation": [
            "Add every value to get the total.",
            "Divide equally by the count n."
          ],
          "worked": {
            "question": "Find the mean of daily sales: 12,000; 15,000; 18,000; 15,000 DZD.",
            "steps": [
              "Total = 12,000 + 15,000 + 18,000 + 15,000 = 60,000 DZD.",
              "Divide by 4 days: 60,000 / 4 = 15,000 DZD."
            ],
            "answer": "15,000 DZD per day"
          },
          "exercise": {
            "type": "number",
            "prompt": "What is the mean of 8, 12, 16, and 24?",
            "answer": 15,
            "explanation": "(8 + 12 + 16 + 24) / 4 = 60 / 4 = 15.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: The average is always close to what most people experience. Correction: Outliers pull the mean sharply away from the typical value; check the median too.",
          "equations": [
            {
              "expression": "mean = (x₁ + x₂ + ... + xₙ) / n",
              "questionAnswered": "If we shared the total equally among all n items, what would each get?",
              "symbolDefinitions": [
                {
                  "symbol": "x₁, x₂, ..., xₙ",
                  "meaning": "The individual data values",
                  "unit": "same unit for all"
                },
                {
                  "symbol": "n",
                  "meaning": "How many values there are",
                  "unit": "count"
                }
              ],
              "derivation": [
                "Add every value to get the total.",
                "Divide equally by the count n."
              ],
              "workedSubstitution": [
                "Scores: 10, 14, 16, 20",
                "Total = 60, n = 4",
                "mean = 60 / 4 = 15"
              ],
              "interpretation": "The average score is 15.",
              "assumptions": [
                "Every value is measured in the same unit."
              ],
              "limitations": [
                "Very sensitive to outliers."
              ]
            }
          ],
          "equation": "mean = (x₁ + x₂ + ... + xₙ) / n"
        },
        {
          "id": "starter-math-03",
          "title": "Weighted averages: when some values count more",
          "objective": "Compute weighted averages where each item has a different importance, share, or probability.",
          "whyItMatters": "Expected value in probability, portfolio returns, course grades and multi-attribute decision scores are ALL weighted averages.",
          "prerequisiteConcepts": [
            "starter-math-01: Decimals and percentages",
            "starter-math-02: Ordinary averages"          ],
          "intuition": "An ordinary average gives every item equal weight. A weighted average gives bigger items more pull—like a final exam worth 70% of your grade pulling much harder than homework worth 30%.",
          "analogy": "Mixing hot and cold water: pouring 9 liters of hot water and 1 liter of cold gives water much closer to hot than to warm.",
          "analogyLimit": "In probability, weights are chances (probabilities) rather than liters, so they must add up to 1 (or 100%).",
          "concept": "A weighted average multiplies each value by its weight and adds the products together (when weights sum to 1). If weights do not sum to 1, divide by the total weight.",
          "vocabulary": [
            {
              "term": "Weight",
              "meaning": "A number telling you how much importance, share, or frequency a value carries."
            }
          ],
          "sections": [
            {
              "heading": "Why this is the bridge to probability",
              "explanation": "When weights are probabilities (like 0.3 chance of rain, 0.7 chance of sun), a weighted average becomes Expected Value."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Your grade is 40% coursework (score 18) and 60% final exam (score 13). Compute your final score.",
              "reasoning": [
                "0.40 × 18 = 7.2",
                "0.60 × 13 = 7.8",
                "7.2 + 7.8 = 15.0"
              ],
              "answer": "15.0 / 20",
              "interpretation": "Notice an unweighted average would wrongly give (18 + 13)/2 = 15.5."
            }
          ],
          "guidedPractice": {
            "prompt": "Compute the weighted average of 10 (weight 0.2) and 20 (weight 0.8).",
            "hints": [
              "Multiply each by its weight, then add."
            ],
            "solution": [
              "0.2 × 10 = 2",
              "0.8 × 20 = 16",
              "2 + 16 = 18"
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "A blended return is 70% in Asset A (earning 10%) and 30% in Asset B (earning 20%). What is the blended return in percent?",
              "answer": 13,
              "tolerance": 0.01,
              "unit": "%",
              "explanation": "0.70 × 10 + 0.30 × 20 = 7 + 6 = 13%."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Just average the numbers normally regardless of weights.",
              "correction": "Equal averaging treats a 5% quiz the same as a 70% exam."
            }
          ],
          "summary": [
            "Weighted average = sum of (weight × value).",
            "If weights do not add to 1, divide by the sum of weights."
          ],
          "masteryChecklist": [
            "I can compute a weighted average for grades, costs, or returns."
          ],
          "labConnections": [
            "Portfolio Lab",
            "Decision Lab"
          ],
          "derivation": [
            "Multiply each value by its share.",
            "Add all weighted pieces together."
          ],
          "worked": {
            "question": "Your grade is 40% coursework (score 18) and 60% final exam (score 13). Compute your final score.",
            "steps": [
              "0.40 × 18 = 7.2",
              "0.60 × 13 = 7.8",
              "7.2 + 7.8 = 15.0"
            ],
            "answer": "15.0 / 20"
          },
          "exercise": {
            "type": "number",
            "prompt": "A blended return is 70% in Asset A (earning 10%) and 30% in Asset B (earning 20%). What is the blended return in percent?",
            "answer": 13,
            "explanation": "0.70 × 10 + 0.30 × 20 = 7 + 6 = 13%.",
            "tolerance": 0.01,
            "unit": "%"
          },
          "pitfall": "Common mistake: Just average the numbers normally regardless of weights. Correction: Equal averaging treats a 5% quiz the same as a 70% exam.",
          "equations": [
            {
              "expression": "weighted mean = w₁x₁ + w₂x₂ + ... + wₙxₙ   (when w₁ + w₂ + ... + wₙ = 1)",
              "questionAnswered": "What is the combined average when different values have different importance?",
              "symbolDefinitions": [
                {
                  "symbol": "wᵢ",
                  "meaning": "Weight (as a decimal) assigned to value xᵢ",
                  "unit": "unitless share"
                },
                {
                  "symbol": "xᵢ",
                  "meaning": "Value i",
                  "unit": "problem unit (e.g. DZD or points)"
                }
              ],
              "derivation": [
                "Multiply each value by its share.",
                "Add all weighted pieces together."
              ],
              "workedSubstitution": [
                "Homework = 16/20 (weight 0.3), Exam = 12/20 (weight 0.7)",
                "0.3 × 16 + 0.7 × 12 = 4.8 + 8.4 = 13.2"
              ],
              "interpretation": "Because the exam counted more, the grade (13.2) is pulled closer to 12 than to 16.",
              "assumptions": [
                "Weights are non-negative and sum to 1 (100%)."
              ],
              "limitations": [
                "If weights do not sum to 1, divide the weighted sum by the sum of the weights."
              ]
            }
          ],
          "equation": "weighted mean = w₁x₁ + w₂x₂ + ... + wₙxₙ   (when w₁ + w₂ + ... + wₙ = 1)"
        },
        {
          "id": "starter-math-04",
          "title": "Variables: letters that stand for numbers",
          "objective": "Read formulas with letters (variables), substitute actual numbers cleanly, and understand subscripts like x₁ and x₂.",
          "whyItMatters": "Equations in STRATOS use letters like p, q, x, and U because one formula can then describe thousands of different situations.",
          "prerequisiteConcepts": [
            "starter-math-01: Order of operations"
          ],
          "intuition": "A variable is just a labeled empty box waiting for a number. Writing Cost = 500 + 200 × q simply saves you from rewriting the sentence for every quantity q.",
          "analogy": "A fill-in-the-blank form: 'Price = ___ DZD × quantity ___'.",
          "analogyLimit": "In algebra, the same letter always holds the same number within a single calculation.",
          "concept": "A variable is a symbol representing a number that can change or is not yet known. A subscript (like p₁, p₂) lets us reuse the same letter for two related items without inventing new letters.",
          "vocabulary": [
            {
              "term": "Variable",
              "meaning": "A letter standing in for a number."
            },
            {
              "term": "Substitution",
              "meaning": "Replacing a letter with a specific number to calculate a result."
            },
            {
              "term": "Subscript",
              "meaning": "A small lowered label (like x₁) used to tell apart similar items."
            }
          ],
          "sections": [
            {
              "heading": "Invisible multiplication",
              "explanation": "In math, writing 3x means 3 × x, and writing pq means p × q. They are just shorter ways to write multiplication."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Total cost C = 1,000 + 250q, where q is units ordered. Find C when q = 6.",
              "reasoning": [
                "Replace q with 6: C = 1,000 + 250 × 6.",
                "Multiply first: 250 × 6 = 1,500.",
                "Add: 1,000 + 1,500 = 2,500."
              ],
              "answer": "C = 2,500 DZD",
              "interpretation": "Ordering 6 units costs 2,500 DZD."
            }
          ],
          "guidedPractice": {
            "prompt": "If Profit = R − C, find Profit when R = 18,000 and C = 11,500.",
            "hints": [
              "Substitute R and C carefully."
            ],
            "solution": [
              "Profit = 18,000 − 11,500 = 6,500 DZD."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Given y = 4x + 7, what is y when x = 5?",
              "answer": 27,
              "tolerance": 0,
              "explanation": "4 × 5 + 7 = 20 + 7 = 27."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A subscript like x₂ means x multiplied by 2.",
              "correction": "x₂ just means 'the second x value.' Multiplication by 2 is written 2x, and squaring is x²."
            }
          ],
          "summary": [
            "Letters stand for numbers; 3x means 3 × x.",
            "Subscripts label different items; superscripts (x²) are powers."
          ],
          "masteryChecklist": [
            "I can substitute numbers into formulas with letters and subscripts."
          ],
          "labConnections": [],
          "derivation": [
            "Replace q with 6: C = 1,000 + 250 × 6.",
            "Multiply first: 250 × 6 = 1,500.",
            "Add: 1,000 + 1,500 = 2,500."
          ],
          "worked": {
            "question": "Total cost C = 1,000 + 250q, where q is units ordered. Find C when q = 6.",
            "steps": [
              "Replace q with 6: C = 1,000 + 250 × 6.",
              "Multiply first: 250 × 6 = 1,500.",
              "Add: 1,000 + 1,500 = 2,500."
            ],
            "answer": "C = 2,500 DZD"
          },
          "exercise": {
            "type": "number",
            "prompt": "Given y = 4x + 7, what is y when x = 5?",
            "answer": 27,
            "explanation": "4 × 5 + 7 = 20 + 7 = 27.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: A subscript like x₂ means x multiplied by 2. Correction: x₂ just means 'the second x value.' Multiplication by 2 is written 2x, and squaring is x²."
        },
        {
          "id": "starter-math-05",
          "title": "Equations: finding a missing number",
          "objective": "Solve simple one-variable linear equations by doing the same balancing step to both sides.",
          "whyItMatters": "Break-even points, indifference probabilities in game theory, and optimal splits all require solving a simple equation for an unknown.",
          "prerequisiteConcepts": [
            "starter-math-04: Variables and substitution"
          ],
          "intuition": "An equals sign (=) is a balance scale. Whatever you add, subtract, multiply, or divide on the left side, you MUST do identically on the right side so the scale stays level.",
          "analogy": "A two-pan market scale: remove 1 kg from both pans and it stays balanced.",
          "analogyLimit": "Never divide both sides by zero, because dividing by zero is undefined.",
          "concept": "To isolate a variable x, undo operations in reverse order: undo additions/subtractions first, then multiplications/divisions. Always check your answer by plugging it back into the original equation.",
          "vocabulary": [
            {
              "term": "Equation",
              "meaning": "A statement that two expressions have the exact same value."
            },
            {
              "term": "Isolate",
              "meaning": "Rearrange the equation so the unknown letter sits alone on one side."
            }
          ],
          "sections": [
            {
              "heading": "When x appears on both sides",
              "explanation": "Collect all x terms on one side first! For 5x + 2 = 3x + 10: subtract 3x from both sides -> 2x + 2 = 10 -> subtract 2 -> 2x = 8 -> divide by 2 -> x = 4."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A break-even point satisfies 500q = 2,000 + 300q. Find the quantity q.",
              "reasoning": [
                "Subtract 300q from both sides: 200q = 2,000.",
                "Divide both sides by 200: q = 10.",
                "Check: Left = 500×10 = 5,000. Right = 2,000 + 300×10 = 5,000. Matches!"
              ],
              "answer": "q = 10 units",
              "interpretation": "Selling 10 units covers all costs exactly."
            }
          ],
          "guidedPractice": {
            "prompt": "Solve 3p + 1 = 2p + 4.",
            "hints": [
              "Subtract 2p from both sides first.",
              "Then subtract 1."
            ],
            "solution": [
              "3p − 2p + 1 = 4 -> p + 1 = 4 -> p = 3."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Solve for p: 4p + 2 = 2p + 1",
              "answer": -0.5,
              "tolerance": 0.01,
              "explanation": "Subtract 2p from both sides -> 2p + 2 = 1 -> subtract 2 -> 2p = -1 -> divide by 2 -> p = -0.5."
            },
            {
              "type": "number",
              "prompt": "Solve for q: 6q = 3,000 + 4q",
              "answer": 1500,
              "tolerance": 0,
              "explanation": "Subtract 4q from both sides -> 2q = 3,000 -> divide by 2 -> q = 1,500."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Move a number to the other side without flipping its sign.",
              "correction": "Moving works only because you do the opposite operation on both sides (+ becomes −, × becomes ÷)."
            }
          ],
          "summary": [
            "Keep the balance scale level by doing the same operation to both sides.",
            "Always plug your answer back in to check."
          ],
          "masteryChecklist": [
            "I can solve ax + b = c and equations with x on both sides."
          ],
          "labConnections": [
            "Mixed Strategy Lab",
            "Optimization Lab"
          ],
          "derivation": [
            "Start with ax + b = c.",
            "Subtract b from both sides: ax = c − b.",
            "Divide both sides by a (assuming a ≠ 0): x = (c − b) / a."
          ],
          "worked": {
            "question": "A break-even point satisfies 500q = 2,000 + 300q. Find the quantity q.",
            "steps": [
              "Subtract 300q from both sides: 200q = 2,000.",
              "Divide both sides by 200: q = 10.",
              "Check: Left = 500×10 = 5,000. Right = 2,000 + 300×10 = 5,000. Matches!"
            ],
            "answer": "q = 10 units"
          },
          "exercise": {
            "type": "number",
            "prompt": "Solve for p: 4p + 2 = 2p + 1",
            "answer": -0.5,
            "explanation": "Subtract 2p from both sides -> 2p + 2 = 1 -> subtract 2 -> 2p = -1 -> divide by 2 -> p = -0.5.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Move a number to the other side without flipping its sign. Correction: Moving works only because you do the opposite operation on both sides (+ becomes −, × becomes ÷).",
          "equations": [
            {
              "expression": "ax + b = c   =>   x = (c − b) / a",
              "questionAnswered": "What value of x makes the left side equal the right side?",
              "symbolDefinitions": [
                {
                  "symbol": "x",
                  "meaning": "Unknown number to solve for",
                  "unit": "varies"
                },
                {
                  "symbol": "a, b, c",
                  "meaning": "Known numbers",
                  "unit": "varies"
                }
              ],
              "derivation": [
                "Start with ax + b = c.",
                "Subtract b from both sides: ax = c − b.",
                "Divide both sides by a (assuming a ≠ 0): x = (c − b) / a."
              ],
              "workedSubstitution": [
                "2x + 4 = 14",
                "Subtract 4: 2x = 10",
                "Divide by 2: x = 5",
                "Check: 2(5) + 4 = 14 ✓"
              ],
              "interpretation": "x = 5 is the unique number balancing the equation.",
              "assumptions": [
                "a ≠ 0."
              ],
              "limitations": [
                "If x appears in powers like x², linear isolation alone is not enough."
              ]
            }
          ],
          "equation": "ax + b = c   =>   x = (c − b) / a"
        },
        {
          "id": "starter-math-06",
          "title": "Inequalities, sums and the symbols you will meet",
          "objective": "Read inequalities (≤, ≥, <, >) and summation notation (Σ) without hesitation.",
          "whyItMatters": "Constraints in optimization use ≤ and ≥, while expected value, variance, and game payoffs use Σ to write long additions cleanly.",
          "prerequisiteConcepts": [
            "starter-math-04: Variables and subscripts"
          ],
          "intuition": "The symbol Σ (Greek capital Sigma) is simply a compact instruction meaning 'add these up.' Instead of writing x₁ + x₂ + x₃ + x₄ + x₅, you write Σ xᵢ.",
          "analogy": "A 'SUM(...)' button in a spreadsheet.",
          "analogyLimit": "Σ only adds; it does not tell you how to compute each term inside—read the expression to the right of Σ carefully.",
          "concept": "Inequalities express limits: x ≤ 10 means x is at most 10 (10 is allowed). x < 10 means strictly less than 10 (10 is NOT allowed). Summation notation Σᵢ₌₁ⁿ xᵢ means plug in i = 1, then i = 2, ..., up to i = n, and add all results together.",
          "vocabulary": [
            {
              "term": "≤ / ≥",
              "meaning": "Less than or equal to / Greater than or equal to (boundary IS included)."
            },
            {
              "term": "< / >",
              "meaning": "Strictly less than / Strictly greater than (boundary is NOT included)."
            },
            {
              "term": "Σ (Sigma)",
              "meaning": "Summation operator: add up all terms indexed by the counter below."
            }
          ],
          "sections": [
            {
              "heading": "Common symbols cheat sheet",
              "explanation": "≠ means 'not equal to'; ≈ means 'approximately equal to'; |x| means 'absolute value' (distance from zero, so |−5| = 5); Δ (Delta) means 'change in' (like Δt = change in time)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Evaluate Σᵢ₌₁³ (2i + 1).",
              "reasoning": [
                "i = 1: 2(1) + 1 = 3",
                "i = 2: 2(2) + 1 = 5",
                "i = 3: 2(3) + 1 = 7",
                "Sum them: 3 + 5 + 7 = 15."
              ],
              "answer": "15",
              "interpretation": "Expand term by term, then add."
            }
          ],
          "guidedPractice": {
            "prompt": "If budget constraint is 500x ≤ 2,000, is x = 4 allowed? Is x = 5 allowed?",
            "hints": [
              "Plug each value in and check whether it is less than or equal to 2,000."
            ],
            "solution": [
              "x = 4: 2,000 ≤ 2,000 (Yes, allowed).",
              "x = 5: 2,500 ≤ 2,000 (No, breaks the limit)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Compute Σᵢ₌₁⁴ i (the sum 1 + 2 + 3 + 4).",
              "answer": 10,
              "tolerance": 0,
              "explanation": "1 + 2 + 3 + 4 = 10."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Σ is a scary calculus symbol.",
              "correction": "Σ literally just means addition: plug in each index and add the results."
            }
          ],
          "summary": [
            "≤ includes the boundary; < excludes it.",
            "Σ means 'plug in every index and add up'."
          ],
          "masteryChecklist": [
            "I can expand a Σ sum by hand.",
            "I know the difference between ≤ and <."
          ],
          "labConnections": [
            "Optimization Lab",
            "Risk Lab"
          ],
          "derivation": [
            "Expand by setting i = 1, 2, ..., n and putting + between each term."
          ],
          "worked": {
            "question": "Evaluate Σᵢ₌₁³ (2i + 1).",
            "steps": [
              "i = 1: 2(1) + 1 = 3",
              "i = 2: 2(2) + 1 = 5",
              "i = 3: 2(3) + 1 = 7",
              "Sum them: 3 + 5 + 7 = 15."
            ],
            "answer": "15"
          },
          "exercise": {
            "type": "number",
            "prompt": "Compute Σᵢ₌₁⁴ i (the sum 1 + 2 + 3 + 4).",
            "answer": 10,
            "explanation": "1 + 2 + 3 + 4 = 10.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Σ is a scary calculus symbol. Correction: Σ literally just means addition: plug in each index and add the results.",
          "equations": [
            {
              "expression": "Σᵢ₌₁ⁿ xᵢ = x₁ + x₂ + ... + xₙ",
              "questionAnswered": "What is the total when we add every item from 1 through n?",
              "symbolDefinitions": [
                {
                  "symbol": "Σ",
                  "meaning": "Sum (add up)",
                  "unit": "operator"
                },
                {
                  "symbol": "i = 1",
                  "meaning": "Starting index",
                  "unit": "counter"
                },
                {
                  "symbol": "n",
                  "meaning": "Ending index",
                  "unit": "counter"
                },
                {
                  "symbol": "xᵢ",
                  "meaning": "The i-th value",
                  "unit": "same unit for all"
                }
              ],
              "derivation": [
                "Expand by setting i = 1, 2, ..., n and putting + between each term."
              ],
              "workedSubstitution": [
                "If x = [2, 5, 8], then Σᵢ₌₁³ xᵢ = 2 + 5 + 8 = 15."
              ],
              "interpretation": "It is shorthand for addition—nothing more mysterious than that.",
              "assumptions": [
                "n ≥ 1."
              ],
              "limitations": [
                "Multiplying or dividing an inequality by a NEGATIVE number flips its direction (e.g., 2 < 5, but −2 > −5)."
              ]
            }
          ],
          "equation": "Σᵢ₌₁ⁿ xᵢ = x₁ + x₂ + ... + xₙ"
        },
        {
          "id": "starter-math-07",
          "title": "Coordinate graphs, straight lines and slope",
          "objective": "Read points (x, y) on a graph and interpret the slope of a line as a rate of change.",
          "whyItMatters": "Optimization feasible regions, efficient frontiers, utility curves, and derivatives in evolutionary dynamics all start with reading a simple x-y graph.",
          "prerequisiteConcepts": [
            "starter-math-04: Variables",
            "starter-math-05: Simple equations"
          ],
          "intuition": "A graph is a picture of a rule. Horizontal position (x) is the input; vertical position (y) is the output. Steepness (slope) tells you how fast y changes when x increases by 1.",
          "analogy": "Walking up a ramp: slope is how many meters you climb for every 1 meter forward.",
          "analogyLimit": "Curved graphs have a slope that changes from point to point—that idea is what calculus calls a derivative.",
          "concept": "A point (x, y) locates x units right and y units up from the origin (0, 0). A straight line has equation y = mx + b, where b is the starting value (y-intercept) and m is the slope = (change in y) / (change in x).",
          "vocabulary": [
            {
              "term": "Slope (m)",
              "meaning": "How much y changes when x increases by 1 unit (rise divided by run)."
            },
            {
              "term": "Intercept (b)",
              "meaning": "The value of y when x = 0."
            }
          ],
          "sections": [
            {
              "heading": "Positive, zero, and negative slopes",
              "explanation": "Positive slope rises left-to-right (more x gives more y). Zero slope is flat. Negative slope falls left-to-right (a trade-off: more x means less y)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A budget line is y = 10 − 2x. What is the slope and what does it mean?",
              "reasoning": [
                "Compare with y = mx + b: here m = −2, b = 10.",
                "When x rises by 1, y falls by 2."
              ],
              "answer": "Slope = −2, intercept = 10.",
              "interpretation": "Each extra unit of x costs you 2 units of y—a clear trade-off."
            }
          ],
          "guidedPractice": {
            "prompt": "Find the slope between (2, 6) and (5, 15).",
            "hints": [
              "Rise = 15 − 6; Run = 5 − 2."
            ],
            "solution": [
              "m = (15 − 6) / (5 − 2) = 9 / 3 = 3."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "What is the slope of the straight line passing through (1, 4) and (5, 16)?",
              "answer": 3,
              "tolerance": 0,
              "explanation": "(16 − 4) / (5 − 1) = 12 / 4 = 3."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Put horizontal change on top of the slope fraction.",
              "correction": "Always rise (y) over run (x): Δy / Δx."
            }
          ],
          "summary": [
            "Point (x, y): horizontal first, vertical second.",
            "Slope m = Δy / Δx measures rate of change."
          ],
          "masteryChecklist": [
            "I can read slope and intercept from y = mx + b and compute slope from two points."
          ],
          "labConnections": [
            "Optimization Lab",
            "Evolution Lab",
            "Portfolio Lab"
          ],
          "derivation": [
            "Measure vertical rise (y₂ − y₁) and horizontal run (x₂ − x₁).",
            "Divide rise by run."
          ],
          "worked": {
            "question": "A budget line is y = 10 − 2x. What is the slope and what does it mean?",
            "steps": [
              "Compare with y = mx + b: here m = −2, b = 10.",
              "When x rises by 1, y falls by 2."
            ],
            "answer": "Slope = −2, intercept = 10."
          },
          "exercise": {
            "type": "number",
            "prompt": "What is the slope of the straight line passing through (1, 4) and (5, 16)?",
            "answer": 3,
            "explanation": "(16 − 4) / (5 − 1) = 12 / 4 = 3.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Put horizontal change on top of the slope fraction. Correction: Always rise (y) over run (x): Δy / Δx.",
          "equations": [
            {
              "expression": "m = (y₂ − y₁) / (x₂ − x₁)",
              "questionAnswered": "How steep is the line between two points?",
              "symbolDefinitions": [
                {
                  "symbol": "m",
                  "meaning": "Slope (rate of change)",
                  "unit": "unit of y per unit of x"
                },
                {
                  "symbol": "(x₁, y₁), (x₂, y₂)",
                  "meaning": "Two points on the line",
                  "unit": "coordinates"
                }
              ],
              "derivation": [
                "Measure vertical rise (y₂ − y₁) and horizontal run (x₂ − x₁).",
                "Divide rise by run."
              ],
              "workedSubstitution": [
                "Points (0, 1000) and (10, 3000)",
                "m = (3000 − 1000) / (10 − 0) = 2000 / 10 = 200"
              ],
              "interpretation": "Cost rises by 200 DZD for each extra unit.",
              "assumptions": [
                "x₂ ≠ x₁ (vertical lines have undefined slope)."
              ],
              "limitations": [
                "A single slope applies only to straight lines; curves need local tangent slopes."
              ]
            }
          ],
          "equation": "m = (y₂ − y₁) / (x₂ − x₁)"
        }
      ],
      "conceptMap": [
        "Fractions/Decimals/Percentages -> Averages & Weighted Averages -> Variables & Subscripts -> Equations & Inequalities -> Σ Sums -> Graphs & Slopes"
      ],
      "glossary": [
        {
          "term": "Weighted average",
          "meaning": "An average where each value counts according to its share or probability."
        },
        {
          "term": "Slope",
          "meaning": "Change in y per 1-unit increase in x."
        }
      ],
      "notationSheet": [
        {
          "symbol": "Σ",
          "meaning": "Add up all indexed terms"
        },
        {
          "symbol": "≤, ≥",
          "meaning": "At most / At least (boundary included)"
        },
        {
          "symbol": "Δx",
          "meaning": "Change in x"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "Compute the weighted average: 0.25 × 20 + 0.75 × 12.",
          "answer": 14,
          "tolerance": 0.01,
          "explanation": "0.25 × 20 = 5; 0.75 × 12 = 9; 5 + 9 = 14."
        }
      ],
      "caseStudy": {
        "title": "Break-even pricing for a campus print shop",
        "scenario": "Fixed monthly rent is 15,000 DZD, each booklet costs 100 DZD to print, and sells for 250 DZD.",
        "analysis": "Profit equation: P = 250q − (15,000 + 100q) = 150q − 15,000. Setting P = 0 gives 150q = 15,000 -> q = 100 booklets.",
        "takeaway": "Linear equations turn business break-even questions into two lines of arithmetic."
      },
      "bridge": "With these math tools in hand, proceed to `starter-probability` (chance and Bayes) or `starter-optimization` (constraints and best choices)."
    },
    {
      "id": "starter-probability",
      "path": "beginner",
      "level": "Level A — Foundations",
      "title": "Probability from zero: chance, evidence and Bayes",
      "intro": "Understand uncertainty through concrete counts and frequencies before touching symbols—covering basic probability, expected value, conditional probability, base rates, Bayes' rule, and correlation.",
      "prerequisites": "Complete `starter-math` (fractions, decimals, percentages, weighted averages).",
      "prerequisiteIds": [
        "starter-math"
      ],
      "requiredKnowledge": [
        "Converting fractions/decimals/percentages",
        "Computing weighted averages"
      ],
      "whyThisComesNext": "Almost every decision in real life involves uncertain outcomes. Probability is the language for reasoning honestly under uncertainty.",
      "outcomes": [
        "Interpret probabilities as numbers between 0 and 1 (or 0% to 100%)",
        "Combine simple events with OR and AND carefully",
        "Calculate expected value as a probability-weighted average",
        "Update chances after new evidence using conditional probability and Bayes' rule",
        "Distinguish independence, dependence, and correlation from causation"
      ],
      "nextCourseIds": [
        "deep-decision",
        "deep-bayes",
        "deep-risk",
        "deep-forecast",
        "deep-mixed"
      ],
      "units": [
        {
          "id": "starter-probability-01",
          "title": "What probability means",
          "objective": "Express chance as a number between 0 and 1 and distinguish probability from personal confidence.",
          "whyItMatters": "Saying 'maybe' or 'probably' hides how strong your belief really is. A number like 0.20 (20%) vs. 0.80 (80%) makes beliefs testable and comparable.",
          "prerequisiteConcepts": [
            "starter-math-01: Fractions, decimals and percentages"
          ],
          "intuition": "Think of 100 similar days. If it rains on 30 of them, the probability of rain is 30 out of 100 = 0.30 = 30%. Zero means impossible; 1 (100%) means certain.",
          "analogy": "A bag of 10 marbles: 3 red, 7 blue. Picking one blind gives a 3/10 = 0.30 chance of red.",
          "analogyLimit": "For one-off events (like a startup succeeding), probability expresses calibrated degree of belief, not a marble bag you can redraw 1,000 times.",
          "concept": "Probability assigns a number P(A) in [0, 1] to an event A. For equally likely outcomes, P(A) = (favorable outcomes) / (total outcomes). The complement rule says P(not A) = 1 − P(A).",
          "vocabulary": [
            {
              "term": "Event",
              "meaning": "An outcome or group of outcomes you care about (e.g. 'it rains')."
            },
            {
              "term": "Complement",
              "meaning": "Everything except the event ('it does not rain')."
            }
          ],
          "sections": [
            {
              "heading": "Probability vs. confidence",
              "explanation": "Good forecasters match their stated probabilities to reality: among all things they call '70% likely', roughly 7 out of 10 actually happen."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A fair 6-sided die is rolled. What is the probability of rolling a number greater than 4?",
              "reasoning": [
                "Total equally likely outcomes: {1, 2, 3, 4, 5, 6} -> 6 outcomes.",
                "Favorable outcomes: {5, 6} -> 2 outcomes.",
                "P = 2/6 = 1/3 ≈ 0.333 (33.3%)."
              ],
              "answer": "1/3 (about 33.3%)",
              "interpretation": "In many rolls, roughly one-third land on 5 or 6."
            }
          ],
          "guidedPractice": {
            "prompt": "If P(delivery succeeds today) = 0.82, what is P(delivery does NOT succeed today)?",
            "hints": [
              "Subtract from 1."
            ],
            "solution": [
              "1 − 0.82 = 0.18 (18%)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "If the chance of rain is 0.35, what is the chance of NO rain (as a decimal)?",
              "answer": 0.65,
              "tolerance": 0.001,
              "explanation": "1 − 0.35 = 0.65."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A 70% chance means it will definitely happen.",
              "correction": "It still fails 3 times out of 10. A single failure does not prove the 70% estimate was wrong."
            }
          ],
          "summary": [
            "Probabilities live between 0 and 1.",
            "P(not A) = 1 − P(A)."
          ],
          "masteryChecklist": [
            "I can compute simple probabilities and complements."
          ],
          "labConnections": [
            "Bayes Lab",
            "Forecasting Lab"
          ],
          "derivation": [
            "Either A happens or A does not happen, so their chances must sum to 1."
          ],
          "worked": {
            "question": "A fair 6-sided die is rolled. What is the probability of rolling a number greater than 4?",
            "steps": [
              "Total equally likely outcomes: {1, 2, 3, 4, 5, 6} -> 6 outcomes.",
              "Favorable outcomes: {5, 6} -> 2 outcomes.",
              "P = 2/6 = 1/3 ≈ 0.333 (33.3%)."
            ],
            "answer": "1/3 (about 33.3%)"
          },
          "exercise": {
            "type": "number",
            "prompt": "If the chance of rain is 0.35, what is the chance of NO rain (as a decimal)?",
            "answer": 0.65,
            "explanation": "1 − 0.35 = 0.65.",
            "tolerance": 0.001
          },
          "pitfall": "Common mistake: A 70% chance means it will definitely happen. Correction: It still fails 3 times out of 10. A single failure does not prove the 70% estimate was wrong.",
          "equations": [
            {
              "expression": "P(not A) = 1 − P(A)",
              "questionAnswered": "If an event has chance P(A), what is the chance it does NOT happen?",
              "symbolDefinitions": [
                {
                  "symbol": "P(A)",
                  "meaning": "Probability of event A",
                  "unit": "0 to 1"
                }
              ],
              "derivation": [
                "Either A happens or A does not happen, so their chances must sum to 1."
              ],
              "workedSubstitution": [
                "If P(late) = 0.15, then P(on time) = 1 − 0.15 = 0.85."
              ],
              "interpretation": "There is an 85% chance of arriving on time.",
              "assumptions": [
                "Probabilities of mutually exclusive exhaustive outcomes sum to 1."
              ],
              "limitations": [
                "Probability is not the same as emotional confidence—people can feel 99% sure and still be wrong half the time."
              ]
            }
          ],
          "equation": "P(not A) = 1 − P(A)"
        },
        {
          "id": "starter-probability-02",
          "title": "Events, and how to combine simple chances",
          "objective": "Combine probabilities using OR (addition) and AND (multiplication) without double-counting.",
          "whyItMatters": "Real risks often combine multiple events: 'supplier A OR supplier B is late', or 'both backup servers fail AND the generator fails.'",
          "prerequisiteConcepts": [
            "starter-probability-01: What probability means"
          ],
          "intuition": "For two events that cannot happen together, OR adds their chances. For two unrelated events happening together, AND multiplies their chances—which makes the combined chance smaller.",
          "analogy": "Two coin flips: heads on flip 1 (1/2) AND heads on flip 2 (1/2) -> 1/2 × 1/2 = 1/4.",
          "analogyLimit": "Multiplying only works if the first event does not change the odds of the second (independence).",
          "concept": "Addition rule (for mutually exclusive events): P(A or B) = P(A) + P(B). General addition rule: P(A or B) = P(A) + P(B) − P(A and B). Multiplication rule (for independent events): P(A and B) = P(A) × P(B).",
          "vocabulary": [
            {
              "term": "Mutually exclusive",
              "meaning": "Two events that cannot happen at the same time (e.g. rolling 1 and rolling 6 on one roll)."
            },
            {
              "term": "Independent",
              "meaning": "One event happening does not change the probability of the other."
            }
          ],
          "sections": [
            {
              "heading": "Why AND shrinks while OR grows",
              "explanation": "Adding extra requirements (AND) makes a scenario harder to reach. Adding alternative paths (OR) makes it easier to reach."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Two independent servers each have a 0.10 chance of failing today. What is the chance BOTH fail today?",
              "reasoning": [
                "Independent -> multiply: 0.10 × 0.10 = 0.01 (1%)."
              ],
              "answer": "0.01 (1%)",
              "interpretation": "Adding a truly independent backup cuts double-failure risk from 10% down to 1%."
            }
          ],
          "guidedPractice": {
            "prompt": "If P(rain) = 0.4 and P(wind) = 0.3, and they are independent, what is P(both rain and wind)?",
            "hints": [
              "Multiply the two probabilities."
            ],
            "solution": [
              "0.4 × 0.3 = 0.12 (12%)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Two independent parts each have a 0.20 chance of failing. What is the probability BOTH fail?",
              "answer": 0.04,
              "tolerance": 0.001,
              "explanation": "0.20 × 0.20 = 0.04 (4%)."
            }
          ],
          "misconceptions": [
            {
              "misconception": "If two backups share the same power cord, their failure chance is still 0.10 × 0.10.",
              "correction": "Shared causes destroy independence! If power dies, both fail together."
            }
          ],
          "summary": [
            "Mutually exclusive OR -> add.",
            "Independent AND -> multiply."
          ],
          "masteryChecklist": [
            "I know when to add vs. multiply probabilities."
          ],
          "labConnections": [
            "Risk Lab"
          ],
          "derivation": [
            "Adding P(A) + P(B) counts the overlap (A and B) twice, so subtract it once."
          ],
          "worked": {
            "question": "Two independent servers each have a 0.10 chance of failing today. What is the chance BOTH fail today?",
            "steps": [
              "Independent -> multiply: 0.10 × 0.10 = 0.01 (1%)."
            ],
            "answer": "0.01 (1%)"
          },
          "exercise": {
            "type": "number",
            "prompt": "Two independent parts each have a 0.20 chance of failing. What is the probability BOTH fail?",
            "answer": 0.04,
            "explanation": "0.20 × 0.20 = 0.04 (4%).",
            "tolerance": 0.001
          },
          "pitfall": "Common mistake: If two backups share the same power cord, their failure chance is still 0.10 × 0.10. Correction: Shared causes destroy independence! If power dies, both fail together.",
          "equations": [
            {
              "expression": "P(A or B) = P(A) + P(B) − P(A and B)",
              "questionAnswered": "What is the chance that at least one of A or B happens?",
              "symbolDefinitions": [
                {
                  "symbol": "P(A and B)",
                  "meaning": "Chance both happen together (subtracted so it isn't counted twice)",
                  "unit": "0 to 1"
                }
              ],
              "derivation": [
                "Adding P(A) + P(B) counts the overlap (A and B) twice, so subtract it once."
              ],
              "workedSubstitution": [
                "0.3 + 0.4 − 0.1 = 0.6"
              ],
              "interpretation": "There is a 60% chance at least one happens.",
              "assumptions": [
                "Valid for any two events."
              ],
              "limitations": [
                "Do not multiply P(A) × P(B) for P(A and B) when events depend on each other."
              ]
            }
          ],
          "equation": "P(A or B) = P(A) + P(B) − P(A and B)"
        },
        {
          "id": "starter-probability-03",
          "title": "Expected value: the average result of uncertainty",
          "objective": "Calculate the expected value of a gamble or uncertain decision and explain why you might not actually receive that exact amount.",
          "whyItMatters": "Expected value is the bridge between probability and decision theory. It tells you the long-run average payoff per try.",
          "prerequisiteConcepts": [
            "starter-math-03: Weighted averages",
            "starter-probability-01: Probability"
          ],
          "intuition": "Expected value is literally a weighted average where the weights are probabilities. Imagine playing the same game 1,000 times and averaging your winnings.",
          "analogy": "Rolling a fair die where you win the number shown in thousands of DZD: the average over many rolls is 3.5 -> 3,500 DZD, even though no single roll shows 3.5.",
          "analogyLimit": "Expected value ignores how painful a big loss feels if you only play ONCE.",
          "concept": "Expected value E[X] multiplies each possible outcome xᵢ by its probability pᵢ and sums the results.",
          "vocabulary": [
            {
              "term": "Expected value (E[X])",
              "meaning": "The probability-weighted average of all possible outcomes."
            }
          ],
          "sections": [
            {
              "heading": "Check that probabilities sum to 1",
              "explanation": "Before calculating E[X], verify that every possible scenario is listed and their probabilities add to 1.00."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A ticket costs 0 DZD. With 20% chance you win 5,000 DZD; with 80% chance you win 0 DZD. Find E[X].",
              "reasoning": [
                "0.20 × 5,000 = 1,000",
                "0.80 × 0 = 0",
                "Total = 1,000 DZD."
              ],              "answer": "1,000 DZD",
              "interpretation": "The fair break-even price for this ticket is 1,000 DZD."
            }
          ],
          "guidedPractice": {
            "prompt": "Compute E[X] for: 50% chance of +4,000 DZD, 50% chance of −1,000 DZD.",
            "hints": [
              "Multiply each payoff by 0.50 and add."
            ],
            "solution": [
              "0.5 × 4,000 + 0.5 × (−1,000) = 2,000 − 500 = +1,500 DZD."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "With 25% chance a project earns 20,000 DZD, and with 75% chance it earns 0 DZD. What is the expected value in DZD?",
              "answer": 5000,
              "tolerance": 0,
              "unit": "DZD",
              "explanation": "0.25 × 20,000 + 0.75 × 0 = 5,000 DZD."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Expected value is the most likely single outcome.",
              "correction": "It is the average over many repeats. For a die, E[X]=3.5, which can never even occur!"
            }
          ],
          "summary": [
            "E[X] = Σ pᵢ xᵢ.",
            "Good for long-run averages; be careful with one-shot huge losses."
          ],
          "masteryChecklist": [
            "I can compute expected value in DZD and explain its limitation."
          ],
          "labConnections": [
            "Decision Lab",
            "Risk Lab"
          ],
          "derivation": [
            "Weight every possible payoff by how often it happens, then add them up."
          ],
          "worked": {
            "question": "A ticket costs 0 DZD. With 20% chance you win 5,000 DZD; with 80% chance you win 0 DZD. Find E[X].",
            "steps": [
              "0.20 × 5,000 = 1,000",
              "0.80 × 0 = 0",
              "Total = 1,000 DZD."
            ],
            "answer": "1,000 DZD"
          },
          "exercise": {
            "type": "number",
            "prompt": "With 25% chance a project earns 20,000 DZD, and with 75% chance it earns 0 DZD. What is the expected value in DZD?",
            "answer": 5000,
            "explanation": "0.25 × 20,000 + 0.75 × 0 = 5,000 DZD.",
            "tolerance": 0,
            "unit": "DZD"
          },
          "pitfall": "Common mistake: Expected value is the most likely single outcome. Correction: It is the average over many repeats. For a die, E[X]=3.5, which can never even occur!",
          "equations": [
            {
              "expression": "E[X] = Σ pᵢ × xᵢ",
              "questionAnswered": "What is the long-run average outcome of an uncertain situation?",
              "symbolDefinitions": [
                {
                  "symbol": "pᵢ",
                  "meaning": "Probability of outcome i",
                  "unit": "0 to 1 (sums to 1)"
                },
                {
                  "symbol": "xᵢ",
                  "meaning": "Payoff of outcome i",
                  "unit": "DZD or other units"
                }
              ],
              "derivation": [
                "Weight every possible payoff by how often it happens, then add them up."
              ],
              "workedSubstitution": [
                "0.3 × 10,000 + 0.7 × (−2,000) = 3,000 − 1,400 = +1,600 DZD"
              ],
              "interpretation": "On average, repeating this bet yields +1,600 DZD per trial.",
              "assumptions": [
                "Probabilities sum to 1 and outcomes are measured on the same scale."
              ],
              "limitations": [
                "A positive expected value can still bankrupt you on a single bad outcome."
              ]
            }
          ],
          "equation": "E[X] = Σ pᵢ × xᵢ"
        },
        {
          "id": "starter-probability-04",
          "title": "Conditional probability: what changes after new information?",
          "objective": "Compute P(A | B) using simple counts and explain why P(A | B) is NOT the same as P(B | A).",
          "whyItMatters": "As soon as you observe a clue—a symptom, a test result, a market dip—you shrink the world of possibilities down to the cases matching that clue.",
          "prerequisiteConcepts": [
            "starter-probability-01: Probability"
          ],
          "intuition": "Think of zooming in. Out of all 100 days, maybe it rains on 20 (P(rain)=0.20). Once you look outside and see dark clouds, you ONLY count cloudy days. If there are 40 cloudy days and 16 of them have rain, P(rain | cloudy) = 16 / 40 = 0.40.",
          "analogy": "Filtering a spreadsheet to show only the rows matching your clue.",
          "analogyLimit": "The clue must actually be observed accurately; unreliable clues need softer updating.",
          "concept": "Conditional probability P(A | B) reads 'probability of A given that B has already happened.' It equals P(A and B) divided by P(B).",
          "vocabulary": [
            {
              "term": "Conditional probability",
              "meaning": "Updated chance of an event once you narrow attention to cases where another event occurred."
            },
            {
              "term": "The bar '|'",
              "meaning": "Read aloud as 'given that'."
            }
          ],
          "sections": [
            {
              "heading": "P(A | B) ≠ P(B | A)",
              "explanation": "The chance someone is a dentist given they are human is tiny. The chance someone is human given they are a dentist is 100%! Always check which event sits after the bar."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "In 100 orders: 20 are delayed. Of those 20 delayed orders, 15 had heavy rain. What is P(rain | delayed)?",
              "reasoning": [
                "Restrict attention to the 20 delayed orders.",
                "15 of them had rain.",
                "P(rain | delayed) = 15 / 20 = 0.75 (75%)."
              ],
              "answer": "0.75 (75%)",
              "interpretation": "Three out of four delayed orders occurred during rain."
            }
          ],
          "guidedPractice": {
            "prompt": "In a class of 50, 30 study regularly and 24 both study regularly and pass. Find P(pass | studies regularly).",
            "hints": [
              "Denominator is the 30 students who study regularly."
            ],
            "solution": [
              "24 / 30 = 0.80 (80%)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "If P(A and B) = 0.18 and P(B) = 0.60, what is P(A | B)?",
              "answer": 0.3,
              "tolerance": 0.001,
              "explanation": "0.18 / 0.60 = 0.30."
            }
          ],
          "misconceptions": [
            {
              "misconception": "P(positive test | sick) equals P(sick | positive test).",
              "correction": "They have completely different denominators! Swapping them causes base-rate neglect."
            }
          ],
          "summary": [
            "'|' means 'given that'—shrink the denominator to only the cases matching the clue."
          ],
          "masteryChecklist": [
            "I can compute P(A | B) from a count table without swapping A and B."
          ],
          "labConnections": [
            "Bayes Lab"
          ],
          "derivation": [
            "Restrict your denominator from 'all cases' to 'only cases where B happens.'"
          ],
          "worked": {
            "question": "In 100 orders: 20 are delayed. Of those 20 delayed orders, 15 had heavy rain. What is P(rain | delayed)?",
            "steps": [
              "Restrict attention to the 20 delayed orders.",
              "15 of them had rain.",
              "P(rain | delayed) = 15 / 20 = 0.75 (75%)."
            ],
            "answer": "0.75 (75%)"
          },
          "exercise": {
            "type": "number",
            "prompt": "If P(A and B) = 0.18 and P(B) = 0.60, what is P(A | B)?",
            "answer": 0.3,
            "explanation": "0.18 / 0.60 = 0.30.",
            "tolerance": 0.001
          },
          "pitfall": "Common mistake: P(positive test | sick) equals P(sick | positive test). Correction: They have completely different denominators! Swapping them causes base-rate neglect.",
          "equations": [
            {
              "expression": "P(A | B) = P(A and B) / P(B)",
              "questionAnswered": "Among all cases where B happened, what fraction also have A?",
              "symbolDefinitions": [
                {
                  "symbol": "P(A | B)",
                  "meaning": "Probability of A given B",
                  "unit": "0 to 1"
                },
                {
                  "symbol": "P(A and B)",
                  "meaning": "Chance both occur",
                  "unit": "0 to 1"
                },
                {
                  "symbol": "P(B)",
                  "meaning": "Chance of the conditioning clue B",
                  "unit": "0 to 1 (must be > 0)"
                }
              ],
              "derivation": [
                "Restrict your denominator from 'all cases' to 'only cases where B happens.'"
              ],
              "workedSubstitution": [
                "40 cloudy days out of 100 -> P(cloudy)=0.40. 16 cloudy & rainy -> P(rain and cloudy)=0.16.",
                "P(rain | cloudy) = 0.16 / 0.40 = 0.40."
              ],
              "interpretation": "Seeing dark clouds doubles the rain probability from 20% to 40%.",
              "assumptions": [
                "P(B) > 0."
              ],
              "limitations": [
                "Confusing P(A | B) with P(B | A) is one of the most common errors in reasoning."
              ]
            }
          ],
          "equation": "P(A | B) = P(A and B) / P(B)"
        },
        {
          "id": "starter-probability-05",
          "title": "Base rates and Bayes: why the starting frequency matters",
          "objective": "Use simple natural frequencies (out of 1,000) to apply Bayes' rule and avoid base-rate neglect.",
          "whyItMatters": "Even a very accurate test can produce mostly false alarms when the thing you are testing for is rare. Bayes' rule shows why.",
          "prerequisiteConcepts": [
            "starter-probability-04: Conditional probability"
          ],
          "intuition": "Imagine testing 1,000 people for a rare flaw that only affects 10 people (1%). A 90% accurate test flags 9 of the 10 flawed ones—AND falsely flags ~10% of the 990 good ones (~99 false alarms). So out of 108 total alarms, only 9 are real (~8%)!",
          "analogy": "Searching for a rare gold ring with a metal detector that beeps on every bottle cap too.",
          "analogyLimit": "Bayes' rule gives the exact right math, provided your base rate and test accuracy numbers are honest.",
          "concept": "Bayes' rule updates your starting probability (prior / base rate) using new evidence (likelihood) to get your updated probability (posterior).",
          "vocabulary": [
            {
              "term": "Base rate (Prior)",
              "meaning": "How common something is BEFORE you see the new clue."
            },
            {
              "term": "Posterior",
              "meaning": "Your updated probability AFTER seeing the new clue."
            },
            {
              "term": "False positive",
              "meaning": "An alarm that fires when the problem is NOT actually present."
            }
          ],
          "sections": [
            {
              "heading": "Always use counts out of 1,000 first",
              "explanation": "Whenever a Bayes problem feels confusing, picture 1,000 real cases and split them into four buckets: True Positive, False Negative, False Positive, True Negative."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "In 1,000 emails, 100 are spam (10%). A filter flags 90 spam emails and 45 normal emails. If an email is flagged, what is the chance it is actually spam?",
              "reasoning": [
                "Total flagged = 90 + 45 = 135.",
                "True spam among flagged = 90.",
                "90 / 135 = 2/3 ≈ 0.667 (66.7%)."
              ],
              "answer": "66.7%",
              "interpretation": "About one in three flagged emails is actually legitimate!"
            }
          ],
          "guidedPractice": {
            "prompt": "Using 1,000 items: 50 are defective. A scanner flags 45 defective items and 95 good items. Find P(defective | flagged).",
            "hints": [
              "Divide true flags (45) by total flags (45 + 95)."
            ],
            "solution": [
              "45 / 140 ≈ 0.321 (32.1%)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "In 100 cases, 20 are real and 80 are false. An alert fires on 18 real cases and 12 false cases. What is P(real | alert) as a decimal?",
              "answer": 0.6,
              "tolerance": 0.01,
              "explanation": "18 / (18 + 12) = 18 / 30 = 0.60."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A 90% accurate test means a positive result is 90% likely to be true.",
              "correction": "When the condition is rare, false alarms from the huge healthy group can easily outnumber true alarms."
            }
          ],
          "summary": [
            "Count out of 1,000 to avoid base-rate traps.",
            "Posterior = True Alarms ÷ (True Alarms + False Alarms)."
          ],
          "masteryChecklist": [
            "I can solve a base-rate problem using a 1,000-case split."
          ],
          "labConnections": [
            "Bayes Lab",
            "Forecasting Lab"
          ],
          "derivation": [
            "By conditional probability, P(H | E) = P(H and E) / P(E).",
            "Rewrite P(H and E) as P(E | H) × P(H)."
          ],
          "worked": {
            "question": "In 1,000 emails, 100 are spam (10%). A filter flags 90 spam emails and 45 normal emails. If an email is flagged, what is the chance it is actually spam?",
            "steps": [
              "Total flagged = 90 + 45 = 135.",
              "True spam among flagged = 90.",
              "90 / 135 = 2/3 ≈ 0.667 (66.7%)."
            ],
            "answer": "66.7%"
          },
          "exercise": {
            "type": "number",
            "prompt": "In 100 cases, 20 are real and 80 are false. An alert fires on 18 real cases and 12 false cases. What is P(real | alert) as a decimal?",
            "answer": 0.6,
            "explanation": "18 / (18 + 12) = 18 / 30 = 0.60.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: A 90% accurate test means a positive result is 90% likely to be true. Correction: When the condition is rare, false alarms from the huge healthy group can easily outnumber true alarms.",
          "equations": [
            {
              "expression": "P(H | E) = [P(E | H) × P(H)] / P(E)",
              "questionAnswered": "Given evidence E, how likely is hypothesis H?",
              "symbolDefinitions": [
                {
                  "symbol": "P(H)",
                  "meaning": "Prior probability (base rate)",
                  "unit": "0 to 1"
                },
                {
                  "symbol": "P(E | H)",
                  "meaning": "Chance of seeing E if H is true",
                  "unit": "0 to 1"
                },
                {
                  "symbol": "P(E)",
                  "meaning": "Total chance of seeing E (true alarms + false alarms)",
                  "unit": "0 to 1"
                }
              ],
              "derivation": [
                "By conditional probability, P(H | E) = P(H and E) / P(E).",
                "Rewrite P(H and E) as P(E | H) × P(H)."
              ],
              "workedSubstitution": [
                "Prior 0.01, test catches 0.90, false alarm 0.10.",
                "True alarms = 0.01×0.90 = 0.009. False alarms = 0.99×0.10 = 0.099.",
                "P(H|E) = 0.009 / (0.009 + 0.099) = 0.009 / 0.108 ≈ 0.083 (8.3%)."
              ],
              "interpretation": "Even after a positive test, the chance is only ~8.3% because the flaw started rare.",
              "assumptions": [
                "Accurate base rate and test rates."
              ],
              "limitations": [
                "Garbage in, garbage out: wrong base rates yield wrong posteriors."
              ]
            }
          ],
          "equation": "P(H | E) = [P(E | H) × P(H)] / P(E)"
        },
        {
          "id": "starter-probability-06",
          "title": "Independence, dependence and correlation",
          "objective": "Tell independent events apart from dependent ones and explain why correlation does not prove causation.",
          "whyItMatters": "Confusing coincidence or shared trends with cause-and-effect leads to wasted money and wrong conclusions.",
          "prerequisiteConcepts": [
            "starter-probability-02: Combining events"
          ],
          "intuition": "Ice cream sales and drowning accidents both jump in July. They are *correlated* (they move together), but ice cream does not cause drowning—hot summer weather drives both.",
          "analogy": "Two clocks on the wall ticking together: moving one does not make the other change.",
          "analogyLimit": "Correlation only measures *straight-line* co-movement; two things can be strongly linked in a curved U-shape and still have zero correlation.",
          "concept": "Two events are independent if knowing one occurred does not change the chance of the other. Correlation measures how strongly two numeric variables move together linearly (from −1 to +1). Neither independence nor correlation by itself establishes causation.",
          "vocabulary": [
            {
              "term": "Correlation",
              "meaning": "A number from −1 to +1 measuring how strongly two variables move together along a straight line."
            },
            {
              "term": "Dependence",
              "meaning": "Knowing one event happened changes the probability of another."
            }
          ],
          "sections": [
            {
              "heading": "Three reasons A and B can correlate",
              "explanation": "1. A causes B. 2. B causes A. 3. A hidden third factor C causes both (confounding). Never assume #1 without checking #2 and #3!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Cities with more firefighters also have more fire damage. Should we reduce firefighters to stop fires?",
              "reasoning": [
                "Bigger fires cause BOTH more fire damage AND more firefighters to be called.",
                "Fire size is the hidden third factor."
              ],
              "answer": "No! Firefighters and damage correlate because fire size drives both.",
              "interpretation": "Acting on correlation without checking causation leads to absurd policies."
            }
          ],
          "guidedPractice": {
            "prompt": "Students who sleep more tend to score higher. Give one causal story and one hidden-third-factor story.",
            "hints": [
              "Think about rest vs. overall organization/stress."
            ],
            "solution": [
              "Causal: Better sleep improves memory recall on the exam.",
              "Third factor: Organized students finish studying early AND sleep on time."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What does a correlation of +0.85 between X and Y guarantee?",
              "options": [
                "X definitely causes Y",
                "Y definitely causes X",
                "When X is higher, Y strongly tends to be higher too (linearly)",
                "There is no hidden third factor"
              ],
              "answer": 2,
              "explanation": "Correlation measures linear co-movement only; it never proves which causes which or rules out confounding."
            }
          ],
          "misconceptions": [
            {
              "misconception": "High correlation means strong causal proof.",
              "correction": "Correlation is a clue to investigate, never proof of causation on its own."
            }
          ],
          "summary": [
            "Correlation ranges from −1 to +1.",
            "Always ask about reverse causation and hidden third factors."
          ],
          "masteryChecklist": [
            "I can distinguish correlation from causation with a real example."
          ],
          "labConnections": [
            "Causal Lab",
            "Risk Lab"
          ],
          "derivation": [
            "Bigger fires cause BOTH more fire damage AND more firefighters to be called.",
            "Fire size is the hidden third factor."
          ],
          "worked": {
            "question": "Cities with more firefighters also have more fire damage. Should we reduce firefighters to stop fires?",
            "steps": [
              "Bigger fires cause BOTH more fire damage AND more firefighters to be called.",
              "Fire size is the hidden third factor."
            ],
            "answer": "No! Firefighters and damage correlate because fire size drives both."
          },
          "exercise": {
            "type": "choice",
            "prompt": "What does a correlation of +0.85 between X and Y guarantee?",
            "answer": 2,
            "explanation": "Correlation measures linear co-movement only; it never proves which causes which or rules out confounding.",
            "options": [
              "X definitely causes Y",
              "Y definitely causes X",
              "When X is higher, Y strongly tends to be higher too (linearly)",
              "There is no hidden third factor"
            ]
          },
          "pitfall": "Common mistake: High correlation means strong causal proof. Correction: Correlation is a clue to investigate, never proof of causation on its own."
        }
      ],
      "conceptMap": [
        "Probability [0,1] -> Combining (AND/OR) -> Expected Value (Σ pᵢxᵢ) -> Conditional P(A|B) -> Bayes & Base Rates -> Independence & Correlation"
      ],
      "glossary": [
        {
          "term": "Expected value",
          "meaning": "Probability-weighted average outcome."
        },
        {
          "term": "Base rate",
          "meaning": "Starting frequency before new evidence."
        }
      ],
      "notationSheet": [
        {
          "symbol": "P(A)",
          "meaning": "Probability of event A"
        },
        {
          "symbol": "P(A | B)",
          "meaning": "Probability of A given B"
        },
        {
          "symbol": "E[X]",
          "meaning": "Expected value of X"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "An investment has a 40% chance of gaining 10,000 DZD and a 60% chance of losing 2,000 DZD. What is its expected value in DZD?",
          "answer": 2800,
          "tolerance": 0,
          "unit": "DZD",
          "explanation": "0.40 × 10,000 + 0.60 × (−2,000) = 4,000 − 1,200 = 2,800 DZD."
        }
      ],
      "caseStudy": {
        "title": "Spam filter false alarms",
        "scenario": "A small business gets 10% spam emails and uses a filter that catches 95% of spam but wrongly flags 5% of real emails.",
        "analysis": "Out of 1,000 emails: 95 true spam caught + 45 real emails wrongly flagged = 140 flagged. Precision = 95 / 140 ≈ 67.9%.",
        "takeaway": "Checking base rates keeps you from deleting important client emails blindly."
      },
      "bridge": "Next, continue to `deep-bayes` for odds and sequential updating, `deep-decision` for utility and risk preferences, or `starter-strategy` for choices against other thinking people."
    },
    {
      "id": "starter-strategy",
      "path": "beginner",
      "level": "Level A — Foundations",
      "title": "Strategic thinking before game theory",
      "intro": "Learn how decisions change when other intelligent people react to you—using everyday payoff tables, best responses, dominant strategies and Nash equilibrium in plain language.",
      "prerequisites": "Complete `starter-thinking`.",
      "prerequisiteIds": [
        "starter-thinking"
      ],
      "requiredKnowledge": [
        "Building a simple decision table (rows and columns)"
      ],
      "whyThisComesNext": "In life, your outcome often depends not on luck or weather, but on what a competitor, teammate, buyer, or neighbor chooses.",
      "outcomes": [
        "Spot when a situation is strategic rather than a solo decision",
        "Identify players, actions and payoffs",
        "Read any 2×2 payoff matrix accurately",
        "Find best responses and dominant strategies",
        "Recognize a Nash equilibrium and explain why it might NOT be the best outcome for everyone"
      ],
      "nextCourseIds": [
        "deep-games",
        "deep-mixed",
        "deep-sequential",
        "deep-mechanisms"
      ],
      "units": [
        {
          "id": "starter-strategy-01",
          "title": "What makes a situation strategic?",
          "objective": "Distinguish a solo decision against nature from a strategic interaction involving other decision-makers.",
          "whyItMatters": "Rain does not try to outsmart you when you pack an umbrella. A rival shop owner DOES react when you cut your price.",
          "prerequisiteConcepts": [
            "starter-thinking-05: Decision tables"
          ],
          "intuition": "Picking a coat because of the forecast is a solo decision. Picking which lane to drive in or what price to set when another shop watches you is strategic—their best move depends on yours, and yours depends on theirs.",
          "analogy": "Solitaire (solo puzzle) versus chess (opponent responds).",
          "analogyLimit": "Real-world strategic games are not always winner-take-all like chess; often both sides can win or both can lose.",
          "concept": "A situation is strategic whenever at least two decision-makers (players) choose actions and each player's outcome depends on *both* their own choice and the choices of others.",
          "vocabulary": [
            {
              "term": "Strategic interdependence",
              "meaning": "Your best choice depends on what someone else chooses, and vice versa."
            }
          ],
          "sections": [
            {
              "heading": "Mutual awareness",
              "explanation": "Good strategic thinking means putting yourself in the other person's shoes and asking: 'Given what they want, what will they actually do?'"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Classify: (a) choosing when to water your garden based on rain forecasts; (b) two competing cafés choosing whether to run a morning discount.",
              "reasoning": [
                "Rain does not care about your choice -> Solo.",
                "Each café's sales depend on what the rival charges -> Strategic."
              ],
              "answer": "(a) Solo decision, (b) Strategic interaction.",
              "interpretation": "In (b), you must predict your rival's reaction before cutting prices."
            }
          ],
          "guidedPractice": {
            "prompt": "Give one everyday example of a strategic situation from traffic, school, or work.",
            "hints": [
              "Think of two people whose outcomes interact."
            ],
            "solution": [
              "Two drivers merging into one lane: who yields depends on what the other driver does."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which situation is strategic?",
              "options": [
                "Checking whether a ladder is long enough to reach a shelf",
                "Deciding how much to bid in an auction against other bidders",
                "Timing how long pasta takes to boil",
                "Measuring a room for new curtains"
              ],
              "answer": 1,
              "explanation": "Whether your bid wins—and what it costs—depends on what the other bidders do."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Strategic situations always mean someone has to lose.",
              "correction": "Many games allow win-win cooperation or coordination where everyone benefits."
            }
          ],
          "summary": [
            "Strategic = your outcome depends on others' choices too."
          ],
          "masteryChecklist": [
            "I can tell solo decisions apart from strategic interactions."
          ],
          "labConnections": [
            "Game Lab"
          ],
          "derivation": [
            "Rain does not care about your choice -> Solo.",
            "Each café's sales depend on what the rival charges -> Strategic."
          ],
          "worked": {
            "question": "Classify: (a) choosing when to water your garden based on rain forecasts; (b) two competing cafés choosing whether to run a morning discount.",
            "steps": [
              "Rain does not care about your choice -> Solo.",
              "Each café's sales depend on what the rival charges -> Strategic."
            ],
            "answer": "(a) Solo decision, (b) Strategic interaction."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which situation is strategic?",
            "answer": 1,
            "explanation": "Whether your bid wins—and what it costs—depends on what the other bidders do.",
            "options": [
              "Checking whether a ladder is long enough to reach a shelf",
              "Deciding how much to bid in an auction against other bidders",
              "Timing how long pasta takes to boil",
              "Measuring a room for new curtains"
            ]
          },
          "pitfall": "Common mistake: Strategic situations always mean someone has to lose. Correction: Many games allow win-win cooperation or coordination where everyone benefits."
        },
        {
          "id": "starter-strategy-02",
          "title": "Players, actions and payoffs",
          "objective": "Break any strategic situation down into its three core ingredients: players, actions, and payoffs.",
          "whyItMatters": "Clear analysis fails if you forget a key player or misjudge what the other side actually cares about.",
          "prerequisiteConcepts": [
            "starter-strategy-01: Strategic interdependence"
          ],
          "intuition": "Think of a sport: who is on the field (players), what moves are legal (actions), and how do you keep score (payoffs)?",
          "analogy": "Setting up a board game before making the first move.",
          "analogyLimit": "In real life, payoffs are not always money—they can include time, reputation, comfort, or stress.",
          "concept": "A game specifies: Players (who chooses), Actions (what choices each player has), and Payoffs (the score/value each player receives for every combination of actions).",
          "vocabulary": [
            {
              "term": "Player",
              "meaning": "An independent decision-maker in the interaction."
            },
            {
              "term": "Action",
              "meaning": "A concrete move available to a player."
            },
            {
              "term": "Payoff",
              "meaning": "A number showing how good an outcome is for a player."
            }
          ],
          "sections": [
            {
              "heading": "Payoffs are subjective value, not just cash",
              "explanation": "One person might prefer 10,000 DZD less in exchange for having weekends free. Always model what each player genuinely values."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Two neighboring bakeries can Keep Price or Cut Price. List players, actions, and what payoffs represent.",
              "reasoning": [
                "Players: Bakery A and Bakery B.",
                "Actions for each: {Keep Price, Cut Price}.",
                "Payoffs: Monthly profit in thousands of DZD."
              ],
              "answer": "2 players, 2 actions each, monthly profit payoffs.",
              "interpretation": "There are 2 × 2 = 4 possible outcome combinations."
            }
          ],
          "guidedPractice": {
            "prompt": "Two roommates share dishes: each can Clean or Skip. Name players and actions.",
            "hints": [
              "Each roommate makes their own choice."
            ],
            "solution": [
              "Players: Roommate 1, Roommate 2. Actions: {Clean, Skip}. Payoffs combine cleanliness and effort."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "In game theory, what does a 'payoff' measure?",
              "options": [
                "Always a cash bribe",
                "How desirable an outcome is to a specific player",
                "Only the loser's penalty",
                "The number of moves in the game"
              ],
              "answer": 1,
              "explanation": "Payoffs measure total value/satisfaction (money, time, reputation, etc.) for a given player in a given outcome."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Higher payoff for me always means lower payoff for you.",
              "correction": "Only in zero-sum games! In business and teamwork, both sides often gain or lose together."
            }
          ],
          "summary": [
            "Every game starts with Players, Actions, and Payoffs."
          ],
          "masteryChecklist": [
            "I can list players, actions, and payoffs for a simple real-life situation."
          ],
          "labConnections": [
            "Game Lab"
          ],
          "derivation": [
            "Players: Bakery A and Bakery B.",
            "Actions for each: {Keep Price, Cut Price}.",
            "Payoffs: Monthly profit in thousands of DZD."
          ],
          "worked": {
            "question": "Two neighboring bakeries can Keep Price or Cut Price. List players, actions, and what payoffs represent.",
            "steps": [
              "Players: Bakery A and Bakery B.",
              "Actions for each: {Keep Price, Cut Price}.",
              "Payoffs: Monthly profit in thousands of DZD."
            ],
            "answer": "2 players, 2 actions each, monthly profit payoffs."
          },
          "exercise": {
            "type": "choice",
            "prompt": "In game theory, what does a 'payoff' measure?",
            "answer": 1,
            "explanation": "Payoffs measure total value/satisfaction (money, time, reputation, etc.) for a given player in a given outcome.",
            "options": [
              "Always a cash bribe",
              "How desirable an outcome is to a specific player",
              "Only the loser's penalty",
              "The number of moves in the game"
            ]
          },
          "pitfall": "Common mistake: Higher payoff for me always means lower payoff for you. Correction: Only in zero-sum games! In business and teamwork, both sides often gain or lose together."
        },
        {
          "id": "starter-strategy-03",
          "title": "How to read a payoff matrix",
          "objective": "Read any 2×2 payoff matrix accurately and match the FIRST number to the row player and the SECOND number to the column player.",
          "whyItMatters": "Misreading a single number pair flips your entire game-theory conclusion.",
          "prerequisiteConcepts": [
            "starter-strategy-02: Players, actions and payoffs"
          ],
          "intuition": "Rows belong to Player 1 (Row). Columns belong to Player 2 (Column). Each cell holds a pair of numbers `(Row's payoff, Column's payoff)`—just like coordinates `(x, y)`.",
          "analogy": "A pair of scores reported as 'Home, Away' inside each box.",
          "analogyLimit": "A matrix shows simultaneous choices; turn-by-turn games use a tree instead.",
          "concept": "In a standard bimatrix game, cell (i, j) contains (u₁, u₂), where u₁ is the Row player's payoff and u₂ is the Column player's payoff when Row picks action i and Column picks action j.",
          "vocabulary": [
            {
              "term": "Payoff matrix",
              "meaning": "A table showing each pair of actions and the resulting payoff pair (Row, Column)."
            }
          ],
          "sections": [
            {
              "heading": "Row = First, Column = Second",
              "explanation": "When reading `(5, 2)`, ask 'who is Row?' That player gets 5. 'Who is Column?' That player gets 2."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If Row picks Top and Column picks Right, and that cell says `(3, 7)`, who gets what?",
              "reasoning": [
                "First number (3) belongs to Row.",
                "Second number (7) belongs to Column."
              ],
              "answer": "Row gets 3; Column gets 7.",
              "interpretation": "Even though 7 > 3, Row only cares about 3 when comparing Row's options."
            }
          ],
          "guidedPractice": {
            "prompt": "Compare cell `(4, 1)` vs `(2, 9)`. Which cell gives ROW a higher payoff?",
            "hints": [
              "Compare only the FIRST numbers."
            ],
            "solution": [
              "4 > 2, so Row prefers `(4, 1)` even though Column prefers `(2, 9)`."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "In a standard payoff matrix cell `(6, 11)`, what payoff does the Column player receive?",
              "answer": 11,
              "tolerance": 0,
              "explanation": "The first number (6) is Row's payoff; the second number (11) is Column's payoff."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Pick the cell with the biggest sum automatically.",
              "correction": "Each player only chooses their own row or column to maximize their OWN number."
            }
          ],
          "summary": [
            "Always read (Row, Column): first number = Row, second = Column."
          ],
          "masteryChecklist": [
            "I can read any cell in a 2×2 matrix without mixing up the players."
          ],
          "labConnections": [
            "Game Lab"
          ],
          "derivation": [
            "First number (3) belongs to Row.",
            "Second number (7) belongs to Column."
          ],
          "worked": {
            "question": "If Row picks Top and Column picks Right, and that cell says `(3, 7)`, who gets what?",
            "steps": [
              "First number (3) belongs to Row.",
              "Second number (7) belongs to Column."
            ],
            "answer": "Row gets 3; Column gets 7."
          },
          "exercise": {
            "type": "number",
            "prompt": "In a standard payoff matrix cell `(6, 11)`, what payoff does the Column player receive?",
            "answer": 11,
            "explanation": "The first number (6) is Row's payoff; the second number (11) is Column's payoff.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Pick the cell with the biggest sum automatically. Correction: Each player only chooses their own row or column to maximize their OWN number."
        },
        {
          "id": "starter-strategy-04",
          "title": "Best responses: what would I choose given your choice?",
          "objective": "Find each player's best response to every possible action by the opponent.",
          "whyItMatters": "Best responses are the exact tool you use to find equilibria in every game-theory course.",
          "prerequisiteConcepts": [
            "starter-strategy-03: Reading a payoff matrix"
          ],
          "intuition": "Cover up the other columns with your hand so you can only see ONE column (say, Column picks Left). Now ask Row: 'Top or Bottom?' Pick whichever gives Row the bigger FIRST number. That is Row's best response.",
          "analogy": "Asking 'If my friend brings pizza, what drink pairs best?'",
          "analogyLimit": "A best response is conditional—it can change if the opponent picks a different action.",
          "concept": "Player i's best response to the opponent's action is the action yielding the highest payoff for player i given that fixed opponent move. Ties mean multiple best responses exist.",
          "vocabulary": [
            {
              "term": "Best response",
              "meaning": "Your highest-payoff move assuming the other player's move is fixed."
            }
          ],
          "sections": [
            {
              "heading": "Check one column at a time for Row, one row at a time for Column",
              "explanation": "For Row: fix Column's move (look down a column) and compare FIRST numbers. For Column: fix Row's move (look across a row) and compare SECOND numbers."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If Column picks Left, Top gives `(4, 2)` and Bottom gives `(6, 5)`. What is Row's best response?",
              "reasoning": [
                "Compare Row's (first) payoffs: Top = 4, Bottom = 6.",
                "6 > 4, so Bottom wins."
              ],
              "answer": "Bottom",
              "interpretation": "Assuming Column plays Left, Row should switch to Bottom."
            }
          ],
          "guidedPractice": {
            "prompt": "Fix Row at Top: Left gives `(3, 8)` and Right gives `(5, 2)`. What is Column's best response?",
            "hints": [
              "Compare Column's SECOND numbers across the row."
            ],
            "solution": [
              "8 > 2, so Column's best response is Left."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "When finding Column's best response to Row playing Bottom, which numbers should you compare?",
              "options": [
                "The first numbers down the left column",
                "The second numbers across the Bottom row",
                "The sums of each cell",
                "All eight numbers at once"
              ],
              "answer": 1,
              "explanation": "Fix Row at Bottom, look across that row, and compare Column's payoffs (the second numbers)."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A player has only one best response regardless of what others do.",
              "correction": "Best responses depend on the opponent's move; they change from column to column."
            }
          ],
          "summary": [
            "To find Row's best response, fix a column and compare first numbers.",
            "To find Column's best response, fix a row and compare second numbers."
          ],
          "masteryChecklist": [
            "I can underline every best response in a 2×2 matrix."
          ],
          "labConnections": [
            "Game Lab"
          ],
          "derivation": [
            "Compare Row's (first) payoffs: Top = 4, Bottom = 6.",
            "6 > 4, so Bottom wins."
          ],
          "worked": {
            "question": "If Column picks Left, Top gives `(4, 2)` and Bottom gives `(6, 5)`. What is Row's best response?",
            "steps": [
              "Compare Row's (first) payoffs: Top = 4, Bottom = 6.",
              "6 > 4, so Bottom wins."
            ],
            "answer": "Bottom"
          },
          "exercise": {
            "type": "choice",
            "prompt": "When finding Column's best response to Row playing Bottom, which numbers should you compare?",
            "answer": 1,
            "explanation": "Fix Row at Bottom, look across that row, and compare Column's payoffs (the second numbers).",
            "options": [
              "The first numbers down the left column",
              "The second numbers across the Bottom row",
              "The sums of each cell",
              "All eight numbers at once"
            ]
          },
          "pitfall": "Common mistake: A player has only one best response regardless of what others do. Correction: Best responses depend on the opponent's move; they change from column to column."
        },
        {
          "id": "starter-strategy-05",
          "title": "Dominant strategies: an action that stays best",
          "objective": "Recognize a strictly dominant strategy when one action beats every alternative no matter what the opponent does.",
          "whyItMatters": "If you have a dominant strategy, you don't even need to guess what the other player will do—your best move is clear in every case.",
          "prerequisiteConcepts": [
            "starter-strategy-04: Best responses"
          ],
          "intuition": "If bringing a waterproof jacket beats leaving it at home whether it rains OR shines, bringing it is dominant.",
          "analogy": "A Swiss Army knife that outperforms every other tool on every single task.",
          "analogyLimit": "Most real strategic games do NOT have a dominant strategy—that is why you usually still need best responses.",
          "concept": "Action A strictly dominates action B if A gives a strictly higher payoff than B against *every* possible action of the opponent.",
          "vocabulary": [
            {
              "term": "Dominant strategy",
              "meaning": "An action that is your best response no matter what the other player chooses."
            }
          ],
          "sections": [
            {
              "heading": "Check every column",
              "explanation": "For Row to have a strictly dominant strategy, the SAME row must win in Column 1 AND in Column 2."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Row's payoffs: Top = 3 vs Left, 2 vs Right. Bottom = 5 vs Left, 4 vs Right. Does Row have a dominant strategy?",
              "reasoning": [
                "Against Left: 5 > 3 (Bottom wins).",
                "Against Right: 4 > 2 (Bottom wins)."
              ],
              "answer": "Yes: Bottom strictly dominates Top.",
              "interpretation": "Row should choose Bottom regardless of Column's move."
            }
          ],
          "guidedPractice": {
            "prompt": "Top gives 6 vs Left and 1 vs Right. Bottom gives 4 vs Left and 3 vs Right. Is either dominant?",
            "hints": [
              "Does the same row win in both columns?"
            ],
            "solution": [
              "No! Top wins vs Left (6 > 4), Bottom wins vs Right (3 > 1)."
            ]
          },
          "exercises": [
            {
              "type": "choice",              "prompt": "If Action A strictly dominates Action B, when should you play Action B?",
              "options": [
                "Half the time",
                "Only if you know the opponent is nice",
                "Never (under rational payoff-maximization)",
                "Whenever the game ends early"
              ],
              "answer": 2,
              "explanation": "Because Action B is strictly worse in every possible column, switching to A always leaves you strictly better off."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Every game has a dominant strategy.",
              "correction": "Many important games (like Matching Pennies or Coordination) have no dominant strategy at all."
            }
          ],
          "summary": [
            "Strictly dominant = strictly better against EVERY opponent move."
          ],
          "masteryChecklist": [
            "I can test whether an action dominates another across all columns."
          ],
          "labConnections": [
            "Game Lab"
          ],
          "derivation": [
            "Against Left: 5 > 3 (Bottom wins).",
            "Against Right: 4 > 2 (Bottom wins)."
          ],
          "worked": {
            "question": "Row's payoffs: Top = 3 vs Left, 2 vs Right. Bottom = 5 vs Left, 4 vs Right. Does Row have a dominant strategy?",
            "steps": [
              "Against Left: 5 > 3 (Bottom wins).",
              "Against Right: 4 > 2 (Bottom wins)."
            ],
            "answer": "Yes: Bottom strictly dominates Top."
          },
          "exercise": {
            "type": "choice",
            "prompt": "If Action A strictly dominates Action B, when should you play Action B?",
            "answer": 2,
            "explanation": "Because Action B is strictly worse in every possible column, switching to A always leaves you strictly better off.",
            "options": [
              "Half the time",
              "Only if you know the opponent is nice",
              "Never (under rational payoff-maximization)",
              "Whenever the game ends early"
            ]
          },
          "pitfall": "Common mistake: Every game has a dominant strategy. Correction: Many important games (like Matching Pennies or Coordination) have no dominant strategy at all."
        },
        {
          "id": "starter-strategy-06",
          "title": "Nash equilibrium: a stable combination of choices",
          "objective": "Identify pure-strategy Nash equilibria in a 2×2 matrix and explain why an equilibrium can still be bad for both players.",
          "whyItMatters": "Nash equilibrium is the single most famous concept in game theory: a resting point where nobody has a reason to change their mind alone.",
          "prerequisiteConcepts": [
            "starter-strategy-04: Best responses"
          ],
          "intuition": "Think of driving on the right side of the road. If everyone else drives on the right, switching alone to the left is a disaster. Nobody wants to switch unilaterally—so 'everyone drives right' is stable (a Nash equilibrium).",
          "analogy": "Two magnets clicking into a position where neither can improve by moving alone.",
          "analogyLimit": "A Nash equilibrium only checks *one-player* deviations. It does NOT guarantee fairness, efficiency, or cooperation!",
          "concept": "A combination of choices (one per player) is a Nash equilibrium if every player's choice is a best response to what the others are choosing—meaning NO player can gain by changing their own action alone.",
          "vocabulary": [
            {
              "term": "Nash equilibrium",
              "meaning": "An outcome where no single player can get a better payoff by switching actions unilaterally."
            }
          ],
          "sections": [
            {
              "heading": "Mutual best responses",
              "explanation": "In a 2×2 matrix, underline Row's best payoff in each column and Column's best payoff in each row. Any cell with BOTH numbers underlined is a Nash equilibrium!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Prisoner's Dilemma: (Coop, Coop) = (3, 3), (Coop, Defect) = (0, 5), (Defect, Coop) = (5, 0), (Defect, Defect) = (1, 1). Find the Nash equilibrium.",
              "reasoning": [
                "Row's best responses: vs Coop -> Defect (5 > 3). vs Defect -> Defect (1 > 0).",
                "Column's best responses: vs Coop -> Defect (5 > 3). vs Defect -> Defect (1 > 0).",
                "Both players' best responses intersect only at (Defect, Defect) = (1, 1)."
              ],
              "answer": "(Defect, Defect) with payoffs (1, 1).",
              "interpretation": "Even though both would be MUCH happier at (3, 3), neither can move alone without dropping from 1 to 0!"
            }
          ],
          "guidedPractice": {
            "prompt": "Why is (Coop, Coop) = (3, 3) NOT a Nash equilibrium in the Prisoner's Dilemma above?",
            "hints": [
              "Check if Row wants to switch alone from Coop to Defect."
            ],
            "solution": [
              "If Column stays at Coop, Row jumps from 3 to 5 by switching to Defect. So it is unstable."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "In a Nash equilibrium, what is ALWAYS true?",
              "options": [
                "Everyone gets the highest possible joint payoff",
                "Both players earn equal payoffs",
                "No single player can improve by changing their own choice alone",
                "Players cooperated to pick the cell"
              ],
              "answer": 2,
              "explanation": "Nash equilibrium measures unilateral stability only—as the Prisoner's Dilemma shows, it can be worse for everyone than mutual cooperation."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Nash equilibrium means the best outcome for society.",
              "correction": "In (1, 1) vs (3, 3), the Nash equilibrium leaves BOTH players worse off."
            }
          ],
          "summary": [
            "Nash equilibrium = mutual best response = no profitable solo switch.",
            "Stability ≠ fairness or efficiency."
          ],
          "masteryChecklist": [
            "I can find pure Nash equilibria in a 2×2 matrix using underlines."
          ],
          "labConnections": [
            "Game Lab"
          ],
          "derivation": [
            "Row's best responses: vs Coop -> Defect (5 > 3). vs Defect -> Defect (1 > 0).",
            "Column's best responses: vs Coop -> Defect (5 > 3). vs Defect -> Defect (1 > 0).",
            "Both players' best responses intersect only at (Defect, Defect) = (1, 1)."
          ],
          "worked": {
            "question": "Prisoner's Dilemma: (Coop, Coop) = (3, 3), (Coop, Defect) = (0, 5), (Defect, Coop) = (5, 0), (Defect, Defect) = (1, 1). Find the Nash equilibrium.",
            "steps": [
              "Row's best responses: vs Coop -> Defect (5 > 3). vs Defect -> Defect (1 > 0).",
              "Column's best responses: vs Coop -> Defect (5 > 3). vs Defect -> Defect (1 > 0).",
              "Both players' best responses intersect only at (Defect, Defect) = (1, 1)."
            ],
            "answer": "(Defect, Defect) with payoffs (1, 1)."
          },
          "exercise": {
            "type": "choice",
            "prompt": "In a Nash equilibrium, what is ALWAYS true?",
            "answer": 2,
            "explanation": "Nash equilibrium measures unilateral stability only—as the Prisoner's Dilemma shows, it can be worse for everyone than mutual cooperation.",
            "options": [
              "Everyone gets the highest possible joint payoff",
              "Both players earn equal payoffs",
              "No single player can improve by changing their own choice alone",
              "Players cooperated to pick the cell"
            ]
          },
          "pitfall": "Common mistake: Nash equilibrium means the best outcome for society. Correction: In (1, 1) vs (3, 3), the Nash equilibrium leaves BOTH players worse off."
        }
      ],
      "conceptMap": [
        "Strategic interdependence -> (Players, Actions, Payoffs) -> Payoff Matrix -> Best Responses -> Dominance -> Nash Equilibrium"
      ],
      "glossary": [
        {
          "term": "Best response",
          "meaning": "Highest-payoff move against a fixed opponent choice."
        },
        {
          "term": "Nash equilibrium",
          "meaning": "Outcome where no player can gain by switching alone."
        }
      ],
      "notationSheet": [
        {
          "symbol": "(u₁, u₂)",
          "meaning": "Payoff pair: Row player gets u₁, Column player gets u₂"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "choice",
          "prompt": "In a 2×2 matrix, cell `(A, B)` has BOTH numbers underlined as best responses. What does that mean?",
          "options": [
            "It is definitely fair",
            "It is a pure Nash equilibrium",
            "Both players have dominant strategies"
          ],
          "answer": 1,
          "explanation": "Mutual best responses define a pure Nash equilibrium."
        }
      ],
      "caseStudy": {
        "title": "Two competing bakeries cutting prices",
        "scenario": "Both keep prices high -> (80k, 80k) DZD. One cuts -> (100k, 30k). Both cut -> (50k, 50k).",
        "analysis": "Cutting price strictly dominates keeping high, trapping both at (50k, 50k) DZD—a classic Prisoner's Dilemma.",
        "takeaway": "Individual incentives can lock competitors into lower profit than they could earn with restraint."
      },
      "bridge": "Continue to `deep-games` for full normal-form game theory, `deep-mixed` for randomized strategies, or `deep-sequential` for turn-by-turn games."
    },
    {
      "id": "starter-optimization",
      "path": "beginner",
      "level": "Level A — Foundations",
      "title": "Optimization without calculus: goals, limits and the best feasible choice",
      "intro": "Learn how to choose the best possible plan under real-world limits using small numbers and simple 2D graphs before ever touching linear programming formulas.",
      "prerequisites": "Complete `starter-thinking` and `starter-math` (equations, inequalities, graphs).",
      "prerequisiteIds": [
        "starter-thinking",
        "starter-math"
      ],
      "requiredKnowledge": [
        "Choices vs constraints",
        "Inequalities (≤, ≥)",
        "Reading (x, y) graphs"
      ],
      "whyThisComesNext": "Almost every resource allocation problem—budgets, schedules, ingredients, staff hours—is an optimization problem.",
      "outcomes": [
        "Define decision variables as quantities you control",
        "Tell feasible choices apart from infeasible ones",
        "Draw and read simple two-variable constraint lines",
        "Identify trade-offs along a boundary and find the best feasible corner",
        "Explain what linear programming solvers automate for you"
      ],
      "nextCourseIds": [
        "deep-optimization",
        "deep-network",
        "deep-portfolio"
      ],
      "units": [
        {
          "id": "starter-optimization-01",
          "title": "What does it mean to optimize?",
          "objective": "State any optimization problem clearly as maximizing or minimizing an objective subject to constraints.",
          "whyItMatters": "Picking a good option is easy when limits are absent. Optimization finds the *best allowed* option when time, money, or materials are scarce.",
          "prerequisiteConcepts": [
            "starter-thinking-03: Goals vs constraints"
          ],
          "intuition": "When you pack a car trunk for a trip, you want the most useful gear (maximize objective) without overflowing the trunk (constraint). That is optimization.",
          "analogy": "Fitting the highest-value items into a backpack with a 10 kg weight limit.",
          "analogyLimit": "Real optimization requires writing both the goal and limits numerically—vague goals like 'make it nice' cannot be optimized.",
          "concept": "Optimization means finding the choice that gives the best possible value of an objective function (highest profit, lowest cost, shortest time) while obeying every constraint.",
          "vocabulary": [
            {
              "term": "Objective",
              "meaning": "The single numerical score you want to maximize or minimize."
            },
            {
              "term": "Feasible solution",
              "meaning": "An option that satisfies ALL constraints."
            }
          ],
          "sections": [
            {
              "heading": "Maximize vs. Minimize",
              "explanation": "Maximize things you want more of (profit, reach, score). Minimize things you want less of (cost, delay, waste)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A courier has 2 hours to make deliveries. Option A earns 1,800 DZD (takes 1.5h). Option B earns 2,500 DZD (takes 2.5h). Which is optimal?",
              "reasoning": [
                "Check feasibility first: Option B takes 2.5h > 2h (infeasible!).",
                "Option A takes 1.5h ≤ 2h (feasible).",
                "Among feasible options, Option A wins."
              ],
              "answer": "Option A (1,800 DZD)",
              "interpretation": "An infeasible option cannot win, no matter how attractive its payoff looks."
            }
          ],
          "guidedPractice": {
            "prompt": "A student has 3 hours tonight. Plan X raises score by 8 pts (needs 4h). Plan Y raises score by 5 pts (needs 2.5h). Which is feasible and best?",
            "hints": [
              "Eliminate any plan exceeding 3 hours."
            ],
            "solution": [
              "Plan X is infeasible (4h > 3h). Plan Y is feasible and optimal (+5 pts)."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "When choosing the optimal option, which check must happen FIRST?",
              "options": [
                "Pick the biggest number in the table",
                "Rule out options that violate any constraint (infeasible options)",
                "Always choose the cheapest option",
                "Average all options together"
              ],
              "answer": 1,
              "explanation": "An option that breaks a hard constraint is illegal/impossible and can never be the optimal solution."
            }
          ],
          "misconceptions": [
            {
              "misconception": "The optimal answer always maximizes every good thing at once.",
              "correction": "Because resources are limited, optimizing usually means accepting a trade-off to achieve the best overall feasible score."
            }
          ],
          "summary": [
            "Optimization = best feasible score on a clearly defined objective."
          ],
          "masteryChecklist": [
            "I can distinguish maximize vs. minimize and check feasibility first."
          ],
          "labConnections": [
            "Optimization Lab"
          ],
          "derivation": [
            "Check feasibility first: Option B takes 2.5h > 2h (infeasible!).",
            "Option A takes 1.5h ≤ 2h (feasible).",
            "Among feasible options, Option A wins."
          ],
          "worked": {
            "question": "A courier has 2 hours to make deliveries. Option A earns 1,800 DZD (takes 1.5h). Option B earns 2,500 DZD (takes 2.5h). Which is optimal?",
            "steps": [
              "Check feasibility first: Option B takes 2.5h > 2h (infeasible!).",
              "Option A takes 1.5h ≤ 2h (feasible).",
              "Among feasible options, Option A wins."
            ],
            "answer": "Option A (1,800 DZD)"
          },
          "exercise": {
            "type": "choice",
            "prompt": "When choosing the optimal option, which check must happen FIRST?",
            "answer": 1,
            "explanation": "An option that breaks a hard constraint is illegal/impossible and can never be the optimal solution.",
            "options": [
              "Pick the biggest number in the table",
              "Rule out options that violate any constraint (infeasible options)",
              "Always choose the cheapest option",
              "Average all options together"
            ]
          },
          "pitfall": "Common mistake: The optimal answer always maximizes every good thing at once. Correction: Because resources are limited, optimizing usually means accepting a trade-off to achieve the best overall feasible score."
        },
        {
          "id": "starter-optimization-02",
          "title": "Decision variables: what can you control?",
          "objective": "Choose clear decision variables with exact units for a word problem.",
          "whyItMatters": "If you define the variables sloppily (e.g., forgetting units like 'hours per week' vs 'boxes per day'), every constraint equation afterward will be wrong.",
          "prerequisiteConcepts": [
            "starter-math-04: Variables"
          ],
          "intuition": "Decision variables are the dials on your control panel—the exact numbers you get to turn up or down.",
          "analogy": "Sliders on a sound mixer: you decide where to set bass (x) and treble (y).",
          "analogyLimit": "Fixed facts (like the price of flour or total hours in a day) are *parameters*, NOT decision variables.",
          "concept": "A decision variable represents a quantity the decision-maker directly chooses. A parameter is a fixed known number given by the problem.",
          "vocabulary": [
            {
              "term": "Decision variable",
              "meaning": "An unknown quantity you control and want the solver to pick."
            },
            {
              "term": "Parameter",
              "meaning": "A fixed input number (price, limit, recipe requirement) that you do not control."
            }
          ],
          "sections": [
            {
              "heading": "Always state units",
              "explanation": "Write 'x = number of small cakes baked per day', NOT just 'x = cakes'."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A workshop makes tables (profit 4,000 DZD each) and chairs (profit 1,500 DZD each) with 40 hours of labor available. Identify decision variables and parameters.",
              "reasoning": [
                "Controlled by workshop: x = tables built, y = chairs built -> Decision variables.",
                "Fixed inputs: 4,000 DZD, 1,500 DZD, 40 hours -> Parameters."
              ],
              "answer": "Variables: x (tables), y (chairs). Parameters: profits and 40 labor hours.",
              "interpretation": "Objective is maximize 4,000x + 1,500y."
            }
          ],
          "guidedPractice": {
            "prompt": "A farmer splits 10 hectares between wheat and olives. Define x and y.",
            "hints": [
              "What number of hectares goes to each crop?"
            ],
            "solution": [
              "x = hectares of wheat, y = hectares of olives. Total limit: x + y ≤ 10."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "In a bakery model, flour costs 80 DZD/kg and the baker chooses how many loaves (x) to bake. What is 80 DZD/kg?",
              "options": [
                "A decision variable",
                "A parameter",
                "The feasible region",
                "A slack variable"
              ],
              "answer": 1,
              "explanation": "The price of flour is a fixed input the baker takes as given—a parameter. The loaf count x is the decision variable."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Put every number in the problem down as a variable.",
              "correction": "Only quantities you *choose* are variables; fixed prices and limits are parameters."
            }
          ],
          "summary": [
            "Variables = dials you control (with units). Parameters = fixed numbers."
          ],
          "masteryChecklist": [
            "I can define decision variables with exact units."
          ],
          "labConnections": [
            "Optimization Lab"
          ],
          "derivation": [
            "Controlled by workshop: x = tables built, y = chairs built -> Decision variables.",
            "Fixed inputs: 4,000 DZD, 1,500 DZD, 40 hours -> Parameters."
          ],
          "worked": {
            "question": "A workshop makes tables (profit 4,000 DZD each) and chairs (profit 1,500 DZD each) with 40 hours of labor available. Identify decision variables and parameters.",
            "steps": [
              "Controlled by workshop: x = tables built, y = chairs built -> Decision variables.",
              "Fixed inputs: 4,000 DZD, 1,500 DZD, 40 hours -> Parameters."
            ],
            "answer": "Variables: x (tables), y (chairs). Parameters: profits and 40 labor hours."
          },
          "exercise": {
            "type": "choice",
            "prompt": "In a bakery model, flour costs 80 DZD/kg and the baker chooses how many loaves (x) to bake. What is 80 DZD/kg?",
            "answer": 1,
            "explanation": "The price of flour is a fixed input the baker takes as given—a parameter. The loaf count x is the decision variable.",
            "options": [
              "A decision variable",
              "A parameter",
              "The feasible region",
              "A slack variable"
            ]
          },
          "pitfall": "Common mistake: Put every number in the problem down as a variable. Correction: Only quantities you *choose* are variables; fixed prices and limits are parameters."
        },
        {
          "id": "starter-optimization-03",
          "title": "Constraints and the feasible set",
          "objective": "Translate word limits into simple inequalities and check whether a candidate pair (x, y) is inside the feasible set.",
          "whyItMatters": "The feasible set is the entire map of legal plans. Any point outside it breaks at least one rule.",
          "prerequisiteConcepts": [
            "starter-math-06: Inequalities",
            "starter-math-07: Coordinate graphs"
          ],
          "intuition": "Think of drawing a fence around your allowed yard. Inside (and on the fence for ≤) is feasible. Outside is forbidden.",
          "analogy": "A fenced pasture: any spot inside keeps the sheep safe.",
          "analogyLimit": "In optimization, there are usually several fences (budget, time, materials) and a point must stay inside ALL of them at once.",
          "concept": "Each constraint cuts the (x, y) plane into an allowed side and a forbidden side. The feasible set (feasible region) is the overlap where EVERY constraint holds simultaneously (usually including x ≥ 0, y ≥ 0).",
          "vocabulary": [
            {
              "term": "Feasible set",
              "meaning": "The collection of all options (x, y) that satisfy every constraint at the same time."
            },
            {
              "term": "Non-negativity",
              "meaning": "The rule x ≥ 0, y ≥ 0 (you cannot produce a negative number of tables)."
            }
          ],
          "sections": [
            {
              "heading": "Slack: leftover resource",
              "explanation": "When 2(3) + 3 = 9 ≤ 10, there is 1 unit of leftover capacity—called slack. When a constraint hits exact equality (10 = 10), it is tight (binding)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Constraints: x + y ≤ 6 and 2x + y ≤ 10, with x ≥ 0, y ≥ 0. Is (x=4, y=2) feasible?",
              "reasoning": [
                "Check constraint 1: 4 + 2 = 6 ≤ 6 ✓",
                "Check constraint 2: 2(4) + 2 = 10 ≤ 10 ✓",
                "Check non-negativity: 4 ≥ 0, 2 ≥ 0 ✓"
              ],
              "answer": "Yes, (4, 2) is feasible (and both constraints are tight!).",
              "interpretation": "Because both limits are hit exactly, (4, 2) is a corner (vertex) of the feasible region."
            }
          ],
          "guidedPractice": {
            "prompt": "With constraint 3x + 2y ≤ 12, test (x=2, y=4).",
            "hints": [
              "Compute 3(2) + 2(4) and compare to 12."
            ],
            "solution": [
              "6 + 8 = 14 > 12 -> Infeasible!"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Given constraint 2x + 3y ≤ 12 (with x, y ≥ 0), which point is FEASIBLE?",
              "options": [
                "(5, 1)",
                "(3, 2)",
                "(4, 2)",
                "(1, 4)"
              ],
              "answer": 1,
              "explanation": "(3,2): 2(3)+3(2) = 12 ≤ 12 ✓. The others give 13, 14, and 14 (> 12)."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Satisfying just one constraint is enough.",
              "correction": "A point must satisfy ALL constraints at the same time to be feasible."
            }
          ],
          "summary": [
            "Feasible set = overlap of all constraints.",
            "Binding constraint = zero leftover slack."
          ],
          "masteryChecklist": [
            "I can test any point (x, y) against a list of linear constraints."
          ],
          "labConnections": [
            "Optimization Lab"
          ],
          "derivation": [
            "Total used = (usage of x) + (usage of y) must be ≤ available amount b."
          ],
          "worked": {
            "question": "Constraints: x + y ≤ 6 and 2x + y ≤ 10, with x ≥ 0, y ≥ 0. Is (x=4, y=2) feasible?",
            "steps": [
              "Check constraint 1: 4 + 2 = 6 ≤ 6 ✓",
              "Check constraint 2: 2(4) + 2 = 10 ≤ 10 ✓",
              "Check non-negativity: 4 ≥ 0, 2 ≥ 0 ✓"
            ],
            "answer": "Yes, (4, 2) is feasible (and both constraints are tight!)."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Given constraint 2x + 3y ≤ 12 (with x, y ≥ 0), which point is FEASIBLE?",
            "answer": 1,
            "explanation": "(3,2): 2(3)+3(2) = 12 ≤ 12 ✓. The others give 13, 14, and 14 (> 12).",
            "options": [
              "(5, 1)",
              "(3, 2)",
              "(4, 2)",
              "(1, 4)"
            ]
          },
          "pitfall": "Common mistake: Satisfying just one constraint is enough. Correction: A point must satisfy ALL constraints at the same time to be feasible.",
          "equations": [
            {
              "expression": "a₁x + a₂y ≤ b",
              "questionAnswered": "Does our chosen plan (x, y) stay within resource limit b?",
              "symbolDefinitions": [
                {
                  "symbol": "a₁, a₂",
                  "meaning": "Resource used per unit of x and y",
                  "unit": "resource/unit"
                },
                {
                  "symbol": "b",
                  "meaning": "Total available resource",
                  "unit": "resource"
                }
              ],
              "derivation": [
                "Total used = (usage of x) + (usage of y) must be ≤ available amount b."
              ],
              "workedSubstitution": [
                "Constraint: 2x + y ≤ 10. Test (x=3, y=3): 2(3)+3 = 9 ≤ 10 (Feasible!). Test (x=4, y=3): 2(4)+3 = 11 > 10 (Infeasible!)."
              ],
              "interpretation": "Point (3, 3) works with 1 unit to spare; (4, 3) breaks the limit.",
              "assumptions": [
                "Usage adds linearly."
              ],
              "limitations": [
                "Real discounts or overtime rates can bend straight constraints into curves."
              ]
            }
          ],
          "equation": "a₁x + a₂y ≤ b"
        },
        {
          "id": "starter-optimization-04",
          "title": "Trade-offs and the best feasible solution",
          "objective": "Compare feasible corner points to find the highest objective value and explain the trade-off involved.",
          "whyItMatters": "In linear problems, you never have to check all infinitely many points inside a region—the best answer always lives on the boundary (specifically, at a corner!).",
          "prerequisiteConcepts": [
            "starter-optimization-03: Feasible set"
          ],
          "intuition": "If you push a flat ruler across a fenced shape in the 'higher profit' direction, the very last place the ruler touches before leaving the shape is a corner (vertex)!",
          "analogy": "Sliding a book uphill inside a triangular tray—it settles at the highest corner.",
          "analogyLimit": "Curved objectives or integer-only rules can place the best solution away from a continuous corner.",
          "concept": "For a linear objective over a bounded polygonal feasible region, the optimal value always occurs at a vertex (corner point) where constraint boundaries intersect.",
          "vocabulary": [
            {
              "term": "Vertex (Corner point)",
              "meaning": "A corner of the feasible region where two boundary lines cross."
            },
            {
              "term": "Trade-off",
              "meaning": "Giving up some of one variable (y) in order to afford more of another (x)."
            }
          ],
          "sections": [
            {
              "heading": "Check every corner",
              "explanation": "When there are two variables and simple straight limits, list the feasible corners, plug each into the objective formula, and pick the winner!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Maximize Profit P = 300x + 200y across feasible corners (0,0), (0,6), (4,2), (5,0).",
              "reasoning": [
                "(0, 0): 0 DZD",
                "(0, 6): 1,200 DZD",
                "(4, 2): 1,200 + 400 = 1,600 DZD",
                "(5, 0): 1,500 DZD"
              ],
              "answer": "(4, 2) with Profit = 1,600 DZD",
              "interpretation": "A balanced mix beats making only x (1,500) or only y (1,200)."
            }
          ],
          "guidedPractice": {
            "prompt": "Maximize P = 5x + 4y across corners (0,0), (0,5), (3,3), (4,0).",
            "hints": [
              "Evaluate 5x + 4y at all four points."
            ],
            "solution": [
              "(0,0)->0, (0,5)->20, (3,3)->27, (4,0)->20. Winner: (3,3) with P = 27."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Maximize P = 10x + 6y over corners (0,0), (0,8), (4,4), (6,0). What is the maximum value of P?",
              "answer": 64,
              "tolerance": 0,
              "explanation": "(0,0)->0, (0,8)->48, (4,4)->40+24=64, (6,0)->60. Maximum is 64 at (4,4)."
            }
          ],
          "misconceptions": [
            {
              "misconception": "The highest-profit item alone should get 100% of resources.",
              "correction": "Constraints often make a mix at an interior corner better than producing just one item."
            }
          ],
          "summary": [
            "In linear optimization, evaluate the feasible corners and pick the best score."
          ],
          "masteryChecklist": [
            "I can evaluate an objective at feasible corners and identify the optimal mix."
          ],
          "labConnections": [
            "Optimization Lab"
          ],
          "derivation": [
            "(0, 0): 0 DZD",
            "(0, 6): 1,200 DZD",
            "(4, 2): 1,200 + 400 = 1,600 DZD",
            "(5, 0): 1,500 DZD"
          ],
          "worked": {
            "question": "Maximize Profit P = 300x + 200y across feasible corners (0,0), (0,6), (4,2), (5,0).",
            "steps": [
              "(0, 0): 0 DZD",
              "(0, 6): 1,200 DZD",
              "(4, 2): 1,200 + 400 = 1,600 DZD",
              "(5, 0): 1,500 DZD"
            ],
            "answer": "(4, 2) with Profit = 1,600 DZD"
          },
          "exercise": {
            "type": "number",
            "prompt": "Maximize P = 10x + 6y over corners (0,0), (0,8), (4,4), (6,0). What is the maximum value of P?",
            "answer": 64,
            "explanation": "(0,0)->0, (0,8)->48, (4,4)->40+24=64, (6,0)->60. Maximum is 64 at (4,4).",
            "tolerance": 0
          },
          "pitfall": "Common mistake: The highest-profit item alone should get 100% of resources. Correction: Constraints often make a mix at an interior corner better than producing just one item."
        },
        {
          "id": "starter-optimization-05",
          "title": "What linear programming and solvers add",
          "objective": "Explain what a solver actually does—and what it CANNOT fix if you feed it a bad model.",
          "whyItMatters": "With 2 variables you can draw a triangle on paper. With 200 products and 50 constraints, you need a solver—but YOU remain responsible for formulating the model honestly.",
          "prerequisiteConcepts": [
            "starter-optimization-04: Trade-offs and corner points"
          ],
          "intuition": "A solver is a blazing-fast corner hunter. You hand it variables, objective, and constraints; it hands back the best feasible corner—plus extra diagnostics like whether a constraint is impossible to satisfy.",
          "analogy": "GPS navigation: it calculates the fastest route instantly, but if you typed the wrong address or forgot a closed road, it still sends you to the wrong place.",
          "analogyLimit": "Solvers only optimize the exact numbers you give them; they cannot detect hidden real-world ethics, missing constraints, or bad cost estimates.",
          "concept": "Linear programming (LP) generalizes the 2D corner method to any number of variables and constraints. Solvers report one of three main outcomes: Optimal (unique or tied best feasible answer), Infeasible (constraints contradict each other), or Unbounded (objective can grow forever without hitting a limit).",
          "vocabulary": [
            {
              "term": "Solver",
              "meaning": "An algorithm that automatically searches the feasible set for the best objective value."
            },
            {
              "term": "Infeasible",
              "meaning": "No solution exists that satisfies all constraints simultaneously."
            },
            {
              "term": "Unbounded",
              "meaning": "You forgot a constraint, so the objective can increase to infinity."
            }
          ],
          "sections": [
            {
              "heading": "Read the status before trusting the numbers",
              "explanation": "Always check that the solver returned 'Optimal'. If it returns 'Infeasible', two rules conflict (e.g., spend ≤ 10,000 DZD AND buy ≥ 15,000 DZD of parts)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A model says 'spend ≤ 50,000 DZD' and 'hire 2 engineers at 40,000 DZD each'. What will the solver report?",
              "reasoning": [
                "2 × 40,000 = 80,000 DZD > 50,000 DZD.",
                "No plan obeys both rules."
              ],
              "answer": "Infeasible",
              "interpretation": "The model caught an impossible budget/staffing requirement."
            }
          ],
          "guidedPractice": {
            "prompt": "A profit model returns 'Unbounded'. What mistake did the modeler probably make?",
            "hints": [
              "Can profit go to infinity in real life?"
            ],
            "solution": [
              "They forgot a capacity, budget, or demand limit constraint!"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What does an 'Infeasible' solver status mean?",
              "options": [
                "The answer is zero",
                "No plan exists that satisfies every constraint at the same time",
                "Profit can grow to infinity",
                "The computer ran out of memory"
              ],
              "answer": 1,
              "explanation": "Infeasible means the constraints contradict each other, leaving an empty feasible set."
            }
          ],
          "misconceptions": [
            {
              "misconception": "If a solver outputs 'Optimal', the plan must be wise in the real world.",
              "correction": "It is optimal only for the equations you entered—if you omitted an important risk or limit, the real plan can fail."
            }
          ],
          "summary": [
            "Solvers scale corner-hunting to huge problems.",
            "Always check solver status: Optimal, Infeasible, or Unbounded."
          ],
          "masteryChecklist": [
            "I know what Optimal, Infeasible, and Unbounded mean."
          ],
          "labConnections": [
            "Optimization Lab"
          ],
          "derivation": [
            "2 × 40,000 = 80,000 DZD > 50,000 DZD.",
            "No plan obeys both rules."
          ],
          "worked": {
            "question": "A model says 'spend ≤ 50,000 DZD' and 'hire 2 engineers at 40,000 DZD each'. What will the solver report?",
            "steps": [
              "2 × 40,000 = 80,000 DZD > 50,000 DZD.",
              "No plan obeys both rules."
            ],
            "answer": "Infeasible"
          },
          "exercise": {
            "type": "choice",
            "prompt": "What does an 'Infeasible' solver status mean?",
            "answer": 1,
            "explanation": "Infeasible means the constraints contradict each other, leaving an empty feasible set.",
            "options": [
              "The answer is zero",
              "No plan exists that satisfies every constraint at the same time",
              "Profit can grow to infinity",
              "The computer ran out of memory"
            ]
          },
          "pitfall": "Common mistake: If a solver outputs 'Optimal', the plan must be wise in the real world. Correction: It is optimal only for the equations you entered—if you omitted an important risk or limit, the real plan can fail."
        }
      ],
      "conceptMap": [
        "Objective -> Decision Variables & Parameters -> Constraints & Feasible Set -> Corner Points -> Linear Programming Solvers"
      ],
      "glossary": [
        {
          "term": "Feasible set",
          "meaning": "All options satisfying every constraint."
        },
        {
          "term": "Infeasible",
          "meaning": "Contradictory constraints with no valid solution."
        }
      ],
      "notationSheet": [
        {
          "symbol": "x, y ≥ 0",
          "meaning": "Non-negativity constraints (no negative production)"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "Maximize P = 4x + 3y subject to x + y ≤ 5, x ≥ 0, y ≥ 0. What is the maximum value of P?",
          "answer": 20,
          "tolerance": 0,
          "explanation": "Corners are (0,0)->0, (0,5)->15, (5,0)->20. Maximum is 20 at (5,0)."
        }
      ],
      "caseStudy": {
        "title": "Allocating 120 hours between two freelance services",
        "scenario": "Service A earns 2,000 DZD/hour (demand limit 70h). Service B earns 1,500 DZD/hour (demand limit 80h).",
        "analysis": "Fill the higher-paying option first (70h on A = 140,000 DZD), then put remaining 50h on B (75,000 DZD). Total = 215,000 DZD.",
        "takeaway": "Checking demand limits and margins together identifies the exact optimal corner."
      },
      "bridge": "Advance to `deep-optimization` for duality, shadow prices, integer constraints, and sensitivity analysis."
    },
    {
      "id": "starter-evidence",
      "path": "beginner",
      "level": "Level A — Foundations",
      "title": "Evidence and causal thinking: how do we know what works?",
      "intro": "Before trusting a statistic, study, or headline, learn the difference between description, correlation, confounding, counterfactuals and true causal evidence.",
      "prerequisites": "Complete `starter-thinking`.",
      "prerequisiteIds": [
        "starter-thinking"
      ],
      "requiredKnowledge": [
        "Facts vs assumptions"
      ],
      "whyThisComesNext": "Many policies and business investments waste huge sums because someone mistook a coincidence or biased comparison for a proven cause-and-effect link.",
      "outcomes": [
        "Separate descriptive claims from causal explanations",
        "Spot correlations and avoid jumping straight to causation",
        "Identify confounders (hidden third factors)",
        "Think using counterfactuals ('what would have happened otherwise?')",
        "Explain why comparison groups and randomization strengthen evidence"
      ],
      "nextCourseIds": [
        "deep-causal",
        "deep-behavior",
        "deep-forecast"
      ],
      "units": [
        {
          "id": "starter-evidence-01",
          "title": "Description is not the same as explanation",
          "objective": "Classify statements as descriptive (what happened) versus causal (what made it happen).",
          "whyItMatters": "Data easily shows *what* changed. Showing *why* it changed requires much stronger evidence.",
          "prerequisiteConcepts": [
            "starter-thinking-04: Facts vs assumptions"
          ],
          "intuition": "'Sales rose 15% after we redesigned the sign' is a description of timing. 'The new sign *caused* sales to rise 15%' is a causal claim—maybe a holiday happened the same week!",
          "analogy": "Hearing a rooster crow before sunrise (description) vs. claiming the rooster caused the sun to rise (causal claim).",
          "analogyLimit": "In business, timing *can* be a useful clue—just never sufficient proof by itself.",
          "concept": "A descriptive claim summarizes observed patterns or timelines. A causal claim asserts that changing X actually changes Y (if we intervened on X, Y would move).",
          "vocabulary": [
            {
              "term": "Descriptive claim",
              "meaning": "States what happened, how much, or when."
            },
            {
              "term": "Causal claim",
              "meaning": "States that doing X actively produces a change in Y."
            }
          ],
          "sections": [
            {
              "heading": "The 'after' trap",
              "explanation": "One event happening right after another does not prove the first caused the second."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Classify: (a) 'Delivery delays fell from 20% to 12% in March'; (b) 'Our new tracking app cut delays by 8 percentage points.'",
              "reasoning": [
                "(a) reports measured numbers -> Descriptive.",
                "(b) claims the app caused the drop -> Causal."
              ],
              "answer": "(a) Descriptive, (b) Causal.",
              "interpretation": "To believe (b), you must rule out lighter traffic or extra drivers hired in March."
            }
          ],
          "guidedPractice": {
            "prompt": "Rewrite 'Our new ad campaign boosted profit by 20%' as a careful descriptive claim.",
            "hints": [
              "Report timing without claiming proof."
            ],
            "solution": [
              "'Profit was 20% higher in the month after we launched the ad campaign.'"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which statement is a CAUSAL claim?",
              "options": [
                "Average temperature in July was 34°C.",
                "Sales increased 10% between Monday and Friday.",
                "Lower prices caused our customer count to jump by 18%.",
                "Fourteen people attended the workshop."
              ],
              "answer": 2,
              "explanation": "It explicitly asserts that changing prices produced the jump in customer count."
            }
          ],
          "misconceptions": [
            {
              "misconception": "'It happened right after we changed X, so X worked.'",
              "correction": "Time order is necessary for causation, but never sufficient—other things change over time too."
            }
          ],
          "summary": [
            "Description reports patterns; causation claims intervention changes outcomes."
          ],
          "masteryChecklist": [
            "I can separate 'what happened' from 'what caused it'."
          ],
          "labConnections": [
            "Causal Lab"
          ],
          "derivation": [
            "(a) reports measured numbers -> Descriptive.",
            "(b) claims the app caused the drop -> Causal."
          ],
          "worked": {
            "question": "Classify: (a) 'Delivery delays fell from 20% to 12% in March'; (b) 'Our new tracking app cut delays by 8 percentage points.'",
            "steps": [
              "(a) reports measured numbers -> Descriptive.",
              "(b) claims the app caused the drop -> Causal."
            ],
            "answer": "(a) Descriptive, (b) Causal."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which statement is a CAUSAL claim?",
            "answer": 2,
            "explanation": "It explicitly asserts that changing prices produced the jump in customer count.",
            "options": [
              "Average temperature in July was 34°C.",
              "Sales increased 10% between Monday and Friday.",
              "Lower prices caused our customer count to jump by 18%.",
              "Fourteen people attended the workshop."
            ]
          },
          "pitfall": "Common mistake: 'It happened right after we changed X, so X worked.' Correction: Time order is necessary for causation, but never sufficient—other things change over time too."
        },
        {
          "id": "starter-evidence-02",
          "title": "Correlation: two things move together",
          "objective": "Recognize positive, negative, and zero association between two variables.",
          "whyItMatters": "Correlation is often the first sign of a real mechanism—or a misleading illusion.",
          "prerequisiteConcepts": [
            "starter-evidence-01: Description vs explanation"
          ],
          "intuition": "If taller people tend to weigh more, height and weight move up together (positive correlation). If older cars tend to sell for less, age and price move in opposite directions (negative correlation).",
          "analogy": "Two dancers moving in sync: knowing they move together does not tell you who is leading.",
          "analogyLimit": "Correlation alone ignores direction of cause and outside influences.",
          "concept": "Positive correlation: higher X goes with higher Y. Negative correlation: higher X goes with lower Y. Zero correlation: no straight-line pattern connecting X and Y.",
          "vocabulary": [
            {
              "term": "Positive association",
              "meaning": "Both quantities tend to rise or fall together."
            },
            {
              "term": "Negative association",
              "meaning": "As one rises, the other tends to fall."
            }
          ],
          "sections": [
            {
              "heading": "Check the scatter",
              "explanation": "Always ask whether a trend is consistent across most cases or driven by one extreme outlier."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "As wait time at a clinic increases, patient satisfaction falls. What kind of correlation is this?",
              "reasoning": [
                "Wait time goes UP while satisfaction goes DOWN -> opposite directions."
              ],
              "answer": "Negative correlation",
              "interpretation": "Longer waits are associated with lower satisfaction."
            }
          ],
          "guidedPractice": {
            "prompt": "Is 'hours practiced' vs 'typing errors made' likely positive or negative correlation?",
            "hints": [
              "Does more practice give more errors or fewer?"
            ],
            "solution": [
              "Negative: more practice tends to go with fewer errors."            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "If higher study hours tend to go with higher exam scores, that is:",
              "options": [
                "Positive correlation",
                "Negative correlation",
                "Zero correlation",
                "Confounding"
              ],
              "answer": 0,
              "explanation": "Both move upward together."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Negative correlation means 'no relationship.'",
              "correction": "Negative correlation can be very strong—it just means the two move in opposite directions!"
            }
          ],
          "summary": [
            "Positive = same direction; Negative = opposite direction; Zero = no linear trend."
          ],
          "masteryChecklist": [
            "I can classify positive, negative, and zero association."
          ],
          "labConnections": [
            "Causal Lab"
          ],
          "derivation": [
            "Wait time goes UP while satisfaction goes DOWN -> opposite directions."
          ],
          "worked": {
            "question": "As wait time at a clinic increases, patient satisfaction falls. What kind of correlation is this?",
            "steps": [
              "Wait time goes UP while satisfaction goes DOWN -> opposite directions."
            ],
            "answer": "Negative correlation"
          },
          "exercise": {
            "type": "choice",
            "prompt": "If higher study hours tend to go with higher exam scores, that is:",
            "answer": 0,
            "explanation": "Both move upward together.",
            "options": [
              "Positive correlation",
              "Negative correlation",
              "Zero correlation",
              "Confounding"
            ]
          },
          "pitfall": "Common mistake: Negative correlation means 'no relationship.' Correction: Negative correlation can be very strong—it just means the two move in opposite directions!"
        },
        {
          "id": "starter-evidence-03",
          "title": "Confounding: the hidden third factor",
          "objective": "Spot a plausible confounder that creates a fake link between an action and an outcome.",
          "whyItMatters": "Confounding is the #1 reason observational comparisons fool smart people.",
          "prerequisiteConcepts": [
            "starter-evidence-02: Correlation"
          ],
          "intuition": "Suppose people who buy expensive running shoes finish marathons faster. Did the shoes make them faster, or do *dedicated runners* (hidden factor!) both train harder AND buy better shoes?",
          "analogy": "Two puppets moving together because one hidden puppeteer pulls both strings.",
          "analogyLimit": "A confounder can also hide a real effect, not just invent a fake one.",
          "concept": "A confounder is a third factor that influences BOTH the supposed cause (treatment) and the outcome, distorting the apparent link between them.",
          "vocabulary": [
            {
              "term": "Confounder",
              "meaning": "A hidden variable affecting both who gets the treatment and what outcome occurs."
            }
          ],
          "sections": [
            {
              "heading": "Always ask: who chooses the treatment?",
              "explanation": "Whenever people *self-select* into a program, medicine, or habit, ask how they were already different beforehand."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Patients taking a new pill recover faster than those who skip it—but younger patients were far more likely to take it. What is the confounder?",
              "reasoning": [
                "Age affects BOTH who takes the pill AND how quickly someone recovers."
              ],
              "answer": "Age",
              "interpretation": "Without comparing patients of the same age, you cannot tell if the pill helped or youth helped."
            }
          ],
          "guidedPractice": {
            "prompt": "Companies using a fancy software report higher profits. Name one likely confounder.",
            "hints": [
              "Who can afford expensive software?"
            ],
            "solution": [
              "Company size or prior profitability: richer firms can afford fancy software AND already earn higher profits."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What defines a confounder in a study linking X to Y?",
              "options": [
                "A typo in the spreadsheet",
                "A third factor that influences BOTH X and Y",
                "A variable measured after Y already finished",
                "Any random number"
              ],
              "answer": 1,
              "explanation": "A confounder sits behind both X and Y, creating a misleading association between them."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Collecting a million rows of data removes confounding.",
              "correction": "Bigger data just measures a biased comparison with more precision—it does NOT remove the confounder!"
            }
          ],
          "summary": [
            "Confounder = hidden third factor driving both X and Y.",
            "More data does not cure confounding."
          ],
          "masteryChecklist": [
            "I can brainstorm likely confounders whenever I hear a self-selected comparison."
          ],
          "labConnections": [
            "Causal Lab"
          ],
          "derivation": [
            "Age affects BOTH who takes the pill AND how quickly someone recovers."
          ],
          "worked": {
            "question": "Patients taking a new pill recover faster than those who skip it—but younger patients were far more likely to take it. What is the confounder?",
            "steps": [
              "Age affects BOTH who takes the pill AND how quickly someone recovers."
            ],
            "answer": "Age"
          },
          "exercise": {
            "type": "choice",
            "prompt": "What defines a confounder in a study linking X to Y?",
            "answer": 1,
            "explanation": "A confounder sits behind both X and Y, creating a misleading association between them.",
            "options": [
              "A typo in the spreadsheet",
              "A third factor that influences BOTH X and Y",
              "A variable measured after Y already finished",
              "Any random number"
            ]
          },
          "pitfall": "Common mistake: Collecting a million rows of data removes confounding. Correction: Bigger data just measures a biased comparison with more precision—it does NOT remove the confounder!"
        },
        {
          "id": "starter-evidence-04",
          "title": "Counterfactuals: what would have happened otherwise?",
          "objective": "Frame any causal question by comparing what actually happened against the unobserved 'otherwise' scenario.",
          "whyItMatters": "To know if a tutoring program helped a student score 16/20, you must compare 16 against what *that same student* would have scored WITHOUT tutoring.",
          "prerequisiteConcepts": [
            "starter-evidence-03: Confounding"
          ],
          "intuition": "The true effect of an action is the gap between two worlds: the world WITH the action and the identical world WITHOUT it.",
          "analogy": "Rewinding time to replay the exact same day without taking the medicine.",
          "analogyLimit": "In reality, you can never observe both worlds for the exact same person at the exact same moment—that is the fundamental problem of causal inference.",
          "concept": "A counterfactual is the outcome that *would have occurred* if the decision or treatment had been different. Because we never see both outcomes for the same unit at once, causal methods construct credible comparison groups to estimate the missing counterfactual.",
          "vocabulary": [
            {
              "term": "Counterfactual",
              "meaning": "The 'what would have happened otherwise' outcome we cannot directly observe."
            },
            {
              "term": "Treatment effect",
              "meaning": "Outcome with the action MINUS outcome without the action."
            }
          ],
          "sections": [
            {
              "heading": "Why 'before vs. after' can miss the counterfactual",
              "explanation": "If a shop launches a discount right before Eid and sales jump, comparing 'after' to 'before' wrongly assumes sales would have stayed flat during Eid without the discount."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A café spent 10,000 DZD on an ad and got 50,000 DZD in sales. Would they have gotten 48,000 DZD anyway?",
              "reasoning": [
                "True extra sales from the ad = 50,000 − 48,000 = 2,000 DZD.",
                "Compared to the 10,000 DZD ad cost, the ad actually LOST 8,000 DZD!"
              ],
              "answer": "Counterfactual comparison reveals the ad caused only +2,000 DZD extra.",
              "interpretation": "Without asking 'what would have happened anyway?', 50,000 DZD looks impressive."
            }
          ],
          "guidedPractice": {
            "prompt": "If a medicine cures 80% of patients, what single question must you ask before praising it?",
            "hints": [
              "Think of the counterfactual."
            ],
            "solution": [
              "What percentage would have recovered on their own WITHOUT the medicine?"
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Sales with a promotion were 90,000 DZD. Without the promotion, sales would have been 72,000 DZD. What is the causal effect of the promotion in DZD?",
              "answer": 18000,
              "tolerance": 0,
              "unit": "DZD",
              "explanation": "Effect = actual (90,000) − counterfactual (72,000) = 18,000 DZD."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Before-and-after comparison always gives the true counterfactual.",
              "correction": "Seasons, trends, and competitors change between before and after."
            }
          ],
          "summary": [
            "Causal effect = outcome with X − counterfactual outcome without X."
          ],
          "masteryChecklist": [
            "I automatically ask 'compared to what would have happened otherwise?'."
          ],
          "labConnections": [
            "Causal Lab"
          ],
          "derivation": [
            "True extra sales from the ad = 50,000 − 48,000 = 2,000 DZD.",
            "Compared to the 10,000 DZD ad cost, the ad actually LOST 8,000 DZD!"
          ],
          "worked": {
            "question": "A café spent 10,000 DZD on an ad and got 50,000 DZD in sales. Would they have gotten 48,000 DZD anyway?",
            "steps": [
              "True extra sales from the ad = 50,000 − 48,000 = 2,000 DZD.",
              "Compared to the 10,000 DZD ad cost, the ad actually LOST 8,000 DZD!"
            ],
            "answer": "Counterfactual comparison reveals the ad caused only +2,000 DZD extra."
          },
          "exercise": {
            "type": "number",
            "prompt": "Sales with a promotion were 90,000 DZD. Without the promotion, sales would have been 72,000 DZD. What is the causal effect of the promotion in DZD?",
            "answer": 18000,
            "explanation": "Effect = actual (90,000) − counterfactual (72,000) = 18,000 DZD.",
            "tolerance": 0,
            "unit": "DZD"
          },
          "pitfall": "Common mistake: Before-and-after comparison always gives the true counterfactual. Correction: Seasons, trends, and competitors change between before and after."
        },
        {
          "id": "starter-evidence-05",
          "title": "Experiments and comparison groups",
          "objective": "Explain why randomizing people into treatment and control groups breaks confounding.",
          "whyItMatters": "A coin flip does not care whether someone is richer, younger, or more motivated—so randomization makes the two groups fair mirrors of each other.",
          "prerequisiteConcepts": [
            "starter-evidence-03: Confounding",
            "starter-evidence-04: Counterfactuals"
          ],
          "intuition": "To test a new checkout button on a website, flip a virtual coin for every visitor: heads gets the new button (treatment), tails gets the old button (control). On average, both groups have the same mix of rich/poor, rushed/relaxed visitors.",
          "analogy": "Shuffling a deck of cards thoroughly before dealing two hands.",
          "analogyLimit": "Randomization cannot be used for everything (you cannot randomly assign people to smoke), and tiny samples can still get unbalanced by luck.",
          "concept": "In a randomized controlled trial (RCT / A-B test), units are assigned randomly to a treatment group (receives the change) or a control group (comparison baseline). Random assignment balances both measured and unmeasured confounders on average.",
          "vocabulary": [
            {
              "term": "Treatment group",
              "meaning": "The group that receives the new intervention or change."
            },
            {
              "term": "Control group",
              "meaning": "The comparison group that stays on the baseline to represent the counterfactual."
            },
            {
              "term": "Randomization",
              "meaning": "Assigning units purely by chance so hidden factors balance across groups."
            }
          ],
          "sections": [
            {
              "heading": "When you cannot run an experiment",
              "explanation": "When randomization is impossible or unethical, researchers turn to quasi-experiments (difference-in-differences, regression discontinuity) taught in `deep-causal`."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A shop tests a discount on 200 random shoppers: 30% buy. On 200 random control shoppers: 22% buy. What is the estimated effect?",
              "reasoning": [
                "Compare treatment vs control: 30% − 22% = +8 percentage points."
              ],
              "answer": "+8 percentage points",
              "interpretation": "Because shoppers were split randomly, the gap estimates the discount's causal lift (plus small sampling noise)."
            }
          ],
          "guidedPractice": {
            "prompt": "Why is letting customers *volunteer* for the treatment group worse than flipping a coin?",
            "hints": [
              "Think about motivation or budget."
            ],
            "solution": [
              "Volunteers may already be more eager to buy, introducing a confounder!"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Why does randomization help estimate causal effects?",
              "options": [
                "It eliminates all randomness from outcomes",
                "It ensures treatment and control groups are comparable on average—even on hidden factors",
                "It guarantees the treatment always works",
                "It lets you skip having a control group"
              ],
              "answer": 1,
              "explanation": "Chance assignment breaks the link between confounders and who receives the treatment."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A tiny A/B test with 5 people per group proves the result.",
              "correction": "Small samples fluctuate wildly by chance; you need sufficient sample size to distinguish real effects from luck."
            }
          ],
          "summary": [
            "Random assignment creates fair mirror groups so the control estimates the counterfactual."
          ],
          "masteryChecklist": [
            "I can explain the difference between a volunteer group and a randomized control group."
          ],
          "labConnections": [
            "Causal Lab"
          ],
          "derivation": [
            "Compare treatment vs control: 30% − 22% = +8 percentage points."
          ],
          "worked": {
            "question": "A shop tests a discount on 200 random shoppers: 30% buy. On 200 random control shoppers: 22% buy. What is the estimated effect?",
            "steps": [
              "Compare treatment vs control: 30% − 22% = +8 percentage points."
            ],
            "answer": "+8 percentage points"
          },
          "exercise": {
            "type": "choice",
            "prompt": "Why does randomization help estimate causal effects?",
            "answer": 1,
            "explanation": "Chance assignment breaks the link between confounders and who receives the treatment.",
            "options": [
              "It eliminates all randomness from outcomes",
              "It ensures treatment and control groups are comparable on average—even on hidden factors",
              "It guarantees the treatment always works",
              "It lets you skip having a control group"
            ]
          },
          "pitfall": "Common mistake: A tiny A/B test with 5 people per group proves the result. Correction: Small samples fluctuate wildly by chance; you need sufficient sample size to distinguish real effects from luck."
        }
      ],
      "conceptMap": [
        "Description ≠ Causation -> Correlation -> Confounding -> Counterfactual -> Randomized Comparison Group"
      ],
      "glossary": [
        {
          "term": "Confounder",
          "meaning": "Third variable influencing both treatment and outcome."
        },
        {
          "term": "Counterfactual",
          "meaning": "Outcome that would have occurred without the treatment."
        }
      ],
      "notationSheet": [
        {
          "symbol": "A/B",
          "meaning": "Comparison between treatment (B) and control (A)"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "choice",
          "prompt": "A city installs speed cameras after a year with unusually high crashes. Next year crashes drop. What must you check before crediting only the cameras?",
          "options": [
            "Nothing—timing proves causation",
            "Counterfactual trend (would crashes have dipped back toward normal anyway?)",
            "The color of the cameras"
          ],
          "answer": 1,
          "explanation": "Extreme years naturally tend to revert toward normal; you need a fair comparison group."
        }
      ],
      "caseStudy": {
        "title": "Evaluating a free workshop for local sellers",
        "scenario": "Sellers who attended earned 40% more than non-attendees next quarter.",
        "analysis": "Attending was voluntary -> ambitious sellers were more likely to sign up (confounding). A fair test compares randomly invited vs. waitlist sellers.",
        "takeaway": "Always inspect who chose to participate before believing a headline gap."
      },
      "bridge": "Advance to `deep-causal` for causal diagrams (DAGs), difference-in-differences, instrumental variables, and regression discontinuity."
    },
    {
      "id": "starter-time",
      "path": "beginner",
      "level": "Level A — Foundations",
      "title": "Thinking over time: sequences, repeated choices and feedback",
      "intro": "Understand why order matters, why future rewards shrink compared to today, how repeated interaction changes trust, and how stocks, flows and feedback loops shape evolving systems.",
      "prerequisites": "Complete `starter-thinking` and `starter-math`.",
      "prerequisiteIds": [
        "starter-thinking",
        "starter-math"
      ],
      "requiredKnowledge": [
        "Simple decision tables",
        "Basic multiplication and percentages"
      ],
      "whyThisComesNext": "Real decisions rarely happen once and stop. Today's move affects tomorrow's options, reputations, savings, and system pressures.",
      "outcomes": [
        "Recognize when decision order changes the outcome",
        "Apply a simple discount factor to compare today's value against future value",
        "Explain how repeated interaction can sustain cooperation",
        "Tell stocks (levels) apart from flows (rates) and spot feedback loops",
        "Use scenarios to test whether a plan holds up across possible futures"
      ],
      "nextCourseIds": [
        "deep-sequential",
        "deep-systems",
        "deep-robust",
        "deep-strategy"
      ],
      "units": [
        {
          "id": "starter-time-01",
          "title": "When the order of decisions matters",
          "objective": "Sketch a simple turn-by-turn sequence (decision tree) and look ahead before picking the first move.",
          "whyItMatters": "In sequential situations, you don't just pick today—you pick while anticipating how the world or another person will react tomorrow.",
          "prerequisiteConcepts": [
            "starter-strategy-01: Strategic interdependence"
          ],
          "intuition": "Before signing a long lease, think two steps ahead: 'If demand is low next month, can I exit cleanly?' Look forward, then reason back.",
          "analogy": "Checking two moves ahead in chess before moving a pawn.",
          "analogyLimit": "Real trees grow quickly; focus only on the branches that materially change your first choice.",
          "concept": "When decisions occur in sequence, later moves depend on earlier ones. Solving them uses look-ahead reasoning: start at the final step to see what happens there, then trace back to decide the best first move.",
          "vocabulary": [
            {
              "term": "Sequential decision",
              "meaning": "Choices happen one after another, so later choices can see earlier ones."
            },
            {
              "term": "Look-ahead reasoning",
              "meaning": "Working out what will happen at the end before choosing your opening move."
            }
          ],
          "sections": [
            {
              "heading": "Simultaneous vs. Sequential",
              "explanation": "Rock-paper-scissors is simultaneous (hidden choices). Chess and contract negotiations are sequential (you see the previous move before responding)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "You can sign a cheap non-refundable contract (lose 20,000 DZD if project cancels) or pay 3,000 DZD more for a flexible exit. Next week you learn if the client approves. Why does order matter?",
              "reasoning": [
                "You learn the client's answer *after* choosing the contract type.",
                "Flexibility protects you against the bad branch."
              ],
              "answer": "If cancellation risk is significant, paying 3,000 DZD for flexibility beats losing 20,000 DZD.",
              "interpretation": "Options that preserve future choices have real value."
            }
          ],
          "guidedPractice": {
            "prompt": "A student thinks about pulling an all-nighter before exam 1 when exam 2 is the next afternoon. What happens two steps ahead?",
            "hints": [
              "How does exhaustion affect exam 2?"
            ],
            "solution": [
              "Gaining 1 point on exam 1 may cost 5 points on exam 2 due to fatigue—look ahead before deciding!"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "When reasoning through a sequence of moves, where should you usually evaluate first?",
              "options": [
                "The first move blindly",
                "The final decisions, then work backward",
                "Pick randomly",
                "Ignore later moves"
              ],
              "answer": 1,
              "explanation": "Evaluating the end stages first tells you what consequences each early move actually leads to (backward induction)."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A great first move guarantees a great finish.",
              "correction": "An early move that traps you in a bad future branch can backfire badly."
            }
          ],
          "summary": [
            "In sequences, look ahead to the end and trace backward to today."
          ],
          "masteryChecklist": [
            "I can trace a simple two-step sequence before choosing step 1."
          ],
          "labConnections": [
            "Sequential Lab",
            "Strategy Workbench"
          ],
          "derivation": [
            "You learn the client's answer *after* choosing the contract type.",
            "Flexibility protects you against the bad branch."
          ],
          "worked": {
            "question": "You can sign a cheap non-refundable contract (lose 20,000 DZD if project cancels) or pay 3,000 DZD more for a flexible exit. Next week you learn if the client approves. Why does order matter?",
            "steps": [
              "You learn the client's answer *after* choosing the contract type.",
              "Flexibility protects you against the bad branch."
            ],
            "answer": "If cancellation risk is significant, paying 3,000 DZD for flexibility beats losing 20,000 DZD."
          },
          "exercise": {
            "type": "choice",
            "prompt": "When reasoning through a sequence of moves, where should you usually evaluate first?",
            "answer": 1,
            "explanation": "Evaluating the end stages first tells you what consequences each early move actually leads to (backward induction).",
            "options": [
              "The first move blindly",
              "The final decisions, then work backward",
              "Pick randomly",
              "Ignore later moves"
            ]
          },
          "pitfall": "Common mistake: A great first move guarantees a great finish. Correction: An early move that traps you in a bad future branch can backfire badly."
        },
        {
          "id": "starter-time-02",
          "title": "Why a future reward can be worth less today",
          "objective": "Compute the present value of a future amount using a discount factor δ (delta).",
          "whyItMatters": "Money today can be used, invested, or safely kept—and future promises carry waiting time and uncertainty.",
          "prerequisiteConcepts": [
            "starter-math-01: Decimals and percentages"
          ],
          "intuition": "Would you rather receive 10,000 DZD today or 10,000 DZD one year from now? Almost everyone prefers today. A discount factor δ (say 0.90) means '1 DZD next year feels like 0.90 DZD today.'",
          "analogy": "Seeing a distant mountain: it looks smaller than a nearby hill of the exact same height.",
          "analogyLimit": "Higher patience means δ closer to 1; extreme impatience (or high risk) means δ closer to 0.",
          "concept": "Present Value converts a future payoff into today's equivalent using a discount factor δ between 0 and 1. One step in the future multiplies by δ; two steps multiply by δ².",
          "vocabulary": [
            {
              "term": "Discount factor (δ)",
              "meaning": "A number between 0 and 1 showing how much next period's reward is worth today."
            },
            {
              "term": "Present value (PV)",
              "meaning": "Today's equivalent value of a future payment."
            }
          ],
          "sections": [
            {
              "heading": "Compare apples to apples",
              "explanation": "Never add today's cost directly to next year's revenue without discounting first."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If δ = 0.80, what is 5,000 DZD arriving 2 years from now worth today?",
              "reasoning": [
                "δ² = 0.80 × 0.80 = 0.64.",
                "PV = 5,000 × 0.64 = 3,200 DZD."
              ],
              "answer": "3,200 DZD",
              "interpretation": "Two years of waiting at δ = 0.80 cuts value to 64%."
            }
          ],
          "guidedPractice": {
            "prompt": "With δ = 0.90, compare 8,500 DZD today vs. 10,000 DZD next year.",
            "hints": [
              "Convert next year's 10,000 DZD into today's DZD."
            ],
            "solution": [
              "PV of 10,000 = 9,000 DZD > 8,500 DZD -> waiting wins!"
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "With discount factor δ = 0.90, what is the present value of 20,000 DZD arriving 1 period from now?",
              "answer": 18000,
              "tolerance": 0,
              "unit": "DZD",
              "explanation": "20,000 × 0.90 = 18,000 DZD."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A bigger δ means you value the future LESS.",
              "correction": "Closer to 1 means MORE patient (future matters almost as much as today)."
            }
          ],
          "summary": [
            "PV = Future × δᵗ.",
            "Higher δ = greater patience."
          ],
          "masteryChecklist": [
            "I can discount a future DZD amount back to today using δ."
          ],
          "labConnections": [
            "Sequential Lab"
          ],
          "derivation": [
            "Each period of waiting shrinks value by a factor δ, so t periods multiply by δ repeatedly (δᵗ)."
          ],
          "worked": {
            "question": "If δ = 0.80, what is 5,000 DZD arriving 2 years from now worth today?",
            "steps": [
              "δ² = 0.80 × 0.80 = 0.64.",
              "PV = 5,000 × 0.64 = 3,200 DZD."
            ],
            "answer": "3,200 DZD"
          },
          "exercise": {
            "type": "number",
            "prompt": "With discount factor δ = 0.90, what is the present value of 20,000 DZD arriving 1 period from now?",
            "answer": 18000,
            "explanation": "20,000 × 0.90 = 18,000 DZD.",
            "tolerance": 0,
            "unit": "DZD"
          },
          "pitfall": "Common mistake: A bigger δ means you value the future LESS. Correction: Closer to 1 means MORE patient (future matters almost as much as today).",
          "equations": [
            {
              "expression": "PV = Future × δᵗ",
              "questionAnswered": "What is a reward arriving t periods from now worth today?",
              "symbolDefinitions": [
                {
                  "symbol": "Future",
                  "meaning": "Amount received later",
                  "unit": "DZD"
                },
                {
                  "symbol": "δ",
                  "meaning": "Discount factor per period (0 < δ < 1)",
                  "unit": "unitless"
                },
                {
                  "symbol": "t",
                  "meaning": "Number of periods you wait",
                  "unit": "periods"
                }
              ],
              "derivation": [
                "Each period of waiting shrinks value by a factor δ, so t periods multiply by δ repeatedly (δᵗ)."
              ],
              "workedSubstitution": [
                "10,000 DZD in 1 year at δ = 0.90 -> PV = 10,000 × 0.90 = 9,000 DZD."
              ],
              "interpretation": "Waiting 1 year makes 10,000 DZD worth the same as 9,000 DZD right now.",
              "assumptions": [
                "Constant discount factor per period."
              ],
              "limitations": [
                "Real people sometimes discount the very near future much more steeply than distant dates (present bias)."
              ]
            }
          ],
          "equation": "PV = Future × δᵗ"
        },
        {
          "id": "starter-time-03",
          "title": "Repeated interaction, reputation and future responses",
          "objective": "Explain why meeting the same person again turns temptation into a reason to cooperate.",
          "whyItMatters": "In a one-shot deal, cheating can pay off. In a long-term relationship, losing future business costs far more than one quick gain.",
          "prerequisiteConcepts": [
            "starter-strategy-06: Nash equilibrium",
            "starter-time-02: Discount factor"
          ],
          "intuition": "A restaurant at a tourist airport you visit once has weak reputation pressure. Your neighborhood café wants you back 100 times—so honesty pays off.",
          "analogy": "Credit history: borrowing once and vanishing differs completely from building trust for years.",
          "analogyLimit": "If everyone knows the exact final day of the relationship, cooperation can unravel from the end.",
          "concept": "Repeated games link today's choice to future rewards and punishments. When players are patient enough (high δ) and expect future interactions to continue, cooperation can become a stable equilibrium.",
          "vocabulary": [
            {
              "term": "Repeated game",
              "meaning": "The same interaction played multiple rounds with the same players."
            },
            {
              "term": "Shadow of the future",
              "meaning": "How strongly future consequences discipline your behavior today."
            }
          ],
          "sections": [
            {
              "heading": "Reputation as an asset",
              "explanation": "Short-term cheating destroys future trust—a loss that can easily exceed the quick gain."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A supplier can deliver full quality (earn 5,000 DZD/month forever) or cheat once (earn 9,000 DZD now, then 0 forever). Why might they stay honest?",
              "reasoning": [
                "Cheating gains 4,000 DZD extra once, but loses 5,000 DZD/month every future month!"
              ],
              "answer": "If the supplier expects even 1 or 2 future months, honesty beats cheating.",
              "interpretation": "Ongoing relationships naturally align incentives toward trust."
            }
          ],
          "guidedPractice": {
            "prompt": "If a shop announces 'Closing forever tomorrow!', what happens to the shadow of the future?",
            "hints": [
              "Will customers ever come back?"
            ],
            "solution": [
              "It drops to zero—reputation no longer disciplines behavior."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which condition MOST helps sustain honesty in a repeated relationship?",
              "options": [
                "Players never expect to meet again",
                "Players value future rounds strongly (high δ) and can notice cheating",
                "Cheating earns infinite reward immediately",
                "Everyone forgets past rounds"
              ],
              "answer": 1,
              "explanation": "Future value and observability make the long-term loss of cheating larger than the short-term gain."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Cooperation happens only because people are selfless.",
              "correction": "Even self-interested players cooperate repeatedly when future value outweighs one-shot temptation."
            }
          ],
          "summary": [
            "Future rounds let trust and reputation outweigh short-term cheating."
          ],
          "masteryChecklist": [
            "I can explain why high δ sustains cooperation in repeated games."
          ],
          "labConnections": [
            "Sequential Lab"
          ],
          "derivation": [
            "Cheating gains 4,000 DZD extra once, but loses 5,000 DZD/month every future month!"
          ],
          "worked": {
            "question": "A supplier can deliver full quality (earn 5,000 DZD/month forever) or cheat once (earn 9,000 DZD now, then 0 forever). Why might they stay honest?",
            "steps": [
              "Cheating gains 4,000 DZD extra once, but loses 5,000 DZD/month every future month!"
            ],
            "answer": "If the supplier expects even 1 or 2 future months, honesty beats cheating."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which condition MOST helps sustain honesty in a repeated relationship?",
            "answer": 1,
            "explanation": "Future value and observability make the long-term loss of cheating larger than the short-term gain.",
            "options": [
              "Players never expect to meet again",
              "Players value future rounds strongly (high δ) and can notice cheating",
              "Cheating earns infinite reward immediately",
              "Everyone forgets past rounds"
            ]
          },
          "pitfall": "Common mistake: Cooperation happens only because people are selfless. Correction: Even self-interested players cooperate repeatedly when future value outweighs one-shot temptation."
        },
        {
          "id": "starter-time-04",
          "title": "Stocks, flows and feedback loops",
          "objective": "Distinguish a stock (amount sitting there now) from a flow (rate changing it) and identify reinforcing vs. balancing feedback loops.",
          "whyItMatters": "Confusing a stock with a flow causes huge policy mistakes—like thinking lowering the inflow rate instantly empties a full bathtub.",
          "prerequisiteConcepts": [
            "starter-math-07: Rates of change"
          ],
          "intuition": "Think of a bathtub. The *water level* right now is a **stock**. The *faucet pouring in* and *drain letting out* are **flows**. Even if you turn the faucet down, the tub keeps filling as long as inflow > outflow!",
          "analogy": "Bank account balance (stock) vs. monthly salary and rent (flows).",
          "analogyLimit": "Real systems also contain delays—like shower water taking 10 seconds to change temperature after you turn the knob.",
          "concept": "A stock accumulates over time. Flows add to (inflow) or subtract from (outflow) a stock per unit of time. A reinforcing (+) feedback loop amplifies change; a balancing (−) feedback loop pulls the system back toward a target.",
          "vocabulary": [
            {
              "term": "Stock",
              "meaning": "An accumulated level measured at a point in time (e.g. cash balance, inventory)."
            },
            {
              "term": "Flow",
              "meaning": "A rate measured per unit of time that changes a stock (e.g. DZD/month)."
            },
            {
              "term": "Feedback loop",
              "meaning": "When a stock's change loops around to affect its own inflow or outflow."
            }
          ],
          "sections": [
            {
              "heading": "Reinforcing vs. Balancing",
              "explanation": "Reinforcing (+): compound interest (more money -> more interest -> more money). Balancing (−): thermostat (room gets hot -> AC turns on -> room cools)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A warehouse starts with 100 boxes. 30 arrive daily, 40 ship daily. What is in the warehouse after 3 days?",
              "reasoning": [
                "Net flow = 30 − 40 = −10 boxes/day.",
                "After 3 days: 100 + (−10 × 3) = 70 boxes."
              ],
              "answer": "70 boxes",
              "interpretation": "Even with boxes arriving every day, inventory shrinks because outflow beats inflow."
            }
          ],
          "guidedPractice": {
            "prompt": "Classify 'savings balance in DZD' and 'monthly deposit in DZD/month' as stock or flow.",
            "hints": [
              "Which one needs 'per month' to make sense?"
            ],
            "solution": [
              "Savings balance = Stock. Monthly deposit = Flow."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "A tank holds 200 liters. Inflow is 50 L/min and outflow is 30 L/min. How many liters are in the tank after 4 minutes?",
              "answer": 280,
              "tolerance": 0,
              "unit": "L",
              "explanation": "Net flow = 50 − 30 = +20 L/min. 200 + 20 × 4 = 280 L."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Slowing the inflow immediately makes the stock shrink.",
              "correction": "The stock keeps rising until inflow drops BELOW outflow."
            }
          ],
          "summary": [
            "Stock = level now; Flow = rate per time.",
            "Reinforcing amplifies; Balancing stabilizes."
          ],
          "masteryChecklist": [
            "I can classify stocks vs flows and compute New Stock after Δt."
          ],
          "labConnections": [
            "Systems Lab"
          ],
          "derivation": [
            "Net rate = Inflow − Outflow. Multiply by elapsed time Δt and add to starting stock."
          ],
          "worked": {
            "question": "A warehouse starts with 100 boxes. 30 arrive daily, 40 ship daily. What is in the warehouse after 3 days?",
            "steps": [
              "Net flow = 30 − 40 = −10 boxes/day.",
              "After 3 days: 100 + (−10 × 3) = 70 boxes."
            ],
            "answer": "70 boxes"
          },
          "exercise": {
            "type": "number",
            "prompt": "A tank holds 200 liters. Inflow is 50 L/min and outflow is 30 L/min. How many liters are in the tank after 4 minutes?",
            "answer": 280,
            "explanation": "Net flow = 50 − 30 = +20 L/min. 200 + 20 × 4 = 280 L.",
            "tolerance": 0,
            "unit": "L"
          },
          "pitfall": "Common mistake: Slowing the inflow immediately makes the stock shrink. Correction: The stock keeps rising until inflow drops BELOW outflow.",
          "equations": [
            {
              "expression": "New Stock = Old Stock + (Inflow − Outflow) × Δt",
              "questionAnswered": "What will the accumulated level be after one time step?",
              "symbolDefinitions": [
                {
                  "symbol": "Inflow / Outflow",
                  "meaning": "Rates entering and leaving",
                  "unit": "units/time"
                },
                {
                  "symbol": "Δt",
                  "meaning": "Length of the time step",
                  "unit": "time"
                }
              ],
              "derivation": [
                "Net rate = Inflow − Outflow. Multiply by elapsed time Δt and add to starting stock."
              ],
              "workedSubstitution": [
                "Start 50,000 DZD, save +20,000/mo, spend −15,000/mo for 1 mo -> 50,000 + (5,000)(1) = 55,000 DZD."
              ],
              "interpretation": "The stock grows only when Inflow > Outflow.",
              "assumptions": [
                "Rates stay roughly constant over Δt."
              ],
              "limitations": [
                "Rapidly changing rates require smaller time steps Δt."
              ]
            }
          ],
          "equation": "New Stock = Old Stock + (Inflow − Outflow) × Δt"
        },
        {
          "id": "starter-time-05",
          "title": "Scenarios and robust decisions",
          "objective": "Stress-test a plan across a few distinct future scenarios instead of betting everything on one single forecast.",
          "whyItMatters": "Point forecasts are almost always wrong in real life. A robust plan works decently across *several* plausible futures.",
          "prerequisiteConcepts": [
            "starter-thinking-05: Decision tables",
            "starter-time-01: Sequential choices"
          ],
          "intuition": "Instead of asking 'what is the exact profit next year?', test three stories: Bad Year, Normal Year, Great Year. If Plan A crashes painfully in a Bad Year while Plan B survives all three smoothly, Plan B is more robust.",
          "analogy": "Building a bridge to withstand wind gusts, heavy trucks, and floods—not just calm sunny Tuesdays.",
          "analogyLimit": "Scenarios do not predict exact probabilities; they reveal vulnerabilities and survival limits.",
          "concept": "A scenario is a coherent story about how key unknowns might unfold together. A robust decision performs acceptably well across a wide range of plausible scenarios without needing one exact forecast to come true.",
          "vocabulary": [
            {
              "term": "Scenario",
              "meaning": "A consistent combination of future conditions (e.g., 'Slow Economy + High Costs')."
            },
            {
              "term": "Robust decision",
              "meaning": "A choice that avoids catastrophic failure and performs decently across multiple scenarios."
            }
          ],
          "sections": [
            {
              "heading": "Optimal on paper vs. Robust in reality",
              "explanation": "A plan optimized tightly for one forecast can break instantly if reality misses that forecast by 10%."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Plan A gives (+50k, +10k, −40k DZD) across Good/Normal/Bad scenarios. Plan B gives (+25k, +20k, +5k DZD). Which is more robust?",
              "reasoning": [
                "Plan A's worst case is −40k (severe loss).",
                "Plan B stays positive even in the Bad scenario (+5k)."
              ],
              "answer": "Plan B",
              "interpretation": "You trade some upside in the Good case for total downside protection."
            }
          ],
          "guidedPractice": {
            "prompt": "Why should a startup keep an emergency cash buffer even if the 'expected' forecast is profitable?",
            "hints": [
              "Think about a Bad scenario hitting early."
            ],
            "solution": [
              "A cash buffer keeps the company alive long enough to survive a bad early scenario."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What defines a robust decision?",
              "options": [
                "It gets the highest score in the single best-case scenario only",
                "It performs acceptably across multiple plausible future scenarios",
                "It assumes the future equals last year",
                "It avoids looking at bad scenarios"
              ],
              "answer": 1,
              "explanation": "Robustness prioritizes acceptable performance and survival across varied futures rather than fragility around one guess."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Scenario planning replaces forecasting.",
              "correction": "Forecasting assigns probabilities; scenario planning checks how badly your plan breaks when forecasts are wrong."
            }
          ],
          "summary": [
            "Test plans across Bad, Normal, and Good scenarios.",
            "Favor robustness when wrong guesses are costly."
          ],
          "masteryChecklist": [
            "I can compare two plans across three scenarios and identify which is more robust."
          ],
          "labConnections": [
            "Robustness Lab",
            "Strategy Workbench"
          ],
          "derivation": [
            "Plan A's worst case is −40k (severe loss).",
            "Plan B stays positive even in the Bad scenario (+5k)."
          ],
          "worked": {
            "question": "Plan A gives (+50k, +10k, −40k DZD) across Good/Normal/Bad scenarios. Plan B gives (+25k, +20k, +5k DZD). Which is more robust?",
            "steps": [
              "Plan A's worst case is −40k (severe loss).",
              "Plan B stays positive even in the Bad scenario (+5k)."
            ],
            "answer": "Plan B"
          },
          "exercise": {
            "type": "choice",
            "prompt": "What defines a robust decision?",
            "answer": 1,
            "explanation": "Robustness prioritizes acceptable performance and survival across varied futures rather than fragility around one guess.",
            "options": [
              "It gets the highest score in the single best-case scenario only",
              "It performs acceptably across multiple plausible future scenarios",
              "It assumes the future equals last year",              "It avoids looking at bad scenarios"
            ]
          },
          "pitfall": "Common mistake: Scenario planning replaces forecasting. Correction: Forecasting assigns probabilities; scenario planning checks how badly your plan breaks when forecasts are wrong."
        }
      ],
      "conceptMap": [
        "Order matters (Trees) -> Discounting (δᵗ) -> Repeated Interaction -> Stocks & Flows & Feedback -> Scenarios & Robustness"
      ],
      "glossary": [
        {
          "term": "Discount factor (δ)",
          "meaning": "How much one period in the future is worth today (0 to 1)."
        },
        {
          "term": "Stock / Flow",
          "meaning": "Accumulated level vs. rate changing it per unit of time."
        }
      ],
      "notationSheet": [
        {
          "symbol": "δ",
          "meaning": "Discount factor per period"
        },
        {
          "symbol": "Δt",
          "meaning": "Elapsed time step"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "A stock starts at 100 units, gains 25/hr and loses 15/hr. What is the stock after 2 hours?",
          "answer": 120,
          "tolerance": 0,
          "explanation": "100 + (25 − 15) × 2 = 100 + 20 = 120 units."
        }
      ],
      "caseStudy": {
        "title": "Keeping a small warehouse stocked during peak season",
        "scenario": "Inventory is 400 units; deliveries bring 100/day; sales take 150/day.",
        "analysis": "Net flow = −50 units/day. Warehouse runs dry in 400 / 50 = 8 days unless orders ramp up early (accounting for supplier delay!).",
        "takeaway": "Stock-flow thinking exposes shortages days before shelves look empty."
      },
      "bridge": "Advance to `deep-sequential` for game trees and repeated games, `deep-systems` for feedback simulations, or `deep-robust` for minimax regret and deep uncertainty."
    }
  ],
  "deepCourses": [
    {
      "id": "deep-decision",
      "path": "deep",
      "level": "Level B — Core theory",
      "title": "Decision theory: from choices to rational action",
      "intro": "Turn preferences, uncertainty, risk tolerance and new information into rigorous choice models—building from decision tables up to expected utility, risk premiums, multi-attribute scoring and value of information.",
      "prerequisites": "Complete `starter-thinking`, `starter-math` and `starter-probability`.",
      "prerequisiteIds": [
        "starter-thinking",
        "starter-math",
        "starter-probability"
      ],
      "requiredKnowledge": [
        "Decision tables",
        "Weighted averages",
        "Expected value E[X]",
        "Conditional probability P(A|B)"
      ],
      "whyThisComesNext": "Game theory, Bayesian inference, and portfolio theory all build on the idea of a single decision-maker choosing rationally under uncertainty.",
      "outcomes": [
        "Formalize a decision as (actions, states, probabilities, consequences)",
        "Distinguish expected value (money) from expected utility (satisfaction/risk preference)",
        "Compute certainty equivalent and risk premium for a concave utility function",
        "Combine multiple criteria with normalized multi-attribute value weights",
        "Compute Expected Value of Perfect Information (EVPI) and read decision trees"
      ],
      "nextCourseIds": [
        "deep-games",
        "deep-bayes",
        "deep-robust",
        "deep-behavior",
        "deep-portfolio"
      ],
      "units": [
        {
          "id": "deep-decision-01",
          "title": "The mathematical structure of a decision",
          "objective": "Write down any decision problem formally as actions A, states S, probabilities P(s), and outcome function x(a, s).",
          "whyItMatters": "Separating what you control (actions) from what you cannot control (states) prevents wishful thinking from contaminating your choice.",
          "prerequisiteConcepts": [
            "starter-thinking-05: Decision tables",
            "starter-probability-01: Probabilities"
          ],
          "intuition": "Think of your earlier umbrella table, now dressed with exact symbols so the same logic scales to 10 actions and 50 states.",
          "analogy": "A spreadsheet where rows are labeled a ∈ A, columns are labeled s ∈ S, and column headers carry probabilities p(s).",
          "analogyLimit": "Real-world states sometimes change in response to your action (that belongs in game theory or causal models).",
          "concept": "A single-agent decision under risk is specified by a finite set of actions A, a mutually exclusive and exhaustive set of states S with probabilities p(s) summing to 1, and a consequence function c(a, s).",
          "vocabulary": [
            {
              "term": "Action set (A)",
              "meaning": "All feasible choices available to the decision-maker."
            },
            {
              "term": "State space (S)",
              "meaning": "All possible future conditions outside the decision-maker's control."
            },
            {
              "term": "Consequence c(a, s)",
              "meaning": "The resulting outcome when you choose action a and state s happens."
            }
          ],
          "sections": [
            {
              "heading": "Mutually exclusive and exhaustive",
              "explanation": "States must not overlap, and at least one of them must occur—so Σ p(s) = 1 exactly."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A shop orders either Small (a₁) or Large (a₂) stock. Demand is Low (s₁, p=0.4) or High (s₂, p=0.6). Profit matrix in thousands of DZD: a₁ -> (20, 25); a₂ -> (5, 45). Which action maximizes expected profit?",
              "reasoning": [
                "E[a₁] = 0.4×20 + 0.6×25 = 8 + 15 = 23 (23,000 DZD).",
                "E[a₂] = 0.4×5 + 0.6×45 = 2 + 27 = 29 (29,000 DZD)."
              ],
              "answer": "Large stock (a₂) maximizes expected profit at 29,000 DZD.",
              "interpretation": "Notice a₂ has a worse downside (5 vs 20), which is why risk preference matters next."
            }
          ],
          "guidedPractice": {
            "prompt": "If s₁ has probability 0.3 and s₂ is the only other state, what is p(s₂)?",
            "hints": [
              "Probabilities across exhaustive states sum to 1."
            ],
            "solution": [
              "p(s₂) = 1 − 0.3 = 0.7."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Action a gives 100 in state s₁ (p=0.3) and 50 in state s₂ (p=0.7). What is E[a]?",
              "answer": 65,
              "tolerance": 0.01,
              "explanation": "0.3×100 + 0.7×50 = 30 + 35 = 65."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Let probabilities depend on what you wish happens.",
              "correction": "State probabilities measure reality independent of preference."
            }
          ],
          "summary": [
            "Formal decision = (A, S, p, c).",
            "Check Σ p(s) = 1 before computing expectations."
          ],
          "masteryChecklist": [
            "I can translate a word problem into A, S, p(s), and c(a, s)."
          ],
          "labConnections": [
            "Decision Lab"
          ],
          "derivation": [
            "E[a₁] = 0.4×20 + 0.6×25 = 8 + 15 = 23 (23,000 DZD).",
            "E[a₂] = 0.4×5 + 0.6×45 = 2 + 27 = 29 (29,000 DZD)."
          ],
          "worked": {
            "question": "A shop orders either Small (a₁) or Large (a₂) stock. Demand is Low (s₁, p=0.4) or High (s₂, p=0.6). Profit matrix in thousands of DZD: a₁ -> (20, 25); a₂ -> (5, 45). Which action maximizes expected profit?",
            "steps": [
              "E[a₁] = 0.4×20 + 0.6×25 = 8 + 15 = 23 (23,000 DZD).",
              "E[a₂] = 0.4×5 + 0.6×45 = 2 + 27 = 29 (29,000 DZD)."
            ],
            "answer": "Large stock (a₂) maximizes expected profit at 29,000 DZD."
          },
          "exercise": {
            "type": "number",
            "prompt": "Action a gives 100 in state s₁ (p=0.3) and 50 in state s₂ (p=0.7). What is E[a]?",
            "answer": 65,
            "explanation": "0.3×100 + 0.7×50 = 30 + 35 = 65.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Let probabilities depend on what you wish happens. Correction: State probabilities measure reality independent of preference."
        },
        {
          "id": "deep-decision-02",
          "title": "Expected value, expected utility and risk",
          "objective": "Compute expected utility EU(a) and explain why people rationally refuse fair gambles when utility is curved.",
          "whyItMatters": "Going from 0 to 100,000 DZD changes your life far more than going from 1,000,000 to 1,100,000 DZD. Expected value ignores that diminishing value; expected utility captures it.",
          "prerequisiteConcepts": [
            "starter-probability-03: Expected value",
            "starter-math-06: Σ notation"
          ],
          "intuition": "Every extra dinar adds happiness (utility), but each additional dinar adds *slightly less* than the previous one. Therefore a 50/50 coin flip for +50k or −50k hurts more on the loss than it thrills on the win.",
          "analogy": "Your first glass of water in the desert vs. your tenth glass at home.",
          "analogyLimit": "Utility numbers are meaningful up to positive linear rescaling (a·u + b), so differences matter, not arbitrary zeros.",
          "concept": "Expected utility replaces raw payoff x with a utility score u(x) reflecting how much the decision-maker values that outcome: EU(a) = Σ p(s) · u(c(a, s)). Choose the action with highest EU.",
          "vocabulary": [
            {
              "term": "Utility function u(x)",
              "meaning": "A score turning objective wealth/outcomes into subjective desirability."
            },
            {
              "term": "Expected utility EU(a)",
              "meaning": "Probability-weighted average of utility scores across all states."
            }
          ],
          "sections": [
            {
              "heading": "Three risk postures",
              "explanation": "Concave u(x) (curves downward, like √x) = risk averse. Linear u(x) (straight line) = risk neutral. Convex u(x) (curves upward, like x²) = risk seeking."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "With u(x) = √x, compare Safe 16 vs. Gamble (50% chance of 36, 50% chance of 0).",
              "reasoning": [
                "Safe: EU = √16 = 4.0.",
                "Gamble: EU = 0.5×√36 + 0.5×√0 = 0.5×6 + 0 = 3.0."
              ],
              "answer": "Safe 16 wins (4.0 > 3.0), even though Gamble has higher EV (18 > 16)!",
              "interpretation": "Curved utility explains insurance and cautious choices rationally."
            }
          ],
          "guidedPractice": {
            "prompt": "With u(x) = √x, find EU of 0.5×64 + 0.5×16.",
            "hints": [
              "Take square roots FIRST, then average."
            ],
            "solution": [
              "√64 = 8, √16 = 4. EU = 0.5×8 + 0.5×4 = 6."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Using utility u(x) = √x, what is the expected utility of a 50/50 gamble between x = 100 and x = 16?",
              "answer": 7,
              "tolerance": 0.01,
              "explanation": "0.5×√100 + 0.5×√16 = 0.5×10 + 0.5×4 = 5 + 2 = 7."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Compute u(E[X]) instead of E[u(X)].",
              "correction": "Always apply u() to each outcome FIRST, then take the probability-weighted average!"
            }
          ],
          "summary": [
            "EU = Σ p(s)·u(c(a,s)).",
            "Apply u() before averaging."
          ],
          "masteryChecklist": [
            "I can compute EU for a 2-state gamble and tell risk-averse from risk-neutral."
          ],
          "labConnections": [
            "Decision Lab"
          ],
          "derivation": [
            "Convert each raw outcome c(a, s) to utility u(c(a, s)).",
            "Take the probability-weighted average."
          ],
          "worked": {
            "question": "With u(x) = √x, compare Safe 16 vs. Gamble (50% chance of 36, 50% chance of 0).",
            "steps": [
              "Safe: EU = √16 = 4.0.",
              "Gamble: EU = 0.5×√36 + 0.5×√0 = 0.5×6 + 0 = 3.0."
            ],
            "answer": "Safe 16 wins (4.0 > 3.0), even though Gamble has higher EV (18 > 16)!"
          },
          "exercise": {
            "type": "number",
            "prompt": "Using utility u(x) = √x, what is the expected utility of a 50/50 gamble between x = 100 and x = 16?",
            "answer": 7,
            "explanation": "0.5×√100 + 0.5×√16 = 0.5×10 + 0.5×4 = 5 + 2 = 7.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Compute u(E[X]) instead of E[u(X)]. Correction: Always apply u() to each outcome FIRST, then take the probability-weighted average!",
          "equations": [
            {
              "expression": "EU(a) = Σₛ p(s) · u(c(a, s))",
              "questionAnswered": "How desirable is uncertain action a once personal risk attitudes are counted?",
              "symbolDefinitions": [
                {
                  "symbol": "p(s)",
                  "meaning": "Probability of state s",
                  "unit": "0 to 1"
                },
                {
                  "symbol": "u(x)",
                  "meaning": "Utility of outcome x",
                  "unit": "utils"
                }
              ],
              "derivation": [
                "Convert each raw outcome c(a, s) to utility u(c(a, s)).",
                "Take the probability-weighted average."
              ],
              "workedSubstitution": [
                "Use u(x)=√x. Gamble: 0.5×100 + 0.5×0 -> EV=50, EU = 0.5×10 + 0.5×0 = 5.0.",
                "Sure 36 -> EV=36, EU = √36 = 6.0 > 5.0 -> prefer sure 36!"
              ],
              "interpretation": "Even though 50 > 36 in expected money, the sure 36 delivers higher expected utility.",
              "assumptions": [
                "Preferences satisfy von Neumann–Morgenstern axioms (completeness, transitivity, continuity, independence)."
              ],
              "limitations": [
                "Real humans sometimes violate independence (Allais paradox) or weight probabilities nonlinearly."
              ]
            }
          ],
          "equation": "EU(a) = Σₛ p(s) · u(c(a, s))"
        },
        {
          "id": "deep-decision-03",
          "title": "Risk aversion, concavity and the risk premium",
          "objective": "Calculate the certainty equivalent (CE) and risk premium (RP) for a simple concave utility function.",
          "whyItMatters": "The risk premium tells you the exact maximum amount (in DZD) someone would pay to eliminate uncertainty—the foundation of insurance pricing.",
          "prerequisiteConcepts": [
            "deep-decision-02: Expected utility"
          ],
          "intuition": "Ask a risk-averse person: 'What sure cash amount feels just as good as this risky gamble?' That sure number is the Certainty Equivalent (CE). The gap EV − CE is the Risk Premium.",
          "analogy": "Accepting a guaranteed 45,000 DZD payout instead of a 50/50 coin flip for 100,000 DZD or 0: CE = 45,000 DZD, RP = 5,000 DZD.",
          "analogyLimit": "Higher stakes usually increase the risk premium because losses hurt disproportionately more.",
          "concept": "For a gamble G with expected value EV and expected utility EU: the certainty equivalent CE satisfies u(CE) = EU. The risk premium is RP = EV − CE. For any strictly concave utility function, RP > 0.",
          "vocabulary": [
            {
              "term": "Certainty equivalent (CE)",
              "meaning": "The guaranteed amount giving the exact same utility as the gamble."
            },
            {
              "term": "Risk premium (RP)",
              "meaning": "EV − CE: how much expected value you give up to remove the risk."
            }
          ],
          "sections": [
            {
              "heading": "Why insurance works for both sides",
              "explanation": "A risk-averse buyer with RP > 0 pays slightly above expected loss for peace of mind; a diversified insurer averages many independent risks so its own risk shrinks."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Gamble: 50% chance of 64, 50% chance of 16, with u(x) = √x. Find EV, CE, and RP.",
              "reasoning": [
                "EV = 0.5×64 + 0.5×16 = 40.",
                "EU = 0.5×√64 + 0.5×√16 = 0.5×8 + 0.5×4 = 6.",
                "CE: √CE = 6 -> CE = 36.",
                "RP = EV − CE = 40 − 36 = 4."
              ],
              "answer": "EV = 40, CE = 36, RP = 4.",
              "interpretation": "Guaranteed 36 feels identical to a 50/50 gamble averaging 40."
            }
          ],
          "guidedPractice": {
            "prompt": "If EV = 80 and CE = 72, what is the risk premium?",
            "hints": [
              "RP = EV − CE."
            ],
            "solution": [
              "RP = 80 − 72 = 8."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "With u(x)=√x, a gamble pays 100 (p=0.5) or 0 (p=0.5). What is the risk premium RP?",
              "answer": 25,
              "tolerance": 0.01,
              "explanation": "EV = 50, EU = 0.5×10 + 0 = 5, so CE = 5² = 25. RP = 50 − 25 = 25."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Risk-averse people never take any risk.",
              "correction": "They take risks whenever the expected gain exceeds their risk premium (CE beats the safe option)."
            }
          ],
          "summary": [
            "CE satisfies u(CE) = EU.",
            "RP = EV − CE > 0 for risk-averse agents."
          ],
          "masteryChecklist": [
            "I can compute EV, EU, CE, and RP for u(x)=√x."
          ],
          "labConnections": [
            "Decision Lab",
            "Risk Lab"
          ],
          "derivation": [
            "Solve u(CE) = EU for CE.",
            "Subtract CE from expected value EV."
          ],
          "worked": {
            "question": "Gamble: 50% chance of 64, 50% chance of 16, with u(x) = √x. Find EV, CE, and RP.",
            "steps": [
              "EV = 0.5×64 + 0.5×16 = 40.",
              "EU = 0.5×√64 + 0.5×√16 = 0.5×8 + 0.5×4 = 6.",
              "CE: √CE = 6 -> CE = 36.",
              "RP = EV − CE = 40 − 36 = 4."
            ],
            "answer": "EV = 40, CE = 36, RP = 4."
          },
          "exercise": {
            "type": "number",
            "prompt": "With u(x)=√x, a gamble pays 100 (p=0.5) or 0 (p=0.5). What is the risk premium RP?",
            "answer": 25,
            "explanation": "EV = 50, EU = 0.5×10 + 0 = 5, so CE = 5² = 25. RP = 50 − 25 = 25.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Risk-averse people never take any risk. Correction: They take risks whenever the expected gain exceeds their risk premium (CE beats the safe option).",
          "equations": [
            {
              "expression": "u(CE) = EU   and   RP = EV − CE",
              "questionAnswered": "How much sure money equals this gamble, and how much does risk cost you?",
              "symbolDefinitions": [
                {
                  "symbol": "CE",
                  "meaning": "Certainty equivalent",
                  "unit": "same unit as x"
                },
                {
                  "symbol": "RP",
                  "meaning": "Risk premium",
                  "unit": "same unit as x"
                }
              ],
              "derivation": [
                "Solve u(CE) = EU for CE.",
                "Subtract CE from expected value EV."
              ],
              "workedSubstitution": [
                "u(x)=√x, Gamble 50% of 100, 50% of 0 -> EV=50, EU=5.",
                "√CE = 5 -> CE = 25. RP = 50 − 25 = 25."
              ],
              "interpretation": "This person is willing to pay up to 25 units of expected value to avoid the gamble's uncertainty.",
              "assumptions": [
                "u(x) is strictly increasing so its inverse exists."
              ],
              "limitations": [
                "Depends heavily on the assumed utility shape."
              ]
            }
          ],
          "equation": "u(CE) = EU   and   RP = EV − CE"
        },
        {
          "id": "deep-decision-04",
          "title": "Multi-attribute value and trade-offs",
          "objective": "Score competing options across multiple criteria (price, speed, quality) using normalized scores and weights summing to 1.",
          "whyItMatters": "Real decisions rarely involve only money. Comparing apartments, job offers, or vendors means combining different units honestly.",
          "prerequisiteConcepts": [
            "starter-math-03: Weighted averages"
          ],
          "intuition": "You cannot directly add '35,000 DZD' to '12 minutes walk'. First put each criterion on a common 0-to-100 scale, then multiply by your importance weights.",
          "analogy": "Decathlon scoring: sprints, jumps, and throws each convert to points before adding up.",
          "analogyLimit": "Additive scoring assumes criteria do not violently interact (e.g. a phone with 0 battery life still fails even if screen is 100/100).",
          "concept": "A multi-attribute value function assigns normalized scores vⱼ(a) (often 0 to 1) to each attribute j and weights wⱼ ≥ 0 summing to 1: V(a) = Σ wⱼ · vⱼ(a).",
          "vocabulary": [
            {
              "term": "Normalization",
              "meaning": "Scaling different units onto a shared range such as 0 to 1 or 0 to 100."
            },
            {
              "term": "Swing weight",
              "meaning": "An importance weight reflecting how much moving from worst to best on that criterion matters to you."
            }
          ],
          "sections": [
            {
              "heading": "Check sensitivity to weights",
              "explanation": "If Option A only wins by 1 point, test flipping your weights slightly to see if the winner switches!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Weights: Cost 0.5, Speed 0.3, Support 0.2. Option X scores (90, 60, 70). Option Y scores (70, 90, 80). Which wins?",
              "reasoning": [
                "X: 0.5×90 + 0.3×60 + 0.2×70 = 45 + 18 + 14 = 77.",
                "Y: 0.5×70 + 0.3×90 + 0.2×80 = 35 + 27 + 16 = 78."
              ],
              "answer": "Option Y (78 vs 77)",
              "interpretation": "Very close—worth double-checking whether Speed really matters that much compared to Cost."
            }
          ],
          "guidedPractice": {
            "prompt": "Compute V for weights (0.7, 0.3) and scores (60, 100).",
            "hints": [
              "Multiply each pair and add."
            ],
            "solution": [
              "0.7×60 + 0.3×100 = 42 + 30 = 72."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "With weights 0.6 on Cost and 0.4 on Quality, an option scores 80 on Cost and 50 on Quality. What is its weighted score?",
              "answer": 68,
              "tolerance": 0.01,
              "explanation": "0.6×80 + 0.4×50 = 48 + 20 = 68."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Add raw DZD and hours directly.",
              "correction": "Always normalize different units onto a common scale first."
            }
          ],
          "summary": [
            "Normalize -> Weight (Σw=1) -> Sum -> Check sensitivity."
          ],
          "masteryChecklist": [
            "I can build a weighted multi-attribute scorecard without mixing raw units."
          ],
          "labConnections": [
            "Decision Lab",
            "Workbench"
          ],
          "derivation": [
            "Multiply each normalized criterion score by its importance weight and sum."
          ],
          "worked": {
            "question": "Weights: Cost 0.5, Speed 0.3, Support 0.2. Option X scores (90, 60, 70). Option Y scores (70, 90, 80). Which wins?",
            "steps": [
              "X: 0.5×90 + 0.3×60 + 0.2×70 = 45 + 18 + 14 = 77.",
              "Y: 0.5×70 + 0.3×90 + 0.2×80 = 35 + 27 + 16 = 78."
            ],
            "answer": "Option Y (78 vs 77)"
          },
          "exercise": {
            "type": "number",
            "prompt": "With weights 0.6 on Cost and 0.4 on Quality, an option scores 80 on Cost and 50 on Quality. What is its weighted score?",
            "answer": 68,
            "explanation": "0.6×80 + 0.4×50 = 48 + 20 = 68.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Add raw DZD and hours directly. Correction: Always normalize different units onto a common scale first.",
          "equations": [
            {
              "expression": "V(a) = Σⱼ wⱼ · vⱼ(a)",
              "questionAnswered": "What is the overall score of option a across all criteria?",
              "symbolDefinitions": [
                {
                  "symbol": "wⱼ",
                  "meaning": "Weight of criterion j (Σ wⱼ = 1)",
                  "unit": "unitless"
                },
                {
                  "symbol": "vⱼ(a)",
                  "meaning": "Normalized score of option a on criterion j",
                  "unit": "0 to 1 or 0 to 100"
                }
              ],
              "derivation": [
                "Multiply each normalized criterion score by its importance weight and sum."
              ],
              "workedSubstitution": [
                "Weights: Price 0.6, Quality 0.4. Option A: (80, 60) -> 0.6×80 + 0.4×60 = 48 + 24 = 72."
              ],
              "interpretation": "Option A earns 72/100 overall.",
              "assumptions": [
                "Criteria are mutually preference-independent (no extreme veto threshold violated)."
              ],
              "limitations": [
                "Weights should reflect the actual *range* of options, not just abstract slogans."
              ]
            }
          ],
          "equation": "V(a) = Σⱼ wⱼ · vⱼ(a)"
        },
        {
          "id": "deep-decision-05",
          "title": "Value of information and decision trees",
          "objective": "Compute the Expected Value of Perfect Information (EVPI) to decide the maximum price worth paying for a forecast or test.",
          "whyItMatters": "Information is only valuable if it can actually *change your decision*. EVPI puts an exact DZD ceiling on what to spend on research.",
          "prerequisiteConcepts": [
            "deep-decision-01: Expected value across actions"
          ],
          "intuition": "Compare two worlds: (1) You learn the state BEFORE acting, so you pick the best option for each state. (2) You must act blindly now using expected value. The gap is the maximum a perfect crystal ball could ever be worth!",
          "analogy": "Paying for a weather report before deciding whether to rent a tent for an outdoor event.",
          "analogyLimit": "Real forecasts are imperfect (sample information), so they are always worth ≤ EVPI.",
          "concept": "EVPI = (Expected payoff WITH perfect information) − (Best expected payoff WITHOUT information). Note that EVPI ≥ 0 always, and EVPI = 0 if one action wins in every state.",
          "vocabulary": [
            {
              "term": "EVPI",
              "meaning": "Expected Value of Perfect Information: maximum worth of knowing the true state before deciding."
            },
            {
              "term": "Decision tree",
              "meaning": "A branching diagram separating choice nodes (squares), chance nodes (circles), and final payoffs."
            }
          ],
          "sections": [
            {
              "heading": "Zero value when choice doesn't change",
              "explanation": "If you would take the same action whether the test comes back Positive or Negative, the test has ZERO value—do not buy it!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Rain (p=0.5) vs Sun (p=0.5). Tent: (+20, +20). No Tent: (−100, +60). Find EVPI.",
              "reasoning": [
                "Blind EV: Tent = +20; No Tent = 0.5(−100)+0.5(60) = −20 -> Best blind = +20.",
                "With perfect info: If Rain -> Tent (+20). If Sun -> No Tent (+60). EV = 0.5(20)+0.5(60) = +40.",
                "EVPI = 40 − 20 = 20."
              ],
              "answer": "EVPI = 20 (same units as payoffs)",
              "interpretation": "Do not pay 25 for a weather forecast when even perfection is only worth 20."
            }
          ],
          "guidedPractice": {
            "prompt": "If Action A is better than B in BOTH Good and Bad states, what is EVPI?",
            "hints": [
              "Does learning the state change your choice?"
            ],
            "solution": [
              "EVPI = 0! You pick A either way."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "States s₁ (0.5), s₂ (0.5). Action A: (100, 0). Action B: (40, 40). What is EVPI?",
              "answer": 20,
              "tolerance": 0.01,
              "explanation": "Blind EV max = 50 (Action A). Perfect info EV = 0.5×100 + 0.5×40 = 70. EVPI = 70 − 50 = 20."
            }
          ],
          "misconceptions": [
            {
              "misconception": "More information is always worth buying.",
              "correction": "Information is worth buying ONLY when it costs less than the decision improvement it creates."
            }
          ],
          "summary": [
            "EVPI = EV(with perfect info) − EV(blind).",
            "If info cannot change your choice, EVPI = 0."
          ],
          "masteryChecklist": [
            "I can compute EVPI from a 2×2 payoff table."
          ],
          "labConnections": [
            "Decision Lab",
            "Bayes Lab"
          ],
          "derivation": [
            "Compute EV with crystal ball (pick best row inside each column, then weight by p(s)).",
            "Subtract best blind EV."
          ],
          "worked": {
            "question": "Rain (p=0.5) vs Sun (p=0.5). Tent: (+20, +20). No Tent: (−100, +60). Find EVPI.",
            "steps": [
              "Blind EV: Tent = +20; No Tent = 0.5(−100)+0.5(60) = −20 -> Best blind = +20.",
              "With perfect info: If Rain -> Tent (+20). If Sun -> No Tent (+60). EV = 0.5(20)+0.5(60) = +40.",
              "EVPI = 40 − 20 = 20."
            ],
            "answer": "EVPI = 20 (same units as payoffs)"
          },
          "exercise": {
            "type": "number",
            "prompt": "States s₁ (0.5), s₂ (0.5). Action A: (100, 0). Action B: (40, 40). What is EVPI?",
            "answer": 20,
            "explanation": "Blind EV max = 50 (Action A). Perfect info EV = 0.5×100 + 0.5×40 = 70. EVPI = 70 − 50 = 20.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: More information is always worth buying. Correction: Information is worth buying ONLY when it costs less than the decision improvement it creates.",
          "equations": [
            {
              "expression": "EVPI = Σₛ p(s)·maxₐ c(a, s) − maxₐ Σₛ p(s)·c(a, s)",
              "questionAnswered": "What is the most you should ever pay for a flawless forecast?",
              "symbolDefinitions": [
                {
                  "symbol": "maxₐ c(a, s)",
                  "meaning": "Best action payoff if you already know state s",
                  "unit": "DZD"
                },
                {
                  "symbol": "maxₐ Σ p(s)c(a,s)",
                  "meaning": "Best expected payoff acting blind",
                  "unit": "DZD"
                }
              ],
              "derivation": [
                "Compute EV with crystal ball (pick best row inside each column, then weight by p(s)).",
                "Subtract best blind EV."
              ],
              "workedSubstitution": [
                "States: Good (0.5), Bad (0.5). Action A: (100, 0). Action B: (40, 40). Blind: max(50, 40) = 50. With crystal ball: 0.5×100 + 0.5×40 = 70. EVPI = 70 − 50 = 20."
              ],
              "interpretation": "Never pay more than 20 for even a 100% accurate forecast.",
              "assumptions": [
                "Risk-neutral (expected value) comparison."
              ],
              "limitations": [
                "Imperfect tests (EVSI) are worth strictly less than EVPI unless they identify the best move every time."
              ]
            }
          ],
          "equation": "EVPI = Σₛ p(s)·maxₐ c(a, s) − maxₐ Σₛ p(s)·c(a, s)"
        }
      ],
      "conceptMap": [
        "Decision (A, S, p, c) -> Expected Utility EU = Σp·u(c) -> Risk Premium (EV − CE) -> Multi-Attribute V(a) -> EVPI & Trees"
      ],
      "glossary": [
        {
          "term": "Certainty equivalent",
          "meaning": "Guaranteed amount matching a gamble's expected utility."
        },
        {
          "term": "EVPI",
          "meaning": "Maximum worth of learning the true state before choosing."
        }
      ],
      "notationSheet": [
        {
          "symbol": "u(x)",
          "meaning": "Utility of outcome x"
        },
        {
          "symbol": "CE / RP",
          "meaning": "Certainty equivalent / Risk premium"
        },
        {
          "symbol": "EVPI",
          "meaning": "Expected value of perfect information"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "A risk-averse agent has EV = 120 and certainty equivalent CE = 105. What is their risk premium?",
          "answer": 15,
          "tolerance": 0.01,
          "explanation": "RP = EV − CE = 120 − 105 = 15."
        }
      ],
      "caseStudy": {
        "title": "Paying for a market feasibility study",
        "scenario": "A bakery tests launching a new branch (p=0.5 demand High, p=0.5 Low) before signing a lease.",
        "analysis": "Computing EVPI caps the study budget immediately—saving the owner from paying 300,000 DZD for a report when perfection is worth only 180,000 DZD.",
        "takeaway": "Always price information *before* commissioning research."
      },
      "bridge": "Use these foundations next in `deep-games` (multiple players), `deep-bayes` (imperfect information updating), or `deep-robust` (when probabilities are unknown)."
    },
    {
      "id": "deep-games",
      "path": "deep",
      "level": "Level B — Core theory",
      "title": "Non-cooperative game theory: normal form to Nash equilibrium",
      "intro": "Formalize simultaneous strategic interactions with action profiles, dominance elimination, best-response correspondences, pure Nash equilibria, Pareto efficiency and equilibrium selection.",
      "prerequisites": "Complete `starter-strategy` and `starter-math`.",
      "prerequisiteIds": [
        "starter-strategy",
        "starter-math"
      ],
      "requiredKnowledge": [
        "Reading a 2×2 payoff matrix",
        "Best responses",
        "Dominant strategies",
        "Pure Nash equilibrium"
      ],
      "whyThisComesNext": "This course turns intuitive strategic thinking into exact definitions that unlock mixed strategies, Bayesian games, mechanism design and sequential games.",
      "outcomes": [
        "Specify a finite normal-form game G = (N, Aᵢ, uᵢ)",
        "Apply strict and weak dominance and iterated elimination (IESDS)",
        "Find pure Nash equilibria using best-response correspondences",
        "Distinguish Nash equilibrium from Pareto efficiency and social welfare",
        "Explain multiplicity, existence and equilibrium selection"
      ],
      "nextCourseIds": [
        "deep-mixed",
        "deep-bayesian-games",
        "deep-sequential",
        "deep-mechanisms",
        "deep-coalitions"
      ],
      "units": [
        {
          "id": "deep-games-01",
          "title": "Players, actions, profiles and payoffs",
          "objective": "Write a finite normal-form game using standard notation G = (N, {Aᵢ}, {uᵢ}) and read opponent profile notation a₋ᵢ.",
          "whyItMatters": "Every game-theory paper and STRATOS solver uses this exact notation to distinguish 'my action' from 'everyone else's actions'.",
          "prerequisiteConcepts": [
            "starter-strategy-02: Players, actions, payoffs"
          ],
          "intuition": "If there are 3 players choosing (a₁, a₂, a₃), then from Player 1's view, a₋₁ simply means '(a₂, a₃)—everyone except me!'",
          "analogy": "Your seat vs. all other players' seats at the table.",
          "analogyLimit": "Normal form assumes players move simultaneously without seeing each other's moves.",
          "concept": "A finite normal-form game consists of players N = {1,...,n}, finite action sets Aᵢ, action profiles a = (a₁,...,aₙ), and payoff functions uᵢ(aᵢ, a₋ᵢ).",
          "vocabulary": [
            {
              "term": "Action profile (a)",
              "meaning": "One chosen action for every player listed together."
            },
            {
              "term": "a₋ᵢ",
              "meaning": "Shorthand for the actions chosen by all players OTHER than player i."
            }
          ],
          "sections": [
            {
              "heading": "Counting profiles",
              "explanation": "A 2-player game where Player 1 has 3 actions and Player 2 has 4 actions has 3 × 4 = 12 possible action profiles."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A 3-player game has 2 actions per player. How many action profiles exist?",
              "reasoning": [
                "Multiply action counts: 2 × 2 × 2 = 8."
              ],
              "answer": "8 profiles",
              "interpretation": "Adding players multiplies the number of outcomes exponentially."
            }
          ],
          "guidedPractice": {
            "prompt": "If a = (Top, Left, Stay), what is a₋₂?",
            "hints": [
              "Drop player 2's action."
            ],
            "solution": [
              "a₋₂ = (Top, Stay)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Player 1 has 3 actions, Player 2 has 2 actions, Player 3 has 3 actions. How many action profiles exist?",
              "answer": 18,
              "tolerance": 0,
              "explanation": "3 × 2 × 3 = 18."
            }
          ],
          "misconceptions": [
            {
              "misconception": "a₋ᵢ means 'minus action i'.",
              "correction": "The subscript −i means 'all players except player i'."
            }
          ],
          "summary": [
            "G = (N, {Aᵢ}, {uᵢ}).",
            "uᵢ(aᵢ, a₋ᵢ) splits my choice from everyone else's."
          ],
          "masteryChecklist": [
            "I understand a and a₋ᵢ notation."
          ],
          "labConnections": [
            "Game Lab"
          ],
          "derivation": [
            "Multiply action counts: 2 × 2 × 2 = 8."
          ],
          "worked": {
            "question": "A 3-player game has 2 actions per player. How many action profiles exist?",
            "steps": [
              "Multiply action counts: 2 × 2 × 2 = 8."
            ],
            "answer": "8 profiles"
          },
          "exercise": {
            "type": "number",
            "prompt": "Player 1 has 3 actions, Player 2 has 2 actions, Player 3 has 3 actions. How many action profiles exist?",
            "answer": 18,
            "explanation": "3 × 2 × 3 = 18.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: a₋ᵢ means 'minus action i'. Correction: The subscript −i means 'all players except player i'."
        },
        {
          "id": "deep-games-02",
          "title": "Dominance and iterated elimination",
          "objective": "Distinguish strict vs. weak dominance and iteratively delete strictly dominated strategies.",
          "whyItMatters": "Deleting dominated strategies shrinks huge payoff tables down to the moves rational players could actually play.",
          "prerequisiteConcepts": [
            "starter-strategy-05: Dominant strategies"
          ],
          "intuition": "If Row sees that Bottom is NEVER worth playing, cross Bottom out. Now Column knows Bottom is gone—so maybe one of Column's own moves becomes strictly dominated and can be crossed out next!",
          "analogy": "Peeling layers of an onion until only plausible moves remain.",
          "analogyLimit": "With *weak* dominance, the order in which you delete actions can change which equilibrium survives—be careful!",
          "concept": "Action aᵢ strictly dominates aᵢ' if uᵢ(aᵢ, a₋ᵢ) > uᵢ(aᵢ', a₋ᵢ) for ALL a₋ᵢ. Weak dominance uses ≥ everywhere with > at least once. Iterated Elimination of Strictly Dominated Strategies (IESDS) repeatedly removes strictly dominated actions and always yields an order-independent surviving set.",
          "vocabulary": [
            {
              "term": "Strict dominance",
              "meaning": "Strictly better against every possible opponent profile."
            },
            {
              "term": "Weak dominance",
              "meaning": "Never worse, and strictly better against at least one profile."
            },
            {
              "term": "IESDS",
              "meaning": "Step-by-step removal of strictly dominated actions assuming common knowledge of rationality."
            }
          ],
          "sections": [
            {
              "heading": "Common knowledge of rationality",
              "explanation": "One round of deletion assumes I am rational. Two rounds assumes I know you are rational. More rounds require deeper mutual trust in rationality."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Row payoffs: A = (4, 1), B = (3, 0). Does A strictly dominate B?",
              "reasoning": [
                "vs Col 1: 4 > 3 ✓",
                "vs Col 2: 1 > 0 ✓"
              ],
              "answer": "Yes, A strictly dominates B.",
              "interpretation": "B can be eliminated safely regardless of what Column does."
            }
          ],
          "guidedPractice": {
            "prompt": "A = (4, 2), B = (4, 1). Strict or weak dominance?",
            "hints": [
              "Check whether 4 > 4 strictly."
            ],
            "solution": [
              "Weak dominance (tie in column 1, strict win in column 2)."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which property holds for Iterated Elimination of STRICTLY Dominated Strategies (IESDS)?",
              "options": [
                "It always leaves a single unique cell",
                "The surviving set is independent of the elimination order",
                "It deletes pure Nash equilibria",
                "It only works for zero-sum games"
              ],
              "answer": 1,
              "explanation": "Strict dominance elimination never depends on deletion order and never deletes any Nash equilibrium."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Deleting weakly dominated strategies is always order-independent.",
              "correction": "Different deletion orders can eliminate different equilibria under weak dominance."
            }
          ],
          "summary": [
            "Strict uses > everywhere; weak uses ≥ with at least one >.",
            "IESDS never eliminates a Nash equilibrium."
          ],
          "masteryChecklist": [
            "I can apply two rounds of IESDS to a 3×3 or 2×3 matrix."
          ],
          "labConnections": [
            "Game Lab"
          ],
          "derivation": [
            "vs Col 1: 4 > 3 ✓",
            "vs Col 2: 1 > 0 ✓"
          ],
          "worked": {
            "question": "Row payoffs: A = (4, 1), B = (3, 0). Does A strictly dominate B?",
            "steps": [
              "vs Col 1: 4 > 3 ✓",
              "vs Col 2: 1 > 0 ✓"
            ],
            "answer": "Yes, A strictly dominates B."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which property holds for Iterated Elimination of STRICTLY Dominated Strategies (IESDS)?",
            "answer": 1,
            "explanation": "Strict dominance elimination never depends on deletion order and never deletes any Nash equilibrium.",
            "options": [
              "It always leaves a single unique cell",
              "The surviving set is independent of the elimination order",
              "It deletes pure Nash equilibria",
              "It only works for zero-sum games"
            ]
          },
          "pitfall": "Common mistake: Deleting weakly dominated strategies is always order-independent. Correction: Different deletion orders can eliminate different equilibria under weak dominance."
        },
        {
          "id": "deep-games-03",
          "title": "Best responses and pure Nash equilibrium",
          "objective": "State the exact inequality defining a pure Nash equilibrium and verify every unilateral deviation.",
          "whyItMatters": "Testing every unilateral deviation guarantees you never mislabel an unstable cell as an equilibrium.",
          "prerequisiteConcepts": [
            "starter-strategy-06: Nash equilibrium",
            "deep-games-01: a₋ᵢ notation"
          ],
          "intuition": "A profile is a pure Nash equilibrium if no single player can raise their payoff by jumping to another row (for Row) or another column (for Column) while everyone else stays put.",
          "analogy": "A ball resting in a valley—pushing it sideways only moves it uphill (worse payoff).",
          "analogyLimit": "Some games (like Matching Pennies) have NO pure-strategy Nash equilibrium at all.",
          "concept": "Profile a* is a pure Nash equilibrium iff for every player i and every alternative action aᵢ ∈ Aᵢ: uᵢ(aᵢ*, a₋ᵢ*) ≥ uᵢ(aᵢ, a₋ᵢ*).",
          "vocabulary": [
            {
              "term": "Best-response correspondence BRᵢ(a₋ᵢ)",
              "meaning": "The set of all actions maximizing player i's payoff given a₋ᵢ."
            }          ],
          "sections": [
            {
              "heading": "Ties count as Nash equilibria",
              "explanation": "Because the definition uses ≥ (not >), a tied best response still counts as a pure Nash equilibrium."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Check if (Top, Left) = (2, 2) is a pure Nash equilibrium if (Bottom, Left) = (2, 5) and (Top, Right) = (1, 1).",
              "reasoning": [
                "Row checks Bottom: 2 ≤ 2 ✓ (no strict gain).",
                "Col checks Right: 1 ≤ 2 ✓."
              ],
              "answer": "Yes, (Top, Left) is a (weak) pure Nash equilibrium.",
              "interpretation": "Neither player gets a strictly higher payoff by switching alone."
            }
          ],
          "guidedPractice": {
            "prompt": "In Matching Pennies, (H,H)=(1,−1), (H,T)=(−1,1), (T,H)=(−1,1), (T,T)=(1,−1). Are there any pure Nash equilibria?",
            "hints": [
              "Check if both payoffs are ever simultaneously best responses."
            ],
            "solution": [
              "None! In every cell, either Row or Column wants to switch."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which statement correctly defines a pure Nash equilibrium a*?",
              "options": [
                "uᵢ(aᵢ*, a₋ᵢ*) ≥ uᵢ(aᵢ, a₋ᵢ*) for all players i and all aᵢ",
                "Σ uᵢ(a*) is maximized across all cells",
                "u₁(a*) = u₂(a*)",
                "No pair of players can improve together"
              ],
              "answer": 0,
              "explanation": "Nash equilibrium checks unilateral deviations only, using ≥."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Every finite game has a pure Nash equilibrium.",
              "correction": "Matching Pennies proves pure NE need not exist—mixed strategies are needed for guaranteed existence."
            }
          ],
          "summary": [
            "Verify uᵢ(aᵢ*, a₋ᵢ*) ≥ uᵢ(aᵢ, a₋ᵢ*) for every player.",
            "Pure NE may not exist, or there may be several."
          ],
          "masteryChecklist": [
            "I can test any cell in a matrix for Nash equilibrium formally."
          ],
          "labConnections": [
            "Game Lab"
          ],
          "derivation": [
            "Check every alternative row/column while holding other players fixed."
          ],
          "worked": {
            "question": "Check if (Top, Left) = (2, 2) is a pure Nash equilibrium if (Bottom, Left) = (2, 5) and (Top, Right) = (1, 1).",
            "steps": [
              "Row checks Bottom: 2 ≤ 2 ✓ (no strict gain).",
              "Col checks Right: 1 ≤ 2 ✓."
            ],
            "answer": "Yes, (Top, Left) is a (weak) pure Nash equilibrium."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which statement correctly defines a pure Nash equilibrium a*?",
            "answer": 0,
            "explanation": "Nash equilibrium checks unilateral deviations only, using ≥.",
            "options": [
              "uᵢ(aᵢ*, a₋ᵢ*) ≥ uᵢ(aᵢ, a₋ᵢ*) for all players i and all aᵢ",
              "Σ uᵢ(a*) is maximized across all cells",
              "u₁(a*) = u₂(a*)",
              "No pair of players can improve together"
            ]
          },
          "pitfall": "Common mistake: Every finite game has a pure Nash equilibrium. Correction: Matching Pennies proves pure NE need not exist—mixed strategies are needed for guaranteed existence.",
          "equations": [
            {
              "expression": "uᵢ(aᵢ*, a₋ᵢ*) ≥ uᵢ(aᵢ, a₋ᵢ*)   for all i ∈ N, all aᵢ ∈ Aᵢ",
              "questionAnswered": "Is anyone tempted to deviate unilaterally?",
              "symbolDefinitions": [
                {
                  "symbol": "aᵢ*",
                  "meaning": "Player i's equilibrium action",
                  "unit": "action"
                },
                {
                  "symbol": "a₋ᵢ*",
                  "meaning": "Everyone else's equilibrium actions",
                  "unit": "profile"
                }
              ],
              "derivation": [
                "Check every alternative row/column while holding other players fixed."
              ],
              "workedSubstitution": [
                "In Prisoner's Dilemma at (D, D)=(1,1): Row checks C->0 ≤ 1 ✓; Col checks C->0 ≤ 1 ✓."
              ],
              "interpretation": "No player gains by deviating alone.",
              "assumptions": [
                "Simultaneous play; players maximize their own payoff."
              ],
              "limitations": [
                "Does not check coordinated multi-player deviations (coalitions)."
              ]
            }
          ],
          "equation": "uᵢ(aᵢ*, a₋ᵢ*) ≥ uᵢ(aᵢ, a₋ᵢ*)   for all i ∈ N, all aᵢ ∈ Aᵢ"
        },
        {
          "id": "deep-games-04",
          "title": "Efficiency, Pareto comparisons and social welfare",
          "objective": "Compare outcomes using Pareto dominance, Pareto efficiency, and total social welfare—separating them cleanly from Nash equilibrium.",
          "whyItMatters": "Confusing 'stable' with 'good for everyone' is one of the worst analytical mistakes in economics and policy.",
          "prerequisiteConcepts": [
            "deep-games-03: Nash equilibrium"
          ],
          "intuition": "An outcome is Pareto dominated if there is another outcome where *at least one person is strictly better off and nobody is worse off*—a free lunch with zero losers!",
          "analogy": "Finding an extra pizza slice nobody was eating and handing it to a hungry friend.",
          "analogyLimit": "A very unequal outcome like (100, 0) can STILL be Pareto efficient if the only way to give player 2 anything requires taking from player 1!",
          "concept": "Outcome a Pareto dominates b if uᵢ(a) ≥ uᵢ(b) for all i and strictly > for at least one i. An outcome is Pareto efficient if no outcome Pareto dominates it. Utilitarian social welfare sums all payoffs: W(a) = Σ uᵢ(a).",
          "vocabulary": [
            {
              "term": "Pareto efficient",
              "meaning": "No one can be made better off without making someone else worse off."
            },
            {
              "term": "Social welfare",
              "meaning": "Sum of all players' payoffs W(a) = Σ uᵢ(a)."
            }
          ],
          "sections": [
            {
              "heading": "Efficiency ≠ Fairness",
              "explanation": "(100, 0) is Pareto efficient even though it is completely unequal—efficiency only checks for wasted mutual gains."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "In Prisoner's Dilemma: (C,C)=(3,3), (C,D)=(0,5), (D,C)=(5,0), (D,D)=(1,1). Which cells are Pareto efficient?",
              "reasoning": [
                "(1,1) is Pareto dominated by (3,3). (3,3), (0,5), (5,0) cannot be improved without hurting someone."
              ],
              "answer": "(3,3), (0,5), and (5,0) are Pareto efficient. Only (1,1) is inefficient!",
              "interpretation": "The unique Nash equilibrium (1,1) is the ONLY Pareto-inefficient outcome."
            }
          ],
          "guidedPractice": {
            "prompt": "Does (4, 4) Pareto dominate (3, 5)?",
            "hints": [
              "Is anyone worse off?"
            ],
            "solution": [
              "No! Player 2 drops from 5 to 4."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which statement is TRUE about Pareto efficiency?",
              "options": [
                "Every Pareto-efficient outcome is fair",
                "Every Nash equilibrium is Pareto efficient",
                "An outcome can be unequal and still be Pareto efficient",
                "Only equal payoffs are Pareto efficient"
              ],
              "answer": 2,
              "explanation": "If you cannot help someone without hurting another person, the outcome is Pareto efficient even if very unequal."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Pareto efficiency means equality.",
              "correction": "Pareto efficiency only forbids wasting gains that help someone at zero cost to others."
            }
          ],
          "summary": [
            "Pareto efficient ≠ fair ≠ Nash equilibrium."
          ],
          "masteryChecklist": [
            "I can test every cell in a 2×2 matrix for Pareto dominance and efficiency."
          ],
          "labConnections": [
            "Game Lab"
          ],
          "derivation": [
            "(1,1) is Pareto dominated by (3,3). (3,3), (0,5), (5,0) cannot be improved without hurting someone."
          ],
          "worked": {
            "question": "In Prisoner's Dilemma: (C,C)=(3,3), (C,D)=(0,5), (D,C)=(5,0), (D,D)=(1,1). Which cells are Pareto efficient?",
            "steps": [
              "(1,1) is Pareto dominated by (3,3). (3,3), (0,5), (5,0) cannot be improved without hurting someone."
            ],
            "answer": "(3,3), (0,5), and (5,0) are Pareto efficient. Only (1,1) is inefficient!"
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which statement is TRUE about Pareto efficiency?",
            "answer": 2,
            "explanation": "If you cannot help someone without hurting another person, the outcome is Pareto efficient even if very unequal.",
            "options": [
              "Every Pareto-efficient outcome is fair",
              "Every Nash equilibrium is Pareto efficient",
              "An outcome can be unequal and still be Pareto efficient",
              "Only equal payoffs are Pareto efficient"
            ]
          },
          "pitfall": "Common mistake: Pareto efficiency means equality. Correction: Pareto efficiency only forbids wasting gains that help someone at zero cost to others."
        },
        {
          "id": "deep-games-05",
          "title": "Existence, multiplicity and equilibrium selection",
          "objective": "Explain why coordination games have multiple equilibria and describe selection ideas such as payoff dominance and risk dominance.",
          "whyItMatters": "When two pure equilibria exist, math alone doesn't tell players which one they'll land on—conventions, communication and risk tolerance decide.",
          "prerequisiteConcepts": [
            "deep-games-03: Pure Nash equilibrium"
          ],
          "intuition": "In the Stag Hunt, both (Stag, Stag) = (4, 4) and (Hare, Hare) = (2, 2) are pure Nash equilibria. One pays more if you trust your partner; the other is safer if you doubt them.",
          "analogy": "Agreeing which side of a narrow hallway to walk on—both choices are stable once coordinated.",
          "analogyLimit": "Nash equilibrium identifies stable targets; it does not magically enforce coordination.",
          "concept": "Multiple equilibria require selection criteria: payoff dominance picks the equilibrium giving higher payoffs to all; risk dominance (Harsanyi–Selten) picks the equilibrium safer against strategic uncertainty about what the partner will do.",
          "vocabulary": [
            {
              "term": "Payoff dominant",
              "meaning": "An equilibrium that Pareto dominates all other equilibria."
            },
            {
              "term": "Risk dominant",
              "meaning": "An equilibrium that is safer against partner errors or uncertainty."
            }
          ],
          "sections": [
            {
              "heading": "Nash's theorem preview",
              "explanation": "Every finite normal-form game has at least one Nash equilibrium—if we allow randomized (mixed) strategies, taught next in `deep-mixed`!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Stag Hunt: (S,S)=(4,4), (S,H)=(0,3), (H,S)=(3,0), (H,H)=(2,2). Which equilibrium is payoff dominant?",
              "reasoning": [
                "Compare equilibria (4,4) vs (2,2): 4 > 2 for both players."
              ],
              "answer": "(Stag, Stag) = (4, 4) is payoff dominant.",
              "interpretation": "Yet players sometimes play (Hare, Hare) if they fear their partner might play Hare!"
            }
          ],
          "guidedPractice": {
            "prompt": "Why does cheap-talk communication ('I'm playing Stag!') help in Stag Hunt but fail in Prisoner's Dilemma?",
            "hints": [
              "In which game do you want to keep your promise if believed?"
            ],
            "solution": [
              "In Stag Hunt, if believed, keeping your promise gives 4 > 3! In Prisoner's Dilemma, breaking it gives 5 > 3."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "In a game with two Nash equilibria (4, 4) and (2, 2), (4, 4) is:",
              "options": [
                "Strictly dominated",
                "Payoff dominant",
                "Pareto inefficient",
                "Always guaranteed"
              ],
              "answer": 1,
              "explanation": "(4, 4) Pareto dominates (2, 2), making it payoff dominant—though coordination can still fail."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A game with two equilibria has a unique prediction.",
              "correction": "History, focal points, and risk dominance shape which equilibrium actually emerges."
            }
          ],
          "summary": [
            "Payoff dominance favors mutual gain; risk dominance favors safety against partner mistakes."
          ],
          "masteryChecklist": [
            "I can distinguish payoff dominance from risk dominance in a coordination game."
          ],
          "labConnections": [
            "Game Lab",
            "Mixed Strategy Lab"
          ],
          "derivation": [
            "Compare equilibria (4,4) vs (2,2): 4 > 2 for both players."
          ],
          "worked": {
            "question": "Stag Hunt: (S,S)=(4,4), (S,H)=(0,3), (H,S)=(3,0), (H,H)=(2,2). Which equilibrium is payoff dominant?",
            "steps": [
              "Compare equilibria (4,4) vs (2,2): 4 > 2 for both players."
            ],
            "answer": "(Stag, Stag) = (4, 4) is payoff dominant."
          },
          "exercise": {
            "type": "choice",
            "prompt": "In a game with two Nash equilibria (4, 4) and (2, 2), (4, 4) is:",
            "answer": 1,
            "explanation": "(4, 4) Pareto dominates (2, 2), making it payoff dominant—though coordination can still fail.",
            "options": [
              "Strictly dominated",
              "Payoff dominant",
              "Pareto inefficient",
              "Always guaranteed"
            ]
          },
          "pitfall": "Common mistake: A game with two equilibria has a unique prediction. Correction: History, focal points, and risk dominance shape which equilibrium actually emerges."
        }
      ],
      "conceptMap": [
        "Normal Form G=(N, Aᵢ, uᵢ) -> Dominance & IESDS -> Best Responses & Pure NE -> Pareto Efficiency vs Social Welfare -> Multiplicity & Selection"
      ],
      "glossary": [
        {
          "term": "IESDS",
          "meaning": "Iterated elimination of strictly dominated strategies."
        },
        {
          "term": "Pareto efficient",
          "meaning": "No one can gain without someone else losing."
        }
      ],
      "notationSheet": [
        {
          "symbol": "a₋ᵢ",
          "meaning": "Actions of all players except player i"
        },
        {
          "symbol": "BRᵢ(a₋ᵢ)",
          "meaning": "Player i's best-response set"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "choice",
          "prompt": "If an outcome is a pure Nash equilibrium, it MUST be:",
          "options": [
            "Pareto efficient",
            "Unilaterally stable",
            "Equal for both players"
          ],
          "answer": 1,
          "explanation": "Nash equilibrium guarantees unilateral stability only—not efficiency or fairness."
        }
      ],
      "caseStudy": {
        "title": "Two telecom firms choosing network standards",
        "scenario": "Matching on Standard A gives (90, 90), matching on B gives (70, 70), mismatching gives (0, 0).",
        "analysis": "Two pure equilibria exist. Standard A is payoff dominant, yet legacy habits can trap firms at B without coordination.",
        "takeaway": "Finding equilibria is only half the work—institutions and communication decide which one happens."
      },
      "bridge": "Advance to `deep-mixed` to solve games with no pure Nash equilibrium, or `deep-sequential` to add turn-taking."
    },
    {
      "id": "deep-mixed",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Mixed strategies and finite bimatrix games",
      "intro": "Learn why randomization requires indifference, derive 2×2 mixed Nash equilibria step by step, solve rectangular games via support enumeration, and spot degeneracy and correlated equilibria.",
      "prerequisites": "Complete `deep-games`, `starter-probability` and `starter-math` (linear equations).",
      "prerequisiteIds": [
        "deep-games",
        "starter-probability",
        "starter-math"
      ],
      "requiredKnowledge": [
        "Expected value E[X]",
        "Solving ax + b = c",
        "Pure Nash equilibrium"
      ],
      "whyThisComesNext": "Pure strategies alone fail in competitive games like penalty kicks or pricing cycles. Mixed strategies guarantee equilibrium existence in every finite game.",
      "outcomes": [
        "Explain the indifference principle behind mixed Nash equilibria",
        "Derive the exact mixing probabilities (p, q) in any 2×2 game",
        "Apply support enumeration to small rectangular games",
        "Recognize degeneracy and verify candidate equilibria numerically",
        "Contrast mixed Nash equilibrium with correlated equilibrium"
      ],
      "nextCourseIds": [
        "deep-bayesian-games",
        "deep-evolution"
      ],
      "units": [
        {
          "id": "deep-mixed-01",
          "title": "Why equilibrium randomization requires indifference",
          "objective": "Explain why Player 1 chooses mixing probability p to make PLAYER 2 indifferent—not Player 1!",
          "whyItMatters": "This is the single most surprising and most frequently misunderstood rule in game theory.",
          "prerequisiteConcepts": [
            "deep-games-03: Pure Nash equilibrium",
            "starter-probability-03: Expected value"
          ],
          "intuition": "Suppose a goalkeeper knows you shoot Left 90% of the time. They will dive Left 100% of the time! To stay unpredictable, YOU pick your mix p so the goalkeeper gets the *exact same expected payoff* diving Left vs. Right—making them indifferent!",
          "analogy": "Mixing pitches in baseball so the batter can't profitably guess fastball every time.",
          "analogyLimit": "You do not randomize to beat the opponent directly; you randomize to stop them from exploiting you.",
          "concept": "In a mixed Nash equilibrium, any pure action played with positive probability must yield the SAME highest expected payoff against the opponent's mixed strategy. Otherwise the player would drop the lower-paying action.",
          "vocabulary": [
            {
              "term": "Mixed strategy",
              "meaning": "A probability distribution over a player's pure actions."
            },
            {
              "term": "Support",
              "meaning": "The subset of actions played with strictly positive probability."
            }
          ],
          "sections": [
            {
              "heading": "The golden cross-rule",
              "explanation": "Solve for Row's mix p using Column's indifference equation. Solve for Column's mix q using Row's indifference equation."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If Row plays Top with p=0.5 in Matching Pennies, what does Column earn from Heads vs Tails?",
              "reasoning": [
                "Payoffs: (H,H)=(1,−1), (H,T)=(−1,1), (T,H)=(−1,1), (T,T)=(1,−1).",
                "Col Heads: 0.5(−1) + 0.5(1) = 0. Col Tails: 0.5(1) + 0.5(−1) = 0."
              ],
              "answer": "Both give 0—Column is indifferent!",
              "interpretation": "Because Column is indifferent, Column is willing to mix too!"
            }
          ],
          "guidedPractice": {
            "prompt": "Why can't Row mix (0.5, 0.5) if Top gives EV = 4 and Bottom gives EV = 2?",
            "hints": [
              "Would a rational player keep putting 50% on Bottom?"
            ],
            "solution": [
              "No! Row would shift 100% to Top to earn 4 instead of 3."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "In a 2×2 mixed equilibrium, HOW do you find Row's mixing probability p?",
              "options": [
                "Set Row's two expected payoffs equal to each other",
                "Set Column's two expected payoffs equal to each other",
                "Always pick p = 0.5",
                "Maximize p + q"
              ],
              "answer": 1,
              "explanation": "Row's mix p must make Column indifferent between Column's two actions so Column is willing to mix."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Compute p from Row's own payoffs.",
              "correction": "Always flip: p makes Column indifferent; q makes Row indifferent!"
            }
          ],
          "summary": [
            "Every action in support must tie for best expected payoff.",
            "p comes from Column's indifference; q comes from Row's."
          ],
          "masteryChecklist": [
            "I can explain why p is solved from Column's payoffs."
          ],
          "labConnections": [
            "Mixed Strategy Lab"
          ],
          "derivation": [
            "Payoffs: (H,H)=(1,−1), (H,T)=(−1,1), (T,H)=(−1,1), (T,T)=(1,−1).",
            "Col Heads: 0.5(−1) + 0.5(1) = 0. Col Tails: 0.5(1) + 0.5(−1) = 0."
          ],
          "worked": {
            "question": "If Row plays Top with p=0.5 in Matching Pennies, what does Column earn from Heads vs Tails?",
            "steps": [
              "Payoffs: (H,H)=(1,−1), (H,T)=(−1,1), (T,H)=(−1,1), (T,T)=(1,−1).",
              "Col Heads: 0.5(−1) + 0.5(1) = 0. Col Tails: 0.5(1) + 0.5(−1) = 0."
            ],
            "answer": "Both give 0—Column is indifferent!"
          },
          "exercise": {
            "type": "choice",
            "prompt": "In a 2×2 mixed equilibrium, HOW do you find Row's mixing probability p?",
            "answer": 1,
            "explanation": "Row's mix p must make Column indifferent between Column's two actions so Column is willing to mix.",
            "options": [
              "Set Row's two expected payoffs equal to each other",
              "Set Column's two expected payoffs equal to each other",
              "Always pick p = 0.5",
              "Maximize p + q"
            ]
          },
          "pitfall": "Common mistake: Compute p from Row's own payoffs. Correction: Always flip: p makes Column indifferent; q makes Row indifferent!"
        },
        {
          "id": "deep-mixed-02",
          "title": "Deriving the 2×2 mixed equilibrium",
          "objective": "Solve algebraically for both players' exact mixing probabilities (p, q) and verify both lie strictly in (0, 1).",
          "whyItMatters": "Once you can solve one 2×2 game by hand, you understand what every mixed-strategy solver computes internally.",
          "prerequisiteConcepts": [
            "deep-mixed-01: Indifference principle",
            "starter-math-05: Solving equations"
          ],
          "intuition": "Write Row's expected payoff for Top and Bottom as simple expressions in q. Set them equal. Solve the one-line equation for q!",
          "analogy": "Finding the balance point of a seesaw.",
          "analogyLimit": "If the algebra outputs q = 1.4 or q = −0.2, that is NOT a valid probability—no completely mixed equilibrium exists.",
          "concept": "Let Row play Top with probability p and Column play Left with probability q. Set EU₁(Top, q) = EU₁(Bottom, q) to find q, and EU₂(p, Left) = EU₂(p, Right) to find p.",
          "vocabulary": [
            {
              "term": "Valid probability",
              "meaning": "A number satisfying 0 < p < 1 for a strictly mixed strategy."
            }
          ],
          "sections": [
            {
              "heading": "Check your work by plugging back in",
              "explanation": "Substitute q = 0.25 back into BOTH Top and Bottom EVs. If they don't match exactly, you made an arithmetic slip."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Row's payoffs: Top = (4, 1), Bottom = (2, 3). Find q that makes Row indifferent.",
              "reasoning": [
                "EU(Top) = 4q + 1(1−q) = 3q + 1.",
                "EU(Bottom) = 2q + 3(1−q) = 3 − q.",
                "Set equal: 3q + 1 = 3 − q -> 4q = 2 -> q = 0.5.",
                "Check: Top = 3(0.5)+1 = 2.5. Bottom = 3−0.5 = 2.5 ✓."
              ],
              "answer": "q = 0.5",
              "interpretation": "Both rows earn 2.5 when Column mixes 50/50."
            }
          ],
          "guidedPractice": {
            "prompt": "Row payoffs: Top = (2, 0), Bottom = (0, 6). Solve for q.",
            "hints": [
              "Set 2q = 6(1 − q)."
            ],
            "solution": [
              "2q = 6 − 6q -> 8q = 6 -> q = 0.75."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Row payoffs are Top = (4, 0) and Bottom = (0, 1). What probability q on Left makes Row indifferent?",
              "answer": 0.2,
              "tolerance": 0.005,
              "explanation": "4q = 1(1 − q) -> 5q = 1 -> q = 0.20."
            }
          ],
          "misconceptions": [
            {
              "misconception": "If q comes out to 1.2, round it down to 1.0.",
              "correction": "q outside [0, 1] means NO interior mixed equilibrium exists with that support."
            }
          ],
          "summary": [
            "Write EU(Top)=EU(Bottom), solve for q, verify 0 < q < 1, plug back in to check."
          ],
          "masteryChecklist": [
            "I can derive (p, q) for any 2×2 bimatrix game."
          ],
          "labConnections": [
            "Mixed Strategy Lab"
          ],
          "derivation": [
            "Expand: aq + b − bq = cq + d − dq.",
            "Group q terms: (a − b − c + d)·q = d − b.",
            "Solve: q = (d − b) / (a − b − c + d)."
          ],
          "worked": {
            "question": "Row's payoffs: Top = (4, 1), Bottom = (2, 3). Find q that makes Row indifferent.",
            "steps": [
              "EU(Top) = 4q + 1(1−q) = 3q + 1.",
              "EU(Bottom) = 2q + 3(1−q) = 3 − q.",
              "Set equal: 3q + 1 = 3 − q -> 4q = 2 -> q = 0.5.",
              "Check: Top = 3(0.5)+1 = 2.5. Bottom = 3−0.5 = 2.5 ✓."
            ],
            "answer": "q = 0.5"
          },
          "exercise": {
            "type": "number",
            "prompt": "Row payoffs are Top = (4, 0) and Bottom = (0, 1). What probability q on Left makes Row indifferent?",
            "answer": 0.2,
            "explanation": "4q = 1(1 − q) -> 5q = 1 -> q = 0.20.",
            "tolerance": 0.005
          },
          "pitfall": "Common mistake: If q comes out to 1.2, round it down to 1.0. Correction: q outside [0, 1] means NO interior mixed equilibrium exists with that support.",
          "equations": [
            {
              "expression": "EU₁(Top) = EU₁(Bottom)   =>   a·q + b·(1−q) = c·q + d·(1−q)",
              "questionAnswered": "What probability q by Column makes Row indifferent between Top and Bottom?",
              "symbolDefinitions": [
                {
                  "symbol": "a, b",
                  "meaning": "Row's payoffs in Top row (vs Left, vs Right)",
                  "unit": "payoff"
                },
                {
                  "symbol": "c, d",
                  "meaning": "Row's payoffs in Bottom row (vs Left, vs Right)",
                  "unit": "payoff"
                }
              ],
              "derivation": [
                "Expand: aq + b − bq = cq + d − dq.",
                "Group q terms: (a − b − c + d)·q = d − b.",
                "Solve: q = (d − b) / (a − b − c + d)."
              ],
              "workedSubstitution": [
                "Top: (3, 0), Bottom: (0, 1). Set 3q = 1 − q -> 4q = 1 -> q = 0.25."
              ],
              "interpretation": "Column must play Left 25% of the time (Right 75%) to keep Row indifferent.",
              "assumptions": [
                "Denominator (a − b − c + d) ≠ 0 and 0 < q < 1."
              ],
              "limitations": [
                "Always double-check q ∈ (0, 1) after solving!"
              ]
            }
          ],
          "equation": "EU₁(Top) = EU₁(Bottom)   =>   a·q + b·(1−q) = c·q + d·(1−q)"
        },
        {
          "id": "deep-mixed-03",
          "title": "Supports and enumeration in rectangular games",
          "objective": "Understand support enumeration for m×n bimatrix games and why unequal support sizes can occur in degenerate games.",
          "whyItMatters": "Real games often have 3 or 4 actions per player. Support enumeration is the exact algorithm STRATOS uses to find mixed equilibria.",
          "prerequisiteConcepts": [
            "deep-mixed-02: 2×2 mixed equilibrium"
          ],
          "intuition": "Instead of guessing probabilities across all actions at once, pick a small subset (support) of actions each player might mix over, solve the indifference equations, and check that NO unused action beats them!",
          "analogy": "Testing different combinations of keys on a keyring to see which set unlocks the door.",
          "analogyLimit": "Support enumeration grows exponentially with action count—best suited for small-to-medium games.",
          "concept": "For candidate supports (S₁, S₂): (1) every action in Sᵢ must earn equal expected payoff, (2) every action outside Sᵢ must earn ≤ that payoff, and (3) all mixing probabilities are ≥ 0 and sum to 1.",
          "vocabulary": [
            {
              "term": "Support enumeration",
              "meaning": "Systematically testing candidate active action sets to find all mixed Nash equilibria."
            },
            {
              "term": "Rectangular game",
              "meaning": "A bimatrix game where m ≠ n (players have different numbers of actions)."
            }
          ],
          "sections": [
            {
              "heading": "Check the unused actions!",
              "explanation": "Solving indifference inside S₁ and S₂ is NOT enough—you must verify that actions outside the support do not earn strictly MORE."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A 2×3 game has candidate supports of size 2×2 yielding EV = 3.0 for Row. Column's unused 3rd action gives Column 5.0 vs 2.0 on active actions. Valid equilibrium?",
              "reasoning": [
                "Column would immediately deviate to the 3rd action (5.0 > 2.0)!"
              ],
              "answer": "No—fails the off-support best-response check.",
              "interpretation": "Always check every excluded action before accepting a solution."
            }
          ],
          "guidedPractice": {
            "prompt": "How many non-empty subsets exist for a player with 3 actions?",
            "hints": [
              "2³ − 1."
            ],
            "solution": [
              "7 non-empty supports."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "After solving indifference equations on candidate supports (S₁, S₂), what MUST you still verify?",
              "options": [
                "That probabilities are non-negative, sum to 1, AND no off-support action earns strictly more",
                "Nothing—indifference is always sufficient",
                "That S₁ and S₂ have size 2",
                "That both players earn equal totals"
              ],
              "answer": 0,
              "explanation": "A valid Nash equilibrium requires valid probabilities AND zero profitable deviations to actions outside the support."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Ignore actions outside the chosen support.",
              "correction": "An unused action with strictly higher EV destroys the equilibrium immediately."
            }
          ],
          "summary": [
            "Three checks: equal EV on support, ≤ EV off support, valid probabilities."
          ],
          "masteryChecklist": [
            "I know all three conditions tested by support enumeration."
          ],
          "labConnections": [
            "Mixed Strategy Lab"
          ],
          "derivation": [
            "Column would immediately deviate to the 3rd action (5.0 > 2.0)!"
          ],
          "worked": {
            "question": "A 2×3 game has candidate supports of size 2×2 yielding EV = 3.0 for Row. Column's unused 3rd action gives Column 5.0 vs 2.0 on active actions. Valid equilibrium?",
            "steps": [
              "Column would immediately deviate to the 3rd action (5.0 > 2.0)!"
            ],
            "answer": "No—fails the off-support best-response check."
          },
          "exercise": {
            "type": "choice",
            "prompt": "After solving indifference equations on candidate supports (S₁, S₂), what MUST you still verify?",
            "answer": 0,
            "explanation": "A valid Nash equilibrium requires valid probabilities AND zero profitable deviations to actions outside the support.",
            "options": [
              "That probabilities are non-negative, sum to 1, AND no off-support action earns strictly more",
              "Nothing—indifference is always sufficient",
              "That S₁ and S₂ have size 2",
              "That both players earn equal totals"
            ]
          },
          "pitfall": "Common mistake: Ignore actions outside the chosen support. Correction: An unused action with strictly higher EV destroys the equilibrium immediately."
        },
        {
          "id": "deep-mixed-04",
          "title": "Degeneracy, continua and numerical checks",
          "objective": "Recognize degenerate games where ties create whole line segments (continua) of Nash equilibria and verify solutions with a residual check.",
          "whyItMatters": "Floating-point solvers can report approximate answers; checking the best-response gap confirms whether a solution is truly an equilibrium.",
          "prerequisiteConcepts": [
            "deep-mixed-03: Support enumeration"
          ],
          "intuition": "In a non-degenerate game, equilibria are isolated dots. In a degenerate game (with ties), equilibria can stretch into an entire connected line segment of valid mixes.",
          "analogy": "A coin landing on its edge creates delicate ties.",
          "analogyLimit": "Small numerical rounding errors (e.g. 1e−12) are normal; large gaps (e.g. 0.05) mean failure.",
          "concept": "A bimatrix game is degenerate if some mixed strategy of support size k has more than k pure best responses. Equilibrium quality is checked via maximum unilateral regret (deviation gain): ε = maxᵢ [maxₐ uᵢ(a, σ₋ᵢ) − uᵢ(σᵢ, σ₋ᵢ)]. Exact Nash has ε = 0.",
          "vocabulary": [
            {
              "term": "Degenerate game",
              "meaning": "A game with extra best-response ties, often producing continua of equilibria."
            },
            {
              "term": "Deviation gap (ε)",
              "meaning": "Largest gain any player could earn by switching away from the candidate strategy."
            }
          ],
          "sections": [
            {
              "heading": "Trust the residual, not the label",
              "explanation": "When verifying any solver result, inspect the deviation gap ε. If ε < 10⁻⁶, the strategy is essentially an exact Nash equilibrium."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A candidate earns 2.00 for Row, while Row's best alternative earns 2.04. What is Row's deviation gap?",
              "reasoning": [
                "ε = 2.04 − 2.00 = 0.04."
              ],
              "answer": "0.04 (not an exact equilibrium)",
              "interpretation": "Row still has a 0.04 incentive to switch."
            }
          ],
          "guidedPractice": {
            "prompt": "What deviation gap ε corresponds to an exact Nash equilibrium?",
            "hints": [
              "No player can gain anything by switching."
            ],
            "solution": [
              "ε = 0."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Player 1 earns 3.15 under a candidate mix, and Player 1's best pure response earns 3.25. What is the deviation gap?",
              "answer": 0.1,
              "tolerance": 0.001,
              "explanation": "3.25 − 3.15 = 0.10."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Every finite game has only finitely many Nash equilibria.",
              "correction": "Degenerate games can have infinitely many (a continuum) of equilibria."
            }
          ],
          "summary": [
            "Deviation gap ε measures closeness to exact Nash equilibrium (ε = 0)."
          ],
          "masteryChecklist": [
            "I know how to verify a mixed equilibrium numerically via deviation gap."
          ],
          "labConnections": [
            "Mixed Strategy Lab"
          ],
          "derivation": [
            "ε = 2.04 − 2.00 = 0.04."
          ],
          "worked": {
            "question": "A candidate earns 2.00 for Row, while Row's best alternative earns 2.04. What is Row's deviation gap?",
            "steps": [
              "ε = 2.04 − 2.00 = 0.04."
            ],
            "answer": "0.04 (not an exact equilibrium)"
          },
          "exercise": {
            "type": "number",
            "prompt": "Player 1 earns 3.15 under a candidate mix, and Player 1's best pure response earns 3.25. What is the deviation gap?",
            "answer": 0.1,
            "explanation": "3.25 − 3.15 = 0.10.",
            "tolerance": 0.001
          },
          "pitfall": "Common mistake: Every finite game has only finitely many Nash equilibria. Correction: Degenerate games can have infinitely many (a continuum) of equilibria."
        },
        {
          "id": "deep-mixed-05",
          "title": "Correlated equilibrium and coordination devices",
          "objective": "Explain how a shared signal (like a traffic light) achieves better outcomes than independent mixing without breaking incentives.",
          "whyItMatters": "Correlated equilibria can beat mixed Nash equilibria in expected payoff AND are fast to compute via linear programming.",
          "prerequisiteConcepts": [
            "deep-mixed-02: Mixed Nash equilibrium",
            "starter-optimization-05: LP solvers"
          ],
          "intuition": "Think of a traffic light at an intersection. It recommends 'Go' to one street and 'Wait' to the other. Nobody wants to disobey 'Wait' because they know the other street got 'Go'!",
          "analogy": "A neutral referee whispering coordinated private recommendations to each player.",
          "analogyLimit": "The referee does not need force—recommendations must be *self-enforcing* (obeying beats disobeying).",
          "concept": "A correlated equilibrium is a joint probability distribution over action profiles such that, given any recommended action, each player maximizes expected payoff by obeying the recommendation.",
          "vocabulary": [
            {
              "term": "Correlated equilibrium",
              "meaning": "A joint recommendation distribution where no player wants to disobey their private signal."
            }
          ],
          "sections": [
            {
              "heading": "Why it beats independent mixing",
              "explanation": "In Chicken (both yield/yield or crash/crash), a fair traffic light avoids crashes completely—scoring higher for both players than any independent mixed Nash equilibrium."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Why is a traffic light a correlated equilibrium?",
              "reasoning": [
                "If your light is Red, you know the cross street is Green—running Red causes a crash. Obeying is a best response!"
              ],
              "answer": "Every player maximizes payoff by following their signal given what the signal implies about the other.",
              "interpretation": "Every Nash equilibrium is a special case of a correlated equilibrium (with independent signals)."
            }
          ],
          "guidedPractice": {
            "prompt": "Does a correlated equilibrium require a police officer to enforce obedience?",
            "hints": [
              "Think about why you stop at a red light even late at night when a cross car has green."
            ],
            "solution": [
              "No—self-interest makes obeying the recommendation optimal given the other driver's signal."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "How does a correlated equilibrium differ from a mixed Nash equilibrium?",
              "options": [
                "It requires players to ignore their payoffs",
                "It allows players' actions to be coordinated by a shared signal/device",
                "It never achieves higher payoffs than mixed Nash",
                "It only works in zero-sum games"
              ],
              "answer": 1,
              "explanation": "Shared signals correlate players' moves, eliminating wasted mismatches like crashes."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Correlated equilibrium requires binding contracts.",
              "correction": "It is self-enforcing: obeying is each player's own best response."
            }
          ],
          "summary": [
            "Correlated equilibrium uses self-enforcing signals (like traffic lights).",
            "Every Nash equilibrium is a correlated equilibrium."
          ],
          "masteryChecklist": [
            "I can explain why a traffic light is a correlated equilibrium."
          ],
          "labConnections": [
            "Mixed Strategy Lab"
          ],
          "derivation": [
            "If your light is Red, you know the cross street is Green—running Red causes a crash. Obeying is a best response!"
          ],
          "worked": {
            "question": "Why is a traffic light a correlated equilibrium?",
            "steps": [
              "If your light is Red, you know the cross street is Green—running Red causes a crash. Obeying is a best response!"
            ],
            "answer": "Every player maximizes payoff by following their signal given what the signal implies about the other."
          },
          "exercise": {
            "type": "choice",
            "prompt": "How does a correlated equilibrium differ from a mixed Nash equilibrium?",
            "answer": 1,
            "explanation": "Shared signals correlate players' moves, eliminating wasted mismatches like crashes.",
            "options": [
              "It requires players to ignore their payoffs",
              "It allows players' actions to be coordinated by a shared signal/device",
              "It never achieves higher payoffs than mixed Nash",
              "It only works in zero-sum games"
            ]
          },
          "pitfall": "Common mistake: Correlated equilibrium requires binding contracts. Correction: It is self-enforcing: obeying is each player's own best response."
        }
      ],
      "conceptMap": [
        "Indifference Principle -> 2×2 Algebra -> Support Enumeration -> Degeneracy & Residuals -> Correlated Equilibrium"
      ],
      "glossary": [
        {
          "term": "Support",
          "meaning": "Actions played with strictly positive probability."
        },
        {
          "term": "Correlated equilibrium",
          "meaning": "Self-enforcing joint recommendation distribution."
        }
      ],
      "notationSheet": [
        {
          "symbol": "p, q",
          "meaning": "Mixing probabilities of Row and Column"
        },
        {
          "symbol": "ε",
          "meaning": "Maximum deviation gap (0 at exact Nash)"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "Row payoffs: Top = (3, 0), Bottom = (0, 1). Find q so Row is indifferent.",
          "answer": 0.25,
          "tolerance": 0.005,
          "explanation": "3q = 1(1−q) -> 4q = 1 -> q = 0.25."
        }
      ],
      "caseStudy": {
        "title": "Penalty kick direction mix",
        "scenario": "A striker and keeper choose Left vs Right simultaneously with asymmetric scoring chances.",
        "analysis": "Setting the keeper's expected save rates equal gives the striker's optimal mix—often slightly favoring the striker's *weaker* side to keep the keeper honest!",
        "takeaway": "Optimal mixing balances the opponent's incentives, not your own raw strengths."
      },
      "bridge": "Next, explore `deep-bayesian-games` to handle players with private information, or `deep-evolution` to see population dynamics."
    },
    {
      "id": "deep-bayesian-games",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Bayesian games: types, beliefs and incomplete information",
      "intro": "Model strategic interactions where players hold private information (costs, values, strengths) using types, joint priors, conditional beliefs, Bayesian Nash equilibrium and signaling.",
      "prerequisites": "Complete `deep-games` and `starter-probability` (conditional probability & Bayes).",
      "prerequisiteIds": [
        "deep-games",
        "starter-probability"
      ],
      "requiredKnowledge": [
        "Conditional probability P(A|B)",
        "Expected value",
        "Best responses and Nash equilibrium"
      ],
      "whyThisComesNext": "In real life you rarely know your opponent's exact payoffs. Bayesian games let you analyze negotiations, auctions and competition under private information.",
      "outcomes": [
        "Clearly distinguish Bayesian games from Bayesian statistical inference",
        "Specify type spaces, joint priors and conditional beliefs",
        "Compute interim expected utility for each player type",
        "Identify pure Bayesian Nash equilibria (type-contingent strategies)",
        "Tell separating, pooling and semi-separating signaling apart"
      ],
      "nextCourseIds": [
        "deep-mechanisms",
        "deep-bayes"
      ],
      "units": [
        {
          "id": "deep-bayesian-games-01",
          "title": "Types and Bayesian game primitives",
          "objective": "Model private information as player 'types' and distinguish a Bayesian game from Bayesian inference.",
          "whyItMatters": "Many beginners mix up 'updating beliefs about data' (Bayesian inference) with 'playing against an opponent whose payoffs are secret' (Bayesian games).",
          "prerequisiteConcepts": [
            "deep-games-01: Normal form games"
          ],
          "intuition": "Think of Nature dealing a secret card (High cost vs Low cost) to your competitor before the game starts. You don't see their card—you only know the deck odds.",
          "analogy": "Poker: everyone knows the deck, but each player sees only their own cards (their type).",          "analogyLimit": "Unlike poker cards, a 'type' represents private payoffs, abilities, or beliefs about the world.",
          "concept": "A Bayesian game adds a type set Tᵢ for each player, a joint prior p(t₁,...,tₙ) over type profiles, and payoff functions uᵢ(a, t) that depend on actions AND types. Each player learns their own type tᵢ before choosing an action. Contrast: Bayesian *inference* updates beliefs about Nature; a Bayesian *game* solves strategic equilibrium across informed players.",
          "vocabulary": [
            {
              "term": "Type (tᵢ)",
              "meaning": "A player's private information (e.g., High valuation vs Low valuation)."
            },
            {
              "term": "Bayesian game",
              "meaning": "A strategic game where at least one player has private information about payoffs or types."
            }
          ],
          "sections": [
            {
              "heading": "Bayesian game vs. Bayesian inference",
              "explanation": "Inference = one mind updating P(H|E) from passive clues. Bayesian game = multiple minds choosing strategies where clues themselves may be strategically chosen!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A rival firm knows if its cost is Low or High, while you only know P(Low)=0.6, P(High)=0.4. Who has multiple types?",
              "reasoning": [
                "The rival has 2 private types {Low, High}. You have 1 type (no private info)."
              ],
              "answer": "The rival has 2 types; you have 1 type.",
              "interpretation": "A strategy for the rival is a pair of moves: (move if Low, move if High)."
            }
          ],
          "guidedPractice": {
            "prompt": "If a player has 2 types and 2 actions, how many pure type-contingent strategies does that player have?",
            "hints": [
              "Pick an action for Type 1 AND an action for Type 2."
            ],
            "solution": [
              "2 × 2 = 4 pure strategies."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What distinguishes a Bayesian game from Bayesian statistical inference?",
              "options": [
                "Bayesian games do not use probabilities",
                "Bayesian games involve multiple strategic players holding private types",
                "Bayesian inference uses payoff matrices",
                "They are identical terms"
              ],
              "answer": 1,
              "explanation": "Inference updates beliefs about a passive state; Bayesian games model strategic interaction with private information."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Bayesian game means 'running Bayes' rule on a dataset.'",
              "correction": "It is a multi-player game with private types and strategic equilibrium."
            }
          ],
          "summary": [
            "Type = private information.",
            "Strategy specifies one action for each possible type."
          ],
          "masteryChecklist": [
            "I can define types and explain Bayesian games vs Bayesian inference."
          ],
          "labConnections": [
            "Bayesian Game Lab"
          ],
          "derivation": [
            "The rival has 2 private types {Low, High}. You have 1 type (no private info)."
          ],
          "worked": {
            "question": "A rival firm knows if its cost is Low or High, while you only know P(Low)=0.6, P(High)=0.4. Who has multiple types?",
            "steps": [
              "The rival has 2 private types {Low, High}. You have 1 type (no private info)."
            ],
            "answer": "The rival has 2 types; you have 1 type."
          },
          "exercise": {
            "type": "choice",
            "prompt": "What distinguishes a Bayesian game from Bayesian statistical inference?",
            "answer": 1,
            "explanation": "Inference updates beliefs about a passive state; Bayesian games model strategic interaction with private information.",
            "options": [
              "Bayesian games do not use probabilities",
              "Bayesian games involve multiple strategic players holding private types",
              "Bayesian inference uses payoff matrices",
              "They are identical terms"
            ]
          },
          "pitfall": "Common mistake: Bayesian game means 'running Bayes' rule on a dataset.' Correction: It is a multi-player game with private types and strategic equilibrium."
        },
        {
          "id": "deep-bayesian-games-02",
          "title": "Joint priors and conditional beliefs",
          "objective": "Compute a player's conditional belief P(t₋ᵢ | tᵢ) from a joint prior table.",
          "whyItMatters": "When types are correlated, knowing your own card immediately tells you something about the opponent's card!",
          "prerequisiteConcepts": [
            "starter-probability-04: Conditional probability"
          ],
          "intuition": "If two neighboring farmers share the same regional weather, knowing YOUR harvest is bad shifts your belief that your neighbor's harvest is bad too.",
          "analogy": "Seeing your own poker card reduces the count of that card left in the deck.",
          "analogyLimit": "If types are independent, P(t₋ᵢ | tᵢ) simply equals the marginal prior P(t₋ᵢ).",
          "concept": "From a joint prior p(t₁, t₂), Player 1 of type t₁ forms conditional beliefs p(t₂ | t₁) = p(t₁, t₂) / Σ_{t₂'} p(t₁, t₂').",
          "vocabulary": [
            {
              "term": "Joint prior",
              "meaning": "Probability table over every combination (t₁, t₂) of players' types."
            },
            {
              "term": "Interim belief",
              "meaning": "A player's updated belief about others' types right after seeing their own type."
            }
          ],
          "sections": [
            {
              "heading": "Check that conditional beliefs sum to 1",
              "explanation": "For each fixed type t₁, the probabilities p(t₂ | t₁) across all opponent types t₂ must add to 1.0."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Joint prior: (H,H)=0.3, (H,L)=0.2, (L,H)=0.1, (L,L)=0.4. Find P(t₂=H | t₁=H).",
              "reasoning": [
                "P(t₁=H) = 0.3 + 0.2 = 0.5.",
                "P(t₂=H | t₁=H) = 0.3 / 0.5 = 0.6."
              ],
              "answer": "0.6 (60%)",
              "interpretation": "Conditional belief divides the cell by its row sum."
            }
          ],
          "guidedPractice": {
            "prompt": "Using the same table, find P(t₂=L | t₁=L).",
            "hints": [
              "Row sum for L is 0.1 + 0.4 = 0.5."
            ],
            "solution": [
              "0.4 / 0.5 = 0.8 (80%)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Given joint prior (H,H)=0.4, (H,L)=0.1, (L,H)=0.1, (L,L)=0.4, what is P(t₂=H | t₁=H)?",
              "answer": 0.8,
              "tolerance": 0.005,
              "explanation": "0.4 / (0.4 + 0.1) = 0.4 / 0.5 = 0.8."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Use raw joint probability 0.4 instead of dividing by row sum 0.5.",
              "correction": "Always normalize by dividing by p(t₁) so your conditional beliefs sum to 1."
            }
          ],
          "summary": [
            "p(t₂ | t₁) = p(t₁, t₂) / p(t₁).",
            "Always verify each type's conditional beliefs sum to 1."
          ],
          "masteryChecklist": [
            "I can compute interim conditional beliefs from a joint prior table."
          ],
          "labConnections": [
            "Bayesian Game Lab"
          ],
          "derivation": [
            "Standard conditional probability restricted to my observed row t₁."
          ],
          "worked": {
            "question": "Joint prior: (H,H)=0.3, (H,L)=0.2, (L,H)=0.1, (L,L)=0.4. Find P(t₂=H | t₁=H).",
            "steps": [
              "P(t₁=H) = 0.3 + 0.2 = 0.5.",
              "P(t₂=H | t₁=H) = 0.3 / 0.5 = 0.6."
            ],
            "answer": "0.6 (60%)"
          },
          "exercise": {
            "type": "number",
            "prompt": "Given joint prior (H,H)=0.4, (H,L)=0.1, (L,H)=0.1, (L,L)=0.4, what is P(t₂=H | t₁=H)?",
            "answer": 0.8,
            "explanation": "0.4 / (0.4 + 0.1) = 0.4 / 0.5 = 0.8.",
            "tolerance": 0.005
          },
          "pitfall": "Common mistake: Use raw joint probability 0.4 instead of dividing by row sum 0.5. Correction: Always normalize by dividing by p(t₁) so your conditional beliefs sum to 1.",
          "equations": [
            {
              "expression": "p(t₂ | t₁) = p(t₁, t₂) / p(t₁)",
              "questionAnswered": "Once I know my type is t₁, what probability should I assign to opponent type t₂?",
              "symbolDefinitions": [
                {
                  "symbol": "p(t₁, t₂)",
                  "meaning": "Joint probability of pair (t₁, t₂)",
                  "unit": "0 to 1"
                },
                {
                  "symbol": "p(t₁)",
                  "meaning": "Row sum of all entries with my type t₁",
                  "unit": "0 to 1"
                }
              ],
              "derivation": [
                "Standard conditional probability restricted to my observed row t₁."
              ],
              "workedSubstitution": [
                "p(H,H)=0.4, p(H,L)=0.1 -> p(H)=0.5. p(t₂=H | t₁=H) = 0.4 / 0.5 = 0.8."
              ],
              "interpretation": "Seeing H raises my belief the opponent is H from 0.5 to 0.8.",
              "assumptions": [
                "Common prior assumption; p(t₁) > 0."
              ],
              "limitations": [
                "Fails if players hold incompatible prior beliefs."
              ]
            }
          ],
          "equation": "p(t₂ | t₁) = p(t₁, t₂) / p(t₁)"
        },
        {
          "id": "deep-bayesian-games-03",
          "title": "Interim expected utility and Bayesian Nash equilibrium",
          "objective": "Compute a type's interim expected utility and verify a Bayesian Nash equilibrium (BNE).",
          "whyItMatters": "In a BNE, *every type* of *every player* must be doing the best they can given their interim beliefs and the opponent's type-contingent strategy.",
          "prerequisiteConcepts": [
            "deep-bayesian-games-02: Conditional beliefs",
            "deep-games-03: Nash equilibrium"
          ],
          "intuition": "Put yourself in the shoes of Type H: average your payoff across the opponent's types using your interim belief. Check no other move beats it. Then repeat for Type L!",
          "analogy": "Every card holder playing their best response to the rulebook they believe everyone else follows.",
          "analogyLimit": "A BNE does not require knowing the opponent's exact realized card—only optimizing in expectation given your own card.",
          "concept": "A strategy profile s* is a Bayesian Nash equilibrium (BNE) if for every player i, every type tᵢ, and every alternative action aᵢ: E[uᵢ(sᵢ*(tᵢ), s₋ᵢ*(t₋ᵢ), t) | tᵢ] ≥ E[uᵢ(aᵢ, s₋ᵢ*(t₋ᵢ), t) | tᵢ].",
          "vocabulary": [
            {
              "term": "Interim expected utility",
              "meaning": "Expected payoff evaluated after learning your own type tᵢ, averaging over others' unknown types."
            },
            {
              "term": "Bayesian Nash equilibrium",
              "meaning": "Every type of every player chooses a best response to others' type-contingent strategies."
            }
          ],
          "sections": [
            {
              "heading": "Check one type at a time",
              "explanation": "Because Player i sees tᵢ before acting, each type is effectively its own 'sub-player' optimizing separately."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "You face an opponent who is Tough (p=0.5, plays Fight) or Soft (p=0.5, plays Yield). Enter gives −2 vs Fight, +6 vs Yield. Stay out gives 0. Should you Enter?",
              "reasoning": [
                "Interim EU(Enter) = 0.5(−2) + 0.5(6) = −1 + 3 = +2.",
                "EU(Stay out) = 0."
              ],
              "answer": "Enter (+2 > 0).",
              "interpretation": "Even though Tough hurts you, Soft's payout makes entering optimal on average."
            }
          ],
          "guidedPractice": {
            "prompt": "What if P(Tough) rises to 0.8 and P(Soft) = 0.2? Recompute EU(Enter).",
            "hints": [
              "0.8(−2) + 0.2(6)."
            ],
            "solution": [
              "−1.6 + 1.2 = −0.4 < 0 -> Stay out!"
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "EU(Enter) when P(Tough)=0.4 (payoff −5) and P(Soft)=0.6 (payoff +10) is:",
              "answer": 4,
              "tolerance": 0.01,
              "explanation": "0.4(−5) + 0.6(10) = −2 + 6 = 4."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Pick the action best only against the most likely opponent type.",
              "correction": "Always weight across ALL types, including rare catastrophic ones."
            }
          ],
          "summary": [
            "Interim EU averages over opponent types using p(t₋ᵢ | tᵢ).",
            "BNE checks optimality for every type of every player."
          ],
          "masteryChecklist": [
            "I can compute interim EU and check if a strategy is optimal for a given type."
          ],
          "labConnections": [
            "Bayesian Game Lab"
          ],
          "derivation": [
            "Interim EU(Enter) = 0.5(−2) + 0.5(6) = −1 + 3 = +2.",
            "EU(Stay out) = 0."
          ],
          "worked": {
            "question": "You face an opponent who is Tough (p=0.5, plays Fight) or Soft (p=0.5, plays Yield). Enter gives −2 vs Fight, +6 vs Yield. Stay out gives 0. Should you Enter?",
            "steps": [
              "Interim EU(Enter) = 0.5(−2) + 0.5(6) = −1 + 3 = +2.",
              "EU(Stay out) = 0."
            ],
            "answer": "Enter (+2 > 0)."
          },
          "exercise": {
            "type": "number",
            "prompt": "EU(Enter) when P(Tough)=0.4 (payoff −5) and P(Soft)=0.6 (payoff +10) is:",
            "answer": 4,
            "explanation": "0.4(−5) + 0.6(10) = −2 + 6 = 4.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Pick the action best only against the most likely opponent type. Correction: Always weight across ALL types, including rare catastrophic ones."
        },
        {
          "id": "deep-bayesian-games-04",
          "title": "Pure-strategy enumeration and limits",
          "objective": "Count and evaluate pure type-contingent strategies systematically—and know when enumeration becomes too large.",
          "whyItMatters": "Knowing how strategy counts grow explains why small Bayesian games can be solved exactly while large ones need structural insight or mixed strategies.",
          "prerequisiteConcepts": [
            "deep-bayesian-games-03: BNE"
          ],
          "intuition": "If a player has 2 types and 2 actions, their rulebook has 2² = 4 options. With 3 types and 3 actions, it jumps to 3³ = 27 options!",
          "analogy": "Checking every possible 'if-then' playbook combination.",
          "analogyLimit": "Just like normal-form games, some Bayesian games have no pure BNE at all.",
          "concept": "A player with |Tᵢ| types and |Aᵢ| actions has |Aᵢ|^|Tᵢ| pure strategies. Pure BNE enumeration checks whether every type's action matches its interim best response under each candidate profile.",
          "vocabulary": [
            {
              "term": "Type-contingent strategy",
              "meaning": "A complete rule mapping each possible type tᵢ to an action aᵢ."
            }
          ],
          "sections": [
            {
              "heading": "Exponential growth warning",
              "explanation": "Two players with 3 types and 3 actions each give 27 × 27 = 729 profiles. Analytical shortcuts (like dominance per type) cut work dramatically."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A bidder can have 3 valuations {Low, Med, High} and choose 2 bids {LowBid, HighBid}. How many pure strategies exist?",
              "reasoning": [
                "|A|^|T| = 2³ = 8."
              ],
              "answer": "8 pure strategies",
              "interpretation": "Each valuation needs a bid assigned."
            }
          ],
          "guidedPractice": {
            "prompt": "Compute the number of pure strategies for 2 types and 3 actions.",
            "hints": [
              "3²."
            ],
            "solution": [
              "3² = 9 pure strategies."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "How many pure type-contingent strategies does a player with 2 types and 3 actions have?",
              "answer": 9,
              "tolerance": 0,
              "explanation": "3 choices for type 1 × 3 choices for type 2 = 3² = 9."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Multiply |T| × |A| instead of raising |A|^|T|.",
              "correction": "Each type gets an independent action choice, so it is |A| multiplied by itself |T| times."
            }
          ],
          "summary": [
            "Pure strategy count = |Aᵢ|^|Tᵢ|.",
            "Eliminate dominated actions type-by-type first."
          ],
          "masteryChecklist": [
            "I can count pure strategies in a Bayesian game accurately."
          ],
          "labConnections": [
            "Bayesian Game Lab"
          ],
          "derivation": [
            "|A|^|T| = 2³ = 8."
          ],
          "worked": {
            "question": "A bidder can have 3 valuations {Low, Med, High} and choose 2 bids {LowBid, HighBid}. How many pure strategies exist?",
            "steps": [
              "|A|^|T| = 2³ = 8."
            ],
            "answer": "8 pure strategies"
          },
          "exercise": {
            "type": "number",
            "prompt": "How many pure type-contingent strategies does a player with 2 types and 3 actions have?",
            "answer": 9,
            "explanation": "3 choices for type 1 × 3 choices for type 2 = 3² = 9.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Multiply |T| × |A| instead of raising |A|^|T|. Correction: Each type gets an independent action choice, so it is |A| multiplied by itself |T| times."
        },
        {
          "id": "deep-bayesian-games-05",
          "title": "Signaling, pooling and separating",
          "objective": "Tell separating equilibria (where actions reveal type) apart from pooling equilibria (where all types send the same signal).",
          "whyItMatters": "Job degrees, warranties, and luxury ads all work as signals—actions that cost less for high-quality types than for low-quality types.",
          "prerequisiteConcepts": [
            "deep-bayesian-games-03: BNE"
          ],
          "intuition": "A reliable brand offers a 5-year warranty because its product rarely breaks (cheap signal). A low-quality copycat cannot afford that warranty (expensive signal). So the warranty *separates* them!",
          "analogy": "Peacock tail feathers: costly to grow, so only healthy peacocks can afford a big tail.",
          "analogyLimit": "If a signal is free ('cheap talk' with no cost difference), low types simply mimic high types and the signal collapses into pooling.",
          "concept": "In a separating equilibrium, different types choose different signals, allowing the receiver to infer the sender's type cleanly. In a pooling equilibrium, all types choose the same signal, leaving the receiver at their prior belief. Credible separation typically requires single-crossing (differential signaling cost).",
          "vocabulary": [
            {
              "term": "Separating equilibrium",
              "meaning": "Different types pick distinct actions, fully revealing their private type."
            },
            {
              "term": "Pooling equilibrium",
              "meaning": "All types pick the identical action, hiding their private type."
            },
            {
              "term": "Single-crossing",
              "meaning": "Sending a stronger signal is strictly cheaper (or more rewarding) for the higher type."
            }
          ],
          "sections": [
            {
              "heading": "Why cheap talk fails under conflict",
              "explanation": "When both types gain equally from being called 'high quality', free claims carry zero information."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If both high-quality and low-quality sellers offer a 'free 30-day slogan', is that separating or pooling?",
              "reasoning": [
                "Both types pick the exact same action."
              ],
              "answer": "Pooling—learns nothing new.",
              "interpretation": "A buyer stays stuck at their prior belief."
            }
          ],
          "guidedPractice": {
            "prompt": "Why does a 5-year warranty reveal product durability better than saying 'our product is durable'?",
            "hints": [
              "Compare the cost to a fragile product vs a durable one."
            ],
            "solution": [
              "Fragile products break often, making the warranty prohibitively expensive for low-quality sellers (single-crossing)."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "In a separating signaling equilibrium, what happens?",
              "options": [
                "All types send the exact same signal",
                "Different types choose distinct signals, revealing who is who",
                "Receivers ignore all signals",
                "Signaling is always free for everyone"
              ],
              "answer": 1,
              "explanation": "Distinct choices allow the receiver to update beliefs directly to each sender's true type."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Any expensive signal always separates types.",
              "correction": "It only separates if it is *differentially* cheaper for the high type to send."
            }
          ],
          "summary": [
            "Separating reveals type; Pooling hides type.",
            "Single-crossing makes separation credible."
          ],
          "masteryChecklist": [
            "I can classify a scenario as pooling vs separating and check whether single-crossing holds."
          ],
          "labConnections": [
            "Bayesian Game Lab"
          ],
          "derivation": [
            "Both types pick the exact same action."
          ],
          "worked": {
            "question": "If both high-quality and low-quality sellers offer a 'free 30-day slogan', is that separating or pooling?",
            "steps": [
              "Both types pick the exact same action."
            ],
            "answer": "Pooling—learns nothing new."
          },
          "exercise": {
            "type": "choice",
            "prompt": "In a separating signaling equilibrium, what happens?",
            "answer": 1,
            "explanation": "Distinct choices allow the receiver to update beliefs directly to each sender's true type.",
            "options": [
              "All types send the exact same signal",
              "Different types choose distinct signals, revealing who is who",
              "Receivers ignore all signals",
              "Signaling is always free for everyone"
            ]
          },
          "pitfall": "Common mistake: Any expensive signal always separates types. Correction: It only separates if it is *differentially* cheaper for the high type to send."
        }
      ],
      "conceptMap": [
        "Private Types -> Joint Prior & Conditional Beliefs -> Interim EU & BNE -> Strategy Enumeration -> Signaling (Pooling vs Separating)"
      ],
      "glossary": [
        {
          "term": "Type",
          "meaning": "A player's private information."
        },
        {
          "term": "Separating equilibrium",
          "meaning": "Types choose distinct actions, revealing private info."
        }
      ],
      "notationSheet": [
        {
          "symbol": "p(t₋ᵢ | tᵢ)",
          "meaning": "Interim belief over others' types given my type tᵢ"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "choice",
          "prompt": "A job applicant earns a costly certification that is easy for skilled workers and brutal for unskilled workers. If only skilled workers get it, that is a:",
          "options": [
            "Pooling equilibrium",
            "Separating equilibrium",
            "Dominated strategy"
          ],
          "answer": 1,
          "explanation": "Differential cost lets the certification separate skilled from unskilled applicants."
        }
      ],
      "caseStudy": {
        "title": "Product warranties as quality signals",
        "scenario": "A durable appliance fails 2% of the time; a cheap copy fails 40% of the time.",
        "analysis": "Offering a free replacement warranty costs the durable maker almost nothing, but destroys the cheap copy's margin—creating a credible separating signal.",
        "takeaway": "Look for actions that are uniquely expensive for fakers."
      },
      "bridge": "Next, visit `deep-mechanisms` to design auctions and rules that handle private information intentionally."
    },
    {
      "id": "deep-bayes",
      "path": "deep",
      "level": "Level B — Core theory",
      "title": "Bayesian inference: from priors to decisions",
      "intro": "Master systematic belief updating using Bayes' rule, odds and likelihood ratios, sequential evidence, diagnostic base rates, decision thresholds and probability calibration.",
      "prerequisites": "Complete `starter-probability` and `starter-math`.",
      "prerequisiteIds": [
        "starter-probability",
        "starter-math"
      ],
      "requiredKnowledge": [
        "Conditional probability P(A|B)",
        "Base rates out of 1,000",
        "Expected value"
      ],
      "whyThisComesNext": "Updating beliefs honestly as evidence arrives is the core skill behind medical testing, fraud detection, forecasting and A/B analysis.",
      "outcomes": [
        "Apply Bayes' rule confidently in both probability and odds forms",
        "Compute likelihood ratios (LR) and combine sequential independent clues",
        "Set optimal decision thresholds balancing false positives vs false negatives",
        "Distinguish Bayesian inference from Bayesian game theory",
        "Evaluate probabilistic predictions using calibration and Brier scores"
      ],
      "nextCourseIds": [
        "deep-forecast",
        "deep-risk",
        "deep-causal"
      ],
      "units": [
        {
          "id": "deep-bayes-01",
          "title": "Conditional probability and Bayes' rule",
          "objective": "Compute posterior probabilities P(H | E) directly from prior, sensitivity (true positive rate), and false positive rate.",
          "whyItMatters": "The same formula governs spam filters, quality-control sensors, medical screening and intelligence analysis.",
          "prerequisiteConcepts": [
            "starter-probability-05: Base rates and Bayes"
          ],
          "intuition": "Ask two questions: how big is the slice of 'H is true AND E happens' compared to 'ALL ways E can happen'?",
          "analogy": "Filtering a population for everyone who tripped the alarm, then measuring what fraction actually had the defect.",
          "analogyLimit": "Bayes' rule only guarantees exact consistency given honest inputs—it does not invent missing data.",
          "concept": "Bayes' rule: P(H | E) = P(E | H)·P(H) / [P(E | H)·P(H) + P(E | ¬H)·P(¬H)].",
          "vocabulary": [
            {
              "term": "Likelihood P(E | H)",
              "meaning": "Probability of observing the evidence E *assuming* hypothesis H is true."
            },
            {
              "term": "Sensitivity",
              "meaning": "True positive rate: P(positive | condition present)."
            }
          ],
          "sections": [
            {
              "heading": "Bayes ≠ Bayesian games",
              "explanation": "Here Nature is passive and clues are observations—there is no opponent strategizing over what clue to show you."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Prior P(fault)=0.20. Sensor catches 80% of faults and falsely triggers on 10% of good machines. Sensor triggers—find P(fault | trigger).",
              "reasoning": [
                "True positive = 0.20 × 0.80 = 0.16.",
                "False positive = 0.80 × 0.10 = 0.08.",
                "Total trigger = 0.24.",
                "P(fault | trigger) = 0.16 / 0.24 = 2/3 ≈ 0.667."
              ],
              "answer": "66.7%",
              "interpretation": "One in three triggers is still a false alarm."
            }
          ],
          "guidedPractice": {
            "prompt": "Compute P(H|E) when P(H)=0.5, P(E|H)=0.8, P(E|¬H)=0.2.",
            "hints": [
              "Num = 0.4, FP = 0.1."
            ],
            "solution": [
              "0.4 / (0.4 + 0.1) = 0.80 (80%)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Given P(H)=0.10, P(E|H)=0.90, P(E|¬H)=0.10, what is P(H|E)?",
              "answer": 0.5,
              "tolerance": 0.005,
              "explanation": "0.09 / (0.09 + 0.09) = 0.50."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Ignore the denominator P(E | ¬H)·P(¬H).",
              "correction": "Leaving out false alarms makes posteriors wildly overconfident."
            }
          ],
          "summary": [
            "Always include both true alarms and false alarms in the denominator."
          ],
          "masteryChecklist": [
            "I can compute P(H|E) accurately from prior, TPR, and FPR."
          ],
          "labConnections": [
            "Bayes Lab"
          ],
          "derivation": [
            "Expand P(E) using the law of total probability across H and ¬H."
          ],
          "worked": {
            "question": "Prior P(fault)=0.20. Sensor catches 80% of faults and falsely triggers on 10% of good machines. Sensor triggers—find P(fault | trigger).",
            "steps": [
              "True positive = 0.20 × 0.80 = 0.16.",
              "False positive = 0.80 × 0.10 = 0.08.",
              "Total trigger = 0.24.",
              "P(fault | trigger) = 0.16 / 0.24 = 2/3 ≈ 0.667."
            ],
            "answer": "66.7%"
          },
          "exercise": {
            "type": "number",
            "prompt": "Given P(H)=0.10, P(E|H)=0.90, P(E|¬H)=0.10, what is P(H|E)?",
            "answer": 0.5,
            "explanation": "0.09 / (0.09 + 0.09) = 0.50.",
            "tolerance": 0.005
          },
          "pitfall": "Common mistake: Ignore the denominator P(E | ¬H)·P(¬H). Correction: Leaving out false alarms makes posteriors wildly overconfident.",
          "equations": [
            {
              "expression": "P(H | E) = [P(E | H)·P(H)] / [P(E | H)·P(H) + P(E | ¬H)·P(¬H)]",
              "questionAnswered": "What is my updated probability of H after observing clue E?",
              "symbolDefinitions": [
                {
                  "symbol": "P(H)",
                  "meaning": "Prior probability",
                  "unit": "0 to 1"
                },
                {
                  "symbol": "P(E | H)",
                  "meaning": "True positive rate",
                  "unit": "0 to 1"
                },
                {
                  "symbol": "P(E | ¬H)",
                  "meaning": "False positive rate",
                  "unit": "0 to 1"
                }
              ],
              "derivation": [
                "Expand P(E) using the law of total probability across H and ¬H."
              ],
              "workedSubstitution": [
                "Prior 0.1, TPR 0.9, FPR 0.1: Num = 0.09, Denom = 0.09 + 0.09 = 0.18 -> P(H|E) = 0.50."
              ],
              "interpretation": "One 90%-accurate clue lifts a 10% prior to 50% (not 90%).",
              "assumptions": [
                "H and ¬H are mutually exclusive and exhaustive."
              ],
              "limitations": [
                "Very sensitive to the prior when H is rare."
              ]
            }
          ],
          "equation": "P(H | E) = [P(E | H)·P(H)] / [P(E | H)·P(H) + P(E | ¬H)·P(¬H)]"
        },
        {
          "id": "deep-bayes-02",
          "title": "Odds form and likelihood ratios",
          "objective": "Update beliefs cleanly in one multiplication using prior odds × likelihood ratio = posterior odds.",
          "whyItMatters": "Odds form lets you update beliefs *in your head* when multiple clues arrive—no clunky denominators needed!",
          "prerequisiteConcepts": [
            "deep-bayes-01: Bayes' rule"
          ],
          "intuition": "Instead of probabilities (10%), write odds (1 to 9, written 1/9). A clue that is 9× more likely under H than ¬H simply multiplies your odds by 9: (1/9) × 9 = 1 to 1 = 50%!",
          "analogy": "Adjusting a betting line by multiplying by the strength of the clue.",
          "analogyLimit": "Convert odds back to probability via p = odds / (1 + odds) at the very end.",
          "concept": "Odds(H) = P(H) / P(¬H). Likelihood ratio LR = P(E | H) / P(E | ¬H). Posterior Odds = Prior Odds × LR.",
          "vocabulary": [
            {
              "term": "Odds",
              "meaning": "Ratio of probability true to probability false: p / (1 − p)."
            },
            {
              "term": "Likelihood ratio (LR)",
              "meaning": "How many times more likely the evidence is if H is true vs false."
            }
          ],
          "sections": [
            {
              "heading": "Quick conversion",
              "explanation": "From probability to odds: p/(1−p). From odds to probability: O/(1+O). Example: odds 3:1 -> 3/4 = 75%."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Prior odds are 1:4 (p=0.20). Clue has LR = 8. Find posterior odds and probability.",
              "reasoning": [
                "Posterior odds = (1/4) × 8 = 2 (i.e. 2:1).",
                "Convert back: 2 / (1 + 2) = 2/3 ≈ 0.667."
              ],
              "answer": "Odds 2:1 (66.7%)",
              "interpretation": "Matches the long Bayes' rule formula in one single multiplication!"
            }
          ],
          "guidedPractice": {
            "prompt": "Convert odds 4:1 into a probability.",
            "hints": [
              "Divide 4 by (4 + 1)."
            ],
            "solution": [
              "4 / 5 = 0.80 (80%)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "If prior odds are 1:3 and a clue has LR = 3, what is the posterior probability (as a decimal)?",
              "answer": 0.5,
              "tolerance": 0.01,
              "explanation": "Posterior odds = (1/3)×3 = 1 (1:1). Probability = 1/(1+1) = 0.50."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Treat odds 3:1 as 33% or 30%.",
              "correction": "3:1 means 3 parts yes to 1 part no -> 3 out of 4 = 75%."
            }
          ],
          "summary": [
            "Posterior Odds = Prior Odds × LR.",
            "LR = 1 changes nothing."
          ],
          "masteryChecklist": [
            "I can convert between probability and odds and update with LR."
          ],
          "labConnections": [
            "Bayes Lab"
          ],
          "derivation": [
            "Divide Bayes' rule for H by Bayes' rule for ¬H; the shared denominator P(E) cancels out completely!"
          ],
          "worked": {
            "question": "Prior odds are 1:4 (p=0.20). Clue has LR = 8. Find posterior odds and probability.",
            "steps": [
              "Posterior odds = (1/4) × 8 = 2 (i.e. 2:1).",
              "Convert back: 2 / (1 + 2) = 2/3 ≈ 0.667."
            ],
            "answer": "Odds 2:1 (66.7%)"
          },
          "exercise": {
            "type": "number",
            "prompt": "If prior odds are 1:3 and a clue has LR = 3, what is the posterior probability (as a decimal)?",
            "answer": 0.5,
            "explanation": "Posterior odds = (1/3)×3 = 1 (1:1). Probability = 1/(1+1) = 0.50.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Treat odds 3:1 as 33% or 30%. Correction: 3:1 means 3 parts yes to 1 part no -> 3 out of 4 = 75%.",
          "equations": [
            {
              "expression": "Odds(H | E) = Odds(H) × [P(E | H) / P(E | ¬H)]",
              "questionAnswered": "How strongly does clue E push my odds toward H?",
              "symbolDefinitions": [
                {
                  "symbol": "Odds(H)",
                  "meaning": "Prior odds p / (1 − p)",
                  "unit": "ratio"
                },
                {
                  "symbol": "LR",
                  "meaning": "Likelihood ratio P(E|H)/P(E|¬H)",
                  "unit": "multiplier"
                }
              ],
              "derivation": [
                "Divide Bayes' rule for H by Bayes' rule for ¬H; the shared denominator P(E) cancels out completely!"
              ],
              "workedSubstitution": [
                "Prior 1:9, LR = 9 -> Posterior odds = (1/9)×9 = 1:1 -> 1/(1+1) = 0.50."
              ],
              "interpretation": "LR = 1 means useless clue; LR > 1 supports H; LR < 1 weakens H.",
              "assumptions": [
                "P(E | ¬H) > 0."
              ],
              "limitations": [
                "Always remember to convert final odds back to probability."
              ]
            }
          ],
          "equation": "Odds(H | E) = Odds(H) × [P(E | H) / P(E | ¬H)]"
        },
        {
          "id": "deep-bayes-03",
          "title": "Sequential evidence and dependence",
          "objective": "Multiply likelihood ratios across conditionally independent clues—and recognize when correlated clues cause double-counting.",
          "whyItMatters": "In reality, clues arrive one after another. Naive updating treats repeated copies of the same rumor as independent proof!",
          "prerequisiteConcepts": [
            "deep-bayes-02: Odds form and LR"
          ],
          "intuition": "Two independent witnesses each give you a fresh LR multiplier. Ten websites copying the *exact same article* only count as ONE witness—not LR¹⁰!",
          "analogy": "Hearing the same echo twice in a canyon doesn't mean two people shouted.",
          "analogyLimit": "Checking conditional independence requires understanding *how* the clues were generated.",
          "concept": "For conditionally independent clues E₁, E₂ given H and ¬H: Posterior Odds = Prior Odds × LR₁ × LR₂. If clues share a common source or error mechanism, multiplying their LRs double-counts evidence and creates severe overconfidence.",
          "vocabulary": [
            {
              "term": "Conditional independence",
              "meaning": "Clue 2 provides no extra dependence on Clue 1 once you already know whether H is true."
            }
          ],
          "sections": [
            {
              "heading": "Order does not matter for independent clues",
              "explanation": "Because multiplication commutes, Prior × LR₁ × LR₂ = Prior × LR₂ × LR₁."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Prior odds 1:4. Two independent tests each have LR = 2. Find posterior odds and probability.",
              "reasoning": [
                "Odds = (1/4) × 2 × 2 = 1:1.",
                "Probability = 1 / 2 = 0.50."
              ],
              "answer": "1:1 odds (50%)",
              "interpretation": "Each independent clue pushes your odds smoothly upward."
            }
          ],
          "guidedPractice": {
            "prompt": "Why shouldn't you multiply LR twice when re-running the *same* broken sensor on the same part?",
            "hints": [
              "Are its errors independent?"
            ],
            "solution": [
              "No! A systematic bias repeats the exact same false alarm—double-counting it inflates confidence falsely."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Prior odds are 1:9. Two conditionally independent clues each have LR = 3. What is the posterior probability?",
              "answer": 0.5,
              "tolerance": 0.01,
              "explanation": "Posterior odds = (1/9) × 3 × 3 = 1 -> Probability = 0.50."
            }
          ],
          "misconceptions": [
            {
              "misconception": "More repeated alerts always mean exponentially higher certainty.",
              "correction": "Only genuinely independent evidence multiplies LRs safely."
            }
          ],
          "summary": [
            "Independent clues multiply LRs; correlated copies double-count."
          ],
          "masteryChecklist": [
            "I know when multiplying LRs across two clues is valid vs dangerous."
          ],
          "labConnections": [
            "Bayes Lab"
          ],
          "derivation": [
            "Odds = (1/4) × 2 × 2 = 1:1.",
            "Probability = 1 / 2 = 0.50."
          ],
          "worked": {
            "question": "Prior odds 1:4. Two independent tests each have LR = 2. Find posterior odds and probability.",
            "steps": [
              "Odds = (1/4) × 2 × 2 = 1:1.",
              "Probability = 1 / 2 = 0.50."
            ],
            "answer": "1:1 odds (50%)"
          },
          "exercise": {
            "type": "number",
            "prompt": "Prior odds are 1:9. Two conditionally independent clues each have LR = 3. What is the posterior probability?",
            "answer": 0.5,
            "explanation": "Posterior odds = (1/9) × 3 × 3 = 1 -> Probability = 0.50.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: More repeated alerts always mean exponentially higher certainty. Correction: Only genuinely independent evidence multiplies LRs safely."
        },
        {
          "id": "deep-bayes-04",
          "title": "Base rates, diagnostic tests and decision thresholds",
          "objective": "Compute the minimum probability threshold p* needed to act when false alarms and missed cases have unequal costs.",
          "whyItMatters": "A 30% chance of a mild cold means wait and rest. A 30% chance of an engine fire means shut down immediately!",
          "prerequisiteConcepts": [
            "deep-bayes-01: Bayes' rule",
            "deep-decision-01: Expected value"
          ],
          "intuition": "Compare the cost of acting falsely (false-alarm cost C_FP) against the cost of missing a real problem (missed-case cost C_FN). When missing is 9× worse than a false alarm, you should act even at a 10% probability!",
          "analogy": "Smoke detectors beep on burnt toast because missing a real fire is catastrophic.",
          "analogyLimit": "Threshold formulas assume you estimated both error costs on the same unit scale (e.g. DZD or quality-adjusted risk).",
          "concept": "Act whenever posterior probability p ≥ p*, where p* = C_FP / (C_FP + C_FN).",
          "vocabulary": [
            {
              "term": "Decision threshold (p*)",
              "meaning": "The break-even posterior probability at which acting equals not acting."
            }
          ],
          "sections": [
            {
              "heading": "Symmetric costs -> 50% threshold",
              "explanation": "When C_FP = C_FN, p* = 0.50 automatically."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Checking a machine costs 2,000 DZD (wasted if fine). Ignoring a failing machine costs 18,000 DZD. Find p*.",
              "reasoning": [
                "p* = 2,000 / (2,000 + 18,000) = 2,000 / 20,000 = 0.10."
              ],
              "answer": "p* = 0.10 (10%)",
              "interpretation": "Even a 12% failure belief justifies inspecting immediately."
            }
          ],
          "guidedPractice": {
            "prompt": "Find p* if C_FP = 3,000 DZD and C_FN = 3,000 DZD.",
            "hints": [
              "Symmetric costs."
            ],
            "solution": [
              "3,000 / 6,000 = 0.50 (50%)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "If a false alarm costs 2,000 DZD and a missed fault costs 8,000 DZD, what is the optimal action threshold p* (as a decimal)?",
              "answer": 0.2,
              "tolerance": 0.005,
              "explanation": "2,000 / (2,000 + 8,000) = 2,000 / 10,000 = 0.20."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Always wait until you are >50% sure before acting.",
              "correction": "When misses cost far more than false alarms, acting well below 50% minimizes expected loss."
            }
          ],
          "summary": [
            "p* = C_FP / (C_FP + C_FN)."
          ],
          "masteryChecklist": [
            "I can derive and compute the optimal action threshold from error costs."
          ],
          "labConnections": [
            "Bayes Lab",
            "Decision Lab"
          ],
          "derivation": [            "Set expected cost of Acting [(1−p)·C_FP] equal to expected cost of Not Acting [p·C_FN].",
            "Solve for p: C_FP = p·(C_FP + C_FN) -> p* = C_FP / (C_FP + C_FN)."
          ],
          "worked": {
            "question": "Checking a machine costs 2,000 DZD (wasted if fine). Ignoring a failing machine costs 18,000 DZD. Find p*.",
            "steps": [
              "p* = 2,000 / (2,000 + 18,000) = 2,000 / 20,000 = 0.10."
            ],
            "answer": "p* = 0.10 (10%)"
          },
          "exercise": {
            "type": "number",
            "prompt": "If a false alarm costs 2,000 DZD and a missed fault costs 8,000 DZD, what is the optimal action threshold p* (as a decimal)?",
            "answer": 0.2,
            "explanation": "2,000 / (2,000 + 8,000) = 2,000 / 10,000 = 0.20.",
            "tolerance": 0.005
          },
          "pitfall": "Common mistake: Always wait until you are >50% sure before acting. Correction: When misses cost far more than false alarms, acting well below 50% minimizes expected loss.",
          "equations": [
            {
              "expression": "p* = C_FP / (C_FP + C_FN)",
              "questionAnswered": "How sure must I be before pulling the trigger?",
              "symbolDefinitions": [
                {
                  "symbol": "C_FP",
                  "meaning": "Cost of a false alarm (acting when H is false)",
                  "unit": "DZD"
                },
                {
                  "symbol": "C_FN",
                  "meaning": "Cost of a missed event (not acting when H is true)",
                  "unit": "DZD"
                }
              ],
              "derivation": [
                "Set expected cost of Acting [(1−p)·C_FP] equal to expected cost of Not Acting [p·C_FN].",
                "Solve for p: C_FP = p·(C_FP + C_FN) -> p* = C_FP / (C_FP + C_FN)."
              ],
              "workedSubstitution": [
                "C_FP = 1,000 DZD, C_FN = 9,000 DZD -> p* = 1,000 / 10,000 = 0.10 (10%)."
              ],
              "interpretation": "Act whenever probability reaches 10% or higher.",
              "assumptions": [
                "Risk-neutral expected-cost comparison."
              ],
              "limitations": [
                "Does not include psychological stress or legal obligations outside cost figures."
              ]
            }
          ],
          "equation": "p* = C_FP / (C_FP + C_FN)"
        },
        {
          "id": "deep-bayes-05",
          "title": "Calibration, scoring and belief revision",
          "objective": "Compute the Brier score for a probability forecast and explain why lower Brier scores indicate better accuracy and honesty.",
          "whyItMatters": "If you never grade your probability estimates against reality, you can't tell whether your updating is improving.",
          "prerequisiteConcepts": [
            "starter-probability-01: Probability vs confidence"
          ],
          "intuition": "Forecasting 0.80 when it actually happens (y=1) has tiny squared error: (0.8 − 1)² = 0.04. Forecasting 0.80 when it fails (y=0) hurts sharply: (0.8 − 0)² = 0.64!",
          "analogy": "Keeping a scorecard for your own weather predictions.",
          "analogyLimit": "A single lucky outcome doesn't prove good calibration—judge over dozens of forecasts.",
          "concept": "The Brier score for a binary forecast p and actual outcome y ∈ {0, 1} is BS = (p − y)² (averaged across forecasts). Lower is better: 0 is perfect, 0.25 equals always guessing 0.50, and 1.0 is maximally wrong.",
          "vocabulary": [
            {
              "term": "Brier score",
              "meaning": "Mean squared error between forecasted probability p and realized outcome y (0 or 1)."
            },
            {
              "term": "Calibration",
              "meaning": "Among all events you predicted at probability p, roughly fraction p actually happened."
            }
          ],
          "sections": [
            {
              "heading": "Why proper scoring encourages honesty",
              "explanation": "Because BS is minimized in expectation by stating your *true* belief, you cannot game it by exaggerating toward 0% or 100%."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Compare saying 0.90 vs 0.60 on an event that does NOT happen (y = 0).",
              "reasoning": [
                "0.90: (0.90 − 0)² = 0.81 (painful miss!).",
                "0.60: (0.60 − 0)² = 0.36."
              ],
              "answer": "0.60 scores much better (0.36 vs 0.81).",
              "interpretation": "Overconfidence gets punished sharply by the square."
            }
          ],
          "guidedPractice": {
            "prompt": "What Brier score do you get if you always forecast 0.50?",
            "hints": [
              "Compute (0.50 − 1)² and (0.50 − 0)²."
            ],
            "solution": [
              "Always 0.25."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "You forecast a 0.80 chance of rain, and it DOES rain (y = 1). What is your Brier score?",
              "answer": 0.04,
              "tolerance": 0.001,
              "explanation": "(0.80 − 1)² = (−0.20)² = 0.04."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Higher Brier score means better forecasting.",
              "correction": "It is an error score—0 is perfect, smaller is better!"
            }
          ],
          "summary": [
            "BS = (p − y)²; 0 = perfect, 0.25 = coin-flip guessing."
          ],
          "masteryChecklist": [
            "I can compute Brier score and explain why it discourages overconfidence."
          ],
          "labConnections": [
            "Bayes Lab",
            "Forecasting Lab"
          ],
          "derivation": [
            "Square the error so overconfident misses are penalized heavily."
          ],
          "worked": {
            "question": "Compare saying 0.90 vs 0.60 on an event that does NOT happen (y = 0).",
            "steps": [
              "0.90: (0.90 − 0)² = 0.81 (painful miss!).",
              "0.60: (0.60 − 0)² = 0.36."
            ],
            "answer": "0.60 scores much better (0.36 vs 0.81)."
          },
          "exercise": {
            "type": "number",
            "prompt": "You forecast a 0.80 chance of rain, and it DOES rain (y = 1). What is your Brier score?",
            "answer": 0.04,
            "explanation": "(0.80 − 1)² = (−0.20)² = 0.04.",
            "tolerance": 0.001
          },
          "pitfall": "Common mistake: Higher Brier score means better forecasting. Correction: It is an error score—0 is perfect, smaller is better!",
          "equations": [
            {
              "expression": "BS = (p − y)²",
              "questionAnswered": "How accurate was this probability forecast?",
              "symbolDefinitions": [
                {
                  "symbol": "p",
                  "meaning": "Stated probability (0 to 1)",
                  "unit": "probability"
                },
                {
                  "symbol": "y",
                  "meaning": "Realized outcome (1 = happened, 0 = did not)",
                  "unit": "binary"
                }
              ],
              "derivation": [
                "Square the error so overconfident misses are penalized heavily."
              ],
              "workedSubstitution": [
                "Forecast p = 0.70, event occurs (y = 1) -> (0.70 − 1)² = 0.09."
              ],
              "interpretation": "Lower Brier score = better probabilistic accuracy.",
              "assumptions": [
                "Forecasts are for clear yes/no events."
              ],
              "limitations": [
                "Does not distinguish luck from skill on a tiny sample."
              ]
            }
          ],
          "equation": "BS = (p − y)²"
        }
      ],
      "conceptMap": [
        "Bayes' Rule -> Odds × Likelihood Ratio -> Sequential Clues -> Decision Threshold p* -> Calibration & Brier Score"
      ],
      "glossary": [
        {
          "term": "Likelihood ratio",
          "meaning": "P(E | H) / P(E | ¬H), multiplier on prior odds."
        },
        {
          "term": "Brier score",
          "meaning": "Squared forecast error (p − y)²; lower is better."
        }
      ],
      "notationSheet": [
        {
          "symbol": "LR",
          "meaning": "Likelihood ratio"
        },
        {
          "symbol": "p*",
          "meaning": "Optimal probability threshold to act"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "False alarm cost is 1,000 DZD; missed event cost is 4,000 DZD. What is the decision threshold p*?",
          "answer": 0.2,
          "tolerance": 0.005,
          "explanation": "1,000 / (1,000 + 4,000) = 0.20."
        }
      ],
      "caseStudy": {
        "title": "Quality inspection on a packaging line",
        "scenario": "Defects are rare (2%), camera accuracy is 95%, false alarm cost is small (300 DZD) while shipping a bad batch costs 15,000 DZD.",
        "analysis": "Threshold p* = 300 / 15,300 ≈ 2%. Even though most alerts are false positives, checking every flagged box pays off massively.",
        "takeaway": "Combine Bayes posteriors with asymmetric error costs—never judge a test by false-alarm rate alone."
      },
      "bridge": "Next, continue to `deep-forecast` to score whole collections of real-world forecasts, or `deep-risk` for full uncertainty distributions."
    },
    {
      "id": "deep-sequential",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Sequential and repeated games",
      "intro": "Move from simultaneous matrices to game trees, information sets, backward induction, subgame-perfect equilibrium, credible threats and repeated cooperation with discounting.",
      "prerequisites": "Complete `deep-games` and `starter-time`.",
      "prerequisiteIds": [
        "deep-games",
        "starter-time"
      ],
      "requiredKnowledge": [
        "Pure Nash equilibrium",
        "Discount factor δ",
        "Look-ahead reasoning"
      ],
      "whyThisComesNext": "Many negotiations, market entries, and long-term partnerships happen turn by turn, where empty threats must be separated from credible ones.",
      "outcomes": [
        "Read game trees, decision nodes and information sets",
        "Solve finite games via backward induction",
        "Identify subgame-perfect equilibria (SPE) and eliminate non-credible threats",
        "Compute discounted infinite-horizon payoff streams a / (1 − δ)",
        "Calculate the minimum patience δ* needed to sustain cooperation in repeated games"
      ],
      "nextCourseIds": [
        "deep-mechanisms",
        "deep-strategy"
      ],
      "units": [
        {
          "id": "deep-sequential-01",
          "title": "Game trees and information sets",
          "objective": "Distinguish decision nodes, histories, information sets, and complete-plan strategies in extensive form.",
          "whyItMatters": "In a game tree, a strategy must tell you what to do at EVERY node you might ever reach—even ones you hope never occur.",
          "prerequisiteConcepts": [
            "starter-time-01: Sequential decisions"
          ],
          "intuition": "An information set is a dotted circle around two nodes saying: 'When it is your turn, you do NOT know which of these two nodes you are currently standing on!'",
          "analogy": "Entering a dimly lit hallway where you can't tell which door your opponent picked earlier.",
          "analogyLimit": "If every information set holds just 1 node, the game has *perfect information* (like chess).",
          "concept": "An extensive-form game specifies nodes, players moving at each node, actions (branches), information sets (grouping indistinguishable nodes), and terminal payoffs. A strategy assigns one action to every information set belonging to that player.",
          "vocabulary": [
            {
              "term": "Information set",
              "meaning": "A group of nodes a player cannot distinguish when choosing."
            },
            {
              "term": "Perfect information",
              "meaning": "Every information set contains exactly one node."
            }
          ],
          "sections": [
            {
              "heading": "Complete plans matter",
              "explanation": "You need a plan for 'off the path' nodes because your opponent's choice today depends on what they expect you'd do if they went there."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If Player 2 moves after Player 1 plays In or Out, and Player 2 sees the move, how many information sets does Player 2 have?",
              "reasoning": [
                "Only 'In' leads to Player 2's turn (1 node -> 1 info set). If both lead to distinct observable nodes -> 2 info sets."
              ],
              "answer": "1 info set if Player 2 only acts after In; 2 info sets if acting after both observable moves.",
              "interpretation": "Each distinct observable situation gets its own action plan."
            }
          ],
          "guidedPractice": {
            "prompt": "How do you represent a simultaneous move inside a game tree?",
            "hints": [
              "Does Player 2 know Player 1's move when choosing?"
            ],
            "solution": [
              "Put Player 2's decision nodes inside ONE dotted information set."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What does an information set containing two nodes mean?",
              "options": [
                "The player gets two turns",
                "The player cannot tell which of the two nodes has been reached",
                "The game ends in a tie",
                "Payoffs are zero"
              ],
              "answer": 1,
              "explanation": "Nodes in the same information set are indistinguishable to the acting player."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A strategy only lists moves along the path that actually happens.",
              "correction": "A strategy must specify a move for every information set, including unreached ones."
            }
          ],
          "summary": [
            "Information sets capture what a player knows when moving."
          ],
          "masteryChecklist": [
            "I can distinguish perfect vs imperfect information on a game tree."
          ],
          "labConnections": [
            "Sequential Lab"
          ],
          "derivation": [
            "Only 'In' leads to Player 2's turn (1 node -> 1 info set). If both lead to distinct observable nodes -> 2 info sets."
          ],
          "worked": {
            "question": "If Player 2 moves after Player 1 plays In or Out, and Player 2 sees the move, how many information sets does Player 2 have?",
            "steps": [
              "Only 'In' leads to Player 2's turn (1 node -> 1 info set). If both lead to distinct observable nodes -> 2 info sets."
            ],
            "answer": "1 info set if Player 2 only acts after In; 2 info sets if acting after both observable moves."
          },
          "exercise": {
            "type": "choice",
            "prompt": "What does an information set containing two nodes mean?",
            "answer": 1,
            "explanation": "Nodes in the same information set are indistinguishable to the acting player.",
            "options": [
              "The player gets two turns",
              "The player cannot tell which of the two nodes has been reached",
              "The game ends in a tie",
              "Payoffs are zero"
            ]
          },
          "pitfall": "Common mistake: A strategy only lists moves along the path that actually happens. Correction: A strategy must specify a move for every information set, including unreached ones."
        },
        {
          "id": "deep-sequential-02",
          "title": "Backward induction",
          "objective": "Solve any finite perfect-information game tree from its final branches back to the root.",
          "whyItMatters": "Backward induction guarantees players only rely on choices they will actually want to make when the time comes.",
          "prerequisiteConcepts": [
            "deep-sequential-01: Game trees"
          ],
          "intuition": "Start at the very end leaves. Cross out every losing branch for the last player. Replace that sub-branch with its winning payoff pair. Repeat one step earlier until you reach the start!",
          "analogy": "Solving a maze backward from the exit.",
          "analogyLimit": "Standard backward induction requires finite length and perfect information.",
          "concept": "Backward induction iteratively finds optimal choices at final decision nodes, folds payoffs backward, and yields the unique (absent ties) subgame-perfect outcome.",
          "vocabulary": [
            {
              "term": "Backward induction",
              "meaning": "Solving a tree from terminal payoffs back to the root node."
            }
          ],
          "sections": [
            {
              "heading": "Fold the tree step by step",
              "explanation": "Always maximize the *acting player's* payoff at that specific node—do not mix up Player 1's number and Player 2's number!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Entry game: Entrant chooses Out (0, 5) or In. If In, Incumbent chooses Fight (−1, −1) or Accommodate (2, 2). Solve by backward induction.",
              "reasoning": [
                "Start at Incumbent's node (after In): Fight gives −1, Accommodate gives 2 -> Incumbent picks Accommodate (2, 2).",
                "Step back to Entrant: Out gives 0, In leads to (2, 2) -> Entrant picks In!"
              ],
              "answer": "Entrant enters; Incumbent accommodates -> (2, 2).",
              "interpretation": "Incumbent's threat to Fight is empty—it hurts Incumbent too (−1 < 2)."
            }
          ],
          "guidedPractice": {
            "prompt": "If Fight gave Incumbent +3 instead of −1, what would happen?",
            "hints": [
              "Incumbent would actually prefer Fight!"
            ],
            "solution": [
              "Entrant sees In leads to −1 < 0 -> Entrant stays Out -> (0, 5)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "In the Entry game above (Out=(0,5), In->Fight=(−1,−1), In->Accommodate=(2,2)), what payoff does the Entrant receive under backward induction?",
              "answer": 2,
              "tolerance": 0,
              "explanation": "Incumbent chooses Accommodate (2 > −1), so Entrant chooses In and earns 2."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Evaluate the first player's payoff before solving the second player's response.",
              "correction": "Always start at the final decision nodes and move backward."
            }
          ],
          "summary": [
            "Solve final nodes first, fold winning payoffs backward, repeat to root."
          ],
          "masteryChecklist": [
            "I can solve a 2-stage entry game by backward induction."
          ],
          "labConnections": [
            "Sequential Lab"
          ],
          "derivation": [
            "Start at Incumbent's node (after In): Fight gives −1, Accommodate gives 2 -> Incumbent picks Accommodate (2, 2).",
            "Step back to Entrant: Out gives 0, In leads to (2, 2) -> Entrant picks In!"
          ],
          "worked": {
            "question": "Entry game: Entrant chooses Out (0, 5) or In. If In, Incumbent chooses Fight (−1, −1) or Accommodate (2, 2). Solve by backward induction.",
            "steps": [
              "Start at Incumbent's node (after In): Fight gives −1, Accommodate gives 2 -> Incumbent picks Accommodate (2, 2).",
              "Step back to Entrant: Out gives 0, In leads to (2, 2) -> Entrant picks In!"
            ],
            "answer": "Entrant enters; Incumbent accommodates -> (2, 2)."
          },
          "exercise": {
            "type": "number",
            "prompt": "In the Entry game above (Out=(0,5), In->Fight=(−1,−1), In->Accommodate=(2,2)), what payoff does the Entrant receive under backward induction?",
            "answer": 2,
            "explanation": "Incumbent chooses Accommodate (2 > −1), so Entrant chooses In and earns 2.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Evaluate the first player's payoff before solving the second player's response. Correction: Always start at the final decision nodes and move backward."
        },
        {
          "id": "deep-sequential-03",
          "title": "Subgame perfection and credible threats",
          "objective": "Test whether a Nash equilibrium in a sequential game relies on a non-credible threat.",
          "whyItMatters": "In negotiations, people bluff all the time. Subgame perfection exposes which threats would actually be carried out if called.",
          "prerequisiteConcepts": [
            "deep-sequential-02: Backward induction"
          ],
          "intuition": "Threatening 'If you enter my street, I will burn both our shops down!' is a Nash equilibrium if you stay out—because I never have to burn anything. But if you DO enter, I wouldn't actually light the match! So it is NOT subgame perfect.",
          "analogy": "Checking every room's fire plan—not just assuming nobody will ever pull the alarm.",
          "analogyLimit": "Reputation across *repeated* games can sometimes make tough responses rational in the long run.",
          "concept": "A strategy profile is a Subgame-Perfect Equilibrium (SPE) if it induces a Nash equilibrium in *every* subgame (including ones never reached on the equilibrium path).",
          "vocabulary": [
            {
              "term": "Subgame",
              "meaning": "A self-contained branch of the tree starting at a single decision node."
            },
            {
              "term": "Non-credible threat",
              "meaning": "An off-path action a player promises to take, but wouldn't actually want to execute if reached."
            }
          ],
          "sections": [
            {
              "heading": "All SPE are Nash, not all Nash are SPE",
              "explanation": "SPE is a tighter refinement of Nash equilibrium designed to filter out empty threats."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "In the Entry game, is (Out, Fight) a Nash equilibrium? Is it an SPE?",
              "reasoning": [
                "Nash check: If Incumbent says Fight, Entrant gets −1 < 0 so stays Out. Since Entrant stays Out, Incumbent never hits Fight -> Nash ✓.",
                "SPE check: Inside the subgame after In, Fight gives −1 < 2 -> NOT optimal -> NOT SPE ✗."
              ],
              "answer": "Nash equilibrium, yes; SPE, no (non-credible threat).",
              "interpretation": "Backward induction eliminates (Out, Fight) automatically."
            }
          ],
          "guidedPractice": {
            "prompt": "How can an incumbent make a Fight threat *credible* before an entrant moves?",
            "hints": [
              "Change their payoff or burn their escape bridge!"
            ],
            "solution": [
              "Sign a binding price-match guarantee or sink capacity so Fight becomes profitable (or cheaper than Accommodate) if challenged."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Why does Subgame-Perfect Equilibrium reject (Out, Fight) in the standard entry game?",
              "options": [
                "It gives Player 2 zero payoff",
                "Fight is not a best response inside the subgame after In is played",
                "Out is strictly dominated",
                "Entry games have no Nash equilibria"
              ],
              "answer": 1,
              "explanation": "If called on to act after In, Incumbent strictly prefers Accommodate (2) over Fight (−1)."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Every Nash equilibrium of an extensive-form game is credible.",
              "correction": "Nash ignores optimality at unreached nodes; SPE enforces it everywhere."
            }
          ],
          "summary": [
            "SPE = Nash in every subgame.",
            "Filters out empty threats."
          ],
          "masteryChecklist": [
            "I can test an equilibrium strategy inside unreached subgames."
          ],
          "labConnections": [
            "Sequential Lab"
          ],
          "derivation": [
            "Nash check: If Incumbent says Fight, Entrant gets −1 < 0 so stays Out. Since Entrant stays Out, Incumbent never hits Fight -> Nash ✓.",
            "SPE check: Inside the subgame after In, Fight gives −1 < 2 -> NOT optimal -> NOT SPE ✗."
          ],
          "worked": {
            "question": "In the Entry game, is (Out, Fight) a Nash equilibrium? Is it an SPE?",
            "steps": [
              "Nash check: If Incumbent says Fight, Entrant gets −1 < 0 so stays Out. Since Entrant stays Out, Incumbent never hits Fight -> Nash ✓.",
              "SPE check: Inside the subgame after In, Fight gives −1 < 2 -> NOT optimal -> NOT SPE ✗."
            ],
            "answer": "Nash equilibrium, yes; SPE, no (non-credible threat)."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Why does Subgame-Perfect Equilibrium reject (Out, Fight) in the standard entry game?",
            "answer": 1,
            "explanation": "If called on to act after In, Incumbent strictly prefers Accommodate (2) over Fight (−1).",
            "options": [
              "It gives Player 2 zero payoff",
              "Fight is not a best response inside the subgame after In is played",
              "Out is strictly dominated",
              "Entry games have no Nash equilibria"
            ]
          },
          "pitfall": "Common mistake: Every Nash equilibrium of an extensive-form game is credible. Correction: Nash ignores optimality at unreached nodes; SPE enforces it everywhere."
        },
        {
          "id": "deep-sequential-04",
          "title": "Repeated interaction and discounted payoffs",
          "objective": "Compute the present value of a constant perpetual payoff stream using the geometric series formula V = a / (1 − δ).",
          "whyItMatters": "Evaluating ongoing cooperation vs. one-shot defection requires comparing two infinite streams of future payoffs in today's DZD.",
          "prerequisiteConcepts": [
            "starter-time-02: Discount factor δ"
          ],
          "intuition": "Receiving 10 DZD today, 10δ next period, 10δ² after that... converges cleanly to a single exact number because δ < 1 shrinks distant terms to zero.",
          "analogy": "Calculating the total distance of a bouncing ball that rises 80% as high each bounce.",
          "analogyLimit": "Requires constant per-period payoff a and 0 ≤ δ < 1.",
          "concept": "For constant flow a every period starting today (t = 0) with discount factor 0 ≤ δ < 1: V = a + aδ + aδ² + ... = a / (1 − δ).",
          "vocabulary": [
            {
              "term": "Geometric series",
              "meaning": "An infinite sum where each term equals the previous term times constant ratio δ."
            }
          ],
          "sections": [
            {
              "heading": "First payment next period?",
              "explanation": "If the stream starts at t = 1 (next period), simply multiply by δ: V = δa / (1 − δ)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A contract pays 5,000 DZD per year forever starting today, with δ = 0.9. Find total present value.",
              "reasoning": [
                "V = 5,000 / (1 − 0.9) = 5,000 / 0.1 = 50,000 DZD."
              ],
              "answer": "50,000 DZD",
              "interpretation": "Simple three-line derivation gives exact lifetime value."
            }
          ],
          "guidedPractice": {
            "prompt": "Find V for a = 20 and δ = 0.5.",
            "hints": [
              "Divide 20 by (1 − 0.5)."
            ],
            "solution": [
              "20 / 0.5 = 40."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "What is the present value of receiving 3 per period forever (starting today) when δ = 0.75?",
              "answer": 12,
              "tolerance": 0.01,
              "explanation": "3 / (1 − 0.75) = 3 / 0.25 = 12."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Divide by δ instead of (1 − δ).",
              "correction": "Always divide by (1 − δ) for geometric series sums."
            }
          ],
          "summary": [
            "V = a / (1 − δ) for perpetual streams starting today."
          ],
          "masteryChecklist": [
            "I can derive and compute a / (1 − δ) quickly."
          ],
          "labConnections": [
            "Sequential Lab"
          ],
          "derivation": [
            "Let V = a + aδ + aδ² + ...",
            "Multiply both sides by δ: δV = aδ + aδ² + ...",
            "Subtract second from first: V − δV = a -> V(1 − δ) = a -> V = a / (1 − δ)."
          ],
          "worked": {
            "question": "A contract pays 5,000 DZD per year forever starting today, with δ = 0.9. Find total present value.",
            "steps": [
              "V = 5,000 / (1 − 0.9) = 5,000 / 0.1 = 50,000 DZD."
            ],
            "answer": "50,000 DZD"
          },
          "exercise": {
            "type": "number",
            "prompt": "What is the present value of receiving 3 per period forever (starting today) when δ = 0.75?",
            "answer": 12,
            "explanation": "3 / (1 − 0.75) = 3 / 0.25 = 12.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Divide by δ instead of (1 − δ). Correction: Always divide by (1 − δ) for geometric series sums.",
          "equations": [
            {
              "expression": "V = a / (1 − δ)",
              "questionAnswered": "What is receiving a every single period forever worth today?",
              "symbolDefinitions": [
                {
                  "symbol": "a",
                  "meaning": "Constant per-period payoff",
                  "unit": "DZD/period"
                },
                {
                  "symbol": "δ",
                  "meaning": "Discount factor (0 ≤ δ < 1)",
                  "unit": "unitless"
                }
              ],
              "derivation": [
                "Let V = a + aδ + aδ² + ...",
                "Multiply both sides by δ: δV = aδ + aδ² + ...",
                "Subtract second from first: V − δV = a -> V(1 − δ) = a -> V = a / (1 − δ)."
              ],
              "workedSubstitution": [
                "a = 10, δ = 0.8 -> V = 10 / (1 − 0.8) = 10 / 0.2 = 50."
              ],
              "interpretation": "10 per period forever at δ = 0.8 equals 50 today.",
              "assumptions": [
                "0 ≤ δ < 1."
              ],
              "limitations": [
                "If δ = 1, the infinite sum diverges to infinity."
              ]
            }
          ],
          "equation": "V = a / (1 − δ)"
        },
        {
          "id": "deep-sequential-05",
          "title": "Sustaining cooperation and finite horizons",
          "objective": "Compute the critical discount factor δ* for Grim Trigger cooperation in an infinitely repeated Prisoner's Dilemma.",
          "whyItMatters": "This exact threshold tells you mathematically when long-term relationships defeat short-term greed.",
          "prerequisiteConcepts": [
            "deep-sequential-04: Discounted streams",
            "deep-games-03: Prisoner's Dilemma"
          ],
          "intuition": "Under Grim Trigger, you cooperate as long as nobody cheats; the moment someone cheats, you defect forever. Cooperation holds when 'cooperate forever' beats 'cheat once, then suffer mutual defection forever.'",
          "analogy": "A mutual trust pact with an automatic lifetime ban if either side steals.",
          "analogyLimit": "With a known fixed final round, cooperation unravels from the back unless reputation or uncertainty keeps the end open.",
          "concept": "In an infinitely repeated symmetric PD with Temptation T > Reward R > Punishment P > Sucker S, Grim Trigger sustains mutual cooperation iff δ ≥ (T − R) / (T − P).",
          "vocabulary": [
            {
              "term": "Grim Trigger",
              "meaning": "Cooperate until the first defection, then defect forever."
            },
            {
              "term": "Critical δ*",
              "meaning": "Minimum patience required to keep cooperation self-enforcing."
            }
          ],
          "sections": [
            {
              "heading": "Why finite deadlines hurt cooperation",
              "explanation": "On the last day there is no tomorrow, so both defect. Knowing that, why cooperate on the second-to-last day? It unravels all the way back to day 1!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "With T=6, R=4, P=2, find the minimum δ* to sustain Grim Trigger cooperation.",
              "reasoning": [
                "δ* = (6 − 4) / (6 − 2) = 2 / 4 = 0.50."
              ],
              "answer": "δ* = 0.50",
              "interpretation": "Players must value next round at least half as much as today."
            }
          ],
          "guidedPractice": {
            "prompt": "If cheating temptation T jumps from 5 to 9 (with R=3, P=1), does cooperation become easier or harder?",
            "hints": [
              "Compute new δ* = (9 − 3) / (9 − 1)."
            ],
            "solution": [
              "δ* = 6/8 = 0.75 (up from 0.50) -> harder!"
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "In a repeated PD with T=5, R=3, P=1, what is the minimum discount factor δ* needed for Grim Trigger cooperation?",
              "answer": 0.5,
              "tolerance": 0.01,
              "explanation": "(5 − 3) / (5 − 1) = 2 / 4 = 0.50."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Grim Trigger always sustains cooperation for any δ > 0.",
              "correction": "If players are too impatient (δ < δ*), short-term cheating still beats long-term trust."
            }
          ],
          "summary": [
            "δ* = (T − R) / (T − P).",
            "Known finite ends unravel cooperation."
          ],
          "masteryChecklist": [
            "I can derive and compute δ* for Grim Trigger."
          ],
          "labConnections": [
            "Sequential Lab"
          ],
          "derivation": [
            "Cooperate forever: R / (1 − δ).",
            "Defect today then P forever: T + δP / (1 − δ).",
            "Require R / (1 − δ) ≥ T + δP / (1 − δ). Multiply by (1 − δ): R ≥ T(1 − δ) + δP = T − δ(T − P).",
            "Rearrange: δ(T − P) ≥ T − R -> δ ≥ (T − R) / (T − P)."
          ],
          "worked": {
            "question": "With T=6, R=4, P=2, find the minimum δ* to sustain Grim Trigger cooperation.",
            "steps": [
              "δ* = (6 − 4) / (6 − 2) = 2 / 4 = 0.50."
            ],
            "answer": "δ* = 0.50"
          },
          "exercise": {
            "type": "number",
            "prompt": "In a repeated PD with T=5, R=3, P=1, what is the minimum discount factor δ* needed for Grim Trigger cooperation?",
            "answer": 0.5,
            "explanation": "(5 − 3) / (5 − 1) = 2 / 4 = 0.50.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Grim Trigger always sustains cooperation for any δ > 0. Correction: If players are too impatient (δ < δ*), short-term cheating still beats long-term trust.",
          "equations": [
            {
              "expression": "δ ≥ (T − R) / (T − P)",
              "questionAnswered": "How patient must players be for Grim Trigger cooperation to hold?",
              "symbolDefinitions": [
                {
                  "symbol": "T",
                  "meaning": "One-shot temptation payoff from cheating",
                  "unit": "payoff"
                },
                {
                  "symbol": "R",
                  "meaning": "Mutual cooperation payoff",
                  "unit": "payoff"
                },
                {
                  "symbol": "P",
                  "meaning": "Mutual defection punishment payoff",
                  "unit": "payoff"
                }
              ],
              "derivation": [
                "Cooperate forever: R / (1 − δ).",
                "Defect today then P forever: T + δP / (1 − δ).",
                "Require R / (1 − δ) ≥ T + δP / (1 − δ). Multiply by (1 − δ): R ≥ T(1 − δ) + δP = T − δ(T − P).",
                "Rearrange: δ(T − P) ≥ T − R -> δ ≥ (T − R) / (T − P)."
              ],
              "workedSubstitution": [
                "T=5, R=3, P=1 -> δ ≥ (5 − 3) / (5 − 1) = 2 / 4 = 0.50."
              ],
              "interpretation": "Any patience δ ≥ 0.50 keeps both players cooperating forever!",
              "assumptions": [
                "Infinite horizon (or constant continuation probability); actions are perfectly observed."
              ],
              "limitations": [
                "In a *known finite* horizon T, backward induction unravels cooperation completely from the final round."
              ]
            }
          ],
          "equation": "δ ≥ (T − R) / (T − P)"
        }
      ],
      "conceptMap": [
        "Game Trees & Info Sets -> Backward Induction -> SPE (No Empty Threats) -> Discounted Streams a/(1−δ) -> Grim Trigger δ*"
      ],
      "glossary": [
        {
          "term": "SPE",
          "meaning": "Nash equilibrium induced inside every subgame."
        },
        {
          "term": "Grim Trigger",
          "meaning": "Cooperate until first betrayal, then defect forever."
        }
      ],
      "notationSheet": [
        {
          "symbol": "a/(1−δ)",
          "meaning": "Present value of constant perpetual flow a"
        },
        {
          "symbol": "δ*",
          "meaning": "Minimum patience sustaining cooperation"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "A perpetual payoff of 8 per period starts today with δ = 0.6. What is its present value?",
          "answer": 20,
          "tolerance": 0.01,
          "explanation": "8 / (1 − 0.6) = 8 / 0.4 = 20."
        }
      ],
      "caseStudy": {
        "title": "Supplier quality pact across months",
        "scenario": "Honest delivery earns 40,000 DZD/mo; cutting corners earns 70,000 DZD once then drops to 20,000 DZD/mo after losing trust.",
        "analysis": "δ* = (70k − 40k) / (70k − 20k) = 30 / 50 = 0.60. With realistic monthly patience δ ≈ 0.98, honesty wins easily.",
        "takeaway": "Long-term contracts and observable quality turn temptation into lasting trust."
      },
      "bridge": "Advance to `deep-mechanisms` for bargaining and auctions, or `deep-strategy` to apply sequential thinking in business."
    },
    {
      "id": "deep-mechanisms",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Bargaining, auctions and mechanism design",
      "intro": "Design rules, contracts, and auctions that align self-interested behavior with desirable outcomes—covering Nash bargaining, incentive compatibility, Vickrey (second-price) auctions, and VCG payments.",
      "prerequisites": "Complete `deep-games` and `deep-bayesian-games`.",
      "prerequisiteIds": [
        "deep-games",
        "deep-bayesian-games"
      ],
      "requiredKnowledge": [
        "Dominant strategies",
        "Private types",
        "Payoff maximization"
      ],
      "whyThisComesNext": "Game theory analyzes a fixed game; mechanism design flips it around and asks: *what rules should we invent* so people tell the truth and trade efficiently?",
      "outcomes": [
        "Identify disagreement points and total bargaining surplus",
        "Solve the symmetric Nash bargaining solution",
        "Explain incentive compatibility (IC) and individual rationality (IR)",
        "Prove why truthful bidding is weakly dominant in a second-price (Vickrey) auction",
        "Compute VCG payments as the externality imposed on other bidders"
      ],
      "nextCourseIds": [
        "deep-coalitions",
        "deep-strategy"
      ],
      "units": [
        {
          "id": "deep-mechanisms-01",
          "title": "Bargaining sets and disagreement payoffs",
          "objective": "Compute the bargaining surplus S = total value − (d₁ + d₂) and determine when trade is mutually worthwhile.",
          "whyItMatters": "You cannot negotiate well if you ignore your BATNA (disagreement payoff)—what you keep if talks break down.",
          "prerequisiteConcepts": [
            "deep-games-04: Pareto efficiency"
          ],
          "intuition": "Suppose you will sell your car for at least 900,000 DZD (d₁), and a buyer values it at 1,100,000 DZD (d₂). The pie to split (surplus) is 200,000 DZD!",
          "analogy": "Splitting a pie that only gets baked if both cooks agree.",
          "analogyLimit": "If d₁ + d₂ > total value, no agreement exists—walking away is best.",
          "concept": "A bargaining problem consists of feasible agreements U and a disagreement point (d₁, d₂). The surplus created by agreement is S = V − (d₁ + d₂).",
          "vocabulary": [
            {
              "term": "Disagreement point (d₁, d₂)",
              "meaning": "What each party walks away with if no deal is reached."
            },
            {
              "term": "Surplus",
              "meaning": "Extra value created by cooperating above the sum of disagreement payoffs."
            }
          ],
          "sections": [
            {
              "heading": "Walk-away power shapes deals",
              "explanation": "A stronger outside option raises your disagreement point dᵢ, raising the minimum deal you will accept."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Seller's minimum is 40,000 DZD. Buyer's maximum is 65,000 DZD. What is the bargaining surplus?",
              "reasoning": [
                "Surplus = 65,000 − 40,000 = 25,000 DZD."
              ],
              "answer": "25,000 DZD",
              "interpretation": "Any price between 40,000 and 65,000 DZD leaves both strictly better off."
            }
          ],
          "guidedPractice": {
            "prompt": "If seller wants ≥ 80,000 DZD and buyer will pay ≤ 70,000 DZD, is there a feasible deal?",
            "hints": [
              "Compare max willingness to pay with min acceptable price."
            ],
            "solution": [
              "No—surplus is −10,000 DZD; no mutually beneficial price exists."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "A deal generates 100 total value. Disagreement payoffs are d₁ = 20 and d₂ = 30. What is the bargaining surplus?",
              "answer": 50,
              "tolerance": 0,
              "explanation": "100 − (20 + 30) = 50."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Always split total revenue 50/50.",
              "correction": "Always protect each party's disagreement payoff first, then split the *surplus*."
            }
          ],
          "summary": [
            "Surplus = Total Value − (d₁ + d₂)."
          ],
          "masteryChecklist": [
            "I can compute bargaining surplus and recognize negative-surplus deadlocks."
          ],
          "labConnections": [
            "Mechanism Lab"
          ],
          "derivation": [
            "Surplus = 65,000 − 40,000 = 25,000 DZD."
          ],
          "worked": {
            "question": "Seller's minimum is 40,000 DZD. Buyer's maximum is 65,000 DZD. What is the bargaining surplus?",
            "steps": [
              "Surplus = 65,000 − 40,000 = 25,000 DZD."
            ],
            "answer": "25,000 DZD"
          },
          "exercise": {
            "type": "number",
            "prompt": "A deal generates 100 total value. Disagreement payoffs are d₁ = 20 and d₂ = 30. What is the bargaining surplus?",
            "answer": 50,
            "explanation": "100 − (20 + 30) = 50.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Always split total revenue 50/50. Correction: Always protect each party's disagreement payoff first, then split the *surplus*."
        },
        {
          "id": "deep-mechanisms-02",
          "title": "The Nash bargaining solution",
          "objective": "Compute the symmetric Nash bargaining split: u₁* = d₁ + S/2, u₂* = d₂ + S/2 for transferable utility.",
          "whyItMatters": "The Nash product identifies the unique split satisfying Pareto efficiency, symmetry, invariance and independence of irrelevant alternatives.",
          "prerequisiteConcepts": [
            "deep-mechanisms-01: Disagreement payoffs and surplus"
          ],
          "intuition": "Instead of simply splitting 100 into (50, 50), each party first collects their own walk-away payoff dᵢ, and then they split the *new surplus* evenly!",
          "analogy": "Reimbursing both friends for ingredients first, then splitting the remaining profit equally.",
          "analogyLimit": "Unequal bargaining power weights the Nash product asymmetrically: (u₁−d₁)^α (u₂−d₂)^(1−α).",
          "concept": "The symmetric Nash Bargaining Solution maximizes the Nash product (u₁ − d₁)(u₂ − d₂) over feasible agreements with uᵢ ≥ dᵢ. With fixed transferable surplus S, the exact optimum gives uᵢ* = dᵢ + S/2.",
          "vocabulary": [
            {
              "term": "Nash product",
              "meaning": "Product of each player's gain over their disagreement point: (u₁−d₁)(u₂−d₂)."
            }
          ],
          "sections": [
            {
              "heading": "Check sum",
              "explanation": "Always verify u₁* + u₂* = Total value!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Total = 120, d₁ = 10, d₂ = 50. Find the symmetric Nash bargaining payoffs.",
              "reasoning": [
                "S = 120 − 60 = 60.",
                "S/2 = 30.",
                "u₁* = 10 + 30 = 40; u₂* = 50 + 30 = 80."
              ],
              "answer": "(40, 80)",
              "interpretation": "40 + 80 = 120 ✓."
            }          ],
          "guidedPractice": {
            "prompt": "Find (u₁*, u₂*) when Total = 80, d₁ = 0, d₂ = 20.",
            "hints": [
              "S = 60, split 30/30."
            ],
            "solution": [
              "(30, 50)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Total value is 100, d₁ = 20, d₂ = 30. What is Player 1's symmetric Nash bargaining payoff u₁*?",
              "answer": 45,
              "tolerance": 0.01,
              "explanation": "S = 100 − 50 = 50. u₁* = 20 + 50/2 = 45."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Multiply total payoffs u₁·u₂ instead of gains (u₁−d₁)(u₂−d₂).",
              "correction": "Always subtract disagreement payoffs first."
            }
          ],
          "summary": [
            "Split the surplus S evenly on top of each party's disagreement payoff dᵢ."
          ],
          "masteryChecklist": [
            "I can solve symmetric Nash bargaining splits accurately."
          ],
          "labConnections": [
            "Mechanism Lab"
          ],
          "derivation": [
            "Let x = u₁ − d₁ so u₂ − d₂ = S − x. Product x(S − x) peaks symmetrically at x = S/2."
          ],
          "worked": {
            "question": "Total = 120, d₁ = 10, d₂ = 50. Find the symmetric Nash bargaining payoffs.",
            "steps": [
              "S = 120 − 60 = 60.",
              "S/2 = 30.",
              "u₁* = 10 + 30 = 40; u₂* = 50 + 30 = 80."
            ],
            "answer": "(40, 80)"
          },
          "exercise": {
            "type": "number",
            "prompt": "Total value is 100, d₁ = 20, d₂ = 30. What is Player 1's symmetric Nash bargaining payoff u₁*?",
            "answer": 45,
            "explanation": "S = 100 − 50 = 50. u₁* = 20 + 50/2 = 45.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Multiply total payoffs u₁·u₂ instead of gains (u₁−d₁)(u₂−d₂). Correction: Always subtract disagreement payoffs first.",
          "equations": [
            {
              "expression": "max (u₁ − d₁)(u₂ − d₂)   =>   u₁* = d₁ + S/2,  u₂* = d₂ + S/2",
              "questionAnswered": "How should two symmetric parties split surplus S fairly?",
              "symbolDefinitions": [
                {
                  "symbol": "d₁, d₂",
                  "meaning": "Disagreement payoffs",
                  "unit": "DZD"
                },
                {
                  "symbol": "S",
                  "meaning": "Surplus = Total − (d₁ + d₂)",
                  "unit": "DZD"
                }
              ],
              "derivation": [
                "Let x = u₁ − d₁ so u₂ − d₂ = S − x. Product x(S − x) peaks symmetrically at x = S/2."
              ],
              "workedSubstitution": [
                "d₁ = 20, d₂ = 30, Total = 100 -> S = 50 -> u₁* = 20+25 = 45, u₂* = 30+25 = 55."
              ],
              "interpretation": "Player 2 gets 10 more solely because Player 2's outside option was 10 stronger.",
              "assumptions": [
                "Symmetric bargaining power and transferable utility."
              ],
              "limitations": [
                "Real bargaining also depends on patience, framing, and deadlines."
              ]
            }
          ],
          "equation": "max (u₁ − d₁)(u₂ − d₂)   =>   u₁* = d₁ + S/2,  u₂* = d₂ + S/2"
        },
        {
          "id": "deep-mechanisms-03",
          "title": "Incentive compatibility and private information",
          "objective": "State the two golden constraints of mechanism design: Incentive Compatibility (IC) and Individual Rationality (IR).",
          "whyItMatters": "If you design a rule assuming people will selflessly reveal their secret costs or values, they will game the system.",
          "prerequisiteConcepts": [
            "deep-bayesian-games-01: Private types"
          ],
          "intuition": "A good rule makes telling the truth *your own best move* (IC) and guarantees nobody ends up worse off than walking away (IR).",
          "analogy": "Cutting a cake where one person cuts and the other picks: the cutter wants equal halves purely out of self-interest!",
          "analogyLimit": "Reaching exact efficiency, budget balance, IC, and IR all at once is sometimes mathematically impossible (Myerson–Satterthwaite).",
          "concept": "A direct mechanism is Incentive Compatible (IC) if reporting your true type maximizes your payoff. It is Individually Rational (IR) if participating yields ≥ your outside option (usually 0).",
          "vocabulary": [
            {
              "term": "Incentive compatible (IC)",
              "meaning": "Telling the truth is a best response (or dominant strategy)."
            },
            {
              "term": "Individual rationality (IR)",
              "meaning": "Voluntary participation never leaves a player worse off than skipping."
            }
          ],
          "sections": [
            {
              "heading": "IC prevents gaming; IR prevents boycotts",
              "explanation": "Every practical auction, hiring contract, or pricing tier must check both."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If you ask buyers 'what is your max willingness to pay, and I will charge you that exact amount?', is it IC?",
              "reasoning": [
                "If my value is 100 and I tell the truth, I pay 100 (gain 0). If I lie and say 60, I might buy for 60 (gain 40)!"
              ],
              "answer": "No—violates IC completely!",
              "interpretation": "Charging someone their own reported bid creates an immediate incentive to shade downward."
            }
          ],
          "guidedPractice": {
            "prompt": "Why does 'cut and choose' for two siblings satisfy IC for equal division?",
            "hints": [
              "What happens if the cutter makes one slice bigger?"
            ],
            "solution": [
              "The other sibling takes the bigger slice, leaving the cutter worse off—so honesty maximizes the cutter's own share."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What does 'Incentive Compatibility' mean in mechanism design?",
              "options": [
                "Participants are forced by law to participate",
                "Reporting one's true private value is a player's own best strategy",
                "Everyone gets equal money",
                "The seller maximizes revenue in every possible case"
              ],
              "answer": 1,
              "explanation": "IC aligns honest reporting with self-interest."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Just write a rule forbidding lying.",
              "correction": "Mechanism design builds incentives so lying stops paying off in the first place."
            }
          ],
          "summary": [
            "IC = truth-telling pays best.",
            "IR = participating beats staying home."
          ],
          "masteryChecklist": [
            "I can test whether a simple pricing rule violates IC."
          ],
          "labConnections": [
            "Mechanism Lab"
          ],
          "derivation": [
            "If my value is 100 and I tell the truth, I pay 100 (gain 0). If I lie and say 60, I might buy for 60 (gain 40)!"
          ],
          "worked": {
            "question": "If you ask buyers 'what is your max willingness to pay, and I will charge you that exact amount?', is it IC?",
            "steps": [
              "If my value is 100 and I tell the truth, I pay 100 (gain 0). If I lie and say 60, I might buy for 60 (gain 40)!"
            ],
            "answer": "No—violates IC completely!"
          },
          "exercise": {
            "type": "choice",
            "prompt": "What does 'Incentive Compatibility' mean in mechanism design?",
            "answer": 1,
            "explanation": "IC aligns honest reporting with self-interest.",
            "options": [
              "Participants are forced by law to participate",
              "Reporting one's true private value is a player's own best strategy",
              "Everyone gets equal money",
              "The seller maximizes revenue in every possible case"
            ]
          },
          "pitfall": "Common mistake: Just write a rule forbidding lying. Correction: Mechanism design builds incentives so lying stops paying off in the first place."
        },
        {
          "id": "deep-mechanisms-04",
          "title": "Second-price auctions and truthful bidding",
          "objective": "Prove in three short cases why bidding your exact private valuation b = v is weakly dominant in a Vickrey (second-price) auction.",
          "whyItMatters": "The Vickrey auction is one of the cleanest, most beautiful results in all of economics—used in online ad markets worldwide.",
          "prerequisiteConcepts": [
            "deep-mechanisms-03: IC and IR"
          ],
          "intuition": "Because you pay the *second-highest* bid (NOT your own bid!), changing your bid never changes the price you pay if you win—it only changes *whether* you win!",
          "analogy": "Proxy bidding on an auction site: set your true max and let the system beat rivals by the smallest margin needed.",
          "analogyLimit": "Truthful bidding breaks down if bidders can collude or if bids depend on uncertain common values (winner's curse).",
          "concept": "In a sealed-bid second-price (Vickrey) auction, the highest bidder wins and pays the highest competing bid p = max_{j≠i} bⱼ. Bidding bᵢ = vᵢ is weakly dominant.",
          "vocabulary": [
            {
              "term": "Vickrey auction",
              "meaning": "Sealed-bid auction where highest bidder wins but pays the second-highest bid."
            }
          ],
          "sections": [
            {
              "heading": "Check all three cases of p",
              "explanation": "When p < v, both b=v and b>v win the exact same price p. When p > v, b=v avoids overpaying. Only when p sits *between* your true value and your fake bid can lying matter—and it always hurts you!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Bids are 12,000, 9,500, and 6,000 DZD in a Vickrey auction. Who wins and how much do they pay?",
              "reasoning": [
                "Highest bid: 12,000 wins.",
                "Second-highest bid: 9,500 is the payment."
              ],
              "answer": "Bidder at 12,000 wins and pays 9,500 DZD.",
              "interpretation": "Even if the winner's true value were 12,000, they earn 2,500 DZD surplus."
            }
          ],
          "guidedPractice": {
            "prompt": "Your value is 8,000 DZD and you lie by bidding 11,000 DZD. Rival bids 9,500 DZD. What happens?",
            "hints": [
              "You win at 9,500! Compare to your value 8,000."
            ],
            "solution": [
              "You win and pay 9,500 for an item worth 8,000 -> loss of −1,500 DZD!"
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "In a second-price auction, bids are 15,000, 11,000, and 8,000 DZD. How many DZD does the winner pay?",
              "answer": 11000,
              "tolerance": 0,
              "unit": "DZD",
              "explanation": "Highest bidder (15,000) wins and pays the second-highest bid (11,000 DZD)."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Shade your bid below your true value in a second-price auction.",
              "correction": "Shading never lowers the price you pay if you win—it only risks losing profitable wins."
            }
          ],
          "summary": [
            "Vickrey: highest wins, pays second-highest.",
            "Truthful bidding b = v is weakly dominant."
          ],
          "masteryChecklist": [
            "I can prove why overbidding and underbidding both hurt in a Vickrey auction."
          ],
          "labConnections": [
            "Mechanism Lab"
          ],
          "derivation": [
            "Overbidding (b > v) can only hurt: if v < p < b, you win and pay p > v (loss!).",
            "Underbidding (b < v) can only hurt: if b < p < v, you miss a profitable win (0 instead of v − p > 0).",
            "Therefore b = v weakly dominates every other bid!"
          ],
          "worked": {
            "question": "Bids are 12,000, 9,500, and 6,000 DZD in a Vickrey auction. Who wins and how much do they pay?",
            "steps": [
              "Highest bid: 12,000 wins.",
              "Second-highest bid: 9,500 is the payment."
            ],
            "answer": "Bidder at 12,000 wins and pays 9,500 DZD."
          },
          "exercise": {
            "type": "number",
            "prompt": "In a second-price auction, bids are 15,000, 11,000, and 8,000 DZD. How many DZD does the winner pay?",
            "answer": 11000,
            "explanation": "Highest bidder (15,000) wins and pays the second-highest bid (11,000 DZD).",
            "tolerance": 0,
            "unit": "DZD"
          },
          "pitfall": "Common mistake: Shade your bid below your true value in a second-price auction. Correction: Shading never lowers the price you pay if you win—it only risks losing profitable wins.",
          "equations": [
            {
              "expression": "uᵢ = vᵢ − p  (if bᵢ > p)   |   0  (if bᵢ < p)",
              "questionAnswered": "What does bidder i earn in a second-price auction?",
              "symbolDefinitions": [
                {
                  "symbol": "vᵢ",
                  "meaning": "Bidder i's true private value",
                  "unit": "DZD"
                },
                {
                  "symbol": "p",
                  "meaning": "Highest competing bid",
                  "unit": "DZD"
                }
              ],
              "derivation": [
                "Overbidding (b > v) can only hurt: if v < p < b, you win and pay p > v (loss!).",
                "Underbidding (b < v) can only hurt: if b < p < v, you miss a profitable win (0 instead of v − p > 0).",
                "Therefore b = v weakly dominates every other bid!"
              ],
              "workedSubstitution": [
                "Your value v=10,000 DZD. Bids: you 10,000, rival 7,500 -> you win, pay 7,500, gain 2,500 DZD."
              ],
              "interpretation": "Truth-telling beats both shading and exaggerating.",
              "assumptions": [
                "Private independent values; no collusion."
              ],
              "limitations": [
                "Sellers sometimes fear bidders distrust sealed second-price handling."
              ]
            }
          ],
          "equation": "uᵢ = vᵢ − p  (if bᵢ > p)   |   0  (if bᵢ < p)"
        },
        {
          "id": "deep-mechanisms-05",
          "title": "VCG payments and externalities",
          "objective": "Compute the VCG payment of a winner as the exact welfare harm (externality) their presence imposes on everyone else.",
          "whyItMatters": "VCG generalizes the second-price auction to multiple items, public projects, and complex allocations—keeping truth-telling dominant!",
          "prerequisiteConcepts": [
            "deep-mechanisms-04: Second-price auction"
          ],
          "intuition": "Think of the single-item Vickrey auction: if you hadn't shown up, the second-highest bidder would have gotten the item! So the harm you impose on others equals their value—the second-highest bid!",
          "analogy": "Paying for the seat you take by compensating the value of the person bumped out.",
          "analogyLimit": "VCG can collect zero revenue in extreme cases and is vulnerable to shill bids/coalitions.",
          "concept": "Vickrey–Clarke–Groves (VCG) allocates items to maximize total reported value Σ vᵢ, and charges each agent i the Clarke pivot payment: (best total value of *others* WITHOUT i) − (total value of *others* WITH i).",
          "vocabulary": [
            {
              "term": "Externality",
              "meaning": "The impact (harm or loss) your participation creates for everyone else."
            },
            {
              "term": "VCG payment",
              "meaning": "Others' best welfare without you MINUS others' actual welfare with you."
            }
          ],
          "sections": [
            {
              "heading": "Check the single-item case",
              "explanation": "With 1 item and values (10, 8, 5): without A, B wins (8). With A, others get 0. A pays 8 − 0 = 8 (exact Vickrey payment!)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Two identical seats. Values: A=12, B=9, C=4. Find A's VCG payment.",
              "reasoning": [
                "With A: seats go to A & B. Others' value = B = 9.",
                "Without A: seats go to B & C. Others' value = 9 + 4 = 13.",
                "A's VCG payment = 13 − 9 = 4."
              ],
              "answer": "4",
              "interpretation": "A pays C's value because C got bumped."
            }
          ],
          "guidedPractice": {
            "prompt": "In the same example, what does B pay?",
            "hints": [
              "Without B, A & C win (12+4=16). With B, others = A = 12."
            ],
            "solution": [
              "B pays 16 − 12 = 4."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Two identical items, three bidders with values A=10, B=7, C=6. What is winner A's VCG payment?",
              "answer": 6,
              "tolerance": 0,
              "explanation": "Without A: B+C = 13. With A: others (B) = 7. Payment = 13 − 7 = 6."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Charge winners their own reported value.",
              "correction": "VCG never uses winner i's own reported value to compute i's payment—only the harm to others."
            }
          ],
          "summary": [
            "VCG payment = others' best welfare without you − others' welfare with you."
          ],
          "masteryChecklist": [
            "I can compute VCG payments for 1-item and 2-item allocations."
          ],
          "labConnections": [
            "Mechanism Lab"
          ],
          "derivation": [
            "Replicates the exact externality so player i maximizes (vᵢ − pᵢ) = total social welfare!"
          ],
          "worked": {
            "question": "Two identical seats. Values: A=12, B=9, C=4. Find A's VCG payment.",
            "steps": [
              "With A: seats go to A & B. Others' value = B = 9.",
              "Without A: seats go to B & C. Others' value = 9 + 4 = 13.",
              "A's VCG payment = 13 − 9 = 4."
            ],
            "answer": "4"
          },
          "exercise": {
            "type": "number",
            "prompt": "Two identical items, three bidders with values A=10, B=7, C=6. What is winner A's VCG payment?",
            "answer": 6,
            "explanation": "Without A: B+C = 13. With A: others (B) = 7. Payment = 13 − 7 = 6.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Charge winners their own reported value. Correction: VCG never uses winner i's own reported value to compute i's payment—only the harm to others.",
          "equations": [
            {
              "expression": "pᵢ = W₋ᵢ(without i) − W₋ᵢ(with i)",
              "questionAnswered": "How much should player i pay in a VCG mechanism?",
              "symbolDefinitions": [
                {
                  "symbol": "W₋ᵢ(without i)",
                  "meaning": "Max sum of others' values if i were absent",
                  "unit": "DZD"
                },
                {
                  "symbol": "W₋ᵢ(with i)",
                  "meaning": "Sum of others' values in the chosen allocation with i present",
                  "unit": "DZD"
                }
              ],
              "derivation": [
                "Replicates the exact externality so player i maximizes (vᵢ − pᵢ) = total social welfare!"
              ],
              "workedSubstitution": [
                "2 identical items. Values: A=10, B=8, C=5. Winners: A & B. Without A, B & C win (8+5=13). With A, B wins among others (8). A pays 13 − 8 = 5!"
              ],
              "interpretation": "A pays 5—the value of C, who was bumped out by A.",
              "assumptions": [
                "Quasilinear payoffs (value minus money)."
              ],
              "limitations": [
                "Vulnerable to collusion and sometimes yields very low seller revenue."
              ]
            }
          ],
          "equation": "pᵢ = W₋ᵢ(without i) − W₋ᵢ(with i)"
        }
      ],
      "conceptMap": [
        "Bargaining Surplus -> Nash Bargaining -> IC & IR -> Second-Price (Vickrey) Auction -> VCG Externality Payments"
      ],
      "glossary": [
        {
          "term": "Incentive compatible",
          "meaning": "Honesty is a player's own best strategy."
        },
        {
          "term": "VCG payment",
          "meaning": "Welfare loss imposed on other participants."
        }
      ],
      "notationSheet": [
        {
          "symbol": "dᵢ",
          "meaning": "Player i's disagreement payoff"
        },
        {
          "symbol": "pᵢ",
          "meaning": "VCG payment of player i"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "Three bidders value 1 item at 50, 35, and 20. What does the winner pay in a Vickrey / VCG auction?",
          "answer": 35,
          "tolerance": 0,
          "explanation": "The winner (50) pays the highest competing bid (35)."
        }
      ],
      "caseStudy": {
        "title": "Allocating two delivery slots to three contractors",
        "scenario": "Contractors value the slots at 90k, 70k, and 45k DZD.",
        "analysis": "VCG awards slots to the top two (90k, 70k) and charges each 45k DZD—inducing honest bids without strategic bluffing.",
        "takeaway": "Good rules price the externality each winner creates for the excluded runner-up."
      },
      "bridge": "Contrast VCG with cooperative allocation in `deep-coalitions` (Shapley value)."
    },
    {
      "id": "deep-optimization",
      "path": "deep",
      "level": "Level B — Core theory",
      "title": "Optimization: linear programming, duality and integer decisions",
      "intro": "Translate real resource problems into linear programs, understand vertices, duality and shadow prices, handle indivisible integer decisions with branch-and-bound, and diagnose infeasibility and sensitivity.",
      "prerequisites": "Complete `starter-optimization` and `starter-math`.",
      "prerequisiteIds": [
        "starter-optimization",
        "starter-math"
      ],
      "requiredKnowledge": [
        "Decision variables & parameters",
        "Inequalities and feasible sets",
        "Corner-point optimality"
      ],
      "whyThisComesNext": "Allocation, routing, staffing, blending and scheduling problems across STRATOS all run on linear and integer programming.",
      "outcomes": [
        "Formulate a word problem as a complete linear program (LP)",
        "Explain why bounded LP optima occur at vertices",
        "Interpret dual variables as shadow prices (marginal resource value)",
        "Explain why rounding LP answers fails for integer problems and how branch-and-bound solves them",
        "Read sensitivity, infeasibility and unboundedness diagnostics"
      ],
      "nextCourseIds": [
        "deep-network",
        "deep-portfolio",
        "deep-robust"
      ],
      "units": [
        {
          "id": "deep-optimization-01",
          "title": "From a word problem to a linear program",
          "objective": "Write a complete LP with clearly typed decision variables, a linear objective, linear constraints and non-negativity.",
          "whyItMatters": "A solver cannot read your story—it only reads exact algebraic expressions.",
          "prerequisiteConcepts": [
            "starter-optimization-02: Decision variables",
            "starter-optimization-03: Constraints"
          ],
          "intuition": "Think of a four-line recipe: (1) What are x and y? (2) What do we maximize/minimize? (3) What limits apply? (4) Can x and y be negative?",
          "analogy": "Translating a cooking recipe into exact grams and oven temperatures.",
          "analogyLimit": "In a *linear* program, multiplying x by x (x²) or x by y (xy) is NOT allowed.",
          "concept": "A linear program (LP) optimizes a linear objective cᵀx subject to linear inequalities Ax ≤ b and bounds (typically x ≥ 0).",
          "vocabulary": [
            {
              "term": "Linear expression",
              "meaning": "A sum of constants times single variables (e.g., 3x + 5y), with no powers or products of variables."
            }
          ],
          "sections": [
            {
              "heading": "Check unit consistency",
              "explanation": "In 2x + 3y ≤ 40, if 40 is hours, then 2x must be hours and 3y must be hours!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Product A earns 3,000 DZD (needs 2h), Product B earns 2,000 DZD (needs 1h), total 40h. Write the LP.",
              "reasoning": [
                "Variables: x = units of A, y = units of B.",
                "Objective: Max 3,000x + 2,000y.",
                "Constraints: 2x + y ≤ 40, x ≥ 0, y ≥ 0."
              ],
              "answer": "Max 3,000x + 2,000y s.t. 2x + y ≤ 40, x, y ≥ 0.",
              "interpretation": "Notice B earns 2,000 DZD/hour while A earns 1,500 DZD/hour—so B wins!"
            }
          ],
          "guidedPractice": {
            "prompt": "Why is 'Max 5x + 2xy' NOT a linear program?",
            "hints": [
              "Look at the term xy."
            ],
            "solution": [
              "xy multiplies two decision variables together, making it nonlinear."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which expression is valid inside a linear program?",
              "options": [
                "3x² + 2y",
                "4x + 5y",
                "2xy + y",
                "10 / x + y"
              ],
              "answer": 1,
              "explanation": "Only sums of constants times single variables (4x + 5y) are linear."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Ignore unit matching in constraints.",
              "correction": "Left side and right side of every constraint must share the exact same unit."
            }
          ],
          "summary": [
            "LP = linear objective + linear constraints + variable bounds."
          ],
          "masteryChecklist": [
            "I can write a clean 2-variable LP from a word problem."
          ],
          "labConnections": [
            "Optimization Lab"
          ],
          "derivation": [
            "Variables: x = units of A, y = units of B.",
            "Objective: Max 3,000x + 2,000y.",
            "Constraints: 2x + y ≤ 40, x ≥ 0, y ≥ 0."
          ],
          "worked": {
            "question": "Product A earns 3,000 DZD (needs 2h), Product B earns 2,000 DZD (needs 1h), total 40h. Write the LP.",
            "steps": [
              "Variables: x = units of A, y = units of B.",
              "Objective: Max 3,000x + 2,000y.",
              "Constraints: 2x + y ≤ 40, x ≥ 0, y ≥ 0."
            ],
            "answer": "Max 3,000x + 2,000y s.t. 2x + y ≤ 40, x, y ≥ 0."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which expression is valid inside a linear program?",
            "answer": 1,
            "explanation": "Only sums of constants times single variables (4x + 5y) are linear.",
            "options": [
              "3x² + 2y",
              "4x + 5y",
              "2xy + y",
              "10 / x + y"
            ]
          },
          "pitfall": "Common mistake: Ignore unit matching in constraints. Correction: Left side and right side of every constraint must share the exact same unit."
        },
        {
          "id": "deep-optimization-02",
          "title": "Feasible regions, vertices and optimality",
          "objective": "Solve a two-constraint LP by finding the exact intersection vertex and comparing all feasible corners.",
          "whyItMatters": "Understanding vertices shows you *why* simplex-type solvers jump from corner to corner so fast.",
          "prerequisiteConcepts": [
            "starter-optimization-04: Corner points",
            "starter-math-05: Solving equations"
          ],
          "intuition": "The intersection of two tight constraints is just solving two equations with two unknowns.",
          "analogy": "Finding where two straight fences meet on a map.",
          "analogyLimit": "If two parallel lines match the objective's slope, an entire edge of points ties for optimal.",
          "concept": "Fundamental Theorem of LP: if a bounded non-empty LP has an optimal solution, at least one extreme point (vertex) achieves it.",
          "vocabulary": [
            {
              "term": "Vertex (Extreme point)",
              "meaning": "A corner where active constraints intersect and cannot be written as an average of two other feasible points."
            }
          ],
          "sections": [
            {
              "heading": "Check intersection feasibility",
              "explanation": "Two lines always cross somewhere on the plane—always verify that the crossing point obeys ALL remaining constraints!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Find where x + y = 6 and 2x + y = 10 intersect.",
              "reasoning": [
                "Subtract first from second: (2x + y) − (x + y) = 10 − 6 -> x = 4.",
                "Plug x=4 into x + y = 6 -> y = 2."
              ],
              "answer": "(4, 2)",
              "interpretation": "Double-check: 4+2=6 ✓, 2(4)+2=10 ✓."
            }
          ],
          "guidedPractice": {
            "prompt": "Find the intersection of x + y = 8 and x − y = 2.",
            "hints": [
              "Add the two equations together."
            ],
            "solution": [
              "2x = 10 -> x = 5, then y = 3."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Maximize Z = 5x + 3y subject to x + y ≤ 6, x ≤ 4, x ≥ 0, y ≥ 0. What is the maximum value of Z?",
              "answer": 26,
              "tolerance": 0,
              "explanation": "Corners: (0,0)->0, (0,6)->18, (4,2)->20+6=26, (4,0)->20. Maximum is 26 at (4,2)."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Any two lines' crossing point is feasible.",
              "correction": "Always check every other constraint, including x ≥ 0 and y ≥ 0."
            }
          ],
          "summary": [
            "Bounded LP optima live at vertices."
          ],
          "masteryChecklist": [
            "I can find the intersection of two constraints and evaluate Z at all corners."
          ],
          "labConnections": [
            "Optimization Lab"
          ],
          "derivation": [
            "Subtract first from second: (2x + y) − (x + y) = 10 − 6 -> x = 4.",
            "Plug x=4 into x + y = 6 -> y = 2."
          ],
          "worked": {
            "question": "Find where x + y = 6 and 2x + y = 10 intersect.",
            "steps": [
              "Subtract first from second: (2x + y) − (x + y) = 10 − 6 -> x = 4.",
              "Plug x=4 into x + y = 6 -> y = 2."
            ],
            "answer": "(4, 2)"
          },
          "exercise": {
            "type": "number",
            "prompt": "Maximize Z = 5x + 3y subject to x + y ≤ 6, x ≤ 4, x ≥ 0, y ≥ 0. What is the maximum value of Z?",
            "answer": 26,
            "explanation": "Corners: (0,0)->0, (0,6)->18, (4,2)->20+6=26, (4,0)->20. Maximum is 26 at (4,2).",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Any two lines' crossing point is feasible. Correction: Always check every other constraint, including x ≥ 0 and y ≥ 0."
        },
        {
          "id": "deep-optimization-03",
          "title": "Duality and shadow prices",
          "objective": "Interpret a constraint's shadow price as the exact marginal gain in the objective from 1 extra unit of that resource.",
          "whyItMatters": "Shadow prices tell a manager *which bottleneck* is worth paying extra money to expand—and which unused resource has zero value right now!",
          "prerequisiteConcepts": [
            "deep-optimization-02: Vertices and binding constraints"
          ],
          "intuition": "If your bakery has 20 kg of unused flour (slack!), getting 1 more kg earns you 0 DZD. If your oven is running 100% full (binding!), getting 1 more oven-hour might earn you 1,500 DZD. That 1,500 DZD is the shadow price!",
          "analogy": "How much you would pay for one extra hour of exam time: zero if you finished early, huge if you ran out of time mid-essay.",
          "analogyLimit": "A shadow price holds only within a valid range before a *different* constraint becomes the new bottleneck.",
          "concept": "Every primal LP has a paired dual LP. At optimality, Strong Duality guarantees Primal* = Dual*. Each dual variable yᵢ (shadow price) equals ∂Z*/∂bᵢ—the gain per extra unit of resource i within its allowable range. Complementary slackness says: non-binding constraint => shadow price = 0.",
          "vocabulary": [
            {
              "term": "Shadow price (Dual variable)",
              "meaning": "Change in optimal objective value per 1-unit increase in a constraint's right-hand side bᵢ."
            },
            {
              "term": "Complementary slackness",
              "meaning": "Any resource with leftover slack has a shadow price of exactly zero."
            }
          ],
          "sections": [
            {
              "heading": "Decision rule for buying extra capacity",
              "explanation": "Buy extra capacity when Market Price < Shadow Price."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A workshop has 12 hours of unused sanding time and 0 hours of unused cutting time (shadow price = 1,200 DZD/hr). Someone offers 1 extra sanding hour for 200 DZD and 1 extra cutting hour for 900 DZD. Which should you buy?",
              "reasoning": [
                "Sanding has slack -> shadow price = 0 DZD < 200 DZD (skip!).",
                "Cutting shadow price = 1,200 DZD > 900 DZD (buy! Net gain +300 DZD)."
              ],
              "answer": "Buy cutting hour (+300 DZD net); skip sanding hour.",
              "interpretation": "Shadow prices focus spending strictly on true bottlenecks."
            }
          ],
          "guidedPractice": {
            "prompt": "If a constraint has slack = 5 units, what is its shadow price?",
            "hints": [
              "Complementary slackness."
            ],
            "solution": [
              "0! Extra unused capacity adds zero profit."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "A binding labor constraint has a shadow price of 500 DZD/hour. Within the allowable range, how much does optimal profit increase if you add 4 hours?",
              "answer": 2000,
              "tolerance": 0,
              "unit": "DZD",
              "explanation": "500 × 4 = 2,000 DZD."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A shadow price applies for unlimited expansion.",
              "correction": "It holds only within the allowable range before another bottleneck takes over."
            }
          ],
          "summary": [
            "Non-binding => shadow price = 0.",
            "Buy extra resource when cost < shadow price."
          ],
          "masteryChecklist": [
            "I can interpret shadow prices and apply complementary slackness."
          ],
          "labConnections": [
            "Optimization Lab"
          ],
          "derivation": [
            "Re-solving the optimal basis with bᵢ + Δbᵢ shifts Z* linearly at rate yᵢ until another constraint binds."
          ],
          "worked": {
            "question": "A workshop has 12 hours of unused sanding time and 0 hours of unused cutting time (shadow price = 1,200 DZD/hr). Someone offers 1 extra sanding hour for 200 DZD and 1 extra cutting hour for 900 DZD. Which should you buy?",
            "steps": [
              "Sanding has slack -> shadow price = 0 DZD < 200 DZD (skip!).",
              "Cutting shadow price = 1,200 DZD > 900 DZD (buy! Net gain +300 DZD)."
            ],
            "answer": "Buy cutting hour (+300 DZD net); skip sanding hour."
          },
          "exercise": {
            "type": "number",
            "prompt": "A binding labor constraint has a shadow price of 500 DZD/hour. Within the allowable range, how much does optimal profit increase if you add 4 hours?",
            "answer": 2000,
            "explanation": "500 × 4 = 2,000 DZD.",
            "tolerance": 0,
            "unit": "DZD"
          },
          "pitfall": "Common mistake: A shadow price applies for unlimited expansion. Correction: It holds only within the allowable range before another bottleneck takes over.",
          "equations": [
            {
              "expression": "ΔZ* ≈ yᵢ × Δbᵢ   (for small Δbᵢ inside allowable range)",
              "questionAnswered": "How much extra profit do we gain if we buy Δbᵢ more units of resource i?",
              "symbolDefinitions": [
                {
                  "symbol": "yᵢ",
                  "meaning": "Shadow price of constraint i",
                  "unit": "objective / resource unit"
                },
                {
                  "symbol": "Δbᵢ",
                  "meaning": "Extra resource added",
                  "unit": "resource unit"
                }
              ],
              "derivation": [
                "Re-solving the optimal basis with bᵢ + Δbᵢ shifts Z* linearly at rate yᵢ until another constraint binds."
              ],
              "workedSubstitution": [
                "Shadow price = 400 DZD/hour, add 3 hours -> ΔZ* = +1,200 DZD."
              ],
              "interpretation": "Worth buying extra hours only if they cost LESS than 400 DZD/hour.",
              "assumptions": [
                "Δbᵢ stays inside the basis's allowable sensitivity range."
              ],
              "limitations": [
                "Beyond that range, the shadow price changes (usually drops)."
              ]
            }
          ],
          "equation": "ΔZ* ≈ yᵢ × Δbᵢ   (for small Δbᵢ inside allowable range)"
        },
        {
          "id": "deep-optimization-04",
          "title": "Integer programming and branch-and-bound",
          "objective": "Explain why naive rounding of fractional LP answers fails and trace the basic logic of branch-and-bound.",
          "whyItMatters": "You cannot hire 2.4 trucks, build 0.7 factories, or assign 0.5 of a doctor to a shift.",
          "prerequisiteConcepts": [
            "deep-optimization-02: Vertices"
          ],
          "intuition": "Suppose the continuous LP says 'buy 2.4 trucks'. Branch-and-bound splits the problem into two cleaner worlds: (A) trucks ≤ 2, and (B) trucks ≥ 3! It keeps splitting and throwing away branches that can't beat the best integer solution found so far.",
          "analogy": "Exploring a tree of possibilities while pruning dead-end branches early.",
          "analogyLimit": "Worst-case integer programs can take much longer than LPs because of combinatorial branching.",
          "concept": "An Integer Program (IP) adds integrality constraints x ∈ ℤ (or binary x ∈ {0, 1}). The LP relaxation drops integrality to give an optimistic upper bound (for maximization). Branch-and-bound recursively partitions fractional variables (x ≤ ⌊x*⌋ vs x ≥ ⌈x*⌉) and prunes infeasible or dominated subproblems.",
          "vocabulary": [
            {
              "term": "LP relaxation",
              "meaning": "Same problem with integer rules temporarily dropped; gives a bound."
            },
            {
              "term": "Branch-and-bound",
              "meaning": "Exact IP algorithm splitting fractional variables and pruning inferior branches."
            }
          ],
          "sections": [
            {
              "heading": "Why rounding can break constraints",
              "explanation": "Rounding 2.4 up to 3 can violate budget limits; rounding down to 2 can leave big profits on the table."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "An LP relaxation maximizes profit at 104.5 with x = 2.6. If you already found a valid integer solution with profit 100, and branch x ≤ 2 gives LP bound 98, should you explore x ≤ 2 further?",
              "reasoning": [
                "98 < 100! Even relaxing integrality, branch x ≤ 2 can never beat 100."
              ],
              "answer": "No—prune branch x ≤ 2 immediately!",
              "interpretation": "Pruning saves huge amounts of search time without losing optimality."
            }
          ],
          "guidedPractice": {
            "prompt": "For a maximization IP, is the LP relaxation bound ≥ or ≤ the true integer optimum?",
            "hints": [
              "Allowing fractions enlarges the feasible set."
            ],
            "solution": [
              "≥ (optimistic upper bound)."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "In branch-and-bound for a maximization problem, when can you safely prune a subproblem?",
              "options": [
                "Whenever its variable is fractional",
                "When it is infeasible OR its LP bound is ≤ the best integer solution already found",
                "Whenever its objective is positive",
                "Never—you must check every integer point"
              ],
              "answer": 1,
              "explanation": "If a branch is infeasible or its optimistic upper bound cannot beat an already-found valid integer solution, nothing inside it can be optimal."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Just round every LP optimum to the nearest whole number.",
              "correction": "Rounding can easily produce infeasible or suboptimal solutions."
            }
          ],
          "summary": [
            "LP relaxation gives an optimistic bound.",
            "Branch on fractional x into ≤ ⌊x⌋ and ≥ ⌈x⌉; prune dominated branches."
          ],
          "masteryChecklist": [
            "I know why naive rounding fails and how branch-and-bound prunes."
          ],
          "labConnections": [
            "Optimization Lab"
          ],
          "derivation": [
            "98 < 100! Even relaxing integrality, branch x ≤ 2 can never beat 100."
          ],
          "worked": {
            "question": "An LP relaxation maximizes profit at 104.5 with x = 2.6. If you already found a valid integer solution with profit 100, and branch x ≤ 2 gives LP bound 98, should you explore x ≤ 2 further?",
            "steps": [
              "98 < 100! Even relaxing integrality, branch x ≤ 2 can never beat 100."
            ],
            "answer": "No—prune branch x ≤ 2 immediately!"
          },
          "exercise": {
            "type": "choice",
            "prompt": "In branch-and-bound for a maximization problem, when can you safely prune a subproblem?",
            "answer": 1,
            "explanation": "If a branch is infeasible or its optimistic upper bound cannot beat an already-found valid integer solution, nothing inside it can be optimal.",
            "options": [
              "Whenever its variable is fractional",
              "When it is infeasible OR its LP bound is ≤ the best integer solution already found",
              "Whenever its objective is positive",
              "Never—you must check every integer point"
            ]
          },
          "pitfall": "Common mistake: Just round every LP optimum to the nearest whole number. Correction: Rounding can easily produce infeasible or suboptimal solutions."
        },
        {
          "id": "deep-optimization-05",
          "title": "Sensitivity, infeasibility and model diagnosis",
          "objective": "Diagnose infeasible, unbounded, and knife-edge optimal models before trusting any output.",
          "whyItMatters": "In practice, building the first version of an LP rarely works on try 1. Knowing how to debug status codes saves hours.",
          "prerequisiteConcepts": [
            "starter-optimization-05: Solver statuses",
            "deep-optimization-03: Shadow prices"
          ],
          "intuition": "Infeasible means you asked for the impossible (tighten less!). Unbounded means you forgot a ceiling (add a limit!). High sensitivity means small input errors flip the winner.",
          "analogy": "Pre-flight checklist before taking off with an automated autopilot.",
          "analogyLimit": "A feasible optimal solution can still be practically fragile if real data drifts by 2%.",
          "concept": "Sensitivity analysis checks how changes in objective coefficients cᵢ or right-hand sides bᵢ alter the optimal decision. Model diagnosis resolves infeasibility (conflicting constraints) and unboundedness (missing upper bounds).",
          "vocabulary": [
            {
              "term": "Allowable range",
              "meaning": "Interval over which a parameter can vary while keeping the same optimal corner/basis."
            }
          ],
          "sections": [
            {
              "heading": "Three fast debugging checks",
              "explanation": "1. Infeasible -> check opposite inequalities (x ≥ 10 and x ≤ 8). 2. Unbounded -> check for missing capacity/demand cap. 3. Fragile -> test ±10% changes to key cost guesses."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A diet model requires ≥ 2,000 calories and ≤ 1,500 calories. Diagnosis?",
              "reasoning": [
                "Contradictory bounds leave zero feasible points."
              ],
              "answer": "Infeasible",
              "interpretation": "Relax one of the conflicting bounds."
            }
          ],
          "guidedPractice": {
            "prompt": "Why does leaving out demand caps make a 'max profit' model report Unbounded?",
            "hints": [
              "What happens if you let x = 1,000,000,000?"
            ],
            "solution": [
              "Nothing stops the solver from producing infinite units for infinite profit."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "If an LP solver returns 'Unbounded', what is the MOST likely modeling issue?",
              "options": [
                "Two constraints contradict each other",
                "A real-world limit (budget, capacity, or demand) was omitted",
                "The optimal value is zero",
                "Integer rounding failed"
              ],
              "answer": 1,
              "explanation": "Unbounded means the objective can grow infinitely without hitting any constraint."
            }
          ],
          "misconceptions": [            {
              "misconception": "Treat an Optimal solver output as immune to data errors.",
              "correction": "Always stress-test sensitive parameters within realistic uncertainty bands."
            }
          ],
          "summary": [
            "Infeasible = conflict; Unbounded = missing cap; Sensitivity = test ±10% drift."
          ],
          "masteryChecklist": [
            "I can diagnose Infeasible vs Unbounded and check parameter sensitivity."
          ],
          "labConnections": [
            "Optimization Lab",
            "Robustness Lab"
          ],
          "derivation": [
            "Contradictory bounds leave zero feasible points."
          ],
          "worked": {
            "question": "A diet model requires ≥ 2,000 calories and ≤ 1,500 calories. Diagnosis?",
            "steps": [
              "Contradictory bounds leave zero feasible points."
            ],
            "answer": "Infeasible"
          },
          "exercise": {
            "type": "choice",
            "prompt": "If an LP solver returns 'Unbounded', what is the MOST likely modeling issue?",
            "answer": 1,
            "explanation": "Unbounded means the objective can grow infinitely without hitting any constraint.",
            "options": [
              "Two constraints contradict each other",
              "A real-world limit (budget, capacity, or demand) was omitted",
              "The optimal value is zero",
              "Integer rounding failed"
            ]
          },
          "pitfall": "Common mistake: Treat an Optimal solver output as immune to data errors. Correction: Always stress-test sensitive parameters within realistic uncertainty bands."
        }
      ],
      "conceptMap": [
        "LP Formulation -> Vertices & Corners -> Duality & Shadow Prices -> Integer Branch-and-Bound -> Diagnostics & Sensitivity"
      ],
      "glossary": [
        {
          "term": "Shadow price",
          "meaning": "Marginal objective gain per 1 extra unit of a resource."
        },
        {
          "term": "LP relaxation",
          "meaning": "Dropping integer constraints to obtain a bounding LP."
        }
      ],
      "notationSheet": [
        {
          "symbol": "yᵢ",
          "meaning": "Shadow price (dual variable) of constraint i"
        },
        {
          "symbol": "s.t.",
          "meaning": "subject to"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "A binding constraint has shadow price 350 DZD/unit. Adding 2 units inside the allowable range increases Z* by how many DZD?",
          "answer": 700,
          "tolerance": 0,
          "unit": "DZD",
          "explanation": "350 × 2 = 700 DZD."
        }
      ],
      "caseStudy": {
        "title": "Workshop expansion decision via shadow prices",
        "scenario": "Oven time is maxed out (shadow price 900 DZD/hr); mixing table has 6h slack.",
        "analysis": "Renting extra oven time at 500 DZD/hr nets +400 DZD/hr immediately. Expanding the mixing table yields 0 DZD.",
        "takeaway": "Always invest in the binding constraint first."
      },
      "bridge": "Apply optimization next in `deep-network` (shortest path, max flow, scheduling) and `deep-portfolio` (variance minimization)."
    },
    {
      "id": "deep-causal",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Causal inference: identification before estimation",
      "intro": "Learn what separates correlation from causal identification using potential outcomes, causal DAGs (confounders, mediators, colliders), randomization, difference-in-differences, instrumental variables and regression discontinuity.",
      "prerequisites": "Complete `starter-evidence` and `starter-probability`.",
      "prerequisiteIds": [
        "starter-evidence",
        "starter-probability"
      ],
      "requiredKnowledge": [
        "Confounding",
        "Counterfactuals",
        "Conditional probability"
      ],
      "whyThisComesNext": "Running a regression gives you a number—identification theory tells you whether that number is a genuine causal effect or complete bias.",
      "outcomes": [
        "Define ATE using potential outcomes Y(1) − Y(0)",
        "Distinguish confounders, mediators and colliders on a causal DAG",
        "Explain randomization, stratification and propensity weighting",
        "Compute a Difference-in-Differences (DiD) estimate and state parallel trends",
        "Describe instrumental variables (IV) and regression discontinuity (RDD) assumptions"
      ],
      "nextCourseIds": [
        "deep-forecast",
        "deep-strategy"
      ],
      "units": [
        {
          "id": "deep-causal-01",
          "title": "Potential outcomes and causal estimands",
          "objective": "Compute ATE = E[Y(1) − Y(0)] conceptually and identify selection bias in naive comparisons.",
          "whyItMatters": "Every causal estimator tries to approximate the same hidden difference: what happens WITH treatment minus what happens WITHOUT it.",
          "prerequisiteConcepts": [
            "starter-evidence-04: Counterfactuals"
          ],
          "intuition": "Each person carries two potential outcomes: Y(1) if treated and Y(0) if untreated. We only ever see one of them—so naive comparisons mix the true effect with baseline differences!",
          "analogy": "Comparing athletes vs non-athletes after a supplement mixes the supplement's effect with how fit athletes already were.",
          "analogyLimit": "SUTVA assumes one person's treatment does not spill over onto another person's outcome.",
          "concept": "Individual effect τᵢ = Yᵢ(1) − Yᵢ(0). Average Treatment Effect ATE = E[Y(1) − Y(0)]. Naive gap E[Y|D=1] − E[Y|D=0] = ATT + Selection Bias, where selection bias = E[Y(0)|D=1] − E[Y(0)|D=0].",
          "vocabulary": [
            {
              "term": "ATE",
              "meaning": "Average Treatment Effect across the whole population."
            },
            {
              "term": "Selection bias",
              "meaning": "Pre-existing baseline difference between treated and untreated groups even without treatment."
            }
          ],
          "sections": [
            {
              "heading": "ATT vs ATE",
              "explanation": "ATT measures the effect on those who *actually got* treated; ATE measures it across everyone."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If treated average 90 and control average 70, but treated would have averaged 85 anyway (no treatment), find true ATT and selection bias.",
              "reasoning": [
                "ATT = 90 − 85 = +5.",
                "Selection bias = 85 − 70 = +15."
              ],
              "answer": "ATT = +5, Selection bias = +15 (naive gap +20 overstated the effect!).",
              "interpretation": "Most of the +20 gap was pre-existing difference, not treatment."
            }
          ],
          "guidedPractice": {
            "prompt": "Why does randomization make Selection Bias equal zero in expectation?",
            "hints": [
              "Compare E[Y(0)|D=1] with E[Y(0)|D=0]."
            ],
            "solution": [
              "Chance assignment makes treated and control share the same baseline Y(0) on average."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "A treated group averages 95 and a control group averages 75. If the treated group would have averaged 85 without treatment, what is the selection bias?",
              "answer": 10,
              "tolerance": 0.01,
              "explanation": "Selection bias = E[Y(0)|D=1] − E[Y(0)|D=0] = 85 − 75 = 10."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Naive difference E[Y|D=1] − E[Y|D=0] always equals ATE.",
              "correction": "Only when selection bias is zero!"
            }
          ],
          "summary": [
            "Naive gap = True Effect + Selection Bias."
          ],
          "masteryChecklist": [
            "I can decompose a naive gap into ATT and selection bias."
          ],
          "labConnections": [
            "Causal Lab"
          ],
          "derivation": [
            "Expectation is linear, so the average difference equals the difference of averages."
          ],
          "worked": {
            "question": "If treated average 90 and control average 70, but treated would have averaged 85 anyway (no treatment), find true ATT and selection bias.",
            "steps": [
              "ATT = 90 − 85 = +5.",
              "Selection bias = 85 − 70 = +15."
            ],
            "answer": "ATT = +5, Selection bias = +15 (naive gap +20 overstated the effect!)."
          },
          "exercise": {
            "type": "number",
            "prompt": "A treated group averages 95 and a control group averages 75. If the treated group would have averaged 85 without treatment, what is the selection bias?",
            "answer": 10,
            "explanation": "Selection bias = E[Y(0)|D=1] − E[Y(0)|D=0] = 85 − 75 = 10.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Naive difference E[Y|D=1] − E[Y|D=0] always equals ATE. Correction: Only when selection bias is zero!",
          "equations": [
            {
              "expression": "ATE = E[Y(1) − Y(0)] = E[Y(1)] − E[Y(0)]",
              "questionAnswered": "On average, how much does the treatment change the outcome?",
              "symbolDefinitions": [
                {
                  "symbol": "Y(1)",
                  "meaning": "Potential outcome if treated",
                  "unit": "outcome unit"
                },
                {
                  "symbol": "Y(0)",
                  "meaning": "Potential outcome if untreated",
                  "unit": "outcome unit"
                }
              ],
              "derivation": [
                "Expectation is linear, so the average difference equals the difference of averages."
              ],
              "workedSubstitution": [
                "E[Y(1)] = 82, E[Y(0)] = 74 -> ATE = 82 − 74 = +8."
              ],
              "interpretation": "Treatment raises the average outcome by 8 units.",
              "assumptions": [
                "No interference (SUTVA) and consistent treatment definition."
              ],
              "limitations": [
                "Only observable directly when randomization removes selection bias."
              ]
            }
          ],
          "equation": "ATE = E[Y(1) − Y(0)] = E[Y(1)] − E[Y(0)]"
        },
        {
          "id": "deep-causal-02",
          "title": "DAGs, confounding, mediation and colliders",
          "objective": "Decide whether to control for a variable Z depending on whether it is a confounder, mediator, or collider.",
          "whyItMatters": "'Control for everything!' is terrible advice. Controlling for a collider *invents* fake correlation, and controlling for a mediator hides the true effect!",
          "prerequisiteConcepts": [
            "starter-evidence-03: Confounding"
          ],
          "intuition": "Three tiny arrows tell you everything: Fork (X ← Z → Y): Z is a confounder -> CONTROL for Z! Chain (X → Z → Y): Z is a mediator -> DO NOT control if you want total effect! Inverted fork (X → Z ← Y): Z is a collider -> DO NOT control or you open a fake path!",
          "analogy": "Filtering actors by 'famous' (collider) makes talent and looks look negatively correlated even if unrelated in the general population.",
          "analogyLimit": "A DAG encodes your causal assumptions—arrows you omit are strong claims of 'no direct effect'.",
          "concept": "Directed Acyclic Graphs (DAGs) map causal arrows. Block back-door (confounding) paths by conditioning on confounders; leave mediators open for total effects; never condition on colliders or their descendants.",
          "vocabulary": [
            {
              "term": "Confounder (Fork)",
              "meaning": "X ← Z → Y: causes both X and Y. Control for it."
            },
            {
              "term": "Mediator (Chain)",
              "meaning": "X → Z → Y: transmits X's effect to Y. Don't control for total effect."
            },
            {
              "term": "Collider",
              "meaning": "X → Z ← Y: caused by both X and Y. Never control for it!"
            }
          ],
          "sections": [
            {
              "heading": "Check arrows before adding controls",
              "explanation": "Draw the DAG first—never blindly toss every column in your spreadsheet into a regression."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Suppose 'Study → Knowledge → Exam Score'. You want the TOTAL effect of Study on Exam Score. Should you control for Knowledge?",
              "reasoning": [
                "Study -> Knowledge -> Exam is a mediator chain. Holding Knowledge fixed blocks the very pathway Study uses!"
              ],
              "answer": "No—Knowledge is a mediator.",
              "interpretation": "Controlling for it erases the real indirect effect."
            }
          ],
          "guidedPractice": {
            "prompt": "Classify X → Z ← Y.",
            "hints": [
              "Both arrows point INTO Z."
            ],
            "solution": [
              "Collider! Conditioning on Z induces spurious correlation between X and Y."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "When estimating the total causal effect of X on Y, which variable structure MUST you AVOID conditioning on?",
              "options": [
                "A confounder (X ← Z → Y)",
                "A collider (X → Z ← Y)",
                "A randomized coin flip",
                "Pre-treatment age"
              ],
              "answer": 1,
              "explanation": "Conditioning on a collider opens a spurious back-door association between X and Y."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Always control for every available variable.",
              "correction": "Controlling for colliders and mediators introduces severe bias."
            }
          ],
          "summary": [
            "Fork -> control; Chain (mediator) -> leave open for total effect; Collider -> do NOT control."
          ],
          "masteryChecklist": [
            "I can classify confounders, mediators, and colliders on a 3-node DAG."
          ],
          "labConnections": [
            "Causal Lab"
          ],
          "derivation": [
            "Study -> Knowledge -> Exam is a mediator chain. Holding Knowledge fixed blocks the very pathway Study uses!"
          ],
          "worked": {
            "question": "Suppose 'Study → Knowledge → Exam Score'. You want the TOTAL effect of Study on Exam Score. Should you control for Knowledge?",
            "steps": [
              "Study -> Knowledge -> Exam is a mediator chain. Holding Knowledge fixed blocks the very pathway Study uses!"
            ],
            "answer": "No—Knowledge is a mediator."
          },
          "exercise": {
            "type": "choice",
            "prompt": "When estimating the total causal effect of X on Y, which variable structure MUST you AVOID conditioning on?",
            "answer": 1,
            "explanation": "Conditioning on a collider opens a spurious back-door association between X and Y.",
            "options": [
              "A confounder (X ← Z → Y)",
              "A collider (X → Z ← Y)",
              "A randomized coin flip",
              "Pre-treatment age"
            ]
          },
          "pitfall": "Common mistake: Always control for every available variable. Correction: Controlling for colliders and mediators introduces severe bias."
        },
        {
          "id": "deep-causal-03",
          "title": "Randomization, stratification and propensity weighting",
          "objective": "Understand how stratification and inverse-probability weighting adjust for *observed* confounders.",
          "whyItMatters": "When you can't randomize, comparing apples to apples inside matched subgroups removes observed bias.",
          "prerequisiteConcepts": [
            "deep-causal-02: Confounders"
          ],
          "intuition": "If older people both take a pill more often and recover slower, compare treated vs untreated *separately* within young and within old, then average.",
          "analogy": "Fairly scoring a race by comparing runners inside their own age brackets.",
          "analogyLimit": "Stratification and propensity scores ONLY fix *observed* confounders—hidden unmeasured ones can still bias results!",
          "concept": "Conditional ignorability (unconfoundedness) assumes Y(1), Y(0) ⊥ D | X. Propensity score e(X) = P(D=1 | X) summarizes observed covariates into one balancing number. Weighting by 1/e(X) (treated) and 1/(1−e(X)) (control) creates a balanced pseudo-population.",
          "vocabulary": [
            {
              "term": "Propensity score e(X)",
              "meaning": "Probability of receiving treatment given observed traits X."
            }
          ],
          "sections": [
            {
              "heading": "Positivity / overlap check",
              "explanation": "Every subgroup needs both treated and untreated observations (0 < e(X) < 1). If nobody in a group got treated, you cannot estimate their counterfactual."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If a treated unit had propensity score e(X) = 0.25, what is its inverse-probability weight?",
              "reasoning": [
                "1 / e(X) = 1 / 0.25 = 4."
              ],
              "answer": "Weight = 4",
              "interpretation": "It represents itself plus 3 similar units that didn't happen to get treated."
            }
          ],
          "guidedPractice": {
            "prompt": "Why can extreme propensity scores like 0.001 cause trouble?",
            "hints": [
              "Compute 1 / 0.001."
            ],
            "solution": [
              "Weight = 1,000! One noisy observation dominates the entire estimate."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "A treated unit has propensity score e(X) = 0.20. What is its inverse-probability weight 1 / e(X)?",
              "answer": 5,
              "tolerance": 0.01,
              "explanation": "1 / 0.20 = 5."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Propensity weighting fixes unmeasured hidden confounders.",
              "correction": "It balances *observed* X only—never unmeasured confounders."
            }
          ],
          "summary": [
            "Stratification and weighting assume no unmeasured confounding and good overlap."
          ],
          "masteryChecklist": [
            "I know what propensity scores balance and what they cannot fix."
          ],
          "labConnections": [
            "Causal Lab"
          ],
          "derivation": [
            "1 / e(X) = 1 / 0.25 = 4."
          ],
          "worked": {
            "question": "If a treated unit had propensity score e(X) = 0.25, what is its inverse-probability weight?",
            "steps": [
              "1 / e(X) = 1 / 0.25 = 4."
            ],
            "answer": "Weight = 4"
          },
          "exercise": {
            "type": "number",
            "prompt": "A treated unit has propensity score e(X) = 0.20. What is its inverse-probability weight 1 / e(X)?",
            "answer": 5,
            "explanation": "1 / 0.20 = 5.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Propensity weighting fixes unmeasured hidden confounders. Correction: It balances *observed* X only—never unmeasured confounders."
        },
        {
          "id": "deep-causal-04",
          "title": "Difference-in-differences and instrumental variables",
          "objective": "Compute a Difference-in-Differences (DiD) estimate and state the parallel-trends assumption.",
          "whyItMatters": "DiD lets you evaluate real-world policy changes when one city or store adopts a change and a similar comparison group does not.",
          "prerequisiteConcepts": [
            "starter-evidence-04: Counterfactuals"
          ],
          "intuition": "Measure how much the treated group jumped (After − Before). Subtract how much the control group jumped over the *same time* (After − Before). Whatever extra jump remains is the DiD estimate!",
          "analogy": "Comparing how fast Plant A grew after fertilizer minus how fast Plant B grew under the exact same weather.",
          "analogyLimit": "DiD fails if the two groups were ALREADY on different growth trends before the policy started!",
          "concept": "DiD = (Y_T,after − Y_T,before) − (Y_C,after − Y_C,before). Identification rests on the parallel-trends assumption. Instrumental Variables (IV) use an external nudge Z affecting D (relevance) that touches Y *only* through D (exclusion restriction).",
          "vocabulary": [
            {
              "term": "Parallel trends",
              "meaning": "Without treatment, both groups would have followed the same time trend."
            },
            {
              "term": "Instrumental variable (IV)",
              "meaning": "A variable Z that nudges treatment D without affecting Y directly."
            }
          ],
          "sections": [
            {
              "heading": "Check pre-trends visually",
              "explanation": "Plot both groups for several periods *before* the policy. If they weren't moving in parallel beforehand, doubt DiD!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "City A (treated) went from 100 to 125. City B (control) went from 80 to 95. Compute DiD.",
              "reasoning": [
                "City A change: +25.",
                "City B change: +15.",
                "DiD = 25 − 15 = +10."
              ],
              "answer": "+10",
              "interpretation": "15 of the 25 rise is attributed to the shared trend; 10 to the policy."
            }
          ],
          "guidedPractice": {
            "prompt": "Compute DiD if Treated goes 20 -> 30 and Control goes 25 -> 32.",
            "hints": [
              "(+10) − (+7)."
            ],
            "solution": [
              "DiD = +3."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Treated group rose from 40 to 58; control group rose from 30 to 40. What is the DiD estimate?",
              "answer": 8,
              "tolerance": 0.01,
              "explanation": "(58 − 40) − (40 − 30) = 18 − 10 = 8."
            }
          ],
          "misconceptions": [
            {
              "misconception": "DiD requires both groups to start at the exact same level.",
              "correction": "They can start at different levels as long as their *trends* are parallel."
            }
          ],
          "summary": [
            "DiD = ΔTreated − ΔControl.",
            "IV requires relevance + exclusion restriction."
          ],
          "masteryChecklist": [
            "I can compute a DiD estimate and state the parallel-trends assumption."
          ],
          "labConnections": [
            "Causal Lab"
          ],
          "derivation": [
            "Subtract control's time shift to remove shared macroeconomic or seasonal trends."
          ],
          "worked": {
            "question": "City A (treated) went from 100 to 125. City B (control) went from 80 to 95. Compute DiD.",
            "steps": [
              "City A change: +25.",
              "City B change: +15.",
              "DiD = 25 − 15 = +10."
            ],
            "answer": "+10"
          },
          "exercise": {
            "type": "number",
            "prompt": "Treated group rose from 40 to 58; control group rose from 30 to 40. What is the DiD estimate?",
            "answer": 8,
            "explanation": "(58 − 40) − (40 − 30) = 18 − 10 = 8.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: DiD requires both groups to start at the exact same level. Correction: They can start at different levels as long as their *trends* are parallel.",
          "equations": [
            {
              "expression": "DiD = (Y_T,after − Y_T,before) − (Y_C,after − Y_C,before)",
              "questionAnswered": "How much more did the treated group change compared to the control group?",
              "symbolDefinitions": [
                {
                  "symbol": "Y_T,after / before",
                  "meaning": "Treated group average after / before policy",
                  "unit": "outcome"
                },
                {
                  "symbol": "Y_C,after / before",
                  "meaning": "Control group average after / before policy",
                  "unit": "outcome"
                }
              ],
              "derivation": [
                "Subtract control's time shift to remove shared macroeconomic or seasonal trends."
              ],
              "workedSubstitution": [
                "Treated: 50 -> 68 (+18). Control: 40 -> 48 (+8). DiD = 18 − 8 = +10."
              ],
              "interpretation": "Estimated causal effect is +10 units.",
              "assumptions": [
                "Parallel trends; no spillover between groups."
              ],
              "limitations": [
                "A simultaneous shock hitting only the treated group ruins DiD."
              ]
            }
          ],
          "equation": "DiD = (Y_T,after − Y_T,before) − (Y_C,after − Y_C,before)"
        },
        {
          "id": "deep-causal-05",
          "title": "Regression discontinuity, uncertainty and reporting",
          "objective": "Explain how a sharp cutoff enables Regression Discontinuity (RDD) and why estimates should always report assumptions and uncertainty.",
          "whyItMatters": "Many real rules use hard thresholds (score ≥ 50 passes, income ≤ X qualifies). Units just barely above vs below are nearly identical!",
          "prerequisiteConcepts": [
            "deep-causal-01: Potential outcomes"
          ],
          "intuition": "A student scoring 50.1 and a student scoring 49.9 are basically equally prepared—yet one gets the scholarship and the other doesn't. Comparing them right at the line acts like a local experiment!",
          "analogy": "Comparing athletes who missed qualifying by 0.01 seconds with those who made it by 0.01 seconds.",
          "analogyLimit": "RDD estimates the effect *only near the cutoff*—not necessarily far away from it.",
          "concept": "Regression Discontinuity Design (RDD) compares outcomes just above vs just below a threshold c, assuming potential outcomes are smooth across c and subjects cannot precisely manipulate their score around c.",
          "vocabulary": [
            {
              "term": "Running variable",
              "meaning": "The continuous score determining whether you cross cutoff c."
            }
          ],
          "sections": [
            {
              "heading": "Honest reporting checklist",
              "explanation": "Always state: (1) target estimand, (2) identification assumption, (3) sample/cutoff scope, (4) uncertainty interval (not just one bare number)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Right above a scholarship cutoff, graduation rate is 84%; right below it is 76%. What is the local RDD effect?",
              "reasoning": [
                "Jump at cutoff: 84% − 76% = +8 percentage points."
              ],
              "answer": "+8 percentage points (local to the cutoff)",
              "interpretation": "Valid assuming students couldn't game their score to land just above the line."
            }
          ],
          "guidedPractice": {
            "prompt": "Why does 'bunching' right above a threshold warn of trouble in RDD?",
            "hints": [
              "Who gets to pick which side of the line they land on?"
            ],
            "solution": [
              "It signals manipulation/gaming, breaking the local-randomness assumption!"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What is the main limitation of a Regression Discontinuity estimate?",
              "options": [
                "It requires randomizing everyone worldwide",
                "It applies directly only to units near the cutoff threshold",
                "It can never detect positive effects",
                "It ignores outcome data"
              ],
              "answer": 1,
              "explanation": "RDD provides a local causal effect at the threshold c (LATE)."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Report causal point estimates without stating identifying assumptions.",
              "correction": "Causal conclusions are only as credible as the assumptions behind them."
            }
          ],
          "summary": [
            "RDD uses sharp cutoffs for local effects.",
            "Always report estimand, assumptions, and uncertainty."
          ],
          "masteryChecklist": [
            "I know when RDD works and what threatens it (manipulation)."
          ],
          "labConnections": [
            "Causal Lab"
          ],
          "derivation": [
            "Jump at cutoff: 84% − 76% = +8 percentage points."
          ],
          "worked": {
            "question": "Right above a scholarship cutoff, graduation rate is 84%; right below it is 76%. What is the local RDD effect?",
            "steps": [
              "Jump at cutoff: 84% − 76% = +8 percentage points."
            ],
            "answer": "+8 percentage points (local to the cutoff)"
          },
          "exercise": {
            "type": "choice",
            "prompt": "What is the main limitation of a Regression Discontinuity estimate?",
            "answer": 1,
            "explanation": "RDD provides a local causal effect at the threshold c (LATE).",
            "options": [
              "It requires randomizing everyone worldwide",
              "It applies directly only to units near the cutoff threshold",
              "It can never detect positive effects",
              "It ignores outcome data"
            ]
          },
          "pitfall": "Common mistake: Report causal point estimates without stating identifying assumptions. Correction: Causal conclusions are only as credible as the assumptions behind them."
        }
      ],
      "conceptMap": [
        "Potential Outcomes & Selection Bias -> DAGs (Fork/Chain/Collider) -> Stratification & IPW -> DiD & IV -> RDD & Honest Reporting"
      ],
      "glossary": [
        {
          "term": "Collider",
          "meaning": "Variable caused by both X and Y; conditioning on it creates bias."
        },
        {
          "term": "Parallel trends",
          "meaning": "Key assumption that treated and control trends would match without treatment."
        }
      ],
      "notationSheet": [
        {
          "symbol": "Y(1), Y(0)",
          "meaning": "Potential outcomes under treatment vs control"
        },
        {
          "symbol": "DiD",
          "meaning": "Difference-in-differences estimate"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "Treated group changed from 10 to 22; control changed from 12 to 18. Compute DiD.",
          "answer": 6,
          "tolerance": 0.01,
          "explanation": "(22 − 10) − (18 − 12) = 12 − 6 = 6."
        }
      ],
      "caseStudy": {
        "title": "Evaluating a store renovation",
        "scenario": "Renovated branch sales rose 18%; unrenovated sister branch rose 11% in the same season.",
        "analysis": "DiD estimates +7% lift from renovation, assuming both branches were tracking parallel trends beforehand.",
        "takeaway": "Always subtract the comparison group's change before claiming victory."
      },
      "bridge": "Use causal skepticism inside `deep-strategy` and `deep-forecast` to avoid chasing noise."
    },
    {
      "id": "deep-behavior",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Behavioral economics and judgment",
      "intro": "Compare idealized rational models against how real people actually decide—covering reference dependence, loss aversion, framing, probability weighting, heuristics and debiasing.",
      "prerequisites": "Complete `deep-decision` and `starter-evidence`.",
      "prerequisiteIds": [
        "deep-decision",
        "starter-evidence"
      ],
      "requiredKnowledge": [
        "Expected utility",
        "Risk aversion",
        "Correlation vs causation"
      ],
      "whyThisComesNext": "If you negotiate with, sell to, or design choices for real humans, expecting textbook hyper-rationality leaves blind spots.",
      "outcomes": [
        "Separate normative models (how you *should* decide) from descriptive models (how people *actually* decide)",
        "Compute value under a simple asymmetric loss-aversion function",
        "Spot framing effects and probability weighting distortions",
        "Recognize anchoring and availability heuristics",
        "Design practical debiasing checklists and choice architecture"
      ],
      "nextCourseIds": [
        "deep-strategy",
        "deep-forecast"
      ],
      "units": [
        {
          "id": "deep-behavior-01",
          "title": "Normative models versus observed choice",
          "objective": "Distinguish normative theory (prescriptive consistency) from descriptive theory (empirical human behavior).",
          "whyItMatters": "Knowing a model is normative tells you what rational benchmark to aim for; knowing it is descriptive tells you what biases to expect from people.",
          "prerequisiteConcepts": [
            "deep-decision-02: Expected utility"
          ],
          "intuition": "A blueprint for a perfect straight line is normative. Observing that freehand drawings curve slightly is descriptive.",
          "analogy": "Chess engine best move (normative) vs. typical amateur blunder (descriptive).",
          "analogyLimit": "Behavioral findings vary across cultures, stakes, and experience—avoid overclaiming universal laws.",
          "concept": "Normative models prescribe consistency axioms (e.g., transitivity, expected utility). Descriptive models (e.g., prospect theory) summarize documented empirical deviations.",
          "vocabulary": [
            {
              "term": "Normative",
              "meaning": "Describes how an ideally consistent agent *ought* to choose."
            },
            {
              "term": "Descriptive",
              "meaning": "Describes how real people *actually* choose in experiments and life."
            }
          ],
          "sections": [
            {
              "heading": "Not every shortcut is 'irrational'",
              "explanation": "Fast mental shortcuts (heuristics) often save time and work well in everyday environments—they only backfire when systematically misapplied."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Classify: (a) 'EU maximizes consistent choices'; (b) 'People tend to feel a loss roughly twice as strongly as an equal gain.'",
              "reasoning": [
                "(a) prescribes ideal consistency -> Normative.",
                "(b) reports observed behavior -> Descriptive."
              ],
              "answer": "(a) Normative, (b) Descriptive.",
              "interpretation": "Use both: normative to make *your* decision, descriptive to anticipate others."
            }
          ],
          "guidedPractice": {
            "prompt": "If someone buys lottery tickets AND home insurance, why does that puzzle simple concave EU?",
            "hints": [
              "Think about tiny probabilities and big losses vs big wins."
            ],
            "solution": [
              "People overweight tiny extreme probabilities on both tails—explaining both lottery tickets and insurance!"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which statement describes a DESCRIPTIVE decision model?",
              "options": [
                "An axiom stating rational people must obey transitivity",
                "A model summarizing how real people react differently to gains and losses",
                "A theorem proving VCG is truthful",
                "A solver finding the maximum of a linear program"
              ],
              "answer": 1,
              "explanation": "Descriptive models capture observed human patterns, not idealized axioms."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Because people deviate from EU, EU is useless.",
              "correction": "EU remains the vital benchmark for spotting costly inconsistencies in your own choices."
            }
          ],
          "summary": [
            "Normative = benchmark for consistency; Descriptive = observed human behavior."
          ],
          "masteryChecklist": [
            "I can distinguish normative from descriptive models."
          ],
          "labConnections": [
            "Behavioral Lab",
            "Decision Lab"
          ],
          "derivation": [
            "(a) prescribes ideal consistency -> Normative.",
            "(b) reports observed behavior -> Descriptive."
          ],
          "worked": {
            "question": "Classify: (a) 'EU maximizes consistent choices'; (b) 'People tend to feel a loss roughly twice as strongly as an equal gain.'",
            "steps": [
              "(a) prescribes ideal consistency -> Normative.",
              "(b) reports observed behavior -> Descriptive."
            ],
            "answer": "(a) Normative, (b) Descriptive."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which statement describes a DESCRIPTIVE decision model?",
            "answer": 1,
            "explanation": "Descriptive models capture observed human patterns, not idealized axioms.",
            "options": [
              "An axiom stating rational people must obey transitivity",
              "A model summarizing how real people react differently to gains and losses",
              "A theorem proving VCG is truthful",
              "A solver finding the maximum of a linear program"
            ]
          },
          "pitfall": "Common mistake: Because people deviate from EU, EU is useless. Correction: EU remains the vital benchmark for spotting costly inconsistencies in your own choices."
        },
        {
          "id": "deep-behavior-02",
          "title": "Reference dependence and loss aversion",
          "objective": "Evaluate gains and losses relative to a reference point using a loss-aversion multiplier λ.",
          "whyItMatters": "Losing 10,000 DZD hurts noticeably more than finding 10,000 DZD feels good—shaping negotiations, pricing and risk taking.",
          "prerequisiteConcepts": [
            "deep-decision-02: Utility"
          ],
          "intuition": "Standard utility cares about total wealth (e.g., 100k DZD). Real humans care deeply about *change from where they started* (reference point): getting a 10k bonus feels great, dropping 10k from last month feels awful.",
          "analogy": "Room temperature: 20°C feels warm walking in from 5°C winter, cold walking in from 35°C summer.",
          "analogyLimit": "The classic λ ≈ 2 estimate is an average from lab experiments, not a fixed constant for every person or situation.",
          "concept": "Prospect theory measures value v(Δx) relative to a reference point: v(Δx) = Δx for gains (Δx ≥ 0), and v(Δx) = λ·Δx (with λ > 1) for losses (Δx < 0) in the simplest linear approximation.",
          "vocabulary": [
            {
              "term": "Loss aversion (λ)",
              "meaning": "Tendency for losses to loom larger than equal-sized gains."
            }
          ],
          "sections": [
            {
              "heading": "Diminishing sensitivity",
              "explanation": "Full prospect theory is concave for gains (risk-averse) and convex for losses (risk-seeking to avoid locking in a sure loss)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "With λ = 2, evaluate a 50/50 gamble of +120 vs −50.",
              "reasoning": [
                "0.5×120 + 0.5×(2 × −50) = 60 − 50 = +10."
              ],
              "answer": "+10 (barely accepted)",
              "interpretation": "Without loss aversion, EV = +35; loss aversion cuts perceived value sharply."
            }
          ],
          "guidedPractice": {
            "prompt": "With λ = 2.5, how large a gain must offset a 50/50 chance of losing 100?",
            "hints": [
              "Set 0.5G − 0.5(2.5×100) = 0."
            ],
            "solution": [
              "G = 250."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Using linear loss aversion with λ = 2, what is the perceived value of a 50/50 gamble paying +100 or −60?",
              "answer": -10,
              "tolerance": 0.01,
              "explanation": "0.5×100 + 0.5×(2×−60) = 50 − 60 = −10."
            }
          ],
          "misconceptions": [
            {
              "misconception": "λ = 2 is a universal law of physics.",
              "correction": "It varies strongly by person, domain, and framing."
            }
          ],
          "summary": [
            "Reference dependence judges changes, not totals.",
            "Loss aversion (λ > 1) weighs losses steeper than gains."
          ],
          "masteryChecklist": [
            "I can compute linear loss-aversion value for a 50/50 gamble."
          ],
          "labConnections": [
            "Behavioral Lab"
          ],
          "derivation": [
            "Weight negative changes steeper than positive changes by factor λ."
          ],
          "worked": {
            "question": "With λ = 2, evaluate a 50/50 gamble of +120 vs −50.",
            "steps": [
              "0.5×120 + 0.5×(2 × −50) = 60 − 50 = +10."
            ],
            "answer": "+10 (barely accepted)"
          },
          "exercise": {
            "type": "number",
            "prompt": "Using linear loss aversion with λ = 2, what is the perceived value of a 50/50 gamble paying +100 or −60?",
            "answer": -10,
            "explanation": "0.5×100 + 0.5×(2×−60) = 50 − 60 = −10.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: λ = 2 is a universal law of physics. Correction: It varies strongly by person, domain, and framing.",
          "equations": [
            {
              "expression": "v(Δx) = Δx  (if Δx ≥ 0)   |   λ·Δx  (if Δx < 0)",
              "questionAnswered": "How good or bad does a change Δx feel under loss aversion?",
              "symbolDefinitions": [
                {
                  "symbol": "Δx",
                  "meaning": "Outcome minus reference point",
                  "unit": "DZD"
                },
                {
                  "symbol": "λ",
                  "meaning": "Loss-aversion multiplier (often ≈ 2)",
                  "unit": "unitless"
                }
              ],
              "derivation": [
                "Weight negative changes steeper than positive changes by factor λ."
              ],
              "workedSubstitution": [
                "50/50 bet: +100 or −100 with λ=2 -> 0.5(100) + 0.5(−200) = −50 (reject!)."
              ],
              "interpretation": "You'd need +200 upside to offset a −100 downside on a 50/50 flip.",
              "assumptions": [
                "Simplified linear form; full prospect theory adds diminishing sensitivity (S-curve)."
              ],
              "limitations": [
                "Reference points can shift over time or with framing."
              ]
            }
          ],
          "equation": "v(Δx) = Δx  (if Δx ≥ 0)   |   λ·Δx  (if Δx < 0)"
        },
        {
          "id": "deep-behavior-03",
          "title": "Framing and probability weighting",
          "objective": "Recognize identical choices dressed in gain vs. loss frames and explain probability overweighting at the extremes.",
          "whyItMatters": "The same fact presented as '90% survival' vs '10% mortality' triggers completely different gut reactions.",
          "prerequisiteConcepts": [
            "deep-behavior-02: Loss aversion"
          ],
          "intuition": "Moving probability from 0% to 5% (creating a possibility) or 95% to 100% (guaranteeing certainty) feels way bigger than moving from 45% to 50%.",
          "analogy": "Seeing a tiny stain on a pure white shirt vs. one more mark on a painted wall.",
          "analogyLimit": "Always translate framed statements into raw absolute counts before choosing.",
          "concept": "A framing effect occurs when logically equivalent descriptions yield different preferences. Probability weighting captures overweighting small probabilities and underweighting moderate-to-high probabilities (certainty effect).",
          "vocabulary": [
            {
              "term": "Framing effect",
              "meaning": "Changing how an identical fact is worded shifts people's choices."
            }
          ],
          "sections": [
            {
              "heading": "Reframe both ways",
              "explanation": "Whenever pitched a stat like '20% fail', rewrite it as '80% succeed' and check if your gut choice flips!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A meat pack labeled '80% lean' sells better than '20% fat'. Why?",
              "reasoning": [
                "Both are logically identical facts; 'lean' puts focus on the positive frame."
              ],
              "answer": "Positive framing effect.",
              "interpretation": "Rewrite every proposal in its opposite frame before deciding."
            }
          ],
          "guidedPractice": {
            "prompt": "Reframe 'This contract has a 15% chance of delay' positively.",
            "hints": [
              "Focus on on-time delivery."
            ],
            "solution": [
              "'This contract has an 85% chance of on-time delivery.'"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "How do you defend your own decisions against framing effects?",
              "options": [
                "Always accept the first wording",
                "Translate the choice into neutral absolute numbers and test both gain and loss frames",
                "Ignore probabilities entirely",                "Flip a coin"
              ],
              "answer": 1,
              "explanation": "Re-expressing identically in both frames exposes whether wording drove your preference."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Only careless people are affected by framing.",
              "correction": "Trained professionals also show strong framing shifts in controlled studies."
            }
          ],
          "summary": [
            "Test both gain and loss frames.",
            "Watch for overweighting of tiny probabilities."
          ],
          "masteryChecklist": [
            "I can reframe any percentage claim both ways before deciding."
          ],
          "labConnections": [
            "Behavioral Lab"
          ],
          "derivation": [
            "Both are logically identical facts; 'lean' puts focus on the positive frame."
          ],
          "worked": {
            "question": "A meat pack labeled '80% lean' sells better than '20% fat'. Why?",
            "steps": [
              "Both are logically identical facts; 'lean' puts focus on the positive frame."
            ],
            "answer": "Positive framing effect."
          },
          "exercise": {
            "type": "choice",
            "prompt": "How do you defend your own decisions against framing effects?",
            "answer": 1,
            "explanation": "Re-expressing identically in both frames exposes whether wording drove your preference.",
            "options": [
              "Always accept the first wording",
              "Translate the choice into neutral absolute numbers and test both gain and loss frames",
              "Ignore probabilities entirely",
              "Flip a coin"
            ]
          },
          "pitfall": "Common mistake: Only careless people are affected by framing. Correction: Trained professionals also show strong framing shifts in controlled studies."
        },
        {
          "id": "deep-behavior-04",
          "title": "Heuristics, anchors and availability",
          "objective": "Spot anchoring and availability biases in pricing, budgeting and risk estimates.",
          "whyItMatters": "First numbers mentioned in negotiations pull counteroffers toward them—even when completely arbitrary!",
          "prerequisiteConcepts": [
            "starter-probability-05: Base rates"
          ],
          "intuition": "If you hear a vivid news story about a plane crash, planes feel scarier than driving—even though driving has far higher risk per km (availability). If a vendor opens at 100,000 DZD, 75,000 feels like a bargain (anchoring).",
          "analogy": "An anchor dropped early holds a boat near that spot even as currents push.",
          "analogyLimit": "Heuristics are fast and often useful when base-rate data is unavailable.",
          "concept": "Anchoring pulls numeric estimates toward an initial starting figure. Availability estimates frequency by how easily vivid examples come to mind rather than actual base rates.",
          "vocabulary": [
            {
              "term": "Anchoring",
              "meaning": "Relying too heavily on the first number heard when estimating or negotiating."
            },
            {
              "term": "Availability heuristic",
              "meaning": "Judging likelihood by how easily examples come to mind."
            }
          ],
          "sections": [
            {
              "heading": "Counter-anchor with independent data",
              "explanation": "Write down your own independent cost/value estimate *before* hearing the other side's opening quote."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A car seller lists a price 30% above market value, then 'discounts' 20%. Why does it feel cheap?",
              "reasoning": [
                "The inflated list price anchored your expectation upward."
              ],
              "answer": "Anchoring bias.",
              "interpretation": "Compare against independent market prices, never the seller's crossed-out tag."
            }
          ],
          "guidedPractice": {
            "prompt": "Why do people overestimate rare dramatic events after seeing them on TV?",
            "hints": [
              "Which heuristic uses ease of recall?"
            ],
            "solution": [
              "Availability heuristic—vivid memories beat quiet base-rate statistics."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which habit best protects you against anchoring in a negotiation?",
              "options": [
                "Listen to the seller's price first and negotiate off it",
                "Write your own independent valuation benchmark before looking at their anchor",
                "Split the difference blindly",
                "Ignore market prices"
              ],
              "answer": 1,
              "explanation": "Establishing your own researched range first breaks the pull of arbitrary anchors."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Random or obviously high anchors don't affect smart people.",
              "correction": "Studies show even irrelevant numbers pull estimates slightly unless explicitly corrected."
            }
          ],
          "summary": [
            "Anchor against reality, not opening tags.",
            "Check base rates over vivid stories."
          ],
          "masteryChecklist": [
            "I can spot anchoring and availability bias in everyday judgments."
          ],
          "labConnections": [
            "Behavioral Lab",
            "Forecasting Lab"
          ],
          "derivation": [
            "The inflated list price anchored your expectation upward."
          ],
          "worked": {
            "question": "A car seller lists a price 30% above market value, then 'discounts' 20%. Why does it feel cheap?",
            "steps": [
              "The inflated list price anchored your expectation upward."
            ],
            "answer": "Anchoring bias."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which habit best protects you against anchoring in a negotiation?",
            "answer": 1,
            "explanation": "Establishing your own researched range first breaks the pull of arbitrary anchors.",
            "options": [
              "Listen to the seller's price first and negotiate off it",
              "Write your own independent valuation benchmark before looking at their anchor",
              "Split the difference blindly",
              "Ignore market prices"
            ]
          },
          "pitfall": "Common mistake: Random or obviously high anchors don't affect smart people. Correction: Studies show even irrelevant numbers pull estimates slightly unless explicitly corrected."
        },
        {
          "id": "deep-behavior-05",
          "title": "Debiasing and choice architecture",
          "objective": "Design simple structural nudges (defaults, checklists, pre-commitments) that improve decisions without restricting freedom.",
          "whyItMatters": "Simply knowing a bias exists rarely stops it. Changing the *decision environment* works far better than willpower alone.",
          "prerequisiteConcepts": [
            "deep-behavior-01 to 04"
          ],
          "intuition": "Automating monthly savings on payday uses inertia *for* you instead of against you.",
          "analogy": "Putting healthy fruit at eye level instead of relying purely on willpower at midnight.",
          "analogyLimit": "Choice architecture must stay transparent and respect autonomy—avoid manipulative dark patterns.",
          "concept": "Debiasing combines cognitive tools (base-rate checks, consider-the-opposite, premortems) with structural choice architecture (smart defaults, friction reduction, cooling-off periods).",
          "vocabulary": [
            {
              "term": "Choice architecture",
              "meaning": "Designing how options and defaults are presented to support better decisions."
            }
          ],
          "sections": [
            {
              "heading": "Three practical debiasing habits",
              "explanation": "1. Write your criteria *before* seeing options. 2. Check the outside view (base rate). 3. Ask 'what would make me regret this in 6 months?'"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A team always approves projects enthusiastically without questioning schedules. Name one structural fix.",
              "reasoning": [
                "Add a mandatory 10-minute 'pre-mortem' where everyone lists reasons the project might fail *before* voting."
              ],
              "answer": "Mandatory pre-mortem before final approval.",
              "interpretation": "Makes skepticism socially safe and routine."
            }
          ],
          "guidedPractice": {
            "prompt": "How can a cooling-off rule (wait 48 hours before purchases > 10,000 DZD) help?",
            "hints": [
              "Think about vivid framing vs calm comparison."
            ],
            "solution": [
              "It breaks emotional impulse framing and gives time to compare alternatives."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which debiasing approach usually works BETTER than just telling yourself 'don't be biased'?",
              "options": [
                "Relying on gut confidence",
                "Building a repeatable process (checklists, independent estimates, defaults)",
                "Deciding faster",
                "Avoiding feedback"
              ],
              "answer": 1,
              "explanation": "Structured processes catch errors automatically even when you feel confident."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Learning the name of a bias cures it automatically.",
              "correction": "Awareness alone is weak; repeatable procedures and defaults actually change outcomes."
            }
          ],
          "summary": [
            "Use processes, checklists, and smart defaults—not just willpower."
          ],
          "masteryChecklist": [
            "I can design one practical debiasing rule for a recurring decision."
          ],
          "labConnections": [
            "Strategy Workbench"
          ],
          "derivation": [
            "Add a mandatory 10-minute 'pre-mortem' where everyone lists reasons the project might fail *before* voting."
          ],
          "worked": {
            "question": "A team always approves projects enthusiastically without questioning schedules. Name one structural fix.",
            "steps": [
              "Add a mandatory 10-minute 'pre-mortem' where everyone lists reasons the project might fail *before* voting."
            ],
            "answer": "Mandatory pre-mortem before final approval."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which debiasing approach usually works BETTER than just telling yourself 'don't be biased'?",
            "answer": 1,
            "explanation": "Structured processes catch errors automatically even when you feel confident.",
            "options": [
              "Relying on gut confidence",
              "Building a repeatable process (checklists, independent estimates, defaults)",
              "Deciding faster",
              "Avoiding feedback"
            ]
          },
          "pitfall": "Common mistake: Learning the name of a bias cures it automatically. Correction: Awareness alone is weak; repeatable procedures and defaults actually change outcomes."
        }
      ],
      "conceptMap": [
        "Normative vs Descriptive -> Reference Points & Loss Aversion -> Framing & Weighting -> Anchoring & Availability -> Debiasing & Choice Architecture"
      ],
      "glossary": [
        {
          "term": "Loss aversion",
          "meaning": "Losses hurt more than equal-sized gains feel good."
        },
        {
          "term": "Choice architecture",
          "meaning": "How options and defaults are framed and ordered."
        }
      ],
      "notationSheet": [
        {
          "symbol": "λ",
          "meaning": "Loss-aversion multiplier (often ≈ 2)"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "With λ = 2, evaluate a 50/50 gamble of +80 vs −50.",
          "answer": -10,
          "tolerance": 0.01,
          "explanation": "0.5×80 + 0.5×(2×−50) = 40 − 50 = −10."
        }
      ],
      "caseStudy": {
        "title": "Countering opening-price anchors in vendor quotes",
        "scenario": "First vendor quotes 240,000 DZD; team hasn't checked market rates.",
        "analysis": "Require 3 blind quotes and an independent cost estimate before reviewing any pitch—neutralizing anchoring bias.",
        "takeaway": "Good process beats willpower every time."
      },
      "bridge": "Combine behavioral awareness with `deep-robust` and `deep-strategy` to pressure-test real organizational plans."
    },
    {
      "id": "deep-robust",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Robust decision-making and sensitivity analysis",
      "intro": "Make defensible decisions when probabilities are missing, disputed, or deeply uncertain—using maximin, maximax, Hurwicz, minimax regret, robustness regions and adaptive strategies.",
      "prerequisites": "Complete `starter-time` and `deep-decision`.",
      "prerequisiteIds": [
        "starter-time",
        "deep-decision"
      ],
      "requiredKnowledge": [
        "Decision tables (actions × states)",
        "Expected value",
        "Scenarios"
      ],
      "whyThisComesNext": "When you have no reliable probabilities, expected-value optimization forces you to invent fake numbers. Robust criteria let you decide honestly without guessing probabilities.",
      "outcomes": [
        "Distinguish risk (known odds), ambiguity (uncertain odds) and deep uncertainty",
        "Apply Maximin, Maximax, and Hurwicz (α) criteria",
        "Build a regret matrix and find the Minimax Regret choice",
        "Identify robustness regions across parameter uncertainty",
        "Design adaptive policies with signposts and triggers"
      ],
      "nextCourseIds": [
        "deep-strategy"
      ],
      "units": [
        {
          "id": "deep-robust-01",
          "title": "Risk, ambiguity and deep uncertainty",
          "objective": "Classify an uncertain problem as risk, ambiguity, or deep uncertainty so you pick the right tool.",
          "whyItMatters": "Pretending deep uncertainty is neat 'risk' leads to brittle overconfident plans.",
          "prerequisiteConcepts": [
            "deep-decision-01: Decision structure"
          ],
          "intuition": "Rolling a fair die is *risk* (exact odds known). Drawing from a jar with unknown red/blue mix is *ambiguity*. Planning for a new technology in 2040 where experts disagree on the scenarios themselves is *deep uncertainty*.",
          "analogy": "Known map with weather odds (risk) vs. foggy map (ambiguity) vs. uncharted ocean (deep uncertainty).",
          "analogyLimit": "Even under deep uncertainty, you can still rule out fragile plans that fail quickly.",
          "concept": "Risk: known probability distribution over well-defined states. Ambiguity: known states, imprecise/multiple plausible probability distributions. Deep uncertainty: parties disagree on models, probabilities, or even which states matter.",
          "vocabulary": [
            {
              "term": "Ambiguity",
              "meaning": "Uncertainty about the probabilities themselves."
            },
            {
              "term": "Deep uncertainty",
              "meaning": "No consensus on probabilities, system model, or full state list."
            }
          ],
          "sections": [
            {
              "heading": "Match the method to the uncertainty",
              "explanation": "Risk -> EU / Monte Carlo. Ambiguity -> robust sets of priors. Deep uncertainty -> scenarios, minimax regret, and adaptive policies."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Classify: (a) roulette wheel odds; (b) demand for a brand-new product category in 2032.",
              "reasoning": [
                "(a) exact known probabilities -> Risk.",
                "(b) no reliable odds or agreed model -> Deep uncertainty."
              ],
              "answer": "(a) Risk, (b) Deep uncertainty.",
              "interpretation": "Use robustness and adaptive staging for (b), not a single rigid forecast."
            }
          ],
          "guidedPractice": {
            "prompt": "If one analyst says p=0.2 and another says p=0.6 with equal credibility, is that risk or ambiguity?",
            "hints": [
              "Are the probabilities precisely known?"
            ],
            "solution": [
              "Ambiguity (imprecise probability interval [0.2, 0.6])."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What distinguishes ambiguity from risk?",
              "options": [
                "Under ambiguity, there are no outcomes",
                "Under risk probabilities are known; under ambiguity the probabilities themselves are uncertain",
                "Ambiguity only affects negative payoffs",
                "They are identical"
              ],
              "answer": 1,
              "explanation": "Risk assigns precise probabilities; ambiguity means the probabilities are unknown or interval-valued."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Just plug in 50/50 whenever you don't know the probability.",
              "correction": "Assuming 50/50 silently converts deep uncertainty into fake precision."
            }
          ],
          "summary": [
            "Risk = known odds; Ambiguity = unknown odds; Deep uncertainty = disputed models."
          ],
          "masteryChecklist": [
            "I can classify risk vs ambiguity vs deep uncertainty."
          ],
          "labConnections": [
            "Robustness Lab"
          ],
          "derivation": [
            "(a) exact known probabilities -> Risk.",
            "(b) no reliable odds or agreed model -> Deep uncertainty."
          ],
          "worked": {
            "question": "Classify: (a) roulette wheel odds; (b) demand for a brand-new product category in 2032.",
            "steps": [
              "(a) exact known probabilities -> Risk.",
              "(b) no reliable odds or agreed model -> Deep uncertainty."
            ],
            "answer": "(a) Risk, (b) Deep uncertainty."
          },
          "exercise": {
            "type": "choice",
            "prompt": "What distinguishes ambiguity from risk?",
            "answer": 1,
            "explanation": "Risk assigns precise probabilities; ambiguity means the probabilities are unknown or interval-valued.",
            "options": [
              "Under ambiguity, there are no outcomes",
              "Under risk probabilities are known; under ambiguity the probabilities themselves are uncertain",
              "Ambiguity only affects negative payoffs",
              "They are identical"
            ]
          },
          "pitfall": "Common mistake: Just plug in 50/50 whenever you don't know the probability. Correction: Assuming 50/50 silently converts deep uncertainty into fake precision."
        },
        {
          "id": "deep-robust-02",
          "title": "Maximin, maximax and Hurwicz criteria",
          "objective": "Compute Maximin, Maximax, and Hurwicz scores for a payoff matrix without probabilities.",
          "whyItMatters": "These criteria explicitly capture your posture—pure protection (Maximin), pure optimism (Maximax), or a tunable blend (Hurwicz).",
          "prerequisiteConcepts": [
            "starter-thinking-05: Decision tables"
          ],
          "intuition": "Maximin asks: 'What gives the best *worst case*?' Maximax asks: 'What gives the best *dream case*?' Hurwicz blends both using an optimism dial α from 0 to 1.",
          "analogy": "Pack heavy gear (Maximin), pack nothing hoping for sun (Maximax), or blend with α (Hurwicz).",
          "analogyLimit": "Maximin can be overly pessimistic when a tiny disaster forces you to pass up huge safe gains.",
          "concept": "For row i with worst payoff mᵢ = minₛ u(aᵢ, s) and best payoff Mᵢ = maxₛ u(aᵢ, s): Maximin maximizes mᵢ; Maximax maximizes Mᵢ; Hurwicz maximizes Hᵢ = α·Mᵢ + (1−α)·mᵢ.",
          "vocabulary": [
            {
              "term": "Hurwicz parameter (α)",
              "meaning": "Optimism weight in [0, 1] placed on each action's best outcome."
            }
          ],
          "sections": [
            {
              "heading": "Check endpoints",
              "explanation": "α = 0 recovers Maximin exactly; α = 1 recovers Maximax exactly."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A: (20, 60). B: (35, 45). Compare Maximin, Maximax, and Hurwicz (α = 0.5).",
              "reasoning": [
                "Maximin: A=20, B=35 -> B wins.",
                "Maximax: A=60, B=45 -> A wins.",
                "Hurwicz (0.5): A = 0.5(60)+0.5(20)=40; B = 0.5(45)+0.5(35)=40 -> Tie!"
              ],
              "answer": "Maximin picks B; Maximax picks A; Hurwicz(0.5) ties at 40.",
              "interpretation": "Notice B wins for all α < 0.5, and A wins for all α > 0.5!"
            }
          ],
          "guidedPractice": {
            "prompt": "Find Hurwicz score of (10, 90) at α = 0.25.",
            "hints": [
              "0.25×90 + 0.75×10."
            ],
            "solution": [
              "22.5 + 7.5 = 30."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Action A has worst outcome 20 and best outcome 100. With optimism α = 0.4, what is A's Hurwicz score?",
              "answer": 52,
              "tolerance": 0.01,
              "explanation": "0.4×100 + 0.6×20 = 40 + 12 = 52."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Swap α onto the minimum instead of the maximum.",
              "correction": "α weights the BEST outcome; (1 − α) weights the WORST."
            }
          ],
          "summary": [
            "Maximin = best worst; Maximax = best best; Hurwicz = α·best + (1−α)·worst."
          ],
          "masteryChecklist": [
            "I can compute Maximin, Maximax, and Hurwicz scores."
          ],
          "labConnections": [
            "Robustness Lab"
          ],
          "derivation": [
            "Weighted average of best and worst outcomes of each row."
          ],
          "worked": {
            "question": "A: (20, 60). B: (35, 45). Compare Maximin, Maximax, and Hurwicz (α = 0.5).",
            "steps": [
              "Maximin: A=20, B=35 -> B wins.",
              "Maximax: A=60, B=45 -> A wins.",
              "Hurwicz (0.5): A = 0.5(60)+0.5(20)=40; B = 0.5(45)+0.5(35)=40 -> Tie!"
            ],
            "answer": "Maximin picks B; Maximax picks A; Hurwicz(0.5) ties at 40."
          },
          "exercise": {
            "type": "number",
            "prompt": "Action A has worst outcome 20 and best outcome 100. With optimism α = 0.4, what is A's Hurwicz score?",
            "answer": 52,
            "explanation": "0.4×100 + 0.6×20 = 40 + 12 = 52.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Swap α onto the minimum instead of the maximum. Correction: α weights the BEST outcome; (1 − α) weights the WORST.",
          "equations": [
            {
              "expression": "H(aᵢ) = α·maxₛ u(aᵢ, s) + (1 − α)·minₛ u(aᵢ, s)",
              "questionAnswered": "How attractive is action aᵢ with optimism dial α?",
              "symbolDefinitions": [
                {
                  "symbol": "α",
                  "meaning": "Optimism weight (0 = maximin, 1 = maximax)",
                  "unit": "0 to 1"
                }
              ],
              "derivation": [
                "Weighted average of best and worst outcomes of each row."
              ],
              "workedSubstitution": [
                "Row A: (10, 50), α = 0.3 -> 0.3×50 + 0.7×10 = 15 + 7 = 22."
              ],
              "interpretation": "Higher H score wins.",
              "assumptions": [
                "Uses only the two extreme endpoints of each row."
              ],
              "limitations": [
                "Ignores intermediate scenarios completely."
              ]
            }
          ],
          "equation": "H(aᵢ) = α·maxₛ u(aᵢ, s) + (1 − α)·minₛ u(aᵢ, s)"
        },
        {
          "id": "deep-robust-03",
          "title": "Minimax regret",
          "objective": "Construct a regret matrix column-by-column and select the action minimizing maximum regret.",
          "whyItMatters": "Minimax regret asks a natural human question: 'Which choice keeps me from ever kicking myself too hard in hindsight?'",
          "prerequisiteConcepts": [
            "deep-robust-02: Maximin"
          ],
          "intuition": "If Rain happens and Umbrella earned 50 while No-Umbrella earned 10, picking No-Umbrella leaves you with regret = 50 − 10 = 40! Minimax regret minimizes your worst-case missed opportunity.",
          "analogy": "Choosing a coat so you never feel *terribly* overdressed or frozen regardless of the weather.",
          "analogyLimit": "Regret depends on the list of actions included—adding a wild new option can change the regret matrix.",
          "concept": "For each state s, regret R(a, s) = max_{a'} u(a', s) − u(a, s). Then choose the action minimizing maxₛ R(a, s).",
          "vocabulary": [
            {
              "term": "Regret",
              "meaning": "Gap between the best payoff possible in that state and the payoff of the action you chose."
            }
          ],
          "sections": [
            {
              "heading": "Compute column maxes first!",
              "explanation": "Regret is ALWAYS computed vertically inside each state column (Column Max − Cell), never across a row!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "States s₁, s₂. A: (100, 10). B: (60, 60). Find the Minimax Regret choice.",
              "reasoning": [
                "Column maxes: s₁ max = 100; s₂ max = 60.",
                "Regret A: (100−100, 60−10) = (0, 50) -> Max regret = 50.",
                "Regret B: (100−60, 60−60) = (40, 0) -> Max regret = 40."
              ],
              "answer": "Action B (max regret 40 < 50).",
              "interpretation": "B caps your worst hindsight regret at 40."
            }
          ],
          "guidedPractice": {
            "prompt": "Can regret ever be negative?",
            "hints": [
              "Compare Column Max with any cell in that column."
            ],
            "solution": [
              "No! Regret is always ≥ 0."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "In state s₁, Action A earns 80 and Action B earns 55 (only two actions). What is the regret of Action B in state s₁?",
              "answer": 25,
              "tolerance": 0,
              "explanation": "Column max = 80. Regret(B) = 80 − 55 = 25."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Subtract along rows instead of columns.",
              "correction": "Always compare against the best action *in the same state* (same column)."
            }
          ],
          "summary": [
            "R(a, s) = ColMax(s) − u(a, s). Minimize max regret across each row."
          ],
          "masteryChecklist": [
            "I can build a regret matrix and pick the minimax regret action."
          ],
          "labConnections": [
            "Robustness Lab"
          ],
          "derivation": [
            "Column maxes: s₁ max = 100; s₂ max = 60.",
            "Regret A: (100−100, 60−10) = (0, 50) -> Max regret = 50.",
            "Regret B: (100−60, 60−60) = (40, 0) -> Max regret = 40."
          ],
          "worked": {
            "question": "States s₁, s₂. A: (100, 10). B: (60, 60). Find the Minimax Regret choice.",
            "steps": [
              "Column maxes: s₁ max = 100; s₂ max = 60.",
              "Regret A: (100−100, 60−10) = (0, 50) -> Max regret = 50.",
              "Regret B: (100−60, 60−60) = (40, 0) -> Max regret = 40."
            ],
            "answer": "Action B (max regret 40 < 50)."
          },
          "exercise": {
            "type": "number",
            "prompt": "In state s₁, Action A earns 80 and Action B earns 55 (only two actions). What is the regret of Action B in state s₁?",
            "answer": 25,
            "explanation": "Column max = 80. Regret(B) = 80 − 55 = 25.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Subtract along rows instead of columns. Correction: Always compare against the best action *in the same state* (same column)."
        },
        {
          "id": "deep-robust-04",
          "title": "Sensitivity maps and robustness regions",
          "objective": "Find the exact crossover point where the winning option switches as an uncertain parameter varies.",
          "whyItMatters": "Instead of fighting over whether probability p is 0.35 or 0.40, find the switching threshold p*—if p* is 0.70, your argument is over!",
          "prerequisiteConcepts": [
            "starter-math-05: Solving equations"
          ],
          "intuition": "Ask: 'How far wrong would my estimate have to be before my decision actually flips?' If it takes a huge swing, your choice is rock solid.",
          "analogy": "Finding the exact weight at which a balance scale tips.",
          "analogyLimit": "One-at-a-time sensitivity checks miss simultaneous shifts in two parameters.",
          "concept": "A robustness region (dominance interval) is the range of a parameter (like probability p or cost c) over which a given decision stays optimal.",
          "vocabulary": [
            {
              "term": "Crossover (breakeven) point",
              "meaning": "Parameter value where two actions tie exactly and the winner switches."
            }
          ],
          "sections": [
            {
              "heading": "Decision flips matter more than point estimates",
              "explanation": "A wide robustness region gives you confidence to act even with rough estimates."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "EU(A) = 100p, EU(B) = 40. For what values of p does A beat B?",
              "reasoning": [
                "Set equal: 100p = 40 -> p* = 0.40."
              ],
              "answer": "A wins for all p > 0.40; B wins for all p < 0.40.",
              "interpretation": "You don't need exact p—just whether p is above or below 40%!"
            }
          ],
          "guidedPractice": {
            "prompt": "Find the crossover p where 80p = 20 + 40p.",
            "hints": [
              "Subtract 40p from both sides."
            ],
            "solution": [
              "40p = 20 -> p* = 0.50."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Action A yields 100p; Action B yields 30. At what crossover probability p* do they tie?",
              "answer": 0.3,
              "tolerance": 0.005,
              "explanation": "100p = 30 -> p* = 0.30."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Spend weeks refining p from 0.12 to 0.13 when p* = 0.60.",
              "correction": "Refining far away from the crossover never changes your decision."
            }
          ],
          "summary": [
            "Solve Option A = Option B to find the switching threshold."
          ],
          "masteryChecklist": [
            "I can compute the crossover threshold between two linear expected-value expressions."
          ],
          "labConnections": [
            "Robustness Lab"
          ],
          "derivation": [
            "Set equal: 100p = 40 -> p* = 0.40."
          ],
          "worked": {
            "question": "EU(A) = 100p, EU(B) = 40. For what values of p does A beat B?",
            "steps": [
              "Set equal: 100p = 40 -> p* = 0.40."
            ],
            "answer": "A wins for all p > 0.40; B wins for all p < 0.40."
          },
          "exercise": {
            "type": "number",
            "prompt": "Action A yields 100p; Action B yields 30. At what crossover probability p* do they tie?",
            "answer": 0.3,
            "explanation": "100p = 30 -> p* = 0.30.",
            "tolerance": 0.005
          },
          "pitfall": "Common mistake: Spend weeks refining p from 0.12 to 0.13 when p* = 0.60. Correction: Refining far away from the crossover never changes your decision."
        },
        {
          "id": "deep-robust-05",
          "title": "Robust and adaptive strategies",
          "objective": "Contrast static robust plans with adaptive plans that combine a safe opening move with explicit trigger signposts.",
          "whyItMatters": "In long-horizon choices, you don't have to lock in everything on day 1—you can stage commitments and adapt as evidence arrives.",
          "prerequisiteConcepts": [
            "starter-time-05: Scenarios"
          ],
          "intuition": "Instead of signing a 5-year lease on day 1, rent a small space for 6 months with an option to expand if monthly sales exceed 300,000 DZD (signpost/trigger).",
          "analogy": "Steering a ship using weather buoys instead of locking the rudder straight ahead for the whole voyage.",
          "analogyLimit": "Staging adds slight delay or option fees—worth paying only when uncertainty is high.",
          "concept": "An adaptive policy pairs a near-term robust action with monitored signposts and pre-defined contingency actions triggered when thresholds are crossed.",
          "vocabulary": [
            {
              "term": "Signpost",
              "meaning": "An observable early indicator tracked to detect which scenario is unfolding."
            },
            {
              "term": "Trigger",
              "meaning": "A pre-set threshold that activates a contingency move."
            }
          ],
          "sections": [
            {
              "heading": "Commit early only to 'no-regret' moves",
              "explanation": "Keep reversible pilots small and save irreversible spending until signposts clarify demand."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A small business wants to expand into a second city. Suggest an adaptive entry plan.",
              "reasoning": [
                "Start with delivery/pop-up (low fixed cost). Signpost: repeat orders. Trigger: >150 orders/month -> sign full lease."
              ],
              "answer": "Pilot first, track repeat orders, expand on >150/month.",
              "interpretation": "Caps downside loss while preserving full upside."
            }
          ],
          "guidedPractice": {
            "prompt": "Why define triggers *before* the project starts?",
            "hints": [
              "Think about sunk-cost bias once you're emotionally invested."
            ],
            "solution": [
              "Pre-set triggers protect you from doubling down blindly on a failing plan."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What distinguishes an adaptive strategy from a static forecast-based plan?",
              "options": [
                "Adaptive plans ignore costs",
                "Adaptive plans monitor early signposts and switch actions at pre-defined triggers",
                "Adaptive plans refuse to make any first move",
                "Static plans always win under deep uncertainty"
              ],
              "answer": 1,
              "explanation": "Monitoring signposts and triggering pre-planned adjustments keeps performance strong as reality unfolds."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Flexibility is always free.",
              "correction": "Adaptive options often carry modest upfront costs—compare against the risk saved."
            }
          ],
          "summary": [
            "Stage irreversible commitments behind clear signposts and triggers."
          ],
          "masteryChecklist": [
            "I can turn a rigid all-or-nothing plan into a staged adaptive plan."
          ],
          "labConnections": [
            "Robustness Lab",
            "Strategy Workbench"
          ],
          "derivation": [
            "Start with delivery/pop-up (low fixed cost). Signpost: repeat orders. Trigger: >150 orders/month -> sign full lease."
          ],
          "worked": {
            "question": "A small business wants to expand into a second city. Suggest an adaptive entry plan.",
            "steps": [
              "Start with delivery/pop-up (low fixed cost). Signpost: repeat orders. Trigger: >150 orders/month -> sign full lease."
            ],
            "answer": "Pilot first, track repeat orders, expand on >150/month."
          },
          "exercise": {
            "type": "choice",
            "prompt": "What distinguishes an adaptive strategy from a static forecast-based plan?",
            "answer": 1,
            "explanation": "Monitoring signposts and triggering pre-planned adjustments keeps performance strong as reality unfolds.",
            "options": [
              "Adaptive plans ignore costs",
              "Adaptive plans monitor early signposts and switch actions at pre-defined triggers",
              "Adaptive plans refuse to make any first move",
              "Static plans always win under deep uncertainty"
            ]
          },
          "pitfall": "Common mistake: Flexibility is always free. Correction: Adaptive options often carry modest upfront costs—compare against the risk saved."
        }
      ],
      "conceptMap": [
        "Risk vs Ambiguity vs Deep Uncertainty -> Maximin/Maximax/Hurwicz -> Minimax Regret -> Robustness Regions -> Adaptive Policies"
      ],
      "glossary": [
        {
          "term": "Minimax regret",
          "meaning": "Choose the action minimizing the worst-case missed opportunity."
        },
        {
          "term": "Robustness region",
          "meaning": "Parameter range where the winning option does not flip."
        }
      ],
      "notationSheet": [
        {
          "symbol": "α",
          "meaning": "Hurwicz optimism weight (0 to 1)"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "Action A earns 100 in s₁ and 20 in s₂. With Hurwicz α = 0.25, what is A's score?",
          "answer": 40,
          "tolerance": 0.01,
          "explanation": "0.25×100 + 0.75×20 = 25 + 15 = 40."
        }
      ],
      "caseStudy": {
        "title": "Choosing warehouse capacity under uncertain demand",
        "scenario": "Demand could be Low, Medium, or High with disputed forecasts.",
        "analysis": "A modular lease scores best on minimax regret—avoiding huge wasted rent if Low, while adding a trigger to expand if High hits.",
        "takeaway": "Use robustness + staging when probabilities cannot be trusted."
      },
      "bridge": "Apply these criteria directly inside `deep-strategy` when designing real contingency plans."
    },
    {
      "id": "deep-evolution",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Evolutionary game theory and population dynamics",
      "intro": "See how strategies spread or vanish across populations without hyper-rational foresight—covering fitness, replicator dynamics, rest points, stability, evolutionarily stable strategies (ESS) and Euler numerical updates.",
      "prerequisites": "Complete `deep-games` and `starter-math` (slopes & rates of change).",
      "prerequisiteIds": [
        "deep-games",
        "starter-math"
      ],
      "requiredKnowledge": [
        "Payoff matrices",
        "Slope as rate of change Δy/Δt",
        "Expected value"
      ],
      "whyThisComesNext": "Conventions, norms, technologies and biological traits evolve over time as successful strategies grow in share and weak ones shrink.",
      "outcomes": [
        "Compute strategy fitness as expected payoff against the current population share x",
        "Read the replicator equation dx/dt = x(1 − x)(f_A − f_B)",
        "Find interior rest points where both strategies tie in fitness",
        "Test whether a pure strategy is an Evolutionarily Stable Strategy (ESS)",
        "Step a differential equation forward with Euler's numerical method"
      ],
      "nextCourseIds": [
        "deep-systems"
      ],
      "units": [
        {
          "id": "deep-evolution-01",
          "title": "Population games and fitness",
          "objective": "Compute the fitness (average payoff) of Strategy A and Strategy B given population share x.",
          "whyItMatters": "In a large population, you meet a random opponent—so your payoff depends directly on what *fraction x* plays Strategy A!",
          "prerequisiteConcepts": [
            "starter-probability-03: Expected value",
            "deep-games-01: Payoffs"
          ],
          "intuition": "If 60% of drivers use Lane A (x = 0.6) and 40% use Lane B (1−x = 0.4), your fitness equals 0.6×(payoff vs A) + 0.4×(payoff vs B).",
          "analogy": "Earning grades in a class where your score depends on the mix of teammates you randomly pair with.",
          "analogyLimit": "Standard replicator models assume uniform random pairing across a very large population.",
          "concept": "For symmetric 2-strategy payoff matrix A = [[a, b], [c, d]] and fraction x playing Strategy 1: f₁(x) = ax + b(1−x), f₂(x) = cx + d(1−x), and average population fitness f̄(x) = xf₁(x) + (1−x)f₂(x).",
          "vocabulary": [
            {
              "term": "Fitness",
              "meaning": "Average payoff a strategy earns against the current population mix."
            }
          ],
          "sections": [
            {
              "heading": "Compare against the population average",
              "explanation": "A strategy grows in share whenever its fitness *beats the average* (f₁ > f̄)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Hawk–Dove: H vs H = −1, H vs D = 4, D vs H = 0, D vs D = 2. Find f_H and f_D when x = 0.5 play Hawk.",
              "reasoning": [
                "f_H = 0.5(−1) + 0.5(4) = 1.5.",
                "f_D = 0.5(0) + 0.5(2) = 1.0."
              ],
              "answer": "f_H = 1.5, f_D = 1.0.",
              "interpretation": "At 50% Hawks, Hawks outperform Doves—so Hawk share will grow!"
            }
          ],
          "guidedPractice": {
            "prompt": "Find f_H and f_D when x = 1.0 (everyone plays Hawk).",
            "hints": [
              "Plug x = 1.0 into both formulas."
            ],
            "solution": [
              "f_H = −1, f_D = 0. Doves now beat Hawks!"
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "If Strategy A earns 4 against A and 0 against B, what is f_A when fraction x = 0.75 of the population plays A?",
              "answer": 3,
              "tolerance": 0.01,
              "explanation": "0.75×4 + 0.25×0 = 3."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A strategy's fitness is a fixed number.",
              "correction": "It changes dynamically as the population share x shifts."
            }
          ],
          "summary": [
            "f₁(x) = ax + b(1−x); f₂(x) = cx + d(1−x)."
          ],
          "masteryChecklist": [
            "I can compute f₁(x) and f₂(x) from a 2×2 symmetric matrix."
          ],
          "labConnections": [
            "Evolution Lab"
          ],
          "derivation": [
            "f_H = 0.5(−1) + 0.5(4) = 1.5.",
            "f_D = 0.5(0) + 0.5(2) = 1.0."
          ],
          "worked": {
            "question": "Hawk–Dove: H vs H = −1, H vs D = 4, D vs H = 0, D vs D = 2. Find f_H and f_D when x = 0.5 play Hawk.",
            "steps": [
              "f_H = 0.5(−1) + 0.5(4) = 1.5.",
              "f_D = 0.5(0) + 0.5(2) = 1.0."
            ],
            "answer": "f_H = 1.5, f_D = 1.0."
          },
          "exercise": {
            "type": "number",
            "prompt": "If Strategy A earns 4 against A and 0 against B, what is f_A when fraction x = 0.75 of the population plays A?",
            "answer": 3,
            "explanation": "0.75×4 + 0.25×0 = 3.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: A strategy's fitness is a fixed number. Correction: It changes dynamically as the population share x shifts."
        },
        {
          "id": "deep-evolution-02",
          "title": "Deriving replicator dynamics",
          "objective": "Understand what dx/dt means intuitively (instantaneous rate of change) and derive the 2-strategy replicator equation.",
          "whyItMatters": "The replicator equation turns fitness advantages into a simple formula predicting whether x grows, shrinks, or holds still.",
          "prerequisiteConcepts": [
            "starter-math-07: Slope as rate of change",
            "deep-evolution-01: Fitness"
          ],
          "intuition": "The derivative dx/dt just means 'how fast is fraction x changing per unit of time right now?' Positive means growing; negative means shrinking; zero means standing still (a rest point).",
          "analogy": "A speedometer showing your speed right now rather than total distance traveled.",
          "analogyLimit": "Replicator dynamics ignores random mutation, noise, and sudden shocks.",
          "concept": "General replicator equation: dx/dt = x(f₁ − f̄). Since f̄ = xf₁ + (1−x)f₂, substitute to get f₁ − f̄ = (1−x)(f₁ − f₂), yielding dx/dt = x(1 − x)(f₁ − f₂).",
          "vocabulary": [
            {
              "term": "Derivative (dx/dt)",
              "meaning": "Instantaneous rate of change of population share x over time t."
            }
          ],
          "sections": [
            {
              "heading": "Sign check tells you direction",
              "explanation": "When 0 < x < 1: if f₁ > f₂ then dx/dt > 0 (x rises); if f₁ < f₂ then dx/dt < 0 (x falls)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If x = 0.2, f₁ = 3, f₂ = 5, find dx/dt and direction.",              "reasoning": [
                "dx/dt = 0.2 × 0.8 × (3 − 5) = 0.16 × (−2) = −0.32."
              ],
              "answer": "−0.32 (Strategy 1 shrinks).",
              "interpretation": "Because Strategy 2 earns more, x drops toward 0."
            }
          ],
          "guidedPractice": {
            "prompt": "Why does dx/dt equal 0 when x = 0 or x = 1?",
            "hints": [
              "Look at the factors x and (1 − x)."
            ],
            "solution": [
              "If nobody plays Strategy 1 (x=0) or nobody plays Strategy 2 (x=1), selection has no diversity left to act on."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Compute dx/dt = x(1 − x)(f₁ − f₂) when x = 0.5, f₁ = 6, f₂ = 2.",
              "answer": 1,
              "tolerance": 0.01,
              "explanation": "0.5 × 0.5 × (6 − 2) = 0.25 × 4 = 1.0."
            }
          ],
          "misconceptions": [
            {
              "misconception": "If f₁ > f₂, x jumps instantly to 1.",
              "correction": "x moves gradually; the speed x(1−x)(f₁−f₂) slows down near 0 and 1."
            }
          ],
          "summary": [
            "dx/dt = x(1−x)(f₁ − f₂).",
            "Positive -> x rises; Negative -> x falls."
          ],
          "masteryChecklist": [
            "I can compute dx/dt and determine whether x rises or falls."
          ],
          "labConnections": [
            "Evolution Lab"
          ],
          "derivation": [
            "Start with dx/dt = x(f₁ − f̄).",
            "Substitute f̄ = xf₁ + (1−x)f₂.",
            "Factor: f₁ − f̄ = (1−x)f₁ − (1−x)f₂ = (1−x)(f₁ − f₂).",
            "Multiply by x: dx/dt = x(1−x)(f₁ − f₂)."
          ],
          "worked": {
            "question": "If x = 0.2, f₁ = 3, f₂ = 5, find dx/dt and direction.",
            "steps": [
              "dx/dt = 0.2 × 0.8 × (3 − 5) = 0.16 × (−2) = −0.32."
            ],
            "answer": "−0.32 (Strategy 1 shrinks)."
          },
          "exercise": {
            "type": "number",
            "prompt": "Compute dx/dt = x(1 − x)(f₁ − f₂) when x = 0.5, f₁ = 6, f₂ = 2.",
            "answer": 1,
            "explanation": "0.5 × 0.5 × (6 − 2) = 0.25 × 4 = 1.0.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: If f₁ > f₂, x jumps instantly to 1. Correction: x moves gradually; the speed x(1−x)(f₁−f₂) slows down near 0 and 1.",
          "equations": [
            {
              "expression": "dx/dt = x(1 − x)(f₁(x) − f₂(x))",
              "questionAnswered": "How fast is Strategy 1's share growing or shrinking right now?",
              "symbolDefinitions": [
                {
                  "symbol": "x",
                  "meaning": "Share playing Strategy 1 (0 to 1)",
                  "unit": "fraction"
                },
                {
                  "symbol": "f₁ − f₂",
                  "meaning": "Fitness advantage of Strategy 1 over Strategy 2",
                  "unit": "payoff"
                }
              ],
              "derivation": [
                "Start with dx/dt = x(f₁ − f̄).",
                "Substitute f̄ = xf₁ + (1−x)f₂.",
                "Factor: f₁ − f̄ = (1−x)f₁ − (1−x)f₂ = (1−x)(f₁ − f₂).",
                "Multiply by x: dx/dt = x(1−x)(f₁ − f₂)."
              ],
              "workedSubstitution": [
                "x = 0.5, f₁ = 1.5, f₂ = 1.0 -> dx/dt = 0.5×0.5×0.5 = +0.125."
              ],
              "interpretation": "x is currently rising at rate +0.125 per time unit.",
              "assumptions": [
                "Large well-mixed population; growth proportional to relative fitness."
              ],
              "limitations": [
                "At x = 0 or x = 1, dx/dt = 0 automatically (extinct strategies cannot revive without mutation)."
              ]
            }
          ],
          "equation": "dx/dt = x(1 − x)(f₁(x) − f₂(x))"
        },
        {
          "id": "deep-evolution-03",
          "title": "Two-strategy dynamics and interior rest points",
          "objective": "Solve for an interior rest point x* where f₁(x*) = f₂(x*) and classify it as stable (attracting) or unstable (repelling).",
          "whyItMatters": "In Hawk–Dove, neither strategy wipes out the other—they settle at a balanced mix x*. In Coordination games, the interior point is an unstable tipping point!",
          "prerequisiteConcepts": [
            "deep-evolution-02: Replicator equation"
          ],
          "intuition": "Imagine a ball on a hill vs. in a valley. If nudging x slightly above x* pushes it BACK down to x* (dx/dt < 0), x* is a stable valley. If nudging it above pushes it even higher, x* is an unstable hilltop!",
          "analogy": "Marble in a bowl (stable) vs. marble balanced on a dome (unstable).",
          "analogyLimit": "Exact dynamics depend on continuous time; big discrete jumps can overshoot.",
          "concept": "An interior rest point x* ∈ (0, 1) satisfies f₁(x*) = f₂(x*), making dx/dt = 0. It is locally stable if dx/dt > 0 for x < x* and dx/dt < 0 for x > x*.",
          "vocabulary": [
            {
              "term": "Rest point (Fixed point)",
              "meaning": "A population share x* where dx/dt = 0 (no change)."
            }
          ],
          "sections": [
            {
              "heading": "Check signs left and right of x*",
              "explanation": "Arrows pointing IN toward x* = stable. Arrows pointing OUT away from x* = unstable tipping point."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Hawk–Dove: f_H(x) = 4 − 5x, f_D(x) = 2 − 2x. Find the interior rest point x* and check stability.",
              "reasoning": [
                "Set equal: 4 − 5x = 2 − 2x -> 2 = 3x -> x* = 2/3 ≈ 0.667.",
                "At x = 0.5 (< 2/3): f_H = 1.5 > f_D = 1.0 -> rises toward 2/3.",
                "At x = 0.8 (> 2/3): f_H = 0 < f_D = 0.4 -> falls toward 2/3."
              ],
              "answer": "x* = 2/3, locally stable.",
              "interpretation": "Population converges to 2/3 Hawks and 1/3 Doves."
            }
          ],
          "guidedPractice": {
            "prompt": "If f₁(x) > f₂(x) for x > x* and f₁(x) < f₂(x) for x < x*, is x* stable or unstable?",
            "hints": [
              "Which way do arrows point?"
            ],
            "solution": [
              "Unstable! Both sides push away from x* toward the boundaries 0 or 1."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Solve for the interior rest point x* where f₁(x) = 4 − 4x and f₂(x) = 2 − 2x.",
              "answer": 1,
              "tolerance": 0.01,
              "explanation": "4 − 4x = 2 − 2x -> 2 = 2x -> x* = 1.0 (sits right on the boundary, not strictly interior)."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Every rest point is stable.",
              "correction": "Coordination games have an unstable interior tipping point."
            }
          ],
          "summary": [
            "Interior rest point solves f₁(x*) = f₂(x*).",
            "Arrows IN = stable; Arrows OUT = unstable."
          ],
          "masteryChecklist": [
            "I can find x* and check stability by testing values left and right of x*."
          ],
          "labConnections": [
            "Evolution Lab"
          ],
          "derivation": [
            "Set equal: 4 − 5x = 2 − 2x -> 2 = 3x -> x* = 2/3 ≈ 0.667.",
            "At x = 0.5 (< 2/3): f_H = 1.5 > f_D = 1.0 -> rises toward 2/3.",
            "At x = 0.8 (> 2/3): f_H = 0 < f_D = 0.4 -> falls toward 2/3."
          ],
          "worked": {
            "question": "Hawk–Dove: f_H(x) = 4 − 5x, f_D(x) = 2 − 2x. Find the interior rest point x* and check stability.",
            "steps": [
              "Set equal: 4 − 5x = 2 − 2x -> 2 = 3x -> x* = 2/3 ≈ 0.667.",
              "At x = 0.5 (< 2/3): f_H = 1.5 > f_D = 1.0 -> rises toward 2/3.",
              "At x = 0.8 (> 2/3): f_H = 0 < f_D = 0.4 -> falls toward 2/3."
            ],
            "answer": "x* = 2/3, locally stable."
          },
          "exercise": {
            "type": "number",
            "prompt": "Solve for the interior rest point x* where f₁(x) = 4 − 4x and f₂(x) = 2 − 2x.",
            "answer": 1,
            "explanation": "4 − 4x = 2 − 2x -> 2 = 2x -> x* = 1.0 (sits right on the boundary, not strictly interior).",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Every rest point is stable. Correction: Coordination games have an unstable interior tipping point."
        },
        {
          "id": "deep-evolution-04",
          "title": "Evolutionarily stable strategies",
          "objective": "Test Maynard Smith's two conditions for an Evolutionarily Stable Strategy (ESS).",
          "whyItMatters": "An ESS resists invasion by a tiny group of mutants—making it a stronger stability notion than Nash equilibrium alone.",
          "prerequisiteConcepts": [
            "deep-games-03: Symmetric Nash equilibrium"
          ],
          "intuition": "If 99% of players play s* and 1% suddenly switch to mutant m, s* wins if either: (1) s* beats m directly against s* itself, OR (2) they tie against s*, AND s* beats m when playing against m!",
          "analogy": "An immune population crushing a small invading strain.",
          "analogyLimit": "Requires rare small mutant invasions (not simultaneous massive shifts).",
          "concept": "In a symmetric game, strategy s* is an ESS iff for every mutant m ≠ s*: (1) u(s*, s*) > u(m, s*), OR (2) u(s*, s*) = u(m, s*) AND u(s*, m) > u(m, m).",
          "vocabulary": [
            {
              "term": "ESS",
              "meaning": "A strategy that cannot be invaded by a small share of any mutant strategy."
            }
          ],
          "sections": [
            {
              "heading": "Strict Nash => automatically ESS",
              "explanation": "Condition (1) alone means any strict symmetric Nash equilibrium is immediately an ESS!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "In Prisoner's Dilemma (C,C)=(3,3), (C,D)=(0,5), (D,C)=(5,0), (D,D)=(1,1), is Defect an ESS?",
              "reasoning": [
                "Check mutant C against incumbent D: u(D,D) = 1 > u(C,D) = 0! Condition (1) holds strictly."
              ],
              "answer": "Yes, Defect is an ESS.",
              "interpretation": "A tiny group of cooperators gets wiped out by defectors."
            }
          ],
          "guidedPractice": {
            "prompt": "Why is Cooperate NOT an ESS in Prisoner's Dilemma?",
            "hints": [
              "Compare u(C,C) and u(D,C)."
            ],
            "solution": [
              "u(D,C) = 5 > u(C,C) = 3—mutants invade immediately!"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "If u(s*, s*) = u(m, s*) (tie against incumbent), when does s* still remain an ESS against mutant m?",
              "options": [
                "Always",
                "When u(s*, m) > u(m, m)",
                "When u(m, m) > u(s*, m)",
                "Never"
              ],
              "answer": 1,
              "explanation": "The tie-breaker requires s* to earn strictly more against the mutant than the mutant earns against itself."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Every Nash equilibrium is an ESS.",
              "correction": "Only strict Nash equilibria or weak ones passing the second tie-breaker condition are ESS."
            }
          ],
          "summary": [
            "ESS = resists small mutant invasion.",
            "Strict symmetric NE => ESS."
          ],
          "masteryChecklist": [
            "I can test both ESS conditions on a 2×2 symmetric matrix."
          ],
          "labConnections": [
            "Evolution Lab"
          ],
          "derivation": [
            "Check mutant C against incumbent D: u(D,D) = 1 > u(C,D) = 0! Condition (1) holds strictly."
          ],
          "worked": {
            "question": "In Prisoner's Dilemma (C,C)=(3,3), (C,D)=(0,5), (D,C)=(5,0), (D,D)=(1,1), is Defect an ESS?",
            "steps": [
              "Check mutant C against incumbent D: u(D,D) = 1 > u(C,D) = 0! Condition (1) holds strictly."
            ],
            "answer": "Yes, Defect is an ESS."
          },
          "exercise": {
            "type": "choice",
            "prompt": "If u(s*, s*) = u(m, s*) (tie against incumbent), when does s* still remain an ESS against mutant m?",
            "answer": 1,
            "explanation": "The tie-breaker requires s* to earn strictly more against the mutant than the mutant earns against itself.",
            "options": [
              "Always",
              "When u(s*, m) > u(m, m)",
              "When u(m, m) > u(s*, m)",
              "Never"
            ]
          },
          "pitfall": "Common mistake: Every Nash equilibrium is an ESS. Correction: Only strict Nash equilibria or weak ones passing the second tie-breaker condition are ESS."
        },
        {
          "id": "deep-evolution-05",
          "title": "Numerical integration and interpretation",
          "objective": "Step the replicator equation forward one small time increment using Euler's method: x_new = x + (dx/dt)·Δt.",
          "whyItMatters": "Most real dynamic models cannot be solved with pencil-and-paper formulas—computers run tiny Euler (or Runge–Kutta) steps instead.",
          "prerequisiteConcepts": [
            "deep-evolution-02: Replicator equation",
            "starter-time-04: Time-step Δt"
          ],
          "intuition": "If you know your current position x and your current speed dx/dt, moving forward for a short tick Δt puts you roughly at x + speed × Δt!",
          "analogy": "Walking step-by-step in the direction of a compass, re-checking direction after every small step.",
          "analogyLimit": "If Δt is too large, Euler steps overshoot and oscillate artificially—always verify stability by halving Δt!",
          "concept": "Euler's forward method updates x(t + Δt) ≈ x(t) + f(x(t))·Δt. Smaller Δt reduces discretization error.",
          "vocabulary": [
            {
              "term": "Euler step",
              "meaning": "Simple numerical approximation advancing a differential equation by small step Δt."
            }
          ],
          "sections": [
            {
              "heading": "Halve Δt to check convergence",
              "explanation": "If cutting Δt in half barely changes the curve, your numerical simulation is reliable."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If x = 0.4, dx/dt = 0.5, Δt = 0.1, compute the next Euler value.",
              "reasoning": [
                "0.4 + 0.5 × 0.1 = 0.4 + 0.05 = 0.45."
              ],
              "answer": "0.45",
              "interpretation": "Repeats hundreds of times to trace the entire trajectory."
            }
          ],
          "guidedPractice": {
            "prompt": "What warning sign shows Δt is too large in a replicator simulation?",
            "hints": [
              "Can a population share be 1.15 or −0.05?"
            ],
            "solution": [
              "x leaves [0, 1] or zig-zags wildly back and forth!"
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Using Euler's method: x = 0.60, dx/dt = −0.40, Δt = 0.10. What is x_new?",
              "answer": 0.56,
              "tolerance": 0.005,
              "explanation": "0.60 + (−0.40)(0.10) = 0.60 − 0.04 = 0.56."
            }
          ],
          "misconceptions": [
            {
              "misconception": "An Euler simulation output is an exact analytical solution.",
              "correction": "It is a numerical approximation whose error depends on step size Δt."
            }
          ],
          "summary": [
            "x_new ≈ x + (dx/dt)·Δt.",
            "Halve Δt to verify numerical stability."
          ],
          "masteryChecklist": [
            "I can compute an Euler step and spot when Δt is too large."
          ],
          "labConnections": [
            "Evolution Lab",
            "Systems Lab"
          ],
          "derivation": [
            "Multiply instantaneous rate dx/dt by small elapsed time Δt and add to current x."
          ],
          "worked": {
            "question": "If x = 0.4, dx/dt = 0.5, Δt = 0.1, compute the next Euler value.",
            "steps": [
              "0.4 + 0.5 × 0.1 = 0.4 + 0.05 = 0.45."
            ],
            "answer": "0.45"
          },
          "exercise": {
            "type": "number",
            "prompt": "Using Euler's method: x = 0.60, dx/dt = −0.40, Δt = 0.10. What is x_new?",
            "answer": 0.56,
            "explanation": "0.60 + (−0.40)(0.10) = 0.60 − 0.04 = 0.56.",
            "tolerance": 0.005
          },
          "pitfall": "Common mistake: An Euler simulation output is an exact analytical solution. Correction: It is a numerical approximation whose error depends on step size Δt.",
          "equations": [
            {
              "expression": "x(t + Δt) ≈ x(t) + (dx/dt)·Δt",
              "questionAnswered": "Where will the population share be after one tiny step Δt?",
              "symbolDefinitions": [
                {
                  "symbol": "Δt",
                  "meaning": "Step size (small positive number)",
                  "unit": "time"
                }
              ],
              "derivation": [
                "Multiply instantaneous rate dx/dt by small elapsed time Δt and add to current x."
              ],
              "workedSubstitution": [
                "x = 0.5, dx/dt = 0.2, Δt = 0.1 -> x_new = 0.5 + 0.02 = 0.52."
              ],
              "interpretation": "One short step nudges x from 0.50 to 0.52.",
              "assumptions": [
                "Δt small enough that rate stays nearly constant across the step."
              ],
              "limitations": [
                "Large Δt can even push x outside [0, 1]—a clear numerical bug warning!"
              ]
            }
          ],
          "equation": "x(t + Δt) ≈ x(t) + (dx/dt)·Δt"
        }
      ],
      "conceptMap": [
        "Fitness f₁(x), f₂(x) -> Replicator dx/dt -> Rest Points & Stability -> ESS -> Euler Numerical Updates"
      ],
      "glossary": [
        {
          "term": "ESS",
          "meaning": "Strategy resisting invasion by any small mutant fraction."
        },
        {
          "term": "Euler step",
          "meaning": "Advancing x by rate × Δt."
        }
      ],
      "notationSheet": [
        {
          "symbol": "dx/dt",
          "meaning": "Instantaneous rate of change of population share x"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "Compute dx/dt = x(1−x)(f₁−f₂) when x=0.5, f₁=4, f₂=2.",
          "answer": 0.5,
          "tolerance": 0.01,
          "explanation": "0.5×0.5×(4−2) = 0.25×2 = 0.5."
        }
      ],
      "caseStudy": {
        "title": "Adoption of competing messaging apps",
        "scenario": "Users gain more value matching whichever app most friends already use (coordination game).",
        "analysis": "Unstable interior tipping point splits the market: crossing above x* triggers rapid adoption toward 100% dominance.",
        "takeaway": "Population dynamics explain why network markets tip decisively."
      },
      "bridge": "Continue to `deep-systems` for feedback simulations across multiple interacting stocks."
    },
    {
      "id": "deep-risk",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Risk modeling, Monte Carlo and tail measures",
      "intro": "Quantify uncertainty across whole probability distributions using Monte Carlo sampling, convergence diagnostics, dependence/correlation, Value at Risk (VaR), Conditional Value at Risk (CVaR), and model-risk checks.",
      "prerequisites": "Complete `starter-probability` and `starter-math`.",
      "prerequisiteIds": [
        "starter-probability",
        "starter-math"
      ],
      "requiredKnowledge": [
        "Expected value",
        "Correlation",
        "Percentiles/averages"
      ],
      "whyThisComesNext": "A single expected value hides how badly things can crash in the worst 5% of scenarios. Tail risk measures make bad outcomes visible.",
      "outcomes": [
        "Choose honest input distributions without false precision",
        "Explain how Monte Carlo simulation estimates outcomes and how sampling error shrinks like 1/√N",
        "Explain why correlated risks amplify extreme tail losses",
        "Compute VaR and CVaR (Expected Shortfall) from a sorted loss list",
        "Separate sampling error from model error"
      ],
      "nextCourseIds": [
        "deep-portfolio",
        "deep-forecast",
        "deep-strategy"
      ],
      "units": [
        {
          "id": "deep-risk-01",
          "title": "Uncertain inputs and distribution choice",
          "objective": "Select an appropriate simple distribution (Uniform, Triangular, Normal) matching what you genuinely know about an input.",
          "whyItMatters": "Picking a narrow Normal bell curve for a skewed, fat-tailed real-world cost systematically underestimates extreme surprises.",
          "prerequisiteConcepts": [
            "starter-probability-01: Probabilities"
          ],
          "intuition": "If you only know a repair takes between 2 and 6 days (no favorite), use Uniform. If you know min 2, most likely 3, max 8, use Triangular. Don't pretend everything is a symmetric bell curve!",
          "analogy": "Packing shoes based on actual range of weather, not just the average temperature.",
          "analogyLimit": "Real financial and operational losses often have *heavy tails*—bigger crashes than a Normal curve allows.",
          "concept": "A probability distribution assigns likelihood across all possible values of an uncertain input. Match distribution shape (symmetry, bounds, tail weight) to reality rather than convenience.",
          "vocabulary": [
            {
              "term": "Tail risk",
              "meaning": "Low-probability extreme outcomes far from the average."
            }
          ],
          "sections": [
            {
              "heading": "Garbage in, precise-looking garbage out",
              "explanation": "A simulation of 100,000 runs cannot fix an overly narrow or wrong input assumption."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Delivery takes min 2 days, most likely 3 days, max 12 days. Symmetric Normal or skewed Triangular?",
              "reasoning": [
                "Strong right skew (max 12 is far above 3) and hard lower bound of 2 days."
              ],
              "answer": "Right-skewed Triangular (2, 3, 12) fits much better.",
              "interpretation": "A symmetric bell curve would wrongly suggest impossible negative delivery days."
            }
          ],
          "guidedPractice": {
            "prompt": "Why can't delivery time be modeled purely by a symmetric Normal with mean 3 and SD 3?",
            "hints": [
              "What is 3 − 2×3?"
            ],
            "solution": [
              "It predicts impossible negative delivery days (−3 days)!"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "When you know only a minimum, most likely mode, and maximum for a skewed task duration, which simple distribution fits best?",
              "options": [
                "Normal",
                "Triangular",
                "Binary coin flip",
                "Constant zero"
              ],
              "answer": 1,
              "explanation": "Triangular directly uses min, mode, and max and handles asymmetry cleanly."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Always assume Normal bell curves.",
              "correction": "Many real losses are skewed and heavy-tailed."
            }
          ],
          "summary": [
            "Match distribution shape (bounds, skew, tails) to actual reality."
          ],
          "masteryChecklist": [
            "I know when Triangular beats Normal for simple cost/time inputs."
          ],
          "labConnections": [
            "Risk Lab"
          ],
          "derivation": [
            "Strong right skew (max 12 is far above 3) and hard lower bound of 2 days."
          ],
          "worked": {
            "question": "Delivery takes min 2 days, most likely 3 days, max 12 days. Symmetric Normal or skewed Triangular?",
            "steps": [
              "Strong right skew (max 12 is far above 3) and hard lower bound of 2 days."
            ],
            "answer": "Right-skewed Triangular (2, 3, 12) fits much better."
          },
          "exercise": {
            "type": "choice",
            "prompt": "When you know only a minimum, most likely mode, and maximum for a skewed task duration, which simple distribution fits best?",
            "answer": 1,
            "explanation": "Triangular directly uses min, mode, and max and handles asymmetry cleanly.",
            "options": [
              "Normal",
              "Triangular",
              "Binary coin flip",
              "Constant zero"
            ]
          },
          "pitfall": "Common mistake: Always assume Normal bell curves. Correction: Many real losses are skewed and heavy-tailed."
        },
        {
          "id": "deep-risk-02",
          "title": "Monte Carlo simulation and convergence",
          "objective": "Explain how Monte Carlo estimates averages and why cutting sampling error in half requires 4× as many runs (1/√N rule).",
          "whyItMatters": "Knowing how fast simulation noise shrinks tells you when 10,000 runs is enough vs. when 100 runs is misleading.",
          "prerequisiteConcepts": [
            "starter-probability-03: Expected value"
          ],
          "intuition": "Instead of grinding out a messy formula, let the computer roll virtual dice 10,000 times, record every outcome, and inspect the resulting distribution!",
          "analogy": "Estimating the average height in a city by measuring thousands of randomly sampled people.",
          "analogyLimit": "More runs shrink *sampling* error—they NEVER shrink *model* error from wrong assumptions!",
          "concept": "Monte Carlo draws N independent simulated scenarios from input distributions and summarizes the outputs. Standard error of the estimated mean falls proportionally to σ / √N.",
          "vocabulary": [
            {
              "term": "Monte Carlo simulation",
              "meaning": "Generating thousands of random trials to estimate the distribution of an outcome."
            }
          ],
          "sections": [
            {
              "heading": "Check convergence across two seeds",
              "explanation": "Re-run with a different random seed. If your key estimate changes meaningfully, increase N."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If N = 1,000 gives SE = 10, what SE do you get at N = 4,000?",
              "reasoning": [
                "4× more runs cuts SE in half: 10 / 2 = 5."
              ],
              "answer": "SE = 5",
              "interpretation": "Square-root scaling governs all Monte Carlo estimates."
            }
          ],
          "guidedPractice": {
            "prompt": "How many times more runs do you need to cut SE by a factor of 10?",
            "hints": [
              "Solve √k = 10."
            ],
            "solution": [
              "k = 100× more runs!"
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "To cut Monte Carlo sampling error in half, you must multiply the number of runs N by what factor?",
              "answer": 4,
              "tolerance": 0,
              "explanation": "Because error scales as 1/√N, 1/√4 = 1/2."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Running 1,000,000 trials fixes a wrong assumption.",
              "correction": "It just converges more precisely to the wrong answer!"
            }
          ],
          "summary": [
            "SE = σ / √N: 4× runs halves sampling error."
          ],
          "masteryChecklist": [
            "I understand the 1/√N rule and convergence checks."
          ],
          "labConnections": [
            "Risk Lab"
          ],
          "derivation": [
            "Averaging N independent draws reduces variance by N, so standard deviation drops by √N."
          ],
          "worked": {
            "question": "If N = 1,000 gives SE = 10, what SE do you get at N = 4,000?",
            "steps": [
              "4× more runs cuts SE in half: 10 / 2 = 5."
            ],
            "answer": "SE = 5"
          },
          "exercise": {
            "type": "number",
            "prompt": "To cut Monte Carlo sampling error in half, you must multiply the number of runs N by what factor?",
            "answer": 4,
            "explanation": "Because error scales as 1/√N, 1/√4 = 1/2.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Running 1,000,000 trials fixes a wrong assumption. Correction: It just converges more precisely to the wrong answer!",
          "equations": [
            {
              "expression": "SE = σ / √N",
              "questionAnswered": "How much random noise remains in my simulated average after N runs?",
              "symbolDefinitions": [
                {
                  "symbol": "σ",
                  "meaning": "Standard deviation of a single run",
                  "unit": "outcome unit"
                },
                {
                  "symbol": "N",
                  "meaning": "Number of simulation trials",
                  "unit": "count"
                }
              ],
              "derivation": [
                "Averaging N independent draws reduces variance by N, so standard deviation drops by √N."
              ],
              "workedSubstitution": [
                "N increases from 100 to 400 (4×): √400 / √100 = 20/10 = 2× more precise (error cut in half!)."
              ],
              "interpretation": "Diminishing returns: 10× tighter precision needs 100× more runs.",
              "assumptions": [
                "Independent, identically distributed draws."
              ],
              "limitations": [
                "Does not detect biased input distributions."
              ]
            }
          ],
          "equation": "SE = σ / √N"
        },
        {
          "id": "deep-risk-03",
          "title": "Dependence, correlation and joint risk",
          "objective": "Explain why treating correlated risks as independent dangerously underestimates simultaneous crashes.",
          "whyItMatters": "In calm times risks look separate. In a crisis, suppliers, markets, or servers often fail *together*.",
          "prerequisiteConcepts": [
            "starter-probability-06: Independence vs dependence"
          ],
          "intuition": "If 10 shops all buy from the same single factory, simulating them as 10 independent coin flips hides the day that factory stops!",
          "analogy": "Ten passengers on the same bus vs. ten passengers on ten different buses.",
          "analogyLimit": "Correlation captures only linear dependence; tail dependence can spike during crises.",
          "concept": "When inputs are positively correlated, portfolio or system losses pile up simultaneously, dramatically widening the extreme tail of the combined outcome distribution.",
          "vocabulary": [
            {
              "term": "Joint risk",
              "meaning": "Risk arising from multiple bad events happening at the exact same time."
            }
          ],
          "sections": [
            {
              "heading": "Stress correlation up",
              "explanation": "Always test what happens if correlation jumps closer to +1 during a stress scenario."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Two systems each fail 10% of the time. Compare P(both fail) if independent vs. perfectly correlated (same power grid).",
              "reasoning": [
                "Independent: 0.10 × 0.10 = 0.01 (1%).",
                "Perfectly correlated: 0.10 (10%)—10× higher!"
              ],
              "answer": "1% vs 10%",
              "interpretation": "Ignoring shared dependence dramatically understates catastrophe risk."
            }
          ],
          "guidedPractice": {
            "prompt": "Why does diversification fail when correlation hits +1?",
            "hints": [
              "Do the assets offset each other anymore?"
            ],
            "solution": [
              "No—everything falls at the exact same time."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What happens to extreme combined loss risk when independent inputs become positively correlated?",
              "options": [
                "Extreme tail risk decreases sharply",
                "Extreme tail risk increases because losses hit together",
                "Nothing changes",
                "Expected value doubles"
              ],
              "answer": 1,
              "explanation": "Positive dependence removes diversification, making simultaneous big losses much likelier."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Assume independence to keep formulas simple.",
              "correction": "Always look for shared causes (weather, supplier, currency, power)."
            }
          ],
          "summary": [
            "Positive correlation fattens the tail of joint losses."
          ],
          "masteryChecklist": [
            "I can spot hidden shared causes destroying independence."
          ],
          "labConnections": [
            "Risk Lab",
            "Portfolio Lab"
          ],
          "derivation": [
            "Independent: 0.10 × 0.10 = 0.01 (1%).",
            "Perfectly correlated: 0.10 (10%)—10× higher!"
          ],
          "worked": {
            "question": "Two systems each fail 10% of the time. Compare P(both fail) if independent vs. perfectly correlated (same power grid).",
            "steps": [
              "Independent: 0.10 × 0.10 = 0.01 (1%).",
              "Perfectly correlated: 0.10 (10%)—10× higher!"
            ],
            "answer": "1% vs 10%"
          },
          "exercise": {
            "type": "choice",
            "prompt": "What happens to extreme combined loss risk when independent inputs become positively correlated?",
            "answer": 1,
            "explanation": "Positive dependence removes diversification, making simultaneous big losses much likelier.",
            "options": [
              "Extreme tail risk decreases sharply",
              "Extreme tail risk increases because losses hit together",
              "Nothing changes",
              "Expected value doubles"
            ]
          },
          "pitfall": "Common mistake: Assume independence to keep formulas simple. Correction: Always look for shared causes (weather, supplier, currency, power)."
        },
        {
          "id": "deep-risk-04",
          "title": "Value at Risk and Conditional Value at Risk",
          "objective": "Compute VaR and CVaR (Expected Shortfall) directly from a sorted list of simulated losses.",
          "whyItMatters": "VaR tells you the threshold of a bad tail event; CVaR tells you *how bad it actually gets* once you cross that threshold!",
          "prerequisiteConcepts": [
            "deep-risk-01: Tail risk"
          ],
          "intuition": "Sort 100 possible losses from smallest to largest. The 95% VaR is the cutoff line separating the worst 5 cases from the rest. The 95% CVaR is the *average of those worst 5 losses*!",
          "analogy": "VaR asks 'how high is the floodwall?' CVaR asks 'when the wall breaks, how deep is the water?'",
          "analogyLimit": "VaR alone is blind to catastrophe beyond the cutoff and can fail subadditivity (diversification).",
          "concept": "At confidence level α (e.g., 95%): VaR_α is the α-quantile of the loss distribution. CVaR_α (Expected Shortfall) is the average loss strictly in the worst (1−α) tail. Always CVaR_α ≥ VaR_α.",
          "vocabulary": [
            {
              "term": "VaR",
              "meaning": "Value at Risk: loss threshold exceeded only (1−α) of the time."
            },
            {
              "term": "CVaR (Expected Shortfall)",
              "meaning": "Average loss across the worst (1−α) tail outcomes."
            }
          ],
          "sections": [
            {
              "heading": "Why CVaR beats VaR for tail protection",
              "explanation": "Two portfolios can share identical 95% VaR = 10, while one loses 11 in the worst tail and the other loses 500! CVaR exposes the 500 immediately."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Ten sorted losses (in thousands of DZD): 0, 2, 4, 5, 6, 8, 10, 12, 20, 40. Find the average of the worst 20% (CVaR_80%).",
              "reasoning": [
                "Worst 20% of 10 outcomes = top 2 losses: 20 and 40.",
                "Average = (20 + 40) / 2 = 30."
              ],
              "answer": "30 (30,000 DZD)",
              "interpretation": "Even though 80% of runs lose ≤ 12, when things go bad they average 30."
            }
          ],
          "guidedPractice": {
            "prompt": "If VaR_95% = 50,000 DZD, can CVaR_95% ever be 40,000 DZD?",
            "hints": [
              "Average of numbers ≥ 50,000."
            ],
            "solution": [
              "No! CVaR is always ≥ VaR."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "The worst 2 losses out of 10 simulated trials are 18 and 32. What is the tail average (CVaR at 80%)?",
              "answer": 25,
              "tolerance": 0.01,
              "explanation": "(18 + 32) / 2 = 25."
            }
          ],
          "misconceptions": [
            {
              "misconception": "VaR tells you the maximum possible loss.",
              "correction": "VaR only marks the edge of the tail—actual worst losses can be far larger!"
            }
          ],
          "summary": [
            "VaR = cutoff; CVaR = average beyond cutoff.",
            "Always CVaR ≥ VaR."
          ],
          "masteryChecklist": [
            "I can compute CVaR from a sorted list of losses."
          ],
          "labConnections": [
            "Risk Lab",
            "Portfolio Lab"
          ],
          "derivation": [
            "Sort losses; take the average of the top (1−α) fraction of worst losses."
          ],
          "worked": {
            "question": "Ten sorted losses (in thousands of DZD): 0, 2, 4, 5, 6, 8, 10, 12, 20, 40. Find the average of the worst 20% (CVaR_80%).",
            "steps": [
              "Worst 20% of 10 outcomes = top 2 losses: 20 and 40.",
              "Average = (20 + 40) / 2 = 30."
            ],
            "answer": "30 (30,000 DZD)"
          },
          "exercise": {
            "type": "number",
            "prompt": "The worst 2 losses out of 10 simulated trials are 18 and 32. What is the tail average (CVaR at 80%)?",
            "answer": 25,
            "explanation": "(18 + 32) / 2 = 25.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: VaR tells you the maximum possible loss. Correction: VaR only marks the edge of the tail—actual worst losses can be far larger!",
          "equations": [
            {
              "expression": "CVaR_α = E[Loss | Loss ≥ VaR_α]",
              "questionAnswered": "If we land in the worst (1−α) tail, what is our average loss?",
              "symbolDefinitions": [
                {
                  "symbol": "α",
                  "meaning": "Confidence level (e.g. 0.90 or 0.95)",
                  "unit": "probability"
                }
              ],
              "derivation": [
                "Sort losses; take the average of the top (1−α) fraction of worst losses."
              ],
              "workedSubstitution": [
                "10 sorted losses: 1,2,3,4,5,6,7,8,10,20. Worst 20% = {10, 20}. Average = (10+20)/2 = 15."
              ],
              "interpretation": "CVaR catches extreme outliers (like 20) that VaR ignores.",
              "assumptions": [
                "Tail sample size is large enough for stable estimation."
              ],
              "limitations": [
                "Very sensitive to the extreme tail shape assumed in the model."
              ]
            }
          ],
          "equation": "CVaR_α = E[Loss | Loss ≥ VaR_α]"
        },
        {
          "id": "deep-risk-05",
          "title": "Sensitivity, validation and model risk",
          "objective": "Separate sampling error from model risk and validate risk models by comparing predictions with realized surprises.",
          "whyItMatters": "The biggest risk-modeling failures happen not from rounding errors, but from structural blind spots outside the model.",
          "prerequisiteConcepts": [
            "deep-risk-02: Convergence"
          ],
          "intuition": "Backtesting asks: 'If our model said a 5% loss happens 1 in 20 days, did it actually happen ~5 times in 100 days—or 18 times?'",
          "analogy": "Testing a bridge's load calculation against real heavy-truck measurements.",
          "analogyLimit": "A quiet calm year can make a weak risk model look safe right until a rare shock hits.",
          "concept": "Model risk arises from wrong distributions, missing correlations, regime shifts, or structural omissions. Validation checks sensitivity to assumptions and backtests exceedance frequencies.",
          "vocabulary": [
            {
              "term": "Model risk",
              "meaning": "Risk that the model itself misrepresents reality."
            }
          ],
          "sections": [
            {
              "heading": "Backtest exceedances",
              "explanation": "For a 95% VaR over 100 periods, expect ~5 exceedances. Seeing 15 means your model underestimates tail risk!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A 95% VaR model suffers 12 exceedances in 100 weeks. Well calibrated?",
              "reasoning": [
                "Expected = 5% × 100 = 5 exceedances. Observed = 12 (more than double!)."
              ],
              "answer": "No—model likely underestimates tail risk.",
              "interpretation": "Check fat tails and missing correlations."
            }
          ],
          "guidedPractice": {
            "prompt": "Why does doubling N from 10k to 20k fail to fix a model that gets 12/100 exceedances?",
            "hints": [
              "Sampling error vs model error."
            ],
            "solution": [
              "The flaw is inside the model's assumptions, not in the number of random draws."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What is the best definition of 'model risk'?",
              "options": [
                "Random sampling noise in a small Monte Carlo run",
                "The possibility that the model's assumptions, distributions, or structure fail to match reality",
                "Arithmetic typos only",
                "Slow computer speed"
              ],
              "answer": 1,
              "explanation": "Model risk stems from wrong assumptions or missed mechanisms, not just random sampling variance."
            }
          ],
          "misconceptions": [
            {
              "misconception": "More decimal places mean lower model risk.",
              "correction": "False precision hides model risk instead of removing it."
            }
          ],
          "summary": [
            "Separate sampling error (fix with N) from model error (fix with validation & stress tests)."
          ],
          "masteryChecklist": [
            "I know how to backtest VaR exceedance counts."
          ],
          "labConnections": [
            "Risk Lab"
          ],
          "derivation": [
            "Expected = 5% × 100 = 5 exceedances. Observed = 12 (more than double!)."
          ],
          "worked": {
            "question": "A 95% VaR model suffers 12 exceedances in 100 weeks. Well calibrated?",
            "steps": [
              "Expected = 5% × 100 = 5 exceedances. Observed = 12 (more than double!)."
            ],
            "answer": "No—model likely underestimates tail risk."
          },
          "exercise": {
            "type": "choice",
            "prompt": "What is the best definition of 'model risk'?",
            "answer": 1,            "explanation": "Model risk stems from wrong assumptions or missed mechanisms, not just random sampling variance.",
            "options": [
              "Random sampling noise in a small Monte Carlo run",
              "The possibility that the model's assumptions, distributions, or structure fail to match reality",
              "Arithmetic typos only",
              "Slow computer speed"
            ]
          },
          "pitfall": "Common mistake: More decimal places mean lower model risk. Correction: False precision hides model risk instead of removing it."
        }
      ],
      "conceptMap": [
        "Input Distributions -> Monte Carlo & 1/√N -> Correlation/Joint Risk -> VaR & CVaR -> Validation & Model Risk"
      ],
      "glossary": [
        {
          "term": "VaR",
          "meaning": "Loss threshold exceeded only (1−α) of the time."
        },
        {
          "term": "CVaR",
          "meaning": "Average loss inside the worst (1−α) tail."
        }
      ],
      "notationSheet": [
        {
          "symbol": "SE = σ/√N",
          "meaning": "Monte Carlo standard error"
        },
        {
          "symbol": "VaR_α / CVaR_α",
          "meaning": "Quantile threshold / tail average loss"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "If N increases from 500 to 2,000, by what factor does Monte Carlo standard error shrink?",
          "answer": 2,
          "tolerance": 0.01,
          "explanation": "√(2000/500) = √4 = 2."
        }
      ],
      "caseStudy": {
        "title": "Estimating supply-chain delay exposure",
        "scenario": "Two suppliers have correlated shipping delays during port congestion.",
        "analysis": "Switching from independent Normal to correlated Triangular runs doubled CVaR_95%—prompting a realistic buffer stock.",
        "takeaway": "Tail risk lives in correlation and skew, not averages."
      },
      "bridge": "Apply risk modeling directly in `deep-portfolio` (diversification and minimum-variance portfolios)."
    },
    {
      "id": "deep-systems",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Systems dynamics and agent-based simulation",
      "intro": "Understand accumulation, feedback loop polarity, equilibrium and local stability, delays, nonlinear updates and agent-based emergence so you can model evolving real-world systems.",
      "prerequisites": "Complete `starter-time` and `starter-math`.",
      "prerequisiteIds": [
        "starter-time",
        "starter-math"
      ],
      "requiredKnowledge": [
        "Stocks vs flows",
        "New Stock = Old Stock + (Inflow − Outflow)·Δt",
        "Feedback loops"
      ],
      "whyThisComesNext": "Many real failures come from delayed feedback, runaway growth, or unexpected collective behavior emerging from simple individual rules.",
      "outcomes": [
        "Write discrete stock-flow conservation equations",
        "Determine reinforcing (+) vs balancing (−) loop polarity",
        "Find system equilibrium (Inflow = Outflow) and check local stability",
        "Explain how delays create overshoot and oscillation",
        "Contrast top-down system dynamics with bottom-up agent-based models"
      ],
      "nextCourseIds": [
        "deep-strategy"
      ],
      "units": [
        {
          "id": "deep-systems-01",
          "title": "Stocks, flows and conservation",
          "objective": "Write mass/cash conservation equations ensuring nothing appears or vanishes without a flow.",
          "whyItMatters": "Conservation checks instantly catch broken spreadsheets and impossible forecasts.",
          "prerequisiteConcepts": [
            "starter-time-04: Stocks and flows"
          ],
          "intuition": "Every dinar entering your cash register must either stay in the cash stock or leave through an outflow (expense/withdrawal).",
          "analogy": "Double-entry accounting: water leaving Pipe A must arrive in Tank B.",
          "analogyLimit": "Some stocks (like trust or reputation) don't have exact physical conservation, though inflows and outflows still govern change.",
          "concept": "Conservation law: dS/dt = Inflow − Outflow. In discrete steps: S(t + Δt) = S(t) + (Inflow − Outflow)·Δt. Always verify unit consistency: [Flow] = [Stock] / [Time].",
          "vocabulary": [
            {
              "term": "Conservation",
              "meaning": "A stock changes strictly through its connected inflows and outflows."
            }
          ],
          "sections": [
            {
              "heading": "Stock = 0 check",
              "explanation": "Never let physical inventory or population drop below zero—add a constraint so Outflow ≤ Stock/Δt."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A shop starts with 50 items. Inflow = 20/day, Outflow = 25/day. Stock after 6 days?",
              "reasoning": [
                "Net flow = 20 − 25 = −5/day.",
                "50 + (−5 × 6) = 20 items."
              ],
              "answer": "20 items",
              "interpretation": "Runs completely out in 50 / 5 = 10 days."
            }
          ],
          "guidedPractice": {
            "prompt": "If a stock is expressed in 'DZD', what unit must its inflow have?",
            "hints": [
              "Stock divided by time."
            ],
            "solution": [
              "DZD per period (e.g. DZD/month)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "A reservoir holds 500 units, gains 40/hour and loses 65/hour. How many units remain after 4 hours?",
              "answer": 400,
              "tolerance": 0,
              "explanation": "500 + (40 − 65) × 4 = 500 − 100 = 400."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Mix stock units and flow units directly.",
              "correction": "Always multiply flow by Δt before adding to a stock."
            }
          ],
          "summary": [
            "dS/dt = Inflow − Outflow; check units and non-negativity."
          ],
          "masteryChecklist": [
            "I can write and step a conservation stock-flow equation."
          ],
          "labConnections": [
            "Systems Lab"
          ],
          "derivation": [
            "Net change equals what enters minus what leaves."
          ],
          "worked": {
            "question": "A shop starts with 50 items. Inflow = 20/day, Outflow = 25/day. Stock after 6 days?",
            "steps": [
              "Net flow = 20 − 25 = −5/day.",
              "50 + (−5 × 6) = 20 items."
            ],
            "answer": "20 items"
          },
          "exercise": {
            "type": "number",
            "prompt": "A reservoir holds 500 units, gains 40/hour and loses 65/hour. How many units remain after 4 hours?",
            "answer": 400,
            "explanation": "500 + (40 − 65) × 4 = 500 − 100 = 400.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Mix stock units and flow units directly. Correction: Always multiply flow by Δt before adding to a stock.",
          "equations": [
            {
              "expression": "dS/dt = I(t) − O(t)",
              "questionAnswered": "How fast is stock S growing or shrinking at time t?",
              "symbolDefinitions": [
                {
                  "symbol": "S",
                  "meaning": "Stock level",
                  "unit": "units (e.g. DZD, liters)"
                },
                {
                  "symbol": "I(t), O(t)",
                  "meaning": "Inflow and outflow rates",
                  "unit": "units / time"
                }
              ],
              "derivation": [
                "Net change equals what enters minus what leaves."
              ],
              "workedSubstitution": [
                "I = 120/day, O = 95/day -> dS/dt = +25 units/day."
              ],
              "interpretation": "Stock rises by 25 units each day.",
              "assumptions": [
                "All inflows and outflows are accounted for."
              ],
              "limitations": [
                "Missing a hidden outflow (e.g., shrinkage/spoilage) makes forecasts overly optimistic."
              ]
            }
          ],
          "equation": "dS/dt = I(t) − O(t)"
        },
        {
          "id": "deep-systems-02",
          "title": "Feedback loops and loop polarity",
          "objective": "Determine whether any closed causal loop is reinforcing (+) or balancing (−) by counting negative links.",
          "whyItMatters": "Knowing a loop's polarity immediately tells you whether it drives exponential takeoff or stabilizes toward a goal.",
          "prerequisiteConcepts": [
            "starter-time-04: Feedback loops"
          ],
          "intuition": "Trace around the circle multiplying signs (+1 or −1). An *even* number of minus signs (0, 2, 4...) gives + (reinforcing!). An *odd* number of minus signs (1, 3...) gives − (balancing!).",
          "analogy": "Multiplying two negative numbers gives a positive: a change pushing itself even further.",
          "analogyLimit": "Real systems contain *multiple* interlocking loops—whichever loop dominates right now sets the behavior.",
          "concept": "Loop polarity = product of link polarities around the cycle. Even count of (−) links => Reinforcing (R). Odd count of (−) links => Balancing (B).",
          "vocabulary": [
            {
              "term": "Reinforcing loop (R)",
              "meaning": "Even number of (−) links; amplifies growth or decline."
            },
            {
              "term": "Balancing loop (B)",
              "meaning": "Odd number of (−) links; resists change and seeks equilibrium."
            }
          ],
          "sections": [
            {
              "heading": "Vicious and virtuous cycles are both R",
              "explanation": "A reinforcing loop can spiral UP (compound savings) or spiral DOWN (losing customers -> worse funding -> worse service -> losing more customers)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Loop: More Users (+) -> More Reviews (+) -> Higher Trust (+) -> More Users. Polarity?",
              "reasoning": [
                "Zero negative links (even) -> +."
              ],
              "answer": "Reinforcing (R)",
              "interpretation": "Creates self-amplifying growth."
            }
          ],
          "guidedPractice": {
            "prompt": "Classify a loop with 2 negative links and 1 positive link.",
            "hints": [
              "Multiply (−1)(−1)(+1)."
            ],
            "solution": [
              "+1 -> Reinforcing (R)!"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "A closed causal loop has 3 negative (−) links and 2 positive (+) links. What is its polarity?",
              "options": [
                "Reinforcing (R)",
                "Balancing (B)",
                "Zero",
                "Cannot be determined"
              ],
              "answer": 1,
              "explanation": "Odd number of negative links (3) -> product is negative -> Balancing (B)."
            }
          ],
          "misconceptions": [
            {
              "misconception": "'Reinforcing' always means good growth.",
              "correction": "It also drives destructive collapse spirals."
            }
          ],
          "summary": [
            "Even (−) count = Reinforcing; Odd (−) count = Balancing."
          ],
          "masteryChecklist": [
            "I can find the polarity of any causal loop."
          ],
          "labConnections": [
            "Systems Lab"
          ],
          "derivation": [
            "Zero negative links (even) -> +."
          ],
          "worked": {
            "question": "Loop: More Users (+) -> More Reviews (+) -> Higher Trust (+) -> More Users. Polarity?",
            "steps": [
              "Zero negative links (even) -> +."
            ],
            "answer": "Reinforcing (R)"
          },
          "exercise": {
            "type": "choice",
            "prompt": "A closed causal loop has 3 negative (−) links and 2 positive (+) links. What is its polarity?",
            "answer": 1,
            "explanation": "Odd number of negative links (3) -> product is negative -> Balancing (B).",
            "options": [
              "Reinforcing (R)",
              "Balancing (B)",
              "Zero",
              "Cannot be determined"
            ]
          },
          "pitfall": "Common mistake: 'Reinforcing' always means good growth. Correction: It also drives destructive collapse spirals."
        },
        {
          "id": "deep-systems-03",
          "title": "Equilibrium and local stability",
          "objective": "Solve for a stock equilibrium S* where Inflow = Outflow and check whether small nudges return to S*.",
          "whyItMatters": "Equilibrium explains why customer counts, prices, or temperatures level off instead of growing forever.",
          "prerequisiteConcepts": [
            "deep-systems-01: Stock-flow"
          ],
          "intuition": "If customers arrive at 20/month and leave at rate 0.1 × Customers/month, growth stops when 20 = 0.1 × S* -> S* = 200 customers!",
          "analogy": "Water rising in a leaking bucket until the leak pressure exactly matches the faucet.",
          "analogyLimit": "A system can sit far from equilibrium for a long time if flows are slow.",
          "concept": "Equilibrium S* satisfies dS/dt = 0, i.e., Inflow(S*) = Outflow(S*). It is locally stable if nudging S slightly above S* yields dS/dt < 0 and nudging slightly below yields dS/dt > 0.",
          "vocabulary": [
            {
              "term": "Steady state (Equilibrium S*)",
              "meaning": "Stock level where total inflow exactly equals total outflow."
            }
          ],
          "sections": [
            {
              "heading": "Check both sides of S*",
              "explanation": "Always test S* + 1 and S* − 1 to confirm flows pull the stock back toward S*."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Inflow = 30/month, Outflow = 0.2 × S/month. Find equilibrium S*.",
              "reasoning": [
                "Set 30 = 0.2 × S* -> S* = 30 / 0.2 = 150."
              ],
              "answer": "S* = 150",
              "interpretation": "If S = 200, outflow = 40 > 30 so S falls back to 150 (stable!)."
            }
          ],
          "guidedPractice": {
            "prompt": "Find S* if Inflow = 50 and Outflow = 0.25·S.",
            "hints": [
              "50 / 0.25."
            ],
            "solution": [
              "S* = 200."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "A service adds 24 subscribers/month and loses 12% of current subscribers (0.12·S) each month. What is the steady-state subscriber count S*?",
              "answer": 200,
              "tolerance": 0.01,
              "explanation": "24 = 0.12·S* -> S* = 24 / 0.12 = 200."
            }
          ],
          "misconceptions": [
            {
              "misconception": "At equilibrium, all flows stop.",
              "correction": "At equilibrium, inflow and outflow can both be huge—they just cancel out equally!"
            }
          ],
          "summary": [
            "At steady state S*, Inflow = Outflow (not zero)."
          ],
          "masteryChecklist": [
            "I can solve Inflow = Outflow for S* and verify stability."
          ],
          "labConnections": [
            "Systems Lab"
          ],
          "derivation": [
            "Set 30 = 0.2 × S* -> S* = 30 / 0.2 = 150."
          ],
          "worked": {
            "question": "Inflow = 30/month, Outflow = 0.2 × S/month. Find equilibrium S*.",
            "steps": [
              "Set 30 = 0.2 × S* -> S* = 30 / 0.2 = 150."
            ],
            "answer": "S* = 150"
          },
          "exercise": {
            "type": "number",
            "prompt": "A service adds 24 subscribers/month and loses 12% of current subscribers (0.12·S) each month. What is the steady-state subscriber count S*?",
            "answer": 200,
            "explanation": "24 = 0.12·S* -> S* = 24 / 0.12 = 200.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: At equilibrium, all flows stop. Correction: At equilibrium, inflow and outflow can both be huge—they just cancel out equally!"
        },
        {
          "id": "deep-systems-04",
          "title": "Delays, nonlinearities and numerical updates",
          "objective": "Explain why time delays inside balancing loops trigger overshoot and oscillation.",
          "whyItMatters": "Ordering inventory when shelves look empty—while trucks take 3 weeks to arrive—causes boom-and-bust cycles (the bullwhip effect).",
          "prerequisiteConcepts": [
            "deep-systems-02: Balancing loops",
            "deep-evolution-05: Euler step"
          ],
          "intuition": "Think of adjusting a slow hotel shower: you feel cold, crank hot way up, scalding water finally arrives 10 seconds later, you crank cold way up—oscillating back and forth!",
          "analogy": "Steering a large cargo ship that responds seconds after you turn the wheel.",
          "analogyLimit": "Not every delay causes oscillation—gentle gradual corrections damp it out.",
          "concept": "When a balancing (−) feedback loop contains significant lag τ, the controller overcorrects past the target before seeing results, producing overshoot and oscillation.",
          "vocabulary": [
            {
              "term": "Overshoot",
              "meaning": "Passing beyond the target equilibrium because delayed feedback hasn't registered yet."
            }
          ],
          "sections": [
            {
              "heading": "Count 'in-transit' stock!",
              "explanation": "When ordering inventory with a delay, always track orders already on the truck—not just what is sitting on the shelf!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Why does real estate construction often swing from shortage to oversupply?",
              "reasoning": [
                "Buildings take 2–3 years to finish. High prices spark many projects at once; they all finish together and flood the market!"
              ],
              "answer": "Construction delay inside a balancing supply-demand loop.",
              "interpretation": "Patience and tracking pipeline supply prevents overbuilding."
            }
          ],
          "guidedPractice": {
            "prompt": "How do you reduce overshoot in a delayed shower?",
            "hints": [
              "Think about step size and waiting."
            ],
            "solution": [
              "Make smaller adjustments and wait for the delay before turning again."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What combination most commonly creates overshoot and oscillation in a system?",
              "options": [
                "Instantaneous feedback with zero delay",
                "A balancing loop combined with significant time delay",
                "A constant stock with zero flows",
                "A linear straight line"
              ],
              "answer": 1,
              "explanation": "Delayed balancing feedback keeps correcting after the target has already been passed."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Push harder when the system responds slowly.",
              "correction": "Aggressive pushing inside a delayed loop amplifies oscillation wildly."
            }
          ],
          "summary": [
            "Balancing loop + delay = overshoot and cycles."
          ],
          "masteryChecklist": [
            "I can diagnose delayed-loop overshoot in supply chains or staffing."
          ],
          "labConnections": [
            "Systems Lab"
          ],
          "derivation": [
            "Buildings take 2–3 years to finish. High prices spark many projects at once; they all finish together and flood the market!"
          ],
          "worked": {
            "question": "Why does real estate construction often swing from shortage to oversupply?",
            "steps": [
              "Buildings take 2–3 years to finish. High prices spark many projects at once; they all finish together and flood the market!"
            ],
            "answer": "Construction delay inside a balancing supply-demand loop."
          },
          "exercise": {
            "type": "choice",
            "prompt": "What combination most commonly creates overshoot and oscillation in a system?",
            "answer": 1,
            "explanation": "Delayed balancing feedback keeps correcting after the target has already been passed.",
            "options": [
              "Instantaneous feedback with zero delay",
              "A balancing loop combined with significant time delay",
              "A constant stock with zero flows",
              "A linear straight line"
            ]
          },
          "pitfall": "Common mistake: Push harder when the system responds slowly. Correction: Aggressive pushing inside a delayed loop amplifies oscillation wildly."
        },
        {
          "id": "deep-systems-05",
          "title": "Agent-based models, emergence and validation",
          "objective": "Distinguish top-down system dynamics from bottom-up agent-based models (ABMs) and define emergence.",
          "whyItMatters": "When individuals differ widely (wealth, location, neighbors), tracking a single average stock hides segregation, bottlenecks, and tipping patterns.",
          "prerequisiteConcepts": [
            "deep-systems-01: Stocks and flows"
          ],
          "intuition": "System dynamics counts total water in a pool. An agent-based model tracks each individual swimmer's simple rule ('don't bump neighbors')—and watches whole whirlpools *emerge*!",
          "analogy": "Traffic jams appearing out of nowhere when dozens of individual drivers simply brake slightly too late.",
          "analogyLimit": "ABMs are rich and flexible, but require careful validation and repeated random seeds because they are hard to solve analytically.",
          "concept": "System dynamics models aggregate stocks and smooth flows. Agent-based models (ABMs) simulate heterogeneous individual agents following local rules; macro-level patterns arising without central design are called emergence.",
          "vocabulary": [
            {
              "term": "Emergence",
              "meaning": "System-level patterns arising purely from local interactions of individual agents."
            }
          ],
          "sections": [
            {
              "heading": "Pick the simpler tool that answers your question",
              "explanation": "Start with stock-flow aggregates when populations are fairly uniform. Switch to ABM when local networks, heterogeneity, or geography drive the outcome."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "To study (a) cash runway of a single business vs. (b) evacuation flow through 3 narrow stadium exits, which model fits each?",
              "reasoning": [
                "(a) one aggregate cash stock -> System dynamics.",
                "(b) crowding, paths, and individual agents -> Agent-based model."
              ],
              "answer": "(a) System dynamics, (b) ABM.",
              "interpretation": "Match modeling granularity to the actual question."
            }
          ],
          "guidedPractice": {
            "prompt": "Give one everyday example of emergence.",
            "hints": [
              "Think of flocks of birds or crowd lines."
            ],
            "solution": [
              "Phantom traffic jams forming on a highway with no accident."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "When is an Agent-Based Model (ABM) preferred over aggregate stock-flow System Dynamics?",
              "options": [
                "When there is only one single total variable to track",
                "When individual differences and local neighbor interactions drive macro patterns",
                "When you want to avoid writing any rules",
                "When randomness does not exist"
              ],
              "answer": 1,
              "explanation": "ABMs excel when heterogeneity, spatial layout, or local interactions create emergent behavior."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A more detailed ABM is always more accurate.",
              "correction": "Unvalidated agent rules can invent pretty but fictional patterns."
            }
          ],
          "summary": [
            "Aggregate smooth totals -> System Dynamics; local diverse interactions -> ABM."
          ],
          "masteryChecklist": [
            "I know when to choose stock-flow vs ABM and how emergence arises."
          ],
          "labConnections": [
            "Systems Lab"
          ],
          "derivation": [
            "(a) one aggregate cash stock -> System dynamics.",
            "(b) crowding, paths, and individual agents -> Agent-based model."
          ],
          "worked": {
            "question": "To study (a) cash runway of a single business vs. (b) evacuation flow through 3 narrow stadium exits, which model fits each?",
            "steps": [
              "(a) one aggregate cash stock -> System dynamics.",
              "(b) crowding, paths, and individual agents -> Agent-based model."
            ],
            "answer": "(a) System dynamics, (b) ABM."
          },
          "exercise": {
            "type": "choice",
            "prompt": "When is an Agent-Based Model (ABM) preferred over aggregate stock-flow System Dynamics?",
            "answer": 1,
            "explanation": "ABMs excel when heterogeneity, spatial layout, or local interactions create emergent behavior.",
            "options": [
              "When there is only one single total variable to track",
              "When individual differences and local neighbor interactions drive macro patterns",
              "When you want to avoid writing any rules",
              "When randomness does not exist"
            ]
          },
          "pitfall": "Common mistake: A more detailed ABM is always more accurate. Correction: Unvalidated agent rules can invent pretty but fictional patterns."
        }
      ],
      "conceptMap": [
        "Conservation (dS/dt = I − O) -> Loop Polarity (R vs B) -> Equilibrium & Stability -> Delays & Overshoot -> ABM & Emergence"
      ],
      "glossary": [
        {
          "term": "Emergence",
          "meaning": "Macro-level pattern produced by simple local agent rules."
        },
        {
          "term": "Overshoot",
          "meaning": "Passing beyond equilibrium due to delayed feedback."
        }
      ],
      "notationSheet": [
        {
          "symbol": "dS/dt",
          "meaning": "Rate of change of stock S over time"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "Inflow is 40/mo and Outflow is 0.2·S/mo. What is equilibrium S*?",
          "answer": 200,
          "tolerance": 0.01,
          "explanation": "40 = 0.2·S* -> S* = 200."
        }
      ],
      "caseStudy": {
        "title": "Avoiding inventory boom-bust cycles",
        "scenario": "A distributor orders aggressively whenever shelves dip, forgetting a 4-week shipping lag.",
        "analysis": "Tracking the in-transit pipeline stock breaks the delayed overshoot oscillation immediately.",
        "takeaway": "Always account for pipeline stock inside delayed balancing loops."
      },
      "bridge": "Combine dynamic intuition with `deep-strategy` to anticipate second-order effects of decisions."
    },
    {
      "id": "deep-forecast",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Forecasting, calibration and probabilistic scoring",
      "intro": "Build a disciplined forecasting practice using resolvable questions, calibration vs discrimination, Brier scoring, base rates, aggregation and post-mortem review loops.",
      "prerequisites": "Complete `deep-bayes` and `starter-evidence`.",
      "prerequisiteIds": [
        "deep-bayes",
        "starter-evidence"
      ],
      "requiredKnowledge": [
        "Brier score (p − y)²",
        "Base rates",
        "Conditional probability"
      ],
      "whyThisComesNext": "Good forecasts turn vague optimism into trackable, improvable probabilities you can plug directly into decisions.",
      "outcomes": [
        "Write sharp, unambiguously resolvable forecasting questions",
        "Separate calibration from discrimination (resolution)",
        "Score forecasts properly with Brier score and interpret skill scores",
        "Anchor forecasts in outside-view base rates and aggregate independent judgments",
        "Run forecast post-mortems distinguishing process quality from outcome luck"
      ],
      "nextCourseIds": [
        "deep-strategy"
      ],
      "units": [
        {
          "id": "deep-forecast-01",
          "title": "Resolvable forecasting questions",
          "objective": "Rewrite vague predictions into crisp questions passing the 'clairvoyance test' (clear metric, threshold, source, and deadline).",
          "whyItMatters": "If you can't tell objectively whether a prediction came true, you can never learn from it.",
          "prerequisiteConcepts": [
            "starter-thinking-02: Precise questions"
          ],
          "intuition": "Compare 'sales will do well soon' with 'Will monthly revenue exceed 500,000 DZD in March 2027 according to our POS ledger?' The second can be scored YES or NO without argument.",
          "analogy": "Writing a bet so clearly that a stranger can pay out the winner with zero debate.",
          "analogyLimit": "Real-world metrics can still face data revisions—specify which snapshot settles the question.",
          "concept": "A resolvable forecasting question specifies: (1) exact outcome metric, (2) numeric threshold/event, (3) authoritative resolution source, and (4) explicit deadline date.",
          "vocabulary": [
            {
              "term": "Clairvoyance test",
              "meaning": "Could a crystal ball answer YES or NO immediately with zero follow-up clarification?"
            }
          ],
          "sections": [
            {
              "heading": "Ban weasel words",
              "explanation": "Eliminate 'soon', 'likely', 'significantly', and 'strong'—replace every one with exact dates, numbers, and probabilities."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Fix: 'Our app will get popular next year.'",
              "reasoning": [
                "Add metric (active users), threshold (≥ 10,000), source (analytics dashboard), deadline (Dec 31, 2027)."
              ],
              "answer": "'Will monthly active users reach ≥ 10,000 by Dec 31, 2027 in our analytics dashboard?'",
              "interpretation": "Now completely scorable as 1 (yes) or 0 (no)."
            }
          ],
          "guidedPractice": {
            "prompt": "Does 'The economy will improve soon' pass the clairvoyance test?",
            "hints": [
              "Missing metric, threshold, source, deadline."
            ],
            "solution": [
              "No—fails on all four criteria."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which question passes the clairvoyance test?",
              "options": [
                "Will demand grow significantly soon?",
                "Will Q4 2027 unit sales exceed 2,000 units per the ERP ledger?",
                "Will our launch be successful?",
                "Might prices rise eventually?"
              ],
              "answer": 1,
              "explanation": "It specifies exact metric, threshold, source, and deadline."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Vague forecasts protect your credibility.",
              "correction": "They prevent you from ever discovering what you actually know."
            }
          ],
          "summary": [
            "Metric + Threshold + Source + Deadline = resolvable question."
          ],
          "masteryChecklist": [
            "I can turn a vague prediction into a scorable forecasting question."
          ],
          "labConnections": [
            "Forecasting Lab"
          ],
          "derivation": [
            "Add metric (active users), threshold (≥ 10,000), source (analytics dashboard), deadline (Dec 31, 2027)."
          ],
          "worked": {
            "question": "Fix: 'Our app will get popular next year.'",
            "steps": [
              "Add metric (active users), threshold (≥ 10,000), source (analytics dashboard), deadline (Dec 31, 2027)."
            ],
            "answer": "'Will monthly active users reach ≥ 10,000 by Dec 31, 2027 in our analytics dashboard?'"
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which question passes the clairvoyance test?",
            "answer": 1,
            "explanation": "It specifies exact metric, threshold, source, and deadline.",
            "options": [
              "Will demand grow significantly soon?",
              "Will Q4 2027 unit sales exceed 2,000 units per the ERP ledger?",
              "Will our launch be successful?",
              "Might prices rise eventually?"
            ]
          },
          "pitfall": "Common mistake: Vague forecasts protect your credibility. Correction: They prevent you from ever discovering what you actually know."
        },
        {
          "id": "deep-forecast-02",
          "title": "Calibration and discrimination",
          "objective": "Distinguish calibration (honest reliability) from discrimination/resolution (separating yes-events from no-events).",
          "whyItMatters": "A weather forecaster who predicts '30% rain' every single day of a 30%-rainy year is perfectly *calibrated*—yet completely useless!",
          "prerequisiteConcepts": [
            "deep-bayes-05: Calibration"
          ],
          "intuition": "Calibration asks: 'When you say 70%, does it happen 70% of the time?' Discrimination asks: 'Do you assign *higher* probabilities to things that happen than to things that don't?'",
          "analogy": "A thermometer showing the city's annual average every morning (calibrated on average, zero discrimination!).",
          "analogyLimit": "High discrimination with terrible calibration means overconfident shouting (99% or 1% too often).",
          "concept": "Good probabilistic forecasts need BOTH calibration (predicted p ≈ observed frequency) and discrimination/resolution (assigning distinct probabilities across different outcomes).",
          "vocabulary": [
            {
              "term": "Discrimination (Resolution)",
              "meaning": "Ability to assign higher probabilities to events that occur than to events that do not."
            }
          ],
          "sections": [
            {
              "heading": "Calibration comes first",
              "explanation": "First calibrate honestly, then sharpen discrimination by adding better information and models."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If rain happens on 20% of days and a bot says '20%' every single day, rate its calibration and discrimination.",
              "reasoning": [
                "Matches base rate exactly -> Perfect calibration. Never changes forecast -> Zero discrimination!"
              ],
              "answer": "Perfect calibration, zero discrimination.",
              "interpretation": "Useful as a baseline, useless for deciding when to carry an umbrella."
            }
          ],
          "guidedPractice": {
            "prompt": "Why is a person who always guesses 99% or 1% bad at calibration even if they're often right?",
            "hints": [
              "One surprise at 99% crushes their calibration."
            ],
            "solution": [
              "Extreme probabilities leave zero room for surprise and incur huge Brier penalties."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "A forecaster who predicts 50% on every question when 50% happen has:",
              "options": [
                "Poor calibration and high discrimination",
                "Perfect calibration and zero discrimination",
                "Both poor",
                "Both perfect"
              ],
              "answer": 1,
              "explanation": "They match the overall rate (calibrated) but never separate yes-cases from no-cases (zero discrimination)."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Calibration alone makes a forecaster useful.",
              "correction": "You need both calibration AND discrimination."
            }
          ],
          "summary": [
            "Calibration = reliability; Discrimination = sharpness separating yes from no."
          ],
          "masteryChecklist": [
            "I can explain why a constant base-rate guess has perfect calibration but zero discrimination."
          ],
          "labConnections": [
            "Forecasting Lab"
          ],
          "derivation": [
            "Matches base rate exactly -> Perfect calibration. Never changes forecast -> Zero discrimination!"
          ],
          "worked": {
            "question": "If rain happens on 20% of days and a bot says '20%' every single day, rate its calibration and discrimination.",
            "steps": [
              "Matches base rate exactly -> Perfect calibration. Never changes forecast -> Zero discrimination!"
            ],
            "answer": "Perfect calibration, zero discrimination."
          },
          "exercise": {
            "type": "choice",
            "prompt": "A forecaster who predicts 50% on every question when 50% happen has:",
            "answer": 1,
            "explanation": "They match the overall rate (calibrated) but never separate yes-cases from no-cases (zero discrimination).",
            "options": [
              "Poor calibration and high discrimination",
              "Perfect calibration and zero discrimination",
              "Both poor",
              "Both perfect"
            ]
          },
          "pitfall": "Common mistake: Calibration alone makes a forecaster useful. Correction: You need both calibration AND discrimination."
        },
        {
          "id": "deep-forecast-03",
          "title": "Proper scoring rules and the Brier score",
          "objective": "Compute mean Brier score across multiple forecasts and explain why Brier score beats simple 'percent right' accuracy.",
          "whyItMatters": "A proper scoring rule makes telling your *true* probability the unique way to maximize your expected score.",
          "prerequisiteConcepts": [
            "deep-bayes-05: Brier score"
          ],
          "intuition": "If you average (p − y)² across 3 forecasts, someone predicting honest probabilities beats someone exaggerating to 100% or hiding behind safe 50% guesses.",
          "analogy": "Rewarding a doctor for exact risk assessment rather than only yes/no guesses.",
          "analogyLimit": "Brier score penalizes 0.99 vs 0.90 gently compared to Log score, which punishes 0.999 misses brutally.",
          "concept": "Mean Brier Score = (1/N) Σ (pᵢ − yᵢ)². Lower is better. Compare against base-rate benchmark Brier score (Brier Skill Score = 1 − BS / BS_ref).",
          "vocabulary": [
            {
              "term": "Proper scoring rule",
              "meaning": "A grading formula maximized in expectation strictly when you report your honest belief."
            },
            {
              "term": "Brier Skill Score",
              "meaning": "Improvement over always guessing the base rate (0 = no skill, 1 = perfect)."
            }
          ],
          "sections": [
            {
              "heading": "Why proper beats accuracy",
              "explanation": "Saying 51% vs 99% looks identical under yes/no accuracy—but Brier score rewards knowing when you are truly confident vs barely guessing!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Two forecasts: p₁=0.8 (y₁=1), p₂=0.6 (y₂=0). Compute Mean Brier Score.",
              "reasoning": [
                "BS₁ = (0.8−1)² = 0.04.",
                "BS₂ = (0.6−0)² = 0.36.",
                "Mean = (0.04 + 0.36)/2 = 0.20."
              ],
              "answer": "0.20",
              "interpretation": "Slightly better than guessing 0.50 (0.25)."
            }
          ],
          "guidedPractice": {
            "prompt": "Compute mean BS for p₁=0.5 (y=1) and p₂=0.9 (y=1).",
            "hints": [
              "0.25 and 0.01."
            ],
            "solution": [
              "(0.25 + 0.01)/2 = 0.13."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Compute the mean Brier score of two forecasts: (p=0.9, y=1) and (p=0.3, y=0).",
              "answer": 0.05,
              "tolerance": 0.005,
              "explanation": "((0.9−1)² + (0.3−0)²) / 2 = (0.01 + 0.09) / 2 = 0.05."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Higher Brier score means higher skill.",
              "correction": "0 is perfect; lower is strictly better."
            }
          ],
          "summary": [
            "Mean BS = average (pᵢ − yᵢ)².",
            "Proper scoring rewards honest probabilities."
          ],
          "masteryChecklist": [
            "I can compute mean Brier score across a set of forecasts."
          ],
          "labConnections": [
            "Forecasting Lab"
          ],
          "derivation": [
            "Average squared forecast errors across all N resolved questions."
          ],
          "worked": {
            "question": "Two forecasts: p₁=0.8 (y₁=1), p₂=0.6 (y₂=0). Compute Mean Brier Score.",
            "steps": [
              "BS₁ = (0.8−1)² = 0.04.",
              "BS₂ = (0.6−0)² = 0.36.",
              "Mean = (0.04 + 0.36)/2 = 0.20."
            ],
            "answer": "0.20"
          },
          "exercise": {
            "type": "number",
            "prompt": "Compute the mean Brier score of two forecasts: (p=0.9, y=1) and (p=0.3, y=0).",
            "answer": 0.05,
            "explanation": "((0.9−1)² + (0.3−0)²) / 2 = (0.01 + 0.09) / 2 = 0.05.",
            "tolerance": 0.005
          },
          "pitfall": "Common mistake: Higher Brier score means higher skill. Correction: 0 is perfect; lower is strictly better.",
          "equations": [
            {
              "expression": "BS = (1/N) Σᵢ₌₁ᴺ (pᵢ − yᵢ)²",
              "questionAnswered": "How accurate was this batch of N forecasts overall?",
              "symbolDefinitions": [
                {
                  "symbol": "pᵢ",
                  "meaning": "Forecasted probability for question i",
                  "unit": "0 to 1"
                },
                {
                  "symbol": "yᵢ",
                  "meaning": "Actual outcome (0 or 1)",
                  "unit": "binary"
                }
              ],
              "derivation": [
                "Average squared forecast errors across all N resolved questions."
              ],
              "workedSubstitution": [
                "(0.8, 1)->0.04 and (0.2, 0)->0.04 -> Mean BS = 0.04."
              ],
              "interpretation": "Much better than the 0.25 coin-flip baseline.",
              "assumptions": [
                "All N questions are resolved cleanly."
              ],
              "limitations": [
                "Very sensitive to rare extreme misses."
              ]
            }
          ],
          "equation": "BS = (1/N) Σᵢ₌₁ᴺ (pᵢ − yᵢ)²"
        },
        {
          "id": "deep-forecast-04",
          "title": "Base rates, aggregation and updating",
          "objective": "Start forecasts from the outside view (base rate), update incrementally, and average independent forecasts.",
          "whyItMatters": "Combining diverse independent estimates regularly beats even the single best individual forecaster.",
          "prerequisiteConcepts": [
            "starter-probability-05: Base rates"
          ],
          "intuition": "Ask first: 'How often does a similar project finish on time?' (outside view). Only *then* adjust for this project's special strengths (inside view).",
          "analogy": "Checking historical rainfall for April before looking at today's clouds.",
          "analogyLimit": "Averaging works poorly when everyone simply copied the same pundit's guess (no independence).",
          "concept": "Wisdom of crowds reduces error when forecasts are diverse and independent. Incremental updating adjusts probability in small steps as genuine news arrives.",
          "vocabulary": [
            {
              "term": "Outside view",
              "meaning": "Starting from historical base rate of a reference class of similar cases."
            }
          ],
          "sections": [
            {
              "heading": "Extremizing independent aggregates",
              "explanation": "When independent well-informed people all lean the same way (e.g. 65% each), their combined pool often justifies a slightly stronger probability than the simple mean."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",              "question": "Three independent analysts estimate launch success at 0.30, 0.50, and 0.40. Compute simple aggregate.",
              "reasoning": [
                "(0.30 + 0.50 + 0.40) / 3 = 1.20 / 3 = 0.40."
              ],
              "answer": "0.40 (40%)",
              "interpretation": "Damps individual extreme optimism or pessimism."
            }
          ],
          "guidedPractice": {
            "prompt": "Why should analysts write down their estimates *before* group discussion?",
            "hints": [
              "Think about anchoring."
            ],
            "solution": [
              "To prevent the loudest voice from anchoring everyone and destroying independence!"
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Average three independent probability forecasts: 0.20, 0.50, and 0.80.",
              "answer": 0.5,
              "tolerance": 0.01,
              "explanation": "(0.20 + 0.50 + 0.80) / 3 = 1.50 / 3 = 0.50."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Start with the unique story of your project and skip base rates.",
              "correction": "Always anchor on the outside view first."
            }
          ],
          "summary": [
            "Outside view first -> independent estimates -> aggregate -> incremental updates."
          ],
          "masteryChecklist": [
            "I know how to collect independent forecasts without anchoring."
          ],
          "labConnections": [
            "Forecasting Lab"
          ],
          "derivation": [
            "(0.30 + 0.50 + 0.40) / 3 = 1.20 / 3 = 0.40."
          ],
          "worked": {
            "question": "Three independent analysts estimate launch success at 0.30, 0.50, and 0.40. Compute simple aggregate.",
            "steps": [
              "(0.30 + 0.50 + 0.40) / 3 = 1.20 / 3 = 0.40."
            ],
            "answer": "0.40 (40%)"
          },
          "exercise": {
            "type": "number",
            "prompt": "Average three independent probability forecasts: 0.20, 0.50, and 0.80.",
            "answer": 0.5,
            "explanation": "(0.20 + 0.50 + 0.80) / 3 = 1.50 / 3 = 0.50.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Start with the unique story of your project and skip base rates. Correction: Always anchor on the outside view first."
        },
        {
          "id": "deep-forecast-05",
          "title": "Forecast review and learning loops",
          "objective": "Separate good forecasting process from lucky or unlucky single outcomes (resulting).",
          "whyItMatters": "If you say '80% chance of success' and it fails, you weren't necessarily wrong—1 in 5 fails! Judge process over dozens of predictions.",
          "prerequisiteConcepts": [
            "deep-forecast-03: Brier score"
          ],
          "intuition": "Calling a winning bet at bad odds 'smart' is called *resulting*. Real skill shows up in calibration plots and Brier scores over time.",
          "analogy": "Judging a driver by safe habits over a year, not whether one reckless turn avoided a crash.",
          "analogyLimit": "Keep a short forecast log with timestamps and brief reasons so hindsight bias can't rewrite your memory.",
          "concept": "Post-mortem review logs stated probability, reasoning, and key evidence *before* resolution, then checks systematic biases (overconfidence, neglect of delays, base-rate errors) across batches of resolved forecasts.",
          "vocabulary": [
            {
              "term": "Resulting",
              "meaning": "Judging decision or forecast quality purely by a single outcome rather than the process."
            }
          ],
          "sections": [
            {
              "heading": "Beat hindsight bias",
              "explanation": "Writing down your reasons *before* the outcome makes it impossible to falsely tell yourself 'I knew it all along!'"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A forecaster predicts 80% success on 10 projects; 8 succeed and 2 fail. Did the 2 failures prove bad forecasting?",
              "reasoning": [
                "8 out of 10 = 80%—literally perfect calibration!"
              ],
              "answer": "No—2 failures are exactly what 80% predicts.",
              "interpretation": "Never panic over single expected misses."
            }
          ],
          "guidedPractice": {
            "prompt": "Why timestamp forecast reasons before resolution?",
            "hints": [
              "Think about memory distortion after knowing the answer."
            ],
            "solution": [
              "To defeat hindsight bias during review."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What is 'resulting' in forecasting and decision-making?",
              "options": [
                "Computing the Brier score over 100 events",
                "Judging the quality of a forecast purely by a single lucky/unlucky outcome",
                "Checking base rates",
                "Writing resolvable questions"
              ],
              "answer": 1,
              "explanation": "Resulting confuses random outcome luck with process quality."
            }
          ],
          "misconceptions": [
            {
              "misconception": "An 80% prediction that fails means the forecaster lied or erred.",
              "correction": "80% explicitly predicts a 20% failure rate."
            }
          ],
          "summary": [
            "Log reasons before resolution; grade batches, never single flips."
          ],
          "masteryChecklist": [
            "I know how to separate process quality from single-event luck."
          ],
          "labConnections": [
            "Forecasting Lab"
          ],
          "derivation": [
            "8 out of 10 = 80%—literally perfect calibration!"
          ],
          "worked": {
            "question": "A forecaster predicts 80% success on 10 projects; 8 succeed and 2 fail. Did the 2 failures prove bad forecasting?",
            "steps": [
              "8 out of 10 = 80%—literally perfect calibration!"
            ],
            "answer": "No—2 failures are exactly what 80% predicts."
          },
          "exercise": {
            "type": "choice",
            "prompt": "What is 'resulting' in forecasting and decision-making?",
            "answer": 1,
            "explanation": "Resulting confuses random outcome luck with process quality.",
            "options": [
              "Computing the Brier score over 100 events",
              "Judging the quality of a forecast purely by a single lucky/unlucky outcome",
              "Checking base rates",
              "Writing resolvable questions"
            ]
          },
          "pitfall": "Common mistake: An 80% prediction that fails means the forecaster lied or erred. Correction: 80% explicitly predicts a 20% failure rate."
        }
      ],
      "conceptMap": [
        "Resolvable Questions -> Calibration & Discrimination -> Proper Brier Scoring -> Outside View & Aggregation -> Review Loops"
      ],
      "glossary": [
        {
          "term": "Clairvoyance test",
          "meaning": "Check that a forecast resolves cleanly as yes/no with no ambiguity."
        },
        {
          "term": "Resulting",
          "meaning": "Judging quality purely from one realized outcome."
        }
      ],
      "notationSheet": [
        {
          "symbol": "BS",
          "meaning": "Mean Brier score (0 = perfect, lower is better)"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "Forecasts: (0.7, y=1) and (0.1, y=0). What is the mean Brier score?",
          "answer": 0.05,
          "tolerance": 0.005,
          "explanation": "(0.09 + 0.01) / 2 = 0.05."
        }
      ],
      "caseStudy": {
        "title": "Forecasting quarterly client renewals",
        "scenario": "A SaaS team tracks 50 client renewals using historical retention base rates + independent account-manager probabilities.",
        "analysis": "Averaging independent views cuts Brier score from 0.24 down to 0.14 within two quarters.",
        "takeaway": "Calibration is a trainable skill when you keep score."
      },
      "bridge": "Feed calibrated probabilities directly into `deep-decision`, `deep-risk`, and `deep-strategy`."
    },
    {
      "id": "deep-coalitions",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Cooperative game theory and coalition values",
      "intro": "Learn how teams split joint value fairly and stably using characteristic functions, marginal contributions, the Shapley value, and the core—and contrast cooperative sharing with VCG.",
      "prerequisites": "Complete `deep-games` and `starter-math`.",
      "prerequisiteIds": [
        "deep-games",
        "starter-math"
      ],
      "requiredKnowledge": [
        "Payoffs and efficiency",
        "Averages and permutations"
      ],
      "whyThisComesNext": "When partners, startups, or departments create value *together*, splitting credit fairly determines whether the coalition stays intact.",
      "outcomes": [
        "Specify a transferable-utility coalition game (N, v)",
        "Compute a player's marginal contribution v(S ∪ {i}) − v(S)",
        "Derive and calculate the Shapley value across all orderings for small games",
        "Test whether an allocation sits inside the Core (coalition stability)",
        "Contrast Shapley value (fair sharing) with VCG (truthful incentives)"
      ],
      "nextCourseIds": [
        "deep-strategy"
      ],
      "units": [
        {
          "id": "deep-coalitions-01",
          "title": "Coalition games and transferable utility",
          "objective": "Define a characteristic function v(S) assigning total joint value to every possible subset (coalition) S ⊆ N.",
          "whyItMatters": "Before splitting a pie, you need to know how big a pie each subgroup could bake on its own.",
          "prerequisiteConcepts": [
            "deep-games-01: Players"
          ],
          "intuition": "Think of 3 freelancers {A, B, C}. Alone each earns v({A}), v({B}), v({C}). Pairing up earns v({A,B}), etc. Together they earn the grand coalition value v({A,B,C}).",
          "analogy": "Listing how much value every possible band lineup can earn.",
          "analogyLimit": "Transferable utility assumes value (like DZD) can be freely divided among members with no friction.",
          "concept": "A TU coalition game is a pair (N, v) where N is the player set and v(S) maps every coalition S ⊆ N to its worth, with v(∅) = 0. Superadditivity means v(S ∪ T) ≥ v(S) + v(T) for disjoint S, T.",
          "vocabulary": [
            {
              "term": "Characteristic function v(S)",
              "meaning": "Total value coalition S can guarantee working together."
            },
            {
              "term": "Grand coalition",
              "meaning": "All players working together (S = N)."
            }
          ],
          "sections": [
            {
              "heading": "Count coalitions",
              "explanation": "With n players, there are 2ⁿ subsets (including empty set). For 3 players, 2³ = 8 subsets."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A=10, B=15, AB=40. Is this 2-player game superadditive?",
              "reasoning": [
                "Check v(AB) ≥ v(A) + v(B): 40 ≥ 10 + 15 = 25 ✓."
              ],
              "answer": "Yes—synergy adds +15 extra value!",
              "interpretation": "Working together pays strictly more than working alone."
            }
          ],
          "guidedPractice": {
            "prompt": "How many non-empty coalitions exist in a 3-player game?",
            "hints": [
              "2³ − 1."
            ],
            "solution": [
              "7 non-empty coalitions."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "In a 2-player game, v({A}) = 10, v({B}) = 20, and v({A,B}) = 50. How much extra synergy value is created by teaming up?",
              "answer": 20,
              "tolerance": 0,
              "explanation": "50 − (10 + 20) = 20."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Ignore solo values v({i}) when splitting v(N).",
              "correction": "Solo values anchor what each player could earn outside the team."
            }
          ],
          "summary": [
            "Characteristic function v(S) measures every subset's standalone value."
          ],
          "masteryChecklist": [
            "I can check superadditivity for a 2- or 3-player coalition game."
          ],
          "labConnections": [
            "Coalition Lab"
          ],
          "derivation": [
            "Check v(AB) ≥ v(A) + v(B): 40 ≥ 10 + 15 = 25 ✓."
          ],
          "worked": {
            "question": "A=10, B=15, AB=40. Is this 2-player game superadditive?",
            "steps": [
              "Check v(AB) ≥ v(A) + v(B): 40 ≥ 10 + 15 = 25 ✓."
            ],
            "answer": "Yes—synergy adds +15 extra value!"
          },
          "exercise": {
            "type": "number",
            "prompt": "In a 2-player game, v({A}) = 10, v({B}) = 20, and v({A,B}) = 50. How much extra synergy value is created by teaming up?",
            "answer": 20,
            "explanation": "50 − (10 + 20) = 20.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Ignore solo values v({i}) when splitting v(N). Correction: Solo values anchor what each player could earn outside the team."
        },
        {
          "id": "deep-coalitions-02",
          "title": "The marginal-contribution idea",
          "objective": "Compute player i's marginal contribution v(S ∪ {i}) − v(S) when joining coalition S.",
          "whyItMatters": "Your marginal contribution measures how much *extra* value shows up strictly because you walked into the room.",
          "prerequisiteConcepts": [
            "deep-coalitions-01: Characteristic function"
          ],
          "intuition": "If A and B alone earn 20, and adding C lifts the group to 55, C's marginal contribution to {A, B} is 55 − 20 = 35!",
          "analogy": "How many extra points a player adds to a team's total score when subbing in.",
          "analogyLimit": "Your marginal contribution depends on *who is already in the room*—arriving first vs arriving last can look very different!",
          "concept": "Marginal contribution of i to coalition S (where i ∉ S) is Δᵢ(S) = v(S ∪ {i}) − v(S).",
          "vocabulary": [
            {
              "term": "Marginal contribution",
              "meaning": "Extra value created by adding player i to an existing coalition S."
            }
          ],
          "sections": [
            {
              "heading": "Order matters!",
              "explanation": "Because Δᵢ depends on S, the Shapley value averages your marginal contribution across *every possible arrival order*."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If v({A}) = 10 and v({A, B}) = 38, find B's marginal contribution to {A}.",
              "reasoning": [
                "38 − 10 = 28."
              ],
              "answer": "28",
              "interpretation": "Joining A raises total value by 28."
            }
          ],
          "guidedPractice": {
            "prompt": "Find A's marginal contribution to ∅ if v(∅) = 0 and v({A}) = 10.",
            "hints": [
              "10 − 0."
            ],
            "solution": [
              "10."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "If v({B, C}) = 30 and v({A, B, C}) = 75, what is A's marginal contribution to {B, C}?",
              "answer": 45,
              "tolerance": 0,
              "explanation": "75 − 30 = 45."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A player's marginal contribution is always the same regardless of who joins first.",
              "correction": "Synergies make marginal contributions depend strongly on the existing team S."
            }
          ],
          "summary": [
            "Δᵢ(S) = v(S ∪ {i}) − v(S)."
          ],
          "masteryChecklist": [
            "I can compute marginal contributions for any arrival order."
          ],
          "labConnections": [
            "Coalition Lab"
          ],
          "derivation": [
            "38 − 10 = 28."
          ],
          "worked": {
            "question": "If v({A}) = 10 and v({A, B}) = 38, find B's marginal contribution to {A}.",
            "steps": [
              "38 − 10 = 28."
            ],
            "answer": "28"
          },
          "exercise": {
            "type": "number",
            "prompt": "If v({B, C}) = 30 and v({A, B, C}) = 75, what is A's marginal contribution to {B, C}?",
            "answer": 45,
            "explanation": "75 − 30 = 45.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: A player's marginal contribution is always the same regardless of who joins first. Correction: Synergies make marginal contributions depend strongly on the existing team S."
        },
        {
          "id": "deep-coalitions-03",
          "title": "Deriving the Shapley value",
          "objective": "Compute the exact Shapley value for a 2-player game (and understand the permutation average for 3 players).",
          "whyItMatters": "The Shapley value is the UNIQUE allocation rule satisfying Efficiency, Symmetry, Null-Player (zero credit for zero contribution) and Additivity.",
          "prerequisiteConcepts": [
            "deep-coalitions-02: Marginal contribution"
          ],
          "intuition": "Put all players in a hat and pull out every possible arrival order with equal chance. In each order, pay each arriving player their exact marginal contribution right then. Then average across all orders!",
          "analogy": "Splitting credit evenly across every possible order teammates could have walked into the project.",
          "analogyLimit": "With n players there are n! orderings, so exact calculation becomes slow for very large n (sampling approximates it).",
          "concept": "Shapley value φᵢ = (1 / n!) Σ_π [v(P_π(i) ∪ {i}) − v(P_π(i))], where P_π(i) is the set of players arriving before i in ordering π. For 2 players: φ₁ = v({1}) + ½[v({1,2}) − v({1}) − v({2})].",
          "vocabulary": [
            {
              "term": "Shapley value (φᵢ)",
              "meaning": "Average marginal contribution of player i across all n! arrival orders."
            }
          ],
          "sections": [
            {
              "heading": "Check sum = v(N)!",
              "explanation": "Efficiency guarantees φ₁ + φ₂ + ... + φₙ = v(N) exactly—always sum your answers to catch arithmetic slips!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Find Shapley values for v({A})=0, v({B})=10, v({A,B})=40.",
              "reasoning": [
                "Order (A,B): A gets 0, B gets 40−0=40.",
                "Order (B,A): B gets 10, A gets 40−10=30.",
                "Average: φ_A = (0+30)/2 = 15; φ_B = (40+10)/2 = 25."
              ],
              "answer": "φ_A = 15, φ_B = 25 (sum = 40 ✓).",
              "interpretation": "Identical to the symmetric Nash bargaining split when transferable!"
            }
          ],
          "guidedPractice": {
            "prompt": "If player C adds zero value to every coalition (null player), what is C's Shapley value?",
            "hints": [
              "Average of zeros."
            ],
            "solution": [
              "φ_C = 0!"
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "In a 2-player game, v({A})=10, v({B})=20, v({A,B})=50. What is A's Shapley value φ_A?",
              "answer": 20,
              "tolerance": 0.01,
              "explanation": "Order (A,B): A gets 10. Order (B,A): A gets 50−20=30. Average = (10+30)/2 = 20."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Shapley always splits v(N) equally regardless of solo values.",
              "correction": "Only symmetric players get equal shares."
            }
          ],
          "summary": [
            "Shapley = average marginal contribution over all n! orderings.",
            "Always verify Σ φᵢ = v(N)."
          ],
          "masteryChecklist": [
            "I can compute exact 2-player Shapley values by averaging both orderings."
          ],
          "labConnections": [
            "Coalition Lab"
          ],
          "derivation": [
            "Order (1, 2): 1 arrives first -> gets v({1}).",
            "Order (2, 1): 1 arrives second -> gets v({1,2}) − v({2}).",
            "Average the two orders!"
          ],
          "worked": {
            "question": "Find Shapley values for v({A})=0, v({B})=10, v({A,B})=40.",
            "steps": [
              "Order (A,B): A gets 0, B gets 40−0=40.",
              "Order (B,A): B gets 10, A gets 40−10=30.",
              "Average: φ_A = (0+30)/2 = 15; φ_B = (40+10)/2 = 25."
            ],
            "answer": "φ_A = 15, φ_B = 25 (sum = 40 ✓)."
          },
          "exercise": {
            "type": "number",
            "prompt": "In a 2-player game, v({A})=10, v({B})=20, v({A,B})=50. What is A's Shapley value φ_A?",
            "answer": 20,
            "explanation": "Order (A,B): A gets 10. Order (B,A): A gets 50−20=30. Average = (10+30)/2 = 20.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Shapley always splits v(N) equally regardless of solo values. Correction: Only symmetric players get equal shares.",
          "equations": [
            {
              "expression": "φ₁ = [v({1}) + (v({1,2}) − v({2}))] / 2",
              "questionAnswered": "What is Player 1's fair Shapley share in a 2-player game?",
              "symbolDefinitions": [
                {
                  "symbol": "v({1})",
                  "meaning": "1's marginal contribution arriving first",
                  "unit": "value"
                },
                {
                  "symbol": "v({1,2}) − v({2})",
                  "meaning": "1's marginal contribution arriving second",
                  "unit": "value"
                }
              ],
              "derivation": [
                "Order (1, 2): 1 arrives first -> gets v({1}).",
                "Order (2, 1): 1 arrives second -> gets v({1,2}) − v({2}).",
                "Average the two orders!"
              ],
              "workedSubstitution": [
                "v({1})=10, v({2})=20, v({1,2})=50 -> φ₁ = (10 + 30)/2 = 20; φ₂ = (20 + 40)/2 = 30. Sum = 50 ✓."
              ],
              "interpretation": "Each player keeps their solo value plus half the synergy (20/2 = 10)!",
              "assumptions": [
                "Transferable utility; all orderings weighted equally."
              ],
              "limitations": [
                "A Shapley split is not automatically inside the Core (stable against breakaways)."
              ]
            }
          ],
          "equation": "φ₁ = [v({1}) + (v({1,2}) − v({2}))] / 2"
        },
        {
          "id": "deep-coalitions-04",
          "title": "The core and coalition stability",
          "objective": "Check whether an allocation vector (x₁, ..., xₙ) lies inside the Core (no subgroup wants to break away).",
          "whyItMatters": "An allocation can feel 'fair' on average and still collapse if two members can earn more by leaving together!",
          "prerequisiteConcepts": [
            "deep-coalitions-01: Characteristic function"
          ],
          "intuition": "Think of the Core as coalition-level Nash equilibrium: not just individuals, but *every possible subgroup S* checks 'do we get at least v(S) together?' If YES for every subgroup, nobody breaks away.",
          "analogy": "Keeping a startup together so no sub-team splits off to launch a rival.",
          "analogyLimit": "Some coalition games have an *empty* Core—no split can stop every possible subgroup from defecting!",
          "concept": "Allocation x = (x₁,...,xₙ) is in the Core iff: (1) Efficiency: Σ_{i∈N} xᵢ = v(N), AND (2) Coalition rationality: Σ_{i∈S} xᵢ ≥ v(S) for every non-empty coalition S ⊆ N.",
          "vocabulary": [
            {
              "term": "The Core",
              "meaning": "Set of efficient splits where no subgroup can earn strictly more by breaking away."
            }
          ],
          "sections": [
            {
              "heading": "Check every subset!",
              "explanation": "For 3 players, check all 3 singles ({A},{B},{C}) and all 3 pairs ({AB},{AC},{BC}), plus A+B+C = v(ABC)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "v(A)=10, v(B)=20, v(AB)=50. Is split (15, 35) in the Core? Is (5, 45)?",
              "reasoning": [
                "(15, 35): sum=50 ✓; 15≥10 ✓; 35≥20 ✓ -> In the Core!",
                "(5, 45): A gets 5 < v(A)=10 -> A walks away! -> NOT in the Core."
              ],
              "answer": "(15, 35) yes; (5, 45) no.",
              "interpretation": "In 2-player superadditive games, any split between (10,40) and (30,20) lies in the Core."
            }
          ],
          "guidedPractice": {
            "prompt": "Check whether (25, 25) is in the Core for v(A)=10, v(B)=20, v(AB)=50.",
            "hints": [
              "Compare 25 vs 10, 25 vs 20, sum vs 50."
            ],
            "solution": [
              "Yes—all three conditions hold!"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which condition is required for an allocation x to belong to the Core?",
              "options": [
                "Every player gets an equal share",
                "Σ xᵢ = v(N) AND every coalition S gets Σ_{i∈S} xᵢ ≥ v(S)",
                "Only single players get ≥ v({i})",
                "x equals the VCG payment"
              ],
              "answer": 1,
              "explanation": "Both total efficiency and immunity to *every* subgroup breakaway define the Core."
            }
          ],
          "misconceptions": [
            {
              "misconception": "The Core is always non-empty and contains the Shapley value.",
              "correction": "The Core can be empty, and even when non-empty, the Shapley value may lie outside it."
            }
          ],
          "summary": [
            "Core = efficient + no subgroup earns more alone."
          ],
          "masteryChecklist": [
            "I can test whether an allocation satisfies all Core inequalities."
          ],
          "labConnections": [
            "Coalition Lab"
          ],
          "derivation": [
            "(15, 35): sum=50 ✓; 15≥10 ✓; 35≥20 ✓ -> In the Core!",
            "(5, 45): A gets 5 < v(A)=10 -> A walks away! -> NOT in the Core."
          ],
          "worked": {
            "question": "v(A)=10, v(B)=20, v(AB)=50. Is split (15, 35) in the Core? Is (5, 45)?",
            "steps": [
              "(15, 35): sum=50 ✓; 15≥10 ✓; 35≥20 ✓ -> In the Core!",
              "(5, 45): A gets 5 < v(A)=10 -> A walks away! -> NOT in the Core."
            ],
            "answer": "(15, 35) yes; (5, 45) no."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which condition is required for an allocation x to belong to the Core?",
            "answer": 1,
            "explanation": "Both total efficiency and immunity to *every* subgroup breakaway define the Core.",
            "options": [
              "Every player gets an equal share",
              "Σ xᵢ = v(N) AND every coalition S gets Σ_{i∈S} xᵢ ≥ v(S)",
              "Only single players get ≥ v({i})",
              "x equals the VCG payment"
            ]
          },
          "pitfall": "Common mistake: The Core is always non-empty and contains the Shapley value. Correction: The Core can be empty, and even when non-empty, the Shapley value may lie outside it."
        },
        {
          "id": "deep-coalitions-05",
          "title": "Shapley value versus VCG and practical allocations",
          "objective": "Contrast cooperative Shapley sharing with non-cooperative VCG pricing.",
          "whyItMatters": "Picking the wrong tool mixes up two different problems: dividing joint profit fairly vs. inducing truthful bidding under secret information.",
          "prerequisiteConcepts": [
            "deep-coalitions-03: Shapley value",
            "deep-mechanisms-05: VCG payments"
          ],
          "intuition": "Shapley assumes everyone's value table v(S) is *known* and asks 'what is a fair split of the pie?' VCG assumes values are *secret* and asks 'what price makes people tell the truth?'",
          "analogy": "Splitting dinner bill fairly among friends (Shapley) vs. auctioning scarce concert tickets honestly (VCG).",
          "analogyLimit": "Shapley guarantees exact budget balance (Σ φᵢ = v(N)); VCG typically does NOT balance the budget.",
          "concept": "Shapley value is a cooperative solution concept ensuring Efficiency, Symmetry, Null Player, and Additivity under known v(S). VCG is a non-cooperative mechanism ensuring dominant-strategy truth-telling under private information.",
          "vocabulary": [
            {
              "term": "Budget balance",
              "meaning": "Payments collected/distributed sum exactly to total value generated."
            }
          ],
          "sections": [
            {
              "heading": "Use the right tool for the job",
              "explanation": "Joint cost/revenue sharing with transparent data -> Shapley / Core. Allocation with private self-interested bids -> VCG / auctions."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Three towns share one water pipeline and know each standalone build cost transparently. Which concept fits better: Shapley or VCG?",
              "reasoning": [
                "Transparent shared cost allocation -> Cooperative game theory (Shapley / Core)."
              ],
              "answer": "Shapley value (checked against the Core for stability).",
              "interpretation": "Allocates 100% of the pipeline cost fairly across towns."
            }
          ],
          "guidedPractice": {
            "prompt": "Which property does Shapley guarantee that VCG generally does NOT?",
            "hints": [
              "Think of adding up shares."
            ],
            "solution": [
              "Exact budget balance (shares sum identically to v(N))."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which statement accurately contrasts Shapley value and VCG?",
              "options": [
                "They are two names for the same formula",
                "Shapley splits known joint value with exact budget balance; VCG induces truthful bidding under private values",
                "Shapley assumes private bids; VCG requires no money",
                "VCG always balances the budget"
              ],
              "answer": 1,
              "explanation": "Cooperative sharing (Shapley) vs incentive-compatible mechanism design (VCG) solve distinct problems."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Use Shapley value to stop bidders from lying about private values.",
              "correction": "Shapley assumes truthful known v(S); use VCG when values are private."
            }
          ],
          "summary": [
            "Shapley = fair split, known v(S), budget balanced.",
            "VCG = truthful incentives, private values."
          ],
          "masteryChecklist": [
            "I can choose cleanly between Shapley and VCG for a given scenario."
          ],
          "labConnections": [
            "Coalition Lab",
            "Mechanism Lab"
          ],
          "derivation": [
            "Transparent shared cost allocation -> Cooperative game theory (Shapley / Core)."
          ],
          "worked": {
            "question": "Three towns share one water pipeline and know each standalone build cost transparently. Which concept fits better: Shapley or VCG?",
            "steps": [
              "Transparent shared cost allocation -> Cooperative game theory (Shapley / Core)."
            ],
            "answer": "Shapley value (checked against the Core for stability)."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which statement accurately contrasts Shapley value and VCG?",
            "answer": 1,
            "explanation": "Cooperative sharing (Shapley) vs incentive-compatible mechanism design (VCG) solve distinct problems.",
            "options": [
              "They are two names for the same formula",
              "Shapley splits known joint value with exact budget balance; VCG induces truthful bidding under private values",
              "Shapley assumes private bids; VCG requires no money",
              "VCG always balances the budget"
            ]
          },
          "pitfall": "Common mistake: Use Shapley value to stop bidders from lying about private values. Correction: Shapley assumes truthful known v(S); use VCG when values are private."
        }
      ],
      "conceptMap": [
        "Coalition Value v(S) -> Marginal Contributions -> Shapley Value -> Core Stability -> Shapley vs VCG"
      ],
      "glossary": [
        {
          "term": "Shapley value",
          "meaning": "Average marginal contribution across all arrival orders."
        },
        {
          "term": "Core",
          "meaning": "Efficient allocations immune to any subgroup breakaway."
        }
      ],
      "notationSheet": [
        {
          "symbol": "v(S)",
          "meaning": "Value achievable by coalition S"
        },
        {
          "symbol": "φᵢ",
          "meaning": "Shapley value of player i"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "If v(A)=0, v(B)=20, v(AB)=60, what is B's Shapley value?",
          "answer": 40,
          "tolerance": 0.01,
          "explanation": "Order (B,A): 20. Order (A,B): 60−0=60. Average = (20+60)/2 = 40."
        }
      ],
      "caseStudy": {
        "title": "Sharing delivery-truck costs among 3 shops",
        "scenario": "Transparent route costs are known for every subset of shops.",
        "analysis": "Shapley splits savings symmetrically and balances 100% of the invoice; checking Core inequalities confirms no pair wants to hire a private van.",
        "takeaway": "Combine Shapley fairness with Core stability checks."
      },
      "bridge": "Wrap up the technical tools next with `deep-network` and `deep-portfolio`, then unify everything in `deep-strategy`."
    },
    {
      "id": "deep-network",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Network optimization and scheduling theory",
      "intro": "Optimize routes, capacities and deadlines using graphs, Dijkstra's shortest-path algorithm, maximum flow / min-cut duality, and Earliest Due Date (EDD) scheduling.",
      "prerequisites": "Complete `starter-optimization` and `deep-optimization`.",
      "prerequisiteIds": [
        "starter-optimization",
        "deep-optimization"
      ],
      "requiredKnowledge": [
        "Objectives and constraints",
        "Linear programming intuition"
      ],
      "whyThisComesNext": "Logistics, supply chains, pipelines, communication links and project schedules are all network problems with specialized ultra-fast exact algorithms.",
      "outcomes": [
        "Model routes and connections as weighted graphs (nodes and edges)",
        "Trace Dijkstra's greedy shortest-path step and state its non-negative weight requirement",
        "Apply Max-Flow = Min-Cut to find network bottlenecks",
        "Sequence single-machine jobs with Earliest Due Date (EDD) to minimize maximum lateness",
        "Match each operational problem to the right network algorithm"
      ],
      "nextCourseIds": [
        "deep-strategy"
      ],
      "units": [
        {
          "id": "deep-network-01",
          "title": "Graphs, paths and shortest distances",
          "objective": "Represent intersections/tasks as nodes and links/costs as weighted edges, and compute total path weight.",
          "whyItMatters": "Turning a map or workflow into a graph lets exact algorithms find cheapest or fastest paths automatically.",
          "prerequisiteConcepts": [
            "starter-thinking-01: Models"
          ],
          "intuition": "Dots are places (nodes). Arrows/lines are roads (edges). Numbers on lines are travel times or costs (weights).",
          "analogy": "A city bus map where numbers on lines show minutes between stops.",
          "analogyLimit": "Edge weights must represent additive quantities (time, distance, cost)—not percentages that multiply.",
          "concept": "A graph G = (V, E) consists of vertices/nodes V and edges E connecting pairs of nodes. A path's total length equals the sum of its edge weights.",
          "vocabulary": [
            {
              "term": "Node (Vertex)",
              "meaning": "A location, hub, or state in a network."
            },
            {
              "term": "Edge",
              "meaning": "A connection or transition between two nodes, often carrying a weight or capacity."
            }
          ],
          "sections": [
            {
              "heading": "Directed vs Undirected",
              "explanation": "One-way streets are directed edges (u → v). Two-way roads are undirected edges (u — v)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Compare path A→B→D (weights 4 + 6) vs path A→C→D (weights 3 + 5).",
              "reasoning": [
                "A→B→D = 10.",
                "A→C→D = 8."
              ],
              "answer": "A→C→D is shortest (total weight 8).",
              "interpretation": "Fewer hops doesn't always beat smaller edge weights."
            }
          ],
          "guidedPractice": {
            "prompt": "Compute path cost of A→B (2), B→C (5), C→D (1).",
            "hints": [
              "Sum the edge weights."
            ],
            "solution": [
              "2 + 5 + 1 = 8."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Path 1 has weights 4, 3, 5. Path 2 has weights 6, 4. What is the weight of the shorter path?",
              "answer": 10,
              "tolerance": 0,
              "explanation": "Path 1 = 12, Path 2 = 10. Shorter weight is 10."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Fewest stops always equals shortest distance.",
              "correction": "Always sum edge weights, not just edge counts."
            }
          ],
          "summary": [
            "Graph = nodes + weighted edges; shortest path minimizes weight sum."
          ],
          "masteryChecklist": [
            "I can compute and compare path weights on a small graph."
          ],
          "labConnections": [
            "Network Lab"
          ],
          "derivation": [
            "A→B→D = 10.",
            "A→C→D = 8."
          ],
          "worked": {
            "question": "Compare path A→B→D (weights 4 + 6) vs path A→C→D (weights 3 + 5).",
            "steps": [
              "A→B→D = 10.",
              "A→C→D = 8."
            ],
            "answer": "A→C→D is shortest (total weight 8)."
          },
          "exercise": {
            "type": "number",
            "prompt": "Path 1 has weights 4, 3, 5. Path 2 has weights 6, 4. What is the weight of the shorter path?",
            "answer": 10,
            "explanation": "Path 1 = 12, Path 2 = 10. Shorter weight is 10.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Fewest stops always equals shortest distance. Correction: Always sum edge weights, not just edge counts."
        },
        {
          "id": "deep-network-02",
          "title": "Why Dijkstra's greedy step works",
          "objective": "Trace Dijkstra's shortest-path update and explain why ALL edge weights must be ≥ 0.",
          "whyItMatters": "Dijkstra powers GPS routing and packet switching because it locks in the closest unvisited node permanently on every step.",
          "prerequisiteConcepts": [
            "deep-network-01: Weighted paths"
          ],
          "intuition": "If every road takes ≥ 0 minutes, the *closest* unvisited city right now can never be reached faster by taking a longer detour through an even farther city first!",
          "analogy": "Ripples spreading outward in a pond: the ripple hits the closest stone first, permanently.",
          "analogyLimit": "If ANY edge has a negative weight (a rebate/shortcut), a longer detour could become shorter later—breaking Dijkstra!",
          "concept": "Dijkstra maintains tentative distances d[v], repeatedly locks in the unvisited node u with smallest d[u], and relaxes each neighbor v via d[v] = min(d[v], d[u] + w(u,v)). Requires w(u,v) ≥ 0 everywhere.",
          "vocabulary": [
            {
              "term": "Edge relaxation",
              "meaning": "Checking if going through node u yields a shorter path to neighbor v than currently known."
            }
          ],
          "sections": [
            {
              "heading": "Negative weights break the guarantee",
              "explanation": "When negative edges exist, use Bellman–Ford instead of Dijkstra."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Current distances from A: d[B]=3 (locked), d[C]=8. Edge B→C has weight 4. Update d[C].",
              "reasoning": [
                "Candidate via B: 3 + 4 = 7 < 8."
              ],
              "answer": "d[C] updates from 8 down to 7.",
              "interpretation": "Relaxing edge B→C discovered a shorter route."
            }
          ],
          "guidedPractice": {
            "prompt": "Why does locking in the closest node fail if negative edge weights exist?",
            "hints": [
              "Imagine a farther node having a −100 edge back."
            ],
            "solution": [
              "A later negative edge can lower a previously 'farther' path below the locked distance!"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which requirement MUST hold for Dijkstra's algorithm to guarantee shortest paths?",
              "options": [
                "All edge weights must be non-negative (≥ 0)",
                "Every node must have exact degree 2",
                "Weights must all be identical",
                "The graph must be a straight line"
              ],
              "answer": 0,
              "explanation": "Non-negative weights ensure detours never shrink distance, making the greedy lock-in exact."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Dijkstra works with negative edge weights too.",
              "correction": "Negative edges violate its greedy invariant; use Bellman–Ford."
            }
          ],
          "summary": [
            "Dijkstra relaxes neighbors greedily; requires edge weights ≥ 0."
          ],
          "masteryChecklist": [
            "I can perform edge relaxation and know why negative weights break Dijkstra."
          ],
          "labConnections": [
            "Network Lab"
          ],
          "derivation": [
            "Candidate via B: 3 + 4 = 7 < 8."
          ],
          "worked": {
            "question": "Current distances from A: d[B]=3 (locked), d[C]=8. Edge B→C has weight 4. Update d[C].",
            "steps": [
              "Candidate via B: 3 + 4 = 7 < 8."
            ],
            "answer": "d[C] updates from 8 down to 7."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which requirement MUST hold for Dijkstra's algorithm to guarantee shortest paths?",
            "answer": 0,
            "explanation": "Non-negative weights ensure detours never shrink distance, making the greedy lock-in exact.",
            "options": [
              "All edge weights must be non-negative (≥ 0)",
              "Every node must have exact degree 2",
              "Weights must all be identical",
              "The graph must be a straight line"
            ]
          },
          "pitfall": "Common mistake: Dijkstra works with negative edge weights too. Correction: Negative edges violate its greedy invariant; use Bellman–Ford."
        },
        {
          "id": "deep-network-03",
          "title": "Maximum flow and the min-cut theorem",
          "objective": "Compute bottleneck capacity using cuts and state the Max-Flow Min-Cut equality.",
          "whyItMatters": "You cannot push more water, trucks, or data from source to sink than the narrowest slice (min-cut) separating them!",
          "prerequisiteConcepts": [
            "deep-network-01: Directed graphs"
          ],
          "intuition": "Imagine slicing the network in half with scissors so Source stays on the left and Sink on the right. Add the capacities of edges crossing from Left to Right. The tightest slice (min-cut) IS the exact maximum possible flow!",
          "analogy": "A highway's maximum traffic equals its narrowest bridge.",
          "analogyLimit": "Only count edges directed FROM the source side TO the sink side when summing a cut.",
          "concept": "Max-Flow Min-Cut Theorem: the maximum feasible flow from source s to sink t equals the minimum capacity among all s–t cuts separating s from t.",
          "vocabulary": [
            {              "term": "s–t cut",
              "meaning": "A partition of nodes placing source s on one side and sink t on the other."
            },
            {
              "term": "Bottleneck",
              "meaning": "The minimum-capacity cut limiting total network throughput."
            }
          ],
          "sections": [
            {
              "heading": "Verify optimality without guessing",
              "explanation": "When you find a flow of value F AND a cut of capacity F, BOTH are proven 100% optimal immediately!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Source s connects to A (cap 10) and B (cap 5). A→t cap 4, B→t cap 8. Find max flow.",
              "reasoning": [
                "Path s→A→t capped by min(10, 4) = 4.",
                "Path s→B→t capped by min(5, 8) = 5.",
                "Total max flow = 4 + 5 = 9 (matches min-cut {A→t (4), s→B (5)} = 9!)."
              ],
              "answer": "Max flow = 9",
              "interpretation": "Expanding s→A or B→t adds ZERO flow; expand A→t or s→B instead!"
            }
          ],
          "guidedPractice": {
            "prompt": "If a cut has capacity 12 and your current flow is 9, can you be sure flow 9 is maximal?",
            "hints": [
              "Compare 9 vs 12."
            ],
            "solution": [
              "No—12 is only an upper bound; look for a tighter cut or an augmenting path."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Two parallel paths go from s to t: Path 1 has edge capacities (7, 3). Path 2 has edge capacities (5, 8). What is the maximum flow from s to t?",
              "answer": 8,
              "tolerance": 0,
              "explanation": "Path 1 max = min(7,3) = 3. Path 2 max = min(5,8) = 5. Total = 3 + 5 = 8."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Add all edge capacities inside a path instead of taking the minimum.",
              "correction": "Inside a single path, flow is capped by the *smallest* edge (bottleneck). Parallel paths add."
            }
          ],
          "summary": [
            "Max flow = Min cut capacity.",
            "Series -> min; Parallel -> add."
          ],
          "masteryChecklist": [
            "I can find the bottleneck capacity of a simple s–t network."
          ],
          "labConnections": [
            "Network Lab"
          ],
          "derivation": [
            "Path s→A→t capped by min(10, 4) = 4.",
            "Path s→B→t capped by min(5, 8) = 5.",
            "Total max flow = 4 + 5 = 9 (matches min-cut {A→t (4), s→B (5)} = 9!)."
          ],
          "worked": {
            "question": "Source s connects to A (cap 10) and B (cap 5). A→t cap 4, B→t cap 8. Find max flow.",
            "steps": [
              "Path s→A→t capped by min(10, 4) = 4.",
              "Path s→B→t capped by min(5, 8) = 5.",
              "Total max flow = 4 + 5 = 9 (matches min-cut {A→t (4), s→B (5)} = 9!)."
            ],
            "answer": "Max flow = 9"
          },
          "exercise": {
            "type": "number",
            "prompt": "Two parallel paths go from s to t: Path 1 has edge capacities (7, 3). Path 2 has edge capacities (5, 8). What is the maximum flow from s to t?",
            "answer": 8,
            "explanation": "Path 1 max = min(7,3) = 3. Path 2 max = min(5,8) = 5. Total = 3 + 5 = 8.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: Add all edge capacities inside a path instead of taking the minimum. Correction: Inside a single path, flow is capped by the *smallest* edge (bottleneck). Parallel paths add."
        },
        {
          "id": "deep-network-04",
          "title": "Single-machine scheduling and EDD",
          "objective": "Order jobs using Earliest Due Date (EDD) and compute completion times Cⱼ and maximum lateness L_max.",
          "whyItMatters": "Picking the right queue order drastically cuts worst-case missed deadlines without spending a single extra dinar.",
          "prerequisiteConcepts": [
            "starter-optimization-01: Minimize objective"
          ],
          "intuition": "For each job j, lateness is Lⱼ = (completion time Cⱼ) − (due date dⱼ). Putting the job with the *earliest deadline first* mathematically minimizes the worst lateness across all jobs!",
          "analogy": "Finishing the assignment due tomorrow before starting the essay due next month.",
          "analogyLimit": "EDD minimizes *maximum lateness* (L_max)—it does NOT always minimize average completion time (use Shortest Processing Time, SPT, for that!).",
          "concept": "Jackson's Rule: sequencing jobs in non-decreasing order of due date dⱼ (Earliest Due Date, EDD) minimizes maximum lateness L_max = maxⱼ (Cⱼ − dⱼ) on a single machine when all jobs are available at time 0.",
          "vocabulary": [
            {
              "term": "Completion time (Cⱼ)",
              "meaning": "Clock time when job j finishes."
            },
            {
              "term": "Lateness (Lⱼ)",
              "meaning": "Cⱼ − dⱼ (positive means late, negative means early)."
            }
          ],
          "sections": [
            {
              "heading": "EDD vs SPT",
              "explanation": "Want smallest worst-case deadline miss? Use EDD (smallest dⱼ first). Want lowest average wait time? Use SPT (smallest duration pⱼ first)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Jobs: J1 (duration 3, due 5), J2 (duration 2, due 3). Run EDD order and compute L_max.",
              "reasoning": [
                "EDD order: J2 (due 3), then J1 (due 5).",
                "J2 finishes at C=2 -> L = 2 − 3 = −1 (early!).",
                "J1 finishes at C=2+3=5 -> L = 5 − 5 = 0 (on time!)."
              ],
              "answer": "EDD gives L_max = 0 (zero lateness!).",
              "interpretation": "Reverse order (J1 then J2) would make J2 finish at 5 vs due 3 -> L_max = +2."
            }
          ],
          "guidedPractice": {
            "prompt": "Compute Lⱼ if a job finishes at C = 11 and is due at d = 8.",
            "hints": [
              "C − d."
            ],
            "solution": [
              "L = 11 − 8 = +3 (3 units late)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Two jobs: J1 (duration 4, due 5), J2 (duration 2, due 3). Using EDD order, what is the maximum lateness L_max?",
              "answer": 1,
              "tolerance": 0,
              "explanation": "EDD: J2 finishes at 2 (L = 2−3 = −1); J1 finishes at 6 (L = 6−5 = +1). L_max = 1."
            }
          ],
          "misconceptions": [
            {
              "misconception": "EDD minimizes total/average waiting time.",
              "correction": "SPT minimizes average completion time; EDD minimizes maximum lateness."
            }
          ],
          "summary": [
            "EDD (earliest due date first) minimizes L_max.",
            "SPT (shortest job first) minimizes average completion time."
          ],
          "masteryChecklist": [
            "I can compute Cⱼ, Lⱼ, and L_max under EDD."
          ],
          "labConnections": [
            "Network Lab"
          ],
          "derivation": [
            "EDD order: J2 (due 3), then J1 (due 5).",
            "J2 finishes at C=2 -> L = 2 − 3 = −1 (early!).",
            "J1 finishes at C=2+3=5 -> L = 5 − 5 = 0 (on time!)."
          ],
          "worked": {
            "question": "Jobs: J1 (duration 3, due 5), J2 (duration 2, due 3). Run EDD order and compute L_max.",
            "steps": [
              "EDD order: J2 (due 3), then J1 (due 5).",
              "J2 finishes at C=2 -> L = 2 − 3 = −1 (early!).",
              "J1 finishes at C=2+3=5 -> L = 5 − 5 = 0 (on time!)."
            ],
            "answer": "EDD gives L_max = 0 (zero lateness!)."
          },
          "exercise": {
            "type": "number",
            "prompt": "Two jobs: J1 (duration 4, due 5), J2 (duration 2, due 3). Using EDD order, what is the maximum lateness L_max?",
            "answer": 1,
            "explanation": "EDD: J2 finishes at 2 (L = 2−3 = −1); J1 finishes at 6 (L = 6−5 = +1). L_max = 1.",
            "tolerance": 0
          },
          "pitfall": "Common mistake: EDD minimizes total/average waiting time. Correction: SPT minimizes average completion time; EDD minimizes maximum lateness."
        },
        {
          "id": "deep-network-05",
          "title": "Algorithm selection and operational interpretation",
          "objective": "Match operational problems cleanly to Dijkstra, Bellman–Ford, Max-Flow/Min-Cut, EDD, or SPT.",
          "whyItMatters": "Using the right exact algorithm solves thousands of nodes in milliseconds—and respects every hidden assumption.",
          "prerequisiteConcepts": [
            "deep-network-01 to 04"
          ],
          "intuition": "Ask what your goal is: cheapest route (no negative edges -> Dijkstra), maximum throughput (Max-Flow), worst missed deadline (EDD), or average queue wait (SPT).",
          "analogy": "Picking the right wrench size before turning a bolt.",
          "analogyLimit": "Adding complex real-world side rules (shift breaks, vehicle capacities) often moves the problem back into general Integer Programming.",
          "concept": "Always match problem objective + constraint assumptions to the specialized algorithm before running a solver.",
          "vocabulary": [
            {
              "term": "Algorithm selection",
              "meaning": "Choosing the fastest exact method whose assumptions actually hold on your problem."
            }
          ],
          "sections": [
            {
              "heading": "Quick mapping table",
              "explanation": "Shortest path (w≥0) -> Dijkstra. Throughput/bottleneck -> Max-Flow/Min-Cut. Min L_max -> EDD. Min average wait -> SPT."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "A clinic wants to minimize average patient wait time on one doctor's schedule. EDD or SPT?",
              "reasoning": [
                "Average wait time -> Shortest Processing Time (SPT)."
              ],
              "answer": "SPT",
              "interpretation": "Quick appointments clear first so fewer people wait behind long cases."
            }
          ],
          "guidedPractice": {
            "prompt": "A refinery wants maximum liters/hour from tanks to port across pipes. Which algorithm?",
            "hints": [
              "Bottleneck capacity."
            ],
            "solution": [
              "Max-Flow / Min-Cut."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which algorithm is designed to find the maximum throughput across a capacitated pipe network?",
              "options": [
                "Dijkstra",
                "Max-Flow / Min-Cut",
                "EDD",
                "SPT"
              ],
              "answer": 1,
              "explanation": "Max-Flow computes maximum feasible throughput, bounded by the minimum cut."
            }
          ],
          "misconceptions": [
            {
              "misconception": "One algorithm solves every network problem.",
              "correction": "Always verify both the objective AND edge/queue assumptions."
            }
          ],
          "summary": [
            "Match objective & assumptions to Dijkstra, Max-Flow, EDD, or SPT."
          ],
          "masteryChecklist": [
            "I can pick the exact right algorithm for routing, capacity, and single-machine scheduling."
          ],
          "labConnections": [
            "Network Lab",
            "Optimization Lab"
          ],
          "derivation": [
            "Average wait time -> Shortest Processing Time (SPT)."
          ],
          "worked": {
            "question": "A clinic wants to minimize average patient wait time on one doctor's schedule. EDD or SPT?",
            "steps": [
              "Average wait time -> Shortest Processing Time (SPT)."
            ],
            "answer": "SPT"
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which algorithm is designed to find the maximum throughput across a capacitated pipe network?",
            "answer": 1,
            "explanation": "Max-Flow computes maximum feasible throughput, bounded by the minimum cut.",
            "options": [
              "Dijkstra",
              "Max-Flow / Min-Cut",
              "EDD",
              "SPT"
            ]
          },
          "pitfall": "Common mistake: One algorithm solves every network problem. Correction: Always verify both the objective AND edge/queue assumptions."
        }
      ],
      "conceptMap": [
        "Graphs & Paths -> Dijkstra (w≥0) -> Max-Flow / Min-Cut -> EDD Scheduling -> Algorithm Selection"
      ],
      "glossary": [
        {
          "term": "Min-cut",
          "meaning": "Narrowest partition separating source from sink; equals max flow."
        },
        {
          "term": "EDD",
          "meaning": "Earliest Due Date first; minimizes maximum lateness."
        }
      ],
      "notationSheet": [
        {
          "symbol": "L_max",
          "meaning": "Maximum lateness maxⱼ (Cⱼ − dⱼ)"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "Two parallel paths from s to t have capacities (6, 4) and (2, 9). What is the max flow?",
          "answer": 6,
          "tolerance": 0,
          "explanation": "min(6,4) + min(2,9) = 4 + 2 = 6."
        }
      ],
      "caseStudy": {
        "title": "Finding the true bottleneck in a regional delivery network",
        "scenario": "A distributor wants to ship more pallets/day from factory to port.",
        "analysis": "Max-Flow Min-Cut reveals one single highway bridge caps throughput—saving money by upgrading that link instead of buying extra trucks.",
        "takeaway": "Expand only edges sitting on the min-cut."
      },
      "bridge": "Next, explore `deep-portfolio` for diversification and variance math."
    },
    {
      "id": "deep-portfolio",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Portfolio theory and diversification",
      "intro": "Learn the mathematics of combining uncertain assets—weighted returns, variance, covariance, correlation, the two-asset minimum-variance weight, efficient frontiers and model risk. Educational only; not individualized financial advice.",
      "prerequisites": "Complete `starter-math` and `starter-probability`.",
      "prerequisiteIds": [
        "starter-math",
        "starter-probability"
      ],
      "requiredKnowledge": [
        "Weighted averages",
        "Expected value",
        "Correlation"
      ],
      "whyThisComesNext": "The exact same diversification math applies to financial assets, business product lines, suppliers, and energy mixes.",
      "outcomes": [
        "Compute portfolio expected return as a weighted average",
        "Understand variance, standard deviation, and covariance from first principles",
        "Calculate two-asset portfolio variance and see how correlation lowers risk",
        "Compute the exact two-asset minimum-variance weight w*",
        "Explain efficient frontiers and correlation-shift model risk"
      ],
      "nextCourseIds": [
        "deep-strategy"
      ],
      "units": [
        {
          "id": "deep-portfolio-01",
          "title": "Portfolio return as a weighted sum",
          "objective": "Compute expected portfolio return R_p = w₁r₁ + w₂r₂ for weights summing to 1.",
          "whyItMatters": "Diversification starts with how shares combine: return adds linearly, while risk can *cancel out*!",
          "prerequisiteConcepts": [
            "starter-math-03: Weighted averages"
          ],
          "intuition": "Put 60% of your budget in Project A (expected 10%) and 40% in Project B (expected 15%). Your overall expected return is simply the weighted blend: 12%!",
          "analogy": "Mixing two fruit juices: the average sweetness sits between the two, weighted by volume.",
          "analogyLimit": "Returns combine linearly, but **risk** (variance) does NOT—that is the magic of diversification.",
          "concept": "For weights w₁, w₂ summing to 1: E[R_p] = w₁·E[R₁] + w₂·E[R₂]. (Educational concepts only; not personal investment advice.)",
          "vocabulary": [
            {
              "term": "Portfolio weight (wᵢ)",
              "meaning": "Fraction of total capital allocated to asset or project i."
            }
          ],
          "sections": [
            {
              "heading": "Check Σw = 1",
              "explanation": "When no borrowing is allowed, weights stay between 0 and 1 and add to 1.0."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Weights 0.7 (return 8%) and 0.3 (return 18%). Find E[R_p].",
              "reasoning": [
                "0.7×8 + 0.3×18 = 5.6 + 5.4 = 11.0%."
              ],
              "answer": "11.0%",
              "interpretation": "Sits cleanly between 8% and 18%."
            }
          ],
          "guidedPractice": {
            "prompt": "Find E[R_p] for 50/50 split between 6% and 14%.",
            "hints": [
              "Average them."
            ],
            "solution": [
              "10%."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "A portfolio puts 80% in Asset A (expected return 5%) and 20% in Asset B (expected return 15%). What is the expected return in percent?",
              "answer": 7,
              "tolerance": 0.01,
              "unit": "%",
              "explanation": "0.8×5 + 0.2×15 = 4 + 3 = 7%."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Risk also averages linearly like return.",
              "correction": "When correlation < 1, portfolio risk drops *below* the weighted average!"
            }
          ],
          "summary": [
            "E[R_p] = Σ wᵢ μᵢ."
          ],
          "masteryChecklist": [
            "I can compute expected return of a weighted portfolio."
          ],
          "labConnections": [
            "Portfolio Lab"
          ],
          "derivation": [
            "Linearity of expectation."
          ],
          "worked": {
            "question": "Weights 0.7 (return 8%) and 0.3 (return 18%). Find E[R_p].",
            "steps": [
              "0.7×8 + 0.3×18 = 5.6 + 5.4 = 11.0%."
            ],
            "answer": "11.0%"
          },
          "exercise": {
            "type": "number",
            "prompt": "A portfolio puts 80% in Asset A (expected return 5%) and 20% in Asset B (expected return 15%). What is the expected return in percent?",
            "answer": 7,
            "explanation": "0.8×5 + 0.2×15 = 4 + 3 = 7%.",
            "tolerance": 0.01,
            "unit": "%"
          },
          "pitfall": "Common mistake: Risk also averages linearly like return. Correction: When correlation < 1, portfolio risk drops *below* the weighted average!",
          "equations": [
            {
              "expression": "E[R_p] = w₁·μ₁ + w₂·μ₂",
              "questionAnswered": "What is the combined expected return of a two-asset mix?",
              "symbolDefinitions": [
                {
                  "symbol": "w₁, w₂",
                  "meaning": "Weights summing to 1",
                  "unit": "fraction"
                },
                {
                  "symbol": "μ₁, μ₂",
                  "meaning": "Expected returns",
                  "unit": "% or decimal"
                }
              ],
              "derivation": [
                "Linearity of expectation."
              ],
              "workedSubstitution": [
                "0.6 × 10% + 0.4 × 15% = 6% + 6% = 12%."
              ],
              "interpretation": "Expected return is always the straight weighted average.",
              "assumptions": [
                "w₁ + w₂ = 1."
              ],
              "limitations": [
                "Past average returns are noisy estimates of future returns."
              ]
            }
          ],
          "equation": "E[R_p] = w₁·μ₁ + w₂·μ₂"
        },
        {
          "id": "deep-portfolio-02",
          "title": "Portfolio variance and covariance",
          "objective": "Compute two-asset portfolio variance using σ₁², σ₂², and covariance ρ·σ₁·σ₂.",
          "whyItMatters": "That middle term (2w₁w₂·ρ·σ₁σ₂) is the exact mathematical reason diversification lowers risk!",
          "prerequisiteConcepts": [
            "deep-portfolio-01: Weighted return",
            "starter-probability-06: Correlation"
          ],
          "intuition": "Variance measures average squared spread around the mean. Covariance measures whether two assets go UP and DOWN together. When correlation ρ is low or negative, one asset zigs while the other zags—shrinking total swing!",
          "analogy": "Pairing an umbrella shop with a sunglasses shop: rainy days hurt one and help the other.",
          "analogyLimit": "Uses variance (symmetric volatility), which treats upside surprises the same as downside crashes.",
          "concept": "Var(R_p) = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂, where covariance Cov(R₁, R₂) = ρ·σ₁·σ₂ and ρ ∈ [−1, +1].",
          "vocabulary": [
            {
              "term": "Variance (σ²)",
              "meaning": "Average squared deviation from the mean; standard deviation σ = √variance."
            },
            {
              "term": "Covariance",
              "meaning": "Measure of how two variables move together: ρ·σ₁·σ₂."
            }
          ],
          "sections": [
            {
              "heading": "Check ρ = +1 vs ρ = 0 vs ρ = −1",
              "explanation": "At ρ = +1, no diversification occurs. At ρ = 0, volatility drops sharply. At ρ = −1, risk can theoretically hit zero!"
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "w₁=w₂=0.5, σ₁=σ₂=10, ρ=0. Find portfolio variance σ_p².",
              "reasoning": [
                "0.25(100) + 0.25(100) + 0 = 25 + 25 = 50."
              ],
              "answer": "Var = 50 (σ_p ≈ 7.07)",
              "interpretation": "Risk fell from 10 down to ~7.07 with zero loss in expected return!"
            }
          ],
          "guidedPractice": {
            "prompt": "Using the same numbers, what is Var if ρ = +1?",
            "hints": [
              "Middle term = 2(0.5)(0.5)(1)(10)(10) = 50."
            ],
            "solution": [
              "25 + 25 + 50 = 100 -> σ_p = 10 (no diversification!)."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Two uncorrelated assets (ρ = 0) each have σ = 10 (variance 100) with weights 0.5 and 0.5. What is the portfolio variance?",
              "answer": 50,
              "tolerance": 0.01,
              "explanation": "0.25×100 + 0.25×100 + 0 = 50."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Ignore the covariance term when combining risks.",
              "correction": "The cross-term 2w₁w₂ρσ₁σ₂ drives ALL diversification effects."
            }
          ],
          "summary": [
            "σ_p² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂.",
            "Lower ρ => greater diversification."
          ],
          "masteryChecklist": [
            "I can compute two-asset portfolio variance for ρ = 0 and ρ = +1."
          ],
          "labConnections": [
            "Portfolio Lab",
            "Risk Lab"
          ],
          "derivation": [
            "Expand Var(w₁R₁ + w₂R₂) = E[(w₁(R₁−μ₁) + w₂(R₂−μ₂))²]."
          ],
          "worked": {
            "question": "w₁=w₂=0.5, σ₁=σ₂=10, ρ=0. Find portfolio variance σ_p².",
            "steps": [
              "0.25(100) + 0.25(100) + 0 = 25 + 25 = 50."
            ],
            "answer": "Var = 50 (σ_p ≈ 7.07)"
          },
          "exercise": {
            "type": "number",
            "prompt": "Two uncorrelated assets (ρ = 0) each have σ = 10 (variance 100) with weights 0.5 and 0.5. What is the portfolio variance?",
            "answer": 50,
            "explanation": "0.25×100 + 0.25×100 + 0 = 50.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: Ignore the covariance term when combining risks. Correction: The cross-term 2w₁w₂ρσ₁σ₂ drives ALL diversification effects.",
          "equations": [
            {
              "expression": "σ_p² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂",
              "questionAnswered": "How volatile is the combined two-asset portfolio?",
              "symbolDefinitions": [
                {
                  "symbol": "σ₁, σ₂",
                  "meaning": "Standard deviations (volatilities)",
                  "unit": "return unit"
                },
                {
                  "symbol": "ρ",
                  "meaning": "Correlation (−1 to +1)",
                  "unit": "unitless"
                }
              ],
              "derivation": [
                "Expand Var(w₁R₁ + w₂R₂) = E[(w₁(R₁−μ₁) + w₂(R₂−μ₂))²]."
              ],
              "workedSubstitution": [
                "50/50 split, σ₁=σ₂=20%, ρ=0 -> Var = 0.25(400)+0.25(400)+0 = 200 -> σ_p = √200 ≈ 14.1% (down from 20%!)."
              ],
              "interpretation": "Combining two uncorrelated 20%-risk assets drops risk to 14.1%!",
              "assumptions": [
                "Constant volatilities and correlation."
              ],
              "limitations": [
                "In crises, correlations often spike toward +1, shrinking diversification benefits."
              ]
            }
          ],
          "equation": "σ_p² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂"
        },
        {
          "id": "deep-portfolio-03",
          "title": "Deriving the minimum-variance weight",
          "objective": "Compute the exact two-asset minimum-variance weight w₁* = (σ₂² − cov) / (σ₁² + σ₂² − 2·cov).",
          "whyItMatters": "Even when Asset 2 is riskier than Asset 1, holding *some* Asset 2 lowers total portfolio risk whenever correlation is low enough!",
          "prerequisiteConcepts": [
            "deep-portfolio-02: Portfolio variance"
          ],
          "intuition": "Write variance as a U-shaped bowl depending on weight w₁. Set the slope (derivative) of that bowl to zero to find the exact bottom point w₁*!",
          "analogy": "Finding the exact mix of hot and cold water that hits the calmest target temperature.",
          "analogyLimit": "Formula allows negative weights (shorting) unless clamped to [0, 1].",
          "concept": "Minimizing Var(w₁) = w₁²σ₁² + (1−w₁)²σ₂² + 2w₁(1−w₁)cov yields w₁* = (σ₂² − cov) / (σ₁² + σ₂² − 2·cov).",
          "vocabulary": [
            {
              "term": "Minimum-variance portfolio",
              "meaning": "The asset mix achieving the lowest possible combined volatility."
            }
          ],
          "sections": [
            {
              "heading": "Equal variance, uncorrelated shortcut",
              "explanation": "When σ₁ = σ₂ and cov = 0, w₁* = 0.50 automatically."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If σ₁² = 10, σ₂² = 30, and cov = 0, find w₁*.",
              "reasoning": [
                "w₁* = 30 / (10 + 30) = 30 / 40 = 0.75."
              ],
              "answer": "w₁* = 0.75 (75% in Asset 1, 25% in Asset 2).",
              "interpretation": "Weighted inversely to variance!"
            }
          ],
          "guidedPractice": {
            "prompt": "Find w₁* when σ₁² = 100, σ₂² = 100, cov = 0.",
            "hints": [
              "Symmetric assets."
            ],
            "solution": [
              "100 / 200 = 0.50."
            ]
          },
          "exercises": [
            {
              "type": "number",
              "prompt": "Two uncorrelated assets (cov = 0) have variances σ₁² = 4 and σ₂² = 12. What weight w₁* in Asset 1 minimizes portfolio variance?",
              "answer": 0.75,
              "tolerance": 0.01,
              "explanation": "12 / (4 + 12) = 12 / 16 = 0.75."
            }
          ],
          "misconceptions": [
            {
              "misconception": "To minimize risk, put 100% into the single lowest-variance asset.",
              "correction": "Adding a small slice of a higher-variance uncorrelated asset almost always drops total risk even further!"
            }
          ],
          "summary": [
            "w₁* = (σ₂² − cov) / (σ₁² + σ₂² − 2·cov)."
          ],
          "masteryChecklist": [
            "I can compute the minimum-variance weight w₁* for two assets."
          ],
          "labConnections": [
            "Portfolio Lab"
          ],
          "derivation": [
            "Differentiate σ_p² with respect to w₁ and set = 0:",
            "2w₁σ₁² − 2(1−w₁)σ₂² + 2(1−2w₁)cov = 0.",
            "Solve for w₁: w₁(σ₁² + σ₂² − 2·cov) = σ₂² − cov."
          ],
          "worked": {
            "question": "If σ₁² = 10, σ₂² = 30, and cov = 0, find w₁*.",
            "steps": [
              "w₁* = 30 / (10 + 30) = 30 / 40 = 0.75."
            ],
            "answer": "w₁* = 0.75 (75% in Asset 1, 25% in Asset 2)."
          },
          "exercise": {
            "type": "number",
            "prompt": "Two uncorrelated assets (cov = 0) have variances σ₁² = 4 and σ₂² = 12. What weight w₁* in Asset 1 minimizes portfolio variance?",
            "answer": 0.75,
            "explanation": "12 / (4 + 12) = 12 / 16 = 0.75.",
            "tolerance": 0.01
          },
          "pitfall": "Common mistake: To minimize risk, put 100% into the single lowest-variance asset. Correction: Adding a small slice of a higher-variance uncorrelated asset almost always drops total risk even further!",
          "equations": [
            {
              "expression": "w₁* = (σ₂² − cov) / (σ₁² + σ₂² − 2·cov)",
              "questionAnswered": "What share in Asset 1 minimizes combined variance?",
              "symbolDefinitions": [
                {
                  "symbol": "cov",
                  "meaning": "Covariance ρ·σ₁·σ₂",
                  "unit": "variance unit"
                }
              ],
              "derivation": [
                "Differentiate σ_p² with respect to w₁ and set = 0:",
                "2w₁σ₁² − 2(1−w₁)σ₂² + 2(1−2w₁)cov = 0.",
                "Solve for w₁: w₁(σ₁² + σ₂² − 2·cov) = σ₂² − cov."
              ],
              "workedSubstitution": [
                "cov=0, σ₁²=4, σ₂²=12 -> w₁* = 12 / 16 = 0.75 (75% Asset 1, 25% Asset 2!)."
              ],
              "interpretation": "Note: even though Asset 2 is 3× higher variance, putting 25% in it lowers total risk!",
              "assumptions": [
                "Denominator > 0."
              ],
              "limitations": [
                "Clamping to [0, 1] is needed if no short-selling is allowed."
              ]
            }
          ],
          "equation": "w₁* = (σ₂² − cov) / (σ₁² + σ₂² − 2·cov)"
        },
        {
          "id": "deep-portfolio-04",
          "title": "Efficient frontiers and risk preferences",
          "objective": "Distinguish dominated portfolios from Pareto-efficient portfolios sitting on the efficient frontier.",
          "whyItMatters": "Never take extra volatility without earning extra expected return in exchange.",
          "prerequisiteConcepts": [
            "deep-portfolio-01: Return",
            "deep-portfolio-02: Variance"
          ],
          "intuition": "Plot every possible portfolio mix as a dot: horizontal axis = Risk (σ), vertical axis = Return (μ). The upper-left boundary is the **efficient frontier**—every dot *below* it is wasted risk!",
          "analogy": "Comparing laptops by price vs battery life: ignore any laptop that costs more AND dies faster.",
          "analogyLimit": "Historical efficient frontiers look much cleaner in hindsight than they stay out-of-sample!",
          "concept": "A portfolio is mean-variance efficient if no other feasible mix achieves higher expected return with ≤ risk, or lower risk with ≥ expected return. Your personal risk tolerance picks *where* along the frontier you sit.",
          "vocabulary": [
            {
              "term": "Efficient frontier",
              "meaning": "Set of feasible portfolios offering the highest expected return for each level of risk."
            }
          ],
          "sections": [
            {
              "heading": "No single 'best' point for everyone",
              "explanation": "Moving right along the frontier trades more risk for more expected return—conservative vs aggressive preferences choose differently."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Portfolio A: (risk 12%, return 9%). Portfolio B: (risk 10%, return 11%). Which is dominated?",
              "reasoning": [
                "B has strictly lower risk (10 < 12) AND strictly higher return (11 > 9)."
              ],
              "answer": "A is strictly dominated by B.",
              "interpretation": "A sits inside the frontier—nobody should pick A."
            }
          ],
          "guidedPractice": {
            "prompt": "Between (risk 8%, return 7%) and (risk 14%, return 11%), does one dominate the other?",
            "hints": [
              "Compare both dimensions."
            ],
            "solution": [
              "No—neither dominates; it is a genuine risk-return trade-off along the frontier."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "A portfolio lies BELOW the efficient frontier. That means:",
              "options": [
                "It is impossible to beat",
                "Another feasible mix offers higher return for the same (or lower) risk",
                "It has zero risk",
                "It guarantees losses"
              ],
              "answer": 1,
              "explanation": "Below the frontier is inefficient—you can strictly improve risk/return."
            }
          ],
          "misconceptions": [
            {
              "misconception": "The efficient frontier tells everyone to hold the exact same point.",
              "correction": "It eliminates dominated mixes; risk tolerance picks which efficient point fits."
            }
          ],
          "summary": [
            "Efficient frontier = upper-left non-dominated risk-return trade-offs."
          ],
          "masteryChecklist": [
            "I can test whether one portfolio mean-variance dominates another."
          ],
          "labConnections": [
            "Portfolio Lab"
          ],
          "derivation": [
            "B has strictly lower risk (10 < 12) AND strictly higher return (11 > 9)."
          ],
          "worked": {
            "question": "Portfolio A: (risk 12%, return 9%). Portfolio B: (risk 10%, return 11%). Which is dominated?",
            "steps": [
              "B has strictly lower risk (10 < 12) AND strictly higher return (11 > 9)."
            ],
            "answer": "A is strictly dominated by B."
          },
          "exercise": {
            "type": "choice",
            "prompt": "A portfolio lies BELOW the efficient frontier. That means:",
            "answer": 1,
            "explanation": "Below the frontier is inefficient—you can strictly improve risk/return.",
            "options": [
              "It is impossible to beat",
              "Another feasible mix offers higher return for the same (or lower) risk",
              "It has zero risk",
              "It guarantees losses"
            ]
          },
          "pitfall": "Common mistake: The efficient frontier tells everyone to hold the exact same point. Correction: It eliminates dominated mixes; risk tolerance picks which efficient point fits."
        },
        {
          "id": "deep-portfolio-05",
          "title": "Correlation shifts and model risk",
          "objective": "Explain why estimated correlations and expected returns break down during market stress—and why simple diversification stays robust.",
          "whyItMatters": "Blindly trusting sample-optimized weights can concentrate heavily in whatever happened to look lucky last year.",
          "prerequisiteConcepts": [
            "deep-risk-05: Model risk"
          ],
          "intuition": "Mean-variance optimizers are 'error maximizers': if you accidentally overestimate Asset A's return by 1%, the optimizer dumps massive weight into Asset A!",
          "analogy": "Tuning a race car strictly for yesterday's calm dry track—then spinning out in today's rain.",
          "analogyLimit": "Educational framework only—always account for fees, taxes, liquidity, and personal horizon.",
          "concept": "Estimation error in means μᵢ is far larger than in variances σᵢ². Correlations also jump toward +1 in crises, making stressed variance checks and simple diversification caps essential.",
          "vocabulary": [
            {
              "term": "Correlation regime shift",
              "meaning": "Assets that seemed uncorrelated in calm times suddenly moving together in a crisis."
            }
          ],
          "sections": [
            {
              "heading": "Stress test ρ → +0.8",
              "explanation": "Recompute portfolio risk assuming correlations jump sharply upward."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If two assets have ρ = 0 in calm years and ρ = 0.8 in crises, what happens to portfolio diversification during a crisis?",
              "reasoning": [
                "The middle cross-term 2w₁w₂ρσ₁σ₂ jumps dramatically!"
              ],
              "answer": "Diversification weakens sharply right when you need it most.",
              "interpretation": "Size risk buffers for stressed correlation, not calm averages."
            }
          ],
          "guidedPractice": {
            "prompt": "Why do simple equal-weight rules often compete surprisingly well with complex optimizers out-of-sample?",
            "hints": [
              "Think about noisy return estimates."
            ],
            "solution": [
              "Equal weights avoid chasing noisy estimated means and extreme concentrations."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which input is usually MOST sensitive to estimation error in mean-variance optimization?",
              "options": [
                "Sample expected returns (μ)",
                "Weights summing to 1",
                "The number 2 in 2w₁w₂",
                "Number of assets"
              ],
              "answer": 0,
              "explanation": "Small errors in expected returns cause huge unstable swings in optimized weights."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Calm-period correlations stay constant forever.",
              "correction": "Correlations often surge during stress events."
            }
          ],
          "summary": [
            "Stress correlations upward; watch estimation error in expected returns."
          ],
          "masteryChecklist": [
            "I understand correlation shifts and why return estimation error destabilizes optimizers."
          ],
          "labConnections": [
            "Portfolio Lab",
            "Risk Lab"
          ],
          "derivation": [
            "The middle cross-term 2w₁w₂ρσ₁σ₂ jumps dramatically!"
          ],
          "worked": {
            "question": "If two assets have ρ = 0 in calm years and ρ = 0.8 in crises, what happens to portfolio diversification during a crisis?",
            "steps": [
              "The middle cross-term 2w₁w₂ρσ₁σ₂ jumps dramatically!"
            ],
            "answer": "Diversification weakens sharply right when you need it most."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which input is usually MOST sensitive to estimation error in mean-variance optimization?",
            "answer": 0,
            "explanation": "Small errors in expected returns cause huge unstable swings in optimized weights.",
            "options": [
              "Sample expected returns (μ)",
              "Weights summing to 1",
              "The number 2 in 2w₁w₂",
              "Number of assets"
            ]
          },
          "pitfall": "Common mistake: Calm-period correlations stay constant forever. Correction: Correlations often surge during stress events."
        }
      ],
      "conceptMap": [
        "Weighted Return -> Portfolio Variance & Covariance -> Min-Variance Weight w* -> Efficient Frontier -> Correlation Shifts & Model Risk"
      ],
      "glossary": [
        {
          "term": "Covariance",
          "meaning": "Measure of how two returns co-move: ρ·σ₁·σ₂."
        },
        {
          "term": "Efficient frontier",
          "meaning": "Non-dominated risk-return combinations."
        }
      ],
      "notationSheet": [
        {
          "symbol": "w₁*",
          "meaning": "Two-asset minimum-variance weight in Asset 1"
        },
        {
          "symbol": "ρ",
          "meaning": "Correlation (−1 to +1)"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "number",
          "prompt": "With cov = 0, σ₁² = 10, σ₂² = 10, what is the minimum-variance weight w₁*?",
          "answer": 0.5,
          "tolerance": 0.01,
          "explanation": "10 / (10 + 10) = 0.50."
        }
      ],
      "caseStudy": {
        "title": "Diversifying a small agency's client revenue",
        "scenario": "Combining seasonal tourism clients with year-round local services.",
        "analysis": "Negative correlation between client cycles drops revenue volatility sharply—even with identical average monthly revenue.",
        "takeaway": "Diversification math applies to businesses and suppliers, not just stocks."
      },
      "bridge": "Finish the full STRATOS curriculum in `deep-strategy` to unite every model into coherent execution."
    },
    {
      "id": "deep-strategy",
      "path": "deep",
      "level": "Level C — Advanced applications",
      "title": "Strategy design, adversarial review and execution",
      "intro": "Unite every model in STRATOS into practical strategy—diagnosis before goals, guiding policy and coherence, red teams and pre-mortems, real options, contingencies and live decision records.",
      "prerequisites": "Complete `starter-thinking`, `starter-time`, `deep-games` and `deep-robust`.",
      "prerequisiteIds": [
        "starter-thinking",
        "starter-time",
        "deep-games",
        "deep-robust"
      ],
      "requiredKnowledge": [
        "Choices/goals/constraints",
        "Strategic reactions",
        "Scenarios and adaptive triggers"
      ],
      "whyThisComesNext": "Abstract models only create value when stitched together into clear choices, tested against smart adversaries, and monitored in real life.",
      "outcomes": [
        "Separate real diagnosis from wishful goals and slogans",
        "Build strategy coherence across diagnosis, guiding policy, and actions",
        "Run red-team reviews and pre-mortems before committing capital",
        "Design staged contingencies and real options for high uncertainty",
        "Write a structured decision record with triggers and review dates"
      ],
      "nextCourseIds": [],
      "units": [
        {
          "id": "deep-strategy-01",
          "title": "Diagnosis before goals and initiatives",
          "objective": "Identify the single hardest obstacle (the crux) before listing goals or projects.",
          "whyItMatters": "A list of nice goals ('grow 30%!') with no diagnosis of *what is blocking you* is just a wish list, not a strategy.",
          "prerequisiteConcepts": [
            "starter-thinking-02: Precise questions"
          ],
          "intuition": "A doctor examines symptoms and diagnoses the illness *before* writing a prescription. Strategy starts the exact same way.",
          "analogy": "Finding which leaking hole is sinking the boat before arguing about paint colors.",
          "analogyLimit": "A diagnosis is still a hypothesis—verify it with evidence, not just intuition.",
          "concept": "Rumelt's Strategy Kernel begins with a crisp Diagnosis identifying the core challenge, bottleneck, or opportunity explaining what really matters right now.",
          "vocabulary": [
            {
              "term": "Diagnosis",
              "meaning": "Plain-language explanation of the central challenge or bottleneck shaping the situation."
            }
          ],
          "sections": [
            {
              "heading": "Bad strategy hides behind fluff",
              "explanation": "Replace buzzwords like 'world-class synergy' with the concrete constraint you must actually overcome."
            }
          ],
          "workedExamples": [            {
              "level": "introductory",
              "question": "Compare: (a) 'Be the #1 café in town!'; (b) 'Morning commuters skip us because line waits exceed 7 minutes during 7:30–8:30 AM.'",
              "reasoning": [
                "(a) is a slogan. (b) diagnoses the exact bottleneck causing lost sales."
              ],
              "answer": "(b) is a true diagnosis.",
              "interpretation": "Now every action can target cutting peak morning wait times."
            }
          ],
          "guidedPractice": {
            "prompt": "Turn 'We need better marketing' into a specific diagnosis.",
            "hints": [
              "Where are customers actually dropping off?"
            ],
            "solution": [
              "'Visitors reach our checkout page but 70% abandon when shipping fees appear unexpectedly.'"
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Which statement is a real strategic DIAGNOSIS?",
              "options": [
                "Increase revenue by 50% next year",
                "Become an innovative market leader",
                "Our delivery van sits empty returning north, raising unit cost 35% above rivals",
                "Maximize stakeholder synergy"
              ],
              "answer": 2,
              "explanation": "It pinpoints the specific structural cause creating the disadvantage."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Goals alone count as strategy.",
              "correction": "Goals say *what you want*; strategy explains *how you overcome the core obstacle*."
            }
          ],
          "summary": [
            "Always diagnose the real bottleneck before writing goals or initiatives."
          ],
          "masteryChecklist": [
            "I can spot slogans vs real diagnoses immediately."
          ],
          "labConnections": [
            "Strategy Workbench"
          ],
          "derivation": [
            "(a) is a slogan. (b) diagnoses the exact bottleneck causing lost sales."
          ],
          "worked": {
            "question": "Compare: (a) 'Be the #1 café in town!'; (b) 'Morning commuters skip us because line waits exceed 7 minutes during 7:30–8:30 AM.'",
            "steps": [
              "(a) is a slogan. (b) diagnoses the exact bottleneck causing lost sales."
            ],
            "answer": "(b) is a true diagnosis."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Which statement is a real strategic DIAGNOSIS?",
            "answer": 2,
            "explanation": "It pinpoints the specific structural cause creating the disadvantage.",
            "options": [
              "Increase revenue by 50% next year",
              "Become an innovative market leader",
              "Our delivery van sits empty returning north, raising unit cost 35% above rivals",
              "Maximize stakeholder synergy"
            ]
          },
          "pitfall": "Common mistake: Goals alone count as strategy. Correction: Goals say *what you want*; strategy explains *how you overcome the core obstacle*."
        },
        {
          "id": "deep-strategy-02",
          "title": "Guiding policy, trade-offs and coherence",
          "objective": "Link Diagnosis → Guiding Policy → Coherent Actions, including explicitly naming what you choose NOT to do.",
          "whyItMatters": "If your plan says 'yes' to every project, you have zero focus—trade-offs give a strategy real bite.",
          "prerequisiteConcepts": [
            "deep-strategy-01: Diagnosis"
          ],
          "intuition": "A guiding policy is a compass rule ('focus strictly on fast grab-and-go morning orders, no sit-down brunch') that aligns every concrete step afterward.",
          "analogy": "Rowers pulling in the exact same direction beats 10 strong rowers pulling opposite ways.",
          "analogyLimit": "A tight guiding policy works only if the underlying diagnosis is accurate.",
          "concept": "Good strategy has three aligned pieces: Diagnosis (the challenge), Guiding Policy (overall approach + deliberate trade-offs), and Coherent Actions (steps that reinforce one another).",
          "vocabulary": [
            {
              "term": "Guiding policy",
              "meaning": "An overall approach directing choices and specifying what you will NOT do."
            },
            {
              "term": "Strategic coherence",
              "meaning": "Actions reinforce the same guiding policy rather than pulling against each other."
            }
          ],
          "sections": [
            {
              "heading": "Name the sacrifice",
              "explanation": "A strong guiding policy always says what you are giving up (e.g., slower custom orders) to win at what matters most (fast morning turnaround)."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "If the guiding policy is 'ultra-fast 2-minute commuter coffee', which action conflicts: (a) pre-packaged pastries, (b) 20-minute cooked omelettes?",
              "reasoning": [
                "Cooked omelettes clog the kitchen and destroy the 2-minute promise."
              ],
              "answer": "(b) conflicts—drop it!",
              "interpretation": "Coherence protects focus."
            }
          ],
          "guidedPractice": {
            "prompt": "Give one trade-off required by a low-cost airline strategy.",
            "hints": [
              "What comforts do they omit?"
            ],
            "solution": [
              "No free checked bags, tight seat pitch, point-to-point routes instead of luxury hubs."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What does 'strategic coherence' mean?",
              "options": [
                "Doing everything competitors do",
                "Ensuring concrete actions reinforce the guiding policy and accept clear trade-offs",
                "Keeping plans secret from your own team",
                "Avoiding any written constraints"
              ],
              "answer": 1,
              "explanation": "Coherent actions pull in the same direction instead of fighting each other."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Saying 'yes' to every opportunity makes a strategy safer.",
              "correction": "Spreading resources thinly weakens your core advantage."
            }
          ],
          "summary": [
            "Diagnosis -> Guiding Policy (with trade-offs) -> Coherent Actions."
          ],
          "masteryChecklist": [
            "I can test whether proposed actions reinforce or contradict a guiding policy."
          ],
          "labConnections": [
            "Strategy Workbench"
          ],
          "derivation": [
            "Cooked omelettes clog the kitchen and destroy the 2-minute promise."
          ],
          "worked": {
            "question": "If the guiding policy is 'ultra-fast 2-minute commuter coffee', which action conflicts: (a) pre-packaged pastries, (b) 20-minute cooked omelettes?",
            "steps": [
              "Cooked omelettes clog the kitchen and destroy the 2-minute promise."
            ],
            "answer": "(b) conflicts—drop it!"
          },
          "exercise": {
            "type": "choice",
            "prompt": "What does 'strategic coherence' mean?",
            "answer": 1,
            "explanation": "Coherent actions pull in the same direction instead of fighting each other.",
            "options": [
              "Doing everything competitors do",
              "Ensuring concrete actions reinforce the guiding policy and accept clear trade-offs",
              "Keeping plans secret from your own team",
              "Avoiding any written constraints"
            ]
          },
          "pitfall": "Common mistake: Saying 'yes' to every opportunity makes a strategy safer. Correction: Spreading resources thinly weakens your core advantage."
        },
        {
          "id": "deep-strategy-03",
          "title": "Red teams, adversaries and pre-mortems",
          "objective": "Run a structured pre-mortem and adversarial red-team review to expose hidden failures *before* launching.",
          "whyItMatters": "Inside optimism hides obvious weaknesses. Imagining that your plan *already failed* frees everyone to spot real risks honestly.",
          "prerequisiteConcepts": [
            "deep-games-03: Best responses",
            "deep-behavior-05: Debiasing"
          ],
          "intuition": "Ask the room: 'It is 12 months from now and this launch failed badly. Write down the 3 most likely reasons it failed!' Then ask: 'If I were a smart competitor, how would I attack this plan?'",
          "analogy": "Crash-testing a car prototype before selling it to drivers.",
          "analogyLimit": "A pre-mortem catches plausible blind spots—it doesn't mean cancelling every bold plan.",
          "concept": "A pre-mortem uses prospective hindsight (assume failure already happened) to surface weak assumptions. Red-teaming assigns someone to think like an intelligent competitor or critic exploiting your plan's vulnerabilities.",
          "vocabulary": [
            {
              "term": "Pre-mortem",
              "meaning": "Exercise imagining a plan has already failed and listing plausible causes beforehand."
            },
            {
              "term": "Red team",
              "meaning": "Independent reviewer attacking a plan from a rival's or skeptic's viewpoint."
            }
          ],
          "sections": [
            {
              "heading": "Convert each threat to a fix or monitor",
              "explanation": "For each top failure mode found, either fix it now, hedge it, or turn it into a monitored signpost."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "You plan to underprice a rival by 15%. What does a red team ask first?",
              "reasoning": [
                "What is the rival's best response? Probably matching your cut—triggering a destructive price war!"
              ],
              "answer": "Simulate rival retaliation before cutting prices.",
              "interpretation": "Game-theory thinking prevents walking blindly into a Prisoner's Dilemma."
            }
          ],
          "guidedPractice": {
            "prompt": "Why does 'assume we already failed' work better than asking 'could anything go wrong?'",
            "hints": [
              "Think about social safety and vivid reasoning."
            ],
            "solution": [
              "It legitimizes skepticism and breaks groupthink immediately."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "What is the purpose of a pre-mortem?",
              "options": [
                "To assign blame after a project fails",
                "To imagine failure *before* launching so you can uncover hidden risks while you can still fix them",
                "To prove a plan has zero risk",
                "To replace budgets"
              ],
              "answer": 1,
              "explanation": "Pre-mortems surface failure modes early when changes are still cheap."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Critiquing a plan means being negative or disloyal.",
              "correction": "Early honest critique saves time, money, and reputation."
            }
          ],
          "summary": [
            "Red team = think like a rival; Pre-mortem = assume failure and work backward."
          ],
          "masteryChecklist": [
            "I can run a 10-minute pre-mortem on any major plan."
          ],
          "labConnections": [
            "Strategy Workbench",
            "Game Lab"
          ],
          "derivation": [
            "What is the rival's best response? Probably matching your cut—triggering a destructive price war!"
          ],
          "worked": {
            "question": "You plan to underprice a rival by 15%. What does a red team ask first?",
            "steps": [
              "What is the rival's best response? Probably matching your cut—triggering a destructive price war!"
            ],
            "answer": "Simulate rival retaliation before cutting prices."
          },
          "exercise": {
            "type": "choice",
            "prompt": "What is the purpose of a pre-mortem?",
            "answer": 1,
            "explanation": "Pre-mortems surface failure modes early when changes are still cheap.",
            "options": [
              "To assign blame after a project fails",
              "To imagine failure *before* launching so you can uncover hidden risks while you can still fix them",
              "To prove a plan has zero risk",
              "To replace budgets"
            ]
          },
          "pitfall": "Common mistake: Critiquing a plan means being negative or disloyal. Correction: Early honest critique saves time, money, and reputation."
        },
        {
          "id": "deep-strategy-04",
          "title": "Scenarios, contingencies and real options",
          "objective": "Value and design real options—the right, without the obligation, to expand, pivot, or stop as uncertainty resolves.",
          "whyItMatters": "In deep uncertainty, flexibility itself has huge value. Staging small experiments buys learning before big irreversible bets.",
          "prerequisiteConcepts": [
            "deep-robust-05: Adaptive strategies",
            "deep-decision-05: Value of information"
          ],
          "intuition": "Paying a small refundable deposit to hold a storefront for 30 days while testing street traffic is a **real option**: you gain the upside if traffic is strong, and cap your loss at the deposit if traffic is dead!",
          "analogy": "Buying a refundable ticket when you're not sure if the meeting will happen.",
          "analogyLimit": "Don't stay stuck in 'pilot mode' forever—set clear go/no-go dates.",
          "concept": "A real option gives decision-makers asymmetric flexibility (scale up if good, stop if bad). Stage investments at decision gates tied to observable milestones.",
          "vocabulary": [
            {
              "term": "Real option",
              "meaning": "Right (not obligation) to take a future action—expand, delay, pivot, or exit—after learning more."
            }
          ],
          "sections": [
            {
              "heading": "Reversible vs Irreversible doors",
              "explanation": "Move fast on cheap reversible experiments; slow down and stage irreversible capital commitments."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "Compare paying 2M DZD upfront for a machine vs. renting it for 3 months at 150k DZD/mo with option to buy.",
              "reasoning": [
                "If demand crashes in month 2, owning locks in a huge loss; renting caps your loss while preserving full upside if demand booms."
              ],
              "answer": "Rent-with-option-to-buy creates a valuable real option.",
              "interpretation": "Worth paying slightly more when demand is highly uncertain."
            }
          ],
          "guidedPractice": {
            "prompt": "Why do real options lose value if you have *zero* uncertainty?",
            "hints": [
              "Would you ever change course?"
            ],
            "solution": [
              "If the future is already known, flexibility adds zero extra value."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "When is paying extra for a 'real option' (like a staged pilot or flexible lease) MOST valuable?",
              "options": [
                "When the future is 100% certain",
                "When uncertainty is high AND irreversible commitment would be costly if wrong",
                "When the option costs more than the entire upside",
                "Never"
              ],
              "answer": 1,
              "explanation": "Options shine under high uncertainty with expensive irreversible mistakes."
            }
          ],
          "misconceptions": [
            {
              "misconception": "Real options always mean delaying forever.",
              "correction": "Pair every option with a clear decision date and trigger threshold."
            }
          ],
          "summary": [
            "High uncertainty + irreversible cost => stage with real options."
          ],
          "masteryChecklist": [
            "I can structure a big decision into a reversible pilot + decision gate."
          ],
          "labConnections": [
            "Strategy Workbench",
            "Robustness Lab"
          ],
          "derivation": [
            "If demand crashes in month 2, owning locks in a huge loss; renting caps your loss while preserving full upside if demand booms."
          ],
          "worked": {
            "question": "Compare paying 2M DZD upfront for a machine vs. renting it for 3 months at 150k DZD/mo with option to buy.",
            "steps": [
              "If demand crashes in month 2, owning locks in a huge loss; renting caps your loss while preserving full upside if demand booms."
            ],
            "answer": "Rent-with-option-to-buy creates a valuable real option."
          },
          "exercise": {
            "type": "choice",
            "prompt": "When is paying extra for a 'real option' (like a staged pilot or flexible lease) MOST valuable?",
            "answer": 1,
            "explanation": "Options shine under high uncertainty with expensive irreversible mistakes.",
            "options": [
              "When the future is 100% certain",
              "When uncertainty is high AND irreversible commitment would be costly if wrong",
              "When the option costs more than the entire upside",
              "Never"
            ]
          },
          "pitfall": "Common mistake: Real options always mean delaying forever. Correction: Pair every option with a clear decision date and trigger threshold."
        },
        {
          "id": "deep-strategy-05",
          "title": "Decision records, workbenches and monitoring",
          "objective": "Write a concise one-page Decision Record capturing context, options, reasoning, assumptions, triggers and review date.",
          "whyItMatters": "A written decision record closes the learning loop across the whole STRATOS curriculum—so six months later you know *why* you chose, not just what happened.",
          "prerequisiteConcepts": [
            "deep-strategy-01 to 04",
            "deep-forecast-05: Review loops"
          ],
          "intuition": "Think of it as a ship's logbook for major choices: date, options compared, key probabilities/assumptions, trigger to pivot, and scheduled review date.",
          "analogy": "Flight recorder preserving what the pilot saw *before* the outcome.",
          "analogyLimit": "Keep records short (1 page) so people actually write and re-read them.",
          "concept": "A Decision Record logs: (1) Decision question, (2) Options considered, (3) Evidence & key assumptions, (4) Models/criteria used, (5) Chosen option & trade-off, (6) Signposts/kill-triggers, (7) Review date.",
          "vocabulary": [
            {
              "term": "Decision record",
              "meaning": "Short timestamped log documenting why a choice was made and when to review it."
            }
          ],
          "sections": [
            {
              "heading": "Close the loop",
              "explanation": "When the review date arrives, compare actual events against your recorded assumptions and forecast probabilities—turning every decision into compounding skill."
            }
          ],
          "workedExamples": [
            {
              "level": "introductory",
              "question": "What single field turns a static memo into an adaptive management tool?",
              "reasoning": [
                "Explicit signposts/triggers paired with a scheduled review date."
              ],
              "answer": "Triggers + review date.",
              "interpretation": "Ensures assumptions get checked instead of forgotten."
            }
          ],
          "guidedPractice": {
            "prompt": "Name 4 items that belong in any one-page Decision Record.",
            "hints": [
              "Think Question, Options, Assumptions, Trigger."
            ],
            "solution": [
              "Decision question, options compared, core assumptions/probabilities, and review date with triggers."
            ]
          },
          "exercises": [
            {
              "type": "choice",
              "prompt": "Why should you write a Decision Record *before* seeing the outcome?",
              "options": [
                "To make the project look bureaucratic",
                "To prevent hindsight bias and preserve honest reasoning for later learning",
                "To guarantee the choice succeeds",
                "To avoid discussing trade-offs"
              ],
              "answer": 1,
              "explanation": "Capturing reasoning beforehand prevents rewriting history after the result arrives."
            }
          ],
          "misconceptions": [
            {
              "misconception": "A decision framework guarantees success.",
              "correction": "It improves process quality, exposes risks early, and speeds learning—real life still carries uncertainty."
            }
          ],
          "summary": [
            "One-page Decision Record = Question, Options, Assumptions, Choice, Triggers, Review Date."
          ],
          "masteryChecklist": [
            "I can create a complete 1-page Decision Record inside the STRATOS Workbench."
          ],
          "labConnections": [
            "Strategy Workbench"
          ],
          "derivation": [
            "Explicit signposts/triggers paired with a scheduled review date."
          ],
          "worked": {
            "question": "What single field turns a static memo into an adaptive management tool?",
            "steps": [
              "Explicit signposts/triggers paired with a scheduled review date."
            ],
            "answer": "Triggers + review date."
          },
          "exercise": {
            "type": "choice",
            "prompt": "Why should you write a Decision Record *before* seeing the outcome?",
            "answer": 1,
            "explanation": "Capturing reasoning beforehand prevents rewriting history after the result arrives.",
            "options": [
              "To make the project look bureaucratic",
              "To prevent hindsight bias and preserve honest reasoning for later learning",
              "To guarantee the choice succeeds",
              "To avoid discussing trade-offs"
            ]
          },
          "pitfall": "Common mistake: A decision framework guarantees success. Correction: It improves process quality, exposes risks early, and speeds learning—real life still carries uncertainty."
        }
      ],
      "conceptMap": [
        "Diagnosis -> Guiding Policy & Coherence -> Red Team & Pre-Mortem -> Real Options & Contingencies -> Decision Records & Monitoring"
      ],
      "glossary": [
        {
          "term": "Guiding policy",
          "meaning": "Coherent approach including explicit trade-offs."
        },
        {
          "term": "Decision record",
          "meaning": "Timestamped one-page log of choice, assumptions, triggers, and review date."
        }
      ],
      "notationSheet": [
        {
          "symbol": "STRATOS",
          "meaning": "Unified decision-science workbench linking all 26 courses"
        }
      ],
      "cumulativeAssessment": [
        {
          "type": "choice",
          "prompt": "Which sequence represents a coherent strategy workflow?",
          "options": [
            "Slogans -> Random projects -> Hope for the best",
            "Diagnosis -> Guiding Policy & Trade-offs -> Coherent Actions -> Pre-mortem & Triggers -> Decision Record",
            "Skip diagnosis -> Optimize one point forecast -> Never review"
          ],
          "answer": 1,
          "explanation": "Good strategy starts with diagnosis, enforces coherence, stress-tests failures, and tracks live triggers."
        }
      ],
      "caseStudy": {
        "title": "Launching a second delivery hub safely",
        "scenario": "A local delivery firm faces uncertain regional demand and an entrenched rival.",
        "analysis": "Diagnosis: high return-trip empty miles. Guiding policy: partner drop-off hubs first. Pre-mortem flags rival price cut. Real option: 90-day pilot with explicit order-volume trigger. Decision record logs review date.",
        "takeaway": "Every course in STRATOS—thinking, probability, games, optimization, causality, robustness, forecasting—feeds directly into one coherent real-world decision."
      },
      "bridge": "Congratulations! You have completed the entire STRATOS curriculum from absolute zero to strategy synthesis. Return to any STRATOS laboratory or Workbench whenever you analyze a real decision."
    }
  ]
};

// Compatibility alias for older STRATOS modules.
window.StratosBeginnerCourses = window.StratosCourseContent.beginnerCourses;
