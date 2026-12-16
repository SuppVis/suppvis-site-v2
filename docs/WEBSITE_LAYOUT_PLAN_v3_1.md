SuppVis Website Layout Plan v3.1

December 16, 2026. Amends Website_Plan_v3_Page_By_Page_2026-12-15. The copy, numbers, guardrails and gates in v3 still stand. This version changes how the product is shown: questions, pairs and short recordings in place of full screenshots.

1. Why the layout changes

A screenshot shows a screen. What a clinic buys is what each screen lets the clinician know. Every product section now answers one question a clinician already asks, with a tight crop or a 5 to 10 second recording of the exact part of the screen that answers it.

Approach    Where    Job
Question-led sections    /portal (spine)    Each section is a question a clinician asks before a visit, answered by one crop or loop
"They log this, you see this" pairs    /patients (spine)    Shows the mechanism: one patient action, the matching portal result
Short silent loops    Every page, wherever a screen appears    Shows speed and that there is more behind every tap
"Everything in the record" grid    End of /portal and /patients    Signals completeness in two seconds
Before and after    Home, problem section (already there)    Names the loss the clinic already feels

Not built now: the scroll-pinned one-patient story. Highest cost; revisit after launch.

2. The media system (how every visual works)

Every visual on the site is a media slot with an ID (for example P05). Each slot has one entry in a single registry file, app/lib/media.ts:

id, title (screen name), shows (one line on what the capture must show), kind (video or image), frame (portal, phone or crop), alt, status (placeholder or ready), src, poster.

While status is placeholder, the slot renders a labeled box with the ID, title, the shows line and a "Sample data" badge. Adding a capture means dropping the files in public/media/ and setting status: 'ready'. No page file changes.

Videos: muted, looping, autoplay, inline, with a poster image. If the visitor has reduced motion turned on, the poster shows instead and the loop does not play. Every slot keeps its "Sample data" badge.

3. Home / (light changes only)

Structure stays as built, with Tanner's Dec 16 copy edits. Changes:

Hero visual: slot H01 (portal Overview loop) beside H02 (phone Dashboard loop).
Three actions: each step gets a small crop slot: H03 Invite, H04 Overview and Copy to chart, H05 Confirm plan.
"What you see that you never could" tiles: each tile gets a crop slot, reusing portal IDs (no new captures).
Everything else unchanged.
4. The portal /portal (question-led)

Intro: Everything a patient lived between visits, on one screen. Then one section per question. Each section: the question as the heading, a two-sentence answer, two or three short callouts, one media slot.

#    Question (heading)    Answer in one line    Slot    Kind
1    Who needs me this week?    The roster splits patients into Needs review and On track, with the reason on every row.    P01 Roster    image
2    How do I get a patient started?    The front desk sends a text link or hands over a QR card. Designed to take about 15 seconds.    P02 Invite    video
3    What happened since the last visit?    The Overview puts the whole month on one screen, designed to be read in under three minutes.    P03 Overview    video
4    What should I look at first?    The To review list, ranked by fixed clinical rules with safety first, never by AI. Capped at six.    P04 To review    image
5    Did they take it?    Every item split into taken, skipped and not logged. A day with no log is never counted as a skip.    P05 Protocol adherence    image
6    What moved on the days they took it?    Associations from the patient's own record, with medications held constant. Timing, not cause.    P06 Associations    image
7    Is anything they take a concern together?    Everything logged, prescribed or self-added, is checked against everything else. Flags show the timing that triggered them.    P07 Interaction flag    image
8    What do they want to tell me?    The patient's own words, written before the visit.    P08 Patient's words    image
9    Are their numbers different from their usual?    Vitals and wearable data shown against the patient's own usual range, labeled by source.    P09 Biometrics    video
10    What did the labs show?    Results exactly as the lab printed them, with medication context.    P10 Bloodwork    image
11    What happened before the flag?    The food diary and timeline line up what came before each flagged symptom.    P11 Food and lookback    video
12    Where were they in their cycle?    Cycles aligned at day one, with flags and metrics on top.    P12 Cycle    image
13    How does this get into my chart?    One click copies the month into your own pre-chart template, in your headings. Assessment and Plan stay yours.    P13 Copy to chart    video
14    What did we decide?    Paste the after-visit summary, confirm the plan in one tap. The patient sees what is new, changed or stopped.    P14 Care plan    video

Then, unchanged from v3: What it never does, Coming next (labeled planned), CTA. Insert the Everything in the record grid (section 6 below) before What it never does.

Bowel movements and Profile appear only in the grid, not as question sections. Fourteen questions is already long.

5. The patient app /patients (pairs)

Hero unchanged: Your clinician's plan, in your pocket. Slot A00 (Dashboard loop).

Then a short intro line: Seconds a day for them. The whole month for you. Then one row per pair. Left: the phone loop or crop. Right: the matching portal crop. One line under each.

#    They log this    You see this    Slots
1    One tap when a dose is taken    Adherence you can quote    A01 phone tap, reuse P05
2    A skip, with a reason like "ran out"    Skip reasons, so a gap has an explanation    A02 skip sheet, P15 skip reasons
3    A symptom flag with severity and time    The flag at the top of To review, with what came before    A03 flag sheet, reuse P04
4    A blood pressure or weight reading    The reading against their usual range    A04 vitals sheet, reuse P09
5    Food in their own words, no calories    A paper-style diary you can scan    A05 food sheet, reuse P11
6    Period start and symptoms, no predictions    Cycles aligned at day one    A06 period sheet, reuse P12
7    Bowel movements on the Bristol scale    Patterns grouped for review    A07 bowel sheet, P16 bowel
8    What they want to discuss, before the visit    Their words, on the Overview    A08 pre-visit card, reuse P08
9    Their routine updates after the visit    The plan you confirmed in one tap    A09 care plan change, reuse P14

Then three short standalone sections, one slot each:

Reminders they can live with. Quiet hours, private wording, nothing sensitive in a notification. A10 reminder settings.
Their numbers, against their own usual. Sleep, HRV, heart rate, steps. Apple Health today; other devices labeled coming soon. A11 metrics timeline.
No good or bad, no streaks. Honest skips are normal answers. Text only, no slot.

Then the Everything in the record grid, then How you get it (through the practice) and the waitlist line.

Flag for Tanner: you removed "A voice in the visit" from the home page. Pair 8 keeps the pre-visit note on this page under neutral wording. Say if you want it gone here too.

6. Everything in the record grid

One block, reused on /portal and /patients. Twelve tiles. Each tile: name, one line, and on click or tap it expands to two short lines: They log and You see. No media inside the grid.

Tiles: Plan and adherence, Skips and reasons, Symptom flags, Vitals, Wearables, Bloodwork, Food, Cycle, Bowel movements, Pre-visit notes, Self-added supplements, Interaction flags.

7. Capture count
Group    IDs    Count
Home only    H01 to H05    5
Portal    P01 to P16    16
Patient app    A00 to A11    12
Total        33 (12 video, 21 image)

Full specs per capture: Website_Capture_Handoff_2026-12-16.

8. Guardrails added by this version
Associations section (P06) carries the line "Associations reflect timing in the patient's own record, not causation" directly under the visual, not only in the footer.
No capture shows a real person. Every visible name, date of birth and value is invented sample data. The one consented patient with real lab values never appears.
Any substance shown in a capture (for example an association or an interaction flag) is reviewed by Connor before that slot goes ready.
Reduced motion respected on every loop.
All v3 guardrails and gates apply unchanged.

SuppVis provides wellness information and does not diagnose, treat or prevent disease.
