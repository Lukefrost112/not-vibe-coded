// The gallery as one file that opens with a double click: script, styles and fonts are inside.
import { writeFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { build } from "vite";

const { output } = await build({ configFile: false, logLevel: "warn", plugins: [react()], build: { write: false, assetsInlineLimit: 1e9, cssCodeSplit: false, modulePreload: false, chunkSizeWarningLimit: 5000, rolldownOptions: { output: { codeSplitting: false } } } });
const text = (end) => output.filter((f) => f.fileName.endsWith(end)).map((f) => f.source ?? f.code).join("\n");
const page = output.find((f) => f.fileName === "index.html").source
  .replace(/<script[^>]*src=[^>]*><\/script>/g, "").replace(/<link[^>]*rel="stylesheet"[^>]*>/g, "")
  .replace("</head>", () => `<style>${text(".css").replace(/<\/style/gi, "<\\/style")}</style></head>`)
  .replace("</body>", () => `<script type="module">${text(".js").replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--")}</script></body>`);
writeFileSync("gallery.html", page);
console.log("gallery.html", Math.round(page.length / 1024), "KB");
