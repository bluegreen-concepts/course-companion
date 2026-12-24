// Puts the instructions and the site's pages together into the system prompt.
// It's the same for every message, so the model can cache it and charge less.

import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

export function loadSystemPrompt() {
  return `${read("../instructions.md").trim()}\n\n<course_pages>\n${read("../generated/knowledge.md").trim()}\n</course_pages>\n`;
}
