---
title: "Lecture notes for session 1"
---

Part of [Session 1: Why this course, and how to protect yourself](index.mdx).

## How the workplace is changing

- **Workers say AI can do more of the job.** Anthropic asked people who use Claude how much of their job AI could do entirely on its own. They said 36% of their tasks in April 2026, and 44% in October 2026. The same report found no visible effect on unemployment or pay so far.
- **AI can finish longer jobs.** METR, a research group, measures the longest software task that the best AI finishes about half the time. It went from about 4 minutes in March 2023 to about 5 hours in November 2025. A standard test like this is called a **benchmark**.
- **Job titles are blurring.** In a 2025 Figma survey, 70% of product managers said they make wireframes or mockups, and 59% said they build interactive prototypes.

Take these with a grain of salt. The first is about 650 Claude users rating their own jobs, in a study by the company that makes Claude. The second is mostly software tasks, and "half the time" also means it fails half the time. Figma sells design tools.

What that means for you:

- In any job, using AI well is becoming the expectation.
- Making something explains an idea faster than describing it.
- Asking the right question matters more than ever.

## Your portfolio site

You'll work on one site all course long. It does two jobs: it's something to show with a job application, and it's where you practise directing AI, making first drafts and judging what came back.

By the end you'll be able to **direct** an AI assistant, **talk** with engineers, **judge** what got built, and **ship** a real site.

## A good prompt

A **prompt** is what you ask the AI. Good prompts say **what**, **where**, and **how you'll know it worked**:

> Add a **Contact** link to the **top menu**. I'll know it worked when I can click it from **every page**.

## Protect yourself

### Your computer

An **agent** is an AI that takes actions, not just answers. Letting one work on your computer is like handing your unlocked laptop to a helpful stranger. So stay in the room:

- **Read before you approve.** Not sure? Ask, "What will this do?"
- **Start with the least access:** one folder, in **Manual** mode.
- **Go easy on "always allow".**
- **Download only from [official sites](../../guides/download-safely.md).**

### Text that gives orders

Hidden text in a page or file can give your AI someone else's instructions. This is called **prompt injection**. Be careful what you ask Claude to read, and watch for actions you didn't ask for.

### Your data

- A website learns things about your browser as soon as you open it, before you sign in or type anything.
- Typing is sharing. Never paste in passwords or other people's information.
- Information from research participants stays out of AI tools unless the study's approval covers it.

### Your credit card

Some services charge by how much you use: AI, hosting, and payments. In this course you pay for Claude Pro, and that's it. Ask us before you buy anything an AI suggests. See [What this course costs](../../guides/what-it-costs.md).

### Your tokens

A **token** is a chunk of text, roughly a word. Everything Claude reads and writes uses them.

- Long chats cost more, because Claude rereads the whole conversation (the **context**) each time. Start a new one for a new task.
- Ask for one page and one change at a time.
- Don't rebuild a whole site five different times.

### If in doubt, be cautious

Convenience is the antagonist of security. Every shortcut that saves you a click also removes a check. Before you let an agent loose, ask:

1. What can it touch?
2. What can it spend?
3. Who's telling it what to do?
4. How do I undo it?

*Sources: Anthropic Economic Index, December 2026; METR, Time Horizon 1.1, January 2026; Figma, Shifting roles report, 2025. Last checked: December 21, 2026.*
