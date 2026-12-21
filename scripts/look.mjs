// node look.mjs <plan.mjs> <folder for pictures>
// Takes a picture of every state in the plan and measures it: text contrast, text sizes and weights, steps between
// surfaces, sideways scrolling, small targets, names cut off, and anything the page complained about.
// The plan exports an array of { name, url, width, height, scale, do: async (page) => {} }. Only name and url are needed.
// Playwright is taken from the folder you run this in, or from PLAYWRIGHT_FROM=<a project that has it>.
import { mkdirSync, readdirSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [planFile, out] = process.argv.slice(2);
if (!planFile || !out) { console.error("usage: node look.mjs <plan.mjs> <folder for pictures>"); process.exit(2); }
const { chromium } = createRequire(join(resolve(process.env.PLAYWRIGHT_FROM ?? "."), "package.json"))("playwright");
const plan = (await import(pathToFileURL(resolve(planFile)).href)).default;
mkdirSync(out, { recursive: true });

// The browser Playwright wants may not be downloaded; any headless shell that is will do for this.
const cached = () => {
  const root = join(homedir(), ".cache/ms-playwright");
  const dirs = existsSync(root) ? readdirSync(root).filter((d) => d.startsWith("chromium_headless_shell")).sort().reverse() : [];
  return dirs.map((d) => join(root, d, "chrome-headless-shell-linux64/chrome-headless-shell")).find(existsSync);
};
const browser = await chromium.launch().catch(() => chromium.launch({ executablePath: process.env.CHROMIUM ?? cached() }));

function measure() {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgba = (s) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = s; ctx.fillRect(0, 0, 1, 1); const d = ctx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const over = (a, u) => [0, 1, 2].map((i) => a[i] * a[3] + u[i] * (1 - a[3])).concat(1);
  const lum = (c) => c.slice(0, 3).map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const chain = (el) => { const all = []; for (let e = el; e; e = e.parentElement) all.unshift(e); return all; };
  const behind = (el) => {
    // A selected row is often an absolutely placed sibling under the text: count it too.
    let u = [255, 255, 255, 1];
    for (const e of chain(el)) {
      u = over(rgba(getComputedStyle(e).backgroundColor), u);
      for (const k of e.children) if (!k.contains(el) && getComputedStyle(k).position === "absolute" && !k.textContent && k.getBoundingClientRect().width >= e.getBoundingClientRect().width - 4) u = over(rgba(getComputedStyle(k).backgroundColor), u);
    }
    return u;
  };
  const faint = new Map(), sizes = {}, weights = {}, cut = new Set(), small = new Set(), steps = {};
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const t = walk.currentNode.data.trim(), el = walk.currentNode.parentElement;
    if (!t || ["STYLE", "SCRIPT", "NOSCRIPT"].includes(el.tagName) || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const r = el.getBoundingClientRect(), s = getComputedStyle(el);
    if (r.width < 2 || r.height < 2) continue;
    const size = Math.round(parseFloat(s.fontSize) * 10) / 10;
    sizes[size] = (sizes[size] ?? 0) + t.length; weights[s.fontWeight] = (weights[s.fontWeight] ?? 0) + t.length;
    if (s.textOverflow === "ellipsis" && el.scrollWidth > el.clientWidth + 1) cut.add(t.slice(0, 40));
    if (el.closest(":disabled,[data-disabled],[aria-disabled=true]")) continue;
    const back = behind(el), f = rgba(s.color); f[3] *= chain(el).reduce((o, e) => o * +getComputedStyle(e).opacity, 1);
    const k = ratio(over(f, back), back), need = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700) ? 3 : 4.5;
    if (k < need) faint.set(`${k.toFixed(1)}`, `${k.toFixed(2)} "${t.slice(0, 30)}"`);
  }
  for (const el of document.querySelectorAll("textarea,input:not([type=radio],[type=checkbox])")) {
    const c = getComputedStyle(el, "::placeholder"), back = behind(el), f = rgba(c.color); f[3] *= +c.opacity;
    const k = ratio(over(f, back), back);
    if (el.placeholder && !el.value && k < 4.5) faint.set("placeholder", `${k.toFixed(2)} placeholder "${el.placeholder.slice(0, 30)}"`);
  }
  for (const el of document.querySelectorAll("button,a[href],[role=button]")) {
    // A tick in its label can be pressed anywhere on the label (WCAG 2.5.8 counts the whole of it).
    const all = [el, el.closest("label"), ...(el.labels ?? [])].filter(Boolean).map((e) => e.getBoundingClientRect());
    const r = { width: Math.max(...all.map((b) => b.width)), height: Math.max(...all.map((b) => b.height)) };
    if (getComputedStyle(el).display === "inline") continue; // a link in a sentence is as high as its line
    if (r.width && (r.width < 24 || r.height < 24) && el.checkVisibility()) small.add(`${Math.round(r.width)}x${Math.round(r.height)} ${(el.getAttribute("aria-label") ?? el.textContent).trim().slice(0, 24)}`);
    const named = [el.getAttribute("aria-label"), el.textContent, el.title, el.getAttribute("aria-labelledby"), ...[...el.querySelectorAll("img[alt],[aria-label],svg title")].map((e) => e.alt || e.getAttribute("aria-label") || e.textContent)].some((x) => x?.trim());
    if (r.width && !named) small.add("a button or link without a name");
  }
  // What lies on top has no scroll bar of the page to help it: past the edge is out of reach.
  const off = new Set();
  for (const el of document.querySelectorAll("dialog[open],[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[popover]:popover-open")) {
    const r = el.getBoundingClientRect();
    if (!r.width || !el.checkVisibility() || el.closest("[aria-hidden=true]")) continue;
    let p = el; while (p && getComputedStyle(p).position !== "fixed" && !p.matches("dialog[open],:popover-open")) p = p.parentElement;
    if (!p) continue;
    const by = Math.round(Math.max(-r.left, -r.top, r.right - innerWidth, r.bottom - innerHeight));
    if (by > 1) off.add(`${el.getAttribute("role") ?? el.tagName.toLowerCase()} by ${by} px`);
  }
  for (const el of document.querySelectorAll("body *")) {
    const own = rgba(getComputedStyle(el).backgroundColor), r = el.getBoundingClientRect();
    if (own[3] < 1 || r.width * r.height < 12000 || !el.parentElement || !el.checkVisibility()) continue;
    const k = ratio(own, behind(el.parentElement)); if (k > 1.001) steps[k.toFixed(2)] = (el.className?.toString?.() || el.tagName).slice(0, 24);
  }
  return { faint: [...faint.values()], sizes, weights, cut: [...cut], small: [...small], off: [...off], steps, wide: document.documentElement.scrollWidth > innerWidth + 1 };
}

const all = { sizes: {}, weights: {} };
let bad = 0;
const look = async (p) => {
  const say = [];
  const page = await browser.newPage({ viewport: { width: p.width ?? 1440, height: p.height ?? 900 }, deviceScaleFactor: p.scale ?? 1.5, colorScheme: p.theme ?? "no-preference" });
  page.setDefaultTimeout(8000);
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && !/due to ReadPixels/.test(m.text()) && !p.expected?.test(m.text()) && say.push(`console: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => say.push(`ERROR ${String(e).slice(0, 200)}`));
  let m;
  const settle = () => page.waitForFunction(() => !document.getAnimations().some((a) => a.timeline === document.timeline && a.effect?.getTiming().iterations !== Infinity && a.playState === "running")).catch(() => say.push("still moving after 8 s"));
  try {
    await page.goto(p.url, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    if (p.do) await p.do(page);
    await settle();
    m = await page.evaluate(measure);
    await page.screenshot({ path: join(out, `${p.name}.png`) });
  } catch (e) { say.push(`STOPPED ${String(e).split("\n").slice(0, 4).join(" ").slice(0, 300)}`); await page.screenshot({ path: join(out, `${p.name}-stopped.png`) }).catch(() => {}); }
  await page.close();
  if (m) {
    for (const k of ["sizes", "weights"]) for (const [v, n] of Object.entries(m[k])) all[k][v] = (all[k][v] ?? 0) + n;
    m.faint.forEach((x) => say.push(`faint text ${x}`)); m.small.forEach((x) => say.push(`small target ${x}`));
    m.off.forEach((x) => say.push(`past the edge of the screen: ${x}`));
    if (m.wide) say.push("the page scrolls sideways");
  }
  bad += say.length;
  return `${p.name}: ${say.length ? "\n  " + [...new Set(say)].join("\n  ") : "fine"}${m?.cut.length ? `\n  (cut short: ${m.cut.join(" | ")})` : ""}${m ? `\n  (surface steps: ${Object.entries(m.steps).map(([k, v]) => `${k} ${v}`).join(", ")})` : ""}`;
};
// A few at a time: all at once, a long plan chokes the computer and every page "times out".
const reports = [], queue = [...plan.entries()];
await Promise.all(Array.from({ length: 6 }, async () => { for (let next; (next = queue.shift()); ) reports[next[0]] = await look(next[1]); }));
console.log(reports.join("\n"));
const list = (o) => Object.entries(o).sort((a, b) => +a[0] - +b[0]).map(([v, n]) => `${v} (${n} letters)`).join(", ");
console.log(`\nText sizes: ${list(all.sizes)}\nWeights: ${list(all.weights)}`);
await browser.close();
process.exit(bad ? 1 : 0);
