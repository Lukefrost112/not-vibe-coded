import { Alert02Icon, ArrowDown01Icon, ArrowLeft01Icon, ArrowMoveDownRightIcon, ArrowRight01Icon, Cancel01Icon, HelpCircleIcon, LayoutTwoColumnIcon, Mic01Icon, MicOff01Icon, PlusSignIcon, RefreshIcon, StopIcon, Tick02Icon, UnavailableIcon, VolumeHighIcon } from "@hugeicons/core-free-icons";
import { Collapsible, HoverCard } from "radix-ui";
import { Fragment, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Button, cn, CopyButton, Dots, Icon, IconButton, type IconSvgElement } from "./basics";
import { since, some } from "./behaviour";
import { TextArea } from "./inputs";
import { Facts } from "./lists";
import { Done } from "./motion";
import { Arrive, Steady } from "./moves";

/* ---------- What it thought ---------- */

/** Open while it thinks, closed when the answer begins, unless you opened or closed it yourself: then it stays as you left it. While it runs only the last lines show,
    so the answer's place doesn't run away. `seconds`: how long it has taken. */
export function Reasoning({ text, working, seconds }: { text: string; working: boolean; seconds: number }) {
  const [mine, setMine] = useState<boolean | null>(null);
  const open = mine ?? working, took = since(0, seconds * 1000);
  return (
    <Collapsible.Root open={open} onOpenChange={setMine} className="k-think">
      <Collapsible.Trigger className="k-fold"><Icon i={ArrowRight01Icon} size={16} />{working ? <><span>Thinking</span><Dots /><small className="k-num" aria-hidden>{took}</small></> : <span dir="auto">Thought for {took}</span>}</Collapsible.Trigger>
      <span role="status" className="k-unseen">{working ? "Thinking" : ""}</span>
      <Collapsible.Content className="k-fold-in"><div className="k-thought k-select-text" data-live={(working && mine === null) || undefined} aria-busy={working}><div>{text.split(/\n{2,}/).map((p, i) => <p key={i} dir="auto" className="k-each">{p}</p>)}</div></div></Collapsible.Content>
    </Collapsible.Root>
  );
}

/* ---------- What it did ---------- */

const STEP = 200;
/** A long text without a scroll box of its own: a few lines, and the rest when asked for. `end`: the last lines matter (what a command printed), not the first. */
export function LongLines({ text, most = 10, end, label }: { text: string; most?: number; end?: boolean; label: string }) {
  const lines = text.replace(/\n+$/, "").split("\n"), [n, setN] = useState(most);
  // One or two lines more than fit: then all of them. A button for one line is a joke.
  const all = lines.length <= n + 2, shown = all ? lines : end ? lines.slice(-n) : lines.slice(0, n), left = lines.length - shown.length;
  const more = left > 0 && <button type="button" className="k-lines-more" onClick={() => setN(n + STEP)}>{left > STEP ? `Show ${STEP} more of ${left.toLocaleString()}` : `Show ${some(left, "more line", "more lines")}`}{end ? " above" : ""}</button>;
  return (
    <div className="k-long" role="group" aria-label={label}>
      {end && more}
      <pre dir="ltr" className="k-select-text" data-cut={left > 0 ? (end ? "top" : "bottom") : undefined}>{shown.join("\n")}</pre>
      {!end && more}
      {n > most && lines.length > most + 2 && <button type="button" className="k-lines-more" onClick={() => setN(most)}>Show less</button>}
      <CopyButton text={() => text} label={`Copy: ${label}`} />
    </div>
  );
}

export type ToolState = "writing" | "asks" | "running" | "done" | "failed" | "denied" | "stopped";
const TOOL: Record<ToolState, { i?: IconSvgElement; word?: string }> = {
  writing: {}, running: {}, asks: { i: HelpCircleIcon }, done: { i: Tick02Icon }, failed: { i: Alert02Icon, word: "Failed" }, denied: { i: UnavailableIcon, word: "Not allowed" }, stopped: { i: StopIcon, word: "Stopped" },
};
/** One thing it does, in one line that says how far it is: `say` in three tenses, so nobody takes what is only proposed for done. The line opens to what went in and what came out.
    It asks in the line itself. For many of them in a row, count them instead: `ToolSummary`. */
export function ToolCall({ state, say, what, input, output, took, open, onAnswer }: { state: ToolState; say: { asks: string; now: string; done: string }; what?: string; input?: string; output?: string; took?: string; open?: boolean; onAnswer?: (yes: boolean) => void }) {
  const t = TOOL[state], line = state === "asks" || state === "denied" ? say.asks : state === "done" || state === "failed" ? say.done : say.now;
  const has = !!(input || output) && state !== "writing", live = state === "writing" || state === "running";
  return (
    <Collapsible.Root defaultOpen={open} className="k-tool" data-state-of={state}>
      <div className="k-tool-line">
        <Collapsible.Trigger disabled={!has} className="k-tool-open"><span className="k-state">{live ? <Dots /> : <Icon i={t.i!} size={18} />}</span><span className="k-tool-say">{line}</span>{what && <code className="k-cut" dir="ltr">{what}</code>}{t.word && <em>{t.word}</em>}{took && <small className="k-num"><bdi>{took}</bdi></small>}{has && <Icon i={ArrowDown01Icon} size={16} />}</Collapsible.Trigger>
        {/* Beside the button, not in it: what is inside a button isn't announced when it changes. */}
        <span role="status" className="k-unseen">{[line, what, t.word].filter(Boolean).join(" ")}</span>
        {state === "asks" && onAnswer && <span className="k-tool-ask"><Button small onClick={() => onAnswer(false)}>Don’t allow</Button><Button small kind="main" onClick={() => onAnswer(true)}>Allow</Button></span>}
      </div>
      <Collapsible.Content className="k-fold-in"><div className="k-tool-in">
        {input && <><h4>What went in</h4><LongLines text={input} label="What went in" /></>}
        {output !== undefined ? <><h4>{state === "failed" ? "What went wrong" : "What came out"}</h4>{output ? <LongLines text={output} label="What came out" end /> : <p className="k-dim">Nothing. It gave no output.</p>}</> : live && <p className="k-dim">Nothing has come out yet.</p>}
      </div></Collapsible.Content>
    </Collapsible.Root>
  );
}

/* ---------- Where it knows it from ---------- */

export interface SourceData { title: string; site: string; url: string; quote?: string }
/** A number in the text. Point at it, or tab to it, for the passage it stands on; press it to go there. One that leads nowhere says so. */
export function Cite({ n, source }: { n: number; source?: SourceData }) {
  const mark = source ? <a className="k-cite" href={source.url} target="_blank" rel="noreferrer" aria-label={`Source ${n}: ${source.title}, ${source.site}`}>{n}</a> : <span className="k-cite" data-none tabIndex={0} role="img" aria-label="No source for this">?</span>;
  return (
    <HoverCard.Root openDelay={200} closeDelay={150}>
      <HoverCard.Trigger asChild>{mark}</HoverCard.Trigger>
      <HoverCard.Portal><HoverCard.Content className="k-pop k-source-card" sideOffset={6} collisionPadding={12}>
        {source ? <>{source.quote && <blockquote dir="auto">{source.quote}</blockquote>}<b dir="auto">{source.title}</b><small>{source.site}</small></> : <><b>No source for this</b><small>It was marked as a quotation, but nothing came with it. Check it before you use it.</small></>}
      </HoverCard.Content></HoverCard.Portal>
    </HoverCard.Root>
  );
}
/** A text with `[1]` in it becomes one with marks. `[4]` without a fourth source is marked as missing, not left out. */
export const Cited = ({ text, sources }: { text: string; sources: SourceData[] }) => <>{text.split(/(\s*\[\d+\])/).map((p, i) => { const n = /\[(\d+)\]/.exec(p); return n && i % 2 ? <Cite key={i} n={+n[1]!} source={sources[+n[1]! - 1]} /> : <Fragment key={i}>{p}</Fragment>; })}</>;
/** The same sources under the answer, for touch, for printing, and for whoever wants all of them. */
export const Sources = ({ list }: { list: SourceData[] }) => (
  <Collapsible.Root>
    <Collapsible.Trigger className="k-fold"><Icon i={ArrowRight01Icon} size={16} /><span dir="auto">{some(list.length, "source")}</span></Collapsible.Trigger>
    <Collapsible.Content className="k-fold-in"><ol className="k-sources">{list.map((s, i) => <li key={s.url}><span className="k-num k-dim">{i + 1}</span><span><a className="k-link" href={s.url} target="_blank" rel="noreferrer" dir="auto">{s.title}</a><small>{s.site}</small></span></li>)}</ol></Collapsible.Content>
  </Collapsible.Root>
);

/* ---------- What to say next ---------- */

/** Things you could say, as buttons. `start`: at the beginning, larger, each with what it's for. Otherwise: after an answer, one line each. Three or four, and not one that was turned down already. */
export const Suggestions = ({ list, onPick, start, label = "You could say" }: { list: { text: string; about?: string }[]; onPick: (text: string) => void; start?: boolean; label?: string }) => (
  <Arrive className="k-suggest" data-start={start || undefined} role="group" aria-label={label}>
    {list.map((s) => <button key={s.text} type="button" onClick={() => onPick(s.text)}>{!start && <Icon i={ArrowMoveDownRightIcon} size={16} />}<span><span dir="auto">{s.text}</span>{s.about && <small dir="auto">{s.about}</small>}</span></button>)}
  </Arrive>
);

/* ---------- More than one answer ---------- */

/** "2 of 3" with an arrow on each side. For versions of an answer, and for the branches that begin where you changed what you said. */
export function Pager({ at, of, onAt, what = "version" }: { at: number; of: number; onAt: (i: number) => void; what?: string }) {
  return (
    <span className="k-pager" role="group" aria-label={`Choose the ${what}`}>
      <IconButton small label={`Earlier ${what}`} i={ArrowLeft01Icon} aria-disabled={at === 0 || undefined} onClick={() => at > 0 && onAt(at - 1)} />
      <small className="k-num" dir="auto" role="status">{at + 1} of {of}</small>
      <IconButton small label={`Later ${what}`} i={ArrowRight01Icon} aria-disabled={at === of - 1 || undefined} onClick={() => at < of - 1 && onAt(at + 1)} />
    </span>
  );
}
/** Every version stays. Go through them, look at them side by side, or ask for another. */
export function Variations({ list, at, onAt, onAgain, working }: { list: { id: string; body: ReactNode; about?: string }[]; at: number; onAt: (i: number) => void; onAgain?: () => void; working?: boolean }) {
  const [side, setSide] = useState(false), many = list.length > 1;
  return (
    <section className="k-versions" aria-label="Versions">
      {side && many ? <div className="k-side k-scroll" tabIndex={0} role="region" aria-label="All versions side by side">{list.map((v, i) => <article key={v.id} aria-label={`Version ${i + 1}`} data-on={i === at || undefined}><header><b>Version {i + 1}</b>{i === at ? <small>In use</small> : <Button small kind="soft" onClick={() => (onAt(i), setSide(false))}>Use this one</Button>}</header>{v.about && <small>{v.about}</small>}<div>{v.body}</div></article>)}</div>
        : <div>{list[at]?.body}</div>}
      <footer>
        {many && !side && <Pager at={at} of={list.length} onAt={onAt} />}
        {many && <Button small aria-pressed={side} onClick={() => setSide(!side)}><Icon i={LayoutTwoColumnIcon} size={16} />Side by side</Button>}
        {onAgain && <Button small busy={working} onClick={onAgain}>{!working && <Icon i={RefreshIcon} size={16} />}{working ? "Writing another" : "Try again"}</Button>}
      </footer>
    </section>
  );
}

/* ---------- Work that takes minutes ---------- */

export interface Part { id: string; name: string; state: "done" | "working" | "failed"; took?: string }
/** Counted, with a clock, a stop, and what there is already. Steps stay as a list instead of flashing by. Stopped or failed, what was made is kept, and it says so. */
export function LongRun({ title, state, done, all, unit = "parts", from, now, parts, note, children, onStop, onGoOn }: { title: string; state: "working" | "done" | "stopped" | "failed"; done: number; all: number; unit?: string; from: number; now: number; parts: Part[]; note?: string; children?: ReactNode; onStop: () => void; onGoOn?: () => void }) {
  const [open, setOpen] = useState(false), id = useId(), end = useRef(now);
  if (state === "working") end.current = now; // the clock stops with the work
  const shown = open ? parts : parts.slice(-3), took = since(from, end.current);
  const says = state === "done" ? `All ${all} ${unit}, in ${took}` : `${done} of ${all} ${unit}, ${took}`;
  return (
    <section className="k-long-run" data-run={state} aria-label={title}>
      <header>
        <h3 className="k-grow" dir="auto">{title}</h3>
        {state === "working" ? <Button small kind="soft" data-stop="" onClick={onStop}><Icon i={StopIcon} size={16} />Stop</Button> : state === "done" ? <Done size={24} /> : onGoOn && <Button small kind="soft" onClick={onGoOn}>Go on from here</Button>}
      </header>
      <Steady label={state === "working" ? "Working" : state === "done" ? "Finished" : state === "stopped" ? "Stopped" : "It broke off"} value={done} most={all} says={says} run={from} />
      {(state === "stopped" || state === "failed") && <p role="status">{done > 0 ? `The ${done} ${unit} that were made are kept.` : "Nothing had been made yet."}</p>}
      {children && <div className="k-so-far">{children}</div>}
      <ol id={id} aria-label="Steps">{shown.map((p) => <li key={p.id} data-of={p.state}><span className="k-state">{p.state === "working" ? (state === "working" ? <Dots /> : <Icon i={StopIcon} size={16} />) : <Icon i={p.state === "failed" ? Alert02Icon : Tick02Icon} size={16} />}</span><span className="k-grow k-cut" dir="auto">{p.name}</span>{p.state === "failed" && <em>Failed</em>}{p.took && <small className="k-num" dir="auto">{p.took}</small>}</li>)}</ol>
      <footer>{parts.length > 3 && <button type="button" className="k-link" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{open ? "Only the last 3 steps" : `All ${parts.length} steps so far`}</button>}{note && state === "working" && <small>{note}</small>}</footer>
    </section>
  );
}

/* ---------- Before it begins ---------- */

export interface Plan { title: string; steps: string[]; facts?: readonly (readonly [string, ReactNode])[] }
/** What it wants to do, before it does it: short, with what it touches and what it costs, and you can change it. Nothing happens until you say so. */
export function PlanApproval({ plan, state = "asks", onApprove, onDecline, onChange }: { plan: Plan; state?: "asks" | "approved" | "declined"; onApprove: () => void; onDecline: () => void; onChange: (steps: string[]) => void }) {
  const [edit, setEdit] = useState<{ id: number; text: string }[] | null>(null), next = useRef(0), box = useRef<HTMLOListElement>(null), opener = useRef<HTMLButtonElement>(null), was = useRef(false);
  const put = (id: number, text: string) => setEdit((e) => e!.map((s) => s.id === id ? { id, text } : s));
  const focus = useRef<"last" | "first" | null>(null);
  useEffect(() => {
    const all = box.current?.querySelectorAll("textarea");
    if (edit && focus.current && all?.length) all[focus.current === "last" ? all.length - 1 : 0]!.focus();
    if (!edit && was.current) opener.current?.focus();
    was.current = !!edit; focus.current = null;
  }, [edit]);
  const steps = edit?.map((s) => s.text.trim()).filter(Boolean) ?? plan.steps;
  return (
    <section className="k-plan" data-plan={state} aria-label={plan.title} onKeyDown={(e) => { if (e.key === "Escape" && edit) (e.stopPropagation(), setEdit(null)); }}>
      <h2 dir="auto">{plan.title}</h2>
      <ol ref={box}>{edit ? edit.map((s, i) => <li key={s.id}><TextArea aria-label={`Step ${i + 1}`} value={s.text} onChange={(e) => put(s.id, e.target.value)} /><IconButton small label={`Take out step ${i + 1}`} i={Cancel01Icon} onClick={() => { focus.current = "last"; setEdit(edit.filter((x) => x.id !== s.id)); }} /></li>) : plan.steps.map((s, i) => <li key={i}><span dir="auto" className="k-each">{s}</span></li>)}</ol>
      {edit && <Button small onClick={() => { focus.current = "last"; setEdit([...edit, { id: next.current++, text: "" }]); }}><Icon i={PlusSignIcon} size={16} />Add a step</Button>}
      {plan.facts && !edit && <div className="k-plan-facts"><Facts of={plan.facts.map(([k, v]) => [k, <bdi key={k}>{v}</bdi>] as const)} /></div>}
      {state === "asks" ? (
        <footer>{edit ? <><Button onClick={() => setEdit(null)}>Leave it as it was</Button><Button kind="main" why={steps.length ? undefined : "Write at least one step"} onClick={() => (onChange(steps), setEdit(null))}>Use this plan</Button></>
          : <><Button onClick={onDecline}>Don’t do it</Button><Button ref={opener} kind="soft" onClick={() => { focus.current = "first"; setEdit(plan.steps.map((text) => ({ id: next.current++, text }))); }}>Change it</Button><Button kind="main" onClick={onApprove}>Start</Button></>}</footer>
      ) : <p className="k-plan-end" role="status"><Icon i={state === "approved" ? Tick02Icon : UnavailableIcon} size={18} />{state === "approved" ? "You said yes. It has begun." : "You said no. Nothing was done."}</p>}
    </section>
  );
}

/* ---------- Speaking ---------- */

export type VoiceState = "off" | "listening" | "writing" | "speaking" | "blocked";
const VOICE: Record<VoiceState, { name: string; i?: IconSvgElement }> = { off: { name: "Speak instead of typing", i: Mic01Icon }, listening: { name: "Stop listening" }, writing: { name: "Writing down what you said" }, speaking: { name: "Stop speaking", i: VolumeHighIcon }, blocked: { name: "The microphone isn’t allowed", i: MicOff01Icon } };
/** The looks of speaking to it; the microphone is yours to connect. `levels`: 0 to 1, one for each bar, the newest last, about ten times a second. You see that it hears **you**,
    so never move the bars without a sound. `line`: what is said next to it. */
export function VoiceButton({ state, levels = [], line, onPress }: { state: VoiceState; levels?: number[]; line?: string; onPress: () => void }) {
  const v = VOICE[state], hears = state === "listening";
  return (
    <span className="k-voice" data-voice={state}>
      <button type="button" className={cn("k-go", "k-mic")} aria-label={v.name} title={v.name} aria-disabled={state === "writing" || undefined} onClick={() => state !== "writing" && onPress()}>
        {hears ? <span className="k-levels" aria-hidden>{[4, 3, 2, 1, 0].map((n) => <i key={n} style={{ "--k-at": Math.min(1, Math.max(0, levels.at(-1 - n) ?? 0)) } as CSSProperties} />)}</span> : v.i ? <Icon i={v.i} /> : <Dots />}
      </button>
      {line && <span role="status" dir="auto">{line}</span>}
    </span>
  );
}
