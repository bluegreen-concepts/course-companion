// Collects the website's pages into one file for the assistant to look things up in.
// Runs before every test and deploy, so the assistant always matches the site.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";
import { fillDefinitions, readGlossary } from "../../src/lib/glossary.mjs";

const docs = fileURLToPath(new URL("../../src/content/docs/", import.meta.url));
const out = fileURLToPath(new URL("../generated/", import.meta.url));

const definitions = readGlossary();

// Pages with nothing for the assistant to use.
const skip = new Set(["ask.mdx"]);
// Everything the assistant reads has to fit its size limit (src/cost.mjs), so from the
// course outline it gets the list of sessions and the homework, not the other session pages.
const skipSessionPages = /^sessions\/session-\d+\/(index|reading|lecture|activities)\.mdx?$/;

// setup/mac.md -> /setup/mac/
export function pageAddress(file) {
  const path = file.replace(/\.mdx?$/, "").replace(/(^|\/)index$/, "");
  return path ? `/${path.toLowerCase()}/` : "/";
}

// What a page is about, for the list the assistant picks from: how it starts, and its section headings.
const everyFix = /^(What you see|Why it happens|Fix.*|Ask Claude)$/;
function summary(frontMatter, text) {
  const description = frontMatter.match(/^description:\s*(.*)$/m)?.[1].replace(/^"(.*)"$/, "$1");
  const plain = text
    .replace(/^#.*$/gm, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*`|]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const headings = [...text.matchAll(/^## (.+)$/gm)].map(([, heading]) => heading).filter((heading) => !everyFix.test(heading));
  return [description ?? plain.slice(0, 140), headings.join("; ").slice(0, 200)].filter(Boolean).join(" | ");
}

export function toPage(file, source) {
  const [, frontMatter, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const title = frontMatter.match(/^title:\s*(.*)$/m)[1].replace(/^"(.*)"$/, "$1").replaceAll('\\"', "'");
  const text = fillDefinitions(body, definitions, file)
    // Website building blocks (.mdx pages): keep the words, drop the tags.
    .replace(/^import .*$/gm, "")
    .replace(/<TabItem label="([^"]*)"[^>]*>/g, "**$1:**")
    .replace(/<LinkCard title="([^"]*)" description="([^"]*)" href="([^"]*)" \/>/g, "[$1]($3): $2")
    .replace(/<Card title="([^"]*)"[^>]*>/g, "**$1**")
    .replace(/^\s*<\/?[A-Z][A-Za-z]*[^>]*>\s*$/gm, "")
    // Tip, note and caution boxes.
    .replace(/^:::\w+\[([^\]]*)\].*$/gm, "**$1:**")
    .replace(/^:::.*$/gm, "")
    // Links between pages: ../setup/mac.md#step -> /setup/mac/#step
    .replace(/\]\((?!\w+:|\/|#)([^)#\s]+\.mdx?)(#[^)\s]*)?\)/g, (_, target, hash = "") => {
      return `](${pageAddress(posix.join(posix.dirname(file), target))}${hash})`;
    })
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return { address: pageAddress(file), title, about: summary(frontMatter, text), text };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const files = readdirSync(docs, { recursive: true })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => /\.mdx?$/.test(file) && !skip.has(file) && !skipSessionPages.test(file))
    .sort();
  const pages = JSON.stringify(files.map((file) => toPage(file, readFileSync(docs + file, "utf8"))));
  mkdirSync(out, { recursive: true });
  writeFileSync(`${out}pages.json`, pages);
  console.log(`${files.length} pages, ${Math.round(pages.length / 1000)} KB`);
}
