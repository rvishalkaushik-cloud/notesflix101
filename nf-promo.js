/* Notesflix 101: free week banner + countdown for the home page and Revision Arena.
   Dates and options live in NF_PROMO in pay-config.js (load that file first). Nothing here unlocks notes:
   the unlock is the date rule in firestore.rules. */
(function () {
  "use strict";
  var P = window.NF_PROMO; if (!P) return;
  var s = Date.parse(P.start), e = Date.parse(P.end); if (isNaN(s) || isNaN(e)) return;
  var plans = ((window.NF_PAY || {}).plans || []);
  var low = plans.reduce(function (a, p) { return a == null || p.rupees < a ? p.rupees : a; }, null);
  var inArena = /\/arena\//.test(location.pathname);
  var passUrl = (inArena ? "../" : "") + "index.html#getpass";

  function phase() {
    var n = Date.now();
    if (n < s) return "";
    if (n <= e) return e - n < (P.lastCallHours || 48) * 36e5 ? "last" : "on";
    return n < e + (P.afterDays || 0) * 864e5 ? "after" : "";
  }
  function left() {
    var ms = Math.max(0, e - Date.now());
    var d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4), sec = Math.floor(ms % 6e4 / 1000);
    return (d ? d + "d " : "") + h + "h " + m + "m " + (d ? "" : sec + "s");
  }
  var endTxt = ""; try { endTxt = new Date(e).toLocaleString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Kolkata" }); } catch (x) {}

  var ph = phase(); if (!ph) return;
  if (ph === "after") { try { if (localStorage.getItem("nf101.promoAfterHide") === String(e)) return; } catch (x) {} }

  var css = ".nfpromo{position:relative;z-index:45;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 12px;padding:9px 40px 9px 14px;" +
    "background:linear-gradient(90deg,#b0060f,#e50914 45%,#ff6a13);color:#fff;font:600 14px/1.35 Barlow,system-ui,sans-serif;text-align:center}" +
    ".nfpromo b{font-weight:800}.nfpromo .t{font-family:'Bebas Neue',Barlow,sans-serif;font-size:19px;letter-spacing:.06em}" +
    ".nfpromo .cd{background:rgba(0,0,0,.28);border-radius:999px;padding:2px 10px;font-variant-numeric:tabular-nums;white-space:nowrap}" +
    ".nfpromo a.go{background:#fff;color:#c4000c;text-decoration:none;font-weight:800;border-radius:999px;padding:4px 12px;white-space:nowrap}" +
    ".nfpromo .x{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;color:#fff;font-size:20px;cursor:pointer;opacity:.8}" +
    (P.hidePrintables && ph !== "after" ? ".mod.m-print{display:none!important}" : "") +
    ".nfview{position:fixed;inset:0;z-index:9999;background:#0b0718;display:flex;flex-direction:column}" +
    ".nfview .vb{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#14102a;color:#fff;font:600 14px Barlow,system-ui,sans-serif;border-bottom:1px solid #2b1d66}" +
    ".nfview .vb span{flex:1}.nfview .vb button{background:#e50914;color:#fff;border:0;border-radius:999px;padding:7px 16px;font-weight:800;cursor:pointer}" +
    ".nfview iframe{flex:1;border:0;width:100%;background:#fff}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var html;
  if (ph === "on") html = '<span class="t">🎉 Free week</span><span>Every note is <b>FREE</b> till ' + endTxt + ' · just sign in</span><span class="cd">⏳ <span data-pcd>' + left() + "</span></span>";
  else if (ph === "last") html = '<span class="t">⏳ Last call</span><span>Free week ends in</span><span class="cd"><span data-pcd>' + left() + "</span></span>" +
    (low ? '<span>Keep every note for ₹' + low + '/month</span><a class="go" href="' + passUrl + '">Get the Pass</a>' : "");
  else html = '<span>💛 Liked the free week? Keep every note open' + (low ? " for ₹" + low + "/month" : "") + '</span><a class="go" href="' + passUrl + '">Get the Pass</a><button class="x" type="button" aria-label="Close">×</button>';

  function mount() {
    var bar = document.createElement("div"); bar.className = "nfpromo"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Free week offer");
    bar.innerHTML = html; document.body.insertBefore(bar, document.body.firstChild);
    var x = bar.querySelector(".x"); if (x) x.addEventListener("click", function () { bar.remove(); try { localStorage.setItem("nf101.promoAfterHide", String(e)); } catch (z) {} });
    var go = bar.querySelector(".go"); if (go) go.addEventListener("click", function () { try { if (window.gtag) gtag("event", "paywall_click", { from: "promo_banner", phase: ph }); } catch (z) {} });
    try { if (window.gtag) gtag("event", "promo_banner_view", { phase: ph }); } catch (z) {}
    var cd = bar.querySelector("[data-pcd]");
    if (cd) var iv = setInterval(function () { cd.textContent = left(); if (Date.now() > e) { clearInterval(iv); location.reload(); } }, 1000);
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);

  /* ---------- printables: view only during the free week ----------
     Works on every printable card in Revision Arena (.mod.m-print), including ones added later,
     without changing the printable pages. A direct link to a .pdf file still works: static hosting can't block it. */
  if (!(inArena && P.printablesViewOnly && (ph === "on" || ph === "last"))) return;
  var stamp = "notesflix101.com · free week preview · " + new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  function relabel() {
    document.querySelectorAll(".mod.m-print:not([data-vo])").forEach(function (card) {
      card.setAttribute("data-vo", "1");
      var b = card.querySelector(".badge"); if (b) b.textContent = "👁 Free · View only this week";
      var p = card.querySelector("p"); if (p) p.textContent = p.textContent.replace(/Free to view, print and download as PDF\.?/i, "View it free this week. Downloads come back after the free week.");
      var arrow = card.querySelector(".mpct span:last-child"); if (arrow && /⬇/.test(arrow.textContent)) arrow.textContent = "👁";
    });
  }
  new MutationObserver(relabel).observe(document.documentElement, { childList: true, subtree: true });
  relabel();

  function lockDoc(d) {
    d.querySelectorAll('a[download], a[href$=".pdf"], #printBtn').forEach(function (el) { el.remove(); });
    d.querySelectorAll(".bar a").forEach(function (el) { el.target = "_top"; });
    d.querySelectorAll(".hint").forEach(function (h) { h.textContent = "View only during the free week. Printing and PDF downloads come back after " + endTxt + "."; });
    var st = d.createElement("style");
    st.textContent = "html,body,body *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}" +
      "@media print{body>*{display:none!important}body::after{content:'Printing is turned off during the free week. View it on notesflix101.com';display:block!important;font:600 18px sans-serif;padding:40px;text-align:center}}";
    d.head.appendChild(st);
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='380' height='230'><text x='10' y='125' transform='rotate(-24 190 115)' font-family='Arial,sans-serif' font-size='15' font-weight='700' fill='rgb(128,128,128)' fill-opacity='0.18'>" + stamp + "</text></svg>";
    var wm = d.createElement("div"); wm.setAttribute("aria-hidden", "true");
    wm.style.cssText = "position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-repeat:repeat;background-image:url(\"data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg).replace(/'/g, "%27") + "\")";
    d.body.appendChild(wm);
    guard(d);
  }
  function guard(d) {
    ["contextmenu", "copy", "cut", "selectstart", "dragstart"].forEach(function (ev) { d.addEventListener(ev, function (e) { e.preventDefault(); }, true); });
    d.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && /^[spcua]$/i.test(e.key || "")) { e.preventDefault(); e.stopPropagation(); }
      if (e.key === "Escape") close();
    }, true);
  }
  var view = null;
  function close() { if (view) { view.remove(); view = null; document.documentElement.style.overflow = ""; } }
  function openView(url, title) {
    close();
    view = document.createElement("div"); view.className = "nfview"; view.setAttribute("role", "dialog"); view.setAttribute("aria-label", title || "Printable");
    view.innerHTML = '<div class="vb"><span>👁 View only during the free week · downloads come back after ' + endTxt + '</span><button type="button">Close ✕</button></div><iframe title="Printable"></iframe>';
    view.querySelector("button").addEventListener("click", close);
    var f = view.querySelector("iframe");
    f.addEventListener("load", function () { try { lockDoc(f.contentDocument); } catch (z) {} });
    f.src = url;
    document.body.appendChild(view); document.documentElement.style.overflow = "hidden";
    try { if (window.gtag) gtag("event", "printable_view", { url: url, mode: "view_only" }); } catch (z) {}
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.mod.m-print");
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    openView(a.href, (a.querySelector("h3") || {}).textContent);
  }, true);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();
