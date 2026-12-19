// Usage: node scripts/shots.mjs [label] [width] [height] [sections...]
import { chromium } from "playwright";
const [, , label = "desk", w = "1440", h = "900", ...only] = process.argv;
const out = "docs/screenshots";
const sections = only.length ? only : ["top", "menu", "bites", "cups", "experience", "catering", "story", "gallery", "visit", "footer"];
const browser = await chromium.launch({ args: ["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"] });
const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, hasTouch: +w < 800, isMobile: +w < 800 });
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));
await page.addInitScript(() => sessionStorage.setItem("y-intro", "1"));
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(2200);
for (const s of sections) {
  const y = await page.evaluate((id) => {
    const el = id === "footer" ? document.querySelector("footer") : document.getElementById(id);
    if (!el) return null;
    return el.getBoundingClientRect().top + window.scrollY;
  }, s);
  if (y == null) { console.log("missing", s); continue; }
  // step-scroll so ScrollTriggers fire in order
  const cur = await page.evaluate(() => window.scrollY);
  const steps = 8;
  for (let i = 1; i <= steps; i++) {
    await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), cur + ((y - cur) * i) / steps);
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `${out}/${label}-${s}.png` });
  if (s === "menu") {
    const st = await page.evaluate(() => { const el = document.querySelector(".m2-stage"); return el.getBoundingClientRect().top + window.scrollY; });
    await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), st);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${out}/${label}-menu-stage.png` });
  }
}
console.log("errors:", JSON.stringify(errors, null, 1));
console.log("overflowX:", await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth));
await browser.close();
