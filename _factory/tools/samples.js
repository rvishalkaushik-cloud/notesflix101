// Sample Paper Practice builder: writes samples/<slug>.json for samples.html.
//   NF_PASS="<pass key>" node _factory/tools/samples.js <source folder>        (run from the repo root)
// The source folder holds bst1.js, bst2.js, ent1.js, ent2.js (kept OUTSIDE the repo, so locked papers stay private;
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
if (!process.argv[2] || !fs.existsSync(SRC)) { console.error("usage: node _factory/tools/samples.js <source folder>"); process.exit(1); }

const SUBJECTS = [
  { slug: "xii-bst", cls: "XII", subject: "Business Studies", code: "054", marks: 80, mins: 180, files: ["bst1.js", "bst2.js"],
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
  { slug: "xii-ent", cls: "XII", subject: "Entrepreneurship", code: "066", marks: 70, mins: 180, files: ["ent1.js", "ent2.js"],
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
      "There is no overall choice. However, an internal choice has been provided in some questions of Sections B, C and D. Attempt only one of the choices."] }
];

function fail(msg) { console.error("✗ " + msg); process.exitCode = 1; }
function msTotal(ms) { return ms.reduce((t, p) => t + p[1], 0); }
function check(S, P) {
  const nums = P.qs.map(q => q.n).join(",");
  if (nums !== Array.from({ length: 34 }, (_, i) => i + 1).join(",")) fail(S.slug + " P" + P.id + ": questions must be 1..34 in order");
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
  for (const S of SUBJECTS) {
    const papers = [];
    for (const f of S.files) {
      const file = path.join(SRC, f); delete require.cache[require.resolve(file)];
      const P = require(file);
      const per = check(S, P);
      const blueprint = S.groups.map(g => [g[0], g[2], g[1]]);
      const body = { id: P.id, title: P.title, qs: P.qs };
      const entry = { id: P.id, title: P.title, free: !!P.free, blueprint, chMarks: per };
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
