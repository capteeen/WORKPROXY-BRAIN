# Freight Dispatching Skill

A collection of 43 cleaned YouTube training transcripts about US truck and freight dispatching, organized into 7 topic folders with a playbook in `SKILL.md`.

## Structure

```
freight-dispatch-skill/
├── SKILL.md                 # Skill definition and dispatching playbook
├── README.md                # This file
└── references/
    ├── INDEX.md             # Index of all 43 transcripts with summaries
    ├── 01-fundamentals-and-getting-started/        (8 files)
    ├── 02-trailers-equipment-and-regulations/      (3 files)
    ├── 03-load-boards-workflow-and-negotiation/    (10 files)
    ├── 04-finding-clients-marketing-and-scaling/   (6 files)
    ├── 05-business-setup-finances-and-earnings/    (3 files)
    ├── 06-day-in-the-life-and-case-studies/        (4 files)
    └── 07-industry-context-and-market-history/     (9 files)
```

## Topic groups

1. **Fundamentals and getting started**: what a dispatcher does, the 5-step roadmap, the 30-day checklist, core skills, whether you need a course, and remote trucking careers.
2. **Trailers, equipment and regulations**: trailer types and which pay most, hazmat and oversized niches, and US vs European trucks.
3. **Load boards, workflow and negotiation**: one load start to finish, broker terminology and call simulations, rate negotiation, detention vs layover pay, Amazon Relay, brokers for new carriers, and common mistakes.
4. **Finding clients, marketing and scaling**: starting an independent dispatch business, $10k and $20k a month plans, self-dispatch vs hiring a dispatcher, and interviews.
5. **Business setup, finances and earnings**: starting a US trucking company, choosing a state, and tracking expenses.
6. **Day in the life and case studies**: the Antoine West masterclass, two dispatchers explaining the job, a day with dispatcher Eugene, and a three-truck dispatcher day.
7. **Industry context and market history**: the freight market, seasonality, the Yellow shutdown, trucking history, ice roads, safety cases and electric trucks.

## Credits

All transcripts are from videos by two YouTube channels:

- **Antoine West**: *Freight Dispatching from Home: Free Step-by-Step Training (Part 1)*
- **Trucking Territory**: *How to Become a Truck Dispatcher? - BEGINNER TRAINING* playlist and related videos

The transcripts were made from each video's captions (or, for one video without captions, by local speech-to-text) and cleaned up. Each file's header links to the original video. The video content belongs to its creators.

## Using it as a skill

- **Grok Bot / Cursor**: add this folder as a skill (for example with the skill update tool's folder option, or by placing it in your skills directory). The agent reads `SKILL.md` first, then uses `references/INDEX.md` to find the right transcript.
- **Manual use**: open `SKILL.md` for the workflow and key rules, then `references/INDEX.md` to browse the transcripts by topic.

## Notes

- Most transcripts come from automatic captions. Some words are misheard, and punctuation was partly restored automatically.
- Rates, fees and regulations are as stated by the speakers between 2022 and 2026. Check current sources before relying on them.
