import { Alert02Icon, Cancel01Icon, InformationCircleIcon, Notification03Icon, PencilEdit02Icon, Settings01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Popover as Pop } from "radix-ui";
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Button, cn, Icon, IconButton, Tip, type IconSvgElement } from "./basics";
import { onEnter, plain, some } from "./behaviour";
import { Empty, Skeleton } from "./feedback";
import { SearchField, TextArea } from "./inputs";
import { Fold } from "./layout";
import { Glide, Unfold } from "./motion";
import { clock } from "./moves";

/* ---------- A value that is changed where it stands ---------- */

/** Reads as text and can be pressed. Enter saves, Escape goes back. Leaving a changed text neither saves nor loses it: the box stays open.
    `onSave` may take its time, and may fail: throw an Error, and its message is shown under the text, which is still there. `why`: it can't be changed, and this is the reason. */
export function InlineEdit({ label, value, onSave, check, placeholder = "Nothing yet", long, why }: { label: string; value: string; onSave: (v: string) => void | Promise<void>; check?: (v: string) => string | null | undefined; placeholder?: string; long?: boolean; why?: string }) {
  const id = useId(), box = useRef<HTMLDivElement>(null), back = useRef(false);
  const [text, setText] = useState<string | null>(null), [was, setWas] = useState(value);
  const [busy, setBusy] = useState(false), [bad, setBad] = useState<string | null>(null), [done, setDone] = useState(false);
  const open = text !== null;
  useLayoutEffect(() => {
    if (open) { const el = box.current!.querySelector<HTMLInputElement>("input, textarea")!; el.focus({ preventScroll: true }); el.select(); }
    else if (back.current) (back.current = false, box.current!.querySelector<HTMLElement>("button")?.focus({ preventScroll: true }));
  }, [open]);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), clock("--t-seen"));
    return () => clearTimeout(t);
  }, [done]);
  const start = () => { setText(value); setWas(value); setBad(null); setDone(false); };
  const close = (focus = true) => { back.current = focus; setText(null); setBad(null); };
  const save = async () => {
    if (busy || text === null) return;
    const next = text.trim();
    if (next === value) return close();
    const wrong = check?.(next);
    if (wrong) return setBad(wrong);
    setBusy(true); setBad(null);
    try { await onSave(next); close(); setDone(true); }
    catch (e) { setBad(e instanceof Error && e.message ? e.message : "It couldn’t be saved. Try again."); }
    finally { setBusy(false); }
  };
  const tie = { id, "aria-invalid": bad ? true as const : undefined, "aria-describedby": bad ? `${id}e` : undefined, readOnly: busy, value: text ?? "" };
  return (
    <div className="k-edit" ref={box}>
      {open ? <label htmlFor={id}>{label}</label> : <span className="k-label">{label}</span>}
      {open ? (
        <div className="k-edit-in" onKeyDown={(e) => { if (e.key === "Escape" && !busy) { e.stopPropagation(); close(); } }}
          onBlur={(e) => { if (!busy && !e.currentTarget.contains(e.relatedTarget) && text.trim() === value) close(false); }}>
          {long ? <TextArea {...tie} onChange={(e) => (setText(e.target.value), setBad(null))} onKeyDown={(e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) (e.preventDefault(), void save()); }} />
            : <input dir="auto" className="k-input" {...tie} onChange={(e) => (setText(e.target.value), setBad(null))} onKeyDown={onEnter(() => void save())} />}
          <div className="k-line" style={{ gap: 4 }}><Button small kind="soft" busy={busy} onClick={() => void save()}>{busy ? "Saving" : "Save"}</Button><Button small disabled={busy} onClick={() => close()}>Cancel</Button>{long && <small className="k-edit-key">Ctrl+Enter saves</small>}</div>
          {bad && <small id={`${id}e`} role="alert" className="k-bad"><Icon i={Alert02Icon} size={16} /><span>{bad}</span></small>}
          {value !== was && <small role="status">Meanwhile somebody changed it to “<bdi>{value}</bdi>”. Saving puts yours in its place.</small>}
        </div>
      ) : why ? (
        <p className="k-edit-off"><span dir="auto" className="k-each">{value || placeholder}</span><small>{why}</small></p>
      ) : (
        <button type="button" className="k-edit-read" aria-label={`${label}: ${value || placeholder}. Change it`} onClick={start}>
          <span dir="auto" className={cn("k-each", !value && "k-dim")}>{value || placeholder}</span><Icon i={done ? Tick02Icon : PencilEdit02Icon} size={16} />
        </button>
      )}
      <span role="status" className="k-unseen">{done ? "Saved" : ""}</span>
    </div>
  );
}

/* ---------- What happened while you were away ---------- */

export interface NoteData { id: string; title: string; line?: string; time: string; group: string; unread?: boolean; gone?: boolean; i?: IconSvgElement }

/** The list behind the bell. Groups come in the order of the list; put what needs an answer first. Each one says enough to be understood here. */
export function NotificationCentre({ list, onOpen, onRead, onReadAll, onSettings, onMore, state = "ready", onRetry }: { list: NoteData[]; onOpen: (id: string) => void; onRead: (id: string, read: boolean) => void; onReadAll: () => void; onSettings?: () => void; onMore?: () => void; state?: "ready" | "loading" | "more" | "failed"; onRetry?: () => void }) {
  const groups = [...new Set(list.map((n) => n.group))], fresh = list.some((n) => n.unread);
  return (
    <section className="k-notes" aria-label="Notifications">
      <header><h2>Notifications</h2>{fresh && <Button small onClick={onReadAll}>Mark all as read</Button>}{onSettings && <IconButton small label="Which ones arrive" i={Settings01Icon} onClick={onSettings} />}</header>
      <div className="k-scroll">
        {state === "loading" ? <div style={{ padding: "8px 14px 18px" }}><Skeleton label="Loading the notifications" widths={["70%", "92%", "58%", "84%"]} /></div>
          : state === "failed" && !list.length ? <Empty alert title="They couldn’t be loaded" text="You may be offline. Nothing is lost."><Button kind="soft" onClick={onRetry}>Try again</Button></Empty>
          : !list.length ? <Empty title="Nothing new" text="What finishes or needs you while you’re away is kept here." />
          : groups.map((g) => (
            <section key={g} aria-label={g}>
              <h3>{g}</h3>
              <ul>{list.filter((n) => n.group === g).map((n) => (
                <li key={n.id} className="k-note" data-unread={n.unread || undefined}>
                  <button type="button" className="k-row" disabled={n.gone} onClick={() => onOpen(n.id)}>
                    <span className="k-note-i">{n.i && <Icon i={n.i} size={18} />}</span>
                    <span className="k-grow"><b dir="auto">{n.unread && <span className="k-unseen">Unread: </span>}{n.title}</b><small><span dir="auto">{n.gone ? "This isn’t there any more" : n.line}</span><time className="k-num" dir="auto">{n.time}</time></small></span>
                  </button>
                  <Tip text={n.unread ? "Mark as read" : "Mark as unread"} side="left"><button type="button" className="k-note-dot" aria-label={`${n.unread ? "Mark as read" : "Mark as unread"}: ${n.title}`} onClick={() => onRead(n.id, !!n.unread)}><i /></button></Tip>
                </li>
              ))}</ul>
            </section>
          ))}
        {onMore && list.length > 0 && state !== "loading" && <div style={{ padding: "4px 8px 8px" }}><Button small busy={state === "more"} onClick={state === "failed" ? onRetry : onMore}>{state === "more" ? "Loading" : state === "failed" ? "Couldn’t load more. Try again" : "Show older ones"}</Button></div>}
      </div>
    </section>
  );
}

/** The number counts only what needs an answer. That something is new, a dot says. `children`: the NotificationCentre. */
export function Bell({ needs = 0, fresh, open, onOpen, children }: { needs?: number; fresh?: boolean; open?: boolean; onOpen?: (o: boolean) => void; children: ReactNode }) {
  const name = `Notifications${needs ? `, ${needs} need${needs === 1 ? "s" : ""} you` : fresh ? ", new ones" : ""}`;
  return (
    <Pop.Root open={open} onOpenChange={onOpen}>
      <Pop.Trigger asChild><button type="button" className="k-btn k-bell" data-round aria-label={name} title="Notifications"><Icon i={Notification03Icon} />{needs > 0 ? <span className="k-num" aria-hidden>{needs > 99 ? "99+" : needs}</span> : fresh && <i aria-hidden />}</button></Pop.Trigger>
      <Pop.Portal><Pop.Content className="k-pop k-pop-notes" aria-label="Notifications" align="end" sideOffset={6} collisionPadding={8} onOpenAutoFocus={(e) => (e.preventDefault(), (e.target as HTMLElement).focus())}>{children}</Pop.Content></Pop.Portal>
    </Pop.Root>
  );
}

/* ---------- The state of the whole app ---------- */

export interface BannerData { id: string; text: string; kind?: "info" | "ask" | "bad"; action?: { name: string; do: () => void }; stays?: boolean }
/** Under the header, for what is true for the whole app (offline, maintenance). One at a time, the worst first; the others wait behind it.
    `stays`: it goes only when it isn't true any more. */
export function Banner({ list, onClose }: { list: BannerData[]; onClose: (id: string) => void }) {
  const rank = { bad: 0, ask: 1, info: 2 };
  const all = [...list].sort((a, b) => rank[a.kind ?? "info"] - rank[b.kind ?? "info"]), first = all[0];
  const last = useRef(first);
  if (first) last.current = first;
  const b = first ?? last.current; // while it folds away it shows what it showed
  return (
    <Unfold open={!!first}>
      {b && (
        <div className="k-banner" data-kind={b.kind ?? "info"} role={b.kind === "bad" ? "alert" : "status"}>
          <Icon i={b.kind === "bad" ? Alert02Icon : InformationCircleIcon} />
          <p dir="auto">{b.text}</p>
          {all.length > 1 && <small className="k-num" dir="auto">and {all.length - 1} more</small>}
          {b.action && <Button small kind="soft" onClick={b.action.do}>{b.action.name}</Button>}
          {!b.stays && <IconButton small label="Close" i={Cancel01Icon} onClick={() => onClose(b.id)} />}
        </div>
      )}
    </Unfold>
  );
}

/* ---------- What happened, in order ---------- */

export interface Happening { id: string; at: Date; who: string; did: string; what?: string; times?: number; i?: IconSvgElement; more?: ReactNode; mine?: boolean }

/** Newest first, by day. The same thing done again and again is one line (`times`). What others do meanwhile waits behind a button, so nothing moves away
    while you read; what you did yourself (`mine`) is there at once. */
export function Timeline({ label, list, now = new Date(), locale, empty = "Nothing has happened yet" }: { label: string; list: Happening[]; now?: Date; locale?: string; empty?: string }) {
  const [seen, setSeen] = useState(() => new Set(list.map((e) => e.id)));
  const fresh = list.filter((e) => !seen.has(e.id) && !e.mine);
  const all = list.filter((e) => seen.has(e.id) || e.mine).sort((a, b) => +b.at - +a.at);
  const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const name = (d: Date) => {
    const n = Math.round((day(now) - day(d)) / 864e5);
    return n < 7 && n >= 0 ? (n < 2 ? new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(-n, "day").replace(/^./, (c) => c.toLocaleUpperCase(locale)) : d.toLocaleDateString(locale, { weekday: "long" })) : d.toLocaleDateString(locale, { day: "numeric", month: "long", ...(d.getFullYear() !== now.getFullYear() && { year: "numeric" }) });
  };
  const days = [...new Set(all.map((e) => day(e.at)))];
  return (
    <section className="k-events" aria-label={label}>
      <div role="status">{fresh.length > 0 && <Button small className="k-enter" onClick={() => setSeen(new Set(list.map((e) => e.id)))}>Show {some(fresh.length, "new one")}</Button>}</div>
      {!all.length && <p className="k-dim">{empty}</p>}
      <Glide order={all.map((e) => e.id).join()}>
        {days.map((d) => (
          <section key={d} aria-label={name(new Date(d))}>
            <h3 data-glide={`day ${d}`}>{name(new Date(d))}</h3>
            <ol>{all.filter((e) => day(e.at) === d).map((e) => (
              <li key={e.id} data-glide={e.id}>
                <span className="k-event-i">{e.i ? <Icon i={e.i} size={16} /> : <i />}</span>
                <div className="k-grow">
                  <p dir="auto"><b>{e.who}</b> {e.did}{e.what && <> <bdi>{e.what}</bdi></>}{e.times && e.times > 1 && <span className="k-dim">, {e.times} times</span>}</p>
                  {e.more}
                </div>
                <Tip text={e.at.toLocaleString(locale, { dateStyle: "full", timeStyle: "short" })} side="left"><time className="k-num" dateTime={e.at.toISOString()}>{e.at.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" })}</time></Tip>
              </li>
            ))}</ol>
          </section>
        ))}
      </Glide>
    </section>
  );
}

/* ---------- The first time ---------- */

export interface Step { id: string; name: string; hint: string; done?: boolean; action?: { name: string; do: () => void } }
/** A few real things to do, not a tour. The next one is open; any can be done first. It can be put away at any time, and says when it's finished. */
export function FirstRun({ title, steps, onHide, finished = "That’s all. You’re set up." }: { title: string; steps: Step[]; onHide: () => void; finished?: string }) {
  const next = steps.find((s) => !s.done), [on, setOn] = useState<string | null | undefined>(), n = steps.filter((s) => s.done).length;
  const was = useRef(next?.id);
  if (was.current !== next?.id) { was.current = next?.id; if (on !== undefined) setOn(undefined); } // one was finished: the next one opens
  const at = on === undefined ? next?.id : on, id = useId();
  return (
    <section className="k-first" aria-label={title}>
      <header><div className="k-grow"><h2>{title}</h2><small className="k-num" dir="auto" role="status">{next ? `${n} of ${steps.length} done` : finished}</small></div><Button small onClick={onHide}>{next ? "Hide this" : "Close"}</Button></header>
      <ol>{steps.map((s) => {
        const open = at === s.id && !s.done;
        return (
          <li key={s.id} data-done={s.done || undefined} data-open={open || undefined}>
            <button type="button" aria-expanded={s.done ? undefined : open} aria-controls={s.done ? undefined : `${id}${s.id}`} disabled={s.done} onClick={() => setOn(open ? null : s.id)}><span className="k-first-mark">{s.done && <Icon i={Tick02Icon} size={14} />}</span><span dir="auto">{s.name}{s.done && <span className="k-unseen">, done</span>}</span></button>
            <div id={`${id}${s.id}`}><Unfold open={open}><div className="k-first-in"><p>{s.hint}</p>{s.action && <Button small kind="soft" onClick={s.action.do}>{s.action.name}</Button>}</div></Unfold></div>
          </li>
        );
      })}</ol>
    </section>
  );
}

/* ---------- Settings ---------- */

export interface Setting { name: string; hint?: string; why?: string; words?: string; control: ReactNode }
export interface SettingGroup { id: string; name: string; i?: IconSvgElement; list: Setting[]; more?: Setting[] }
/** One group at a time, one column. Everything works at once, there is no Save. What can't be changed now stays and says why. More than twenty get a search box.
    `about` stands at the end: name, version, where to report a mistake. */
export function SettingsPage({ title = "Settings", groups, about, start, search }: { title?: string; groups: SettingGroup[]; about?: ReactNode; start?: string; search?: boolean }) {
  const [at, setAt] = useState(start ?? groups[0]!.id), [find, setFind] = useState("");
  const many = search ?? groups.reduce((n, g) => n + g.list.length + (g.more?.length ?? 0), 0) > 20;
  const want = plain(find).trim().split(/\s+/).filter(Boolean);
  const hit = (s: Setting, g: SettingGroup) => { const t = plain(`${s.name} ${s.hint ?? ""} ${s.words ?? ""} ${g.name}`); return want.every((w) => t.includes(w)); };
  const shown = want.length ? groups.map((g) => ({ ...g, list: [...g.list, ...(g.more ?? [])].filter((s) => hit(s, g)), more: undefined as Setting[] | undefined })).filter((g) => g.list.length) : groups.filter((g) => g.id === at);
  return (
    <section className="k-settings" aria-label={title}><div>
      <nav aria-label={`${title}, groups`}>
        <h2>{title}</h2>
        {many && <SearchField label="Find a setting" value={find} onChange={setFind} />}
        <div className="k-settings-groups">{groups.map((g) => <button key={g.id} type="button" className="k-btn" aria-current={!want.length && g.id === at ? "page" : undefined} onClick={() => (setAt(g.id), setFind(""))}>{g.i && <Icon i={g.i} size={18} />}{g.name}</button>)}</div>
      </nav>
      <div className="k-settings-in">
        {want.length > 0 && <p role="status" className="k-unseen">{some(shown.reduce((n, g) => n + g.list.length, 0), "setting")} found</p>}
        {!shown.length && <Empty title={`Nothing about “${find.trim()}”`} text="Try the thing you want to change: “sound”, “size”, “language”." />}
        {shown.map((g) => (
          <section key={g.id} aria-label={g.name}>
            <h3>{g.name}</h3>
            {g.list.map((s) => <OneSetting key={s.name} {...s} />)}
            {g.more && g.more.length > 0 && <div style={{ paddingTop: 10 }}><Fold line={`${g.more.length} more, rarely needed`}>{g.more.map((s) => <OneSetting key={s.name} {...s} />)}</Fold></div>}
          </section>
        ))}
        {about && !want.length && <footer>{about}</footer>}
      </div>
    </div></section>
  );
}
const OneSetting = ({ name, hint, why, control }: Setting) => (
  <div className="k-setting" data-off={why ? "" : undefined}><div><b>{name}</b>{(why ?? hint) && <small>{why ?? hint}</small>}</div><div className="k-setting-do" inert={!!why}>{control}</div></div>
);

/* ---------- Small figures, without a library ---------- */

/** The shape of a row of numbers, next to the number itself. No axis: for reading values, draw a real chart. A gap (`null`) stays a gap.
    `says` is what somebody hears who can't see it; without it, the first, the last, the lowest and the highest. */
export function Sparkline({ label, values, says, width = 96, height = 28 }: { label: string; values: (number | null)[]; says?: string; width?: number; height?: number }) {
  const real = values.filter((v): v is number => v !== null), low = Math.min(...real), high = Math.max(...real), pad = 3;
  const x = (i: number) => pad + (values.length < 2 ? 0 : (i / (values.length - 1)) * (width - 2 * pad));
  const y = (v: number) => high === low ? height / 2 : pad + (1 - (v - low) / (high - low)) * (height - 2 * pad);
  let pen = false, d = "";
  values.forEach((v, i) => { if (v === null) return void (pen = false); d += `${pen ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`; pen = true; });
  const last = values.findLastIndex((v) => v !== null);
  return (
    <svg className="k-spark" width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${label}: ${says ?? (real.length ? `from ${real[0]} to ${real.at(-1)}, lowest ${low}, highest ${high}` : "no numbers yet")}`}>
      {real.length > 0 && <><path d={d} /><circle cx={x(last)} cy={y(values[last]!)} r="2.5" /></>}
    </svg>
  );
}

/** Which are the largest, and by how much. The name lies on its bar, the numbers end on one line. Give them in the order they should be read. */
export function BarList({ label, list, show = (n) => n.toLocaleString(), onPick }: { label: string; list: { id: string; name: string; value: number }[]; show?: (n: number) => string; onPick?: (id: string) => void }) {
  const most = Math.max(...list.map((r) => r.value), 0);
  return (
    <ol className="k-bars" aria-label={label}>
      {list.map((r) => {
        const inside = <><i style={{ "--k-at": most ? Math.max(0, r.value) / most : 0 } as CSSProperties} aria-hidden /><span className="k-cut" dir="auto">{r.name}</span></>;
        return <li key={r.id}>{onPick ? <button type="button" onClick={() => onPick(r.id)}>{inside}</button> : <div>{inside}</div>}<span className="k-num">{show(r.value)}</span></li>;
      })}
      {!list.length && <li className="k-dim">Nothing to compare yet</li>}
    </ol>
  );
}

/** How much of something limited is used. `parts` says by what. Near the end and over it, words say so, not only a colour. */
export function Meter({ label, value, most, parts, show = (n) => n.toLocaleString(), near = 0.85, full }: { label: string; value: number; most: number; parts?: { name: string; value: number }[]; show?: (n: number) => string; near?: number; full?: string }) {
  const at = most > 0 ? value / most : 0, state = at > 1 ? "over" : at >= near ? "near" : undefined;
  const line = state === "over" ? `${show(value - most)} too much` : state ? `${show(most - value)} left` : undefined;
  const all = parts ?? [{ name: label, value }], scale = Math.max(value, most);
  return (
    <div className="k-meter" data-state={state}>
      <div className="k-line"><span className="k-grow">{label}</span><small className="k-num" dir="auto">{show(value)} of {show(most)}</small></div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={most} aria-valuenow={Math.min(value, most)} aria-valuetext={`${show(value)} of ${show(most)}${line ? `, ${line}` : ""}`}>{all.map((p, i) => <i key={p.name} data-n={i} style={{ flexGrow: p.value / scale }} />)}<span style={{ flexGrow: Math.max(0, 1 - value / scale) }} /></div>
      {parts && <ul>{parts.map((p, i) => <li key={p.name}><i data-n={i} aria-hidden />{p.name}<span className="k-num" dir="auto">{show(p.value)}</span></li>)}</ul>}
      {line && <small className="k-meter-line"><Icon i={Alert02Icon} size={16} /><span dir="auto">{line}{full && `. ${full}`}</span></small>}
    </div>
  );
}
