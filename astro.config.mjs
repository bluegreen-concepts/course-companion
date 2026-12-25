// Website settings. Starlight docs: https://starlight.astro.build/reference/configuration/
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import relativeLinks from "astro-rehype-relative-markdown-links";
import { glossaryFile, glossaryLinks, readGlossary } from "./src/lib/glossary.mjs";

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

// Loads the hover box for glossary words on every page, and restarts the local
// preview when a definition changes so every page picks it up.
const glossary = {
  name: "glossary",
  hooks: {
    "astro:config:setup": ({ addWatchFile, injectScript }) => {
      addWatchFile(glossaryFile);
      injectScript("page", 'import "/src/lib/glossary-popup.ts";');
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
    ],
  },
  integrations: [
    glossary,
    starlight({
      title: "Course companion",
      description: "Setup, troubleshooting and help for PSYCH 350VC, Creating Digital Experiences with AI.",
      customCss: ["./src/styles/custom.css"],
      // Adds the help button (search, then ask the assistant) to every page.
      components: { PageFrame: "./src/components/PageFrame.astro" },
      editLink: {
        baseUrl: "https://github.com/bluegreen-concepts/course-companion/edit/main/",
      },
      sidebar: [
        // Shows up once the chat service has an address (see chat/README.md).
        ...(process.env.PUBLIC_CHAT_API ? [{ label: "Ask the course assistant", link: "/ask/" }] : []),
        { label: "Get set up", items: [{ autogenerate: { directory: "setup" } }] },
        { label: "Prompts", items: [{ autogenerate: { directory: "prompts" } }] },
        { label: "Guides", items: [{ autogenerate: { directory: "guides" } }] },
        { label: "Glossary", link: "/glossary/" },
        { label: "Troubleshooting", items: [{ autogenerate: { directory: "troubleshooting" } }] },
      ],
    }),
  ],
});
