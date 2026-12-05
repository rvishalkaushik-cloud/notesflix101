/* Printable packs · Class XII Entrepreneurship · Unit 1 Entrepreneurial Opportunity. Original cases. */
module.exports = ({ T }) => ({
num: "1", unit: "Unit", subject: "Entrepreneurship", title: "Entrepreneurial Opportunity",
passMeta: "Free printable CBSE Class XII Entrepreneurship Unit 1 Entrepreneurial Opportunity pack for weak students: sensing opportunities, environment scanning, sources and techniques of idea generation, feasibility study, with solved and practice cases.",
topMeta: "Free printable CBSE Class XII Entrepreneurship Entrepreneurial Opportunity pack for full marks: PESTEL scanning, idea generation techniques, creativity process, types of feasibility, idea fields, traps and HOTS cases with answer key.",
passCard: "For students who find Entrepreneurship hard: about 4 pages. Sensing opportunities, environment scanning, idea sources and techniques, and feasibility as clue tables, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: PESTEL scanning, idea generation techniques, the creativity process, types of feasibility, idea fields, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 4,
  lead: "Cases in this unit ask you to <b>identify the source or technique</b> of an idea, the <b>environment factor</b> being scanned, or the <b>type of feasibility</b>. Learn the clue tables.",
  topics: [
    { h: "Idea generation techniques", html: T(["If the case says…", "Technique"], [
        ["\"a group gave as many ideas as possible, no criticism\"", "Brainstorming"],
        ["\"8–10 people discussed the product with a moderator\"", "Focus group"],
        ["\"we listed the problems customers face with the product\"", "Problem inventory analysis"],
        ["\"experts answered questionnaires in rounds, anonymously\"", "Delphi technique"],
        ["\"we asked how the product can be modified, magnified, substituted…\"", "Checklist (SCAMPER-type)"]
      ]) },
    { h: "Sources of ideas", html: T(["Source", "Example"], [
        ["Consumers / complaints", "Feedback shows a need not met"],
        ["Existing products and services", "Improve on a rival's weak point"],
        ["Distribution channels", "Dealers know what sells"],
        ["Government", "New rules, schemes and patents office"],
        ["Research and development", "Lab or in-house experiments"],
        ["Trends (social, technology)", "Rising health awareness"]
      ]) },
    { h: "Environment scanning (PESTEL)", html: T(["Factor", "Clue"], [
        ["Political", "Govt stability, policy on startups"],
        ["Economic", "Income, inflation, interest rates"],
        ["Social", "Lifestyle, culture, population"],
        ["Technological", "New machines, apps, AI"],
        ["Environmental", "Pollution rules, green demand"],
        ["Legal", "Laws, licences, consumer protection"]
      ]) },
    { h: "Feasibility study", html: T(["Type", "Question it answers"], [
        ["Technical feasibility", "Do we have the technology, machines, skills, raw material?"],
        ["Financial feasibility", "Funds needed, costs, expected returns"],
        ["Market feasibility", "Is there enough demand? Who are the competitors?"],
        ["Organisational (HR) feasibility", "Do we have the right team and structure?"]
      ]) }
  ],
  facts: [
    "<b>Opportunity</b> = a favourable set of circumstances that creates a need for a new product, service or business.",
    "<b>Sensing</b> an opportunity needs observation, environment scanning and problem identification.",
    "<b>Creativity process</b>: idea germination → preparation → incubation → illumination → verification.",
    "<b>Brainstorming</b> rule: no criticism; quantity of ideas matters.",
    "<b>Idea fields</b>: natural resources, industrial products, services, trading, IT, agriculture-based."
  ],
  solved: [
    { t: "Solved 1 · Technique", m: 3, c: "A snack maker invited 10 regular buyers to discuss a new millet chip; a moderator guided the talk and noted reactions.",
      q: "Identify the technique and state one feature.",
      a: ["<b>Focus group</b>. <span class=\"mk\">(1)</span>", "A small group (8–10) discusses a product freely under a moderator, giving qualitative insights. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Environment factor", m: 3, c: "Rising concern about plastic waste makes Rina think of a business selling areca-leaf plates.",
      q: "Which factor(s) of the environment is she scanning?",
      a: ["<b>Environmental</b> factor (pollution, green demand) <span class=\"mk\">(1½)</span>", "and <b>social</b> factor (changing attitudes of people). <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Feasibility", m: 3, c: "Before starting a solar-dryer unit, Arjun checks whether the needed panels and trained technicians are available locally.",
      q: "Identify the type of feasibility.",
      a: ["<b>Technical feasibility</b>: checks technology, machinery, raw material and skills needed. <span class=\"mk\">(3)</span>"] },
    { t: "Solved 4 · Creativity process (6 marks)", m: 6, c: "Meera wanted to reduce food waste at weddings. She read about cold chains, let the problem rest for a while, suddenly thought of a leftover-food pickup app, then tested it at two weddings.",
      q: "Identify and explain the stages of creativity shown.",
      a: ["<b>Idea germination</b>: wish to reduce food waste. <b>Preparation</b>: reading about cold chains. <span class=\"mk\">(2)</span>",
        "<b>Incubation</b>: letting the problem rest in the subconscious. <b>Illumination</b>: sudden idea of the app. <span class=\"mk\">(2)</span>",
        "<b>Verification</b>: testing at two weddings. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "Anonymous expert opinions collected in rounds is the: (a) focus group (b) Delphi technique (c) brainstorming (d) checklist",
    "A change in interest rates is a/an ______ factor: (a) social (b) political (c) economic (d) legal",
    "The stage of creativity in which the idea suddenly appears is: (a) preparation (b) incubation (c) illumination (d) verification",
    "\"Is there enough demand?\" is checked in: (a) technical (b) market (c) financial (d) organisational feasibility"
  ],
  practice: [
    { t: "P1 · Brainstorming", m: 3, c: "Explain brainstorming and state two of its rules.", n: 4 },
    { t: "P2 · Sources", m: 3, c: "State any three sources of new business ideas with an example each.", n: 4 },
    { t: "P3 · Problem inventory", m: 3, c: "A shoe maker lists what customers dislike about school shoes to find a new design. Identify and explain the technique.", n: 3 },
    { t: "P4 · Financial feasibility", m: 3, c: "State three things studied in financial feasibility.", n: 3 },
    { t: "P5 · Environment (6 marks)", m: 6, c: "Explain the six factors of environment scanning (PESTEL) with an example each.", n: 8 }
  ],
  key: [
    "<b>P1</b> Group technique to generate many ideas quickly. Rules: no criticism; free-wheeling welcome; quantity wanted; combine and improve ideas.",
    "<b>P2</b> Consumers, existing products, distribution channels, government, R&D, trends (any three with examples).",
    "<b>P3</b> <b>Problem inventory analysis</b>: listing problems with a product category to find ideas for new or improved products.",
    "<b>P4</b> Total investment needed; sources of funds; expected costs, revenue and profit / break-even and return.",
    "<b>P5</b> Political, Economic, Social, Technological, Environmental, Legal, each with an example.",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (c) · 4 (b)"
  ]
},
top: {
  weightNote: "Based on the CBSE Entrepreneurship sample papers (2023-24 to 2026-27), recent board papers and the current syllabus. Stars show how often an area is asked.",
  weights: [
    ["Idea generation techniques (cases)", "★★★", "Calling a focus group brainstorming"],
    ["Environment scanning (PESTEL)", "★★★", "Mixing social and environmental factors"],
    ["Feasibility study", "★★★", "Naming the type without explaining what it checks"],
    ["Creativity process", "★★", "Wrong order of stages"],
    ["Sources of ideas and idea fields", "★★", "Listing without examples"]
  ],
  defs: [
    "<b>Entrepreneurial opportunity:</b> a favourable set of circumstances that creates a need for a new product, service or business.",
    "<b>Environment scanning:</b> watching the internal and external environment to spot opportunities and threats.",
    "<b>Creativity:</b> the ability to bring something new into existence.",
    "<b>Brainstorming:</b> a group method of generating a large number of ideas without criticism.",
    "<b>Feasibility study:</b> an evaluation of a proposed business idea to see if it is workable."
  ],
  traps: [
    ["In brainstorming, weak ideas are rejected at once.", "<b>False.</b> No criticism during the session."],
    ["Delphi technique keeps experts anonymous.", "<b>True.</b>"],
    ["Incubation comes after illumination.", "<b>False.</b> Incubation comes before illumination."],
    ["Inflation is a social factor.", "<b>False.</b> Economic."],
    ["Market feasibility studies demand and competition.", "<b>True.</b>"],
    ["Every idea is an opportunity.", "<b>False.</b> An idea becomes an opportunity only if it meets a need and is feasible."],
    ["A focus group has a moderator.", "<b>True.</b>"],
    ["Technical feasibility checks return on investment.", "<b>False.</b> That is financial feasibility."]
  ],
  extra: [
    { h: "Idea vs opportunity", html: T(["Idea", "Opportunity"], [
        ["A thought or concept", "An idea with demand, timing and feasibility"],
        ["May not have a market", "Has customers willing to pay"],
        ["No test of resources", "Can be done with available resources"]
      ]) }
  ],
  bad: "It is focus group because people gave ideas.",
  good: "It is a <b>focus group</b>: a <b>small group of 8–10 customers</b> discussed the product <b>under a moderator</b>, giving qualitative feedback. (In brainstorming, the aim is the largest number of ideas with no criticism.)",
  keywords: "opportunity · sensing · environment scanning · PESTEL · problem identification · idea generation · brainstorming · focus group · Delphi · problem inventory analysis · checklist · creativity · germination · preparation · incubation · illumination · verification · feasibility · technical · financial · market · organisational · idea fields.",
  hots: [
    { t: "H1 · Three techniques", m: 3, c: "(i) Ten designers shout out 60 names for a brand in 15 minutes. (ii) Five doctors answer three rounds of questionnaires by email without meeting. (iii) A team asks 'what if we make the bottle smaller, reusable, or refillable?'",
      q: "Identify each technique.",
      a: ["(i) <b>Brainstorming</b> (ii) <b>Delphi technique</b> (iii) <b>Checklist method</b>. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "H2 · Idea to opportunity", m: 4, c: "Kabir has an idea for a drone that delivers tiffins. A survey shows offices want it, but flying rules in cities are strict.",
      q: "Which feasibility looks positive and which is a hurdle? Which PESTEL factor is involved?",
      a: ["<b>Market feasibility</b> is positive (demand exists). <span class=\"mk\">(1½)</span>", "<b>Legal / political</b> factor is a hurdle (drone rules), affecting technical and legal feasibility. <span class=\"mk\">(2½)</span>"] },
    { t: "H3 · Sensing", m: 3, c: "A tailor notices that many elderly people struggle with buttons and starts magnet-closure shirts.",
      q: "How did he sense the opportunity?",
      a: ["By <b>observation</b> and <b>problem identification</b>: a need not met by existing products (elderly users), turned into a product. <span class=\"mk\">(3)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain any four techniques of idea generation and when each suits best.", n: 9 },
    { t: "T2 · Feasibility", m: 4, c: "Explain the four types of feasibility study.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "A new data-privacy law is a/an ______ factor: (a) social (b) legal (c) economic (d) technological" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Brainstorming produces many ideas quickly. R: Criticism is not allowed during the session. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Creativity", m: 3, c: "Name the five stages of the creativity process in order.", n: 3 }
  ],
  key: [
    "<b>T1</b> Brainstorming (many ideas fast); focus group (customer reactions); Delphi (expert forecasts); problem inventory (fixing product problems); checklist (improving an existing product).",
    "<b>T2</b> Technical; financial; market; organisational, each with what it checks.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Idea germination → preparation → incubation → illumination → verification."
  ]
}
});
