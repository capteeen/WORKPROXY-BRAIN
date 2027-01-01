# CONTEXT — Jafar Liman & Work Proxy

## Jafar

- **Name:** Jafar Liman
- **X:** @cryptcaapo
- **Email:** lmnjfar@gmail.com
- **GitHub:** capteeen
- **LinkedIn:** https://www.linkedin.com/in/jafar-liman-692536230
- **Telegram (used in posts):** jafar_tcl
- **Location:** Zaria, Kaduna State, Nigeria — timezone `Africa/Lagos` (UTC+1, WAT, no daylight saving). Report times in WAT.
- **Studies:** undergraduate student at Ahmadu Bello University, Zaria (in progress as of December 2026). Courses in the current semester include Linear Algebra I & II, Numerical Analysis I, Assembly Language, OOP II, Intro to AI, HCI and Probability.
- **English:** fluent English speaker (not a native speaker).
- **Work background:**
  - Independent Web3 and Digital Marketing AI Evaluator (contract, remote) since January 2025 — scoring AI outputs on crypto, DeFi, tokenomics and L2 topics against rubrics and fact-checking claims.
  - Web3 / digital marketing roles over the years (marketing, business development, social media and community roles at crypto exchanges, networks and launchpads).
  - US freight dispatching: as of 24 Dec 2026 Jafar said he has been working in US freight dispatching, has worked several dispatch jobs, is already earning from it, and is applying for dispatch roles and getting interviews. In content he wants this framed as "I've been working", never "building".
  - DataAnnotation: as of 26 Dec 2026 Jafar said he manages different DataAnnotation accounts and has his own earnings screenshots from them.
- **Communities:**
  - A community of 31,000+ members focused mainly on AI training (some also interested in crypto, memecoins and Web3).
  - A separate Telegram memecoin community of about 1,000 members.
  - TikTok account positioned around AI training platforms and building in public from Nigeria (created 18 Nov 2026). TikTok persona name used in scripts: "Captain Tech + ai".

## Work Proxy

- **Site:** https://www.workproxy.fun
- **Code:** https://github.com/capteeen/workproxy — Next.js (App Router) + TypeScript + Prisma, deployed on Vercel. The repo has `AGENTS.md` and `CLAUDE.md` for coding agents.
- **Database:** Supabase project `fcwnoksfnnyrtkdrlxjv`.
- **Hosting:** Vercel project `prj_BgeNoYJAhPHIPzRhYtQlKZAeqvMs`.
- **Payments:** Bachs (https://bachs.io), chosen on 8 Dec 2026 instead of Paystack. Live since 10 Dec 2026. Wallet top-ups ("Fund Wallet") and product purchases go through Bachs; the webhook listens for `checkout.completed`, `collection.succeeded` and `checkout.expired`. Leave `BACHS_API_BASE_URL` unset so the live key uses the live API.
- **Email:** Resend (free plan: 3,000 emails/month, 100/day). Used for the daily campaign emails.
- **What it sells / offers today:** a jobs board of AI training roles (`/jobs`), a platforms directory (`/platforms`, 43 platforms with logos), the CV Maker (`/cv`), the Live Interview Copilot (`/interviews`), the AI Training Master Class (`/academy`), The Dispatch Bible (`/academy/dispatch`), the Dispatch Desk Toolkit (`/academy/dispatch/toolkit`), an Assessment Practice page (`/assessment-practice`), a blog, onboarding services and RDP server plans. Proxies, phone numbers and OTP are built but marked **Coming Soon**.
- **Audience:** mostly Nigerians looking for remote AI training work.

### History in one line
Work Proxy started (MVP April 2026) as a marketplace matching UK/US account owners on Outlier AI and OneForma with Nigerian workers. In December 2026 the public listings/account marketplace was removed and the site moved to jobs, CV, interview, course and (coming soon) proxy/number products. See `HISTORY.md`.

## Important technical notes

1. **Supabase has no `_prisma_migrations` table.** Prisma migrations are not applied automatically. Apply SQL migrations **manually** from the repo's `sql/` folder (idempotent files such as `sql/promo_codes.sql`, `sql/weekly_finance_reports.sql`, `sql/campaign_emails.sql`). Any new table should enable Row Level Security.
2. **Theme:** the cream sidebar shell (from the /proxies dashboard) is the site-wide theme and style: cream/off-white background, white cards, Work Proxy blue buttons and accents. New pages and emails should match it.
3. **Signed-in home:** after sign-in users land on `/proxies`. The old `/dashboard` redirects there. Proxies, phone numbers and OTP verification are marked **Coming Soon** (PR #39) — people must not be able to buy them yet.
4. **CV V7 rules (locked as defaults for the CV Maker and manual CVs):**
   - Keep the real name, contacts, employers, titles, dates, education and certifications as given.
   - **Never invent** employers, jobs, platforms, degrees, certificates or dates. No RLHF claims unless the background shows it; soften inflated claims.
   - No photo, gender or date of birth.
   - One page if possible, **two pages max**.
   - Country-appropriate spelling.
   - **Header location: city and state only.**
   - Output: **navy Calibri Word (.docx) + PDF**.
   - Job-page tailored CVs must match the job description using only the candidate's real evidence; job-description tools/skills stay off the CV unless the candidate's own evidence shows them; keep verified metrics.
   - Source files: `assets/cv-v7/workada-cv-prompt-v7.txt`, `assets/cv-v7/workada-cv-template-v7.md`; layout reference: `assets/cv-style-ref/`.
5. **Jobs referral links:** every job on `/jobs` and every platform on `/platforms` should use Jafar's own referral link tied to lmnjfar@gmail.com where he has one; otherwise use the platform's normal page. Never reuse ExpertWoka referral links.
6. **Jobs priority (28 Dec 2026):** Jafar wants fully remote roles with **no location restriction** (worldwide, anyone including Nigerians can apply) in their own section and **at the top** of `/jobs` (pages 1–3), across Mercor, Outlier and the other AI training platforms. See `OPEN-WORK.md`.
7. **Interview Copilot** works in the **Chrome browser only** — always say so in promotional content.
8. **Vercel previews** are behind Vercel sign-in, so automated checks often verify on local production builds instead.

## Standing boundaries

- Never help with account sharing or credential sharing, or with writing/taking assessments for other people.
- Never package, sell or promote leaked verbatim platform assessment answer keys (for example DataAnnotation screening answers). Original practice material is fine.
- Always use Jafar's own referral links (never ExpertWoka's).
- Course images only from openly licensed sources (CC BY / CC0, or Apache 2.0 / public domain) with credits shown under each image. No diagrams when Jafar asks for real images.
- Never publish, post, send or schedule anything without Jafar's approval.

## Updates since 28 December 2026

- Initial WORKPROXY-BRAIN PR #1 was merged into `main` on 28 Dec 2026 after Jafar said "merge". He asked for the repo to be updated every week. The **Weekly WORKPROXY-BRAIN Backup Sync** runs Fridays around 6:00 PM WAT and opens a pull request; it does not merge without Jafar's confirmation.
- GitHub still reported `capteeen/WORKPROXY-BRAIN` as **public** on 1 Jan 2027.
- Free CV Maker credits were added in **PR #52** (merged 30 Dec 2026). They work like paid credits but do not count as sales or earn referral commission. Jafar can grant them from `/admin/cv-credits`.
- **PR #51** added Work Proxy AI Deals, a page of verified free plans and credits, live at https://www.workproxy.fun/ai-deals (merged 30 Dec 2026).
- Interview Copilot updates merged 28–30 Dec 2026: phone microphone practice diagnostic (PR #48), separated audio sources (PR #49), redesigned dropdowns (PR #50), and rehearsal coaching (PR #53). PRs #46 and #47 were still open on 1 Jan 2027.
- **PR #54** expanded professional domain preparation to 127 role profiles (merged 31 Dec 2026).
- The `/jobs` worldwide-first upgrade is **PR #45**, still open on 1 Jan 2027 and waiting for Jafar to say "push".
- On 31 Dec 2026 Begun Support emailed that Jafar's identity verification was rejected and the decision is final, with offboarding. The one-shot Begun reply watch was stopped.
- The Live Interview Copilot does not save conversation transcripts. It stores interview setup and remaining time only.
- AfterQuery cannot pay bank accounts in Nigeria and asks people in unsupported countries not to start onboarding. On 1 Jan 2027 the assistant advised Jafar not to apply there.
