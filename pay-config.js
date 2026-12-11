// Notesflix 101 payments settings. Edit only this file.
// enabled: false keeps every payment button hidden. Switch to true only after the Worker is set up and tested.
// worker: the URL of the Cloudflare Worker (for example https://notesflix-pay.YOURNAME.workers.dev).
// Prices shown here are for display; the Worker decides the real amount (keep both the same).
// offer: a short label shown beside the prices (for example "Launch offer"). Set offer: "" to hide it.
// was: the regular price, shown crossed out next to the offer price. Only use a regular price that is real
// (the price the Pass will go back to when the offer ends). Remove was when the offer ends.
window.NF_PAY = {
  offer: "Launch offer",
  enabled: true,
  worker: "https://notesflix-pay.r-vishalkaushik.workers.dev",
  plans: [
    { id: "m1", name: "Monthly", rupees: 37, was: 49, days: 30, note: "Try it for a month" },
    { id: "m6", name: "6 months", rupees: 179, was: 239, days: 182, note: "≈ ₹30 a month" },
    { id: "y1", name: "Yearly", rupees: 299, was: 399, days: 365, note: "≈ ₹25 a month · best value", best: true }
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
