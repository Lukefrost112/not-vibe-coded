import { Dialog as Box } from "radix-ui";
import { focusBack } from "./behaviour";
import { Component, createRef, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";

/** Has this person switched movement off? CSS asks by itself; anything started from here has to ask, each time. */
export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const OUT = "cubic-bezier(0.22, 1, 0.36, 1)", MOVE = "cubic-bezier(0.2, 0, 0, 1)";
interface Place { el: HTMLElement; x: number; y: number; w: number; h: number; ink?: string }

/** A copy of what has just gone, that fades where it was. It can't be pressed, read aloud or found by its id. */
function ghost(was: Place, box: HTMLElement, to: Keyframe) {
  const g = was.el.cloneNode(true) as HTMLElement;
  for (const e of [g, ...g.querySelectorAll<HTMLElement>("[id], [data-glide]")]) e.removeAttribute("id"), e.removeAttribute("data-glide");
  g.inert = true;
  g.setAttribute("aria-hidden", "true");
  Object.assign(g.style, { position: "absolute", left: `${was.x}px`, top: `${was.y}px`, width: `${was.w}px`, height: `${was.h}px`, margin: "0", pointerEvents: "none", ...(was.ink && { color: was.ink }) });
  box.append(g);
  const end = () => g.remove();
  g.animate([{ opacity: 1 }, { opacity: 0, ...to }], { duration: 140, easing: OUT, fill: "forwards" }).finished.then(end, end);
}

/** What changes its place is seen to go there. Mark each thing with `data-glide="its id"`, at any depth.
    `order` says when to look: put the ids in it, in their order. Nothing moves when only a text changes.
    `view`: another way to show the same things; from one to the other nothing travels.
    `put`: the one a person has just let go of. It is where they put it, the others make room. */
export class Glide extends Component<{ order: string; put?: string | null; view?: unknown; children: ReactNode; className?: string; style?: CSSProperties; role?: string; "aria-label"?: string }> {
  box = createRef<HTMLDivElement>();
  places() {
    const box = this.box.current!, o = box.getBoundingClientRect(), all = new Map<string, Place>();
    for (const el of box.querySelectorAll<HTMLElement>("[data-glide]")) {
      const r = el.getBoundingClientRect();
      all.set(el.dataset.glide!, { el, x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height });
    }
    return all;
  }
  // Just before the page changes, so it includes a glide that is still on its way.
  getSnapshotBeforeUpdate(was: { order: string; view?: unknown }) {
    return was.order === this.props.order || was.view !== this.props.view || still() ? null : this.places();
  }
  componentDidUpdate(_: unknown, __: unknown, before: Map<string, Place> | null) {
    if (!before?.size) return;
    const box = this.box.current!;
    for (const el of box.querySelectorAll("[data-glide]")) for (const a of el.getAnimations()) if (a.id === "glide") a.cancel();
    const now = this.places();
    const came = [...now].filter(([k]) => !before.has(k)), went = [...before].filter(([k]) => !now.has(k));
    // Another list altogether: it is simply there.
    if (came.length > now.size / 2 && now.size > 2) return;
    // The one that goes farthest passes over the others.
    const way = ([k, p]: [string, Place]) => { const b = before.get(k); return b ? Math.abs(b.x - p.x) + Math.abs(b.y - p.y) : 0; };
    const far = Math.max(...[...now].map(way));
    for (const [k, p] of now) {
      const b = before.get(k);
      if (!b || k === this.props.put) continue;
      const [dx, dy] = [b.x - p.x, b.y - p.y], other = Math.abs(b.w - p.w) > 1;
      if (Math.abs(dx) + Math.abs(dy) < 1 && !other) continue;
      const mark = p.el.hasAttribute("data-mark");
      const over = !mark && { zIndex: way([k, p]) === far ? 1 : 0 };
      p.el.animate([{ transform: `translate(${dx}px, ${dy}px)`, ...over, ...(mark && other && { width: `${b.w}px` }) }, { transform: "none", ...over, ...(mark && other && { width: `${p.w}px` }) }], { id: "glide", duration: mark ? 180 : 240, easing: MOVE });
    }
    if (came.length <= 5) for (const [, p] of came) p.el.animate([{ opacity: 0, transform: "translateY(6px)" }, {}], { id: "glide", duration: 220, easing: OUT });
    if (went.length <= 5) for (const [, p] of went) ghost(p, box, { transform: "scale(0.98)" });
  }
  render() {
    const { order: _, put: __, view: ___, style, ...p } = this.props;
    return <div ref={this.box} {...p} style={{ position: "relative", ...style }} />;
  }
}

/** One thing in place of another, on the same spot: an icon that becomes a tick, "Send" that becomes "Stop". */
export class Swap extends Component<{ id: string; children: ReactNode }> {
  box = createRef<HTMLSpanElement>();
  getSnapshotBeforeUpdate(was: { id: string }): Place | null {
    const box = this.box.current!, el = box.firstElementChild as HTMLElement | null;
    if (was.id === this.props.id || !el || still()) return null;
    const o = box.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { el: el.cloneNode(true) as HTMLElement, x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height, ink: getComputedStyle(el).color };
  }
  componentDidUpdate(_: unknown, __: unknown, was: Place | null) {
    if (!was) return;
    const box = this.box.current!;
    box.firstElementChild!.animate([{ opacity: 0, transform: "scale(0.6)" }, {}], { duration: 180, easing: OUT });
    ghost(was, box, { transform: "scale(0.6)" });
  }
  render() {
    return <span ref={this.box} className="k-swap"><span key={this.props.id}>{this.props.children}</span></span>;
  }
}

/** Keeps something until its way out has ended. Give what you draw the `state` as `data-state` and the `ref`; the CSS does the rest. */
export function Presence({ show, children }: { show: boolean; children: (state: "open" | "closed", ref: RefObject<HTMLDivElement | null>) => ReactNode }) {
  const [here, setHere] = useState(show);
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef(children);
  if (show) last.current = children; // while it goes, it shows what it showed
  if (show && !here) setHere(true);
  useLayoutEffect(() => {
    if (show) return;
    const all = ref.current?.getAnimations({ subtree: true }).filter((a) => a.effect?.getTiming().iterations !== Infinity) ?? [];
    let on = true;
    const end = () => on && setHere(false);
    if (all.length) void Promise.allSettled(all.map((a) => a.finished)).then(end);
    else end();
    return () => void (on = false);
  }, [show]);
  return here || show ? last.current(show ? "open" : "closed", ref) : null;
}

/** A few lines that open and close without a trigger of their own. What is closed can't be reached with Tab. */
export const Unfold = ({ open, children }: { open: boolean; children: ReactNode }) => <div className="k-unfold" data-open={open || undefined}><div inert={!open}>{children}</div></div>;

/** Comes from the edge it belongs to and goes back there. For something to look at next to your work when there is no room beside it. */
export function Drawer({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: ReactNode }) {
  const last = useRef(children);
  const [back] = useState(() => focusBack(true));
  if (open) last.current = children;
  return (
    <Box.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Box.Portal><Box.Overlay className="k-shade" /><Box.Content className="k-drawer" tabIndex={-1} {...back} aria-describedby={undefined}><Box.Title className="k-unseen">{label}</Box.Title>{last.current}</Box.Content></Box.Portal>
    </Box.Root>
  );
}

/** It worked: the tick draws itself, once. For the end of something people waited for, not for each saved field. */
export const Done = ({ size = 28 }: { size?: number }) => <svg className="k-done" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path pathLength={1} d="M5 12.5l4.6 4.6L19 7.4" /></svg>;

/** Light that runs round the edge of a box while something works in it. One in the app, or it is only decoration. */
export const Light = ({ on, children }: { on: boolean; children: ReactNode }) => <div className="k-light" data-on={on || undefined}>{children}</div>;

/** Text that comes in lumps, paid out evenly: about a quarter of a second behind, faster when it falls back, all at once when it ends. */
export function usePaced(text: string, coming: boolean): string {
  const [n, setN] = useState(text.length); // what was there before you came doesn't arrive
  const all = useRef(text);
  all.current = text;
  useEffect(() => {
    if (!coming || still()) return;
    let before = performance.now();
    // A timer, not a frame: a window that isn't drawn gets no frames, and the text would stop.
    const t = setInterval(() => {
      const passed = performance.now() - before;
      before += passed;
      setN((n) => {
        const left = all.current.length - n;
        if (left <= 0) return Math.min(n, all.current.length);
        const next = n + Math.min(left, Math.ceil(Math.max(left * (passed / 250), passed * 0.06)));
        const space = all.current.slice(next).search(/\s/); // whole words
        return space < 0 ? (left > 40 ? next : n + left) : next + Math.min(space, 24);
      });
    }, 40);
    return () => clearInterval(t);
  }, [coming]);
  useEffect(() => { if (!coming) setN(text.length); }, [coming, text.length]);
  return coming && !still() ? text.slice(0, n) : text;
}
