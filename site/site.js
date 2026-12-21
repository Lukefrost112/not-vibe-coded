// The page being corrected, the copy buttons, and the piece of the kit. Everything can be read without this file.
const $ = (q, on = document) => on.querySelector(q);
const $$ = (q, on = document) => [...on.querySelectorAll(q)];
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = "cubic-bezier(.2, 0, 0, 1)";

/* ---------- Corrections ---------- */
{
  const spec = $("#spec"), sheet = $("#sheet"), marks = $("#marks"), why = $("#why"), all = $("#all"), then = $("#then"), again = $("#again");
  const first = why.textContent;
  const done = new Set();
  let queue = [];

  // What each mark is drawn round: the first of these that can be seen.
  const DRAWN = {
    colour: ["right", [".s-hero"]],
    letters: ["under", ["#a-letters", "#a-h"]],
    words: ["ring", ["#a-words"]],
    pills: ["ring", ["#a-pills"]],
    cards: ["over", ["#a-cards"]],
    emoji: ["ring", ["#a-emoji"]],
    boxes: ["ring", ["#a-boxes"]],
    centre: ["left", [".s-hero"]],
  };
  const TICK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.500 3.200 3.200L13 4.800"/></svg>';
  const fixes = $$("#fixes li").map((li, i) => {
    const id = li.dataset.fix, name = $("b", li).textContent, reason = $("span", li).textContent;
    const row = document.createElement("button");
    row.type = "button";
    row.innerHTML = `<span class="dot"><i>${i + 1}</i>${TICK}</span><span class="t"></span>`;
    $(".t", row).textContent = name;
    li.append(row);
    const mark = document.createElement("div");
    mark.className = "mark";
    mark.dataset.kind = DRAWN[id][0];
    mark.dataset.fix = id;
    mark.innerHTML = `<span class="dot">${i + 1}</span>`;
    marks.append(mark);
    const f = { id, name, reason, row, mark, n: i + 1 };
    row.addEventListener("click", (e) => press(f, e.detail > 0)); // by key the page stays, and so does the focus
    mark.addEventListener("click", () => press(f));
    // A line and its mark belong together: point at one and both answer.
    for (const [a, b] of [[row, mark], [mark, row]]) {
      a.addEventListener("pointerenter", () => b.toggleAttribute("data-lit", true));
      a.addEventListener("pointerleave", () => b.toggleAttribute("data-lit", false));
    }
    row.addEventListener("focus", () => mark.toggleAttribute("data-lit", row.matches(":focus-visible")));
    row.addEventListener("blur", () => mark.toggleAttribute("data-lit", false));
    return f;
  });

  const seen = (el) => el.checkVisibility({ visibilityProperty: true });
  const place = () => {
    const o = sheet.getBoundingClientRect();
    for (const f of fixes) {
      f.mark.hidden = done.has(f.id);
      const el = !f.mark.hidden && DRAWN[f.id][1].map((q) => $(q, spec)).find(seen);
      if (!el) continue;
      let { left: x, top: y, width: w, height: h } = el.getBoundingClientRect();
      const kind = DRAWN[f.id][0], tight = o.width < 640;
      if (kind === "ring") { const by = f.id === "boxes" ? 4 : 5; x -= by; y -= by; w += 2 * by; h += 2 * by; }
      if (kind === "left") { x += tight ? 6 : 14; y += 12; w = 9; h -= 32; }
      if (kind === "right") { x += w - (tight ? 15 : 23); y += 12; w = 9; h -= 32; }
      if (kind === "over") { const pad = parseFloat(getComputedStyle(el).paddingLeft); x += pad; w -= 2 * pad; y -= 12; h = 8; }
      if (kind === "under") h += 3;
      Object.assign(f.mark.style, { translate: `${x - o.left}px ${y - o.top}px`, width: `${w}px`, height: `${h}px` });
    }
  };

  const running = new Map();
  const parts = $$("[data-t]", spec);
  const measure = () => new Map(parts.filter(seen).map((el) => [el, { r: el.getBoundingClientRect(), size: parseFloat(getComputedStyle(el).fontSize) }]));
  /** A copy of something that goes, where it was, for as long as its way out takes. */
  const ghost = (el, r, frames, time) => {
    const g = el.cloneNode(true), o = spec.getBoundingClientRect();
    for (const e of [g, ...$$("[id]", g)]) e.removeAttribute("id");
    g.classList.add("ghost");
    g.removeAttribute("data-t");
    Object.assign(g.style, { left: `${r.left - o.left}px`, top: `${r.top - o.top}px`, width: `${r.width + 1}px` });
    spec.append(g);
    g.animate(frames, { fill: "both", ...time }).finished.catch(() => {}).then(() => g.remove());
    return g;
  };

  /** The page changes at once; the picture follows from wherever things are now. */
  const change = (edit) => {
    const quiet = still();
    const before = measure(), had = new Set(done);
    const emoji = quiet ? [] : $$("[data-emoji]", spec).filter(seen).map((el) => [el, el.getBoundingClientRect()]);
    const font = getComputedStyle(spec).fontFamily;
    const inks = quiet ? [] : $$(".s-tide > div > *", spec).map((el) => [el, getComputedStyle(el).color]);
    edit();
    const now = (id) => done.has(id) && !had.has(id);
    // Copies are made while the page still looks the old way.
    if (!quiet) {
      if (now("words")) for (const q of ["#a-h", "#a-p"]) {
        const el = $(q, spec), was = before.get(el), g = ghost(el, was.r, [{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: 340 });
        g.style.fontSize = `${was.size}px`;
        g.style.fontFamily = font;
        g.style.textAlign = getComputedStyle(el).textAlign;
        $(".old", g).animate([{ backgroundSize: "0 3px" }, { backgroundSize: "100% 3px" }], { duration: 200, easing: EASE, fill: "both" });
      }
      if (now("emoji")) for (const [el, r] of emoji) ghost(el, r, [{ opacity: 1, scale: 1 }, { opacity: 0, scale: 0.3 }], { duration: 180, easing: EASE });
      if (now("boxes")) for (const el of [$("#a-boxes"), ...$$(".s-tide", spec)]) {
        const g = document.createElement("i"), r = el.getBoundingClientRect(), o = spec.getBoundingClientRect();
        g.className = "gone-box";
        Object.assign(g.style, { left: `${r.left - o.left}px`, top: `${r.top - o.top}px`, width: `${r.width}px`, height: `${r.height}px` });
        $("#a-boxes").before(g);
        g.animate({ opacity: [1, 0] }, { duration: 220, fill: "both" }).finished.catch(() => {}).then(() => g.remove());
      }
      if (now("pills") && before.has($("#a-pills"))) ghost($("#a-pills"), before.get($("#a-pills")).r, [{ opacity: 1, clipPath: "inset(0 0 0 0)" }, { opacity: 1, clipPath: "inset(0 0 0 100%)" }], { duration: 220, easing: EASE });
    }
    spec.dataset.fixed = [...done].join(" ");
    for (const a of running.values()) a.cancel();
    running.clear();
    place();
    if (quiet) return;
    for (const [el, now2] of measure()) {
      const was = before.get(el);
      if (!was || (now("words") && el.matches("#a-h, #a-p"))) continue;
      const x = was.r.left - now2.r.left, y = was.r.top - now2.r.top, s = was.size / now2.size;
      if (Math.abs(x) + Math.abs(y) < 0.5 && s === 1) continue;
      running.set(el, el.animate([{ transform: `translate(${x}px, ${y}px) scale(${s})` }, { transform: "none" }], { duration: 300, easing: EASE }));
    }
    if (now("words")) {
      // The new line is written once the old one is struck out; small words just change.
      for (const el of $$("#a-h, #a-p", spec)) el.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 -2% 0 0)" }], { duration: 240, delay: 230, easing: EASE, fill: "backwards" });
      for (const el of $$(".s-link .new, .s-btns .new", spec)) el.animate({ opacity: [0, 1] }, { duration: 200 });
    }
    // White figures only once there's water behind them.
    if (now("cards")) for (const [el, ink] of inks) {
      const to = getComputedStyle(el).color;
      if (to !== ink) el.animate({ color: [ink, to] }, { duration: 100, delay: 130, fill: "backwards" });
    }
  };

  const tell = (f) => {
    why.innerHTML = "<b></b> <span></span>";
    $("b", why).textContent = `${f.name}.`;
    $("span", why).textContent = f.reason;
  };
  const show = () => {
    const left = fixes.length - done.size;
    for (const f of fixes) {
      f.row.toggleAttribute("data-done", done.has(f.id));
      f.row.setAttribute("aria-label", done.has(f.id) ? `${f.name}, corrected. Say why again` : `Correct ${f.n}: ${f.name}`);
    }
    const had = document.activeElement === all;
    all.hidden = !left;
    then.hidden = !!left;
    all.textContent = left === fixes.length ? "Fix all eight" : left === 1 ? "Fix the last one" : "Fix the rest";
    again.disabled = !done.size;
    if (had && !left) why.focus({ preventScroll: true });
  };
  const correct = (f) => {
    if (done.has(f.id)) return;
    change(() => done.add(f.id));
    show();
  };
  const press = (f, far) => {
    tell(f);
    if (done.has(f.id)) return;
    // On a phone the list is under the page: bring the place back first, then correct it.
    const at = f.mark.getBoundingClientRect();
    if (far && (at.top < 0 || at.bottom > innerHeight - 120) && innerWidth < 1080) {
      scrollBy({ top: at.top + Math.min(at.height, 200) / 2 - innerHeight * 0.36, behavior: still() ? "instant" : "smooth" });
      setTimeout(correct, still() ? 0 : 420, f);
    } else correct(f);
  };

  // All of them, one after the other, the water last.
  const ORDER = ["words", "letters", "emoji", "pills", "centre", "boxes", "colour", "cards"];
  const end = () => void (why.innerHTML = "<b>The same page.</b> Now it’s about one harbour, and the tide is the largest thing on it.");
  const next = () => {
    const f = queue.shift();
    if (!f) return;
    correct(f);
    if (queue.length) setTimeout(next, 170);
    else end();
  };
  all.addEventListener("click", () => {
    if (queue.length) return;
    queue = ORDER.map((id) => fixes.find((f) => f.id === id)).filter((f) => !done.has(f.id));
    if (still()) { change(() => queue.forEach((f) => done.add(f.id))); queue = []; show(); end(); } else next();
  });
  again.addEventListener("click", () => {
    queue = [];
    change(() => done.clear());
    show();
    why.textContent = first;
    all.focus({ preventScroll: true });
  });

  show();
  place();
  new ResizeObserver(place).observe(sheet);
  document.fonts.ready.then(place);
  document.fonts.addEventListener("loadingdone", place);
  document.fonts.load('700 62px "Hanken Grotesk"').catch(() => {});
}

/* ---------- Copy ---------- */
for (const cmd of $$(".cmd")) {
  const code = $("code", cmd), b = document.createElement("button");
  b.type = "button";
  b.textContent = "Copy";
  b.setAttribute("aria-label", `Copy ${code.textContent}`);
  let back;
  b.addEventListener("click", async () => {
    let word = "Copied";
    try { await navigator.clipboard.writeText(code.textContent); }
    catch { getSelection().selectAllChildren(code); word = "Selected"; }
    b.textContent = word;
    b.setAttribute("aria-label", word);
    clearTimeout(back);
    back = setTimeout(() => { b.textContent = "Copy"; b.setAttribute("aria-label", `Copy ${code.textContent}`); }, 1800);
  });
  cmd.append(b);
}

/* ---------- The piece of the kit ---------- */
{
  const piece = $("#piece"), ask = $("#ask"), answered = $("#answered");
  $("#swatches").addEventListener("change", (e) => {
    piece.dataset.palette = e.target.value;
    $("#palette-name").textContent = e.target.getAttribute("aria-label");
  });
  const pick = (b) => {
    ask.hidden = true;
    answered.hidden = false;
    $("p", answered).textContent = `You said: ${$(".k-grow", b).textContent}.`;
    $("p", answered).focus({ preventScroll: true });
  };
  for (const b of $$(".k-choices button", ask)) b.addEventListener("click", () => pick(b));
  ask.addEventListener("keydown", (e) => { const b = $$(".k-choices button", ask)[+e.key - 1]; if (b && !e.ctrlKey && !e.metaKey && !e.altKey) pick(b); });
  $("button", answered).addEventListener("click", () => { answered.hidden = true; ask.hidden = false; $("button", ask).focus({ preventScroll: true }); });

  const seg = $(".k-seg", piece), mark = $("[data-mark]", seg), dark = matchMedia("(prefers-color-scheme: dark)");
  const theme = (to) => {
    piece.dataset.theme = to;
    for (const b of $$("button", seg)) {
      const on = b.dataset.to === to;
      b.dataset.state = on ? "on" : "off";
      b.setAttribute("aria-pressed", on);
      if (on) { mark.style.setProperty("--x", `${b.offsetLeft - 3}px`); mark.style.setProperty("--w", `${b.offsetWidth}px`); }
    }
  };
  theme(dark.matches ? "dark" : "light");
  dark.addEventListener("change", () => theme(dark.matches ? "dark" : "light"));
  new ResizeObserver(() => theme(piece.dataset.theme)).observe(seg);
  for (const b of $$("button", seg)) b.addEventListener("click", () => theme(b.dataset.to));

  const sw = $(".k-switch", piece);
  sw.addEventListener("click", () => {
    const on = sw.dataset.state !== "checked";
    sw.dataset.state = on ? "checked" : "unchecked";
    sw.setAttribute("aria-checked", on);
    piece.toggleAttribute("data-square", !on);
  });
}

/* ---------- The gate: each big word is measured in your window ---------- */
{
  const pairs = [["#tall", "#dim"], ["#sixty", "#sixty-dim"], ["#yours", "#yours-dim"]].map(([w, d]) => [$(w), $(d)]).filter(([w, d]) => w && d);
  const narrow = matchMedia("(max-aspect-ratio: 4 / 5)");
  const mark = () => {
    for (const [word, say] of pairs) {
      const r = word.getBoundingClientRect(), o = say.offsetParent.getBoundingClientRect();
      const em = parseFloat(getComputedStyle(word).fontSize);
      $("b", say).textContent = `${Math.round((r.height / innerHeight) * 100)}%`;
      // Beside the top of the word, past its red line; in a tall, narrow window, above it.
      if (narrow.matches) {
        say.style.setProperty("--x", `${Math.min(r.right, innerWidth - 8) - o.left - say.offsetWidth}px`);
        say.style.setProperty("--y", `${r.top - o.top - 0.04 * em - say.offsetHeight - 6}px`);
      } else {
        const g = parseFloat(word.style.getPropertyValue("--grow")) || 1; // the red line grows with the word
        say.style.setProperty("--x", `${r.right - o.left + (0.06 * em + 10) * g + 4}px`);
        // Never on the barrier: when the word's top comes near it, the measure moves up over the bar.
        // (The arm's line, not the pole: the pole swings down once when the page opens.)
        const line = word.id === "tall" && $(".gate .arm")?.getBoundingClientRect(), bar = line && line.top - 14;
        const top = line && r.top > bar - say.offsetHeight - 12 ? bar - say.offsetHeight - 12 : r.top;
        say.style.setProperty("--y", `${top - o.top}px`);
      }
    }
  };
  mark();
  new ResizeObserver(mark).observe(document.body);
  document.fonts.ready.then(mark);

  /* Scrolling raises the bar from 30% to 78% of the window while the first screen is held, and the word grows to clear it,
     measured as it goes. Wide windows only (on a phone the word already fills the width), and only with motion welcome. */
  const pin = $(".pin"), gate = $(".gate"), word = $("#tall"), label = $(".arm-say b");
  const wide = matchMedia("(min-aspect-ratio: 4 / 5) and (prefers-reduced-motion: no-preference)");
  if (pin && gate && word && label) {
    let asked = false, rest = 0;
    const draw = () => {
      asked = false;
      if (!wide.matches) { document.documentElement.classList.remove("rising"); pin.style.height = ""; gate.style.removeProperty("--rise"); word.style.removeProperty("--grow"); label.textContent = "30%"; mark(); return; }
      document.documentElement.classList.add("rising");
      pin.style.height = `${gate.offsetHeight + innerHeight}px`;
      // The word grows from its bottom right, behind the barrier, as a person stands behind a height bar.
      if (!rest) { word.style.removeProperty("--grow"); rest = { h: word.getBoundingClientRect().height / innerHeight }; }
      const rise = Math.min(1, Math.max(0, (scrollY - pin.offsetTop) / (innerHeight * 0.85))), bar = 0.3 + 0.46 * rise;
      gate.style.setProperty("--rise", rise.toFixed(4));
      gate.style.setProperty("--bar", bar.toFixed(4));
      word.style.setProperty("--grow", Math.max(1, (bar + 0.12) / rest.h).toFixed(4));
      label.textContent = `${Math.round(bar * 100)}%`;
      mark();
    };
    addEventListener("scroll", () => { if (!asked) { asked = true; requestAnimationFrame(draw); } }, { passive: true });
    addEventListener("resize", () => { rest = 0; draw(); });
    wide.addEventListener("change", () => { rest = 0; draw(); });
    document.fonts.ready.then(() => { rest = 0; draw(); });
    draw();
  }
}
