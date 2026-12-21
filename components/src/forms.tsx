import { Alert02Icon, ArrowDown01Icon, ArrowLeft01Icon, ArrowRight01Icon, Calendar03Icon, Cancel01Icon, File01Icon, PlusSignIcon, SquareLock02Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Popover as Pop, Progress as Bar } from "radix-ui";
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { Button, Dots, Icon, IconButton } from "./basics";
import { plain, some } from "./behaviour";
import { TextArea } from "./inputs";
import "./data.css";

/** What every field here takes. `name`: how the error summary finds it. What the field finds by itself ("31 feb isn’t a date") says more than `error` and wins. */
export interface FieldProps { label: string; name?: string; hint?: string; error?: string | null }

/** Reading direction where this stands: a pop-up lives at the end of the page and would otherwise not know. */
const dirOf = (el: Element | null) => (el ? (getComputedStyle(el).direction as "ltr" | "rtl") : undefined);
const Wrong = ({ id, children }: { id: string; children: ReactNode }) => <small id={id} className="k-error" role="alert"><Icon i={Alert02Icon} size={16} /><span>{children}</span></small>;
const about = (...ids: (string | false | null | undefined)[]) => ids.filter(Boolean).join(" ") || undefined;

/** Round choices that belong to one question: radio rows, checkboxes. One box alone has the kit's Field. */
export function FieldGroup({ label, name, hint, error, children }: FieldProps & { children: ReactNode }) {
  const id = useId();
  return (
    <fieldset className="k-field k-whole" data-field={name} aria-describedby={about(hint && `${id}h`, error && `${id}e`)}>
      <legend>{label}</legend>
      {children}
      {hint && <small id={`${id}h`}>{hint}</small>}
      {error && <Wrong id={`${id}e`}>{error}</Wrong>}
    </fieldset>
  );
}

/* ---------- Combobox and multi-select ---------- */

export interface Choice { id: string; name: string; hint?: string; /** What else people call it. */ words?: string[]; /** It can't be chosen, and why. */ off?: string }

/** Every typed word, in any order, without accents or Arabic marks. What starts with it comes first. */
export function findChoices(options: readonly Choice[], typed: string): Choice[] {
  const want = plain(typed).trim().split(/\s+/).filter(Boolean);
  if (!want.length) return [...options];
  const rank = (o: Choice) => {
    const all = [o.name, o.hint ?? "", ...(o.words ?? [])].map(plain);
    return !want.every((w) => all.some((a) => a.includes(w))) ? 0 : all[0]!.startsWith(want[0]!) ? 2 : 1;
  };
  return options.map((o) => [rank(o), o] as const).filter(([r]) => r).sort((a, b) => b[0] - a[0]).map(([, o]) => o);
}

interface Source {
  options: readonly Choice[];
  /** Allows what isn't in the list. Add it to `options` and to the value here. */
  onCreate?: (name: string) => void;
  /** The list comes from elsewhere: this gets what is typed, and `options` is shown as it is. */
  onSearch?: (typed: string) => void;
  loading?: boolean; problem?: string; onRetry?: () => void;
  placeholder?: string; disabled?: boolean; readOnly?: boolean;
}
const NEW = "\0new";

/** The box and its list. The focus stays in the box all the time; the list is only pointed at. */
function Finder({ id, label, name, described, invalid, text, typed, onText, chosen, many, full, onPick, onLeave, onRemoveLast, options, onCreate, onSearch, loading, problem, onRetry, placeholder, disabled, readOnly }: Source & {
  id: string; label: string; name?: string; described?: string; invalid?: boolean; text: string; typed: string; onText: (t: string) => void; chosen: readonly string[]; many?: boolean; full?: string;
  onPick: (c: Choice) => void; onLeave: () => void; onRemoveLast?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(-1);
  // The first match is lit while you type, but only read aloud once the arrows were used: otherwise some readers go silent on the typing.
  const [moved, setMoved] = useState(false);
  const box = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null), list = useRef<HTMLDivElement>(null);
  const rows = useMemo(() => {
    const found = onSearch ? [...options] : findChoices(options, typed);
    const want = typed.trim();
    return onCreate && want && !loading && !options.some((o) => plain(o.name) === plain(want)) ? [...found, { id: NEW, name: want }] : found;
  }, [options, typed, onCreate, onSearch, loading]);
  useEffect(() => setAt(typed.trim() ? 0 : -1), [typed]);
  const lit = Math.min(at, rows.length - 1);
  // By hand: scrollIntoView would also move the page.
  useLayoutEffect(() => {
    const row = list.current?.querySelector<HTMLElement>("[data-highlighted]"), pane = list.current;
    if (!row || !pane) return;
    const top = row.offsetTop - pane.offsetTop;
    if (top < pane.scrollTop) pane.scrollTop = top;
    else if (top + row.offsetHeight > pane.scrollTop + pane.clientHeight) pane.scrollTop = top + row.offsetHeight - pane.clientHeight;
  }, [lit, open]);
  const can = !disabled && !readOnly;
  const show = (to = -1) => { if (can) { setOpen(true); setAt(to); } };
  const isOff = (c: Choice) => c.off ?? (full && c.id !== NEW && !chosen.includes(c.id) ? full : undefined);
  const pick = (c: Choice | undefined) => {
    if (!c || isOff(c)) return;
    if (c.id === NEW) onCreate!(c.name);
    onPick(c);
    setMoved(false);
    if (!many) setOpen(false);
  };
  const key = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (e.altKey) return e.key === "ArrowDown" ? show() : setOpen(false);
      const n = rows.length, was = rows.findIndex((r) => chosen.includes(r.id));
      if (!open) show(!many && was >= 0 ? was : e.key === "ArrowDown" ? 0 : n - 1);
      else setAt(e.key === "ArrowDown" ? (lit + 1) % n : (lit < 1 ? n : lit) - 1);
      setMoved(true);
    } else if (e.key === "Enter" && open && lit >= 0) (e.preventDefault(), pick(rows[lit]));
    else if (e.key === "Escape" && open) (e.stopPropagation(), setOpen(false));
    else if (e.key === "Backspace" && !text && !e.repeat) onRemoveLast?.();
  };
  const optionId = (n: number) => `${id}o${n}`;
  const says = !open || !typed.trim() || loading ? "" : rows.length === 0 ? "Nothing by that name" : `${some(rows.length, "match", "matches")}. Enter takes ${rows[Math.max(0, lit)]!.name}`;
  return (
    <Pop.Root open={open} onOpenChange={setOpen}>
      <Pop.Anchor asChild>
        <div ref={box} className="k-input">
          <input
            ref={input} id={id} name={name} type="text" role="combobox" dir="auto" autoComplete="off" spellCheck={false} value={text} placeholder={placeholder} disabled={disabled} readOnly={readOnly}
            aria-expanded={open} aria-autocomplete="list" aria-controls={open && rows.length ? `${id}l` : undefined} aria-activedescendant={open && moved && lit >= 0 ? optionId(lit) : undefined}
            aria-describedby={described} aria-invalid={invalid || undefined}
            onChange={(e) => { onText(e.target.value); onSearch?.(e.target.value); setMoved(false); setOpen(true); }}
            onClick={() => !open && show()} onFocus={(e) => !many && e.target.select()} onKeyDown={key}
            onBlur={(e) => { if (document.activeElement !== e.target && !list.current?.parentElement?.contains(e.relatedTarget)) { setOpen(false); onLeave(); } }}
          />
          <button type="button" className="k-btn" data-round data-small tabIndex={-1} aria-label={`Show the list: ${label}`} disabled={!can} onPointerDown={(e) => e.preventDefault()} onClick={() => { input.current?.focus(); if (open) setOpen(false); else show(); }}><Icon i={ArrowDown01Icon} size={16} /></button>
          <span className="k-unseen" role="status">{says}</span>
        </div>
      </Pop.Anchor>
      <Pop.Portal>
        <Pop.Content
          role={undefined} dir={dirOf(box.current)} data-now align="start" sideOffset={4} collisionPadding={8} className="k-menu k-pick"
          onOpenAutoFocus={(e) => e.preventDefault()} onCloseAutoFocus={(e) => e.preventDefault()} onInteractOutside={(e) => box.current?.contains(e.target as Node) && e.preventDefault()} onPointerDown={(e) => !(e.target as Element).closest("button") && e.preventDefault()}
        >
          <div ref={list} className="k-scroll" {...(rows.length ? { role: "listbox", id: `${id}l`, "aria-label": label, "aria-multiselectable": many } : {})}>
            {rows.map((c, n) => {
              const on = chosen.includes(c.id), off = isOff(c);
              return (
                <div key={c.id} id={optionId(n)} role="option" aria-selected={on} aria-disabled={!!off || undefined} data-disabled={off ? "" : undefined} data-highlighted={n === lit ? "" : undefined} data-new={c.id === NEW || undefined} className="k-menu-item" onPointerMove={() => n !== lit && (setAt(n), setMoved(false))} onClick={() => pick(c)}>
                  {c.id === NEW ? <><Icon i={PlusSignIcon} size={16} /><span className="k-cut">Create “<bdi>{c.name}</bdi>”</span></> : <><span className="k-cut" dir="auto">{c.name}</span>{(c.off ?? c.hint) && <small><span className="k-cut" dir="auto">{c.off ?? c.hint}</span></small>}<span className="k-pick-tick">{on && <Icon i={Tick02Icon} size={16} />}</span></>}
                </div>
              );
            })}
          </div>
          {loading ? <p className="k-pick-note"><Dots /> Looking</p>
            : problem ? <p className="k-pick-note" data-bad role="alert"><span className="k-grow">{problem}</span>{onRetry && <Button small kind="soft" onClick={() => (onRetry(), input.current?.focus())}>Try again</Button>}</p>
            : rows.length === 0 && <p className="k-pick-note">{typed.trim() ? <span>Nothing called “<bdi>{typed.trim()}</bdi>”</span> : "Nothing to choose from yet"}</p>}
          {full && <p className="k-pick-note" data-line>{full}</p>}
        </Pop.Content>
      </Pop.Portal>
    </Pop.Root>
  );
}

/** One of many: type a part of the name. More than about 15 to choose from; fewer is a Select or radio rows.
 *  `onChange` gets null and what was typed when the box is left with something that isn't in the list. */
export function Combobox({ label, name, hint, error, value, onChange, ...from }: FieldProps & Source & { value: string | null; onChange: (id: string | null, typed?: string) => void }) {
  const id = useId();
  const [text, setText] = useState<string | null>(null); // null: the box shows what is chosen
  const [left, setLeft] = useState(false);
  const kept = useRef<Choice | null>(null);
  const now = from.options.find((o) => o.id === value) ?? (kept.current?.id === value ? kept.current : null);
  if (now) kept.current = now;
  const take = (c: Choice) => { setText(null); setLeft(false); if (c.id !== NEW) { kept.current = c; onChange(c.id); } };
  const leave = () => {
    const want = text?.trim();
    if (text === null) return;
    if (!want) return setText(null);
    // Written out in full, or only one left: that is what was meant.
    const found = findChoices(from.options, want).filter((o) => !o.off), same = found.filter((o) => plain(o.name) === plain(want));
    const one = same[0] ?? (found.length === 1 ? found[0] : undefined);
    if (one) take(one);
    else { setLeft(true); onChange(null, want); }
  };
  const wrong = left && text?.trim() ? `Nothing here is called “${text.trim()}”. Pick one from the list.` : error;
  return (
    <div className="k-field k-whole" data-field={name}>
      <label htmlFor={id}>{label}</label>
      <Finder id={id} label={label} name={name} {...from} described={about(hint && `${id}h`, wrong && `${id}e`)} invalid={!!wrong} text={text ?? now?.name ?? ""} typed={text ?? ""} chosen={value ? [value] : []} onPick={take} onLeave={leave} onText={(t) => { setText(t); setLeft(false); if (!t) onChange(null); }} />
      {hint && <small id={`${id}h`}>{hint}</small>}
      {wrong && <Wrong id={`${id}e`}>{wrong}</Wrong>}
    </div>
  );
}

/** Several of many. What is chosen stands above the box, where it can be read and taken away. For a handful of choices: checkboxes. */
export function MultiSelect({ label, name, hint, error, value, onChange, most, none = "Nothing chosen yet", ...from }: FieldProps & Source & { value: readonly string[]; onChange: (ids: string[]) => void; most?: number; none?: string }) {
  const id = useId();
  const [text, setText] = useState("");
  const [said, say] = useState("");
  const chips = useRef<HTMLUListElement>(null);
  const kept = useRef(new Map<string, Choice>());
  for (const o of from.options) kept.current.set(o.id, o);
  const nameOf = (x: string) => kept.current.get(x)?.name ?? x;
  const remove = (x: string, n = -1) => {
    onChange(value.filter((v) => v !== x));
    say(`${nameOf(x)} removed`);
    // The button that was pressed goes away: on to its neighbour, or into the box.
    if (n >= 0) setTimeout(() => { const left = chips.current?.querySelectorAll("button"); (left?.[Math.min(n, left.length - 1)] ?? document.getElementById(id))?.focus(); });
  };
  const pick = (c: Choice) => {
    setText("");
    from.onSearch?.("");
    if (c.id === NEW) return say(`${c.name} added`);
    if (value.includes(c.id)) remove(c.id);
    else { onChange([...value, c.id]); say(`${c.name} added`); }
  };
  const full = most && value.length >= most ? `${some(most, "choice")} at most. Remove one to add another.` : undefined;
  return (
    <div className="k-field k-whole" data-field={name}>
      <label htmlFor={id}>{label}</label>
      {value.length ? (
        <ul ref={chips} className="k-chips" aria-label={`Chosen: ${label}`}>
          {value.map((v, n) => <li key={v}><button type="button" className="k-chip" aria-label={`Remove ${nameOf(v)}`} disabled={from.disabled || from.readOnly} onClick={() => remove(v, n)}><span className="k-cut" dir="auto">{nameOf(v)}</span><Icon i={Cancel01Icon} size={14} /></button></li>)}
        </ul>
      ) : <p className="k-chips k-dim">{none}</p>}
      <Finder id={id} label={label} name={name} {...from} onCreate={full ? undefined : from.onCreate} many full={full} described={about(hint && `${id}h`, error && `${id}e`)} invalid={!!error} text={text} typed={text} chosen={value} onText={setText} onPick={pick} onLeave={() => setText("")} onRemoveLast={() => value.length && remove(value[value.length - 1]!)} />
      <span className="k-unseen" role="status">{said}</span>
      {hint && <small id={`${id}h`}>{hint}</small>}
      {error && <Wrong id={`${id}e`}>{error}</Wrong>}
    </div>
  );
}

/* ---------- Dates. A day is "2026-03-12": no hours, so no time zone can move it. ---------- */

export type Day = string;
type Order = "dmy" | "mdy" | "ymd";
const two = (n: number) => String(n).padStart(2, "0");
const day = (y: number, m: number, d: number): Day => `${String(y).padStart(4, "0")}-${two(m)}-${two(d)}`;
const split = (d: Day) => d.split("-").map(Number) as [number, number, number];
const ms = (d: Day) => Date.parse(`${d}T00:00:00Z`);
const daysIn = (y: number, m: number) => new Date(Date.UTC(2000 + (y % 400), m, 0)).getUTCDate();
const real = (y: number, m: number, d: number) => (y >= 1000 && y <= 9999 && m >= 1 && m <= 12 && d >= 1 && d <= daysIn(y, m) ? day(y, m, d) : null);
export const today = (): Day => { const n = new Date(); return day(n.getFullYear(), n.getMonth() + 1, n.getDate()); };
export const plusDays = (d: Day, n: number): Day => new Date(ms(d) + n * 864e5).toISOString().slice(0, 10);
/** 31 January and a month is 28 February, not 3 March. */
export const plusMonths = (d: Day, n: number): Day => {
  const [y, m, dd] = split(d), all = y * 12 + m - 1 + n, [ny, nm] = [Math.floor(all / 12), (((all % 12) + 12) % 12) + 1];
  return day(ny, nm, Math.min(dd, daysIn(ny, nm)));
};
export const daysBetween = (a: Day, b: Day) => Math.round((ms(b) - ms(a)) / 864e5);
const format = (locale: string | undefined, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { ...o, timeZone: "UTC", calendar: "gregory" });
/** The month in letters: 10/11 is two different days in two countries. */
export const sayDay = (d: Day, locale = "en-GB", weekday = false) => format(locale, { day: "numeric", month: "long", year: "numeric", ...(weekday ? { weekday: "long" } : {}) }).format(ms(d));
/** Which day a week starts with, 0 is Sunday. From the language if the browser knows, or else Monday. */
export function weekStartOf(locale: string): number {
  const l = new Intl.Locale(locale) as Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } };
  return ((l.getWeekInfo?.() ?? l.weekInfo)?.firstDay ?? 1) % 7;
}
/** ١٢ and ۱۲ are 12. */
export const westernDigits = (s: string) => s.replace(/[٠-٩۰-۹]/g, (c) => String(c.charCodeAt(0) & 15));
const letters = (s: string) => plain(s).replace(/[^\p{L}]/gu, "");
/** 3, 03, "mar", "March", or the month in your own language. */
function monthOf(word: string, locale: string): number | null {
  const w = westernDigits(word.trim());
  if (/^\d{1,2}$/.test(w)) return +w >= 1 && +w <= 12 ? +w : null;
  const l = letters(w);
  if (l.length < 3) return null;
  for (const from of [locale, "en"]) for (const month of ["long", "short"] as const) {
    const n = Array.from({ length: 12 }, (_, i) => letters(format(from, { month }).format(Date.UTC(2026, i, 1)))).findIndex((x) => x.startsWith(l) || (l === "sept" && x === "september"));
    if (n >= 0) return n + 1;
  }
  return null;
}
const yearOf = (s: string, now: Day) => (s.length === 4 ? +s : s.length === 2 ? (2000 + +s > split(now)[0] + 20 ? 1900 : 2000) + +s : 0);

/** A day as people write it: "12 March 2026", "12/3/26", "mar 12", "2026-03-12", "tomorrow". Null: it isn't one. */
export function readDay(text: string, { order = "dmy", locale = "en-GB", now = today() }: { order?: Order; locale?: string; now?: Day } = {}): Day | null {
  const t = westernDigits(text).trim().toLowerCase();
  const near = [-1, 0, 1].find((n) => [locale, "en"].some((l) => plain(new Intl.RelativeTimeFormat(l, { numeric: "auto" }).format(n, "day")) === plain(t)));
  if (near !== undefined) return plusDays(now, near);
  const bits = t.replace(/(\d)(st|nd|rd|th)\b/g, "$1").split(/[\s,./\\\-–،]+/).filter(Boolean);
  const words = bits.filter((b) => !/^\d+$/.test(b)), nums = bits.filter((b) => /^\d+$/.test(b));
  const thisYear = split(now)[0];
  if (words.length > 0) {
    const m = monthOf(words.join(""), locale);
    if (!m || nums.length < 1 || nums.length > 2) return null;
    const [d, y] = nums[0]!.length === 4 ? [nums[1], nums[0]] : nums;
    return d ? real(y ? yearOf(y, now) : thisYear, m, +d) : null;
  }
  if (nums.length < 2 || nums.length > 3) return null;
  const o = nums[0]!.length === 4 ? "ymd" : order;
  const by = Object.fromEntries((nums.length === 2 ? o.replace("y", "") : o).split("").map((k, i) => [k, nums[i]!]));
  return real(by.y ? yearOf(by.y, now) : thisYear, +by.m!, +by.d!);
}

interface Limits { min?: Day; max?: Day }
const outside = (d: Day, { min, max }: Limits, locale: string, now: Day) =>
  min && d < min ? (min === plusDays(now, 1) ? "must be in the future" : min === now ? "must be today or later" : `must be ${sayDay(min, locale)} or later`)
  : max && d > max ? (max === plusDays(now, -1) ? "must be in the past" : max === now ? "must be today or earlier" : `must be ${sayDay(max, locale)} or earlier`)
  : null;

export interface DateParts { day: string; month: string; year: string }
/** What the three boxes say, or what is wrong and in which box. `what`: "Date of birth", as the message starts with it. */
export function readParts(v: DateParts, what: string, { min, max, locale = "en-GB", now = today() }: Limits & { locale?: string; now?: Day } = {}): { date?: Day; wrong?: string; box?: keyof DateParts } {
  const missing = (["day", "month", "year"] as const).filter((k) => !v[k].trim());
  if (missing.length === 3) return { wrong: `Enter the ${what[0]!.toLowerCase()}${what.slice(1)}`, box: "day" };
  if (missing.length) return { wrong: `${what} must include a ${missing.join(" and a ")}`, box: missing[0] };
  const d = westernDigits(v.day.trim()), y = westernDigits(v.year.trim()), m = monthOf(v.month, locale);
  if (!m) return { wrong: `${what} must include a real month, like 3 or March`, box: "month" };
  if (!/^\d{4}$/.test(y)) return { wrong: `${what} must include a year with 4 numbers`, box: "year" };
  const date = /^\d{1,2}$/.test(d) ? real(+y, m, +d) : null;
  if (!date) return { wrong: `${what} must be a real date`, box: "day" };
  const why = outside(date, { min, max }, locale, now);
  return why ? { wrong: `${what} ${why}`, box: "year" } : { date };
}

/** A day people know by heart or read from a paper: three boxes, no calendar, no jumping from one to the next.
 *  `wrong`: the box that has the mistake (readParts says which). */
export function DateInput({ label, name, hint, error, wrong, value, onChange, order = "dmy", birthday, disabled }: FieldProps & { wrong?: keyof DateParts; value: DateParts; onChange: (v: DateParts) => void; order?: Order; birthday?: boolean; disabled?: boolean }) {
  const id = useId();
  const boxes = order.split("").map((k) => (k === "d" ? "day" : k === "m" ? "month" : "year") as keyof DateParts);
  return (
    <fieldset className="k-field k-whole" data-field={name} aria-describedby={about(hint && `${id}h`, error && `${id}e`)}>
      <legend>{label}</legend>
      <div className="k-date">
        {boxes.map((k) => (
          <label key={k} data-box={k}><small>{k[0]!.toUpperCase() + k.slice(1)}</small>
            <input className="k-input" name={name && `${name}-${k}`} type="text" inputMode={k === "month" ? undefined : "numeric"} autoComplete={birthday ? `bday-${k}` : "off"} disabled={disabled} aria-invalid={(error && (wrong ?? boxes[0]) === k) || undefined} value={value[k]} onChange={(e) => onChange({ ...value, [k]: e.target.value })} />
          </label>
        ))}
      </div>
      {hint && <small id={`${id}h`}>{hint}</small>}
      {error && <Wrong id={`${id}e`}>{error}</Wrong>}
    </fieldset>
  );
}

/** Two letters; Arabic doesn't shorten its days, there it is the one letter people use. */
const shortDay = (locale: string, t: number) => { const w = format(locale, { weekday: "short" }).format(t); return /^\p{Script=Arabic}/u.test(w) ? format(locale, { weekday: "narrow" }).format(t) : w.slice(0, 2); };
interface CalendarSettings extends Limits { /** Days that can't be had, though they are inside the limits. */ off?: (d: Day) => boolean; weekStart?: number; locale?: string; /** For tests and samples; otherwise the day it is. */ now?: Day }

/** A month (or two) of days. Arrows go by day and week, Page Up and Down by month, with Shift by year; Home and End to the ends of the week. */
export function Calendar({ from, to, onPick, onPoint, months = 1, min, max, off, locale = "en-GB", weekStart = weekStartOf(locale), now = today(), focus }: CalendarSettings & { from?: Day | null; to?: Day | null; onPick: (d: Day) => void; onPoint?: (d: Day | null) => void; months?: 1 | 2; focus?: boolean }) {
  const id = useId();
  const fit = (d: Day) => (min && d < min ? min : max && d > max ? max : d);
  const [at, setAt] = useState(() => fit(from ?? now));
  const [first, setFirst] = useState(() => `${at.slice(0, 8)}01`); // the first month in view
  const grid = useRef<HTMLDivElement>(null);
  const go = useRef(!!focus);
  useEffect(() => {
    if (go.current) grid.current?.querySelector<HTMLElement>(`[data-day="${at}"]`)?.focus();
    go.current = false;
  });
  const see = (d: Day) => { const past = daysBetween(plusMonths(first, months), d) >= 0; if (d < first || past) setFirst(plusMonths(`${d.slice(0, 8)}01`, past ? 1 - months : 0)); };
  const move = (d: Day) => { const f = fit(d); go.current = true; setAt(f); see(f); onPoint?.(f); };
  const turn = (n: number) => { const f = plusMonths(first, n); setFirst(f); if (at < f || at >= plusMonths(f, months)) setAt(fit(plusMonths(at, n))); };
  const key = (e: KeyboardEvent) => {
    const ahead = dirOf(grid.current) === "rtl" ? -1 : 1, inWeek = (new Date(ms(at)).getUTCDay() - weekStart + 7) % 7;
    const to = { ArrowRight: () => plusDays(at, ahead), ArrowLeft: () => plusDays(at, -ahead), ArrowDown: () => plusDays(at, 7), ArrowUp: () => plusDays(at, -7), Home: () => plusDays(at, -inWeek), End: () => plusDays(at, 6 - inWeek), PageUp: () => plusMonths(at, e.shiftKey ? -12 : -1), PageDown: () => plusMonths(at, e.shiftKey ? 12 : 1) }[e.key];
    if (to && !e.ctrlKey && !e.altKey && !e.metaKey) (e.preventDefault(), move(to()));
  };
  const names = Array.from({ length: 7 }, (_, i) => Date.UTC(2023, 0, 1 + ((i + weekStart) % 7))); // 1 January 2023 was a Sunday
  const number = format(locale, { day: "numeric" });
  return (
    <div className="k-cal" ref={grid} onPointerLeave={() => onPoint?.(null)}>
      {Array.from({ length: months }, (_, n) => {
        const start = plusMonths(first, n), [y, m] = split(start), title = `${id}m${n}`;
        const before = (new Date(ms(start)).getUTCDay() - weekStart + 7) % 7, last = daysIn(y, m);
        return (
          <section key={n}>
            <header>
              {n === 0 ? <button type="button" className="k-btn" data-round aria-label="Month before" aria-disabled={!!min && plusDays(first, -1) < min ? true : undefined} onClick={() => !(min && plusDays(first, -1) < min) && turn(-1)}><Icon i={ArrowLeft01Icon} size={18} /></button> : <i />}
              <b id={title} aria-live={n === 0 ? "polite" : undefined}>{format(locale, { month: "long", year: "numeric" }).format(ms(start))}</b>
              {n === months - 1 ? <button type="button" className="k-btn" data-round aria-label="Month after" aria-disabled={!!max && plusMonths(first, months) > max ? true : undefined} onClick={() => !(max && plusMonths(first, months) > max) && turn(1)}><Icon i={ArrowRight01Icon} size={18} /></button> : <i />}
            </header>
            <table role="grid" aria-labelledby={title} onKeyDown={key}>
              <thead><tr>{names.map((t) => <th key={t} scope="col" abbr={format(locale, { weekday: "long" }).format(t)}>{shortDay(locale, t)}</th>)}</tr></thead>
              <tbody>
                {Array.from({ length: 6 }, (_, w) => (
                  <tr key={w}>
                    {names.map((t, i) => {
                      const d = w * 7 + i - before + 1;
                      if (d < 1 || d > last) return <td key={t} />;
                      const it = day(y, m, d), no = (!!min && it < min) || (!!max && it > max) || !!off?.(it);
                      const end = it === from || it === to, inside = !!from && !!to && it >= from && it <= to && from !== to;
                      return (
                        <td key={t} aria-selected={end || inside} data-in={inside ? (it === from ? "start" : it === to ? "end" : "") : undefined}>
                          <button type="button" data-day={it} data-end={end || undefined} tabIndex={it === at ? 0 : -1} aria-label={sayDay(it, locale, true)} aria-disabled={no || undefined} data-off={off?.(it) || undefined} aria-current={it === now ? "date" : undefined} onPointerEnter={() => onPoint?.(it)} onClick={() => { setAt(it); if (!no) onPick(it); }}>{number.format(ms(it))}</button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        );
      })}
    </div>
  );
}

/** What a typed day turns out to be. `why` is a whole sentence for people. */
function judge(text: string, label: string, s: CalendarSettings & { order?: Order }): { date?: Day; why?: string } {
  const locale = s.locale ?? "en-GB", now = s.now ?? today();
  const date = readDay(text, { order: s.order, locale, now });
  if (!date) return { why: `“${text.trim()}” isn’t a date. Write it like ${sayDay(now, locale)}` };
  const out = outside(date, s, locale, now);
  return out ? { why: `${label} ${out}` } : s.off?.(date) ? { why: `${sayDay(date, locale)} can’t be chosen` } : { date };
}

/** The text and what it means. A day counts as soon as it can be read; a mistake is only named when the box is left. */
function useDayText(label: string, value: Day | null | undefined, onChange: (d: Day | null, why?: string) => void, s: CalendarSettings & { order?: Order }) {
  const [text, setText] = useState<string | null>(null);
  const [why, setWhy] = useState<string | null>(null);
  return {
    why, clear: () => { setText(null); setWhy(null); },
    box: {
      value: text ?? (value ? sayDay(value, s.locale) : ""),
      onChange: (t: string) => { setText(t); setWhy(null); const r = t.trim() ? judge(t, label, s) : {}; onChange(r.date ?? null, r.why); },
      onBlur: () => { if (text === null) return; const r = text.trim() ? judge(text, label, s) : {}; if (r.why) setWhy(r.why); else setText(null); },
    },
  };
}
const CalendarPop = ({ label, children, open, onOpen, anchor, title }: { label: string; title: string; open: boolean; onOpen: (o: boolean) => void; anchor: ReactNode; children: ReactNode }) => {
  const button = useRef<HTMLButtonElement>(null);
  return (
    <Pop.Root open={open} onOpenChange={onOpen}>
      <Pop.Anchor asChild><div className="k-input">{anchor}<Pop.Trigger asChild><button ref={button} type="button" className="k-btn" data-round data-small aria-label={title} title={title}><Icon i={Calendar03Icon} size={18} /></button></Pop.Trigger></div></Pop.Anchor>
      <Pop.Portal><Pop.Content dir={dirOf(button.current)} className="k-pop k-cal-pop" aria-label={label} align="end" sideOffset={6} collisionPadding={8} onOpenAutoFocus={(e) => e.preventDefault()}>{children}</Pop.Content></Pop.Portal>
    </Pop.Root>
  );
};

/** A day near now. Typing always works; the calendar is the extra. `onChange` gets null and the reason while it can't be used. */
export function DatePicker({ label, name, hint, error, value, onChange, disabled, placeholder, order, ...s }: FieldProps & CalendarSettings & { value: Day | null; onChange: (d: Day | null, why?: string) => void; order?: Order; disabled?: boolean; placeholder?: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const { box, why, clear } = useDayText(label, value, onChange, { ...s, order });
  const wrong = why ?? error;
  return (
    <div className="k-field k-whole" data-field={name}>
      <label htmlFor={id}>{label}</label>
      <CalendarPop label={label} title={value ? `Change the date, ${sayDay(value, s.locale)}` : "Choose a date"} open={open} onOpen={(o) => !disabled && setOpen(o)} anchor={<input id={id} name={name} type="text" dir="auto" autoComplete="off" disabled={disabled} placeholder={placeholder} aria-describedby={about(hint && `${id}h`, wrong && `${id}e`)} aria-invalid={!!wrong || undefined} value={box.value} onBlur={box.onBlur} onChange={(e) => box.onChange(e.target.value)} />}>
        <Calendar {...s} focus from={value} onPick={(d) => { clear(); onChange(d); setOpen(false); }} />
      </CalendarPop>
      {hint && <small id={`${id}h`}>{hint}</small>}
      {wrong && <Wrong id={`${id}e`}>{wrong}</Wrong>}
    </div>
  );
}

export interface DaySpan { from: Day | null; to: Day | null }
/** The first and the last day. Both can be typed. In the calendar an earlier day than the first starts it anew, and the months stay where they are. */
export function DateRange({ label, name, hint, error, value, onChange, disabled, order, names = ["From", "To"], ...s }: FieldProps & CalendarSettings & { value: DaySpan; onChange: (v: DaySpan) => void; order?: Order; disabled?: boolean; names?: readonly [string, string] }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [point, setPoint] = useState<Day | null>(null);
  const a = useDayText(names[0], value.from, (from) => onChange({ ...value, from }), { ...s, order });
  const b = useDayText(names[1], value.to, (to) => onChange({ ...value, to }), { ...s, order });
  const half = !!value.from && !value.to;
  const turned = value.from && value.to && value.to < value.from ? `“${names[1]}” must be ${sayDay(value.from, s.locale)} or later` : null;
  const wrong = a.why ?? b.why ?? turned ?? error;
  const pick = (d: Day) => { a.clear(); b.clear(); setPoint(null); onChange(half && d >= value.from! ? { from: value.from, to: d } : { from: d, to: null }); };
  const box = (n: 0 | 1) => {
    const t = [a, b][n]!;
    return <input id={`${id}${n}`} name={name && `${name}-${n ? "to" : "from"}`} type="text" dir="auto" autoComplete="off" disabled={disabled} aria-describedby={about(hint && `${id}h`, wrong && `${id}e`)} aria-invalid={t.why || (n && turned) || (error && !value[n ? "to" : "from"]) ? true : undefined} value={t.box.value} onBlur={t.box.onBlur} onChange={(e) => t.box.onChange(e.target.value)} />;
  };
  return (
    <fieldset className="k-field k-whole" data-field={name}>
      <legend>{label}</legend>
      <div className="k-span">
        <label htmlFor={`${id}0`}><small>{names[0]}</small></label><label htmlFor={`${id}1`}><small>{names[1]}</small></label>
        <div className="k-input">{box(0)}</div>
        <CalendarPop label={label} title={value.from && value.to ? "Change the dates" : "Choose the dates"} open={open} onOpen={(o) => { if (!disabled) { setOpen(o); setPoint(null); } }} anchor={box(1)}>
          <Calendar {...s} focus months={innerWidth < 700 ? 1 : 2} from={value.from} to={half ? (point && point > value.from! ? point : null) : turned ? null : value.to} onPick={pick} onPoint={half ? setPoint : undefined} />
          <footer className="k-line">
            <p className="k-grow" role="status">{!value.from ? "Choose the first day" : half ? "Now the last day" : turned ?? some(daysBetween(value.from, value.to!) + 1, "day")}</p>
            <Button small disabled={!value.from && !value.to} onClick={() => { a.clear(); b.clear(); onChange({ from: null, to: null }); }}>Clear</Button><Button small kind="soft" onClick={() => setOpen(false)}>Done</Button>
          </footer>
        </CalendarPop>
      </div>
      {hint && <small id={`${id}h`}>{hint}</small>}
      {wrong && <Wrong id={`${id}e`}>{wrong}</Wrong>}
    </fieldset>
  );
}

/* ---------- A form that is checked when it is sent ---------- */

export interface FormError { /** The `name` or id of the field. */ to: string; text: string; /** It was wrong when the form was sent and is right now. */ fixed?: boolean }

/** After a failed send: everything that is wrong, each a way to its field, in the same words as there. Takes the focus at each `tries`.
 *  What is put right gets a tick and stays, so nothing jumps while you type. `page`: the form is the whole page, so its title says it too. */
export function ErrorSummary({ errors, tries = 1, title = "There is a problem", page }: { errors: readonly FormError[]; tries?: number; title?: string; page?: boolean }) {
  const box = useRef<HTMLElement>(null);
  const id = useId();
  const there = errors.length > 0, left = errors.filter((e) => !e.fixed).length;
  useEffect(() => { if (there) box.current?.focus(); }, [tries, there]);
  useEffect(() => {
    if (!page || !there) return;
    const was = document.title;
    document.title = `Error: ${was}`;
    return () => void (document.title = was);
  }, [page, there]);
  if (!there) return null;
  const go = (to: string) => {
    const root: ParentNode = box.current!.closest("form") ?? document, safe = CSS.escape(to);
    const at = root.querySelector<HTMLElement>(`[data-field="${safe}"]`) ?? root.querySelector<HTMLElement>(`[name="${safe}"]`) ?? document.getElementById(to);
    const can = "input, textarea, select, button, [tabindex]", inside = at?.querySelector<HTMLElement>("[aria-invalid='true']") ?? at?.querySelector<HTMLElement>(can);
    (at?.matches(can) ? at : inside)?.focus({ preventScroll: true });
    // With its label, not only the box.
    (at?.closest(".k-field") ?? at)?.scrollIntoView({ block: "center" });
  };
  return (
    <section ref={box} tabIndex={-1} className="k-wrongs" aria-labelledby={id}>
      <h2 id={id}>{left ? title : "All put right"}</h2>
      <ul>
        {errors.map((e) => <li key={e.to} data-fixed={e.fixed || undefined}><Icon i={e.fixed ? Tick02Icon : Alert02Icon} size={16} /><a className="k-link" href={`#${e.to}`} onClick={(x) => (x.preventDefault(), go(e.to))}>{e.text}</a>{e.fixed && <span className="k-unseen">, put right</span>}</li>)}
      </ul>
    </section>
  );
}

export type FormWrongs<T> = { [K in keyof T]?: string };
/** Without the spaces round it and the marks nobody sees that come along with a paste. */
export const tidy = (s: string) => s.replace(/[\u200b\u200e\u200f\u2066-\u2069\ufeff]/g, "").replace(/\u00a0/g, " ").trim();
/** For card, phone and reference numbers: spaces, dots, dashes and brackets don't matter, and ٣ is 3. */
export const onlyDigits = (s: string) => westernDigits(s).replace(/[\s().\-–\u200e\u200f\u2066-\u2069]/g, "");

/** Values, what is wrong with them, and sending. Nothing is called wrong before the first send; after that a message goes at the letter that
 *  makes it right, and doesn't come back until the next send. `check` in the order of the fields. `send` may return what the other side found
 *  wrong, by field, or throw: what was typed stays. */
export function useForm<T extends object>({ start, check, send }: { start: T; check: { [K in keyof T]?: (value: T[K], all: T) => string | false | null | undefined }; send: (values: T) => void | FormWrongs<T> | Promise<void | FormWrongs<T>> }) {
  const [values, setValues] = useState(start);
  const [failed, setFailed] = useState<{ to: keyof T & string; text: string; fixed?: boolean; /** What was sent: as long as it is that, the other side's answer holds. */ for?: unknown }[]>([]);
  const [tries, setTries] = useState(0);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const now = useRef(values), checks = useRef(check);
  checks.current = check;
  const put = <K extends keyof T & string>(name: K, value: T[K]) => {
    const all = (now.current = { ...now.current, [name]: value });
    setValues(all);
    // Other fields may hang on this one ("the last day after the first"), so all that failed are asked again.
    setFailed((was) => was.map((f) => {
      if (f.fixed) return f;
      if ("for" in f) return f.to === name ? { to: f.to, text: f.text, fixed: true } : f;
      const text = checks.current[f.to]?.(all[f.to], all);
      return text ? { ...f, text } : { ...f, fixed: true };
    }));
  };
  const submit = async (e?: FormEvent) => {
    e?.preventDefault();
    if (busy) return;
    setProblem(null);
    const all = now.current;
    const wrong = (Object.keys(checks.current) as (keyof T & string)[]).flatMap((to) => { const text = checks.current[to]?.(all[to], all); return text ? [{ to, text }] : []; });
    setFailed(wrong);
    if (wrong.length) return setTries((n) => n + 1);
    setBusy(true);
    try {
      const said = await send(all);
      const more = Object.entries(said ?? {}).filter(([, text]) => text).map(([to, text]) => ({ to: to as keyof T & string, text: text as string, for: all[to as keyof T] }));
      if (more.length) { setFailed(more); setTries((n) => n + 1); }
    } catch (x) {
      setProblem(x instanceof Error && x.message ? x.message : "It wasn’t sent. Everything you wrote is still here.");
    } finally {
      setBusy(false);
    }
  };
  return {
    values, put, busy, problem, tries, submit,
    dismiss: () => setProblem(null),
    /** For `error` of a field. */
    wrong: (name: keyof T) => failed.find((f) => f.to === name && !f.fixed)?.text ?? null,
    /** For ErrorSummary. */
    errors: failed.map(({ to, text, fixed }) => ({ to, text, fixed })) as FormError[],
    reset: () => { now.current = start; setValues(start); setFailed([]); setProblem(null); },
    /** On the <form>. The browser's own messages are off: they can't be styled and aren't always read aloud. */
    form: { noValidate: true, onSubmit: (e: FormEvent) => void submit(e) },
  };
}

/* ---------- Character count ---------- */

/** Letters as people count them: one flag or one Arabic letter with its marks may be several in the computer. If the other side counts bytes, give `count`. */
export const countLetters = (s: string) => ("Segmenter" in Intl ? [...new Intl.Segmenter().segment(s)].length : [...s].length);

/** A text with a real limit. Writing past it is allowed: cutting off a paste loses it. How many are left is said from `from` of the way. */
export function CharacterCount({ label, name, hint, error, value, onChange, most, from = 0.8, count = countLetters, placeholder }: FieldProps & { value: string; onChange: (v: string) => void; most: number; from?: number; count?: (s: string) => number; placeholder?: string }) {
  const id = useId();
  const n = count(value), over = n > most;
  const says = over ? `${some(n - most, "character")} too many` : n >= most * from ? `${some(most - n, "character")} left` : `Up to ${most} characters`;
  // Read aloud when the typing stops, not at each letter.
  const [aloud, setAloud] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setAloud(n >= most * from ? says : ""), 1000);
    return () => clearTimeout(t);
  }, [says, n, most, from]);
  return (
    <div className="k-field k-whole" data-field={name}>
      <label htmlFor={id}>{label}</label>
      <TextArea id={id} name={name} value={value} placeholder={placeholder} style={{ minHeight: 88 }} aria-describedby={about(hint && `${id}h`, `${id}n`, error && `${id}e`)} aria-invalid={over || !!error || undefined} onChange={(e) => onChange(e.target.value)} />
      <div className="k-left">{hint && <small id={`${id}h`}>{hint}</small>}<small id={`${id}n`} className={over ? "k-error k-num" : "k-num"}>{over && <Icon i={Alert02Icon} size={16} />}{says}</small></div>
      <span className="k-unseen" role="status">{aloud}</span>
      {error && <Wrong id={`${id}e`}>{error}</Wrong>}
    </div>
  );
}

/* ---------- Uploads ---------- */

export interface Upload { id: string; name: string; size: number; state: "waiting" | "going" | "done" | "failed"; /** 0 to 1 */ part?: number; why?: string; /** Refused before it was sent: trying again won't help. */ refused?: boolean }

export const sizeOf = (bytes: number) => (bytes < 1000 ? some(bytes, "byte") : bytes < 1e6 ? `${Math.round(bytes / 1e3)} KB` : `${(bytes / 1e6).toFixed(bytes < 1e7 ? 1 : 0)} MB`);

/** What is wrong with a file before it is sent, or null. `accept` as on the input: ".csv,image/*". The other side checks again. */
export function refuse(file: { name: string; size: number; type: string }, { accept, largest }: { accept?: string; largest?: number }): string | null {
  const kinds = accept?.split(",").map((k) => k.trim().toLowerCase()).filter(Boolean) ?? [];
  const fits = kinds.some((k) => (k.startsWith(".") ? file.name.toLowerCase().endsWith(k) : k.endsWith("/*") ? file.type.startsWith(k.slice(0, -1)) : file.type === k));
  if (kinds.length && !fits) return `It must be ${kinds.map((k) => (k.startsWith(".") ? k.slice(1).toUpperCase() : k.endsWith("/*") ? `${/^[aeiou]/.test(k) ? "an" : "a"} ${k.slice(0, -2)}` : k.split("/")[1]!.toUpperCase())).join(" or ")}`;
  if (file.size === 0) return "It is empty";
  return largest && file.size > largest ? `It must be smaller than ${sizeOf(largest)}` : null;
}

/** Sends files a few at a time. One that fails doesn't hold up the others; without a connection the rest wait.
 *  `send` calls `part(0…1)`, stops at `signal`, and throws an Error whose message people can read. */
export function useUploads(send: (file: File, o: { signal: AbortSignal; part: (n: number) => void }) => Promise<void>, { accept, largest, most, atOnce = 3 }: { accept?: string; largest?: number; most?: number; atOnce?: number } = {}) {
  const [list, setList] = useState<Upload[]>([]);
  const [offline, setOffline] = useState(() => !navigator.onLine);
  const files = useRef(new Map<string, File>()), going = useRef(new Map<string, AbortController>()), next = useRef(0);
  const sender = useRef(send);
  sender.current = send;
  const change = useCallback((id: string, to: Partial<Upload>) => setList((l) => l.map((u) => (u.id === id ? { ...u, ...to } : u))), []);
  useEffect(() => {
    const on = () => setOffline(!navigator.onLine);
    window.addEventListener("online", on);
    window.addEventListener("offline", on);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", on); };
  }, []);
  useEffect(() => () => going.current.forEach((c) => c.abort()), []);
  useEffect(() => {
    if (offline) return;
    for (const u of list.filter((x) => x.state === "waiting" && !going.current.has(x.id)).slice(0, Math.max(0, atOnce - going.current.size))) {
      const stop = new AbortController();
      going.current.set(u.id, stop);
      change(u.id, { state: "going", part: 0, why: undefined });
      const end = (to: Partial<Upload>) => { going.current.delete(u.id); if (!stop.signal.aborted) change(u.id, to); else setList((l) => [...l]); };
      sender.current(files.current.get(u.id)!, { signal: stop.signal, part: (n) => !stop.signal.aborted && change(u.id, { part: Math.min(1, Math.max(0, n)) }) })
        .then(() => end({ state: "done", part: 1 }), (x: unknown) => end({ state: "failed", why: x instanceof Error && x.message ? x.message : "It wasn’t sent" }));
    }
  }, [list, offline, atOnce, change]);
  const remove = (id: string) => { going.current.get(id)?.abort(); files.current.delete(id); setList((l) => l.filter((u) => u.id !== id)); };
  return {
    list, offline, remove,
    add: (chosen: readonly File[]) => {
      const more = chosen.map((f) => { const id = `u${next.current++}`; files.current.set(id, f); return { id, name: f.name, size: f.size, why: refuse(f, { accept, largest }) }; });
      setList((l) => {
        const room = most === undefined ? Infinity : most - l.filter((u) => !u.refused).length;
        let taken = 0;
        return [...l, ...more.map(({ why: bad, ...u }): Upload => { const why = bad ?? (++taken > room ? `Only ${some(most!, "file")} at a time` : null); return { ...u, ...(why ? { state: "failed", why, refused: true } : { state: "waiting" }) }; })];
      });
    },
    retry: (id?: string) => setList((l) => l.map((u) => (u.state === "failed" && !u.refused && (!id || u.id === id) ? { ...u, state: "waiting", part: 0, why: undefined } : u))),
  };
}

/** One line for each file: how far it is, why it failed, and the way to stop it, try again or take it off. */
export function UploadList({ list, offline, onRemove, onRetry }: { list: readonly Upload[]; offline?: boolean; onRemove: (id: string) => void; /** Without an id: all that failed. */ onRetry: (id?: string) => void }) {
  const box = useRef<HTMLDivElement>(null), was = useRef(new Map<string, Upload["state"]>());
  const [said, say] = useState("");
  useEffect(() => {
    const news = list.filter((u) => was.current.has(u.id) && was.current.get(u.id) !== u.state && (u.state === "done" || u.state === "failed"));
    if (news.length) say(news.map((u) => (u.state === "done" ? `${u.name} uploaded` : `${u.name} failed: ${u.why}`)).join(". "));
    was.current = new Map(list.map((u) => [u.id, u.state]));
  }, [list]);
  // The pressed button goes with its line: on to the next line's.
  const remove = (id: string, n: number) => {
    onRemove(id);
    setTimeout(() => { const all = box.current?.querySelectorAll<HTMLElement>("li [data-off]"); (all?.[Math.min(n, all.length - 1)] ?? box.current)?.focus(); });
  };
  const done = list.filter((u) => u.state === "done").length, again = list.filter((u) => u.state === "failed" && !u.refused).length;
  return (
    <div ref={box} tabIndex={-1} className="k-ups" role="group" aria-label="Uploads">
      <span className="k-unseen" role="status">{said}</span>
      {list.length > 0 && <div className="k-line"><b className="k-grow">{done === list.length ? `${some(done, "file")} uploaded` : `${done} of ${some(list.length, "file")} uploaded`}</b>{offline && done < list.length && <small>No connection. The rest goes on when it is back.</small>}{again > 1 && <Button small kind="soft" onClick={() => onRetry()}>Try all {again} again</Button>}</div>}
      <ul>
        {list.map((u, n) => (
          <li key={u.id} data-state={u.state}>
            <span className="k-state">{u.state === "done" ? <Icon i={Tick02Icon} /> : u.state === "failed" ? <Icon i={Alert02Icon} /> : <Icon i={File01Icon} />}</span>
            <div className="k-grow">
              <span className="k-cut" dir="auto" title={u.name}>{u.name}</span>
              <small className="k-num">{u.state === "failed" ? <span>{u.why}</span> : u.state === "going" ? `${Math.floor((u.part ?? 0) * 100)}% of ${sizeOf(u.size)}` : u.state === "waiting" ? `Waiting, ${sizeOf(u.size)}` : sizeOf(u.size)}</small>
              {u.state === "going" && <Bar.Root value={Math.floor((u.part ?? 0) * 100)} aria-label={u.name}><Bar.Indicator style={{ width: `${(u.part ?? 0) * 100}%` }} /></Bar.Root>}
            </div>
            {u.state === "failed" && !u.refused && <Button small kind="soft" aria-label={`Try ${u.name} again`} onClick={() => { onRetry(u.id); setTimeout(() => box.current?.querySelectorAll<HTMLElement>("li [data-off]")[n]?.focus()); }}>Try again</Button>}
            <IconButton small data-off="" label={u.state === "going" || u.state === "waiting" ? `Cancel ${u.name}` : `Remove ${u.name}`} i={Cancel01Icon} onClick={() => remove(u.id, n)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Steps and tasks ---------- */

export interface FormStep { id: string; name: string; /** What was answered there, or a word about it. */ hint?: string; wrong?: boolean }

/** A fixed order, for something rare. Steps that are done are the way back; nobody jumps ahead. `reached`: how far it has been, if that is further than `at`. */
export function Stepper({ label, steps, at, reached = at, onGo }: { label: string; steps: readonly FormStep[]; at: number; reached?: number; onGo: (n: number) => void }) {
  return (
    <nav className="k-way" aria-label={label}>
      <p>Step {at + 1} of {steps.length}</p>
      <ol>
        {steps.map((s, n) => {
          const state = n === at ? "now" : s.wrong ? "wrong" : n < at || n <= reached ? "done" : "later";
          const body = <><span className="k-way-mark" aria-hidden>{state === "done" ? <Icon i={Tick02Icon} size={14} /> : state === "wrong" ? <Icon i={Alert02Icon} size={14} /> : n + 1}</span><span className="k-grow"><b className="k-stands" dir="auto">{s.name}</b>{state !== "now" && <span className="k-unseen">{state === "done" ? ", done" : state === "wrong" ? ", has a mistake" : ", not yet"}</span>}{s.hint && <small className="k-cut" dir="auto">{s.hint}</small>}</span></>;
          return <li key={s.id} data-state={state}>{state === "done" || state === "wrong" ? <button type="button" onClick={() => onGo(n)}>{body}</button> : <div aria-current={state === "now" ? "step" : undefined}>{body}</div>}</li>;
        })}
      </ol>
    </nav>
  );
}

/** Back and on, named after where they lead. */
export const StepButtons = ({ steps, at, busy, last = "Send", onBack, onNext }: { steps: readonly FormStep[]; at: number; busy?: boolean; /** What the end does. */ last?: string; onBack: () => void; onNext?: () => void }) => (
  <div className="k-way-go">{at > 0 && <Button kind="soft" onClick={onBack}>Back: {steps[at - 1]!.name}</Button>}<Button kind="main" busy={busy} type={onNext ? "button" : "submit"} onClick={onNext}>{at === steps.length - 1 ? last : `Next: ${steps[at + 1]!.name}`}</Button></div>
);

export interface Task { id: string; name: string; hint?: string; state: "open" | "started" | "done" | "locked"; href?: string }
const TASK_WORD = { open: "Not started", started: "In progress", done: "Completed", locked: "Can’t start yet" } as const;

/** Parts of something long that people do in their own order and not in one sitting. Not for showing the answers. */
export function TaskList({ label, tasks, onOpen, words = TASK_WORD }: { label: string; tasks: readonly Task[]; onOpen?: (id: string) => void; words?: Record<Task["state"], string> }) {
  const id = useId();
  return (
    <section className="k-tasks" aria-labelledby={id}>
      <header className="k-line"><h3 id={id} className="k-grow">{label}</h3><small className="k-num">{tasks.filter((t) => t.state === "done").length} of {tasks.length} completed</small></header>
      <ul>
        {tasks.map((t) => {
          const body = <><span className="k-grow"><b className="k-stands" dir="auto">{t.name}</b>{t.hint && <small className="k-stands" dir="auto">{t.hint}</small>}</span><span className="k-task-state"><TaskMark state={t.state} />{words[t.state]}</span></>;
          return <li key={t.id} data-state={t.state}>{t.state === "locked" ? <div>{body}</div> : t.href ? <a href={t.href} onClick={(e) => onOpen && (e.preventDefault(), onOpen(t.id))}>{body}</a> : <button type="button" onClick={() => onOpen?.(t.id)}>{body}</button>}</li>;
        })}
      </ul>
    </section>
  );
}
/** Empty, half and ticked circles: read without colour. */
const TaskMark = ({ state }: { state: Task["state"] }) => state === "locked" ? <Icon i={SquareLock02Icon} size={16} /> : <span className="k-task-mark" data-state={state} aria-hidden>{state === "done" && <Icon i={Tick02Icon} size={12} />}</span>;
