# Instructions for AI agents

Read at the start of every session by Claude (through `CLAUDE.md`) and other coding agents. Keep it short: every line costs every session.

<!-- The sections from "The course" to "How work is tracked" are shared. Keep them identical in coding_course and course-companion. -->

## The course

*Creating Digital Experiences with AI* (PSYCH 350VC). Non-technical students build and deploy one front-end website with AI help. Seven class sessions, Mondays 4:00 to 6:50 PM, starting Monday, January 25, 2027. Co-taught by Dani Green and Seth Paul and delivered on Canvas. When Seth says "week", he means a class session.

- `bluegreen-concepts/coding_course`: instructor materials (course plan, slide decks, resource library, video scripts).
- `bluegreen-concepts/course-companion`: the public, student-facing site (setup, troubleshooting, guides, prompts).

## Settled decisions

Don't reopen these. If a task seems to need a change, ask Seth and say why.

- **Tools:** the Claude Desktop app (the **Code** tab) on Claude Pro, which each student buys, and Figma on the Education plan. Students already know Figma and Figma Make.
- **Projects:** front end only. No logins, back ends or databases.
- **Hosting:** GitHub Pages is the main path. Cloudflare Workers (static assets) is the alternative. Don't teach Cloudflare Pages for new sites. Mention Vercel and Netlify only as comparisons.
- **Out of scope:** AI ethics and politics (workforce, data centers, environment, data use). The syllabus video names it as large and nuanced, with optional reading. It's discussed only in the Tech AMA, not in class or office hours. Don't add it to decks or companion pages.

## Themes to keep weaving in

Map of where each lives: `docs/planning/cross-cutting-themes.md` in coding_course. Add them where they fit, not everywhere.

- **Safety from session 1:** blind approvals, prompt injection, malicious packages, downloading only from official sites.
- **Build once, reuse:** one page pattern, placeholders, data files and small targeted asks, so Pro usage lasts.
- **The decision habit:** when facing a choice, ask for the options, the trade-offs, a recommendation and why.
- **Tools change fast:** check current facts with a web search, and teach students to do the same.

## Sources and resources

- **Link, don't recreate.** If good official material exists, write a sentence and link to it. Prefer Anthropic (docs, blog, videos), Cloudflare, Figma and GitHub. OpenAI material is acceptable, but flag it for Seth, who knows it less well.
- **Every resource students see** needs one "take away" sentence (what to get from it) and one "grain of salt" sentence (what's dated, biased or beyond the course). It must be approved in the instructors' link review sheet first. New links start as `to-review`.

## Accuracy

- Check prices, limits, plan names and screens against the vendor's current page before writing them, and note the date checked.
- Don't invent error messages, button labels or screens.
- Mark any step nobody has tried end to end with "Not yet confirmed in a dry run".

## Writing for students

Students are non-technical. Use plain words, and explain a needed technical word the first time. Say "template" or "placeholder", not developer jargon like "scaffold", "boilerplate" or "component". The full writing guide is `CLAUDE.md` in course-companion.

## How work is tracked

- Pre-launch work is epic issue #12 in coding_course, with sub-issues #13 to #39. Before starting, look for the matching sub-issue and reference it in the PR ("Part of #12", "Closes #NN"). Add new pre-launch work as a sub-issue of #12.
- A course decision usually touches both repos (decks and companion). Update both, or say in the PR which side still needs the change.

## This repository: course-companion

Public and read by students, many of whom have never opened a terminal.

- Follow the writing guide in `CLAUDE.md` (voice, "You're done when" lines, troubleshooting page format, "Last checked" dates).
- Every pull request runs a Markdown lint and a link check (`.github/workflows/content-checks.yml`). Keep both passing.
- Files in `prompts/` get pasted into Claude by students, sometimes before anything else works. Keep each one self-contained.
