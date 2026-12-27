#!/usr/bin/env python3
"""Work Proxy Analyst: compare the top 5 vs bottom 5 posts from an X, TikTok or Telegram analytics CSV.

Usage:
  /workspace/social-team/tools/duckdb-venv/bin/python analyze_posts.py export.csv
  ... analyze_posts.py export.csv --metric "Video views" --json

Ranks posts by one metric (chosen automatically unless --metric is given), then
compares the 5 best and 5 worst posts. It only reports what is in the file and
never invents numbers. Fewer than 10 posts: the groups are split in half.
"""
import argparse
import csv
import json
import re
import sys

import duckdb

TEXT_HINTS = ["post text", "video title", "caption", "title", "text", "content", "description", "message", "post"]
DATE_HINTS = ["post time", "date", "time", "published", "created"]
LINK_HINTS = ["post link", "video link", "permalink", "link", "url"]
# Metric priority: reach first, then engagement.
METRIC_PRIORITY = [
    "impressions", "video views", "views", "reach", "plays",
    "engagements", "total engagement", "likes", "shares", "reposts", "forwards",
]


def norm(s):
    return re.sub(r"\s+", " ", str(s or "").strip().lower())


def q(ident):
    return '"' + ident.replace('"', '""') + '"'


def pick(columns, hints):
    low = {c: norm(c) for c in columns}
    for h in hints:
        for c in columns:
            if low[c] == h:
                return c
    for h in hints:
        for c in columns:
            if h in low[c]:
                return c
    return None


def detect_platform(columns):
    low = " | ".join(norm(c) for c in columns)
    if "video views" in low or "for you" in low or "tiktok" in low:
        return "tiktok"
    if "impressions" in low or "reposts" in low or "bookmarks" in low:
        return "x"
    if "forwards" in low or "reactions" in low or "telegram" in low:
        return "telegram"
    return "unknown"


def to_number(v):
    if v is None:
        return None
    s = str(v).strip().replace(",", "").replace("%", "")
    if not s:
        return None
    mult = 1.0
    if s[-1:].lower() == "k":
        mult, s = 1e3, s[:-1]
    elif s[-1:].lower() == "m":
        mult, s = 1e6, s[:-1]
    try:
        return float(s) * mult
    except ValueError:
        return None


def fmt(n):
    if n is None:
        return "-"
    return f"{int(round(n)):,}" if abs(n - round(n)) < 1e-9 or abs(n) >= 100 else f"{n:,.2f}"


def main():
    ap = argparse.ArgumentParser(description="Compare top 5 vs bottom 5 posts from an analytics CSV.")
    ap.add_argument("csv", help="Analytics export CSV (X, TikTok or Telegram)")
    ap.add_argument("--metric", help="Column to rank by (default: auto-detect)")
    ap.add_argument("--text-col", help="Column holding the post text/title/caption")
    ap.add_argument("--json", action="store_true", help="Also print machine-readable JSON")
    args = ap.parse_args()

    with open(args.csv, newline="", encoding="utf-8-sig") as f:
        sample = f.read(8192)
        f.seek(0)
        try:
            dialect = csv.Sniffer().sniff(sample, delimiters=",;\t")
        except csv.Error:
            dialect = csv.excel
        reader = csv.DictReader(f, dialect=dialect)
        columns = [c for c in (reader.fieldnames or []) if c is not None]
        rows = list(reader)
    if not rows:
        sys.exit("No data rows found in " + args.csv)

    platform = detect_platform(columns)
    text_col = args.text_col or pick(columns, TEXT_HINTS)
    date_col = pick(columns, DATE_HINTS)
    link_col = pick(columns, LINK_HINTS)

    # Numeric columns = columns where at least half the non-empty values parse as numbers.
    numeric_cols = []
    for c in columns:
        vals = [r.get(c) for r in rows if str(r.get(c) or "").strip()]
        if vals and sum(to_number(v) is not None for v in vals) >= 0.5 * len(vals) and c not in (date_col,) and not re.search(r"\b(id|ids)\b", norm(c)):
            numeric_cols.append(c)
    if args.metric:
        metric = next((c for c in columns if norm(c) == norm(args.metric)), None)
        if metric is None or metric not in numeric_cols:
            sys.exit(f"--metric '{args.metric}' is not a numeric column. Numeric columns: {numeric_cols}")
    else:
        metric = pick(numeric_cols, METRIC_PRIORITY) or (numeric_cols[0] if numeric_cols else None)
    if metric is None:
        sys.exit("Could not find a numeric metric column. Pass --metric.")

    # Load into DuckDB with cleaned numeric values.
    con = duckdb.connect()
    extra_cols = [c for c in numeric_cols if c != metric][:8]
    cols_sql = ["row_id INTEGER", "post_text VARCHAR", "post_date VARCHAR", "post_link VARCHAR", "metric DOUBLE"]
    cols_sql += [f"{q('m_' + c)} DOUBLE" for c in extra_cols]
    con.execute("CREATE TABLE posts (" + ", ".join(cols_sql) + ")")
    for i, r in enumerate(rows):
        m = to_number(r.get(metric))
        if m is None:
            continue
        vals = [i + 1, (r.get(text_col) or "").strip() if text_col else f"row {i + 1}",
                (r.get(date_col) or "").strip() if date_col else "",
                (r.get(link_col) or "").strip() if link_col else "", m]
        vals += [to_number(r.get(c)) for c in extra_cols]
        con.execute("INSERT INTO posts VALUES (" + ",".join("?" * len(vals)) + ")", vals)

    n = con.execute("SELECT count(*) FROM posts").fetchone()[0]
    if n < 2:
        sys.exit("Need at least 2 posts with a numeric metric.")
    k = 5 if n >= 10 else max(1, n // 2)

    sel_extra = "".join(f", {q('m_' + c)}" for c in extra_cols)
    top = con.execute(f"SELECT row_id, post_text, post_date, post_link, metric{sel_extra} FROM posts ORDER BY metric DESC, row_id LIMIT {k}").fetchall()
    bottom = con.execute(f"SELECT row_id, post_text, post_date, post_link, metric{sel_extra} FROM posts ORDER BY metric ASC, row_id LIMIT {k}").fetchall()

    def group_stats(ids):
        id_list = ",".join(str(int(i)) for i in ids)
        parts = ["avg(metric)", "median(metric)"] + [f"avg({q('m_' + c)})" for c in extra_cols]
        res = con.execute(f"SELECT {', '.join(parts)} FROM posts WHERE row_id IN ({id_list})").fetchone()
        return {"avg": res[0], "median": res[1], **{c: res[2 + j] for j, c in enumerate(extra_cols)}}

    top_stats = group_stats([r[0] for r in top])
    bot_stats = group_stats([r[0] for r in bottom])
    overall = con.execute("SELECT avg(metric), median(metric), min(metric), max(metric) FROM posts").fetchone()

    def words(texts):
        stop = set("the a an and or to of in on for is it you your i my we our with at by from this that be are was how what why can do does not no if as so but about just get got".split())
        counts = {}
        for t in texts:
            for w in re.findall(r"[a-zA-Z#][a-zA-Z0-9#'-]{2,}", t.lower()):
                if w not in stop:
                    counts[w] = counts.get(w, 0) + 1
        return counts

    top_words, bot_words = words([r[1] for r in top]), words([r[1] for r in bottom])
    top_only = sorted([w for w in top_words if w not in bot_words], key=lambda w: -top_words[w])[:8]
    bot_only = sorted([w for w in bot_words if w not in top_words], key=lambda w: -bot_words[w])[:8]

    def avg_len(group):
        lens = [len(r[1].split()) for r in group if r[1]]
        return sum(lens) / len(lens) if lens else None

    def line(r):
        t = r[1].replace("\n", " ")
        t = t if len(t) <= 90 else t[:87] + "..."
        d = f" ({r[2]})" if r[2] else ""
        return f"  - {fmt(r[4])} {metric}: {t or '(no text)'}{d}"

    out = []
    out.append(f"Work Proxy post analysis: {args.csv}")
    out.append(f"Detected platform: {platform} | Posts analysed: {n} | Ranked by: {metric}")
    out.append(f"Overall {metric}: avg {fmt(overall[0])}, median {fmt(overall[1])}, min {fmt(overall[2])}, max {fmt(overall[3])}")
    out.append("")
    out.append(f"TOP {k}")
    out += [line(r) for r in top]
    out.append("")
    out.append(f"BOTTOM {k}")
    out += [line(r) for r in bottom]
    out.append("")
    out.append("GROUP AVERAGES (top vs bottom)")
    out.append(f"  {metric}: {fmt(top_stats['avg'])} vs {fmt(bot_stats['avg'])}")
    for c in extra_cols:
        out.append(f"  {c}: {fmt(top_stats[c])} vs {fmt(bot_stats[c])}")
    tl, bl = avg_len(top), avg_len(bottom)
    if text_col and tl is not None and bl is not None:
        out.append(f"  caption/text length (words): {tl:.1f} vs {bl:.1f}")
    out.append("")
    out.append("WHAT TO REPEAT (seen in top posts)")
    out.append("  Words/topics only in top posts: " + (", ".join(top_only) if top_only else "none stood out"))
    out.append("WHAT TO AVOID (seen in bottom posts)")
    out.append("  Words/topics only in bottom posts: " + (", ".join(bot_only) if bot_only else "none stood out"))
    out.append("")
    out.append("Note: this compares only the numbers in this file. Small samples can mislead, so treat patterns as ideas to test, not rules.")
    print("\n".join(out))

    if args.json:
        print(json.dumps({
            "platform": platform, "posts": n, "metric": metric, "group_size": k,
            "top": [{"row": r[0], "text": r[1], "date": r[2], "link": r[3], "value": r[4]} for r in top],
            "bottom": [{"row": r[0], "text": r[1], "date": r[2], "link": r[3], "value": r[4]} for r in bottom],
            "top_avg": top_stats, "bottom_avg": bot_stats,
            "top_only_words": top_only, "bottom_only_words": bot_only,
        }, indent=2, default=str))


if __name__ == "__main__":
    main()
