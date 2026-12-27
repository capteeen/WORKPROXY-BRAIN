# HISTORY — chronological record of the Workproxy chat (7–28 Dec 2026)

Times are WAT (Africa/Lagos). The full message-by-message log is in `history/chat-log.md`. PR numbers refer to https://github.com/capteeen/workproxy.

## 7–8 December 2026 — jobs board, platforms, referral links
- 7 Dec: Jafar set up the Workproxy assistant to "work on everything workproxy" and shared https://www.workproxy.fun and https://github.com/capteeen/workproxy.
- Jafar asked for the jobs page to follow the design of https://expertwoka.com and for the public `/listings` page to be removed. **PR #5** redesigned `/jobs` as an opportunities board and redirected `/listings` to `/jobs`; Jafar said "merge it" and it went live.
- Jafar asked that jobs always use **his own referral links** tied to lmnjfar@gmail.com, never ExpertWoka's. He sent his micro1 link.
- **PR #6** added the `/platforms` directory (43 platforms, 43 logos, modeled on expertwoka.com/platforms). **PR #7** fixed logos that failed through Vercel's image optimizer by serving them directly.
- CV tool planning: Jafar wanted a paid tool that adjusts a user's CV to the job they apply for, with an upload section for the base CV and selection-based questions. He asked for the important V7 rules to be "hard core, default" (see `CONTEXT.md`). He chose **Bachs** for payment. "yes start building".

## 8–9 December 2026 — proxies, wallet, numbers, sign-in
- Proxy resale shop at `/proxies` on the Proxy-Cheap reseller API, paid from a wallet. Jafar clarified the proxies are for resale as a normal product, not for working on other accounts. Dashboard styled **blue** at his request (**PR #10**).
- Simple OTPBox-style sign-up/sign-in (**PR #9**), and one general Work Proxy wallet per account with Fund Wallet deposits and transaction history, usable across all services.
- Numbers section for foreign virtual phone numbers (not Nigerian numbers), laid out like GramVoice pricing (**PR #11**, stacked on #10). Supplier routing: UK via DIDHub; US and Canada via Zernio.
- Jafar hit SQL errors applying the wallet/proxy tables by hand in Supabase and preferred a direct connection.
- **PR #13** fixed Bachs wallet deposits (paid checkouts credit the wallet, expired checkouts can't be paid later). Bachs keys were added in Vercel. A leftover misspelled variable `ACHS_WEBHOOK_SECRET` was noted as unused.
- Row Level Security was enabled on the public Supabase tables.

## 9–10 December 2026 — research and the AI Training Master Class
- Research: Clubhouse-style app earnings, lesser-known legitimate AI training platforms and which countries can earn, coworking cafés in Abuja.
- Terac academy course idea: Jafar said "keep it for later" (paused).
- Saved for later: ReliableSoft digital marketing course bundle (https://www.reliablesoft.net/academy/digital-marketing-course-bundle/) and https://victornathel.selar.com/k4gk.
- Jafar decided to recreate a full AI training course modeled on AI Trainer Academy's outline, in original words, with real images (no diagrams), examples, quizzes and tests, built into the Work Proxy site. Course images were sourced from openly licensed sources with captions and credits (74 images on PR #15).
- Bachs went live; **PR #14** added Bachs checkout and catalog purchases across the site.
- Jafar asked to remove the old academy page; the course was named **"AI Training Master Class"**, set to ₦250 for testing, then **₦30,000 shown discounted from ₦50,000**. **PR #15** merged.
- **PR #8** (CV Maker at `/cv`) merged.
- Jafar asked to delete the previous dashboard and make `/proxies` the default after sign-in (**PR #16**; `/dashboard` redirects to `/proxies`).
- Jafar asked for a **payment success pop-up** after paying for anything, showing the wallet payment is done and the next steps. He chose the /proxies look as the **default theme for the whole site** (**PR #17**, cream sidebar shell).
- Jafar asked for a referral program: **10% of every real referred sale**, with a dashboard showing the referral balance, and a **₦10,000 minimum** withdrawal (`/earn`).
- 17 Dec: the payment pop-up and Earn page builds had crashed and could not be restarted because the plan's weekly coding usage had run out. Neither is live (see `OPEN-WORK.md`).

## 17–21 December 2026 — freight dispatching and The Dispatch Bible
- Research on remote hustles like freight dispatching (Reddit, YouTube), with records of people getting paid.
- Transcribed dispatch training videos and a playlist; turned the transcripts into the **Freight Dispatching skill**, grouped and organized (`skills/freight-dispatching/`). Jafar asked for a GitHub repo for the skill.
- Used the skill to expand **The Dispatch Bible** on `/academy/dispatch` (**PR #23**). Price set to **₦30,000, shown discounted from ₦50,000**; Jafar pointed out the price had not changed everywhere and asked for the actual price to be shown, then said merge.
- 18 Dec: noted that `public.QueuedEmail` has **Row Level Security disabled** in Supabase (advisory only, not changed).
- Side opportunities from the dispatch skill: Jafar chose "Templates, Calculators & Setup Packs" and said "build this do research", then "PUSH" → **Dispatch Desk Toolkit** at `/academy/dispatch/toolkit` (**PR #29**), ₦12,000 standalone shown discounted from ₦25,000.
- Workada Computer Use Contributor post (US and Canada only, promote CV Maker, invite interview guidance). Jafar: "MAKE IT SIMPLE AND SHORT", then rejected rhetorical-question lines as too AI generated, added NodeMaven link and codes, and asked for a Telegram copy-and-paste version. Blog post published at `/blog/workada-computer-use-contributor-guide` (**PR #30**).
- Course marketing: Jafar rejected a plan promoting both courses and asked for content that **introduces dispatching itself**, explains how it works, and promotes The Dispatch Bible at the end.
- 21 Dec: reviewed a 28-day TikTok/Instagram growth playbook. **Virlo was skipped**; the plan used the **2-lane (wide + niche) + comment-CTA** system for Dispatching TikTok instead.
- V7 CV made for a client (Shamso Omar).

## 22–23 December 2026 — TikTok, X video posting, interview research
- @reliablesoft_academy TikTok transcriptions: Jafar said "Pause for now" / "To save credited" and asked only for the transcripts already done.
- X video post: Jafar asked to post a TikTok on his X account. It was quote-tweeted instead; Jafar corrected: "I didn't ask you to quote tweets. I asked you to post." → always download and post the real video files.
- Interview research for Jafar's own interview; research database for the live AI interview assistant (WorkProxy Interview Copilot) covering interview platforms, domains and formats (`/workspace/workproxy-interview-db` on the old box).

## 24 December 2026 — social team, X Articles
- Jafar shared a 6-bot social media team setup (Scout, Breakdown, Writer, Designer, Editor, Analyst + 6 free tools). He picked option B: run it **inside Workproxy instead of creating 6 separate bots**. Created **Daily Social Scout & Drafts** (8:00 AM WAT) and **Sunday Social Analyst** (9:00 AM WAT), plus `voice.md`, `brand.md` and cover templates.
- Begun X Article: create the CV with the Work Proxy CV Maker, then take the Begun AI call with the Interview Copilot; Jafar added his Begun referral link, CV Maker, Interview Tool and NodeMaven links. He clarified a "Twitter long post that looks like a blog" means an **X Article** with images and screenshots, drafted on his X account, and asked to save it as a draft.
- Dispatch X Article introducing US freight dispatching, earnings, why it is stable, with cropped screenshots and payout screenshots, promoting The Dispatch Bible, CV Maker and interview tool. Correction: "it shouldn't be, I've been building, it should be, I've been working." Title should include numbers and earnings.

## 25 December 2026 — daily jobs scraper, banner styles, Interview Copilot
- Jafar asked for a daily scrape of AI training platforms' new jobs, added to the Work Proxy jobs page with his referral codes, plus tweet drafts for standout roles, and a per-job tailored CV feature backed by a saved user profile. A coding prompt for his developer agent was written, and **Daily AI Training Jobs Scraper & Tweet Drafts** was created (weekdays 9:00 AM WAT). First scrape ran 25 Dec.
- Jafar shared the 4 reference styles for X Article banners (`assets/x-article-banner-refs/`).
- Interview Copilot screen-recording caption: add that it only supports **Chrome**; "Don't make it sound like I built it, make it sound like I'm using it."
- Tweet about Mercor academy.

## 26 December 2026 — job-page CV tailoring, DataAnnotation, Nigeria roles
- Job-page CV creation wasn't giving the results Jafar wanted; he agreed to build a workflow so the CV matches the job description (later PR #38).
- DataAnnotation X Article: how to participate, eligible regions, DM on WhatsApp for guidance, promote the CV generator. Jafar asked for deeper Reddit research, then: "don't mention reddits". Earnings screenshots: keep the first one (people earning up to about $17,000) and use his own screenshots from the accounts he manages.
- Pasted DataAnnotation assessment answers were declined as answer-key material; the request to promote `/assessment-practice` answer sheets in the article was declined (standing boundary). NodeMaven link and codes were added.
- Aggregated Work Proxy roles open to Nigerians (1,034 active listings on 26 Dec; see `assets/jobs/workproxy-nigeria-roles.md`).
- Begun-for-Nigerians X Article using https://begun.com/partners?ref=r8ia40bnigoa.

## 27 December 2026 — admin finance, Coming Soon, CV QA, promo codes, campaigns, comment replies
- Admin dashboard finance section and database-stored weekly reports requested (**PR #40**); **Weekly Work Proxy Finance Report** routine created (Mondays 8:00 AM WAT).
- Jafar: proxies, phone numbers and OTP verification should be **Coming Soon** and not purchasable yet (**PR #39**).
- Crowtado X Article (availability for Nigerians, how to get videos approved, referral link).
- Jobs scraper had skipped the weekend because it was weekdays-only; changed to **every day**. 27 Dec run added 132 new roles (1,034 → 1,166).
- Jafar asked to analyze his top X posts of the week and reuse the style → winning-style rules saved (`assets/social-team/scout-notes.md`).
- CV Maker QA: repeated testing with random CVs and recruiter-style review; fixes for fabrication, metrics, English labels, layout matching Jafar's reference, and one-click profile chips for certifications and commonly skipped details. **PR #38 merged** (`f0cda5bc`) and verified live.
- Mass email: ~3,912 users with email. Chose **Resend** (free plan 100/day). Plan: 50 emails/day = 25 newest unpaid + 25 older unpaid, 7-day rotating campaign.
- Promo codes created for each campaign day (**PR #42**): BEGUN50, CV50, JOBS30, COPILOT40, MASTER50, DISPATCH50, WELCOMEBACK40.
- **Merged and live on 27 Dec:** PR #39 (`5c8a63a9`, proxies/numbers/OTP Coming Soon), PR #40 (`3aa15c1b`, Admin Finance at `/admin/finances`), PR #41 (`fbf2069b`, CV Maker QA polish), PR #42 (`aeb58ca5`, promo codes). Supabase migrations applied: `sql/promo_codes.sql` and `sql/weekly_finance_reports.sql`.
- Campaign emails (**PR #43**, `9740c109`, latest production deploy `dpl_B4Ftfk4afqcHhFCUyXnZ4zsnvsCq`): 7 Work Proxy-themed templates; Jafar asked for research on email templates and fonts with good click rates, and the templates were redesigned in a high-CTR cream layout (Plus Jakarta Sans + Inter). `sql/campaign_emails.sql` applied on Supabase. Day 1 test email sent to lmnjfar@gmail.com.
- Jafar: "Good now start sending" → automated daily campaign sending turned on (9:00 AM WAT cron). **Day 1 (BEGUN50) batch sent 50/50, 0 failed.** Audience at the time: 3,912 total users, 7 paid, 3,905 unpaid.
- X comment replies: Jafar asked to reply to comments on his posts from the week. 47 replies were drafted from 24 posts (skipping already-answered, spam and ~15 account-sharing comments). "Post all" → reply cards were loaded for Jafar to tap. A reply containing the direct `app.begun.com/refer/...` link was blocked by X, so it was redrafted with https://www.workproxy.fun/jobs. X hit a temporary ~3-minute rate limit after rapid replies. See `OPEN-WORK.md` for what remains.

## 28 December 2026 — Begun support, Mercor worldwide roles, handoff
- ~00:22–00:26: email to `support@begun.com` drafted at Jafar's request about Persona failing to verify his ID and asking to reopen verification; sent from lmnjfar@gmail.com after approval. Jafar said YES to watching the inbox for Begun's reply → **Watch Begun Support Persona Reply** routine active.
- Jafar asked for Mercor roles a Nigerian can apply for. 15 open roles checked, 4 region-restricted dropped, **11 live worldwide / no-location-restriction Mercor roles** sent (listed below).
- Jafar: put fully remote, no-location-restriction roles in their own section at the top of `/jobs` (pages 1–3), for Mercor, Outlier and all other AI training platforms. He sent his Mercor referral link `https://t.mercor.com/lfGSE`. The `/jobs` worldwide-first upgrade was started with a coding agent, the daily job hunter was updated to prioritize worldwide roles with that link, and a worldwide job hunt across Outlier and other platforms was started.
- Jafar asked for a GitHub repo with everything so he can switch to another assistant ("DOT") if credits run out, then clarified: "IT SHOULD BE EVERYTHING ABOUT THIS CHAT". He created the empty private repo https://github.com/capteeen/WORKPROXY-BRAIN.

### 11 verified worldwide / no-location-restriction Mercor roles (28 Dec 2026)
All remote, paid weekly as an independent contractor via Stripe or Wise. Mercor still confirms location during the application.

| Role | Pay | Eligibility | Link |
|---|---|---|---|
| Generalist Expert | $40–$70/hr | Remote, no country restriction; talent network | https://work.mercor.com/jobs/list_AAABoKORCF2dakrez4FCAo_G/generalist-expert |
| Reviewer: AI Agent Evaluation | $70/hr | Remote, no country restriction; part-time up to 20 hrs/wk | https://work.mercor.com/jobs/list_AAABoonmY9Iu88fqvWJPzIuv/reviewer-ai-agent-evaluation |
| Small-Business Marketer: AI Agent Evaluation | $80/hr | Remote, no country restriction; part-time | https://work.mercor.com/jobs/list_AAABonL9ezkCCM1uBpVLPokb/small-business-marketer-ai-agent-evaluation |
| Marketing Specialist Talent Network | $60–$80/hr | Remote, no country restriction | https://work.mercor.com/jobs/list_AAABnJ0Inam2YWpSD1xI1ZX9/marketing-specialist-talent-network |
| Business Operations Expert | $90–$120/hr | Remote, no country restriction; talent network | https://work.mercor.com/jobs/list_AAABoKOPRz9oSu7S565OZZ9P/business-operations-expert |
| Sales and Marketing Expert | $60–$70/hr | Remote, no country restriction; asks 5+ yrs at Fortune 500 | https://work.mercor.com/jobs/list_AAABn4KNStkBMy2K25lN2ati/sales-and-marketing-expert |
| Accounting Expert | $95/hr | US preferred, open worldwide | https://work.mercor.com/jobs/list_AAABoddartrKlmqr13pC7I-j/accounting-expert |
| HR Expert | $95/hr | US preferred, open worldwide; marked closing soon | https://work.mercor.com/jobs/list_AAABodda2HesKOKwf2BBqavC/hr-expert |
| Investment Banking Expert | $110/hr | US preferred, open worldwide | https://work.mercor.com/jobs/list_AAABoddbQUy7LCQO6PFLPLqP/investment-banking-expert |
| Law Expert | $120/hr | US preferred, open worldwide | https://work.mercor.com/jobs/list_AAABodda7rBOuu8-efdMp5zh/law-expert |
| MLOps Engineer, LLM Performance | $90–$120/hr | Open worldwide; full-time 40 hrs/wk | https://work.mercor.com/jobs/list_AAABoWUVTB6QpgVqdb5Nkon1/mlops-engineer-llm-performance-kernels-profiling-serving |

## Paused or skipped decisions
- **Virlo** (TikTok outlier tool) skipped in favor of the **2-lane + comment-CTA** Dispatching TikTok plan (21 Dec 2026).
- **@reliablesoft_academy TikTok transcriptions paused** to save credits (22 Dec 2026).
- **Social media Scout/Analyst run inside Workproxy** instead of 6 separate bots (24 Dec 2026).
- **Terac academy course** research kept for later (9 Dec 2026).
- Account-owner/tasker Google Form application was not built.

## Standing boundaries
- Never help with account sharing / credential sharing, or writing assessments for others.
- Never package or promote leaked verbatim platform assessment answer keys.
- Always use Jafar's own referral links (never ExpertWoka's).
- Course images only from openly licensed sources (CC BY / CC0) with credits.
- Nothing posted, sent or scheduled without Jafar's approval.
