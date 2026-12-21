// One entry per state worth seeing. "do" uses the page like a person would; throw to report a fault.
const at = (q) => `http://127.0.0.1:1431/app.html?${q}`;
export default [
  { name: "01-dark-main", url: at("theme=dark") },
  { name: "02-light-main", url: at("theme=light") },
  { name: "03-dark-small-window", url: at("theme=dark"), width: 1000, height: 680, scale: 2 },
  {
    name: "04-dark-after-sending", url: at("theme=dark"),
    do: async (page) => {
      const send = page.getByRole("button", { name: "Send" });
      if (await send.isEnabled()) throw new Error("Send should be off while the box is empty");
      await page.getByRole("textbox", { name: "Message" }).fill("Hello");
      await send.click();
      await page.getByText("Hello").first().waitFor();
    },
  },
];
