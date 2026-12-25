---
title: "Lecture notes for session 4"
---

Part of [Session 4: From idea to MVP](index.mdx).

## An MVP is small and useful

**MVP** stands for minimum viable product. **Minimum** means the least you can build. **Viable** means it still does its job for a real person. One finished page that helps someone beats five half-built ones.

## The loop

1. **Goal:** who is it for, and what can they do?
2. **Unknowns:** what am I missing?
3. **Plan:** write it down.
4. **Build:** one small piece.
5. **Check:** compare it with the goal, then go round again.

## Start from the goal, not the features

A list of features never tells you when to stop:

> A modern portfolio with animations and a carousel.

A goal does:

> A hiring manager finds my best project and understands what I did, in two minutes.

For each thing you want to build, ask: if I take this away, does the goal still work? If it does, put it on a **not now** list. That isn't "no", it's "later".

## What don't you know that you don't know?

| Kind of knowing | On your portfolio |
| --- | --- |
| I know it | "I want three case studies" |
| I know I don't know it | "Which photos may I use?" |
| I'd know it if I saw it | "Not that layout. That one." |
| I don't know that I don't know | "Nobody told me hiring managers read this on a phone" |

Claude can't see any of these unless you say them or ask it to look. Two ways to ask:

- **A blind spot pass:** tell Claude who you are and what you already know, then ask for the most important things you haven't thought of.
- **An interview:** have Claude ask you one question at a time, starting with the ones that would change what you build.

Claude's answers are suggestions. Some won't apply, and some may be wrong.

## Context is Claude's desk

Everything in the conversation sits on the desk: your messages, Claude's replies, and the files it opened. A clear desk gives better answers and uses less of your plan. So keep to **one task, one session**. Your saved files stay when you start a new one. See [Make your Claude usage last](../../guides/make-your-usage-last.md).

## Headline first, details when needed

| File | What's in it | When Claude reads it |
| --- | --- | --- |
| **CLAUDE.md** | Who the site is for, and how to work with you | Every session |
| **PLAN.md** | Your goal, your MVP and the steps | When you're building |
| **Design notes** | Colours and fonts | When it's about looks |

This is called **progressive disclosure**: show a little first, and the rest when it's needed. Good websites do it for visitors too.

## Plan first, then check

In **Plan** mode, Claude reads your files and proposes a plan, and you approve it before it builds. Fixing a plan takes one sentence. Fixing a finished page takes an evening.

After each piece, look at the site yourself. Then compare it with your plan, not with your last message. If the goal has changed, change the plan first.

## Three languages, one page

| Compare | HTML | CSS | JavaScript |
| --- | --- | --- | --- |
| It's the | structure | appearance | behaviour |
| In a house | walls and doors | paint and furniture | light switches |
| Ask for it | "add a section" | "make it blue" | "when I click, open it" |

You need to tell them apart, not write them. All three run in the visitor's browser, which is what **front end** means.

## Point Claude at the right thing

This is vague:

> Make the top part bigger.

To be specific, right-click that part of your site, choose **Inspect**, and use what you find:

> In index.html, make the `<h1>` in the header larger. Don't change anything else.

## Safety check: hidden instructions

When Claude reads a web page or a file, it can't always tell information from instructions. If it wants to send, upload or install something you didn't ask for, stop and ask why. See [Safety warnings before you build](../../guides/safety-warnings.md).
