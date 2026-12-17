// Registry of every media slot on the site (v4 set, docs/v4/). Pages place a
// slot with <MediaSlot id="P05" />. To add a capture, drop the files in
// public/media/ and set status to "ready" here. No page file changes. Every
// capture is invented sample data and keeps its badge.

export type MediaKind = "video" | "image";
export type MediaFrame = "portal" | "phone" | "crop";
export type MediaStatus = "placeholder" | "ready";

export interface MediaEntry {
  id: string;
  title: string;
  shows: string;
  kind: MediaKind;
  frame: MediaFrame;
  alt: string;
  status: MediaStatus;
  src?: string;
  poster?: string;
}

function slot(id: string, kind: MediaKind, frame: MediaFrame, title: string, shows: string): MediaEntry {
  return {
    id,
    title,
    shows,
    kind,
    frame,
    alt: `${title}, sample data. ${shows}.`,
    status: "placeholder",
    src: kind === "video" ? `/media/${id}.mp4` : `/media/${id}.webp`,
    poster: kind === "video" ? `/media/${id}-poster.webp` : undefined,
  };
}

export const MEDIA = {
  // For practices
  H01: slot("H01", "image", "portal", "Overview", "One patient's Overview: tiles, To review, goals"),

  // Portal
  P00: slot("P00", "video", "portal", "Overview walkthrough", "Open a patient, Overview loads, slow scroll"),
  P01: slot("P01", "image", "portal", "Patients roster", "Needs review and On track, reason on each row"),
  P02: slot("P02", "image", "crop", "Goals and timeline", "Goals since last visit and the timeline strip"),
  P03: slot("P03", "image", "crop", "To review", "Review list, safety item on top"),
  P04: slot("P04", "image", "crop", "Protocol", "Taken, skipped, not logged per item"),
  P05: slot("P05", "image", "crop", "Association", "One association row with confidence label"),
  P06: slot("P06", "image", "crop", "Interaction flag", "Flag with the logged timing that triggered it"),
  P07A: slot("P07A", "video", "crop", "Biometrics", "Metric against usual range band"),
  P07B: slot("P07B", "image", "crop", "Bloodwork", "Results as printed, medication context note"),
  P07C: slot("P07C", "image", "crop", "Food log", "Diary with lookback before a flag"),
  P07D: slot("P07D", "image", "crop", "Cycle", "Cycles aligned at day one"),
  P07E: slot("P07E", "image", "crop", "Bowel", "Bristol entries grouped"),
  P08: slot("P08", "video", "portal", "Copy to chart", "Copy to chart, then confirm the plan"),
  P09: slot("P09", "video", "portal", "Clinical assistant", "Assistant answers a question about a sample patient"),
  P10: slot("P10", "image", "crop", "Skip reasons", "Skip reasons summary"),
  P11: slot("P11", "image", "crop", "Timeline", "Logged items lined up on one timeline"),
  P12: slot("P12", "image", "crop", "Plan confirmed", "Plan confirmed with new, changed, stopped"),

  // Patient app
  A00: slot("A00", "video", "phone", "Dashboard", "Today's routine and quick log tiles"),
  A01: slot("A01", "video", "phone", "Tap to log", "Tap a routine item as taken"),
  A02: slot("A02", "image", "phone", "Skip sheet", "Forgot, Ran out, Felt unwell"),
  A03: slot("A03", "image", "phone", "Flag sheet", "Symptom, severity, time"),
  A04: slot("A04", "image", "phone", "Log sheet", "A vitals or food entry in own words"),
  A05: slot("A05", "image", "phone", "Care plan update", "New, Changed, Stopped markers"),
  A10: slot("A10", "image", "phone", "How you felt", "Daily goal ratings over weeks"),
  A11: slot("A11", "image", "phone", "Sleep", "Sleep against own usual"),
  A12: slot("A12", "image", "phone", "Heart", "HRV and resting heart rate"),
  A13: slot("A13", "image", "phone", "Activity", "Steps over time"),
  A14: slot("A14", "image", "phone", "Cycle", "Periods and symptoms, no predictions"),
  A15: slot("A15", "image", "phone", "Labs", "Results over time"),
  A16: slot("A16", "image", "phone", "Vitals", "Blood pressure, weight, glucose with context"),
  A17: slot("A17", "video", "phone", "Timeline", "Routine, flags, cycle, sleep, visits on one line"),
} satisfies Record<string, MediaEntry>;

export type MediaId = keyof typeof MEDIA;
