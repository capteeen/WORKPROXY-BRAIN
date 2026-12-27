#!/usr/bin/env node
// Work Proxy cover renderer (satori + resvg). Offline: uses local Liberation fonts.
// Usage: node render-cover.mjs --title "Title up to 7 words" [--subtitle "..."] [--tag "..."] --out cover.png [--theme dark|cream]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const W = 1080, H = 1350;

const THEMES = {
  cream: { bg: "#FAF8F5", ink: "#111827", muted: "#4B5563", accent: "#2563EB", card: "#FFFFFF", cardBorder: "#E5E7EB", tagBg: "#2563EB", tagInk: "#FFFFFF", footer: "#111827" },
  dark:  { bg: "#111827", ink: "#FFFFFF", muted: "#D1D5DB", accent: "#2563EB", card: "#1F2937", cardBorder: "#374151", tagBg: "#2563EB", tagInk: "#FFFFFF", footer: "#FAF8F5" },
};

function parseArgs(argv) {
  const out = { theme: "cream" };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) continue;
    const key = a.slice(2);
    const eq = key.indexOf("=");
    if (eq !== -1) { out[key.slice(0, eq)] = key.slice(eq + 1); continue; }
    const next = argv[i + 1];
    if (next === undefined || next.startsWith("--")) { out[key] = true; continue; }
    out[key] = next; i++;
  }
  return out;
}

function die(msg) { console.error("render-cover: " + msg); process.exit(1); }

const args = parseArgs(process.argv.slice(2));
if (args.help) {
  console.log("Usage: node render-cover.mjs --title \"Max seven words\" [--subtitle \"...\"] [--tag \"...\"] --out file.png [--theme cream|dark]");
  process.exit(0);
}
const title = typeof args.title === "string" ? args.title.trim() : "";
if (!title) die("--title is required");
const words = title.split(/\s+/).length;
if (words > 7) die(`--title has ${words} words; covers allow a maximum of 7`);
const subtitle = typeof args.subtitle === "string" ? args.subtitle.trim() : "";
const tag = typeof args.tag === "string" ? args.tag.trim() : "";
if (!args.out || typeof args.out !== "string") die("--out is required");
const themeName = String(args.theme || "cream").toLowerCase();
const t = THEMES[themeName];
if (!t) die(`--theme must be cream or dark (got "${themeName}")`);

const FONT_DIR = "/usr/share/fonts/truetype/liberation";
const fonts = [
  { name: "Liberation Sans", data: fs.readFileSync(path.join(FONT_DIR, "LiberationSans-Bold.ttf")), weight: 700, style: "normal" },
  { name: "Liberation Sans", data: fs.readFileSync(path.join(FONT_DIR, "LiberationSans-Regular.ttf")), weight: 400, style: "normal" },
];

// Scale title size to length so short titles look big and long ones still fit.
const titleSize = title.length <= 18 ? 128 : title.length <= 32 ? 112 : title.length <= 48 ? 96 : 84;

const el = (type, style, children) => ({ type, props: { style, ...(children !== undefined ? { children } : {}) } });

const tree = el("div", {
  width: W, height: H, boxSizing: "border-box", display: "flex", flexDirection: "column", backgroundColor: t.bg,
  padding: "72px 72px 64px", fontFamily: "Liberation Sans", position: "relative",
}, [
  // top bar
  el("div", { display: "flex", justifyContent: "space-between", alignItems: "center" }, [
    el("div", { display: "flex", alignItems: "center" }, [
      el("div", { width: 44, height: 44, borderRadius: 12, backgroundColor: t.accent, display: "flex" }),
      el("div", { marginLeft: 18, fontSize: 40, fontWeight: 700, color: t.ink, display: "flex" }, "Work Proxy"),
    ]),
    tag ? el("div", { display: "flex", padding: "12px 26px", borderRadius: 999, backgroundColor: t.tagBg, color: t.tagInk, fontSize: 32, fontWeight: 700 }, tag) : el("div", { display: "flex" }),
  ]),
  // main card
  el("div", {
    display: "flex", flexDirection: "column", justifyContent: "center", flexGrow: 1,
    marginTop: 64, marginBottom: 56, padding: "72px 64px", borderRadius: 40,
    backgroundColor: t.card, border: `3px solid ${t.cardBorder}`,
  }, [
    el("div", { width: 140, height: 14, borderRadius: 7, backgroundColor: t.accent, display: "flex", marginBottom: 48 }),
    el("div", { display: "flex", fontSize: titleSize, fontWeight: 700, color: themeName === "dark" ? "#FFFFFF" : "#111827", lineHeight: 1.08, letterSpacing: -2 }, title),
    subtitle ? el("div", { display: "flex", marginTop: 40, fontSize: 48, fontWeight: 400, color: themeName === "dark" ? "#D1D5DB" : "#4B5563", lineHeight: 1.3 }, subtitle) : el("div", { display: "flex" }),
  ]),
  // footer
  el("div", { display: "flex", justifyContent: "space-between", alignItems: "center" }, [
    el("div", { display: "flex", fontSize: 38, fontWeight: 700, color: t.footer }, "workproxy.fun"),
    el("div", { display: "flex", width: 120, height: 14, borderRadius: 7, backgroundColor: t.accent }),
  ]),
]);

const svg = await satori(tree, { width: W, height: H, fonts });
const png = new Resvg(svg, { fitTo: { mode: "width", value: W } }).render().asPng();
const outPath = path.resolve(String(args.out));
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, png);
console.log(`wrote ${outPath} (${W}x${H}, theme=${themeName}, ${png.length} bytes)`);
