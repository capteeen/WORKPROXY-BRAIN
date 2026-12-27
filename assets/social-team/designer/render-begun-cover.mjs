import fs from "node:fs";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
const W = 1600, H = 640;
const FONT_DIR = "/usr/share/fonts/truetype/liberation";
const fonts = [
  { name: "Liberation Sans", data: fs.readFileSync(FONT_DIR + "/LiberationSans-Bold.ttf"), weight: 700, style: "normal" },
  { name: "Liberation Sans", data: fs.readFileSync(FONT_DIR + "/LiberationSans-Regular.ttf"), weight: 400, style: "normal" },
];
const el = (type, style, children) => ({ type, props: { style, ...(children !== undefined ? { children } : {}) } });
const tree = el("div", { width: W, height: H, display: "flex", flexDirection: "column", justifyContent: "center", position: "relative",
  backgroundImage: "linear-gradient(120deg, #0A1F1C 0%, #06362E 60%, #0B4A3D 100%)", padding: "0 110px", fontFamily: "Liberation Sans" }, [
  el("div", { position: "absolute", left: 0, top: 0, width: 18, height: H, backgroundColor: "#E9DDBF", display: "flex" }),
  el("div", { position: "absolute", right: -140, top: -160, width: 460, height: 460, borderRadius: 230, border: "3px solid rgba(248,246,240,0.12)", display: "flex" }),
  el("div", { position: "absolute", right: -40, top: -60, width: 260, height: 260, borderRadius: 130, border: "3px solid rgba(248,246,240,0.10)", display: "flex" }),
  el("div", { display: "flex", alignSelf: "flex-start", padding: "12px 26px", borderRadius: 999, border: "2px solid #E9DDBF", color: "#E9DDBF", fontSize: 26, fontWeight: 700, letterSpacing: 3, marginBottom: 40 }, "BEGUN + WORK PROXY PLAYBOOK"),
  el("div", { display: "flex", flexDirection: "column", color: "#F8F6F0", fontSize: 92, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }, [
    el("div", { display: "flex" }, "How to Land a $100\u2013$125/hr"),
    el("div", { display: "flex" }, "Role on Begun"),
  ]),
  el("div", { width: 160, height: 8, borderRadius: 4, backgroundColor: "#E9DDBF", display: "flex", marginTop: 40, marginBottom: 30 }),
  el("div", { display: "flex", color: "#D9E6DF", fontSize: 36, fontWeight: 400 }, "CV Maker \u00b7 AI Call \u00b7 Instant Role Match \u00b7 Up to $10k/Month"),
]);
const svg = await satori(tree, { width: W, height: H, fonts });
fs.writeFileSync("/workspace/x-article-begun/begun-article-cover.png", new Resvg(svg, { fitTo: { mode: "width", value: W } }).render().asPng());
console.log("ok");
