import fs from "node:fs";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
const FONT_DIR = "/usr/share/fonts/truetype/liberation";
const fonts = [
  { name: "Liberation Sans", data: fs.readFileSync(FONT_DIR + "/LiberationSans-Bold.ttf"), weight: 700, style: "normal" },
  { name: "Liberation Sans", data: fs.readFileSync(FONT_DIR + "/LiberationSans-Regular.ttf"), weight: 400, style: "normal" },
];
const el = (type, style, children) => ({ type, props: { style, ...(children !== undefined ? { children } : {}) } });
const OUT = "/workspace/x-article-dispatch/";
async function render(tree, W, H, file) {
  const svg = await satori(tree, { width: W, height: H, fonts });
  fs.writeFileSync(OUT + file, new Resvg(svg, { fitTo: { mode: "width", value: W } }).render().asPng());
}
// COVER
{
const W = 1600, H = 640;
const tree = el("div", { width: W, height: H, display: "flex", flexDirection: "column", justifyContent: "center", position: "relative",
  backgroundImage: "linear-gradient(120deg, #0B1628 0%, #12263F 55%, #1B3A52 100%)", padding: "0 110px", fontFamily: "Liberation Sans" }, [
  el("div", { position: "absolute", left: 0, top: 0, width: 18, height: H, backgroundColor: "#E8A33D", display: "flex" }),
  el("div", { position: "absolute", right: -150, top: -170, width: 480, height: 480, borderRadius: 240, border: "3px solid rgba(247,243,233,0.10)", display: "flex" }),
  el("div", { position: "absolute", right: -40, top: -60, width: 270, height: 270, borderRadius: 135, border: "3px solid rgba(232,163,61,0.25)", display: "flex" }),
  el("div", { display: "flex", alignSelf: "flex-start", padding: "12px 26px", borderRadius: 999, border: "2px solid #E8A33D", color: "#E8A33D", fontSize: 26, fontWeight: 700, letterSpacing: 3, marginBottom: 38 }, "REMOTE CAREER PLAYBOOK"),
  el("div", { display: "flex", flexDirection: "column", color: "#F7F3E9", fontSize: 82, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2 }, [
    el("div", { display: "flex" }, "US Freight Dispatching:"),
    el("div", { display: "flex" }, "The Remote Side Hustle"),
    el("div", { display: "flex" }, "Nobody Talks About"),
  ]),
  el("div", { width: 160, height: 8, borderRadius: 4, backgroundColor: "#E8A33D", display: "flex", marginTop: 36, marginBottom: 26 }),
  el("div", { display: "flex", color: "#DCE3EA", fontSize: 34, fontWeight: 400 }, "Real Interview Invites  \u00b7  Monthly Earnings Math  \u00b7  Why Freight Never Stops"),
]);
await render(tree, W, H, "dispatch-article-cover.png");
}
// EARNINGS
{
const W = 1600, H = 900;
const card = (title, sub, rows, accent) => el("div", { display: "flex", flexDirection: "column", flex: 1, minWidth: 0, backgroundColor: "#FFFFFF", borderRadius: 24, border: "2px solid #E3DCCB", padding: "34px 36px", boxShadow: "0 10px 30px rgba(20,30,50,0.08)" }, [
  el("div", { display: "flex", width: 70, height: 8, borderRadius: 4, backgroundColor: accent, marginBottom: 20 }),
  el("div", { display: "flex", fontSize: 36, fontWeight: 700, color: "#0F1E32", lineHeight: 1.2 }, title),
  el("div", { display: "flex", fontSize: 24, color: "#5A6473", marginTop: 10, marginBottom: 22, lineHeight: 1.3 }, sub),
  ...rows.map(([l, v]) => el("div", { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderTop: "2px solid #EFEAE0" }, [
    el("div", { display: "flex", fontSize: 28, color: "#2B3646" }, l),
    el("div", { display: "flex", fontSize: 29, fontWeight: 700, color: "#0F1E32", whiteSpace: "nowrap", marginLeft: 16 }, v),
  ])),
]);
const tree = el("div", { width: W, height: H, display: "flex", flexDirection: "column", backgroundColor: "#F7F3E9", padding: "56px 70px", fontFamily: "Liberation Sans", position: "relative" }, [
  el("div", { position: "absolute", left: 0, top: 0, width: W, height: 14, backgroundColor: "#E8A33D", display: "flex" }),
  el("div", { display: "flex", fontSize: 52, fontWeight: 700, color: "#0F1E32", letterSpacing: -1 }, "Example Earnings Math (US Freight Dispatching)"),
  el("div", { display: "flex", fontSize: 27, color: "#5A6473", marginTop: 12, marginBottom: 36 }, "Illustrative ranges, not guarantees. Actual pay depends on the company, lane rates, and hours worked."),
  el("div", { display: "flex", gap: 36, flex: 1 }, [
    card("Path A: Remote Dispatcher or Brokerage Coordinator", "Salaried or contract role with a US fleet or freight brokerage", [
      ["Base pay + load bonus", "$800 to $2,500+"],
      ["Typical period", "Per month"],
      ["Income type", "Steady monthly pay"],
    ], "#1B3A52"),
    card("Path B: Independent Truck Dispatcher", "8% to 10% commission on about $5,000 weekly gross per truck", [
      ["1 truck", "~$1,600 to $2,000"],
      ["2 trucks", "~$3,200 to $4,000"],
      ["3 trucks", "~$4,800 to $6,000"],
    ], "#E8A33D"),
  ]),
  el("div", { display: "flex", justifyContent: "space-between", marginTop: 26, fontSize: 22, color: "#7A8290" }, [
    el("div", { display: "flex" }, "Path B figures are monthly estimates."),
    el("div", { display: "flex", fontWeight: 700, color: "#1B3A52" }, "workproxy.fun/academy/dispatch"),
  ]),
]);
await render(tree, W, H, "dispatch-earnings-math.png");
}
console.log("ok");
