/* Printable packs · Class XII Economics · Determination of Income and Employment. Original questions; every figure checked. */
module.exports = ({ T, PR }) => ({
num: "3", title: "Determination of Income and Employment", subject: "Economics",
...PR.num,
passMeta: "Free printable CBSE Class XII Economics Income Determination pack for weak students: APC, MPC, multiplier, equilibrium with AD = AS and S = I, excess and deficient demand, with solved and practice numericals.",
topMeta: "Free printable CBSE Class XII Economics Income and Employment pack for full marks: propensity schedules, multiplier logic, inflationary and deflationary gaps, policy measures, traps and HOTS numericals with answer key.",
passCard: "For students who find Economics hard: just 4 pages. Propensities, equilibrium, multiplier and gaps as formula tables, solved numericals (incl. a 6-mark one), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: propensity schedules, multiplier logic, inflationary and deflationary gaps, policy measures, a trap sheet, HOTS numericals and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  ...PR.numPass,
  pages: 4,
  lead: "This is the biggest Macro chapter (about 12 marks). Nearly every question uses the <b>propensity formulas</b>, the <b>equilibrium condition</b> or the <b>multiplier</b>. Learn these 4 tables.",
  topics: [
    { h: "Propensities", html: T(["Measure", "Formula", "Remember"], [
        ["APC", "C ÷ Y", "Can be more than 1 (below break-even)"],
        ["MPC", "ΔC ÷ ΔY", "Between 0 and 1"],
        ["APS", "S ÷ Y", "Can be negative"],
        ["MPS", "ΔS ÷ ΔY", "Between 0 and 1"]
      ]) + '\n  <p style="font-size:13px"><b>APC + APS = 1</b> and <b>MPC + MPS = 1</b>. Consumption function: <b>C = c̄ + bY</b> (c̄ = autonomous consumption, b = MPC).</p>' },
    { h: "Equilibrium income", html: T(["Approach", "Condition"], [
        ["AD–AS", "<b>Y = C + I</b> (AD = AS)"],
        ["Saving–investment", "<b>S = I</b> (planned saving = planned investment)"],
        ["Shortcut", "<b>Y = (c̄ + I) ÷ (1 − b)</b>"],
        ["Break-even point", "C = Y, so S = 0"]
      ]) },
    { h: "Investment multiplier", html: T(["Item", "Formula"], [
        ["Multiplier (k)", "<b>1 ÷ (1 − MPC) = 1 ÷ MPS</b>"],
        ["Change in income", "ΔY = k × ΔI"],
        ["Range", "k is between 1 and ∞; higher MPC → higher k"]
      ]) },
    { h: "Excess and deficient demand", html: T(["", "Excess demand", "Deficient demand"], [
        ["Meaning", "AD > AS at full employment", "AD < AS at full employment"],
        ["Gap", "Inflationary gap", "Deflationary gap"],
        ["Effect", "Prices rise; output can't rise", "Output and employment fall"],
        ["Fiscal measures", "Raise taxes, cut spending", "Cut taxes, raise spending"],
        ["Monetary measures", "Raise repo / CRR, sell securities", "Cut repo / CRR, buy securities"]
      ]) }
  ],
  facts: [
    "<b>Aggregate demand</b> (two-sector) = C + I.",
    "<b>Ex-ante</b> = planned; <b>ex-post</b> = actual (realised).",
    "<b>Full employment</b>: everyone willing to work at the going wage gets work.",
    "<b>Involuntary unemployment</b>: people willing to work at the going wage but not finding work.",
    "The multiplier works <b>both ways</b>: a fall in investment lowers income by k times."
  ],
  solved: [
    { t: "Solved 1 · Multiplier", m: 3, c: "MPC is 0.8. Investment rises by ₹500 crore.",
      q: "Find the change in income.",
      a: ["k = 1 ÷ (1 − 0.8) = 5. <span class=\"mk\">(1½)</span>", "ΔY = 5 × 500 = <b>₹2,500 crore</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 2 · Equilibrium", m: 3, c: "C = 100 + 0.75Y and I = 400 (₹ crore).",
      q: "Find equilibrium income and consumption.",
      a: ["Y = (100 + 400) ÷ (1 − 0.75) = <b>₹2,000 crore</b>. <span class=\"mk\">(2)</span>", "C = 100 + 0.75 × 2,000 = <b>₹1,600 crore</b> (check: S = 400 = I). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Propensities", m: 3, c: "Income rises from ₹1,000 to ₹1,200; consumption rises from ₹800 to ₹950.",
      q: "Find APC and APS at ₹1,000, and MPC and MPS.",
      a: ["APC = 800 ÷ 1,000 = <b>0.8</b>; APS = <b>0.2</b>. <span class=\"mk\">(1½)</span>", "MPC = 150 ÷ 200 = <b>0.75</b>; MPS = <b>0.25</b>. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Deflationary gap (6 marks)", m: 6, c: "Full-employment income is ₹3,000 crore, but the economy is in equilibrium at ₹2,000 crore. MPC is 0.8.",
      q: "(a) How much must investment rise to reach full employment? (b) Suggest two measures.",
      a: ["<b>(a)</b> k = 5; required ΔY = 1,000; ΔI = 1,000 ÷ 5 = <b>₹200 crore</b> (this is the deflationary gap). <span class=\"mk\">(3)</span>",
        "<b>(b)</b> Fiscal: <b>raise government spending</b> or <b>cut taxes</b> to raise AD. Monetary: <b>cut repo rate / CRR</b> or <b>buy securities</b> so credit is cheaper and investment rises. <span class=\"mk\">(3)</span>"] }
  ],
  mcq: [
    "If MPS is 0.25, the multiplier is: (a) 2 (b) 4 (c) 5 (d) 0.75",
    "MPC + MPS = (a) 0 (b) 1 (c) more than 1 (d) APC",
    "At the break-even point: (a) S > 0 (b) S = 0 (c) C < Y (d) I = 0",
    "Excess demand leads to: (a) deflation (b) an inflationary gap (c) unemployment (d) falling prices"
  ],
  practice: [
    { t: "P1 · Multiplier", m: 3, c: "MPC is 0.75. Income rises by ₹4,000 crore. Find the increase in investment.", n: 3 },
    { t: "P2 · Equilibrium", m: 3, c: "C = 50 + 0.8Y and I = 150. Find equilibrium income.", n: 3 },
    { t: "P3 · Saving function", m: 3, c: "S = −100 + 0.2Y and I = 300. Find equilibrium income.", n: 3 },
    { t: "P4 · Excess demand", m: 3, c: "Explain two monetary measures to correct excess demand.", n: 4 },
    { t: "P5 · Equilibrium and change (6 marks)", m: 6, c: "S = −50 + 0.25Y and I = 200. (a) Find equilibrium income. (b) If investment rises by 50, find the new income and the consumption at the new equilibrium.", n: 8 }
  ],
  key: [
    "<b>P1</b> k = 4; ΔI = 4,000 ÷ 4 = <b>₹1,000 crore</b>.",
    "<b>P2</b> Y = (50 + 150) ÷ 0.2 = <b>1,000</b>.",
    "<b>P3</b> −100 + 0.2Y = 300 → Y = <b>2,000</b>.",
    "<b>P4</b> Raise repo / bank rate; raise CRR or SLR; sell government securities; raise margin requirements. Any two, with effect: credit falls, AD falls.",
    "<b>P5</b> (a) −50 + 0.25Y = 200 → Y = <b>1,000</b>. (b) k = 4 → ΔY = 200 → Y = <b>1,200</b>; S = −50 + 300 = 250 = I; C = 1,200 − 250 = <b>950</b>.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  ...PR.numTop,
  split: "<b>Marks split used in CBSE marking schemes:</b> 1 for the <b>formula or condition</b>, 1–2 for <b>working</b>, ½–1 for the <b>answer</b>. For gap questions: meaning, effect and <b>one fiscal + one monetary</b> measure. A diagram, if asked, needs labelled axes and the 45° line.",
  weights: [
    ["Equilibrium income and multiplier numericals", "★★★", "Using MPC instead of MPS in k = 1 ÷ MPS"],
    ["Excess and deficient demand with measures", "★★★", "Giving fiscal measures in the wrong direction"],
    ["Propensities and their relations", "★★★", "Saying APC can never exceed 1"],
    ["Break-even point; ex-ante vs ex-post", "★★", "Saying saving is negative at break-even"],
    ["Full employment and involuntary unemployment", "★★", "Defining full employment as zero unemployment"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers, the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern. This chapter carries about 12 of the 40 Macro marks, often with a 4 or 6-mark numerical.",
  defs: [
    "<b>Aggregate demand:</b> total planned expenditure on final goods and services in an economy during a year.",
    "<b>Aggregate supply:</b> total value of final goods and services planned to be produced (= national income).",
    "<b>Investment multiplier:</b> the ratio of change in income to the change in investment (ΔY ÷ ΔI).",
    "<b>Inflationary gap:</b> the amount by which AD exceeds AS at full employment.",
    "<b>Deflationary gap:</b> the amount by which AD falls short of AS at full employment."
  ],
  traps: [
    ["APC can never be more than 1.", "<b>False.</b> Below break-even, C > Y."],
    ["MPC can be more than 1.", "<b>False.</b> It lies between 0 and 1."],
    ["The multiplier works only when investment rises.", "<b>False.</b> It works both ways."],
    ["At equilibrium, planned saving = planned investment.", "<b>True.</b>"],
    ["A higher MPS gives a higher multiplier.", "<b>False.</b> k = 1 ÷ MPS, so it falls."],
    ["Raising the bank rate corrects deficient demand.", "<b>False.</b> It corrects excess demand."],
    ["Full employment means zero unemployment.", "<b>False.</b> Frictional and voluntary unemployment can exist."],
    ["APS can be negative.", "<b>True.</b> At low incomes saving is negative."]
  ],
  extra: [
    { h: "Multiplier mechanism (MPC 0.5, ΔI 100)", html: T(["Round", "ΔY", "ΔC (0.5 × ΔY)"], [
        ["1", "100", "50"], ["2", "50", "25"], ["3", "25", "12.5"], ["…", "…", "…"], ["Total", "<b>200</b>", "<b>100</b>"]
      ]) + '\n  <p style="font-size:13px">Each round of spending becomes someone\'s income; k = 1 ÷ 0.5 = 2.</p>' }
  ],
  bad: "Multiplier is 1 ÷ MPC = 1 ÷ 0.8 = 1.25.",
  good: "<b>k = 1 ÷ (1 − MPC) = 1 ÷ MPS</b> = 1 ÷ 0.2 = <b>5</b>. Write the formula first: it earns ½–1 mark even if the arithmetic slips.",
  keywords: "aggregate demand · aggregate supply · autonomous consumption · consumption function · APC · MPC · APS · MPS · break-even point · ex-ante · ex-post · equilibrium · AD = AS · S = I · investment multiplier · full employment · involuntary unemployment · inflationary gap · deflationary gap · fiscal policy · monetary policy.",
  hots: [
    { t: "H1 · Find MPC", m: 3, c: "Investment rises by ₹100 crore and income rises by ₹500 crore.",
      q: "Find the MPC and MPS.",
      a: ["k = 500 ÷ 100 = 5 = 1 ÷ MPS, so MPS = <b>0.2</b> and MPC = <b>0.8</b>. <span class=\"mk\">(3)</span>"] },
    { t: "H2 · Two methods", m: 4, c: "C = 200 + 0.5Y and I = 300.",
      q: "Find equilibrium income by both approaches.",
      a: ["AD–AS: Y = 200 + 0.5Y + 300 → 0.5Y = 500 → Y = <b>1,000</b>. <span class=\"mk\">(2)</span>", "S = I: S = −200 + 0.5Y = 300 → Y = <b>1,000</b>. Both agree. <span class=\"mk\">(2)</span>"] },
    { t: "H3 · Inflationary gap", m: 4, c: "Full-employment output is ₹1,000 crore, but AD at that level is ₹1,100 crore.",
      q: "Find the gap and suggest one fiscal and one monetary measure.",
      a: ["Inflationary gap = 1,100 − 1,000 = <b>₹100 crore</b>; prices rise as output can't. <span class=\"mk\">(2)</span>", "Fiscal: <b>raise taxes or cut government spending</b>. Monetary: <b>raise repo rate / CRR or sell securities</b>. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Income: 0, 100, 200, 300. Consumption: 40, 120, 200, 280. Find saving at each level, MPC, APC at each positive income, and the break-even income.", n: 9 },
    { t: "T2 · Multiplier", m: 4, c: "Explain the working of the investment multiplier with a numerical example (MPC 0.5).", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "If MPC is 0.9, the multiplier is: (a) 9 (b) 10 (c) 1.1 (d) 0.1" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: The multiplier can never be less than 1. R: MPC lies between 0 and 1. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Gap", m: 3, c: "Explain the meaning of deficient demand and its effect on output and employment.", n: 4 }
  ],
  key: [
    "<b>T1</b> S: −40, −20, 0, 20. MPC = 0.8. APC: 1.2, 1, 0.93. Break-even at <b>Y = 200</b>.",
    "<b>T2</b> ΔI 100 → round incomes 100, 50, 25… total ΔY 200; k = 1 ÷ (1 − 0.5) = 2.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> AD < AS at full employment; deflationary gap; output, income and employment fall, involuntary unemployment appears."
  ]
}
});
