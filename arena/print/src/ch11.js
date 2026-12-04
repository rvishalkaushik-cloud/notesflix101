/* Printable packs · Class XII BST · Ch 11 Marketing Management. Original cases; no real brands. */
module.exports = ({ T }) => ({
num: "11", title: "Marketing",
passMeta: "Free printable CBSE Class XII Business Studies Chapter 11 Marketing pack for students who find BST hard: marketing philosophies, marketing mix and physical distribution, price factors, branding/packaging/labelling as clue-word tables, solved case studies including 6-mark cases, and practice cases.",
topMeta: "Free printable CBSE Class XII Business Studies Chapter 11 Marketing pack for students aiming at full marks: philosophies compared, promotion mix, levels of packaging, functions of labelling, 1-mark traps, HOTS cases with answer key.",
passCard: "For students who find BST hard: about 5 pages. Marketing philosophies, marketing mix and physical distribution, price factors, and branding/packaging/labelling as clue-word tables, solved case studies (incl. a 6-mark case), practice cases and MCQs. Free to view, print and download as PDF.",
topCard: "For full marks: marking-scheme keywords, philosophies compared, promotion mix, packaging levels and labelling functions, trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "Marketing carries many marks. Most questions come from <b>4 topics</b>: Marketing philosophies, Marketing mix and physical distribution, Factors affecting price, and Branding/packaging/labelling. Learn the <b>clue words</b>.",
  topics: [
    { h: "Marketing philosophies", html: T(["If the case says…", "Philosophy"], [
        ["\"make it cheap and available everywhere\"", "Production concept"],
        ["\"keep improving quality and features\"", "Product concept"],
        ["\"aggressive selling, heavy promotion to push sales\"", "Selling concept"],
        ["\"find out what customers need, then make it\"", "Marketing concept"],
        ["\"customer satisfaction <b>plus</b> welfare of society / environment\"", "Societal marketing concept"]
      ]) },
    { h: "Marketing mix (4 Ps) and physical distribution", html: '<div class="box"><p><b>Product</b> (what we sell, with brand, package, label) · <b>Price</b> (amount paid) · <b>Place</b> (physical distribution: getting it to buyers) · <b>Promotion</b> (informing and persuading buyers).</p>\n  ' + T(["If the case says…", "Component of physical distribution"], [
        ["\"orders received, checked and sent quickly\"", "Order processing"],
        ["\"trucks carry goods to dealers\"", "Transportation"],
        ["\"stored in godowns near markets\"", "Warehousing"],
        ["\"keeps just enough stock, not too much\"", "Inventory control"]
      ]) + '\n  <p><b>Channels:</b> <b>zero level</b> (direct: maker → customer) · <b>one level</b> (maker → retailer → customer) · <b>two level</b> (maker → wholesaler → retailer → customer) · <b>three level</b> (maker → agent → wholesaler → retailer → customer).</p></div>' },
    { h: "Factors affecting price", html: T(["If the case says…", "Factor"], [
        ["\"cost of making the product went up\"", "Product cost"],
        ["\"customers find it very useful, demand is high\"", "Utility and demand"],
        ["\"many rivals sell similar products\"", "Extent of competition"],
        ["\"government fixed the maximum price of medicines\"", "Government and legal regulations"],
        ["\"wants to capture a big share of the market / survive / be seen as premium\"", "Pricing objectives"],
        ["\"free home delivery, long warranty, attractive packaging\"", "Marketing methods used"]
      ]) },
    { h: "Branding, packaging and labelling", html: T(["Term", "Meaning / clue"], [
        ["Brand name", "the part that can be <b>spoken</b> (a word)"],
        ["Brand mark", "the part that can be <b>seen but not spoken</b> (a symbol, colour, design)"],
        ["Trademark", "a brand or part of it given <b>legal protection</b> (registered)"],
        ["Packaging levels", "<b>primary</b> (touches the product, e.g. tube) · <b>secondary</b> (extra layer, e.g. box) · <b>transportation</b> (for storage and transport, e.g. carton)"],
        ["Functions of labelling", "describe the product and its contents · identify the product/brand · grade the product · help in promotion · give information required by law"]
      ]) }
  ],
  facts: [
    "Promotion mix: <b>advertising</b> (paid, impersonal) · <b>personal selling</b> (face to face) · <b>sales promotion</b> (short-term offers) · <b>public relations</b> (goodwill).",
    "<b>Customer support services</b> = after-sales service, complaint handling, credit, maintenance.",
    "<b>Standardisation</b> = fixed standards of quality; <b>grading</b> = sorting products into classes by quality.",
    "<b>Marketing</b> is wider than <b>selling</b>: it starts before production and continues after sale.",
    "Packaging matters because of <b>health and sanitation</b>, <b>self-service</b> stores, <b>product differentiation</b> and <b>innovation</b>."
  ],
  solved: [
    { t: "Solved 1 · Philosophy", m: 3, c: "Before launching a new juice, Fresh Fields Ltd. surveyed customers about flavours and price. It also chose recyclable bottles and pledged part of its profit to clean rivers.",
      q: "Identify and explain the marketing philosophy.",
      a: ["<b>Societal marketing concept</b>: it focuses on customer needs (“surveyed customers about flavours and price”) <b>and</b> on the long-term welfare of society (“recyclable bottles … clean rivers”). <span class=\"mk\">(3)</span>"] },
    { t: "Solved 2 · Physical distribution", m: 3, c: "Swift Tiles received online orders from dealers, checked them and sent them out within a day. It kept stock in godowns in four cities and used its own trucks.",
      q: "Identify three components of physical distribution.",
      a: ["(i) <b>Order processing</b>: “checked them and sent them out within a day”. <span class=\"mk\">(1)</span>", "(ii) <b>Warehousing</b>: “godowns in four cities”. <span class=\"mk\">(1)</span>", "(iii) <b>Transportation</b>: “used its own trucks”. <span class=\"mk\">(1)</span>"] },
    { t: "Solved 3 · Packaging", m: 3, c: "A face cream comes in a jar, which is placed in a printed cardboard box. Forty such boxes are packed in a large carton for delivery.",
      q: "Identify the three levels of packaging.",
      a: ["<b>Primary package</b>: the jar (immediate container). <b>Secondary package</b>: the printed box (extra layer of protection). <b>Transportation package</b>: the large carton (for storage and transport). <span class=\"mk\">(1 × 3)</span>"] },
    { t: "Solved 4 · Price (6-mark case)", m: 6, c: "Kiran Motors is launching an electric scooter. Battery costs are high. Many young buyers find it useful and demand is strong. Three rivals sell similar scooters. The company wants to be known for top quality, and it offers a five-year free service plan.",
      q: "Identify and explain five factors affecting the price of the scooter.",
      a: ["<b>(i) Product cost</b>: “battery costs are high”. Price must cover cost. <span class=\"mk\">(1)</span>",
        "<b>(ii) Utility and demand</b>: “find it useful and demand is strong” → a higher price is possible. <span class=\"mk\">(1)</span>",
        "<b>(iii) Extent of competition</b>: “three rivals sell similar scooters” → price must be competitive. <span class=\"mk\">(1)</span>",
        "<b>(iv) Pricing objective (quality leadership)</b>: “known for top quality” → a higher price. <span class=\"mk\">(1)</span>",
        "<b>(v) Marketing methods used</b>: “five-year free service plan” → can charge more. <span class=\"mk\">(1)</span>", "Explanation of the direction of each factor. <span class=\"mk\">(1)</span>"] }
  ],
  mcq: [
    "A symbol of a brand that can be seen but not spoken is a: (a) brand name (b) brand mark (c) trademark (d) label",
    "“Push the product through aggressive selling” is the: (a) product concept (b) selling concept (c) marketing concept (d) societal concept",
    "Keeping just the right level of stock is: (a) warehousing (b) inventory control (c) order processing (d) transportation",
    "A toothpaste tube is a: (a) primary package (b) secondary package (c) transportation package (d) label"
  ],
  practice: [
    { t: "P1 · Philosophy", m: 3, c: "Neon Bulbs Ltd. makes bulbs in huge numbers at low cost and sells them in every corner shop. Identify the philosophy and explain it.", n: 3 },
    { t: "P2 · Labelling", m: 3, c: "A biscuit pack shows its ingredients, the maker's name, the price, the expiry date and “New! Now with more fibre”. Identify three functions of labelling.", n: 3 },
    { t: "P3 · Promotion", m: 3, c: "A paint company (i) runs TV ads, (ii) gives 10% extra paint free for a month, (iii) sponsors a city marathon to build goodwill. Identify the promotion tools.", n: 3 },
    { t: "P4 · Channels", m: 3, c: "A farmer sells vegetables directly to buyers at his farm, while a shoe company sells through wholesalers and retailers. Identify the channel level in each.", n: 3 },
    { t: "P5 · Marketing mix (6-mark case)", m: 6, c: "Sunrise Foods launched a millet snack in a resealable pouch with a catchy brand name. It priced it lower than rivals, sold it through supermarkets and online, and ran ads on social media with a free-sample campaign.<br>Identify the four elements of the marketing mix and explain each with a line from the case.", n: 8 }
  ],
  key: [
    "<b>P1</b> Production concept: focus on availability and affordability; mass production at low cost.",
    "<b>P2</b> Describes the product and its contents (ingredients); provides information required by law (price, expiry, maker's name); helps in promotion (“New! Now with more fibre”).",
    "<b>P3</b> (i) Advertising; (ii) Sales promotion; (iii) Public relations.",
    "<b>P4</b> Zero level (direct); two level (wholesaler, retailer).",
    "<b>P5</b> Product (millet snack, brand name, resealable pouch); Price (lower than rivals); Place (supermarkets and online); Promotion (social media ads, free samples).",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (a)"
  ]
},
top: {
  weights: [
    ["Marketing mix and physical distribution", "★★★", "Writing \"place\" without its components"],
    ["Factors affecting price", "★★★", "Missing \"pricing objectives\" with its type (survival, market share, quality leadership)"],
    ["Marketing philosophies", "★★★", "Swapping selling and marketing concepts; production vs product"],
    ["Functions of marketing; branding, packaging, labelling", "★★★", "Primary vs secondary package; brand mark vs trademark"],
    ["Promotion mix", "★★", "Calling free samples advertising"]
  ],
  weightNote: "Based on the 2024, 2025 and 2026 board papers (EduRev compilations), the 2025-26 and 2026-27 CBSE sample papers and the long-term pattern since 2015. Marketing is one of the highest-weight chapters.",
  defs: [
    "<b>Marketing:</b> a social process by which individuals and groups obtain what they <b>need and want</b> through <b>creating, offering and freely exchanging</b> products and services of value with others.",
    "<b>Marketing mix:</b> the set of <b>marketing tools</b> (product, price, place, promotion) that a firm uses to pursue its objectives in the target market.",
    "<b>Branding:</b> giving a <b>name, sign or symbol</b> to a product. <b>Packaging:</b> designing and producing the <b>container or wrapper</b>. <b>Labelling:</b> putting <b>identification marks</b> and information on the package.",
    "<b>Physical distribution:</b> activities to make goods available to customers at the <b>right place and time</b>: order processing, transportation, warehousing, inventory control.",
    "<b>Advertising:</b> the most commonly used <b>impersonal</b>, <b>paid</b> form of communication by an <b>identified sponsor</b>. <b>Personal selling:</b> <b>oral presentation</b> in a conversation with prospective customers.",
    "<b>Societal marketing concept:</b> customer satisfaction along with the <b>long-term welfare</b> of the customers and society."
  ],
  traps: [
    ["Selling concept focuses on customer needs.", "<b>False.</b> It focuses on <b>aggressive selling</b>; the marketing concept focuses on needs."],
    ["Production concept is about improving quality.", "<b>False.</b> That is the <b>product</b> concept; production = availability and affordability."],
    ["The jar of a face cream is a secondary package.", "<b>False.</b> It is <b>primary</b>."],
    ["A brand mark can be spoken.", "<b>False.</b> Brand <b>name</b> can be spoken; brand mark is a symbol."],
    ["Every brand is a trademark.", "<b>False.</b> Only a <b>legally registered</b> brand is a trademark."],
    ["Advertising is a personal form of promotion.", "<b>False.</b> It is <b>impersonal</b>."],
    ["Quality leadership as a pricing objective leads to a lower price.", "<b>False.</b> It leads to a <b>higher</b> price."],
    ["Marketing and selling mean the same.", "<b>False.</b> Selling is only a <b>part</b> of marketing."],
    ["Exchange needs only one party to offer something of value.", "<b>False.</b> <b>Each</b> party offers something of value."]
  ],
  extra: [
    { h: "Selling vs marketing concept", html: T(["Basis", "Selling", "Marketing"], [
        ["Focus", "Product, push sales", "Customer needs"],
        ["Starts", "After production", "Before production"],
        ["Means", "Aggressive selling and promotion", "Integrated marketing (4 Ps)"],
        ["Ends", "With sale", "After sale (customer satisfaction)"],
        ["Aim", "Profit through sales volume", "Profit through customer satisfaction"]
      ]) }
  ],
  bad: "Labelling helps the customer by giving information.",
  good: "<b>Provides information required by law</b>: “shows the price, the maker's name and the expiry date”. Labels must carry statutory information such as MRP, net weight and date of manufacture/expiry, so customers are protected.",
  keywords: "need and want · creating, offering and freely exchanging · exchange mechanism · production, product, selling, marketing, societal concepts · marketing mix · 4 Ps · brand name · brand mark · trademark · primary, secondary and transportation packaging · labelling functions · product cost · utility and demand · extent of competition · pricing objectives · marketing methods · order processing · warehousing · inventory control · channels of distribution · advertising · personal selling · sales promotion · public relations · customer support services.",
  hots: [
    { t: "H1 · Philosophy shift", m: 4, c: "Urban Shoes first made only one basic design cheaply. Later it kept adding better leather and stitching but sales stayed flat. It then hired salespeople to push sales hard. Finally it surveyed customers and made the styles they wanted.",
      q: "Identify the four philosophies in the order the company moved through them.",
      a: ["<b>Production concept</b> (cheap, one design) → <b>Product concept</b> (better leather, stitching) → <b>Selling concept</b> (push sales hard) → <b>Marketing concept</b> (surveyed customers). <span class=\"mk\">(1 × 4)</span>"] },
    { t: "H2 · Branding terms", m: 3, c: "A sports brand uses the word “Velocé”, a curved-arrow symbol, and has registered both with the government.",
      q: "Identify the brand name, brand mark and trademark.",
      a: ["<b>Brand name</b>: “Velocé” (can be spoken). <b>Brand mark</b>: the curved-arrow symbol (seen, not spoken). <b>Trademark</b>: the registered name and symbol (legal protection). <span class=\"mk\">(1 × 3)</span>"] },
    { t: "H3 · Marketing functions", m: 4, c: "Before launch, Prism Phones studied what students want in a phone, designed a model with a long-life battery, sorted phones into grades after quality checks, and set up service centres in every district.",
      q: "Identify four functions of marketing.",
      a: ["<b>Gathering and analysing market information</b>; <b>Product designing and development</b>; <b>Standardisation and grading</b>; <b>Customer support services</b>. <span class=\"mk\">(1 × 4)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the factors affecting the price of a product.", n: 9 },
    { t: "T2 · Physical distribution", m: 4, c: "Explain the four components of physical distribution.", n: 6 },
    { t: "T3 · Packaging", m: 3, c: "Explain three reasons why packaging has become important.", n: 4 },
    { t: "T4 · Statement I/II", m: 1, c: "Statement I: A trademark is a brand given legal protection. Statement II: Advertising is a personal form of communication. (a) Both true (b) Both false (c) I true, II false (d) I false, II true" },
    { t: "T5 · Which is NOT?", m: 1, c: "Which is NOT a component of physical distribution? (a) Order processing (b) Warehousing (c) Branding (d) Inventory control" }
  ],
  key: [
    "<b>T1</b> Product cost; utility and demand; extent of competition; government and legal regulations; pricing objectives (profit maximisation, market share, survival, quality leadership); marketing methods used.",
    "<b>T2</b> Order processing; transportation; warehousing; inventory control.",
    "<b>T3</b> Rising standards of health and sanitation; self-service outlets; innovational opportunities; product differentiation.",
    "<b>T4</b> (c).",
    "<b>T5</b> (c)."
  ]
}
});
