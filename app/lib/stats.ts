// The single source for every figure on the marketing site. Section files
// import from here and never type a number into copy. See
// docs/WEBSITE_PLAN_v3.md section 5 and docs/v4/.

function fmt(n: number) {
  return n.toLocaleString("en-US");
}

// Figures that /research shows live. These win wherever the two sources
// overlap, so the site never contradicts /research.
// Source: the platform public API, read on 2026-12-15:
//   https://suppvis-platform.vercel.app/api/public/research/stats
//   https://suppvis-platform.vercel.app/api/public/research/habits/stats
// The /research fetch helpers live inside app/research/page.tsx and are not
// importable, so the values are copied here. Refresh them when /research moves.
export const LIVE_RESEARCH = {
  studies: fmt(111065),
  highQualityStudies: fmt(35187),
  supplementsCovered: fmt(839),
  habitFindings: fmt(38940),
  habits: fmt(93),
} as const;

// Figures /research does not show. Source: Executive Summary (Dec 2026).
// Pending Connor's confirmation pass before merge.
export const FROM_EXEC_SUMMARY = {
  evidenceClaims: fmt(500000),
  peptides: fmt(87),
  peptideArticles: fmt(87500), // approximate: always say "about"
  trackableBehaviors: fmt(153),
  conditions: fmt(412),
  icd10Codes: fmt(74879),
  labMarkers: fmt(211),
  appleHealthSignals: fmt(129),
} as const;

// Product figures used in copy. Keep the hedges ("designed to", "about").
export const PRODUCT = {
  clinicActionsWord: "Three",
  inviteSeconds: fmt(15),
  readMinutesWord: "three",
  reviewListCapWord: "six",
  previsitHours: fmt(48),
  demoMinutes: fmt(20),
  usualRangeDays: fmt(60), // "usual" is the middle range of the prior N days
} as const;
