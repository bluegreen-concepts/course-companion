---
title: "Portfolio prompts"
---

Two prompts for session 1: one for the group activity in class, and one for the homework. To copy one, hover over its box and click the copy icon in the top-right corner.

## In class: one prompt, one portfolio

Use this in a normal chat at [claude.ai](https://claude.ai), not in the **Code** tab. One person per group runs it and shares their screen. It uses a made-up student, so leave out real personal details.

````text
Make me a portfolio website, as one artifact I can click through here and share with a link.

Who it's for: a fictional psychology student who is moving into UX research. Invent a name and mark it as a placeholder. Don't use any real person's details.

What it needs:
- A home page with a short intro: who I am, what I do and what kind of role I'm looking for.
- Three case studies of student research projects. Make them up, but keep them believable: for example a usability test of a campus app, a survey about study habits, and interviews about a library website. Show each as a card on the home page. Clicking a card opens the full case study, with: the problem, my role, the methods, what I found, what changed because of it, and what I'd do differently. Each case study has a way back to the home page.
- An About section and a Contact section. Use placeholder links only: no real email address and no form that sends anything.

How it should look and work:
- Clean, modern and easy to read. Works on a phone. Good colour contrast, real headings and alt text on images, so it passes basic accessibility checks.
- Plain HTML, CSS and a little JavaScript. No logins, no databases, no outside scripts, fonts or trackers, and nothing that sends data anywhere.
- I'll share this publicly, so nothing in it should be private or real: placeholder name, placeholder links, made-up projects.
- Keep all three case studies in one list near the top of the code, so adding a fourth later means adding one entry.

How I'll know it worked: the artifact opens, every card opens its case study and gets back home, and it still looks right when the window is narrow.
````

:::tip[You're done when]{icon="approve-check-circle"}
Your group can open every case study and get back to the home page. Then write down what worked and what didn't.
:::

## Homework: your own portfolio

Use this in the **Code** tab, with your `my-site` folder open and the permission mode on **Manual**. Finish the [Mac](../setup/mac.md) or [Windows](../setup/windows.md) setup guide first.

Before you send it, replace the two parts in square brackets with class projects you'd like to show, or leave them for Claude to fill in. Your site will be public from session 3, so leave out anything private, and anything that could identify people who took part in research.

````text
Build my portfolio website in this folder.

Who it's for: me, a student. Use a placeholder name for now, and mark it as a placeholder. I'll add my real details when I'm ready for the site to be public.

What it needs:
- index.html: a short intro (who I am, what I do, what role I'm looking for) and a card for each case study.
- about.html, with placeholder contact links only: no real email address and no form that sends anything.
- A case-studies folder with one HTML page per case study, all made from the same template page: the problem, my role, the methods, what I found, what changed because of it, and what I'd do differently, plus a link back home. Start with two case studies, about: [your first project] and [your second project]. If I left those blank, invent two believable student projects and mark them as placeholders. Also keep the empty template page in that folder.
- case-studies.js: the one list the home page reads to draw the cards (title, one-line summary, page link, image and alt text).
- README.md in plain words: how to add a case study (copy the template page, fill it in, add one entry to case-studies.js, commit and push).

How it should look and work:
- Clean, modern, easy to read, works on a phone, good colour contrast, real headings and alt text.
- Plain HTML, CSS and JavaScript only. No frameworks, build tools or package installs. No outside scripts, fonts or trackers. Use relative links so it works on GitHub Pages and on Cloudflare.

How I'll know it worked: when I open index.html in my browser, every card opens its case study and every case study links back home. Tell me which file to open, and don't commit anything yet.
````

:::tip[You're done when]{icon="approve-check-circle"}
You can open `index.html` in your browser, and both case studies open and link back home.
:::

## Then make two changes

Send one prompt for each, and check the result before you send the next one:

1. **Change the layout**, for example how the case study cards are arranged.
2. **Change the navigation**, for example what's in the menu or where it sits.

Say **what** to change, **where**, and **how you'll know it worked**. Small, clear asks also use less of your Pro allowance.

---

*These prompts are not yet confirmed in a dry run. Last checked: December 2026.*
