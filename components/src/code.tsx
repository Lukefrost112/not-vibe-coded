import hljs from "highlight.js/lib/common";
import { memo, useMemo, useRef, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { CopyButton } from "./basics";
import { Boundary } from "./feedback";

/** highlight.js escapes the text; only its own spans are markup. Above 200,000 letters it would hold up the window. */
const colour = (text: string, lang: string) => (text.length < 200_000 && hljs.getLanguage(lang) ? hljs.highlight(text, { language: lang, ignoreIllegals: true }).value : null);

export function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const html = useMemo(() => colour(code, lang), [code, lang]);
  return (
    <div className="k-code" dir="ltr">
      {html === null ? <pre tabIndex={0}>{code}</pre> : <pre tabIndex={0} dangerouslySetInnerHTML={{ __html: html }} />}
      <CopyButton label="Copy this code" text={() => code} />
    </div>
  );
}

/** A whole file. The numbers stay when you scroll sideways, and aren't copied. */
export function Source({ name, text }: { name: string; text: string }) {
  const html = useMemo(() => colour(text, name.split(".").pop()!.toLowerCase()), [name, text]);
  const numbers = useMemo(() => Array.from({ length: text.replace(/\n$/, "").split("\n").length }, (_, i) => i + 1).join("\n"), [text]);
  return (
    <div className="k-scroll" tabIndex={0} role="region" dir="ltr" aria-label={`Code of ${name}`} style={{ height: "100%" }}>
      <div className="k-source"><pre aria-hidden>{numbers}</pre>{html === null ? <pre className="k-select-text">{text}</pre> : <pre className="k-select-text" dangerouslySetInnerHTML={{ __html: html }} />}</div>
    </div>
  );
}

export interface Line { sign: "+" | "-" | " "; text: string }
/** Two versions of a piece of text as changed lines: what is the same at the top and the bottom, and the middle that isn't. */
export function changed(before: string, after: string): Line[] {
  const [old, now] = [before.replace(/\n$/, "").split("\n"), after.replace(/\n$/, "").split("\n")];
  const most = Math.min(old.length, now.length);
  let head = 0, tail = 0;
  while (head < most && old[head] === now[head]) head++;
  while (tail < most - head && old.at(-1 - tail) === now.at(-1 - tail)) tail++;
  const as = (sign: Line["sign"]) => (text: string): Line => ({ sign, text });
  return [...old.slice(0, head).map(as(" ")), ...old.slice(head, old.length - tail).map(as("-")), ...now.slice(head, now.length - tail).map(as("+")), ...old.slice(old.length - tail).map(as(" "))];
}

/** A sign as well as a colour. */
export const Diff = ({ lines, most = 300 }: { lines: Line[]; most?: number }) => (
  <div className="k-lines" dir="ltr">{lines.slice(0, most).map((l, i) => <div key={i} data-sign={l.sign}><i>{l.sign}</i>{l.text || " "}</div>)}{lines.length > most && <div><i />The rest is in the file.</div>}</div>
);

export function ChangedFile({ name, lines, onOpen }: { name: string; lines: Line[]; onOpen: () => void }) {
  const count = (s: string) => lines.filter((l) => l.sign === s).length;
  return <section className="k-changed"><header><button type="button" className="k-link k-cut" dir="ltr" onClick={onOpen}>{name}</button><small dir="ltr" className="k-num">+{count("+")} −{count("-")}</small></header><div className="k-scroll" tabIndex={0} role="region" aria-label={`Changes in ${name}`}><Diff lines={lines} /></div></section>;
}

interface Node { children?: Node[]; properties?: Record<string, unknown> }
/** Each block finds its own direction: one Arabic line must not turn the rest around. */
const directions = () => (tree: Node) => {
  for (const n of tree.children ?? []) if (n.properties) n.properties.dir = "auto";
};
/** Thousands of quotes inside each other crash the browser's layout. No person writes that. */
const notTooDeep = () => (tree: Node) => {
  let level: Node[] = [tree];
  for (let depth = 0; level.length; depth++) {
    if (depth > 150) throw new Error("nested too deeply");
    level = level.flatMap((n) => n.children ?? []);
  }
};

/** Somebody else's (or a model's) Markdown. No HTML gets in, links go to `onLink`, pictures are named and not loaded. */
export const Markdown = memo(function Markdown({ text, onLink }: { text: string; onLink: (href: string) => void }) {
  return (
    <Boundary of={text} fallback={<p dir="auto" style={{ whiteSpace: "pre-wrap" }}>{text}</p>}>
      <div className="k-prose k-select-text">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]} rehypePlugins={[notTooDeep, [rehypeHighlight, { detect: false }], directions]}
          components={{
            a: ({ href, children }) => <a href={href} title={href} onClick={(e) => (e.preventDefault(), href && onLink(href))}>{children}</a>,
            img: ({ src, alt }) => <span className="k-dim">[{alt || "picture"}: {String(src ?? "")}]</span>,
            code: ({ className, children }) => <code dir="ltr" className={className}>{children}</code>,
            pre: ({ children }) => <Pre>{children}</Pre>,
            table: ({ children }) => <div dir="auto" className="k-scroll" tabIndex={0} role="region" aria-label="Table"><table>{children}</table></div>,
          }}
        >{text}</ReactMarkdown>
      </div>
    </Boundary>
  );
});
function Pre({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLPreElement>(null);
  return <div dir="ltr" className="k-code"><pre ref={ref} tabIndex={0}>{children}</pre><CopyButton label="Copy this code" text={() => ref.current?.textContent?.trimEnd() ?? ""} /></div>;
}

/** Transparent parts show a checkerboard, so dark lines stay visible in dark. */
export const Picture = ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} className="k-checker" />;

/** A page made by somebody else or by a model. It gets no access to yours: no allow-same-origin next to allow-scripts.
 *  With `srcDoc` a page has your content policy; in an app serve it from another origin instead and give `src`. */
export const PageFrame = ({ title, src, srcDoc }: { title: string; src?: string; srcDoc?: string }) => <iframe title={title} src={src} srcDoc={srcDoc} sandbox="allow-scripts allow-forms" className="k-frame" />;
