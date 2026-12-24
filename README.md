# Course companion: Creating Digital Experiences with AI

Help for students in **PSYCH 350VC, Creating Digital Experiences with AI**: setup guides, troubleshooting, and (coming soon) resources the instructors recommend.

**Students: start at the [home page](src/content/docs/index.mdx).** Every page on the website is a Markdown file in this repository, so you can read them here on GitHub too.

## What's in this repository

| Folder or file | What's there |
|---|---|
| `src/content/docs/setup/` | Step-by-step setup guides |
| `src/content/docs/troubleshooting/` | One page per problem, named by what you see |
| `src/content/docs/guides/` | Short explainers: usage and tokens, costs |
| `src/content/docs/prompts/` | Prompts to paste into Claude (setup, fresh start, decide with trade-offs) and the course instructions file Claude reads |
| `astro.config.mjs` | Website settings: title, sidebar, links |
| `wrangler.jsonc` | Cloudflare settings for publishing the website |
| `.github/workflows/` | Automatic checks (GitHub Actions) |

This repository is also an example of a real project. In session 2 you'll learn what a repository, a commit and a pull request are; you can come back here and see them in action.

## How the website is built

The website uses [Astro](https://astro.build) with [Starlight](https://starlight.astro.build), a free, popular tool for documentation websites. Starlight turns each Markdown page into a web page and adds the sidebar, search, dark mode and mobile layout.

To work on it on your own computer (needs [Node.js](https://nodejs.org)):

1. `npm install` downloads the tools, once.
2. `npm run dev` starts a preview at `http://localhost:4321` that updates as you edit.
3. `npm run build` makes the finished website in a `dist` folder.

To add a page, add a Markdown file under `src/content/docs/` with a `title` at the top, like the existing pages. The sidebar picks it up automatically.

Publishing: this repository is connected to Cloudflare, which builds the site and publishes it every time changes land on `main`. You can connect your own site the same way, from the Cloudflare dashboard. `.github/workflows/build.yml` only checks that the site still builds on each pull request.

## For instructors and contributors

Writing guidelines for this repository are in [CLAUDE.md](CLAUDE.md). The plan for the companion (setup guide first, then a resource catalog, then a hosted course assistant) is in the course materials repository under `docs/companion-app/scope.md`.
