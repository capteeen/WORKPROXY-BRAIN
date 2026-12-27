import fs from "node:fs";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
const FONT_DIR = "/usr/share/fonts/truetype/liberation";
const fonts = [
  { name: "Liberation Sans", data: fs.readFileSync(FONT_DIR + "/LiberationSans-Bold.ttf"), weight: 700, style: "normal" },
  { name: "Liberation Sans", data: fs.readFileSync(FONT_DIR + "/LiberationSans-Regular.ttf"), weight: 400, style: "normal" },
];
const el = (type, style, children) => ({ type, props: { style, ...(children !== undefined ? { children } : {}) } });
const W = 1600, H = 900;
const row = (l, v) => el("div", { display: "flex", width: "100%", justifyContent: "space-between", alignItems: "center", padding: "18px 0", borderTop: "2px solid #EFEAE0" }, [
  el("div", { display: "flex", fontSize: 28, color: "#2B3646" }, l),
  el("div", { display: "flex", fontSize: 30, fontWeight: 700, color: "#0F1E32" }, v),
]);
const card = (title, sub, rows, accent) => el("div", { display: "flex", flexDirection: "column", width: 712, backgroundColor: "#FFFFFF", borderRadius: 24, border: "2px solid #E3DCCB", padding: "34px 38px" }, [
  el("div", { display: "flex", width: 70, height: 8, borderRadius: 4, backgroundColor: accent, marginBottom: 20 }),
  el("div", { display: "flex", fontSize: 35, fontWeight: 700, color: "#0F1E32", lineHeight: 1.2 }, title),
  el("div", { display: "flex", fontSize: 24, color: "#5A6473", marginTop: 10, marginBottom: 22, lineHeight: 1.3 }, sub),
  ...rows.map(([l, v]) => row(l, v)),
]);
const tree = el("div", { width: W, height: H, display: "flex", flexDirection: "column", backgroundColor: "#F7F3E9", padding: "56px 70px", fontFamily: "Liberation Sans", position: "relative" }, [
  el("div", { position: "absolute", left: 0, top: 0, width: W, height: 14, backgroundColor: "#E8A33D", display: "flex" }),
  el("div", { display: "flex", fontSize: 52, fontWeight: 700, color: "#0F1E32", letterSpacing: -1 }, "Example Earnings Math (US Freight Dispatching)"),
  el("div", { display: "flex", fontSize: 27, color: "#5A6473", marginTop: 12, marginBottom: 36 }, "Illustrative ranges, not guarantees. Actual pay depends on the company, lane rates, and hours worked."),
  el("div", { display: "flex", width: 1460, justifyContent: "space-between" }, [
    card("Path A: Remote Dispatcher or Brokerage Coordinator", "Salaried or contract role with a US fleet or freight brokerage", [
      ["Base pay + load bonus", "$800 to $2,500+"],
      ["Typical period", "Per month"],
      ["Income type", "Steady monthly pay"],
    ], "#1B3A52"),
    card("Path B: Independent Truck Dispatcher", "8% to 10% commission on about $5,000 weekly gross per truck", [
      ["1 truck", "~$1,600 to $2,000 / month"],
      ["2 trucks", "~$3,200 to $4,000 / month"],
      ["3 trucks", "~$4,800 to $6,000 / month"],
    ], "#E8A33D"),
  ]),
  el("div", { display: "flex", width: 1460, justifyContent: "space-between", marginTop: 28, fontSize: 22, color: "#7A8290" }, [
    el("div", { display: "flex" }, "Estimates only. Commission income depends on loads booked and weekly gross."),
    el("div", { display: "flex", fontWeight: 700, color: "#1B3A52" }, "workproxy.fun/academy/dispatch"),
  ]),
]);
const svg = await satori(tree, { width: W, height: H, fonts });
fs.writeFileSync("/workspace/x-article-dispatch/dispatch-earnings-math.png", new Resvg(svg, { fitTo: { mode: "width", value: W } }).render().asPng());
console.log("ok");
