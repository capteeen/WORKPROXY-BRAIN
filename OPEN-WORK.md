# OPEN WORK — pending items as of 1 January 2027

## 1. Work Proxy `/jobs` worldwide-first upgrade
- **PR #45** (https://github.com/capteeen/workproxy/pull/45) is still open. It adds a Worldwide (No Location Restriction) tab and pins worldwide roles at the top, and wires Jafar's Mercor referral link `https://t.mercor.com/lfGSE`. The preview was green on 28 Dec 2026. Merge only after Jafar says "push", and apply any `sql/` migration manually on Supabase.
- Three Nigerian-eligible generalist roles were added on 31 Dec 2026 and tagged worldwide. A worldwide micro1 Visual Content Evaluator role was added on 1 Jan 2027.

## 2. Weekly X comment replies (partly done as of 28 Dec 2026)
- About 10 of 47 drafted replies were posted. Remaining reply cards and about 18 unqueued drafts were still outstanding in the 28 Dec backup. No later message in this week's chat confirmed they were finished.
- The @BenicoBen1op reply must use https://www.workproxy.fun/jobs, because X blocked the direct Begun referral link.
- Post approved replies one at a time to avoid X HTTP 429.

## 3. Missing referral links for `/jobs`
- Have: Mercor, Begun, micro1, Handshake, NodeMaven, Crowtado.
- Still to collect from Jafar: **Outlier, Alignerr, Vetto**, and any other platform without his link. Until then use the platform's normal page. Never use ExpertWoka links.

## 4. Pending Work Proxy features
- **Payment success pop-up** after wallet payment. Requested 10 Dec 2026; not confirmed live in this week's chat.
- **`/earn` referral dashboard**: `/earn` still returned 404 on 1 Jan 2027.
- Interview Copilot PRs **#46** and **#47** were still open on 1 Jan 2027. **PR #44** (study-time planner) was also still open.

## 5. Freight Dispatching skill repo
- Included in `skills/freight-dispatching/`. Push it to its own repo only if Jafar still wants that and provides the repo URL.

## 6. Begun Support
- Closed. On 31 Dec 2026 Begun said identity verification was rejected, the decision is final, and the account would be offboarded. The watch was stopped.

## 7. Minor cleanup
- Unused Vercel environment variable `ACHS_WEBHOOK_SECRET` can be deleted.
- Optional: enable RLS on `public.QueuedEmail`, after checking nothing depends on anon access. A SQL draft exists at `/workspace/workproxy-security/secure_queued_email.sql` and was not copied here.

## 8. Handoff repo
- Initial PR #1 is merged into `main`.
- This weekly refresh should land as a new pull request. Do not merge it without Jafar's confirmation.
- GitHub still reported https://github.com/capteeen/WORKPROXY-BRAIN as **public** on 1 Jan 2027. It contains the chat log and business notes, so it should be private.

## 9. Drafts waiting on Jafar
- Mercor Nigeria X Article draft, with NodeMaven, was saved unpublished.
- Proxy setup X Article promoting NodeMaven was saved unpublished.
- Giveaway winner tweet was drafted. This backup does not confirm it was posted.
- TikTok script from the 1 Jan remote-job post was drafted, and hook options were sent after Jafar asked to improve the hook.
- Interview Copilot how-to article was declined as a live-interview assistance guide; a preparation article was offered instead and is not confirmed as written.
