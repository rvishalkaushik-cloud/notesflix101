/* Printable packs · Class XII BST · Ch 2 Principles of Management. Original cases. */
module.exports = ({ T }) => ({
num: "2", title: "Principles of Management",
passMeta: "Free printable CBSE Class XII Business Studies Chapter 2 Principles of Management pack for students who find BST hard: Fayol and Taylor clue-word tables, solved case studies including 6-mark cases, and practice cases.",
topMeta: "Free printable CBSE Class XII Business Studies Chapter 2 pack for students aiming at full marks: Fayol vs Taylor, consequences of violation, differential piece wage, 1-mark traps, HOTS cases with answer key.",
passCard: "For students who find BST hard: about 5 pages. Fayol's 14 principles and Taylor's techniques as clue-word tables, solved case studies (incl. a 6-mark case), practice cases and MCQs. Free to view, print and download as PDF.",
topCard: "For full marks: marking-scheme keywords, violation consequences, differential piece wage sums, Fayol vs Taylor, trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "This chapter is mostly <b>“identify the principle”</b> questions. Learn the <b>clue words</b> for Fayol's 14 principles and Taylor's techniques. In a case, find the clue, name the principle, and you get the marks.",
  topics: [
    { h: "Fayol's 14 principles", html: T(["If the case says…", "Write this principle"], [
        ["\"each worker does one small job, becomes an expert\"", "Division of work"],
        ["\"given the power needed to do the job\"", "Authority and responsibility (must balance)"],
        ["\"obey rules, honour agreements\"", "Discipline"],
        ["\"orders from <b>two bosses</b>\" / \"one boss only\"", "Unity of command (one subordinate, one boss)"],
        ["\"two plans / two heads for the same objective\"", "Unity of direction (one head, one plan)"],
        ["\"put the company's interest above his own\"", "Subordination of individual interest to general interest"],
        ["\"fair wages to keep workers happy\"", "Remuneration of employees"],
        ["\"power with top vs power passed down\"", "Centralisation and decentralisation"],
        ["\"chain of command\" / \"talks directly to an equal-level person\"", "Scalar chain (with gang plank)"],
        ["\"a place for everything and everyone\"", "Order"],
        ["\"no discrimination by caste, gender, religion\"", "Equity"],
        ["\"not transferred often, low turnover\"", "Stability of personnel"],
        ["\"workers encouraged to give suggestions\"", "Initiative"],
        ["\"team spirit, ‘we’ not ‘I’\"", "Esprit de corps"]
      ]) },
    { h: "Taylor's techniques of scientific management", html: T(["If the case says…", "Write this technique"], [
        ["\"8 specialist bosses, planning separate from production\"", "Functional foremanship"],
        ["\"set standards; fewer sizes and varieties\"", "Standardisation and simplification of work"],
        ["\"find the one best way to do the job\"", "Method study"],
        ["\"remove unnecessary movements\"", "Motion study"],
        ["\"standard time for a job (with a stop-watch)\"", "Time study"],
        ["\"rest intervals, how often and how long\"", "Fatigue study"],
        ["\"higher rate for meeting the standard, lower for missing it\"", "Differential piece wage system"]
      ]) },
    { h: "Taylor's principles", stars: "★★", html: '<div class="box"><ol>\n    <li><b>Science, not rule of thumb</b>: use scientific study, not trial and error.</li>\n    <li><b>Harmony, not discord</b>: workers and management work as a family (needs a <b>mental revolution</b>).</li>\n    <li><b>Cooperation, not individualism</b>: workers give suggestions; management shares gains.</li>\n    <li><b>Development of each person to his greatest efficiency</b>: scientific selection and training.</li>\n  </ol></div>' },
    { h: "Nature of principles of management", stars: "★★", html: T(["If the case says…", "Write this feature"], [
        ["\"apply to all kinds of organisations\"", "Universal applicability"],
        ["\"they guide, they do not give ready-made answers\"", "General guidelines"],
        ["\"changed to suit the situation\"", "Flexible"],
        ["\"deal with human behaviour\"", "Mainly behavioural"],
        ["\"show what happens if you do this\"", "Cause and effect relationship"],
        ["\"applied according to the situation\"", "Contingent"]
      ]) }
  ],
  facts: [
    "Fayol is the <b>father of general management</b>; Taylor is the <b>father of scientific management</b>.",
    "<b>Gang plank</b> lets two employees at the <b>same level</b> talk directly in an emergency (scalar chain).",
    "Under functional foremanship there are <b>8 specialists</b>: 4 in planning, 4 in production.",
    "<b>Mental revolution</b> = change in attitude of workers and management towards each other (harmony, not discord).",
    "Principles of management are <b>flexible</b>, not rigid like principles of pure science."
  ],
  solved: [
    { t: "Solved 1 · Fayol's principles", m: 3, c: "At Shree Ganesh Mills, a supervisor receives one instruction from the production manager to speed up work and another from the quality manager to slow down and check every piece. Workers are confused and output falls.",
      q: "Which principle of Fayol is violated? State one consequence of the violation.",
      a: ["<b>Unity of command</b>: “one instruction from the production manager … another from the quality manager”. Each subordinate should receive orders from only one superior. <span class=\"mk\">(2)</span>", "Consequence: confusion, conflict and fall in efficiency (“workers are confused and output falls”). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Taylor's technique", m: 3, c: "At Pioneer Castings, the owner separated planning from doing. A route clerk decides the sequence of jobs, an instruction card clerk writes instructions, a speed boss checks that work is on time and a repair boss keeps machines working.",
      q: "Identify the technique and explain it.",
      a: ["<b>Functional foremanship</b>. <span class=\"mk\">(1)</span>", "Taylor separated <b>planning and production</b> functions and appointed <b>8 specialist foremen</b>: route clerk, instruction card clerk, time and cost clerk and disciplinarian (planning); speed boss, gang boss, repair boss and inspector (production). Each worker is guided by specialists. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Differential piece wage", m: 3, c: "Standard output is 20 units a day. Workers who meet the standard get ₹40 per unit; others get ₹30 per unit. Rina made 21 units and Sohan made 19 units.",
      q: "Calculate their wages and explain how the system motivates.",
      a: ["Rina: 21 × ₹40 = <b>₹840</b>. Sohan: 19 × ₹30 = <b>₹570</b>. <span class=\"mk\">(1)</span>", "Difference = ₹270 for just 2 units. This big gap motivates less efficient workers to reach the standard and rewards efficient workers. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Fayol's principles (6-mark case)", m: 6, c: "Kaveri Hotels Ltd. pays its staff fair wages on time. Room boys and chefs keep every item in its fixed place. The manager treats all staff equally whatever their religion or region. Staff are not transferred often, so they know their jobs well.",
      q: "Identify and explain four principles of Fayol followed by Kaveri Hotels Ltd.",
      a: ["<b>(i) Remuneration of employees</b>: “fair wages on time”. Pay should be just and fair to both workers and the company. <span class=\"mk\">(1½)</span>",
        "<b>(ii) Order</b>: “keep every item in its fixed place”. A place for everything and everyone, and everything in its place. <span class=\"mk\">(1½)</span>",
        "<b>(iii) Equity</b>: “treats all staff equally whatever their religion or region”. Kindliness and justice, no discrimination. <span class=\"mk\">(1½)</span>",
        "<b>(iv) Stability of personnel</b>: “not transferred often”. Employees should be selected well and kept in a post long enough to show results. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "Two employees at the same level talking directly in an emergency is allowed by: (a) unity of command (b) gang plank (c) order (d) equity",
    "Deciding how often and how long workers should rest is: (a) time study (b) motion study (c) fatigue study (d) method study",
    "“One head, one plan for a group of activities with the same objective” is: (a) unity of direction (b) unity of command (c) division of work (d) discipline",
    "Principles of management are: (a) rigid (b) flexible (c) applicable only in business (d) exact like science"
  ],
  practice: [
    { t: "P1 · Fayol", m: 3, c: "At Swift Couriers, the marketing and sales departments each have their own head and their own plan for the same new product. Customers get two different offers. Identify the principle violated and one consequence.", n: 3 },
    { t: "P2 · Taylor's technique", m: 3, c: "A shoe company cut its 40 designs to 12 popular ones and fixed standard sizes for raw material and tools. Identify and explain the technique.", n: 3 },
    { t: "P3 · Taylor's principle", m: 3, c: "At Coral Engineering, managers invite workers' suggestions and share the cost savings with them as bonus. Identify and explain the principle.", n: 3 },
    { t: "P4 · Differential piece wage", m: 3, c: "Standard output: 15 units. Rate: ₹60 per unit at or above standard, ₹45 below standard. Amit made 16 units, Babli made 14. Calculate their wages and state the difference.", n: 3 },
    { t: "P5 · Fayol (6-mark case)", m: 6, c: "Mr. Varun, CEO of Zest Foods, asks workers to share ideas for cutting waste. He follows rules himself and penalises anyone who breaks them. He keeps saying “we are one team” and gives each worker one specific task in which they become experts.<br>Identify and explain four principles of Fayol followed.", n: 8 }
  ],
  key: [
    "<b>P1</b> Unity of direction violated (two heads, two plans for one objective). Consequence: duplication of effort, confusion, waste of resources.",
    "<b>P2</b> Standardisation and simplification of work (standard sizes; cutting unnecessary varieties from 40 to 12).",
    "<b>P3</b> Cooperation, not individualism (suggestions invited; gains shared).",
    "<b>P4</b> Amit 16 × ₹60 = ₹960; Babli 14 × ₹45 = ₹630; difference ₹330.",
    "<b>P5</b> Initiative (share ideas); Discipline (follows rules, penalises breaking them); Esprit de corps (“we are one team”); Division of work (one specific task, experts).",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (a) · 4 (b)"
  ]
},
top: {
  weights: [
    ["Fayol's principles: identify / violation", "★★★", "Naming the principle but not stating the consequence of violation"],
    ["Taylor's techniques", "★★★", "Mixing time, motion and fatigue study; forgetting the 8 foremen split (4 + 4)"],
    ["Taylor's principles and mental revolution", "★★", "Writing \"cooperation\" when the case shows \"harmony\" (attitude) and vice versa"],
    ["Nature and significance of principles", "★★", "Writing \"universal\" without \"applicable to all organisations, but in varying degrees\""],
    ["Differential piece wage sum", "★★", "Applying the low rate to the efficient worker; not stating the motivational effect"],
    ["Fayol vs Taylor", "★", "Too few bases of difference"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern since 2015.",
  defs: [
    "<b>Principle of management:</b> a <b>broad and general guideline</b> for decision making and behaviour of managers.",
    "<b>Unity of command:</b> an employee should receive orders from <b>one superior only</b>. <b>Unity of direction:</b> each group of activities with the <b>same objective</b> must have <b>one head and one plan</b>.",
    "<b>Scalar chain:</b> the formal line of authority from highest to lowest ranks. <b>Gang plank:</b> direct communication between <b>equal-level</b> employees in an emergency, with the knowledge of superiors.",
    "<b>Scientific management:</b> knowing exactly what you want men to do and seeing that they do it in the <b>best and cheapest way</b> (Taylor).",
    "<b>Mental revolution:</b> a complete change in the <b>attitude</b> of workers and management towards each other, from competition to cooperation.",
    "<b>Significance of principles:</b> useful insights into reality · optimum use of resources · scientific decisions · meeting changing environment · fulfilling social responsibility · management training, education and research."
  ],
  traps: [
    ["Unity of command and unity of direction mean the same.", "<b>False.</b> Command = one boss per <b>person</b>; direction = one head and one plan per <b>objective</b>."],
    ["Gang plank breaks the scalar chain.", "<b>False.</b> It is part of the scalar chain, used in emergencies with superiors informed."],
    ["Functional foremanship follows unity of command.", "<b>False.</b> A worker gets orders from 8 foremen; it <b>violates</b> unity of command."],
    ["Principles of management are rigid like those of physics.", "<b>False.</b> They are <b>flexible</b> and <b>behavioural</b>."],
    ["Time study finds the best way to do a job.", "<b>False.</b> That is <b>method study</b>. Time study fixes the <b>standard time</b>."],
    ["Fatigue study decides rest intervals.", "<b>True.</b>"],
    ["Differential piece wage pays everyone the same rate.", "<b>False.</b> Efficient workers get a <b>higher rate</b>."],
    ["Taylor's principles deal with the whole organisation.", "<b>False.</b> Taylor focused on the <b>shop floor</b> (production); Fayol on top management."],
    ["Equity means everyone gets the same salary.", "<b>False.</b> It means <b>no discrimination</b>, with kindliness and justice."],
    ["Centralisation is always better than decentralisation.", "<b>False.</b> Fayol wanted a <b>balance</b>."]
  ],
  extra: [
    { h: "Fayol vs Taylor (6 bases)", html: T(["Basis", "Fayol", "Taylor"], [
        ["Perspective", "Top management", "Shop floor (supervisor)"],
        ["Unity of command", "Followed strictly", "Violated (functional foremanship)"],
        ["Applicability", "Universal", "Specialised situations"],
        ["Basis of formation", "Personal experience", "Observation and experimentation"],
        ["Focus", "Improving overall administration", "Increasing productivity"],
        ["Personality", "Practitioner", "Scientist"]
      ]) },
    { h: "Consequences of violation (write these)", html: T(["Principle violated", "Consequence"], [
        ["Unity of command", "Confusion, conflicting orders, authority undermined, discipline falls"],
        ["Unity of direction", "Duplication of effort, waste of resources, poor coordination"],
        ["Discipline", "Chaos, rules ignored, loss of efficiency"],
        ["Equity", "Dissatisfaction, low loyalty, higher labour turnover"],
        ["Stability of personnel", "High turnover, cost of new recruitment and training"],
        ["Order", "Time lost searching, delays, accidents"],
        ["Subordination of individual interest", "Personal gain hurts the company's goals"]
      ]) }
  ],
  bad: "The principle followed is discipline because the manager follows the rules.",
  good: "<b>Discipline</b>: “follows rules himself and penalises anyone who breaks them”. Discipline means obedience to organisational rules and the employment agreement; it needs <b>good superiors at all levels</b>, clear rules and <b>judicious application of penalties</b>.",
  keywords: "broad and general guidelines · universal applicability · flexible · behavioural · cause and effect · contingent · one superior only · one head one plan · gang plank · esprit de corps · mental revolution · science not rule of thumb · harmony not discord · cooperation not individualism · development of each person to his greatest efficiency · functional foremanship · separation of planning and doing · method study · motion study · time study · fatigue study · standardisation · simplification · differential piece wage.",
  hots: [
    { t: "H1 · Violation + consequence", m: 4, c: "At Silverline Motors, the sales manager often gives orders directly to factory workers, skipping the production supervisor. The company also allows the purchase and stores departments to buy the same parts separately under their own plans.",
      q: "Identify two principles violated and state the consequence of each.",
      a: ["<b>Unity of command</b> violated: workers get orders from the sales manager and their own supervisor. Consequence: confusion, undermined authority, lower efficiency. <span class=\"mk\">(2)</span>", "<b>Unity of direction</b> violated: two departments with two plans for the same objective. Consequence: duplication and waste of resources. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Technique vs principle", m: 3, c: "A furniture maker studied each worker's hand movements, removed six unnecessary ones and then fixed 40 minutes as the standard time for one chair.",
      q: "Identify two techniques used. Which Taylor principle are both based on?",
      a: ["<b>Motion study</b> (removing unnecessary movements) and <b>Time study</b> (standard time of 40 minutes). <span class=\"mk\">(2)</span>", "Both follow <b>Science, not rule of thumb</b>. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Nature of principles", m: 4, c: "A principal says: “Fayol's principles work in my school too, but I apply them less strictly than a factory does. They guide me, but I still use judgement, and when rules change I adjust.”",
      q: "Identify four features of principles of management in this statement.",
      a: ["<b>Universal applicability</b> (“work in my school too”); <b>Flexible</b> (“apply them less strictly”); <b>General guidelines</b> (“they guide me … I still use judgement”); <b>Contingent</b> (“when rules change I adjust”). <span class=\"mk\">(1 × 4)</span>"] },
    { t: "H4 · Mental revolution", m: 3, c: "Workers at Delta Mills stopped a strike after management agreed to share productivity gains, and both sides formed a joint committee to solve problems.",
      q: "Identify and explain the Taylor principle reflected.",
      a: ["<b>Harmony, not discord</b>: both sides moved from conflict to cooperation; this needs a <b>mental revolution</b>, a change in attitude so that management shares gains and workers work hard. <span class=\"mk\">(3)</span>"] }
  ],
  practice: [
    { t: "T1 · Differential piece wage", m: 4, c: "Standard output is 25 units. Rates: ₹50 per unit (standard or above), ₹40 per unit (below). Workers X, Y and Z produce 27, 25 and 22 units. Calculate wages, the gap between X and Z, and state two benefits of the system.", n: 6 },
    { t: "T2 · Functional foremanship", m: 4, c: "Explain the 8 specialists under functional foremanship, grouped under planning and production.", n: 6 },
    { t: "T3 · Fayol 6 marks", m: 6, c: "Write a 5-line case about a hospital that shows six of Fayol's principles. Then identify them.", n: 9 },
    { t: "T4 · Significance", m: 3, c: "Explain any three points of significance of principles of management.", n: 4 },
    { t: "T5 · A-R", m: 1, c: "Assertion (A): Functional foremanship violates unity of command. Reason (R): Under it, a worker receives orders from eight specialist foremen. (a) both true, R explains A (b) both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T6 · Which is NOT?", m: 1, c: "Which is NOT a principle of Taylor? (a) Harmony, not discord (b) Science, not rule of thumb (c) Unity of command (d) Cooperation, not individualism" }
  ],
  key: [
    "<b>T1</b> X 27 × 50 = ₹1,350; Y 25 × 50 = ₹1,250; Z 22 × 40 = ₹880; gap X–Z = ₹470. Benefits: motivates workers to reach the standard; rewards efficiency; helps identify and retain efficient workers.",
    "<b>T2</b> Planning in-charge: route clerk (sequence), instruction card clerk (instructions), time and cost clerk (time and cost), disciplinarian (discipline). Production in-charge: speed boss (timely work), gang boss (machines and tools ready), repair boss (machines in order), inspector (quality).",
    "<b>T3</b> Accept any fitting case; check each principle has a clear clue.",
    "<b>T4</b> Any three: useful insights into reality; optimum utilisation of resources; scientific decisions; meeting changing environment; fulfilling social responsibility; management training, education and research.",
    "<b>T5</b> (a).",
    "<b>T6</b> (c) Unity of command is Fayol's."
  ]
}
});
