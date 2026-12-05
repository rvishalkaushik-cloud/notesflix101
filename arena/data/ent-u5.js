/* Revision Arena · Class XII Entrepreneurship · Unit 5 · Business Arithmetic. Original cases; every figure recomputed. */
NFArena.register({
  id: "ent-u5", cls: "XII", subject: "Entrepreneurship", unit: "Unit", num: "5",
  title: "Business Arithmetic",
  tagline: "Unit price and cost, break-even for one and many products, cash flow, working capital, inventory and EOQ, ROI, ROE and EBITDA.",
  notesLink: "../#ent-u5",
printables:[{n:"Pass Pack · Must-Do Concepts", d:"For students who find Entrepreneurship hard: about 4 pages. Every Business Arithmetic formula in tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.", url:"print/ent-u5-foundation-pack.html", meta:"4 A4 pages · incl. long-answer questions"},
  {n:"100% Club · Toppers Pack", d:"For full marks: sales-mix break-even, margin of safety, cash flow, EOQ, ROI, ROE and EBITDA, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.", url:"print/ent-u5-topper-pack.html", meta:"HOTS questions · traps · answer key"}],
  concepts: {
    unit: { n: "Unit of sale, unit price and unit cost", s: "costs" },
    costs: { n: "Start-up, fixed and variable costs", s: "costs" },
    bep: { n: "Break-even point (one product)", s: "costs" },
    mix: { n: "Break-even for many products (sales mix)", s: "costs" },
    cash: { n: "Cash flow projection and budgeting", s: "cash" },
    wc: { n: "Gross and net working capital", s: "cash" },
    abc: { n: "Inventory control and ABC analysis", s: "stock" },
    eoq: { n: "Economic order quantity (EOQ)", s: "stock" },
    returns: { n: "ROI, ROE and EBITDA", s: "returns" }
  },
  overview: {
    text: "An entrepreneur must know the numbers. <b>Contribution</b> per unit (price − variable cost) pays off fixed costs; the sales level where it covers them exactly is the <b>break-even point</b>. A <b>cash flow projection</b> warns of cash shortages, and <b>working capital</b> shows short-term strength. <b>ABC analysis</b> and <b>EOQ</b> keep stock costs low, and <b>ROI</b>, <b>ROE</b> and <b>EBITDA</b> show whether the business is paying off.",
    points: [
      "Contribution = SP − VC; BEP (units) = Fixed cost ÷ Contribution per unit.",
      "Closing cash = Opening cash + Inflows − Outflows.",
      "Gross WC = Current assets; Net WC = Current assets − Current liabilities.",
      "EOQ = √(2AO ÷ C); ROI = Net profit ÷ Investment × 100; ROE = Net profit ÷ Equity × 100."
    ],
    map: {
      center: "Business arithmetic",
      branches: [
        { t: "Costs and BEP", c: ["Unit price, unit cost", "Fixed vs variable", "BEP", "Sales mix"] },
        { t: "Cash", c: ["Cash flow projection", "Budgeting", "Gross and net WC"] },
        { t: "Stock", c: ["Inventory control", "ABC (Pareto)", "EOQ"] },
        { t: "Returns", c: ["ROI", "ROE", "EBITDA"] }
      ]
    }
  },
  sections: [
    {
      id: "costs", title: "Costs and break-even", sub: "When does the business stop losing money?", icon: "⚖️", color: "#2F6BFF",
      quick: [
        "<b>Unit of sale</b>: what a customer buys at one time (one cup, one plate). <b>Unit price</b>: what the customer pays for it. <b>Unit cost</b>: total cost ÷ number of units (₹45,000 ÷ 1,500 cups = ₹30).",
        "<b>Start-up costs</b>: one-time costs before opening (equipment, licences, deposit). <b>Fixed costs</b>: do not change with output (rent, salaries). <b>Variable costs</b>: change with output (raw material, packaging).",
        "<b>Contribution</b> per unit = Selling price − Variable cost per unit.",
        "<b>BEP (units) = Fixed costs ÷ Contribution per unit</b>. Juice stall: FC ₹24,000, SP ₹50, VC ₹30 ⇒ 24,000 ÷ 20 = 1,200 cups.",
        "Units for a target profit = (Fixed costs + Target profit) ÷ Contribution. For ₹10,000 profit: 34,000 ÷ 20 = 1,700 cups.",
        "<b>Many products</b>: weighted average contribution = Σ (contribution × mix %). BEP = FC ÷ weighted contribution, then split by the mix."
      ],
      cards: [
        { t: "Worked: sales mix", tag: "numerical", b: "<p>Tea: SP ₹20, VC ₹12 (contribution ₹8), 75% of sales. Sandwich: SP ₹50, VC ₹30 (₹20), 25%. Weighted contribution = 6 + 5 = ₹11. FC ₹22,000 ⇒ BEP = <b>2,000 units</b>: 1,500 teas and 500 sandwiches. Check: 12,000 + 10,000 = 22,000 ✓.</p>" },
        { t: "BEP hook", tag: "hook", b: "<p><b>“Fixed ÷ (Price − Variable).”</b> No profit, no loss.</p>" }
      ],
      exam: ["Write the formula first, then substitute.", "Round up units when asked how many to sell."]
    },
    {
      id: "cash", title: "Cash flow and working capital", sub: "Profit on paper is not cash in hand", icon: "💵", color: "#12B5A6",
      quick: [
        "<b>Cash flow projection</b>: an estimate of cash coming in (sales, loans) and going out (rent, wages, stock) over a future period, month by month.",
        "<b>Closing cash = Opening cash + Inflows − Outflows</b>. ₹20,000 + ₹50,000 − ₹45,000 = ₹25,000.",
        "Importance: shows months of cash shortage early, helps plan big payments, and banks ask for it before lending.",
        "<b>Budgeting</b>: a plan of expected income and spending; compare actual with budget, control waste, and decide prices, stock and borrowing.",
        "<b>Gross working capital = Total current assets</b> (cash, debtors, stock, bills receivable).",
        "<b>Net working capital = Current assets − Current liabilities</b> (creditors, bills payable, outstanding expenses)."
      ],
      cards: [
        { t: "Worked: working capital", tag: "numerical", b: "<p>Cash ₹40,000, debtors ₹60,000, stock ₹80,000, bills receivable ₹20,000 ⇒ gross WC <b>₹2,00,000</b>. Creditors ₹70,000, bills payable ₹30,000, outstanding expenses ₹20,000 = ₹1,20,000 ⇒ net WC <b>₹80,000</b>.</p>" }
      ],
      exam: ["List current assets and liabilities separately.", "Show the subtraction for net WC."]
    },
    {
      id: "stock", title: "Inventory, ABC and EOQ", sub: "The right stock at the least cost", icon: "📦", color: "#FF8A1F",
      quick: [
        "<b>Inventory</b>: raw materials, work in progress and finished goods. <b>Inventory control</b>: right quantity at the right time at the least total cost.",
        "<b>Pareto's 80/20 principle</b>: a few items make up most of the value.",
        "<b>ABC analysis</b>: A items about 10–20% of items, 70–80% of value (tightest control); C items about 50–60% of items, 5–10% of value (simple control); B in between.",
        "<b>EOQ = √(2 × A × O ÷ C)</b>: A = annual demand, O = ordering cost per order, C = carrying cost per unit per year.",
        "A = 1,800, O = ₹50, C = ₹2 ⇒ EOQ = √90,000 = 300 units; orders a year = 1,800 ÷ 300 = 6.",
        "EOQ balances <b>ordering cost</b> (falls with bigger orders) and <b>carrying cost</b> (rises with bigger orders)."
      ],
      cards: [
        { t: "Worked: EOQ", tag: "numerical", b: "<p>A = 4,000 units, O = ₹100, C = ₹5: EOQ = √(2 × 4,000 × 100 ÷ 5) = √1,60,000 = <b>400 units</b>; 10 orders a year.</p>" },
        { t: "ABC hook", tag: "hook", b: "<p><b>“A = Always watch; C = Casual.”</b></p>" }
      ],
      exam: ["Write EOQ formula with each letter defined.", "Link ABC to Pareto's principle."]
    },
    {
      id: "returns", title: "ROI, ROE and EBITDA", sub: "Is the business paying off?", icon: "📊", color: "#7B4DFF",
      quick: [
        "<b>ROI = Net profit ÷ Total investment × 100</b>.",
        "<b>ROE = Net profit ÷ Owner's equity × 100</b>.",
        "Investment ₹8,00,000 (equity ₹5,00,000 + loan ₹3,00,000), net profit ₹1,20,000 ⇒ ROI 15%, ROE 24%.",
        "ROE is higher than ROI when part of the investment is borrowed (the owner earns on the loan too).",
        "<b>EBITDA</b> = Earnings Before Interest, Taxes, Depreciation and Amortisation = net profit + interest + tax + depreciation + amortisation.",
        "Net profit ₹1,20,000, interest ₹30,000, tax ₹40,000, depreciation ₹10,000 ⇒ EBITDA ₹2,00,000."
      ],
      cards: [
        { t: "Worked: compare two shops", tag: "numerical", b: "<p>Shop X: profit ₹90,000 on ₹6,00,000 ⇒ ROI 15%. Shop Y: profit ₹1,00,000 on ₹8,00,000 ⇒ ROI 12.5%. <b>X uses its money better</b>, though Y earns more in rupees.</p>" }
      ],
      exam: ["Show the formula and × 100.", "Say what the figure means for the entrepreneur."]
    }
  ],
  flashcards: [
    { k: "Definition", c: "unit", q: "Unit of sale?", a: "The amount a customer buys at one time." },
    { k: "Formula", c: "unit", q: "Unit cost?", a: "Total cost ÷ number of units." },
    { k: "Definition", c: "costs", q: "Fixed cost?", a: "A cost that does not change with output (rent, salaries)." },
    { k: "Definition", c: "costs", q: "Variable cost?", a: "A cost that changes with output (raw material, packaging)." },
    { k: "Definition", c: "costs", q: "Start-up cost?", a: "A one-time cost before the business opens." },
    { k: "Formula", c: "bep", q: "Contribution per unit?", a: "Selling price − variable cost per unit." },
    { k: "Formula", c: "bep", q: "BEP in units?", a: "Fixed costs ÷ contribution per unit." },
    { k: "Example", c: "bep", q: "FC ₹24,000, SP ₹50, VC ₹30: BEP?", a: "1,200 units." },
    { k: "Method", c: "mix", q: "BEP for many products?", a: "FC ÷ weighted average contribution, then split by mix." },
    { k: "Formula", c: "cash", q: "Closing cash?", a: "Opening + inflows − outflows." },
    { k: "Definition", c: "cash", q: "Cash flow projection?", a: "Estimate of future cash in and out, month by month." },
    { k: "Formula", c: "wc", q: "Gross working capital?", a: "Total current assets." },
    { k: "Formula", c: "wc", q: "Net working capital?", a: "Current assets − current liabilities." },
    { k: "Principle", c: "abc", q: "Pareto's principle?", a: "80/20: a few items make up most of the value." },
    { k: "Definition", c: "abc", q: "A items in ABC analysis?", a: "Few items (10–20%), most value (70–80%), tightest control." },
    { k: "Formula", c: "eoq", q: "EOQ?", a: "√(2AO ÷ C)." },
    { k: "Formula", c: "returns", q: "ROE?", a: "Net profit ÷ equity × 100." },
    { k: "Definition", c: "returns", q: "EBITDA?", a: "Earnings before interest, taxes, depreciation and amortisation." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Kavya's juice stall",
      text: "<p><b>Kavya</b> runs a juice stall near a bus stand. Rent and helper's wage come to ₹24,000 a month. Each cup sells for ₹50; fruit, sugar and cup cost ₹30.</p>",
      qs: [
        { q: "Classify her costs and find the contribution per cup.", m: 2, type: "Costs", c: "costs", hint: "Rent vs fruit.", points: [{ p: "Rent, wage: fixed; fruit, sugar, cup: variable", m: 1, k: ["fixed", "variable"] }, { p: "Contribution = 50 − 30 = ₹20", m: 1, k: ["₹20", "20"] }], structure: ["Classify, compute."], model: "<p>Rent and helper's wage are <b>fixed costs</b>; fruit, sugar and cups are <b>variable costs</b>. Contribution = ₹50 − ₹30 = <b>₹20</b> per cup.</p>" },
        { q: "How many cups must she sell each month to break even?", m: 1, type: "BEP", c: "bep", hint: "FC ÷ contribution.", points: [{ p: "24,000 ÷ 20 = 1,200 cups", m: 1, k: ["1,200", "1200"] }], structure: ["One line."], model: "<p>BEP = 24,000 ÷ 20 = <b>1,200 cups</b> a month.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "Will the cash last?",
      text: "<p><b>Imran</b>'s repair shop starts April with ₹20,000 cash. He expects ₹50,000 from customers and will pay ₹45,000 for parts, rent and wages.</p>",
      qs: [
        { q: "Find his closing cash for April.", m: 1, type: "Cash flow", c: "cash", hint: "Opening + in − out.", points: [{ p: "20,000 + 50,000 − 45,000 = ₹25,000", m: 1, k: ["25,000", "25000"] }], structure: ["One line."], model: "<p>Closing cash = ₹20,000 + ₹50,000 − ₹45,000 = <b>₹25,000</b>.</p>" },
        { q: "Give two reasons why he should prepare a cash flow projection.", m: 2, type: "Importance", c: "cash", hint: "Shortage, bank.", points: [{ p: "Spots months of cash shortage early so funds can be arranged", m: 1, k: ["shortage", "early"] }, { p: "Banks and investors ask for it; helps plan big payments", m: 1, k: ["bank", "plan"] }], structure: ["Two points."], model: "<p>(1) It shows <b>months when cash may run short</b>, so he can arrange a loan in time. (2) It helps <b>plan big payments</b> and banks ask for it before lending.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Tea and sandwiches",
      text: "<p>A college canteen sells tea (₹20, variable cost ₹12) and sandwiches (₹50, variable cost ₹30) in the ratio 3 : 1 by units. Monthly fixed costs are ₹22,000.</p>",
      qs: [
        { q: "Find the weighted average contribution.", m: 2, type: "Sales mix", c: "mix", hint: "75% and 25%.", points: [{ p: "Contributions ₹8 and ₹20; mix 75%, 25%", m: 1, k: ["8", "20", "75%"] }, { p: "8 × 0.75 + 20 × 0.25 = ₹11", m: 1, k: ["₹11", "11"] }], structure: ["Contributions, weight."], model: "<p>Tea: 20 − 12 = ₹8; sandwich: 50 − 30 = ₹20. Mix 3 : 1 = 75% : 25%. Weighted contribution = 8(0.75) + 20(0.25) = 6 + 5 = <b>₹11</b>.</p>" },
        { q: "Find the break-even units of each item.", m: 2, type: "BEP", c: "mix", hint: "22,000 ÷ 11.", points: [{ p: "Total BEP = 22,000 ÷ 11 = 2,000 units", m: 1, k: ["2,000", "2000"] }, { p: "Tea 1,500; sandwiches 500", m: 1, k: ["1,500", "500"] }], structure: ["Total, split."], model: "<p>Total BEP = 22,000 ÷ 11 = <b>2,000 units</b>: tea 75% = <b>1,500</b>, sandwiches 25% = <b>500</b>.</p><p>Check: 1,500 × 8 + 500 × 20 = 22,000 ✓.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "The bakery store room",
      text: "<p>A bakery uses 1,800 kg of flour a year. Each order costs ₹50 to place, and storing 1 kg for a year costs ₹2. Its store also holds a few costly items (saffron, vanilla) and many cheap items (paper cups, straws).</p>",
      qs: [
        { q: "Find the EOQ and the number of orders a year.", m: 2, type: "EOQ", c: "eoq", hint: "√(2AO/C).", points: [{ p: "EOQ = √(2 × 1,800 × 50 ÷ 2) = √90,000 = 300 kg", m: 1, k: ["300"] }, { p: "Orders = 1,800 ÷ 300 = 6", m: 1, k: ["6"] }], structure: ["EOQ, orders."], model: "<p>EOQ = √(2 × 1,800 × 50 ÷ 2) = √90,000 = <b>300 kg</b> per order. Orders a year = 1,800 ÷ 300 = <b>6</b>.</p>" },
        { q: "Using ABC analysis, how should the bakery control saffron and paper cups?", m: 2, type: "ABC", c: "abc", hint: "A and C items.", points: [{ p: "Saffron: A item (few, costly) – strict control, frequent checks", m: 1, k: ["a item", "strict"] }, { p: "Paper cups: C item (many, cheap) – simple control, bulk orders", m: 1, k: ["c item", "bulk", "simple"] }], structure: ["A, C."], model: "<p>Saffron and vanilla are <b>A items</b>: few but high value, so keep <b>strict control</b> and check often. Paper cups and straws are <b>C items</b>: many but low value, so use <b>simple control</b> and bulk orders.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Is the business paying off?",
      text: "<p><b>Rhea</b> invested ₹8,00,000 in her printing unit: ₹5,00,000 of her own money and a ₹3,00,000 loan. This year: net profit ₹1,20,000, interest ₹30,000, tax ₹40,000, depreciation ₹10,000.</p>",
      qs: [
        { q: "Calculate ROI and ROE, and explain why they differ.", m: 3, type: "Returns", c: "returns", hint: "Investment vs equity.", points: [{ p: "ROI = 1,20,000 ÷ 8,00,000 × 100 = 15%", m: 1, k: ["15%"] }, { p: "ROE = 1,20,000 ÷ 5,00,000 × 100 = 24%", m: 1, k: ["24%"] }, { p: "ROE is higher because part of the investment is borrowed", m: 1, k: ["borrowed", "loan"] }], structure: ["ROI, ROE, reason."], model: "<p>ROI = 1,20,000 ÷ 8,00,000 × 100 = <b>15%</b>. ROE = 1,20,000 ÷ 5,00,000 × 100 = <b>24%</b>.</p><p>ROE is higher because ₹3,00,000 of the investment is a <b>loan</b>: Rhea earns the profit on money she did not put in herself.</p>" },
        { q: "Find EBITDA.", m: 2, type: "EBITDA", c: "returns", hint: "Add back.", points: [{ p: "1,20,000 + 30,000 + 40,000 + 10,000", m: 1, k: ["add back", "1,20,000 + 30,000"] }, { p: "= ₹2,00,000", m: 1, k: ["2,00,000", "200000"] }], structure: ["Add back, total."], model: "<p>EBITDA = net profit + interest + tax + depreciation = 1,20,000 + 30,000 + 40,000 + 10,000 = <b>₹2,00,000</b>.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "costs", q: "Which of these is a fixed cost for a bakery?", o: ["Shop rent", "Flour", "Packaging", "Gas used per batch"], a: 0, hint: "Does not change with output.", why: "<b>Rent</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "bep", q: "Contribution per unit equals:", o: ["Selling price − variable cost", "Selling price − fixed cost", "Fixed cost ÷ units", "Total cost ÷ units"], a: 0, hint: "Per unit.", why: "<b>SP − VC</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "wc", q: "Net working capital is:", o: ["Current assets − current liabilities", "Total current assets", "Fixed assets − loans", "Cash + bank"], a: 0, hint: "Net.", why: "<b>CA − CL</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "bep", q: "FC ₹24,000, SP ₹50, VC ₹30. Units needed to earn a profit of ₹10,000:", o: ["1,700", "1,200", "500", "2,000"], a: 0, hint: "(FC + profit) ÷ contribution.", why: "34,000 ÷ 20 = <b>1,700</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "eoq", q: "A = 4,000 units, O = ₹100, C = ₹5. EOQ =", o: ["400", "200", "800", "160"], a: 0, hint: "√1,60,000.", why: "<b>400</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "abc", q: "In ABC analysis, A items are:", o: ["Few items with most of the value", "Many items with little value", "Items with no value", "Only raw materials"], a: 0, hint: "Pareto.", why: "<b>Few, high value</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "returns", q: "Net profit ₹90,000 on investment ₹6,00,000 gives ROI:", o: ["15%", "1.5%", "6.67%", "9%"], a: 0, hint: "× 100.", why: "<b>15%</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "mix", q: "Contributions ₹8 (75% of units) and ₹20 (25%). Weighted average contribution:", o: ["₹11", "₹14", "₹28", "₹8"], a: 0, hint: "6 + 5.", why: "<b>₹11</b>." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "cash", q: "A profitable business can still run out of cash.", r: "Profit includes credit sales whose cash may come later.", a: 0, hint: "Timing.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "eoq", q: "EOQ balances ordering cost and carrying cost.", r: "Larger orders reduce ordering cost but increase carrying cost.", a: 0, hint: "Trade-off.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "returns", q: "ROE is always lower than ROI.", r: "Equity is part of total investment.", a: 3, hint: "Smaller denominator.", why: "A is false (ROE is higher when there is a loan); R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "costs", q: "Variable costs change with the level of output.", a: true, hint: "Definition.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "bep", q: "At the break-even point the business makes a small profit.", a: false, hint: "No profit, no loss.", why: "False." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "abc", q: "C items need the strictest inventory control.", a: false, hint: "A items do.", why: "False." },
    { id: "q15", t: "match", d: "E", m: 4, c: "costs", q: "Match the cost with its type.", pairs: [["Shop rent", "Fixed cost"], ["Raw material per unit", "Variable cost"], ["Licence fee before opening", "Start-up cost"], ["Total cost ÷ units", "Unit cost"]], hint: "Behaviour of cost.", why: "Each by definition." },
    { id: "q16", t: "match", d: "M", m: 4, c: "returns", q: "Match the measure with its formula.", pairs: [["ROI", "Net profit ÷ investment × 100"], ["ROE", "Net profit ÷ equity × 100"], ["EOQ", "√(2AO ÷ C)"], ["BEP (units)", "Fixed cost ÷ contribution"]], hint: "Standard.", why: "Standard formulas." },
    { id: "q17", t: "match", d: "M", m: 4, c: "wc", q: "Match the item with its group.", pairs: [["Debtors", "Current asset"], ["Creditors", "Current liability"], ["Bills payable", "Current liability (short-term bill)"], ["Stock", "Current asset (inventory)"]], hint: "Short-term.", why: "Assets vs liabilities." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "cash", q: "Closing cash = Opening cash + Inflows − ______.", acc: ["outflows", "outflow"], hint: "Cash out.", why: "<b>Outflows</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "unit", q: "Total cost ₹45,000 for 1,500 units gives a unit cost of ₹______.", acc: ["30"], hint: "Divide.", why: "<b>30</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "eoq", q: "A = 1,800, O = ₹50, C = ₹2 gives EOQ = ______ units.", acc: ["300"], hint: "√90,000.", why: "<b>300</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "returns", q: "Net profit ₹1,20,000 and equity ₹5,00,000 give ROE = ______%.", acc: ["24"], hint: "× 100.", why: "<b>24</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "abc", q: "Name the 80/20 principle on which ABC analysis is based.", acc: ["pareto", "pareto's principle", "pareto principle"], hint: "Italian economist.", why: "<b>Pareto's principle</b>." },
    { id: "q23", t: "short", d: "M", m: 1, c: "returns", q: "Expand EBITDA.", acc: ["earnings before interest, taxes, depreciation and amortisation", "earnings before interest taxes depreciation and amortization", "earnings before interest, tax, depreciation and amortisation", "earnings before interest taxes depreciation amortisation"], hint: "Four add-backs.", why: "<b>Earnings Before Interest, Taxes, Depreciation and Amortisation</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "wc", q: "From the following, find gross and net working capital: cash ₹40,000, debtors ₹60,000, stock ₹80,000, bills receivable ₹20,000, creditors ₹70,000, bills payable ₹30,000, outstanding expenses ₹20,000.", hint: "CA, CL.", why: "", points: [{ p: "Current assets = 40,000 + 60,000 + 80,000 + 20,000 = ₹2,00,000 = gross WC", m: 1, k: ["2,00,000", "200000"] }, { p: "Current liabilities = 70,000 + 30,000 + 20,000 = ₹1,20,000", m: 1, k: ["1,20,000", "120000"] }, { p: "Net WC = ₹80,000", m: 1, k: ["80,000", "80000"] }], model: "<p>Current assets = 40,000 + 60,000 + 80,000 + 20,000 = ₹2,00,000 ⇒ <b>gross WC = ₹2,00,000</b>.</p><p>Current liabilities = 70,000 + 30,000 + 20,000 = ₹1,20,000.</p><p><b>Net WC = 2,00,000 − 1,20,000 = ₹80,000</b>.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "abc", q: "Explain ABC analysis of inventory.", hint: "Pareto; A, B, C.", why: "", points: [{ p: "Based on Pareto's 80/20 principle: few items, most value", m: 1, k: ["pareto", "80/20"] }, { p: "A: 10–20% items, 70–80% value, strict control; C: 50–60% items, 5–10% value, simple control; B in between", m: 1, k: ["a items", "c items", "strict"] }, { p: "Saves time and money by focusing control where value is", m: 1, k: ["focus", "saves"] }], model: "<p>ABC analysis applies <b>Pareto's 80/20 principle</b> to stock.</p><p><b>A items</b> (about 10–20% of items, 70–80% of value) get strict control and frequent checks; <b>C items</b> (about 50–60% of items, 5–10% of value) get simple control and bulk orders; <b>B items</b> get moderate control.</p><p>It <b>saves time and money</b> by focusing effort where the value is.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "bep", q: "Kavya's juice stall has fixed costs of ₹24,000 a month, sells a cup for ₹50 and spends ₹30 on each cup. Find (a) contribution, (b) BEP in units and in rupees, (c) cups needed for a profit of ₹10,000.", hint: "Contribution ₹20.", why: "", points: [{ p: "(a) 50 − 30 = ₹20", m: 1, k: ["₹20", "20"] }, { p: "(b) 24,000 ÷ 20 = 1,200 cups", m: 1, k: ["1,200", "1200"] }, { p: "(b) 1,200 × 50 = ₹60,000", m: 1, k: ["60,000", "60000"] }, { p: "(c) 34,000 ÷ 20 = 1,700 cups", m: 1, k: ["1,700", "1700"] }], model: "<p>(a) Contribution = 50 − 30 = <b>₹20</b>.</p><p>(b) BEP = 24,000 ÷ 20 = <b>1,200 cups</b>; in rupees 1,200 × 50 = <b>₹60,000</b>.</p><p>(c) (24,000 + 10,000) ÷ 20 = <b>1,700 cups</b>.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "eoq", q: "A store needs 4,000 units a year. Ordering cost is ₹100 per order and carrying cost ₹5 per unit per year. Find the EOQ, the number of orders and explain the idea of EOQ.", hint: "√(2AO/C).", why: "", points: [{ p: "EOQ = √(2 × 4,000 × 100 ÷ 5)", m: 1, k: ["2 × 4,000 × 100", "√"] }, { p: "= √1,60,000 = 400 units", m: 1, k: ["400"] }, { p: "Orders = 4,000 ÷ 400 = 10", m: 1, k: ["10"] }, { p: "EOQ is the order size that minimises total ordering + carrying cost", m: 1, k: ["minimise", "total cost", "balances"] }], model: "<p>EOQ = √(2 × 4,000 × 100 ÷ 5) = √1,60,000 = <b>400 units</b>; orders a year = 4,000 ÷ 400 = <b>10</b>.</p><p>EOQ is the order size at which the <b>total of ordering and carrying costs is lowest</b>: bigger orders cut ordering cost but raise carrying cost.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "mix", q: "A canteen sells tea (SP ₹20, VC ₹12) and sandwiches (SP ₹50, VC ₹30) in the unit ratio 3 : 1. Fixed costs are ₹22,000 a month. (a) Find each contribution. (b) Find the weighted average contribution. (c) Find the total BEP and the BEP of each item. (d) Verify your answer. (e) State two uses of break-even analysis.", hint: "Mix 75% : 25%.", why: "", points: [{ p: "(a) Tea ₹8, sandwich ₹20", m: 1, k: ["8", "20"] }, { p: "(b) 8 × 0.75 + 20 × 0.25 = ₹11", m: 1, k: ["11"] }, { p: "(c) 22,000 ÷ 11 = 2,000 units", m: 1, k: ["2,000", "2000"] }, { p: "(c) Tea 1,500, sandwiches 500", m: 1, k: ["1,500", "500"] }, { p: "(d) 1,500 × 8 + 500 × 20 = 22,000 = FC ✓", m: 1, k: ["22,000", "22000"] }, { p: "(e) Sets minimum sales target; helps fix prices / spot products that don't cover costs", m: 1, k: ["target", "price"] }], model: "<p>(a) Tea: 20 − 12 = <b>₹8</b>; sandwich: 50 − 30 = <b>₹20</b>.</p><p>(b) Mix 3 : 1 = 75% : 25%. Weighted contribution = 8(0.75) + 20(0.25) = <b>₹11</b>.</p><p>(c) BEP = 22,000 ÷ 11 = <b>2,000 units</b>: <b>1,500 teas</b> and <b>500 sandwiches</b>.</p><p>(d) Contribution earned = 1,500 × 8 + 500 × 20 = 12,000 + 10,000 = 22,000 = fixed costs ✓.</p><p>(e) It sets the <b>minimum sales target</b>, and helps <b>decide prices</b> and spot items that do not cover their share of fixed costs.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "cash", q: "A shop's cash flow projection shows a negative closing balance in July. The best action is to:", o: ["Arrange short-term finance before July", "Ignore it because the year is profitable", "Close the shop", "Stop all sales"], a: 0, hint: "Purpose of projection.", why: "<b>Arrange funds early</b>." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "bep", q: "If variable cost per unit rises while price and fixed costs stay the same, the BEP:", o: ["Rises", "Falls", "Stays the same", "Becomes zero"], a: 0, hint: "Smaller contribution.", why: "Contribution falls, so BEP <b>rises</b>." },
    { id: "q31", t: "case", d: "E", m: 1, c: "unit", passage: "A stationery shop sells pens in packets of 10 for ₹100.", q: "The unit of sale is:", o: ["One packet of 10 pens", "One pen", "₹100", "The shop"], a: 0, hint: "What a customer buys at once.", why: "<b>One packet</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "bep", passage: "The shop's fixed costs are ₹6,000 a month and each packet costs it ₹70.", q: "Break-even packets per month:", o: ["200", "60", "86", "600"], a: 0, hint: "6,000 ÷ 30.", why: "<b>200</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "returns", passage: "The shop's owner invested ₹2,00,000 of her own money and earned ₹50,000 net profit.", q: "Her ROE is:", o: ["25%", "4%", "40%", "2.5%"], a: 0, hint: "× 100.", why: "<b>25%</b>." }
  ],
  find: {
    mcq: [
      { s: "One plate of momos is what a customer buys at a time.", o: ["Unit of sale", "Unit cost", "Fixed cost", "EOQ"], a: 0, c: "unit", d: "E", why: "<b>Unit of sale</b>." },
      { s: "Total cost ₹45,000 ÷ 1,500 units.", o: ["Unit cost", "Contribution", "BEP", "ROI"], a: 0, c: "unit", d: "M", why: "<b>Unit cost</b>." },
      { s: "Rent stays the same whether 100 or 1,000 cups are sold.", o: ["Fixed cost", "Variable cost", "Start-up cost", "Contribution"], a: 0, c: "costs", d: "E", why: "<b>Fixed cost</b>." },
      { s: "Buying the juicer and paying the licence fee before opening.", o: ["Start-up costs", "Variable costs", "Working capital", "EBITDA"], a: 0, c: "costs", d: "M", why: "<b>Start-up costs</b>." },
      { s: "Fixed cost ÷ (SP − VC).", o: ["Break-even point", "EOQ", "ROE", "Net working capital"], a: 0, c: "bep", d: "E", why: "<b>BEP</b>." },
      { s: "No profit, no loss.", o: ["Break-even point", "Cash flow", "ABC analysis", "ROI"], a: 0, c: "bep", d: "M", why: "<b>BEP</b>." },
      { s: "Contribution of each item × its share, added up.", o: ["Weighted average contribution (sales mix)", "EOQ", "ROE", "Gross WC"], a: 0, c: "mix", d: "M", why: "<b>Sales mix</b>." },
      { s: "Total BEP split 75% : 25% between two products.", o: ["Sales mix break-even", "ABC analysis", "Budgeting", "EBITDA"], a: 0, c: "mix", d: "C", why: "<b>Sales mix</b>." },
      { s: "Opening + inflows − outflows, month by month.", o: ["Cash flow projection", "Working capital", "ROI", "EOQ"], a: 0, c: "cash", d: "E", why: "<b>Cash flow</b>." },
      { s: "Comparing actual spending with the plan each month.", o: ["Budgeting", "ABC analysis", "BEP", "EBITDA"], a: 0, c: "cash", d: "M", why: "<b>Budgeting</b>." },
      { s: "Current assets − current liabilities.", o: ["Net working capital", "Gross working capital", "ROE", "Contribution"], a: 0, c: "wc", d: "E", why: "<b>Net WC</b>." },
      { s: "Total of cash, debtors, stock and bills receivable.", o: ["Gross working capital", "Net working capital", "EBITDA", "Unit cost"], a: 0, c: "wc", d: "M", why: "<b>Gross WC</b>." },
      { s: "A few costly items get the closest watch.", o: ["ABC analysis", "EOQ", "BEP", "Cash flow"], a: 0, c: "abc", d: "E", why: "<b>ABC</b>." },
      { s: "√(2AO ÷ C).", o: ["Economic order quantity", "ROE", "BEP", "Net WC"], a: 0, c: "eoq", d: "E", why: "<b>EOQ</b>." },
      { s: "Order size where ordering and carrying costs balance.", o: ["Economic order quantity", "ABC analysis", "Break-even", "ROI"], a: 0, c: "eoq", d: "C", why: "<b>EOQ</b>." },
      { s: "Net profit ÷ owner's equity × 100.", o: ["ROE", "ROI", "EBITDA", "EOQ"], a: 0, c: "returns", d: "C", why: "<b>ROE</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Rent, salaries.", "Start-up, fixed and variable costs", "costs"], ["Fixed cost ÷ contribution.", "Break-even point (one product)", "bep"], ["Weighted contribution.", "Break-even for many products (sales mix)", "mix"], ["CA − CL.", "Gross and net working capital", "wc"], ["Pareto 80/20.", "Inventory control and ABC analysis", "abc"], ["√(2AO ÷ C).", "Economic order quantity (EOQ)", "eoq"]] }
    ],
    wrong: [
      { stmts: ["Contribution = SP − VC.", "BEP = Fixed cost ÷ contribution.", "Rent is a variable cost.", "At BEP there is no profit or loss."], a: 2, c: "costs", why: "Rent is a <b>fixed</b> cost." },
      { stmts: ["Gross WC = current assets.", "Net WC = CA − CL.", "Creditors are a current asset.", "Closing cash = opening + in − out."], a: 2, c: "wc", why: "Creditors are a <b>current liability</b>." },
      { stmts: ["EOQ = √(2AO ÷ C).", "A items need the strictest control.", "ROE = net profit ÷ total investment × 100.", "EBITDA adds back interest, tax, depreciation and amortisation."], a: 2, c: "returns", why: "That is <b>ROI</b>; ROE divides by equity." }
    ],
    para: [
      { target: "Break-even point (one product)", c: "bep", sents: ["Kavya wanted to know when her stall would stop losing money.", "She divided her monthly fixed costs by what each cup added after its own costs.", "Her stall had a striped umbrella.", "Buses came every ten minutes."], a: 1, why: "<b>BEP</b>." },
      { target: "Cash flow projection and budgeting", c: "cash", sents: ["Imran's shop was profitable but often short of money.", "He listed expected cash in and cash out for each coming month to spot the gaps.", "His shop fixed bicycles.", "It was near a park."], a: 1, why: "<b>Cash flow projection</b>." },
      { target: "Inventory control and ABC analysis", c: "abc", sents: ["The bakery's store room held hundreds of items.", "The owner checked saffron daily but ordered paper cups only in bulk once a quarter.", "The bakery smelled of bread.", "It opened at seven."], a: 1, why: "<b>ABC analysis</b>." }
    ],
    explain: [
      { s: "Rhea's ROE (24%) is higher than her ROI (15%).", o: ["Part of the investment is borrowed", "Her profit is higher for ROE", "ROE ignores profit", "ROI includes tax"], a: 0, c: "returns", why: "<b>Loan</b>: equity is smaller than total investment." },
      { s: "A profitable shop may still need a loan in July.", o: ["Cash flow can be negative even when profit is positive", "Profit is always cash", "Working capital is zero", "BEP is high"], a: 0, c: "cash", why: "<b>Cash timing</b>." },
      { s: "BEP rises when variable cost per unit rises.", o: ["Contribution per unit falls", "Fixed cost falls", "Price rises", "EOQ rises"], a: 0, c: "bep", why: "<b>Smaller contribution</b>." },
      { s: "Ordering 300 kg at a time costs less in total than ordering 1,800 kg once.", o: ["EOQ balances ordering and carrying costs", "Bigger orders are always cheaper", "Flour is an A item", "ROI is higher"], a: 0, c: "eoq", why: "<b>EOQ trade-off</b>." }
    ]
  }
});
