// Sample Paper Practice builder: writes samples/<slug>.json for samples.html.
//   NF_PASS="<pass key>" node _factory/tools/samples.js <source folder>        (run from the repo root)
// The source folder holds bst1-10.js, acc1-10.js, eco1-10.js, ent1.js, ent2.js (kept OUTSIDE the repo, so locked papers stay private;
// Vishal's copy is in the project files: build-kit/samples/src/).
// A paper with free:true is written in plain text. Any other paper is AES-GCM sealed with NF_PASS (the Pass key, the
// same key that vault/pass holds), so Pass holders and free-week students open it after Google sign-in.
// Without NF_PASS a locked paper's questions are left out (the page shows it as "coming soon"), so nothing private
// is ever committed in plain text.
"use strict";
const fs = require("fs"), path = require("path"), { webcrypto: c } = require("crypto");
const ROOT = process.cwd();
const SRC = path.resolve(process.argv[2] || "");
const PASS = process.env.NF_PASS || "";
// NF_ONLY="xii-acc,xii-eco" rebuilds just those subjects and keeps the others as they are in samples/index.json.
const ONLY = (process.env.NF_ONLY || "").split(",").map(x => x.trim()).filter(Boolean);
if (!process.argv[2] || !fs.existsSync(SRC)) { console.error("usage: node _factory/tools/samples.js <source folder>"); process.exit(1); }

const SUBJECTS = [
  { slug: "xii-bst", cls: "XII", subject: "Business Studies", code: "054", marks: 80, mins: 180,
    files: ["bst1.js", "bst2.js", "bst3.js", "bst4.js", "bst5.js", "bst6.js", "bst7.js", "bst8.js", "bst9.js", "bst10.js", "bst11.js", "bst12.js"],
    chapters: { ch01: "Nature and Significance of Management", ch02: "Principles of Management", ch03: "Business Environment", ch04: "Planning",
      ch05: "Organising", ch06: "Staffing", ch07: "Directing", ch08: "Controlling", ch09: "Financial Management", ch10: "Financial Markets",
      ch11: "Marketing Management", ch12: "Consumer Protection" },
    groups: [["Part A · Ch 1–3", ["ch01", "ch02", "ch03"], 16], ["Part A · Ch 4–5", ["ch04", "ch05"], 14], ["Part A · Ch 6–8", ["ch06", "ch07", "ch08"], 20],
      ["Part B · Ch 9–10", ["ch09", "ch10"], 15], ["Part B · Ch 11–12", ["ch11", "ch12"], 15]],
    sections: [{ name: "Questions 1–20", sub: "1 mark each · multiple-choice, assertion-reason and case-based", from: 1, to: 20 },
      { name: "Questions 21–24", sub: "3 marks each · about 50–75 words", from: 21, to: 24 },
      { name: "Questions 25–30", sub: "4 marks each · about 150 words", from: 25, to: 30 },
      { name: "Questions 31–34", sub: "6 marks each · about 200 words", from: 31, to: 34 }],
    rules: ["This question paper contains 34 questions. All questions are compulsory.", "Marks are indicated against each question.",
      "Answers should be brief and to the point.", "Answers to the questions carrying 3 marks may be about 50 to 75 words.",
      "Answers to the questions carrying 4 marks may be about 150 words.", "Answers to the questions carrying 6 marks may be about 200 words.",
      "There is no overall choice. However, an internal choice has been provided in some questions. Attempt only one of the choices.",
      "Attempt all parts of a question together."] },
  { slug: "xii-acc", cls: "XII", subject: "Accountancy", code: "055", marks: 80, mins: 180,
    files: ["acc1.js", "acc2.js", "acc3.js", "acc4.js", "acc5.js", "acc6.js", "acc7.js", "acc8.js", "acc9.js", "acc10.js"],
    chapters: { a01: "Accounting for Partnership: Fundamentals and Goodwill", a02: "Change in Profit-Sharing Ratio", a03: "Admission of a Partner",
      a04: "Retirement and Death of a Partner", a05: "Dissolution of a Partnership Firm", a06: "Accounting for Share Capital", a07: "Issue of Debentures",
      a08: "Financial Statements of a Company", a09: "Tools of Financial Analysis", a10: "Accounting Ratios", a11: "Cash Flow Statement" },
    groups: [["Part A · Partnership (Ch 1–5)", ["a01", "a02", "a03", "a04", "a05"], 36], ["Part A · Company Accounts (Ch 6–7)", ["a06", "a07"], 24],
      ["Part B · Analysis of Financial Statements (Ch 8–10)", ["a08", "a09", "a10"], 12], ["Part B · Cash Flow Statement", ["a11"], 8]],
    sections: [{ name: "Part A · Questions 1–16", sub: "1 mark each · multiple-choice, assertion-reason and statement-based", from: 1, to: 16 },
      { name: "Part A · Questions 17–20", sub: "3 marks each", from: 17, to: 20 },
      { name: "Part A · Questions 21–22", sub: "4 marks each", from: 21, to: 22 },
      { name: "Part A · Questions 23–26", sub: "6 marks each", from: 23, to: 26 },
      { name: "Part B · Questions 27–30", sub: "1 mark each · Analysis of Financial Statements", from: 27, to: 30 },
      { name: "Part B · Questions 31–32", sub: "3 marks each", from: 31, to: 32 },
      { name: "Part B · Question 33", sub: "4 marks", from: 33, to: 33 },
      { name: "Part B · Question 34", sub: "6 marks · Cash Flow Statement", from: 34, to: 34 }],
    rules: ["This question paper contains 34 questions. All questions are compulsory.",
      "The paper has two parts: Part A (Accounting for Partnership Firms and Companies) and Part B (Analysis of Financial Statements).",
      "Questions 1 to 16 and 27 to 30 carry 1 mark each.", "Questions 17 to 20, 31 and 32 carry 3 marks each.",
      "Questions 21, 22 and 33 carry 4 marks each.", "Questions 23 to 26 and 34 carry 6 marks each.",
      "There is no overall choice. However, an internal choice has been provided in some questions. Attempt only one of the choices.",
      "Show working notes clearly wherever needed. They form part of your answer."] },
  { slug: "xii-eco", cls: "XII", subject: "Economics", code: "030", marks: 80, mins: 180,
    files: ["eco1.js", "eco2.js", "eco3.js", "eco4.js", "eco5.js", "eco6.js", "eco7.js", "eco8.js", "eco9.js", "eco10.js"],
    chapters: { m1: "National Income and Related Aggregates", m2: "Money and Banking", m3: "Determination of Income and Employment",
      m4: "Government Budget and the Economy", m5: "Balance of Payments", i1: "Indian Economy on the Eve of Independence",
      i2: "Indian Economy 1950–1990", i3: "Liberalisation, Privatisation and Globalisation", i4: "Human Capital Formation in India",
      i5: "Rural Development", i6: "Employment: Growth, Informalisation and Other Issues", i7: "Environment and Sustainable Development",
      i8: "Development Experiences of India and its Neighbours" },
    groups: [["Macro · National Income", ["m1"], 10], ["Macro · Money and Banking", ["m2"], 6], ["Macro · Income and Employment", ["m3"], 12],
      ["Macro · Government Budget", ["m4"], 6], ["Macro · Balance of Payments", ["m5"], 6],
      ["IED · Development 1947–1990 and Reforms since 1991", ["i1", "i2", "i3"], 12], ["IED · Current Challenges", ["i4", "i5", "i6", "i7"], 20],
      ["IED · India and its Neighbours", ["i8"], 8]],
    sections: [{ name: "Section A (Macroeconomics) · Questions 1–10", sub: "1 mark each · multiple-choice, assertion-reason and statement-based", from: 1, to: 10 },
      { name: "Section A · Questions 11–12", sub: "3 marks each · about 60–80 words", from: 11, to: 12 },
      { name: "Section A · Questions 13–15", sub: "4 marks each · about 80–100 words", from: 13, to: 15 },
      { name: "Section A · Questions 16–17", sub: "6 marks each · about 100–150 words", from: 16, to: 17 },
      { name: "Section B (Indian Economic Development) · Questions 18–27", sub: "1 mark each · multiple-choice, assertion-reason and statement-based", from: 18, to: 27 },
      { name: "Section B · Questions 28–29", sub: "3 marks each · about 60–80 words", from: 28, to: 29 },
      { name: "Section B · Questions 30–32", sub: "4 marks each · about 80–100 words", from: 30, to: 32 },
      { name: "Section B · Questions 33–34", sub: "6 marks each · about 100–150 words", from: 33, to: 34 }],
    rules: ["This question paper contains two sections: Section A – Macroeconomics and Section B – Indian Economic Development.",
      "This paper contains 20 multiple-choice questions of 1 mark each.", "This paper contains 4 short answer questions of 3 marks each, to be answered in 60 to 80 words.",
      "This paper contains 6 short answer questions of 4 marks each, to be answered in 80 to 100 words.",
      "This paper contains 4 long answer questions of 6 marks each, to be answered in 100 to 150 words.",
      "There is no overall choice. However, an internal choice has been provided in some questions. Attempt only one of the choices."] },
  { slug: "xii-ent", cls: "XII", subject: "Entrepreneurship", code: "066", marks: 70, mins: 180, files: ["ent1.js", "ent2.js", "ent3.js", "ent4.js", "ent5.js", "ent6.js", "ent7.js", "ent8.js", "ent9.js", "ent10.js"],
    chapters: { u1: "Entrepreneurial Opportunity", u2: "Entrepreneurial Planning", u3: "Enterprise Marketing", u4: "Enterprise Growth Strategies",
      u5: "Business Arithmetic", u6: "Resource Mobilization" },
    groups: [["Units 1–2", ["u1", "u2"], 30], ["Units 3–4", ["u3", "u4"], 20], ["Units 5–6", ["u5", "u6"], 20]],
    sections: [{ name: "Section A", sub: "Questions 1–18 · 1 mark each · multiple-choice", from: 1, to: 18 },
      { name: "Section B", sub: "Questions 19–24 · 2 marks each · short answer I", from: 19, to: 24 },
      { name: "Section C", sub: "Questions 25–29 · 3 marks each · short answer II", from: 25, to: 29 },
      { name: "Section D", sub: "Questions 30–34 · 5 marks each · long answer", from: 30, to: 34 }],
    rules: ["This question paper contains 34 questions. All questions are compulsory.", "The paper is divided into four sections: A, B, C and D.",
      "Section A: Questions 1 to 18 are multiple-choice questions of 1 mark each.", "Section B: Questions 19 to 24 are short answer type I questions of 2 marks each.",
      "Section C: Questions 25 to 29 are short answer type II questions of 3 marks each.", "Section D: Questions 30 to 34 are long answer questions of 5 marks each.",
      "There is no overall choice. However, an internal choice has been provided in some questions of Sections B, C and D. Attempt only one of the choices."] },
  { slug: "x-maths", cls: "X", shuffle: true, subject: "Mathematics (Standard)", code: "041", marks: 80, mins: 180, files: ["xm1.js", "xm2.js", "xm3.js", "xm4.js", "xm5.js", "xm6.js", "xm7.js", "xm8.js", "xm9.js", "xm10.js"],
    chapters: { c1: "Real Numbers", c2: "Polynomials", c3: "Pair of Linear Equations in Two Variables", c4: "Quadratic Equations",
      c5: "Arithmetic Progressions", c6: "Triangles", c7: "Coordinate Geometry", c8: "Introduction to Trigonometry",
      c9: "Some Applications of Trigonometry", c10: "Circles", c11: "Areas Related to Circles", c12: "Surface Areas and Volumes",
      c13: "Statistics", c14: "Probability" },
    groups: [["Number Systems", ["c1"], 6], ["Algebra", ["c2", "c3", "c4", "c5"], 20], ["Coordinate Geometry", ["c7"], 6],
      ["Geometry", ["c6", "c10"], 15], ["Trigonometry", ["c8", "c9"], 12], ["Mensuration", ["c11", "c12"], 10],
      ["Statistics and Probability", ["c13", "c14"], 11]],
    sections: [{ name: "Section A · Questions 1–20", sub: "1 mark each · 18 multiple-choice and 2 assertion-reason", from: 1, to: 20 },
      { name: "Section B · Questions 21–25", sub: "2 marks each · very short answer", from: 21, to: 25 },
      { name: "Section C · Questions 26–31", sub: "3 marks each · short answer", from: 26, to: 31 },
      { name: "Section D · Questions 32–35", sub: "5 marks each · long answer", from: 32, to: 35 },
      { name: "Section E · Questions 36–38", sub: "4 marks each · case-based (1 + 1 + 2)", from: 36, to: 38 }],
    rules: ["This question paper contains 38 questions. All questions are compulsory.", "The paper is divided into five sections: A, B, C, D and E.",
      "Section A: Questions 1 to 18 are multiple-choice questions and 19 and 20 are assertion-reason questions, 1 mark each.",
      "Section B: Questions 21 to 25 are very short answer questions of 2 marks each.", "Section C: Questions 26 to 31 are short answer questions of 3 marks each.",
      "Section D: Questions 32 to 35 are long answer questions of 5 marks each.",
      "Section E: Questions 36 to 38 are case-based questions of 4 marks each, with sub-parts of 1, 1 and 2 marks.",
      "There is no overall choice. However, internal choice has been given in 2 questions of Section B, 2 of Section C, 2 of Section D and in the 2-mark part of each case study.",
      "Draw neat figures wherever required. Take π = 22/7 wherever required, unless stated otherwise.", "Use of a calculator is not allowed."] },
  { slug: "x-sci", cls: "X", shuffle: true, subject: "Science", code: "086", marks: 80, mins: 180, files: ["xs1.js", "xs2.js", "xs3.js", "xs4.js", "xs5.js", "xs6.js", "xs7.js", "xs8.js", "xs9.js", "xs10.js"],
    chapters: { s1: "Chemical Reactions and Equations", s2: "Acids, Bases and Salts", s3: "Metals and Non-metals", s4: "Carbon and its Compounds",
      s5: "Life Processes", s6: "Control and Coordination", s7: "How do Organisms Reproduce?", s8: "Heredity", s9: "Light: Reflection and Refraction",
      s10: "The Human Eye and the Colourful World", s11: "Electricity", s12: "Magnetic Effects of Electric Current", s13: "Our Environment" },
    groups: [["Biology · World of Living (Ch 5–8)", ["s5", "s6", "s7", "s8"], 25], ["Biology · Our Environment", ["s13"], 5],
      ["Chemistry · Chemical Substances (Ch 1–4)", ["s1", "s2", "s3", "s4"], 25], ["Physics · Light (Ch 9–10)", ["s9", "s10"], 12],
      ["Physics · Effects of Current (Ch 11–12)", ["s11", "s12"], 13]],
    sections: [{ name: "Section A (Biology) · Questions 1–9", sub: "1 mark each · 7 multiple-choice and 2 assertion-reason", from: 1, to: 9 },
      { name: "Section A (Biology) · Questions 10–16", sub: "2 marks (10–12), 3 marks (13–14), 4-mark case (15), 5 marks (16)", from: 10, to: 16 },
      { name: "Section B (Chemistry) · Questions 17–24", sub: "1 mark each · 7 multiple-choice and 1 assertion-reason", from: 17, to: 24 },
      { name: "Section B (Chemistry) · Questions 25–29", sub: "2 marks (25), 3 marks (26–27), 4-mark case (28), 5 marks (29)", from: 25, to: 29 },
      { name: "Section C (Physics) · Questions 30–32", sub: "1 mark each · 2 multiple-choice and 1 assertion-reason", from: 30, to: 32 },
      { name: "Section C (Physics) · Questions 33–39", sub: "2 marks (33–34), 3 marks (35–37), 4-mark case (38), 5 marks (39)", from: 33, to: 39 }],
    rules: ["This question paper contains 39 questions. All questions are compulsory.",
      "The paper has three sections: Section A Biology (30 marks), Section B Chemistry (25 marks) and Section C Physics (25 marks).",
      "Each section has multiple-choice and assertion-reason questions of 1 mark, short answer questions of 2 and 3 marks, one case-based question of 4 marks and one long answer question of 5 marks.",
      "Answers to 2-mark questions should be about 30 words, 3-mark questions about 50 to 80 words and 5-mark questions about 80 to 120 words.",
      "There is no overall choice. However, an internal choice has been provided in some questions. Attempt only one of the choices.",
      "Draw neat, labelled diagrams wherever required."] },
  { slug: "x-sst", cls: "X", shuffle: true, subject: "Social Science", code: "087", marks: 80, mins: 180, files: ["xss1.js", "xss2.js", "xss3.js", "xss4.js", "xss5.js", "xss6.js", "xss7.js", "xss8.js", "xss9.js", "xss10.js"],
    chapters: { h1: "The Rise of Nationalism in Europe", h2: "Nationalism in India", h3: "The Making of a Global World", h4: "The Age of Industrialisation",
      h5: "Print Culture and the Modern World", g1: "Resources and Development", g2: "Forest and Wildlife Resources", g3: "Water Resources",
      g4: "Agriculture", g5: "Minerals and Energy Resources", g6: "Manufacturing Industries", g7: "Lifelines of National Economy",
      p1: "Power-sharing", p2: "Federalism", p3: "Gender, Religion and Caste", p4: "Political Parties", p5: "Outcomes of Democracy",
      e1: "Development", e2: "Sectors of the Indian Economy", e3: "Money and Credit", e4: "Globalisation and the Indian Economy" },
    groups: [["Section A · History", ["h1", "h2", "h3", "h4", "h5"], 20], ["Section B · Geography", ["g1", "g2", "g3", "g4", "g5", "g6", "g7"], 20],
      ["Section C · Political Science", ["p1", "p2", "p3", "p4", "p5"], 20], ["Section D · Economics", ["e1", "e2", "e3", "e4"], 20]],
    sections: [{ name: "Section A (History) · Questions 1–9", sub: "MCQ 1–4 · 2 marks (5) · 3 marks (6) · 5 marks (7) · case 4 marks (8) · map 2 marks (9)", from: 1, to: 9 },
      { name: "Section B (Geography) · Questions 10–19", sub: "MCQ and assertion-reason 10–15 · 2 marks (16) · 5 marks (17) · case 4 marks (18) · map 3 marks (19)", from: 10, to: 19 },
      { name: "Section C (Political Science) · Questions 20–28", sub: "MCQ 20–23 · 2 marks (24–25) · 3 marks (26) · 5 marks (27) · case 4 marks (28)", from: 20, to: 28 },
      { name: "Section D (Economics) · Questions 29–38", sub: "MCQ and assertion-reason 29–34 · 3 marks (35–37) · 5 marks (38)", from: 29, to: 38 }],
    rules: ["This question paper contains 38 questions. All questions are compulsory.",
      "The paper has four sections of 20 marks each: A History, B Geography, C Political Science and D Economics.",
      "Answer 2-mark questions in up to 40 words, 3-mark questions in up to 60 words, 5-mark questions in up to 120 words and case-based questions in up to 100 words.",
      "Map questions: History has a 2-mark map question and Geography a 3-mark map question. Practise them on a printed outline map of India.",
      "There is no overall choice. However, an internal choice has been provided in some questions. Attempt only one of the choices."] }
];

// Class X sources list each MCQ's right answer first; the builder mixes the options in a fixed, repeatable order
// so the right answer is spread over (a)–(d). Assertion-reason options keep their standard order.
function seedOf(str) { let h = 2166136261; for (const ch of str) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function mixOptions(S, P) {
  return P.qs.map(q => {
    if (!S.shuffle || !q.o || /^Both Assertion/.test(q.o[0])) return q;
    let x = seedOf(S.slug + "|" + P.id + "|" + q.n);
    const rnd = () => { x = (x + 0x6D2B79F5) >>> 0; let t = x; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const idx = q.o.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return Object.assign({}, q, { o: idx.map(i => q.o[i]), a: idx.indexOf(q.a) });
  });
}
function fail(msg) { console.error("✗ " + msg); process.exitCode = 1; }
function msTotal(ms) { return ms.reduce((t, p) => t + p[1], 0); }
function check(S, P) {
  const nums = P.qs.map(q => q.n).join(",");
  const N = S.sections[S.sections.length - 1].to;
  if (nums !== Array.from({ length: N }, (_, i) => i + 1).join(",")) fail(S.slug + " P" + P.id + ": questions must be 1.." + N + " in order");
  if (P.level !== undefined && (typeof P.level !== "string" || P.level.length > 24)) fail(S.slug + " P" + P.id + ": level must be a short label");
  const total = P.qs.reduce((t, q) => t + q.m, 0);
  if (total !== S.marks) fail(S.slug + " P" + P.id + ": total " + total + " ≠ " + S.marks);
  const per = {};
  P.qs.forEach(q => {
    const where = S.slug + " P" + P.id + " Q" + q.n;
    if (!S.chapters[q.ch]) fail(where + ": unknown chapter " + q.ch);
    per[q.ch] = (per[q.ch] || 0) + q.m;
    const sec = S.sections.find(s => q.n >= s.from && q.n <= s.to);
    if (!sec) fail(where + ": no section");
    if (q.o) { if (q.m !== 1 || !(q.a >= 0 && q.a < q.o.length) || !q.why) fail(where + ": bad MCQ"); }
    else {
      [q, q.or].filter(Boolean).forEach((x, k) => {
        if (!x.q || !x.ms || !x.ms.length || !x.need) fail(where + (k ? " OR" : "") + ": needs q, ms and need");
        if (msTotal(x.ms) < q.m) fail(where + (k ? " OR" : "") + ": value points add to " + msTotal(x.ms) + " < " + q.m);
      });
    }
  });
  S.groups.forEach(g => {
    const got = g[1].reduce((t, ch) => t + (per[ch] || 0), 0);
    if (got !== g[2]) fail(S.slug + " P" + P.id + ": " + g[0] + " has " + got + " marks, CBSE weight is " + g[2]);
  });
  return per;
}
async function seal(text, pw) {
  const enc = new TextEncoder(), b64 = u => Buffer.from(u).toString("base64");
  const salt = c.getRandomValues(new Uint8Array(16)), iv = c.getRandomValues(new Uint8Array(12));
  const base = await c.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveKey"]);
  const key = await c.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 250000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  const ct = new Uint8Array(await c.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(text)));
  if (new TextDecoder().decode(await c.subtle.decrypt({ name: "AES-GCM", iv }, key, ct)) !== text) throw new Error("seal verify failed");
  return { s: b64(salt), i: b64(iv), c: b64(ct), it: 250000 };
}

(async () => {
  const dir = path.join(ROOT, "samples"); fs.mkdirSync(dir, { recursive: true });
  const index = [];
  let keep = [];
  if (ONLY.length) { try { keep = JSON.parse(fs.readFileSync(path.join(dir, "index.json"), "utf8")).series || []; } catch (e) { keep = []; } }
  for (const S of SUBJECTS) {
    if (ONLY.length && !ONLY.includes(S.slug)) { const old = keep.find(x => x.slug === S.slug); if (old) index.push(old); continue; }
    const papers = [];
    for (const f of S.files) {
      const file = path.join(SRC, f); delete require.cache[require.resolve(file)];
      const P = require(file);
      const per = check(S, P);
      const blueprint = S.groups.map(g => [g[0], g[2], g[1]]);
      const body = { id: P.id, title: P.title, qs: mixOptions(S, P) };
      const entry = { id: P.id, title: P.title, free: !!P.free, blueprint, chMarks: per };
      if (P.level) entry.level = P.level;
      if (P.free) entry.paper = body;
      else if (PASS) entry.sealed = await seal(JSON.stringify(body), PASS);
      else { entry.pending = true; console.warn("! " + S.slug + " P" + P.id + " left out (shows 'coming soon'): set NF_PASS to seal and publish it"); }
      papers.push(entry);
    }
    const out = { slug: S.slug, cls: S.cls, subject: S.subject, code: S.code, marks: S.marks, mins: S.mins, chapters: S.chapters,
      sections: S.sections, rules: S.rules, papers };
    fs.writeFileSync(path.join(dir, S.slug + ".json"), JSON.stringify(out));
    index.push({ slug: S.slug, cls: S.cls, subject: S.subject, papers: papers.length, marks: S.marks, minutes: S.mins });
    console.log("✓ samples/" + S.slug + ".json · " + papers.length + " papers · " + papers.map(p => p.paper ? "free" : p.pending ? "PENDING (no NF_PASS)" : "sealed").join(", "));
  }
  fs.writeFileSync(path.join(dir, "index.json"), JSON.stringify({ built: new Date().toISOString().slice(0, 10), series: index }, null, 1) + "\n");
})().catch(e => { console.error(e); process.exit(1); });
