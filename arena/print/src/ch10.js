/* Printable packs · Class XII BST · Ch 10 Financial Markets. Original cases. */
module.exports = ({ T }) => ({
num: "10", title: "Financial Markets",
passMeta: "Free printable CBSE Class XII Business Studies Chapter 10 Financial Markets pack for students who find BST hard: SEBI functions, money vs capital market, stock exchange functions and primary vs secondary market as clue-word tables, solved case studies including 6-mark cases, and practice cases.",
topMeta: "Free printable CBSE Class XII Business Studies Chapter 10 Financial Markets pack for students aiming at full marks: SEBI function classification, money market instruments, trading procedure, 1-mark traps, HOTS cases with answer key.",
passCard: "For students who find BST hard: about 5 pages. SEBI functions, money vs capital market, stock exchange functions and primary vs secondary market as clue-word tables, solved case studies (incl. a 6-mark case), practice cases and MCQs. Free to view, print and download as PDF.",
topCard: "For full marks: marking-scheme keywords, SEBI functions sorted, money market instruments, trading procedure, trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "Most questions here come from <b>4 topics</b>: SEBI's functions, Money market vs capital market, Functions of a stock exchange, and Primary vs secondary market (with demat). Learn the <b>clue words</b>.",
  topics: [
    { h: "SEBI's functions", html: T(["If the case says…", "Function", "Type"], [
        ["\"stopped fraud, unfair trade practices\"", "Prohibiting fraudulent and unfair trade practices", "Protective"],
        ["\"punished a director who traded using secret company news\"", "Controlling insider trading", "Protective"],
        ["\"investor education, awareness\"", "Steps for investor protection / education", "Protective"],
        ["\"code of conduct, fair practices\"", "Promoting fair practices", "Protective"],
        ["\"brokers, merchant bankers must register\"", "Registration of intermediaries", "Regulatory"],
        ["\"rules for mutual funds, takeovers\"", "Regulating mutual funds / takeover bids", "Regulatory"],
        ["\"inspection and audit of stock exchanges\"", "Conducting inquiries and audits", "Regulatory"],
        ["\"collects fees\"", "Levying fees", "Regulatory"],
        ["\"training of intermediaries\"", "Training", "Developmental"],
        ["\"research and publishing information\"", "Research", "Developmental"],
        ["\"allowed internet trading / flexible approach\"", "Flexible and adaptable approach", "Developmental"]
      ]) },
    { h: "Money market vs capital market", html: T(["Basis", "Money market", "Capital market"], [
        ["Duration", "Short term (up to 1 year)", "Medium and long term"],
        ["Instruments", "Treasury bills, commercial paper, call money, certificate of deposit, commercial bills", "Shares, debentures, bonds"],
        ["Participants", "Mostly banks, RBI, financial institutions", "Individuals, companies, institutions"],
        ["Investment outlay", "Large amounts", "Small amounts possible"],
        ["Liquidity", "Highly liquid", "Less liquid"],
        ["Safety", "Safer", "Riskier"],
        ["Expected return", "Lower", "Higher"]
      ]) },
    { h: "Functions of a stock exchange", html: T(["If the case says…", "Function"], [
        ["\"can sell shares any time and get cash\"", "Providing liquidity and marketability"],
        ["\"price decided by demand and supply\"", "Pricing of securities"],
        ["\"trading under SEBI rules, safe\"", "Safety of transactions"],
        ["\"savings move to productive companies\"", "Contributes to economic growth"],
        ["\"more people now invest in shares\"", "Spreading equity cult"],
        ["\"buys and sells to profit from price changes, within rules\"", "Providing scope for speculation"]
      ]) },
    { h: "Primary vs secondary market; demat", html: '<div class="box"><p><b>Primary market</b> (new issue market): <b>new</b> securities are sold for the first time; company gets the money; creates capital. Methods: offer through prospectus, offer for sale, private placement, rights issue, e-IPO.</p><p><b>Secondary market</b> (stock exchange): <b>existing</b> securities are bought and sold among investors; company gets nothing; provides liquidity.</p><p><b>Demat</b> = holding shares in electronic form. Account is opened with a <b>Depository Participant (DP)</b>; India has two depositories: <b>NSDL and CDSL</b>.</p></div>' }
  ],
  facts: [
    "SEBI was set up in <b>1988</b> and got statutory powers in <b>1992</b>.",
    "A <b>treasury bill</b> is issued by RBI for the Government; it is a <b>zero-coupon</b> bond.",
    "<b>Call money</b> is borrowed for 1 to 15 days, mainly between banks.",
    "<b>Financial market</b> links savers and investors (<b>allocative function</b>).",
    "Money market instruments are <b>not traded</b> on stock exchanges."
  ],
  solved: [
    { t: "Solved 1 · SEBI", m: 3, c: "SEBI fined a director of Lumen Pharma who sold his shares a day before bad results were announced. It also made all stockbrokers register with it, and it runs training for market intermediaries.",
      q: "Identify the three functions and their type.",
      a: ["(i) <b>Controlling insider trading</b> (protective). <span class=\"mk\">(1)</span>", "(ii) <b>Registration of brokers</b> (regulatory). <span class=\"mk\">(1)</span>", "(iii) <b>Training of intermediaries</b> (developmental). <span class=\"mk\">(1)</span>"] },
    { t: "Solved 2 · Stock exchange", m: 3, c: "Leela bought shares of a cement company and sold them easily a year later at a price fixed by demand and supply on the exchange.",
      q: "Identify two functions of a stock exchange.",
      a: ["(i) <b>Providing liquidity and marketability</b>: “sold them easily”. <span class=\"mk\">(1½)</span>", "(ii) <b>Pricing of securities</b>: “price fixed by demand and supply”. <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Money market instrument", m: 3, c: "Apex Steel Ltd., a big company with a high credit rating, raised ₹50 crore for 90 days by issuing an unsecured promissory note to meet its working capital needs.",
      q: "Identify the instrument and state two features.",
      a: ["<b>Commercial paper</b>. <span class=\"mk\">(1)</span>", "Short-term (15 days to 1 year), unsecured promissory note; issued by large, creditworthy companies; transferable by endorsement; used for working capital. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Stock exchange (6-mark case)", m: 6, c: "Over the last ten years, more people in small towns have started investing in shares. Investors trust the exchange because trading follows strict SEBI rules. Savings collected this way reach growing companies that build factories. Some traders buy and sell to profit from price changes within the rules.",
      q: "Identify and explain four functions of a stock exchange highlighted.",
      a: ["<b>(i) Spreading equity cult</b>: “more people in small towns have started investing in shares”. <span class=\"mk\">(1½)</span>",
        "<b>(ii) Safety of transactions</b>: “trading follows strict SEBI rules”. <span class=\"mk\">(1½)</span>",
        "<b>(iii) Contributes to economic growth</b>: “savings … reach growing companies”. <span class=\"mk\">(1½)</span>",
        "<b>(iv) Providing scope for speculation</b>: “buy and sell to profit from price changes within the rules”. <span class=\"mk\">(1½)</span>"] }
  ],
  mcq: [
    "Training of intermediaries is a ___ function of SEBI: (a) protective (b) regulatory (c) developmental (d) none",
    "Which is a money market instrument? (a) Equity share (b) Debenture (c) Treasury bill (d) Bond",
    "New securities are sold in the: (a) secondary market (b) primary market (c) money market (d) call market",
    "Shares in electronic form are held through a: (a) depository (b) broker (c) RBI (d) merchant banker"
  ],
  practice: [
    { t: "P1 · SEBI", m: 3, c: "SEBI audited a stock exchange, published research on market trends and stopped a company from giving misleading ads about its shares. Identify the functions and their types.", n: 3 },
    { t: "P2 · Money vs capital market", m: 3, c: "Differentiate between money market and capital market on three bases.", n: 3 },
    { t: "P3 · Primary market", m: 3, c: "Zeal Ltd. offered new shares to its existing shareholders in proportion to their holding. Identify the method and the market.", n: 3 },
    { t: "P4 · Demat", m: 3, c: "Explain the meaning of a demat account and name two depositories in India.", n: 3 },
    { t: "P5 · SEBI (6-mark case)", m: 6, c: "SEBI registered a new mutual fund, collected fees from brokers, allowed internet trading, and acted against a group that was rigging share prices. It also runs a campaign to teach investors about risks.<br>Identify five functions and classify each as protective, regulatory or developmental.", n: 8 }
  ],
  key: [
    "<b>P1</b> Audit of stock exchanges (regulatory); Research and publishing information (developmental); Prohibiting fraudulent and unfair trade practices / misleading statements (protective).",
    "<b>P2</b> Any three: participants; instruments; investment outlay; duration; liquidity; safety; expected return.",
    "<b>P3</b> Rights issue; primary market.",
    "<b>P4</b> Demat: holding securities in electronic form, opened with a depository participant. Depositories: NSDL and CDSL.",
    "<b>P5</b> Registering mutual fund (regulatory); levying fees (regulatory); internet trading, flexible approach (developmental); action against price rigging, unfair trade practices (protective); investor education (protective).",
    "<b>MCQs</b> 1 (c) · 2 (c) · 3 (b) · 4 (a)"
  ]
},
top: {
  weights: [
    ["SEBI: objectives and functions (protective, regulatory, developmental)", "★★★", "Putting training/research under protective"],
    ["Money market vs capital market; instruments", "★★★", "Saying capital market is safer; mixing CP and CD"],
    ["Stock exchange functions; trading procedure", "★★★", "Missing \"liquidity and marketability\" together"],
    ["Primary vs secondary market; methods of floatation", "★★", "Calling a rights issue a private placement"],
    ["Depository, DP, demat", "★★", "Saying the broker holds demat shares"]
  ],
  weightNote: "Based on the 2026 board questions (EduRev), the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern since 2015.",
  defs: [
    "<b>Financial market:</b> a market for the <b>creation and exchange of financial assets</b>; it mobilises savings and channels them into the most productive uses (<b>allocative function</b>).",
    "<b>Functions of financial market:</b> mobilisation of savings · facilitating price discovery · providing liquidity · reducing cost of transactions.",
    "<b>Money market:</b> market for <b>short-term funds</b> (up to one year). Instruments: <b>treasury bill</b> (RBI for Government, zero-coupon), <b>commercial paper</b> (unsecured promissory note, 15 days–1 year), <b>call money</b> (1–15 days, inter-bank), <b>certificate of deposit</b> (banks, unsecured, bearer), <b>commercial bill</b> (bill of exchange for trade credit).",
    "<b>Capital market:</b> market for <b>medium and long-term funds</b>; primary and secondary.",
    "<b>Stock exchange:</b> an institution that provides a platform for <b>buying and selling of existing securities</b>.",
    "<b>SEBI objectives:</b> protect investors' interests · promote development of the securities market · regulate the market."
  ],
  traps: [
    ["Money market instruments are traded on stock exchanges.", "<b>False.</b> Stock exchanges deal in capital market securities."],
    ["Capital market instruments are safer than money market instruments.", "<b>False.</b> Money market is safer."],
    ["Training of intermediaries is a protective function.", "<b>False.</b> It is <b>developmental</b>."],
    ["Registration of brokers is a developmental function.", "<b>False.</b> It is <b>regulatory</b>."],
    ["In the secondary market, the company receives the money.", "<b>False.</b> Money goes to the selling investor."],
    ["Commercial paper is a secured instrument.", "<b>False.</b> It is <b>unsecured</b>."],
    ["A treasury bill pays regular interest.", "<b>False.</b> It is a <b>zero-coupon</b> bond (issued at discount)."],
    ["Primary and secondary markets compete with each other.", "<b>False.</b> They are <b>complementary</b>."]
  ],
  extra: [
    { h: "Screen-based trading procedure", html: '<div class="box"><p><span class="code">Select broker → Open demat account (with a DP) → Place order → Execute order → Issue contract note → Settlement</span></p><p>Settlement: NCERT shows <b>T+2</b>; Indian exchanges moved to <b>T+1</b> settlement in 2023. Write as your teacher advises; quote the NCERT figure if unsure.</p><p><b>Primary vs secondary:</b> new vs existing securities · company gets money vs investors get money · creates capital vs provides liquidity · no fixed place vs a stock exchange.</p></div>' }
  ],
  bad: "SEBI protects investors by stopping fraud.",
  good: "<b>Protective function: prohibiting fraudulent and unfair trade practices</b>: “acted against a group rigging share prices”. SEBI bans misleading statements, price rigging and manipulation to protect investors' interests.",
  keywords: "creation and exchange of financial assets · allocative function · mobilisation of savings · price discovery · liquidity · reducing cost of transactions · short-term funds · treasury bill · zero-coupon · commercial paper · call money · certificate of deposit · commercial bill · new issue market · offer through prospectus · offer for sale · private placement · rights issue · e-IPO · liquidity and marketability · equity cult · speculation · depository participant · NSDL · CDSL · protective, regulatory, developmental · insider trading.",
  hots: [
    { t: "H1 · Which instrument?", m: 4, c: "(i) A bank needs ₹200 crore overnight to meet its cash reserve requirement. (ii) The Government needs funds for 91 days. (iii) A seller who sold goods on credit wants cash before the due date. (iv) A bank wants to raise funds by issuing an unsecured, transferable deposit instrument.",
      q: "Name the money market instrument in each.",
      a: ["(i) <b>Call money</b>; (ii) <b>Treasury bill</b>; (iii) <b>Commercial bill</b> (discounted with a bank); (iv) <b>Certificate of deposit</b>. <span class=\"mk\">(1 × 4)</span>"] },
    { t: "H2 · Primary market methods", m: 3, c: "(i) Trident Ltd. sold shares to 40 institutional investors without a public issue. (ii) Delta Ltd. sold its whole issue to a bank, which then sold it to the public at a higher price. (iii) Cosmos Ltd. sold new shares to the public through an online system of the stock exchange.",
      q: "Identify the method in each.",
      a: ["(i) <b>Private placement</b>; (ii) <b>Offer for sale</b>; (iii) <b>e-IPO</b>. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "H3 · SEBI's three objectives", m: 3, c: "A new investor asks why SEBI is needed. Explain using its three objectives.",
      a: ["<b>Protect investors' interests</b> (against fraud, insider trading); <b>promote development</b> of the securities market (training, research, new trading methods); <b>regulate</b> the market (registration, codes for intermediaries) so that it works fairly. <span class=\"mk\">(3)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the functions of a stock exchange.", n: 9 },
    { t: "T2 · Trading procedure", m: 4, c: "Explain the steps of screen-based trading.", n: 6 },
    { t: "T3 · Financial market functions", m: 3, c: "Explain three functions of the financial market.", n: 4 },
    { t: "T4 · A-R", m: 1, c: "Assertion (A): Money market instruments are safer than capital market instruments. Reason (R): Money market instruments have short maturity and are issued by financially sound institutions. (a) both true, R explains A (b) both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Which is NOT?", m: 1, c: "Which is NOT a developmental function of SEBI? (a) Training intermediaries (b) Research (c) Controlling insider trading (d) Flexible approach" }
  ],
  key: [
    "<b>T1</b> Providing liquidity and marketability; pricing of securities; safety of transactions; contributes to economic growth; spreading equity cult; providing scope for speculation.",
    "<b>T2</b> Selection of broker; opening demat account; placing the order; executing the order; issue of contract note; settlement (delivery of shares and payment).",
    "<b>T3</b> Mobilisation of savings and channelising them; facilitating price discovery; providing liquidity; reducing cost of transactions.",
    "<b>T4</b> (a).",
    "<b>T5</b> (c) (protective)."
  ]
}
});
