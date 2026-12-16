SuppVis Website Plan v3: page by page

December 15, 2026. Plan only, no code. Supersedes Clinic_Page_Spec_v2_2026-11-17 in substance. Sources: clinic portal handoff (Dec 15), clinic iOS app handoff (Dec 15), Executive Summary (Dec 2026). Repo: suppvis-site-v2, built on top of feature/clinical-site.

1. The one idea the site has to land

The month between visits is invisible. SuppVis makes it visible, pre-charted, and designed to be read in under three minutes, without adding a minute of charting.

Every page repeats three supporting facts:

Three actions for the clinic. Invite the patient, read the Overview and copy to chart, confirm the plan in one tap. SuppVis handles onboarding, reminders and support.
One platform, two experiences. The patient app is where the record gets made. The portal is where the clinician reads it.
Evidence behind every screen. Reviewed knowledge layers, each finding traced to a cited source. The clinician draws the conclusions.

What makes a clinic owner act: they recognize their own first ten minutes of every visit (reconstruction from memory), see it removed, and see that the cost to their staff is about 15 seconds per patient at the front desk.

2. Site map
Nav label    Route    Job    Status vs current branch
For practices    /    The full concept in one scroll    Rewrite
The portal    /portal    Screen by screen proof for the clinician    Rewrite with real screens
The patient app    /patients    What the patient does every day    Rewrite
Evidence    /evidence    The research foundation    New
Clinical rules    /trust    What SuppVis will and will not do    New
About    /about    Who built it and why    Light edit
Book a demo (button)    /demo    Conversion    Light edit

Unchanged: /research (public library, linked from Evidence), legal pages, all redirects, blog URLs (unlinked). Primary CTA everywhere: Book a demo. Secondary: Become a founding practice.

3. Page by page
Page 1: Home / (For practices)

Goal: a clinic owner understands the whole product in one scroll and books a demo.

#    Section    Content    Visual
1    Hero    Headline: See the month between visits. Sub: A complete record of what each patient did between visits, delivered pre-charted and designed to be read in under three minutes. Patients follow their plan in an app that takes seconds a day. Buttons: Book a demo / See the portal    Portal Overview screen beside the phone Dashboard
2    The problem    The month between visits is invisible. The clinic cannot see what was taken, what was skipped, or why. Visits open with ten minutes of reconstruction from memory. Adherence is a guess. The EHR was never built to hold this record.    Three plain cards: Taken? Skipped? Why?
3    Three actions    Three actions. No added charting. Invite (front desk, about 15 seconds, text or QR card). Read the Overview and copy to chart. Confirm the plan in one tap. Line under it: onboarding, reminders and support are our job.    Three numbered steps with small screen crops
4    The loop    Invite, Onboard, Plan, Log, Analyze, Pre-chart, Visit. One horizontal strip showing which steps are the clinic's (3) and which are SuppVis's and the patient's (4).    Loop diagram
5    Two experiences    Left: the patient app (plan as home screen, one-tap logging, calm reminders, honest skips, all health data in one place, a voice in the visit). Right: the portal (pre-charting done, attention ranked, adherence you can quote, context for every change). Each side links to its page.    Split layout, phone and browser
6    What you see that you never could    Six tiles: Adherence a clinician can quote. What each item is associated with, with medications held constant. Nothing taken stays hidden (self-added supplements). Interaction flags on the full stack. Labs as the lab printed them, with context. One timeline for every change.    Tile grid with real screen crops
7    Evidence strip    Four to five headline numbers (see section 5) and one line: every finding traced to a cited source. Link to Evidence.    Number row
8    The clinician stays in charge    SuppVis organizes the picture. The clinician draws the conclusions. Review order follows fixed clinical rules, never AI. The EHR stays the record. Link to Clinical rules.    Quiet text block
9    Why practices choose SuppVis    Better visits. Time returned. The clinician stays in charge. A practice that is present all month. A position no other tool holds (wearables show metrics, trackers hold logs, EHRs hold the visit).    Five short rows
10    Founding practices    Short form (existing /api/clinic-waitlist handler) plus Book a demo.    Form
Page 2: The portal /portal

Goal: a clinician sees exactly what they would look at on a Tuesday morning. Every section is one real screen with two or three callouts.

#    Section    What it shows
1    Intro    Everything a patient lived between visits, on one screen. Read it, copy it to the chart, confirm the plan.
2    Patients roster    Needs review and On track. Tiles: new patient flags, interaction flags, goal score drops, adherence drops, gone quiet.
3    Invite a patient    About 15 seconds at the front desk. Text link or printed QR card. Tracking templates. Approve or decline anyone waiting to link.
4    Overview    Pre-charting done. To review list, ranked by fixed rules and capped at six. In the patient's words. Goals since last visit. Timeline strip. Protocol at a glance.
5    Copy to chart    One click copies the month into the clinic's own pre-chart template, in the clinic's headings, for any EHR. Assessment and Plan stay blank for the clinician.
6    Protocol and adherence    Every item split into taken, skipped and not logged. A day with no log is never counted as a skip. Skip reasons. Associations with medications held constant.
7    Care plan    What was decided, what changed, confirm in one tap. Patient sees New, Changed and Stopped markers.
8    The data areas    One row each, compact: Biometrics (against the patient's own usual range), Bloodwork (as printed, lab-switch notice), Food log (paper-style diary, lookback before each flag), Cycle, Bowel movements, Profile (whole-person view).
9    What it never does    No good or bad colors. No effect or adherence percent on prescriptions. Nothing written back to the EHR. No conclusions.
10    Coming next    Clinical assistant; intake from Fullscript, appointment files and EHR launch. Labeled planned.
11    CTA    Book a demo: see it with a sample patient in 20 minutes.
Page 3: The patient app /patients

Goal: a clinic owner believes patients will actually use it; a patient who lands here understands what they would get.

#    Section    Content
1    Hero    Your clinician's plan, in your pocket. One place to log what your clinician asked you to track, see it back over time, and bring your own words to the next visit.
2    Dashboard    The plan by time of day, dose exactly as set. One tap to log. Quick log tiles: Flag, Period, Vitals, Food, Bowel. Catch-up for a missed day.
3    Reminders people can live with    A few calm notifications, private wording by default, quiet hours. Sensitive details never appear in a notification.
4    Honest skips    "Forgot," "ran out" and "felt unwell" are normal answers. No streaks, no penalties, so the record stays accurate.
5    Metrics and timeline    Sleep, heart rate, HRV, steps, cycle, labs, vitals, how you felt. Shown against your own usual range. Your numbers only: no good or bad colors, no calories, no BMI.
6    Care plan    What your clinician decided, what is new, changed or stopped, and your notes for them (shared or private).
7    A voice in the visit    48 hours ahead, write what you want to discuss, in your own words. It reaches your clinician before you sit down.
8    How you get it    Through your practice. Your clinic invites you by text or QR card. Line for practices: Book a demo. Line for individuals: join the consumer beta waitlist (existing #waitlist).
Page 4: Evidence /evidence (new)

Goal: establish that SuppVis is a research platform before it is an app. This is the credibility page clinicians forward to each other.

#    Section    Content
1    Hero    A research platform before it is an app. Reviewed knowledge layers behind every screen, each finding traced to a cited source.
2    Knowledge layers    One card per layer with "what we hold" and "what it means in the clinic": Supplements, Peptides, Habits, Conditions, Medications, Bloodwork, Wearables. Numbers per section 5.
3    How evidence is handled    Human and animal evidence kept apart. Dosing as studied and reported, never suggested. Regulatory status quoted from source. Thin evidence shown as thin.
4    An AI you can trust    Never scrapes the open web, Reddit or social media. Answers come from the reviewed evidence base and the patient's own context, with a source behind every statement. The AI writes the language, never the facts.
5    Browse it    Link to the public /research library.
Page 5: Clinical rules /trust (new)

Goal: answer the objections a careful clinician raises before they ask.

#    Section    Content
1    The clinician is in charge    SuppVis does not diagnose. It never recommends a medication, a dose or a plan item. It organizes the record.
2    Fixed rules, not AI ranking    The review list order is set by fixed clinical rules, safety first.
3    Honest data    No-log is never a skip. Associations are timing in the patient's own record, not causation. Device data labeled by source, never blended across vendors.
4    Medications    Logged for interaction flags and analysis context only.
5    Patient-side restraint    No scores of good or bad, no forecasts, no cause words shown to patients. Pattern finding belongs to the clinician.
6    Data handling    HELD. This block ships empty or absent until Harkos and counsel confirm exact wording.
Page 6: Book a demo /demo

Existing page. Update copy: what the 20 minutes covers (roster, one sample patient's Overview, Copy to chart, the patient app), who should attend (clinician plus front desk lead), and the founding-practice form as fallback.

Page 7: About /about

Keep the clinical lead from the current branch. Add one paragraph tying the team to the evidence work (clinical review, engineering) and link to Evidence. No equity, titles or roles beyond what is already public.

4. Screens to capture

From the sample-data builds, each labeled "Sample data" on the site:

Portal: Patients roster, Invite a patient, Overview, Copy to chart, Protocol, Care plan, Biometrics, Bloodwork, Food log, Cycle, Bowel movements, Profile.
Patient app: Dashboard, a log sheet (Vitals), Care plan, Metrics timeline, Reminders, pre-visit card.

Do not use the Cole Whitaker patient in any public screenshot. His lab values are real. Consent for a demo is not consent for a marketing site.

5. Numbers to use, pending one confirmation pass

From the Executive Summary. Tanner and Connor confirm each before build.

Layer    Headline number    Note
Supplements    111,065 studies indexed; 35,187 RCTs, meta-analyses and systematic reviews; 1,041 supplement profiles    "Over 500,000 evidence claims" is the home page headline number
Peptides    87 peptides; about 87,500 articles    Approximate; say "about"
Habits    76,475 graded findings across 96 habits; 153 trackable behaviors    
Conditions    412 conditions mapped to 74,879 ICD-10-CM codes    
Medications    Every current US medicine by brand, generic, strength and form    "More than 150 rules for warfarin alone" needs Connor's sign-off as a safety statement
Bloodwork    211 lab markers; reads Labcorp, Quest and Epic MyChart reports    Confirm report reading is demonstrable
Wearables    129 reviewed Apple Health signals    Oura, WHOOP, Garmin, Fitbit labeled coming soon

Problems to fix first:

The summary says "six knowledge layers" and the table lists seven. Pick one.
The old site numbers (33,000+ studies, 453 supplements, 320+ conditions, 89 habits) must be removed everywhere, including /research copy, or the site contradicts itself.
6. Guardrails for every page
Hedged verbs only. No positive "diagnose," "treats," "prevents," "monitors," "guarantees."
The clinician is always the one who judges; SuppVis is the instrument.
No HIPAA, BAA, SOC 2 or "secure" claims until confirmed in writing.
No pricing, dates, patient counts, named clinics, testimonials or outcome claims.
Nothing implies clinics are live on the product today. The portal and clinic app run on sample data with no backend sync. Language stays in product-description present tense ("the Overview shows") and the CTA is a demo, not a signup.
Planned items labeled planned: Clinical assistant, EHR launch, non-Apple wearables.
Any substance example on screen (for example the iron association) is sample data, labeled, and reviewed by Connor.
FIGO, Rome, Bristol and blood pressure reference details stay off the marketing site until Connor reviews the thresholds.
No em dashes. Boundary statement in the footer of every page.
7. Gates before anything merges
Tanner approves this plan.
Connor reviews all copy and every number.
Counsel reviews the clinic-contract description and the /trust page. DRAFT FOR ATTORNEY REVIEW applies to that page; this plan is not legal advice.
Harkos confirms data-handling wording or the block stays out.
Screenshots pass a synthetic-data check.
Built on a branch with a Vercel preview. Tanner approves the merge.

SuppVis provides wellness information and does not diagnose, treat or prevent disease.
