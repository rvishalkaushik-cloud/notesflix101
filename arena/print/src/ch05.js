/* Printable packs · Class XII BST · Ch 5 Organising. Original cases. */
module.exports = ({ T }) => ({
num: "5", title: "Organising",
passMeta: "Free printable CBSE Class XII Business Studies Chapter 5 Organising pack for students who find BST hard: functional vs divisional, delegation, formal vs informal, decentralisation as clue-word tables, solved case studies including 6-mark cases, and practice cases.",
topMeta: "Free printable CBSE Class XII Business Studies Chapter 5 Organising pack for students aiming at full marks: difference tables, delegation vs decentralisation, 1-mark traps, HOTS cases with answer key.",
passCard: "For students who find BST hard: about 5 pages. Functional vs divisional structure, delegation, formal vs informal organisation and decentralisation as clue-word tables, solved case studies (incl. a 6-mark case), practice cases and MCQs. Free to view, print and download as PDF.",
topCard: "For full marks: marking-scheme keywords, functional vs divisional and delegation vs decentralisation tables, trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "Most questions here come from <b>4 topics</b>: Functional vs divisional structure, Delegation, Formal vs informal organisation, and Decentralisation. Learn the <b>clue words</b>. Find the clue, name it, explain in two lines.",
  topics: [
    { h: "Functional vs divisional structure", html: T(["", "Functional structure", "Divisional structure"], [
        ["Clue in a case", "departments by <b>function</b>: production, finance, marketing, HR", "divisions by <b>product</b>: cosmetics division, food division, each with its own departments"],
        ["Best for", "large firm with <b>one main product</b> and specialised work", "firm with <b>many different products</b>"],
        ["Advantages", "specialisation · efficiency · less duplication (economies of scale) · easy training · coordination within each department", "product specialisation · develops managers (head of a division learns all functions) · clear accountability for each division · flexible · easy expansion"],
        ["Disadvantages", "departments put their own goals first · poor coordination between departments · conflicts · inflexible", "conflict among divisions for funds · duplication of activities, higher cost · may ignore company goals"]
      ]) },
    { h: "Delegation of authority", html: '<div class="box"><p><b>Delegation</b> = a manager passes <b>authority</b> to a subordinate to do a task. <b>Elements:</b></p>\n  ' + T(["Element", "Meaning", "Can it be delegated?"], [
        ["<b>Authority</b>", "right to give orders; flows <b>downward</b>", "Yes"],
        ["<b>Responsibility</b>", "duty to do the job well; flows <b>upward</b>", "Yes, it arises from the task given"],
        ["<b>Accountability</b>", "being <b>answerable</b> for the result", "<b>No</b>: the manager stays accountable"]
      ]) + '\n  <p><b>Importance:</b> effective management (manager free for important work) · employee development · motivation · helps growth · basis of management hierarchy · better coordination.</p></div>' },
    { h: "Formal vs informal organisation", html: T(["If the case says…", "Write this"], [
        ["\"official chain, written rules, set by management\"", "Formal organisation"],
        ["\"friends chat at lunch, news spreads fast (grapevine), common interests\"", "Informal organisation"],
        ["Formal: <b>advantages</b>", "easy to fix responsibility · no duplication · unity of command · stability"],
        ["Formal: <b>limitations</b>", "delays (procedures) · ignores social needs · lack of creativity"],
        ["Informal: <b>advantages</b>", "fast communication · meets social needs · fills gaps of formal structure"],
        ["Informal: <b>limitations</b>", "spreads rumours · resists change · group interest over company interest"]
      ]) },
    { h: "Decentralisation and the steps of organising", stars: "★★", html: '<div class="box"><p><b>Decentralisation</b> = delegating authority to the <b>lowest levels</b> throughout the organisation. <b>Importance:</b> develops initiative among subordinates · develops managerial talent for the future · quick decision making · relief to top management · facilitates growth · better control.</p><p><b>Steps of organising:</b> (1) identification and division of work → (2) departmentalisation → (3) assignment of duties → (4) establishing reporting relationships.</p></div>' }
  ],
  facts: [
    "Organising = identifying and grouping work, defining <b>authority and responsibility</b>, and setting up <b>relationships</b>.",
    "<b>Accountability cannot be delegated.</b>",
    "Delegation is <b>compulsory</b> (no manager can do all work); decentralisation is an <b>optional policy</b>.",
    "The <b>grapevine</b> is the channel of informal communication.",
    "<b>Span of management</b> = the number of subordinates a manager can manage effectively."
  ],
  solved: [
    { t: "Solved 1 · Structure", m: 3, c: "Saffron Group makes tea, biscuits and shampoo. Each product has its own head, who runs its production, sales and finance.",
      q: "Identify the structure and give two advantages.",
      a: ["<b>Divisional structure</b> (grouped by product, each division with its own functions). <span class=\"mk\">(1)</span>", "(i) <b>Product specialisation and development of managerial skills</b>: a division head handles all functions. (ii) <b>Accountability</b>: each division's profit or loss is clear, so poor performance can be fixed. <span class=\"mk\">(1 + 1)</span>"] },
    { t: "Solved 2 · Delegation", m: 3, c: "Mr. Iqbal, sales manager, gave his assistant Neha the authority to give discounts up to 10% and asked her to meet the monthly target. When the target was missed, the director questioned Mr. Iqbal.",
      q: "Identify the three elements of delegation and explain why the director questioned Mr. Iqbal.",
      a: ["<b>Authority</b>: “authority to give discounts up to 10%”. <b>Responsibility</b>: “asked her to meet the monthly target”. <b>Accountability</b>: “director questioned Mr. Iqbal”. <span class=\"mk\">(½ × 3)</span>", "Accountability cannot be delegated; the manager remains answerable to his superior for the final result. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Informal organisation", m: 3, c: "At Ruby Textiles, workers who travel together by bus share news of the new bonus long before the official notice. Sometimes false stories also spread this way.",
      q: "Identify the type of organisation and give one advantage and one limitation.",
      a: ["<b>Informal organisation</b> (social relations, grapevine). <span class=\"mk\">(1)</span>", "Advantage: <b>fast communication</b> (“share news … long before the official notice”). Limitation: <b>spreads rumours</b> (“false stories also spread”). <span class=\"mk\">(1 + 1)</span>"] },
    { t: "Solved 4 · Decentralisation (6-mark case)", m: 6, c: "MegaMart, a retail chain with 300 stores, lets each store manager decide on local offers, hiring of helpers and stock orders. The CEO now has time for expansion plans. Store managers have grown so skilled that many have been promoted to regional heads. The company opened 80 new stores this year.",
      q: "Identify the concept and explain four points of its importance highlighted.",
      a: ["<b>Decentralisation</b>: authority delegated to the lowest levels (store managers). <span class=\"mk\">(2)</span>",
        "<b>(i) Quick decision making</b>: store managers decide locally without waiting. <span class=\"mk\">(1)</span>",
        "<b>(ii) Relief to top management</b>: “the CEO now has time for expansion plans”. <span class=\"mk\">(1)</span>",
        "<b>(iii) Develops managerial talent for the future</b>: “promoted to regional heads”. <span class=\"mk\">(1)</span>",
        "<b>(iv) Facilitates growth</b>: “opened 80 new stores this year”. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "Which cannot be delegated? (a) Authority (b) Responsibility (c) Accountability (d) Work",
    "A company with one product and departments for production, finance and marketing uses: (a) divisional (b) functional (c) informal (d) matrix structure",
    "The grapevine is part of: (a) formal organisation (b) informal organisation (c) divisional structure (d) delegation",
    "The last step of the organising process is: (a) departmentalisation (b) assignment of duties (c) establishing reporting relationships (d) division of work"
  ],
  practice: [
    { t: "P1 · Structure", m: 3, c: "Vega Steel Ltd. makes only steel sheets. It has separate departments for buying, production, finance and sales, each under an expert. Identify the structure and two advantages.", n: 3 },
    { t: "P2 · Steps of organising", m: 3, c: "The manager of a new hotel listed all tasks, grouped them into housekeeping, kitchen and front office, and appointed a head for each. Identify the three steps of organising completed.", n: 3 },
    { t: "P3 · Delegation", m: 3, c: "Explain any three points of importance of delegation.", n: 3 },
    { t: "P4 · Formal organisation", m: 3, c: "At Orion Bank, every request passes through five officers in a fixed chain, which causes delays, and employees feel their friendships do not matter. Identify the type of organisation and two limitations.", n: 3 },
    { t: "P5 · Divisional structure (6-mark case)", m: 6, c: "Kesari Foods makes snacks, juices and frozen foods. Each division has its own production and marketing team, so some activities are repeated in all three. The divisions also fight each other for a bigger share of the company's budget.<br>(a) Identify the structure. (b) Explain two of its advantages and the two disadvantages seen in the case.", n: 8 }
  ],
  key: [
    "<b>P1</b> Functional structure. Advantages: specialisation; efficiency; minimal duplication; easy training; coordination within departments. Any two.",
    "<b>P2</b> Identification and division of work; departmentalisation; assignment of duties.",
    "<b>P3</b> Any three: effective management; employee development; motivation; facilitation of growth; basis of management hierarchy; better coordination.",
    "<b>P4</b> Formal organisation. Limitations: delays due to procedures; ignores social needs of employees. (Also: lack of creativity.)",
    "<b>P5</b> (a) Divisional. (b) Advantages: product specialisation and development of managers; accountability per division; flexibility; expansion. Disadvantages in the case: duplication of activities (higher costs); conflict among divisions over funds.",
    "<b>MCQs</b> 1 (c) · 2 (b) · 3 (b) · 4 (c)"
  ]
},
top: {
  weights: [
    ["Functional vs divisional structure", "★★★", "Giving \"economies of scale / less duplication\" as a divisional advantage (it is functional)"],
    ["Delegation: elements and importance", "★★★", "Writing that accountability can be delegated"],
    ["Formal vs informal organisation", "★★★", "Missing a basis in difference tables; calling grapevine formal"],
    ["Decentralisation: importance; delegation vs decentralisation", "★★", "Calling decentralisation compulsory"],
    ["Steps and importance of organising", "★★", "Wrong order of steps"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers (EduRev compilations), the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern since 2015.",
  defs: [
    "<b>Organising:</b> the process of <b>identifying and grouping</b> the work to be performed, <b>defining and delegating authority and responsibility</b>, and <b>establishing relationships</b> so people can work together effectively.",
    "<b>Organisation structure:</b> the framework within which managerial and operating tasks are performed; it specifies <b>relationships</b> between people, work and resources.",
    "<b>Authority:</b> the right of an individual to <b>command subordinates</b> and take action within the scope of the position. <b>Responsibility:</b> the <b>obligation</b> of a subordinate to properly perform the assigned duty. <b>Accountability:</b> <b>answerability</b> for the final outcome.",
    "<b>Decentralisation:</b> delegation of authority <b>throughout all levels</b> of the organisation; decision-making authority is pushed down the hierarchy.",
    "<b>Formal organisation:</b> the structure <b>designed by management</b> with clearly defined authority relationships. <b>Informal organisation:</b> network of <b>social relationships</b> that arises from interaction at work."
  ],
  traps: [
    ["Accountability can be delegated.", "<b>False.</b> Only authority is delegated; accountability stays with the delegator."],
    ["Authority flows upward.", "<b>False.</b> Authority flows <b>downward</b>; accountability flows <b>upward</b>."],
    ["Decentralisation is compulsory for every organisation.", "<b>False.</b> It is an <b>optional policy</b>; delegation is compulsory."],
    ["Minimal duplication is an advantage of divisional structure.", "<b>False.</b> It is <b>functional</b>; divisional causes duplication."],
    ["Informal organisation is created by management.", "<b>False.</b> It arises from <b>social interaction</b>."],
    ["Delegation means giving away all authority.", "<b>False.</b> The manager keeps overall control."],
    ["Divisional structure suits a firm with a single product.", "<b>False.</b> It suits <b>many products</b>."],
    ["Decentralisation and delegation mean the same.", "<b>False.</b> Delegation is an individual act; decentralisation is an organisational policy."]
  ],
  extra: [
    { h: "Delegation vs decentralisation", html: T(["Basis", "Delegation", "Decentralisation"], [
        ["Nature", "Compulsory", "Optional policy"],
        ["Freedom of action", "Less; more control by superior", "More; less control by top management"],
        ["Status", "Transfer of authority between a superior and a subordinate", "Result of a policy decision of top management"],
        ["Scope", "Narrow (a superior and subordinate)", "Wide (all levels)"],
        ["Purpose", "To lessen the burden of the manager", "To increase autonomy at lower levels"]
      ]) },
    { h: "Formal vs informal organisation", html: T(["Basis", "Formal", "Informal"], [
        ["Meaning", "Structure of authority relationships created by management", "Network of social relationships among employees"],
        ["Origin", "Company rules and policies", "Social interaction"],
        ["Authority", "Arises from position", "Arises from personal qualities"],
        ["Flow of communication", "Through the scalar chain", "Not through a planned route (grapevine)"],
        ["Nature", "Rigid", "Flexible"]
      ]) }
  ],
  bad: "Advantage of divisional structure: it is good for the company and helps growth.",
  good: "<b>Facilitates expansion and growth</b>: “added a frozen-foods division without disturbing others”. New divisions can be added without upsetting existing operations, so divisional structure helps growth.",
  keywords: "identifying and grouping work · defining and delegating authority and responsibility · establishing relationships · departmentalisation · reporting relationships · functional structure · divisional structure · specialisation · duplication of effort · authority flows downward · accountability cannot be delegated · decentralisation · develops initiative · managerial talent · relief to top management · grapevine · social needs · formal and informal organisation.",
  hots: [
    { t: "H1 · Choosing a structure", m: 6, c: "Nimbus Ltd. makes only cement. It plans to add paints and tiles in two years, which need very different machines and markets.",
      q: "(a) Which structure suits Nimbus now, and which after diversification? (b) Give two reasons for each choice.",
      a: ["<b>Now: functional structure</b>: a single product; benefits of specialisation and economies of scale; less duplication. <span class=\"mk\">(3)</span>", "<b>After diversification: divisional structure</b>: different products need separate focus; each division accountable for its results; easy expansion. <span class=\"mk\">(3)</span>"] },
    { t: "H2 · Accountability trap", m: 3, c: "The finance manager delegated the task of filing GST returns to an assistant, who missed the deadline. The finance manager said, “It was the assistant's job, not mine.”",
      q: "Is the finance manager right? Explain.",
      a: ["<b>No.</b> Authority and responsibility can be delegated, but <b>accountability cannot</b>. The finance manager remains answerable to the superior for the result, though the assistant is answerable to the finance manager. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Formal and informal together", m: 4, c: "At Gemini Hospital, an official notice about a new shift system reached nurses after three days, but the news had already spread through friends in the canteen. Some nurses opposed the change because of a rumour that night shifts would double.",
      q: "Identify the two types of organisation and one limitation of each from the case.",
      a: ["<b>Formal</b>: “official notice … after three days”: delay in communication due to procedures. <span class=\"mk\">(2)</span>", "<b>Informal</b>: “news spread through friends”: spreads rumours and may resist change (“opposed the change because of a rumour”). <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain six points of importance of organising.", n: 9 },
    { t: "T2 · Difference", m: 4, c: "Differentiate between functional and divisional structure on four bases.", n: 6 },
    { t: "T3 · Delegation elements", m: 3, c: "Explain authority, responsibility and accountability, stating the direction in which each flows.", n: 4 },
    { t: "T4 · A-R", m: 1, c: "Assertion (A): A manager remains accountable even after delegating authority. Reason (R): Authority flows downward from superior to subordinate. (a) both true, R explains A (b) both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Which is NOT?", m: 1, c: "Which is NOT an importance of decentralisation? (a) Develops initiative (b) Quick decision making (c) Increases burden on top management (d) Facilitates growth" }
  ],
  key: [
    "<b>T1</b> Benefits of specialisation; clarity in working relationships; optimum utilisation of resources; adaptation to change; effective administration; development of personnel; expansion and growth.",
    "<b>T2</b> Formation (functions vs products); specialisation (functional vs product); responsibility (hard to fix across functions vs easy per division); managerial development (limited vs broad); cost (economical vs costly due to duplication); coordination (hard across departments vs easy within a division).",
    "<b>T3</b> Authority: right to command; flows downward. Responsibility: obligation to perform; flows upward. Accountability: answerability for outcome; flows upward; cannot be delegated.",
    "<b>T4</b> (b). Both true, but the direction of authority does not explain why accountability stays with the manager.",
    "<b>T5</b> (c)."
  ]
}
});
