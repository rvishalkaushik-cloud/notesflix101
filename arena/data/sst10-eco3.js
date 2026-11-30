/* Revision Arena · Class X SST · Economics Chapter 3 · Money and Credit (rationalised syllabus). Original cases; facts checked against NCERT. All amounts and interest rates in cases are invented, illustrative numbers computed here. */
NFArena.register({
  id: "sst10-eco3", cls: "X", subject: "Social Science (SST)", unit: "Economics · Chapter", num: "3",
  title: "Money and Credit",
  tagline: "Barter and the double coincidence of wants, money as a medium of exchange, modern forms of money, how banks turn deposits into loans, terms of credit, formal and informal credit, debt traps, and self help groups.",
  notesLink: "../#sst10-eco3",
  concepts: {
    barter: { n: "Barter and the double coincidence of wants", s: "money" },
    medium: { n: "Money as a medium of exchange", s: "money" },
    forms: { n: "Modern forms of money", s: "forms" },
    banks: { n: "Loan activities of banks", s: "forms" },
    terms: { n: "Credit and terms of credit", s: "credit" },
    formal: { n: "Formal and informal credit", s: "formal" },
    shg: { n: "Self help groups", s: "shg" }
  },
  overview: {
    text: "<b>Money</b> removes the need for the <b>double coincidence of wants</b> by acting as a <b>medium of exchange</b>. Modern money includes <b>currency</b> and <b>demand deposits</b> in banks. Banks use deposits to give <b>loans</b>, earning more interest than they pay. <b>Credit</b> can help people grow — or trap them in debt. <b>Formal</b> sources (banks, cooperatives) are cheaper and supervised by the <b>RBI</b>; <b>informal</b> lenders charge much higher interest. <b>Self help groups</b> bring credit to the rural poor.",
    points: [
      "RBI issues currency notes on behalf of the central government.",
      "Cheque: a paper instructing the bank to pay a specific amount from an account.",
      "Terms of credit: interest rate, collateral, documentation, mode of repayment.",
      "A typical SHG has 15–20 members who save regularly and lend among themselves."
    ],
    map: {
      center: "Money and credit",
      branches: [
        { t: "Money", c: ["Ends barter problem", "Medium of exchange"] },
        { t: "Forms", c: ["Currency", "Demand deposits", "Cheques"] },
        { t: "Credit", c: ["Terms", "Debt trap"] },
        { t: "Sources", c: ["Formal", "Informal", "SHGs"] }
      ]
    }
  },
  sections: [
    {
      id: "money", title: "Why money?", sub: "Barter and exchange", icon: "🔄", color: "#2F6BFF",
      quick: [
        "In a <b>barter system</b>, goods are exchanged directly for goods without the use of money. A shoe maker who wants wheat must find a wheat farmer who not only sells wheat but also wants shoes in exchange.",
        "Both parties have to agree to sell and buy each other's goods. This is called the <b>double coincidence of wants</b>: what one person desires to sell is exactly what the other wishes to buy. It is hard to find, which makes barter difficult.",
        "Money solves this problem. A person holding money can exchange it for any commodity or service he or she might want. Since money acts as an intermediate in the exchange process, it is called a <b>medium of exchange</b>.",
        "Money also serves as a common <b>measure of value</b> — the prices of different goods can be expressed in it — and as a <b>store of value</b>, since it can be saved and used later.",
        "Before coins, a variety of objects such as grains and cattle were used as money. Later, coins of gold, silver and copper were used, and then paper currency."
      ],
      cards: [
        { t: "Money hook", tag: "hook", b: "<p><b>“Barter needs a double coincidence of wants; money is the go-between — medium of exchange.”</b></p>" }
      ],
      exam: ["What is the double coincidence of wants?", "How does money solve the problems of barter?"]
    },
    {
      id: "forms", title: "Money today", sub: "Currency, deposits, banks", icon: "🏦", color: "#12B5A6",
      quick: [
        "Modern forms of money include <b>currency</b> — paper notes and coins. Unlike gold or silver, these have no use of their own; they are accepted as a medium of exchange because the currency is <b>authorised by the government</b>.",
        "In India, the <b>Reserve Bank of India (RBI)</b> issues currency notes on behalf of the central government. As per Indian law, no other individual or organisation is allowed to issue currency, and no one can legally refuse a payment made in <b>rupees</b>.",
        "<b>Deposits with banks</b>: people deposit extra cash with banks by opening an account. Banks accept deposits and also pay interest on them. Since deposits can be withdrawn on demand, they are called <b>demand deposits</b>.",
        "Payments can be made by <b>cheque</b> instead of cash: a cheque is a paper instructing the bank to pay a specific amount from the person's account to the person in whose name the cheque has been issued. Demand deposits share the essential features of money, so they are counted as modern money. Digital payments are another way to use these deposits.",
        "<b>Loan activities of banks</b>: banks keep only a small proportion of their deposits as cash to meet everyday withdrawals. They use the major portion to <b>extend loans</b>. Banks charge a <b>higher interest rate on loans</b> than they pay on deposits; the difference is their <b>main source of income</b>."
      ],
      cards: [
        { t: "Banks hook", tag: "hook", b: "<p><b>“RBI issues notes; deposits are payable on demand; banks lend most deposits and earn the interest gap.”</b></p>" }
      ],
      exam: ["Why are demand deposits considered money?", "Explain how banks act as intermediaries between depositors and borrowers."]
    },
    {
      id: "credit", title: "Credit", sub: "Terms and debt traps", icon: "📜", color: "#FF8A1F",
      quick: [
        "<b>Credit (loan)</b> is an agreement in which the lender supplies the borrower with money, goods or services in return for the promise of future payment.",
        "Credit can be <b>positive</b>: a small producer takes a loan to buy raw materials, completes an order, repays the loan and earns a profit. Credit helps people meet ongoing expenses of production and increase earnings.",
        "Credit can also push people into a <b>debt trap</b>: a farmer takes a high-interest loan for cultivation, the crop fails, and the loan cannot be repaid. To repay, the farmer may sell part of the land or take a new loan, and ends up worse off. Whether credit helps or hurts depends on the <b>risks</b> involved and whether there is support in case of loss.",
        "<b>Terms of credit</b>: every loan agreement specifies an <b>interest rate</b>, <b>collateral</b>, <b>documentation</b> required and the <b>mode of repayment</b>. These vary with the lender and the borrower.",
        "<b>Collateral</b> is an asset that the borrower owns — such as land, a building, a vehicle, livestock or deposits with banks — and uses as a <b>guarantee</b> to the lender until the loan is repaid. If the borrower fails to repay, the lender has the right to sell the asset to recover the loan."
      ],
      cards: [
        { t: "Credit hook", tag: "hook", b: "<p><b>“Terms = Interest, Collateral, Documents, Repayment. Credit can lift you up or trap you.”</b></p>" }
      ],
      exam: ["What is collateral? Why do lenders ask for it?", "Explain with an example how credit can push a borrower into a debt trap."]
    },
    {
      id: "formal", title: "Formal and informal", sub: "Who lends, and at what cost", icon: "⚖️", color: "#7B4DFF",
      quick: [
        "<b>Formal sector loans</b> come from <b>banks and cooperatives</b>. The <b>RBI supervises</b> their functioning: it checks that banks maintain a minimum cash balance and that they lend not only to profit-making businesses and traders but also to small cultivators, small-scale industries and small borrowers.",
        "<b>Informal sector loans</b> come from <b>moneylenders, traders, employers, relatives and friends</b>. There is <b>no organisation that supervises</b> them. They lend at whatever interest rate they choose, and may use unfair means to get money back.",
        "Informal lenders usually charge <b>much higher interest</b>. A higher cost of borrowing means a larger part of earnings goes to repaying the loan, leaving less income, and sometimes the amount to be repaid is more than the income — a <b>debt trap</b>. High interest also discourages people who want to start an enterprise.",
        "Poor households depend largely on informal sources, while richer households get most of their loans from formal sources. Banks are not present everywhere in rural areas, and getting a bank loan needs proper documents and collateral, which many poor people lack.",
        "So it is important that <b>formal credit expands</b> and is distributed more equally, so that the poor can benefit from cheaper loans. Cheap and affordable credit is crucial for the country's development."
      ],
      cards: [
        { t: "Sources hook", tag: "hook", b: "<p><b>“Formal = banks + cooperatives, RBI watches, cheaper. Informal = moneylenders and traders, no watchdog, costly.”</b></p>" }
      ],
      exam: ["Distinguish between formal and informal sources of credit.", "Why should formal credit be expanded in rural areas?"]
    },
    {
      id: "shg", title: "Self help groups", sub: "Credit for the poor", icon: "🤝", color: "#E0457B",
      quick: [
        "<b>Self help groups (SHGs)</b> organise the rural poor, especially <b>women</b>, into small groups and pool their savings. A typical SHG has <b>15–20 members</b>, usually from one neighbourhood, who meet and save regularly.",
        "Members can take small loans from the group itself to meet their needs; the group charges interest, which is still less than what moneylenders charge.",
        "After a year or two, if the group is regular in savings, it becomes eligible for a <b>loan from the bank</b>. The loan is sanctioned in the <b>name of the group</b> and is meant to create self-employment for members — e.g. buying sewing machines, cattle or raw materials.",
        "Most important decisions — savings, loans, the purpose, amount, interest and repayment — are taken by the <b>group members</b>. The group is responsible for repayment; if a member fails, other members follow up. So banks lend to the poor even though they have <b>no collateral</b>.",
        "SHGs help borrowers overcome the lack of collateral, get timely loans at reasonable interest, and become financially self-reliant. Regular meetings also give women a platform to discuss social issues such as health, nutrition and domestic violence. The <b>Grameen Bank of Bangladesh</b>, founded by <b>Muhammad Yunus</b>, is a well-known example of credit for the poor."
      ],
      cards: [
        { t: "SHG hook", tag: "hook", b: "<p><b>“15–20 members save → lend inside the group → after a year or two, a bank loan in the group's name, no collateral.”</b></p>" }
      ],
      exam: ["What are self help groups? How do they work?", "Explain the benefits of SHGs for the rural poor."]
    }
  ],
  flashcards: [
    { k: "Barter", c: "barter", q: "What is barter?", a: "Direct exchange of goods for goods without money." },
    { k: "Barter", c: "barter", q: "What is the double coincidence of wants?", a: "What one person wants to sell is exactly what the other wants to buy, and vice versa." },
    { k: "Money", c: "medium", q: "Why is money called a medium of exchange?", a: "It acts as an intermediate in the exchange process." },
    { k: "Money", c: "medium", q: "Two other functions of money?", a: "Measure of value and store of value." },
    { k: "Forms", c: "forms", q: "Who issues currency notes in India?", a: "The Reserve Bank of India, on behalf of the central government." },
    { k: "Forms", c: "forms", q: "Why is currency accepted as money?", a: "It is authorised by the government; no one can legally refuse rupees." },
    { k: "Forms", c: "forms", q: "What are demand deposits?", a: "Bank deposits that can be withdrawn on demand." },
    { k: "Forms", c: "forms", q: "What is a cheque?", a: "A paper instructing the bank to pay a specific amount from an account." },
    { k: "Banks", c: "banks", q: "What do banks do with most of their deposits?", a: "They lend them out as loans." },
    { k: "Banks", c: "banks", q: "Main source of income of banks?", a: "The difference between interest on loans and interest on deposits." },
    { k: "Credit", c: "terms", q: "Define credit.", a: "An agreement where a lender supplies money, goods or services against a promise of future payment." },
    { k: "Credit", c: "terms", q: "Four terms of credit?", a: "Interest rate, collateral, documentation, mode of repayment." },
    { k: "Credit", c: "terms", q: "What is collateral?", a: "An asset the borrower pledges as a guarantee until the loan is repaid." },
    { k: "Formal", c: "formal", q: "Two formal sources of credit?", a: "Banks and cooperatives." },
    { k: "Informal", c: "formal", q: "Two informal sources of credit?", a: "Moneylenders and traders (also employers, relatives, friends)." },
    { k: "Formal", c: "formal", q: "Who supervises formal lenders?", a: "The Reserve Bank of India." },
    { k: "SHG", c: "shg", q: "Typical size of a self help group?", a: "15–20 members." },
    { k: "SHG", c: "shg", q: "In whose name is an SHG bank loan sanctioned?", a: "In the name of the group." }
  ],
  cases: [
    {
      id: "c1", lvl: 1, title: "Pots for rice",
      text: "<p>Ramu, a potter, wants rice. The rice farmer nearby does not need pots; he wants cloth. Ramu has to search for someone who has rice and also wants pots.</p>",
      qs: [
        { q: "Name the system and the problem Ramu faces.", m: 2, type: "Barter", c: "barter", hint: "Goods for goods.", points: [{ p: "Barter system", m: 1, k: ["barter"] }, { p: "Lack of double coincidence of wants", m: 1, k: ["double coincidence"] }], structure: ["System, problem."], model: "<p>This is the <b>barter system</b>. Ramu faces the lack of a <b>double coincidence of wants</b>.</p>" },
        { q: "How would money help Ramu?", m: 1, type: "Medium of exchange", c: "medium", hint: "Sell to anyone.", points: [{ p: "He can sell pots for money and buy rice with it — money as a medium of exchange", m: 1, k: ["medium", "sell", "buy", "intermediate"] }], structure: ["One line."], model: "<p>He can sell pots to anyone for money and use it to buy rice — money acts as a <b>medium of exchange</b>.</p>" }
      ]
    },
    {
      id: "c2", lvl: 1, title: "The bank's margin",
      text: "<p>A bank pays 5% a year on deposits and charges 10% a year on loans. It lends ₹1,00,000 out of deposits it received.</p>",
      qs: [
        { q: "Calculate the bank's yearly earning on this amount and name this source of income.", m: 2, type: "Interest gap", c: "banks", hint: "10% − 5%.", points: [{ p: "Interest earned ₹10,000 − interest paid ₹5,000 = ₹5,000", m: 1, k: ["5000", "5,000"] }, { p: "Difference between loan and deposit interest is the bank's main source of income", m: 1, k: ["difference", "main source", "income"] }], structure: ["Working, name."], model: "<p>It earns ₹10,000 (10%) on the loan and pays ₹5,000 (5%) to depositors, so it keeps <b>₹5,000</b>. This <b>difference between interest on loans and on deposits</b> is the bank's main source of income.</p>" },
        { q: "Why can the bank lend most of its deposits?", m: 1, type: "Cash reserve", c: "banks", hint: "Not all withdraw at once.", points: [{ p: "Only a small share of depositors withdraw cash on any day", m: 1, k: ["small", "withdraw", "not all", "proportion"] }], structure: ["One line."], model: "<p>On any day only a <b>small share</b> of depositors withdraw cash, so the bank keeps a small proportion and lends the rest.</p>" }
      ]
    },
    {
      id: "c3", lvl: 2, title: "Two loans",
      text: "<p>Meena borrows ₹20,000 from a cooperative at 12% a year. Her neighbour borrows ₹20,000 from a moneylender at 5% a month. Both repay after one year.</p>",
      qs: [
        { q: "Calculate the simple interest each pays in a year and say which source is better and why.", m: 3, type: "Formal vs informal", c: "formal", hint: "5% a month = 60% a year.", points: [{ p: "Meena: 12% of ₹20,000 = ₹2,400", m: 1, k: ["2400", "2,400"] }, { p: "Neighbour: 5% × 12 = 60%; 60% of ₹20,000 = ₹12,000", m: 1, k: ["12000", "12,000", "60"] }, { p: "Cooperative (formal) is better: cheaper, supervised by RBI; informal high interest can cause a debt trap", m: 1, k: ["formal", "cooperative", "cheaper", "rbi", "debt trap"] }], structure: ["Two calculations, verdict."], model: "<p>Meena pays 12% of ₹20,000 = <b>₹2,400</b>. Her neighbour pays 5% × 12 = 60% a year, i.e. <b>₹12,000</b>. The <b>cooperative (formal source)</b> is better: it is cheaper and supervised by the RBI, while the moneylender's high interest leaves less income and can lead to a <b>debt trap</b>.</p>" }
      ]
    },
    {
      id: "c4", lvl: 2, title: "Crop fails",
      text: "<p>Gopal borrows from a trader at a high rate to buy seeds and fertiliser. Pests destroy his crop. To repay, he sells part of his land and takes another loan for the next season.</p>",
      qs: [
        { q: "What situation is Gopal in? Explain how it happened and one way to avoid it.", m: 3, type: "Debt trap", c: "terms", hint: "Risk without support.", points: [{ p: "Debt trap", m: 1, k: ["debt trap", "trap"] }, { p: "High-interest loan + crop failure made repayment impossible; sold land and borrowed again", m: 1, k: ["high", "fail", "sold", "land", "another loan"] }, { p: "Avoid: cheaper formal credit (banks, cooperatives, SHGs) and support such as crop insurance", m: 1, k: ["formal", "bank", "cooperative", "shg", "insurance", "cheap"] }], structure: ["Name, cause, remedy."], model: "<p>Gopal is in a <b>debt trap</b>. He borrowed at a <b>high interest rate</b>, the crop failed, and he could not repay, so he sold land and took a <b>new loan</b>, ending up worse off. Cheaper <b>formal credit</b> from banks, cooperatives or SHGs, and support in case of crop loss, can help avoid this.</p>" }
      ]
    },
    {
      id: "c5", lvl: 3, title: "Twenty women, one account",
      text: "<p>Eighteen women in a village save ₹100 each every month and meet weekly. After two years of regular saving, a bank gives the group a loan without any collateral. One member buys a sewing machine; another buys a goat.</p>",
      qs: [
        { q: "Identify the arrangement and explain three ways it helps the members.", m: 3, type: "SHG", c: "shg", hint: "Group lending.", points: [{ p: "Self help group (SHG)", m: 1, k: ["self help", "shg"] }, { p: "Overcomes lack of collateral; loan in group's name; timely loans at reasonable interest", m: 1, k: ["collateral", "group", "reasonable", "timely"] }, { p: "Self-employment and self-reliance; platform to discuss social issues", m: 1, k: ["self-employ", "self employ", "self-reliant", "social", "women"] }], structure: ["Name, three benefits."], model: "<p>This is a <b>self help group</b>. (i) It overcomes the lack of <b>collateral</b> — the bank lends to the group. (ii) Members get <b>timely loans at reasonable interest</b>, free from moneylenders. (iii) Loans create <b>self-employment</b> (sewing machine, goat), making women financially <b>self-reliant</b>, and meetings let them discuss social issues.</p>" }
      ]
    },
    {
      id: "c6", lvl: 3, title: "Quote the lines",
      text: "<p>A banker explains: <i>\"before we sanction the loan, you must pledge your house papers with us; if you do not repay, we can sell the house to recover our money\"</i>. A villager says: <i>\"the moneylender lends without papers, but no one checks how much he charges or how he recovers his money\"</i>.</p>",
      qs: [
        { q: "Identify the concept in each quote. Quote the lines and explain each.", m: 4, type: "Identify + quote + explain", c: "formal", ans: "Collateral (a term of credit); informal credit (unsupervised moneylender)", keys: ["collateral"], alt: "informal",
          hint: "Pledged asset · no supervision.",
          points: [{ p: "<b>Collateral</b> (a term of credit) identified, with the quote about pledging house papers", m: 1, k: ["collateral"] }, { p: "Explanation: an asset owned by the borrower used as a guarantee; lender may sell it if the loan is not repaid", m: 1, k: ["asset", "guarantee", "sell", "recover"] }, { p: "<b>Informal credit</b> identified, with the quote about the moneylender", m: 1, k: ["informal", "moneylender"] }, { p: "Explanation: no organisation supervises informal lenders; they charge high interest and may use unfair means", m: 1, k: ["no organisation", "supervis", "high interest", "unfair", "rbi"] }],
          structure: ["Quote 1: identify, quote, explain.", "Quote 2: identify, quote, explain."],
          model: "<p>(i) <b>Collateral</b>: <i>\"before we sanction the loan, you must pledge your house papers with us; if you do not repay, we can sell the house to recover our money\"</i>. Collateral is an <b>asset</b> owned by the borrower and pledged as a <b>guarantee</b> until the loan is repaid; the lender can sell it if the borrower defaults.</p><p>(ii) <b>Informal credit</b>: <i>\"the moneylender lends without papers, but no one checks how much he charges or how he recovers his money\"</i>. <b>No organisation supervises</b> informal lenders, unlike banks under the RBI, so they can charge <b>very high interest</b> and use unfair means of recovery.</p>" }
      ]
    }
  ],
  questions: [
    { id: "q1", t: "mcq", d: "E", m: 1, c: "barter", q: "Direct exchange of goods without money is called:", o: ["Barter system", "Credit", "Collateral", "Demand deposit"], a: 0, hint: "Goods for goods.", why: "<b>Barter</b>." },
    { id: "q2", t: "mcq", d: "E", m: 1, c: "forms", q: "Currency notes in India are issued by the:", o: ["Reserve Bank of India", "State Bank of India", "Ministry of Finance alone", "Cooperative banks"], a: 0, hint: "Central bank.", why: "<b>RBI</b>." },
    { id: "q3", t: "mcq", d: "E", m: 1, c: "formal", q: "Which of these is a formal source of credit?", o: ["Cooperative society", "Moneylender", "Trader", "Relative"], a: 0, hint: "Supervised.", why: "<b>Cooperatives</b>." },
    { id: "q4", t: "mcq", d: "M", m: 1, c: "medium", q: "Money is called a medium of exchange because it:", o: ["Acts as an intermediate in exchange", "Is made of gold", "Can be eaten", "Is issued by traders"], a: 0, hint: "Go-between.", why: "It is an <b>intermediate</b>." },
    { id: "q5", t: "mcq", d: "M", m: 1, c: "forms", q: "Deposits that can be withdrawn whenever needed are called:", o: ["Demand deposits", "Collateral", "Fixed assets", "Informal deposits"], a: 0, hint: "On demand.", why: "<b>Demand deposits</b>." },
    { id: "q6", t: "mcq", d: "M", m: 1, c: "terms", q: "An asset pledged as a guarantee for a loan is called:", o: ["Collateral", "Cheque", "Currency", "Deposit"], a: 0, hint: "C…", why: "<b>Collateral</b>." },
    { id: "q7", t: "mcq", d: "C", m: 1, c: "banks", q: "The main source of income of banks is:", o: ["Difference between interest on loans and deposits", "Printing currency", "Selling collateral daily", "Government gifts"], a: 0, hint: "Interest gap.", why: "The <b>interest gap</b>." },
    { id: "q8", t: "mcq", d: "C", m: 1, c: "shg", q: "A typical self help group has about:", o: ["15–20 members", "2–3 members", "100–200 members", "1,000 members"], a: 0, hint: "Small neighbourhood group.", why: "<b>15–20</b> members." },
    { id: "q9", t: "ar", d: "M", m: 1, c: "forms", q: "No one in India can legally refuse payment in rupees.", r: "Currency is authorised by the government and issued by the RBI.", a: 0, hint: "Legal tender.", why: "Both true, and R explains A." },
    { id: "q10", t: "ar", d: "M", m: 1, c: "formal", q: "The poor often depend on informal credit.", r: "Banks need documents and collateral that many poor people lack.", a: 0, hint: "Barriers.", why: "Both true, and R explains A." },
    { id: "q11", t: "ar", d: "C", m: 1, c: "formal", q: "Moneylenders are supervised by the RBI.", r: "Informal lenders usually charge higher interest than banks.", a: 3, hint: "No supervision.", why: "A is false — informal lenders are <b>not</b> supervised. R is true." },
    { id: "q12", t: "tf", d: "E", m: 1, c: "forms", q: "A cheque instructs a bank to pay a specific amount from an account.", a: true, hint: "Paper order.", why: "True." },
    { id: "q13", t: "tf", d: "E", m: 1, c: "shg", q: "SHG loans from banks are sanctioned in the name of the group.", a: true, hint: "Group.", why: "True." },
    { id: "q14", t: "tf", d: "M", m: 1, c: "banks", q: "Banks keep all their deposits as cash.", a: false, hint: "Most is lent.", why: "False: they keep a <b>small proportion</b> and lend the rest." },
    { id: "q15", t: "match", d: "E", m: 4, c: "terms", q: "Match the term with its meaning.", pairs: [["Collateral", "Asset pledged as a guarantee"], ["Interest rate", "Price paid for borrowing"], ["Documentation", "Papers needed for a loan"], ["Mode of repayment", "How and when the loan is returned"]], hint: "Terms of credit.", why: "Four terms of credit." },
    { id: "q16", t: "match", d: "M", m: 4, c: "formal", q: "Match the lender with its type.", pairs: [["Commercial bank", "Formal, supervised by RBI"], ["Moneylender", "Informal, unsupervised"], ["Self help group", "Group of 15–20 savers"], ["Cooperative society", "Formal, member-owned"]], hint: "Sources.", why: "Types of lenders." },
    { id: "q17", t: "match", d: "M", m: 4, c: "medium", q: "Match the idea with its description.", pairs: [["Barter", "Goods exchanged for goods"], ["Double coincidence of wants", "Each wants what the other offers"], ["Medium of exchange", "Money as go-between"], ["Demand deposit", "Withdrawable bank balance"]], hint: "Money basics.", why: "Key ideas." },
    { id: "q18", t: "fill", d: "E", m: 1, c: "barter", q: "In barter, both parties must want each other's goods — the double ______ of wants.", acc: ["coincidence"], hint: "C…", why: "<b>Coincidence</b>." },
    { id: "q19", t: "fill", d: "M", m: 1, c: "forms", q: "RBI stands for Reserve Bank of ______.", acc: ["india"], hint: "Country.", why: "<b>India</b>." },
    { id: "q20", t: "fill", d: "M", m: 1, c: "terms", q: "Being unable to repay and borrowing again to pay old loans is called a debt ______.", acc: ["trap"], hint: "T…", why: "<b>Trap</b>." },
    { id: "q21", t: "fill", d: "C", m: 1, c: "shg", q: "The Grameen Bank of Bangladesh was founded by Muhammad ______.", acc: ["yunus"], hint: "Y…", why: "<b>Yunus</b>." },
    { id: "q22", t: "short", d: "E", m: 1, c: "formal", q: "Name one informal source of credit.", acc: ["moneylender", "moneylenders", "trader", "traders", "employer", "relatives", "friends"], hint: "Unsupervised.", why: "<b>Moneylender</b> (also traders, employers, relatives, friends)." },
    { id: "q23", t: "short", d: "M", m: 1, c: "formal", q: "Which institution supervises banks in India?", acc: ["rbi", "reserve bank of india", "the rbi"], hint: "Central bank.", why: "The <b>RBI</b>." },
    { id: "q24", t: "sa3", d: "M", m: 3, c: "barter", q: "What is the double coincidence of wants? How does money eliminate it?", hint: "Barter problem, medium of exchange.", why: "", points: [{ p: "What one person wants to sell is exactly what the other wants to buy", m: 1, k: ["sell", "buy", "exactly", "both"] }, { p: "Hard to find in barter, so exchange is difficult", m: 1, k: ["barter", "difficult", "hard"] }, { p: "Money acts as a medium of exchange; can buy anything from anyone", m: 1, k: ["medium", "intermediate", "any"] }], model: "<p>(i) The <b>double coincidence of wants</b> means that what one person wishes to sell is exactly what the other wishes to buy, and vice versa.</p><p>(ii) In <b>barter</b>, such a match is hard to find, so exchange becomes difficult.</p><p>(iii) Money acts as a <b>medium of exchange</b>: one can sell goods for money and buy anything from anyone with it.</p>" },
    { id: "q25", t: "sa3", d: "C", m: 3, c: "banks", q: "Explain how banks mediate between those who have surplus funds and those who need funds.", hint: "Deposits, loans, interest.", why: "", points: [{ p: "People deposit surplus money; banks pay interest", m: 1, k: ["deposit", "surplus", "interest"] }, { p: "Banks keep a small part as cash and lend the major portion", m: 1, k: ["small", "cash", "lend", "loan"] }, { p: "Charge higher interest on loans; the difference is their income", m: 1, k: ["higher", "difference", "income"] }], model: "<p>(i) People with <b>surplus money deposit</b> it in banks, which pay them interest.</p><p>(ii) Banks keep only a <b>small part as cash</b> and use the major portion to give <b>loans</b> to those who need money.</p><p>(iii) They charge a <b>higher interest on loans</b> than on deposits; the difference is their main income.</p>" },
    { id: "q26", t: "sa4", d: "M", m: 4, c: "formal", q: "Distinguish between formal and informal sources of credit (four points).", hint: "Lenders, supervision, interest, collateral.", why: "", points: [{ p: "Formal: banks, cooperatives; informal: moneylenders, traders, relatives", m: 1, k: ["bank", "cooperative", "moneylender", "trader"] }, { p: "Formal: supervised by RBI; informal: no supervision", m: 1, k: ["rbi", "supervis"] }, { p: "Formal: lower interest; informal: much higher interest", m: 1, k: ["interest", "lower", "higher"] }, { p: "Formal: needs collateral and documents; informal: may not, but uses unfair recovery", m: 1, k: ["collateral", "document", "unfair"] }], model: "<p>(i) <b>Formal</b> sources are banks and cooperatives; <b>informal</b> sources are moneylenders, traders, employers, relatives and friends.</p><p>(ii) Formal lenders are <b>supervised by the RBI</b>; informal lenders are not supervised by anyone.</p><p>(iii) Formal loans carry <b>lower interest</b>; informal loans usually carry much <b>higher interest</b>.</p><p>(iv) Formal loans need <b>collateral and documents</b>; informal lenders may not ask for them, but may use unfair means to recover money.</p>" },
    { id: "q27", t: "sa4", d: "C", m: 4, c: "shg", q: "Explain how self help groups work and how they help the rural poor.", hint: "Savings, internal loans, bank linkage, benefits.", why: "", points: [{ p: "15–20 members, mostly women, save regularly", m: 1, k: ["15", "20", "save", "women"] }, { p: "Small loans within the group at lower interest than moneylenders", m: 1, k: ["within", "group", "lower"] }, { p: "After a year or two, bank loan in group's name without collateral", m: 1, k: ["bank", "collateral", "group's name", "group"] }, { p: "Self-employment, self-reliance, platform for social issues", m: 1, k: ["self", "employ", "social"] }], model: "<p>(i) An SHG has <b>15–20 members</b>, mostly women from one neighbourhood, who <b>save regularly</b>.</p><p>(ii) Members take <b>small loans from the group</b> at interest lower than moneylenders charge.</p><p>(iii) After a year or two of regular saving, the group gets a <b>bank loan in its own name</b>, without collateral; members decide on loans and repayment.</p><p>(iv) Loans support <b>self-employment</b>, making women self-reliant, and meetings let them discuss social issues.</p>" },
    { id: "q28", t: "la6", d: "C", m: 6, c: "terms", q: "“Credit can play both a positive and a negative role.” Explain with examples, and state the terms of credit.", hint: "Production loan vs debt trap; four terms.", why: "", points: [{ p: "Positive: loan helps meet production costs, complete work, earn profit", m: 1, k: ["positive", "production", "profit", "earn"] }, { p: "Example of positive credit (small producer repays and gains)", m: 1, k: ["repay", "order", "raw material"] }, { p: "Negative: crop failure or loss makes repayment impossible — debt trap", m: 1, k: ["debt trap", "fail", "loss"] }, { p: "Example: selling land or borrowing again", m: 1, k: ["sell", "land", "another loan"] }, { p: "Depends on risks and support in case of loss", m: 1, k: ["risk", "support"] }, { p: "Terms: interest rate, collateral, documentation, mode of repayment", m: 1, k: ["interest", "collateral", "document", "repayment"] }], model: "<p><b>Positive role</b>: credit helps people meet the costs of production and earn more. A small producer borrows to buy raw materials, completes an order on time, repays the loan and makes a profit.</p><p><b>Negative role</b>: if the venture fails, credit can push the borrower into a <b>debt trap</b>. A farmer who borrows at high interest and loses the crop may have to <b>sell land</b> or take a new loan, ending up worse off.</p><p>Whether credit helps depends on the <b>risks</b> involved and whether there is <b>support</b> in case of loss.</p><p><b>Terms of credit</b>: interest rate, collateral, documentation and mode of repayment.</p>" },
    { id: "q29", t: "comp", d: "M", m: 1, c: "shg", q: "A group of poor women with no land wants a bank loan to start tailoring. What is their best route?", o: ["Form a self help group and save regularly", "Pledge land they do not have", "Borrow from a moneylender at very high interest", "Print their own money"], a: 0, hint: "Group guarantee.", why: "An <b>SHG</b> overcomes the lack of collateral." },
    { id: "q30", t: "comp", d: "C", m: 1, c: "formal", q: "To reduce debt traps among small farmers, the most suitable policy is to:", o: ["Expand cheap formal credit in rural areas", "Close rural bank branches", "Encourage higher moneylender rates", "Ban all loans"], a: 0, hint: "Affordable credit.", why: "<b>Expanding formal credit</b> lowers borrowing costs." },
    { id: "q31", t: "case", d: "E", m: 1, c: "forms", passage: "Asha deposits her salary in a bank account. She pays her rent by writing a slip that tells the bank to transfer ₹6,000 from her account to the landlord.", q: "The slip Asha writes is a:", o: ["Cheque", "Collateral", "Currency note", "Barter"], a: 0, hint: "Paper order.", why: "A <b>cheque</b>." },
    { id: "q32", t: "case", d: "M", m: 1, c: "forms", passage: "Same situation.", q: "Asha's bank balance that she can withdraw any time is a:", o: ["Demand deposit", "Informal loan", "Collateral", "Barter good"], a: 0, hint: "On demand.", why: "A <b>demand deposit</b>." },
    { id: "q33", t: "case", d: "C", m: 1, c: "banks", passage: "Same situation.", q: "What does the bank mainly do with Asha's deposit while it lies in her account?", o: ["Lends most of it to borrowers", "Locks all of it in the vault", "Returns it to the RBI", "Prints more notes"], a: 0, hint: "Loans.", why: "Banks <b>lend</b> the major portion of deposits." },
    { id: "q34", t: "st2", d: "E", m: 1, c: "terms", q: "Read the statements about credit.", s1: "Collateral is an asset pledged as a guarantee for a loan.", s2: "Terms of credit include the interest rate and mode of repayment.", a: 0, hint: "Definitions.", why: "Both are true." },
    { id: "q35", t: "st2", d: "M", m: 1, c: "formal", q: "Read the statements about sources of credit.", s1: "Informal lenders are supervised by the RBI.", s2: "Banks charge higher interest than moneylenders.", a: 1, hint: "Reverse both.", why: "Both are false. Informal lenders are <b>not supervised</b>, and moneylenders usually charge <b>more</b> than banks." },
    { id: "q36", t: "st2", d: "C", m: 1, c: "shg", q: "Read the statements about SHGs.", s1: "SHG members decide on loans, interest and repayment themselves.", s2: "Banks give SHG loans only against land as collateral.", a: 2, hint: "No collateral.", why: "Statement I is true. Statement II is false: SHG loans need <b>no collateral</b>." },
    { id: "q37", t: "seq", d: "M", m: 1, c: "shg", q: "Arrange the steps in an SHG's journey to a bank loan.", items: ["Members form a group and start saving", "Group lends small amounts to members", "Regular savings for a year or two", "Bank sanctions a loan in the group's name"], hint: "Save → lend → wait → bank.", why: "Saving discipline earns bank linkage." },
    { id: "q38", t: "seq", d: "C", m: 1, c: "terms", q: "Arrange the steps of a debt trap in order.", items: ["Farmer borrows at high interest", "Crop fails", "Cannot repay the loan", "Sells land or borrows again"], hint: "Borrow → loss → default → worse off.", why: "Risk plus high interest leads to a debt trap." },
    { id: "q39", t: "pic", d: "E", m: 1, c: "banks", svg: `<svg viewBox="0 0 540 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three boxes in a row. Left box: Depositors, earn 5 percent. Middle box: Bank. Right box: Borrowers, pay 10 percent. Arrows go from depositors to bank labelled Deposits and from bank to borrowers labelled Loans."><rect width="540" height="220" fill="#f6f8ff"/><g stroke="#333" stroke-width="2"><rect x="15" y="60" width="140" height="90" rx="10" fill="#c9f0c0"/><rect x="200" y="60" width="140" height="90" rx="10" fill="#9fd0ff"/><rect x="385" y="60" width="140" height="90" rx="10" fill="#ffd27a"/><line x1="158" y1="120" x2="188" y2="120"/><line x1="343" y1="120" x2="373" y2="120"/></g><g fill="#333"><path d="M188 114 L198 120 L188 126 Z"/><path d="M373 114 L383 120 L373 126 Z"/></g><g font-family="Arial" text-anchor="middle"><text x="85" y="98" font-size="15" font-weight="800">Depositors</text><text x="85" y="122" font-size="12">Earn 5% a year</text><text x="270" y="110" font-size="18" font-weight="800">Bank</text><text x="455" y="98" font-size="15" font-weight="800">Borrowers</text><text x="455" y="122" font-size="12">Pay 10% a year</text><text x="173" y="50" font-size="11" font-weight="700">Deposits</text><text x="358" y="50" font-size="11" font-weight="700">Loans</text></g><text x="270" y="190" font-family="Arial" font-size="12" text-anchor="middle">Rates are invented for illustration</text></svg>`, cap: "How a bank earns", q: "Where does the bank's main income come from in this picture?", o: ["The gap between 10% charged on loans and 5% paid on deposits", "Printing currency notes", "Keeping all deposits as cash", "Selling deposits to depositors"], a: 0, hint: "Interest gap.", why: "Banks earn the <b>difference</b> between interest on loans and interest on deposits." },
    { id: "q40", t: "pic", d: "M", m: 1, c: "formal", svg: `<svg viewBox="0 0 540 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two lender cards. Lender A: Supervised by RBI yes, Interest lower, Needs collateral usually. Lender B: Supervised by RBI no, Interest much higher, Needs collateral often not."><rect width="540" height="240" fill="#f6f8ff"/><g stroke="#333" stroke-width="2"><rect x="20" y="20" width="235" height="190" rx="10" fill="#e2f6ff"/><rect x="285" y="20" width="235" height="190" rx="10" fill="#ffe3ef"/></g><g font-family="Arial" text-anchor="middle" font-weight="800" font-size="15"><text x="137" y="50">Lender A</text><text x="402" y="50">Lender B</text></g><g font-family="Arial" font-size="12" font-weight="700"><text x="38" y="95">Supervised by RBI</text><text x="38" y="135">Interest</text><text x="38" y="175">Needs collateral</text><text x="303" y="95">Supervised by RBI</text><text x="303" y="135">Interest</text><text x="303" y="175">Needs collateral</text></g><g font-family="Arial" font-size="12" font-weight="800" text-anchor="end"><text x="240" y="95" fill="#1a7f37">Yes</text><text x="240" y="135">Lower</text><text x="240" y="175">Usually</text><text x="505" y="95" fill="#c62828">No</text><text x="505" y="135" fill="#c62828">Much higher</text><text x="505" y="175">Often not</text></g></svg>`, cap: "Two kinds of lenders", q: "Lender B is most likely a:", o: ["Moneylender (informal source)", "Commercial bank", "Cooperative society", "The RBI"], a: 0, hint: "Unsupervised, costly.", why: "Unsupervised and high-interest — an <b>informal</b> lender such as a moneylender." },
    { id: "q41", t: "mcq", d: "M", m: 1, c: "terms", q: "Which of these can be used as collateral?", list: ["Land", "A building", "A promise made orally", "Livestock"], o: ["(i), (ii) and (iv)", "(i) and (iii)", "(iii) only", "All of these"], a: 0, hint: "An asset.", why: "An oral promise is <b>not an asset</b>." },
    { id: "q42", t: "mcq", d: "C", m: 1, c: "formal", q: "Which of the following is <b>NOT</b> an informal source of credit?", o: ["A commercial bank", "A moneylender", "A trader", "A relative"], a: 0, hint: "Supervised.", why: "A <b>commercial bank</b> is a formal source." },
    { id: "q43", t: "sa4", d: "M", m: 4, any: 4, c: "formal", q: "Give any four reasons why formal credit should be expanded among the rural poor.", hint: "Interest, debt trap, enterprise, supervision, development.", why: "", points: [{ p: "Formal loans are cheaper (lower interest)", m: 1, k: ["cheap", "lower interest"] }, { p: "High informal interest leaves less income and causes debt traps", m: 1, k: ["debt trap", "less income"] }, { p: "Cheaper credit encourages new enterprises and self-employment", m: 1, k: ["enterprise", "self-employ", "business"] }, { p: "Formal lenders are supervised by RBI; no unfair recovery", m: 1, k: ["rbi", "supervis", "unfair"] }, { p: "Affordable credit is crucial for the country's development", m: 1, k: ["development"] }], model: "<p>(i) Formal loans carry <b>lower interest</b>, so borrowers keep more of their income.</p><p>(ii) High informal rates can push borrowers into a <b>debt trap</b>.</p><p>(iii) Cheap credit encourages people to start <b>enterprises</b> and self-employment.</p><p>(iv) Formal lenders are <b>supervised by the RBI</b>, protecting borrowers from unfair recovery. (Also: cheap and affordable credit is crucial for the country's development.)</p>" }
  ],
  find: {
    mcq: [
      { s: "Pots exchanged for rice.", o: ["Barter", "Credit", "Collateral", "Cheque"], a: 0, c: "barter", d: "E", why: "<b>Barter</b>." },
      { s: "The rice seller does not want pots.", o: ["No double coincidence of wants", "Demand deposit", "Debt trap", "SHG"], a: 0, c: "barter", d: "M", why: "<b>Double coincidence</b> missing." },
      { s: "Sell to anyone for money, buy from anyone.", o: ["Medium of exchange", "Collateral", "Barter", "Informal credit"], a: 0, c: "medium", d: "E", why: "<b>Medium</b>." },
      { s: "Prices of all goods stated in rupees.", o: ["Measure of value", "Debt trap", "Barter", "SHG"], a: 0, c: "medium", d: "C", why: "<b>Measure of value</b>." },
      { s: "No one can refuse rupee notes.", o: ["Currency authorised by government", "Collateral", "Informal credit", "Barter"], a: 0, c: "forms", d: "E", why: "<b>Currency</b>." },
      { s: "Paying rent with a signed bank slip.", o: ["Cheque", "Collateral", "Barter", "SHG"], a: 0, c: "forms", d: "M", why: "<b>Cheque</b>." },
      { s: "Bank lends most of what it receives.", o: ["Loan activities of banks", "Barter", "Collateral", "Informal credit"], a: 0, c: "banks", d: "E", why: "<b>Banks lend</b>." },
      { s: "Bank keeps the interest gap.", o: ["Bank's main income", "Debt trap", "Barter", "Collateral"], a: 0, c: "banks", d: "C", why: "<b>Income</b>." },
      { s: "House papers pledged for a loan.", o: ["Collateral", "Cheque", "SHG", "Barter"], a: 0, c: "terms", d: "E", why: "<b>Collateral</b>." },
      { s: "Crop fails; land sold to repay.", o: ["Debt trap", "Medium of exchange", "SHG", "Demand deposit"], a: 0, c: "terms", d: "M", why: "<b>Debt trap</b>." },
      { s: "Loan for raw materials repaid from profit.", o: ["Positive role of credit", "Barter", "Debt trap", "Informal sector"], a: 0, c: "terms", d: "C", why: "<b>Positive credit</b>." },
      { s: "Loan from a cooperative watched by RBI.", o: ["Formal credit", "Informal credit", "Barter", "SHG"], a: 0, c: "formal", d: "E", why: "<b>Formal</b>." },
      { s: "Moneylender charges what he likes.", o: ["Informal credit", "Formal credit", "Demand deposit", "Cheque"], a: 0, c: "formal", d: "M", why: "<b>Informal</b>." },
      { s: "Women save together every week.", o: ["Self help group", "Commercial bank", "Moneylender", "Barter"], a: 0, c: "shg", d: "E", why: "<b>SHG</b>." },
      { s: "Bank loan to a group without collateral.", o: ["SHG–bank linkage", "Debt trap", "Barter", "Informal credit"], a: 0, c: "shg", d: "M", why: "<b>Linkage</b>." },
      { s: "Yunus's bank for the poor.", o: ["Grameen Bank model", "RBI", "Moneylender", "Barter"], a: 0, c: "shg", d: "C", why: "<b>Grameen</b>." }
    ],
    match: [
      { title: "Drag each clue onto its concept.", pairs: [["Pots for rice.", "Barter and the double coincidence of wants", "barter"], ["Go-between in exchange.", "Money as a medium of exchange", "medium"], ["Cheques and rupee notes.", "Modern forms of money", "forms"], ["Pledged house papers.", "Credit and terms of credit", "terms"], ["RBI vs moneylender.", "Formal and informal credit", "formal"], ["15–20 savers.", "Self help groups", "shg"]] }
    ],
    wrong: [
      { stmts: ["RBI issues currency notes.", "Rupees cannot be legally refused.", "Any trader may issue currency.", "Demand deposits are money."], a: 2, c: "forms", why: "Only the <b>RBI</b> can issue currency." },
      { stmts: ["Collateral is a guarantee.", "Land can be collateral.", "Collateral is the interest paid.", "Lenders may sell collateral on default."], a: 2, c: "terms", why: "Collateral is an <b>asset</b>, not interest." },
      { stmts: ["SHGs have 15–20 members.", "SHGs save regularly.", "SHG loans need land as collateral.", "Members decide repayment."], a: 2, c: "shg", why: "SHG loans need <b>no collateral</b>." }
    ],
    para: [
      { target: "Barter and the double coincidence of wants", c: "barter", sents: ["The village fair began at dawn.", "The weaver walked for hours looking for someone who had grain and also wanted cloth.", "Children rode a swing.", "Drums were beating."], a: 1, why: "<b>Double coincidence</b>." },
      { target: "Formal and informal credit", c: "formal", sents: ["The harvest was due next month.", "The trader lent money without papers but demanded half the crop as interest.", "Clouds gathered.", "A goat bleated."], a: 1, why: "<b>Informal credit</b>." },
      { target: "Self help groups", c: "shg", sents: ["The school bell rang.", "Every Sunday, eighteen women met under the neem tree to record their savings and approve small loans.", "A bus honked.", "Tea was served."], a: 1, why: "<b>SHG</b>." }
    ],
    explain: [
      { s: "Money replaced barter.", o: ["It removes the need for a double coincidence of wants", "It is heavier", "It grows on trees", "Barter was illegal"], a: 0, c: "medium", why: "<b>Medium of exchange</b>." },
      { s: "Banks lend most of their deposits.", o: ["Only a few depositors withdraw on any day", "They do not need cash", "RBI bans cash", "Deposits are fake"], a: 0, c: "banks", why: "<b>Small withdrawals</b>." },
      { s: "Poor households rely on moneylenders.", o: ["They lack collateral and documents for bank loans", "Moneylenders are cheaper", "Banks refuse everyone", "RBI forbids it"], a: 0, c: "formal", why: "<b>Barriers to formal credit</b>." },
      { s: "Banks lend to SHGs without collateral.", o: ["The group is responsible for repayment", "Banks like risk", "Members own land", "RBI pays the loan"], a: 0, c: "shg", why: "<b>Group guarantee</b>." }
    ]
  },
  anims: [
    { id: "a1", t: "From barter to money", icon: "🔄", scenes: [
      { k: "title", h: "Money and credit", sub: "Why money, and how credit works", say: "Money makes exchange easy, and credit lets people borrow against future income." },
      { k: "compare", h: "Barter vs money", left: { h: "Barter", items: ["Goods for goods", "Needs double coincidence", "Hard to match"] }, right: { h: "Money", items: ["Medium of exchange", "Measure of value", "Store of value"] }, say: "Barter needs a double coincidence of wants. Money removes that problem by acting as a medium of exchange." } ] },
    { id: "a2", t: "How banks work", icon: "🏦", scenes: [
      { k: "flow", h: "Deposits become loans", items: [{ t: "Depositors", s: "Earn interest" }, { t: "Bank", s: "Keeps a small part as cash" }, { t: "Borrowers", s: "Pay higher interest" }], say: "People deposit money in banks, banks keep a small part as cash and lend the rest, charging more interest on loans than they pay on deposits." },
      { k: "bars", h: "Interest on ₹1,00,000 (invented)", items: [{ t: "Earned from borrower (10%)", v: 100, l: "₹10,000", c: "var(--green)" }, { t: "Paid to depositor (5%)", v: 50, l: "₹5,000", c: "var(--orange)" }, { t: "Bank keeps", v: 50, l: "₹5,000", c: "var(--cyan)" }], say: "If a bank charges ten percent on a loan and pays five percent on deposits, it keeps the difference as income." } ] },
    { id: "a3", t: "Credit's two faces", icon: "📜", scenes: [
      { k: "compare", h: "Credit can help or hurt", left: { h: "Helps", items: ["Buy raw materials", "Complete orders", "Repay and profit"] }, right: { h: "Hurts", items: ["High interest", "Crop or business fails", "Debt trap, land sold"] }, say: "Credit can help a producer grow, but high interest and failure can push a borrower into a debt trap." },
      { k: "bullets", h: "Terms of credit", items: [{ i: "%", t: "Interest rate" }, { i: "🏠", t: "Collateral" }, { i: "📄", t: "Documentation" }, { i: "🔁", t: "Mode of repayment" }], say: "Every loan has terms: the interest rate, collateral, documentation and mode of repayment." } ] },
    { id: "a4", t: "Formal vs informal", icon: "⚖️", scenes: [
      { k: "compare", h: "Who lends?", left: { h: "Formal", items: ["Banks, cooperatives", "Supervised by RBI", "Lower interest"] }, right: { h: "Informal", items: ["Moneylenders, traders", "No supervision", "Much higher interest"] }, say: "Formal lenders are supervised by the RBI and charge less; informal lenders are unsupervised and usually charge much more." } ] },
    { id: "a5", t: "Self help groups", icon: "🤝", scenes: [
      { k: "flow", h: "The SHG path", items: [{ t: "Form a group", s: "15–20 members" }, { t: "Save regularly" }, { t: "Lend within group" }, { t: "Bank loan", s: "No collateral" }], say: "SHGs of fifteen to twenty members save regularly, lend among themselves, and after a year or two get bank loans without collateral." },
      { k: "quote", h: "Credit for the poor,<br>guaranteed by the group.", icon: "🌱", say: "Self help groups help the rural poor, especially women, become financially self-reliant." } ] }
  ]
});
