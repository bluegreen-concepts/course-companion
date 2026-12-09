# Course companion: Creating Digital Experiences with AI

Help for students in **PSYCH 350VC, Creating Digital Experiences with AI**: how to set up your computer and Claude, what to do when something goes wrong, and (coming soon) resources the instructors have reviewed and recommend.

You don't need to know anything about code to use this. Start at the top.

## Start here

1. **Before session 1:** [Get ready for session 1](content/setup/before-session-1.md). About 30 minutes.
2. **In session 1:** follow the setup guide for your computer:
   - [Mac setup](content/setup/mac.md)
   - [Windows setup](content/setup/windows.md)
   - [Chromebook, tablet, or a laptop you can't install things on](content/setup/no-install.md)
3. **When you're asked for the setup prompt:** [course setup prompt](prompts/setup-prompt.md).

## Guides

- [Make your Claude usage last](content/guides/make-your-usage-last.md): tokens and context in plain words, and habits that stretch your Pro allowance.
- [What this course costs](content/guides/what-it-costs.md)

## Something went wrong

Go to [Troubleshooting](content/troubleshooting/README.md). It's organised by what you see on your screen, so you can match your error message.

If you're still stuck, use the course support ladder, in this order:

1. **Claude**, with the course setup prompt. Paste the exact error message and ask it to explain in plain words.
2. **The TA**, for setup and "IT" questions.
3. **Dani**, for scope, mindset and "is this normal?" questions.
4. **Seth**, for real technical blockers.

Stuck for more than about 20 minutes? Ask. Don't suffer in silence.

## What's in this repository

| Folder | What's there |
|---|---|
| `content/setup/` | Step-by-step setup guides |
| `content/troubleshooting/` | One page per problem, named by what you see |
| `content/guides/` | Short explainers: usage and tokens, costs |
| `prompts/` | The course setup prompt and the course instructions file Claude reads |

This repository is also an example of a real project. In session 2 you'll learn what a repository, a commit and a pull request are; you can come back here and see them in action.

## For instructors and contributors

Writing guidelines for this repository are in [CLAUDE.md](CLAUDE.md). The plan for the companion (setup guide first, then a resource catalog, then a hosted course assistant) is in the course materials repository under `docs/companion-app/scope.md`.

## How the website is built

The website is made from the same Markdown files you can read here on GitHub.

- `scripts/build.mjs` turns each Markdown page into an HTML page, using `site/template.html` and `site/style.css`. Plain HTML and CSS, no framework, the same kind of site you'll build in the course.
- `npm run build` writes the finished website into a `_site` folder.
- `.github/workflows/deploy.yml` runs the build on every pull request, and publishes `_site` to Cloudflare when changes land on `main`.

For your own site you can skip the workflow: connect your GitHub repo in the Cloudflare dashboard and it publishes every time you push.
