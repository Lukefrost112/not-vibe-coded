// node ../scripts/film.mjs film.plan.mjs film/   (run `node build.mjs` first)
import { pathToFileURL } from "node:url";
const url = `${pathToFileURL("gallery.html").href}?palette=soft&theme=dark`;
const press = (name, more) => async (p) => p.getByRole("button", { name, exact: true, ...more }).first().click();
const at = (name) => `section[aria-label="${name}"]`;
export default [
  { name: "glide-order", url, clip: at("Glide"), move: press("Last one first") },
  { name: "glide-add", url, clip: at("Glide"), move: press("Add one") },
  { name: "glide-remove", url, clip: at("Glide"), move: press("Remove the second") },
  { name: "swap", url, clip: at("Swap, press, marker"), move: press("Start the work") },
  { name: "marker", url, clip: at("Segmented"), move: async (p) => p.locator(at("Segmented")).getByRole("radio", { name: "Board" }).click() },
  { name: "drawer-in", url, move: press("What the helper did") },
  { name: "drawer-out", url, do: press("What the helper did"), move: async (p) => p.getByRole("button", { name: "Close" }).last().click() },
  { name: "unfold", url, clip: at("Unfold, done"), move: async (p) => p.locator(at("Unfold, done")).getByRole("button", { name: "Show more" }).click() },
  { name: "done", url, clip: at("Unfold, done"), move: press("Finish again") },
  { name: "light", url, clip: at("Light"), move: async (p) => p.locator(at("Light")).getByRole("button").click() },
  { name: "fold", url, clip: at("Fold, questions"), move: async (p) => p.locator(at("Fold, questions")).getByRole("button").first().click() },
  { name: "menu-in", url, do: async (p) => p.locator(at("Menu, choosing menu, right click")).scrollIntoViewIfNeeded(), move: async (p) => p.locator(at("Menu, choosing menu, right click")).getByRole("button", { name: "Newest first" }).click() },
  { name: "right-click", url, move: async (p) => p.getByText("Right click here").click({ button: "right" }) },
  { name: "dialog-in", url: `${url}&state=dialog`, do: async (p) => { await p.keyboard.press("Escape"); await p.getByRole("dialog").waitFor({ state: "detached" }); }, move: async (p) => p.getByRole("button", { name: "Close the project" }).click() },
  { name: "palette", url, move: async (p) => p.keyboard.press("Control+k") },
];
