/* Build the two free printable packs for a chapter from arena/print/src/<id>.js:
     arena/print/<id>-foundation-pack.html  (Pass Pack: weak students, ~5 A4 pages)
     arena/print/<id>-topper-pack.html      (100% Club: toppers, ~6-8 A4 pages)
   and register them in arena/data/<id>.js (printables:[...]).
   Usage: node arena/tools/printables.js ch01 [ch02 ...]
          NODE_PATH=$(npm root -g) node arena/tools/printables.js --pdf ch01 ...   (also writes the 4 PDFs; needs
          `python3 -m http.server 8820` running in the repo root)
   ch09 was hand-written first and is the reference layout. */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..", "..");
const CSS = fs.readFileSync(path.join(ROOT, "arena/print/src/print.css"), "utf8").trim();
const GA = '<script async src="https://www.googletagmanager.com/gtag/js?id=G-GGM18EJQC8"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","G-GGM18EJQC8");</script>';
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
/* T(["head1","head2"], [["a","b"], ...], cls) -> table html (cells are html) */
const T = (h, rows, cls) => '<table' + (cls ? ' class="' + cls + '"' : '') + '>\n      <tr>' + h.map((x) => "<th>" + x + "</th>").join("") + "</tr>\n" +
  rows.map((r) => "      <tr>" + r.map((x) => "<td>" + x + "</td>").join("") + "</tr>").join("\n") + "\n    </table>";
const lines = (n) => '<div class="lines">' + "<span></span>".repeat(n) + "</div>";
const course = (D) => 'Class ' + (D.cls || 'XII') + ' ' + (D.subject || 'Business Studies');
const L = (D, k) => (D.labels && D.labels[k]) || ({ solved: 'Solved case studies', practice: 'Practice (try yourself, no answers given)', mcq: 'Quick MCQs (1 mark each, circle the answer)', foot: D.cls==='XI' ? 'Original case studies modelled on CBSE Class XI syllabus and school exam patterns.' : 'Original case studies modelled on CBSE board and sample paper patterns (2015–2026).', hotsSolved: 'HOTS solved cases', hotsPractice: 'HOTS practice set (answers in the key)', passTitle: 'Must-Do Concepts + Case Studies', topTitle: 'Precision, Traps, HOTS Cases', passMeta: 'incl. 6-mark cases', topMeta: 'HOTS cases · traps · answer key' })[k];
const caseBlock = (x, ans) => '  <div class="case"><div class="qh"><span>' + x.t + '</span><span>[' + x.m + ' Mark' + (x.m == 1 ? "" : "s") + ']</span></div>\n' +
  '    <p>' + x.c + '</p>\n' + (x.q ? '    <p>' + x.q + '</p>\n' : '') +
  (ans ? '    <div class="ans">\n' + x.a.map((p) => /^<(table|div|ol|ul)/.test(p) ? '      ' + p : '      <p>' + p + '</p>').join("\n") + '\n    </div>\n' : (x.n ? '    ' + lines(x.n) + '\n' : '')) + '  </div>\n';

function page(D, kind, body) {
  const pass = kind === "pass";
  const file = D.id + (pass ? "-foundation-pack" : "-topper-pack");
  const keyName = pass ? "teacher's key" : "answer key";
  const title = pass ? D.title + " · Pass Pack (" + L(D, 'passTitle') + ")" : D.title + " · 100% Club (" + L(D, 'topTitle') + ")";
  return '<!DOCTYPE html>\n<html lang="en">\n<head>' + GA + '\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>' + esc(title) + ' · ' + course(D) + ' | Notesflix 101</title>\n' +
    '<meta name="description" content="' + esc(pass ? D.passMeta : D.topMeta) + '">\n<link rel="icon" href="../../img/icon-192.png">\n<style>\n' + CSS + '\n</style>\n</head>\n<body>\n' +
    '<div class="bar noprint">\n  <a class="logo" href="../?ch=' + D.id + '">NOTES<b>FLIX</b> 101</a>\n  <a class="btn ghost" href="../?ch=' + D.id + '">← Revision Arena</a>\n' +
    '  <a class="btn" href="' + file + '.pdf" download>⬇ Download PDF</a>\n  <button class="btn ghost" id="printBtn" type="button">🖨 Print</button>\n' +
    '  <button class="btn kb" id="keyBtn" type="button" aria-pressed="false">Show ' + keyName + '</button>\n</div>\n' +
    '<p class="hint noprint">Free to view, print and download. Prints cleanly in black and white on A4. ' +
    (pass ? 'The practice questions have no answers on purpose; a short teacher\'s key prints on a separate page only when you press "Show teacher\'s key". '
          : 'Attempt the HOTS practice set first; the answer key prints on a separate page only when you press "Show answer key". ') +
    '<a href="' + file + '-with-key.pdf" download>Download with ' + keyName + ' (PDF)</a>.</p>\n\n<main class="paper">\n' +
    '  <div class="brand"><strong>NOTES<b>FLIX</b> 101</strong><span>notesflix101.com · Revision Arena</span></div>\n' + body +
    '\n  <div class="foot">Notesflix 101 · Revision Arena printable · ' + L(D, 'foot') + ' Free to print for students.</div>\n</main>\n<script>\n' +
    'document.getElementById("printBtn").addEventListener("click", function(){ window.print(); });\n' +
    'document.getElementById("keyBtn").addEventListener("click", function(){\n  var on = document.body.classList.toggle("showkey");\n' +
    '  this.setAttribute("aria-pressed", on); this.textContent = on ? "Hide ' + keyName + '" : "Show ' + keyName + '";\n});\n</script>\n</body>\n</html>\n';
}

function passBody(D) {
  const P = D.pass;
  return '  <h1>' + D.title.toUpperCase() + ' · PASS PACK</h1>\n  <p class="sub">' + course(D) + ' · ' + (D.unit || 'Chapter') + ' ' + D.num + ' · ' + P.pages + ' pages · only what ' + (D.cls==='XI' ? 'exams keep' : 'the board keeps') + ' asking</p>\n\n' +
    '  <div class="box grey">\n    <b>Read this first.</b> ' + P.lead + '\n  </div>\n\n' +
    P.topics.map((t, i) => '  <h2>Topic ' + (i + 1) + ' · ' + t.h + ' <span class="tag">' + (t.stars || "★★★") + '</span></h2>\n  ' + t.html + '\n').join("\n") +
    '\n  <div class="box grey">\n    <b>' + P.facts.length + ' one-mark facts</b> (these come as MCQs):\n    <ol>\n' + P.facts.map((f) => '      <li>' + f + '</li>').join("\n") + '\n    </ol>\n  </div>\n\n' +
    (P.formulas ? '  <div class="box">\n    <b>' + (P.formulasH || 'Formula sheet') + '</b>\n    ' + P.formulas + '\n  </div>\n\n' : '') +
    '  <div class="box">\n    ' + (P.method || '<b>How to write any case answer (3 steps):</b> ① <b>Name</b> the concept. ② <b>Quote</b> the line from the case. ③ <b>Explain</b> it in 2 lines' + (P.explainTail || '') + '.') + '\n  </div>\n\n' +
    '  <h2' + (P.solvedBreak ? ' class="pb"' : '') + '>' + L(D, 'solved') + '</h2>\n\n' + P.solved.map((x) => caseBlock(x, true)).join("\n") +
    '\n  <h3>' + L(D, 'mcq') + '</h3>\n  <ol style="font-size:14.5px">\n' + P.mcq.map((q) => '    <li>' + q + '</li>').join("\n") + '\n  </ol>\n\n' +
    '  <h2' + (P.practiceBreak ? ' class="pb"' : '') + '>' + L(D, 'practice') + '</h2>\n\n' + P.practice.map((x) => caseBlock(x, false)).join("\n") +
    '\n  <section class="key" aria-label="Teacher\'s key">\n    <h2>Teacher\'s key (short)</h2>\n' + P.key.map((k) => '    <p>' + k + '</p>').join("\n") + '\n  </section>\n';
}

function topBody(D) {
  const P = D.top;
  return '  <h1>' + D.title.toUpperCase() + ' · 100% CLUB</h1>\n  <p class="sub">' + course(D) + ' · ' + (D.unit || 'Chapter') + ' ' + D.num + ' · Precision, traps and HOTS cases</p>\n\n' +
    '  <div class="box grey">\n    ' + (P.intro || '<b>Who this is for:</b> you already know the chapter. Full marks need three more things: the <b>exact marking-scheme words</b>, <b>no trap mistakes</b> in 1-mark questions, and <b>sharp case answers</b> that name, quote and explain. This pack trains exactly those.') + '\n  </div>\n\n' +
    '  <h2>Where the marks are (' + (D.cls==='XI' ? 'school exams and NCERT' : 'CBSE board and sample papers') + ')</h2>\n  ' + T(["Area", "Weight", "What toppers lose marks on"], P.weights.map((w) => [w[0], '<span class="stars">' + w[1] + '</span>', w[2]])) + '\n' +
    '  <p style="font-size:13px;color:var(--muted)">' + (P.weightNote || '') + ' ' + (P.lengthNote || 'Answer length: 3 marks ≈ 50–75 words, 4 marks ≈ 150 words, 6 marks ≈ 200 words.') + '</p>\n\n' +
    '  <h2>1. Precision definitions (write these words exactly)</h2>\n  <div class="box">\n' + P.defs.map((d) => '    <p>' + d + '</p>').join("\n") + '\n  </div>\n\n' +
    '  <h2>2. Trap sheet: 1-mark statements (true or false?)</h2>\n  ' + T(["Statement", "Truth (and why)"], P.traps, "tf") + '\n\n' +
    P.extra.map((e, i) => '  <h2>' + (3 + i) + '. ' + e.h + '</h2>\n  ' + e.html + '\n').join("\n") +
    '\n  <h2>' + (3 + P.extra.length) + '. ' + (P.precisionH || 'Answer-writing precision') + '</h2>\n  <div class="box">\n    <p>' + (P.split || '<b>Marks split used in CBSE marking schemes:</b> for a 3-mark "explain two/three points": <b>½ heading + ½–1 explanation</b> each. For a 4 or 6-mark case: <b>identification</b> of the concept (with the quoted line), then each point <b>heading ½ + explanation 1</b>. If the case asks you to <b>quote</b>, the quote carries marks too.') + '</p>\n  </div>\n' +
    '  <div class="vs">\n    <div class="bad"><b>Loses marks</b><br>' + P.bad + '</div>\n    <div><b>Full marks</b><br>' + P.good + '</div>\n  </div>\n' +
    '  <div class="box grey">\n    <b>Keyword bank (examiners look for these):</b> ' + P.keywords + '\n  </div>\n\n' +
    '  <h2 class="pb">' + (4 + P.extra.length) + '. ' + L(D, 'hotsSolved') + '</h2>\n\n' + P.hots.map((x) => caseBlock(x, true)).join("\n") +
    '\n  <h2 class="pb">' + (5 + P.extra.length) + '. ' + L(D, 'hotsPractice') + '</h2>\n\n' + P.practice.map((x) => caseBlock(x, false)).join("\n") +
    '\n  <section class="key" aria-label="Answer key">\n    <h2>Answer key</h2>\n' + P.key.map((k) => '    <p>' + k + '</p>').join("\n") + '\n  </section>\n';
}

function register(D) {
  const f = path.join(ROOT, "arena/data", D.id + ".js");
  let s = fs.readFileSync(f, "utf8");
  s = s.replace(/\{n:"Pass Pack · Must-Do Concepts"[^\n]*?\},\n\s*/, "").replace(/\{n:"100% Club · Toppers Pack"[^\n]*?\}(,\n\s*)?/, "").replace(/printables:\[\],\n/, "");
  const m = s.match(/^[ \t]*notesLink:[^\n]*\n/m) || s.match(/^[ \t]*title:[^\n]*\n/m);
  if (!m) throw new Error(D.id + ": no notesLink/title line to insert after");
  const line = m[0];
  const add = 'printables:[{n:"Pass Pack · Must-Do Concepts", d:' + JSON.stringify(D.passCard) + ', url:"print/' + D.id + '-foundation-pack.html", meta:"' + D.pass.pages + ' A4 pages · ' + L(D, 'passMeta') + '"},\n' +
    '  {n:"100% Club · Toppers Pack", d:' + JSON.stringify(D.topCard) + ', url:"print/' + D.id + '-topper-pack.html", meta:"' + L(D, 'topMeta') + '"}],\n';
  if (s.includes("printables:[")) { fs.writeFileSync(f, s.replace("printables:[", add.replace(/\],\n$/, ",\n  "))); return; }
  fs.writeFileSync(f, s.replace(line, line + add));
}

async function pdfs(ids, only) {
  const { chromium } = require("playwright");
  const b = await chromium.launch(), pg = await b.newPage(), counts = {};
  for (const id of ids) for (const k of ["foundation", "topper"]) for (const key of [false, true]) {
    const name = id + "-" + k + "-pack";
    await pg.goto("http://localhost:8820/arena/print/" + name + ".html", { waitUntil: "load" });
    if (key) await pg.evaluate(() => document.body.classList.add("showkey"));
    const out = path.join(ROOT, "arena/print", name + (key ? "-with-key" : "") + ".pdf");
    await pg.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
    const n = (fs.readFileSync(out, "latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
    if (k === "foundation" && !key) counts[id] = n;
    console.log(path.basename(out) + "  " + n + " pages");
  }
  await b.close();
  return counts;
}

function build(id, pages) {
  const D = require(path.join(ROOT, "arena/print/src", id + ".js"))({ T, PR: require(path.join(ROOT, "arena/print/src/_presets.js")) });
  D.id = id;
  if (pages) {  /* keep the stated page count true to the real PDF */
    D.pass.pages = pages;
    D.passCard = D.passCard.replace(/(about|just) \d+ pages/, (pages <= 4 ? "just " : "about ") + pages + " pages");
  }
  fs.writeFileSync(path.join(ROOT, "arena/print", id + "-foundation-pack.html"), page(D, "pass", passBody(D)));
  fs.writeFileSync(path.join(ROOT, "arena/print", id + "-topper-pack.html"), page(D, "top", topBody(D)));
  register(D);
  return D;
}

(async () => {
  const args = process.argv.slice(2), wantPdf = args.includes("--pdf"), ids = args.filter((a) => a !== "--pdf");
  const D = {};
  for (const id of ids) { D[id] = build(id); console.log("✓ " + id + " html"); }
  if (!wantPdf) return;
  const counts = await pdfs(ids);
  const redo = ids.filter((id) => counts[id] !== D[id].pass.pages);
  if (redo.length) {
    console.log("↻ page count corrected for: " + redo.map((id) => id + " (" + D[id].pass.pages + "→" + counts[id] + ")").join(", "));
    for (const id of redo) build(id, counts[id]);
    await pdfs(redo);
  }
})().catch((e) => { console.error(e); process.exit(1); });
