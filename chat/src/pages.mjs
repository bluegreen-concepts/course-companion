// The website's pages, as the assistant sees them. It always gets the list of
// pages, and opens the ones it needs. So the site can grow without every
// question paying to read all of it.

import { readFileSync } from "node:fs";

// At most this many lookups per question, then it has to answer.
export const MAX_LOOKUPS = 2;
const MAX_PAGES = 4;
// The most page text one lookup can return.
export const MAX_LOOKUP_BYTES = 24_000;

export const openPagesTool = {
  name: "open_pages",
  description:
    "Opens pages of the course website and returns their full text. Use it before answering anything about the course, " +
    "setup, an error or a tool, unless you already opened the page for this question. Open every page you might need at once.",
  input_schema: {
    type: "object",
    properties: {
      addresses: {
        type: "array",
        items: { type: "string" },
        description: `Up to ${MAX_PAGES} addresses, exactly as the page list gives them, like "/setup/mac/".`,
      },
    },
    required: ["addresses"],
  },
};

export function loadPages() {
  return JSON.parse(readFileSync(new URL("../generated/pages.json", import.meta.url), "utf8"));
}

export function pageList(pages) {
  return pages.map(({ address, title, about }) => `- ${address} ${title}${about && `: ${about}`}`).join("\n");
}

// The model writes `input`, so nothing about it is taken for granted.
export function openPages(pages, input) {
  const asked = Array.isArray(input?.addresses) ? [...new Set(input.addresses)].slice(0, MAX_PAGES) : [];
  if (!asked.length) return "Give a list of page addresses from the page list.";
  let room = MAX_LOOKUP_BYTES;
  return asked
    .map((address) => {
      const page = pages.find((page) => page.address === address);
      let text;
      if (!page) text = `There's no page at ${JSON.stringify(String(address).slice(0, 100))}. Use an address from the page list.`;
      else {
        text = `<page address="${page.address}" title="${page.title}">\n${page.text}\n</page>`;
        if (Buffer.byteLength(text) > room) text = `${page.address} didn't fit. Open it by itself if you still need it.`;
      }
      room -= Buffer.byteLength(text);
      return text;
    })
    .join("\n\n");
}
