// npx vite --port 4302 &   then   node ../scripts/film.mjs moves.film.mjs film/      (ONLY=into,hold films only those)
// What scrolling drives has no length of its own, so it can't be filmed here: more.plan.mjs photographs it halfway.
const at = (group) => `${process.env.MORE ?? "http://127.0.0.1:4302/more.html"}?palette=${process.env.PALETTE ?? "soft"}&theme=${process.env.THEME ?? "dark"}&only=${group}`;
const box = (name) => `section[aria-label="${name}"]`;
const press = (item, name) => async (p) => p.locator(box(item)).getByRole("button", { name, exact: true }).first().click();
const move = (name, item, button, more) => ({ name, url: at("moves"), clip: box(item), move: press(item, button), ...more });
const drag = async (p) => {
  const a = await p.getByRole("button", { name: "Move Pack the tent" }).boundingBox();
  await p.mouse.move(a.x + 16, a.y + 16); await p.mouse.down();
  await p.mouse.move(a.x + 20, a.y + 60, { steps: 4 }); await p.mouse.move(a.x + 20, a.y + 130, { steps: 4 });
};
const plan = [
  move("into-open", "Into", "Harbour walk 4 km, one hour"),
  move("into-close", "Into", "Back to the list", { do: press("Into", "Harbour walk 4 km, one hour") }),
  { ...move("reorder-drop", "Reorder"), do: drag, move: async (p) => p.mouse.up() },
  move("page-on", "Page", "Next"),
  move("page-back", "Page", "Back", { do: press("Page", "Next") }),
  move("words", "Words, steady progress", "Save"),
  move("steady", "Words, steady progress", "Copy 9 more"),
  move("refuse", "Refuse, hold", "Open"),
  { ...move("hold", "Refuse, hold"), move: async (p) => { const h = p.getByRole("button", { name: "Delete 3 files" }); await h.scrollIntoViewIfNeeded(); const b = await h.boundingBox(); await p.mouse.move(b.x + 20, b.y + 12); await p.mouse.down(); } },
  move("send-to", "Send to, show where", "Archive"),
  move("show-where", "Send to, show where", "Go to the third result"),
  move("arrive", "Arrive", "Show them again"),
  ...[
    ["banner", "more", "Banner", press("Banner", "Back online")],
    ["timeline", "more", "Timeline", press("Timeline", "Show 1 new one"), press("Timeline", "Something happens")],
    ["first-run", "more", "First run", press("First run", "Choose a photo")],
    ["bell", "more", "Notification centre", press("Notification centre", "Notifications, 1 needs you")],
    ["tool", "ai", "Tool call", async (p) => p.locator(box("Tool call")).getByRole("button", { name: /cargo test --all/ }).click()],
    ["think-open", "ai", "Reasoning", async (p) => p.locator(box("Reasoning")).getByRole("button", { name: /^Thought/ }).click()],
    ["plan", "ai", "Plan and approval", press("Plan and approval", "Start")],
    ["cite", "ai", "Citations", async (p) => p.locator(box("Citations")).getByRole("link", { name: /^Source 2/ }).first().focus()],
  ].map(([name, group, item, move, ready]) => ({ name, url: at(group), clip: box(item), move, do: async (p) => { await p.locator(box(item)).scrollIntoViewIfNeeded(); await ready?.(p); } })),
];
export default plan.filter((p) => !process.env.ONLY || process.env.ONLY.split(",").includes(p.name));
