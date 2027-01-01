# ROUTINES — active routines as of 1 January 2027

All schedules are in **Africa/Lagos (WAT, UTC+1)**. Every routine delivers its result to Jafar in the Workproxy chat and is **draft-only**: nothing is posted, published, sent or scheduled without Jafar's yes.

The original saved routine prompts live inside the assistant's routine settings and were not stored as files on the workspace. Each routine below is documented from what the chat recorded when it was created or updated, followed by a portable prompt written from that description so another assistant can recreate it on its own scheduler.

| # | Routine | Schedule (WAT) | Created / updated |
|---|---|---|---|
| 1 | Daily Social Scout & Drafts | `0 8 * * *` — every day, 8:00 AM | Created 24 Dec 2026 |
| 2 | Daily AI Training Jobs Scraper & Tweet Drafts | `0 9 * * *` — every day incl. weekends, 9:00 AM | Created 25 Dec 2026 (weekdays); changed to every day on 27 Dec 2026; updated 28 Dec 2026 to prioritize worldwide roles and use the Mercor referral link |
| 3 | Sunday Social Analyst | `0 9 * * 0` — Sundays, 9:00 AM | Created 24 Dec 2026 |
| 4 | Weekly Work Proxy Finance Report | `0 8 * * 1` — Mondays, 8:00 AM | Created 27 Dec 2026 |
| 5 | Watch Begun Support Persona Reply | Gmail listener, bounded one-shot | Created 28 Dec 2026 |

---

## 1. Daily Social Scout & Drafts

- **Schedule:** every day including weekends, around 8:00 AM WAT.
- **Recorded description:** finds 5 growing topics in AI training, remote work and US freight dispatching, breaks down the best one, and writes 3 drafts (X, TikTok and plain-text Telegram). Stays quiet if nothing worthwhile turns up. Draft-only.
- **Tools used:** last30days-skill (topic research) paired with live X and web search; yt-dlp to pull subtitles from breakout videos; the humanizer rules; the Designer cover scripts. All installed under `/workspace/social-team/` on the old box; copies of the voice, brand and notes files are in `assets/social-team/`.

**Portable prompt:**
```
Daily Social Scout & Drafts (Work Proxy).
1. Research what is gaining traction in the last 48 hours in: AI training platforms and remote AI work (Mercor, micro1, Begun, Outlier, Handshake, Alignerr, DataAnnotation, Crowtado, etc.), remote work for Nigerians, and US freight dispatching.
2. Pick the 5 most promising growing topics. Break down the single best one: what happened, why people care, and the angle Jafar can own.
3. Write 3 drafts for that topic: one X post, one TikTok script, one Telegram post.
   - Follow WRITING-RULES.md and assets/social-team/voice.md and assets/social-team/scout-notes.md: first-person real result or workflow with a concrete figure in line 1 where Jafar has one, 2–3 short sentences, one real pain point, native X format, links in a reply.
   - Sound like Jafar is using the tool or doing the work, not building it.
   - TikTok: tiktok-script-voice skill, end with Jafar's outro.
   - Telegram: plain copy-and-paste text, full URLs.
   - Use only Jafar's own referral links (PRODUCTS-AND-LINKS.md). Never invent numbers.
4. Deliver the digest to Jafar as drafts only. Never post or schedule anything.
5. If nothing worthwhile turned up, stay quiet.
```

---

## 2. Daily AI Training Jobs Scraper & Tweet Drafts

- **Schedule:** every day including weekends, around 9:00 AM WAT. (Originally weekdays only; Jafar said on 27 Dec 2026 "You are supposed to aggregate everyday", so it was changed to every day.)
- **Recorded description:** checks Mercor, micro1, Begun, Handshake, Outlier and Alignerr for new remote AI training jobs, adds them to the Work Proxy jobs table in Supabase (deduplicated by source URL), and drafts short X posts for the top 1–3 standout roles for Jafar to review. Delivers in the chat and stays quiet if there are no new listings.
- **Update on 28 Dec 2026:** prioritize **fully remote roles with no location restriction (worldwide)** — the roles Nigerians can apply for — and use Jafar's Mercor referral link `https://t.mercor.com/lfGSE` for Mercor roles.
- **Referral links:** Mercor `https://t.mercor.com/lfGSE`; Begun `https://app.begun.com/refer/r8ia40bnigoa`; micro1 referral link; Handshake `https://joinhandshake.com/move-program/referral?referralCode=F8CBD8`. Platforms without a known referral link get clean direct job links.
- **Last recorded run:** 27 Dec 2026 — 132 new roles added (82 Begun native-speaker roles at $20/hr, 32 micro1, 18 Outlier), total went from 1,034 to 1,166 active listings.

**Portable prompt:**
```
Daily AI Training Jobs Scraper & Tweet Drafts (Work Proxy).
1. Check Mercor, micro1, Begun, Handshake, Outlier, Alignerr and other AI training platforms for new remote AI training / AI evaluation jobs since the last run.
2. Classify each role's location eligibility:
   - Worldwide / no location restriction (explicitly global/worldwide, or Remote with no country restriction) — TOP PRIORITY.
   - Explicitly open to Nigeria.
   - Region-restricted (US-only, UK/US/Canada-only, EU-only, etc.).
   Focus the hunt on worldwide, no-location-restriction roles; do not limit the search to particular regions.
3. Add new roles to the Work Proxy jobs table (JobListing) in Supabase, upserting by sourceUrl so there are no duplicates. Mark standout roles as featured. Put Jafar's own referral link on each job where he has one:
   - Mercor: https://t.mercor.com/lfGSE
   - Begun: https://app.begun.com/refer/r8ia40bnigoa
   - micro1: https://refer.micro1.ai/referral/jobs?referralCode=8c8c8a76-a6e3-4378-9f73-37207f734117&utm_source=referral&utm_medium=share&utm_campaign=job_referral
   - Handshake: https://joinhandshake.com/move-program/referral?referralCode=F8CBD8
   Otherwise use the platform's direct job link. Never use ExpertWoka or other third-party referral links.
4. Note roles that have closed so they can be archived.
5. Draft short X posts for the top 1–3 standout new roles, preferring worldwide roles. Follow WRITING-RULES.md; on X link https://www.workproxy.fun/jobs rather than the direct Begun referral link, which X flags.
6. Report to Jafar: how many new roles were added per platform, the new total, the worldwide roles found, and the drafts. Drafts only; never post.
7. If there are no new listings, stay quiet.
```

---

## 3. Sunday Social Analyst

- **Schedule:** every Sunday, around 9:00 AM WAT.
- **Recorded description:** asks for Jafar's weekly analytics CSV (or analyzes one he uploaded, with DuckDB), compares his 5 best and 5 worst posts, and updates the Scout's repeat/avoid notes.
- **Script:** `assets/social-team/analyst/analyze_posts.py` (ranks posts by one metric, compares top 5 vs bottom 5, never invents numbers). Notes file: `assets/social-team/scout-notes.md`.
- **Last recorded run:** Sunday 27 Dec 2026 — no new analytics CSV that week, so it asked Jafar to upload his latest X, TikTok or Telegram export. Later that day Jafar asked for his top X posts of the week to be analyzed, which produced the winning-style notes.

**Portable prompt:**
```
Sunday Social Analyst (Work Proxy).
1. Look for Jafar's latest weekly analytics export (X, TikTok or Telegram CSV). If there is none, ask Jafar to upload it, and if possible review his public X posts from the past week on @cryptcaapo instead.
2. Compare the 5 best and 5 worst posts (views, bookmarks, likes, reposts). Only report numbers that are in the data.
3. Explain why the winners worked and what the weak posts had in common.
4. Update the Scout's repeat/avoid notes (assets/social-team/scout-notes.md) with one thing to repeat and one thing to avoid, keeping Jafar's existing style rules.
5. Send Jafar a short summary. Drafts only.
```

---

## 4. Weekly Work Proxy Finance Report

- **Schedule:** every Monday, around 8:00 AM WAT.
- **Recorded description:** pulls the past 7 days of Work Proxy finances from Supabase, saves the weekly snapshot to the `WeeklyFinanceReport` table (created by `sql/weekly_finance_reports.sql`), and sends the summary to Jafar in the chat. Jafar asked for weekly reports that are also stored in the database and shown on the Admin Finance dashboard (`/admin/finances`, PR #40).
- **What the report covers (from the Admin Finance spec):** real customer money in (completed Bachs wallet top-ups + direct Bachs product, proxy and virtual number payments), kept separate from manual admin wallet credits and test transactions; money out (supplier costs, referral payouts) and net flow; product-by-product revenue and purchase counts; paying users and transaction counts; top buyers.

**Portable prompt:**
```
Weekly Work Proxy Finance Report.
1. Read the last 7 days (Monday to Sunday, WAT) of Work Proxy finance data from Supabase project fcwnoksfnnyrtkdrlxjv (read-only queries).
2. Money in: completed Bachs wallet top-ups and direct Bachs purchases. Exclude manual admin wallet credits and test/demo transactions from revenue.
3. Money out: supplier costs and referral payouts. Compute net flow.
4. Break revenue down by product (CV Maker, Live Interview Copilot, AI Training Master Class, Dispatch Bible, Dispatch Toolkit, proxies, virtual numbers, other). Count paying users and transactions. List top buyers.
5. Save the weekly snapshot to WeeklyFinanceReport (upsert on weekStart) if the table exists.
6. Compare with the previous week and send Jafar a short summary in NGN. Never include secrets or full payment details in the report.
```

---

## 5. Watch Begun Support Persona Reply

- **Trigger:** Gmail listener on `lmnjfar@gmail.com`, bounded one-shot.
- **Recorded description:** watches `lmnjfar@gmail.com` for any reply from Begun Support about reopening Jafar's Persona identity verification, pings Jafar in the chat as soon as it lands, then turns itself off automatically. Unrelated Begun emails stay quiet.
- **Background:** on 28 Dec 2026 Jafar asked for an email to `support@begun.com` saying Persona could not verify his ID, that he had made only one verification attempt and could not retry, and asking Begun to review his status and reopen verification. The email was sent from `lmnjfar@gmail.com` after Jafar approved it, and he said YES to the inbox watch.

**Portable prompt:**
```
Watch Begun Support Persona Reply (one-shot).
1. Watch lmnjfar@gmail.com for a reply from Begun Support (support@begun.com or another begun.com sender) about Jafar's Persona ID verification / reopening verification.
2. Ignore unrelated Begun emails (marketing, job alerts, newsletters).
3. When the reply arrives, tell Jafar right away: who sent it, when (WAT), and a short summary of what Begun said and any next step.
4. Do not reply to Begun on Jafar's behalf. Then turn this watch off.
```

---

## 6. Weekly WORKPROXY-BRAIN Backup Sync

- **Schedule:** every Friday, around 6:00 PM WAT (`0 18 * * 5`). Created 28 Dec 2026 after Jafar said "i want you to do this every week to keep the repo upadated".
- **Status on 1 Jan 2027:** enabled. This run is the first scheduled sync.
- **What it does:** checks for meaningful changes since the last backup, refreshes this secret-free bundle, and opens a pull request on https://github.com/capteeen/WORKPROXY-BRAIN. It never merges without Jafar's confirmation. If nothing meaningful changed, it stays quiet.

## Begun support watch

- **Watch Begun Support Persona Reply** was a bounded Gmail listener created 28 Dec 2026. It is no longer in the active routine list.
- On 31 Dec 2026 Begun emailed that identity verification was rejected, the decision is final, and the account would be offboarded. The watch was stopped.
