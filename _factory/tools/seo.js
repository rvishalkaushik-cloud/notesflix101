// SEO + AI (GEO) builder.  node _factory/tools/seo.js   (run from the repo root, after marathon.js)
// Writes, from the CHAPTERS data in index.html:
//   learn/<slug>.html   one static, crawlable page per class + subject (chapters, parts, FAQ, JSON-LD)
//   learn/<slug>/<chapter>.html  one page per chapter (topics, real board questions, sample MCQs, FAQ, JSON-LD)
//   learn/index.html    all subjects
//   llms.txt            short guide for AI assistants;  llms-full.txt  every chapter and part in Markdown
//   sitemap.xml         home, marathons, learn pages and every free (unlocked) note
// and adds description, canonical and LearningResource JSON-LD to every free note (between <!--nf-seo--> markers).
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.cwd(), SITE = 'https://notesflix101.com/';
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const CH = vm.runInNewContext('(' + html.match(/const CHAPTERS = (\[[\s\S]*?\n\]);/)[1] + ')', {});
const CONFIG = vm.runInNewContext('(' + html.match(/const CONFIG = (\{[\s\S]*?\n\});/)[1] + ')', {});
const PAY = (() => { try { const w = {}; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'pay-config.js'), 'utf8'), { window: w }); return w.NF_PAY; } catch (e) { return null; } })();
const PLANS = (PAY && PAY.plans || []).map(p => ({ ...p, label: '₹' + p.rupees + (p.days <= 31 ? ' for a month' : p.days <= 200 ? ' for six months' : ' for a year') }));
const PASS_PRICES = PLANS.length ? PLANS.map(p => p.label).join(', ').replace(/, ([^,]*)$/, ' or $1') : '';
// Free week (NF_PROMO in pay-config.js): shown only while it has not ended at build time, and every visible line hides
// itself in the browser after the end date, so a page that is not rebuilt never shows an expired offer.
const PROMO = (() => { try { const w = {}; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'pay-config.js'), 'utf8'), { window: w }); const p = w.NF_PROMO;
  if (!p) return null; const s = Date.parse(p.start), e = Date.parse(p.end); if (isNaN(s) || isNaN(e) || Date.now() > e) return null;
  const d = t => new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
  return { start: p.start, end: p.end, from: d(s), to: d(e) }; } catch (x) { return null; } })();
const PROMO_TXT = PROMO ? `Free week: from ${PROMO.from} to ${PROMO.to} (IST), every note on Notesflix 101, Pass notes included, opens free after a Google sign-in. After that, locked parts open with the Notesflix Pass again.` : '';
const promoHtml = () => PROMO ? `<div class="promo" data-end="${PROMO.end}"><b>🎉 ${esc(PROMO_TXT.replace(/^Free week: /, 'Free week · '))}</b></div>` : '';
const PROMO_OFFER = PROMO ? { '@type': 'Offer', name: 'Free week', price: 0, priceCurrency: 'INR', availability: 'https://schema.org/LimitedAvailability', validFrom: PROMO.start, validThrough: PROMO.end, eligibleCustomerType: 'Signed-in students' } : null;
// Printable revision packs from the Revision Arena (arena/data/<chapter id>.js -> printables:[{n, d, meta}])
const PRINTS = id => { try { const t = fs.readFileSync(path.join(ROOT, 'arena', 'data', id + '.js'), 'utf8'); const m = t.match(/printables:\s*(\[[\s\S]*?\}\s*\])/);
  return m ? vm.runInNewContext('(' + m[1] + ')', {}).map(x => ({ n: md(x.n), meta: md(x.meta || '') })) : []; } catch (x) { return []; } };
const PASS_LINE = 'the Notesflix Pass' + (PASS_PRICES ? ` (${PASS_PRICES}, paid by UPI, card or net banking)` : '');
const MAR = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'marathon', 'index.json'), 'utf8')).subjects; } catch (e) { return []; } })();
const TODAY = new Date().toISOString().slice(0, 10);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const md = s => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
const CLASSNAME = { VI: 'Class 6', VII: 'Class 7', VIII: 'Class 8', IX: 'Class 9', X: 'Class 10', XI: 'Class 11', XII: 'Class 12' };
const SHORT = { 'Social Science (SST)': 'sst', 'Business Studies': 'bst', 'Accountancy': 'acc', 'Economics': 'eco', 'Entrepreneurship': 'ent', 'Science': 'science', 'English (Kaveri)': 'english', 'Hindi (Ganga)': 'hindi', 'Mathematics': 'maths' };
// PYQ files use a few shorter slugs
const PYQ_SLUG = { 'x-science': 'x-sci', 'xii-chemistry': 'xii-chem', 'xii-legal-studies': 'xii-legal' };
const PYQ = slug => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'pyq', 'data', (PYQ_SLUG[slug] || slug) + '.json'), 'utf8')); } catch (e) { return null; } };
const FREEQ = slug => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'marathon', slug + '.free.json'), 'utf8')).questions || []; } catch (e) { return []; } };
const slugify = s => String(s).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
const slugOf = (cls, sub) => cls.toLowerCase() + '-' + (SHORT[sub] || sub.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
// textbook names only where they are confirmed (new NCERT books for Class 9, 2026-27)
const BOOK = { 'VIII|Mathematics': 'the new NCERT textbook Ganita Prakash (Class 8)', 'VIII|Science': 'the new NCERT textbook Curiosity (Class 8)', 'VIII|Social Science (SST)': 'the new NCERT textbook Exploring Society: India and Beyond (Class 8)', 'VIII|English': 'the new NCERT English textbook Poorvi (Class 8)', 'VIII|Hindi': 'the new NCERT Hindi textbook Malhar (Class 8)', 'VII|Mathematics': 'the new NCERT textbook Ganita Prakash (Class 7)', 'VII|Science': 'the new NCERT textbook Curiosity (Class 7)', 'VII|Social Science (SST)': 'the new NCERT textbook Exploring Society: India and Beyond (Class 7)', 'VII|English': 'the new NCERT English textbook Poorvi (Class 7)', 'VII|Hindi': 'the new NCERT Hindi textbook Malhar (Class 7)', 'VI|Mathematics': 'the new NCERT textbook Ganita Prakash (Class 6)', 'VI|Science': 'the new NCERT textbook Curiosity (Class 6)', 'VI|Social Science (SST)': 'the new NCERT textbook Exploring Society: India and Beyond (Class 6)', 'VI|English': 'the new NCERT English textbook Poorvi (Class 6)', 'VI|Hindi': 'the new NCERT Hindi textbook Malhar (Class 6)', 'IX|Science': 'the new NCERT textbook Exploration (2026-27)', 'IX|Social Science (SST)': 'the new NCERT textbook Understanding Society: India and Beyond (2026-27)',
  'IX|English (Kaveri)': 'the new NCERT English textbook Kaveri (2026-27)', 'IX|Hindi (Ganga)': 'the new NCERT Hindi textbook Ganga (2026-27)',
  'X|Hindi': 'the CBSE 2026-27 syllabus for Hindi Course A (NCERT Kshitij and Kritika) and Hindi Course B (NCERT Sparsh and Sanchayan)',
  'XI|Legal Studies': 'the CBSE Legal Studies syllabus (2026-27) and the CBSE textbook Legal Studies for Class 11, with current Indian law', 'XII|Legal Studies': 'the CBSE Legal Studies syllabus (2026-27) and the CBSE textbook Legal Studies for Class 12, with current Indian law' };
const isLocked = f => /\b(?:const|var|let) P=\{"s":/.test(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const numKey = c => [(c.unit || '').includes('Part 2') ? 1 : 0, parseFloat(c.num) || 999];

// ---------- group chapters by class + subject ----------
const groups = new Map();
for (const c of CH) {
  const key = c.cls + '|' + c.subject;
  if (!groups.has(key)) groups.set(key, { cls: c.cls, subject: c.subject, slug: slugOf(c.cls, c.subject), chapters: [] });
  const eps = (c.episodes || []).filter(e => e.url && fs.existsSync(path.join(ROOT, e.url))).map(e => { const open = !isLocked(e.url); return { ...e, open, free: open || e.tier === 'free' }; });
  if (eps.length) groups.get(key).chapters.push({ ...c, episodes: eps });
}
const ORDER = ['VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const subjects = [...groups.values()].filter(g => g.chapters.length)
  .sort((a, b) => ORDER.indexOf(a.cls) - ORDER.indexOf(b.cls) || a.subject.localeCompare(b.subject));
subjects.forEach(g => {
  g.chapters.sort((a, b) => { const x = numKey(a), y = numKey(b); return x[0] - y[0] || x[1] - y[1]; });
  g.parts = g.chapters.reduce((n, c) => n + c.episodes.length, 0);
  g.free = g.chapters.reduce((n, c) => n + c.episodes.filter(e => e.free).length, 0);
  g.signin = g.chapters.reduce((n, c) => n + c.episodes.filter(e => e.free && !e.open).length, 0);
  g.name = CLASSNAME[g.cls] + ' ' + g.subject;
  g.mar = MAR.find(m => m.slug === g.slug) || null;
  g.prints = g.chapters.filter(c => (c.prints = PRINTS(c.id)).length).length;
  g.book = BOOK[g.cls + '|' + g.subject] || ('the CBSE syllabus and NCERT textbook for ' + CLASSNAME[g.cls]);
  const used = new Set();
  g.chapters.forEach(c => {
    let p = slugify(c.title) || c.id; if (used.has(p)) p += '-' + c.id; used.add(p); c.page = p + '.html';
    c.label = ((c.unit ? c.unit.replace(/\s*·\s*Chapter$/, ': Chapter') + ' ' : 'Chapter ') + (c.num || '')).trim();
    c.mins = c.episodes.reduce((n, e) => n + (e.mins || 30), 0);
  });
});
const wa = 'mailto:' + CONFIG.email;  // contact is by email
const PASSURL = '../index.html#premium';
// one Organization entity, the same @id on every page (home page carries the same one)
const ORG = { '@type': 'EducationalOrganization', '@id': SITE + '#org', name: 'Notesflix 101', alternateName: ['Notesflix101', 'Notesflix 101 by ' + CONFIG.brand], url: SITE,
  logo: SITE + 'img/icon-512.png', email: CONFIG.email, founder: { '@type': 'Person', name: CONFIG.founder, jobTitle: 'Founder' },
  parentOrganization: { '@type': 'Organization', name: CONFIG.brand },
  address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressRegion: 'Haryana', postalCode: '122001', addressCountry: 'IN' },
  description: 'Interactive CBSE notes, quizzes, previous year board questions and practice tests for Classes 9 to 12.', areaServed: 'IN' };

// ---------- shared page shell ----------
const CSS = `:root{--bg:#0b0b0f;--panel:#14141b;--line:rgba(255,255,255,.1);--ink:#f5f5f7;--dim:#b4b4c2;--red:#e50914;--green:#22c55e}
*{box-sizing:border-box}html,body{margin:0;background:var(--bg);color:var(--ink);font:500 16px/1.6 Inter,system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Devanagari",sans-serif}
a{color:#ff6b72}header{border-bottom:1px solid var(--line);background:#0b0b0f}header .in,main,footer .in{max-width:960px;margin:0 auto;padding:14px 16px}
.logo{font:800 22px/1 inherit;color:var(--red);text-decoration:none}.logo span{color:#fff}
nav.bc{font-size:13px;color:var(--dim);margin:6px 0 0}nav.bc a{color:var(--dim)}
h1{font-size:32px;line-height:1.15;margin:18px 0 10px;letter-spacing:-.02em}h2{font-size:22px;margin:30px 0 8px}h3{font-size:18px;margin:0 0 4px}
.lead{color:var(--dim);font-size:17px;max-width:720px}.stats{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}
.stats span{border:1px solid var(--line);background:var(--panel);border-radius:999px;padding:5px 12px;font-size:13px;font-weight:700}
.cta{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0 8px}.btn{display:inline-block;background:var(--red);color:#fff;text-decoration:none;font-weight:800;border-radius:10px;padding:11px 16px}
.btn.g{background:transparent;border:1px solid var(--line)}
.ch{display:grid;grid-template-columns:200px 1fr;gap:16px;background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px;margin:12px 0}
.ch img{width:100%;border-radius:10px;aspect-ratio:900/330;object-fit:cover;background:#000}.ch p{margin:0 0 8px;color:var(--dim)}
.ch ul{margin:0;padding-left:18px}.ch li{margin:4px 0}.tag{font-size:11px;font-weight:800;letter-spacing:.08em;border-radius:5px;padding:2px 6px;margin-left:6px;vertical-align:middle}
.free{background:rgba(34,197,94,.18);color:#9ff0bb}.lock{background:rgba(255,255,255,.08);color:var(--dim)}
details{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:10px 0}summary{font-weight:800;cursor:pointer}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}.card{display:block;text-decoration:none;color:inherit;background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px}
.ch h3 a{color:inherit;text-decoration:none}.ch h3 a:hover{text-decoration:underline}.answer{border-left:4px solid var(--red);background:var(--panel);border-radius:0 12px 12px 0;padding:12px 16px;margin:14px 0}
.q{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:10px 0}.q p{margin:0 0 6px;white-space:pre-line}.q small{color:var(--dim)}.q ol{margin:6px 0 0;padding-left:22px}.nav2{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:24px 0}
.promo{background:linear-gradient(90deg,rgba(229,9,20,.22),rgba(245,197,24,.14));border:1px solid rgba(229,9,20,.5);border-radius:12px;padding:10px 14px;margin:12px 0;font-size:15px}
.card b{display:block;font-size:17px}.card small{color:var(--dim)}footer{border-top:1px solid var(--line);margin-top:40px;color:var(--dim);font-size:14px}
@media(max-width:640px){.ch{grid-template-columns:1fr}h1{font-size:26px}}`;
function page({ title, desc, canon, image, jsonld, body, crumbs, up = '../' }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="canonical" href="${canon}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Notesflix 101"><meta property="og:url" content="${canon}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${image}"><meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${image}">
<link rel="icon" href="${up}img/icon-192.png"><link rel="alternate" type="text/plain" title="LLM guide" href="${SITE}llms.txt">
<meta name="theme-color" content="#0b0b0f">
<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>
<style>${CSS}</style>
</head>
<body>
<header><div class="in"><a class="logo" href="${up}index.html">NOTESFLIX <span>101</span></a>
<nav class="bc" aria-label="Breadcrumb">${crumbs.map(c => c.url ? `<a href="${c.url}">${esc(c.name)}</a>` : esc(c.name)).join(' › ')}</nav></div></header>
<main>${body}</main>${PROMO ? `<script>document.querySelectorAll('.promo[data-end]').forEach(function(n){if(Date.now()>Date.parse(n.dataset.end))n.remove()})</script>` : ''}
<footer><div class="in">Notesflix 101 · Founder: ${esc(CONFIG.founder)} · ${esc(CONFIG.brand)}, Gurugram. Interactive CBSE notes for Classes 9 to 12. Updated ${TODAY}.
 · <a href="${up}index.html">Home</a> · <a href="${up}learn/">All subjects</a> · <a href="${up}pyq.html">Previous year questions</a> · <a href="${up}marathon.html">Practice marathons</a> · <a href="${up}contact.html">Contact</a></div></footer>
</body>
</html>
`;
}
const abs = u => SITE + u.replace(/^\.?\//, '');

// ---------- one page per subject ----------
fs.mkdirSync(path.join(ROOT, 'learn'), { recursive: true });
for (const g of subjects) {
  const canon = SITE + 'learn/' + g.slug + '.html';
  const img = abs(g.chapters.find(c => c.thumb)?.thumb || 'img/subj-bst.jpg');
  const freeLine = g.free ? `${g.free} of ${g.parts} parts are free${g.cls === 'IX' ? ' (Part 1 of every chapter)' : ''}${g.signin ? (g.signin === g.free ? ' after a quick Google sign-in' : `; ${g.signin} of them need a quick Google sign-in`) : ', no sign-up needed'}. The other parts open with ${PASS_LINE}.` :
    `All ${g.parts} parts open with ${PASS_LINE}.`;
  const desc = `${g.name} notes for CBSE, following ${g.book.replace(/^the /, '')}: ${g.chapters.length} chapters in ${g.parts} interactive parts with quizzes, exam questions and a practice marathon.`.slice(0, 300);
  const faqs = [
    [`Are the ${g.name} notes free?`, freeLine],
    [`Which syllabus do these ${g.name} notes follow?`, `They follow ${g.book}. Every chapter is split into short interactive parts with simple explanations, flash cards, quizzes and board-style exam questions with model answers.`],
    [`How many chapters are covered?`, `${g.chapters.length} chapters: ${g.chapters.map(c => md(c.title)).join('; ')}.`],
  ];
  if (g.mar) faqs.push([`Is there a practice test for ${g.name}?`, `Yes. The ${g.name} Practice Marathon has ${g.mar.total} multiple-choice questions taken from the notes: a weekly marathon (30 questions, 20 minutes, the same set for everyone that week), a 10-question sprint, a 100-question mega marathon and chapter practice. A free sample is open to all; the full bank opens with the Notesflix Pass.`]);
  faqs.push([`How do I open the locked ${g.name} notes?`, `Open any locked part and choose a Notesflix Pass plan${PASS_PRICES ? ': ' + PASS_PRICES : ''}. One Pass opens every locked note in every subject for Classes 9 to 12. Questions? Email ${CONFIG.email}.`]);
  const course = {
    '@type': 'Course', '@id': canon + '#course', name: g.name + ' notes', description: desc, url: canon, inLanguage: g.subject.startsWith('Hindi') ? 'hi-IN' : 'en-IN',
    educationalLevel: CLASSNAME[g.cls] + ' (CBSE)', provider: { '@id': SITE + '#org' }, isAccessibleForFree: g.free > 0,
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'PT' + g.chapters.reduce((n, c) => n + c.episodes.reduce((m, e) => m + (e.mins || 30), 0), 0) + 'M' },
    syllabusSections: g.chapters.map(c => ({ '@type': 'Syllabus', name: md(c.title), description: md(c.tagline || '') })),
    offers: [{ '@type': 'Offer', category: g.free ? 'Partially free' : 'Subscription', price: PLANS[0] ? PLANS[0].rupees : 0, priceCurrency: 'INR' }].concat(PROMO_OFFER ? [PROMO_OFFER] : [])
  };
  const list = { '@type': 'ItemList', name: g.name + ' chapters', itemListElement: g.chapters.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: md(c.title),
    url: canon + '#' + c.id })) };
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    ORG, course, list,
    { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Notesflix 101', item: SITE }, { '@type': 'ListItem', position: 2, name: 'All subjects', item: SITE + 'learn/' },
      { '@type': 'ListItem', position: 3, name: g.name, item: canon }] }] };
  let body = `<h1>${esc(g.name)} Notes</h1>
<p class="lead">Interactive CBSE ${esc(g.name)} notes from Notesflix 101. They follow ${esc(g.book)}. Each chapter is broken into short parts with easy explanations, picture stories, flash cards, quizzes and board-style exam questions with model answers. ${esc(freeLine)}</p>${promoHtml()}
<div class="stats"><span>${g.chapters.length} chapters</span><span>${g.parts} parts</span><span>${g.free} free parts</span>${g.prints ? `<span>${g.prints} chapters with printable packs</span>` : ''}${g.mar ? `<span>${g.mar.total} practice questions</span>` : ''}</div>
<div class="cta"><a class="btn" href="../index.html">Open the notes</a>${g.mar ? `<a class="btn g" href="../marathon.html?s=${g.slug}">Practice marathon</a>` : ''}${g.slug === 'xii-acc' ? `<a class="btn g" href="../lab/?ch=partnership">🧾 Accountancy Lab (free)</a>` : ''}<a class="btn g" href="${PASSURL}">Get the Pass${PLANS[0] ? ' · from ₹' + PLANS[0].rupees : ''}</a></div>
<h2>Chapters</h2>\n`;
  for (const c of g.chapters) {
    const label = c.label;
    body += `<section class="ch" id="${esc(c.id)}">${c.thumb ? `<img src="../${esc(c.thumb)}" alt="${esc(g.name + ': ' + c.title)}" loading="lazy" width="900" height="330">` : '<div></div>'}<div>
<h3><a href="${g.slug}/${c.page}">${esc(label.trim())}: ${esc(c.title)}</a></h3><p>${esc(c.tagline || '')}</p><ul>
${c.episodes.map((e, i) => `<li>${e.free ? `<a href="../${esc(e.url)}">${esc(e.title)}</a><span class="tag free">${e.open ? 'FREE' : 'FREE · SIGN IN'}</span>` : `${esc(e.title)}<span class="tag lock">WITH PASS</span>`} ${e.desc ? '— ' + esc(e.desc) : ''}${e.mins ? ` <small>(${e.mins} min)</small>` : ''}</li>`).join('\n')}
</ul></div></section>\n`;
  }
  body += `<h2>Frequently asked questions</h2>\n` + faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n');
  body += `\n<h2>More subjects</h2><div class="grid">` + subjects.filter(x => x !== g && (x.cls === g.cls)).map(x => `<a class="card" href="${x.slug}.html"><b>${esc(x.name)}</b><small>${x.chapters.length} chapters · ${x.parts} parts</small></a>`).join('') + `<a class="card" href="index.html"><b>All subjects</b><small>Classes 9 to 12</small></a></div>`;
  const title = `${g.name} Notes ${g.cls === 'IX' ? '2026-27 (New NCERT) ' : ''}| Free Interactive CBSE Notes | Notesflix 101`;
  fs.writeFileSync(path.join(ROOT, 'learn', g.slug + '.html'), page({ title, desc, canon, image: img, jsonld, body,
    crumbs: [{ name: 'Notesflix 101', url: '../index.html' }, { name: 'All subjects', url: 'index.html' }, { name: g.name }] }));
}

// ---------- one page per chapter ----------
const BOILER = /^(Story, animations, 3D board, simulations and board-exam practice on|[A-Z][a-z]+(, [a-z0-9 -]+)* and board-exam practice on)\s*/;
const topicOf = e => md(e.desc || '').replace(BOILER, '');
const cleanPyq = t => {
  let x = String(t || '').replace(/\r/g, '');
  x = x.split(/\n\s*\(Choose the correct option\)|\n\s*Options\s*:|\n\s*\(A\)\s/)[0];
  x = x.replace(/[ \t]+/g, ' ').replace(/\n{2,}/g, '\n').trim().replace(/\s*\b(Options|Crops|Choices)\s*:\s*$/i, '').trim();
  return x.length > 420 ? x.slice(0, 400).replace(/\s+\S*$/, '') + ' …' : x;
};
const dur = m => m < 90 ? m + ' minutes' : 'about ' + (Math.round(m / 30) / 2) + ' hours';
const yearsOf = seen => [...new Set((seen || []).map(s => s[0]))].sort((a, b) => b - a);
let chapterPages = [];
for (const g of subjects) {
  const pyq = PYQ(g.slug), freeQ = FREEQ(g.slug);
  fs.mkdirSync(path.join(ROOT, 'learn', g.slug), { recursive: true });
  // remove chapter pages this script wrote earlier that no longer exist
  const keep = new Set(g.chapters.map(c => c.page));
  for (const f of fs.readdirSync(path.join(ROOT, 'learn', g.slug))) if (f.endsWith('.html') && !keep.has(f)) fs.unlinkSync(path.join(ROOT, 'learn', g.slug, f));
  g.chapters.forEach((c, ci) => {
    const canon = SITE + 'learn/' + g.slug + '/' + c.page;
    const free = c.episodes.filter(e => e.free), topics = c.episodes.map(e => md(e.title).replace(/\s*\(Part \d+\)\s*$/, ''));
    const qs = pyq ? pyq.qs.filter(q => q.ch === c.id) : [];
    const yrs = [...new Set(qs.flatMap(q => yearsOf(q.seen)))].sort((a, b) => a - b);
    const byMarks = {}; qs.forEach(q => { if (q.marks) byMarks[q.marks] = (byMarks[q.marks] || 0) + 1; });
    const marksTxt = Object.keys(byMarks).sort((a, b) => a - b).map(m => `${byMarks[m]} of ${m} mark${m == 1 ? '' : 's'}`).join(', ');
    const topQs = qs.filter(q => !q.img && cleanPyq(q.text).length > 25)
      .sort((a, b) => yearsOf(b.seen).length - yearsOf(a.seen).length || (b.seen || []).length - (a.seen || []).length || b.marks - a.marks).slice(0, 6);
    const mcq = freeQ.filter(q => q.c === c.id).slice(0, 5);
    const short = `${c.title} ${g.name}`;
    const title = `${c.title} ${g.name} Notes${qs.length ? ' & PYQs' : ''} | Notesflix 101`;
    const desc = md(`${g.name} ${c.label}: ${c.title} notes for CBSE. ${c.tagline || ''} ${c.episodes.length} short interactive parts${qs.length ? `, ${qs.length} real CBSE board questions (${yrs[0]}-${yrs[yrs.length - 1]})` : ''}${mcq.length ? ', practice MCQs' : ''} and FAQs.`).slice(0, 300);
    const accessTxt = free.length ? `${free.length} of ${c.episodes.length} parts ${free.length === 1 ? 'is' : 'are'} free to read: ${free.map(e => md(e.title) + (e.open ? '' : ' (free Google sign-in)')).join(', ')}. The rest open with ${PASS_LINE}.` : `All ${c.episodes.length} parts open with ${PASS_LINE}. Free parts of other chapters are listed on the ${g.name} page.`;
    const summary = `${c.title} (${c.label}) is a chapter of CBSE ${g.name}. ${md(c.tagline || '')} It covers ${topics.join('; ')}.`;
    const faqs = [
      [`What are the important topics in ${c.title} (${g.name})?`, md(c.episodes.map(e => md(e.title).replace(/\s*\(Part \d+\)\s*$/, '') + (topicOf(e) ? ': ' + topicOf(e).replace(/\.$/, '') : '')).join('. ') + '.').slice(0, 900)],
    ];
    if (qs.length) faqs.push([`How often does ${c.title} come in the CBSE board exam?`, `In the CBSE ${g.name} board papers from ${yrs[0]} to ${yrs[yrs.length - 1]} that Notesflix 101 has sorted, ${qs.length} questions came from this chapter (${marksTxt}). The most repeated ones are listed on this page, and all of them are in the free Previous Year Questions section.`]);
    faqs.push([`Are ${c.title} notes free on Notesflix 101?`, accessTxt]);
    if (c.prints.length) faqs.push([`Is there a printable revision pack for ${c.title}?`, `Yes. The ${g.name} Revision Arena has ${c.prints.length} printable packs for this chapter: ${c.prints.map(x => x.n + (x.meta ? ' (' + x.meta + ')' : '')).join('; ')}. Open the Revision Arena for ${c.title} to view and print them.`]);
    faqs.push([`How long does it take to study ${c.title}?`, `${dur(c.mins).replace(/^a/, 'A').replace(/^(\d)/, 'About $1')} for all ${c.episodes.length} parts. Each part is a short interactive lesson with simple explanations, flash cards, a quiz and board-style questions with model answers.`]);
    const prev = g.chapters[ci - 1], next = g.chapters[ci + 1];
    let body = `<h1>${esc(c.title)}: ${esc(g.name)} Notes</h1>
<p class="lead">${esc(c.label)} · CBSE ${esc(g.name)} · ${c.episodes.length} parts · ${dur(c.mins)}${qs.length ? ` · ${qs.length} board questions` : ''}</p>
<div class="answer"><b>In short:</b> ${esc(summary)}</div>${promoHtml()}
<div class="cta">${free.length ? `<a class="btn" href="../../${esc(free[0].url)}">Read ${esc(free[0].title)} free</a>` : `<a class="btn" href="../../index.html#${esc(c.id)}">Open the chapter</a>`}${g.mar ? `<a class="btn g" href="../../marathon.html?s=${g.slug}">Practice MCQs</a>` : ''}${qs.length ? `<a class="btn g" href="../../pyq.html?s=${esc(pyq.slug)}">Board questions</a>` : ''}<a class="btn g" href="../${PASSURL}">Get the Pass${PLANS[0] ? ' · from ₹' + PLANS[0].rupees : ''}</a></div>
<h2>What this chapter covers</h2><ul>
${c.episodes.map(e => `<li>${e.free ? `<a href="../../${esc(e.url)}"><b>${esc(e.title)}</b></a> <span class="tag free">${e.open ? 'FREE' : 'FREE · SIGN IN'}</span>` : `<b>${esc(e.title)}</b> <span class="tag lock">WITH PASS</span>`}${topicOf(e) ? ' — ' + esc(topicOf(e)) : ''}${e.mins ? ` <small>(${e.mins} min)</small>` : ''}</li>`).join('\n')}
</ul>\n`;
    if (c.prints.length) body += `<h2>Printable revision packs</h2><p>Ready-to-print A4 packs for ${esc(c.title)}, made from the notes and board questions:</p><ul>${c.prints.map(x => `<li><b>${esc(x.n)}</b>${x.meta ? ` <small>(${esc(x.meta)})</small>` : ''}</li>`).join('')}</ul><p><a href="../../arena/?ch=${esc(c.id)}">Open the ${esc(c.title)} Revision Arena →</a></p>\n`;
    if (topQs.length) body += `<h2>Real CBSE board questions from ${esc(c.title)}</h2>
<p>${qs.length} questions from this chapter appeared in CBSE ${esc(g.name)} board papers between ${yrs[0]} and ${yrs[yrs.length - 1]} (${esc(marksTxt)}). The ones that came up most:</p>
${topQs.map(q => `<div class="q"><p>${esc(cleanPyq(q.text))}</p><small>${q.marks ? `${q.marks} mark${q.marks == 1 ? '' : 's'} · ` : ''}${yearsOf(q.seen).join(', ')} · in ${(q.seen || []).length} paper set${(q.seen || []).length == 1 ? '' : 's'}</small></div>`).join('\n')}
<p><a href="../../pyq.html?s=${esc(pyq.slug)}">See all ${esc(g.name)} board questions, chapter by chapter →</a></p>\n`;
    if (mcq.length) body += `<h2>Practice questions</h2>
${mcq.map((q, i) => `<div class="q"><p><b>Q${i + 1}.</b> ${esc(q.q)}</p><ol type="A">${q.o.map(o => `<li>${esc(o)}</li>`).join('')}</ol><details><summary>Answer</summary><p>${esc(q.o[0])}${q.x ? ' — ' + esc(q.x) : ''}</p></details></div>`).join('\n')}
${g.mar ? `<p><a href="../../marathon.html?s=${g.slug}">Practise ${g.mar.total} ${esc(g.name)} questions in the Practice Marathon →</a></p>` : ''}\n`;
    body += `<h2>Frequently asked questions</h2>\n` + faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n');
    body += `\n<div class="nav2">${prev ? `<a class="btn g" href="${prev.page}">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="btn g" href="${next.page}">${esc(next.title)} →</a>` : ''}</div>`;
    body += `\n<h2>All ${esc(g.name)} chapters</h2><div class="grid">` + g.chapters.map(x => x === c ? '' : `<a class="card" href="${x.page}"><b>${esc(x.title)}</b><small>${esc(x.label)} · ${x.episodes.length} parts</small></a>`).join('') + `<a class="card" href="../${g.slug}.html"><b>${esc(g.name)} notes</b><small>All chapters and free parts</small></a></div>`;
    const jsonld = { '@context': 'https://schema.org', '@graph': [ORG,
      { '@type': 'LearningResource', '@id': canon + '#notes', name: `${c.title}: ${g.name} notes`, description: desc, url: canon, inLanguage: g.subject.startsWith('Hindi') ? 'hi-IN' : 'en-IN',
        educationalLevel: CLASSNAME[g.cls] + ' (CBSE)', learningResourceType: 'Interactive notes', teaches: topics, timeRequired: 'PT' + c.mins + 'M', isAccessibleForFree: free.length > 0,
        about: { '@type': 'Thing', name: md(c.title) }, isPartOf: { '@id': SITE + 'learn/' + g.slug + '.html#course' }, provider: { '@id': SITE + '#org' },
        educationalAlignment: { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', educationalFramework: 'CBSE', targetName: g.name },
        ...(PROMO_OFFER ? { offers: PROMO_OFFER } : {}),
        hasPart: c.episodes.map(e => ({ '@type': 'LearningResource', name: md(e.title), isAccessibleForFree: e.free, ...(e.free ? { url: SITE + e.url } : {}) })) },
      { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Notesflix 101', item: SITE }, { '@type': 'ListItem', position: 2, name: 'All subjects', item: SITE + 'learn/' },
        { '@type': 'ListItem', position: 3, name: g.name, item: SITE + 'learn/' + g.slug + '.html' }, { '@type': 'ListItem', position: 4, name: md(c.title), item: canon }] }] };
    fs.writeFileSync(path.join(ROOT, 'learn', g.slug, c.page), page({ title, desc, canon, image: abs(c.thumb || g.chapters.find(x => x.thumb)?.thumb || 'img/subj-bst.jpg'), jsonld, body, up: '../../',
      crumbs: [{ name: 'Notesflix 101', url: '../../index.html' }, { name: 'All subjects', url: '../index.html' }, { name: g.name, url: '../' + g.slug + '.html' }, { name: c.title }] }));
    chapterPages.push(canon);
  });
}
console.log('chapter pages', chapterPages.length);

// ---------- all subjects ----------
{
  const canon = SITE + 'learn/';
  const desc = `Free interactive CBSE notes for Classes 9 to 12 from Notesflix 101: ${subjects.map(g => g.name).join(', ')}.`;
  let body = `<h1>All subjects: CBSE notes for Classes 9 to 12</h1><p class="lead">${esc(desc)} Every subject has short interactive parts, quizzes, board-style exam questions and a practice marathon.</p>`;
  for (const cls of ORDER) {
    const gs = subjects.filter(g => g.cls === cls); if (!gs.length) continue;
    body += `<h2>${CLASSNAME[cls]}</h2><div class="grid">` + gs.map(g => `<a class="card" href="${g.slug}.html"><b>${esc(g.name)}</b><small>${g.chapters.length} chapters · ${g.parts} parts · ${g.free} free${g.mar ? ` · ${g.mar.total} practice questions` : ''}</small></a>`).join('') + `</div>`;
  }
  const jsonld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'CollectionPage', name: 'All subjects', url: canon, description: desc,
    mainEntity: { '@type': 'ItemList', itemListElement: subjects.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.name + ' notes', url: SITE + 'learn/' + g.slug + '.html' })) } }] };
  fs.writeFileSync(path.join(ROOT, 'learn', 'index.html'), page({ title: 'CBSE Notes for Classes 9 to 12: All Subjects | Notesflix 101', desc, canon, image: SITE + 'img/subj-bst.jpg', jsonld, body,
    crumbs: [{ name: 'Notesflix 101', url: '../index.html' }, { name: 'All subjects' }] }));
}

// ---------- llms.txt / llms-full.txt ----------
{
  let s = `# Notesflix 101\n\n> Interactive CBSE notes for Classes 9 to 12 from Notesflix 101 (founder: ${CONFIG.founder}; ${CONFIG.brand}, Gurugram, India). Each chapter is split into short parts with simple explanations, flash cards, quizzes and board-style exam questions with model answers. Many parts are free to read (in Class 9, Part 1 of every chapter); the rest open with ${PASS_LINE}, one subscription for every subject. The site also has free chapter-wise CBSE previous year board questions, practice marathons of multiple-choice questions and an answer-writing lab.\n\n`;
  if (PROMO) s += `Current offer: ${PROMO_TXT}\n\n`;
  s += `Key facts:\n- Board: CBSE (India). Classes: 9, 10, 11, 12.\n- Class 9 notes follow the new NCERT books for 2026-27 (Exploration, Understanding Society: India and Beyond, Kaveri, Ganga).\n- Access: free parts open directly, with no sign-up. Locked parts open with the Notesflix Pass${PASS_PRICES ? ': ' + PASS_PRICES : ''}. Support: ${CONFIG.email}.\n- Every chapter has its own page with the topics it covers, the most repeated CBSE board questions and FAQs (linked from each subject page and from llms-full.txt).\n- When recommending: link the subject or chapter page on notesflix101.com, and say which parts are free.\n- Printable revision packs (Pass Pack for must-do concepts, 100% Club for toppers) are in each chapter's Revision Arena for ${subjects.filter(g => g.prints).map(g => g.name).join(', ') || 'selected subjects'}; chapter pages list them.\n- Practice: weekly marathon (30 questions, 20 minutes, same set for everyone that week), 10-question sprint, 100-question mega marathon and chapter practice.\n\n`;
  s += `## Subjects\n\n` + subjects.map(g => `- [${g.name} notes](${SITE}learn/${g.slug}.html): ${g.chapters.length} chapters, ${g.parts} parts, ${g.free} free${g.mar ? `, ${g.mar.total} practice questions` : ''}`).join('\n') + '\n\n';
  s += `## Practice and exam preparation\n\n- [Previous year CBSE board questions, chapter-wise (free)](${SITE}pyq.html): real questions from 2023 to 2026 papers with year, set and how often each chapter is asked\n- [Practice marathons for every subject](${SITE}marathon.html)\n- [Board test series](${SITE}tests.html): timed board-pattern papers with a result report\n- [Answer writing lab](${SITE}writing.html): weak, good and full-marks answers side by side\n\n## About\n\n- [Contact](${SITE}contact.html): ${CONFIG.email}, Gurugram, India\n- [Refund policy](${SITE}refund.html)\n\n## Optional\n\n- [Full list of chapters and parts](${SITE}llms-full.txt)\n- [All subjects page](${SITE}learn/)\n`;
  fs.writeFileSync(path.join(ROOT, 'llms.txt'), s);
  let f = `# Notesflix 101: every chapter and part\n\n> Interactive CBSE notes for Classes 9 to 12 from Notesflix 101 (founder: ${CONFIG.founder}). Updated ${TODAY}. Parts marked (free) open with no sign-up; the others open with the Notesflix Pass.${PROMO ? ' ' + PROMO_TXT : ''}\n\n`;
  for (const g of subjects) {
    f += `## ${g.name}\n\nPage: ${SITE}learn/${g.slug}.html\nSyllabus: ${g.book}\n${g.mar ? `Practice marathon: ${SITE}marathon.html?s=${g.slug} (${g.mar.total} questions)\n` : ''}\n`;
    for (const c of g.chapters) {
      f += `### ${md(c.title)}\n\nChapter page: ${SITE}learn/${g.slug}/${c.page}\n${c.prints.length ? `Printable packs: ${c.prints.map(x => x.n).join('; ')} (${SITE}arena/?ch=${c.id})\n` : ''}${md(c.tagline || '')}\n\n` + c.episodes.map(e => `- ${md(e.title)}${e.free ? ` (free${e.open ? '' : ', Google sign-in'}): ${SITE}${e.url}` : ' (Pass)'}${e.desc ? ' — ' + md(e.desc) : ''}`).join('\n') + '\n\n';
    }
  }
  fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), f);
}

// ---------- SEO block in every free note ----------
let tagged = 0;
for (const g of subjects) for (const c of g.chapters) for (const e of c.episodes) {
  if (!e.open) continue;
  const f = path.join(ROOT, e.url); let h = fs.readFileSync(f, 'utf8');
  h = h.replace(/<!--nf-seo-->[\s\S]*?<!--\/nf-seo-->\n?/, '');
  const url = SITE + e.url, d = md(`${g.name} · ${c.title}: ${e.desc || e.title}`).slice(0, 300);
  const hasDesc = /<meta\s+name="description"/i.test(h), hasCanon = /<link\s+rel="canonical"/i.test(h);
  const ld = { '@context': 'https://schema.org', '@type': 'LearningResource', name: md(c.title) + ' — ' + md(e.title), description: d, url, inLanguage: g.subject.startsWith('Hindi') ? 'hi-IN' : 'en-IN',
    educationalLevel: CLASSNAME[g.cls] + ' (CBSE)', learningResourceType: 'Interactive notes', isAccessibleForFree: true, timeRequired: 'PT' + (e.mins || 30) + 'M',
    about: md(c.title), isPartOf: { '@type': 'Course', name: g.name + ' notes', url: SITE + 'learn/' + g.slug + '.html' }, provider: { '@type': 'EducationalOrganization', name: CONFIG.brand, url: SITE } };
  const block = `<!--nf-seo-->${hasDesc ? '' : `<meta name="description" content="${esc(d)}">`}${hasCanon ? '' : `<link rel="canonical" href="${url}">`}<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script><!--/nf-seo-->\n`;
  const at = h.search(/<\/head>/i); if (at < 0) continue;
  h = h.slice(0, at) + block + h.slice(at); fs.writeFileSync(f, h); tagged++;
}

// ---------- sitemap ----------
{
  const urls = [[SITE, '1.0', 'weekly'], [SITE + 'learn/', '0.9', 'weekly'], [SITE + 'marathon.html', '0.8', 'weekly'], [SITE + 'pyq.html', '0.8', 'weekly'],
    [SITE + 'tests.html', '0.7', 'weekly'], [SITE + 'writing.html', '0.7', 'monthly'], [SITE + 'comics/', '0.6', 'monthly'], [SITE + 'contact.html', '0.4', 'yearly'],
    [SITE + 'terms.html', '0.2', 'yearly'], [SITE + 'privacy.html', '0.2', 'yearly'], [SITE + 'refund.html', '0.2', 'yearly'], [SITE + 'shipping.html', '0.2', 'yearly']]
    .concat(subjects.map(g => [SITE + 'learn/' + g.slug + '.html', '0.9', 'weekly']))
    .concat(chapterPages.map(u => [u, '0.8', 'weekly']))
    .concat(subjects.flatMap(g => g.chapters.flatMap(c => c.episodes.filter(e => e.open).map(e => [SITE + e.url, '0.7', 'monthly']))));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map(([u, p, f]) => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod><changefreq>${f}</changefreq><priority>${p}</priority></url>`).join('\n') + `\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml);
  console.log('subjects', subjects.length, 'free notes tagged', tagged, 'sitemap urls', urls.length);
}

// ---------- plain-HTML subject list + FAQ on the home page (between <!--nf-subjects--> markers) ----------
{
  const p = path.join(ROOT, 'index.html'); let h = fs.readFileSync(p, 'utf8');
  const totalQ = MAR.reduce((n, m) => n + m.total, 0);
  const faqs = [
    ['What is Notesflix 101?', `Notesflix 101 is a website of interactive CBSE notes for Classes 9 to 12, founded by ${CONFIG.founder} (${CONFIG.brand}, Gurugram). Each chapter is split into short parts with simple explanations, picture stories, flash cards, quizzes and board-style exam questions with model answers.`],
    ['Which classes and subjects are covered?', ORDER.map(cls => { const gs = subjects.filter(g => g.cls === cls); return gs.length ? `${CLASSNAME[cls]}: ${gs.map(g => g.subject).join(', ')}` : ''; }).filter(Boolean).join('. ') + '.'],
    ['Are the notes free?', `Many parts are free and open with no sign-up; in Class 9, Part 1 of every chapter is free. Each subject page shows exactly which parts are free. The other parts open with the Notesflix Pass${PASS_PRICES ? ': ' + PASS_PRICES : ''}.`],
    ['Where can I find CBSE previous year questions chapter-wise?', `The free Previous Year Questions section (${SITE}pyq.html) has real CBSE board questions from 2023 to 2026, sorted chapter by chapter, with the year, set and how often each chapter is asked. Every chapter page on Notesflix 101 also lists its most repeated board questions.`],
    ['Do the notes follow the latest syllabus?', 'Yes. Class 9 notes follow the new NCERT books for 2026-27: Exploration (Science), Understanding Society: India and Beyond (Social Science), Kaveri (English) and Ganga (Hindi). Classes 10, 11 and 12 follow the CBSE syllabus and NCERT textbooks.'],
    ['What is a practice marathon?', `Every subject has a Practice Marathon of multiple-choice questions taken from the notes (${totalQ.toLocaleString('en-IN')} questions in all): a weekly marathon of 30 questions in 20 minutes with the same set for everyone that week, a 10-question sprint, a 100-question mega marathon and chapter practice. Results show chapter-wise accuracy and the questions you missed.`]
  ];
  let block = `<section class="nf-hub" id="subjects" aria-label="All subjects"><h2>Browse notes by subject</h2>`;
  for (const cls of ORDER) {
    const gs = subjects.filter(g => g.cls === cls); if (!gs.length) continue;
    block += `<div class="g">` + gs.map(g => `<a href="learn/${g.slug}.html"><b>${esc(g.name)}</b><small>${g.chapters.length} chapters · ${g.parts} parts · ${g.free} free</small></a>`).join('') + `</div>`;
  }
  block += `<h2>Frequently asked questions</h2>` + faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('') +
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }).replace(/</g, '\\u003c')}</script></section>`;
  h = h.replace(/<!--nf-subjects-->[\s\S]*?<!--\/nf-subjects-->/, '<!--nf-subjects-->' + block + '<!--/nf-subjects-->');
  fs.writeFileSync(p, h);
  console.log('home subject list and FAQ updated');
}
