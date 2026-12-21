import { ArrowRight01Icon, Cancel01Icon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { Accordion, Collapsible, Tabs as T } from "radix-ui";
import { useEffect, useRef, type ReactNode } from "react";
import { Group, Panel, Separator, useDefaultLayout } from "react-resizable-panels";
import { Icon, IconButton } from "./basics";
import { useWide } from "./behaviour";
import { Presence } from "./motion";

/** The window's own bar: it drags the window, and Windows' three buttons are as wide as everywhere else. */
export function TitleBar({ title, big, onMinimize, onMaximize, onClose }: { title: string; big?: boolean; onMinimize: () => void; onMaximize: () => void; onClose: () => void }) {
  const draw = (d: string) => <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" aria-hidden><path d={d} /></svg>;
  return (
    <div className="k-bar" dir="ltr" data-tauri-drag-region>
      <b data-tauri-drag-region>{title}</b>
      <button type="button" tabIndex={-1} aria-label="Minimize" className="k-win" onClick={onMinimize}>{draw("M0 5.5h10")}</button>
      <button type="button" tabIndex={-1} aria-label={big ? "Restore" : "Maximize"} className="k-win" onClick={onMaximize}>{draw(big ? "M.5 2.5h7v7h-7zM2.5 2.5v-2h7v7h-2" : "M.5.5h9v9h-9z")}</button>
      <button type="button" tabIndex={-1} aria-label="Close" data-close className="k-win" onClick={onClose}>{draw("M0 0l10 10M10 0L0 10")}</button>
    </div>
  );
}

export const Pane = ({ title, about, actions, children, label }: { title?: ReactNode; about?: string; actions?: ReactNode; children: ReactNode; label?: string }) => (
  <section className="k-pane" aria-label={label} style={{ height: "100%" }}>
    {(title || actions) && <header><div>{typeof title === "string" ? <h2 className="k-cut" dir="auto">{title}</h2> : title}{about && <small className="k-cut">{about}</small>}</div>{actions}</header>}
    <div className="k-body k-scroll" tabIndex={0} role="region" aria-label={label ?? (typeof title === "string" ? title : "Content")}>{children}</div>
  </section>
);

/** Beside when there is room, on top when there isn't. `beside` is a Pane, or null. */
export function Beside({ id, children, beside, onClose, room = 760 }: { id: string; children: ReactNode; beside: ReactNode; onClose: () => void; room?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const wide = useWide(box, room);
  const cover = useRef<HTMLDivElement>(null);
  const on = !!beside && !wide;
  // What is under it can't be used, so the focus goes onto it.
  useEffect(() => void (on && cover.current?.focus({ preventScroll: true })), [on]);
  const saved = useDefaultLayout({ id, panelIds: beside && wide ? ["main", "side"] : ["main"], onlySaveAfterUserInteractions: true });
  const esc = (e: React.KeyboardEvent) => e.key === "Escape" && e.currentTarget.contains(e.target as Node) && onClose();
  return (
    <div ref={box} style={{ position: "relative", height: "100%" }}>
      <Group {...saved} orientation="horizontal" className="k-split">
        <Panel id="main" minSize={320}><div inert={on} style={{ height: "100%" }}>{children}</div></Panel>
        {beside && wide && <><Separator className="k-divider" aria-label="Size of the side pane" /><Panel id="side" defaultSize="45%" minSize={280}><div className="k-aside" style={{ height: "100%" }} onKeyDown={esc}>{beside}</div></Panel></>}
      </Group>
      <Presence show={on}>{(state, ref) => <div ref={ref} className="k-cover" data-state={state} inert={state === "closed"} onClick={(e) => e.target === e.currentTarget && onClose()}><div ref={cover} tabIndex={-1} onKeyDown={esc}>{beside}</div></div>}</Presence>
    </div>
  );
}
export const CloseButton = ({ onClose }: { onClose: () => void }) => <IconButton label="Close" i={Cancel01Icon} onClick={onClose} />;

/** Two to seven equals. Switching does not animate: people do it all day. */
export function Tabs({ label, value, onChange, tabs }: { label: string; value: string; onChange: (v: string) => void; tabs: { id: string; name: string; body: ReactNode }[] }) {
  return (
    <T.Root value={value} onValueChange={onChange}>
      <T.List className="k-tabs" aria-label={label}>{tabs.map((t) => <T.Trigger key={t.id} value={t.id}>{t.name}</T.Trigger>)}</T.List>
      {tabs.map((t) => <T.Content key={t.id} value={t.id} style={{ paddingTop: 12 }}>{t.body}</T.Content>)}
    </T.Root>
  );
}

/** One line that opens. The line says what is inside, so most people never open it. */
export const Fold = ({ line, bad, children, open }: { line: ReactNode; bad?: string; children: ReactNode; open?: boolean }) => (
  <Collapsible.Root defaultOpen={open}>
    <Collapsible.Trigger className="k-fold"><Icon i={ArrowRight01Icon} size={16} /><span className="k-cut" dir="auto">{line}</span>{bad && <em>{bad}</em>}</Collapsible.Trigger>
    <Collapsible.Content className="k-fold-in">{children}</Collapsible.Content>
  </Collapsible.Root>
);

/** Questions and answers. Several can be open: people compare. */
export const Questions = ({ list }: { list: { q: string; a: string }[] }) => (
  <Accordion.Root type="multiple" className="k-questions">
    {list.map((x) => <Accordion.Item key={x.q} value={x.q}><Accordion.Header><Accordion.Trigger>{x.q}<Icon i={PlusSignIcon} size={18} /></Accordion.Trigger></Accordion.Header><Accordion.Content className="k-fold-in"><p>{x.a}</p></Accordion.Content></Accordion.Item>)}
  </Accordion.Root>
);
