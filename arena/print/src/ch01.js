/* Printable packs · Class XII BST · Ch 1 Nature and Significance of Management. Original cases. */
module.exports = ({ T }) => ({
num: "1", title: "Nature and Significance of Management",
passMeta: "Free printable CBSE Class XII Business Studies Chapter 1 Nature and Significance of Management pack for students who find BST hard: only the most-asked topics as clue-word tables, solved case studies including 6-mark cases, and practice cases.",
topMeta: "Free printable CBSE Class XII Business Studies Chapter 1 pack for students aiming at full marks: marking-scheme keywords, 1-mark traps, HOTS case studies with answer key.",
passCard: "For students who find BST hard: about 5 pages. The 4 most-asked topics as clue-word tables, solved case studies (incl. a 6-mark case), practice cases and MCQs. Free to view, print and download as PDF.",
topCard: "For full marks: marking-scheme keywords, 1-mark trap sheet, art/science/profession and levels decoded, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "Most questions in this chapter come from <b>4 topics</b>: Coordination, Characteristics and importance of management, Levels of management and Objectives of management. Learn the <b>clue words</b>. In a case, find the clue, name the concept, and you get the marks.",
  topics: [
    { h: "Coordination (the essence of management)", html: '<div class="box"><p><b>Coordination</b> = the force that <b>binds all functions and departments</b> together so they work towards one goal. It is <b>not a separate function</b>; it runs through planning, organising, staffing, directing and controlling.</p>\n  ' +
      T(["If the case says…", "Write this feature"], [
        ["\"brings together the efforts of all departments\"", "Integrates group efforts"],
        ["\"everyone moves in the same direction\"", "Ensures unity of action"],
        ["\"it goes on all the time, at every stage\"", "Continuous process"],
        ["\"needed in every department and at every level\"", "All-pervasive function"],
        ["\"top, middle and lower managers all do it\"", "Responsibility of all managers"],
        ["\"managers make a conscious effort to coordinate\"", "Deliberate function"]
      ]) + '\n  <p><b>Why it is needed:</b> growth in <b>size</b> (many people) · <b>functional differentiation</b> (separate departments pull in different directions) · <b>specialisation</b> (experts want to work their own way).</p></div>' },
    { h: "Characteristics and importance of management", html: T(["If the case says…", "Write this"], [
        ["\"works to achieve set targets\"", "Characteristic: goal-oriented process"],
        ["\"needed in schools, hospitals, shops, everywhere\"", "Characteristic: all-pervasive"],
        ["\"manages work, people and operations\"", "Characteristic: multi-dimensional"],
        ["\"keeps changing with the environment\"", "Characteristic: dynamic function"],
        ["\"cannot be seen, but its effect is felt\"", "Characteristic: intangible force"],
        ["\"brings everyone's efforts to the common goal\"", "Importance: helps achieve group goals"],
        ["\"cuts waste, lowers cost, raises output\"", "Importance: increases efficiency"],
        ["\"helps the firm adapt to change\"", "Importance: creates a dynamic organisation"],
        ["\"employees get rewards, growth\"", "Importance: helps achieve personal objectives"],
        ["\"good products, jobs, growth for society\"", "Importance: helps in development of society"]
      ]) },
    { h: "Levels of management", html: T(["Level", "Who", "Clue words in a case"], [
        ["<b>Top</b>", "Chairman, CEO, MD, board", "\"sets overall objectives and policies\", \"responsible for survival and welfare\", \"integrates the whole organisation\""],
        ["<b>Middle</b>", "Department heads, plant managers", "\"interprets policies of top management\", \"assigns duties\", \"ensures enough staff\", \"cooperates with other departments\""],
        ["<b>Supervisory / lower</b>", "Supervisors, foremen", "\"directly oversees workers\", \"maintains quality, reduces wastage\", \"ensures safety and discipline\", \"link between workers and middle managers\""]
      ]) },
    { h: "Objectives of management", stars: "★★", html: T(["Type", "Clue words in a case"], [
        ["<b>Organisational</b>: survival, profit, growth", "\"earn enough to stay in business\", \"profit to cover costs\", \"open new branches\""],
        ["<b>Social</b>: for the society", "\"quality products at reasonable prices\", \"jobs for the disadvantaged\", \"eco-friendly methods\", \"school or hospital for the area\""],
        ["<b>Personal</b>: for employees", "\"fair salary\" (financial needs), \"recognition, respect\" (social needs), \"growth, training\" (higher-level needs)"]
      ]) }
  ],
  facts: [
    "<b>Efficiency</b> = doing work correctly at <b>minimum cost</b>. <b>Effectiveness</b> = completing work <b>on time</b>.",
    "Management is called a <b>goal-oriented process</b>.",
    "Management is <b>all-pervasive</b>: needed in every type of organisation.",
    "<b>Coordination</b> is called the <b>essence of management</b>.",
    "Management is an <b>art</b>, an <b>inexact science</b> and <b>not a full-fledged profession</b> (entry is not restricted)."
  ],
  solvedBreak: false,
  solved: [
    { t: "Solved 1 · Levels of management", m: 3, c: "At Nilgiri Paints Ltd., Ms. Farah heads the production department. She explains the company's new quality policy to her supervisors, decides how many workers each shift needs and works closely with the sales head.",
      q: "Identify Ms. Farah's level of management and state two functions she is performing.",
      a: ["<b>Middle level management</b>. <span class=\"mk\">(1)</span>", "(i) <b>Interprets the policies</b> framed by top management: “explains the company's new quality policy to her supervisors”. (ii) <b>Ensures adequate personnel</b>: “decides how many workers each shift needs”. Also: cooperates with other departments. <span class=\"mk\">(1 + 1)</span>"] },
    { t: "Solved 2 · Objectives of management", m: 3, c: "GreenLeaf Agro Ltd. buys crops directly from farmers at fair prices and uses solar power in its plant. It also gives its workers a yearly bonus and sends them for training to grow in their careers.",
      q: "Identify the objectives of management being fulfilled. Quote the lines.",
      a: ["(i) <b>Social objective</b>: “buys crops directly from farmers at fair prices and uses solar power”. <span class=\"mk\">(1)</span>", "(ii) <b>Personal objective, financial needs</b>: “yearly bonus”. <span class=\"mk\">(1)</span>", "(iii) <b>Personal objective, higher-level needs</b>: “training to grow in their careers”. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Importance of management", m: 3, c: "After new managers joined Coral Garments, wastage of cloth fell by 25% and output rose. Workers who met targets got promotions, and the company quickly shifted to eco-friendly fabrics when buyers demanded them.",
      q: "Identify three points of importance of management highlighted.",
      a: ["(i) <b>Increases efficiency</b>: “wastage of cloth fell by 25% and output rose”. <span class=\"mk\">(1)</span>", "(ii) <b>Helps achieve personal objectives</b>: “workers who met targets got promotions”. <span class=\"mk\">(1)</span>", "(iii) <b>Creates a dynamic organisation</b>: “quickly shifted to eco-friendly fabrics when buyers demanded them”. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 4 · Coordination (6-mark case)", m: 6, c: "Starline Electronics Ltd. has separate design, purchase, production and sales departments. Last year the sales team promised quick delivery, but production had no parts because purchase had not been told. The CEO now holds a weekly meeting of all department heads so that everyone works towards the same delivery target. Supervisors on the shop floor and managers at every level are asked to keep links between teams all the time.",
      q: "(a) Identify the concept of management discussed. (b) Explain four of its features highlighted in the case.",
      a: ["<b>(a) Coordination</b>: the process of synchronising the activities of different departments to achieve common goals. <span class=\"mk\">(2)</span>",
        "<b>(b)(i) Integrates group efforts</b>: “weekly meeting of all department heads” unites the work of different departments. <span class=\"mk\">(1)</span>",
        "<b>(ii) Ensures unity of action</b>: “everyone works towards the same delivery target”. <span class=\"mk\">(1)</span>",
        "<b>(iii) Responsibility of all managers</b>: “supervisors … and managers at every level”. <span class=\"mk\">(1)</span>",
        "<b>(iv) Continuous process</b>: “keep links between teams all the time”. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Completing work on time, whatever the cost, is: (a) efficiency (b) effectiveness (c) coordination (d) planning",
    "Coordination is called: (a) a function of management (b) the essence of management (c) a level of management (d) an objective",
    "Management is NOT a full profession because: (a) it has no body of knowledge (b) entry is not restricted (c) it has no principles (d) it is not an art",
    "Providing employment to differently-abled people is a: (a) personal objective (b) organisational objective (c) social objective (d) growth objective"
  ],
  practice: [
    { t: "P1 · Levels of management", m: 3, c: "Raghu is a foreman in a shoe factory. He checks that workers follow safety rules, keeps wastage of leather low and tells the plant manager about workers' problems. Identify his level and two functions.", n: 3 },
    { t: "P2 · Characteristics", m: 3, c: "Management is needed in a school, a cricket team and a hospital. Its presence cannot be seen, but it shows in good results. It also keeps changing as customers' needs change. Identify three characteristics of management.", n: 3 },
    { t: "P3 · Objectives", m: 3, c: "Sunrise Biscuits Ltd. earns enough profit to cover its costs, opened four new factories this year and also runs a free school for workers' children. Identify the objectives with quotes.", n: 3 },
    { t: "P4 · Efficiency vs effectiveness", m: 3, c: "A company had to make 10,000 jackets in a month at ₹300 each. It made them on time, but the cost came to ₹420 each. Is the company efficient, effective, or both? Explain.", n: 3 },
    { t: "P5 · Coordination (6-mark case)", m: 6, c: "Bluewave Textiles Ltd. has grown from 50 to 2,000 employees in five years. It now has separate departments for buying, spinning, dyeing and selling, each run by an expert who wants to work in their own way. Departments often clash over targets.<br>(a) Identify the concept the company needs. (b) Explain three reasons why it is needed, quoting the lines.", n: 8 }
  ],
  key: [
    "<b>P1</b> Supervisory (lower) level. Functions: ensures safety (“follow safety rules”); minimises wastage (“keeps wastage of leather low”); link between workers and middle management (“tells the plant manager about workers' problems”). Any two.",
    "<b>P2</b> All-pervasive (school, team, hospital); Intangible force (cannot be seen, shows in results); Dynamic function (changes as needs change).",
    "<b>P3</b> Organisational objectives: survival (“profit to cover its costs”), growth (“four new factories”); Social objective (“free school for workers' children”).",
    "<b>P4</b> Effective (finished on time) but not efficient (cost ₹420 against ₹300 planned).",
    "<b>P5</b> (a) Coordination. (b) Growth in size (“50 to 2,000 employees”); Functional differentiation (“separate departments … clash over targets”); Specialisation (“each run by an expert who wants to work in their own way”).",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (c)"
  ]
},
top: {
  weights: [
    ["Coordination: features and importance", "★★★", "Calling coordination a separate function; missing \"deliberate\" and \"responsibility of all managers\""],
    ["Nature: art, science, profession", "★★★", "Not concluding \"inexact science\" and \"not a full-fledged profession\""],
    ["Levels of management", "★★★", "Mixing middle and supervisory functions; not naming the level first"],
    ["Objectives (organisational, social, personal)", "★★", "Writing \"personal\" without the sub-need (financial / social / higher-level)"],
    ["Characteristics and importance", "★★", "Confusing \"multi-dimensional\" (work, people, operations) with \"all-pervasive\""],
    ["Efficiency vs effectiveness", "★★", "Swapping the two in 1-mark questions"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern since 2015.",
  defs: [
    "<b>Management:</b> the process of <b>getting things done</b> with the aim of achieving goals <b>effectively and efficiently</b>.",
    "<b>Effectiveness:</b> completing the job <b>on time</b> (achieving the end result). <b>Efficiency:</b> doing the task <b>correctly with minimum cost</b> (optimum use of resources).",
    "<b>Coordination:</b> the process by which a manager <b>synchronises the activities of different departments</b>; the force that <b>binds all other functions</b> of management. It is the <b>essence of management</b>.",
    "<b>Characteristics:</b> goal-oriented process · all-pervasive · multi-dimensional (management of work, people, operations) · continuous · group activity · dynamic function · intangible force.",
    "<b>Importance:</b> helps achieve group goals · increases efficiency · creates a dynamic organisation · helps achieve personal objectives · helps in development of society.",
    "<b>Nature:</b> an <b>art</b> (theoretical knowledge, personalised application, practice and creativity), an <b>inexact science</b> (systematised knowledge, experimentation, but not universally valid), <b>not a full-fledged profession</b> (no restricted entry, no compulsory association or ethical code)."
  ],
  traps: [
    ["Coordination is a separate function of management.", "<b>False.</b> It is the <b>essence</b> of management, present in every function."],
    ["Coordination is needed only at top level.", "<b>False.</b> It is the <b>responsibility of all managers</b> at all levels."],
    ["Coordination happens on its own.", "<b>False.</b> It is a <b>deliberate</b> function."],
    ["Management is an exact science.", "<b>False.</b> Its principles are flexible and deal with human behaviour, so it is an <b>inexact</b> science."],
    ["Management satisfies all features of a profession.", "<b>False.</b> Entry is not restricted and there is no compulsory association or code."],
    ["An effective firm is always efficient.", "<b>False.</b> Work can be done on time at very high cost."],
    ["Management is needed only in business firms.", "<b>False.</b> It is <b>all-pervasive</b> (schools, hospitals, clubs, government)."],
    ["Management can be seen and touched.", "<b>False.</b> It is an <b>intangible force</b>; its presence is felt in results."],
    ["Interpreting policies is a function of top management.", "<b>False.</b> It is a <b>middle-level</b> function."],
    ["Using eco-friendly methods is a personal objective.", "<b>False.</b> It is a <b>social</b> objective."]
  ],
  extra: [
    { h: "Nature of management decoded", html: T(["Feature", "Art", "Science", "Profession"], [
        ["Body of knowledge", "✔ theoretical knowledge", "✔ systematised", "✔ well-defined"],
        ["How it is applied", "✔ personalised, creative", "✘ not universally valid", "—"],
        ["Entry", "—", "—", "✘ not restricted"],
        ["Association / code", "—", "—", "✘ AIMA exists but is not compulsory; no code binding all managers"],
        ["Service motive", "—", "—", "✔ partly (serve society, stakeholders)"],
        ["<b>Conclusion</b>", "<b>Yes</b>", "<b>Inexact science</b>", "<b>Not full-fledged</b>"]
      ]) }
  ],
  bad: "Coordination is important because there are many people and many departments in the company.",
  good: "<b>(i) Growth in size</b>: “grew from 50 to 2,000 employees”. As the number of people grows, individual goals differ, so coordination is needed to harmonise them.<br><b>(ii) Functional differentiation</b>: “separate departments … clash over targets”. Departments may pursue their own goals, so coordination links them.",
  keywords: "getting things done · effectively and efficiently · goal-oriented · all-pervasive · multi-dimensional · intangible force · dynamic function · essence of management · synchronises · unity of action · deliberate function · growth in size · functional differentiation · specialisation · personalised application · systematised body of knowledge · universal validity · restricted entry · integrates · interprets policies · link between workers and middle management.",
  hots: [
    { t: "H1 · Two concepts, one case", m: 6, c: "Hilltop Hospitals runs 12 branches. Its board decides that every branch will offer free check-ups to senior citizens. Branch heads explain this to doctors and nurses and arrange extra staff on weekends. Ward supervisors make sure patients are served on time and that medical waste is disposed of safely.",
      q: "(a) Identify the three levels of management and one function each from the case. (b) Identify the objective of management the board is fulfilling.",
      a: ["<b>(a)</b> <b>Top</b>: board “decides that every branch will offer free check-ups” (formulates overall policies). <b>Middle</b>: branch heads “explain this to doctors and nurses and arrange extra staff” (interpret policies, ensure adequate personnel). <b>Supervisory</b>: ward supervisors ensure service on time and safe waste disposal (maintain quality, ensure safety). <span class=\"mk\">(1½ × 3)</span>", "<b>(b) Social objective</b>: free check-ups for senior citizens. <span class=\"mk\">(1½)</span>"] },
    { t: "H2 · Effective but not efficient", m: 3, c: "To meet a festival deadline, Orchid Sweets paid workers double overtime and air-freighted dry fruits. All orders were delivered on time, but profit fell by 30%.",
      q: "Comment on the efficiency and effectiveness of management. What should a good manager aim for?",
      a: ["<b>Effective</b>: delivered on time (end result achieved). <b>Not efficient</b>: high cost (overtime, air freight) reduced profit. <span class=\"mk\">(2)</span>", "A good manager balances both: achieve the goal on time <b>and</b> at minimum cost. <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Profession test", m: 4, c: "Kiran, an MBA, says: “Management is a profession just like medicine. We have management institutes, an all-India association, and we serve society.” Her friend, a self-taught manager of a large factory, disagrees.",
      q: "Who is right? Evaluate management against four features of a profession.",
      a: ["Her friend is closer to the truth: management is <b>not a full-fledged profession</b>. <span class=\"mk\">(½)</span>", "(i) <b>Well-defined body of knowledge</b>: met (institutes teach it). (ii) <b>Restricted entry</b>: not met; no degree is compulsory (the self-taught manager proves it). (iii) <b>Professional association</b>: AIMA exists, but membership is not compulsory. (iv) <b>Ethical code</b>: no code binds all managers. (v) <b>Service motive</b>: partly met. <span class=\"mk\">(any 4 × ¾ + conclusion)</span>"] },
    { t: "H4 · Characteristic hunt", m: 3, c: "At Delta Logistics, the HR manager handles people, the operations manager handles the warehouse and the CEO sets work targets. The company quickly changed its delivery model when online shopping grew.",
      q: "Identify two characteristics of management. Quote the lines.",
      a: ["(i) <b>Multi-dimensional</b>: management of work, people and operations (“handles people … warehouse … work targets”). <span class=\"mk\">(1½)</span>", "(ii) <b>Dynamic function</b>: adapts to the environment (“quickly changed its delivery model when online shopping grew”). <span class=\"mk\">(1½)</span>"] }
  ],
  practice: [
    { t: "T1 · Coordination", m: 4, c: "\"Coordination is not a separate function but the essence of management.\" Justify the statement with any four features of coordination.", n: 6 },
    { t: "T2 · Importance", m: 4, c: "Nova Pharma's managers cut waste and raised output by 20%. They helped employees win promotions, adapted products to new regulations, and created 300 local jobs. Identify four points of importance of management highlighted.", n: 6 },
    { t: "T3 · Science or not?", m: 3, c: "Assertion (A): Management is an inexact science. Reason (R): Management deals with human behaviour, so its principles cannot be applied in exactly the same way everywhere. Choose: (a) both true, R explains A (b) both true, R does not explain A (c) A true, R false (d) A false, R true. Then explain in two lines.", n: 3 },
    { t: "T4 · Levels, 6 marks", m: 6, c: "Write a case of your own (4–5 lines) about a hotel chain that shows all three levels of management, then identify each level with two functions.", n: 9 },
    { t: "T5 · Objectives", m: 3, c: "Explain the three types of personal objectives of management with one example each from a company of your choice.", n: 4 },
    { t: "T6 · Which is NOT?", m: 1, c: "Which of the following is NOT a feature of coordination? (a) Continuous process (b) Deliberate function (c) Separate function of management (d) All-pervasive" }
  ],
  key: [
    "<b>T1</b> Any four: integrates group efforts; ensures unity of action; continuous process; all-pervasive function; responsibility of all managers; deliberate function. Each: heading ½ + explanation ½.",
    "<b>T2</b> Increases efficiency (cut waste, output +20%); helps achieve personal objectives (promotions); creates a dynamic organisation (adapted to new regulations); helps in development of society (300 local jobs).",
    "<b>T3</b> (a). Principles are flexible and their results depend on people and situations, so they lack universal validity.",
    "<b>T4</b> Top: overall policies, welfare and survival. Middle: interpret policies, ensure adequate staff, assign duties, cooperate with other departments. Supervisory: quality, wastage, safety, discipline, link between workers and middle management. Accept any well-fitted case.",
    "<b>T5</b> Financial needs (salary, bonus); social needs (recognition, respect among colleagues); higher-level needs (personal growth, training, promotion).",
    "<b>T6</b> (c)."
  ]
}
});
