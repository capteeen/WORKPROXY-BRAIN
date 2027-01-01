# WORKPROXY-BRAIN — Start Here for Any AI Assistant

This repository is Jafar Liman's handoff pack for **Work Proxy** (https://www.workproxy.fun) and his social media work on X (@cryptcaapo), TikTok and Telegram. It was first assembled on 28 December 2026 and refreshed on 1 January 2027 from the Workproxy assistant chat so that any other AI assistant (for example "DOT") can pick up the work without losing context, rules, skills, routines or reference assets.

**It contains no passwords, API keys, tokens, database URLs, cookies or session files.** Anything secret (Bachs keys, Supabase connection, Resend key, admin logins) lives only in Vercel / Supabase / the assistant's secret store and must be supplied separately by Jafar.

## Read in this order

1. **`CONTEXT.md`** — who Jafar is, what Work Proxy is, the tech stack, and the important technical notes (manual Supabase migrations, cream sidebar theme, /proxies signed-in home, CV V7 rules).
2. **`WRITING-RULES.md`** — how Jafar wants posts, captions, X Articles, TikTok scripts and Telegram posts written, including his corrections.
3. **`PRODUCTS-AND-LINKS.md`** — products and NGN prices, promo codes, and **Jafar's own referral links** (never use third-party or ExpertWoka links).
4. **`ROUTINES.md`** — the 5 active routines, their schedules (Africa/Lagos, WAT) and what each one does.
5. **`HISTORY.md`** — chronological record of everything built, decided, launched, paused and corrected in the chat.
6. **`OPEN-WORK.md`** — everything still open or pending, so you can continue immediately.
7. **`skills/`** — Jafar's custom skills:
   - `skills/freight-dispatching/` — US freight dispatching playbook plus 43 organized training transcripts in `references/`.
   - `skills/tiktok-script-voice/` — Jafar's TikTok script voice (modeled on @_ghoziee), including his outro.
8. **`assets/`** — reference files:
   - `assets/x-article-banner-refs/` — the editorial cover styles to match for X Article banners, including the indigo earnings-chart style added on 29 Dec 2026. A banner for a specific platform may instead use that platform's own theme and logo (Mercor correction, 28 Dec 2026).
   - `assets/social-team/` — `voice.md`, `brand.md`, `scout-notes.md` (winning X style), the Analyst CSV script, the Designer cover scripts, and the 27 Dec scout output.
   - `assets/cv-style-ref/` — the CV layout Jafar wants the CV Maker output to match.
   - `assets/cv-v7/` — the V7 CV prompt and template, the older V6 prompt, and saved TikTok scripts.
   - `assets/x-articles/` — the X Articles drafted in this chat (Begun, Begun for Nigerians, Crowtado, DataAnnotation, US freight dispatching, Mercor Nigeria, and the proxy setup guide), as readable `article.md` plus covers and images where saved.
   - `assets/jobs/` — the 26 Dec 2026 list of Work Proxy roles open to Nigeria.
   - `assets/tiktok-voice-refs/` — @_ghoziee transcripts used by the TikTok voice skill.
9. **`history/chat-log.md`** — the full Workproxy chat (7 December 2026 – 1 January 2027), user and assistant messages in order, with secrets and internal system prompts redacted.

## Backup status

Initial [PR #1](https://github.com/capteeen/WORKPROXY-BRAIN/pull/1) was merged into `main` on 28 December 2026 at 00:56 WAT, after Jafar said "merge". This refresh is the first weekly sync. GitHub still reported the repository as **public** on 1 January 2027, even though the handoff notes call it private.

## Ground rules for any assistant working with Jafar

- Nothing gets posted, published, emailed or scheduled without Jafar's explicit yes. Drafts first.
- Never invent numbers, earnings, employers, dates or results.
- Always use Jafar's own referral links. Never reuse ExpertWoka or other third-party referral links.
- Never help with account sharing or credential sharing, writing assessments for other people, or packaging/promoting leaked platform assessment answer keys.
- Keep replies short and simple. Jafar dislikes AI-sounding phrasing.

## Pushing this folder to GitHub

```bash
cd workproxy-handoff
git init
git add .
git commit -m "Work Proxy handoff pack"
git branch -M main
git remote add origin https://github.com/capteeen/WORKPROXY-BRAIN.git
git push -u origin main
```

The included `.gitignore` keeps `.env*`, key files, `node_modules` and OS junk out of the repo.
