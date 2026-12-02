// Screenshots für die Durchsicht. Nutzt das installierte Edge, lädt keinen
// Browser herunter.
//   node scripts/shot.mjs <url> <datei.png> [breite] [höhe] [--full]
import { chromium } from "playwright-core";

const [url, out, w = "1440", h = "900", ...rest] = process.argv.slice(2);
if (!url || !out) {
  console.error("node scripts/shot.mjs <url> <datei.png> [breite] [höhe] [--full]");
  process.exit(1);
}
const browser = await chromium.launch({
  executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
});
const page = await browser.newPage({ viewport: { width: Number(w), height: Number(h) }, deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(900);
await page.screenshot({ path: out, fullPage: rest.includes("--full") });
await browser.close();
if (errors.length) console.log("Fehler im Browser:\n" + errors.filter((e) => !e.includes("zaehler")).join("\n"));
console.log("ok", out);
