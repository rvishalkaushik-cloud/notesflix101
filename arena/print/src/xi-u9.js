/* Printable packs · Class XI BST · Unit 9 Internal Trade. Original cases. */
module.exports = ({ T }) => ({
num: "9", unit: "Unit", cls: "XI", title: "Internal Trade",
passMeta: "Free printable CBSE Class XI Business Studies Internal Trade pack for weak students: wholesale and retail trade, services of wholesalers and retailers, types of retail, GST, with solved and practice cases.",
topMeta: "Free printable CBSE Class XI Business Studies Internal Trade pack for full marks: services to producers and consumers, itinerant and fixed-shop retailers, departmental stores vs chain stores, mail order, GST, traps and HOTS cases with answer key.",
passCard: "For students who find BST hard: about 4 pages. Wholesalers' and retailers' services, types of retail trade and GST as clue tables, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: services to producers and consumers, itinerant and fixed-shop retailers, departmental stores vs chain stores, mail order, GST, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 4,
  lead: "Most questions ask for the <b>services of wholesalers or retailers</b>, or to <b>identify the type of retailer</b>. Learn the clue tables.",
  topics: [
    { h: "Services of wholesalers", html: T(["To manufacturers", "To retailers"], [
        ["Large-scale production (bulk orders)", "Availability of goods"],
        ["Bearing risk (storing goods)", "Marketing support"],
        ["Financial help (cash payment)", "Credit facility"],
        ["Expert advice (market trends)", "Specialised knowledge"],
        ["Help in marketing", "Risk sharing (buy in small lots)"],
        ["Storage", ""]
      ]) },
    { h: "Services of retailers", html: T(["To manufacturers/wholesalers", "To consumers"], [
        ["Distribution of goods", "Regular availability"],
        ["Personal selling", "New product information"],
        ["Large-scale operations possible", "Convenience in buying"],
        ["Collecting market information", "Wide selection"],
        ["Help in promotion", "After-sales service, credit"]
      ]) },
    { h: "Identify the retailer", html: T(["If the case says…", "Type"], [
        ["\"sells at weekly village markets\"", "Itinerant · periodic market trader"],
        ["\"sells from a cart in the colony\"", "Itinerant · peddler / hawker"],
        ["\"fixed footpath stall\"", "Itinerant · street trader"],
        ["\"many departments under one roof, one management\"", "Departmental store"],
        ["\"many identical shops in different places, one owner\"", "Chain store (multiple shop)"],
        ["\"orders by post/online, delivered home\"", "Mail-order house"],
        ["\"coin or card machine sells drinks\"", "Automatic vending machine"]
      ]) },
    { h: "GST in brief", html: T(["Point", "Detail"], [
        ["Start", "1 July 2017"],
        ["Type", "Destination-based indirect tax"],
        ["Components", "CGST + SGST (within a state); IGST (between states)"],
        ["Benefit", "Removes cascading (tax on tax); one national market; input tax credit"]
      ]) }
  ],
  facts: [
    "<b>Internal trade</b> = buying and selling within a country; no customs duty.",
    "<b>Wholesale</b> = large quantities to retailers; <b>retail</b> = small quantities to consumers.",
    "<b>Itinerant traders</b> have no fixed place of business.",
    "<b>Departmental stores</b> are usually in city centres; <b>chain stores</b> in many localities.",
    "<b>Chambers of commerce</b> (e.g. FICCI, CII) promote trade."
  ],
  solved: [
    { t: "Solved 1 · Wholesaler", m: 3, c: "A wholesaler buys 10,000 shirts from a factory, stores them, pays cash, and sells to shops on 30 days' credit.",
      q: "State three services shown.",
      a: ["To manufacturer: <b>large-scale production</b> (bulk orders) and <b>financial help</b> (cash). To retailers: <b>credit facility</b>. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "Solved 2 · Type of retailer", m: 3, c: "Kamal sells vegetables from a cart going from street to street.",
      q: "Identify the type of retailer and two features.",
      a: ["<b>Itinerant retailer</b>: hawker/peddler. <span class=\"mk\">(1)</span>", "No fixed shop; small capital; sells everyday goods; serves at the customer's door. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 3 · GST", m: 3, c: "A trader in Pune sells goods to a buyer in Pune and another in Chennai.",
      q: "Which GST applies to each?",
      a: ["Pune to Pune: <b>CGST + SGST</b> (intra-state). <span class=\"mk\">(1½)</span>", "Pune to Chennai: <b>IGST</b> (inter-state). <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 4 · Departmental vs chain store (6 marks)", m: 6, c: "Store A sells clothes, groceries and electronics under one roof in a mall. Store B has 300 identical outlets across cities selling only shoes.",
      q: "Identify each and give four differences.",
      a: ["A: <b>departmental store</b>. B: <b>chain store</b>. <span class=\"mk\">(2)</span>",
        "Differences: location (central vs many localities); range (wide variety vs limited line); services (many, e.g. restaurants, vs few); prices (higher vs uniform and lower); credit (may give vs usually cash). <span class=\"mk\">(1 × 4)</span>"] }
  ],
  mcq: [
    "Which retailer has no fixed place of business? (a) Departmental store (b) Hawker (c) Chain store (d) Supermarket",
    "IGST applies to: (a) sales within a state (b) sales between states (c) exports only (d) services only",
    "Many departments under one roof and one management is a: (a) chain store (b) departmental store (c) mail-order house (d) street stall",
    "Which is a service of wholesalers to manufacturers? (a) Credit to consumers (b) Storage (c) After-sales service (d) Home delivery"
  ],
  practice: [
    { t: "P1 · Retailer services", m: 3, c: "State three services of retailers to consumers.", n: 4 },
    { t: "P2 · Itinerant", m: 3, c: "Explain three types of itinerant retailers.", n: 4 },
    { t: "P3 · Mail order", m: 3, c: "State three features of mail-order business.", n: 4 },
    { t: "P4 · GST", m: 3, c: "State three benefits of GST.", n: 4 },
    { t: "P5 · Wholesaler (6 marks)", m: 6, c: "Explain the services of wholesalers to manufacturers and to retailers (three each).", n: 8 }
  ],
  key: [
    "<b>P1</b> Regular availability; new product information; convenience; wide selection; after-sales service; credit.",
    "<b>P2</b> Peddlers/hawkers; periodic market traders; street traders; cheap-jacks.",
    "<b>P3</b> Orders by post/online; goods delivered home; no middlemen; wide reach; payment by VPP/advance; suits standardised goods.",
    "<b>P4</b> Removes cascading; one national market; input tax credit; better compliance; lower logistics costs.",
    "<b>P5</b> Manufacturers: large-scale production, risk bearing, finance, advice, marketing help, storage. Retailers: availability, marketing support, credit, specialised knowledge, risk sharing.",
    "<b>MCQs</b> 1 (b) · 2 (b) · 3 (b) · 4 (b)"
  ]
},
top: {
  weights: [
    ["Services of wholesalers and retailers", "★★★", "Mixing services to manufacturers and to consumers"],
    ["Types of retailers (cases)", "★★★", "Calling a chain store a departmental store"],
    ["Departmental vs chain store", "★★★", "Giving only one difference"],
    ["GST", "★★", "Saying IGST applies within a state"],
    ["Mail order, vending machines, chambers of commerce", "★★", "Vague answers"]
  ],
  weightNote: "Class XI has no board exam; this follows the CBSE Class XI syllabus, school exam papers modelled on CBSE sample patterns, and NCERT exercises.",
  defs: [
    "<b>Internal trade:</b> buying and selling of goods and services within the boundaries of a nation.",
    "<b>Wholesale trade:</b> buying in large quantities from producers and selling to retailers or industrial users.",
    "<b>Retail trade:</b> buying in small lots and selling to final consumers.",
    "<b>Departmental store:</b> a large establishment offering a wide variety of products in separate departments under one roof and management.",
    "<b>Chain store:</b> a network of retail shops owned by a manufacturer or middleman, with uniform appearance and prices."
  ],
  traps: [
    ["Internal trade attracts customs duty.", "<b>False.</b> No customs duty."],
    ["A hawker is a fixed-shop retailer.", "<b>False.</b> Itinerant."],
    ["IGST applies to inter-state sales.", "<b>True.</b>"],
    ["Chain stores sell a wide variety of unrelated goods.", "<b>False.</b> A limited line."],
    ["Departmental stores are usually in central locations.", "<b>True.</b>"],
    ["Retailers help manufacturers by collecting market information.", "<b>True.</b>"],
    ["GST came into force in 2016.", "<b>False.</b> 1 July 2017."],
    ["Wholesalers give credit facility to retailers.", "<b>True.</b>"]
  ],
  extra: [
    { h: "Fixed-shop retailers", html: T(["Small-scale", "Large-scale"], [
        ["General stores", "Departmental stores"],
        ["Speciality shops", "Chain stores (multiple shops)"],
        ["Street-stall holders", "Mail-order houses"],
        ["Second-hand goods shops", "Consumer cooperative stores; supermarkets"]
      ]) }
  ],
  bad: "Wholesalers help retailers by producing goods.",
  good: "Wholesalers help retailers by ensuring <b>availability</b> of goods, <b>credit facility</b>, <b>marketing support</b> and <b>risk sharing</b> (retailers can buy small lots).",
  keywords: "internal trade · wholesale · retail · services to manufacturers · services to retailers · services to consumers · itinerant · peddler · periodic market · street trader · fixed shop · general store · speciality shop · departmental store · chain store · mail order · vending machine · GST · CGST · SGST · IGST · input tax credit.",
  hots: [
    { t: "H1 · Four retailers", m: 4, c: "(i) A cart selling fruit door to door (ii) A shop selling only sports goods (iii) A machine selling coffee at an airport (iv) A seller at the Tuesday village market.",
      q: "Identify each.",
      a: ["(i) <b>Hawker/peddler</b> (ii) <b>Speciality shop</b> (iii) <b>Automatic vending machine</b> (iv) <b>Periodic market trader</b>. <span class=\"mk\">(1 × 4)</span>"] },
    { t: "H2 · Why not skip the wholesaler?", m: 3, c: "A factory owner wants to sell directly to 5,000 small shops.",
      q: "Give three reasons a wholesaler might still help.",
      a: ["Wholesaler takes <b>bulk orders</b> and pays cash; <b>stores</b> goods and bears risk; reaches many retailers and gives market <b>advice</b>. <span class=\"mk\">(3)</span>"] },
    { t: "H3 · Mail order limits", m: 4, c: "A mail-order firm wants to sell fresh fish and handmade sarees.",
      q: "Which suits mail order? Explain two limitations of mail order.",
      a: ["Sarees can be described and shipped; fresh fish is perishable and unsuitable. <span class=\"mk\">(2)</span>", "Limitations: no personal contact or inspection; delays in delivery / heavy reliance on post and ads; no credit. <span class=\"mk\">(2)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Distinguish between departmental stores and chain stores on any six bases.", n: 9 },
    { t: "T2 · Retailer services", m: 4, c: "Explain the services of retailers to manufacturers and wholesalers.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "A store with uniform shops in many cities selling only one line is a: (a) departmental store (b) chain store (c) general store (d) hawker" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: GST removes cascading of taxes. R: Input tax credit is available at each stage. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · Itinerant", m: 3, c: "State three features of itinerant traders.", n: 4 }
  ],
  key: [
    "<b>T1</b> Location; range of products; services; prices; credit; flexibility; customer appeal.",
    "<b>T2</b> Distribution; personal selling; large-scale operations; market information; promotion.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> No fixed place; small capital; daily-use goods; customer service at the doorstep."
  ]
}
});
