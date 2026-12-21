import { ArrowDown02Icon, ArrowUp02Icon } from "@hugeicons/core-free-icons";
import { Toolbar as Bar } from "radix-ui";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button, cn, Icon, State, type IconSvgElement, type Status } from "./basics";
import { onEnter } from "./behaviour";
import { Fold } from "./layout";

/** Opens at its end and stays there while new things arrive, but never pulls a reader back down. */
export function FollowEnd({ label, children }: { label: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const stick = useRef(true);
  const at = useRef(0);
  const hand = useRef(-1e9); // when a person last touched it
  const held = useRef(false);
  const [away, setAway] = useState(false);
  const touched = (e: { timeStamp: number }) => void (hand.current = e.timeStamp);
  const bottom = () => box.current?.scrollTo({ top: box.current.scrollHeight });
  const far = (el: HTMLElement) => el.scrollHeight - el.scrollTop - el.clientHeight >= 60;
  useEffect(() => {
    const up = () => void (held.current = false);
    window.addEventListener("pointerup", up);
    const o = new ResizeObserver(() => (stick.current ? bottom() : setAway(far(box.current!))));
    o.observe(inner.current!);
    o.observe(box.current!);
    return () => (window.removeEventListener("pointerup", up), o.disconnect());
  }, []);
  return (
    <div
      ref={box} role="log" aria-label={label} tabIndex={0} className="k-talk"
      onWheel={touched} onKeyDown={touched} onPointerDown={(e) => ((held.current = true), touched(e))} onTouchMove={touched}
      // What you open stays where it is: you are about to read it.
      onClick={(e) => (e.target as Element).closest("[aria-expanded=false]") && (stick.current = false)}
      onScroll={(e) => {
        const el = e.currentTarget;
        // Only a person moving up leaves the end: text that arrives moves the page too.
        const up = el.scrollTop < at.current - 1 && (held.current || e.timeStamp - hand.current < 1000);
        at.current = el.scrollTop;
        if (!far(el)) stick.current = true;
        else if (up) stick.current = false;
        setAway(!stick.current);
      }}
    >
      <div ref={inner}>{children}</div>
      {away && <div className="k-latest"><Button className="k-enter" onClick={() => ((stick.current = true), bottom())}><Icon i={ArrowDown02Icon} /> Latest</Button></div>}
    </div>
  );
}

/** What you said. A long paste is folded: it is yours, you know it. */
export function You({ text, from }: { text: string; from?: string }) {
  const long = text.length > 1200 || text.split("\n").length > 14;
  const [all, setAll] = useState(false);
  return (
    <div className="k-you" data-from={from}>
      {from && <small style={{ display: "block" }}>From {from}</small>}
      <div dir="auto" className={cn("k-each k-select-text", long && !all && "k-folded")}>{text}</div>
      {long && <button type="button" className="k-link" aria-expanded={all} onClick={() => setAll(!all)}>{all ? "Show less" : "Show all"}</button>}
    </div>
  );
}

/** What was done, counted, in one line. Open it and each step is there with what came out. */
export const ToolSummary = ({ line, failed = 0, steps }: { line: string; failed?: number; steps: { did: string; in?: string; out?: string }[] }) => (
  <Fold line={line} bad={failed ? `${failed} failed` : undefined}>
    <div style={{ paddingInlineStart: 24 }}>
      {steps.map((s, i) => <Fold key={i} line={s.did}><div className="k-detail" dir="ltr">{s.in && <pre className="k-scroll" tabIndex={0}>{s.in}</pre>}<pre className="k-scroll" tabIndex={0}>{s.out || "It gave no output."}</pre></div></Fold>)}
    </div>
  </Fold>
);

/** Something to look at that was made. It opens beside. */
export const OutputCard = ({ i, title, kind, onOpen }: { i: IconSvgElement; title: string; kind: string; onOpen: () => void }) => (
  <button type="button" className="k-output" onClick={onOpen}><Icon i={i} /><span style={{ minWidth: 0 }}><span className="k-cut" dir="auto">{title}</span><small>{kind}</small></span></button>
);

/** Notes about a part of a text stand next to it. Point at a note and its part lights up. */
export const Noted = ({ notes, children }: { notes: ReactNode; children: ReactNode }) => <section className="k-noted"><aside>{notes}</aside><div>{children}</div></section>;

/** The line that says what is going on becomes the question, and back. Nothing moves away from where you looked. */
export function StatusOrQuestion({ status, line, question, yes = "Yes", no = "No", onAnswer }: { status: Status; line: string; question?: string; yes?: string; no?: string; onAnswer: (yes: boolean) => void }) {
  return (
    <div className="k-turn-into" data-ask={question ? "" : undefined} role="group" aria-label="Status">
      <State status={question ? "waiting" : status} /><span className="k-grow" role="status" dir="auto">{question ?? line}</span>
      {question && <><Button onClick={() => onAnswer(false)}>{no}</Button><Button kind="main" onClick={() => onAnswer(true)}>{yes}</Button></>}
    </div>
  );
}

/** One line that can stay over other windows: who, what, and a place to say something. */
export function QuickBar({ name, status, line, onSend }: { name: string; status: Status; line: string; onSend: (text: string) => void }) {
  const [text, setText] = useState("");
  const send = () => text.trim() && (onSend(text.trim()), setText(""));
  return (
    <div className="k-dock">
      <div className="k-line" style={{ padding: "10px 18px 0" }}><State status={status} /><b className="k-cut" dir="auto">{name}</b><small className="k-cut k-grow" dir="auto">{line}</small></div>
      <div className="k-say"><textarea rows={1} dir="auto" aria-label={`Message ${name}`} placeholder={`Message ${name}`} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onEnter(send)} /><button type="button" className="k-go" aria-label="Send" disabled={!text.trim()} onClick={send}><Icon i={ArrowUp02Icon} size={22} /></button></div>
    </div>
  );
}

/** Tools for the thing in the middle. One stop for Tab; the arrows move inside it. */
export const Tools = ({ label, list }: { label: string; list: ("line" | { name: string; i: IconSvgElement; on?: boolean; do: () => void })[] }) => (
  <Bar.Root className="k-tools" aria-label={label}>
    {list.map((t, n) => t === "line" ? <Bar.Separator key={n} asChild><hr /></Bar.Separator> : <Bar.Button key={n} className="k-btn" data-round aria-label={t.name} title={t.name} aria-pressed={t.on} onClick={t.do}><Icon i={t.i} /></Bar.Button>)}
  </Bar.Root>
);

