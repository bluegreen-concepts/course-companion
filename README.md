# Course companion: Creating Digital Experiences with AI

Help for students in **PSYCH 350VC, Creating Digital Experiences with AI**: setup guides, troubleshooting, and (coming soon) resources the instructors recommend.

**Students: start at the [home page](src/content/docs/index.mdx).** Every page on the website is a Markdown file in this repository, so you can read them here on GitHub too.

## What's in this repository

| Folder or file | What's there |
|---|---|
| `src/content/docs/sessions/` | The course outline: one folder per session, with its reading, lecture notes, activities and homework |
| `src/content/docs/setup/` | Step-by-step setup guides |
| `src/content/docs/troubleshooting/` | One page per problem, named by what you see |
| `src/content/docs/guides/` | Short explainers: usage and tokens, costs |
| `src/content/docs/glossary.md` | Every course word and its definition. Other pages reuse these, so a change here shows up everywhere on the site |
| `src/content/docs/prompts/` | Prompts to paste into Claude (setup, fresh start, decide with trade-offs) and the course instructions file Claude reads |
| `chat/` | The course assistant's chat service: limits, instructions and AWS setup ([how it works](chat/README.md)) |
| `astro.config.mjs` | Website settings: title, sidebar, links |
| `src/styles/custom.css` | The course look: colours, type, boxes. Matches the lecture slides |
| `wrangler.jsonc` | Cloudflare settings for pull request previews (the live site isn't on Cloudflare) |
| `.github/workflows/` | Automatic checks and publishing (GitHub Actions) |

This repository is also an example of a real project. In session 2 you'll learn what a repository, a commit and a pull request are; you can come back here and see them in action.

## How the website is built

The website uses [Astro](https://astro.build) with [Starlight](https://starlight.astro.build), a free, popular tool for documentation websites. Starlight turns each Markdown page into a web page and adds the sidebar, search, dark mode and mobile layout.

To work on it on your own computer (needs [Node.js](https://nodejs.org)):

1. `npm install` downloads the tools, once.
2. `npm run dev` starts a preview at `http://localhost:4321` that updates as you edit.
3. `npm run build` makes the finished website in a `dist` folder.

To add a page, add a Markdown file under `src/content/docs/` with a `title` at the top, like the existing pages. The sidebar picks it up automatically.

Publishing: `.github/workflows/publish.yml` builds the site on every pull request, and publishes it to GitHub Pages when changes land on `main`. The website's address is set in the repository's **Settings**, under **Pages**.

### Previews

Cloudflare builds a test copy of the site for each pull request and comments a link there, so you can look at a change before it goes live. After a new push, use the newest link in that comment.

- Anyone with the link can open a preview, so don't put anything private in a pull request.
- The course assistant isn't switched on in previews.
- To set it up, connect this repository to the `course-companion` Worker in the Cloudflare dashboard, under **Settings** > **Builds**. Use the build command `npm run build`, the deploy command `npx wrangler deploy`, and the preview command `npx wrangler preview`. If Cloudflare offers to **Set up Worker Previews**, accept it. See Cloudflare's guide to [build branches](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/).
- Cloudflare also builds `main`, but `wrangler.jsonc` keeps that copy off its public address.

Last checked: December 24, 2026

## For instructors and contributors

Writing guidelines for this repository are in [CLAUDE.md](CLAUDE.md). The plan for the companion (setup guide first, then a resource catalog, then a hosted course assistant) is in the course materials repository under `docs/companion-app/scope.md`.
