---
title: "Glossary"
description: "The words you'll hear in this course and from engineers, in plain language."
tableOfContents:
  maxHeadingLevel: 2
---

You don't need to memorise these. The aim is to recognise a word when someone uses it and know roughly where it fits. Words are grouped by the session where you'll meet them, so it's fine if the later ones mean nothing yet.

To find a word, use the list on this page, or press **Ctrl + F** (**Cmd + F** on a Mac) and type it. On other pages, a word with a dotted underline is explained here: point at it to see the meaning, or click it to come to this page. On a phone or tablet, tap once for the meaning and again to come here.

## Session 1: Working with AI

### Agent

An AI that takes actions, like changing files or running commands, and doesn't only answer questions.

### Benchmark

A standard test used to compare AI models.

### Blind approval

Saying yes to something an AI asks to do without reading it first.

### Context

Everything the AI is holding in mind in the current conversation: all the messages so far, plus the files it has read.

See [Make your Claude usage last](guides/make-your-usage-last.md) for why this matters.

### LLM

Short for large language model: the kind of AI behind Claude, which learned patterns from a huge amount of text and writes its replies one small piece at a time.

### Prompt

What you type to tell an AI what you want.

### Prompt injection

Hidden instructions, placed in something the AI reads, that try to make it do what someone else wants.

See [Safety warnings before you build](guides/safety-warnings.md) for what to watch for.

### Token

A small piece of text the AI reads or writes, roughly a word or part of a word. Your Claude usage is counted in tokens.

## Session 2: Files, Git and GitHub

[Git and GitHub in plain words](guides/git-in-plain-words.md) explains when you'd use each of the Git words.

### Auto mode

A setting where Claude works without asking you at each step, while a second AI checks for risky actions and blocks them. You still check the result.

### Branch

A separate line of work that starts from a saved version of the project, where you can try something without touching the version that works.

### Checkout

Switching your project folder to a branch or an older saved version.

### Commit

A saved snapshot of the project, with a note about what changed.

### File

One saved thing on your computer, like a photo, a document or a web page.

### Folder

A place on your computer that holds files and other folders.

### Git

A tool on your computer that remembers every version of a project you save with it.

### GitHub

A website that keeps a copy of your project online.

### Main

The branch that holds the version everyone agrees on.

### Merge

Combining the changes from two branches into one version.

### Merge conflict

What happens when two branches changed the same lines, and Git needs a person to choose. Nothing is broken.

### Path

The written directions to a file or folder, like `Documents/my-site/index.html`.

### Permission mode

The setting that decides how much Claude can do before it asks you. Manual asks at each step, Plan only proposes, and Auto lets a second AI do the checking.

### Pull

Bringing the latest commits from GitHub down to your computer.

### Pull request

A request to bring one branch into another, so someone can look at the changes first. Often shortened to PR.

### Push

Sending your commits from your computer up to GitHub.

### Repo

Short for repository: a project folder that Git keeps the whole history of.

### Terminal

A window where you control your computer by typing commands instead of clicking.

### Version control

Keeping a history of every saved version of a project, so you can see what changed and go back. Git is the best-known tool for it.

### Worktree

A second folder that shows another branch of the same project, so two pieces of work can happen side by side.

## Session 3: Putting a site online

### Browser

The app you use to visit websites, like Chrome, Safari, Edge or Firefox.

### CDN

Short for content delivery network: computers around the world that keep copies of your site's files, so pages load quickly for visitors anywhere.

### Deploy

To put your site where other people can reach it on the internet.

### DNS

The internet's address book, which tells browsers which computer holds your site. It's short for Domain Name System.

### Domain

The name part of a web address, like `yourname.com`.

### Environment

A place where your site runs, such as your own computer or the live internet.

### Hosting

Putting your site's files on a computer that's always online, so anyone with the address can visit it.

See [Where to host your site](guides/where-to-host.md) for the options.

### Local

On your own computer, where nobody else can see it.

### Preview

A test copy of your site that you can look at before you change the live one.

### Server

A computer that's always online and sends out files or information when a browser asks for them.

### Static site

A website made of ready-made files, where every visitor is sent the same ones.

### URL

A full web address, like `https://yourname.github.io/my-site/`.

## Session 4: From idea to MVP

### Acceptance criteria

The list of checks that says a piece of work is done. Each one can be tested, like "every button works with the keyboard".

### CLAUDE.md

A file of instructions in your project folder that Claude reads at the start of every conversation.

The course gives you [one to start with](prompts/course-CLAUDE.md).

### Component

A reusable piece of a page, like a menu bar or a card.

### CSS

The language that controls how a web page looks: colours, fonts, spacing and layout.

### Dev tools

A panel built into your browser that shows what a page is made of.

### Element

One piece of a web page, like a heading, a button or a picture.

### Front end

The part of a website that runs in the visitor's browser: everything they see and click.

### HTML

The language that gives a web page its structure and content: headings, paragraphs, links and pictures.

### JavaScript

The language that makes a web page do things, like opening a menu or keeping score in a game.

### MVP

The smallest version of something that's still useful to a real person. It's short for minimum viable product.

### Off the shelf

Ready-made by someone else, instead of built by you. A template, a library and a form service are all off the shelf.

### Placeholder

Stand-in text or a stand-in picture that holds a spot until the real one is ready.

### Progressive disclosure

Showing a little first, and the detail only when it's needed.

### Responsive

Adapts to fit different screen sizes, from a phone to a large monitor.

### Scope

What you've agreed to build, and what you've agreed to leave out.

### Scope creep

When a project quietly grows past what was agreed, one small extra at a time.

### Spec

A written description of what to build and how you'll know it's done. It's short for specification.

### Template

A page pattern you reuse, so new pages match and you only change the content.

## Session 5: Content, data and what sits behind a site

Your project is front end only, so you won't build a back end, a database or a login. These words help you follow the conversation when other people do.

### API

A way for one program to ask another for information or actions. It's short for application programming interface.

### Asset

A file your site uses, like a picture, a font or a video.

### Authentication

Checking who someone is, usually by asking them to log in.

### Authorization

Deciding what someone is allowed to see or do once you know who they are.

### Back end

The part of a website that runs on a server, where visitors can't see it.

### Cookie

A small note a website stores in your browser so it can remember something about you.

### Database

An organised store of information that programs can search and update.

### Dependency

Code written by someone else that your site needs in order to work.

### JSON

A way of writing information in a text file so programs can read it easily.

### Library

Ready-made code that other people can use in their own projects.

### Mock data

Made-up information that stands in for the real thing while you build.

### Object storage

A service for keeping large files, like pictures and videos, online. Amazon S3 is a well-known example.

### Session

The stretch of time a website remembers that you're logged in. In Claude, a session is one conversation.

## Session 6: Checking and looking after your site

### Accessibility

Making a site that people with disabilities can use, including people who use a keyboard or a screen reader.

### Design system

A shared set of design rules and reusable pieces that keeps every page consistent.

### Handoff

A short note that lets another person, or a fresh AI conversation, pick up where the work stopped.

### README

A page in a project folder that explains what the project is and how it works.

### Refactor

To tidy the code without changing what it does.

### Regression

Something that used to work and broke after a change.

### Technical debt

Shortcuts in the code that save time now and cost time later.

### Test

An automatic check that something in your site works as expected.

### WCAG

Short for Web Content Accessibility Guidelines: the international standard for making websites accessible.

*Sources: [GitHub glossary](https://docs.github.com/en/get-started/learning-about-github/github-glossary) for the Git and GitHub words. The rest are written for this course. Last checked: December 25, 2026.*
