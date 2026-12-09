// Website settings. Starlight docs: https://starlight.astro.build/reference/configuration/
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import relativeLinks from "astro-rehype-relative-markdown-links";

export default defineConfig({
  // Pages link to each other as Markdown files (like `../setup/mac.md`) so the
  // links also work when reading on GitHub. This plugin turns them into website links.
  markdown: {
    rehypePlugins: [[relativeLinks, { collectionBase: false, trailingSlash: "always" }]],
  },
  integrations: [
    starlight({
      title: "Course companion",
      description: "Setup, troubleshooting and help for PSYCH 350VC, Creating Digital Experiences with AI.",
      editLink: {
        baseUrl: "https://github.com/bluegreen-concepts/course-companion/edit/main/",
      },
      sidebar: [
        { label: "Get set up", items: [{ autogenerate: { directory: "setup" } }] },
        { label: "Prompts", items: [{ autogenerate: { directory: "prompts" } }] },
        { label: "Guides", items: [{ autogenerate: { directory: "guides" } }] },
        { label: "Troubleshooting", items: [{ autogenerate: { directory: "troubleshooting" } }] },
      ],
    }),
  ],
});
