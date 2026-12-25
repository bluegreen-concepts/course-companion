---
title: "Lecture notes for session 6"
---

Part of [Session 6: Is it good? Testing and evaluating](index.mdx).

## Tests are a safety net

You ask for change B. Claude makes it, and quietly breaks A. You don't notice until a visitor does.

A **test** is a small check that runs automatically and tells you when something stops working. Something that used to work and broke is called a **regression**.

So "the tests are failing" is good news. You found out before your visitors did. Ask Claude:

```text
Which test failed, and what does it check, in plain language?
```

## Is it good for real people?

An automatic accessibility checker can pass while the page still feels wrong. Rules are a floor, not the goal. The real question is: **can the person this is for do what they came to do?**

## When you hit the wall

Building with AI often goes well up to a point, and then stalls. Claude makes each change on its own, small choices pile up, and long conversations lose track. Messy code that works today and costs you later is called **technical debt**.

Signs you're near the wall:

- Fixing one thing breaks another.
- Claude fixes the same problem three times.
- You've used most of your plan, and the site is worse than this morning.
- You can't say how your own site is organised.

The way out is a fresh conversation, not a fresh site. Your files and history are still there. See [Claude keeps breaking my site](../../troubleshooting/claude-keeps-breaking-my-site.md).

## Your README

A **README** is a page in your repo that explains the project. Write it for yourself, six months from now:

1. What is this site, and who is it for?
2. How is it built?
3. How do I make a change and deploy it?
4. What would I add next?

## Your safety checklist

1. Read before you approve.
2. Give the least access: allow once, not always.
3. Keep anything private out of your folder and your repo.
4. Watch for actions you didn't ask for: sending, uploading, installing.
5. Ask what got added, who made it, and why.
