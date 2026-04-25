// AI307 Modern Artificial Intelligence - Complete Course Data
// Extracted from Unit1.pptx, Unit2.pptx, Unit3.pptx, Unit4.pptx, Unit5.pptx

export const courseInfo = {
  code: "AI307",
  title: "Modern Artificial Intelligence",
  credits: "L:3 T:0 P:0",
  branch: "CSE / IT / AIML",
  textbook: "Stuart Russell, Peter Norvig – Artificial Intelligence: A Modern Approach (4th ed., 2020)",
  references: [
    "Deepak Khemani – A First Course in Artificial Intelligence (Mc Graw Hill, 2013)",
    "Sridhar & Vijayalakshmi – Machine Learning (Oxford University Press, 2021)"
  ]
};

export const modules = [
  {
    id: 1,
    title: "Module 1: Preliminaries",
    lectures: 6,
    syllabus: "What is AI? Evolution of AI, Intelligent Agents, Concept of rationality, Nature of environments, Structure of agents, Applications of AI",
    topics: [
      {
        heading: "What is Artificial Intelligence?",
        content: [
          "AI is the science of making machines that can think like humans, perform tasks that have historically required human intelligence.",
          "Four possible goals / definitions of AI:",
          "1. Thinking Humanly – Systems that think like humans (Cognitive Modeling Approach)",
          "2. Thinking Rationally – Systems that think logically (Laws of Thought Approach)",
          "3. Acting Humanly – Systems that act like humans (Turing Test Approach)",
          "4. Acting Rationally – Systems that act rationally (Rational Agent Approach)",
          "The Turing Test (1950): A human interrogator chats with a hidden entity; if the interrogator cannot distinguish the machine from a human, the machine passes.",
          "Capabilities required to pass Turing Test: NLP, Knowledge Representation, Automated Reasoning, Machine Learning.",
          "Total Turing Test also includes Computer Vision and Robotics."
        ]
      },
      {
        heading: "Advantages and Disadvantages of AI",
        content: [
          "Advantages: Reduction in human error, Available 24×7, Helps in repetitive jobs, Digital assistance, Faster decisions, Rational decision maker, Medical applications.",
          "Disadvantages: High cost of creation, Cannot think out of the box, No feelings or emotions, Increases dependency on machines, No original creativity."
        ]
      },
      {
        heading: "AI Techniques & Goals",
        content: [
          "Intelligence requires knowledge. Knowledge is voluminous, difficult to characterize accurately, constantly changing, and organised in ways corresponding to its application.",
          "Goals of AI:",
          "1. Replicate human intelligence",
          "2. Solve knowledge-intensive tasks (Expert Systems, NLP, ML, Deep Learning, Data Mining)",
          "3. Intelligent connection of perception and action",
          "4. Build machines that can prove theorems, play chess, plan surgeries, drive cars",
          "5. Create systems that exhibit intelligent behaviour, learn new things, explain and advise users"
        ]
      },
      {
        heading: "Applications of AI",
        content: [
          "Robotic Vehicles: STANLEY (Volkswagen Touareg with cameras, radar, laser rangefinders) won the 2005 DARPA Grand Challenge – 132 miles at 22 mph in Mojave Desert.",
          "Speech Recognition: Converting spoken language to text.",
          "Autonomous Planning: NASA's Remote Agent program – first on-board autonomous planning program to control spacecraft scheduling (2000).",
          "Game Playing: IBM's DEEP BLUE defeated chess world champion Garry Kasparov (1997).",
          "Spam Fighting: Learning algorithms classify over 1 billion messages as spam daily.",
          "Robotics: iRobot Roomba (2M+ units sold), PackBot used in Iraq/Afghanistan.",
          "Machine Translation: Statistical models translate Arabic to English using 2 trillion word corpuses."
        ]
      },
      {
        heading: "History of AI",
        content: [
          "1943–1955 (Gestation): McCulloch & Pitts – artificial neurons with on/off states. Hebb's 1949 learning rule. Minsky & Edmonds built SNARC (first neural network computer) in 1950. Alan Turing introduced the Turing Test, genetic algorithms, reinforcement learning.",
          "1956 (Birth): Dartmouth Conference – John McCarthy coined the term 'Artificial Intelligence'.",
          "1952–1969 (Early Enthusiasm): GPS (General Problem Solver) by Newell & Simon. Gelernter's Geometry Theorem Prover (1959). Arthur Samuel's checkers program. McCarthy created Lisp.",
          "1963: McCarthy started AI lab at Stanford. Robinson's resolution algorithm for first-order logic.",
          "1966–1973 (Reality Check): Machine translation efforts failed. ALPAC report cut MT funding.",
          "1969–1979 (Knowledge-Based Systems): DENDRAL (molecule structure from mass spectrometry). MYCIN (medical diagnosis for infectious diseases). PROSPECTOR (drilling site selection).",
          "1980–present (AI Industry): R1 – first successful commercial expert system. Neural networks revival (Backpropagation). Big Data, Deep Learning era."
        ]
      },
      {
        heading: "Intelligent Agents",
        content: [
          "An Agent perceives its environment through Sensors and acts upon it through Actuators.",
          "A Percept is the agent's current perceptual input; a Percept Sequence is the complete history.",
          "Agent Function: maps percept sequences to actions — f: P* → A",
          "Agent Program: the concrete implementation of the agent function.",
          "Rationality: An agent is rational if it does the right thing — maximizes its performance measure based on percept history and built-in knowledge.",
          "Rational Agent ≠ Omniscient Agent. Rationality maximizes expected performance; omniscience knows actual outcome.",
          "Information Gathering (Exploration): A rational agent should gather information to make better future decisions.",
          "Autonomy: A rational agent should rely on its own percepts rather than solely on prior knowledge."
        ]
      },
      {
        heading: "PEAS Framework",
        content: [
          "PEAS = Performance Measure, Environment, Actuators, Sensors",
          "Example – Automated Taxi Driver:",
          "  Performance: Safe, fast, legal, comfortable trip, maximize profits",
          "  Environment: Roads, traffic, pedestrians, customers",
          "  Actuators: Steering, accelerator, brake, signal, horn",
          "  Sensors: Cameras, sonar, speedometer, GPS, odometer, engine sensors",
          "Example – Medical Diagnosis System:",
          "  Performance: Healthy patient, minimize cost/liability",
          "  Environment: Patient, hospital, staff",
          "  Actuators: Screen display, diagnoses, tests, referrals",
          "  Sensors: Keyboard (symptom entry)"
        ]
      },
      {
        heading: "Properties of Environments (Task Environments)",
        content: [
          "1. Fully Observable vs Partially Observable: Can the agent see complete state? (Chess = fully; driving = partially)",
          "2. Deterministic vs Stochastic: Is next state determined by current state + action? (Chess = deterministic; driving = stochastic)",
          "3. Episodic vs Sequential: Is each action independent? (Photo classification = episodic; chess = sequential)",
          "4. Static vs Dynamic: Does env change while agent deliberates? (Crossword = static; driving = dynamic; chess = semidynamic)",
          "5. Discrete vs Continuous: Finite states/actions? (Chess = discrete; driving = continuous)",
          "6. Single-agent vs Multi-agent: One or more agents? (Crossword = single; chess = multi-agent competitive)",
          "7. Known vs Unknown: Does agent know physics of env? (Card games may be known but partially observable)"
        ]
      },
      {
        heading: "Types of Agents",
        content: [
          "1. Simple Reflex Agent: Selects action based on current percept only. Uses condition-action rules (IF dirty THEN suck). Cannot handle partial observability well.",
          "2. Model-Based Reflex Agent: Maintains internal state (model of the world). Uses model to track unobserved aspects. State = f(current percept + past percepts + model of world evolution + effect of actions). Algorithm: state ← UPDATE-STATE(state, action, percept, model); rule ← RULE-MATCH(state, rules); action ← rule.ACTION",
          "3. Goal-Based Agent: Has goals (desirable situations). Uses searching & planning to find action sequences. Model + Internal State + Prediction + Goals = Final Action. Considers future consequences.",
          "4. Utility-Based Agent: Uses utility function to measure how 'happy' the agent is in a state. Resolves conflicts between goals. Expected Utility = sum of P(outcome) × U(outcome). Maximizes expected utility.",
          "5. Learning Agent: Has four components – Performance element (acts), Critic (evaluates vs performance standard), Learning element (improves performance element), Problem generator (suggests exploratory actions)."
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Module 2: Automated Problem Solving",
    lectures: 8,
    syllabus: "Search based problem solving, State space search, Heuristic search, Game tree search, Local search, Search in complex environments",
    topics: [
      {
        heading: "Problem Solving Agents & Problem Formulation",
        content: [
          "A problem-solving agent formulates a goal and a problem, then searches for a solution sequence of actions.",
          "5 components of a Problem:",
          "1. Initial State: Starting configuration",
          "2. Actions: Set of possible actions (successor function)",
          "3. Transition Model: Result(s, a) → new state",
          "4. Goal Test: Checks if state is goal",
          "5. Path Cost: Assigns numeric cost to each path",
          "Example – Romania Problem: Find route from Arad to Bucharest.",
          "  States: Cities in Romania",
          "  Actions: Drive between connected cities",
          "  Goal: Be in Bucharest",
          "  Path Cost: Road distance"
        ]
      },
      {
        heading: "Problem Characteristics",
        content: [
          "Is the problem decomposable? Can it be split into sub-problems? (AND-OR graph)",
          "Can solution steps be ignored or undone? (Backup if needed)",
          "Is the universe predictable? (Deterministic vs stochastic)",
          "Is a good solution absolute or relative? Absolute = optimal (TSP). Relative = any acceptable path.",
          "Is the solution a state or a path? Water jug = path. Is Marcus alive? = state.",
          "Role of knowledge: Chess needs less knowledge (legal moves + search). Reading newspapers needs enormous knowledge.",
          "Does the task require human interaction? Solitary (e.g., root-finding) vs. conversational problems."
        ]
      },
      {
        heading: "Production System",
        content: [
          "A model of computation implementing search algorithms and modeling human problem solving.",
          "Components:",
          "a) Production Rules: IF (condition) THEN (action) – A→B pairs",
          "b) Knowledge Base / Working Memory: Stores current facts; rules/facts for decision-making",
          "c) Control Strategy: Decides which rule to apply when multiple match. Requirements: must cause motion, must be systematic",
          "d) Rule Applier (Inference Engine): Matches rules with facts, fires applicable rule, updates working memory",
          "Water Jug Problem: 4L and 3L jugs, no markings. Goal: get exactly 2L in 4L jug.",
          "  State: (x, y) where x = water in 4L jug, y = water in 3L jug",
          "  Initial State: (0, 0)",
          "  Goal State: (2, 0)",
          "  Rules: Fill 4L, Fill 3L, Empty 4L, Empty 3L, Pour 4→3, Pour 3→4"
        ]
      },
      {
        heading: "Uninformed (Blind) Search Strategies",
        content: [
          "Uninformed search has no additional information about states beyond the problem definition.",
          "Measures: Completeness, Optimality, Time Complexity O(b^d), Space Complexity O(b^d)",
          "b = branching factor, d = depth of shallowest goal, m = max depth",
          "",
          "BFS (Breadth-First Search):",
          "  Uses FIFO queue. Expands shallowest unexpanded node first.",
          "  Algorithm: Create NODE-LIST with initial state. Until goal found or list empty: Remove first element E, apply each rule, add new states to END of list.",
          "  Example path: S→A→B→C→D→G→H→E→F→I→K",
          "  Time: O(b^d), Space: O(b^d). COMPLETE and OPTIMAL (unit cost).",
          "  Disadvantage: Requires lots of memory; slow if goal is deep.",
          "",
          "DFS (Depth-First Search):",
          "  Uses LIFO stack. Follows each path to its greatest depth first.",
          "  Time: O(b^m), Space: O(bm) – linear in depth.",
          "  NEITHER COMPLETE (loops in infinite spaces) NOR OPTIMAL.",
          "  Advantage: Very little memory; can find solution quickly if lucky.",
          "",
          "Depth-Limited Search:",
          "  DFS with a predetermined depth limit L. Nodes at depth L treated as having no successors.",
          "  Two failure conditions: Standard failure (no solution) and Cutoff failure (no solution within limit).",
          "  Memory efficient. Disadvantage: Incomplete if solution is deeper than L.",
          "",
          "Iterative Deepening Search (IDS):",
          "  Combines benefits of BFS and DFS. Runs DLS with L=0,1,2,... until goal found.",
          "  Time: O(b^d). Space: O(bd). COMPLETE and OPTIMAL.",
          "  Nodes at deeper levels generated multiple times but overhead is small.",
          "",
          "Uniform Cost Search (UCS):",
          "  Expands node with lowest path cost g(n). Uses priority queue ordered by g(n).",
          "  COMPLETE and OPTIMAL for non-negative step costs.",
          "  Time/Space: O(b^(1+⌊C*/ε⌋)) where C* = optimal cost, ε = minimum step cost.",
          "",
          "Bidirectional Search:",
          "  Simultaneously searches forward from initial state and backward from goal.",
          "  Time/Space: O(b^(d/2)) – much more efficient.",
          "  Challenge: Defining predecessors and checking if frontiers overlap."
        ]
      },
      {
        heading: "Heuristic (Informed) Search",
        content: [
          "Uses problem-specific knowledge (heuristic function h(n)) to guide search.",
          "h(n) = estimated cost from node n to goal. h(goal) = 0.",
          "",
          "Greedy Best-First Search:",
          "  f(n) = h(n). Expands node that appears closest to goal.",
          "  Uses priority queue ordered by h(n).",
          "  Algorithm: OPEN list with start node. Remove lowest h(n) node. Expand and add to OPEN. Put expanded in CLOSED.",
          "  Romania example: Using straight-line distance heuristic h_SLD.",
          "    h_SLD(Arad) = 366. Greedy path: Arad→Sibiu→Fagaras→Bucharest (not optimal).",
          "  NOT COMPLETE (can loop), NOT OPTIMAL. Time/Space: O(b^m).",
          "",
          "A* Search:",
          "  f(n) = g(n) + h(n) where g(n) = actual cost from start, h(n) = estimated cost to goal.",
          "  Admissible heuristic: h(n) ≤ h*(n) (never overestimates).",
          "  COMPLETE and OPTIMAL with admissible heuristic.",
          "  A* = UCS if h(n) = 0 for all nodes.",
          "  Romania example: Finds optimal path Arad→Sibiu→Rimnicu→Pitesti→Bucharest (418 km).",
          "  Time/Space: O(b^d) worst case, but much better in practice with good heuristic.",
          "",
          "Admissible and Consistent Heuristics:",
          "  Admissible: h(n) ≤ h*(n) — never overestimates.",
          "  Consistent (Monotone): h(n) ≤ c(n,a,n') + h(n') — triangle inequality.",
          "  Every consistent heuristic is admissible.",
          "  Example admissible heuristics for 8-puzzle: h1 = number of misplaced tiles; h2 = Manhattan distance.",
          "  h2 dominates h1 (h2 ≥ h1), so h2 is better."
        ]
      },
      {
        heading: "Local Search & Optimization",
        content: [
          "Useful when the path doesn't matter, only the goal state. Uses very little memory.",
          "",
          "Hill Climbing (Greedy Local Search):",
          "  Always moves to the neighbor with highest value (steepest ascent).",
          "  Problems: Local maxima, Ridges, Plateaux (flat areas).",
          "  Variants: Steepest-Ascent Hill Climbing, Stochastic Hill Climbing (random neighbor selection), Random-Restart Hill Climbing.",
          "",
          "Simulated Annealing:",
          "  Allows downhill moves with probability e^(ΔE/T), where T = temperature.",
          "  Temperature decreases over time (cooling schedule).",
          "  Escapes local optima by accepting worse solutions probabilistically.",
          "  Advantages: Finds optimal solution, easy to code, better than greedy, converges with large iterations.",
          "  Disadvantages: Slow, hard to tune parameters.",
          "",
          "Genetic Algorithms:",
          "  Population of states (chromosomes). Uses selection, crossover, mutation.",
          "  Fitness function rates each state (e.g., for 8-queens: number of non-attacking pairs).",
          "  8-queens example: Max fitness = 28 (all pairs non-attacking). States with fitness 24,23,20,11. Fitness prob: 24/78 = 31%.",
          "  Selection: Pick pairs with probability proportional to fitness.",
          "  Crossover: Split strings at random crossover point, combine halves.",
          "  Mutation: Randomly change a digit with small probability."
        ]
      },
      {
        heading: "Game Tree Search",
        content: [
          "Games are adversarial search problems with two agents: MAX (us) and MIN (opponent).",
          "Minimax Algorithm:",
          "  Perfect play for deterministic, fully observable games.",
          "  MAX chooses move with maximum minimax value. MIN chooses move with minimum minimax value.",
          "  Time: O(b^m), Space: O(bm). COMPLETE and OPTIMAL against optimal opponent.",
          "",
          "Alpha-Beta Pruning:",
          "  Prunes branches that cannot affect the final decision.",
          "  α = best value MAX can guarantee (initially -∞). β = best value MIN can guarantee (initially +∞).",
          "  Prune if: MAX node returns value ≥ β (MIN ancestor won't allow). MIN node returns value ≤ α (MAX ancestor won't allow).",
          "  Time: O(b^(m/2)) with perfect ordering = doubles the depth we can search.",
          "",
          "Games with Uncertainty (Expectiminimax):",
          "  Chance nodes added for dice rolls/random events.",
          "  Utility of chance node = expected value = Σ P(die result) × minimax(outcome)."
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Module 3: Knowledge Representation & Reasoning",
    lectures: 10,
    syllabus: "Knowledge based agents, Propositional logic, Propositional to predicate logic, Propositional logic-based agents, First order predicate logic, Knowledge representation in FOL, Forward chaining, Backward chaining, Inference by resolution refutation",
    topics: [
      {
        heading: "Knowledge-Based Agents",
        content: [
          "Central component: Knowledge Base (KB) – a set of sentences in a knowledge representation language.",
          "TELL: Add new sentences. ASK: Query knowledge. Both may involve inference.",
          "KB-AGENT algorithm:",
          "  TELL(KB, MAKE-PERCEPT-SENTENCE(percept, t))",
          "  action ← ASK(KB, MAKE-ACTION-QUERY(t))",
          "  TELL(KB, MAKE-ACTION-SENTENCE(action, t))",
          "  t ← t + 1; return action",
          "",
          "Three levels of knowledge-based agent:",
          "1. Knowledge Level: What the agent knows and its goals.",
          "2. Logical Level: How knowledge is encoded as logical statements (propositions, predicates, if-then rules).",
          "3. Implementation Level: Physical representation; how logic is executed.",
          "",
          "Production Rules: IF (at bus stop AND bus arrives) THEN (get on bus)",
          "Working memory: Stores current state of problem-solving."
        ]
      },
      {
        heading: "The Wumpus World",
        content: [
          "4×4 cave: 16 rooms, no diagonal connections. Agent starts at [1,1] facing right.",
          "Contents: Wumpus (stationary, eats agent), Pits (agent gets stuck), Gold (goal), Agent with one arrow.",
          "Percepts: [Stench, Breeze, Glitter, Bump, Scream]",
          "  Stench – adjacent to Wumpus. Breeze – adjacent to Pit. Glitter – Gold in current room. Bump – hit wall. Scream – Wumpus killed.",
          "",
          "PEAS for Wumpus:",
          "  Performance: +1000 (gold), -1000 (death), -1 per move, -10 for arrow",
          "  Environment: 4×4 cave with Wumpus, pits, gold",
          "  Actuators: Move Forward, Turn Right/Left, Shoot, Grab, Release",
          "  Sensors: Stench, Breeze, Glitter, Bump, Scream",
          "",
          "Properties: Partially Observable, Deterministic, Sequential, Static, Discrete, Single-Agent",
          "",
          "Inference with Logic:",
          "  [1,1]=Safe (given). [1,2]=Breeze → one of [1,3],[2,2] has Pit. [2,1]=Stench → Wumpus in [1,1],[3,1],[2,2]. [1,1] safe → Wumpus not at [1,1]. [2,2]=Stench → narrow Wumpus location. With enough exploration, agent can deduce safe squares."
        ]
      },
      {
        heading: "Propositional Logic",
        content: [
          "Atomic sentences: True, False, P, Q, R (propositional symbols).",
          "Logical connectives: ¬ (NOT), ∧ (AND), ∨ (OR), ⇒ (IMPLIES), ⇔ (BICONDITIONAL)",
          "Operator precedence: ¬, =, ∧, ∨, ⇒, ⇔",
          "",
          "Truth Table (Key rows):",
          "  P  | Q  | ¬P | P∧Q | P∨Q | P⇒Q | P⇔Q",
          "  T  | T  |  F |  T  |  T  |  T  |  T",
          "  T  | F  |  F |  F  |  T  |  F  |  F",
          "  F  | T  |  T |  F  |  T  |  T  |  F",
          "  F  | F  |  T |  F  |  F  |  T  |  T",
          "",
          "Validity: True in ALL models. Satisfiable: True in SOME model. Unsatisfiable: True in NO model.",
          "Entailment: KB ⊨ α — α is true in all models where KB is true.",
          "",
          "Inference Rules:",
          "  Modus Ponens: A, A⇒B → B",
          "  And-Elimination: A∧B → A",
          "  Resolution: (A∨B), (¬B∨C) → (A∨C)",
          "",
          "Wumpus axioms (examples):",
          "  B1,1 ⇔ (P1,2 ∨ P2,1) — [1,1] is breezy iff adjacent pit",
          "  S1,1 ⇔ (W1,2 ∨ W2,1) — [1,1] is stenchy iff adjacent Wumpus"
        ]
      },
      {
        heading: "Horn Clauses & Definite Clauses",
        content: [
          "Horn Clause: A disjunction with at most ONE positive literal.",
          "  Form: ¬X1 ∨ ¬X2 ∨ ... ∨ ¬Xn ∨ Y  (equivalent to: X1 ∧ X2 ∧ ... ∧ Xn ⇒ Y)",
          "  Special cases: Zero positive literals = Goal Clause (e.g., ¬A∨¬B = A∧B is false).",
          "",
          "Converting to Horn Clause:",
          "  (A∧B)⇒C : = ¬(A∧B)∨C = ¬A∨¬B∨C ✓ (one positive literal C)",
          "  (A∧¬B)⇒C : = ¬A∨B∨C ✗ (two positive literals B and C – NOT Horn)",
          "",
          "Inference with Horn Clauses: Forward Chaining and Backward Chaining."
        ]
      },
      {
        heading: "Forward Chaining & Backward Chaining",
        content: [
          "Forward Chaining (Data-driven):",
          "  Start from known facts (data). Apply rules to derive new facts. Continue until goal is derived or no new facts added.",
          "  Example: Know: A, B. Rules: A∧B⇒C, C⇒D. Forward: A,B → C → D ✓",
          "  Complete for Horn clause KBs. Used in expert systems, business rule engines.",
          "",
          "Backward Chaining (Goal-driven):",
          "  Start from goal (query). Find rules that conclude the goal. Prove premises recursively.",
          "  Example: Prove D. D requires C. C requires A∧B. A,B are known facts. ✓",
          "  More efficient if goal state is known. Used in Prolog, theorem proving.",
          "",
          "Comparison:",
          "  Forward: works well with many known facts, fewer goals",
          "  Backward: works well when goal is specific, fewer facts to examine"
        ]
      },
      {
        heading: "Resolution Refutation",
        content: [
          "Proof by contradiction: To prove α, assume ¬α, add it to KB, try to derive empty clause [].",
          "  If empty clause derived → contradiction → ¬α is false → α is true.",
          "",
          "Resolution Algorithm Example:",
          "  KB: {C}, {D}, {B,¬D}, {A,¬B,¬C}. Prove {A}.",
          "  Step 1: Assume ¬A. Add {¬A} to clauses.",
          "  Step 2: Resolve {A,¬B,¬C} with {¬A} → {¬B,¬C}",
          "  Step 3: Resolve {¬B,¬C} with {B,¬D} → {¬C,¬D}",
          "  Step 4: Resolve {¬C,¬D} with {C} → {¬D}",
          "  Step 5: Resolve {¬D} with {D} → [] Empty clause!",
          "  Therefore A is entailed.",
          "",
          "Sunny-Warm Example:",
          "  KB: (S∧W)⇒E, R⇒Wet, S, W. Goal: E (Enjoy)",
          "  Assume ¬E. Convert to CNF: {¬S∨¬W∨E}, {S}, {W}, {¬E}",
          "  Resolve {¬S∨¬W∨E} with {¬E} → {¬S∨¬W}",
          "  Resolve {¬S∨¬W} with {S} → {¬W}",
          "  Resolve {¬W} with {W} → [] Therefore E is true."
        ]
      },
      {
        heading: "First Order Logic (FOL / Predicate Logic)",
        content: [
          "FOL overcomes limitations of propositional logic: can express objects, relations, functions.",
          "Propositional drawbacks: Cannot express Relations like Brother(R,J), Functions like LeftLeg(R), or Objects.",
          "",
          "Elements of FOL:",
          "1. Constant Symbols: Stand for objects (Richard, John, Crown)",
          "2. Predicate Symbols: Stand for relations (Brother, OnHead, Person, King)",
          "3. Function Symbols: Stand for functions (LeftLeg, Mother)",
          "4. Variables: x, y, z (placeholders in predicates)",
          "5. Connectives: ¬, ∧, ∨, ⇒, ⇔",
          "6. Quantifiers: ∀ (For All), ∃ (There Exists)",
          "",
          "Example Model (5 objects): Richard the Lionheart, King John, Richard's left leg, John's left leg, a Crown.",
          "  Unary Properties: Person(R), Person(J), King(J), Crown(crown)",
          "  Binary Relations: Brother(R,J), Brother(J,R), OnHead(Crown,J)",
          "  Unary Functions: LeftLeg(R)=leg1, LeftLeg(J)=leg2",
          "",
          "Sentence Structure:",
          "  Atomic: Predicate(Term,...) or Term=Term. Example: Brother(Richard, John)",
          "  Complex: Uses connectives. Example: King(John) ∧ Brother(Richard,John)",
          "  Quantified: ∀x Person(x)⇒Mortal(x), ∃x Crown(x)∧OnHead(x,John)",
          "",
          "Operator Precedence: ¬, =, ∧, ∨, ⇒, ⇔"
        ]
      },
      {
        heading: "Knowledge Representation in FOL",
        content: [
          "Kinship domain examples:",
          "  ∀x,y Parent(x,y) ⇔ Child(y,x)",
          "  ∀x,y Sibling(x,y) ⇔ ∃z Parent(z,x) ∧ Parent(z,y) ∧ x≠y",
          "  ∀x,y,z Parent(x,y) ∧ Ancestor(y,z) ⇒ Ancestor(x,z)",
          "",
          "General Situations:",
          "  ∀x Animal(x) ⇒ Loves(Jack,x)  — Jack loves all animals",
          "  ∀x∀y Animal(y) ∧ Kills(x,y) ⇒ ¬Loves(Jack,x)  — Jack doesn't love anyone who kills animals",
          "  ∀x∀y Animal(x) ∧ Eats(y,x) ∧ Alive(y) ⇒ Food(x)  — anything eaten by something alive is food",
          "",
          "Forward chaining example (Marcus):",
          "  Given: Man(Marcus), Pompeian(Marcus), BornIn(Marcus,40AD), ∀x Man(x)⇒Mortal(x),",
          "  AllPompeiansDied(79AD), ∀x Mortal(x)∧BornMoreThan150YearsAgo(x)⇒Dead(x)",
          "  Solution 1 path: Man→Mortal, Born40→Age1951, Mortal+Age1951→Dead",
          "  Solution 2 path: Pompeian+79AD→Dead"
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Module 4: Planning & Probabilistic Reasoning",
    lectures: 8,
    syllabus: "Planning in AI, Components of a planning problem, Types of planning in AI, Reasoning under uncertainty, Bayesian Inference, Probabilistic reasoning, Belief networks",
    topics: [
      {
        heading: "Classical Planning in AI",
        content: [
          "Classical planning: fully observable, deterministic environment. Goal = find sequence of actions (plan) from initial state to goal state.",
          "States represented using ground (no variables), functionless fluents (boolean predicates).",
          "  Example fluents: At(robot, Room1), Have(Cake), Eaten(cake)",
          "",
          "PDDL (Planning Domain Definition Language):",
          "  Describes planning problems formally with: Initial State, Goal conditions, Action schemas (preconditions + effects).",
          "  Fluents change over time based on actions.",
          "  Example: At(robot,Room1) changes to At(robot,Room2) after Move action.",
          "",
          "Action Schema format:",
          "  Action(Buy(isbn),",
          "    PRECOND: ¬Own(isbn),",
          "    EFFECT: Own(isbn))",
          "",
          "Air Cargo Problem (10 airports, 5 planes each, 20 cargo pieces):",
          "  Branching factor: Fly 50×9=450, Load 20×5×10=1000, Total min=1450, max=10450.",
          "  Simple solution: Load 20 cargo into one plane at A, fly to B, unload."
        ]
      },
      {
        heading: "Types of Planning & Search for Plans",
        content: [
          "1. Forward (Progression) Search:",
          "  Start from initial state, apply actions forward to reach goal.",
          "  Problem: 10 billion ISBNs → must enumerate all ground actions.",
          "  Use heuristics: A*, Greedy BFS, Dijkstra, IDA*.",
          "",
          "2. Backward (Regression) Search:",
          "  Start from goal, apply inverse of actions backward to initial state.",
          "  Regression formula: g' = (g − ADD(a)) ∪ Precond(a)",
          "  Example: Goal = At(C1,JFK). Action = Move(C1,SFO,JFK). Precond = At(C1,SFO). Regressed state = At(C1,SFO).",
          "  Example: Goal = At(C2,SFO). Action = Unload(C2,p,SFO). Regressed = In(C2,p) ∧ At(p,SFO) ∧ ...",
          "  Relevant-states search: only considers actions relevant to current goal.",
          "",
          "3. Planning as Boolean Satisfiability (SATPlan):",
          "  Encode planning problem as propositional logic formula. Use SAT solver.",
          "  State variables: Have(Cake) = True/False. Action variables: Move(A,B,t) = True if executed at time t.",
          "  Precondition axioms: Move(A,B,t) only if At(A,t).",
          "  Effect axioms: If Move(A,B,t) then At(B,t+1) and ¬At(A,t+1).",
          "",
          "4. Hybrid Propositional Logical Agent:",
          "  Combines propositional logic (representation) with SAT solving (plan discovery).",
          "  'Logic defines what must be true; SAT solver finds how it can be true.'",
          "",
          "5. Situation Calculus:",
          "  First-order logic formalism for planning.",
          "  Initial situation S0. If s is situation and a is action, Result(s,a) is also situation.",
          "  Fluents: At(x,l,s) = object x at location l in situation s.",
          "  Possibility axiom: Φ(s) ⇒ Poss(a,s).",
          "  Example: Alive(Agent,s) ∧ Have(Agent,Arrow,s) ⇒ Poss(Shoot,s)",
          "",
          "6. Partially Ordered Plans (POP):",
          "  Plan = set of actions + ordering constraints.",
          "  Actions that do not causally conflict can be parallelized.",
          "  Tire problem: Remove(Spare,Trunk) and Remove(Flat,Axle) can occur in any order before PutOn(Spare,Axle).",
          "",
          "7. Planning as Constraint Satisfaction (CSP):",
          "  Variables = actions/states, Domains = possible values, Constraints = preconditions/effects/temporal ordering.",
          "  Temporal constraint: Drive(home,airport) < Board(flight).",
          "  Start(car) must happen before Drive(car)."
        ]
      },
      {
        heading: "Uncertainty & Probabilistic Reasoning",
        content: [
          "Sources of uncertainty: Partial observability, Nondeterminism, sensor noise, ambiguity.",
          "",
          "Basic Probability:",
          "  P(A) = probability of event A. 0 ≤ P(A) ≤ 1.",
          "  P(A) + P(¬A) = 1.",
          "  Joint probability: P(A,B) = P(A∩B).",
          "  Conditional probability: P(A|B) = P(A∩B) / P(B).",
          "  Chain rule: P(A,B) = P(A|B) × P(B) = P(B|A) × P(A).",
          "  Marginalization: P(A) = Σ_B P(A,B) = Σ_B P(A|B)P(B).",
          "",
          "Independence:",
          "  A and B independent: P(A|B) = P(A), i.e., P(A,B) = P(A)P(B).",
          "  Conditional independence: P(A|B,C) = P(A|C) — A independent of B given C."
        ]
      },
      {
        heading: "Bayesian Inference",
        content: [
          "Bayes' Rule: P(A|B) = P(B|A) × P(A) / P(B)",
          "  P(A) = Prior probability (belief before evidence)",
          "  P(B|A) = Likelihood (probability of evidence given hypothesis)",
          "  P(B) = Marginal probability (normalizing constant)",
          "  P(A|B) = Posterior probability (updated belief after evidence)",
          "",
          "Example — Medical Diagnosis:",
          "  P(Toothache) = 0.108, P(Cavity) = 0.2, P(Toothache|Cavity) = 0.6",
          "  P(Cavity|Toothache) = (0.6 × 0.2) / 0.108 = 0.12/0.108 = 1.11... (normalize properly)",
          "",
          "Full Joint Distribution:",
          "  For n binary variables → 2^n entries.",
          "  Example 3 variables: 8 entries. Sum of all probs = 1.",
          "",
          "Naïve Bayes Classifier:",
          "  P(C|F1,F2,...,Fn) ∝ P(C) × Π P(Fi|C) (assumes features independent given class)"
        ]
      },
      {
        heading: "Belief Networks (Bayesian Networks)",
        content: [
          "A Directed Acyclic Graph (DAG) where each node = random variable, edges = dependencies.",
          "Each node has Conditional Probability Table (CPT): P(X | Parents(X)).",
          "Conditional Independence: P(X | Parents(X), Non-descendants(X)) = P(X | Parents(X)).",
          "",
          "Heart Disease Bayesian Network Example:",
          "  Nodes: Age(A) → Cholesterol(C), BloodPressure(BP), Exercise(E) → HeartDisease(H) → ChestPain(CP), TestResult(T)",
          "  Prior: P(A=Young)=0.5, P(A=Old)=0.5",
          "  CPTs: P(C=High|A=Old)=0.6, P(BP=High|A=Old)=0.7, P(E=Low|A=Old)=0.9",
          "         P(H=Yes|C=High,BP=High,E=Low)=0.8",
          "         P(CP=Yes|H=Yes)=0.7, P(CP=Yes|H=No)=0.1",
          "         P(T=Positive|H=Yes)=0.9, P(T=Positive|H=No)=0.2",
          "",
          "Joint Probability Calculation:",
          "  P(A,C,BP,E,H,CP,T) = P(A)×P(C|A)×P(BP|A)×P(E|A)×P(H|C,BP,E)×P(CP|H)×P(T|H)",
          "  P(Old,High,High,Low,Yes,Yes,Positive) = 0.5×0.6×0.7×0.9×0.8×0.7×0.9 = 0.0952 (9.52%)",
          "",
          "Inference Example:",
          "  Given: Age=55, C=High, BP=High, E=No. Find P(H=Yes|...).",
          "  By conditional independence: P(H=Yes|A=55,C=High,BP=High,E=No) = P(H=Yes|C=High,BP=High,E=No) = 0.8",
          "",
          "  Total Probability of Chest Pain:",
          "  P(CP=Yes) = P(CP=Yes|H=Yes)×P(H=Yes) + P(CP=Yes|H=No)×P(H=No)",
          "             = 0.7×0.8 + 0.1×0.2 = 0.56 + 0.02 = 0.58",
          "",
          "  Total Probability of Positive Test:",
          "  P(T=Positive) = 0.9×0.8 + 0.2×0.2 = 0.72 + 0.04 = 0.76"
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Module 5: Learning",
    lectures: 8,
    syllabus: "Machine learning fundamentals, Forms of learning, Learning decision trees, Neural networks-based learning, Deep learning fundamentals",
    topics: [
      {
        heading: "Machine Learning Fundamentals",
        content: [
          "Mitchell (1997): 'A computer program is said to learn from experience E with respect to some class of tasks T and performance measure P, if its performance at tasks in T, as measured by P, improves with experience E.'",
          "ML allows tackling tasks too difficult for fixed programs written by humans.",
          "An Example: A collection of features measured from an object, represented as vector x ∈ Rⁿ.",
          "",
          "Types of ML Tasks:",
          "1. Classification: Specify which of k categories input belongs to. Output: f: Rⁿ→{1,...,k}. Examples: Object recognition, spam detection.",
          "2. Regression: Predict a numerical value. Output: f: Rⁿ→R. Example: Stock price prediction.",
          "3. Density Estimation: P(x) — find probability distribution over input space.",
          "4. Missing Value Imputation: Predict missing entries from incomplete data.",
          "5. Denoising: Clean corrupted data.",
          "6. Synthesis & Sampling: Generate new examples resembling training data.",
          "7. Anomaly Detection: Find rare/unusual data points.",
          "8. Structured Output: Express sequence-to-sequence mappings."
        ]
      },
      {
        heading: "Forms of Learning",
        content: [
          "1. Supervised Learning:",
          "  Dataset: (xi, yi) pairs where yi is the label/target.",
          "  Goal: Learn f such that ŷ=f(x) ≈ y for unseen x.",
          "  Algorithms: Linear Regression, Logistic Regression, Decision Trees, SVM, Neural Networks.",
          "",
          "2. Unsupervised Learning:",
          "  Dataset: Only features xi, no labels.",
          "  Goal: Discover hidden patterns, structure, or distribution.",
          "  Sub-tasks: Clustering (k-means), Density estimation, Dimensionality reduction (PCA), Denoising.",
          "  Three representation types: Low-dimensional (compress info), Sparse (mostly zeros), Independent (no redundancy between dimensions).",
          "",
          "3. Reinforcement Learning:",
          "  Agent interacts with environment, receives rewards/penalties.",
          "  Goal: Maximize total reward over time.",
          "  No labeled data – learns from trial and error.",
          "",
          "Bias-Variance Tradeoff:",
          "  Bias: Error from overly simplistic model (underfitting). High bias = doesn't fit training data.",
          "  Variance: Error from model too sensitive to training data (overfitting). High variance = doesn't generalize.",
          "  Goal: Low bias AND low variance. MSE = Bias² + Variance + Noise.",
          "  Underfitting: Straight line that can't fit the data points (high bias, low variance).",
          "  Overfitting: Curvy line that fits all points but fails on unseen data (low bias, high variance).",
          "",
          "Model Capacity:",
          "  Low capacity: Simple linear model, underfits (high bias, low variance).",
          "  High capacity: Complex polynomial, overfits (low bias, high variance).",
          "  Regularization: Adding size constraints (max depth, min samples) to prevent overfitting."
        ]
      },
      {
        heading: "Principal Component Analysis (PCA)",
        content: [
          "Dimensionality reduction technique for unsupervised learning.",
          "Goal: Find directions (principal components) of maximum variance in data.",
          "Projects high-dimensional data to lower-dimensional subspace.",
          "PCA finds orthogonal directions (components) ordered by explained variance.",
          "Applications: Data compression, visualization, noise reduction, feature extraction.",
          "Low-dimensional representations: Less redundancy, preserve most information."
        ]
      },
      {
        heading: "Decision Trees",
        content: [
          "Tree structure for classification/regression. Each internal node = decision on a feature. Each leaf = prediction.",
          "Binary decision tree: Each node sends input left (0) or right (1).",
          "  Internal nodes = circles (decisions), Leaf nodes = squares (predictions).",
          "",
          "Training: Recursively split data on features that best separate classes.",
          "  Split criteria: Information Gain (ID3), Gini Index (CART), Gain Ratio (C4.5).",
          "",
          "Properties:",
          "  Non-parametric (if grown to arbitrary size): No fixed equation, size depends on data.",
          "  Parametric in practice (with regularization): Max depth, min samples per split.",
          "  Non-overlapping regions: Each leaf corresponds to one region of input space.",
          "  Each point in a region gets the same prediction.",
          "",
          "Advantages: Interpretable, handles categorical data, no scaling needed, fast prediction.",
          "Disadvantages: Prone to overfitting, unstable (high variance), not optimal for regression.",
          "",
          "Example rule set:",
          "  IF attendance > 75 AND marks > 50 THEN Pass ELSE Fail"
        ]
      },
      {
        heading: "Neural Networks: Fundamentals",
        content: [
          "Inspired by biological neurons. A neuron: receives inputs, computes weighted sum, applies activation function, outputs signal.",
          "Perceptron: simplest neural network unit.",
          "  Output: y = f(w₁x₁ + w₂x₂ + ... + wₙxₙ + b)",
          "  f = activation function.",
          "",
          "Activation Functions:",
          "  Sigmoid: σ(z) = 1/(1+e^(-z)). Range (0,1). Squeezes output to probability. Used in binary classification output.",
          "  Tanh: tanh(z) = (e^z - e^(-z))/(e^z + e^(-z)). Range (-1,1). Zero-centered. Used in hidden layers.",
          "  ReLU: f(z) = max(0,z). Range [0,∞). Fast, sparse activation. Most popular for hidden layers.",
          "  Softmax: f(zi) = e^zi / Σe^zj. Range (0,1), sums to 1. Used in multi-class output layer.",
          "",
          "Multi-Layer Perceptron (MLP) / Feedforward Network:",
          "  Layers: Input layer → Hidden layer(s) → Output layer.",
          "  Equations for 1 hidden layer:",
          "    h = σ(Wx + b)  [hidden layer]",
          "    z = Uh         [pre-output]",
          "    y = softmax(z) [output]",
          "  W ∈ R^(n1×n0), U ∈ R^(n2×n1), b ∈ R^n1",
          "",
          "Why nonlinear activations? Without nonlinearity, multiple linear layers reduce to a single linear transformation — the network cannot learn complex patterns.",
          "Logistic regression = 1-layer neural network with sigmoid output."
        ]
      },
      {
        heading: "Training Neural Networks: Backpropagation",
        content: [
          "Goal: Find weights that minimize loss function L(W,U,b).",
          "",
          "Loss Functions:",
          "  Binary Cross-Entropy (sigmoid output): L = -[y·log(ŷ) + (1-y)·log(1-ŷ)]",
          "  Categorical Cross-Entropy (softmax output): L = -Σ y_k · log(ŷ_k)",
          "  MSE (regression): L = (1/n)Σ(y - ŷ)²",
          "",
          "Gradient Descent:",
          "  w ← w - η × ∂L/∂w   (η = learning rate)",
          "  Compute gradient of loss w.r.t. all parameters.",
          "",
          "Backpropagation Algorithm:",
          "  Forward pass: Compute activations layer by layer → get prediction and loss.",
          "  Backward pass: Compute gradients using chain rule from output to input.",
          "",
          "Computation Graph (L(a,b,c) = c(a+2b), a=3, b=1, c=-2):",
          "  d = 2×b = 2, e = a+d = 5, L = c×e = -10",
          "  Backward: ∂L/∂e = c = -2, ∂L/∂c = e = 5",
          "  ∂L/∂d = ∂L/∂e × ∂e/∂d = -2×1 = -2",
          "  ∂L/∂b = ∂L/∂d × ∂d/∂b = -2×2 = -4",
          "  ∂L/∂a = ∂L/∂e × ∂e/∂a = -2×1 = -2",
          "",
          "Derivative of sigmoid: σ'(z) = σ(z)(1-σ(z))",
          "Derivative of tanh: tanh'(z) = 1 - tanh²(z)",
          "",
          "Backpropagation procedure:",
          "1. Initialize weights to small random numbers (e.g., -0.5 to 0.5). Biases initialized similarly.",
          "2. Forward propagate: compute net input & output of each unit. netj = Σ wi×xi + bj",
          "3. Compute output error. Back-propagate errors.",
          "4. Update weights: Δwij = η × δj × xi",
          "5. Stop when: weight changes < threshold, misclassification < threshold, or epochs expired.",
          "",
          "Example (from slide 194): Network with X=(1,0,1).",
          "  Given initial weights and biases, compute forward pass activations, compare to target, compute error δ, update weights."
        ]
      },
      {
        heading: "Deep Learning Fundamentals",
        content: [
          "Deep learning = neural networks with many hidden layers (depth > 2).",
          "Representation learning: automatically discovers useful features from raw data.",
          "",
          "Depth and Capacity:",
          "  Deeper networks: more expressive, but harder to train.",
          "  Layer notation: W[l] = weights at layer l, b[l] = biases at layer l.",
          "  n_j = number of units at layer j.",
          "  Activation function g(·): ReLU or tanh for hidden layers; softmax for output.",
          "",
          "Deep Feedforward Network equations:",
          "  h[0] = x (input)",
          "  h[l] = g(W[l]·h[l-1] + b[l])  for l = 1,...,L-1",
          "  y = softmax(W[L]·h[L-1] + b[L])",
          "",
          "Neural network architecture choices:",
          "  Number of input units = number of features (attributes)",
          "  Number of output units = number of classes (classification) or 1 (regression)",
          "  Number of hidden layers and units per layer: tuned by experimentation or validation set.",
          "  Input normalization: scale inputs to [0,1] to speed up training.",
          "",
          "Neural Network as Multinomial Logistic Regression:",
          "  'A neural network is like multinomial logistic regression, but with many layers and intermediate activations (tanh, ReLU, sigmoid).'",
          "  Softmax converts final layer to probability distribution."
        ]
      }
    ]
  }
];

export const theoryAndNumericals = [
  {
    category: "Numerical: A* Search Algorithm",
    problem: "Solve A* for Greedy Best-First example: Start=S(h=13), children A(h=12),B(h=4). B's children: E(h=8),F(h=2). F's children: I(h=9),G(h=0). Find path from S to G.",
    solution: [
      "A* uses f(n) = g(n) + h(n). For Greedy Best-First, f(n) = h(n) only.",
      "Step 1: Open={S(13)}. Expand S. Children: A(h=12), B(h=4). Open={A(12),B(4)}. Closed={S}.",
      "Step 2: Choose B (smallest h=4). Expand B. Children: E(h=8), F(h=2). Open={F(2),E(8),A(12)}. Closed={S,B}.",
      "Step 3: Choose F (smallest h=2). Expand F. Children: I(h=9), G(h=0). Open={G(0),E(8),I(9),A(12)}. Closed={S,B,F}.",
      "Step 4: Choose G (h=0). Goal found!",
      "Final Path: S → B → F → G"
    ]
  },
  {
    category: "Numerical: BFS Traversal",
    problem: "Apply BFS on tree: S has children A,B. A has children C,D. B has children G,H. C has children E,F. G has child I. E has child K. Find path from S to K.",
    solution: [
      "BFS uses FIFO Queue. Initialize Queue=[S], Visited={}.",
      "Step 1: Dequeue S. Enqueue A,B. Queue=[A,B]. Visited={S}.",
      "Step 2: Dequeue A. Enqueue C,D. Queue=[B,C,D]. Visited={S,A}.",
      "Step 3: Dequeue B. Enqueue G,H. Queue=[C,D,G,H]. Visited={S,A,B}.",
      "Step 4: Dequeue C. Enqueue E,F. Queue=[D,G,H,E,F]. Visited={S,A,B,C}.",
      "Step 5: Dequeue D (leaf). Queue=[G,H,E,F]. Visited={...D}.",
      "Step 6: Dequeue G. Enqueue I. Queue=[H,E,F,I].",
      "Step 7: Dequeue H (leaf). Queue=[E,F,I].",
      "Step 8: Dequeue E. Enqueue K. Queue=[F,I,K].",
      "Step 9: Dequeue F (leaf). Queue=[I,K].",
      "Step 10: Dequeue I (leaf). Queue=[K].",
      "Step 11: Dequeue K → Goal found!",
      "Path: S→A→C→E→K. BFS finds shortest path (fewest edges).",
      "Time/Space: O(b^d) = O(2^5) = 32"
    ]
  },
  {
    category: "Numerical: DFS Traversal",
    problem: "Apply DFS on same tree (S→{A,B}, A→{B,C}, B→{D,E}, C→{G,F}) starting from S, target G.",
    solution: [
      "DFS uses LIFO Stack. Stack=[S], Visited={}.",
      "Step 1: Pop S. Push H,A. Stack=[H,A]. Visited={S}.",
      "Step 2: Pop A. Push C,B. Stack=[H,C,B]. Visited={S,A}.",
      "Step 3: Pop B. Push E,D. Stack=[H,C,E,D]. Visited={S,A,B}.",
      "Step 4: Pop D (leaf). Stack=[H,C,E]. Visited={...D}.",
      "Step 5: Pop E (leaf). Stack=[H,C]. Visited={...E}.",
      "Step 6: Pop C. Push G,E. Stack=[H,G,E]. Visited={...C}.",
      "Step 7: Pop E (already visited, ignore). Stack=[H,G].",
      "Step 8: Pop G → Goal found!",
      "Path (backtrack): S→A→C→G",
      "DFS Order: S,A,B,D,E,C,G. Space: O(bm) linear in depth."
    ]
  },
  {
    category: "Numerical: Water Jug Problem",
    problem: "4-gallon and 3-gallon jugs, no markings. Goal: Exactly 2 gallons in the 4-gallon jug. Show solution path.",
    solution: [
      "State: (x,y) = (water in 4L jug, water in 3L jug). Start: (0,0). Goal: (2,0).",
      "Step 1: Fill 4-gallon jug → (4,0)",
      "Step 2: Pour 4L into 3L → (1,3)",
      "Step 3: Empty 3L jug → (1,0)",
      "Step 4: Pour 1L from 4L into 3L → (0,1)",
      "Step 5: Fill 4L jug → (4,1)",
      "Step 6: Pour from 4L into 3L (3L needs 2L more) → (2,3)",
      "Step 7: Empty 3L jug → (2,0) ← GOAL!",
      "Solution path: (0,0)→(4,0)→(1,3)→(1,0)→(0,1)→(4,1)→(2,3)→(2,0)"
    ]
  },
  {
    category: "Numerical: Bayesian Network - Heart Disease",
    problem: "Given: Age=Old, Cholesterol=High, BP=High, Exercise=Low. CPTs: P(C=High|Old)=0.6, P(BP=High|Old)=0.7, P(E=Low|Old)=0.9, P(H=Yes|...) =0.8, P(CP=Yes|H=Yes)=0.7, P(T=Positive|H=Yes)=0.9. Compute joint probability P(Old,High,High,Low,Yes,Yes,Positive).",
    solution: [
      "Joint probability factorizes over Bayesian Network structure:",
      "P(A,C,BP,E,H,CP,T) = P(A)×P(C|A)×P(BP|A)×P(E|A)×P(H|C,BP,E)×P(CP|H)×P(T|H)",
      "",
      "Given values:",
      "P(A=Old) = 0.5",
      "P(C=High|A=Old) = 0.6",
      "P(BP=High|A=Old) = 0.7",
      "P(E=Low|A=Old) = 0.9",
      "P(H=Yes|C=High,BP=High,E=Low) = 0.8",
      "P(CP=Yes|H=Yes) = 0.7",
      "P(T=Positive|H=Yes) = 0.9",
      "",
      "Calculation:",
      "= 0.5 × 0.6 × 0.7 × 0.9 × 0.8 × 0.7 × 0.9",
      "= 0.5 × 0.6 = 0.3",
      "0.3 × 0.7 = 0.21",
      "0.21 × 0.9 = 0.189",
      "0.189 × 0.8 = 0.1512",
      "0.1512 × 0.7 = 0.10584",
      "0.10584 × 0.9 = 0.095256",
      "≈ 0.0952 = 9.52%"
    ]
  },
  {
    category: "Numerical: Bayesian Inference - Total Probability",
    problem: "Given P(H=Yes)=0.8, P(H=No)=0.2, P(CP=Yes|H=Yes)=0.7, P(CP=Yes|H=No)=0.1. Find P(CP=Yes). Also find P(T=Positive) given P(T=Pos|H=Yes)=0.9, P(T=Pos|H=No)=0.2.",
    solution: [
      "Using Law of Total Probability:",
      "P(CP=Yes) = P(CP=Yes|H=Yes)×P(H=Yes) + P(CP=Yes|H=No)×P(H=No)",
      "           = 0.7 × 0.8 + 0.1 × 0.2",
      "           = 0.56 + 0.02 = 0.58",
      "",
      "P(T=Positive) = P(T=Pos|H=Yes)×P(H=Yes) + P(T=Pos|H=No)×P(H=No)",
      "              = 0.9 × 0.8 + 0.2 × 0.2",
      "              = 0.72 + 0.04 = 0.76",
      "",
      "Interpretation: 58% chance of chest pain, 76% chance of positive test, given this patient profile."
    ]
  },
  {
    category: "Numerical: Genetic Algorithm - 8 Queens Fitness",
    problem: "Genetic algorithm for 8-queens. Four states have fitness values 24, 23, 20, 11. Maximum non-attacking pairs = 28. Compute fitness probabilities for selection.",
    solution: [
      "Total fitness = 24 + 23 + 20 + 11 = 78",
      "Fitness probability = Individual fitness / Total fitness × 100",
      "",
      "State 1 (fitness=24): P = 24/78 × 100 = 30.77%",
      "State 2 (fitness=23): P = 23/78 × 100 = 29.49%",
      "State 3 (fitness=20): P = 20/78 × 100 = 25.64%",
      "State 4 (fitness=11): P = 11/78 × 100 = 14.10%",
      "",
      "Selection: States with higher fitness are more likely to be selected as parents.",
      "Crossover: State 1 and State 2 selected. Crossover after position 3.",
      "  State 1: [2,4,7,4|5,6,8,2] → takes [2,4,7] from parent 1, [5,6,8,2] from parent 2",
      "  Offspring: [2,4,7,5,6,8,2] + mutation at random position"
    ]
  },
  {
    category: "Numerical: Resolution Refutation",
    problem: "KB = {C}, {D}, {B,¬D}, {A,¬B,¬C}. Prove A using resolution refutation.",
    solution: [
      "Method: Proof by contradiction. Assume ¬A, add to clause set, derive empty clause [].",
      "",
      "Initial clauses: {C}, {D}, {B,¬D}, {A,¬B,¬C}, {¬A}",
      "",
      "Step 1: Resolve {A,¬B,¬C} with {¬A}:",
      "        Using A and ¬A → {¬B,¬C}",
      "",
      "Step 2: Resolve {¬B,¬C} with {B,¬D}:",
      "        Using ¬B and B → {¬C,¬D}",
      "",
      "Step 3: Resolve {¬C,¬D} with {C}:",
      "        Using ¬C and C → {¬D}",
      "",
      "Step 4: Resolve {¬D} with {D}:",
      "        Using ¬D and D → {} (empty clause!)",
      "",
      "Conclusion: Empty clause derived → contradiction → ¬A is false → A is TRUE.",
      "A is entailed by the Knowledge Base."
    ]
  },
  {
    category: "Numerical: Backpropagation Example",
    problem: "For computation graph L(a,b,c)=c(a+2b), a=3, b=1, c=-2. Compute forward pass and all gradients using backpropagation.",
    solution: [
      "Forward Pass:",
      "  d = 2×b = 2×1 = 2",
      "  e = a+d = 3+2 = 5",
      "  L = c×e = -2×5 = -10",
      "",
      "Backward Pass (Chain Rule):",
      "  ∂L/∂L = 1 (base case)",
      "  ∂L/∂e = ∂L/∂L × ∂L/∂e = 1 × c = -2",
      "  ∂L/∂c = ∂L/∂L × ∂L/∂c = 1 × e = 5",
      "  ∂L/∂d = ∂L/∂e × ∂e/∂d = -2 × 1 = -2",
      "  ∂L/∂a = ∂L/∂e × ∂e/∂a = -2 × 1 = -2",
      "  ∂L/∂b = ∂L/∂d × ∂d/∂b = -2 × 2 = -4",
      "",
      "Summary of gradients: ∂L/∂a = -2, ∂L/∂b = -4, ∂L/∂c = 5",
      "Weight update (learning rate η=0.1): a_new = 3 - 0.1×(-2) = 3.2"
    ]
  },
  {
    category: "Theory: A* Optimality Proof",
    problem: "Why is A* optimal with an admissible heuristic?",
    solution: [
      "Proof sketch for tree search:",
      "Let G be an optimal goal node with cost g*. Let G2 be a suboptimal goal with cost g2 > g*.",
      "Suppose n is a node on the optimal path, still in OPEN when G2 is first expanded.",
      "f(n) = g(n) + h(n) ≤ g* (since h is admissible, h(n) ≤ h*(n), so g(n)+h(n) ≤ g(n)+h*(n) = g*)",
      "Since G2 is expanded: f(G2) ≤ f(n)",
      "But f(G2) = g(G2) + h(G2) = g2 + 0 = g2",
      "So g2 ≤ g* — contradiction! (g2 > g* was assumed)",
      "Therefore A* never expands a suboptimal goal node first when h is admissible.",
      "⟹ A* is OPTIMAL with admissible heuristic."
    ]
  },
  {
    category: "Theory: Knowledge Representation Levels",
    problem: "Explain the three levels of a knowledge-based agent with the automated taxi example.",
    solution: [
      "1. Knowledge Level (Declarative/What the agent knows):",
      "   The taxi knows: start point A, destination B, road maps, traffic rules.",
      "   At this level we ask 'what does the agent know?' not how it's stored.",
      "",
      "2. Logical Level (How knowledge is encoded):",
      "   Knowledge encoded as logical sentences:",
      "   'Taxi_x is at location A.' → At(taxi1, A)",
      "   'Taxi x can drive to B in 30 min.' → DriveTime(taxi1, A, B, 30)",
      "   'Road to B is clear.' → Clear(roadToB)",
      "   These can be propositions (constants only), predicates (with variables), or if-then rules.",
      "",
      "3. Implementation Level (Physical execution):",
      "   The taxi actually drives, uses GPS, camera sensors.",
      "   Knowledge is executed in hardware/software: sensor readings trigger rule evaluation, rule applier fires applicable actions.",
      "",
      "Distinction: Proposition (Human(Suresh)) is a constant fact; Predicate (Human(x)) uses variable x — becomes a proposition only when x is grounded to a constant."
    ]
  }
];

export const questionBank = {
  module1: {
    shortAnswer: [
      "Define Artificial Intelligence.",
      "What is the Turing Test? Who proposed it?",
      "Define rational agent.",
      "What are the four approaches to defining AI?",
      "What is PEAS? Give one example.",
      "Define percept and percept sequence.",
      "What is an agent function?",
      "List any four applications of AI.",
      "What is the difference between rationality and omniscience?",
      "List 5 properties of task environments.",
    ],
    longAnswer: [
      "Explain the four types of AI agents with their structures, algorithms, and examples.",
      "Discuss the properties of environments with suitable examples for each property.",
      "Trace the history of Artificial Intelligence from 1943 to present, highlighting key milestones.",
      "What are the advantages and disadvantages of Artificial Intelligence? Discuss with examples.",
      "Explain the PEAS framework and apply it to an automated taxi driver and a medical diagnosis system.",
      "Compare Simple Reflex Agent and Model-Based Reflex Agent with diagrams and algorithms.",
      "Explain Goal-Based and Utility-Based agents. How do they improve upon simpler agents?",
      "Describe the Learning Agent architecture and explain each of its four components.",
    ],
    numerical: [
      "Design PEAS for: (a) Robot vacuum cleaner (b) Email spam filter (c) Online chess-playing program.",
      "Classify the following environments: (a) Chess (b) Self-driving car (c) Medical diagnosis (d) Online shopping recommendation.",
    ]
  },
  module2: {
    shortAnswer: [
      "What is state space search?",
      "Define admissible heuristic.",
      "What is the branching factor?",
      "Differentiate BFS and DFS.",
      "What is the heuristic function in A* search?",
      "Define Hill Climbing. What is its main limitation?",
      "What is a production system?",
      "What is Iterative Deepening Search?",
      "Define optimal and complete search.",
      "What is the Manhattan distance heuristic?",
    ],
    longAnswer: [
      "Explain BFS and DFS with algorithms, examples, time/space complexity, and advantages/disadvantages.",
      "Explain A* search algorithm in detail. Prove its optimality with admissible heuristic.",
      "Describe Genetic Algorithms with the 8-queens example and explain selection, crossover, and mutation steps.",
      "Compare Greedy Best-First Search and A* search with respect to completeness, optimality, and complexity.",
      "Explain Simulated Annealing algorithm. How does it overcome limitations of Hill Climbing?",
      "Describe the Production System model. Explain its four components with a Water Jug example.",
      "Explain the Minimax algorithm for game tree search with alpha-beta pruning.",
      "What are the characteristics of well-defined problems? Explain each with examples.",
    ],
    numerical: [
      "Apply BFS to find path from S to G in a given tree.",
      "Apply DFS to find path from S to G in a given tree.",
      "Solve the Water Jug Problem (4L, 3L) to get 2L using production rules.",
      "Apply A* algorithm to find shortest path in Romania map from Arad to Bucharest.",
      "Apply greedy best-first search on a graph with given heuristic values.",
      "Compute fitness probabilities for 4 chromosomes in 8-queens GA with fitness 24,23,20,11.",
      "Calculate time complexity of BFS: b=3, d=4 and DFS: b=3, m=5.",
      "Apply Depth-Limited Search with limit L=3 on a given tree.",
    ]
  },
  module3: {
    shortAnswer: [
      "What is a Knowledge Base?",
      "Define TELL and ASK operations.",
      "What is propositional logic?",
      "Define Horn Clause.",
      "What is an atomic sentence in FOL?",
      "Differentiate forward chaining and backward chaining.",
      "What is resolution refutation?",
      "What is a definite clause?",
      "What is the difference between propositional and first-order logic?",
      "Define quantifiers in FOL: ∀ and ∃.",
    ],
    longAnswer: [
      "Explain the Knowledge-Based Agent architecture with the KB-AGENT algorithm.",
      "Describe the Wumpus World in detail (PEAS, properties, percepts, agent reasoning).",
      "Explain the syntax and semantics of Propositional Logic with truth tables.",
      "Explain Forward Chaining and Backward Chaining with a detailed example.",
      "Explain Resolution Refutation algorithm and solve an example.",
      "Describe First Order Logic: constants, predicates, functions, quantifiers with examples.",
      "What are Horn Clauses? Explain with examples. Why are they important for inference?",
      "Explain the three levels of a knowledge-based agent (Knowledge, Logical, Implementation).",
    ],
    numerical: [
      "Convert: (A∧B)⇒C to Horn Clause. Is (A∧¬B)⇒C a Horn Clause? Explain.",
      "Given KB = {C}, {D}, {B,¬D}, {A,¬B,¬C}, prove A using resolution refutation.",
      "Apply forward chaining to prove 'Enjoy' from KB: (S∧W)⇒E, R⇒Wet, S, W.",
      "Represent in FOL: (a) All humans are mortal (b) Socrates is a man (c) John is taller than Mary.",
      "Wumpus World: Agent at [1,1], perceives Breeze at [2,1] and [1,2]. What can be inferred about pits?",
      "Apply resolution to prove Goal from: Adult(John), Adult(John)⇒Eligible(John), Eligible(John)⇒CanVote(John).",
    ]
  },
  module4: {
    shortAnswer: [
      "What is classical planning?",
      "Define PDDL.",
      "What is a fluent in planning?",
      "Differentiate forward and backward search in planning.",
      "What is Bayesian Inference?",
      "Define conditional probability.",
      "What is a Belief Network (Bayesian Network)?",
      "State Bayes' Rule.",
      "What is conditional independence?",
      "What is a Directed Acyclic Graph (DAG)?",
    ],
    longAnswer: [
      "Explain Classical Planning with PDDL. Describe states, actions, preconditions, and effects.",
      "Compare Forward Search and Backward (Regression) Search for planning problems.",
      "Explain SATPlan approach to classical planning.",
      "Describe Situation Calculus with possibility axioms and effect axioms.",
      "Explain Bayesian Networks: structure, CPTs, conditional independence, and joint probability.",
      "Explain Bayes' Rule and its application in medical diagnosis with an example.",
      "Describe Planning as Constraint Satisfaction Problem with temporal constraints.",
      "Explain Partially Ordered Plans with the Tire Changing problem.",
    ],
    numerical: [
      "Given the Heart Disease Bayesian Network, compute P(Old,High,High,Low,Yes,Yes,Positive).",
      "Compute P(CP=Yes) using total probability: P(H=Yes)=0.8, P(CP=Yes|H=Yes)=0.7, P(CP=Yes|H=No)=0.1.",
      "Apply Bayes' Rule: P(Disease|Positive Test). P(Disease)=0.01, P(Positive|Disease)=0.9, P(Positive|No Disease)=0.05.",
      "For air cargo problem (10 airports, 5 planes, 20 cargo): compute min and max branching factor.",
      "Regression search: Goal=At(C1,JFK). Action=Move(C1,SFO,JFK). Compute regressed state using g'=(g-ADD(a))∪Precond(a).",
      "Compute joint probability for 3 independent events P(A)=0.3, P(B)=0.4, P(C)=0.5.",
    ]
  },
  module5: {
    shortAnswer: [
      "Define Machine Learning (Mitchell's definition).",
      "What is supervised learning?",
      "What is unsupervised learning?",
      "Define overfitting and underfitting.",
      "What is the bias-variance tradeoff?",
      "What is a decision tree?",
      "Define sigmoid activation function.",
      "What is backpropagation?",
      "What is a loss function?",
      "Define ReLU activation function.",
    ],
    longAnswer: [
      "Explain the types of machine learning tasks with examples: classification, regression, clustering, density estimation.",
      "Describe Supervised, Unsupervised, and Reinforcement Learning. Compare with advantages and examples.",
      "Explain Decision Trees: structure, training, split criteria (information gain, Gini), advantages, disadvantages.",
      "Describe the architecture of a Feedforward Neural Network (MLP). Explain the role of each layer.",
      "Explain Backpropagation algorithm step-by-step. Include forward pass, loss computation, and backward pass.",
      "Discuss Bias-Variance Tradeoff. How does model capacity relate to underfitting and overfitting?",
      "Compare activation functions: Sigmoid, Tanh, ReLU, Softmax. When is each used?",
      "Explain Deep Learning fundamentals and how it differs from traditional machine learning.",
      "Describe Unsupervised Learning algorithms: Clustering, PCA, sparse representations.",
    ],
    numerical: [
      "Neural Network single hidden layer: x=(1,0,1), W=[[0.5,0.2,0.3],[0.1,0.4,0.6]], b=(0.1,0.2). Compute h=σ(Wx+b).",
      "Compute binary cross-entropy loss: y=1, ŷ=0.9. L = -[y·log(ŷ)+(1-y)·log(1-ŷ)].",
      "Backprop example: L(a,b,c)=c(a+2b), a=3, b=1, c=-2. Compute all partial derivatives.",
      "Decision Tree: students with attendance>75 and marks>50 pass. Classify: attendance=80, marks=45.",
      "Compute MSE: predictions=[2,4,6], targets=[3,3,7]. MSE = (1/n)Σ(y-ŷ)².",
      "Sigmoid: compute σ(0), σ(1), σ(-1), σ(2). ReLU: compute ReLU(-3), ReLU(0), ReLU(5).",
    ]
  }
};

export const mockPapers = [
  {
    id: 1,
    title: "Mock Paper 1 — Set A",
    totalMarks: 50,
    duration: "3 Hours",
    sections: [
      {
        name: "Section A — Short Answer Questions",
        instruction: "Attempt all questions. 2 marks each.",
        questions: [
          {
            q: "Q1. (a) Define Artificial Intelligence.",
            marks: 2,
            answer: "AI is the science and engineering of making intelligent machines. More formally, it is the study of how to make computers do things which, at the moment, people do better. It involves creating systems that can perform tasks that typically require human intelligence such as reasoning, learning, problem-solving, perception, and language understanding. The four definitions: Thinking Humanly, Thinking Rationally, Acting Humanly (Turing Test), and Acting Rationally (Rational Agent)."
          },
          {
            q: "Q1. (b) What is an intelligent agent?",
            marks: 2,
            answer: "An intelligent agent is anything that can be viewed as perceiving its environment through sensors and acting upon that environment through actuators. It uses a percept sequence (history of all perceptions) to choose actions via an agent function f: P*→A. A rational agent selects actions that maximize its expected performance measure based on evidence from its percept sequence and built-in prior knowledge."
          },
          {
            q: "Q1. (c) Define BFS and state its time complexity.",
            marks: 2,
            answer: "BFS (Breadth-First Search) expands the shallowest unvisited node first using a FIFO queue. It explores level by level. Time Complexity: O(b^d) where b = branching factor (max successors) and d = depth of the shallowest goal node. Space Complexity: also O(b^d) since all nodes at a given depth must be stored. BFS is COMPLETE and OPTIMAL (for unit step costs)."
          },
          {
            q: "Q1. (d) State Bayes' Theorem.",
            marks: 2,
            answer: "Bayes' Theorem: P(A|B) = [P(B|A) × P(A)] / P(B). Where P(A) = prior probability (belief before evidence), P(B|A) = likelihood (probability of evidence given hypothesis A), P(B) = marginal probability (normalizing constant), P(A|B) = posterior probability (updated belief after observing evidence B). It allows us to update probabilities when new evidence is observed."
          },
          {
            q: "Q1. (e) Define Machine Learning (Mitchell's definition).",
            marks: 2,
            answer: "Mitchell (1997): 'A computer program is said to learn from experience E with respect to some class of tasks T and performance measure P, if its performance at tasks in T, as measured by P, improves with experience E.' In essence: Task (T) = what to do, Performance (P) = how well, Experience (E) = training data from which it learns."
          }
        ]
      },
      {
        name: "Section B — Medium Answer Questions",
        instruction: "Attempt any four questions. 5 marks each.",
        questions: [
          {
            q: "Q2. Explain the four types of AI agents with their algorithms and examples. (5 marks)",
            marks: 5,
            answer: "1) Simple Reflex Agent: Uses condition-action rules based only on current percept. Algorithm: if dirty then suck; if clean then move. No memory. Fails in partial observability. Example: Thermostat.\n\n2) Model-Based Reflex Agent: Maintains internal state (model of world). Algorithm: state←UPDATE-STATE(state,action,percept,model); rule←RULE-MATCH(state,rules); action←rule.ACTION. Handles partial observability. Example: Self-driving car tracking traffic.\n\n3) Goal-Based Agent: Uses goals + planning. Considers future consequences. f(n)=Model+State+Prediction+Goals. Example: Route planning system.\n\n4) Utility-Based Agent: Uses utility function to rate states. Maximizes expected utility. Example: Financial trading agent. Resolves conflicts between multiple goals using utility scores."
          },
          {
            q: "Q3. Explain Properties of Task Environments with suitable examples. (5 marks)",
            marks: 5,
            answer: "1) Fully/Partially Observable: Chess=fully (can see whole board); Self-driving car=partially (can't see around corners).\n2) Deterministic/Stochastic: Chess=deterministic (outcome fully determined by action); Driving=stochastic (unpredictable pedestrians).\n3) Episodic/Sequential: Photo classification=episodic (each action independent); Chess=sequential (current decision affects future).\n4) Static/Dynamic: Crossword puzzle=static (environment doesn't change while thinking); Driving=dynamic (traffic changes continuously).\n5) Discrete/Continuous: Chess=discrete (finite legal positions); Driving=continuous (positions/speeds are real-valued).\n6) Single-Agent/Multi-Agent: Crossword=single; Chess=multi-agent competitive.\n7) Known/Unknown: Card game rules known, but cards not observable = known+partially observable."
          },
          {
            q: "Q4. Explain A* search algorithm and prove it is optimal. (5 marks)",
            marks: 5,
            answer: "A* Search: Best-first search using f(n) = g(n) + h(n), where g(n) = actual cost from start to n, h(n) = estimated cost from n to goal (heuristic).\nAlgorithm: Insert start into OPEN with f=h(start). Loop: remove node n with lowest f. If goal, return path. Generate successors; for each: compute f(s)=g(s)+h(s); if not in OPEN/CLOSED with lower f, add to OPEN. Move n to CLOSED.\n\nOptimality Proof (admissible h): Let G be optimal goal (cost=g*), G2 be suboptimal (cost g2>g*). Node n is on optimal path, still in OPEN when G2 is expanded. f(n)=g(n)+h(n)≤g(n)+h*(n)=g* (admissible: h(n)≤h*(n)). Since G2 expanded before n: f(G2)≤f(n)≤g*. But f(G2)=g2+0=g2. So g2≤g* → contradiction. Therefore A* never expands suboptimal goal first. ✓"
          },
          {
            q: "Q5. Explain Resolution Refutation with a detailed example. (5 marks)",
            marks: 5,
            answer: "Resolution Refutation: Proof by contradiction. To prove α from KB: (1) Assume ¬α (negation of goal). (2) Add ¬α to KB. (3) Convert all clauses to CNF. (4) Apply resolution rule: (A∨B),(¬B∨C)→(A∨C). (5) Derive empty clause [] → contradiction → α is TRUE.\n\nExample: KB={C}, {D}, {B,¬D}, {A,¬B,¬C}. Prove A.\nStep 1: Assume ¬A. Add {¬A}.\nStep 2: Resolve {A,¬B,¬C} with {¬A} → {¬B,¬C}\nStep 3: Resolve {¬B,¬C} with {B,¬D} → {¬C,¬D}\nStep 4: Resolve {¬C,¬D} with {C} → {¬D}\nStep 5: Resolve {¬D} with {D} → [] EMPTY CLAUSE!\nConclusion: ¬A leads to contradiction → A is entailed."
          },
          {
            q: "Q6. Explain Bayesian Networks: structure, CPTs, and joint probability. (5 marks)",
            marks: 5,
            answer: "Bayesian Network: A Directed Acyclic Graph (DAG) representing probabilistic relationships among variables.\nNodes = random variables (e.g., Disease, Symptom). Edges = causal/probabilistic dependencies. Each node has a Conditional Probability Table (CPT): P(X|Parents(X)).\nConditional Independence: P(X|Parents(X), Non-descendants(X)) = P(X|Parents(X)) — once parents known, child independent of ancestors.\nJoint Probability Factorization: P(X1,...,Xn) = Π P(Xi|Parents(Xi))\nExample (Heart Disease): P(A,C,BP,E,H,CP,T) = P(A)×P(C|A)×P(BP|A)×P(E|A)×P(H|C,BP,E)×P(CP|H)×P(T|H)\nNumerical: = 0.5×0.6×0.7×0.9×0.8×0.7×0.9 = 0.0952 (9.52%).\nInference: P(H=Yes|C=High,BP=High,E=Low) = 0.8 (from CPT directly by conditional independence)."
          },
          {
            q: "Q7. Explain Backpropagation algorithm in neural networks. (5 marks)",
            marks: 5,
            answer: "Backpropagation is used to train neural networks by computing gradients of the loss function w.r.t. all weights using the chain rule.\n\nSteps:\n1) Initialize weights to small random numbers (e.g., -0.5 to 0.5).\n2) Forward Pass: For each training sample, compute h=σ(Wx+b), then z=Uh, then ŷ=softmax(z). Compute loss L.\n3) Backward Pass: Compute ∂L/∂ŷ, then propagate back through each layer using chain rule.\n   For output layer: δ_L = ∂L/∂z\n   For hidden layer l: δ_l = (W[l+1])^T × δ[l+1] ○ g'(h[l])\n4) Update Weights: W ← W - η × ∂L/∂W, b ← b - η × ∂L/∂b\n5) Repeat for all training examples (one epoch).\n6) Stop when: weight changes < threshold OR error < threshold OR max epochs reached.\nDerivatives: σ'(z)=σ(z)(1-σ(z)), tanh'(z)=1-tanh²(z), ReLU'(z)=1 if z>0 else 0."
          }
        ]
      },
      {
        name: "Section C — Long Answer Questions",
        instruction: "Attempt any two questions. 10 marks each.",
        questions: [
          {
            q: "Q8. (a) Explain the complete history of AI from 1943 to present day, highlighting key milestones, systems and periods. (10 marks)",
            marks: 10,
            answer: "1943–1955 (Gestation): McCulloch & Pitts proposed artificial neurons. Hebb's 1949 learning rule. Minsky & Edmonds built SNARC (first neural network) in 1950. Turing proposed Turing Test (1950), machine learning, genetic algorithms.\n\n1956 (Birth): Dartmouth Conference — McCarthy coined 'AI'. Attendees: McCarthy, Minsky, Shannon, Simon.\n\n1952–1969 (Early Enthusiasm): GPS by Newell & Simon simulated human problem-solving. Gelernter's Geometry Theorem Prover. Arthur Samuel — checkers program (strong amateur level). McCarthy created Lisp. Stanford AI Lab founded (1963). Robinson's resolution algorithm (1965). STUDENT (algebra story problems), ANALOGY (IQ test), SAINT (calculus).\n\n1966–1973 (Reality Check): Machine translation failures (ALPAC report). Minsky & Papert showed perceptron limitations. First AI Winter.\n\n1969–1979 (Knowledge-Based Systems): DENDRAL — molecule structure from mass spectrometry. MYCIN — medical diagnosis expert system. PROSPECTOR — geological drilling site selection.\n\n1980–present (AI Industry): R1 — first commercial expert system for DEC (saves $40M/year). Neural network revival via backpropagation (Rumelhart, 1986). Second AI Winter (1987–1993). 1997: Deep Blue beats Kasparov. 2000s: Big Data, GPUs enable deep learning. 2012: AlexNet wins ImageNet (deep learning breakthrough). 2016: AlphaGo beats Go champion. 2017: Transformers introduced. 2022–present: Large Language Models (GPT-4, Gemini)."
          },
          {
            q: "Q8. (b) Describe uninformed search strategies — BFS, DFS, DLS, IDS — with algorithms, complexity comparison, and examples. (10 marks)",
            marks: 10,
            answer: "Uninformed (Blind) Search: No additional info beyond problem definition.\n\n1) BFS: FIFO queue. Explores level by level. Algorithm: Create NODE-LIST={initial}. Until goal or empty: remove first E, apply all rules, add new states to END.\nExample: S→A,B→C,D,G,H→E,F→I→K. Path: S,A,B,C,D,G,H,E,F,I,K.\nTime:O(b^d), Space:O(b^d). COMPLETE ✓ OPTIMAL ✓ (unit cost). Problem: exponential memory.\n\n2) DFS: LIFO stack. Goes deep before wide. Time:O(b^m), Space:O(bm).\nNEITHER COMPLETE (loops) NOR OPTIMAL. Advantage: very low memory O(bm).\n\n3) Depth-Limited Search: DFS with limit L. Nodes at L have no successors. Two failures: Standard (no solution) and Cutoff (deeper). Memory efficient. Problem: incomplete if solution deeper than L.\n\n4) Iterative Deepening Search: Run DLS with L=0,1,2,...\nNodes expanded multiple times (overhead small: ~b/(b-1)).\nTime:O(b^d), Space:O(bd). COMPLETE ✓ OPTIMAL ✓. Best of both BFS+DFS.\n\n5) UCS: Priority queue ordered by g(n). Expands cheapest node. COMPLETE+OPTIMAL for non-negative costs.\nComparison Table:\nAlgorithm | Complete | Optimal | Time | Space\nBFS       |    ✓     |    ✓   | O(b^d) | O(b^d)\nDFS       |    ✗     |    ✗   | O(b^m) | O(bm)\nDLS       |    ✗     |    ✗   | O(b^l) | O(bl)\nIDS       |    ✓     |    ✓   | O(b^d) | O(bd)\nUCS       |    ✓     |    ✓   | O(b^C//ε) | O(b^C//ε)"
          },
          {
            q: "Q9. Explain First Order Logic in detail, covering syntax, semantics, symbols, quantifiers, and knowledge representation with examples. (10 marks)",
            marks: 10,
            answer: "FOL overcomes limitations of propositional logic by allowing objects, relationships, and functions.\n\nSYNTAX:\nTerms: Constants (Richard, John, 5), Variables (x,y,z), Functions (LeftLeg(x), Mother(x)).\nPredicates: Unary (King(x), Person(x)), Binary (Brother(x,y), OnHead(x,y)), n-ary.\nConnectives: ¬,∧,∨,⇒,⇔. Quantifiers: ∀ (for all), ∃ (there exists).\nOperator precedence: ¬, =, ∧, ∨, ⇒, ⇔.\n\nSEMANTICS — Example Model:\nObjects: Richard, John, Richard's-left-leg, John's-left-leg, Crown.\nRelations: Brother(R,J), Brother(J,R), OnHead(Crown,J).\nFunctions: LeftLeg(R)=leg1, LeftLeg(J)=leg2.\nProperties: Person(R) T, Person(J) T, King(J) T, Crown(crown) T.\n\nQUANTIFIERS:\n∀x: for every object x. Example: ∀x King(x)⇒Person(x) — every king is a person.\n∃x: there exists an x. Example: ∃x Crown(x)∧OnHead(x,J) — something is a crown on John's head.\n∀x ¬Loves(x,pain) = ¬∃x Loves(x,pain) — de Morgan for quantifiers.\n\nKNOWLEDGE REPRESENTATION:\nKinship: ∀x,y Parent(x,y)⇔Child(y,x).\nSibling: ∀x,y Sibling(x,y)⇔[∃z Parent(z,x)∧Parent(z,y)∧(x≠y)].\nAnimal scenario:\n  ∀x Animal(x)⇒Loves(Jack,x)\n  ∀x∃y Animal(y)∧Kills(x,y)⇒¬Loves(Jack,x)\n  ∀x∀y Animal(x)∧Eats(y,x)∧Alive(y)⇒Food(x)\n\nCOMPARISON with Propositional Logic:\nPropositional: Cannot express objects, relations, or functions.\nFOL: Can express any relationship between objects. More expressive. Used for knowledge representation, planning, theorem proving."
          },
          {
            q: "Q10. Explain Deep Learning fundamentals, including MLP architecture, activation functions, forward pass equations, and training procedure. (10 marks)",
            marks: 10,
            answer: "Deep Learning = Neural networks with many hidden layers (depth ≥ 2). Learns hierarchical representations automatically from raw data.\n\nARCHITECTURE (MLP):\nInput Layer (layer 0): n0 units (features).\nHidden Layers 1..L-1: nonlinear transformations.\nOutput Layer L: prediction (classification/regression).\nWeight matrix W[l] ∈ R^(n_l × n_{l-1}), bias b[l] ∈ R^n_l.\n\nFORWARD PASS EQUATIONS:\nh[0] = x (input)\nh[l] = g(W[l]·h[l-1] + b[l])  for l=1..L-1  (hidden layers)\ny = softmax(W[L]·h[L-1] + b[L])  (output layer)\n\nACTIVATION FUNCTIONS:\nSigmoid σ(z)=1/(1+e^{-z}): range(0,1), used for binary classification output. Derivative: σ'=σ(1-σ).\nTanh(z)=(e^z-e^{-z})/(e^z+e^{-z}): range(-1,1), zero-centered, used in hidden layers. Derivative: 1-tanh².\nReLU max(0,z): range[0,∞), fast, sparse, most popular for hidden layers. Derivative: 1 if z>0 else 0.\nSoftmax f(z_i)=e^{z_i}/Σe^{z_j}: multi-class output, probabilities sum to 1.\n\nLOSS FUNCTIONS:\nCross-entropy (classification): L=-Σ y_k log(ŷ_k).\nMSE (regression): L=(1/n)Σ(y-ŷ)².\n\nTRAINING:\n1. Initialize weights randomly (small values ~[-0.5,0.5]).\n2. Forward pass → compute loss.\n3. Backward pass (backpropagation) → compute gradients ∂L/∂W, ∂L/∂b.\n4. Update: W ← W - η∂L/∂W, b ← b - η∂L/∂b.\n5. Repeat for all training samples (epoch). Stop when converged.\n\nWhy multiple layers? Without nonlinear activations, stack of linear layers = 1 linear layer. Nonlinearity enables learning complex, non-linear decision boundaries."
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Mock Paper 2 — Set B",
    totalMarks: 50,
    duration: "3 Hours",
    sections: [
      {
        name: "Section A — Short Answer Questions",
        instruction: "Attempt all questions. 2 marks each.",
        questions: [
          {
            q: "Q1. (a) What is the PEAS description of an AI agent?",
            marks: 2,
            answer: "PEAS = Performance Measure, Environment, Actuators, Sensors. It is a framework used to describe the task environment of an intelligent agent. Example for Automated Taxi: Performance=safe fast legal comfortable trip; Environment=roads, traffic, pedestrians; Actuators=steering, throttle, brake, signals; Sensors=cameras, GPS, speedometer, sonar."
          },
          {
            q: "Q1. (b) Differentiate admissible and consistent heuristics.",
            marks: 2,
            answer: "Admissible heuristic: h(n) ≤ h*(n) — never overestimates the true cost to goal. Guarantees A* optimality in tree search. Consistent (monotone) heuristic: h(n) ≤ c(n,a,n') + h(n') — satisfies triangle inequality. Every consistent heuristic is admissible, but not vice versa. Consistent heuristics guarantee A* never reopens nodes in graph search. Example: Manhattan distance for 8-puzzle is both admissible and consistent."
          },
          {
            q: "Q1. (c) What is Horn Clause and when is it a goal clause?",
            marks: 2,
            answer: "A Horn Clause is a disjunction of literals containing at most ONE positive literal. Form: ¬X1 ∨ ¬X2 ∨ ... ∨ ¬Xn ∨ Y — equivalent to (X1∧X2∧...∧Xn) ⇒ Y. When there are ZERO positive literals (only negative literals), it is called a Goal Clause. Example: ¬A∨¬B corresponds to constraint that A∧B must be false. Goal clauses represent queries or integrity constraints."
          },
          {
            q: "Q1. (d) Define Classical Planning and state one planning formalism.",
            marks: 2,
            answer: "Classical Planning: Finding a sequence of actions (plan) to achieve a goal in a fully observable, deterministic environment. World modeled using facts (fluents), actions (with preconditions and effects), initial state, and goal state. One formalism: PDDL (Planning Domain Definition Language) — uses ground, functionless fluents; represents actions as schemas with PRECOND and EFFECT. Other formalisms: Situation Calculus, SATPlan, Partially Ordered Plans."
          },
          {
            q: "Q1. (e) What is the difference between supervised and unsupervised learning?",
            marks: 2,
            answer: "Supervised Learning: Training data has input-output pairs (xi, yi). Goal: learn f(x)≈y. Learns from labeled examples. Tasks: classification, regression. Example: spam detection using labeled emails. Unsupervised Learning: Training data has only inputs (xi), no labels. Goal: find hidden structure, patterns, or distributions. Tasks: clustering, density estimation, dimensionality reduction. Example: customer segmentation (no predefined categories). Key difference: supervised needs human-labeled data; unsupervised does not."
          }
        ]
      },
      {
        name: "Section B — Medium Answer Questions",
        instruction: "Attempt any four questions. 5 marks each.",
        questions: [
          {
            q: "Q2. Solve the Water Jug Problem (4L and 3L jugs, goal: 2L in 4L jug) using production rules. Show complete solution path. (5 marks)",
            marks: 5,
            answer: "State: (x,y) = (water in 4L jug, water in 3L jug). Start: (0,0). Goal: (2,0).\n\nProduction Rules: R1:Fill 4L, R2:Fill 3L, R3:Empty 4L, R4:Empty 3L, R5:Pour 4L→3L (min(x,3-y)), R6:Pour 3L→4L (min(y,4-x)).\n\nSolution:\nState (0,0): Apply R1 → (4,0)\nState (4,0): Apply R5 (pour 3L into 3L, 4L has 1L left) → (1,3)\nState (1,3): Apply R4 (empty 3L) → (1,0)\nState (1,0): Apply R5 (pour 1L into 3L) → (0,1)\nState (0,1): Apply R1 (fill 4L) → (4,1)\nState (4,1): Apply R5 (pour 2L from 4L into 3L to fill it) → (2,3)\nState (2,3): Apply R4 (empty 3L) → (2,0) ← GOAL ✓\n\nSolution path: (0,0)→(4,0)→(1,3)→(1,0)→(0,1)→(4,1)→(2,3)→(2,0)"
          },
          {
            q: "Q3. Apply Greedy Best-First Search to find path from S to G. S(h=13): children A(h=12),B(h=4). B: children E(h=8),F(h=2). F: children I(h=9),G(h=0). Show step-by-step OPEN and CLOSED lists. (5 marks)",
            marks: 5,
            answer: "Greedy Best-First Search: f(n)=h(n). Always expand node with smallest h.\n\nStep 1: OPEN={S(h=13)}. Expand S.\nChildren: A(h=12), B(h=4). OPEN={A(12),B(4)}. CLOSED={S}.\nChoose B (h=4 smallest).\n\nStep 2: OPEN={A(12),B(4)}. Expand B.\nChildren: E(h=8), F(h=2). OPEN={F(2),E(8),A(12)}. CLOSED={S,B}.\nChoose F (h=2 smallest).\n\nStep 3: OPEN={E(8),A(12)}... Expand F.\nChildren: I(h=9), G(h=0). OPEN={G(0),E(8),I(9),A(12)}. CLOSED={S,B,F}.\nChoose G (h=0 smallest).\n\nStep 4: G is goal node! STOP.\n\nPath found: S→B→F→G\n\nNote: This is NOT necessarily optimal. Greedy only uses h, not actual cost. A* would use f=g+h for optimal path."
          },
          {
            q: "Q4. Explain the Wumpus World: environment description, PEAS, sensor perceptions, and agent reasoning example. (5 marks)",
            marks: 5,
            answer: "ENVIRONMENT: 4×4 grid (16 rooms), no diagonal connections. Agent starts at [1,1] facing right. Contains: 1 Wumpus (stationary), Pits (3 default), Gold (goal), 1 Arrow for agent.\n\nPEAS:\nPerformance: +1000(gold), -1000(death), -1/step, -10(arrow)\nEnvironment: 4×4 cave, Wumpus, Pits, Gold\nActuators: Forward, TurnRight, TurnLeft, Shoot, Grab, Release\nSensors: [Stench, Breeze, Glitter, Bump, Scream]\n\nSENSERS: Stench if adjacent to Wumpus. Breeze if adjacent to Pit. Glitter if gold in room. Bump if hit wall. Scream if Wumpus killed by arrow.\n\nProperties: Partially Observable, Deterministic, Sequential, Static, Discrete, Single-Agent.\n\nAGENT REASONING:\n[1,1]: No percepts → [1,2] and [2,1] are safe.\n[2,1]: Breeze → Pit in {[1,1],[3,1],[2,2]}. [1,1] is safe → Pit in {[3,1] or [2,2]}.\n[1,2]: Stench → Wumpus in {[1,1],[2,2],[1,3]}. [1,1] safe → Wumpus in {[2,2] or [1,3]}.\nContinue inference to locate Wumpus, avoid pits, navigate to gold."
          },
          {
            q: "Q5. Describe Genetic Algorithms with the 8-queens problem example. Explain selection, crossover, and mutation. (5 marks)",
            marks: 5,
            answer: "Genetic Algorithm: Population-based optimization inspired by natural selection (Darwin's evolution).\n\nRepresentation: State = chromosome. For 8-queens: 8-digit string where digit i = row of queen in column i. E.g., [2,4,7,4,8,5,5,2].\n\nFitness Function: Number of non-attacking pairs of queens. Max = 28 (C(8,2)=28). Better state = higher fitness.\n\nSteps:\n1) SELECTION: Compute fitness for all chromosomes. Compute fitness probability = fitness/total_fitness. Randomly select pairs for mating proportional to fitness. Example: fitness {24,23,20,11}, total=78. State1: 24/78=31%, State2: 29%, State3: 26%, State4: 14%.\n\n2) CROSSOVER: Select random crossover point. Split strings and combine: Parent1=[24763852] + Parent2=[32748552] at point 3 → Offspring=[24748552].\n\n3) MUTATION: With small probability, randomly change one digit. E.g., [24748552] → [24748562] (position 7 changed 5→6).\n\n4) NEW GENERATION: Replace old population with offspring. Repeat until solution found (fitness=28).\n\nAdvantage: Can escape local optima. Parallelizable. Disadvantage: Tuning population size, mutation rate, crossover strategy is non-trivial."
          },
          {
            q: "Q6. Explain Forward and Backward Planning Search with the Air Cargo example. (5 marks)",
            marks: 5,
            answer: "FORWARD (PROGRESSION) SEARCH:\nStart from initial state. Apply action schemas to generate successor states. Search forward toward goal.\nExample: Buy(isbn) has precond ¬Own(isbn), effect Own(isbn). In uninformed search, must enumerate 10 billion ISBNs.\nSolutions: Use heuristics. A* with h=number of unsatisfied goal conditions.\n\nBACKWARD (REGRESSION) SEARCH:\nStart from goal. Apply inverse of actions to find what must have been true before.\nRegression formula: g' = (g − ADD(a)) ∪ Precond(a)\nExample:\n  Goal: At(C2,SFO).\n  Relevant action: Unload(C2,p,SFO) with precond: In(C2,p)∧At(p,SFO)∧Cargo(C2)∧Plane(p)∧Airport(SFO), effect: At(C2,SFO)∧¬In(C2,p).\n  Regressed state: In(C2,p)∧At(p,SFO)∧Cargo(C2)∧Plane(p)∧Airport(SFO).\n\nAir Cargo Branching Factor:\n  10 airports, 5 planes each (50 planes), 20 cargo/airport.\n  Fly actions: 50×9=450. Load actions (min): 20×5×10=1000. Total min=1450.\n  Max: 200×50+450=10,450.\n\nForward better when: initial state is small. Backward better when: goal is simple/specific."
          },
          {
            q: "Q7. Explain Decision Trees and the Bias-Variance Tradeoff in Machine Learning. (5 marks)",
            marks: 5,
            answer: "DECISION TREES:\nHierarchical if-else structure for classification/regression. Internal nodes = feature tests. Leaves = predictions.\nTraining: Recursively partition data using split criteria:\n  Information Gain (ID3): IG=Entropy(parent)-Σ weighted Entropy(children)\n  Gini Index (CART): Gini=1-Σ pi²\nProperties: Non-parametric (arbitrary size), Interpretable, No feature scaling needed.\nRegularization: max_depth, min_samples_split → prevents overfitting.\nExample: IF attendance>75 AND marks>50 → Pass ELSE Fail.\n\nBIAS-VARIANCE TRADEOFF:\nBias: Error from underfitting. Overly simple model misses patterns. High bias = linear model on curved data.\nVariance: Error from overfitting. Model too sensitive to training data. High variance = complex polynomial memorizes training data.\nRelationship: MSE = Bias² + Variance + Noise.\nAs capacity ↑: Bias ↓, Variance ↑. As capacity ↓: Bias ↑, Variance ↓.\nGoal: Sweet spot with low bias AND low variance.\nSolution: Cross-validation, Regularization (L1/L2), Ensemble methods (Random Forest reduces variance)."
          }
        ]
      },
      {
        name: "Section C — Long Answer Questions",
        instruction: "Attempt any two questions. 10 marks each.",
        questions: [
          {
            q: "Q8. Explain Production Systems, Control Strategies, and the Water Jug Problem in detail. Describe each component and illustrate with examples. (10 marks)",
            marks: 10,
            answer: "PRODUCTION SYSTEM: A model of computation that implements search algorithms and models human problem solving.\n\n(a) PRODUCTION RULES: IF (condition) THEN (action) — conditional statements A→B.\nConditions checked against current facts; matching rules fire and execute actions.\nExample: IF (temperature>30) AND (weather='sunny') THEN (turn on fan).\nIF (patient has cough AND fever) THEN (patient might have flu).\n\n(b) KNOWLEDGE BASE / WORKING MEMORY: Stores all facts, rules, and decisions. A database of current world state. Contains ground facts and applicable rules.\nExample: facts={Cough:True, Fever:True, Temperature:38°C}.\n\n(c) CONTROL STRATEGY: Requirements for good control strategy:\n  1) Must cause motion: strategy should always make progress toward goal. If repeating rules don't change state (e.g., fill 4L, empty 4L repeatedly), system stalls → Not a good strategy.\n  2) Must be systematic: should not explore same states repeatedly, should terminate.\n  Conflict resolution strategies: Most-recently-added, Highest priority rule, Best match.\n\n(d) RULE APPLIER (Inference Engine): Matches current state with left side (IF part) of rules. Selects applicable rule. Fires it. Updates working memory.\n\nWATER JUG PROBLEM:\nState: (x,y) = (4L jug, 3L jug). Start:(0,0), Goal:(2,0).\nRules: R1:Fill4L→(4,y). R2:Fill3L→(x,3). R3:Empty4L→(0,y). R4:Empty3L→(x,0). R5:Pour4→3 (until 3L full or 4L empty). R6:Pour3→4 (until 4L full or 3L empty).\n\nSolution using BFS control strategy:\n(0,0)→R1→(4,0)→R5→(1,3)→R4→(1,0)→R5→(0,1)→R1→(4,1)→R5→(2,3)→R4→(2,0)✓\nReasons why this control strategy works: uses BFS (systematic), each state is different (causes motion), terminates on goal."
          },
          {
            q: "Q9. Explain Bayesian Networks in complete detail: structure, conditional independence, CPTs, and perform complete inference for the Heart Disease example. (10 marks)",
            marks: 10,
            answer: "BAYESIAN NETWORK: A Directed Acyclic Graph (DAG) representing probabilistic relationships.\n\nSTRUCTURE:\nNodes: Random variables (discrete or continuous). Edges: Direct probabilistic/causal influence. If edge A→B: B depends on A. Each node has a CPT: P(Xi | Parents(Xi)).\n\nCONDITIONAL INDEPENDENCE:\nKey property: P(X | Parents(X), Non-descendants(X)) = P(X | Parents(X)).\nMeaning: Once we know the values of a node's parents, it is independent of all its non-descendants.\nThis greatly reduces the number of parameters needed.\n\nHEART DISEASE NETWORK:\nNodes: Age(A)→{Cholesterol(C), BloodPressure(BP), Exercise(E)}→HeartDisease(H)→{ChestPain(CP), TestResult(T)}\n\nPRIOR CPTs:\nP(A=Old)=0.5, P(A=Young)=0.5\nP(C=High|A=Old)=0.6, P(C=High|A=Young)=0.2\nP(BP=High|A=Old)=0.7, P(BP=High|A=Young)=0.3\nP(E=Low|A=Old)=0.9, P(E=Low|A=Young)=0.2\nP(H=Yes|C=High,BP=High,E=Low)=0.8\nP(CP=Yes|H=Yes)=0.7, P(CP=Yes|H=No)=0.1\nP(T=Positive|H=Yes)=0.9, P(T=Positive|H=No)=0.2\n\nJOINT PROBABILITY:\nP(A,C,BP,E,H,CP,T) = P(A)×P(C|A)×P(BP|A)×P(E|A)×P(H|C,BP,E)×P(CP|H)×P(T|H)\n=0.5×0.6×0.7×0.9×0.8×0.7×0.9 = 0.0952 (9.52%)\n\nINFERENCE 1 — Conditional Independence:\nP(H=Yes|A=Old,C=High,BP=High,E=Low) = P(H=Yes|C=High,BP=High,E=Low) = 0.8\n(Age becomes irrelevant once C,BP,E are known)\n\nINFERENCE 2 — Total Probability (Chest Pain):\nP(CP=Yes) = P(CP|H=Yes)×P(H=Yes) + P(CP|H=No)×P(H=No)\n= 0.7×0.8 + 0.1×0.2 = 0.56+0.02 = 0.58\n\nINFERENCE 3 — Total Probability (Test Result):\nP(T=Positive) = P(T|H=Yes)×P(H=Yes) + P(T|H=No)×P(H=No)\n= 0.9×0.8 + 0.2×0.2 = 0.72+0.04 = 0.76\n\nCONCLUSION: Given old age, high cholesterol, high BP, no exercise: 80% heart disease risk, 58% chest pain probability, 76% positive test probability."
          },
          {
            q: "Q10. Explain Neural Networks in complete detail: neuron model, MLP architecture, activation functions, forward pass, loss functions, and backpropagation with numerical example. (10 marks)",
            marks: 10,
            answer: "BIOLOGICAL INSPIRATION: Neurons receive electrical signals, process them, fire if sufficiently stimulated. Artificial neuron: weighted sum of inputs + bias → activation function → output.\n\nNEURON MODEL:\nInput: x=[x1,x2,...,xn]. Weights: w=[w1,...,wn]. Bias: b.\nNet input: net = Σwixi + b = w·x + b.\nOutput: y = f(net) where f = activation function.\n\nACTIVATION FUNCTIONS:\n1) Sigmoid: σ(z)=1/(1+e^{-z}). Range(0,1). σ'=σ(1-σ).\n2) Tanh: (e^z-e^{-z})/(e^z+e^{-z}). Range(-1,1). tanh'=1-tanh².\n3) ReLU: max(0,z). ReLU'=1(z>0),0(z≤0).\n4) Softmax: e^{zi}/Σe^{zj}. Multi-class; sums to 1.\n\nMLP ARCHITECTURE (1 hidden layer):\nh = σ(Wx + b)  where W∈R^{n1×n0}, x∈R^{n0}, b∈R^{n1}\nz = Uh          where U∈R^{n2×n1}\ny = softmax(z)  output probabilities\n\nLOSS FUNCTIONS:\nBCE: L=-[y·log(ŷ)+(1-y)·log(1-ŷ)] binary classification.\nCCE: L=-Σ yk·log(ŷk)  multi-class.\nMSE: L=(1/n)Σ(y-ŷ)² regression.\n\nNUMERICAL EXAMPLE (Backprop):\nComputation graph: L(a,b,c)=c(a+2b), a=3,b=1,c=-2.\nForward: d=2, e=5, L=-10.\nBackward: ∂L/∂e=c=-2. ∂L/∂c=e=5. ∂L/∂d=∂L/∂e×1=-2. ∂L/∂a=-2. ∂L/∂b=∂L/∂d×2=-4.\n\nBACKPROPAGATION ALGORITHM:\n1) Initialize weights randomly.\n2) Forward pass: compute activations and loss.\n3) Backward pass using chain rule:\n  Output error: δ_L=(ŷ-y).\n  Hidden error: δ_l = [(W^{l+1})^T δ^{l+1}] ⊙ g'(net^l).\n4) Update: W ← W - η(δ·h^T), b ← b - η·δ.\n5) Repeat. Stop: Δw<threshold, error<threshold, or epochs done.\n\nWHY DEEP NETWORKS? Without nonlinear activations: W2(W1x+b1)+b2 = (W2W1)x + (W2b1+b2) = W_eff·x+b_eff — collapses to single linear layer. Nonlinearity enables learning complex hierarchical features."
          }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Mock Paper 3 — Numericals Focus",
    totalMarks: 50,
    duration: "3 Hours",
    sections: [
      {
        name: "Section A",
        instruction: "Attempt all. 2 marks each.",
        questions: [
          {q:"Q1. (a) Time complexity of BFS with b=3, d=3?", marks:2, answer:"Time complexity of BFS = O(b^d) = O(3^3) = O(27) nodes. Space complexity also = O(b^d) = 27. With b=3, d=3: expands all nodes up to depth 3. Total nodes examined = 1 + 3 + 9 + 27 = 40 nodes (exactly b^0+b^1+b^2+b^3 = 40)."},
          {q:"Q1. (b) What is f(n) in A* and what are its components?", marks:2, answer:"f(n) = g(n) + h(n). g(n) = actual cost from start state to node n (known, computed during search). h(n) = heuristic estimated cost from node n to goal (must be admissible: h(n)≤h*(n)). f(n) = estimated total cost of path through n. A* expands node with smallest f(n). When h=0, A* becomes UCS. When g=0, A* becomes Greedy Best-First."},
          {q:"Q1. (c) Compute P(Cavity|Toothache) using Bayes' rule if P(Cavity)=0.2, P(Toothache|Cavity)=0.6, P(Toothache)=0.108.", marks:2, answer:"P(Cavity|Toothache) = P(Toothache|Cavity) × P(Cavity) / P(Toothache) = (0.6 × 0.2) / 0.108 = 0.12 / 0.108 ≈ 1.11. This is >1 which means P(Toothache) should be computed correctly. Proper: P(Toothache)=P(T|C)P(C)+P(T|¬C)P(¬C)=0.6×0.2+0.05×0.8=0.12+0.04=0.16. P(Cavity|Toothache)=0.12/0.16=0.75."},
          {q:"Q1. (d) Compute MSE: predictions=[3,4,5], targets=[2,5,4].", marks:2, answer:"MSE = (1/n)Σ(yi - ŷi)² where n=3.\n(y1-ŷ1)² = (2-3)² = (-1)² = 1\n(y2-ŷ2)² = (5-4)² = (1)² = 1\n(y3-ŷ3)² = (4-5)² = (-1)² = 1\nMSE = (1+1+1)/3 = 3/3 = 1.0"},
          {q:"Q1. (e) Compute sigmoid(2) and ReLU(-3).", marks:2, answer:"Sigmoid σ(z) = 1/(1+e^{-z}). σ(2) = 1/(1+e^{-2}) = 1/(1+0.1353) = 1/1.1353 ≈ 0.8808. ReLU(z) = max(0,z). ReLU(-3) = max(0,-3) = 0. (All negative inputs → output 0.) Additional: σ(0)=0.5, σ(1)≈0.731, σ(-1)≈0.269, ReLU(0)=0, ReLU(5)=5."}
        ]
      },
      {
        name: "Section B",
        instruction: "Attempt any four questions. 5 marks each.",
        questions: [
          {q:"Q2. Apply BFS to find path from S to K in tree: S→{A,B}, A→{C,D}, B→{G,H}, C→{E,F}, G→{I}, E→{K}. Show queue state at each step.", marks:5, answer:"BFS uses FIFO Queue.\nInit: Queue=[S], Visited={}.\nStep1: Dequeue S. Enqueue A,B. Queue=[A,B]. Visited={S}.\nStep2: Dequeue A. Enqueue C,D. Queue=[B,C,D]. Visited={S,A}.\nStep3: Dequeue B. Enqueue G,H. Queue=[C,D,G,H]. Visited={S,A,B}.\nStep4: Dequeue C. Enqueue E,F. Queue=[D,G,H,E,F]. Visited={...C}.\nStep5: Dequeue D (leaf). Queue=[G,H,E,F]. Visited={...D}.\nStep6: Dequeue G. Enqueue I. Queue=[H,E,F,I]. Visited={...G}.\nStep7: Dequeue H (leaf). Queue=[E,F,I]. Visited={...H}.\nStep8: Dequeue E. Enqueue K. Queue=[F,I,K]. Visited={...E}.\nStep9: Dequeue F (leaf). Queue=[I,K].\nStep10: Dequeue I (leaf). Queue=[K].\nStep11: Dequeue K → GOAL! Path: S→A→C→E→K.\nTime: O(b^d)=O(2^5)=32. Space: O(b^d)=32. Complete ✓ Optimal ✓"},
          {q:"Q3. Compute the joint probability for Bayesian Network: P(Old)=0.5, P(High|Old)=0.6, P(HighBP|Old)=0.7, P(LowExercise|Old)=0.9, P(HeartDisease|High,HighBP,LowEx)=0.8, P(ChestPain|HD)=0.7, P(PositiveTest|HD)=0.9. Compute full joint P(Old,High,HighBP,LowEx,HD,CP,Pos).", marks:5, answer:"Joint Probability factorization using chain rule and conditional independence in Bayesian Network:\nP(A,C,BP,E,H,CP,T) = P(A) × P(C|A) × P(BP|A) × P(E|A) × P(H|C,BP,E) × P(CP|H) × P(T|H)\n\nSubstituting values:\nP(A=Old) = 0.5\nP(C=High|A=Old) = 0.6\nP(BP=High|A=Old) = 0.7\nP(E=Low|A=Old) = 0.9\nP(H=Yes|C=H,BP=H,E=L) = 0.8\nP(CP=Yes|H=Yes) = 0.7\nP(T=Pos|H=Yes) = 0.9\n\nStep-by-step multiplication:\n0.5 × 0.6 = 0.30\n0.30 × 0.7 = 0.21\n0.21 × 0.9 = 0.189\n0.189 × 0.8 = 0.1512\n0.1512 × 0.7 = 0.10584\n0.10584 × 0.9 = 0.0952560\n\nP(Old,High,High,Low,Yes,Yes,Positive) ≈ 0.0953 (9.53%)"},
          {q:"Q4. Apply Resolution Refutation to prove A from KB: {C}, {D}, {B,¬D}, {A,¬B,¬C}. Show each resolution step.", marks:5, answer:"RESOLUTION REFUTATION steps:\n\nGoal: Prove A. Method: Assume ¬A, add to KB, derive [].\n\nClause Set: {C}(1), {D}(2), {B,¬D}(3), {A,¬B,¬C}(4), {¬A}(5)\n\nStep 1: Resolve clauses (4) and (5) [resolving on A and ¬A]:\n{A,¬B,¬C} + {¬A} → {¬B,¬C} ... (6)\n\nStep 2: Resolve clauses (6) and (3) [resolving on B and ¬B]:\n{¬B,¬C} + {B,¬D} → {¬C,¬D} ... (7)\n\nStep 3: Resolve clauses (7) and (1) [resolving on C and ¬C]:\n{¬C,¬D} + {C} → {¬D} ... (8)\n\nStep 4: Resolve clauses (8) and (2) [resolving on D and ¬D]:\n{¬D} + {D} → {} EMPTY CLAUSE! ... (9)\n\nConclusion: Empty clause [] derived → contradiction! ¬A leads to inconsistency → A must be TRUE.\nA is entailed by the Knowledge Base KB."},
          {q:"Q5. Compute all partial derivatives for L=c(a+2b) using backpropagation. a=3, b=1, c=-2. Verify with chain rule.", marks:5, answer:"Computation Graph: d=2b, e=a+d, L=c×e.\n\nFORWARD PASS:\nd = 2 × b = 2 × 1 = 2\ne = a + d = 3 + 2 = 5\nL = c × e = (-2) × 5 = -10\n\nBACKWARD PASS (Chain Rule):\n∂L/∂L = 1 (base)\n\n∂L/∂e = ∂L/∂L × ∂(c·e)/∂e = 1 × c = 1 × (-2) = -2\n∂L/∂c = ∂L/∂L × ∂(c·e)/∂c = 1 × e = 1 × 5 = 5\n\n∂L/∂d = ∂L/∂e × ∂(a+d)/∂d = (-2) × 1 = -2\n∂L/∂a = ∂L/∂e × ∂(a+d)/∂a = (-2) × 1 = -2\n\n∂L/∂b = ∂L/∂d × ∂(2b)/∂b = (-2) × 2 = -4\n\nSUMMARY:\n∂L/∂a = -2 (weight update: a_new = 3 - η×(-2) = 3+2η)\n∂L/∂b = -4 (weight update: b_new = 1 - η×(-4) = 1+4η)\n∂L/∂c = 5  (weight update: c_new = -2 - η×5)\n\nVerification: If a=3.2(η=0.1): L=(-2)(3.2+2)=(-2)(5.2)=-10.4. Loss decreased from -10 in magnitude ✓"},
          {q:"Q6. Explain Backward Regression Search: Goal=At(C2,SFO). Action=Unload(C2,p,SFO) with preconditions In(C2,p)∧At(p,SFO)∧Cargo(C2)∧Plane(p)∧Airport(SFO) and effects At(C2,SFO)∧¬In(C2,p). Apply g'=(g−ADD(a))∪Precond(a).", marks:5, answer:"BACKWARD REGRESSION SEARCH FORMULA:\ng' = (g − ADD(a)) ∪ Precond(a)\ng = current goal state description\nADD(a) = positive effects of action a\nPrecond(a) = preconditions of action a\ng' = new goal description (what must be true BEFORE action a)\n\nGIVEN:\nCurrent goal g: {At(C2,SFO)}\nAction: Unload(C2,p',SFO)\nPrecond: {In(C2,P'), At(P',SFO), Cargo(C2), Plane(P'), Airport(SFO)}\nADD effects: {At(C2,SFO)}\nDEL effects: {¬In(C2,P')} (not relevant to g)\n\nAPPLYING FORMULA:\ng − ADD(a): Remove elements of ADD(a) from g.\n{At(C2,SFO)} − {At(C2,SFO)} = {} (empty set)\n\ng' = {} ∪ Precond(a)\ng' = {In(C2,P'), At(P',SFO), Cargo(C2), Plane(P'), Airport(SFO)}\n\nIMPLICATION: Before Unload(C2,P',SFO) can occur, we need:\n- C2 to be inside some plane P' [In(C2,P')]\n- That plane P' to already be at SFO [At(P',SFO)]\n- Type constraints: C2 is cargo, P' is a plane, SFO is airport.\nThis new goal g' now becomes the next sub-goal in backward search."},
          {q:"Q7. For 8-Queens GA: Chromosomes = [24738552], [32748753]. Crossover at position 3. Also show mutation if position 5 changes from 5 to 1 in offspring 1.", marks:5, answer:"8-QUEENS GA NUMERICAL:\n\nParent 1: [2,4,7,3,8,5,5,2]\nParent 2: [3,2,7,4,8,7,5,3]\nCrossover point: after position 3 (split: first 3 | last 5)\n\nCROSSOVER:\nOffspring 1: first 3 from P1 | last 5 from P2\n= [2,4,7] + [4,8,7,5,3] = [2,4,7,4,8,7,5,3]\n\nOffspring 2: first 3 from P2 | last 5 from P1\n= [3,2,7] + [3,8,5,5,2] = [3,2,7,3,8,5,5,2]\n\nMUTATION (Offspring 1, position 5 changes 7→1):\nBefore mutation: [2,4,7,4,8,7,5,3]\nAfter  mutation: [2,4,7,4,8,1,5,3] (position 6 changed from 7 to 1)\n\nFITNESS EVALUATION:\nMax fitness = 28 (C(8,2)=28 non-attacking pairs)\nFor [2,4,7,4,8,1,5,3]: Count non-attacking pairs by checking each pair (i,j): queens at rows 2,4,7,4,8,1,5,3 in columns 1-8. Pairs with same row or same diagonal are attacking.\n\nNote: Position 3&4 both have queens in row 4 → attacking pair (row conflict). Fitness < 28."}
        ]
      },
      {
        name: "Section C",
        instruction: "Attempt any two questions. 10 marks each.",
        questions: [
          {q:"Q8. Apply A* algorithm to Romania Map problem. Cities (h_SLD): Arad(366), Sibiu(253), Rimnicu(193), Pitesti(100), Bucharest(0), Zerind(374), Fagaras(176), Timisoara(329), Lugoj(244), Mehadia(241), Oradea(380). Edges (cost): Arad-Sibiu(140), Arad-Zerind(75), Arad-Timisoara(118), Zerind-Oradea(71), Sibiu-Fagaras(99), Sibiu-Rimnicu(80), Rimnicu-Pitesti(97), Fagaras-Bucharest(211), Pitesti-Bucharest(101). Find shortest path Arad→Bucharest.", marks:10, answer:"A* SEARCH — ROMANIA MAP (Arad to Bucharest)\nf(n) = g(n) + h(n). h = straight-line distance to Bucharest.\n\nSTEP 1: Start at Arad. OPEN={Arad}. f(Arad)=0+366=366.\nExpand Arad. Generate successors:\n  Zerind: g=75, h=374, f=449\n  Timisoara: g=118, h=329, f=447\n  Sibiu: g=140, h=253, f=393\nCLOSED={Arad}. OPEN={Sibiu(393), Timisoara(447), Zerind(449)}.\n\nSTEP 2: Expand Sibiu (f=393). Generate:\n  Rimnicu Vilcea: g=140+80=220, h=193, f=413\n  Fagaras: g=140+99=239, h=176, f=415\n  Oradea: g=140+151=291, h=380, f=671\nCLOSED={Arad,Sibiu}. OPEN={Rimnicu(413), Fagaras(415), Timisoara(447), Zerind(449), Oradea(671)}.\n\nSTEP 3: Expand Rimnicu (f=413). Generate:\n  Pitesti: g=220+97=317, h=100, f=417\n  Craiova: g=220+146=366, h=160, f=526\nCLOSED={Arad,Sibiu,Rimnicu}. OPEN={Fagaras(415), Pitesti(417),...}\n\nSTEP 4: Expand Fagaras (f=415). Generate:\n  Bucharest: g=239+211=450, h=0, f=450\nOPEN={Pitesti(417), Bucharest(450),...}\n\nSTEP 5: Expand Pitesti (f=417). Generate:\n  Bucharest: g=317+101=418, h=0, f=418 (BETTER than f=450!)\nOPEN={Bucharest(418), Bucharest(450),...} (replace 450 with 418)\n\nSTEP 6: Expand Bucharest (f=418). GOAL FOUND!\n\nOPTIMAL PATH: Arad→Sibiu→Rimnicu→Pitesti→Bucharest\nOptimal cost: 140+80+97+101 = 418 km\n\nNote: Fagaras→Bucharest path costs 239+211=450>418 → not optimal. A* with admissible h_SLD correctly finds optimal path."},
          {q:"Q9. Solve the 8-Queens problem using Hill Climbing and Simulated Annealing. Explain how SA overcomes the local optima problem of Hill Climbing. Show fitness calculation for state [1,7,4,6,8,2,4,7] (non-attacking queen pairs).", marks:10, answer:"8-QUEENS PROBLEM: Place 8 queens on 8×8 board so no two attack each other.\nAttacking: same row, same column, or same diagonal.\n\nREPRESENTATION: String [q1,q2,...,q8] where qi = row of queen in column i.\nFitness: Number of non-attacking pairs. Maximum = C(8,2) = 28.\n\nHILL CLIMBING for 8-Queens:\nCurrent State: [1,7,4,6,8,2,4,7]\nFor each of 8 queens, try moving to each of 7 other rows (8×7=56 neighbors).\nCompute fitness for each neighbor. Move to best neighbor if better than current.\n\nFITNESS CALCULATION for [1,7,4,6,8,2,4,7]:\nTotal pairs = 28. Count attacking pairs:\n  Same row conflicts:\n  q4(row4) and q7(row4): same row → 1 conflict\n  q2(row7) and q8(row7): same row → 1 conflict\n  Diagonal conflicts (|qi-qj| = |i-j|):\n  Checking systematically:\n  q1(col1,r1) vs q3(col3,r4): |1-4|=3=|1-3|? 3≠2. No.\n  q2(col2,r7) vs q3(col3,r4): |7-4|=3=|2-3|? 3≠1. No.\n  q3(col3,r4) vs q4(col4,r6): |4-6|=2=|3-4|? 2≠1. No.\n  q4(col4,r6) vs q5(col5,r8): |6-8|=2=|4-5|? 2≠1. No.\n  q5(col5,r8) vs q6(col6,r2): no diagonal conflict.\n  Multiple diagonals checked: approximately 4-5 attacking diagonal pairs.\n  Total attacking ≈ 2(row) + 5(diagonal) = 7.\n  Fitness = 28 - 7 = 21.\n\nHill Climbing terminates at LOCAL MAXIMUM when no neighbor has higher fitness.\n3-queens local max example: all 56 neighbors have lower fitness than current → stuck.\n\nSIMULATED ANNEALING:\nKeys ideas: Allow downhill moves probabilistically. Probability = e^{ΔE/T} where ΔE=fitness_new-fitness_current, T=temperature.\nIf ΔE>0 (improvement): always accept.\nIf ΔE<0 (worse): accept with probability e^{ΔE/T}.\n\nANNEALING SCHEDULE: T starts high → slowly decreases to 0.\nHigh T: almost always accept → explores broadly.\nLow T: rarely accepts bad moves → converges.\n\nALGORITHM:\n1. current = random state. T = T_initial.\n2. Loop: next = random neighbor. ΔE = fitness(next)-fitness(current).\n   If ΔE>0: current=next. Else: current=next with prob e^{ΔE/T}.\n3. Decrease T by cooling schedule (e.g., T=T×0.99).\n4. Stop when T≈0 or solution found.\n\nEXAMPLE: Stuck in local max (fitness=21). SA may accept a neighbor with fitness=19 (ΔE=-2) with prob e^{-2/T}.\nAt T=10: prob=e^{-0.2}≈0.82 → likely accept.\nAt T=0.1: prob=e^{-20}≈very small → unlikely accept (converging).\nThis escapes local optima and finds global optimum (fitness=28).\n\nCOMPARISON:\nHill Climbing: Fast, gets stuck in local optima. Useful for easy landscapes.\nSA: Slower, escapes local optima, converges to global optimum with long run. Parameters: initial T, cooling schedule, iterations. Guaranteed convergence under proper schedule."},
          {q:"Q10. Design a complete solution for the following neural network: X=(1,0,1), W1=[[0.2,0.4,0.1],[0.3,0.6,0.2]], b1=(0.1,0.2), W2=[[0.5,0.4],[0.3,0.7]], b2=(0.1,0.0). Use sigmoid activation in hidden layer and softmax for output. Compute forward pass, loss (target y=(1,0)), and one step of backprop.", marks:10, answer:"NEURAL NETWORK FORWARD PASS\n\nARCHITECTURE: Input(3) → Hidden(2, sigmoid) → Output(2, softmax)\n\nINPUT: x = [1, 0, 1]^T\n\nHIDDEN LAYER (h = σ(W1·x + b1)):\nW1 = [[0.2,0.4,0.1], [0.3,0.6,0.2]], b1 = [0.1, 0.2]\n\nnet_h1 = W1[0]·x + b1[0] = 0.2×1 + 0.4×0 + 0.1×1 + 0.1 = 0.2+0+0.1+0.1 = 0.4\nnet_h2 = W1[1]·x + b1[1] = 0.3×1 + 0.6×0 + 0.2×1 + 0.2 = 0.3+0+0.2+0.2 = 0.7\n\nσ(0.4) = 1/(1+e^{-0.4}) = 1/(1+0.6703) = 1/1.6703 ≈ 0.5987\nσ(0.7) = 1/(1+e^{-0.7}) = 1/(1+0.4966) = 1/1.4966 ≈ 0.6682\n\nh = [0.5987, 0.6682]^T\n\nOUTPUT LAYER (z = W2·h + b2):\nW2 = [[0.5,0.4],[0.3,0.7]], b2 = [0.1, 0.0]\n\nnet_o1 = 0.5×0.5987 + 0.4×0.6682 + 0.1 = 0.2994+0.2673+0.1 = 0.6667\nnet_o2 = 0.3×0.5987 + 0.7×0.6682 + 0.0 = 0.1796+0.4677+0 = 0.6473\n\nz = [0.6667, 0.6473]^T\n\nSOFTMAX:\ne^{0.6667} = 1.9477, e^{0.6473} = 1.9102\nsum = 3.8579\nŷ1 = 1.9477/3.8579 ≈ 0.5049\nŷ2 = 1.9102/3.8579 ≈ 0.4951\n\nŷ = [0.5049, 0.4951]^T\n\nLOSS (Categorical Cross-Entropy, target y=[1,0]):\nL = -Σ yi·log(ŷi) = -(1×log(0.5049) + 0×log(0.4951))\n= -log(0.5049) = -(-0.6838) = 0.6838\n\nBACKPROPAGATION (one step, learning rate η=0.1):\n\nOutput layer error:\nδ_output = ŷ - y = [0.5049-1, 0.4951-0] = [-0.4951, 0.4951]\n\nGradient w.r.t. W2:\n∂L/∂W2 = δ_output × h^T\n= [[-0.4951], [0.4951]] × [[0.5987, 0.6682]]\n= [[-0.2965, -0.3309], [0.2965, 0.3309]]\n\nUpdate W2: W2_new = W2 - 0.1 × ∂L/∂W2\n\nHidden layer error:\nδ_hidden = (W2^T × δ_output) ⊙ σ'(h)\nσ'(h) = h⊙(1-h) = [0.5987×0.4013, 0.6682×0.3318] = [0.2402, 0.2217]\n\nW2^T × δ_output:\n= [0.5×(-0.4951)+0.3×0.4951, 0.4×(-0.4951)+0.7×0.4951]\n= [-0.2476+0.1485, -0.1980+0.3466] = [-0.0991, 0.1486]\n\nδ_hidden = [-0.0991×0.2402, 0.1486×0.2217] = [-0.0238, 0.0330]\n\nGradient w.r.t. W1:\n∂L/∂W1 = δ_hidden × x^T = [[-0.0238],[0.0330]] × [[1,0,1]]\n= [[-0.0238, 0, -0.0238],[0.0330, 0, 0.0330]]\n\nUpdate W1: W1_new = W1 - 0.1 × ∂L/∂W1\nW1_new[0] = [0.2+0.0024, 0.4-0, 0.1+0.0024] = [0.2024, 0.4, 0.1024]\nW1_new[1] = [0.3-0.0033, 0.6-0, 0.2-0.0033] = [0.2967, 0.6, 0.1967]\n\nAfter update, new loss will be slightly lower than 0.6838 → training converges toward correct prediction."}
        ]
      }
    ]
  }
];
