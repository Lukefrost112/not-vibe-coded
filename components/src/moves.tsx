import { DragDropVerticalIcon } from "@hugeicons/core-free-icons";
import { Component, createRef, useEffect, useId, useLayoutEffect, useRef, useState, type ComponentPropsWithRef, type CSSProperties, type KeyboardEvent as ReactKey, type PointerEvent as ReactPointer, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { cn, Icon } from "./basics";
import { Glide, Presence, still } from "./motion";

/* Movements with a job. Each says which. Times and curves are tokens, also for what is moved from here. */

/** A time or a curve from the tokens. What starts from a script asks here, so that a number lives in one place only. */
const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
export const clock = (name: `--t-${string}`) => { const v = token(name); return (parseFloat(v) || 0) * (v.endsWith("ms") ? 1 : 1000); };
export const curve = (name: "--spring" | `--ease-${string}`) => token(name) || "ease-out";

// What starts with a key doesn't move: whoever uses the keyboard is ahead of the screen already.
let byKey = false;
if (typeof window !== "undefined") {
  window.addEventListener("keydown", () => void (byKey = true), true);
  window.addEventListener("pointerdown", () => void (byKey = false), true);
}

/** From how it looks at this moment to `end`. Called again halfway it turns round there, without a jump. */
function glideTo(el: HTMLElement, id: string, end: Record<string, string>, t: KeyframeAnimationOptions) {
  const now = getComputedStyle(el), from: Record<string, string> = {};
  for (const k of Object.keys(end)) from[k] = now.getPropertyValue(k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`));
  for (const a of el.getAnimations()) if (a.id === id) a.cancel();
  return el.animate([from, end], { id, ...t });
}

/* ---------- Where it came from, where it went ---------- */

// Not "none": between a shape and none there is nothing in the middle, so it would jump.
const whole = (el: Element) => `inset(0px 0px 0px 0px round ${getComputedStyle(el).borderTopLeftRadius})`;
const firstLine = (el: Element) => { const r = document.createRange(); r.selectNodeContents(el); return r.getClientRects()[0] ?? el.getBoundingClientRect(); };

/** How each part of the sheet looks while it is still the row it grew out of. */
function asRow(sheet: HTMLElement, row: HTMLElement) {
  const s = sheet.getBoundingClientRect(), r = row.getBoundingClientRect(), px = (n: number) => `${Math.max(0, n).toFixed(1)}px`;
  const all = new Map<HTMLElement, Record<string, string>>();
  all.set(sheet, { clipPath: `inset(${px(r.top - s.top)} ${px(s.right - r.right)} ${px(s.bottom - r.bottom)} ${px(r.left - s.left)} round ${getComputedStyle(row).borderTopLeftRadius})` });
  for (const el of sheet.querySelectorAll<HTMLElement>("[data-shared]")) {
    const twin = row.querySelector(`[data-shared="${el.dataset.shared}"]`);
    if (!twin) { all.set(el, { opacity: "0" }); continue; }
    const [a, b, box] = [firstLine(twin), firstLine(el), el.getBoundingClientRect()], k = parseFloat(getComputedStyle(twin).fontSize) / parseFloat(getComputedStyle(el).fontSize);
    const x = getComputedStyle(el).direction === "rtl" ? a.right - box.left - k * (b.right - box.left) : a.left - box.left - k * (b.left - box.left);
    const y = a.top + a.height / 2 - box.top - k * (b.top + b.height / 2 - box.top);
    all.set(el, { transform: `matrix(${k}, 0, 0, ${k}, ${x}, ${y})` });
  }
  // The rest has no place in the row: it comes while the sheet opens.
  for (const el of sheet.querySelectorAll<HTMLElement>("*")) if (!el.closest("[data-shared]") && !el.querySelector("[data-shared]") && (el.parentElement === sheet || el.parentElement!.querySelector("[data-shared]"))) all.set(el, { opacity: "0" });
  return all;
}

/** Job: shows that the detail **is** the row you pressed. The row grows into it, its title goes along, and it goes back into the same row.
    Mark the rows with `data-into="its id"`, and what both have with `data-shared="title"`. Closed halfway, it turns round. */
export function Into({ open, onClose, label, detail, children, className, style }: { open: string | null; onClose: () => void; label: string; detail: (id: string) => ReactNode; children: ReactNode; className?: string; style?: CSSProperties }) {
  const box = useRef<HTMLDivElement>(null), sheet = useRef<HTMLDivElement>(null);
  const [here, setHere] = useState(open);
  const was = useRef(open); // what was open before you came doesn't arrive
  if (open && open !== here) setHere(open);
  useLayoutEffect(() => {
    const el = sheet.current;
    if (!el || !here || open === was.current) return;
    const row = box.current!.querySelector<HTMLElement>(`[data-into="${CSS.escape(here)}"]`);
    const plain = still() || byKey || !row, t = clock("--t-large");
    const moving = [el, ...el.querySelectorAll<HTMLElement>("*")].filter((e) => e.getAnimations().some((a) => a.id === "into"));
    was.current = open;
    if (plain) for (const e of moving) for (const a of e.getAnimations()) if (a.id === "into") a.cancel();
    if (open) {
      el.focus({ preventScroll: true });
      if (plain) return;
      if (!moving.length) for (const [e, look] of asRow(el, row)) e.animate([look, look.clipPath ? { clipPath: whole(e) } : {}], { id: "into", easing: curve("--spring"), ...(look.opacity ? { delay: t * 0.3, duration: t * 0.7, fill: "backwards" as const } : { duration: t }) });
      // It was on its way back: turn round where it is.
      else for (const e of moving) glideTo(e, "into", { opacity: "1", ...(e === el ? { clipPath: whole(e) } : { transform: "none" }) }, { duration: t, easing: curve("--spring") });
      return;
    }
    row?.focus({ preventScroll: true });
    if (plain) return setHere(null);
    // Measure without what is still running, then start from what was seen.
    const seen = new Map(moving.map((e) => { const s = getComputedStyle(e); return [e, { clipPath: s.clipPath, transform: s.transform, opacity: s.opacity }]; }));
    for (const e of moving) for (const a of e.getAnimations()) if (a.id === "into") a.cancel();
    const out = t * 0.75, all: Animation[] = [];
    for (const [e, look] of asRow(el, row)) {
      const from = seen.get(e), o = { id: "into", easing: curve("--spring"), fill: "forwards" as const };
      if (look.clipPath) {
        all.push(e.animate([{ clipPath: from && from.clipPath !== "none" ? from.clipPath : whole(e) }, look], { ...o, duration: out }));
        // It has the place of the row again well before the end: there it gives way to the row itself.
        all.push(e.animate([{ opacity: from?.opacity ?? "1" }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], { ...o, easing: "linear", duration: out }));
      } else if (look.transform) all.push(e.animate([{ transform: from?.transform ?? "none" }, look], { ...o, duration: out }));
      else all.push(e.animate([{ opacity: from?.opacity ?? "1" }, look], { ...o, duration: out * 0.5 }));
    }
    let on = true;
    void Promise.all(all.map((a) => a.finished)).then(() => on && was.current === null && setHere(null), () => {});
    return () => void (on = false);
  }, [open, here]);
  return (
    <div ref={box} className={cn("k-into", className)} style={style}>
      <div inert={!!open}>{children}</div>
      {here && <div key={here} ref={sheet} className="k-sheet k-scroll" role="region" aria-label={label} tabIndex={-1} inert={!open} onKeyDown={(e) => e.key === "Escape" && !e.defaultPrevented && (e.stopPropagation(), onClose())}>{detail(here)}</div>}
    </div>
  );
}

/** Job: shows where a thing went that has just left the screen (a file into the archive). A copy goes there, so the thing itself can be gone at once. */
export function sendTo(el: HTMLElement, to: HTMLElement) {
  const bump = () => still() ? showWhere(to, false) : void to.animate([{ scale: 1 }, { scale: 1.12 }, { scale: 1 }], { id: "bump", duration: clock("--t-mid"), easing: curve("--ease-move") });
  if (still() || byKey) return bump();
  const a = el.getBoundingClientRect(), b = to.getBoundingClientRect(), g = el.cloneNode(true) as HTMLElement;
  for (const e of [g, ...g.querySelectorAll("[id]")]) e.removeAttribute("id");
  for (const e of [g, ...g.querySelectorAll("[data-glide]")]) e.removeAttribute("data-glide");
  g.inert = true;
  g.setAttribute("aria-hidden", "true");
  g.classList.add("k-sent");
  Object.assign(g.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
  document.body.append(g);
  const k = Math.min(1, b.height / a.height, b.width / a.width), x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2, t = clock("--t-large");
  g.animate([{ opacity: 1 }, { opacity: 1, offset: 0.25 }, { opacity: 0, offset: 0.7 }, { opacity: 0 }], { duration: t, fill: "forwards" });
  g.animate([{ transform: "none" }, { transform: `translate(${x}px, ${y}px) scale(${k})` }], { duration: t, easing: curve("--spring"), fill: "forwards" }).finished.then(() => g.remove(), () => g.remove());
  setTimeout(bump, t * 0.45); // when it gets there, not when the last hundredth is over
}

/** Job: "this is the place". After a search result, a link or a notice brought you somewhere, the thing itself lights up once. It is a colour, so it also
    works with less motion. */
export function showWhere(el: HTMLElement, go = true) {
  if (go) {
    el.scrollIntoView({ block: "center", behavior: "instant" });
    if (el.tabIndex < 0 && !el.hasAttribute("tabindex")) el.tabIndex = -1;
    el.focus({ preventScroll: true });
  }
  for (const a of el.getAnimations()) if (a.id === "where") a.cancel();
  const own = getComputedStyle(el).backgroundColor, lit = token("--tint");
  el.animate([{ backgroundColor: lit }, { backgroundColor: lit, offset: 0.5 }, { backgroundColor: own }], { id: "where", duration: clock("--t-seen") });
}

/** Job: says which way you went. Forward comes from the end side, back from the start side. Only `Page` moves; the frame round it stays still and can be pressed.
    With the browser's view transitions, and without them the new page comes in by itself. */
let turning: ViewTransition | null = null;
export function turnPage(change: () => void, way: "on" | "back" = "on") {
  const root = document.documentElement;
  if (still() || byKey) { turning?.skipTransition(); return change(); }
  if (!("startViewTransition" in document)) {
    flushSync(change);
    const page = root.querySelector<HTMLElement>(".k-page");
    const side = (way === "on" ? 1 : -1) * (page && getComputedStyle(page).direction === "rtl" ? -1 : 1);
    return void page?.animate([{ opacity: 0, transform: `translateX(${side * 24}px)` }, {}], { duration: clock("--t-mid"), easing: curve("--spring") });
  }
  root.dataset.turn = way;
  const mine = (turning = document.startViewTransition(() => flushSync(change)));
  const end = () => { if (turning === mine) { turning = null; delete root.dataset.turn; } };
  mine.ready.catch(() => {}); // pressed again before it began: the browser goes on to the next
  mine.finished.then(end, end);
}
/** The part that changes. The focus goes to the new page, so a screen reader says where you are. One on the screen. */
export function Page({ of, name, children, ...p }: { of: string; name: string; children: ReactNode } & Omit<ComponentPropsWithRef<"section">, "ref">) {
  const ref = useRef<HTMLElement>(null), was = useRef(of);
  useLayoutEffect(() => { if (was.current !== of) (was.current = of, ref.current!.focus({ preventScroll: true })); }, [of]);
  return <section ref={ref} tabIndex={-1} aria-label={name} {...p} className={cn("k-page", p.className)}>{children}</section>;
}

/* ---------- What changed ---------- */

/** Job: shows that a word changed, and gives it the room it needs. The old one rolls out, the new one in, and what stands next to it moves over instead of jumping.
    For one short text of any length; an icon or two words of one width: `Swap`; a number: `Count`. */
export class Words extends Component<{ children: string; className?: string }> {
  box = createRef<HTMLSpanElement>();
  getSnapshotBeforeUpdate(was: { children: string }) {
    if (was.children === this.props.children || still()) return null;
    const old = this.box.current!.firstElementChild as HTMLElement, s = getComputedStyle(old);
    return { w: this.box.current!.getBoundingClientRect().width, old: old.cloneNode(true) as HTMLElement, look: { opacity: s.opacity, transform: s.transform } };
  }
  componentDidUpdate(_: unknown, __: unknown, was: { w: number; old: HTMLElement; look: Keyframe } | null) {
    if (!was) return;
    const box = this.box.current!, t = clock("--t-mid"), easing = curve("--spring");
    for (const a of box.getAnimations()) a.cancel();
    const w = box.getBoundingClientRect().width;
    if (Math.abs(w - was.w) > 0.5) box.animate([{ width: `${was.w}px` }, { width: `${w}px` }], { duration: t, easing });
    box.firstElementChild!.animate([{ opacity: 0, transform: "translateY(0.45em)" }, {}], { duration: t, easing });
    was.old.setAttribute("aria-hidden", "true");
    was.old.className = "k-words-old";
    box.append(was.old);
    const end = () => was.old.remove();
    was.old.animate([was.look, { opacity: 0, transform: "translateY(-0.45em)" }], { duration: clock("--t-small"), easing, fill: "forwards" }).finished.then(end, end);
  }
  render() {
    return <span ref={this.box} className={cn("k-words", this.props.className)}><span key={this.props.children}>{this.props.children}</span></span>;
  }
}

/** Job: keeps the promise a bar makes. It never goes back, also when the whole turns out to be larger than thought; the words beside it say the true count.
    Another `run` starts from nothing. */
export function Steady({ label, value, most = 100, says, run }: { label: string; value: number; most?: number; says?: string; run?: string | number }) {
  const far = useRef({ run, at: 0 });
  if (far.current.run !== run) far.current = { run, at: 0 };
  const at = (far.current.at = Math.max(far.current.at, Math.min(1, most > 0 ? value / most : 0)));
  return (
    <div className="k-steady">
      <div className="k-line"><span className="k-grow" dir="auto">{label}</span><small className="k-num" dir="auto">{says ?? `${Math.round(at * 100)}%`}</small></div>
      <div key={run} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(at * 100)} aria-valuetext={says}><i style={{ "--k-at": at } as CSSProperties} /></div>
    </div>
  );
}

/** Job: takes you from the grey shape to the content without anything below it moving away. The shape holds the room from the first moment, shows only
    after a while, and once shown it stays long enough to be seen. `shape`: draw it as high as what will come. */
export function Loaded({ ready, shape, children }: { ready: boolean; shape: ReactNode; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null), high = useRef(0), since = useRef(0);
  const [seen, setSeen] = useState(false), [done, setDone] = useState(ready);
  useEffect(() => {
    if (ready) {
      const left = since.current ? since.current + clock("--t-stay") - performance.now() : 0;
      if (left <= 0) return setDone(true);
      const t = setTimeout(() => setDone(true), left);
      return () => clearTimeout(t);
    }
    setDone(false); setSeen(false); since.current = 0;
    const t = setTimeout(() => { since.current = performance.now(); setSeen(true); }, clock("--t-wait"));
    return () => clearTimeout(t);
  }, [ready]);
  useLayoutEffect(() => {
    const el = box.current!, now = el.offsetHeight;
    if (done && seen && high.current && Math.abs(now - high.current) > 1 && !still()) el.animate([{ height: `${high.current}px`, overflow: "clip" }, { height: `${now}px`, overflow: "clip" }], { duration: clock("--t-mid"), easing: curve("--spring") });
    high.current = now;
  }, [done]); // eslint-disable-line
  return (
    <div ref={box} className="k-loaded" aria-busy={!done}>
      {done && <div data-new={seen || undefined}>{children}</div>}
      <Presence show={!done}>{(state, ref) => <div ref={ref} className="k-shape" data-state={state} data-seen={seen || undefined} inert={state === "closed"}>{shape}</div>}</Presence>
    </div>
  );
}

/** Job: shows the order in which to read a few choices. One after another, five at most, and the rest with the fifth. Once, when they first appear. */
export const Arrive = ({ className, ...p }: ComponentPropsWithRef<"div">) => <div className={cn("k-arrive", className)} {...p} />;

/* ---------- It answers you ---------- */

/** Job: says no, where your hand is. Small and once. Count `no` up each time it is refused, and say in words what was wrong: with less motion the words are all there is. */
export function Refuse({ no, children }: { no: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null), was = useRef(no);
  useEffect(() => {
    const el = ref.current!;
    if (no > was.current && !still() && !el.getAnimations().length) el.animate([0, -5, 4, -2.5, 1, 0].map((x) => ({ transform: `translateX(${x}px)`, easing: curve("--ease-move") })), { duration: clock("--t-large") });
    was.current = no;
  }, [no]);
  return <div ref={ref} className="k-refuse">{children}</div>;
}

/** Job: gives you time to change your mind, for something that can't be undone. Held until the fill is full; let go and it runs back.
    A press that isn't held says what to do. A screen reader's press, which has no length, asks for a second one. */
export function Hold({ children, onDone, hint = "Keep holding", again = "Press once more", ...p }: { children: string; onDone: () => void; hint?: string; again?: string } & Omit<ComponentPropsWithRef<"button">, "children" | "onClick">) {
  const [on, setOn] = useState(false), [say, setSay] = useState<string>();
  const t = useRef<ReturnType<typeof setTimeout>>(undefined), told = useRef<ReturnType<typeof setTimeout>>(undefined), held = useRef(0);
  const tell = (s?: string) => { clearTimeout(told.current); setSay(s); if (s) told.current = setTimeout(() => setSay(undefined), clock("--t-seen") * 2); };
  useEffect(() => () => (clearTimeout(t.current), clearTimeout(told.current)), []);
  const start = () => { if (on || p.disabled) return; held.current = performance.now(); setOn(true); tell(); t.current = setTimeout(() => (setOn(false), (held.current = 0), onDone()), clock("--t-hold")); };
  const stop = () => { if (!on) return; clearTimeout(t.current); setOn(false); tell(hint); };
  const key = (e: ReactKey) => e.key === " " || e.key === "Enter";
  return (
    <button
      type="button" {...p} className={cn("k-btn k-hold", p.className)} data-on={on || undefined}
      onPointerDown={(e) => e.button === 0 && start()} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onBlur={stop} onContextMenu={(e) => on && e.preventDefault()}
      onKeyDown={(e) => key(e) ? (e.preventDefault(), !e.repeat && start()) : e.key === "Escape" && stop()} onKeyUp={(e) => key(e) && (e.preventDefault(), stop())}
      onClick={(e) => { if (e.detail || performance.now() - held.current < 1000) return; if (say === again) (tell(), onDone()); else tell(again); }}
    >
      {/* The words hold the room for the longest of them, so the button keeps its size. */}
      <span className="k-hold-words">{[children, hint, again].map((s, i) => <span key={i} data-on={s === (say ?? children) || undefined} aria-hidden={s !== (say ?? children)}>{s}</span>)}</span>
      <span className="k-hold-fill" aria-hidden><span>{say ?? children}</span></span>
      <span role="status" className="k-unseen">{say}</span>
    </button>
  );
}

/** Job: shows where it will land before you let go. The row follows the hand, a line stands in the gap, the others wait; dropped, everything goes to its place.
    Without dragging: press the handle, then the place. With the keyboard: the arrows, on the handle. */
export function Reorder<T extends { id: string; name: string }>({ label, list, onOrder, row }: { label: string; list: T[]; onOrder: (ids: string[]) => void; row: (item: T) => ReactNode }) {
  const box = useRef<HTMLDivElement>(null), about = useId();
  const [held, setHeld] = useState<{ id: string; to: number; dy: number; drag: boolean } | null>(null);
  const [n, setN] = useState({ drops: 0, keys: 0 }), [put, setPut] = useState<string | null>(null), [said, say] = useState("");
  const down = useRef<{ y: number; tops: { top: number; bottom: number }[] } | null>(null), focus = useRef<string | null>(null), dropped = useRef(false); // the click that comes after a drag is no press
  const ids = list.map((x) => x.id), at = held ? ids.indexOf(held.id) : -1;
  const rel = (y: number) => y - box.current!.getBoundingClientRect().top; // from the list, so scrolling meanwhile doesn't matter
  const measure = () => { const o = box.current!.getBoundingClientRect().top; return [...box.current!.querySelectorAll("[data-glide]")].map((e) => { const r = e.getBoundingClientRect(); return { top: r.top - o, bottom: r.bottom - o }; }); };
  const gap = (y: number) => down.current!.tops.filter((r) => (r.top + r.bottom) / 2 < y).length;
  const finish = (h = held, ok = true) => {
    if (!h) return;
    const from = ids.indexOf(h.id), to = h.to > from ? h.to - 1 : h.to;
    setHeld(null); setPut(h.drag ? h.id : null); down.current = null;
    if (h.drag) setN((o) => ({ ...o, drops: o.drops + 1 })); // the list looks again, also when it falls back to where it was
    if (ok && to !== from) { const next = ids.filter((x) => x !== h.id); next.splice(to, 0, h.id); onOrder(next); say(`${list[from]!.name}, now ${to + 1} of ${ids.length}`); }
  };
  const byArrow = (id: string, by: number) => {
    const from = ids.indexOf(id), to = from + by;
    if (to < 0 || to >= ids.length) return;
    const next = ids.filter((x) => x !== id); next.splice(to, 0, id);
    focus.current = id; setPut(null); setN((o) => ({ ...o, keys: o.keys + 1 })); onOrder(next);
    say(`${list[from]!.name}, now ${to + 1} of ${ids.length}`);
  };
  // Moving a thing on the page takes the focus from it.
  useLayoutEffect(() => { if (focus.current) box.current!.querySelector<HTMLElement>(`[data-handle="${CSS.escape(focus.current)}"]`)?.focus(); focus.current = null; }, [n.keys]);
  const move = (id: string) => (e: ReactPointer) => {
    const d = down.current;
    if (!d || !(e.buttons & 1)) return;
    const y = rel(e.clientY);
    if (!held?.drag && Math.abs(y - d.y) < 4) return;
    setHeld({ id, dy: y - d.y, to: gap(y), drag: true });
  };
  const tops = down.current?.tops, line = held && tops && held.to !== at && held.to !== at + 1 ? (held.to === 0 ? tops[0]!.top - 3 : held.to === tops.length ? tops.at(-1)!.bottom + 3 : (tops[held.to - 1]!.bottom + tops[held.to]!.top) / 2) : null;
  return (
    <div ref={box} className="k-order" data-held={held ? (held.drag ? "drag" : "pick") : undefined}
      onKeyDown={(e) => { if (e.key === "Escape" && held) { e.stopPropagation(); finish(held, false); } }}
      onPointerMove={(e) => { if (held && !held.drag) setHeld({ ...held, to: gap(rel(e.clientY)) }); }}
      onClick={() => held && !held.drag && finish()}>
      <Glide order={`${ids.join()} ${n.drops}`} view={n.keys} role="list" aria-label={label}>
        {list.map((x) => (
          <div key={x.id} role="listitem" data-glide={x.id} data-held={held?.id === x.id || undefined} data-put={put === x.id || undefined} style={held?.drag && held.id === x.id ? { translate: `0 ${held.dy}px` } : undefined}>
            <button type="button" className="k-handle" data-handle={x.id} aria-label={`Move ${x.name}`} aria-describedby={about} aria-pressed={held?.id === x.id && !held.drag}
              onPointerDown={(e) => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); down.current = { y: rel(e.clientY), tops: measure() }; }}
              onPointerMove={move(x.id)}
              onPointerUp={() => held?.drag && (finish(), (dropped.current = true))} onPointerCancel={() => finish(held, false)}
              onClick={(e) => { e.stopPropagation(); if (dropped.current) return void (dropped.current = false); if (held) return finish(held, held.id !== x.id); if (e.detail) (down.current ??= { y: 0, tops: measure() }, setHeld({ id: x.id, to: ids.indexOf(x.id), dy: 0, drag: false })); }}
              onKeyDown={(e) => { const by = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0; if (by && !held) (e.preventDefault(), byArrow(x.id, by)); }}>
              <Icon i={DragDropVerticalIcon} size={18} />
            </button>
            <div className="k-grow">{row(x)}</div>
          </div>
        ))}
      </Glide>
      {line !== null && <i className="k-order-line" style={{ translate: `0 ${line}px` }} aria-hidden />}
      <span id={about} hidden>The arrow keys move it up and down.</span>
      <span role="status" className="k-unseen">{said}</span>
    </div>
  );
}

/* ---------- Following your scrolling ---------- */

const REST = 28; // how far it takes to become small: the height of the line below the title
/** Job: gives the room back once you read, and still says where you are. The large title becomes a small one with your scrolling, one to one.
    With scroll timelines in the browser, and without them as a switch. It never changes its height, so nothing under it moves. */
export function LargeTitle({ title, about, actions, children, label }: { title: string; about?: string; actions?: ReactNode; children: ReactNode; label?: string }) {
  const [small, setSmall] = useState(false), [line] = useState(() => typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()"));
  return (
    <div className="k-tall k-scroll" tabIndex={0} role="region" aria-label={label ?? title} onScroll={line ? undefined : (e) => setSmall(e.currentTarget.scrollTop > REST / 2)}>
      <header data-by={line ? "scroll" : "switch"} data-small={small || undefined}><h2 className="k-cut" dir="auto">{title}</h2>{actions}<small className="k-cut" dir="auto">{about}</small></header>
      <div>{children}</div>
    </div>
  );
}

/** Job: says how much is left of a long text. A line along the top of the box that scrolls. Put it first in there. */
export const HowFar = () => <div className="k-far" aria-hidden><i /></div>;

/** Job: draws the eye along a figure in the order it is meant to be read, as you come to it. For **one** figure on a page, not for each part of it: a page where everything
    appears as you scroll is the second strongest sign of a generated one. Without support for it, or with less motion, it is simply there. */
export const Reveal = ({ className, ...p }: ComponentPropsWithRef<"div">) => <div className={cn("k-reveal", className)} {...p} />;
