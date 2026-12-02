// Mehrere Screens in einem Lauf, im Handyformat (430×932, ohne Rahmen; BW/BH ändern das).
//   node scripts/shots.mjs <basis-url> <ordner> "route|name[|scrollY]" …
import { chromium } from "playwright-core";
const [base, outdir, ...routes] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" });
const page = await browser.newPage({ viewport: { width: Number(process.env.BW ?? 430), height: Number(process.env.BH ?? 932) }, deviceScaleFactor: 1 });
const errs = [];
page.on("pageerror", (e) => errs.push(e.message));
for (const r of routes) {
  const [route, name, scroll] = r.split("|");
  await page.goto(`${base}#/${route}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  if (scroll)
    await page.evaluate((y) => {
      const m = document.querySelector("main");
      if (m && m.scrollHeight > m.clientHeight && !document.querySelector("[data-board]")) m.scrollTop = Number(y);
      else window.scrollTo(0, Number(y));
    }, scroll);
  await page.waitForTimeout(200);
  await page.screenshot({ path: `${outdir}/${name}.png` });
}
await browser.close();
console.log(errs.length ? "ERR " + errs.join("\n") : "ok");
