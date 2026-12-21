// node film.mjs <plan.mjs> <folder for pictures>
// Films every motion in the plan: stops it at its start, a third, two thirds and its end, and puts the four pictures in one strip.
// It also says how long each part moves, what it changes and with which curve, and does the whole plan again with "less motion"
// switched on. It reports, you judge: open the strips.
// The plan exports an array of { name, url, width, height, scale, theme, clip, do, move }. `do` gets the page ready, `move` does
// the one thing that starts the motion. `clip` is a selector: only that part is photographed.
// An entry with `load: true` and no `move` films what moves when the page opens: everything that starts in its first second.
// What it can see: CSS animations, CSS transitions and the Web Animations API (Motion and Framer Motion mostly use it). What it can't:
// motion that a script draws frame by frame (GSAP by default, requestAnimationFrame loops, canvas, WebGL), SVG <animate>, motion tied to
// scrolling (animation-timeline), and anything started more than a second after the last thing it caught. For those, a screen recording.
// Playwright is taken from the folder you run this in, or from PLAYWRIGHT_FROM=<a project that has it>.
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [planFile, out] = process.argv.slice(2);
if (!planFile || !out) { console.error("usage: node film.mjs <plan.mjs> <folder for pictures>"); process.exit(2); }
const { chromium } = createRequire(join(resolve(process.env.PLAYWRIGHT_FROM ?? "."), "package.json"))("playwright");
const plan = (await import(pathToFileURL(resolve(planFile)).href)).default;
mkdirSync(out, { recursive: true });
const cached = () => {
  const root = join(homedir(), ".cache/ms-playwright");
  const dirs = existsSync(root) ? readdirSync(root).filter((d) => d.startsWith("chromium_headless_shell")).sort().reverse() : [];
  return dirs.map((d) => join(root, d, "chrome-headless-shell-linux64/chrome-headless-shell")).find(existsSync);
};
const browser = await chromium.launch().catch(() => chromium.launch({ executablePath: process.env.CHROMIUM ?? cached() }));

// Catches each animation in the frame it starts in, and holds it at zero.
function camera(on) {
  const f = (window.__film = { on, all: [], quiet: 0 });
  const old = new WeakSet();
  const frame = () => {
    for (const a of document.getAnimations()) {
      if (old.has(a) || a.timeline !== document.timeline) continue;
      old.add(a);
      if (!f.on) continue;
      a.pause();
      a.currentTime = 0;
      f.all.push(a);
      f.quiet = 0;
    }
    f.quiet++;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
const LAYOUT = ["width", "height", "top", "left", "right", "bottom", "margin", "padding", "fontSize", "gridTemplateRows", "gridTemplateColumns"];
const read = (layout) => window.__film.all.map((a) => {
  const t = a.effect.getComputedTiming(), el = a.effect.target, keys = a.effect.getKeyframes();
  const what = [...new Set(keys.flatMap((k) => Object.keys(k)))].filter((k) => !["offset", "computedOffset", "easing", "composite"].includes(k));
  const drawn = a.effect.getTiming().easing !== "linear" ? a.effect.getTiming().easing : keys[0]?.easing;
  // A curve written as points is long: its first points are enough to tell it from another.
  const curve = drawn?.length > 60 ? `${drawn.slice(0, 34)}…)` : drawn;
  return { who: `${el?.className?.baseVal ?? el?.className ?? ""}`.split(" ")[0] || el?.tagName.toLowerCase() || "?", part: a.effect.pseudoElement ?? "", name: a.animationName ?? a.transitionProperty ?? "script", what, curve, ms: Math.round(t.endTime), endless: t.iterations === Infinity, dear: what.filter((w) => layout.some((l) => w.startsWith(l))) };
});

const film = async (p, less) => {
  const page = await browser.newPage({ viewport: { width: p.width ?? 1200, height: p.height ?? 760 }, deviceScaleFactor: p.scale ?? 1, colorScheme: p.theme ?? "no-preference", reducedMotion: less ? "reduce" : "no-preference" });
  page.setDefaultTimeout(8000);
  const say = [], shots = [];
  try {
    // Opening motion: the camera is on before the page's first frame, and holds each animation at zero as it starts.
    const load = !!p.load && !p.move;
    await page.addInitScript(camera, load);
    await page.goto(p.url, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    if (p.do) await p.do(page);
    if (!load) {
      await page.waitForFunction(() => !document.getAnimations().some((a) => a.timeline === document.timeline && a.effect?.getTiming().iterations !== Infinity && a.playState === "running"));
      await page.evaluate(() => void (window.__film.on = true));
      await p.move(page);
      await page.evaluate(() => void (window.__film.quiet = 0));
    }
    await page.waitForFunction((n) => window.__film.quiet > n, load ? 60 : 12);
    const all = await page.evaluate(read, LAYOUT);
    if (less) {
      const far = all.filter((a) => a.what.some((w) => ["transform", "translate", "scale", "rotate", ...LAYOUT].some((l) => w.startsWith(l))));
      return far.length ? { line: `  ${p.name}: still moves with "less motion": ${[...new Set(far.map((a) => `${a.who} (${a.what.join(", ")})`))].join("; ")}` } : { line: "" };
    }
    const most = Math.max(0, ...all.filter((a) => !a.endless).map((a) => a.ms));
    const box = p.clip ? await page.locator(p.clip).first().boundingBox() : null;
    const view = page.viewportSize();
    const clip = box && { x: Math.max(0, box.x - 12), y: Math.max(0, box.y - 12), width: Math.min(view.width, box.width + 24), height: Math.min(view.height, box.height + 24) };
    for (const part of [0, 0.33, 0.66, 1]) {
      await page.evaluate(([part, ms]) => { for (const a of window.__film.all) { const t = a.effect.getComputedTiming(); a.currentTime = t.iterations === Infinity ? part * 0.9 * t.duration : Math.min(ms, t.endTime - 0.01); } }, [part, part * most]);
      shots.push((await page.screenshot(clip ? { clip } : {})).toString("base64"));
    }
    if (!all.length) say.push(load ? "nothing moves when it opens, that CSS or the Web Animations API can see (a script that draws each frame isn't seen)" : "nothing moves here");
    const seen = new Set();
    for (const a of all) {
      const key = `${a.who}${a.part} ${a.name}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const doubts = [!a.endless && a.ms > 320 && "long", a.endless && "endless", a.dear.length && `lays the page out at each step (${a.dear.join(", ")})`, /^(ease-in|cubic-bezier\(0\.42, 0, 1, 1\))$/.test(a.curve) && "ease-in: slow just when people look"].filter(Boolean);
      say.push(`${a.who}${a.part}: ${a.endless ? "" : `${a.ms} ms, `}${a.what.join(" + ")}, ${a.curve}${doubts.length ? `   <- ${doubts.join("; ")}` : ""}`);
    }
    const strip = await browser.newPage({ viewport: { width: 4 * Math.round(clip?.width ?? view.width) + 24, height: Math.round(clip?.height ?? view.height) } });
    await strip.setContent(`<body style="margin:0;display:flex;gap:8px;background:#888">${shots.map((s) => `<img style="width:calc(25% - 6px)" src="data:image/png;base64,${s}">`).join("")}`);
    await strip.screenshot({ path: join(out, `${p.name}.png`) });
    await strip.close();
    return { line: `${p.name}\n  ${say.join("\n  ")}`, all };
  } catch (e) {
    return { line: `${p.name}\n  STOPPED ${String(e).split("\n").slice(0, 3).join(" ").slice(0, 300)}`, bad: true };
  } finally { await page.close(); }
};

const jobs = plan.flatMap((p) => [[p, false], [p, true]]), done = [];
const queue = [...jobs.entries()];
await Promise.all(Array.from({ length: 6 }, async () => { for (let n; (n = queue.shift()); ) done[n[0]] = await film(...n[1]); }));
console.log(done.filter((_, i) => i % 2 === 0).map((d) => d.line).join("\n"));
const less = done.filter((d, i) => i % 2 && d.line);
console.log(`\nWith "less motion": ${less.length ? "\n" + less.map((d) => d.line).join("\n") : "nothing travels, grows or turns"}`);

// One entrance for everything is a tell of its own.
const same = {};
for (const a of done.flatMap((d, i) => (i % 2 === 0 && d.all) || [])) if (!a.endless && a.what.includes("opacity") && a.what.some((w) => /transform|translate|scale/.test(w))) (same[`${a.name} ${a.ms} ms`] ??= new Set()).add(a.who);
for (const [k, who] of Object.entries(same)) if (who.size > 3) console.log(`The same entrance (${k}) on ${who.size} kinds of thing: ${[...who].join(", ")}`);
await browser.close();
process.exit(done.some((d) => d.bad) ? 1 : 0);
