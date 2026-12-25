---
title: "Lecture notes for session 4"
---

Part of [Session 4: Anatomy of a front end](index.mdx).

## The three languages of the browser

Think of a house:

| Compare | HTML | CSS | JavaScript |
| --- | --- | --- | --- |
| It's the | structure | appearance | behaviour |
| In a house | walls, rooms, doors | paint, furniture | light switches, doorbell |
| On a page | headings, paragraphs, buttons | colours, fonts, layout | "when I click, do this" |
| Files end in | `.html` | `.css` | `.js` |

You need to tell them apart, not write them.

All three run in the visitor's browser. That's what **front end** means, and everything you build in this course is front end.

## Point Claude at the right thing

This is vague:

> Make the top part bigger.

This is specific, and it uses what you can see with **Inspect**:

> On index.html, the `<h1>` inside the `<header>`: make the font size larger and keep the colour the same. Don't change anything else.

Even better, paste in the bit of HTML you mean. A small, named change also uses far less of your Pro plan than "redo the page".

## Safety check: hidden instructions

When Claude reads a web page or a file, it can't always tell information from instructions. If it suddenly wants to send, upload or install something, stop and ask why. See [Safety warnings before you build](../../guides/safety-warnings.md).

## One page becomes several

Each page is usually its own HTML file, and **navigation** is the links between them. Get **one** page right first, with **placeholders** (stand-in text and images). Then make the others from it. Reusing a pattern makes each new page a small request.

## Your project's instructions file

**CLAUDE.md** is a short file Claude reads at the start of every conversation: what the site is, who it's for, and how it's organised. Keep it short.
