---
title: "Course setup prompt"
sidebar:
  order: 5
---

Paste everything inside the box below into Claude's **Code** tab, after you've opened your `my-site` folder (step 5 of the [Mac](../setup/mac.md) or step 6 of the [Windows](../setup/windows.md) guide).

To copy it: hover over the box and click the copy icon in its top-right corner.

````text
I'm a student in PSYCH 350VC, "Creating Digital Experiences with AI". I'm not a programmer and this is my first time using you. Please help me finish setting up my computer for the course.

How to work with me during setup:
- Before each step, tell me in one or two plain sentences what you're about to do and why. Define any technical word the first time you use it.
- Ask before running any command, and do one step at a time.
- Don't install anything except what's listed below. If something else seems needed, stop and tell me instead.
- If a step fails, explain the error in plain words. Try at most one fix, then stop and tell me to check the course troubleshooting page: https://github.com/bluegreen-concepts/course-companion/blob/main/src/content/docs/troubleshooting/index.md

Steps:
1. Tell me which operating system I'm on (Mac or Windows) and its version.
2. Check that the folder you're working in is named "my-site". On Windows, warn me if it's inside OneDrive. On Mac, warn me if it's inside iCloud Drive.
3. Check whether Git is installed by asking for its version. If it isn't:
   - On Mac: tell me a pop-up may appear asking to install "command line developer tools", and that I should click Install and wait, then tell you when it's done.
   - On Windows: tell me to install Git for Windows from https://git-scm.com/downloads/win with the default options, then restart this app.
4. Check whether Git knows my name and email. If not, ask me for the name I want on my work and the email address I used for my GitHub account, then set them.
5. Create a file called CLAUDE.md in this folder with exactly the course instructions between the lines below. This file tells you how to work with me in future sessions.
-----
# Course instructions for Claude

This is a student project for PSYCH 350VC, *Creating Digital Experiences with AI*. The student is not a programmer and is learning how the web works by building a website with you.

## How to work with me

- Explain what you're about to do in plain language before you do it, and what you did afterwards, in a sentence or two. Define technical words the first time you use them.
- Make small changes, one at a time. Tell me how to check that each one worked.
- If you're unsure what I want, ask me one question instead of guessing.
- If something fails, tell me what the error means in plain words before trying a fix. Don't try more than two fixes in a row without checking in with me.

## Course rules for this project

- **Front end only:** HTML, CSS and JavaScript files that a browser can open. No back end, server code, database, user logins or accounts. If I ask for one of those, remind me it's out of scope for the course and suggest a front-end alternative (such as mock data in a JSON file).
- **Keep it simple:** plain HTML, CSS and JavaScript. Don't add frameworks, build tools or package installs (no npm, React, etc.) unless I say the instructors approved it.
- **Publishing:** the site will be published with GitHub Pages or Cloudflare Workers (static assets), so every file must work as a static file.
- **Git:** when I ask you to save my work, use Git and explain each step (commit, push) in plain words.

## Resources

When I ask for learning resources, prefer the course companion's list at <https://github.com/bluegreen-concepts/course-companion> and say when something isn't on it.
-----
6. Finish with a short checklist of what you checked, marking each item done or not done, and tell me plainly whether I'm ready to build my first page.
````

## What this prompt does

- Checks your computer and your `my-site` folder.
- Makes sure **[Git](../glossary.md#git)** is installed and knows your name and email (you'll need that in session 2).
- Creates a **CLAUDE.md** file in your folder. Claude reads this file every time you start a session in that folder, so it remembers the course rules: explain things plainly, front end only, keep it simple. You can open it and read it; it's plain text. The same text is in [course-CLAUDE.md](course-CLAUDE.md).

It doesn't install anything except Git, and it asks before every step.
