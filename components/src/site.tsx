import type { ReactNode } from "react";
import { Button } from "./basics";

/** The first thing Tab finds: past the header to what people came for. */
export const SkipLink = ({ to, children = "Skip to the content" }: { to: string; children?: ReactNode }) => <a className="k-skip" href={`#${to}`}>{children}</a>;

/** 60/30/10, drawn with your own tokens. */
export const ColourShare = () => (
  <div className="k-share">
    <div style={{ flex: 60, background: "var(--panel)", boxShadow: "inset 0 0 0 1px var(--outline)" }}><b>60</b><small>the neutral you stop noticing</small></div>
    <div style={{ flex: 30, background: "var(--lift)" }}><b>30</b><small>what belongs together</small></div>
    <div style={{ flex: 10, minWidth: 64, background: "var(--accent)", color: "var(--on-accent)" }}><b>10</b></div>
  </div>
);

/** Each size shown in itself, with its job. */
export const TypeTable = () => (
  <dl className="k-spec">
    <div><dt>big</dt><dd style={{ fontSize: "var(--big)", fontWeight: 600, letterSpacing: "-0.015em" }}>The one heading on a screen</dd></div>
    <div><dt>body</dt><dd>Everything you read: messages, names, buttons.</dd></div>
    <div><dt>small</dt><dd><small>Details: how long ago, which folder.</small></dd></div>
    <div><dt>600</dt><dd><b>What you look for first</b></dd></div>
  </dl>
);

/** The surfaces inside each other: in dark each step has to be seen. */
export const SurfaceSteps = () => (
  <div className="k-steps" style={{ background: "var(--ground)" }}><p>Ground</p><div className="k-steps" style={{ background: "var(--panel)" }}><p>Panel</p><div className="k-steps" style={{ background: "var(--lift)" }}><p>Lift</p></div></div></div>
);

/** The real product, with a sentence that says something the picture doesn't. */
export const Shot = ({ children, title, text }: { children: ReactNode; title: string; text: string }) => <figure className="k-shot">{children}<figcaption><b>{title}</b> {text}</figcaption></figure>;

/** Small name, large price, what the next one adds. No raised middle card: the main button shows the one you recommend. */
export const Prices = ({ plans }: { plans: { name: string; price: string; per?: string; has: string[]; action: string; main?: boolean; do: () => void }[] }) => (
  <div className="k-prices">
    {plans.map((p) => <section key={p.name} aria-label={p.name}><h3>{p.name}</h3><p><data value={p.price}>{p.price}</data>{p.per && <small> {p.per}</small>}</p><ul>{p.has.map((h) => <li key={h}>{h}</li>)}</ul><Button kind={p.main ? "main" : "soft"} onClick={p.do}>{p.action}</Button></section>)}
  </div>
);

export const Footer = ({ children }: { children: ReactNode }) => <footer className="k-foot">{children}</footer>;
