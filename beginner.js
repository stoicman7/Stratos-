/* STRATOS beginner pathway: plain-language prerequisites for the formal theory school. */
window.StratosBeginnerCourses = [
  {
    "id": "starter-thinking",
    "path": "beginner",
    "level": "BEGINNER · START HERE",
    "title": "Thinking clearly: how to turn a real problem into a model",
    "intro": "Learn the basic language of decision science using ordinary situations. No mathematics or previous knowledge required.",
    "prerequisites": "None. This course assumes you are starting from zero.",
    "outcomes": [
      "Turn a vague problem into a precise question.",
      "Separate choices, goals, constraints, outcomes and uncertainty.",
      "Tell measured facts apart from assumptions.",
      "Build and explain a simple decision model."
    ],
    "units": [
      {
        "title": "What is a model, and why do we use one?",
        "concept": "A model is a simplified picture of a real situation. It keeps the parts that matter for a question and leaves out details that do not matter for that question. A map is a model: it does not show every tree or building, but it helps you find a route.",
        "intuition": "A model is not the real world and it is not a machine that knows the future. It is a thinking aid. It makes your reasoning visible so you can inspect it, challenge it and improve it.",
        "analogy": "Imagine planning a trip. You do not need a perfect copy of the whole country. You need the roads, distances, costs and places that matter to your journey. A decision model works in the same way.",
        "derivation": [
          "Start with one question you genuinely need to answer.",
          "Keep only the people, choices, conditions and consequences that affect that question.",
          "Write down what you are simplifying or leaving out.",
          "Use the model to compare possibilities, then check whether its assumptions are reasonable."
        ],
        "worked": {
          "question": "You are choosing between two internet plans. What should a useful first model include?",
          "steps": [
            "The available plans are the choices.",
            "Monthly price and data allowance are consequences that matter to you.",
            "Your expected data use is relevant information.",
            "The colour of the provider's logo is probably irrelevant to this decision."
          ],
          "answer": "A useful model keeps the plans, price, data allowance and your expected use. It ignores details that do not affect your choice."
        },
        "exercise": {
          "type": "choice",
          "prompt": "Which statement best describes a model?",
          "options": [
            "A perfect copy of reality.",
            "A simplified representation built to answer a particular question.",
            "A guarantee that a decision will succeed.",
            "A list of every fact you can find."
          ],
          "answer": 1,
          "explanation": "A model deliberately simplifies reality. Its usefulness depends on whether it retains the details relevant to the question."
        },
        "pitfall": "A model can be useful without being complete. But leaving out something that could change the decision is a serious modeling mistake."
      },
      {
        "title": "Ask a precise question before doing any analysis",
        "concept": "A vague problem creates vague analysis. A precise decision question identifies what must be chosen, who is choosing, and what a good result means. 'I want things to improve' is a wish; 'Which of these two plans gives me reliable service at the lowest acceptable cost?' is a question you can analyze.",
        "intuition": "Before calculating anything, finish this sentence: 'I need to choose ___, because I care most about ___, while respecting ___.' This simple sentence already gives your analysis a direction.",
        "analogy": "A doctor cannot choose a useful test without knowing what question the test is meant to answer. The same is true of a model: the question determines which information matters.",
        "derivation": [
          "Name the decision-maker: the person or group who can choose.",
          "List the choices that are genuinely available now.",
          "State the outcome you want to improve.",
          "Add the conditions that the choice must respect.",
          "Rewrite the problem as one clear question."
        ],
        "worked": {
          "question": "A small shop says, 'We need more profit.' Turn this into a decision question.",
          "steps": [
            "Identify the decision-maker: the shop owner.",
            "List possible choices: change prices, reduce waste, extend opening hours or promote products.",
            "Define the goal: improve monthly profit.",
            "Add constraints: available cash, staff time and customer demand."
          ],
          "answer": "A clearer question is: 'Which affordable change is most likely to improve the shop's monthly profit without making service unacceptable?'"
        },
        "exercise": {
          "type": "choice",
          "prompt": "Which is the clearest decision question?",
          "options": [
            "How can life become better?",
            "Which supplier should we choose to meet the required quality at the lowest reliable cost?",
            "Why is business difficult?",
            "What is the best possible outcome in the universe?"
          ],
          "answer": 1,
          "explanation": "It identifies a concrete choice, a measurable objective and a condition that must be respected."
        },
        "pitfall": "Do not begin by choosing a tool or formula. Begin by defining the decision. The tool comes later."
      },
      {
        "title": "Choices, goals, constraints and consequences",
        "concept": "These four ideas play different roles. A choice is something you can control. A goal is what you want to improve. A constraint is a limit you must obey. A consequence is what happens after a choice is made. Mixing them up makes a model confusing.",
        "intuition": "A goal tells you where you want to go. A constraint tells you which roads are unavailable. A choice is the road you select. A consequence is where that road takes you.",
        "analogy": "For a journey, 'reach the city' is the goal, 'spend no more than 2,000 dinars' is a constraint, 'take the bus or train' are choices, and the arrival time and total cost are consequences.",
        "terms": [
          {
            "term": "Goal",
            "meaning": "What you are trying to improve or achieve."
          },
          {
            "term": "Constraint",
            "meaning": "A limit that a valid choice must respect."
          },
          {
            "term": "Consequence",
            "meaning": "The result produced by a choice."
          }
        ],
        "derivation": [
          "Write the desired result as a goal.",
          "Write every non-negotiable limit as a constraint.",
          "List the actions that remain possible.",
          "For each action, describe what could happen."
        ],
        "worked": {
          "question": "A student wants to travel to university. The budget is 1,500 dinars. Bus costs 800 and takes 50 minutes; taxi costs 1,800 and takes 20 minutes. Identify the four elements.",
          "steps": [
            "Goal: get to university, perhaps balancing cost and time.",
            "Constraint: spend no more than 1,500 dinars.",
            "Choices: bus or taxi.",
            "Consequences: the bus costs 800 and takes 50 minutes; the taxi exceeds the budget."
          ],
          "answer": "Under the budget constraint, the taxi is not a feasible choice even though it is faster."
        },
        "exercise": {
          "type": "choice",
          "prompt": "A company must spend at most 100,000 dinars. What kind of model element is this limit?",
          "options": [
            "A goal.",
            "A constraint.",
            "A consequence.",
            "A probability."
          ],
          "answer": 1,
          "explanation": "A spending ceiling is a constraint: it rules out choices that exceed the allowed budget."
        },
        "pitfall": "A choice that violates a hard constraint is not a valid alternative, even when it looks attractive on another dimension."
      },
      {
        "title": "Facts, assumptions and unknowns",
        "concept": "A fact is supported by an observation or reliable record. An assumption is something you temporarily accept so you can analyze the problem. An unknown is something you do not yet know. Good analysis labels these separately instead of quietly treating guesses as facts.",
        "intuition": "Suppose a café sold 120 coffees last Monday. That may be a recorded fact. Expecting 120 sales next Monday is an assumption or forecast, not a fact. The actual number remains unknown until it happens.",
        "analogy": "Think of a detective's board. Some statements are confirmed by evidence, some are hypotheses, and some questions are still unanswered. A good model keeps those categories visible.",
        "derivation": [
          "Write down each important statement used by the model.",
          "Ask what evidence supports it.",
          "Label unsupported but necessary statements as assumptions.",
          "Identify unknowns that could change the answer.",
          "Test how the conclusion changes when an assumption changes."
        ],
        "worked": {
          "question": "A shop has sold an average of 40 items per day for the last month. The owner predicts 55 per day after advertising. Classify the statements.",
          "steps": [
            "The recorded average of 40 is historical evidence, assuming the records are accurate.",
            "The prediction of 55 is an assumption or forecast.",
            "The actual sales after advertising are still unknown."
          ],
          "answer": "Do not enter 55 into the model as an observed fact. Treat it as a scenario to test."
        },
        "exercise": {
          "type": "choice",
          "prompt": "'Sales will rise by 20% next month because we changed the sign' is best classified as:",
          "options": [
            "A confirmed fact.",
            "An assumption or forecast that needs evidence.",
            "A mathematical identity.",
            "A constraint."
          ],
          "answer": 1,
          "explanation": "It describes a future outcome. It may be plausible, but it has not yet been observed."
        },
        "pitfall": "A spreadsheet can calculate precisely using a poor assumption. Numerical precision does not turn an assumption into evidence."
      },
      {
        "title": "Build your first simple decision model",
        "concept": "A basic model can be a small table. Put the choices in rows, the important consequences in columns, and the evidence or assumptions in the cells. Then compare the choices against your goal and constraints. You do not need advanced mathematics to begin reasoning systematically.",
        "intuition": "The point is not to make a complicated table. The point is to stop relying on a vague feeling and make the reasons for your choice visible.",
        "analogy": "A comparison table is like putting two products side by side in a shop. You can see where each one is better and where it is weaker.",
        "derivation": [
          "Write the decision question at the top.",
          "List only feasible alternatives.",
          "Choose two or three criteria that genuinely matter.",
          "Enter measured values where available and label estimates.",
          "Compare the trade-offs and state what additional information could change the result."
        ],
        "worked": {
          "question": "Two delivery services are available. A costs 500 dinars and usually arrives in 2 days. B costs 400 dinars and usually arrives in 5 days. Delivery must take no more than 3 days. Which is feasible?",
          "steps": [
            "The time limit is a constraint: 3 days maximum.",
            "A takes 2 days, so it satisfies the constraint.",
            "B takes 5 days, so it violates the constraint.",
            "Among the listed options, A is the only feasible one."
          ],
          "answer": "Choose A under the stated requirement. The lower price of B cannot compensate for violating the delivery constraint."
        },
        "exercise": {
          "type": "choice",
          "prompt": "What should you do after a simple model recommends an option?",
          "options": [
            "Assume the model must be correct.",
            "Check the assumptions, evidence and omitted factors that could change the decision.",
            "Add as many variables as possible.",
            "Ignore the result and choose randomly."
          ],
          "answer": 1,
          "explanation": "A model supports judgment; it does not replace checking whether its inputs and simplifications are appropriate."
        },
        "pitfall": "The best alternative in a table is only the best among the alternatives and criteria you included. Always ask what important factor may be missing."
      }
    ]
  },
  {
    "id": "starter-math",
    "path": "beginner",
    "level": "BEGINNER · MATH",
    "title": "Math without fear: the language used in STRATOS",
    "intro": "Learn the arithmetic, percentages, averages, variables, equations and symbols needed to follow the formal courses.",
    "prerequisites": "None. Each idea is introduced from the beginning.",
    "outcomes": [
      "Work with fractions and percentages.",
      "Calculate ordinary and weighted averages.",
      "Understand variables and simple formulas.",
      "Solve basic equations and inequalities.",
      "Read common mathematical notation used in the school."
    ],
    "units": [
      {
        "title": "Fractions, decimals and percentages",
        "concept": "A fraction describes part of a whole. A decimal is another way to write the same amount, and a percentage means 'out of 100'. For example, one half, 0.5 and 50% all describe the same quantity.",
        "intuition": "A percentage is just a convenient way to compare parts of different-sized wholes. 20% means 20 out of every 100, whatever the total happens to be.",
        "analogy": "Imagine a pizza cut into 4 equal slices. One slice is one quarter, or 25% of the pizza.",
        "terms": [
          {
            "term": "Fraction",
            "meaning": "A part of a whole, such as 1/4."
          },
          {
            "term": "Decimal",
            "meaning": "A number written with a decimal point, such as 0.25."
          },
          {
            "term": "Percentage",
            "meaning": "A number expressed per 100, such as 25%."
          }
        ],
        "equation": "percentage amount = total × percentage ÷ 100",
        "equationHelp": "To find 25% of 80, calculate 80 × 25 ÷ 100 = 20.",
        "derivation": [
          "To convert a percentage to a decimal, divide it by 100: 25% = 0.25.",
          "To find a percentage of a number, multiply the number by the decimal.",
          "To convert a decimal to a percentage, multiply by 100.",
          "A percentage increase and a percentage decrease use the original value as their reference."
        ],
        "worked": {
          "question": "What is 15% of 200?",
          "steps": [
            "Write 15% as 0.15.",
            "Multiply 200 by 0.15.",
            "200 × 0.15 = 30."
          ],
          "answer": "15% of 200 is 30."
        },
        "exercise": {
          "type": "number",
          "prompt": "What is 20% of 150?",
          "answer": 30,
          "tolerance": 0,
          "unit": "",
          "explanation": "20% is 0.20. Then 150 × 0.20 = 30."
        },
        "pitfall": "A 20% increase followed by a 20% decrease does not return you to the original value. The second percentage is calculated on the new, larger amount."
      },
      {
        "title": "Averages: what does a typical value mean?",
        "concept": "The ordinary average, also called the arithmetic mean, is the total of the values divided by how many values there are. It gives one summary number, but it can hide large differences between observations.",
        "intuition": "If four people share 100 dinars equally, the average share is 25 dinars. The average is a summary; it does not mean every person actually received 25.",
        "analogy": "Pour four differently sized glasses of water into one container, then divide the water equally among four glasses. The amount in each new glass is the average.",
        "equation": "mean = (value 1 + value 2 + ... + value n) ÷ n",
        "equationHelp": "Add all observations, then divide by the number of observations. The n simply means how many values you have.",
        "derivation": [
          "Count how many observations are present.",
          "Add their values.",
          "Divide the sum by the count.",
          "Look at the original values too: the same average can come from very different distributions."
        ],
        "worked": {
          "question": "A learner scores 10, 14 and 18 on three tests. What is the average score?",
          "steps": [
            "Add the scores: 10 + 14 + 18 = 42.",
            "There are 3 tests.",
            "Divide: 42 ÷ 3 = 14."
          ],
          "answer": "The average score is 14."
        },
        "exercise": {
          "type": "number",
          "prompt": "Find the average of 6, 10 and 14.",
          "answer": 10,
          "tolerance": 0,
          "unit": "",
          "explanation": "(6 + 10 + 14) ÷ 3 = 30 ÷ 3 = 10."
        },
        "pitfall": "The average alone does not tell you how spread out the observations are. Two groups can have the same average and very different levels of variation."
      },
      {
        "title": "Weighted averages: when some values count more",
        "concept": "An ordinary average gives every observation equal importance. A weighted average gives different importance to different values. The weights must be appropriate for the question and should add up to 1, or to 100% when expressed as percentages.",
        "intuition": "If you study for 1 hour for a small quiz and 5 hours for a major exam, treating both assessments as equally important may not represent your final grade. Some values count more than others.",
        "analogy": "Imagine mixing 1 litre of juice with 3 litres of water. The final taste is influenced more by the water because there is more of it. A weighted average works by the same logic.",
        "equation": "weighted average = w1×x1 + w2×x2 + ...",
        "equationHelp": "Each value x is multiplied by its weight w. A weight of 25% is written as 0.25. The weights should sum to 1.",
        "derivation": [
          "Identify each value you want to combine.",
          "Identify how much each value should count.",
          "Convert percentage weights to decimals if needed.",
          "Multiply each value by its weight and add the results."
        ],
        "worked": {
          "question": "A result is 20 for 25% of the total and 40 for 75% of the total. Find the weighted average.",
          "steps": [
            "Convert the weights: 25% = 0.25 and 75% = 0.75.",
            "Multiply: 20 × 0.25 = 5.",
            "Multiply: 40 × 0.75 = 30.",
            "Add: 5 + 30 = 35."
          ],
          "answer": "The weighted average is 35."
        },
        "exercise": {
          "type": "number",
          "prompt": "A value of 10 has weight 0.2 and a value of 30 has weight 0.8. Find the weighted average.",
          "answer": 26,
          "tolerance": 1e-9,
          "unit": "",
          "explanation": "10×0.2 + 30×0.8 = 2 + 24 = 26."
        },
        "pitfall": "Weights should represent a real reason for treating observations differently, such as frequency, quantity or importance in a defined scoring model."
      },
      {
        "title": "Variables: letters that stand for numbers",
        "concept": "A variable is a symbol that represents a number which may change or which is not yet known. In a formula, letters let us describe a relationship without writing a separate sentence for every possible value.",
        "intuition": "Suppose a taxi charges 100 dinars to start plus 30 dinars per kilometre. The total cost changes with the distance. Instead of writing a new calculation for every trip, use x for the distance.",
        "analogy": "A variable is like an empty labelled box. The label tells you what kind of number belongs inside. When you put a number into the box, the formula can be calculated.",
        "equation": "total cost = 100 + 30x",
        "equationHelp": "Here x means the number of kilometres. If x = 4, the total cost is 100 + 30×4 = 220 dinars.",
        "terms": [
          {
            "term": "Variable",
            "meaning": "A symbol whose value can change, often x or n."
          },
          {
            "term": "Constant",
            "meaning": "A fixed number in the formula, such as 100."
          },
          {
            "term": "Formula",
            "meaning": "A rule connecting quantities."
          }
        ],
        "derivation": [
          "Read the sentence and identify what changes.",
          "Give that quantity a symbol, such as x.",
          "Write the fixed amount separately from the amount that depends on x.",
          "Replace the variable with a known number when you want a specific result."
        ],
        "worked": {
          "question": "A service charges 20 dinars plus 5 dinars for each item. Write the cost for 6 items.",
          "steps": [
            "Let n be the number of items.",
            "The cost formula is C = 20 + 5n.",
            "Replace n with 6: C = 20 + 5×6.",
            "C = 20 + 30 = 50."
          ],
          "answer": "The total cost is 50 dinars."
        },
        "exercise": {
          "type": "number",
          "prompt": "Use C = 12 + 4n. What is C when n = 5?",
          "answer": 32,
          "tolerance": 0,
          "unit": "",
          "explanation": "Replace n with 5: C = 12 + 4×5 = 12 + 20 = 32."
        },
        "pitfall": "A variable is not automatically an unknown to solve for. Sometimes it represents a value you choose; sometimes it represents a value you observe."
      },
      {
        "title": "Equations: finding a missing number",
        "concept": "An equation says that two expressions have the same value. Solving an equation means finding the value of the unknown that makes the equality true. Whatever operation you apply to one side must also be applied to the other side.",
        "intuition": "Think of an equation as a balanced scale. If both sides are equal, removing 3 from the left means removing 3 from the right as well. The balance is preserved.",
        "analogy": "If a sealed box plus 3 stones weighs 11 kilograms, the box must weigh 8 kilograms. You remove the same 3 kilograms from the total to reveal what was inside.",
        "equation": "2x + 3 = 11  ⇒  2x = 8  ⇒  x = 4",
        "equationHelp": "First subtract 3 from both sides. Then divide both sides by 2. The unknown is x = 4.",
        "derivation": [
          "Simplify each side if necessary.",
          "Undo addition or subtraction first.",
          "Undo multiplication or division next.",
          "Check the answer by putting it back into the original equation."
        ],
        "worked": {
          "question": "Solve 3x + 4 = 19.",
          "steps": [
            "Subtract 4 from both sides: 3x = 15.",
            "Divide both sides by 3: x = 5.",
            "Check: 3×5 + 4 = 15 + 4 = 19."
          ],
          "answer": "x = 5."
        },
        "exercise": {
          "type": "number",
          "prompt": "Solve 2x + 6 = 16. What is x?",
          "answer": 5,
          "tolerance": 0,
          "unit": "",
          "explanation": "Subtract 6: 2x = 10. Divide by 2: x = 5. Check: 2×5 + 6 = 16."
        },
        "pitfall": "Do not move a term to the other side and change its sign without understanding the operation. Applying the same operation to both sides is the reliable rule."
      },
      {
        "title": "Inequalities, sums and the symbols you will meet",
        "concept": "An inequality compares values using signs such as less than and greater than. A sum symbol means to add a collection of values. Subscripts identify which item or player a number belongs to. These symbols are compact writing, not secret concepts.",
        "intuition": "The statement 'spending must be at most 100' is an inequality: spending ≤ 100. The statement 'add every student's score' is a sum. Formal courses use symbols to write these ideas briefly.",
        "analogy": "A queue with a maximum capacity of 20 has a limit. You can have 18 people or 20, but not 21. That is what a less-than-or-equal-to sign expresses.",
        "equation": "x ≤ 100   means   x is at most 100\nΣ(i=1 to 3) x_i   means   x_1 + x_2 + x_3",
        "equationHelp": "The sign ≤ means 'less than or equal to'. The symbol Σ (sigma) means 'add the listed values'. A subscript such as x_1 means the first value in a collection.",
        "terms": [
          {
            "term": "≤",
            "meaning": "Less than or equal to; 'at most'."
          },
          {
            "term": "≥",
            "meaning": "Greater than or equal to; 'at least'."
          },
          {
            "term": "Σ",
            "meaning": "Add a collection of values."
          },
          {
            "term": "Subscript",
            "meaning": "A small label identifying a particular item, such as x₁ or x₂."
          },
          {
            "term": "arg max",
            "meaning": "The choice or input that gives the largest value, not the largest value itself."
          }
        ],
        "derivation": [
          "Translate everyday limits into inequalities: no more than 10 means ≤ 10.",
          "Read Σ as 'sum' and check which terms are included.",
          "Read a subscript as an index or label, not as multiplication.",
          "When you see arg max, ask: which choice makes the objective as large as possible?"
        ],
        "worked": {
          "question": "A budget is 50 dinars and each notebook costs 8 dinars. What is the maximum whole number of notebooks you can buy?",
          "steps": [
            "The budget condition is 8n ≤ 50.",
            "Six notebooks cost 8×6 = 48.",
            "Seven notebooks cost 8×7 = 56, which is above the budget.",
            "Therefore the largest feasible whole number is 6."
          ],
          "answer": "You can buy at most 6 notebooks."
        },
        "exercise": {
          "type": "number",
          "prompt": "What is the sum 2 + 4 + 6?",
          "answer": 12,
          "tolerance": 0,
          "unit": "",
          "explanation": "The sigma symbol means to add the listed values: 2 + 4 + 6 = 12."
        },
        "pitfall": "The expression arg max x f(x) asks for the x that produces the largest f(x). It does not ask you to report the largest value of f(x)."
      }
    ]
  },
  {
    "id": "starter-probability",
    "path": "beginner",
    "level": "BEGINNER · PROBABILITY",
    "title": "Probability from zero: chance, evidence and Bayes",
    "intro": "Understand uncertainty before meeting expected utility, Bayesian inference, Bayesian games, risk and forecasting.",
    "prerequisites": "No previous probability knowledge. Basic percentages are introduced in the math course.",
    "outcomes": [
      "Understand events and simple probabilities.",
      "Combine simple chances correctly.",
      "Calculate expected outcomes.",
      "Interpret conditional probability.",
      "Understand base rates and Bayes' rule intuitively.",
      "Distinguish independence from correlation."
    ],
    "units": [
      {
        "title": "What probability means",
        "concept": "Probability is a number describing how likely an event is, from 0 (impossible) to 1 (certain). A probability of 0.5 means 50%. It can describe a model of uncertainty or summarize long-run frequencies when a process is repeated under similar conditions.",
        "intuition": "A probability is not a promise. Saying that rain has a 70% chance does not mean it must rain for 70% of the day. It means that, in the model and information available, rain is considered likely.",
        "analogy": "A fair coin has two equally likely outcomes. If you flip it many times, heads should appear about half the time in the long run, though a short run can look uneven.",
        "equation": "0 ≤ P(A) ≤ 1\nP(impossible event) = 0   |   P(certain event) = 1",
        "equationHelp": "P(A) means 'the probability that event A happens'. A value of 0.25 is the same as 25%.",
        "derivation": [
          "Describe the event precisely. For example: 'the next coin flip is heads'.",
          "List the possible outcomes and what counts as the event.",
          "Use the model, data or justified assumptions to assign a probability.",
          "Check that probabilities are between 0 and 1."
        ],
        "worked": {
          "question": "A fair coin is flipped once. What is the probability of heads?",
          "steps": [
            "There are two equally likely outcomes: heads and tails.",
            "One of the two outcomes is heads.",
            "The probability is 1 divided by 2."
          ],
          "answer": "P(heads) = 1/2 = 0.5 = 50%."
        },
        "exercise": {
          "type": "number",
          "prompt": "A fair die has 6 equally likely faces. What is the probability of rolling a 6?",
          "answer": 0.16666666666666666,
          "tolerance": 0.000001,
          "unit": "as a decimal",
          "explanation": "One face out of six gives 1/6 ≈ 0.167."
        },
        "pitfall": "A probability of 90% still leaves a 10% chance that the event will not happen. High probability is not certainty."
      },
      {
        "title": "Events, and how to combine simple chances",
        "concept": "An event is a set of outcomes you care about. Two events are mutually exclusive when they cannot happen at the same time. When events are mutually exclusive, the probability that either happens is the sum of their probabilities.",
        "intuition": "If you roll one die, 'get a 1' and 'get a 6' cannot happen on the same roll. The chance of getting either is the chance of 1 plus the chance of 6.",
        "analogy": "Imagine two doors that cannot both be selected on one attempt. The chance of choosing door A or door B is the sum of the two separate chances.",
        "equation": "If A and B cannot happen together:\nP(A or B) = P(A) + P(B)",
        "equationHelp": "The word 'or' here means A happens, B happens, or either one happens. This simple addition rule requires the events not to overlap.",
        "derivation": [
          "Define each event clearly.",
          "Ask whether the events can happen together.",
          "If they cannot, add their probabilities.",
          "If they can overlap, subtract the overlap so it is not counted twice."
        ],
        "worked": {
          "question": "A ticket wins a small prize with probability 0.3 or a large prize with probability 0.2. The two prize categories cannot occur together. What is the chance of either prize?",
          "steps": [
            "The events are mutually exclusive.",
            "Add the probabilities: 0.3 + 0.2.",
            "The result is 0.5."
          ],
          "answer": "The probability of either prize is 0.5, or 50%."
        },
        "exercise": {
          "type": "number",
          "prompt": "Events A and B cannot happen together. P(A)=0.1 and P(B)=0.4. What is P(A or B)?",
          "answer": 0.5,
          "tolerance": 0.000001,
          "unit": "as a decimal",
          "explanation": "Because the events are mutually exclusive, add them: 0.1 + 0.4 = 0.5."
        },
        "pitfall": "Do not add probabilities when events can overlap unless you subtract the overlap. Otherwise you count some outcomes twice."
      },
      {
        "title": "Expected value: the average result of uncertainty",
        "concept": "Expected value is the probability-weighted average of possible results. It describes the average outcome you would expect over many repetitions under the same probabilities. It does not tell you exactly what will happen on one attempt.",
        "intuition": "A game that pays 100 dinars with probability 0.3 and nothing with probability 0.7 has an expected payoff of 30 dinars. You will not necessarily receive 30 on one play; 30 is the average across many identical plays.",
        "analogy": "If a basket contains 3 red balls and 7 blue balls, the average colour is not a real ball. Expected value is also a weighted summary, not necessarily an outcome that can occur.",
        "equation": "expected value = Σ (probability × outcome)",
        "equationHelp": "For every possible outcome, multiply its value by its probability, then add all those products. The probabilities should cover all possible outcomes.",
        "derivation": [
          "List every possible outcome.",
          "Assign a probability to each outcome.",
          "Multiply each outcome by its probability.",
          "Add the products to obtain the expected value."
        ],
        "worked": {
          "question": "You receive 100 dinars with probability 0.3 and 0 dinars with probability 0.7. What is the expected payoff?",
          "steps": [
            "100 × 0.3 = 30.",
            "0 × 0.7 = 0.",
            "Add: 30 + 0 = 30."
          ],
          "answer": "The expected payoff is 30 dinars per play."
        },
        "exercise": {
          "type": "number",
          "prompt": "A lottery pays 10 points with probability 0.2 and 0 points with probability 0.8. What is its expected payoff?",
          "answer": 2,
          "tolerance": 0,
          "unit": "points",
          "explanation": "10×0.2 + 0×0.8 = 2 + 0 = 2."
        },
        "pitfall": "Expected value is not the same as a guaranteed result, and it does not by itself express how much risk someone is willing to accept."
      },
      {
        "title": "Conditional probability: what changes after new information?",
        "concept": "Conditional probability asks how likely A is when you already know that B has happened. It is written P(A|B), read 'the probability of A given B'. The group you are considering changes: you look only at cases where B is true.",
        "intuition": "Suppose 3 out of 10 adults in a group own a bicycle. The probability that a randomly selected person owns a bicycle, given that the person is an adult in this group, is 3 out of 10.",
        "analogy": "Imagine a box with 100 cards. You first learn that the card is blue, so you set aside all non-blue cards. Now you ask what fraction of the remaining blue cards have a star. The condition narrows the group.",
        "equation": "P(A | B) = P(A and B) ÷ P(B), provided P(B) > 0",
        "equationHelp": "The vertical bar means 'given'. The denominator is the probability of the condition B, because you are now looking only within the B group.",
        "derivation": [
          "Identify the new information B.",
          "Restrict attention to cases where B is true.",
          "Within that smaller group, count how often A is also true.",
          "Divide the number of A-and-B cases by the number of B cases."
        ],
        "worked": {
          "question": "In a group of 30 people, 10 are adults. Of those 10 adults, 3 own a bicycle. What is the probability of bicycle ownership given that the person is an adult?",
          "steps": [
            "The condition is 'the person is an adult'.",
            "Only the 10 adults remain in the group.",
            "Three of those 10 own a bicycle.",
            "3 ÷ 10 = 0.3."
          ],
          "answer": "P(bicycle | adult) = 0.3, or 30%."
        },
        "exercise": {
          "type": "number",
          "prompt": "Among 20 people who passed an exam, 12 studied every day. What is the probability that a person studied every day given that they passed?",
          "answer": 0.6,
          "tolerance": 0.000001,
          "unit": "as a decimal",
          "explanation": "Look only at the 20 people who passed. Twelve of them studied every day, so 12 ÷ 20 = 0.6."
        },
        "pitfall": "P(A given B) is generally not the same as P(B given A). Reversing the condition is one of the most common probability errors."
      },
      {
        "title": "Base rates and Bayes: why the starting frequency matters",
        "concept": "Bayes' rule updates a starting probability using new evidence. The starting probability is called the prior or base rate. The evidence matters, but so does how common the event was before the evidence arrived.",
        "intuition": "A test can be quite accurate and still produce many false alarms when the condition being tested for is rare. You must ask both 'How often does the test detect a real case?' and 'How common are real cases in the first place?'",
        "analogy": "Imagine looking for one rare red marble in a huge box of mostly blue marbles. A detector that sometimes mistakes blue marbles for red may produce many false alarms simply because there are so many blue marbles.",
        "equation": "Bayes' rule:\nP(A | B) = P(B | A) × P(A) ÷ P(B)",
        "equationHelp": "P(A) is the starting chance of A. P(B|A) describes how often the evidence appears when A is true. P(A|B) is the updated chance after seeing the evidence.",
        "derivation": [
          "Start with the base rate of the event.",
          "Ask how likely the evidence is when the event is real.",
          "Also ask how often the same evidence appears when the event is not real.",
          "Compare the true-positive cases with all cases producing the evidence.",
          "Update the probability instead of looking only at test accuracy."
        ],
        "worked": {
          "question": "A condition affects 1% of people. A test is positive for 90% of people with the condition and also positive for 5% of people without it. Roughly what fraction of positive results are true cases?",
          "steps": [
            "Imagine testing 10,000 people. About 100 have the condition; 90 of them test positive.",
            "About 9,900 do not have it; 5% of them, or 495, test positive by mistake.",
            "There are 90 + 495 = 585 positive results.",
            "True cases are 90 of those 585: 90 ÷ 585 ≈ 0.154."
          ],
          "answer": "About 15% of positive results are true cases. This shows why the base rate matters."
        },
        "exercise": {
          "type": "choice",
          "prompt": "A rare event has a very low starting probability. New evidence is imperfect and sometimes appears when the event is absent. What should you consider before concluding that the event is likely?",
          "options": [
            "Only the accuracy figure shown in the report.",
            "The starting frequency and how often the evidence occurs both with and without the event.",
            "Only the most recent observation.",
            "The fact that evidence was observed means the event is certain."
          ],
          "answer": 1,
          "explanation": "Bayesian updating combines the prior/base rate with the likelihood of the evidence under both possibilities."
        },
        "pitfall": "Do not confuse '90% of people with the condition test positive' with '90% of positive tests are true'. Those are different conditional probabilities."
      },
      {
        "title": "Independence, dependence and correlation",
        "concept": "Two events are independent when knowing that one happened does not change the probability of the other. They are dependent when that information does change the probability. Correlation describes a pattern of association between variables; it does not, by itself, prove that one causes the other.",
        "intuition": "For two fair coin flips, the first result does not change the chance of heads on the second. But rain today and a wet road today are connected: knowing it rained changes the chance that the road is wet.",
        "analogy": "Two separate light switches can operate independently. Two gears connected together cannot move independently because the movement of one affects the other.",
        "equation": "For independent A and B:\nP(A and B) = P(A) × P(B)",
        "equationHelp": "If two independent events each have probability 0.5, the chance that both happen is 0.5 × 0.5 = 0.25.",
        "derivation": [
          "Ask whether learning about one event changes the probability of the other.",
          "If it does not, independence may be a suitable assumption.",
          "For independent events, multiply probabilities to find the chance that both happen.",
          "For real data, inspect the source of the association before making a causal claim."
        ],
        "worked": {
          "question": "Two independent fair coins are flipped. What is the probability that both show heads?",
          "steps": [
            "The probability of heads on the first coin is 0.5.",
            "The probability of heads on the second coin is also 0.5.",
            "The flips are independent, so multiply: 0.5 × 0.5 = 0.25."
          ],
          "answer": "The probability of two heads is 0.25, or 25%."
        },
        "exercise": {
          "type": "number",
          "prompt": "A and B are independent. P(A)=0.2 and P(B)=0.5. What is P(A and B)?",
          "answer": 0.1,
          "tolerance": 0.000001,
          "unit": "as a decimal",
          "explanation": "For independent events, multiply: 0.2 × 0.5 = 0.1."
        },
        "pitfall": "Independence is an assumption that needs justification. Do not assume events are independent simply because they are described separately."
      }
    ]
  },
  {
    "id": "starter-strategy",
    "path": "beginner",
    "level": "BEGINNER · GAME THEORY",
    "title": "Strategic thinking before game theory",
    "intro": "Understand interdependence, incentives, payoff tables, best responses and Nash equilibrium before using formal game-theory notation.",
    "prerequisites": "None. Familiarity with ordinary choices is enough; the math course is helpful but not required.",
    "outcomes": [
      "Recognize when a situation is strategic.",
      "Understand players, actions and payoffs.",
      "Read a simple payoff matrix.",
      "Find best responses and dominant strategies.",
      "Explain Nash equilibrium without confusing it with the best social outcome."
    ],
    "units": [
      {
        "title": "What makes a situation strategic?",
        "concept": "A situation is strategic when the result of your choice depends partly on what another decision-maker chooses. You cannot evaluate your action in isolation because someone else's action changes the result.",
        "intuition": "Choosing a restaurant for yourself is usually an individual choice. Choosing a restaurant with a friend is strategic: your best option depends on what your friend wants too.",
        "analogy": "A football player deciding where to pass the ball is thinking strategically because teammates and opponents are moving too. The action only makes sense in relation to what others may do.",
        "derivation": [
          "Identify the people or organizations making choices. These are the players.",
          "List the actions each player can take.",
          "Ask how one player's action changes the result for another.",
          "Recognize that each player may respond to the others."
        ],
        "worked": {
          "question": "Two shops on the same street decide whether to lower their prices. Why is this strategic?",
          "steps": [
            "Each shop controls its own price.",
            "The number of customers at one shop depends partly on the other shop's price.",
            "A price cut by one shop can cause the other to respond.",
            "Each shop must consider the other's likely decision."
          ],
          "answer": "The shops are strategically interdependent: each shop's result depends on both its own decision and its competitor's decision."
        },
        "exercise": {
          "type": "choice",
          "prompt": "Which situation is clearly strategic?",
          "options": [
            "Choosing a book when no other person's choice affects the result.",
            "Two companies choosing prices while competing for the same customers.",
            "Measuring the temperature of a room.",
            "Calculating the area of a square."
          ],
          "answer": 1,
          "explanation": "Each company must consider how the other's price affects demand and profit."
        },
        "pitfall": "A strategic situation does not require hostility. Cooperation, coordination, bargaining and competition can all be strategic."
      },
      {
        "title": "Players, actions and payoffs",
        "concept": "A player is a decision-maker. An action is a choice available to that player. A payoff is a number representing how good or bad an outcome is for that player according to the model. Payoffs may represent money, time, satisfaction, safety or another clearly defined objective.",
        "intuition": "In a simple model, we use numbers to summarize what each player cares about. A larger payoff is better for that player under the model's chosen scale. It does not mean that every human value has been captured.",
        "analogy": "Think of a board game. Each player chooses a move, and the game rules determine the result. Payoff numbers are a compact way to record how each player evaluates each result.",
        "terms": [
          {
            "term": "Player",
            "meaning": "A person or organization choosing an action."
          },
          {
            "term": "Action",
            "meaning": "A choice the player can make."
          },
          {
            "term": "Payoff",
            "meaning": "A numerical representation of the player's outcome or objective."
          }
        ],
        "derivation": [
          "Name the players.",
          "List each player's available actions.",
          "Describe the outcome produced by each combination of actions.",
          "Assign payoffs that match the objective being studied.",
          "State what the payoff numbers mean."
        ],
        "worked": {
          "question": "Two friends choose whether to meet at Café A or Café B. What are the players, actions and outcomes?",
          "steps": [
            "Players: Friend 1 and Friend 2.",
            "Actions: choose Café A or Café B.",
            "If they choose the same café, they meet; if they choose different cafés, they miss each other.",
            "A payoff can represent how much each friend values meeting and their preferred café."
          ],
          "answer": "The players are the two friends; their actions are the café choices; the payoffs represent how each values the resulting situation."
        },
        "exercise": {
          "type": "choice",
          "prompt": "In a company pricing game, what is a payoff most likely to represent?",
          "options": [
            "The list of available prices.",
            "The company's modeled profit or another stated objective.",
            "The number of companies in the market.",
            "The order in which the companies were founded."
          ],
          "answer": 1,
          "explanation": "A payoff represents the outcome that the player wants to maximize or otherwise evaluate."
        },
        "pitfall": "A payoff is not automatically money. If it is a score or utility measure, do not interpret it as currency unless the model explicitly says so."
      },
      {
        "title": "How to read a payoff matrix",
        "concept": "A payoff matrix is a table showing what happens for each combination of players' actions. In a two-player matrix, rows usually represent one player's actions and columns the other player's actions. Each cell contains both players' payoffs, often written as (row player, column player).",
        "intuition": "Choose one row and one column. The cell where they meet tells you what both players receive when they choose those actions together.",
        "analogy": "It is like a timetable where one person chooses a row and another chooses a column. Their two choices identify one cell, and that cell records the result for both.",
        "equation": "                 Column player\n                 Left       Right\nRow: Up           (3,2)      (0,1)\n     Down         (1,0)      (2,4)",
        "equationHelp": "In (3,2), the first number belongs to the row player and the second belongs to the column player. Do not reverse their order.",
        "derivation": [
          "Read the row labels to find the row player's action.",
          "Read the column labels to find the column player's action.",
          "Move to the cell where the chosen row and column meet.",
          "Read the first payoff for the row player and the second payoff for the column player."
        ],
        "worked": {
          "question": "Using the table above, both players choose Up and Left. What are their payoffs?",
          "steps": [
            "Up identifies the first row.",
            "Left identifies the first column.",
            "The cell at that intersection is (3,2).",
            "The first player receives 3; the second receives 2."
          ],
          "answer": "The payoffs are 3 for the row player and 2 for the column player."
        },
        "exercise": {
          "type": "choice",
          "prompt": "In a payoff cell written (5,1), who receives the payoff of 1?",
          "options": [
            "The row player.",
            "The column player.",
            "Both players receive 1.",
            "Neither player."
          ],
          "answer": 1,
          "explanation": "The standard convention used in STRATOS is (row player's payoff, column player's payoff)."
        },
        "pitfall": "Always check the order of players and the meaning of the payoffs before interpreting a matrix. The numbers are not self-explanatory."
      },
      {
        "title": "Best responses: what would I choose given your choice?",
        "concept": "A best response is the action that gives a player the highest payoff after the other players' actions are held fixed. You find it by comparing only the player's own payoffs in the relevant row or column.",
        "intuition": "You are not asking 'What is the best action in every possible world?' You are asking 'Given what the other person has chosen, which action gives me the best result?'",
        "analogy": "If your friend has already chosen a meeting place, your best response is the choice that gives you the best outcome given that fixed choice. You do not compare against a different friend choice that is no longer being considered.",
        "derivation": [
          "Fix the other player's action.",
          "Look only at your own payoff for each action you could take.",
          "Choose the action or actions with the highest payoff.",
          "Repeat for every possible action of the other player."
        ],
        "worked": {
          "question": "If your competitor chooses a high price, your payoffs are 8 from a high price and 5 from a low price. What is your best response?",
          "steps": [
            "The competitor's high price is fixed.",
            "Compare your payoffs: 8 versus 5.",
            "The higher payoff is 8."
          ],
          "answer": "Your best response is to choose a high price."
        },
        "exercise": {
          "type": "choice",
          "prompt": "Given that the other player has chosen Left, your payoff is 2 from Up and 6 from Down. Which is your best response?",
          "options": [
            "Up.",
            "Down.",
            "Both equally.",
            "There is not enough information about your own payoffs."
          ],
          "answer": 1,
          "explanation": "With the other player's action fixed, Down gives you 6 rather than 2."
        },
        "pitfall": "When finding your best response, compare your payoff only. The other player's payoff does not determine your personal best response."
      },
      {
        "title": "Dominant strategies: an action that stays best",
        "concept": "An action is strictly dominant if it gives a player a higher payoff than every other available action, no matter what the other players do. A dominant action is a best response in every case.",
        "intuition": "Imagine that one option is better for you whether your competitor chooses a high price or a low price. Then you do not need to know what the competitor will do to identify your best action.",
        "analogy": "A jacket that keeps you dry in every weather condition under consideration dominates a jacket that gets wet in some of those same conditions, assuming all other features are equal.",
        "derivation": [
          "Choose two actions belonging to the same player.",
          "Compare their payoffs for one fixed set of opponents' actions.",
          "Repeat for every possible opponents' action profile.",
          "The first action is strictly dominant only if it gives a strictly higher payoff in every comparison."
        ],
        "worked": {
          "question": "Action A gives you payoffs 5 and 3 depending on the opponent's action. Action B gives 2 and 1. Does A strictly dominate B?",
          "steps": [
            "First comparison: 5 is greater than 2.",
            "Second comparison: 3 is greater than 1.",
            "A is better in every case."
          ],
          "answer": "Yes. A strictly dominates B."
        },
        "exercise": {
          "type": "choice",
          "prompt": "An action gives higher payoffs in three opponent scenarios but a lower payoff in the fourth. Is it strictly dominant?",
          "options": [
            "Yes, because it wins most comparisons.",
            "No, because strict dominance requires it to be better in every comparison.",
            "Yes, if the average payoff is higher.",
            "No, unless the opponent agrees."
          ],
          "answer": 1,
          "explanation": "Strict dominance requires a strictly higher payoff for every possible opponents' action profile."
        },
        "pitfall": "A dominant strategy is stronger than a best response to one specific action. Do not call an action dominant after checking only one column or row."
      },
      {
        "title": "Nash equilibrium: a stable combination of choices",
        "concept": "A Nash equilibrium is a combination of actions where every player is already choosing a best response to the other players' actions. No one can improve their own payoff by changing only their own action while everyone else keeps theirs unchanged.",
        "intuition": "At equilibrium, each person is doing as well as they can given what the others are doing. This does not mean the result is perfect, fair or best for the group.",
        "analogy": "Two people choose which side of a narrow path to walk on. If both are on the same side and neither can improve by switching alone, their arrangement may be stable. A stable arrangement is not necessarily the most pleasant arrangement.",
        "equation": "Nash equilibrium:\nEach player's action is a best response to the actions of all others.",
        "equationHelp": "The formal courses express this with an arg max condition. For now, remember the key test: check whether any one player could gain by changing only their own action.",
        "derivation": [
          "Write down a candidate combination of actions.",
          "Hold every other player's action fixed.",
          "Ask whether player 1 can gain by changing alone.",
          "Repeat for each player.",
          "The combination is Nash only if no player has a profitable one-person deviation."
        ],
        "worked": {
          "question": "Two shops both choose a low price. Given the other's low price, neither shop can increase its own profit by changing to a high price. Is this a Nash equilibrium?",
          "steps": [
            "Keep Shop 2's low price fixed and check Shop 1: it cannot gain by changing.",
            "Keep Shop 1's low price fixed and check Shop 2: it cannot gain by changing.",
            "Neither player has a profitable unilateral change."
          ],
          "answer": "Yes, it is a Nash equilibrium under the stated payoffs."
        },
        "exercise": {
          "type": "choice",
          "prompt": "What is the defining condition of a Nash equilibrium?",
          "options": [
            "Every player receives the same payoff.",
            "The total payoff is as large as possible.",
            "No player can gain by changing only their own action.",
            "The outcome is always fair."
          ],
          "answer": 2,
          "explanation": "Nash equilibrium is about profitable unilateral deviations, not fairness or maximizing the sum of payoffs."
        },
        "pitfall": "A Nash equilibrium can be inefficient or unequal. Stability and social desirability are different questions; later courses study both."
      }
    ]
  },
  {
    "id": "starter-optimization",
    "path": "beginner",
    "level": "BEGINNER · OPTIMIZATION",
    "title": "Optimization without calculus: goals, limits and the best feasible choice",
    "intro": "Build intuition for optimization before linear programming, duality, integer decisions and network optimization.",
    "prerequisites": "Basic arithmetic. The math course is recommended but not required.",
    "outcomes": [
      "Identify an objective to maximize or minimize.",
      "Translate decisions into variables.",
      "Recognize constraints and feasible choices.",
      "Understand trade-offs and why an optimum occurs.",
      "Interpret what an optimization solver is doing."
    ],
    "units": [
      {
        "title": "What does it mean to optimize?",
        "concept": "Optimization means finding the best choice according to a clearly defined objective while respecting the rules and limits of the problem. You may want to maximize profit, minimize travel time, reduce cost or use resources efficiently.",
        "intuition": "There is no meaningful 'best' choice until you say what best means. The cheapest option may be too slow; the fastest option may be too expensive. Optimization makes the objective explicit.",
        "analogy": "Packing a suitcase is an optimization problem if you want to fit the most useful items while staying under a weight limit.",
        "terms": [
          {
            "term": "Maximize",
            "meaning": "Make an objective as large as possible."
          },
          {
            "term": "Minimize",
            "meaning": "Make an objective as small as possible."
          },
          {
            "term": "Objective",
            "meaning": "The quantity used to judge how good a solution is."
          }
        ],
        "derivation": [
          "State the objective in one sentence.",
          "Decide whether it should be maximized or minimized.",
          "List the choices you can control.",
          "List the limits that every acceptable solution must respect."
        ],
        "worked": {
          "question": "A delivery company wants to reduce fuel use while delivering all orders by the deadline. What is the objective?",
          "steps": [
            "The objective is to minimize fuel use.",
            "Delivering all orders is a requirement.",
            "The deadline is a constraint.",
            "A valid solution must satisfy the requirements and then use as little fuel as possible."
          ],
          "answer": "Minimize fuel use subject to delivering every order on time."
        },
        "exercise": {
          "type": "choice",
          "prompt": "A factory wants to produce the greatest number of units using a fixed amount of material. What is it trying to do?",
          "options": [
            "Minimize output.",
            "Maximize output subject to the material limit.",
            "Ignore the material limit.",
            "Maximize the number of constraints."
          ],
          "answer": 1,
          "explanation": "It wants the highest output among solutions that stay within the available material."
        },
        "pitfall": "Changing the objective can change the optimal solution. Always state exactly what is being optimized."
      },
      {
        "title": "Decision variables: what can you control?",
        "concept": "Decision variables represent the quantities you can choose. In a factory, they might be how many units of each product to make. In a travel problem, they might represent which route to take or how much of each resource to use.",
        "intuition": "A decision variable is a number the model is allowed to choose. It is different from a measured input such as the price of a material or the hours available.",
        "analogy": "A recipe tells you what quantities you need. You decide how many batches to make; that batch count is a decision variable.",
        "equation": "x = number of units produced",
        "equationHelp": "If x is the number of units, a model can choose x while checking whether the choice satisfies the constraints.",
        "derivation": [
          "Ask which quantities the decision-maker can actually control.",
          "Give each quantity a clear symbol and unit.",
          "Specify whether it can be fractional or must be a whole number.",
          "Do not confuse chosen variables with fixed data."
        ],
        "worked": {
          "question": "A bakery chooses how many loaves and cakes to produce. Identify its decision variables.",
          "steps": [
            "Let x be the number of loaves.",
            "Let y be the number of cakes.",
            "The bakery chooses x and y.",
            "Flour available and baking time are inputs or constraints, not chosen outputs."
          ],
          "answer": "The decision variables are x (loaves) and y (cakes)."
        },
        "exercise": {
          "type": "choice",
          "prompt": "In a production model, which is most naturally a decision variable?",
          "options": [
            "The amount of product the factory chooses to make.",
            "The price imposed by an outside supplier.",
            "The number of hours in a day.",
            "A fixed legal tax rate."
          ],
          "answer": 0,
          "explanation": "Production quantity is selected by the decision-maker. The other values are external data in this model."
        },
        "pitfall": "A variable should represent something the decision-maker can choose or a quantity the model needs to calculate. Do not label every input as a decision variable."
      },
      {
        "title": "Constraints and the feasible set",
        "concept": "A constraint is a mathematical way of expressing a limit or requirement. The feasible set is the collection of all choices that satisfy every constraint. A solution outside this set is not allowed, even if it looks attractive on the objective.",
        "intuition": "If you have 10 hours available, a plan requiring 12 hours is not feasible. It does not matter how much money that plan might earn unless the time limit can be changed.",
        "analogy": "A fence marks the area where a dog is allowed to run. The feasible set is the area inside all the fences and boundaries.",
        "equation": "Example: 2x + y ≤ 10\nx ≥ 0,  y ≥ 0",
        "equationHelp": "The first line says that the total resource use must be at most 10. The next two lines say that you cannot choose negative quantities.",
        "derivation": [
          "Translate each resource limit into a condition.",
          "Include minimum or maximum requirements.",
          "Include non-negativity when negative quantities make no sense.",
          "A choice is feasible only when it satisfies all constraints at the same time."
        ],
        "worked": {
          "question": "A worker has 8 hours. Task A takes 2 hours and Task B takes 1 hour. Is 3 units of A and 3 of B feasible?",
          "steps": [
            "Time needed for A: 3×2 = 6 hours.",
            "Time needed for B: 3×1 = 3 hours.",
            "Total: 6 + 3 = 9 hours.",
            "Nine hours exceeds the available eight."
          ],
          "answer": "No. The plan is infeasible because it exceeds the time constraint."
        },
        "exercise": {
          "type": "choice",
          "prompt": "A plan uses 12 units of a resource when only 10 are available. What is it?",
          "options": [
            "Feasible.",
            "Infeasible.",
            "Optimal by definition.",
            "A decision variable."
          ],
          "answer": 1,
          "explanation": "It violates the resource constraint, so it is not in the feasible set."
        },
        "pitfall": "Checking each constraint separately is not enough. A feasible solution must satisfy all constraints simultaneously."
      },
      {
        "title": "Trade-offs and the best feasible solution",
        "concept": "A trade-off occurs when improving one objective or criterion makes another worse. The optimal solution is the feasible choice that gives the best objective value. Sometimes many choices are feasible, but only one or a small group is optimal.",
        "intuition": "You might be able to produce more by working overtime, but overtime increases cost. The model compares these trade-offs rather than pretending every goal can be improved at once.",
        "analogy": "When choosing a phone, battery life, price and weight may pull in different directions. The best choice depends on which trade-offs matter and which limits cannot be crossed.",
        "derivation": [
          "Remove choices that violate constraints.",
          "Compare the objective values of the remaining choices.",
          "Check whether improving the objective requires giving up something else.",
          "Choose the feasible option with the best objective value."
        ],
        "worked": {
          "question": "Three feasible plans produce profits of 40, 55 and 50. Which plan is optimal if profit is the only objective?",
          "steps": [
            "All three plans satisfy the constraints.",
            "Compare profits: 40, 55 and 50.",
            "The largest value is 55."
          ],
          "answer": "The plan with profit 55 is optimal among these three feasible plans."
        },
        "exercise": {
          "type": "number",
          "prompt": "Three feasible options have costs of 18, 12 and 15. If the objective is to minimize cost, what is the optimal cost?",
          "answer": 12,
          "tolerance": 0,
          "unit": "",
          "explanation": "The minimum of 18, 12 and 15 is 12."
        },
        "pitfall": "Optimal means best under the stated objective, data and constraints. A different objective or new information can produce a different optimum."
      },
      {
        "title": "What linear programming and solvers add",
        "concept": "Linear programming is a way to optimize a linear objective subject to linear constraints. A solver searches the feasible region using mathematical methods. It does not decide whether the objective is wise or whether the inputs reflect reality.",
        "intuition": "You describe what can be changed, what you want to improve, and what limits apply. The solver handles the search for the best mathematical solution. Your job is to build and inspect the model.",
        "analogy": "A navigation app can find a fast route from the map and traffic information it has. It cannot know that your destination is wrong or that a road was missing from its map. An optimization solver has the same limitation.",
        "equation": "Maximize: 3x + 2y\nSubject to: x + y ≤ 10,  x ≥ 0,  y ≥ 0",
        "equationHelp": "The objective values one unit of x at 3 and one unit of y at 2. The constraint says that their combined use cannot exceed 10 units.",
        "derivation": [
          "Write the objective as a formula.",
          "Write each resource or requirement as a constraint.",
          "Check units, signs and assumptions.",
          "Solve the mathematical model.",
          "Interpret the solution in the real situation and test what happens when inputs change."
        ],
        "worked": {
          "question": "A solver says to produce 10 units of product X and 0 of Y. What should you check before accepting the result?",
          "steps": [
            "Check whether the objective really represents what the business wants.",
            "Check the resource limits and product data.",
            "Check whether producing only X is operationally possible.",
            "Test whether small changes to prices or resource availability change the result."
          ],
          "answer": "Inspect the model's meaning and sensitivity, not only the solver's answer."
        },
        "exercise": {
          "type": "choice",
          "prompt": "A solver reports an optimal solution. What does that guarantee?",
          "options": [
            "The real-world decision will certainly succeed.",
            "The solution is best for the mathematical model as specified, assuming the solver is correct.",
            "The data and assumptions are true.",
            "The objective captures every human concern."
          ],
          "answer": 1,
          "explanation": "Optimization establishes a best solution within the specified mathematical model, not universal real-world correctness."
        },
        "pitfall": "A solver can be perfectly correct while solving the wrong problem. Model formulation and interpretation remain essential."
      }
    ]
  },
  {
    "id": "starter-evidence",
    "path": "beginner",
    "level": "BEGINNER · EVIDENCE",
    "title": "Evidence and causal thinking: how do we know what works?",
    "intro": "Learn the difference between description, association and cause before studying causal inference, experiments, DiD, IV and regression.",
    "prerequisites": "None. Basic probability is helpful but introduced separately.",
    "outcomes": [
      "Distinguish description from explanation.",
      "Interpret correlation carefully.",
      "Recognize confounding variables.",
      "Understand comparisons and counterfactuals.",
      "Explain what a controlled experiment can and cannot establish."
    ],
    "units": [
      {
        "title": "Description is not the same as explanation",
        "concept": "Descriptive analysis tells you what was observed. Causal analysis asks what would change if something were deliberately changed. Knowing that two things occurred together does not automatically tell you why they occurred.",
        "intuition": "If ice-cream sales and swimming accidents both rise in summer, it does not follow that buying ice cream causes accidents. A third factor—hot weather—may influence both.",
        "analogy": "A thermometer and an air-conditioner are often associated. The thermometer does not cause the room to become cold; the temperature may cause people to turn on the air-conditioner.",
        "terms": [
          {
            "term": "Description",
            "meaning": "A summary of what was observed."
          },
          {
            "term": "Association",
            "meaning": "Two variables tend to change together."
          },
          {
            "term": "Causation",
            "meaning": "Changing one factor produces a change in another, under a defined comparison."
          }
        ],
        "derivation": [
          "State what the data directly show.",
          "Separate that observation from the explanation you propose.",
          "Ask what other factors could produce the same pattern.",
          "Define what comparison would help distinguish the explanations."
        ],
        "worked": {
          "question": "A report shows that people who attend more training earn more. What does the report establish by itself?",
          "steps": [
            "It establishes an association in the observed data, assuming the analysis is correct.",
            "It does not establish that training alone caused the higher earnings.",
            "Education, prior experience or motivation could influence both training and earnings."
          ],
          "answer": "The report shows association, not necessarily a causal effect."
        },
        "exercise": {
          "type": "choice",
          "prompt": "A descriptive statistic can tell you:",
          "options": [
            "Exactly what would happen if a policy changed.",
            "What was observed in the data being summarized.",
            "That a relationship is definitely causal.",
            "That all unobserved factors have been controlled."
          ],
          "answer": 1,
          "explanation": "Description summarizes observed data. Causal claims require a credible comparison and additional assumptions."
        },
        "pitfall": "Do not use causal language such as 'caused', 'produced' or 'led to' when the evidence only shows that two variables are associated."
      },
      {
        "title": "Correlation: two things move together",
        "concept": "Correlation describes how two numerical variables move together. A positive correlation means higher values of one tend to appear with higher values of the other. A negative correlation means higher values of one tend to appear with lower values of the other.",
        "intuition": "When temperature rises, ice-cream sales may also rise: positive correlation. When travel distance rises, the remaining fuel in a vehicle may fall: negative correlation. Correlation describes a pattern, not the reason behind it.",
        "analogy": "Two dancers may move in synchrony. Their movements are related, but the pattern alone does not tell you who is leading or why they are moving together.",
        "equation": "Correlation is between −1 and +1:\n+1 = perfect positive linear association\n 0 = no linear association\n−1 = perfect negative linear association",
        "equationHelp": "A correlation near zero does not rule out every possible relationship. It only says there is little or no linear association in the measured data.",
        "derivation": [
          "Identify the two variables.",
          "Look at whether high values of one tend to accompany high or low values of the other.",
          "Check the strength and shape of the pattern.",
          "Look for other explanations before making a causal claim."
        ],
        "worked": {
          "question": "A dataset shows that more hours of study are associated with higher exam scores. What can you say?",
          "steps": [
            "There is a positive association between study hours and scores in the dataset.",
            "The association may reflect an effect of studying.",
            "It may also reflect prior knowledge, motivation or other factors.",
            "A separate design is needed to support a causal interpretation."
          ],
          "answer": "Study hours and scores are positively associated. The data alone do not prove that extra study caused the difference."
        },
        "exercise": {
          "type": "choice",
          "prompt": "A negative correlation between travel speed and journey time on the same route means:",
          "options": [
            "Higher speed tends to accompany shorter journey time.",
            "Higher speed causes every journey to be shorter.",
            "The variables are unrelated.",
            "Both variables must be negative numbers."
          ],
          "answer": 0,
          "explanation": "Negative correlation describes an inverse pattern. It does not guarantee a causal effect in every individual case."
        },
        "pitfall": "Correlation can miss nonlinear relationships, can be distorted by outliers and does not reveal causation by itself."
      },
      {
        "title": "Confounding: the hidden third factor",
        "concept": "A confounder is a factor that influences both the factor you are studying and the outcome. It can create, hide or distort an observed association. Good causal reasoning asks whether a third variable could explain the pattern.",
        "intuition": "People who carry umbrellas are more likely to be seen on rainy days, but umbrellas do not cause rain. Rain influences both umbrella use and wet streets. Rain is a common cause of the association.",
        "analogy": "Imagine two alarm clocks ringing at the same time because both are connected to the same power timer. One clock is not causing the other to ring; the shared timer explains both.",
        "derivation": [
          "State the possible cause and the outcome.",
          "Ask what other factor might influence both.",
          "Draw the proposed relationships in plain language.",
          "Consider whether the comparison balances or accounts for that third factor."
        ],
        "worked": {
          "question": "People who use a certain app exercise more. Could app use itself be the cause?",
          "steps": [
            "Motivation may make someone more likely to download the app.",
            "Motivation may also make someone exercise more.",
            "Then motivation influences both app use and exercise.",
            "The observed association may partly reflect motivation."
          ],
          "answer": "Yes, motivation is a plausible confounder. The association alone cannot separate its effect from the app's effect."
        },
        "exercise": {
          "type": "choice",
          "prompt": "A confounder is best described as:",
          "options": [
            "A number that appears in a formula.",
            "A factor that influences both the studied exposure and the outcome.",
            "A random error that always disappears with more data.",
            "The outcome variable itself."
          ],
          "answer": 1,
          "explanation": "A confounder can create or distort an association because it is related to both the exposure and the outcome."
        },
        "pitfall": "Adding every available variable to a statistical model is not a safe solution. Some variables can introduce bias; causal structure matters."
      },
      {
        "title": "Counterfactuals: what would have happened otherwise?",
        "concept": "A causal effect compares what happens under one condition with what would have happened to the same unit under a different condition. The second outcome is called the counterfactual. The difficulty is that we cannot usually observe both outcomes for the same person at the same time.",
        "intuition": "To know whether a training course helped you, we would like to compare your result after training with what your result would have been at that same time without training. Only one of those outcomes can actually be observed.",
        "analogy": "A replay in sport can show what happened, but it cannot show the exact alternative history in which the player made a different move. Causal inference builds a credible comparison to approximate that missing alternative.",
        "terms": [
          {
            "term": "Treatment or exposure",
            "meaning": "The intervention or condition whose effect is being studied."
          },
          {
            "term": "Outcome",
            "meaning": "The result that may change."
          },
          {
            "term": "Counterfactual",
            "meaning": "The alternative outcome for the same unit under a different condition."
          }
        ],
        "derivation": [
          "Define the intervention or exposure precisely.",
          "Define the outcome and the time at which it is measured.",
          "Describe the observed condition.",
          "Describe the alternative condition that cannot be observed for that same unit.",
          "Find a comparison group or design that can estimate the missing alternative."
        ],
        "worked": {
          "question": "A student attends a tutoring program and then improves. Why is the improvement alone not the tutoring effect?",
          "steps": [
            "We observe the student's score after tutoring.",
            "We do not observe the same student's score at the same time without tutoring.",
            "The student may have improved through practice or normal learning.",
            "A credible comparison is needed to estimate what would have happened without tutoring."
          ],
          "answer": "The causal effect is the difference between the observed outcome and the unobserved counterfactual, not simply the before-and-after change."
        },
        "exercise": {
          "type": "choice",
          "prompt": "Why is a counterfactual important?",
          "options": [
            "It is another name for an observed outcome.",
            "It represents what would have happened under the alternative condition.",
            "It guarantees a study is unbiased.",
            "It removes the need for a comparison."
          ],
          "answer": 1,
          "explanation": "A causal effect requires comparing an outcome under one condition with the outcome that would have occurred under an alternative condition."
        },
        "pitfall": "A simple before-and-after comparison can mix the treatment effect with trends, seasonality, learning, ageing or other changes."
      },
      {
        "title": "Experiments and comparison groups",
        "concept": "A randomized experiment assigns units to different conditions by chance. A treatment group receives the intervention; a control group does not, or receives the relevant comparison condition. Randomization helps make the groups comparable on average before treatment.",
        "intuition": "If people are assigned randomly, the decision to join the treatment group is not deliberately based on their motivation, health or expected outcome. This helps reduce selection differences between groups.",
        "analogy": "Shuffle a deck and deal cards into two groups. Because the assignment is random, neither group is deliberately filled with only high or low cards. Random assignment aims for the same balance with study participants, on average.",
        "derivation": [
          "Define the target population and who can enter the study.",
          "Randomly assign eligible units to treatment or control.",
          "Apply the intervention consistently.",
          "Measure the same outcome in both groups.",
          "Compare outcomes and report uncertainty, missing data and limitations."
        ],
        "worked": {
          "question": "A school wants to test a new learning method. How could it compare the method with usual teaching?",
          "steps": [
            "Recruit eligible students or classes.",
            "Randomly assign participants to the new method or the comparison method, where practical and ethical.",
            "Measure the same learning outcome at the same time.",
            "Compare average outcomes while accounting for the study design."
          ],
          "answer": "A randomized comparison can provide stronger causal evidence than simply comparing students who chose to use the new method with those who did not."
        },
        "exercise": {
          "type": "choice",
          "prompt": "Why is random assignment useful in an experiment?",
          "options": [
            "It guarantees that every participant has identical characteristics.",
            "It helps balance observed and unobserved characteristics between groups on average.",
            "It guarantees that the treatment has an effect.",
            "It removes the need to measure outcomes."
          ],
          "answer": 1,
          "explanation": "Random assignment reduces systematic differences between groups in expectation, although chance imbalance and study problems can still occur."
        },
        "pitfall": "Random assignment is not the same as random sampling. One concerns how study participants receive conditions; the other concerns how participants are selected from a population."
      }
    ]
  },
  {
    "id": "starter-time",
    "path": "beginner",
    "level": "BEGINNER · TIME & DYNAMICS",
    "title": "Thinking over time: sequences, repeated choices and feedback",
    "intro": "Build intuition for decision trees, discounting, repeated games, system dynamics and robust decisions.",
    "prerequisites": "No previous dynamics course is required. Basic arithmetic is enough.",
    "outcomes": [
      "Represent decisions that happen in sequence.",
      "Understand why future rewards may be valued differently from immediate rewards.",
      "Recognize repeated strategic interaction.",
      "Distinguish stocks, flows and feedback.",
      "Use scenarios to test decisions under uncertainty."
    ],
    "units": [
      {
        "title": "When the order of decisions matters",
        "concept": "A sequential decision is one where choices happen at different times and later choices can depend on earlier actions or information. The order of events matters because a decision-maker may learn something before choosing again.",
        "intuition": "Choosing a route before seeing the weather is different from choosing after checking the forecast. The second decision uses information that was not available for the first.",
        "analogy": "A game tree is like a map of possible turns in a board game. Each branch represents an action or event, and each path shows one possible sequence.",
        "derivation": [
          "Write the first decision or event.",
          "List what can happen next.",
          "At each later stage, identify who chooses and what they know.",
          "Follow each path to its consequences.",
          "Work backward when later choices depend on earlier ones."
        ],
        "worked": {
          "question": "A company can test a product cheaply before deciding whether to launch it nationally. Why is the order important?",
          "steps": [
            "The company first chooses whether to run a test.",
            "The test produces information about demand.",
            "The company then decides whether to launch, using that new information.",
            "Testing before the large investment can avoid committing when demand looks poor."
          ],
          "answer": "The test creates information before the later investment decision, so the sequence changes the value of the available choices."
        },
        "exercise": {
          "type": "choice",
          "prompt": "Which situation is sequential?",
          "options": [
            "Two people choose simultaneously without observing each other.",
            "A firm tests a product, observes the result, and then decides whether to launch.",
            "A person rolls one die once.",
            "Two fixed numbers are added."
          ],
          "answer": 1,
          "explanation": "The test occurs first and the launch decision occurs later, after new information becomes available."
        },
        "pitfall": "Do not analyze a sequential problem as if every choice happened at the same time. Timing and information can change the solution."
      },
      {
        "title": "Why a future reward can be worth less today",
        "concept": "A reward received in the future may be valued less than the same reward received now. Discounting expresses this difference using a discount rate. It is used in investment, finance, public policy and repeated decision models.",
        "intuition": "Receiving 100 dinars today lets you use them immediately. Receiving 100 dinars next year means waiting and facing uncertainty. A discount rate converts future values into an equivalent present value under a chosen model.",
        "analogy": "A promise to give you a meal today and a promise to give you the same meal next year are not identical to someone who is hungry now. Timing changes the value.",
        "equation": "present value = future value ÷ (1 + discount rate)",
        "equationHelp": "For one year, 110 dinars next year at a 10% discount rate have a present value of 110 ÷ 1.10 = 100 dinars.",
        "derivation": [
          "Identify the future amount.",
          "Identify how long you must wait and the discount rate.",
          "Use the rate in decimal form: 10% becomes 0.10.",
          "Discount the future amount to express it in today's units.",
          "State the rate and assumptions because a different rate changes the present value."
        ],
        "worked": {
          "question": "What is the present value of 110 dinars received in one year if the discount rate is 10%?",
          "steps": [
            "Write the future value: 110.",
            "Convert 10% to 0.10.",
            "Divide by 1 + 0.10 = 1.10.",
            "110 ÷ 1.10 = 100."
          ],
          "answer": "The present value is 100 dinars."
        },
        "exercise": {
          "type": "number",
          "prompt": "At a 10% one-year discount rate, what is the present value of 121 dinars received next year?",
          "answer": 110,
          "tolerance": 0.000001,
          "unit": "dinars",
          "explanation": "Present value = 121 ÷ 1.10 = 110."
        },
        "pitfall": "The discount rate is a modeling choice with economic meaning. Do not assume one rate is correct for every person, project or time horizon."
      },
      {
        "title": "Repeated interaction, reputation and future responses",
        "concept": "In a repeated game, the same players interact more than once. A choice today can affect what others do tomorrow. This can make reputation, trust, retaliation and long-term cooperation relevant even when a one-time interaction would encourage a different action.",
        "intuition": "A shop may choose to treat a regular customer fairly because it expects the customer to return. A one-time seller may have less reason to protect a long-term relationship.",
        "analogy": "In a sports league, a team remembers how another team behaved in previous matches. Past actions can influence how they respond in future matches.",
        "derivation": [
          "Identify how often the interaction repeats.",
          "Ask whether players observe or remember earlier actions.",
          "Describe how today's action can affect future rewards or responses.",
          "Consider the value of future interaction, not only today's payoff."
        ],
        "worked": {
          "question": "Why might two suppliers cooperate on fair terms in a long relationship even if one could gain more by cheating once?",
          "steps": [
            "Cheating may give a short-term benefit.",
            "The other supplier may detect the behavior.",
            "Future business may be reduced or stopped.",
            "The expected loss of future cooperation can outweigh the one-time gain."
          ],
          "answer": "Future consequences and reputation can make cooperation a rational strategy in a repeated relationship."
        },
        "exercise": {
          "type": "choice",
          "prompt": "What feature makes a repeated game different from a one-time game?",
          "options": [
            "Players never receive payoffs.",
            "Current actions can influence later interactions and responses.",
            "There are no strategies.",
            "Every player must cooperate."
          ],
          "answer": 1,
          "explanation": "Repeated interaction adds future consequences, memory and possible reputation effects."
        },
        "pitfall": "Repeated interaction does not guarantee cooperation. The outcome depends on incentives, information, the expected duration and how players respond."
      },
      {
        "title": "Stocks, flows and feedback loops",
        "concept": "A stock is an amount accumulated at a point in time, such as money in a bank account, inventory or population. A flow changes a stock over time, such as deposits, sales, arrivals or departures. Feedback occurs when a system's results influence its later inputs or behavior.",
        "intuition": "A bathtub contains a stock of water. The tap and drain are flows. The water level changes because inflow and outflow differ. Many social, economic and biological systems can be understood in a similar way.",
        "analogy": "A bank balance is a stock. Deposits and withdrawals are flows. More deposits raise the balance; more withdrawals lower it.",
        "equation": "change in stock = inflows − outflows",
        "equationHelp": "If a tank receives 8 litres per minute and loses 3 litres per minute, its water amount increases by 5 litres each minute.",
        "derivation": [
          "Identify the amount that accumulates: the stock.",
          "Identify what enters the stock: inflows.",
          "Identify what leaves the stock: outflows.",
          "Compare inflows and outflows to understand the direction of change.",
          "Look for feedback: does the current stock affect future inflows or outflows?"
        ],
        "worked": {
          "question": "A warehouse receives 20 items each day and ships 15. What happens to inventory each day if nothing else changes?",
          "steps": [
            "Inflow is 20 items.",
            "Outflow is 15 items.",
            "Change = 20 − 15 = 5 items per day."
          ],
          "answer": "Inventory increases by 5 items each day."
        },
        "exercise": {
          "type": "number",
          "prompt": "A tank receives 12 litres per minute and drains 7 litres per minute. What is the net change per minute?",
          "answer": 5,
          "tolerance": 0,
          "unit": "litres per minute",
          "explanation": "Net change = inflow − outflow = 12 − 7 = 5."
        },
        "pitfall": "A stock is an amount; a flow is a rate. Confusing them leads to errors such as adding litres per minute directly to litres without accounting for time."
      },
      {
        "title": "Scenarios and robust decisions",
        "concept": "A scenario is a coherent possible future used to test a decision. Robust decision-making asks whether an option remains acceptable across several plausible futures, especially when probabilities are uncertain or unreliable.",
        "intuition": "A plan that works only if fuel prices stay low may be fragile. A plan that remains workable when fuel prices rise, demand falls or delivery is delayed is more robust.",
        "analogy": "When packing for a trip, taking a light raincoat may be sensible even if rain is not the most likely forecast. You prepare for a plausible downside without pretending to know exactly what will happen.",
        "derivation": [
          "List the main uncertainties that could change the decision.",
          "Create a small number of plausible scenarios.",
          "Evaluate each option under every scenario.",
          "Identify options that fail badly in some plausible cases.",
          "Choose an option or contingency plan that balances performance and resilience."
        ],
        "worked": {
          "question": "Two projects are available. A earns 100 if demand is high but loses 50 if demand is low. B earns 60 if demand is high and 30 if demand is low. Which is more robust?",
          "steps": [
            "Project A has the larger high-demand payoff: 100.",
            "Project A also has the worse low-demand outcome: −50.",
            "Project B earns a positive amount in both scenarios.",
            "If avoiding a large loss matters, B is more robust under these two scenarios."
          ],
          "answer": "Project B is more robust to low demand, although the preferred choice still depends on probabilities and the decision-maker's objectives."
        },
        "exercise": {
          "type": "choice",
          "prompt": "What is the main purpose of scenario analysis?",
          "options": [
            "Predict exactly which future will occur.",
            "Test how decisions perform across different plausible futures.",
            "Remove all uncertainty.",
            "Prove that one forecast is certain."
          ],
          "answer": 1,
          "explanation": "Scenarios explore how a choice behaves under alternative futures. They are not guarantees or necessarily probability forecasts."
        },
        "pitfall": "A robust option is not automatically the option with the highest expected payoff. Robustness is about acceptable performance across plausible conditions."
      }
    ]
  }
];
