// node first.mjs <address> <folder> [another address …]
// For pages that have to be remembered (references/memorable.md): the first screen at 1440 and 390, with motion and without, without script,
// at the widths between and in a short laptop window, the page cut in nine, and what can be counted.
// Two marks, both optional (references/memorable.md, section 9):
//   data-thing   on the one idea's drawing, object or big word: the svg or img itself, not the section or window round it. Its size is
//                measured (checks 1, 3, 5, 7, 8, 9, 10). Mark only that one: every marked element counts as the thing, and its words aren't counted.
//   data-product on a picture of the product (a screenshot, a mock window): the words inside it don't count as first-screen words (check 4).
//                It is not the thing. Marking an app window data-thing passes check 1 and tells you nothing.
//   data-headline on the headline if it isn't the page's first h1 (check 11: is it whole and readable at 390 and 360 wide?).
// The numbers don't say that a page is good. Open first.png and answer the questions at the end.
// Playwright is taken from the folder you run this in, or from PLAYWRIGHT_FROM=<a project that has it>.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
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
// Where layouts break that were only made at 1440 and 390: a small laptop, a tablet both ways, a short window, a small phone.
const MORE = [{ width: 1024, height: 768 }, { width: 768, height: 1024 }, { width: 1366, height: 650 }, { width: 360, height: 640 }];

/** In the page: words you can see on this screen, and the box of the thing. Words inside a picture of the product, and the links in a <nav>,
 *  don't count: hiding the navigation to get under 40 would be the wrong fix. */
const see = () => {
  const w = innerWidth, h = innerHeight, range = document.createRange(), walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let words = 0;
  while (walk.nextNode()) {
    const el = walk.currentNode.parentElement;
    if (!walk.currentNode.data.trim() || el.closest("script,style,noscript,svg,nav,[data-thing],[data-product],[aria-hidden=true]")) continue;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    for (const m of walk.currentNode.data.matchAll(/[\p{L}\p{N}][^\s]*/gu)) {
      range.setStart(walk.currentNode, m.index); range.setEnd(walk.currentNode, m.index + m[0].length);
      const r = range.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
      if (r.width > 1 && x > 0 && x < w && y > 0 && y < h) words++;
    }
  }
  // A marked element whose own box is empty (a wrapper round absolutely placed parts) is measured by what is inside it.
  let hollow = 0;
  const box = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width > 1 && r.height > 1) return r;
    const kids = [...el.querySelectorAll("*")].map((k) => k.getBoundingClientRect()).filter((k) => k.width > 1 && k.height > 1);
    if (!kids.length) return r;
    hollow++;
    return { left: Math.min(...kids.map((k) => k.left)), top: Math.min(...kids.map((k) => k.top)), right: Math.max(...kids.map((k) => k.right)), bottom: Math.max(...kids.map((k) => k.bottom)) };
  };
  const boxes = [...document.querySelectorAll("[data-thing]")].map((el) => {
    const r = box(el), W = Math.min(r.right, w) - Math.max(r.left, 0), H = Math.min(r.bottom, h) - Math.max(r.top, 0);
    return W > 0 && H > 0 && el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) ? { w: W / w, h: H / h } : null;
  }).filter(Boolean).sort((a, b) => b.w * b.h - a.w * a.h);
  const wide = document.documentElement.scrollWidth > w + 1;
  // The headline: its size, its lines, and any word broken over two lines or sticking out of the screen. Words are found across
  // elements, so letters in a span each are still one word.
  const head = document.querySelector("[data-headline]") ?? [...document.querySelectorAll("h1")].find((e) => e.checkVisibility());
  let headline = null;
  if (head) {
    const nodes = [], tw = document.createTreeWalker(head, NodeFilter.SHOW_TEXT);
    let text = "";
    while (tw.nextNode()) { nodes.push([tw.currentNode, text.length]); text += tw.currentNode.data; }
    const where = (i) => { let n = nodes[0]; for (const m of nodes) if (m[1] <= i) n = m; return [n[0], i - n[1]]; };
    const tops = new Set(), broken = [], out = [];
    for (const m of text.matchAll(/[\p{L}\p{N}][^\s]*/gu)) {
      const r = document.createRange(); r.setStart(...where(m.index)); r.setEnd(...where(m.index + m[0].length - 1)); r.setEnd(r.endContainer, r.endOffset + 1);
      const rects = [...r.getClientRects()].filter((q) => q.width > 0.5);
      if (!rects.length) continue;
      const lh = Math.max(...rects.map((q) => q.height)), lines = new Set(rects.map((q) => Math.round(q.top / (lh / 2))));
      rects.forEach((q) => tops.add(Math.round(q.top / (lh / 2))));
      if (lines.size > 1) broken.push(m[0]);
      if (rects.some((q) => q.right > w + 1 || q.left < -1)) out.push(m[0]);
    }
    const size = Math.max(0, ...nodes.filter(([n]) => n.data.trim()).map(([n]) => parseFloat(getComputedStyle(n.parentElement).fontSize)));
    headline = { size, lines: tops.size, broken, out, clipped: head.scrollWidth > head.clientWidth + 1 && getComputedStyle(head).overflowX !== "visible", svg: !text.trim() };
  }
  return { words, thing: boxes[0] ?? null, marked: document.querySelectorAll("[data-thing]").length, hollow, wide, headline, inner: w };
};
/** How much of a picture has something in it, the picture 640 wide: the share of 16 px squares with detail in them, or with a colour that
 *  isn't the background's (the commonest). So a large flat shape counts as full, and a dark screen with one small drawing as empty. */
const full = (page, png) => page.evaluate(async (src) => {
  const img = new Image(); img.src = src; await img.decode();
  const c = document.createElement("canvas"); c.width = 640; c.height = Math.round((640 * img.height) / img.width);
  const g = c.getContext("2d"); g.drawImage(img, 0, 0, c.width, c.height);
  const squares = [], seen = new Map();
  for (let y = 0; y + 16 <= c.height; y += 16) for (let x = 0; x + 16 <= c.width; x += 16) {
    const d = g.getImageData(x, y, 16, 16).data; let lo = 255, hi = 0; const sum = [0, 0, 0];
    for (let i = 0; i < d.length; i += 4) {
      const l = 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]; lo = Math.min(lo, l); hi = Math.max(hi, l);
      sum[0] += d[i]; sum[1] += d[i + 1]; sum[2] += d[i + 2];
    }
    const mean = sum.map((v) => v / 256), key = mean.map((v) => Math.round(v / 12)).join();
    seen.set(key, (seen.get(key) ?? 0) + 1); squares.push({ detail: hi - lo > 24, mean, key });
  }
  const back = [...seen].sort((a, b) => b[1] - a[1])[0][0];
  const ground = squares.find((q) => q.key === back).mean;
  const busy = squares.filter((q) => q.detail || Math.hypot(...q.mean.map((v, i) => v - ground[i])) > 30).length;
  return busy / squares.length;
}, `data:image/png;base64,${png.toString("base64")}`);
const pct = (n) => `${Math.round(n * 100)}%`;
const line = (ok, what, value) => console.log(`${ok === null ? "  look" : ok ? "  ok  " : "  MISS"}  ${what.padEnd(56)} ${value}`);

for (const [i, address] of [first, ...more].entries()) {
  const url = existsSync(address) ? pathToFileURL(resolve(address)).href : address, dir = more.length ? join(out, `${i + 1}`) : out;
  mkdirSync(dir, { recursive: true });
  const open = async (viewport, options = {}) => {
    // bypassCSP: the measuring below draws a picture inside the page, which a strict img-src would refuse.
    const context = await browser.newContext({ viewport, bypassCSP: true, ...options });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "load", timeout: 40000 }).catch((e) => console.log(`  (${e.message.split("\n")[0]})`));
    // Web fonts change the length of lines and so of the page; wait for them (capped, a font that never comes mustn't stop the run).
    await Promise.race([page.evaluate(() => document.fonts.ready.then(() => 0)), page.waitForTimeout(5000)]).catch(() => {});
    await page.waitForTimeout(2500);
    return page;
  };
  const [big, phone, still, phoneStill, bare, ...others] = await Promise.all([open(BIG), open(PHONE, { isMobile: true, hasTouch: true }), open(BIG, { reducedMotion: "reduce" }), open(PHONE, { reducedMotion: "reduce", isMobile: true }), open(BIG, { javaScriptEnabled: false }), ...MORE.map((v) => open(v, v.width < 800 ? { isMobile: true, hasTouch: true } : {}))]);
  const shots = {};
  for (const [name, page] of Object.entries({ first: big, phone, still, "phone-still": phoneStill, "no-script": bare })) shots[name] = await page.screenshot({ path: join(dir, `${name}.png`) });
  const between = [];
  for (const [k, page] of others.entries()) {
    const { width, height } = MORE[k];
    await page.screenshot({ path: join(dir, `at-${width}x${height}.png`) });
    between.push({ width, height, ...(await page.evaluate(see)) });
    await page.context().close();
  }
  const a = await big.evaluate(see), p = await phone.evaluate(see), r = await still.evaluate(see);
  const moving = Buffer.compare(shots.first, await big.screenshot()) !== 0;

  // The whole page, half a screen at a time, scrolled like a person would so that what appears on the way has appeared. Each stop waits
  // until two pictures in a row are the same (at most 2 s), so a reveal is photographed finished, not half way. Check 6 uses every stop:
  // nine pictures alone left most of a long page out, and moving the page 200 px moved the number from 0.27 to 0.48 on one page.
  // Checks 3, 5 and 9 and page-1..9.png use the stops nearest to the nine ninths, as before.
  const stops = [];
  let tall = await big.evaluate(() => document.documentElement.scrollHeight), y = 0, unsettled = 0;
  const half = Math.max(BIG.height / 2, (tall - BIG.height) / 47);
  for (let n = 0; ; n++) {
    await big.mouse.wheel(0, n ? half : 0); await big.waitForTimeout(n ? 150 : 0);
    await big.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
    let shot = await big.screenshot(), same = false;
    for (let t = 0; t < (unsettled > 2 ? 2 : 10) && !same; t++) { await big.waitForTimeout(200); const again = await big.screenshot(); same = again.equals(shot); shot = again; }
    if (!same) unsettled++;
    const top = await big.evaluate(() => scrollY);
    stops.push({ top, shot, full: await full(still, shot), h: (await big.evaluate(see)).thing?.h ?? 0 });
    tall = await big.evaluate(() => document.documentElement.scrollHeight);
    if (y >= tall - BIG.height) break;
    y = Math.min(y + half, tall - BIG.height);
  }
  const fullness = stops.map((s) => s.full), at = [];
  for (let k = 0; k < 9; k++) {
    const want = (k * Math.max(0, tall - BIG.height)) / 8, s = stops.reduce((a, b) => (Math.abs(b.top - want) < Math.abs(a.top - want) ? b : a));
    writeFileSync(join(dir, `page-${k + 1}.png`), s.shot); at.push(s.h);
  }
  const phoneTall = await phone.evaluate(() => document.documentElement.scrollHeight);
  const spread = Math.max(...fullness) - Math.min(...fullness), short = tall < BIG.height * 1.5;

  console.log(`\n${address}\n  ${tall} px long, ${(phoneTall / PHONE.height).toFixed(1)} phone screens. ${moving ? "Something still moves after 2.5 s." : "Still after 2.5 s."} Pictures in ${dir}`);
  if (!a.marked) console.log("  Nothing is marked with data-thing. Which thing carries this page? If the answer is an app window, there is none yet.");
  else {
    line(a.thing?.h >= 0.3, "1  the thing, share of the first screen's height", a.thing ? pct(a.thing.h) : "not on it");
    line(at.slice(6).some((h) => h >= 0.2), "3  it is back in the last third of the page", pct(Math.max(...at.slice(6))));
    line(at.filter((h) => h >= 0.2).length >= 3, "5  pictures of the nine that have it", `${at.filter((h) => h >= 0.2).length}`);
    line(p.thing?.w >= 0.45, "7  its share of a phone's width", p.thing ? pct(p.thing.w) : "not on it");
    line(r.thing?.h >= 0.3, "8  its height with reduced motion", r.thing ? pct(r.thing.h) : "not on it");
    line(at[8] >= 0.2, "9  its height on the last screen (a big word also counts)", pct(at[8]));
    if (a.hollow) console.log("  (data-thing sits on a wrapper with no size of its own; its contents were measured. Better: put it on the drawing.)");
    for (const b of between) {
      const tall = b.height > b.width, ok = b.thing && (tall ? b.thing.w >= 0.45 : b.thing.h >= 0.3);
      line(ok && !b.wide, `10 at ${b.width} x ${b.height}${b.wide ? ", scrolls sideways" : ""}`, b.thing ? `${pct(b.thing.h)} high, ${pct(b.thing.w)} wide` : "not on it");
    }
  }
  for (const b of between) if (!a.marked && b.wide) line(false, `10 at ${b.width} x ${b.height}: the page scrolls sideways`, "");
  line(a.words <= 40, "4  words on the first screen", `${a.words} (phone ${p.words})`);
  const lo = fullness.indexOf(Math.min(...fullness)) , hi = fullness.indexOf(Math.max(...fullness));
  line(short ? null : spread >= 0.3, `6  fullest and emptiest screen differ by${short ? " (one screen: no pace)" : ""}`, `${spread.toFixed(2)}  (${fullness[hi].toFixed(2)} at ${stops[hi].top} px, ${fullness[lo].toFixed(2)} at ${stops[lo].top} px, ${stops.length} stops)`);
  if (unsettled) console.log(`  (${unsettled} of ${stops.length} stops never stood still for 200 ms: something loops, so check 6 can change from run to run.)`);
  for (const [vw, m] of [[PHONE.width, p], ...between.filter((b) => b.width === 360).map((b) => [b.width, b])]) {
    const name = `at ${vw}`;
    const hd = m.headline;
    if (!hd) { line(null, `11 the headline ${name}: no h1 or data-headline`, ""); continue; }
    // A phone shrinks a page that is wider than it, so nothing looks out of the screen: the page is just small.
    if (m.inner > vw + 1) { line(false, `11 the headline ${name}: the phone lays the page out ${m.inner} wide`, m.inner >= 900 ? "no <meta name=viewport>?" : "something is wider than the screen"); continue; }
    if (hd.svg) { line(null, `11 the headline ${name} is a picture or svg`, "look at it in phone.png"); continue; }
    const bad = [hd.broken.length && `breaks inside "${hd.broken.slice(0, 2).join('", "')}"`, hd.out.length && `"${hd.out[0]}" runs off the screen`, hd.clipped && "cut off"].filter(Boolean);
    line(!bad.length, `11 the headline ${name}, whole and on the screen`, bad.length ? bad.join("; ") : `${Math.round(hd.size)} px, ${hd.lines} line${hd.lines > 1 ? "s" : ""}`);
  }
  line(null, "2  is the headline's noun or verb there to see, 5% or more?", "open first.png");
}
console.log(`
1 and 2 are the gate, the others are warnings. Now look, at first.png and phone.png, three seconds each, then away from them:
  - What was on it? "A clean page" is a fail.
  - Cover the name. Could a competitor use this screen?
  - still.png and no-script.png: is it whole?
  - at-*.png: does it still hold at the widths between, and in a short window? A layout made at 1440 and 390 often breaks at 1024 and 768.`);
await browser.close();
