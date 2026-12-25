# Writing guide for the course companion

Course-wide rules for agents (settled decisions, sources, accuracy, issue tracking) are in AGENTS.md:

@AGENTS.md

This repository is read by non-technical students in PSYCH 350VC, *Creating Digital Experiences with AI*. Many have never opened a terminal. Write for them.

## Voice

- Plain language. If a technical word is needed, use it and explain it in the same sentence the first time ("a **folder**, which holds files").
- Short steps, one action each. Number them.
- After each step that can fail, add a **You're done when** line describing exactly what the student should see. This mirrors the course's "what, where, and how you'll know it worked" prompting habit.
- Use the exact button, menu and error text in **bold** or `code`, so students can match it on screen.
- Reassure without being cute. "This is normal" is fine; jokes age badly.
- Use the course's vocabulary, which is the [glossary](src/content/docs/glossary.md), grouped by session. Don't introduce engineering words the course hasn't reached yet.

## Accuracy

- Claude, GitHub and operating systems change their screens often. Link to the official page for anything that might move, and put a "Last checked" date at the bottom of each setup page.
- Don't invent error messages. A troubleshooting page should be based on something a student or tester actually saw, or on the vendor's own troubleshooting docs. Mark anything not yet seen in testing with "Not yet confirmed in a dry run".

## Course rules the content must follow

- Projects are front end only. No logins, back ends or databases.
- Sites deploy to GitHub Pages or Cloudflare Workers (static assets). Cloudflare Pages is the older Cloudflare option; don't teach it for new sites.
- Students use the **Claude Desktop app** (the **Code** tab) on a **Claude Pro** plan, which each student buys.

## Look

The site shares the Poster slide theme (`slides/themes/poster.css` in coding_course): Archivo, black on white, flat red, yellow and blue, square corners, no shadows or gradients. All of it is in `src/styles/custom.css`.

- Meet WCAG 2.2 AA in light and dark. Use the colour variables in `custom.css`, and don't show meaning by colour alone.
- Show what most students need now, and link to the rest. Prefer a short list of links to a grid of cards.
- The seven session names are in `src/data/sessions.mjs`; the sidebar and home page both use it.

## Structure

Every page lives under `src/content/docs/` and becomes a page on the website (built with Astro Starlight; see the README).

- Each page starts with a `title` in its front matter instead of a `#` heading. Starlight shows the title as the page heading.
- Put each **You're done when** check in a tip box, and use `note` and `caution` boxes for side notes and warnings:

  ```md
  :::tip[You're done when]{icon="approve-check-circle"}
  You can see a folder called `my-site` inside Documents.
  :::
  ```

- Pages that need Starlight components (tabs, cards, steps) use the `.mdx` extension and import them at the top. Use tabs with `syncKey="os"` for Mac and Windows differences, so the student's choice carries across pages. Keep everything else as plain `.md`.
- Link between pages with relative links to the `.md` file (`../setup/mac.md`), so the links work both on GitHub and on the website.
- `glossary.md`: the only place a definition is written. Each `###` heading is a word and the first paragraph under it is its definition, in plain text. Everything after that paragraph shows only on the glossary page. When another page needs a definition, reuse it instead of writing a new one:
  - `[branch](../glossary.md#branch)` links the word and shows its definition when a student points at it. Link a word the first time it matters on a page, not every time.
  - `**Branch:** [meaning](../glossary.md#branch "definition")` is replaced by the definition on the website.
  - The build stops if a page uses a word that isn't in the glossary. Renaming a heading changes its link, so search for the old one first.
- `setup/`: one page per setup path. Keep every step visible; don't fold steps away.
- `guides/`: short explainers that aren't setup steps or fixes (usage and tokens, costs).
- `troubleshooting/`: one file per symptom, named after what the student sees. Each file has: **What you see**, **Why it happens** (one or two sentences), **Fix**, and where it helps, **Ask Claude** (a prompt to paste). Add every new page to `troubleshooting/index.md`, as one link in the words the student sees.
- `prompts/`: text students paste into Claude. Keep these self-contained; students may paste them before anything else works.
- `sessions/`: the course outline. Each `session-N/` folder has an overview (`index.mdx`) and a page each for `reading`, `lecture`, `activities` and `homework`. The plan comes from the decks and `docs/course-skeleton.md` in coding_course, so change both. This site is public: leave out speaker notes, answers to activities and the live demos. Name a reading without a link until Seth approves it.
