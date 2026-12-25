// Puts the instructions and the list of the site's pages together into the system prompt.
// It's the same for every message, so the model can cache it and charge less.

import { readFileSync } from "node:fs";
import { pageList } from "./pages.mjs";

export function loadSystemPrompt(pages) {
  const instructions = readFileSync(new URL("../instructions.md", import.meta.url), "utf8").trim();
  return `${instructions}\n\n<page_list>\n${pageList(pages)}\n</page_list>\n`;
}
