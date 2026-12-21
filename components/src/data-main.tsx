import { Direction } from "radix-ui";
import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./fonts.css";
import "./tokens.css";
import "./kit.css";
import { Segmented, Tips } from "./basics";
import { Toasts } from "./feedback";
import { Select } from "./inputs";
import { DataGroups } from "./gallery-data";
import "./gallery.css";

/** Only the forms and data groups, for working on them: data.html?palette=…&theme=dark&dir=rtl */
const PALETTES = [["soft", "Soft"], ["margin", "Margin"], ["columns", "Columns"], ["windows", "Windows"], ["workbench", "Workbench"], ["quiet", "Quiet"], ["clay-cobalt", "Clay and cobalt"], ["slate-tangerine", "Slate and tangerine"], ["graphite-lime", "Graphite and lime"], ["brick-sky", "Brick and sky"], ["kelp-amber", "Kelp and amber"], ["moss-copper", "Moss and copper"], ["ink-lemon", "Ink and lemon"], ["fjord-jade", "Fjord and jade"], ["sandstone-carbon", "Sandstone and carbon"], ["charcoal-signal", "Charcoal and signal red-orange"]] as const;
const ask = new URLSearchParams(location.search);

function Page() {
  const [palette, setPalette] = useState(ask.get("palette") ?? "soft");
  const [theme, setTheme] = useState(ask.get("theme") ?? "light");
  const [dir, setDir] = useState(ask.get("dir") ?? "ltr");
  Object.assign(document.documentElement.dataset, { palette, theme });
  document.documentElement.dir = dir;
  return (
    <Direction.Provider dir={dir as "ltr" | "rtl"}><Tips>
      <header className="g-top k-on-ground">
        <b>Forms and data</b>
        <Select label="Palette" value={palette} onChange={setPalette} options={PALETTES} />
        <Segmented label="Theme" value={theme} onChange={setTheme} options={[["light", "Light"], ["dark", "Dark"]]} />
        <Segmented label="Direction" value={dir} onChange={setDir} options={[["ltr", "Left to right"], ["rtl", "Right to left"]]} />
      </header>
      <main className="g-in"><h1>Forms and data</h1><DataGroups /></main>
      <Toasts theme={theme as "light" | "dark"} />
    </Tips></Direction.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<Page />);
