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

## Build it, borrow it, or skip it?

Before you build something, ask whether someone already has. A template, a library or a service can save you days. Each one costs you something too: money, control, your visitors' data, or work to remove it later. Claude will happily build whatever you ask for, so ask it for ready-made options first, then check the official page yourself.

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

## Two ways to steer

| | Small steps | One goal with checks |
| --- | --- | --- |
| You say | The next change | What "done" looks like |
| Who checks | You, every time | Claude tests it, then you do |
| Good when | You're still finding out what you want | You can write down what done means |
| Watch for | Losing the big picture | A finish line that misses something |

Most real work mixes them. Many people start with small steps, then write a goal once they know what they want.

A goal needs a finish line you can test. "Make a nice projects page" can't be tested. "The count always matches what's showing" can. A list of checks like that is called [acceptance criteria](../../glossary.md#acceptance-criteria).

## Auto mode: who's checking?

You tried [auto mode](../../glossary.md#auto-mode) in session 2. In **Manual**, you approve each step, but people stop reading when there are many. In **Auto**, a second AI checks for risky actions and blocks them.

In [a test Anthropic ran in 2026](https://claude.com/blog/auto-mode-default-in-claude-code), people caught about 14% of dangerous commands and auto mode caught 89%. *Grain of salt: Anthropic was testing its own product in a staged setup, and auto mode still missed about 1 in 10.*

Before you pick **Auto**:

1. The goal is clear, with checks.
2. Your work is committed, so you can go back.
3. The folder holds nothing private.
4. You've said what's off limits, such as "Don't push until I've looked".

If one is missing, stay on **Manual**. Either way, you check the result. Auto mode looks for risky actions, not for a bad page.

*Facts about auto mode last checked: December 28, 2026.*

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
