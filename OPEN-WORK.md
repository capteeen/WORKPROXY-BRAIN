# OPEN WORK — pending items as of 28 December 2026

## 1. Work Proxy `/jobs` worldwide-first upgrade (in progress)
- Jafar wants a section on `/jobs` for **fully remote roles with no location restriction** that anyone worldwide (including Nigerians) can apply for, shown **at the top by default** so pages 1–3 are worldwide roles, across Mercor, Outlier and the other AI training platforms.
- A coding agent was started on this on 28 Dec 2026 (PR in progress). Check https://github.com/capteeen/workproxy for the open PR, review it, apply any `sql/` migration manually on Supabase, and merge only with Jafar's approval.
- Use Jafar's Mercor referral link `https://t.mercor.com/lfGSE` for Mercor jobs.
- The 11 verified Mercor worldwide roles are listed in `HISTORY.md`.
- A worldwide job hunt across Outlier and the other platforms was also in progress; add verified worldwide roles to `/jobs`.

## 2. Weekly X comment replies (partly done)
- 47 replies were drafted for comments on Jafar's posts from 20–27 Dec 2026. Jafar said "Post all".
- About 10 replies were posted live. Remaining: reply cards from batches 1–3 that were loaded but not confirmed posted (including the 8 hit by the X rate limit: @nolabashy, @elismartry0f, @Didiluv9, @kehkss_, @love_asterin, @PeakMascul, @BGN_03, @emjay1e), plus about 18 drafted replies not yet loaded as cards.
- The @BenicoBen1op reply must use https://www.workproxy.fun/jobs, because X blocked the direct Begun referral link.
- X returns a 429 rate limit when replies are clicked rapidly; post one at a time with a short pause. Only post replies Jafar approved.

## 3. Missing referral links for `/jobs`
- Have: Mercor, Begun, micro1, Handshake, NodeMaven, Crowtado.
- Still to collect from Jafar: **Outlier, Alignerr, Vetto**, and any other platform without his link. Until then use the platform's normal page. Never use ExpertWoka links.

## 4. Pending Work Proxy features
- **Payment success pop-up** after wallet (and card) payment, showing the payment is done and the next steps. Requested 10 Dec 2026; the build crashed on 17 Dec 2026 and it is not live.
- **`/earn` referral dashboard**: 10% commission on real referred sales, referral balance, ₦10,000 minimum withdrawal. Requested 10 Dec 2026; `/earn` returned 404 on 28 Dec 2026.

## 5. Freight Dispatching skill repo
- Jafar asked for a GitHub repo with the dispatch transcripts organized as a skill (18 Dec 2026). The skill is included here in `skills/freight-dispatching/`. Push it to its own repo only if Jafar still wants that and provides the repo URL.

## 6. Begun Support reply
- Waiting for Begun Support to reply about reopening Jafar's Persona verification. The one-shot Gmail watch is described in `ROUTINES.md`.

## 7. Minor cleanup
- Unused Vercel environment variable `ACHS_WEBHOOK_SECRET` (misspelled leftover) can be deleted.
- Optional: enable RLS on `public.QueuedEmail` (`ALTER TABLE "public"."QueuedEmail" ENABLE ROW LEVEL SECURITY;` plus policies), after checking nothing depends on anon access.

## 8. Handoff repo
- Push this folder to https://github.com/capteeen/WORKPROXY-BRAIN (private).
