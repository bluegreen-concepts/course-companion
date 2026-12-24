# Course agent guide

<!-- Maintainers: the sections above "When you need more" are shared. Keep them identical in coding_course and course-companion. Detail lives in the files listed under "When you need more", so this file stays short. HTML comments like this one are stripped before Claude reads the file. -->

## The course

*Creating Digital Experiences with AI* (PSYCH 350VC): non-technical students build and deploy one front-end website with AI help. Seven class sessions, Mondays 4:00 to 6:50 PM, from Monday, January 25, 2027. Co-taught by Dani Green and Seth Paul, delivered on Canvas. "Week" from Seth means a class session.

- `coding_course`: instructor materials (course plan, decks, resource library, video scripts).
- `course-companion`: the public, student-facing site (setup, troubleshooting, guides, prompts).

## Settled decisions

Don't reopen these. If a task seems to need a change, ask Seth and say why.

- **Tools:** Claude Desktop app (the **Code** tab) on Claude Pro, which each student buys. Figma on the Education plan.
- **Projects:** front end only. No logins, back ends or databases.
- **Hosting:** GitHub Pages first; Cloudflare Workers (static assets) as the alternative. Not Cloudflare Pages. Vercel and Netlify only as comparisons.
- **Out of scope:** AI ethics and politics. Mentioned once in the syllabus video; discussed only in the Tech AMA.

## Always

- Check prices, limits, plan names and screens against the vendor's current page, and note the date checked. Tools change fast.
- Never invent error messages, button labels or screens. Mark untested steps "Not yet confirmed in a dry run".
- Link to official material instead of rewriting it.
- Pre-launch work is epic #12 in coding_course (sub-issues #13 to #39). Reference the matching issue in PRs, and add new pre-launch work as a sub-issue.
- A course decision usually touches both repos. Update both, or say in the PR which side still needs it.

## When you need more

Claude loads these automatically when they apply. Other agents: read the file before that kind of work.

| Before you... | Read |
|---|---|
| add, cite or recommend any link, reading or video | `.claude/skills/add-a-resource/SKILL.md` |
| write anything students will see | `CLAUDE.md` (writing guide) and `.claude/rules/student-facing.md` |

## This repository: course-companion

- Every page here is read by students. Follow the writing guide in `CLAUDE.md`.
- Every PR runs a Markdown lint and a link check. Keep both passing.
- Students paste pages from `src/content/docs/prompts/` into Claude, sometimes before anything else works. Keep each one self-contained.
