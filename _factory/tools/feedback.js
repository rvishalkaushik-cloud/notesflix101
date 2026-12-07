#!/usr/bin/env node
/* Adds the shared "Found something missing?" box (nf-feedback.js) to plain (unlocked) notes.
   Locked notes get it from nf-lock.js, so they are skipped. Safe to run again: notes that have it are left alone.
   Usage: node _factory/tools/feedback.js            (all notes/*.html)
          node _factory/tools/feedback.js notes/x.html ... */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "../..");
const TAG = '<script src="../nf-feedback.js" defer></script>';
let files = process.argv.slice(2);
if (!files.length) files = fs.readdirSync(path.join(ROOT, "notes")).filter((f) => f.endsWith(".html")).map((f) => path.join(ROOT, "notes", f));
let added = 0;
for (const f of files) {
  let s = fs.readFileSync(f, "utf8");
  if (s.includes("nf-lock.js") || s.includes("nf-feedback.js")) continue;
  const i = s.toLowerCase().lastIndexOf("</body>");
  s = i < 0 ? s + "\n" + TAG + "\n" : s.slice(0, i) + TAG + s.slice(i);
  fs.writeFileSync(f, s); added++;
}
console.log("feedback box added to " + added + " plain note(s)");
