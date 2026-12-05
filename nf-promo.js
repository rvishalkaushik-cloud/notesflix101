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
    (P.hidePrintables && ph !== "after" ? ".mod.m-print{display:none!important}" : "");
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
})();
