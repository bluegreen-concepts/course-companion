// Builds the website from the Markdown pages in this repository.
//
//   npm run build
//
// What it does, in order:
//   1. Finds the Markdown pages students read (README.md, content/, prompts/).
//   2. Turns each one into an HTML page using site/template.html.
//   3. Changes links between pages from ".md" to ".html", so they work on the website.
//   4. Copies site/style.css, and writes everything into _site/.
//
// Cloudflare publishes whatever ends up in _site/ (see wrangler.jsonc).
// A README.md becomes index.html, so a folder's address opens its README.

import { readFile, writeFile, mkdir, rm, readdir, copyFile } from "node:fs/promises";
import path from "node:path";
import { Marked } from "marked";
import { gfmHeadingId } from "marked-gfm-heading-id";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "_site");
const REPO_URL = "https://github.com/bluegreen-concepts/course-companion/blob/main/";
const SOURCES = ["README.md", "content", "prompts"];

async function findMarkdown(entry) {
  const full = path.join(ROOT, entry);
  if (entry.endsWith(".md")) return [entry];
  const found = [];
  for (const item of await readdir(full, { withFileTypes: true })) {
    const rel = path.posix.join(entry, item.name);
    if (item.isDirectory()) found.push(...(await findMarkdown(rel)));
    else if (item.name.endsWith(".md")) found.push(rel);
  }
  return found;
}

// content/troubleshooting/README.md -> content/troubleshooting/index.html
function htmlPathFor(mdPath) {
  const dir = path.posix.dirname(mdPath);
  const base = path.posix.basename(mdPath, ".md");
  const name = base === "README" ? "index.html" : `${base}.html`;
  return dir === "." ? name : `${dir}/${name}`;
}

const pages = (await Promise.all(SOURCES.map(findMarkdown))).flat().sort();
const published = new Set(pages);
const template = await readFile(path.join(ROOT, "site/template.html"), "utf8");

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

for (const mdPath of pages) {
  const dir = path.posix.dirname(mdPath);

  // Rewrite links to other pages so they point at the HTML version.
  // Links to Markdown files that aren't on the website (like CLAUDE.md) go to GitHub instead.
  const walkTokens = (token) => {
    if (token.type !== "link") return;
    const href = token.href;
    if (/^[a-z]+:/i.test(href) || href.startsWith("#")) return;
    const [target, anchor] = href.split("#");
    if (!target.endsWith(".md")) return;
    const resolved = path.posix.normalize(path.posix.join(dir, target));
    const hash = anchor ? `#${anchor}` : "";
    if (published.has(resolved)) {
      token.href = path.posix.relative(dir, htmlPathFor(resolved)) + hash;
    } else {
      token.href = REPO_URL + resolved + hash;
    }
  };

  const marked = new Marked({ gfm: true, walkTokens });
  marked.use(gfmHeadingId());

  const markdown = await readFile(path.join(ROOT, mdPath), "utf8");
  const title = markdown.match(/^#\s+(.+)$/m)?.[1].replace(/[*_`]/g, "") ?? mdPath;
  const outPath = htmlPathFor(mdPath);
  const depth = outPath.split("/").length - 1;

  const html = template
    .replaceAll("{{root}}", "../".repeat(depth))
    .replaceAll("{{source}}", REPO_URL + mdPath)
    .replace("{{title}}", () => escapeHtml(title))
    .replace("{{content}}", () => marked.parse(markdown));

  await mkdir(path.join(OUT, path.posix.dirname(outPath)), { recursive: true });
  await writeFile(path.join(OUT, outPath), html);
}

await copyFile(path.join(ROOT, "site/style.css"), path.join(OUT, "style.css"));
await writeFile(
  path.join(OUT, "404.html"),
  template
    .replaceAll("{{root}}", "/")
    .replaceAll("{{source}}", REPO_URL)
    .replace("{{title}}", "Page not found")
    .replace("{{content}}", '<h1>Page not found</h1>\n<p>That page doesn\'t exist. Try the <a href="/">home page</a>.</p>'),
);

console.log(`Built ${pages.length} pages into _site/`);

function escapeHtml(text) {
  return text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}
