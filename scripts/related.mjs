// node related.mjs <address A> <address B> [folder]
// Do two things made with this skill look related? It opens both at 1440 x 860 and compares what a person notices first: the ground,
// the accent, the headline's font and style, the text font, the corners, where the headline sits, and which parts of this year's
// default looks each one wears (references/tells.md, section 0: paper, dark signal, broadsheet, card kit, template chrome). It counts
// what they share; it doesn't judge. Anything inside [data-product] is a picture of another page, so it is left out of every count.
// Open side-by-side.png.
// Playwright is taken from the folder you run this in, or from PLAYWRIGHT_FROM=<a project that has it>.
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [a, b, out = "related"] = process.argv.slice(2);
if (!a || !b) { console.error("usage: node related.mjs <address or .html file> <address or .html file> [folder]"); process.exit(2); }
const { chromium } = createRequire(join(resolve(process.env.PLAYWRIGHT_FROM ?? "."), "package.json"))("playwright");
const cached = () => {
  const root = join(homedir(), ".cache/ms-playwright");
  const dirs = existsSync(root) ? readdirSync(root).filter((d) => d.startsWith("chromium_headless_shell")).sort().reverse() : [];
  return dirs.map((d) => join(root, d, "chrome-headless-shell-linux64/chrome-headless-shell")).find(existsSync);
};
const browser = await chromium.launch().catch(() => chromium.launch({ executablePath: process.env.CHROMIUM ?? cached() }));
mkdirSync(out, { recursive: true });

/** In the page: colours from a picture of the first screen, fonts and shapes from the styles. */
const read = async (src) => {
  const img = new Image(); img.src = src; await img.decode();
  const c = document.createElement("canvas"); c.width = 360; c.height = Math.round((360 * img.height) / img.width);
  const g = c.getContext("2d"); g.drawImage(img, 0, 0, c.width, c.height);
  const d = g.getImageData(0, 0, c.width, c.height).data;
  // sRGB to OKLab (Björn Ottosson's matrices), then lightness, chroma, hue.
  const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const oklch = (r, gg, bb) => {
    [r, gg, bb] = [r, gg, bb].map(lin);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * gg + 0.0514459929 * bb), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * gg + 0.1073969566 * bb), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * gg + 0.6299787005 * bb);
    const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360];
  };
  const common = new Map(), hues = new Array(12).fill(0), chromas = new Array(12).fill(0);
  for (let i = 0; i < d.length; i += 4) {
    const k = [d[i], d[i + 1], d[i + 2]].map((v) => Math.round(v / 8)).join();
    const c0 = common.get(k) ?? [0, 0, 0, 0];
    common.set(k, [c0[0] + 1, c0[1] + d[i], c0[2] + d[i + 1], c0[3] + d[i + 2]]);
    const [, C, h] = oklch(d[i], d[i + 1], d[i + 2]);
    if (C > 0.08) { hues[Math.floor(h / 30)]++; chromas[Math.floor(h / 30)] += C; }
  }
  // The ground is the average of the commonest group of pixels, not the group's centre, so a slight tint isn't rounded away.
  const [n, r, gg, bb] = [...common.values()].sort((x, y) => y[0] - x[0])[0];
  const ground = oklch(r / n, gg / n, bb / n);
  const top = hues.indexOf(Math.max(...hues)), accent = hues[top] > c.width * c.height * 0.002 ? top * 30 + 15 : null, accentC = accent === null ? 0 : chromas[top] / hues[top];

  const first = (el) => (el ? getComputedStyle(el).fontFamily.split(",")[0].replace(/["']/g, "").trim() : "-");
  const visible = [...document.querySelectorAll("body *")].filter((e) => e.checkVisibility?.() !== false && !e.closest("[data-product]"));
  const h1 = document.querySelector("[data-headline]") ?? visible.find((e) => e.tagName === "H1");
  const texts = {};
  for (const e of visible) for (const n of e.childNodes) if (n.nodeType === 3 && n.data.trim().length > 20) texts[first(e)] = (texts[first(e)] ?? 0) + n.data.length;
  const radii = {};
  for (const e of visible) { const s = getComputedStyle(e), r = parseFloat(s.borderTopLeftRadius); if (r > 0 && (s.backgroundColor !== "rgba(0, 0, 0, 0)" || parseFloat(s.borderTopWidth) > 0)) radii[r >= 999 ? "pill" : Math.round(r)] = (radii[r >= 999 ? "pill" : Math.round(r)] ?? 0) + 1; }
  const box = h1?.getBoundingClientRect(), hs = h1 && getComputedStyle(h1);
  const italicPart = !!h1 && [...h1.querySelectorAll("*")].some((e) => getComputedStyle(e).fontStyle === "italic");
  const serif = (f) => /serif|garamond|caslon|baskerville|playfair|fraunces|instrument serif|newsreader|lora|georgia|times|libre|crimson|dm serif|cormorant|spectral/i.test(f) && !/sans/i.test(f);
  const own = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join("").trim();
  const mono = (s) => /mono|code|courier|menlo|consolas/i.test(s.fontFamily);
  const short = visible.filter((e) => { const t = own(e); return t.length > 0 && t.length < 40; });
  const trackedCaps = short.filter((e) => { const s = getComputedStyle(e); return s.textTransform === "uppercase" && parseFloat(s.letterSpacing) > 0.05 * parseFloat(s.fontSize); }).length;
  const monoLabels = short.filter((e) => { const s = getComputedStyle(e); return mono(s) && parseFloat(s.fontSize) <= 14 && !e.closest("pre, code, kbd, samp"); }).length;
  const numbered = visible.filter((e) => /^\s*0[1-9]\b/.test(e.textContent) && e.textContent.trim().length < 60 && !e.children.length).length;
  const dots = visible.filter((e) => /\S \u00b7 \S/.test(own(e))).length;
  const wordDash = visible.filter((e) => { const t = own(e); return t.length < 60 && /^[\p{L}\d]+ [\u2014\u2013] \S/u.test(t); }).length;
  const arrows = visible.filter((e) => e.matches("a, button, [role=button]") && /[\u2192\u2197]\s*$/.test(e.textContent)).length;
  const neutralBlack = (css) => { const m = css.startsWith("rgb") && css.match(/[\d.]+/g); if (!m) return false; const [L, C] = oklch(+m[0], +m[1], +m[2]); return L > 0.1 && L < 0.25 && C < 0.005; };
  const hairlines = visible.filter((e) => { if (e.tagName === "HR") return true; const s = getComputedStyle(e), r = e.getBoundingClientRect();
    return r.width > innerWidth * 0.3 && [["Top", s.borderTopWidth, s.borderTopStyle], ["Bottom", s.borderBottomWidth, s.borderBottomStyle]].some(([, w, st]) => parseFloat(w) > 0 && parseFloat(w) <= 1.5 && st !== "none"); }).length;
  const columns = visible.filter((e) => { const s = getComputedStyle(e); return (parseInt(s.columnCount) > 1) || (s.display === "grid" && s.gridTemplateColumns.split(" ").length >= 3 && e.querySelectorAll(":scope > * p").length >= 3); }).length;
  const cardRows = visible.filter((e) => { const kids = [...e.children].filter((k) => { const s = getComputedStyle(k); return parseFloat(s.borderTopLeftRadius) > 0 && s.boxShadow !== "none" && (s.backgroundColor !== "rgba(0, 0, 0, 0)" || parseFloat(s.borderTopWidth) > 0); });
    return kids.length >= 3 && new Set(kids.map((k) => getComputedStyle(k).boxShadow + getComputedStyle(k).borderTopLeftRadius)).size === 1; }).length;
  const boxes = visible.filter((e) => { const s = getComputedStyle(e); return s.backgroundColor !== "rgba(0, 0, 0, 0)" || parseFloat(s.borderTopWidth) > 0; }).length;
  const washes = visible.filter((e) => { const r = e.getBoundingClientRect(); return /gradient/.test(getComputedStyle(e).backgroundImage) && r.width * r.height > innerWidth * innerHeight * 0.2; }).length;
  const dark = ground[0] < 0.27, warmAccent = accent !== null && accent >= 15 && accent <= 75;
  const looks = {
    paper: [ground[0] > 0.9 && ground[1] > 0.008 && ground[1] < 0.05 && ground[2] > 50 && ground[2] < 110 && "cream ground", serif(first(h1)) && italicPart && "serif headline with an italic word",
      !dark && warmAccent && "rust or orange accent"],
    "dark signal": [dark && "near-black ground", dark && accentC >= 0.17 && (accent === 135 || accent === 165 || accent <= 45) && "one acid green or vermilion accent", dark && monoLabels >= 2 && "mono labels on dark"],
    broadsheet: [hairlines >= 3 && "hairline rules", boxes >= 3 && !Object.keys(radii).length && "no rounded corners", columns >= 1 && "newspaper columns"],
    "card kit": [cardRows >= 1 && "a row of identical rounded cards with one shadow", Object.keys(radii).length === 1 && Object.values(radii)[0] >= 5 && "one radius on everything", washes >= 1 && "a gradient wash"],
    chrome: [trackedCaps >= 2 && "tracked capitals over headings", monoLabels >= 2 && "mono for small labels", numbered >= 2 && "sections numbered 01, 02", dots >= 2 && "meta strings with middle dots",
      wordDash >= 1 && "\"WORD \u2014 fragment\" labels", arrows >= 2 && "\u2192 on links and buttons", (neutralBlack(getComputedStyle(document.body).color) || (dark && ground[0] > 0.1 && ground[1] < 0.005)) && "neutral near-black (#111) for black"],
  };
  return {
    ground: [+ground[0].toFixed(2), +ground[1].toFixed(3), ground[1] > 0.01 ? Math.round(ground[2]) : "-"], accent,
    headFont: first(h1), headSize: hs ? Math.round(parseFloat(hs.fontSize)) : 0, headItalicPart: italicPart,
    headPlace: box ? (Math.abs(box.left + box.width / 2 - innerWidth / 2) < innerWidth * 0.08 && hs.textAlign === "center" ? "centred" : "left") : "-",
    textFont: Object.entries(texts).sort((x, y) => y[1] - x[1])[0]?.[0] ?? "-",
    radius: Object.entries(radii).sort((x, y) => y[1] - x[1])[0]?.[0] ?? "none",
    looks: Object.fromEntries(Object.entries(looks).map(([k, v]) => [k, { of: v.length, has: v.filter(Boolean) }])),
  };
};

const shots = [], all = [];
for (const address of [a, b]) {
  const url = existsSync(address) ? pathToFileURL(resolve(address)).href : address;
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 860 }, bypassCSP: true })).newPage();
  await page.goto(url, { waitUntil: "load", timeout: 40000 }).catch((e) => console.log(`  (${e.message.split("\n")[0]})`));
  await Promise.race([page.evaluate(() => document.fonts.ready.then(() => 0)), page.waitForTimeout(5000)]).catch(() => {});
  await page.waitForTimeout(2500);
  shots.push((await page.screenshot()).toString("base64"));
  // Colours are read from a picture with every [data-product] hidden: a picture of another page isn't this page's ground or accent.
  await page.addStyleTag({ content: "[data-product] { visibility: hidden !important; }" });
  await page.waitForTimeout(100);
  all.push(await page.evaluate(read, `data:image/png;base64,${(await page.screenshot()).toString("base64")}`));
}
const [A, B] = all;
const hueGap = (x, y) => Math.min(Math.abs(x - y), 360 - Math.abs(x - y));
const rows = [
  ["ground (OKLCH)", A.ground.join(" "), B.ground.join(" "), Math.abs(A.ground[0] - B.ground[0]) < 0.04 && (Math.max(A.ground[1], B.ground[1]) < 0.012 || (Math.abs(A.ground[1] - B.ground[1]) < 0.02 && hueGap(+A.ground[2] || 0, +B.ground[2] || 0) < 30))],
  ["accent hue", A.accent ?? "none", B.accent ?? "none", A.accent === B.accent || (A.accent !== null && B.accent !== null && hueGap(A.accent, B.accent) <= 30)],
  ["headline font", A.headFont, B.headFont, A.headFont === B.headFont],
  ["headline has an italic part", A.headItalicPart, B.headItalicPart, A.headItalicPart === B.headItalicPart],
  ["headline sits", A.headPlace, B.headPlace, A.headPlace === B.headPlace],
  ["headline size, px", A.headSize, B.headSize, Math.abs(A.headSize - B.headSize) <= Math.max(A.headSize, B.headSize) * 0.15],
  ["text font", A.textFont, B.textFont, A.textFont === B.textFont],
  ["commonest corner", A.radius, B.radius, A.radius === B.radius],
];
console.log(`\n${"".padEnd(37)}${"A".padEnd(26)}B`);
for (const [what, x, y, same] of rows) console.log(`${same ? "  same " : "       "}${what.padEnd(30)}${String(x).padEnd(26)}${y}`);
const shared = rows.filter((r) => r[3]).length;
console.log(`\n${shared} of ${rows.length} shared.`);
for (const [k, m] of [["A", A], ["B", B]]) {
  const worn = Object.entries(m.looks).filter(([, v]) => v.has.length);
  console.log(worn.length ? `${k} wears parts of this year's looks: ${worn.map(([name, v]) => `${name} ${v.has.length} of ${v.of} (${v.has.join(", ")})`).join("; ")}.` : `${k} wears no part of this year's looks.`);
}
console.log(`Each part alone proves nothing. Three of one look, or chrome on a page that didn't ask for it, is the look (tells.md, section 0).`);
console.log(`Then look at side-by-side.png with the words covered: would somebody guess the same maker? Numbers miss layout and drawing style.`);
const strip = await browser.newPage({ viewport: { width: 1448, height: 430 } });
await strip.setContent(`<body style="margin:0;display:flex;gap:8px;background:#888">${shots.map((s) => `<img style="width:720px" src="data:image/png;base64,${s}">`).join("")}`);
await strip.screenshot({ path: join(out, "side-by-side.png") });
await browser.close();
