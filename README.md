# CampusFest Mumbai: Growth Strategy & Growth Center
**Challenge A: Attendee Growth** · RISA Labs Growth APM assignment

Name: Biswas Tuhin Manik · Roll No.: 22MT3AI38 · College: Indian Institute of Technology Kharagpur

| Deliverable | File / link |
|---|---|
| Part 1: three-slide strategy | `RISA_Growth_ChallengeA_Mumbai.pdf` (editable: `.pptx`, built on the provided template) |
| Part 2: Growth Center (dashboard + management tool + AI analyst) | Claude-hosted: https://vigilant-risa-labs-campusfest-growth-center.vercel.app/ · standalone: `growth-center/` (deploy steps below) |
| Calculations | `analysis/analyze.py` (2025 funnel), `analysis/model.py` (2026 targets) |

---

## 1. The idea in one paragraph

Mumbai doesn't lack demand for college fests. Mood Indigo draws 1.5 lakh+, and in Dec 2025 it had to cancel pre-registrations after crowd chaos at the gate. The 2025 CampusFest data shows the same pattern at smaller scale: **875 of 2,800 registrants (31%) never reached the gate, 0 of 88 waitlisted people got in, and 400 people arrived in a single hour on Day 1**. So my plan treats attendance as a *commitment and commute* problem rather than an awareness problem. I put money into channels where people bring people (college squads, friends, station-cluster captains), I build a "show-up engine" between registration and the gate, and I starve paid prospecting and creators, which cost ₹274–₹337 per visitor at a 50% gate rate.

## 2. Why Mumbai (sourced)

- University of Mumbai: ~5.49 lakh students, 700+ affiliated colleges (Wikipedia; Aakash).
- Suburban rail: ~93 lakh riders per working day (The Week, Mar 2026). WR, CR and Harbour lines connect most campuses. *Assumption:* venue near Dadar, where WR and CR meet.
- Proven fest culture: Mood Indigo attendance 1.5 lakh+ (Wikipedia); Dec 2025 pre-registration cancellation and gate overcrowding (Careers360, Free Press Journal, Dec 2025).

## 3. Facts from the provided data (CampusFest 2025, attendee dataset)

Counting rules applied exactly as the dataset's *Read me* specifies: duplicate stable IDs counted once (2 daily rows, 4 status versions, 20 check-in events), only `external` people, attendance = `admitted` + `verified`, latest status version per registration, end-of-day IST snapshots with no future leakage.

| Metric | 2025 actual | Revised goal |
|---|---|---|
| Identified external people | 3,625 | 3,600 ✔ |
| Registered external people | 2,800 | 3,200 ✘ (87.5%) |
| Confirmed (final status) | 2,500 | – |
| Verified external visitors | **2,050** (1,925 campaign + 125 walk-ins) | 2,200 ✘ (93.2%) |
| Net spend | ₹2,74,000 | ₹3,00,000 budget |
| ₹ per verified visitor | ₹134 | – |

| Campaign | Identified | Registered | Visitors | Gate % (visitors ÷ registered) | Spend | ₹/visitor |
|---|---|---|---|---|---|---|
| College Partnerships | 500 | 450 | 385 | 85.6% | ₹31,000 | ₹81 |
| Student Referrals | 410 | 350 | 275 | 78.6% | ₹19,000 | ₹69 |
| Organic Search | 290 | 250 | 195 | 78.0% | ₹14,000 | ₹72 |
| Community Groups | 250 | 200 | 165 | 82.5% | ₹16,000 | ₹97 |
| Campus Ambassadors | 600 | 520 | 390 | 75.0% | ₹42,000 | ₹108 |
| Paid Social | 960 | 680 | 340 | 50.0% | ₹93,000 | ₹274 |
| Creator Partners | 490 | 350 | 175 | 50.0% | ₹59,000 | ₹337 |

Other findings that drove the plan:
- **Nurture email does nothing for show-up:** confirmed people who were emailed reached the gate at 77.2% vs 76.9% for those who weren't.
- **Commitment actions predict show-up:** brochure download 82.4% vs 70.6%; question submitted 85.7% vs 76.3%. These are observational, not causal.
- **Waitlist is a dead end:** 89 people were ever waitlisted, 1 was later confirmed and 0 attended.
- **Gate friction:** 80 people were denied or pending, and 60 of them never got in. Peak hour: 400 admissions on 12 Apr 18:00. 725 people came both days, and Day 2 drew 85 fewer than Day 1.

## 4. Target model (slide 1)

`visitors = identified × reg% × gate%`, run per segment. Reg% and gate% are each channel's **2025 facts**. Volumes, reach, uplift and unit costs are **assumptions**:

- Unit cost per identified person rises with scale^0.35 (diminishing returns).
- Show-up engine: +4pp gate rate in base, +7pp in stretch, capped at 92%. Evidence grade B, based on the commitment-action gap above.
- Walk-ins: 150 base, 200 stretch (125 in 2025).
- Day-2 plus-one: 6% of Day-1-only visitors bring a new person (stretch only; grade C).
- Gate capacity is assumed at 3,000 per day. Stretch peak ≈ 2,710 on Day 1, using the 2025 both-days share of 35%.

| | Identified | Registered | Verified visitors | Spend | ₹/visitor |
|---|---|---|---|---|---|
| 2025 actual | 3,625 | 2,800 | 2,050 | ₹2.74L | ₹134 |
| **Base** (same ₹3L) | 3,550 | 3,041 | **2,663** (+30%) | ₹2.95L | ₹111 |
| **Stretch** (₹4.42L, released only if W-6 checks pass) | 4,800 | 4,098 | **3,815** (+86%) | ₹4.42L | ₹116 |

Base bridge: 2,050 → +467 (shift ₹ from paid/creators to squads, captains, friends) → +121 (show-up engine) → +25 (walk-ins) = 2,663.
Stretch bridge: 2,663 → +852 (tranche 2 volume) → +115 (full-strength engine) → +135 (Day-2 plus-ones) → +50 (walk-ins) = 3,815.
Reproduce with `python3 analysis/model.py`.

## 5. Prioritization framework (slide 2)

**Bodies per lakh (BPL)** = incremental verified visitors per ₹1 lakh, multiplied by a proof weight (A 1.0 = seen in our 2025 data, B 0.7 = adjacent evidence, C 0.4 = hunch), then by √(Δvisitors ÷ 100) so that a cheap but tiny idea can't outrank a big one. Dependencies break ties.

| Rank | Bet | Δ base / stretch | Incremental ₹ | Grade | Priority | Call |
|---|---|---|---|---|---|---|
| 1 | Squad Pass via college committees | +462 / +770 | ₹71k | A | 1,399 | Double down |
| 2 | Friends + Day-2 plus-one | +195 / +362 | ₹20k | A | 1,362 | Double down |
| 3 | Show-up engine | +121 / +236 | ₹15k | B | 622 | Build first (lifts every bet) |
| 4 | Question-to-Commit desk | +107 / +207 | ₹13k | B | 596 | Keep lean |
| 5 | Line Captains (station clusters) | +130 / +292 | ₹20k | B | 519 | Test small |

Not doing: paid-social prospecting (kept at ₹24k for retargeting only), creators (cut), email nurture (stopped), celebrity headliner (rejected). Together with the shift out of paid and creators, this frees ₹1.28L. Increments are computed without double-counting: channel deltas use 2025 rates, and the show-up uplift is counted once. Including the paid (−251) and creator (−175) losses and walk-ins (+25), they sum to +613 (±1 rounding).

## 6. The Growth Center (Part 2)

**Stations:** 01 Measure (funnel vs goals and linear pace, projected gate, budget burn, sortable campaign scoreboard with drill-down) · 02 Diagnose (leak matrix vs overall, spend share vs visitor share, week-over-week movers, engagement→show-up effects, gate operations) · 03 Decide (rule-based SCALE/HOLD/CHANGE/STOP per campaign with editable thresholds, budget-reallocation simulator, editable planning gate rates, tripwires for the 2026 bets with logged KPI readings) · 04 Execute (kanban tasks with owners, due dates, priority, overdue flags and filters; campaign manager; reversible change log) · 05 Data (edit, add or delete any source row; CSV replace; workspace export/import; reset to original).

**Snapshot clock:** a date picker and slider re-compute *everything* as of the end of any day from 15 Jan to 20 Apr 2025, with no leakage of later outcomes. That date also acts as "today" for task deadlines.

**Data integrity:** the original dataset is embedded unchanged (duplicates included) and the app dedupes it at read time. Edits are stored as a replayable journal on top of the original, so reviewers can change data, watch the analytics move, undo any edit, or reset.

**AI Growth Analyst & Copilot:** a tool-calling agent. The model never sees a pre-written answer. It chooses among 15 tools that compute on the live, edited data at the selected snapshot: `get_overview`, `get_campaign_metrics`, `get_trend`, `diagnose_funnel`, `get_engagement_effects`, `get_gate_operations`, `get_decision_board`, `simulate_reallocation`, `query_data` (a general group/filter/aggregate engine over all tables, used for unfamiliar questions), `calculate` (exact arithmetic), `describe_data` (dictionary, counting rules, and an explicit **not-in-data** list such as ticket price, demographics, college of each person, unique reach and causal lift), `list_tasks`, `propose_task`, `propose_campaign_change` and `propose_task_update`. Proposals render as cards and are saved **only after the user clicks Confirm**. Every answer shows expandable chips for the tools it ran, so a reviewer can check each number. Follow-ups carry the conversation history.

### Deploy the standalone version (Vercel, free)
1. Put `growth-center/` in a Git repo (it contains `index.html` and `api/gemini.js`), or run `vercel` inside that folder.
2. In Vercel → Project → Settings → Environment Variables, add `GEMINI_API_KEY` (free from Google AI Studio).
3. Deploy. The analyst detects the proxy automatically. Without it, users can click **Connect** and paste their own key.
Opening `index.html` directly from disk also works for the dashboard. The analyst then needs a key via **Connect**.

### Try these (unfamiliar questions, changed data, honest refusals)
- "Which campaign is the biggest bottleneck right now, and why?" then "And how did it look on 1 March?" (follow-up with a time shift).
- "If I move ₹30,000 from Paid Social to Student Referrals, what happens?" (the answer is labelled as a model assumption).
- "What was the average ticket price?" (not in the data: the analyst should say so).
- In 05 Data, add ₹50,000 of Paid Social spend on 1 Apr, then ask "What's Paid Social's cost per visitor now?" (it should report ₹421 instead of ₹274).
- "Create a task to fix the weakest campaign" → the confirmation card → it appears in 04 Execute.

## 7. Testing done
- The engine's numbers were checked against an independent pandas analysis (`analysis/analyze.py`): 3,625 / 2,800 / 2,500 / 2,050, ₹2,74,000, every campaign row, 725 both-day visitors and the 400-entry peak all match.
- Snapshot behaviour: walk-ins and check-ins appear only from 12 Apr. The target version switches on 15 Mar.
- Edit test: adding ₹50,000 of spend raised total spend to ₹3,24,000 and updated all views. Undo restored ₹2,74,000.
- End-to-end chatbot test with a scripted model endpoint: tool calls ran against live data, the proposal card appeared, Confirm saved the task (3 → 4), follow-up history was sent, and state survived a reload. Zero console errors in headless Chrome.

## 8. Known limitations
- Planning gate rates come from 2025 final outcomes. They are sensible priors for a 2026 plan, but on a 2025 mid-campaign snapshot they are knowledge the team wouldn't have had. They are labelled as assumptions and are editable.
- Campaign attribution is the recorded source relationship, not causal lift. Engagement effects are observational.
- The 2026 bet KPIs (squad fill, reconfirm %, etc.) don't exist in the source data. They are logged manually, and the seeded readings and starter tasks are tagged **simulated**.
- Mumbai market sizes, reach rates and venue capacity are assumptions. Only the conversion rates are evidence.

## 9. Tools used
Python (pandas, python-pptx) for the analysis and the slides on the provided template, vanilla JavaScript/HTML/CSS for the app (no frameworks or external libraries), LibreOffice for PDF export, Playwright and headless Chrome for testing. Hosted Vercel and Google AI Studio for the optional standalone deployment.

## Sources
- University of Mumbai: https://en.wikipedia.org/wiki/University_of_Mumbai ; https://www.aakash.ac.in/university/mumbai-university
- Mumbai suburban ridership: https://www.theweek.in/news/biz-tech/2026/03/14/mumbai-local-train-network-upgrade.amp.html
- Mood Indigo attendance: https://en.wikipedia.org/wiki/Mood_Indigo_(festival)
- Mood Indigo Dec 2025 pre-registration cancellation: https://news.careers360.com/iit-bombay-cancels-mood-indigo-pre-registrations-stops-entry-outsiders-crowd-chaos-seedhe-maut-concert-sonu-nigam-vicky-kaushal
- Provided: Attendee_Dataset.xlsx (CampusFest 2025, synthetic), RISA Growth APM assignment brief.
