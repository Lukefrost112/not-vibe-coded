// The motion of the page, all of it tied to where you have scrolled: one passive listener, one frame at a time, transforms and opacity only.
// Without this file the page is complete and still; with reduced motion each step shows its finished state, without travel.
const $ = (q, on = document) => on.querySelector(q);
const $$ = (q, on = document) => [...on.querySelectorAll(q)];
const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
let still = reduce.matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const io = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// Write a style only when it changes.
const memo = new WeakMap();
const put = (el, tf, op) => {
  if (!el) return;
  let c = memo.get(el);
  if (!c) memo.set(el, (c = {}));
  if (tf !== undefined && tf !== c.tf) { el.style.transform = tf; c.tf = tf; }
  if (op !== undefined) { const o = op.toFixed(3); if (o !== c.op) { el.style.opacity = o; c.op = o; } }
};
const text = (el, s) => { if (el && el.textContent !== s) el.textContent = s; };
// A pen line that draws itself. The ring is stretched to what it circles and its stroke keeps its width, so its dashes are in
// pixels: measure its length as drawn (from the layout size, which no transform changes), then move the dash.
const pens = new WeakMap();
const measurePen = (path) => {
  const svg = path.ownerSVGElement, vb = svg.viewBox.baseVal, sx = svg.clientWidth / vb.width, sy = svg.clientHeight / vb.height;
  const n = path.getTotalLength();
  let L = 0, prev = null;
  for (let i = 0; i <= 80; i++) {
    const p = path.getPointAtLength((n * i) / 80), q = { x: p.x * sx, y: p.y * sy };
    if (prev) L += Math.hypot(q.x - prev.x, q.y - prev.y);
    prev = q;
  }
  L = Math.ceil(L * 1.05 + 4);
  pens.set(path, { L, o: null });
  path.style.strokeDasharray = `${L} ${L}`;
};
const pen = (path, d) => {
  const p = pens.get(path);
  if (!p) return;
  const o = (p.L * (1 - d)).toFixed(1);
  if (o !== p.o) { path.style.strokeDashoffset = o; p.o = o; }
};

// The day's tide of the made-up harbour, the same numbers as on the sheet: high and low water, cosine between them.
const EX = [[-4.4, 1.0], [1.8, 4.6], [7.917, 1.1], [14.2, 4.8], [20.35, 0.9], [26.5, 4.7]];
const tide = (t) => {
  for (let i = 0; i < EX.length - 1; i++) {
    const [t0, a] = EX[i], [t1, b] = EX[i + 1];
    if (t >= t0 && t <= t1) return (a + b) / 2 - ((b - a) / 2) * Math.cos((Math.PI * (t - t0)) / (t1 - t0));
  }
  return 0;
};
const SILL = 3.6, TOP = 5.6; // metres: deep enough above the sill; the top of the chart

let vh = innerHeight, vw = innerWidth, phone = vw < 900;
const parts = [];

/* ---------- The story: one sheet, remade step by step while it is held ---------- */
{
  const story = $("#story"), sheets = $("#sheets"), morph = $("#morph"), front = $(".sheet.front", sheets);
  const steps = $$(".step", story).slice(1);
  const q = (s) => $(s, morph), qa = (s) => $$(s, morph);
  // The AI-made page comes back behind the finished one at the end: a copy of how the sheet started.
  const first = morph.cloneNode(true);
  first.removeAttribute("id");
  for (const e of $$("[id]", first)) e.removeAttribute("id");
  for (const e of $$("[data-thing]", first)) e.removeAttribute("data-thing");
  for (const e of $$(".ring, .pen-note, .m-marker, .gate-line, .bracket, .stamp", first)) e.remove();
  first.classList.add("first");
  sheets.insertBefore(first, morph);
  put(first, undefined, 0);

  const el = {
    paper: q(".m-paper"), harbour: q(".m-harbour"), linksB: q(".m-links-before"), linksA: q(".m-links-after"),
    pill: q(".m-pill"), hBefore: q(".m-h-before"), hSerif: q(".m-h-serif"), hPlain: q(".m-h-plain"), strike: q(".m-strike"),
    pBefore: q(".m-p-before"), btns: q(".m-btns"), fills: qa(".m-fill"), shadows: qa(".m-shadow"), cards: qa(".m-card"), monos: qa(".m-mono"),
    flys: qa("[data-fly]").sort((a, b) => a.dataset.fly - b.dataset.fly),
    grey: q(".m-grey"), greyTimes: q(".m-grey .m-times"), sea: q(".m-sea"), caps: q(".m-sea .caps"), deep: q(".m-deep"),
    hAfter: q(".m-h-after"), pAfter: q(".m-p-after"), bAfter: q(".m-b-after"),
    marker: $("#marker"), dot: $("#marker-dot"), chip: $("#marker-chip"),
    gate: $("#gate-line"), bracket: $("#bracket"), n: $("#bracket-n"), stamp: $("#stamp"), anno: $("#anno"),
    tagA: $("#tag-after"), tagB: $("#tag-before"), rail: $("#rail"), bar: $("#rail-bar"), railItems: $$("#rail li"),
    words: $$("#words span"),
  };
  const rings = ["pill", "h", "btn", "label", "cards"].map((k) => ({ ring: q(`.ring.r-${k}`), path: q(`.ring.r-${k} path`), note: q(`.pen-note.r-${k}`) }));
  const DEPTH = [1.0, 1.4, 0.8, 1.2, 1.6, 0.9];
  // At rest: the finished page in front (A), the AI-made one behind it (M). The story ends where it began.
  const A = { x: -9, y: 9, s: 0.86 }, M = { x: 15, y: -13, r: 4, s: 0.86 };
  const name = q(".m-name"), logo = q(".m-logo");

  let tops = [], G = {};
  const measure = () => {
    tops = steps.map((s) => s.getBoundingClientRect().top + scrollY);
    const page = $(".page", morph), W = page.offsetWidth, H = page.offsetHeight, SW = sheets.offsetWidth, SH = sheets.offsetHeight;
    const cx = SW / 2, cy = SH * (phone ? 0.5 : 0.47);
    G = { W, H, seaTop: el.sea.offsetTop, seaH: el.sea.offsetHeight, chipW: el.chip.offsetWidth };
    G.share = G.seaH / H;
    // Where the words go: into the middle of the tide.
    G.words = el.words.map((w) => ({ dx: cx - (w.offsetLeft + w.offsetWidth / 2), dy: cy - H / 2 + G.seaTop + G.seaH * 0.55 - (w.offsetTop + w.offsetHeight / 2), d: +w.dataset.depth }));
    // The two labels: over the top left corner of the page in front, and the top right corner of the one behind.
    const aX = cx + (A.x / 100) * W - (W / 2) * A.s, aY = cy + (A.y / 100) * H - (H / 2) * A.s;
    const r = (M.r * Math.PI) / 180, ox = (W / 2) * M.s, oy = (-H / 2) * M.s;
    const bX = cx + (M.x / 100) * W + ox * Math.cos(r) - oy * Math.sin(r), bY = cy + (M.y / 100) * H + ox * Math.sin(r) + oy * Math.cos(r);
    G.slide = name.offsetLeft - logo.offsetLeft;
    G.tagA = `translate(${aX.toFixed(1)}px, ${(aY - el.tagA.offsetHeight - 8).toFixed(1)}px)`;
    G.tagB = `translate(${Math.min(bX - el.tagB.offsetWidth, SW - el.tagB.offsetWidth - 2).toFixed(1)}px, ${(bY - el.tagB.offsetHeight - 10).toFixed(1)}px)`;
    G.rail = el.railItems.map((li) => [li.offsetLeft, li.offsetWidth]);
    for (const g of rings) if (g.path) measurePen(g.path);
  };

  const target = (y) => {
    // A step plays while its words come up the window: from 85% to 32% of the height (phones: from the bottom edge to just under the stage).
    const a = phone ? 1 : 0.85, b = phone ? 0.66 : 0.32;
    let T = 0;
    for (const top of tops) {
      const p = clamp((a - (top - y) / vh) / (a - b));
      T += still ? (p >= 0.5 ? 1 : 0) : p;
    }
    return T;
  };

  const render = (y) => {
    const T = target(y);
    const R = (a, b) => clamp((T - a) / (b - a)), E = (a, b) => io(R(a, b));

    // 1. The finished page is lifted off; the AI-made one under it comes forward, and the pen circles what gives it away.
    const lift = E(0, 0.8);
    put(front, `translate(${A.x}%, ${(A.y - 135 * lift).toFixed(2)}%) rotate(${(-5 * lift).toFixed(2)}deg) scale(${A.s})`, 1 - R(0.6, 0.85));
    const m = E(0.12, 0.95), back = E(7.1, 7.85);
    put(morph, `translate(${(lerp(M.x, 0, m) + A.x * back).toFixed(2)}%, ${(lerp(M.y, 0, m) + A.y * back).toFixed(2)}%) rotate(${lerp(M.r, 0, m).toFixed(2)}deg) scale(${(lerp(M.s, 1, m) + (A.s - 1) * back).toFixed(4)})`);
    const pc = E(7.25, 7.95);
    put(first, `translate(${lerp(40, M.x, pc).toFixed(2)}%, ${lerp(-60, M.y, pc).toFixed(2)}%) rotate(${lerp(14, M.r, pc).toFixed(2)}deg) scale(${M.s})`, pc > 0 ? 1 : 0);
    const tags = (1 - E(0, 0.25)) + E(7.6, 7.95);
    put(el.tagA, G.tagA, tags); put(el.tagB, G.tagB, tags);
    rings.forEach((g, i) => {
      const d = E(0.4 + i * 0.07, 0.6 + i * 0.07), f = 1 - E(1.0 + i * 0.07, 1.15 + i * 0.07);
      pen(g.path, d);
      put(g.ring, undefined, d > 0 ? f : 0); put(g.note, undefined, d * f);
    });

    // 2. The tells come off: the badge, the icons (each at its own depth), the mono caps and numbers, the paper, the serif and its orange word, the rust.
    let k = E(1.05, 1.3);
    put(el.pill, `translateY(${(-30 * k).toFixed(2)}%) scale(${(1 - 0.08 * k).toFixed(4)})`, 1 - k);
    el.flys.forEach((f, j) => {
      const t = E(1.12 + 0.06 * j, 1.6 + 0.06 * j), d = DEPTH[j];
      put(f, `translateY(${(-t * (180 + 160 * d)).toFixed(1)}%) rotate(${((j % 2 ? 1 : -1) * 26 * t).toFixed(1)}deg) scale(${(1 + 0.5 * t * d).toFixed(3)})`, 1 - t);
    });
    for (const t of el.monos) put(t, undefined, 1 - E(1.2, 1.45));
    put(el.paper, undefined, 1 - E(1.2, 1.7));
    put(name, `translateX(${(-G.slide * E(1.3, 1.6)).toFixed(1)}px)`);
    put(el.hSerif, undefined, 1 - E(1.3, 1.52));
    put(el.hPlain, undefined, E(1.34, 1.54));
    for (const g of el.fills) put(g, undefined, 1 - E(1.38, 1.75));
    for (const s of el.shadows) put(s, undefined, 1 - E(1.4, 1.8));

    // 3. Things from the subject come in at different depths and go into the tide, which rises where the three cards were.
    k = E(2.05, 2.35);
    put(el.pBefore, `translateY(${(-20 * k).toFixed(2)}%)`, 1 - k);
    put(el.btns, `translateY(${(-30 * k).toFixed(2)}%)`, 1 - k);
    el.cards.forEach((c, j) => { const t = E(2.15 + 0.07 * j, 2.55 + 0.07 * j); put(c, `translateY(${(130 * t).toFixed(1)}%)`, 1 - t); });
    const rise = E(2.3, 2.95), up = `translateY(${((1 - rise) * 105).toFixed(2)}%)`;
    put(el.grey, up); put(el.sea, up, E(5.1, 5.55));
    put(el.greyTimes, undefined, E(2.75, 2.98) * (1 - E(5.1, 5.55)));
    const drift = 1 - R(2.12, 2.95);
    el.words.forEach((w, j) => {
      const o = E(2.12 + 0.05 * j, 2.36 + 0.05 * j), c = E(2.6 + 0.03 * j, 2.95), g = G.words[j];
      put(w, `translate(${(c * g.dx).toFixed(1)}px, ${(drift * 110 * g.d + c * g.dy).toFixed(1)}px) scale(${(1 - 0.5 * c).toFixed(3)})`, o * (1 - c));
    });

    // 4. The gate: 30% of the first screen, and the tide measured against it.
    const out4 = 1 - E(4.0, 4.2);
    k = E(3.05, 3.35);
    put(el.gate, `scaleX(${k.toFixed(4)})`, (k > 0 ? 1 : 0) * out4);
    k = E(3.3, 3.75);
    put(el.bracket, `scaleY(${k.toFixed(4)})`, (k > 0 ? 1 : 0) * out4);
    text(el.n, `${Math.round(G.share * 100 * k)}%`);
    k = E(3.75, 3.92);
    put(el.stamp, `scale(${(1.15 - 0.15 * k).toFixed(4)})`, k * out4);

    // 5. Words: "Seamlessly" is struck, the filler goes, what a sailor came for comes in, large.
    put(el.strike, `scaleX(${E(4.0, 4.14).toFixed(4)})`);
    k = E(4.16, 4.45);
    put(el.hBefore, `translateY(${(-40 * k).toFixed(2)}%)`, 1 - k);
    put(el.linksB, undefined, 1 - E(4.2, 4.42));
    put(el.linksA, undefined, E(4.32, 4.55));
    k = E(4.3, 4.7); put(el.hAfter, `translateY(${((1 - k) * 30).toFixed(2)}%)`, k);
    k = E(4.45, 4.8); put(el.pAfter, `translateY(${((1 - k) * 40).toFixed(2)}%)`, k);
    k = E(4.55, 4.9); put(el.bAfter, `translateY(${((1 - k) * 40).toFixed(2)}%)`, k);

    // 6. Colour from the harbour; yellow only where the water is deep enough.
    put(el.harbour, undefined, E(5.0, 5.45));
    put(el.caps, undefined, E(5.4, 5.8)); put(el.deep, undefined, E(5.4, 5.8));
    put(el.anno, undefined, E(5.55, 5.8) * (1 - E(6.05, 6.2)));

    // 7. Motion last: scrolling is the afternoon, and the line says when you can leave.
    const tm = lerp(10.6, 17.4, R(6.1, 6.92)), h = tide(tm);
    put(el.marker, `translateX(${((tm / 24) * G.W).toFixed(1)}px)`, E(6.0, 6.12) * (1 - E(7.0, 7.15)));
    put(el.dot, `translateY(${(G.seaH * (1 - h / TOP) - 0.5).toFixed(1)}px)`);
    put(el.chip, tm > 15.2 ? `translateX(calc(-100% - ${(phone ? 4.8 : 2.8)}cqw))` : "none");
    const hh = Math.floor(tm), mm = Math.floor((tm - hh) * 60);
    text(el.chip, `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")} · ${h.toFixed(1)} m · ${h >= SILL ? "deep enough" : tm < 14 ? "not yet" : "too late"}`);

    // Where we are in the method.
    const v = clamp(T - 2, 0, 6), i = Math.min(5, Math.floor(v)), f = v - i;
    if (G.rail?.length) {
      const [x0, w0] = G.rail[i], [x1, w1] = G.rail[i + 1];
      put(el.bar, `translateX(${lerp(x0, x1, f).toFixed(1)}px) scaleX(${lerp(w0, w1, f).toFixed(1)})`);
      const on = Math.round(v);
      el.railItems.forEach((li, j) => li.toggleAttribute("data-on", j === on && T > 0.5));
    }
    // On phones the label of the page behind comes up where the rail is, so the rail makes way at the end.
    put(el.rail, undefined, E(0.3, 0.8) * (phone ? 1 - E(7.5, 7.75) : 1));
  };
  parts.push({ measure, render });
}

/* ---------- 62 tells: the pen strikes each as it passes the middle of the window. The columns move at three depths. ---------- */
{
  const sec = $("#tells"), cols = $$(".ids-col", sec);
  const items = $$(".ids li", sec).map((li) => ({ bar: $("i", li), col: +li.parentElement.dataset.col, top: 0 }));
  const F = [0, -0.1, 0.07], circle = $(".sixty path", sec);
  let top = 0, h = 0;
  const offset = (y, c) => (still || phone ? 0 : (y + vh / 2 - (top + h / 2)) * F[c]);
  const measure = () => {
    for (const c of cols) put(c, "none");
    top = sec.getBoundingClientRect().top + scrollY; h = sec.offsetHeight;
    measurePen(circle);
    for (const it of items) it.top = it.bar.parentElement.getBoundingClientRect().top + scrollY;
  };
  const render = (y) => {
    if (y + vh < top - 200 || y > top + h + 200) return;
    cols.forEach((c, i) => put(c, `translateY(${offset(y, i).toFixed(1)}px)`));
    pen(circle, still ? 1 : io(clamp((y + vh * 0.6 - top) / (vh * 0.35))));
    for (const it of items) {
      const at = it.top + offset(y, it.col) - y, p = still ? 1 : clamp((vh * 0.62 - at) / (vh * 0.07));
      put(it.bar, `scaleX(${p.toFixed(3)})`);
    }
  };
  parts.push({ measure, render });
}

/* ---------- The checks: each is ticked as it reaches the reading line ---------- */
{
  const ticks = $$(".check-list .tick").map((t) => ({ t, top: 0 }));
  const measure = () => { for (const k of ticks) k.top = k.t.parentElement.getBoundingClientRect().top + scrollY; };
  const render = (y) => {
    for (const k of ticks) {
      const p = still ? 1 : io(clamp((vh * 0.72 - (k.top - y)) / (vh * 0.08)));
      put(k.t, `scale(${(0.6 + 0.4 * p).toFixed(3)})`, p);
    }
  };
  parts.push({ measure, render });
}

/* ---------- Looks: the contact sheet slides past while it is held; the picked one is circled ---------- */
{
  const sec = $("#looks"), track = $("#contact"), lis = $$("#contact li"), imgs = $$("#contact img"), picked = $(".picked", track);
  const path = $(".ring path", picked), note = $(".pen-note", picked);
  let top = 0, over = 0, wide = false, base = [];
  const measure = () => {
    wide = !still && !phone && root.classList.contains("motion");
    put(track, "none");
    sec.style.height = "";
    if (wide) {
      over = Math.max(0, track.scrollWidth - vw);
      sec.style.height = `${vh + over}px`;
    }
    top = sec.getBoundingClientRect().top + scrollY;
    base = lis.map((li) => li.getBoundingClientRect());
    base = base.map((r) => ({ x: r.left, w: r.width, y: r.top + scrollY }));
    measurePen(path);
  };
  const render = (y) => {
    let draw;
    if (wide) {
      const p = clamp((y - top) / Math.max(1, over)), dx = -p * over;
      put(track, `translateX(${dx.toFixed(1)}px)`);
      imgs.forEach((img, i) => put(img, `translateX(${((base[i].x + dx + base[i].w / 2 - vw / 2) * -0.06).toFixed(1)}px)`));
      const b = base[3];
      draw = clamp((vw * 0.8 - (b.x + dx)) / (vw * 0.3));
    } else {
      const b = base[3];
      draw = still ? 1 : clamp((vh * 0.85 - (b.y - y)) / (vh * 0.3));
    }
    pen(path, io(draw));
    put(note, undefined, io(draw));
  };
  // A link reached by Tab while the row is moved aside: scroll to where it stands in the middle.
  track.addEventListener("focusin", (e) => {
    if (!wide || !e.target.matches(":focus-visible")) return;
    const i = lis.findIndex((li) => li.contains(e.target));
    if (i < 0) return;
    const p = clamp((base[i].x + base[i].w / 2 - vw / 2) / Math.max(1, over));
    scrollTo({ top: top + p * over, behavior: "instant" });
  });
  parts.push({ measure, render });
}

/* ---------- The end: the finished page comes up from below, a little behind the words ---------- */
{
  const sec = $("#end"), sheet = $("#end-sheet");
  let top = 0;
  const measure = () => { top = sec.getBoundingClientRect().top + scrollY; };
  const render = (y) => {
    const p = still ? 1 : io(clamp((y + vh - top) / (vh * 1.05)));
    put(sheet, `translateY(${((1 - p) * 22).toFixed(2)}%) rotate(${((1 - p) * -5).toFixed(2)}deg)`);
  };
  parts.push({ measure, render });
}

/* ---------- One listener, one frame. The drawn position follows the scroll closely, eased (about 75 ms), then stops. ---------- */
{
  let shown = scrollY, wanted = scrollY, frame = 0, then = 0;
  const draw = (y) => { for (const p of parts) p.render(y); };
  const tick = (now) => {
    frame = 0;
    const dt = then ? Math.min(64, now - then) : 16;
    then = now;
    if (still) shown = wanted;
    else { shown += (wanted - shown) * (1 - Math.exp(-dt / 75)); if (Math.abs(wanted - shown) < 0.5) shown = wanted; }
    draw(shown);
    if (shown !== wanted) frame = requestAnimationFrame(tick); else then = 0;
  };
  const ask = () => { wanted = scrollY; if (!frame) frame = requestAnimationFrame(tick); };
  const measure = () => {
    vh = innerHeight; vw = innerWidth; phone = vw < 900;
    for (const p of parts) p.measure();
    wanted = shown = scrollY;
    draw(shown);
  };
  addEventListener("scroll", ask, { passive: true });
  let resized = 0;
  new ResizeObserver(() => { cancelAnimationFrame(resized); resized = requestAnimationFrame(measure); }).observe(document.body);
  reduce.addEventListener("change", () => {
    still = reduce.matches;
    root.classList.toggle("still", still); root.classList.toggle("motion", !still);
    measure();
  });
  document.fonts.ready.then(measure);
  addEventListener("load", measure);
  measure();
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
