// Notesflix 101 payments settings. Edit only this file.
// enabled: false keeps every payment button hidden. Switch to true only after the Worker is set up and tested.
// worker: the URL of the Cloudflare Worker (for example https://notesflix-pay.YOURNAME.workers.dev).
// Prices shown here are for display; the Worker decides the real amount (keep both the same).
// was: the regular price, shown struck through next to the offer price (leave it out to show no discount).
window.NF_PAY = {
  enabled: true,
  worker: "https://notesflix-pay.r-vishalkaushik.workers.dev",
  plans: [
    { id: "m1", name: "Monthly", rupees: 29, was: 37, days: 30, note: "Try it for a month" },
    { id: "m6", name: "6 months", rupees: 139, was: 179, days: 182, note: "≈ ₹23 a month" },
    { id: "y1", name: "Yearly", rupees: 229, was: 299, days: 365, note: "≈ ₹19 a month · best value", best: true }
  ]
};

// FREE WEEK PROMOTION. Every Pass note opens free (with Google sign-in) between start and end (IST).
// The real unlock is the date rule in firestore.rules (vault/pass): keep these two dates the same as that rule.
// This block only drives the banner, countdown, lock-screen wording and hidden printables.
// After the week nothing needs switching off: the rule and the banner both stop on their own.
window.NF_PROMO = {
  start: "2026-12-05T00:00:00+05:30",
  end:   "2026-12-12T23:59:59+05:30",
  printablesViewOnly: true, // printable packs open view-only during the week (no PDF download, no print, watermark)
  lastCallHours: 48,      // "ends soon · get the Pass" message in the last 2 days
  afterDays: 14           // "liked the free week?" Pass nudge for 14 days after it ends
};

// Note protection (on all the time, not only during the promotion):
// no right-click, text selection, copy, save or print on opened notes, and a faint watermark with the student's email.
window.NF_PROTECT = { noCopy: true, noPrint: true, watermark: true };
