import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./fonts.css";
import "./tokens.css";
import "./kit.css";
import "./gallery.css";
import { Segmented, Tips } from "./basics";
import { Toasts } from "./feedback";
import { MoreGroups } from "./gallery-more";
import { Select } from "./inputs";

/** Only these groups, to look at while working on them: more.html?palette=soft&theme=dark&dir=rtl&only=moves */
const PALETTES = [["soft", "Soft"], ["margin", "Margin"], ["columns", "Columns"], ["windows", "Windows"], ["workbench", "Workbench"], ["quiet", "Quiet"], ["clay-cobalt", "Clay and cobalt"], ["slate-tangerine", "Slate and tangerine"], ["graphite-lime", "Graphite and lime"], ["brick-sky", "Brick and sky"], ["kelp-amber", "Kelp and amber"], ["moss-copper", "Moss and copper"], ["ink-lemon", "Ink and lemon"], ["fjord-jade", "Fjord and jade"], ["sandstone-carbon", "Sandstone and carbon"], ["charcoal-signal", "Charcoal and signal red-orange"]] as const;
const ask = new URLSearchParams(location.search);

function More() {
  const [palette, setPalette] = useState(ask.get("palette") ?? "soft");
  const [theme, setTheme] = useState(ask.get("theme") ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  const root = document.documentElement;
  root.dataset.palette = palette;
  root.dataset.theme = theme;
  root.dir = ask.get("dir") ?? "ltr";
  return (
    <Tips>
      <header className="g-top k-on-ground">
        <b>The kit, more</b>
        <Select label="Palette" value={palette} onChange={setPalette} options={PALETTES} />
        <Segmented label="Theme" value={theme} onChange={setTheme} options={[["light", "Light"], ["dark", "Dark"]]} />
      </header>
      <main className="g-in"><h1>AI parts, pages of an app, movements</h1><MoreGroups only={ask.get("only")} /></main>
      <Toasts theme={theme as "light" | "dark"} />
    </Tips>
  );
}
createRoot(document.getElementById("root")!).render(<More />);
