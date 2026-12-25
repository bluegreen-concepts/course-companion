// Website settings. Starlight docs: https://starlight.astro.build/reference/configuration/
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import relativeLinks from "astro-rehype-relative-markdown-links";
import { sessions } from "./src/data/sessions.mjs";
import { glossaryFile, glossaryLinks, readGlossary } from "./src/lib/glossary.mjs";

// The sidebar links for one class session. The pages are in src/content/docs/sessions/.
function session({ number, name }) {
  const page = (file) => `sessions/session-${number}${file}`;
  const isLast = number === 7;
  return {
    label: `${number}. ${name}`,
    collapsed: true,
    items: [
      { label: "Overview", slug: page("") },
      ...(isLast ? [] : [{ label: "Reading", slug: page("/reading") }]),
      { label: "Lecture notes", slug: page("/lecture") },
      { label: "Activities", slug: page("/activities") },
      { label: isLast ? "Final capstone" : "Homework", slug: page("/homework") },
    ],
  };
}

// The home page is index.mdx, which the link plugin turns into "/index/".
// This sends those links to "/" instead.
function homeLinks() {
  const visit = (node) => {
    const href = node.properties?.href;
    if (node.tagName === "a" && typeof href === "string" && href.startsWith("/index/")) {
      node.properties.href = "/" + href.slice("/index/".length);
    }
    node.children?.forEach(visit);
  };
  return visit;
}

// Starlight makes every "You're done when" box a page landmark. A page can have a dozen, which
// clutters the list that screen reader users jump around with. A note keeps the label without that.
function quietBoxes() {
  const visit = (node) => {
    if (node.tagName === "aside" && [node.properties?.className ?? node.properties?.class].flat().join(" ").includes("starlight-aside")) {
      node.tagName = "div";
      node.properties.role = "note";
    }
    node.children?.forEach(visit);
  };
  return visit;
}

// Loads the hover box for glossary words on every page, and restarts the local
// preview when a definition changes so every page picks it up.
const glossary = {
  name: "glossary",
  hooks: {
    "astro:config:setup": ({ addWatchFile, injectScript }) => {
      addWatchFile(glossaryFile);
      injectScript("page", 'import "/src/lib/glossary-popup.ts"; import "/src/lib/scrollable-tables.ts";');
    },
  },
};

export default defineConfig({
  // The website's own address. The publish workflow fills this in from the
  // GitHub Pages settings; it's empty when you build on your own computer.
  site: process.env.SITE_URL || undefined,
  // Pages link to each other as Markdown files (like `../setup/mac.md`) so the
  // links also work when reading on GitHub. This plugin turns them into website links.
  markdown: {
    rehypePlugins: [
      // Passing the definitions in here also tells Astro to rebuild every page when one changes.
      [glossaryLinks, { definitions: readGlossary() }],
      [relativeLinks, { collectionBase: false, trailingSlash: "always" }],
      homeLinks,
      quietBoxes,
    ],
  },
  integrations: [
    glossary,
    starlight({
      title: "Course companion",
      description: "Setup, troubleshooting and help for PSYCH 350VC, Creating Digital Experiences with AI.",
      customCss: ["@fontsource-variable/archivo/index.css", "./src/styles/custom.css"],
      // Prompts are sentences, so long lines wrap instead of scrolling sideways.
      expressiveCode: { defaultProps: { wrap: true }, styleOverrides: { borderRadius: "0", frames: { shadowColor: "transparent" } } },
      routeMiddleware: "./src/route-data.ts",
      // Adds the help button (search, then ask the assistant) to every page.
      components: { PageFrame: "./src/components/PageFrame.astro" },
      // Groups start closed. The one holding the current page opens by itself.
      sidebar: [
        // Shows up once the chat service has an address (see chat/README.md).
        ...(process.env.PUBLIC_CHAT_API ? [{ label: "Ask the course assistant", link: "/ask/" }] : []),
        {
          label: "Course outline",
          collapsed: true,
          items: [
            { label: "All sessions", slug: "sessions" },
            ...sessions.map(session),
          ],
        },
        { label: "Get set up", collapsed: true, items: [{ autogenerate: { directory: "setup" } }] },
        { label: "Prompts", collapsed: true, items: [{ autogenerate: { directory: "prompts" } }] },
        { label: "Guides", collapsed: true, items: [{ autogenerate: { directory: "guides" } }] },
        { label: "Glossary", link: "/glossary/" },
        { label: "Troubleshooting", collapsed: true, items: [{ autogenerate: { directory: "troubleshooting" } }] },
      ],
    }),
  ],
});
