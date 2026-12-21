import { Alert02Icon, ArrowDown02Icon, ArrowRight01Icon, ArrowUp02Icon, File01Icon, Folder01Icon, FolderOpenIcon, LayoutThreeColumnIcon, MinusSignIcon, MoreHorizontalIcon, Redo02Icon, Tick02Icon, Undo02Icon } from "@hugeicons/core-free-icons";
import { Checkbox as Check } from "radix-ui";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode, type RefObject } from "react";
import { Button, cn, Dots, Icon, IconButton, type IconSvgElement } from "./basics";
import { plain, pressed, some } from "./behaviour";
import { Empty, Problem } from "./feedback";
import { Checkbox } from "./inputs";
import type { Column } from "./lists";
import { Menu, Popover, type MenuEntry } from "./overlay";
import "./data.css";

const rtl = (el: Element) => getComputedStyle(el).direction === "rtl";
const typing = (el: Element) => !!el.closest("input:not([type=checkbox]), textarea, select, [contenteditable=true]");

/* ---------- Data grid ---------- */

/** As in Table. `by` may give null: such rows stay at the end whichever way it is sorted. `width` in pixels; the first column takes what is left over. */
export interface GridColumn<T> extends Omit<Column<T>, "by"> { by?: (row: T) => string | number | null; width?: number; /** Starts hidden; it can be shown from the columns button. */ hidden?: boolean }
export interface GridSort { key: string; down: boolean }

export interface DataGridProps<T> {
  label: string; columns: readonly GridColumn<T>[]; rows: readonly T[]; id: (row: T) => string;
  /** What a row is called: for its checkbox and its menu. */ rowName: (row: T) => string;
  /** With `onSelect` each row gets a checkbox. */ selected?: readonly string[]; onSelect?: (ids: string[]) => void;
  /** What can be done with the rows that are chosen: it takes the place of `tools`. */ batch?: ReactNode;
  /** What can be done with one row. */ actions?: (row: T) => MenuEntry[];
  /** Enter on a cell, or a double press. */ onOpen?: (row: T) => void;
  /** Over the grid at the start: a search, a filter. */ tools?: ReactNode;
  /** One and many: "invoice", "invoices". */ things?: readonly [string, string];
  loading?: boolean; problem?: string; onRetry?: () => void;
  empty?: { title: string; text?: string; action?: ReactNode };
  /** Set while a filter is on: an empty grid then says what was looked for and how to get back. */ filter?: { says: string; onClear: () => void };
  sort?: GridSort | null; onSort?: (s: GridSort | null) => void;
  /** Its own scrolling, from this height on. */ height?: number; dense?: boolean;
  /** Under the grid: "Show 50 more", a sum. */ foot?: ReactNode;
}
const LEAST = 72;

/** Many records to find, compare and act on. One stop for Tab: arrows go from cell to cell, Enter opens or presses, Shift+Space chooses. */
export function DataGrid<T>({ label, columns, rows, id, rowName, selected = [], onSelect, batch, actions, onOpen, tools, things = ["row", "rows"], loading, problem, onRetry, empty = { title: "Nothing here yet" }, filter, sort: sortNow, onSort, height, dense, foot }: DataGridProps<T>) {
  const [ownSort, setOwnSort] = useState<GridSort | null>(null);
  const sort = sortNow === undefined ? ownSort : sortNow;
  const [hidden, setHidden] = useState(() => new Set(columns.filter((c) => c.hidden).map((c) => c.key)));
  const [widths, setWidths] = useState<Record<string, number>>({});
  const [room, setRoom] = useState(0);
  const [slid, setSlid] = useState(false);
  const [said, say] = useState("");
  const pane = useRef<HTMLDivElement>(null), table = useRef<HTMLTableElement>(null);
  const anchor = useRef<string | null>(null);

  const list = useMemo(() => {
    const by = columns.find((c) => c.key === sort?.key)?.by;
    if (!by || onSort) return [...rows]; // sorted by whoever has `onSort`
    const way = sort!.down ? -1 : 1;
    return [...rows].sort((a, b) => {
      const [x, y] = [by(a), by(b)];
      if (x === null || y === null) return x === y ? 0 : x === null ? 1 : -1;
      return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true, sensitivity: "base" })) * way;
    });
  }, [rows, columns, sort, onSort]);
  const shown = columns.filter((c, n) => n === 0 || !hidden.has(c.key));
  const chosen = useMemo(() => new Set(selected), [selected]);
  const picking = chosen.size > 0;

  /* Widths: every column has its own; the first gets the room that is left, until it was given a width by hand. Then the room stays empty at the end. */
  useLayoutEffect(() => {
    const o = new ResizeObserver(([e]) => setRoom(Math.floor(e!.contentRect.width)));
    o.observe(pane.current!);
    return () => o.disconnect();
  }, []);
  const first = shown[0]!.key;
  // On a phone the first column stays in view while the others slide: it must leave them some room.
  const wide = (c: GridColumn<T>) => widths[c.key] ?? Math.min(c.width ?? (c.key === first ? 200 : 120), c.key === first && room && room < 520 ? 132 : Infinity);
  const ends = (onSelect ? 44 : 0) + (actions ? 48 : 0);
  const sum = shown.reduce((n, c) => n + wide(c), ends);
  const left = Math.max(0, room - sum);
  const real = (c: GridColumn<T>) => wide(c) + (c.key === first && !widths[first] ? left : 0);
  const spare = widths[first] ? left : 0;
  const setWidth = (c: GridColumn<T>, px: number) => setWidths((w) => ({ ...w, [c.key]: Math.round(Math.min(640, Math.max(LEAST, px))) }));
  /** As wide as its widest cell. */
  const fit = (c: GridColumn<T>) => {
    const cells = [...table.current!.querySelectorAll<HTMLElement>(`[data-col="${CSS.escape(c.key)}"] > .k-cell`)];
    cells.forEach((x) => (x.style.width = "max-content"));
    const most = Math.max(...cells.map((x) => x.getBoundingClientRect().width));
    cells.forEach((x) => (x.style.width = ""));
    setWidth(c, Math.ceil(most) + 25);
  };
  const drag = (c: GridColumn<T>) => (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const at = e.currentTarget, from = e.clientX, was = real(c), way = rtl(at) ? -1 : 1;
    at.setPointerCapture(e.pointerId);
    at.dataset.held = "";
    const move = (m: globalThis.PointerEvent) => setWidth(c, was + (m.clientX - from) * way);
    const end = () => { delete at.dataset.held; at.removeEventListener("pointermove", move); at.removeEventListener("pointerup", end); at.removeEventListener("pointercancel", end); };
    at.addEventListener("pointermove", move);
    at.addEventListener("pointerup", end);
    at.addEventListener("pointercancel", end);
  };

  /* Up, down (numbers the other way round), and back to how it came. */
  const turn = (c: GridColumn<T>) => {
    const next = sort?.key !== c.key ? { key: c.key, down: !!c.num } : sort.down === !!c.num ? { key: c.key, down: !c.num } : null;
    if (onSort) onSort(next);
    if (sortNow === undefined) setOwnSort(next);
    say(next ? `Sorted by ${c.name}, ${next.down ? "descending" : "ascending"}` : "Not sorted");
  };

  /* Choosing: one, or with Shift all from the last one to this one. */
  const ids = list.map(id);
  const choose = (to: string, shift: boolean) => {
    const from = anchor.current === null ? -1 : ids.indexOf(anchor.current), at = ids.indexOf(to), on = !chosen.has(to);
    const next = new Set(chosen);
    if (shift && from >= 0) for (const x of ids.slice(Math.min(from, at), Math.max(from, at) + 1)) { if (on) next.add(x); else next.delete(x); }
    else if (on) next.add(to);
    else next.delete(to);
    anchor.current = to;
    onSelect!([...next]);
  };
  const inView = ids.filter((x) => chosen.has(x)).length;
  const all = () => onSelect!(inView === ids.length ? selected.filter((x) => !ids.includes(x)) : [...new Set([...selected, ...ids])]);

  /* The focus: exactly one cell can be reached with Tab. Kept in the page, not in React, so that an arrow key costs nothing in a long grid. */
  const cellsOf = (r: Element) => [...r.querySelectorAll<HTMLElement>("[data-cell]")];
  const lines = () => [...table.current!.querySelectorAll<HTMLTableRowElement>("tr[data-line]")];
  const target = (cell: HTMLElement) => cell.querySelector<HTMLElement>("[data-only]") ?? cell;
  const settle = (to?: HTMLElement) => {
    const t = table.current!;
    const now = to ?? t.querySelector<HTMLElement>("[tabindex='0']") ?? lines().flatMap(cellsOf).map(target)[0];
    for (const x of t.querySelectorAll<HTMLElement>("[tabindex='0'], td :is(a[href], button, input, select, textarea):not([tabindex='-1'])")) if (x !== now) x.tabIndex = -1;
    if (now) now.tabIndex = 0;
  };
  const note = (to: HTMLElement) => { const line = to.closest("tr")!; settle(to); place.current = [lines().indexOf(line), cellsOf(line).indexOf(to.closest<HTMLElement>("[data-cell]")!)]; };
  useLayoutEffect(() => settle());
  // A row that goes away takes the focus with it, at once or when the menu that removed it has closed: then on to the row in its place.
  const place = useRef<[number, number] | null>(null);
  useLayoutEffect(() => {
    const back = () => { const on = document.activeElement; if (place.current && (!on || on === document.body)) goTo(...place.current); };
    back();
    const t = setTimeout(back, 200);
    return () => clearTimeout(t);
  }, [rows, picking]);
  const goTo = (r: number, c: number) => {
    const all = lines(), row = all[Math.min(all.length - 1, Math.max(0, r))];
    if (!row) return;
    const cells = cellsOf(row), to = target(cells[Math.min(cells.length - 1, Math.max(0, c))]!);
    settle(to);
    to.focus();
  };
  const key = (e: KeyboardEvent<HTMLTableElement>) => {
    const from = e.target as HTMLElement, cell = from.closest<HTMLElement>("[data-cell]");
    if (!cell || !table.current!.contains(from) || e.nativeEvent.isComposing) return;
    const line = cell.closest<HTMLTableRowElement>("tr[data-line]")!, all = lines(), r = all.indexOf(line), c = cellsOf(line).indexOf(cell);
    const rowId = line.dataset.line || null, inside = from !== target(cell), column = shown.find((x) => x.key === cell.dataset.col);
    // In something inside a cell: the keys are its own, until Escape.
    if (inside) { if (e.key === "Escape" && !e.defaultPrevented) (e.stopPropagation(), goTo(r, c)); return; }
    const page = Math.max(1, Math.floor(pane.current!.clientHeight / Math.max(1, line.offsetHeight)) - 2), ahead = rtl(cell) ? -1 : 1, last = all.length - 1, k = pressed(e);
    const ctrl = e.ctrlKey || e.metaKey;
    const side = k === "ArrowRight" ? ahead : k === "ArrowLeft" ? -ahead : 0;
    const go = (f: () => void) => { e.preventDefault(); e.stopPropagation(); f(); };
    if (e.altKey) return;
    if (side && e.shiftKey && !rowId && column) go(() => setWidth(column, real(column) + side * 16));
    else if (side && !e.shiftKey) go(() => goTo(r, c + side));
    else if ((k === "ArrowDown" || k === "ArrowUp") && !ctrl) go(() => {
      const to = Math.min(last, Math.max(0, r + (k === "ArrowDown" ? 1 : -1))), other = all[to]?.dataset.line;
      if (e.shiftKey && onSelect && rowId && other && other !== rowId) {
        // Going on adds the next one; going back over a chosen one lets go of where we were.
        const next = new Set(chosen);
        if (next.has(rowId) && next.has(other)) next.delete(rowId); else (next.add(rowId), next.add(other));
        anchor.current = other;
        onSelect([...next]);
      }
      goTo(to, c);
    });
    else if (k === "Home") go(() => goTo(ctrl ? 0 : r, 0));
    else if (k === "End") go(() => goTo(ctrl ? last : r, 1e6));
    else if (k === "PageDown") go(() => goTo(r + page, c));
    else if (k === "PageUp") go(() => goTo(Math.max(1, r - page), c));
    else if (ctrl && k.toLowerCase() === "a" && onSelect) go(all.length > 1 && ids.length ? () => onSelect([...new Set([...selected, ...ids])]) : () => {});
    else if (k === " " && rowId && onSelect && (e.shiftKey || !cell.querySelector("[data-only]"))) go(() => choose(rowId, false));
    else if (k === " " && from === cell) e.preventDefault(); // or the page would scroll
    else if (k === "Escape" && picking && onSelect) go(() => onSelect([]));
    else if ((k === "Enter" || k === "F2") && from === cell) go(() => {
      const first = cell.querySelector<HTMLElement>("a[href], button, input, select, textarea");
      const row = list.find((x) => id(x) === rowId);
      if (first) first.focus(); else if (row) onOpen?.(row);
    });
  };

  const cols = shown.length + (onSelect ? 1 : 0) + (actions ? 1 : 0) + (spare ? 1 : 0);
  const waiting = loading && list.length === 0;
  const none = !loading && list.length === 0 && !problem;
  const sheet = (row: T, x: string) => (
    <tr key={x} data-line={x} aria-selected={onSelect ? chosen.has(x) : undefined} onDoubleClick={onOpen && ((e: MouseEvent) => { if (!(e.target as Element).closest("button, a, input")) onOpen(row); })}>
      {onSelect && <td data-cell data-pin className="k-grid-check"><Mark label={`Select ${rowName(row)}`} on={chosen.has(x)} onPress={(shift) => choose(x, shift)} /></td>}
      {shown.map((c, n) => <td key={c.key} data-cell data-col={c.key} data-pin={n === 0 || undefined} data-num={c.num || undefined} tabIndex={-1}><div className="k-cell"><div className="k-cut" dir={c.num ? undefined : "auto"}>{c.show(row)}</div></div></td>)}
      {spare > 0 && <td role="presentation" />}
      {actions && <td data-cell className="k-grid-more">{picking ? <button type="button" data-only tabIndex={-1} className="k-btn" data-round data-small aria-disabled aria-label={`Actions for ${rowName(row)}`}><Icon i={MoreHorizontalIcon} size={18} /></button> : <Menu list={actions(row)} trigger={<button type="button" data-only tabIndex={-1} className="k-btn" data-round data-small aria-label={`Actions for ${rowName(row)}`}><Icon i={MoreHorizontalIcon} size={18} /></button>} />}</td>}
    </tr>
  );
  return (
    // Who leaves by themselves isn't fetched back. (A button that was taken away sends no blur; a window that lost the focus still has its button.)
    <div className="k-data" data-dense={dense || undefined} onBlur={(e) => { const to = e.relatedTarget as Element | null; if (e.currentTarget.contains(e.target) && document.activeElement !== e.target && !e.currentTarget.contains(to) && !to?.closest("[role=menu]")) place.current = null; }}>
      {/* What can be done with the chosen ones comes in the same place and height: the rows don't move. */}
      <div className="k-data-top">
        {picking && onSelect ? (
          <div className="k-line k-grow" role="group" aria-label="The selected rows">
            <b className="k-num" role="status">{chosen.size} selected</b>{chosen.size > inView && <small>{chosen.size - inView} not in view</small>}
            <span className="k-line k-data-do">{batch}</span>
            <Button small onClick={() => { onSelect([]); table.current?.querySelector<HTMLElement>("[tabindex='0']")?.focus(); }}>Clear</Button>
          </div>
        ) : <><div className="k-line k-grow">{tools}</div>{loading && !waiting && <small className="k-line" role="status" style={{ gap: 8 }}><Dots />Getting the newest</small>}</>}
        <small className="k-num k-data-count">{!waiting && !none && some(list.length, ...things)}</small>
        <Popover label="Columns" trigger={<button type="button" className="k-btn" data-round aria-label="Columns" title="Columns"><Icon i={LayoutThreeColumnIcon} /></button>}>
          <div className="k-data-cols">
            {columns.map((c, n) => <Checkbox key={c.key} label={c.name} hint={n === 0 ? "Always there: it says which row it is" : undefined} disabled={n === 0} checked={n === 0 || !hidden.has(c.key)} onCheckedChange={(on) => setHidden((h) => { const next = new Set(h); if (on) next.delete(c.key); else next.add(c.key); return next; })} />)}
            {(Object.keys(widths).length > 0) && <Button small kind="soft" onClick={() => setWidths({})}>Widths as they were</Button>}
          </div>
        </Popover>
      </div>
      {problem && <div role="alert" className="k-strip" data-kind="bad"><Icon i={Alert02Icon} /><p dir="auto">{problem}</p>{onRetry && <Button onClick={onRetry} busy={loading}>Try again</Button>}</div>}
      <div ref={pane} className="k-scroll k-data-pane" data-slid={slid || undefined} style={{ maxHeight: height }} onScroll={(e) => setSlid(Math.abs(e.currentTarget.scrollLeft) > 1)}>
        <table ref={table} role="grid" className="k-grid" aria-label={label} aria-multiselectable={onSelect ? true : undefined} aria-busy={loading || undefined} style={{ width: Math.max(sum, room) }} onKeyDown={key} onFocus={(e) => { const cell = (e.target as Element).closest<HTMLElement>("[data-cell]"); if (cell && e.target === target(cell)) note(e.target as HTMLElement); }}
          onPointerDownCapture={(e) => { const cell = (e.target as Element).closest<HTMLElement>("[data-cell]"); if (cell && table.current!.contains(cell)) note(target(cell)); }}
          // Shift and a press would also mark the text between the two.
          onMouseDown={(e) => { const mark = (e.target as Element).closest<HTMLElement>("[role=checkbox]"); if (e.shiftKey && mark) (e.preventDefault(), mark.focus()); }}>
          <colgroup>{onSelect && <col style={{ width: 44 }} />}{shown.map((c) => <col key={c.key} style={{ width: real(c) }} />)}{spare > 0 && <col style={{ width: spare }} />}{actions && <col style={{ width: 48 }} />}</colgroup>
          <thead>
            <tr data-line="">
              {onSelect && <th data-cell data-pin className="k-grid-check"><Mark label={`Select all ${ids.length}`} on={ids.length > 0 && inView === ids.length ? true : inView ? "indeterminate" : false} off={!ids.length} onPress={all} /></th>}
              {shown.map((c, n) => {
                const on = sort?.key === c.key;
                return (
                  <th key={c.key} data-cell data-col={c.key} data-pin={n === 0 || undefined} data-num={c.num || undefined} scope="col" tabIndex={c.by ? undefined : -1} aria-sort={on ? (sort.down ? "descending" : "ascending") : undefined}>
                    <div className="k-cell">{c.by ? <button type="button" data-only tabIndex={-1} data-on={on || undefined} onClick={() => turn(c)}><span className="k-cut">{c.name}</span><Icon i={on ? (sort.down ? ArrowDown02Icon : ArrowUp02Icon) : c.num ? ArrowDown02Icon : ArrowUp02Icon} size={14} /></button> : <span className="k-cut">{c.name}</span>}</div>
                    <span className="k-grid-edge" aria-hidden title="Drag to resize, double-press to fit" onPointerDown={drag(c)} onDoubleClick={() => fit(c)} />
                  </th>
                );
              })}
              {spare > 0 && <th role="presentation" />}
              {actions && <th data-cell tabIndex={-1}><span className="k-unseen">Actions</span></th>}
            </tr>
          </thead>
          <tbody>
            {list.map((row) => sheet(row, id(row)))}
            {waiting && Array.from({ length: 6 }, (_, r) => <tr key={r} className="k-late" aria-hidden>{onSelect && <td data-pin className="k-grid-check" />}{shown.map((c, n) => <td key={c.key} data-num={c.num || undefined}><span className="k-bone" style={{ width: `${c.num ? 40 : [72, 54, 84, 62, 46, 78][(r + n) % 6]}%` }} /></td>)}{spare > 0 && <td />}{actions && <td />}</tr>)}
          </tbody>
          {none && <tbody><tr><td colSpan={cols} className="k-grid-none"><div style={{ width: room || undefined }}>{filter ? <Empty title={filter.says}><Button kind="soft" onClick={filter.onClear}>Clear the filter</Button></Empty> : <Empty title={empty.title} text={empty.text}>{empty.action}</Empty>}</div></td></tr></tbody>}
        </table>
      </div>
      {foot && <div className="k-line k-data-foot">{foot}</div>}
      <span className="k-unseen" role="status">{waiting ? `Loading ${things[1]}` : said}</span>
    </div>
  );
}
/** The checkbox of a row: the whole cell can be pressed, and it knows about Shift. */
const Mark = ({ label, on, off, onPress }: { label: string; on: boolean | "indeterminate"; off?: boolean; onPress: (shift: boolean) => void }) => (
  <Check.Root data-only tabIndex={-1} className="k-grid-mark" aria-label={label} checked={on} disabled={off} onClick={(e) => onPress(e.shiftKey)}><span className="k-check" data-state={on === true ? "checked" : on ? "indeterminate" : "unchecked"}>{on && <Icon i={on === true ? Tick02Icon : MinusSignIcon} size={14} />}</span></Check.Root>
);

/* ---------- Tree ---------- */

export interface TreeNode { id: string; name: string; i?: IconSvgElement; hint?: string; /** Without this it is an end. `"later"`: ask `onLoad` when it is opened. */ children?: readonly TreeNode[] | "later" }
interface Line { id: string; node?: TreeNode; level: number; n: number; of: number; parent: string | null; open?: boolean; note?: "loading" | "failed" | "empty" }

/** Things in things. Right opens and goes in, Left closes and goes out, letters jump, * opens everything beside it.
 *  The ring is where you are; the surface is what is chosen. Those two may be different lines. */
export function Tree({ label, nodes, selected, onSelect, onLoad, start = [], onOpen }: { label: string; nodes: readonly TreeNode[]; selected?: string | null; onSelect: (id: string) => void; onLoad?: (id: string) => Promise<readonly TreeNode[]>; /** Open from the beginning. */ start?: readonly string[]; /** Enter or a double press on an end. */ onOpen?: (id: string) => void }) {
  const [open, setOpen] = useState(() => new Set(start));
  const [got, setGot] = useState<Record<string, readonly TreeNode[] | "loading" | "failed">>({});
  const [at, setAt] = useState<string | null>(selected ?? null);
  const box = useRef<HTMLDivElement>(null), typed = useRef({ text: "", time: 0 });
  const lines = useMemo(() => {
    const all: Line[] = [];
    const walk = (list: readonly TreeNode[], level: number, parent: string | null) => list.forEach((node, n) => {
      const isOpen = !!node.children && open.has(node.id);
      all.push({ id: node.id, node, level, n: n + 1, of: list.length, parent, open: node.children ? isOpen : undefined });
      if (!isOpen) return;
      const inside = node.children === "later" ? got[node.id] ?? "loading" : node.children!;
      if (typeof inside === "string" || !inside.length) all.push({ id: `${node.id}:inside`, level: level + 1, n: 1, of: 1, parent: node.id, note: typeof inside === "string" ? inside : "empty" });
      else walk(inside, level + 1, node.id);
    });
    walk(nodes, 1, null);
    return all;
  }, [nodes, open, got]);
  const now = lines.find((l) => l.id === at) ?? lines.find((l) => l.id === selected) ?? lines[0];
  const load = (id: string) => {
    if (!onLoad) return;
    setGot((g) => ({ ...g, [id]: "loading" }));
    onLoad(id).then((list) => setGot((g) => ({ ...g, [id]: list })), () => setGot((g) => ({ ...g, [id]: "failed" })));
  };
  const change = (l: Line[], to: boolean) => {
    setOpen((o) => { const next = new Set(o); for (const { id } of l) if (to) next.add(id); else next.delete(id); return next; });
    if (to) for (const { node } of l) if (node?.children === "later" && !Array.isArray(got[node.id]) && got[node.id] !== "loading") load(node.id);
  };
  // The line where the focus is may go away: closed from above, or "Loading" that turned into names.
  const focusOn = (id: string) => { setAt(id); box.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.focus(); };
  const lost = useRef<string | null>(null);
  useLayoutEffect(() => {
    if (lost.current && !lines.some((l) => l.id === lost.current) && now) box.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(now.id)}"]`)?.focus();
  });
  const press = (l: Line) => {
    setAt(l.id);
    if (l.note === "failed") { lost.current = null; focusOn(l.parent!); load(l.parent!); }
    if (!l.node) return;
    onSelect(l.id);
    if (l.open !== undefined) change([l], !l.open);
  };
  const key = (e: KeyboardEvent) => {
    if (!now || e.ctrlKey || e.metaKey || e.altKey) return;
    const n = lines.indexOf(now), turned = rtl(box.current!);
    const k = e.key === "ArrowRight" ? (turned ? "out" : "in") : e.key === "ArrowLeft" ? (turned ? "in" : "out") : e.key;
    const to = (l: Line | undefined) => l && focusOn(l.id);
    const letter = e.key.length === 1 && (e.key !== " " || (typed.current.text && Date.now() - typed.current.time < 700));
    if (k === "ArrowDown") to(lines[n + 1]);
    else if (k === "ArrowUp") to(lines[n - 1]);
    else if (k === "Home") to(lines[0]);
    else if (k === "End") to(lines[lines.length - 1]);
    else if (k === "in") { if (now.open === false) change([now], true); else if (now.open) to(lines[n + 1]); }
    else if (k === "out") { if (now.open) change([now], false); else if (now.parent) to(lines.find((l) => l.id === now.parent)); }
    else if (k === "Enter") { press(now); if (now.node && now.open === undefined) onOpen?.(now.id); }
    else if (k === " " && !letter) press(now);
    else if (k === "*") change(lines.filter((l) => l.parent === now.parent && l.open === false), true);
    else if (letter) {
      const t = typed.current, fresh = Date.now() - t.time > 700;
      const text = fresh ? plain(e.key) : t.text + plain(e.key);
      typed.current = { text, time: Date.now() };
      // The same letter again goes on to the next one with it.
      const want = [...text].every((c) => c === text[0]) ? text[0]! : text, from = want.length === 1 ? n + 1 : n;
      to([...lines.slice(from), ...lines.slice(0, from)].find((l) => l.node && plain(l.node.name).startsWith(want)));
    } else return;
    e.preventDefault();
    e.stopPropagation();
  };
  return (
    <div ref={box} role="tree" aria-label={label} className="k-tree" onKeyDown={key} onFocus={(e) => { lost.current = (e.target as HTMLElement).dataset.id ?? null; }} onBlur={(e) => { if (e.relatedTarget || e.target.isConnected) lost.current = null; }}>
      {lines.map((l) => {
        const parent = l.open !== undefined;
        return (
          <div
            key={l.id} role="treeitem" data-id={l.id} data-note={l.note} tabIndex={l === now ? 0 : -1} aria-level={l.level} aria-posinset={l.n} aria-setsize={l.of} aria-expanded={l.open} aria-selected={l.node ? l.id === selected : undefined}
            aria-busy={l.open && got[l.id] === "loading" ? true : undefined} style={{ "--k-level": l.level - 1 } as CSSProperties} onClick={() => { press(l); }} onFocus={() => setAt(l.id)} onDoubleClick={() => !parent && l.node && onOpen?.(l.id)}
          >
            <span className="k-tree-turn" data-open={l.open || undefined}>{parent && <Icon i={ArrowRight01Icon} size={14} />}</span>
            {l.node ? <><Icon i={l.node.i ?? (parent ? (l.open ? FolderOpenIcon : Folder01Icon) : File01Icon)} size={18} /><span className="k-cut" dir="auto" title={l.node.name}>{l.node.name}</span>{l.node.hint && <small className="k-num">{l.node.hint}</small>}</>
              : l.note === "loading" ? <><Dots /><span>Loading</span></> : l.note === "failed" ? <span>It didn’t load. <u>Try again</u></span> : <span>Empty</span>}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Undo history ---------- */

export interface UndoStep { id: number; said: string }
export interface UndoLog<T> { value: T; /** The change, and what it was in words: "Move the title". */ set: (next: T, said: string) => void; undo: () => void; redo: () => void; /** To just after this step; -1 is the beginning. */ go: (n: number) => void; steps: readonly UndoStep[]; /** The last step that counts. */ at: number }

/** Remembers what it was before each change. `most` steps, then the oldest go. */
export function useUndo<T>(first: T, most = 100): UndoLog<T> {
  const [s, set] = useState({ past: [first], steps: [] as UndoStep[], at: -1, next: 1 });
  const go = (n: number | ((at: number) => number)) => set((o) => ({ ...o, at: Math.min(o.steps.length - 1, Math.max(-1, typeof n === "number" ? n : n(o.at))) }));
  return {
    value: s.past[s.at + 1]!, steps: s.steps, at: s.at,
    // A change after some steps back: what had been undone is gone, as everywhere.
    set: (value, said) => set((o) => {
      const steps = [...o.steps.slice(0, o.at + 1), { id: o.next, said }].slice(-most), past = [...o.past.slice(0, o.at + 2), value].slice(-most - 1);
      return { past, steps, at: steps.length - 1, next: o.next + 1 };
    }),
    undo: () => go((n) => n - 1), redo: () => go((n) => n + 1), go,
  };
}

/** Ctrl+Z, Ctrl+Y and Ctrl+Shift+Z while the focus is in `within`. In a box where people write those keys stay the box's own. */
export function useUndoKeys(within: RefObject<HTMLElement | null>, { undo, redo }: { undo: () => void; redo: () => void }) {
  const now = useRef({ undo, redo });
  now.current = { undo, redo };
  useEffect(() => {
    const el = within.current;
    const on = (e: globalThis.KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey || typing(e.target as Element)) return;
      const k = pressed(e).toLowerCase();
      if (k !== "z" && !(k === "y" && !e.shiftKey)) return;
      e.preventDefault();
      if (k === "z" && !e.shiftKey) now.current.undo(); else now.current.redo();
    };
    el?.addEventListener("keydown", on);
    return () => el?.removeEventListener("keydown", on);
  }, [within]);
}

/** Two buttons that say what they would do, and the steps as a list: press one to go there. What was undone stays, fainter, until something new is done. */
export function UndoHistory({ steps, at, undo, redo, go, first = "As it was opened", problem, onDismiss, list = true }: Pick<UndoLog<unknown>, "steps" | "at" | "undo" | "redo" | "go"> & { first?: string; /** It couldn't be undone, and why. */ problem?: string | null; onDismiss?: () => void; /** The steps in view, not only the buttons. */ list?: boolean }) {
  const last = steps[at], next = steps[at + 1], was = useRef(at), pane = useRef<HTMLOListElement>(null);
  const [said, say] = useState("");
  useEffect(() => {
    if (at < was.current) say(`Undone: ${steps[at + 1]?.said ?? ""}`);
    else if (at > was.current && steps[at + 1]) say(`Done again: ${last?.said ?? ""}`);
    was.current = at;
    const row = pane.current?.querySelector<HTMLElement>("[aria-current]"), p = pane.current;
    if (row && p) p.scrollTop = Math.max(Math.min(p.scrollTop, row.offsetTop - p.offsetTop), row.offsetTop - p.offsetTop + row.offsetHeight - p.clientHeight);
  }, [at, steps, last]);
  return (
    <div className="k-past" role="group" aria-label="History">
      <div className="k-line" style={{ gap: 4 }}>
        <IconButton label={last ? `Undo: ${last.said} (Ctrl+Z)` : "Nothing to undo"} i={Undo02Icon} aria-disabled={!last || undefined} onClick={() => last && undo()} />
        <IconButton label={next ? `Do again: ${next.said} (Ctrl+Y)` : "Nothing to do again"} i={Redo02Icon} aria-disabled={!next || undefined} onClick={() => next && redo()} />
        {!list && <small className="k-cut" dir="auto">{last ? last.said : first}</small>}
      </div>
      {problem && <Problem onClose={() => onDismiss?.()}>{problem}</Problem>}
      {list && (
        <ol ref={pane} className="k-scroll">
          {[{ id: 0, said: first }, ...steps].map((s, n) => <li key={s.id}><button type="button" className={cn(n - 1 > at && "k-past-off")} aria-current={n - 1 === at ? "step" : undefined} onClick={() => go(n - 1)}><i aria-hidden /><span className="k-cut" dir="auto">{s.said}</span>{n - 1 > at && <span className="k-unseen">, undone</span>}</button></li>)}
        </ol>
      )}
      <span className="k-unseen" role="status">{said}</span>
    </div>
  );
}
