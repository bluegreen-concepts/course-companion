// Turns the assistant's simple Markdown into page elements: paragraphs, bold,
// lists, links, inline code and code blocks. It only ever creates elements and
// text, never raw HTML, so an answer can't put anything unexpected on the page.

function inline(text: string): Node[] {
  const nodes: Node[] = [];
  const pattern = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    nodes.push(document.createTextNode(text.slice(last, match.index)));
    last = match.index + match[0].length;
    const [, code, bold, italic, label, href] = match;
    if (code) nodes.push(element("code", [document.createTextNode(code)]));
    else if (bold) nodes.push(element("strong", inline(bold)));
    else if (italic) nodes.push(element("em", inline(italic)));
    else nodes.push(link(label, href));
  }
  nodes.push(document.createTextNode(text.slice(last)));
  return nodes;
}

function element(tag: string, children: Node[]) {
  const el = document.createElement(tag);
  el.append(...children);
  return el;
}

// Only this site's own pages and secure websites become links. Anything else stays as text.
function link(label: string, href: string): Node {
  const own = /^\/(?!\/)/.test(href);
  if (!own && !href.startsWith("https://")) return document.createTextNode(label);
  const a = document.createElement("a");
  a.href = href;
  a.append(...inline(label));
  if (!own) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
  return a;
}

export function renderMarkdown(source: string): Node[] {
  const blocks: Node[] = [];
  let paragraph: string[] = [];
  let list: HTMLElement | null = null;

  const endParagraph = () => {
    if (paragraph.length) blocks.push(element("p", inline(paragraph.join(" "))));
    paragraph = [];
  };

  const lines = source.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      endParagraph();
      const code: string[] = [];
      while (++i < lines.length && !/^\s*```\s*$/.test(lines[i])) code.push(lines[i]);
      const pre = element("pre", [element("code", [document.createTextNode(code.join("\n"))])]);
      pre.tabIndex = 0; // so keyboard users can scroll it
      // A code block between numbered steps belongs to the step above it.
      if (list?.lastElementChild) list.lastElementChild.append(pre);
      else blocks.push(pre);
      continue;
    }
    const item = line.match(/^\s*(?:([-*])|(\d+)[.)])\s+(.*)$/);
    if (item) {
      endParagraph();
      const tag = item[1] ? "ul" : "ol";
      if (list?.localName !== tag) {
        list = document.createElement(tag);
        if (tag === "ol") (list as HTMLOListElement).start = Number(item[2]);
        blocks.push(list);
      }
      list.append(element("li", inline(item[3])));
      continue;
    }
    if (!line.trim()) {
      endParagraph();
      continue;
    }
    // Indented text continues the list item above it.
    if (list?.lastElementChild && /^\s{2,}/.test(line)) {
      list.lastElementChild.append(element("p", inline(line.trim())));
      continue;
    }
    list = null;
    paragraph.push(line.trim().replace(/^#+\s+/, ""));
  }
  endParagraph();
  return blocks;
}
