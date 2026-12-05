/* Printable packs · Class XI BST · Ch 14 International Business. Original cases. */
module.exports = ({ T }) => ({
num: "14", cls: "XI", title: "International Business",
passMeta: "Free printable CBSE Class XI Business Studies International Business pack for weak students: modes of entry, export and import procedure, documents, WTO, with solved and practice cases.",
topMeta: "Free printable CBSE Class XI Business Studies International Business pack for full marks: international vs domestic business, modes of entry compared, export and import documents, export promotion, WTO, traps and HOTS cases with answer key.",
passCard: "For students who find BST hard: about 5 pages. Modes of entry, export and import steps, key documents and the WTO as clue tables, solved cases (incl. a 6-mark case), MCQs and practice. Free to view, print and download as PDF.",
topCard: "For full marks: international vs domestic business, modes of entry compared, export and import documents, export promotion, WTO, a trap sheet, HOTS cases and a practice set with answer key. Free to view, print and download as PDF.",
pass: {
  pages: 5,
  lead: "Questions here ask you to <b>identify the mode of entry</b>, name the <b>document</b> used at a step, or explain the <b>export/import procedure</b>. Learn the clue tables.",
  topics: [
    { h: "Modes of entry", html: T(["If the case says…", "Mode"], [
        ["\"sells its goods to buyers abroad\"", "Exporting"],
        ["\"lets a foreign firm use its patent for a royalty\"", "Licensing"],
        ["\"lets a foreign firm use its brand and business system for a fee\"", "Franchising"],
        ["\"foreign firm makes goods for it under its brand\"", "Contract manufacturing"],
        ["\"sets up a company abroad with a local partner\"", "Joint venture"],
        ["\"owns 100% of a company abroad\"", "Wholly owned subsidiary"]
      ]) },
    { h: "Export procedure (key steps)", html: T(["Step", "Document / action"], [
        ["Receive enquiry and order", "Proforma invoice; indent"],
        ["Check buyer's creditworthiness", "<b>Letter of credit</b> from buyer's bank"],
        ["Get licence and IEC", "Import Export Code (IEC) from DGFT; register with EPC"],
        ["Pre-shipment finance and goods ready", "Packing credit"],
        ["Inspection and certificate of origin", "Certificate of origin"],
        ["Reserve shipping space", "Shipping order"],
        ["Customs clearance", "<b>Shipping bill</b>"],
        ["Goods on ship", "<b>Mate's receipt</b> → <b>bill of lading</b>"],
        ["Get payment", "Bill of exchange, through banks"]
      ]) },
    { h: "Import procedure (key steps)", html: T(["Step", "Document / action"], [
        ["Trade enquiry", "Quotation"],
        ["Get IEC / licence", "IEC number"],
        ["Get foreign exchange", "Apply to bank"],
        ["Place order", "Indent"],
        ["Arrange finance; letter of credit", "Letter of credit"],
        ["Receive shipment advice", "Shipment advice"],
        ["Retire documents", "Pay or accept the bill of exchange"],
        ["Customs clearance", "<b>Bill of entry</b>"]
      ]) },
    { h: "WTO and export promotion", html: T(["Item", "Key point"], [
        ["WTO", "Set up 1 Jan 1995, replaced GATT; Geneva; rules-based trade"],
        ["Export promotion councils", "Promote exports of specific products"],
        ["SEZs and EOUs", "Duty-free inputs, tax benefits to boost exports"],
        ["Duty drawback", "Refund of duties on inputs used for exports"]
      ]) }
  ],
  facts: [
    "<b>International business</b> = business across national borders: trade, services, investment.",
    "<b>Shipping bill</b> is for <b>exports</b>; <b>bill of entry</b> is for <b>imports</b>.",
    "<b>Bill of lading</b>: issued by the shipping company; a document of title.",
    "<b>Letter of credit</b>: the buyer's bank guarantees payment to the exporter.",
    "<b>IEC</b> is a 10-digit code from <b>DGFT</b>, needed to export or import."
  ],
  solved: [
    { t: "Solved 1 · Mode of entry", m: 3, c: "An Indian pizza brand lets a firm in Dubai use its name, recipes and store design for a fee and royalty.",
      q: "Identify the mode and two benefits.",
      a: ["<b>Franchising</b>. <span class=\"mk\">(1)</span>", "Quick expansion with <b>little investment</b>; low risk; earns fees/royalty. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 2 · Document", m: 3, c: "Goods are loaded onto a ship. The captain gives a receipt; later the shipping company issues a document of title.",
      q: "Name the two documents.",
      a: ["<b>Mate's receipt</b> (by the captain/officer) <span class=\"mk\">(1½)</span>", "then <b>bill of lading</b> (by the shipping company). <span class=\"mk\">(1½)</span>"] },
    { t: "Solved 3 · Letter of credit", m: 3, c: "An exporter in Surat won't ship until the buyer's bank in Germany guarantees payment.",
      q: "Which document does he need? Explain.",
      a: ["<b>Letter of credit</b>. <span class=\"mk\">(1)</span>", "The importer's bank promises to pay the exporter's bills up to a set amount if the terms are met, removing the risk of non-payment. <span class=\"mk\">(2)</span>"] },
    { t: "Solved 4 · Licensing vs JV (6 marks)", m: 6, c: "Firm X lets a Brazilian firm use its patented process for a royalty. Firm Y forms a new company in Brazil with a local partner, sharing capital and control.",
      q: "Identify each mode and give two merits and one limitation of each.",
      a: ["X: <b>licensing</b>. Merits: little investment; low risk. Limitation: licensee may become a competitor / leak of secrets. <span class=\"mk\">(3)</span>",
        "Y: <b>joint venture</b>. Merits: shared cost and risk; local partner's knowledge. Limitation: conflicts between partners / shared profits. <span class=\"mk\">(3)</span>"] }
  ],
  mcq: [
    "The document for customs clearance of exports is the: (a) bill of entry (b) shipping bill (c) indent (d) bill of lading",
    "The WTO was set up in: (a) 1948 (b) 1991 (c) 1995 (d) 2001",
    "A firm owning 100% of its foreign unit is a: (a) joint venture (b) wholly owned subsidiary (c) franchise (d) licence",
    "The IEC number is issued by: (a) RBI (b) DGFT (c) SEBI (d) customs"
  ],
  practice: [
    { t: "P1 · Domestic vs international", m: 3, c: "State three differences between domestic and international business.", n: 4 },
    { t: "P2 · Contract manufacturing", m: 3, c: "Explain contract manufacturing with two merits.", n: 4 },
    { t: "P3 · Import documents", m: 3, c: "Explain the bill of entry, indent and shipment advice.", n: 4 },
    { t: "P4 · Benefits to nations", m: 3, c: "State three benefits of international business to a nation.", n: 4 },
    { t: "P5 · Export procedure (6 marks)", m: 6, c: "Explain any six steps of the export procedure.", n: 8 }
  ],
  key: [
    "<b>P1</b> Nationality of parties; currency; mobility of factors; risk; government restrictions; customers' diversity.",
    "<b>P2</b> A firm gets a foreign manufacturer to produce goods to its specifications under its brand. Merits: low investment, low cost, focus on marketing.",
    "<b>P3</b> Bill of entry: for customs clearance of imports. Indent: import order. Shipment advice: exporter informs the importer of shipment details.",
    "<b>P4</b> Earns forex; better use of resources; growth prospects and jobs; higher living standards.",
    "<b>P5</b> Enquiry and order; credit check (L/C); licence and IEC; pre-shipment finance; production and packing; inspection; certificate of origin; shipping space; customs (shipping bill); mate's receipt and bill of lading; payment.",
    "<b>MCQs</b> 1 (b) · 2 (c) · 3 (b) · 4 (b)"
  ]
},
top: {
  weights: [
    ["Export and import procedure with documents", "★★★", "Swapping shipping bill and bill of entry"],
    ["Modes of entry (cases)", "★★★", "Confusing licensing with franchising"],
    ["Domestic vs international business", "★★★", "Giving only 'different countries'"],
    ["WTO and export promotion", "★★", "Dating the WTO to 1948"],
    ["Benefits to nations and firms", "★★", "Not separating the two"]
  ],
  weightNote: "Class XI has no board exam; this follows the CBSE Class XI syllabus, school exam papers modelled on CBSE sample patterns, and NCERT exercises.",
  defs: [
    "<b>International business:</b> manufacturing and trade beyond national boundaries, including trade in goods, services, investment and technology.",
    "<b>Licensing:</b> a firm allows a foreign firm to use its patent, trademark or technology for a royalty.",
    "<b>Franchising:</b> a form of licensing for services in which the franchiser also provides its business system.",
    "<b>Bill of lading:</b> a document issued by the shipping company acknowledging receipt of goods; a document of title.",
    "<b>Letter of credit:</b> a guarantee by the importer's bank to pay the exporter's bills on meeting the terms."
  ],
  traps: [
    ["The shipping bill is used for imports.", "<b>False.</b> For exports; imports use the bill of entry."],
    ["Franchising applies mainly to services.", "<b>True.</b>"],
    ["The WTO replaced GATT in 1995.", "<b>True.</b>"],
    ["A wholly owned subsidiary has low risk.", "<b>False.</b> The parent bears all the risk."],
    ["The mate's receipt is issued by the shipping company.", "<b>False.</b> By the ship's captain/officer."],
    ["IEC is issued by DGFT.", "<b>True.</b>"],
    ["International business uses one currency.", "<b>False.</b> Many currencies."],
    ["Licensing needs heavy investment.", "<b>False.</b> Little investment."]
  ],
  extra: [
    { h: "Modes of entry: risk and control", html: T(["Mode", "Investment", "Control", "Risk"], [
        ["Exporting", "Low", "Low", "Low"],
        ["Licensing / franchising", "Low", "Low", "Low"],
        ["Contract manufacturing", "Low", "Medium", "Medium"],
        ["Joint venture", "Medium", "Shared", "Shared"],
        ["Wholly owned subsidiary", "High", "Full", "High"]
      ]) }
  ],
  bad: "Shipping bill is used when goods come into India.",
  good: "The <b>shipping bill</b> is the main document for <b>customs clearance of exports</b>; for imports the importer files a <b>bill of entry</b>.",
  keywords: "international business · exporting · licensing · franchising · contract manufacturing · joint venture · wholly owned subsidiary · IEC · DGFT · letter of credit · proforma invoice · indent · packing credit · certificate of origin · shipping bill · mate's receipt · bill of lading · bill of exchange · bill of entry · WTO · export promotion council · SEZ · duty drawback.",
  hots: [
    { t: "H1 · Three modes", m: 3, c: "(i) A shoe brand gets a Vietnamese factory to make shoes under its label. (ii) A coffee chain lets a Kenyan firm run outlets under its name and system. (iii) A pharma firm buys 100% of a German company.",
      q: "Identify each mode.",
      a: ["(i) <b>Contract manufacturing</b> (ii) <b>Franchising</b> (iii) <b>Wholly owned subsidiary</b>. <span class=\"mk\">(1 × 3)</span>"] },
    { t: "H2 · Document order", m: 4, c: "Arrange in order: bill of lading, shipping bill, letter of credit, mate's receipt.",
      q: "",
      a: ["<b>Letter of credit</b> → <b>shipping bill</b> → <b>mate's receipt</b> → <b>bill of lading</b>. <span class=\"mk\">(4)</span>"] },
    { t: "H3 · Why go abroad?", m: 4, c: "An Indian textile firm's home market is saturated.",
      q: "Give four benefits of international business to the firm.",
      a: ["<b>Prospects for higher profits</b>; <b>use of surplus capacity</b>; <b>growth prospects</b>; <b>way out of intense competition</b> at home; better business vision. <span class=\"mk\">(1 × 4)</span>"] }
  ],
  practice: [
    { t: "T1 · 6 marks", m: 6, c: "Explain the steps involved in importing goods.", n: 9 },
    { t: "T2 · Modes", m: 4, c: "Compare licensing and joint ventures on investment, control, risk and profit.", n: 6 },
    { t: "T3 · MCQ", m: 1, c: "Which document is a document of title to goods? (a) Shipping bill (b) Bill of lading (c) Indent (d) Proforma invoice" },
    { t: "T4 · Assertion–Reason", m: 1, c: "A: Exporters prefer a letter of credit. R: It guarantees payment by the importer's bank. (a) Both true, R explains A (b) Both true, R does not explain A (c) A true, R false (d) A false, R true" },
    { t: "T5 · WTO", m: 3, c: "State three functions of the WTO.", n: 4 }
  ],
  key: [
    "<b>T1</b> Trade enquiry; IEC/licence; forex; indent; letter of credit and finance; shipment advice; retiring documents; arrival; customs clearance (bill of entry) and release.",
    "<b>T2</b> Licensing: low investment, low control, low risk, royalty only. JV: shared investment, control, risk and profits.",
    "<b>T3</b> (b).",
    "<b>T4</b> (a).",
    "<b>T5</b> Administer trade agreements; forum for negotiations; settle disputes; review trade policies; help developing countries."
  ]
}
});
