/* Printable packs · Class XII Entrepreneurship · Unit 4 Enterprise Growth Strategies. Original cases. */
module.exports = ({ T }) => ({
num: "4", unit: "Unit", subject: "Entrepreneurship", title: "Enterprise Growth Strategies",
passMeta: "Free printable CBSE Class XII Entrepreneurship Unit 4 Enterprise Growth Strategies pack for weak students: franchising, value addition, Porter's value chain, mergers and acquisitions, with solved and practice cases.",
topMeta: "Free printable CBSE Class XII Entrepreneurship Growth Strategies pack for full marks: franchising merits and limits, value chain activities, types of mergers, acquisitions and takeovers, traps and HOTS cases with answer key.",
passCard: "For students who find Entrepreneurship hard: about 4 pages. Franchising, value addition, the value chain, and types of mergers as clue tables, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: franchising merits and limits, value chain activities, types of mergers, acquisitions and takeovers, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 4,
  lead: "This unit carries high marks. Cases ask you to <b>identify the growth route</b>, the <b>type of merger</b>, or the <b>value chain activity</b>. Learn the clue tables.",
  topics: [
    { h: "Types of mergers", html: T(["If the case says…", "Type"], [
        ["\"two firms making the same product join\"", "Horizontal merger"],
        ["\"a car maker joins its tyre supplier\"", "Vertical merger (backward)"],
        ["\"a maker joins its distributor\"", "Vertical merger (forward)"],
        ["\"related products, same customers (toothpaste + toothbrush)\"", "Concentric (congeneric) merger"],
        ["\"totally unrelated businesses join\"", "Conglomerate merger"]
      ]) },
    { h: "Franchising", html: T(["Term", "Meaning"], [
        ["Franchisor", "Owner of the brand and business system"],
        ["Franchisee", "Buys the right to run the business under the brand"],
        ["Franchise fee", "One-time fee to join"],
        ["Royalty", "Ongoing share of sales paid to franchisor"],
        ["Product franchise", "Sells franchisor's products (e.g. a petrol pump)"],
        ["Business-format franchise", "Copies the whole system (e.g. a pizza outlet)"]
      ]) },
    { h: "Porter's value chain", html: T(["Primary activities", "Support activities"], [
        ["Inbound logistics (receiving inputs)", "Firm infrastructure (planning, finance)"],
        ["Operations (making the product)", "Human resource management"],
        ["Outbound logistics (delivery)", "Technology development"],
        ["Marketing and sales", "Procurement (buying)"],
        ["Service (after-sales)", ""]
      ]) },
    { h: "Merger vs acquisition", html: T(["Basis", "Merger", "Acquisition"], [
        ["Meaning", "Two firms combine into one", "One firm buys control of another"],
        ["Identity", "Often a new or combined entity", "Target may continue as subsidiary"],
        ["Consent", "Mutual", "Friendly or hostile (takeover)"]
      ]) }
  ],
  facts: [
    "<b>Growth routes</b>: internal (expansion, diversification) and external (franchising, mergers, acquisitions).",
    "<b>Value addition</b> = making a product more useful or attractive so customers pay more.",
    "A <b>hostile takeover</b> is an acquisition against the target's management's wishes.",
    "Franchising lets a brand grow fast with <b>the franchisee's capital</b>.",
    "<b>Synergy</b>: combined firm is worth more than the two apart (2 + 2 = 5)."
  ],
  solved: [
    { t: "Solved 1 · Merger type", m: 3, c: "A dairy company merges with a chain of milk parlours that sell its products.",
      q: "Identify the type of merger and one benefit.",
      a: ["<b>Vertical (forward) merger</b>. <span class=\"mk\">(1)</span>", "Control over distribution; lower costs of reaching customers; assured market. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Franchising", m: 3, c: "Rohit pays ₹10 lakh and 6% of monthly sales to run a tea-café under a famous brand, using its menu, design and training.",
      q: "Identify the arrangement, Rohit's role and the type.",
      a: ["<b>Franchising</b>; Rohit is the <b>franchisee</b>; <b>business-format franchise</b> (₹10 lakh fee, 6% royalty). <span class=\"mk\">(3)</span>"] },
    { t: "Solved 3 · Value addition", m: 3, c: "A mango farmer starts making mango pulp in tetra packs and earns triple the price of raw mangoes.",
      q: "Identify the strategy and two benefits.",
      a: ["<b>Value addition</b>. <span class=\"mk\">(1)</span>", "Higher price and profit; longer shelf life; new markets / less waste. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Franchising (6 marks)", m: 6, c: "A popular dosa brand wants to open 100 outlets in two years but has limited capital.",
      q: "Suggest a growth strategy. Give three merits for the brand and three limitations.",
      a: ["<b>Franchising</b>. <span class=\"mk\">(1)</span>",
        "Merits: fast expansion with franchisees' capital; local knowledge of franchisees; steady fee and royalty income. <span class=\"mk\">(2½)</span>",
        "Limitations: less control over quality; brand can be harmed by one bad outlet; profits shared; disputes. <span class=\"mk\">(2½)</span>"] }
  ],
  mcq: [
    "A shoe maker merging with a leather tannery is a: (a) horizontal (b) backward vertical (c) forward vertical (d) conglomerate merger",
    "The ongoing payment to the franchisor is: (a) dividend (b) royalty (c) interest (d) commission",
    "Delivery of goods to customers is: (a) inbound logistics (b) operations (c) outbound logistics (d) procurement",
    "Buying control of a firm against its management's wishes is a: (a) merger (b) hostile takeover (c) franchise (d) joint venture"
  ],
  practice: [
    { t: "P1 · Horizontal", m: 3, c: "Two cement companies join. Identify the type and two benefits.", n: 3 },
    { t: "P2 · Franchisee", m: 3, c: "State three merits of franchising for the franchisee.", n: 3 },
    { t: "P3 · Support activities", m: 3, c: "Name the four support activities of the value chain.", n: 3 },
    { t: "P4 · Acquisition", m: 3, c: "Give three reasons why a firm acquires another.", n: 3 },
    { t: "P5 · Mergers (6 marks)", m: 6, c: "Explain four types of mergers with an example each.", n: 8 }
  ],
  key: [
    "<b>P1</b> <b>Horizontal merger</b>: economies of scale; less competition; larger market share.",
    "<b>P2</b> Proven brand and system; training and support; lower risk of failure; easier finance.",
    "<b>P3</b> Firm infrastructure; HRM; technology development; procurement.",
    "<b>P4</b> Quick growth; new markets or technology; remove a competitor; synergy; diversification.",
    "<b>P5</b> Horizontal, vertical, concentric, conglomerate (examples from your own knowledge).",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (c) · 4 (b)"
  ]
},
top: {
  weightNote: "Based on the CBSE Entrepreneurship sample papers (2023-24 to 2026-27), recent board papers and the current syllabus. Stars show how often an area is asked.",
  weights: [
    ["Franchising (cases)", "★★★", "Mixing up franchisor and franchisee"],
    ["Types of mergers", "★★★", "Forward vs backward vertical"],
    ["Value chain", "★★★", "Putting procurement under primary activities"],
    ["Acquisitions and takeovers", "★★", "Calling every acquisition hostile"],
    ["Value addition", "★★", "No example"]
  ],
  defs: [
    "<b>Franchising:</b> an arrangement in which the franchisor gives the franchisee the right to use its brand and business system for a fee and royalty.",
    "<b>Merger:</b> the combination of two or more firms into one.",
    "<b>Acquisition:</b> one firm buying a controlling stake in another.",
    "<b>Value chain:</b> the set of activities a firm performs to create value for customers (Michael Porter).",
    "<b>Value addition:</b> any activity that increases the worth of a product or service to the customer."
  ],
  traps: [
    ["The franchisee owns the brand.", "<b>False.</b> The franchisor owns it."],
    ["A car maker buying a tyre company is a backward vertical merger.", "<b>True.</b>"],
    ["Procurement is a primary activity.", "<b>False.</b> Support activity."],
    ["A conglomerate merger joins unrelated businesses.", "<b>True.</b>"],
    ["Every acquisition is a hostile takeover.", "<b>False.</b> Many are friendly."],
    ["Service after sale is a primary activity.", "<b>True.</b>"],
    ["Franchising needs heavy capital from the franchisor.", "<b>False.</b> Franchisees invest."],
    ["Synergy means the combined value is less than the parts.", "<b>False.</b> More than the parts."]
  ],
  extra: [
    { h: "Why mergers can fail", html: T(["Risk", "Example"], [
        ["Culture clash", "Staff of two firms do not work together"],
        ["Overpaying", "Price paid above real value"],
        ["Integration problems", "IT systems, processes don't fit"],
        ["Loss of key people", "Talented staff leave"]
      ]) }
  ],
  bad: "It is a vertical merger because they joined.",
  good: "It is a <b>forward vertical merger</b>: the dairy joined a firm at the <b>next stage of the supply chain</b> (selling to customers), giving control over distribution.",
  keywords: "growth strategy · franchising · franchisor · franchisee · franchise fee · royalty · business-format · product franchise · value addition · value chain · inbound logistics · operations · outbound logistics · marketing and sales · service · support activities · merger · horizontal · vertical · concentric · conglomerate · acquisition · takeover · hostile · synergy.",
  hots: [
    { t: "H1 · Four mergers", m: 4, c: "(i) A paint firm joins another paint firm. (ii) A steel firm joins an iron-ore mine. (iii) A biscuit maker joins a hotel chain. (iv) A camera maker joins a lens maker selling to the same photographers.",
      q: "Identify each type.",
      a: ["(i) <b>Horizontal</b> (ii) <b>Vertical, backward</b> (iii) <b>Conglomerate</b> (iv) <b>Concentric</b>. <span class=\"mk\">(1 × 4)</span>"] },
    { t: "H2 · Value chain", m: 4, c: "A furniture startup buys teak from certified farms (i), trains carpenters (ii), uses 3D design software (iii), and delivers and assembles at home (iv).",
      q: "Identify each value chain activity and say if it is primary or support.",
      a: ["(i) <b>Procurement</b> – support (ii) <b>HRM</b> – support (iii) <b>Technology development</b> – support (iv) <b>Outbound logistics and service</b> – primary. <span class=\"mk\">(4)</span>"] },
    { t: "H3 · Takeover", m: 3, c: "Company A quietly buys 51% of Company B's shares from the market though B's board opposes it.",
      q: "Name this and state one risk for A.",
      a: ["<b>Hostile takeover</b> (acquisition). Risk: resistance and exit of B's staff / culture clash / overpaying. <span class=\"mk\">(3)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain Porter's value chain with primary and support activities.", n: 9 },
    { t: "T2 · Franchising", m: 4, c: "Distinguish between a product franchise and a business-format franchise.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "A toothpaste maker merges with a toothbrush maker. This is: (a) horizontal (b) vertical (c) concentric (d) conglomerate" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Franchising allows rapid expansion. R: The franchisee invests its own capital in each outlet. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Merger vs acquisition", m: 3, c: "State three differences between a merger and an acquisition.", n: 4 }
  ],
  key: [
    "<b>T1</b> Primary: inbound logistics, operations, outbound logistics, marketing and sales, service. Support: infrastructure, HRM, technology, procurement.",
    "<b>T2</b> Product: sells franchisor's products under its name. Business-format: copies the whole system (layout, training, processes).",
    "<b>T3</b> (c).",
    "<b>T4</b> (a).",
    "<b>T5</b> Combination vs purchase; new/combined entity vs target continues; mutual vs may be hostile."
  ]
}
});
