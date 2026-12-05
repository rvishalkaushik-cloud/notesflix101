/* Printable packs · Class XII Entrepreneurship · Unit 2 Enterprise Planning. Original cases; figures checked. */
module.exports = ({ T }) => ({
num: "2", unit: "Unit", subject: "Entrepreneurship", title: "Enterprise Planning",
passMeta: "Free printable CBSE Class XII Entrepreneurship Unit 2 Enterprise Planning pack for weak students: forms of business, the business plan and its parts, break-even, formalities of starting up, with solved and practice cases.",
topMeta: "Free printable CBSE Class XII Entrepreneurship Enterprise Planning pack for full marks: choosing a form of business, organisational, operational, financial, marketing and HR plans, break-even, traps and HOTS cases with answer key.",
passCard: "For students who find Entrepreneurship hard: about 4 pages. Forms of business, the parts of a business plan, break-even and start-up formalities as clue tables, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: choosing a form of business, every part of the business plan, break-even, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 4,
  lead: "Cases here ask you to <b>identify the part of the business plan</b>, <b>choose a form of business</b>, or work out a simple <b>break-even</b>. Learn the clue tables.",
  topics: [
    { h: "Parts of a business plan", html: T(["If the case says…", "Plan"], [
        ["\"who reports to whom; roles of partners\"", "Organisational plan"],
        ["\"machines, layout, raw material, production process\"", "Operational / production plan"],
        ["\"funds needed, projected profit, break-even\"", "Financial plan"],
        ["\"target customers, price, promotion, channel\"", "Marketing plan"],
        ["\"how many staff, hiring, training, pay\"", "Human resource plan"]
      ]) },
    { h: "Forms of business", html: T(["Form", "Best when"], [
        ["Sole proprietorship", "Small, quick start, owner wants full control"],
        ["Partnership", "Need more capital and skills, shared risk"],
        ["LLP", "Partners want limited liability with flexibility"],
        ["One Person Company", "One owner wants limited liability"],
        ["Private / public company", "Large capital, growth, separate legal entity"],
        ["Cooperative society", "Members want mutual help, service motive"]
      ]) },
    { h: "Break-even point", html: T(["Item", "Formula"], [
        ["Contribution per unit", "Selling price − variable cost"],
        ["Break-even (units)", "Fixed cost ÷ contribution per unit"],
        ["Break-even (₹ sales)", "BEP units × selling price"]
      ]) + '\n  <p style="font-size:13px">Example: fixed cost ₹60,000; price ₹50; variable cost ₹30. Contribution ₹20. BEP = 60,000 ÷ 20 = <b>3,000 units</b> = ₹1,50,000 sales.</p>' },
    { h: "Formalities for starting up", html: T(["Step", "Example"], [
        ["Choose a name and form", "Check name availability"],
        ["Registration", "Udyam registration (MSME); company with ROC"],
        ["Tax registration", "PAN, GST"],
        ["Licences", "Shop and establishment, FSSAI (food), trade licence"],
        ["Bank account", "Current account in business name"]
      ]) }
  ],
  facts: [
    "A <b>business plan</b> is a written document describing all relevant external and internal elements of starting a venture.",
    "It helps <b>raise funds</b>, sets goals, and guides decisions.",
    "<b>Fixed costs</b> stay the same with output (rent); <b>variable costs</b> change with output (raw material).",
    "Above the <b>break-even point</b> the firm makes a profit; below it, a loss.",
    "Choice of form depends on capital, liability, control, continuity and legal formalities."
  ],
  solved: [
    { t: "Solved 1 · Part of plan", m: 3, c: "Neha's plan says she will sell organic jams to young urban families at ₹180 a jar through online stores and Instagram ads.",
      q: "Identify the part of the business plan and two elements in it.",
      a: ["<b>Marketing plan</b>. <span class=\"mk\">(1)</span>", "Target market (urban families), price (₹180), place (online stores), promotion (Instagram). Any two. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Break-even", m: 3, c: "A candle unit has fixed costs of ₹90,000. Each candle sells for ₹40 and costs ₹25 in materials and labour.",
      q: "Find the break-even point in units and in sales.",
      a: ["Contribution = 40 − 25 = ₹15. <span class=\"mk\">(1)</span>", "BEP = 90,000 ÷ 15 = <b>6,000 candles</b>; sales = 6,000 × 40 = <b>₹2,40,000</b>. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · Form", m: 3, c: "Two friends with different skills want to start a design studio, share profits, but avoid personal liability for the firm's debts.",
      q: "Suggest a form and give two reasons.",
      a: ["<b>Limited Liability Partnership (LLP)</b>. <span class=\"mk\">(1)</span>", "Liability is limited to agreed contribution; partners keep flexibility of a partnership; separate legal entity. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Business plan (6 marks)", m: 6, c: "Raghav's plan for a bakery lists: a manager and 6 bakers (i); two ovens and a daily process from dough to packing (ii); ₹8 lakh needed, with a loan of ₹5 lakh (iii).",
      q: "Identify the plans in (i), (ii), (iii) and give one more element of each.",
      a: ["(i) <b>Organisational / HR plan</b>: also roles, hiring and training. <span class=\"mk\">(2)</span>",
        "(ii) <b>Operational plan</b>: also location, layout, raw material suppliers. <span class=\"mk\">(2)</span>",
        "(iii) <b>Financial plan</b>: also projected income statement, cash flow, break-even. <span class=\"mk\">(2)</span>"] }
  ],
  mcq: [
    "The layout of machines is part of the: (a) marketing (b) operational (c) financial (d) HR plan",
    "Contribution per unit = (a) SP + VC (b) SP − VC (c) FC ÷ SP (d) FC − VC",
    "Fixed cost ₹50,000, contribution ₹25 per unit. BEP = (a) 1,000 (b) 2,000 (c) 2,500 (d) 5,000 units",
    "Which form has unlimited liability? (a) Private company (b) LLP (c) Sole proprietorship (d) OPC"
  ],
  practice: [
    { t: "P1 · Importance", m: 3, c: "State three reasons why an entrepreneur prepares a business plan.", n: 4 },
    { t: "P2 · Break-even", m: 3, c: "Fixed cost ₹1,20,000; price ₹80; variable cost ₹50. Find BEP in units and ₹.", n: 3 },
    { t: "P3 · HR plan", m: 3, c: "State three elements of a human resource plan.", n: 3 },
    { t: "P4 · Formalities", m: 3, c: "State three formalities for starting a food business.", n: 3 },
    { t: "P5 · Choosing form (6 marks)", m: 6, c: "Explain six factors an entrepreneur considers in choosing a form of business.", n: 8 }
  ],
  key: [
    "<b>P1</b> Raise funds from investors/banks; set clear goals; guide operations; spot risks early; measure progress.",
    "<b>P2</b> Contribution ₹30. BEP = 1,20,000 ÷ 30 = <b>4,000 units</b> = <b>₹3,20,000</b>.",
    "<b>P3</b> Staff needed; recruitment and selection; training; pay and incentives; job roles.",
    "<b>P4</b> Udyam/registration; PAN and GST; FSSAI licence; shop and establishment licence; bank account.",
    "<b>P5</b> Capital needed; liability; control; continuity; legal formalities; tax; nature and size of business; risk.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (c)"
  ]
},
top: {
  weightNote: "Based on the CBSE Entrepreneurship sample papers (2023-24 to 2026-27), recent board papers and the current syllabus. Stars show how often an area is asked.",
  weights: [
    ["Parts of the business plan (cases)", "★★★", "Mixing organisational and HR plans"],
    ["Break-even point", "★★★", "Dividing fixed cost by price instead of contribution"],
    ["Forms of business and choice", "★★★", "Giving features instead of reasons for choice"],
    ["Formalities for setting up", "★★", "Listing one licence only"],
    ["Importance of a business plan", "★★", "Writing 'it is important' without points"]
  ],
  defs: [
    "<b>Business plan:</b> a written document prepared by an entrepreneur describing all relevant elements of starting a new venture.",
    "<b>Operational plan:</b> details of how goods or services will be produced: location, layout, machines, process.",
    "<b>Financial plan:</b> estimates of funds needed, sources, costs, revenues, profit and break-even.",
    "<b>Break-even point:</b> the level of sales at which total revenue equals total cost; no profit, no loss.",
    "<b>Contribution:</b> selling price minus variable cost per unit."
  ],
  traps: [
    ["BEP = fixed cost ÷ selling price.", "<b>False.</b> Fixed cost ÷ contribution per unit."],
    ["Rent is a variable cost.", "<b>False.</b> Fixed cost."],
    ["An LLP gives partners limited liability.", "<b>True.</b>"],
    ["A business plan is useful only for raising loans.", "<b>False.</b> It also guides goals and operations."],
    ["At BEP, profit is zero.", "<b>True.</b>"],
    ["A sole proprietor has limited liability.", "<b>False.</b> Unlimited."],
    ["Pricing decisions are in the marketing plan.", "<b>True.</b>"],
    ["An OPC needs at least two members.", "<b>False.</b> One member."]
  ],
  extra: [
    { h: "Target profit (step beyond BEP)", html: T(["Item", "Formula"], [
        ["Units for target profit", "(Fixed cost + target profit) ÷ contribution"],
        ["Margin of safety", "Actual sales − break-even sales"]
      ]) + '\n  <p style="font-size:13px">Fixed cost ₹60,000, contribution ₹20, target profit ₹40,000 → (60,000 + 40,000) ÷ 20 = <b>5,000 units</b>.</p>' }
  ],
  bad: "BEP = 90,000 ÷ 40 = 2,250 candles.",
  good: "Contribution = 40 − 25 = ₹15. <b>BEP = Fixed cost ÷ Contribution = 90,000 ÷ 15 = 6,000 units</b> (₹2,40,000 sales). Show the formula, the substitution and the unit.",
  keywords: "business plan · organisational plan · operational plan · production plan · financial plan · marketing plan · HR plan · fixed cost · variable cost · contribution · break-even point · margin of safety · sole proprietorship · partnership · LLP · OPC · company · cooperative · registration · GST · licence.",
  hots: [
    { t: "H1 · Target profit", m: 4, c: "A cycle repair kit sells at ₹250; variable cost ₹150; fixed cost ₹2,00,000. The owner wants a profit of ₹1,00,000.",
      q: "Find the BEP and the units needed for the target profit.",
      a: ["Contribution = ₹100. BEP = 2,00,000 ÷ 100 = <b>2,000 kits</b>. <span class=\"mk\">(2)</span>", "Target = (2,00,000 + 1,00,000) ÷ 100 = <b>3,000 kits</b>. <span class=\"mk\">(2)</span>"] },
    { t: "H2 · Change the form", m: 4, c: "A sole trader's furniture business has grown; she needs ₹2 crore and fears her house is at risk if the firm fails.",
      q: "Suggest a better form and give three reasons.",
      a: ["A <b>private company</b> (or OPC first). <span class=\"mk\">(1)</span>", "<b>Limited liability</b> protects her house; can raise <b>more capital</b> from shareholders; <b>separate legal entity</b> and continuity. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Weak plan", m: 3, c: "A startup's plan has a strong product description but no cash-flow forecast. Investors refuse to fund it.",
      q: "Which part is missing and why does it matter?",
      a: ["The <b>financial plan</b>. Investors need projected costs, revenue, cash flow and break-even to judge returns and risk. <span class=\"mk\">(3)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the components of a business plan.", n: 9 },
    { t: "T2 · BEP", m: 4, c: "Fixed cost ₹1,50,000; price ₹100; variable cost ₹70. Find BEP (units and ₹) and the units for a ₹60,000 profit.", n: 5 },
    { t: "T3 · MCQ", m: 1, c: "Selection of channels of distribution is part of the: (a) operational (b) marketing (c) financial (d) organisational plan" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Below the break-even point a firm makes a loss. R: Revenue does not cover total costs below BEP. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · LLP vs partnership", m: 3, c: "State three differences between a partnership and an LLP.", n: 4 }
  ],
  key: [
    "<b>T1</b> Introduction/executive summary; organisational; operational; financial; marketing; HR plans; with elements of each.",
    "<b>T2</b> Contribution ₹30. BEP = <b>5,000 units</b> = ₹5,00,000. Target = (1,50,000 + 60,000) ÷ 30 = <b>7,000 units</b>.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Liability (unlimited vs limited); legal entity (no vs yes); registration (optional vs compulsory); continuity."
  ]
}
});
