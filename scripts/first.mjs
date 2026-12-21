// node first.mjs <address> <folder> [another address …]
// For pages that have to be remembered (references/memorable.md): the first screen at 1440 and 390, with motion and without, without script,
// the page cut in nine, and what can be counted. Put data-thing on the thing that carries the page and its size is measured too.
// The numbers don't say that a page is good. Open first.png and answer the questions at the end.
// Playwright is taken from the folder you run this in, or from PLAYWRIGHT_FROM=<a project that has it>.
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [first, out, ...more] = process.argv.slice(2);
if (!first || !out) { console.error("usage: node first.mjs <address or .html file> <folder> [more addresses]"); process.exit(2); }
const { chromium } = createRequire(join(resolve(process.env.PLAYWRIGHT_FROM ?? "."), "package.json"))("playwright");
const cached = () => {
  const root = join(homedir(), ".cache/ms-playwright");
  const dirs = existsSync(root) ? readdirSync(root).filter((d) => d.startsWith("chromium_headless_shell")).sort().reverse() : [];
  return dirs.map((d) => join(root, d, "chrome-headless-shell-linux64/chrome-headless-shell")).find(existsSync);
};
const browser = await chromium.launch().catch(() => chromium.launch({ executablePath: process.env.CHROMIUM ?? cached() }));
const BIG = { width: 1440, height: 860 }, PHONE = { width: 390, height: 800 };

/** In the page: words you can see on this screen, and the box of the thing. Words inside a picture of the product don't count. */
const see = () => {
  const w = innerWidth, h = innerHeight, range = document.createRange(), walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let words = 0;
  while (walk.nextNode()) {
    const el = walk.currentNode.parentElement;
    if (!walk.currentNode.data.trim() || el.closest("script,style,noscript,svg,[data-thing],[data-product],[aria-hidden=true]")) continue;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    for (const m of walk.currentNode.data.matchAll(/[\p{L}\p{N}][^\s]*/gu)) {
      range.setStart(walk.currentNode, m.index); range.setEnd(walk.currentNode, m.index + m[0].length);
      const r = range.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
      if (r.width > 1 && x > 0 && x < w && y > 0 && y < h) words++;
    }
  }
  const boxes = [...document.querySelectorAll("[data-thing]")].map((el) => {
    const r = el.getBoundingClientRect(), W = Math.min(r.right, w) - Math.max(r.left, 0), H = Math.min(r.bottom, h) - Math.max(r.top, 0);
    return W > 0 && H > 0 && el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) ? { w: W / w, h: H / h } : null;
  }).filter(Boolean).sort((a, b) => b.w * b.h - a.w * a.h);
  return { words, thing: boxes[0] ?? null, marked: document.querySelectorAll("[data-thing]").length };
};
/** How much of a picture has something in it: the share of 16 px squares with detail, the picture 640 wide. */
const full = (page, png) => page.evaluate(async (src) => {
  const img = new Image(); img.src = src; await img.decode();
  const c = document.createElement("canvas"); c.width = 640; c.height = Math.round((640 * img.height) / img.width);
  const g = c.getContext("2d"); g.drawImage(img, 0, 0, c.width, c.height);
  let all = 0, busy = 0;
  for (let y = 0; y + 16 <= c.height; y += 16) for (let x = 0; x + 16 <= c.width; x += 16) {
    const d = g.getImageData(x, y, 16, 16).data; let lo = 255, hi = 0;
    for (let i = 0; i < d.length; i += 4) { const l = 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]; lo = Math.min(lo, l); hi = Math.max(hi, l); }
    all++; if (hi - lo > 24) busy++;
  }
  return busy / all;
}, `data:image/png;base64,${png.toString("base64")}`);
const pct = (n) => `${Math.round(n * 100)}%`;
const line = (ok, what, value) => console.log(`${ok === null ? "  look" : ok ? "  ok  " : "  MISS"}  ${what.padEnd(56)} ${value}`);

for (const [i, address] of [first, ...more].entries()) {
  const url = existsSync(address) ? pathToFileURL(resolve(address)).href : address, dir = more.length ? join(out, `${i + 1}`) : out;
  mkdirSync(dir, { recursive: true });
  const open = async (viewport, options = {}) => {
    const context = await browser.newContext({ viewport, ...options });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "load", timeout: 40000 }).catch((e) => console.log(`  (${e.message.split("\n")[0]})`));
    await page.waitForTimeout(2500);
    return page;
  };
  const [big, phone, still, phoneStill, bare] = await Promise.all([open(BIG), open(PHONE, { isMobile: true, hasTouch: true }), open(BIG, { reducedMotion: "reduce" }), open(PHONE, { reducedMotion: "reduce", isMobile: true }), open(BIG, { javaScriptEnabled: false })]);
  const shots = {};
  for (const [name, page] of Object.entries({ first: big, phone, still, "phone-still": phoneStill, "no-script": bare })) shots[name] = await page.screenshot({ path: join(dir, `${name}.png`) });
  const a = await big.evaluate(see), p = await phone.evaluate(see), r = await still.evaluate(see);
  const moving = Buffer.compare(shots.first, await big.screenshot()) !== 0;

  // The page in nine. Scrolled like a person would, so that what appears on the way has appeared.
  const tall = await big.evaluate(() => document.documentElement.scrollHeight), step = Math.max(0, tall - BIG.height) / 8, fullness = [], at = [];
  for (let k = 0; k < 9; k++) {
    await big.mouse.wheel(0, k ? step : 0); await big.waitForTimeout(k ? 250 : 0);
    await big.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), step * k); await big.waitForTimeout(450);
    fullness.push(await full(still, await big.screenshot({ path: join(dir, `page-${k + 1}.png`) })));
    at.push((await big.evaluate(see)).thing?.h ?? 0);
  }
  const phoneTall = await phone.evaluate(() => document.documentElement.scrollHeight);
  const spread = Math.max(...fullness) - Math.min(...fullness);

  console.log(`\n${address}\n  ${tall} px long, ${(phoneTall / PHONE.height).toFixed(1)} phone screens. ${moving ? "Something still moves after 2.5 s." : "Still after 2.5 s."} Pictures in ${dir}`);
  if (!a.marked) console.log("  Nothing is marked with data-thing. Which thing carries this page? If the answer is an app window, there is none yet.");
  else {
    line(a.thing?.h >= 0.3, "1  the thing, share of the first screen's height", a.thing ? pct(a.thing.h) : "not on it");
    line(at.slice(6).some((h) => h >= 0.2), "3  it is back in the last third of the page", pct(Math.max(...at.slice(6))));
    line(at.filter((h) => h >= 0.2).length >= 3, "5  pictures of the nine that have it", `${at.filter((h) => h >= 0.2).length}`);
    line(p.thing?.w >= 0.45, "7  its share of a phone's width", p.thing ? pct(p.thing.w) : "not on it");
    line(r.thing?.h >= 0.3, "8  its height with reduced motion", r.thing ? pct(r.thing.h) : "not on it");
    line(at[8] >= 0.2, "9  its height on the last screen (a big word also counts)", pct(at[8]));
  }
  line(a.words <= 40, "4  words on the first screen", `${a.words} (phone ${p.words})`);
  line(spread >= 0.3, "6  fullest and emptiest of the nine differ by", `${spread.toFixed(2)}  [${fullness.map((n) => n.toFixed(2).slice(1)).join(" ")}]`);
  line(null, "2  is the headline's noun or verb there to see, 5% or more?", "open first.png");
}
console.log(`
1 and 2 are the gate, the others are warnings. Now look, at first.png and phone.png, three seconds each, then away from them:
  - What was on it? "A clean page" is a fail.
  - Cover the name. Could a competitor use this screen?
  - still.png and no-script.png: is it whole?`);
await browser.close();
