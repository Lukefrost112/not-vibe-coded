// The checks for forms.tsx and data.tsx. Start the page first: npx vite --port 4301 --strictPort
//   ONLY=picking node ../scripts/look.mjs data.plan.mjs shots/     (ONLY: a part of the names; without it everything)
const base = process.env.AT ?? "http://127.0.0.1:4301/data.html";
const at = (q) => `${base}?${q}`;
const to = (id) => async (p) => { await p.locator(`#${id}`).evaluate((e) => scrollTo(0, e.getBoundingClientRect().top + scrollY - 60)); };
const HIGH = { picking: 760, dates: 640, forms: 1900, grids: 1800 };
const plan = [];
for (const [palette, theme] of [["soft", "light"], ["soft", "dark"], ["workbench", "light"], ["workbench", "dark"], ["ink-lemon", "light"], ["quiet", "dark"]])
  for (const [id, height] of Object.entries(HIGH)) plan.push({ name: `${id}-${palette}-${theme}`, url: at(`palette=${palette}&theme=${theme}`), width: 1200, height, do: to(id) });

// Every palette, for the measuring: look.mjs measures the whole page, whatever the picture shows.
for (const palette of ["soft", "margin", "columns", "windows", "workbench", "quiet", "clay-cobalt", "slate-tangerine", "graphite-lime", "brick-sky", "kelp-amber", "moss-copper", "ink-lemon", "fjord-jade", "sandstone-carbon", "charcoal-signal"])
  for (const theme of ["light", "dark"]) plan.push({ name: `all-${theme}-${palette}`, url: at(`palette=${palette}&theme=${theme}`), width: 1200, height: 900, scale: 1, do: async (p) => { await p.getByRole("form", { name: "Plan a recipe" }).getByRole("button", { name: "Plan it" }).click(); await p.getByRole("grid", { name: "Orders" }).getByRole("checkbox").nth(2).click(); } });

// Using each part with real clicks and keys. A state is right when `ok` says so; the picture is for the eyes.
const ok = (is, what) => { if (!is) throw new Error(what); };
const focus = (p) => p.evaluate(() => { const e = document.activeElement; return e.getAttribute("aria-label") || e.name || e.id || e.textContent.slice(0, 60); });
const soft = at("palette=soft&theme=light"), dark = at("palette=soft&theme=dark"), tight = at("palette=workbench&theme=light"), rtl = at("palette=quiet&theme=light&dir=rtl");
const box = (p, name) => p.getByRole("combobox", { name, exact: true });
const use = (name, url, id, run, more = {}) => plan.push({ name: `use-${name}`, url, width: 1200, height: 900, do: async (p) => { if (id) await to(id)(p); await run(p); }, ...more });

use("combobox", soft, "picking", async (p) => {
  const c = box(p, "Next stop");
  await c.focus(); ok(await c.getAttribute("aria-expanded") === "false", "focus alone must not open it");
  await c.pressSequentially("مرسي"); // written with ي, the name has ى
  ok(await p.getByRole("option").count() === 1, "Arabic: ي should find ى");
  ok(await c.getAttribute("aria-activedescendant") === null, "not pointed at before an arrow is used");
  await p.keyboard.press("Enter"); ok(await c.inputValue() === "مرسى مطروح", "Enter should take the match");
  ok(await p.getByRole("option").count() === 0, "and close the list");
  await c.fill("kobenhavn"); await p.keyboard.press("Escape"); ok(await p.getByRole("option").count() === 0, "Escape closes the list");
  await c.fill("copen"); await p.keyboard.press("Tab"); ok(await c.inputValue() === "København", "the only match is meant when you leave");
  await c.fill("Atlantis"); await p.keyboard.press("Tab"); ok(await c.getAttribute("aria-invalid") === "true" && await c.inputValue() === "Atlantis", "unknown: say so, keep the text");
  await c.fill(""); await p.keyboard.press("Alt+ArrowDown"); await p.keyboard.press("ArrowDown"); await p.keyboard.press("ArrowDown");
  ok(await p.locator(`#${CSS_(await c.getAttribute("aria-activedescendant"))}`).textContent().then((t) => t.startsWith("Amsterdam")), "the second should be pointed at");
  await p.keyboard.press("End"); await p.keyboard.press("ArrowUp"); await p.keyboard.press("ArrowUp"); await p.keyboard.press("ArrowUp");
  ok(await p.getByRole("option", { name: /Sydney/ }).getAttribute("aria-disabled") === "true", "off"); await p.keyboard.press("Enter"); ok(await c.inputValue() === "", "what is off can't be taken");
});
use("combobox-chosen", dark, "picking", async (p) => { await box(p, "City").click(); ok(await p.getByRole("option", { name: /Cairo/ }).getAttribute("aria-selected") === "true", "the chosen one has the tick"); });
for (const theme of ["light", "dark"]) {
  const weak = at(`palette=clay-cobalt&theme=${theme}`); // where the quiet grey is faintest
  use(`open-list-${theme}`, weak, "picking", async (p) => { await box(p, "City").click(); await p.getByRole("option", { name: /Barcelona/ }).hover(); });
  use(`open-range-${theme}`, weak, "dates", async (p) => { await p.getByRole("button", { name: "Change the dates" }).click(); await p.getByRole("grid", { name: "April 2026" }).waitFor(); });
}
use("multi", soft, "picking", async (p) => {
  const c = box(p, "Tags"); await c.click(); await p.getByRole("option", { name: "Bread", exact: true }).click();
  ok(await p.getByRole("option").count() > 3, "the list stays open"); ok(await p.getByRole("button", { name: "Remove Bread" }).first().isVisible(), "chip");
  await c.pressSequentially("Picnic"); await p.keyboard.press("Enter"); ok(await p.getByRole("button", { name: "Remove Picnic" }).isVisible(), "created");
  await p.keyboard.press("Backspace"); ok(await p.getByRole("button", { name: "Remove Picnic" }).count() === 0, "Backspace in the empty box takes the last");
  await p.keyboard.press("Escape"); await p.getByRole("button", { name: "Remove Soup" }).click(); await p.waitForTimeout(50); ok((await focus(p)).startsWith("Remove"), `focus should go to the next chip, not ${await focus(p)}`);
  await c.click(); await c.pressSequentially("so");
});
use("multi-full", tight, "picking", async (p) => { await box(p, "Front page").click(); ok(await p.getByRole("option", { name: /Soup/ }).getAttribute("aria-disabled") === "true", "full"); });
use("pick-failed", dark, "picking", async (p) => { await box(p, "Station").click(); await p.getByRole("alert").getByText("didn’t load").waitFor(); });
use("date-input", soft, "dates", async (p) => {
  const g = p.getByRole("group", { name: "Date of birth" });
  await g.getByLabel("Year").fill("2027"); ok((await g.getByRole("alert").textContent()).includes("must be in the past"), "future birthday");
  await g.getByLabel("Year").fill("٢٠٠٧"); ok(await g.getByRole("alert").count() === 0, "Arabic digits are fine");
  await g.getByLabel("Day").fill("31"); await g.getByLabel("Month").fill("june"); ok((await g.getByRole("alert").textContent()).includes("real date"), "31 June"); ok(await g.getByLabel("Day").getAttribute("aria-invalid") === "true", "on the day");
});
use("date-picker", soft, "dates", async (p) => {
  const c = p.getByLabel("Day of the visit", { exact: true });
  for (const [typed, want] of [["24 mar", "24 March 2026"], ["1/4/26", "1 April 2026"], ["2026-05-05", "5 May 2026"], ["Apr 7th, 2026", "7 April 2026"], ["tomorrow", null], ["12/3/26", "12 March 2026"]]) { await c.fill(typed); await c.blur(); if (want) ok(await c.inputValue() === want, `${typed} gave ${await c.inputValue()}`); else ok((await p.locator("#dates [role=alert]").allTextContents()).join().includes("13 March 2026 can’t"), "Friday is off"); }
  await c.fill("31 feb"); await c.blur(); ok((await p.locator("#dates [role=alert]").allTextContents()).join().includes("“31 feb” isn’t a date") && await c.inputValue() === "31 feb", "keeps it and says why");
  await c.fill("1 jan 2026"); await c.blur(); ok((await p.locator("#dates [role=alert]").allTextContents()).join().includes("must be today or later"), "too early");
  await c.fill("18 march"); await c.blur();
  await p.getByRole("button", { name: "Change the date, 18 March 2026" }).click(); const day = () => p.evaluate(() => document.activeElement.dataset.day); ok(await day() === "2026-03-18", `opens on the chosen day, not ${await focus(p)}`);
  await p.keyboard.press("ArrowRight"); await p.keyboard.press("ArrowDown"); ok(await day() === "2026-03-26", "a day and a week");
  await p.keyboard.press("Home"); ok(await day() === "2026-03-23", "start of the week"); await p.keyboard.press("PageDown"); ok(await day() === "2026-04-23", "a month");
  await p.keyboard.press("Shift+PageUp"); ok(await day() === "2026-03-12", "stops at the first allowed day");
  await p.keyboard.press("ArrowRight"); await p.keyboard.press("Enter"); ok(await p.getByRole("grid", { name: "March 2026" }).isVisible(), "an off day can't be taken");
  await p.keyboard.press("ArrowRight"); await p.keyboard.press("Enter"); await p.getByRole("grid", { name: "March 2026" }).waitFor({ state: "detached" }); ok(await c.inputValue() === "14 March 2026", "taken"); await p.waitForFunction(() => document.activeElement.getAttribute("aria-label")?.startsWith("Change the date"));
  await p.keyboard.press("Enter");
});
use("date-arabic", soft, "dates", async (p) => { await p.locator("[lang=ar] button").click(); ok(await p.locator(".k-cal-pop").getAttribute("dir") === "rtl", "dir goes along"); await p.keyboard.press("ArrowLeft"); ok(await p.evaluate(() => document.activeElement.dataset.day) === "2026-03-19", "left is on in Arabic"); await p.keyboard.press("Escape"); const c = p.locator("[lang=ar] input"), v = await c.inputValue(); for (const t of [v, "١٩ مارس ٢٠٢٦"]) { await c.fill(t); await c.blur(); ok(await c.getAttribute("aria-invalid") === null, `reads what it wrote: ${t}`); } ok((await c.inputValue()).includes("١٩"), "and what is typed in Arabic"); await p.locator("[lang=ar] button").click(); });
use("date-range", dark, "dates", async (p) => {
  await p.getByRole("button", { name: "Change the dates" }).click(); const d = (x) => p.locator(`[data-day="${x}"]`);
  await d("2026-03-20").click(); await p.getByText("Now the last day").waitFor(); ok(await d("2026-04-08").isVisible(), "the months stay"); await d("2026-04-08").hover(); ok(await d("2026-04-01").locator("..").getAttribute("data-in") === "", "the band goes along with the pointer");
  await d("2026-04-08").click(); await p.getByText("20 days").waitFor(); ok(await p.getByLabel("Last night").inputValue() === "8 April 2026", "typed box follows"); await p.mouse.move(5, 5);
});
use("date-range-typed", soft, "dates", async (p) => { await p.getByLabel("Last night").fill("20 mar"); await p.getByLabel("Last night").blur(); await p.getByText("“Last night” must be 26 March 2026 or later").waitFor(); });
use("form", soft, "forms", async (p) => {
  const f = p.getByRole("form", { name: "Plan a recipe" }); await f.getByRole("button", { name: "Plan it" }).click();
  const s = f.getByRole("region", { name: "There is a problem" }); await s.waitFor(); ok(await s.evaluate((e) => e === document.activeElement), "the summary takes the focus"); ok(await s.getByRole("link").count() === 4, "four things");
  await s.getByRole("link", { name: "Enter an email address" }).click(); ok(await focus(p) === "mail", `link to the field, not ${await focus(p)}`);
  await p.keyboard.type("ana@"); ok(await f.getByLabel("Your email").getAttribute("aria-invalid") === "true", "still wrong"); await p.keyboard.type("example.com"); ok(await f.getByLabel("Your email").getAttribute("aria-invalid") === null, "gone at the letter that makes it right"); ok(await s.locator("[data-fixed]").count() === 1, "and ticked above");
  await s.getByRole("link", { name: "Say who can see it" }).click(); ok(await focus(p) === "Everybody", `first choice, not ${await focus(p)}`);
  await f.getByLabel("Goes online", { exact: true }).fill("1 jan 2020"); await f.getByRole("button", { name: "Plan it" }).click(); await s.getByRole("link", { name: "Goes online must be today or later" }).waitFor(); ok(await f.getByRole("alert").filter({ hasText: "must be today or later" }).count() === 1, "the same words at the field");
}, { height: 1000 });
use("form-server", dark, "forms", async (p) => {
  const f = p.getByRole("form", { name: "Plan a recipe" }); await f.getByLabel("Name of the recipe").fill("Fail"); await f.getByLabel("Your email").fill("ana@example.com"); await f.getByLabel("Goes online", { exact: true }).fill("20 mar"); await f.getByRole("radio", { name: "Everybody" }).click();
  await f.getByRole("button", { name: "Plan it" }).click(); await f.getByRole("button", { name: "Sending" }).waitFor(); await f.getByText("The site didn’t answer").waitFor(); ok(await f.getByLabel("Name of the recipe").inputValue() === "Fail", "nothing is lost");
  await f.getByLabel("Name of the recipe").fill("Soup"); await p.keyboard.press("Enter"); await f.getByRole("link", { name: "There is already a recipe" }).waitFor();
}, { height: 1000 });
use("count", soft, "forms", async (p) => { const c = p.getByLabel("Short text"); await c.fill("👩‍🍳".repeat(5)); ok((await p.locator(".k-left").first().textContent()).includes("Up to 100"), "quiet far from the limit"); await c.fill("👩‍🍳".repeat(101)); ok((await p.locator(".k-left").first().textContent()).includes("1 character too many"), "one emoji is one character"); ok((await c.inputValue()).length > 300, "never cut"); });
use("upload", soft, null, async (p) => {
  const it = p.getByRole("region", { name: "File drop with its uploads" }); await it.scrollIntoViewIfNeeded(); const file = (name, mimeType = "image/png", n = 2_000_000) => ({ name, mimeType, buffer: Buffer.alloc(n, 1) });
  await it.locator("input[type=file]").setInputFiles([file("a.png"), file("b.png"), file("c.png"), file("d.png"), file("e.txt", "text/plain"), file("empty.png", "image/png", 0)]);
  const step = (n, f, x) => p.evaluate(([n, f, x]) => window.uploads[n][f](x), [n, f, x]);
  await it.getByText("Waiting, 2.0 MB").waitFor(); ok(await it.getByRole("progressbar").count() === 3, "three at once"); await it.getByText("It must be an image").waitFor(); await it.getByText("It is empty").waitFor();
  await step("a.png", "part", 0.5); await it.getByText("50% of 2.0 MB").waitFor(); await step("a.png", "done"); await it.getByRole("progressbar", { name: "d.png" }).waitFor();
  await step("b.png", "fail", "The connection broke"); await it.getByRole("button", { name: "Try b.png again" }).click(); await it.getByRole("progressbar", { name: "b.png" }).waitFor();
  await it.getByRole("button", { name: "Cancel c.png" }).click(); ok(await it.getByText("c.png").count() === 0, "cancelled"); await p.waitForTimeout(50); ok(/^(Cancel|Remove) /.test(await focus(p)), `focus goes on, not ${await focus(p)}`); await step("d.png", "part", 0.8);
});
use("steps", soft, null, async (p) => { const s = p.getByRole("navigation", { name: "Publish a recipe" }); await s.scrollIntoViewIfNeeded(); ok(await s.getByRole("button", { name: /Check and publish/ }).count() === 0, "nobody jumps ahead"); await s.getByRole("button", { name: /What you need/ }).click(); ok((await s.locator("[aria-current=step]").textContent()).includes("What you need"), "back"); await p.getByRole("button", { name: "Next: The steps" }).click(); await p.getByRole("button", { name: "Next: Check and publish" }).click(); await p.getByRole("button", { name: "Publish", exact: true }).waitFor(); });

const cell = (p) => p.evaluate(() => { const c = document.activeElement.closest("[data-cell]"); return c ? `${[...c.closest("table").querySelectorAll("tr[data-line]")].indexOf(c.parentElement)},${[...c.parentElement.querySelectorAll("[data-cell]")].indexOf(c)}` : document.activeElement.tagName; });
use("grid", soft, "grids", async (p) => {
  const g = p.getByRole("grid", { name: "Orders" }), first = () => g.locator("tbody tr").first().textContent(), on = () => g.locator("tr[aria-selected=true]").count();
  ok(await g.locator("[tabindex='0']").count() === 1, "one stop for Tab");
  await p.getByRole("button", { name: "Columns" }).first().focus(); await p.keyboard.press("Tab"); ok(await cell(p) === "0,0", `Tab goes in, at ${await cell(p)}`);
  for (const [k, want] of [["ArrowDown", "1,0"], ["ArrowRight", "1,1"], ["End", "1,8"], ["Home", "1,0"], ["Control+End", "40,8"], ["Control+Home", "0,0"], ["PageDown", null], ["Control+Home", "0,0"], ["ArrowRight", "0,1"], ["ArrowRight", "0,2"]]) { await p.keyboard.press(k); if (want) ok(await cell(p) === want, `${k}: ${await cell(p)}, not ${want}`); }
  const head = g.getByRole("columnheader", { name: "Price, EGP" }), b = head.getByRole("button");
  await b.click(); ok(await head.getAttribute("aria-sort") === "descending", "numbers start with the largest"); const top = await first(); await b.click(); ok(await head.getAttribute("aria-sort") === "ascending" && await first() !== top, "then the smallest"); await b.click(); ok(await head.getAttribute("aria-sort") === null && (await first()).includes("B-1041"), "then as it came");
  await g.getByRole("button", { name: "Paid" }).click(); ok(!(await first()).includes("Not yet"), "empty ones stay at the end"); await g.getByRole("button", { name: "Paid" }).click(); ok(!(await first()).includes("Not yet"), "both ways"); await g.getByRole("button", { name: "Paid" }).click();
  const box = (n) => g.locator("tbody tr").nth(n).getByRole("checkbox"); await box(1).click(); await box(4).click({ modifiers: ["Shift"] }); ok(await on() === 4, `Shift takes the stretch: ${await on()}`);
  ok(await g.getByRole("checkbox", { name: /Select all/ }).getAttribute("aria-checked") === "mixed", "some: neither on nor off"); await p.keyboard.press("Shift+ArrowDown"); ok(await on() === 5, "Shift+Down adds"); await p.keyboard.press("Shift+ArrowUp"); ok(await on() === 4, "and back"); await p.keyboard.press("Control+a"); ok(await on() === 40, "all"); await p.keyboard.press("Escape"); ok(await on() === 0, "none");
  await p.keyboard.press("ArrowRight"); await p.keyboard.press("Shift+Space"); ok(await on() === 1, "Shift+Space"); await p.keyboard.press("Enter"); await p.getByText("Opened B-1045").waitFor(); await box(6).click();
});
use("grid-delete", dark, "grids", async (p) => {
  const g = p.getByRole("grid", { name: "Orders" }); await g.getByRole("button", { name: /Actions for .*B-1043/ }).click(); await p.getByRole("menuitem", { name: "Delete" }).click(); await p.waitForTimeout(400); ok(await cell(p) === "3,8", `the focus goes on to the row in its place: ${await cell(p)}`); ok(await g.locator("tbody tr").count() === 39, "gone"); await p.getByRole("button", { name: "Undo", exact: true }).click(); ok(await g.locator("tbody tr").count() === 40, "back");
  await g.locator("tbody td").nth(1).click(); await p.mouse.click(20, 400); await p.getByRole("button", { name: "Undo", exact: true }).waitFor({ state: "detached" }).catch(() => {}); ok(await cell(p) === "BODY", `who left isn't fetched back: ${await cell(p)}`);
  await g.locator("tbody tr").nth(0).getByRole("checkbox").click(); await p.getByRole("button", { name: "Delete", exact: true }).click(); await p.waitForTimeout(300); ok((await cell(p)).startsWith("1,"), `after deleting the chosen: ${await cell(p)}`);
  await g.getByRole("button", { name: /Actions for .*B-1045/ }).click(); await p.getByRole("menuitem", { name: "Rename" }).waitFor();
});
use("grid-columns", soft, "grids", async (p) => {
  const g = p.getByRole("grid", { name: "Orders" }), wide = (n) => g.locator("thead th").nth(n).evaluate((e) => Math.round(e.getBoundingClientRect().width)); const was = await wide(3), sum = await g.evaluate((e) => e.offsetWidth);
  const e = await g.locator("thead th").nth(3).locator(".k-grid-edge").boundingBox(); await p.mouse.move(e.x + 6, e.y + 10); await p.mouse.down(); await p.mouse.move(e.x + 66, e.y + 10, { steps: 4 }); await p.mouse.up(); ok(await wide(3) === was + 60, `dragged: ${was} to ${await wide(3)}`); ok(await g.locator("[aria-sort]").count() === 0, "dragging doesn't sort");
  await g.getByRole("button", { name: "For", exact: true }).focus(); await p.keyboard.press("Shift+ArrowLeft"); ok(await wide(3) === was + 44, "by key"); await g.locator("thead th").nth(3).locator(".k-grid-edge").dblclick(); ok(await wide(3) < was + 20, `fits its text: ${await wide(3)}`);
  await p.getByRole("button", { name: "Columns" }).first().click(); await p.getByRole("checkbox", { name: "Order" }).click(); ok(await g.getByRole("columnheader", { name: "Order" }).count() === 0, "hidden"); ok(await g.evaluate((x) => x.offsetWidth) === sum, "still as wide as its place"); await p.waitForTimeout(200);
});
use("grid-find", soft, "grids", async (p) => { await p.getByRole("searchbox", { name: "Find an order" }).fill("nothing like it"); await p.getByText("No order with “nothing like it”").waitFor(); });
use("grid-narrow", dark, null, async (p) => { const g = p.getByRole("grid", { name: "Orders" }); await g.scrollIntoViewIfNeeded(); await g.evaluate((e) => { e.parentElement.scrollLeft = 160; e.parentElement.scrollTop = 200; scrollBy(0, 200); }); await p.waitForTimeout(100); ok(await g.locator("thead th").nth(1).evaluate((e) => e.getBoundingClientRect().left < 120), "the first column stays"); }, { width: 420, height: 800 });
for (const [n, name] of [["Empty", "empty"], ["Failed", "failed"]]) use(`grid-${name}`, tight, null, async (p) => { const it = p.getByRole("region", { name: "Data grid: loading, empty, failed" }); await it.scrollIntoViewIfNeeded(); await p.getByRole("radio", { name: n }).click(); });
use("tree", soft, null, async (p) => {
  const t = p.getByRole("tree"); await t.scrollIntoViewIfNeeded(); const now = () => p.evaluate(() => document.activeElement.querySelector(".k-cut")?.textContent ?? document.activeElement.textContent); const at = async (k, want) => { await p.keyboard.press(k); ok(await now() === want, `${k}: ${await now()}, not ${want}`); };
  await t.getByRole("treeitem", { name: /Rye/ }).focus(); await at("ArrowLeft", "Bread"); await at("ArrowLeft", "Bread"); ok(await t.getByRole("treeitem", { name: "Bread" }).getAttribute("aria-expanded") === "false", "closed"); await at("ArrowRight", "Bread"); await at("ArrowRight", "Rye, two days.md"); await at("End", "Read me first.md"); await at("Home", "Bread"); await at("r", "Rye, two days.md"); await at("r", "Read me first.md"); await p.waitForTimeout(750); await p.evaluate(() => document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key: "خ", bubbles: true, cancelable: true }))); ok(await now() === "خبز بلدي.md", "an Arabic letter jumps too"); await p.waitForTimeout(750);
  ok(await t.locator("[aria-selected=true]").count() === 1 && (await t.locator("[aria-selected=true]").textContent()).includes("Rye"), "moving doesn't choose");
  await at("f", "From the old site"); await p.keyboard.press("ArrowRight"); await p.keyboard.press("ArrowDown"); ok(await now() === "Loading", `loading is a line: ${await now()}`); await t.getByText("Lentil soup.html").waitFor(); ok(await p.evaluate(() => document.activeElement.role) === "treeitem", "the focus survives the loading line");
  await t.getByText("Shared drive").click(); await t.getByText("It didn’t load.").waitFor(); await t.getByText("It didn’t load.").click(); await t.getByText("Price list.csv").waitFor(); ok(await t.locator("[tabindex='0']").count() === 1, "one stop");
});
use("undo", soft, null, async (p) => {
  const it = p.getByRole("region", { name: "Undo history", exact: true }), text = () => it.locator("p[dir]").textContent(); await it.scrollIntoViewIfNeeded(); await it.getByRole("button", { name: "Add Lemon" }).click(); await it.getByRole("button", { name: "Add Salt" }).click(); await it.getByRole("button", { name: "Remove the last" }).click();
  await p.keyboard.press("Control+z"); ok((await text()).endsWith("Salt"), "Ctrl+Z"); await p.keyboard.press("Control+z"); ok((await text()).endsWith("Lemon"), "twice"); await p.keyboard.press("Control+Shift+Z"); ok((await text()).endsWith("Salt"), "Ctrl+Shift+Z"); await p.keyboard.press("Control+z"); await p.keyboard.press("Control+y"); ok((await text()).endsWith("Salt"), "Ctrl+Y");
  await it.getByRole("button", { name: /^The recipe as it was/ }).click(); ok(await text() === "Lentils, Onion, Cumin", "to the beginning"); await it.locator("ol button", { hasText: "Add Lemon" }).click(); ok((await text()).endsWith("Lemon"), "and on again"); await p.mouse.move(5, 5);
});
use("undo-new", soft, null, async (p) => { const it = p.getByRole("region", { name: "Undo history", exact: true }); await it.scrollIntoViewIfNeeded(); await it.getByRole("button", { name: "Add Lemon" }).click(); await p.keyboard.press("Control+z"); await it.getByRole("button", { name: "Add Salt" }).click(); ok(await it.locator("ol").getByText("Add Lemon").count() === 0 && await it.locator("ol li").count() === 2, "something new: what was undone goes"); });
for (const [id, height] of Object.entries(HIGH)) plan.push({ name: `rtl-${id}`, url: rtl, width: 1200, height, do: to(id) });
use("rtl-grid", rtl, "grids", async (p) => { const g = p.getByRole("grid", { name: "Orders" }); await g.locator("[tabindex='0']").focus(); await p.keyboard.press("ArrowLeft"); ok(await cell(p) === "0,1", "left goes on"); const w = () => g.locator("thead th").nth(3).evaluate((e) => e.offsetWidth), was = await w(), e = await g.locator("thead th").nth(3).locator(".k-grid-edge").boundingBox(); await p.mouse.move(e.x + 6, e.y + 10); await p.mouse.down(); await p.mouse.move(e.x - 34, e.y + 10, { steps: 4 }); await p.mouse.up(); ok(await w() === was + 40, `wider to the left: ${was} to ${await w()}`); });
use("narrow", soft, null, async (p) => { ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "no sideways scrolling"); await to("forms")(p); }, { width: 390, height: 2600 });
use("narrow-dates", soft, "dates", async (p) => { await p.getByRole("button", { name: "Change the dates" }).click(); ok(await p.getByRole("grid", { name: /2026/ }).count() === 1, "one month on a phone"); }, { width: 390, height: 844 });
use("still", soft, "picking", async (p) => { await p.emulateMedia({ reducedMotion: "reduce" }); await p.getByRole("button", { name: "Change the date" , exact: false }).first().click(); const t = await p.evaluate(() => [".k-tree-turn svg", ".k-ups [role=progressbar] div"].map((s) => getComputedStyle(document.querySelector(s)).transitionDuration).join()); ok(t === "0s,0s", `nothing moves: ${t}`); });
function CSS_(id) { return id.replace(/[^\w-]/g, "\\$&"); }

export default plan.filter((p) => !process.env.ONLY || process.env.ONLY.split(",").some((o) => p.name.includes(o)));
