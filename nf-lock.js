/* Notesflix 101: the screen a student sees on a locked note, plus the unlock logic.
   Every locked note in notes/ loads this one file, so a change here reaches all of them.
   The note page itself only holds P (the encrypted note) and META (title, chapter, tier, other parts),
   both written by _factory/tools/lockshell.js.

   STUDENT REVIEWS: add real quotes here (with the student's permission). The block stays hidden while the list is empty.
   Example: { q: "The flip cards made revision so fast.", n: "Riya", c: "Class 12 Commerce" }            */
var NF_REVIEWS = [
];
/* WhatsApp help number (country code, no +). Leave empty to hide the WhatsApp button. */
var NF_WHATSAPP = "918130122362";

(function () {
  "use strict";
  var KEY = "nf101.pass";
  var M = window.META || {};
  var P = window.P;
  var PAY = window.NF_PAY || {}, AUTH = window.NF_AUTH || {};
  var payOn = !!(PAY.enabled && PAY.worker);
  var NOTE = (location.pathname.split("/").pop() || "").replace(/\.html$/, "");
  var HERE = "notes/" + NOTE + ".html";
  var root = document.getElementById("nfl");
  var user = null;

  // A note page opened inside another note's frame (e.g. a script link): show it as the whole page instead.
  if (window.top !== window.self) { try { if (window.top.location.origin === location.origin) window.top.location.replace(location.href); } catch (e) {} }

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function trk(ev, p, cb) {
    var d = false; var f = function () { if (!d) { d = true; cb && cb(); } };
    try { if (window.gtag) { gtag("event", ev, Object.assign({ note_id: NOTE, note_tier: M.tier || "" }, p || {}, { event_callback: f, event_timeout: 700 })); setTimeout(f, 800); } else f(); } catch (e) { f(); }
  }
  var b64 = function (s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); };

  /* ---------- decrypt + show (unchanged behaviour) ---------- */
  async function open(pw) {
    var base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"]);
    var key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64(P.s), iterations: 250000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    var pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(P.i) }, key, b64(P.c));
    return new TextDecoder().decode(pt);
  }
  function show(html) {
    // Open the note inside this same page (full-screen frame). The address stays notes/<id>.html, so refresh,
    // back, home-screen apps and in-app browsers all work.
    var base = new URL(".", location.href).href;
    var inject = '<base href="' + base + '" target="_top">';
    var doc = /<head[^>]*>/i.test(html) ? html.replace(/<head([^>]*)>/i, function (m) { return m + inject; }) : inject + html;
    doc = doc.replace(/<\/body>/i, '<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href^=\\"#\\"]");if(!a)return;var id=a.getAttribute("href").slice(1);var el=id&&document.getElementById(id);e.preventDefault();if(el)el.scrollIntoView({behavior:"smooth"});else if(id){try{location.hash=id}catch(x){}}});<\/script></body>');
    var t = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i); if (t) document.title = t[1].replace(/<[^>]*>/g, "").trim();
    var f = document.createElement("iframe");
    f.title = document.title || "Note"; f.setAttribute("allow", "fullscreen; autoplay; clipboard-write; encrypted-media"); f.allowFullscreen = true;
    f.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;border:0;margin:0;display:block;background:#fff;z-index:2147483647";
    f.addEventListener("load", function () { try { var w = f.contentWindow; w.focus(); var h = decodeURIComponent(location.hash.slice(1)); var el = h && w.document.getElementById(h); if (el) el.scrollIntoView(); } catch (e) {} });
    document.documentElement.style.cssText = "height:100%;overflow:hidden";
    document.body.style.cssText = "margin:0;height:100%;overflow:hidden;background:#fff";
    document.querySelectorAll("body>main").forEach(function (m) { m.remove(); });
    f.srcdoc = doc; document.body.appendChild(f);
  }

  /* ---------- access ---------- */
  async function vaultKeys(u) {
    if (!payOn || !u || !AUTH.firebase) return [];
    var out = [], tok; try { tok = await u.getIdToken(); } catch (e) { return out; }
    for (var d of ["free", "pass"]) {
      try {
        var r = await fetch("https://firestore.googleapis.com/v1/projects/" + AUTH.firebase.projectId + "/databases/(default)/documents/vault/" + d, { headers: { Authorization: "Bearer " + tok } });
        if (r.ok) { var j = await r.json(); var k = j.fields && j.fields.k && j.fields.k.stringValue; if (k) out.push([d, k]); }
      } catch (e) {}
    }
    return out;
  }
  async function tryOpen(u) {
    var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved) { try { var h = await open(saved); trk("note_unlock", { method: "saved" }, function () { show(h); }); return true; } catch (e) {} }
    var keys = await vaultKeys(u);
    for (var i = 0; i < keys.length; i++) { try { var h2 = await open(keys[i][1]); var m = keys[i][0] === "pass" ? "pass" : "free"; trk("note_unlock", { method: m }, function () { show(h2); }); return true; } catch (e) {} }
    return false;
  }
  // Same record login.html keeps (joinedAt is written once, never overwritten).
  async function saveStudent(u) {
    try {
      var tok = await u.getIdToken();
      var url = "https://firestore.googleapis.com/v1/projects/" + AUTH.firebase.projectId + "/databases/(default)/documents/students/" + u.uid;
      var has = false;
      try { var g = await fetch(url, { headers: { Authorization: "Bearer " + tok } }); if (g.ok) { var j = await g.json(); has = !!(j.fields && j.fields.joinedAt); } } catch (e) {}
      var fields = { name: { stringValue: u.displayName || "" }, email: { stringValue: u.email || "" }, lastSeen: { timestampValue: new Date().toISOString() } };
      var mask = ["name", "email", "lastSeen"];
      if (!has) {
        var c = u.metadata && u.metadata.creationTime ? new Date(u.metadata.creationTime) : null;
        fields.joinedAt = { timestampValue: (c && !isNaN(c) ? c : new Date()).toISOString() }; mask.push("joinedAt");
      }
      await fetch(url + "?" + mask.map(function (m) { return "updateMask.fieldPaths=" + m; }).join("&"), {
        method: "PATCH", headers: { Authorization: "Bearer " + tok, "Content-Type": "application/json" }, body: JSON.stringify({ fields: fields })
      });
    } catch (e) {}
  }

  /* ---------- pieces of the screen ---------- */
  var plans = (PAY.plans || []).slice();
  var cheapest = plans.reduce(function (a, p) { return !a || p.rupees < a.rupees ? p : a; }, null);
  function perMonth(p) { return Math.round(p.rupees / (p.days / 30.4)); }
  function perDay(p) { return (p.rupees / p.days).toFixed(1).replace(/\.0$/, ""); }
  var G = '<span class="g" aria-hidden="true"><svg viewBox="0 0 48 48" width="18" height="18"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg></span>';

  function head() {
    var crumbs = [M.cls ? "Class " + M.cls : "", M.subject || "", M.chNum ? "Chapter " + M.chNum : ""].filter(Boolean).join(" · ");
    return '<div class="kick">' + esc(crumbs) + "</div>" +
      "<h1>" + esc(M.title || "Notesflix note") + "</h1>" +
      (M.chTitle ? '<div class="ch">' + esc(M.chTitle) + "</div>" : "") +
      '<div class="meta">' + (M.mins ? "<span>⏱ " + esc(M.mins) + " min</span>" : "") + "<span>Interactive note</span><span>Board-style questions</span></div>" +
      (M.desc ? '<p class="desc">' + esc(M.desc) + "</p>" : "");
  }
  function planRows() {
    if (!plans.length) return "";
    return '<div class="plans" role="list">' + plans.map(function (p) {
      var sub = p.days <= 31 ? "≈ ₹" + perDay(p) + " a day" : "≈ ₹" + perMonth(p) + " a month";
      return '<a role="listitem" class="plan' + (p.best ? " best" : "") + '" href="../index.html#getpass" data-plan="' + esc(p.id) + '">' +
        "<span><b>" + esc(p.name) + "</b>" + (p.best ? '<em class="tag">BEST VALUE</em>' : "") + "<small>" + esc(sub) + "</small></span>" +
        '<span class="pr">₹' + esc(p.rupees) + "</span></a>";
    }).join("") + "</div>";
  }
  function passBlock() {
    var nCh = M.chParts || 0, nPass = M.chPass || 0;
    var perks = [
      nCh > 2 ? "All " + nCh + " parts of this chapter, in study order" : nCh === 2 ? "Both parts of this chapter, in study order" : "This full note, with every game and question",
      "Every locked note in every subject, Classes 9 to 12",
      "Case labs, practice arenas and previous-year questions",
      "New chapters added every week"
    ];
    return '<div class="badge lock">🔒 Part of the Notesflix Pass</div>' +
      '<h2 class="h2">Unlock this note' + (nPass > 1 ? " and " + (nPass - 1) + " more in this chapter" : "") + "</h2>" +
      '<ul class="perks">' + perks.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
      planRows() +
      '<a class="btn" id="buy" href="../index.html#getpass">Get the Pass' + (cheapest ? " · ₹" + esc(cheapest.rupees) : "") + "</a>" +
      '<ul class="trust"><li>Pay once, no auto-renewal</li><li>UPI, cards or net banking</li><li>Opens instantly on every device you sign in with</li></ul>';
  }
  function previewBlock() {
    var fr = (M.free || []).filter(function (e) { return e.u !== HERE; });
    if (!fr.length) return "";
    return '<section class="card"><h3>Try a free part first</h3><p class="mini">' + (M.freeScope === "chapter" ? "From this chapter. " : "From " + esc(M.subject || "this subject") + ". ") + "Free with Google sign-in.</p>" +
      fr.map(function (e) { return '<a class="row" data-prev href="../' + esc(e.u) + '"><span><b>' + esc(e.t) + "</b><small>" + esc(e.m ? e.m + " min · " : "") + 'Free</small></span><span class="go">▶</span></a>'; }).join("") + "</section>";
  }
  function chapterBlock() {
    var eps = M.parts || [];
    if (eps.length < 2) return "";
    return '<section class="card"><h3>In this chapter</h3>' + eps.map(function (e, i) {
      var me = e.u === HERE;
      return '<a class="row' + (me ? " me" : "") + '" href="../' + esc(e.u) + '"><span class="n">' + (i + 1) + "</span><span><b>" + esc(e.t) + "</b><small>" + (e.m ? esc(e.m) + " min · " : "") + (me ? "You are here" : e.f ? "Free" : "Pass") + "</small></span>" +
        '<span class="pill ' + (e.f ? "free" : "pass") + '">' + (e.f ? "FREE" : "PASS") + "</span></a>";
    }).join("") + "</section>";
  }
  function reviewsBlock() {
    if (!NF_REVIEWS.length) return "";
    return '<section class="card"><h3>What students say</h3>' + NF_REVIEWS.map(function (r) {
      return '<figure class="rev"><blockquote>“' + esc(r.q) + '”</blockquote><figcaption>' + esc(r.n) + (r.c ? " · " + esc(r.c) : "") + "</figcaption></figure>";
    }).join("") + "</section>";
  }
  function helpBlock() {
    var free = M.tier === "free";
    var wa = NF_WHATSAPP ? "https://wa.me/" + NF_WHATSAPP + "?text=" + encodeURIComponent((free ? "Hi, I need help opening a Notesflix note: " : "Hi, I have a question about the Notesflix Pass. Note: ") + (M.title || NOTE)) : "";
    return '<section class="card help"><h3>' + (free ? "Need help signing in?" : "Questions before you pay?") + '</h3><p class="mini">' + (free ? "Message us and we will help you open your notes." : "Ask about the Pass, payment or which notes are included.") + "</p>" +
      '<div class="two">' + (wa ? '<a class="btn wa" id="wa" href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp us</a>' : "") +
      '<a class="btn ghost" id="mail" href="mailto:support@notesflix101.com?subject=' + encodeURIComponent("Notesflix Pass question") + '">Email support</a></div>' +
      '<p class="fine">Made by Vishal Sir · C&amp;S Classes, Gurugram · <a href="../refund.html">Refund policy</a> · <a href="../terms.html">Terms</a></p></section>';
  }
  function pwBlock(openIt) {
    return '<details class="pw"' + (openIt ? " open" : "") + '><summary>C&amp;S Classes student? Use the class password</summary>' +
      '<form id="gate" autocomplete="off"><input id="pw" type="password" placeholder="Class password" aria-label="Class password" required>' +
      '<button class="btn ghost" type="submit">Open note</button><div class="err" id="err" role="alert"></div></form></details>';
  }
  function signInBtn(label) { return '<button class="btn gbtn" id="signin" type="button">' + G + "<span>" + label + "</span></button>"; }
  function frame(card, extra) {
    root.innerHTML = '<header class="top"><a class="logo" href="../index.html">NOTE<span>FLIX</span> 101</a></header>' +
      '<section class="card main">' + head() + card + "</section>" + (extra || "") + helpBlock();
    root.removeAttribute("aria-busy");
    wire();
  }

  /* ---------- screens ---------- */
  // 1. Not signed in, free note: one tap to sign in, then it opens.
  function viewFreeSignedOut() {
    frame('<div class="badge free">✓ Free note · no payment</div>' +
      '<h2 class="h2">Sign in once and it opens</h2>' +
      signInBtn("Continue with Google · it's free") +
      '<ul class="trust"><li>Takes about 10 seconds</li><li>Your progress and XP save to your account</li><li>All free notes open on every device</li></ul>' +
      '<div class="err" id="serr" role="alert"></div>', chapterBlock() + reviewsBlock());
    trk("note_gate", { gate: "login" });
  }
  // 2. Not signed in, Pass note: show the offer straight away; sign-in is for people who already have access.
  function viewPassSignedOut() {
    frame(passBlock() +
      '<div class="or"><span>Already have the Pass, or joined C&amp;S Classes?</span></div>' +
      signInBtn("Sign in with Google") +
      '<div class="err" id="serr" role="alert"></div>', previewBlock() + reviewsBlock() + chapterBlock());
    trk("note_gate", { gate: "login" });
  }
  // 3. Signed in but no access (Pass note).
  function viewPassSignedIn(msg) {
    frame(passBlock() +
      '<p class="who">Signed in as <b>' + esc(user && (user.email || user.displayName)) + '</b> · <button type="button" class="link" id="switch">Use another account</button></p>' +
      pwBlock(!!msg), previewBlock() + reviewsBlock() + chapterBlock());
    if (msg) $("err").textContent = msg;
    trk("note_gate", { gate: "password" });
  }
  // 4. Signed in, free note, but the free key did not open it (should not happen): keep the class password route.
  function viewFreeSignedIn(msg) {
    frame('<div class="badge free">✓ Free note</div><p class="desc">This note did not open automatically. Refresh the page, or enter the class password.</p>' + pwBlock(true));
    if (msg) $("err").textContent = msg;
    trk("note_gate", { gate: "password" });
  }
  function viewLoading(txt) {
    root.setAttribute("aria-busy", "true");
    root.innerHTML = '<header class="top"><a class="logo" href="../index.html">NOTE<span>FLIX</span> 101</a></header>' +
      '<section class="card main">' + head() + '<div class="wait"><span class="spin" aria-hidden="true"></span>' + esc(txt || "Checking your access…") + "</div></section>";
  }

  function wire() {
    var s = $("signin"); if (s) s.addEventListener("click", doSignIn);
    var sw = $("switch"); if (sw) sw.addEventListener("click", function () { try { firebase.auth().signOut().then(function () { location.reload(); }); } catch (e) { location.reload(); } });
    root.querySelectorAll('a[href="../index.html#getpass"]').forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault(); var href = a.getAttribute("href");
        trk("paywall_click", { from: "note", plan: a.getAttribute("data-plan") || "cta", signed_in: user ? "yes" : "no" }, function () { location.href = href; });
      });
    });
    root.querySelectorAll("a[data-prev]").forEach(function (a) { a.addEventListener("click", function () { trk("preview_click", { to: a.getAttribute("href") }); }); });
    var wa = $("wa"); if (wa) wa.addEventListener("click", function () { trk("help_click", { method: "whatsapp" }); });
    var ml = $("mail"); if (ml) ml.addEventListener("click", function () { trk("help_click", { method: "email" }); });
    var g = $("gate");
    if (g) g.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var pw = $("pw").value; $("err").textContent = "";
      try {
        var html = await open(pw);
        try { localStorage.setItem(KEY, pw); } catch (e) {}
        trk("note_unlock", { method: "typed" }, function () { show(html); });
      } catch (e) { trk("note_unlock_fail"); $("err").textContent = "That password is not right. Check with your teacher."; }
    });
  }

  async function doSignIn() {
    var btn = $("signin"), err = $("serr");
    trk("login_click", { from: "note" });
    if (err) err.textContent = "";
    if (!window.firebase || !firebase.auth) { location.href = "../login.html?next=" + encodeURIComponent(HERE); return; }
    btn.disabled = true;
    try {
      var prov = new firebase.auth.GoogleAuthProvider();
      prov.setCustomParameters({ prompt: "select_account" });
      var res = await firebase.auth().signInWithPopup(prov);
      try { if (window.gtag) gtag("event", (res.additionalUserInfo && res.additionalUserInfo.isNewUser) ? "sign_up" : "login", { method: "Google", page: "note", note_id: NOTE }); } catch (e) {}
      user = res.user;
      viewLoading("Signed in. Opening your note…");
      await saveStudent(user);
      if (await tryOpen(user)) return;
      M.tier === "free" ? viewFreeSignedIn() : viewPassSignedIn();
    } catch (e) {
      btn.disabled = false;
      var code = (e && e.code) || "";
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") { if (err) err.textContent = "Sign-in was closed. Tap the button to try again."; return; }
      // Pop-ups blocked (common inside Instagram/WhatsApp browsers): use the full sign-in page, which brings them back here.
      if (err) err.innerHTML = 'Sign-in could not open here. <a href="../login.html?next=' + encodeURIComponent(HERE) + '">Open the sign-in page</a> (it brings you back to this note).';
    }
  }

  /* ---------- start ---------- */
  (async function () {
    viewLoading();
    if (AUTH.requireLogin) {
      try {
        firebase.initializeApp(AUTH.firebase);
        user = await new Promise(function (res) { var un = firebase.auth().onAuthStateChanged(function (u) { un(); res(u); }); });
      } catch (e) { user = null; }
      if (!user) { M.tier === "free" ? viewFreeSignedOut() : viewPassSignedOut(); return; }
    }
    var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (await tryOpen(user)) return;
    var msg = saved ? "The saved password no longer works. Please enter the current one." : "";
    M.tier === "free" ? viewFreeSignedIn(msg) : viewPassSignedIn(msg);
  })();
})();
