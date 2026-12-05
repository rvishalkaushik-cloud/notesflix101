/* Printable packs · Class XII Legal Studies · Unit 6 International Law. Original questions. */
module.exports = ({ T, PR }) => ({
num: "6", unit: "Unit", subject: "Legal Studies", title: "International Law",
...PR.theory,
passMeta: "Free printable CBSE Class XII Legal Studies International Law pack for weak students: sources of international law, monism and dualism, India and international law, dispute settlement methods, ICJ, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Legal Studies International Law pack for full marks: Art 38 ICJ Statute, treaties and custom, Art 51 and 253, peaceful and coercive dispute settlement, ICJ jurisdiction, traps and HOTS questions with answer key.",
passCard: "For students who find Legal Studies hard: about 4 pages. Sources of international law, India's approach and dispute-settlement methods as clue tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: Art 38 sources, monism vs dualism, Art 51 and 253, peaceful and coercive dispute settlement, the ICJ, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.theoryPass,
  pages: 4,
  lead: "Questions ask for the <b>sources</b> of international law, India's <b>constitutional approach</b>, and to <b>identify the dispute-settlement method</b>. Learn the clue tables.",
  topics: [
    { h: "Sources (Art 38(1), ICJ Statute)", html: T(["Source", "Meaning"], [
        ["International conventions (treaties)", "Written agreements between states"],
        ["International custom", "General practice accepted as law"],
        ["General principles of law", "Recognised by civilised nations (good faith, res judicata)"],
        ["Judicial decisions and teachings of publicists", "Subsidiary means"]
      ]) },
    { h: "Identify the method", html: T(["If the case says…", "Method"], [
        ["\"two states talk directly\"", "Negotiation"],
        ["\"a third state arranges talks but does not join them\"", "Good offices"],
        ["\"a third party joins the talks and suggests solutions\"", "Mediation"],
        ["\"a commission finds the facts only\"", "Inquiry"],
        ["\"a commission examines and proposes terms\"", "Conciliation"],
        ["\"chosen judges give a binding award\"", "Arbitration (e.g. Permanent Court of Arbitration)"],
        ["\"case decided at The Hague by the UN's main court\"", "Judicial settlement (ICJ)"]
      ]) },
    { h: "India and international law", html: T(["Provision", "Meaning"], [
        ["Art 51", "State shall promote international peace and respect international law and treaties (DPSP)"],
        ["Art 253", "Parliament can make laws to implement treaties, even on State List subjects"],
        ["Art 73", "Executive power of the Union covers making treaties"],
        ["Approach", "Dualist: a treaty needs a law to bind courts, but courts read laws consistently with treaties"]
      ]) },
    { h: "Monism vs dualism", html: T(["Basis", "Monism", "Dualism"], [
        ["View", "International and national law are one system", "Two separate systems"],
        ["Treaty effect", "Applies directly", "Needs a domestic law"],
        ["Example", "Netherlands", "UK, India (largely)"]
      ]) }
  ],
  facts: [
    "<b>International law</b> = rules that bind states and international organisations in their relations.",
    "The <b>ICJ</b> sits at <b>The Hague</b>; 15 judges, elected for 9 years.",
    "ICJ jurisdiction needs the <b>consent</b> of states; advisory opinions can be given to UN bodies.",
    "<b>Coercive</b> methods: retorsion, reprisals, embargo, pacific blockade, intervention.",
    "<b>Vishaka</b> and <b>Gramophone Co. v Birendra Bahadur Pandey</b> show Indian courts using international law."
  ],
  solved: [
    { t: "Solved 1 · Method", m: 3, c: "Country C invites the leaders of A and B to its capital so they can talk; C does not take part in the discussions.",
      q: "Identify the method and contrast it with mediation.",
      a: ["<b>Good offices</b>. <span class=\"mk\">(1)</span>", "In good offices the third party only brings the parties together; in <b>mediation</b> it actively joins the talks and suggests solutions. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Art 253", m: 3, c: "India signs a climate treaty on matters partly in the State List.",
      q: "How can Parliament give effect to it?",
      a: ["Under <b>Art 253</b>, Parliament can make any law to implement a treaty, agreement or convention, <span class=\"mk\">(2)</span>", "even on State List subjects. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Source", m: 3, c: "States have long given immunity to foreign diplomats, believing it to be legally required.",
      q: "Identify the source and its two elements.",
      a: ["<b>International custom</b>. <span class=\"mk\">(1)</span>", "Elements: <b>state practice</b> (consistent, general) and <b>opinio juris</b> (belief that it is law). <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Peaceful settlement (6 marks)", m: 6, c: "Two neighbouring countries dispute a river's water sharing.",
      q: "Explain six peaceful methods they can use.",
      a: ["<b>Negotiation</b>; <b>good offices</b>; <b>mediation</b>; <b>inquiry</b>; <b>conciliation</b>; <b>arbitration</b>; <b>judicial settlement</b> (ICJ). Each with one line. Any six. <span class=\"mk\">(1 × 6)</span>",
        "(India and Pakistan's Indus Waters Treaty 1960, brokered by the World Bank, also provides for a neutral expert and court of arbitration.)"] }
  ],
  mcq: [
    "Sources of international law are listed in: (a) Art 51 of the Constitution (b) Art 38 of the ICJ Statute (c) UN Charter Art 2 (d) Art 253",
    "The ICJ is located at: (a) Geneva (b) New York (c) The Hague (d) Vienna",
    "Parliament's power to implement treaties is in: (a) Art 51 (b) Art 73 (c) Art 253 (d) Art 32",
    "A commission that only finds facts is: (a) conciliation (b) inquiry (c) arbitration (d) mediation"
  ],
  practice: [
    { t: "P1 · Treaties", m: 3, c: "Explain treaties as a source of international law.", n: 3 },
    { t: "P2 · Art 51", m: 3, c: "What does Art 51 of the Constitution say?", n: 3 },
    { t: "P3 · Coercive methods", m: 3, c: "Explain any three coercive methods of settling disputes.", n: 4 },
    { t: "P4 · ICJ", m: 3, c: "State three features of the ICJ.", n: 3 },
    { t: "P5 · India's approach (6 marks)", m: 6, c: "Explain the relationship between international law and Indian municipal law.", n: 8 }
  ],
  key: [
    "<b>P1</b> Written agreements between states (bilateral/multilateral); binding on parties (pacta sunt servanda); main modern source.",
    "<b>P2</b> State shall endeavour to promote international peace and security, just relations between nations, respect for international law and treaties, and settlement of disputes by arbitration.",
    "<b>P3</b> Retorsion (unfriendly lawful act); reprisal (otherwise unlawful act in response); embargo; pacific blockade; intervention.",
    "<b>P4</b> Principal UN judicial organ; 15 judges, 9-year terms; contentious cases with consent; advisory opinions.",
    "<b>P5</b> Dualist; Art 51, 73, 253; treaties need legislation; courts interpret consistently and use custom where no conflict (Vishaka, Gramophone Co.).",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (c) · 4 (b)"
  ]
},
top: {
  weightNote: "Based on the CBSE Legal Studies sample papers (2023-24 to 2026-27), recent board papers and the syllabus. International Law carries about 8 marks.",
  weights: [
    ["Dispute settlement methods (cases)", "★★★", "Good offices vs mediation"],
    ["Sources of international law", "★★★", "Leaving out Art 38"],
    ["India and international law (Art 51, 253)", "★★★", "Saying treaties apply directly in India"],
    ["Monism vs dualism", "★★", "No example country"],
    ["ICJ", "★★", "Wrong seat or number of judges"]
  ],
  defs: [
    "<b>International law:</b> the body of rules that are legally binding on states and international organisations in their mutual relations.",
    "<b>Treaty:</b> a written international agreement between states governed by international law.",
    "<b>International custom:</b> general state practice accepted as law (opinio juris).",
    "<b>Dualism:</b> the view that international and national law are separate systems, so treaties need domestic legislation.",
    "<b>Good offices:</b> a third party's help in bringing disputing states to talk, without joining the talks."
  ],
  traps: [
    ["Art 51 is a fundamental right.", "<b>False.</b> It is a Directive Principle."],
    ["A treaty signed by India automatically becomes law in courts.", "<b>False.</b> Needs a law under Art 253 (dualism)."],
    ["Judicial decisions are a subsidiary source under Art 38.", "<b>True.</b>"],
    ["The ICJ can decide any case without states' consent.", "<b>False.</b>"],
    ["In mediation the third party suggests solutions.", "<b>True.</b>"],
    ["Retorsion is an unlawful act.", "<b>False.</b> A lawful but unfriendly act."],
    ["The ICJ has 15 judges.", "<b>True.</b>"],
    ["Custom needs both practice and opinio juris.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Peaceful vs coercive methods", html: T(["Peaceful", "Coercive"], [
        ["Negotiation, good offices, mediation", "Retorsion"],
        ["Inquiry, conciliation", "Reprisals"],
        ["Arbitration", "Embargo, pacific blockade"],
        ["Judicial settlement (ICJ)", "Intervention"]
      ]) }
  ],
  bad: "Good offices means the third country solves the problem.",
  good: "In <b>good offices</b> a third party only <b>brings the states together</b> and does not take part in the talks; in <b>mediation</b> it <b>joins the talks and suggests terms</b>.",
  keywords: "international law · Art 38(1) ICJ Statute · treaties · custom · opinio juris · general principles · judicial decisions · monism · dualism · Art 51 · Art 73 · Art 253 · negotiation · good offices · mediation · inquiry · conciliation · arbitration · ICJ · The Hague · retorsion · reprisal · embargo · pacific blockade.",
  hots: [
    { t: "H1 · Four methods", m: 4, c: "(i) A UN team visits a border only to report what happened. (ii) A neutral panel's binding award settles a sea boundary. (iii) A country cuts trade aid in protest (lawful but unfriendly). (iv) A third state actively proposes a peace plan in talks.",
      q: "Identify each.",
      a: ["(i) <b>Inquiry</b> (ii) <b>Arbitration</b> (iii) <b>Retorsion</b> (iv) <b>Mediation</b>. <span class=\"mk\">(1 × 4)</span>"] },
    { t: "H2 · Treaty in court", m: 4, c: "India has ratified a convention, but Parliament has not passed any law on it. A petitioner relies on it in court.",
      q: "Can the court use it? Explain.",
      a: ["Courts <b>cannot enforce</b> it directly (dualism), <span class=\"mk\">(2)</span>", "but where there is <b>no conflicting domestic law</b>, courts may read it into fundamental rights and use it to fill gaps (<b>Vishaka</b>). <span class=\"mk\">(2)</span>"] },
    { t: "H3 · ICJ consent", m: 3, c: "Country X sues Country Y at the ICJ; Y has never accepted the court's jurisdiction.",
      q: "Can the ICJ hear it?",
      a: ["<b>No</b>, the ICJ's contentious jurisdiction rests on <b>consent</b> (special agreement, treaty clause or optional clause declaration). <span class=\"mk\">(3)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the sources of international law under Art 38(1) of the ICJ Statute.", n: 9 },
    { t: "T2 · Monism vs dualism", m: 4, c: "Distinguish monism and dualism and state India's position.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "A third state brings disputing states together but takes no part in talks: (a) mediation (b) good offices (c) conciliation (d) inquiry" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Parliament can legislate on State List subjects to implement a treaty. R: Art 253 gives this power. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Conciliation", m: 3, c: "Explain conciliation as a method of dispute settlement.", n: 3 }
  ],
  key: [
    "<b>T1</b> Treaties; custom; general principles; judicial decisions and teachings of publicists (subsidiary); ex aequo et bono with consent.",
    "<b>T2</b> One system vs two; direct effect vs legislation; India largely dualist with Art 51, 253.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> A commission investigates the facts and proposes terms of settlement, which are not binding."
  ]
}
});
