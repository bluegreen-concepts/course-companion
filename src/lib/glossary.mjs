// Reads the glossary page, so other pages can reuse its definitions.
//
// src/content/docs/glossary.md is the only place a definition is written.
// Each "###" heading is a word, and the first paragraph under it is the
// definition. Anything after that paragraph shows only on the glossary page.
//
// Pages use it in two ways (see CLAUDE.md):
//   [branch](../glossary.md#branch)               shows the definition on hover
//   [meaning](../glossary.md#branch "definition") is replaced by the definition

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const glossaryFile = fileURLToPath(new URL("../content/docs/glossary.md", import.meta.url));

// Same rule GitHub and Starlight use for heading links: "Merge conflict" -> "merge-conflict"
const slug = (word) => word.toLowerCase().replace(/[^\w\- ]/g, "").replaceAll(" ", "-");

export function parseGlossary(source) {
  const definitions = {};
  for (const section of source.replaceAll("\r\n", "\n").split(/^(?=#{2,3} )/m)) {
    const word = section.match(/^### (.+)/)?.[1].trim();
    if (!word) continue;
    const definition = section.split(/\n\s*\n/)[1]?.replace(/\s+/g, " ").trim();
    if (!definition) throw new Error(`Glossary: "${word}" has no definition under it.`);
    // These end up inside sentences, tables and pop-ups, where only `code` works.
    if (/\]\(|\*|<|_\w+_/.test(definition)) {
      throw new Error(`Glossary: the first paragraph under "${word}" can't have links, bold or italics. Put those in a second paragraph.`);
    }
    if (definitions[slug(word)]) throw new Error(`Glossary: "${word}" is listed twice.`);
    definitions[slug(word)] = definition;
  }
  return definitions;
}

export const readGlossary = () => parseGlossary(readFileSync(glossaryFile, "utf8"));

function lookUp(definitions, id, where) {
  if (!Object.hasOwn(definitions, id)) {
    throw new Error(`${where} links to "#${id}" in the glossary, but there's no such word in src/content/docs/glossary.md.`);
  }
  return definitions[id];
}

// Fills in definitions in a page's Markdown, for the course assistant.
export function fillDefinitions(markdown, definitions, where) {
  return markdown.replace(/\[[^\]]*\]\([^)\s]*glossary\.md#([^)\s]+) "definition"\)/g, (_, id) => lookUp(definitions, id, where));
}

// Website plugin: fills in definitions, and adds them to links for the hover box.
export function glossaryLinks({ definitions }) {
  const text = (value) => ({ type: "text", value });
  const code = (value) => ({ type: "element", tagName: "code", properties: {}, children: [text(value)] });

  return (tree, file) => {
    const visit = (node) => {
      const href = node.tagName === "a" ? node.properties?.href : undefined;
      const id = typeof href === "string" && href.match(/^(?:\/|[./]*)glossary(?:\.md|\/)#(.+)$/)?.[1];
      if (id) {
        const definition = lookUp(definitions, id, file.path ?? "A page");
        if (node.properties.title === "definition") {
          node.tagName = "span";
          node.properties = {};
          node.children = definition.split("`").map((part, i) => (i % 2 ? code(part) : text(part)));
        } else {
          node.properties.dataDefinition = definition.replaceAll("`", "");
        }
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
