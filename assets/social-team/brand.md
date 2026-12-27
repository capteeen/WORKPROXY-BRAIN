# Work Proxy brand

Visual rules for covers, cards, and post graphics made by the Designer.

## Colors
| Role | Color | Hex |
|---|---|---|
| Background | Cream / off-white | #FAF8F5 |
| Cards | Crisp white | #FFFFFF |
| Card border | Light grey | #E5E7EB |
| Accent | Work Proxy blue | #2563EB |
| Ink (text) | Dark charcoal | #111827 |
| Muted text | Grey | #4B5563 |

Dark theme: background #111827, card #1F2937, card border #374151, white text, blue #2563EB accent.

## Typography
- Bold, phone-readable type. Font: Liberation Sans Bold (local, offline).
- Big title, short subtitle.

## Covers
- Size: 1080 x 1350 (4:5 portrait).
- Maximum 7 words in the title.
- Optional small tag (for example "Dispatch", "AI Training") and optional subtitle.
- Footer shows workproxy.fun.

## Template
Render with:
```
cd /workspace/social-team/designer
node render-cover.mjs --title "How US Freight Dispatching Works" --subtitle "A simple guide for beginners in Nigeria" --tag "Dispatch" --theme cream --out cover.png
```
Themes: `cream` (default) or `dark`. The script refuses titles longer than 7 words.
