// Functional smoke test of every interactive feature. node scripts/interact.mjs
import { chromium } from "playwright";
const URL = "http://localhost:3000/";
const results = [];
const ok = (name, pass, info = "") => { results.push({ name, pass, info }); };
const browser = await chromium.launch({ args: ["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"] });

async function newPage(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, permissions: ["clipboard-read", "clipboard-write"], ...opts });
  const page = await ctx.newPage();
  page.errors = [];
  page.on("console", (m) => m.type() === "error" && page.errors.push(m.text()));
  page.on("pageerror", (e) => page.errors.push("PAGEERROR " + e.message));
  return page;
}

// --- Intro shows once, then skipped in-session
{
  const p = await newPage();
  await p.goto(URL, { waitUntil: "domcontentloaded" });
  ok("intro visible on first visit", await p.evaluate(() => document.documentElement.classList.contains("intro")));
  await p.waitForTimeout(2300);
  ok("intro removed after ~1.5s", !(await p.evaluate(() => document.documentElement.classList.contains("intro"))));
  await p.reload();
  ok("intro skipped on reload in same session", !(await p.evaluate(() => document.documentElement.classList.contains("intro"))));

  // --- Hero charm
  await p.waitForTimeout(1800);
  const hit = p.locator(".hc-charm-hit");
  await hit.click({ force: true });
  await p.waitForTimeout(500);
  const hq1 = await p.locator(".hero-q-text").innerText().catch(() => "");
  ok("hero charm shows a question", hq1.length > 5, hq1);
  await p.screenshot({ path: "docs/screenshots/test-hero-charm.png" });
  await p.getByRole("button", { name: "Ask another" }).click();
  await p.waitForTimeout(300);
  ok("hero charm: ask another changes question", (await p.locator(".hero-q-text").innerText()) !== hq1);
  await p.keyboard.press("Escape");
  await p.waitForTimeout(200);
  ok("hero charm: Escape closes + focus returns", (await p.locator(".hero-q-text").count()) === 0 && (await p.evaluate(() => document.activeElement?.classList.contains("hc-charm-hit"))));

  // --- Menu overlay from hero
  await p.getByRole("button", { name: "Explore the menu" }).click();
  await p.waitForTimeout(400);
  const dlg = p.getByRole("dialog", { name: "Menu highlights" });
  ok("menu opens from hero", await dlg.isVisible());
  ok("menu lists 3 verified items", (await p.locator(".menu-item").count()) === 3);
  ok("concept placeholder excluded", (await p.locator(".menu-item", { hasText: "Concept" }).count()) === 0);
  await p.getByRole("tab", { name: "Matcha", exact: true }).click();
  ok("menu category filter", (await p.locator(".menu-item").count()) === 1 && (await p.locator(".menu-item h3").innerText()) === "Strawberry Matcha");
  await p.keyboard.press("Escape");
  await p.waitForTimeout(200);
  ok("menu closes with Escape", !(await dlg.isVisible()));
  ok("focus restored to opener", await p.evaluate(() => document.activeElement?.textContent?.includes("Explore the menu")));

  // --- Mood showcase switching
  await p.locator("#menu .m2-stage").scrollIntoViewIfNeeded();
  await p.getByRole("button", { name: "Next mood" }).click();
  await p.waitForTimeout(1000);
  ok("mood next -> sweet", (await p.locator(".m2-headline").innerText()).includes("Dessert"));
  await p.getByRole("tab", { name: "Something unexpected?" }).click();
  await p.waitForTimeout(1000);
  ok("mood tab -> unexpected", (await p.locator(".m2-headline").innerText()).includes("never had"));
  await p.locator(".m2-stage .round-btn").first().focus();
  await p.keyboard.press("ArrowRight");
  await p.waitForTimeout(1000);
  ok("mood arrow key wraps -> bold", (await p.locator(".m2-headline").innerText()).includes("coffee"));
  const vis = await p.evaluate(() => [...document.querySelectorAll(".m2-hero")].filter((e) => getComputedStyle(e).visibility !== "hidden" && +getComputedStyle(e).opacity > 0.5).length);
  ok("exactly one mood photo visible", vis === 1, String(vis));
  await p.locator(".m2-stage").screenshot({ path: "docs/screenshots/test-mood-bold.png" });
  await p.getByRole("tab", { name: "Something sweet?" }).click();
  await p.waitForTimeout(1400);
  await p.locator(".m2-stage").screenshot({ path: "docs/screenshots/test-mood-sweet.png" });
  await p.getByRole("tab", { name: "Something bold?" }).click();
  await p.waitForTimeout(1000);
  await p.locator(".m2-stage").getByRole("button", { name: "See menu highlights" }).click();
  await p.waitForTimeout(300);
  ok("mood CTA opens menu filtered to coffee", (await p.locator(".menu-item").count()) === 1);
  await p.getByRole("button", { name: "Close menu" }).click();

  // --- Real media present and loading
  const vids = await p.evaluate(() => [...document.querySelectorAll("video")].map((v) => [...v.querySelectorAll("source")].map((x) => x.getAttribute("src")).join("+")));
  ok("4 brand videos on page", vids.length === 4, vids.join(","));
  const okMedia = await p.evaluate(async () => {
    const urls = [...new Set([...document.querySelectorAll("img[src^='/media'], video source[src^='/media'], video[poster]")].flatMap((e) => [e.getAttribute("src"), e.getAttribute("poster")]).filter(Boolean))];
    const res = await Promise.all(urls.map((u) => fetch(u, { method: "HEAD" }).then((r) => r.ok)));
    return { n: urls.length, bad: urls.filter((_, i) => !res[i]) };
  });
  ok("all media URLs resolve", okMedia.bad.length === 0, `${okMedia.n} urls, bad: ${okMedia.bad}`);

  // --- Cups
  await p.locator("#cups").scrollIntoViewIfNeeded();
  await p.waitForTimeout(1500);
  const n1 = await p.locator(".cups-name").innerText();
  await p.getByRole("button", { name: "Next cup" }).click();
  await p.waitForTimeout(1200);
  const n2 = await p.locator(".cups-name").innerText();
  ok("cup next changes design", n1 !== n2, `${n1} -> ${n2}`);
  ok("3D canvas present on desktop", (await p.locator(".cups-canvas canvas").count()) === 1);
  await p.locator(".cups-stage").screenshot({ path: "docs/screenshots/test-cups-3d.png" });
  // drag
  const box = await p.locator(".cups-canvas").boundingBox();
  await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await p.mouse.down();
  await p.mouse.move(box.x + box.width / 2 - 350, box.y + box.height / 2, { steps: 10 });
  await p.mouse.up();
  await p.waitForTimeout(900);
  const n3 = await p.locator(".cups-name").innerText();
  ok("drag rotates collection", n3 !== n2, `${n2} -> ${n3}`);

  // --- Charm
  const charm = p.locator(".charm-ui").getByRole("button", { name: /Tap the charm/ });
  await p.evaluate(() => document.querySelector(".charm-ui").scrollIntoView({ block: "center" }));
  await p.waitForTimeout(600);
  await charm.click({ force: true });
  await p.waitForTimeout(1400);
  const q1 = await p.locator(".charm-q").innerText();
  ok("charm flips to question", (await p.locator(".charm-actions").count()) === 1, q1);
  await p.locator(".cups-charm-block").screenshot({ path: "docs/screenshots/test-charm.png" });
  await p.getByRole("button", { name: "Another question" }).click();
  await p.waitForTimeout(900);
  ok("another question differs", (await p.locator(".charm-q").innerText()) !== q1);
  await p.getByRole("button", { name: "Copy question" }).click();
  await p.waitForTimeout(300);
  const clip = await p.evaluate(() => navigator.clipboard.readText().catch(() => ""));
  ok("copy question -> clipboard + status", clip === (await p.locator(".charm-q").innerText()) && (await p.locator(".charm-status").innerText()) === "Question copied.");
  await p.getByRole("button", { name: /Copy to share|Share with a friend/ }).click();
  await p.waitForTimeout(300);
  ok("share fallback status", /Copied|Shared/.test(await p.locator(".charm-status").innerText()), await p.locator(".charm-status").innerText());

  // Randomness: on a fresh visit, the first question plus 12 more draws covers all 13 with no repeats.
  {
    const pp = await newPage({ reducedMotion: "reduce" });
    await pp.goto(URL);
    await pp.evaluate(() => document.querySelector(".charm-ui").scrollIntoView({ block: "center" }));
    await pp.locator(".charm-ui").getByRole("button", { name: /Tap the charm/ }).click({ force: true });
    const seen = new Set([await pp.locator(".charm-q").textContent()]);
    for (let i = 0; i < 12; i++) {
      await pp.getByRole("button", { name: "Another question" }).click();
      seen.add(await pp.locator(".charm-q").textContent());
    }
    ok("charm deals all 13 questions without repeats", seen.size === 13, `${seen.size} distinct`);
    await pp.close();
  }
  // First question varies between visits (reduced motion so it is readable straight away).
  const firsts = new Set();
  for (let i = 0; i < 5; i++) {
    const pp = await newPage({ reducedMotion: "reduce" });
    await pp.goto(URL);
    await pp.waitForTimeout(500);
    firsts.add(await pp.locator(".charm-q").textContent());
    await pp.close();
  }
  ok("first charm question is random per visit", firsts.size > 1, `${firsts.size} different over 5 loads`);

  // --- Inquiry
  await p.getByRole("button", { name: "Plan your event" }).click();
  await p.waitForTimeout(500);
  ok("inquiry drawer opens", await p.getByRole("dialog", { name: "Plan your event" }).isVisible());
  await p.getByRole("button", { name: "Preview inquiry" }).click();
  ok("validation blocks empty submit", (await p.locator(".field-err").count()) >= 5, `${await p.locator(".field-err").count()} errors`);
  ok("focus moved to first invalid", await p.evaluate(() => document.activeElement?.id === "inq-name"));
  await p.screenshot({ path: "docs/screenshots/test-inquiry-errors.png" });
  await p.fill("#inq-name", "Sara");
  await p.fill("#inq-phone", "123");
  await p.locator("#inq-phone").blur();
  ok("phone validation message", (await p.locator("#err-phone").innerText()).includes("10 to 15"));
  await p.fill("#inq-phone", "0300 1234567");
  await p.locator(".chip", { hasText: "Mehendi" }).click();
  await p.fill("#inq-date", "2027-03-14");
  await p.selectOption("#inq-guests", "150–300");
  await p.locator(".chip", { hasText: "Strawberry matcha" }).click();
  await p.getByRole("button", { name: "Preview inquiry" }).click();
  await p.waitForTimeout(300);
  const msg = await p.locator(".inq-message").innerText().catch(() => "");
  ok("preview shows inquiry", msg.includes("Mehendi") && msg.includes("Sara") && msg.includes("Strawberry matcha"));
  ok("preview is honest (nothing sent)", (await p.locator(".inq-honest").innerText()).startsWith("Nothing has been sent"));
  await p.screenshot({ path: "docs/screenshots/test-inquiry-preview.png" });
  await p.getByRole("button", { name: "Copy inquiry" }).click();
  await p.waitForTimeout(200);
  ok("copy inquiry", (await p.evaluate(() => navigator.clipboard.readText())).includes("Mehendi"));
  await p.keyboard.press("Escape");
  await p.waitForTimeout(200);
  ok("drawer closes with Escape", (await p.locator(".drawer-wrap").isHidden()));

  // --- Gallery
  await p.evaluate(() => window.scrollTo(0, document.getElementById("gallery").getBoundingClientRect().top + window.scrollY + 5));
  await p.waitForTimeout(900);
  await p.locator(".life2-btn").first().click();
  await p.waitForTimeout(400);
  ok("lightbox opens", await p.locator(".lightbox").isVisible());
  await p.keyboard.press("ArrowRight");
  ok("lightbox arrow key", (await p.locator(".lightbox-count").innerText()).startsWith("2"));
  await p.screenshot({ path: "docs/screenshots/test-lightbox.png" });
  await p.keyboard.press("Escape");
  ok("lightbox closes", await p.locator(".lightbox").isHidden());

  // --- Links
  const maps = await p.getByRole("link", { name: /Get directions/ }).getAttribute("href");
  ok("directions link is Google Maps search", maps.startsWith("https://www.google.com/maps/search/"));
  const igs = await p.locator('a[href="https://www.instagram.com/yxguiltfree/"]').count();
  ok("instagram links present", igs >= 3, `${igs}`);
  const deadLinks = await p.evaluate(() => [...document.querySelectorAll("a")].filter((a) => !a.getAttribute("href") || a.getAttribute("href") === "#").length);
  ok("no dummy links", deadLinks === 0);
  const anchors = await p.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href")).filter((h) => !document.querySelector(h)));
  ok("all anchors resolve", anchors.length === 0, anchors.join(","));

  // --- Back to top
  await p.getByRole("button", { name: "Back to top" }).click();
  await p.waitForTimeout(2500);
  ok("back to top", (await p.evaluate(() => window.scrollY)) < 50);

  // --- Refresh halfway
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.45));
  await p.reload();
  await p.waitForTimeout(1500);
  ok("refresh mid-page no errors", p.errors.length === 0, p.errors.join(" | "));
  ok("no horizontal overflow (desktop)", (await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)) <= 0);
  const meta = await p.evaluate(() => document.querySelector('meta[name="robots"]')?.getAttribute("content"));
  ok("noindex meta", /noindex/.test(meta || ""), meta);
  ok("desktop console clean", p.errors.length === 0, p.errors.join(" | "));
}

// --- Mobile
{
  const p = await newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await p.addInitScript(() => sessionStorage.setItem("y-intro", "1"));
  await p.goto(URL);
  await p.waitForTimeout(1500);
  await p.evaluate(() => window.scrollTo({ top: 1200, behavior: "instant" }));
  await p.waitForTimeout(300);
  const before = await p.evaluate(() => window.scrollY);
  await p.getByRole("button", { name: "Open navigation" }).click();
  await p.waitForTimeout(600);
  ok("mobile nav opens", await p.getByRole("dialog", { name: "Navigation" }).isVisible());
  await p.screenshot({ path: "docs/screenshots/test-mobile-nav.png" });
  await p.keyboard.press("Escape");
  await p.waitForTimeout(300);
  ok("mobile nav Escape + scroll restored", Math.abs((await p.evaluate(() => window.scrollY)) - before) < 5);
  await p.getByRole("button", { name: "Open navigation" }).click();
  await p.waitForTimeout(500);
  await p.getByRole("dialog", { name: "Navigation" }).getByRole("link", { name: "Catering" }).click();
  await p.waitForTimeout(1500);
  const top = await p.evaluate(() => document.getElementById("catering").getBoundingClientRect().top);
  ok("mobile nav link scrolls to section", Math.abs(top) < 120, `${top}`);
  ok("quick menu button on mobile", await p.locator(".header-quickmenu").isVisible());
  ok("CSS carousel on mobile (no 3D)", (await p.locator(".cups-css").count()) === 1 && (await p.locator(".cups-canvas").count()) === 0);
  ok("no horizontal overflow (mobile)", (await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)) <= 0);
  ok("mobile console clean", p.errors.length === 0, p.errors.join(" | "));
}

// --- Reduced motion + lite
{
  const p = await newPage({ reducedMotion: "reduce" });
  await p.goto(URL);
  ok("reduced motion: no intro", !(await p.evaluate(() => document.documentElement.classList.contains("intro"))));
  await p.waitForTimeout(500);
  const op = await p.evaluate(() => getComputedStyle(document.querySelector(".hc-arch")).opacity);
  ok("reduced motion: hero visible immediately", op === "1");
  ok("reduced motion: no pin spacers", (await p.locator(".pin-spacer").count()) === 0);
  ok("reduced motion: CSS carousel", (await p.locator(".cups-css").count()) === 1);
  ok("reduced motion console clean", p.errors.length === 0, p.errors.join(" | "));
  const q = await newPage();
  await q.goto(URL + "?lite");
  await q.waitForTimeout(800);
  ok("?lite forces WebGL fallback", (await q.locator(".cups-css").count()) === 1);
}

await browser.close();
const failed = results.filter((r) => !r.pass);
for (const r of results) console.log(`${r.pass ? "PASS" : "FAIL"}  ${r.name}${r.info ? "  — " + r.info : ""}`);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
