/* Printable packs · Class XII Entrepreneurship · Unit 5 Business Arithmetic. Original questions; every figure checked. */
module.exports = ({ T, PR }) => ({
num: "5", unit: "Unit", subject: "Entrepreneurship", title: "Business Arithmetic",
...PR.num,
passMeta: "Free printable CBSE Class XII Entrepreneurship Unit 5 Business Arithmetic pack for weak students: unit cost, break-even, working capital, EOQ, inventory turnover, ROI, ROE and EBITDA formulas, with solved and practice questions.",
topMeta: "Free printable CBSE Class XII Entrepreneurship Business Arithmetic pack for full marks: break-even for a sales mix, margin of safety, cash flow, EOQ, ROI, ROE and EBITDA, traps and HOTS questions with answer key.",
passCard: "For students who find Entrepreneurship hard: about 4 pages. Every Business Arithmetic formula in tables, solved questions (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: sales-mix break-even, margin of safety, cash flow, EOQ, ROI, ROE and EBITDA, a trap sheet, HOTS questions and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.numPass,
  pages: 4,
  lead: "Every question here uses a <b>formula</b>. Learn the <b>formula tables</b>, write the formula first, then substitute and give the unit.",
  topics: [
    { h: "Costs and break-even", html: T(["Item", "Formula"], [
        ["Unit cost", "Total cost ÷ units produced"],
        ["Contribution per unit", "Selling price − variable cost per unit"],
        ["Break-even point (units)", "Fixed cost ÷ contribution per unit"],
        ["Units for target profit", "(Fixed cost + target profit) ÷ contribution"],
        ["Margin of safety", "Actual sales − break-even sales"]
      ]) },
    { h: "Working capital and cash", html: T(["Item", "Formula"], [
        ["Gross working capital", "Total current assets"],
        ["Net working capital", "Current assets − current liabilities"],
        ["Closing cash", "Opening cash + cash inflows − cash outflows"]
      ]) },
    { h: "Inventory", html: T(["Item", "Formula"], [
        ["EOQ", "√(2 × A × O ÷ C)  A = annual demand, O = cost per order, C = carrying cost per unit per year"],
        ["Number of orders", "Annual demand ÷ EOQ"],
        ["Inventory turnover ratio", "Cost of goods sold ÷ average inventory"],
        ["Average inventory", "(Opening + closing stock) ÷ 2"]
      ]) },
    { h: "Returns", html: T(["Item", "Formula"], [
        ["ROI", "Net profit ÷ investment × 100"],
        ["ROE", "Net profit (after tax) ÷ shareholders' equity × 100"],
        ["EBITDA", "Net profit + interest + tax + depreciation + amortisation"]
      ]) }
  ],
  facts: [
    "<b>Fixed costs</b> (rent, salaries) don't change with output; <b>variable costs</b> (materials) do.",
    "At <b>BEP</b>, total revenue = total cost: no profit, no loss.",
    "<b>ABC analysis</b>: A items = few in number, high value (tight control); C items = many, low value.",
    "A higher <b>inventory turnover</b> means stock sells faster.",
    "<b>EBITDA</b> shows operating profit before financing and accounting charges."
  ],
  solved: [
    { t: "Solved 1 · Break-even", m: 3, c: "A bag maker has fixed costs of ₹1,20,000. Each bag sells at ₹500; variable cost is ₹300.",
      q: "Find the BEP in units and sales.",
      a: ["Contribution = 500 − 300 = ₹200. <span class=\"mk\">(1)</span>", "BEP = 1,20,000 ÷ 200 = <b>600 bags</b>; sales = 600 × 500 = <b>₹3,00,000</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · EOQ", m: 3, c: "Annual demand 3,600 units; ordering cost ₹50 per order; carrying cost ₹4 per unit per year.",
      q: "Find the EOQ and the number of orders a year.",
      a: ["EOQ = √(2 × 3,600 × 50 ÷ 4) = √90,000 = <b>300 units</b>. <span class=\"mk\">(2)</span>", "Orders = 3,600 ÷ 300 = <b>12</b>. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · ROI and ROE", m: 3, c: "A firm invested ₹20,00,000 (equity ₹12,00,000, loan ₹8,00,000) and earned a net profit after tax of ₹3,00,000.",
      q: "Calculate ROI and ROE.",
      a: ["ROI = 3,00,000 ÷ 20,00,000 × 100 = <b>15%</b>. <span class=\"mk\">(1½)</span>", "ROE = 3,00,000 ÷ 12,00,000 × 100 = <b>25%</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Break-even and target (6 marks)", m: 6, c: "A juice unit: fixed cost ₹2,40,000; price ₹60 a bottle; variable cost ₹36. Actual sales are 15,000 bottles.",
      q: "Find (i) BEP in units and ₹ (ii) margin of safety in units and ₹ (iii) units needed for a profit of ₹1,20,000.",
      a: ["Contribution = ₹24. (i) BEP = 2,40,000 ÷ 24 = <b>10,000 bottles</b> = <b>₹6,00,000</b>. <span class=\"mk\">(2)</span>",
        "(ii) MoS = 15,000 − 10,000 = <b>5,000 bottles</b> = <b>₹3,00,000</b>. <span class=\"mk\">(2)</span>",
        "(iii) (2,40,000 + 1,20,000) ÷ 24 = <b>15,000 bottles</b>. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "Net working capital = (a) CA + CL (b) CA − CL (c) CA ÷ CL (d) CL − CA",
    "Fixed cost ₹50,000; price ₹30; variable cost ₹20. BEP = (a) 2,500 (b) 1,667 (c) 5,000 (d) 10,000 units",
    "Profit ₹80,000 on investment ₹4,00,000. ROI = (a) 10% (b) 20% (c) 25% (d) 5%",
    "A items in ABC analysis are: (a) many, low value (b) few, high value (c) many, high value (d) few, low value"
  ],
  practice: [
    { t: "P1 · Unit cost", m: 3, c: "Total cost of making 2,500 mugs is ₹1,75,000. Find the unit cost. If sold at ₹95, find profit per mug.", n: 3 },
    { t: "P2 · Working capital", m: 3, c: "Current assets ₹6,50,000; current liabilities ₹4,00,000. Find gross and net working capital.", n: 3 },
    { t: "P3 · EBITDA", m: 3, c: "Net profit ₹2,50,000; interest ₹40,000; tax ₹60,000; depreciation ₹30,000; amortisation ₹20,000. Find EBITDA.", n: 3 },
    { t: "P4 · Inventory turnover", m: 3, c: "COGS ₹9,00,000; opening stock ₹1,40,000; closing stock ₹1,60,000. Find inventory turnover.", n: 3 },
    { t: "P5 · BEP (6 marks)", m: 6, c: "Fixed cost ₹3,00,000; price ₹150; variable cost ₹90; actual sales 8,000 units. Find BEP (units, ₹), margin of safety (units, ₹) and units for ₹1,80,000 profit.", n: 8 }
  ],
  key: [
    "<b>P1</b> Unit cost = 1,75,000 ÷ 2,500 = <b>₹70</b>; profit per mug = <b>₹25</b>.",
    "<b>P2</b> Gross WC = <b>₹6,50,000</b>; net WC = <b>₹2,50,000</b>.",
    "<b>P3</b> EBITDA = 2,50,000 + 40,000 + 60,000 + 30,000 + 20,000 = <b>₹4,00,000</b>.",
    "<b>P4</b> Average inventory = ₹1,50,000; turnover = 9,00,000 ÷ 1,50,000 = <b>6 times</b>.",
    "<b>P5</b> Contribution ₹60. BEP = <b>5,000 units</b> = ₹7,50,000. MoS = <b>3,000 units</b> = ₹4,50,000. Target = 4,80,000 ÷ 60 = <b>8,000 units</b>.",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.numTop,
  weightNote: "Based on the CBSE Entrepreneurship sample papers (2023-24 to 2026-27), recent board papers and the current syllabus. Stars show how often an area is asked.",
  weights: [
    ["Break-even, margin of safety, target profit", "★★★", "Dividing by price instead of contribution"],
    ["EOQ and inventory turnover", "★★★", "Forgetting the square root or the 2"],
    ["ROI, ROE, EBITDA", "★★★", "Using total investment for ROE"],
    ["Working capital and cash flow", "★★", "Gross vs net working capital"],
    ["Sales-mix break-even", "★★", "Not weighting contribution by the mix"]
  ],
  defs: [
    "<b>Break-even point:</b> the sales level at which total revenue equals total cost.",
    "<b>Margin of safety:</b> the amount by which actual sales exceed break-even sales.",
    "<b>Economic order quantity:</b> the order size that minimises total ordering and carrying costs.",
    "<b>Return on equity:</b> net profit after tax as a percentage of shareholders' equity.",
    "<b>EBITDA:</b> earnings before interest, taxes, depreciation and amortisation."
  ],
  traps: [
    ["BEP = fixed cost ÷ selling price.", "<b>False.</b> Fixed cost ÷ contribution."],
    ["Gross working capital = CA − CL.", "<b>False.</b> That is net; gross = total CA."],
    ["ROE uses shareholders' equity, not total investment.", "<b>True.</b>"],
    ["In EOQ, C is the carrying cost per unit per year.", "<b>True.</b>"],
    ["EBITDA subtracts depreciation from net profit.", "<b>False.</b> It adds it back."],
    ["A high inventory turnover means stock is slow-moving.", "<b>False.</b> It moves fast."],
    ["C items in ABC need the tightest control.", "<b>False.</b> A items do."],
    ["Margin of safety can be in units or ₹.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Break-even for a sales mix", html: '<p>Products A and B sell in the ratio <b>3 : 2</b>. A: price ₹20, variable cost ₹12 (contribution ₹8). B: price ₹30, variable cost ₹20 (contribution ₹10). Fixed cost ₹88,000.</p><p>Contribution per mix (3A + 2B) = 3 × 8 + 2 × 10 = <b>₹44</b>. Mixes to break even = 88,000 ÷ 44 = <b>2,000</b>. So A = <b>6,000 units</b>, B = <b>4,000 units</b>.</p>' }
  ],
  bad: "BEP = 2,40,000 ÷ 60 = 4,000 bottles.",
  good: "Contribution = 60 − 36 = ₹24. <b>BEP = Fixed cost ÷ Contribution = 2,40,000 ÷ 24 = 10,000 bottles</b>. Write the formula, substitute, and give the unit.",
  keywords: "unit cost · fixed cost · variable cost · contribution · break-even point · margin of safety · target profit · sales mix · working capital · gross · net · cash flow · EOQ · ordering cost · carrying cost · ABC analysis · inventory turnover · ROI · ROE · EBITDA.",
  hots: [
    { t: "H1 · Sales mix", m: 4, c: "X and Y sell in the ratio 2 : 1. X: price ₹50, VC ₹30. Y: price ₹80, VC ₹50. Fixed cost ₹1,40,000.",
      q: "Find the break-even units of X and Y.",
      a: ["Contribution: X ₹20, Y ₹30. Per mix (2X + Y) = 40 + 30 = <b>₹70</b>. <span class=\"mk\">(2)</span>", "Mixes = 1,40,000 ÷ 70 = 2,000 → X = <b>4,000</b>, Y = <b>2,000</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · EOQ change", m: 4, c: "Annual demand 4,000 units; ordering cost ₹100; carrying cost ₹5 per unit per year.",
      q: "Find EOQ and orders a year. What happens to EOQ if carrying cost rises?",
      a: ["EOQ = √(2 × 4,000 × 100 ÷ 5) = √1,60,000 = <b>400 units</b>; <b>10 orders</b>. <span class=\"mk\">(3)</span>", "If carrying cost rises, EOQ <b>falls</b> (order smaller lots more often). <span class=\"mk\">(1)</span>"] },
    { t: "H3 · Cash flow", m: 3, c: "Opening cash ₹50,000. In March: cash sales ₹1,20,000, collections ₹30,000; wages ₹70,000, rent ₹20,000, purchases ₹90,000.",
      q: "Find closing cash. What should the owner do?",
      a: ["Closing cash = 50,000 + 1,50,000 − 1,80,000 = <b>₹20,000</b>. <span class=\"mk\">(2)</span>", "Cash fell sharply: speed up collections / arrange short-term credit. <span class=\"mk\">(1)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Fixed cost ₹4,50,000; price ₹250; VC ₹160; actual sales 7,000 units. Find BEP (units, ₹), MoS (units, ₹), and units for a ₹1,80,000 profit.", n: 8 },
    { t: "T2 · ROI vs ROE", m: 4, c: "Capital ₹50,00,000 (equity ₹30,00,000, loan ₹20,00,000); net profit after tax ₹6,00,000. Find ROI and ROE and explain why they differ.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "EOQ when A = 2,000, O = ₹40, C = ₹1: (a) 200 (b) 400 (c) 800 (d) 1,600" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Margin of safety shows how far sales can fall before a loss. R: It is the excess of actual sales over break-even sales. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · EBITDA", m: 3, c: "Net profit ₹5,00,000; interest ₹80,000; tax ₹1,20,000; depreciation ₹60,000; amortisation ₹40,000. Find EBITDA.", n: 3 }
  ],
  key: [
    "<b>T1</b> Contribution ₹90. BEP = <b>5,000 units</b> = ₹12,50,000. MoS = <b>2,000 units</b> = ₹5,00,000. Target = 6,30,000 ÷ 90 = <b>7,000 units</b>.",
    "<b>T2</b> ROI = <b>12%</b>; ROE = <b>20%</b>. ROE is higher because the loan finances part of the assets (leverage).",
    "<b>T3</b> √(2 × 2,000 × 40 ÷ 1) = √1,60,000 = 400 → (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> <b>₹8,00,000</b>."
  ]
}
});
