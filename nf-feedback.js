/* Notesflix 101: "Found something missing?" feedback box at the end of every note.
   Plain notes load this file with <script src="../nf-feedback.js" defer>. Locked notes get it from nf-lock.js
   (show() adds the tag inside the opened note). New notes get it from _factory/tools/feedback.js.
   Change the wording or the email here only: every note picks it up. */
(function () {
  "use strict";
  if (window.__nfFeedback) return; window.__nfFeedback = 1;
  var EMAIL = "support@notesflix101.com";
  var STYLE = "sticky"; // chosen look (6 Dec 2026): "sticky". Others: "card", "soft"

  function run() {
    if (document.getElementById("nf-feedback")) return;
    var top = window, url = location.href, title = document.title;
    try { if (window.top !== window) { var tu = window.top.location.href; top = window.top; url = tu; title = top.document.title || title; } } catch (e) {}
    if (/^about:/.test(url)) url = "";
    title = (title || "Notesflix 101 note").replace(/\s*[|·]\s*Notesflix.*$/i, "").replace(/\s*·\s*Notes$/i, "").trim();
    var hi = /^hi/i.test(document.documentElement.lang || "");

    var T = hi ? {
      h: "कुछ छूट गया? हमें बताइए!",
      p: "अगर इस नोट में कोई टॉपिक छूट गया है, या आप चाहते हैं कि हम कुछ जोड़ें या बेहतर करें, तो देर मत कीजिए। हमें <b>" + EMAIL + "</b> पर मेल कीजिए, हम उसे ज़रूर जोड़ेंगे।",
      s: "आपका फ़ीडबैक इन नोट्स को सबके लिए बेहतर बनाता है।",
      b: "हमें मेल करें", c: "ईमेल कॉपी करें", ok: "कॉपी हो गया!"
    } : {
      h: "Found something missing?",
      p: "If a topic is missing from this note, or you want us to improve or add something, don't delay. Mail us at <b>" + EMAIL + "</b> and we'll definitely add it.",
      s: "Your feedback makes these notes better for every student.",
      b: "Mail us your feedback", c: "Copy email", ok: "Copied!"
    };
    var subject = "Note feedback: " + title;
    var body = "Hi Notesflix team,\n\nNote: " + title + (url ? "\nLink: " + url : "") + "\n\nWhat is missing / what should you add or improve:\n\n\nMy class:\n";
    var href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

    var css = ".w{letter-spacing:normal;word-spacing:normal;text-transform:none;text-shadow:none;font-style:normal;font:16px/1.55 system-ui,-apple-system,'Segoe UI',Roboto,'Noto Sans Devanagari',sans-serif;color:#1a1a1a;text-align:left}" +
      ".w *{box-sizing:border-box}" +
      ".w .nf-fb{position:relative;overflow:hidden;border-radius:18px;padding:24px 24px 22px 84px;text-align:left}" +
      ".w .nf-ic{position:absolute;left:22px;top:24px;width:44px;height:44px;border-radius:12px;display:grid;place-items:center}" +
      ".w .nf-ic svg{width:24px;height:24px}" +
      ".w h3{margin:0 0 6px;font-size:21px;line-height:1.25;font-weight:800;font-family:inherit;letter-spacing:0}" +
      ".w p{margin:0 0 6px;font:inherit}.w p b{font-weight:700;overflow-wrap:anywhere}" +
      ".w .nf-s{font-size:14px;opacity:.8;margin-bottom:16px}" +
      ".w .nf-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}" +
      ".w a.nf-b,.w button{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 20px;border-radius:999px;font-size:15px;line-height:1;font-weight:700;font-family:inherit;text-decoration:none;cursor:pointer;border:0}" +
      ".w button{background:transparent;border:1.5px solid currentColor;padding:0 16px;font-weight:600}" +
      ".w a.nf-b:focus-visible,.w button:focus-visible{outline:3px solid #f5c518;outline-offset:2px}" +
      /* card: dark Notesflix card, red accent (works on light and dark notes) */
      ".st-card .nf-fb{background:#141414;color:#f5f5f5;box-shadow:0 10px 30px rgba(0,0,0,.25);border:1px solid #2a2a2a}" +
      ".st-card .nf-fb::before{content:'';position:absolute;inset:0 0 auto 0;height:4px;background:linear-gradient(90deg,#e50914,#f5c518)}" +
      ".st-card .nf-ic{background:#e50914;color:#fff}" +
      ".st-card a.nf-b{background:#e50914;color:#fff}.st-card a.nf-b:hover{background:#ff1f2a}" +
      ".st-card button{color:#f5f5f5}" +
      /* sticky: yellow sticky note */
      ".st-sticky .nf-fb{background:#fff4b8;color:#2b2100;border-radius:6px 6px 22px 6px;box-shadow:0 12px 24px rgba(80,60,0,.18);transform:rotate(-.6deg)}" +
      ".st-sticky .nf-ic{background:#2b2100;color:#fff4b8}" +
      ".st-sticky a.nf-b{background:#2b2100;color:#fff4b8}" +
      ".st-sticky button{color:#2b2100}" +
      /* soft: light card, red outline */
      ".st-soft .nf-fb{background:#fff;color:#1a1a1a;border:2px dashed #e50914}" +
      ".st-soft .nf-ic{background:#ffe8e9;color:#e50914}" +
      ".st-soft a.nf-b{background:#e50914;color:#fff}" +
      ".st-soft button{color:#e50914}" +
      "@media(max-width:520px){.w .nf-fb{padding:76px 18px 20px}.w .nf-ic{left:18px;top:18px}.w a.nf-b,.w button{flex:1 1 auto;justify-content:center}}" +
      "@media print{:host{display:none!important}}";

    var box = document.createElement("nf-feedback");
    box.id = "nf-feedback"; box.setAttribute("role", "complementary"); box.setAttribute("aria-label", "Feedback");
    box.style.cssText = "display:block;box-sizing:border-box;max-width:760px;margin:40px auto 32px;padding:0 16px;position:relative;z-index:5;clear:both;float:none;width:auto;border:0;background:none";
    var root = box.attachShadow ? box.attachShadow({ mode: "open" }) : box;
    root.innerHTML = '<style>' + css + '</style><div class="w st-' + (window.NF_FEEDBACK_STYLE || STYLE) + '"><div class="nf-fb"><div class="nf-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></div>' +
      '<h3>' + T.h + '</h3><p>' + T.p + '</p><p class="nf-s">' + T.s + '</p>' +
      '<div class="nf-row"><a class="nf-b" target="_top" rel="noopener"></a><button type="button">' + T.c + '</button></div></div></div>';
    box = { el: box, querySelector: function (q) { return root.querySelector(q); } };
    var a = box.querySelector("a.nf-b"); a.href = href; a.textContent = T.b;
    var btn = box.querySelector("button");
    btn.addEventListener("click", function () {
      var done = function () { btn.textContent = T.ok; setTimeout(function () { btn.textContent = T.c; }, 1800); };
      try { navigator.clipboard.writeText(EMAIL).then(done, function () { fallback(); }); } catch (e) { fallback(); }
      function fallback() { var t = document.createElement("textarea"); t.value = EMAIL; t.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); done(); } catch (x) {} t.remove(); }
    });
    a.addEventListener("click", function () { try { (top.gtag || window.gtag)("event", "note_feedback_click", { note_title: title }); } catch (e) {} });
    document.body.appendChild(box.el);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
