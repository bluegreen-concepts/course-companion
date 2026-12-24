---
title: "Make your Claude usage last"
---

Claude Pro gives you a set amount of use that refills every five hours, plus a weekly limit. Short, focused sessions make it last much longer than one very long conversation. This page explains why, and the habits that make your allowance stretch.

## Tokens and context, in plain words

- **Tokens** are the small pieces of text Claude reads and writes, roughly a word or part of a word each. Everything counts: your messages, Claude's replies, and every file Claude opens.
- **Context** is everything Claude is holding in mind in the current conversation: all the messages so far, plus the files it has read.
- **Each new message, Claude re-reads the whole context.** So message 50 in a long session costs far more than message 5, even if it's the same short question.
- Context has a maximum size. In a very long session Claude may summarise older parts to make room, and can lose details along the way. That's another reason long sessions drift.

So the main habit is: **keep conversations short and focused, and start fresh often.** Your files don't disappear when you start a new session, and the CLAUDE.md file in your folder tells Claude the course rules every time.

## Habits that stretch your allowance

1. **One task per session.** "Add a contact section" is one session. When it's done and saved, start a new session for the next thing.
2. **Write a clear prompt the first time.** Say *what* you want, *where* on the page, and *how you'll know it worked*. Vague prompts ("make it better") lead to several rounds of guessing, and each round costs tokens.
3. **Point at the exact file.** Type `@` and the file name (for example `@index.html`) so Claude doesn't open every file looking for the right one.
4. **Batch small changes.** "Change the heading to dark green, make the photo round, and fix the typo in 'Abuot'" in one message is cheaper than three messages.
5. **Plan before big changes.** For anything large, switch the permission mode to **Plan** first and ask for an approach. Agree on it, then let Claude build. Fixing a wrong direction is the most expensive thing you can do.
6. **Stop when it's going in circles.** If two fixes in a row haven't worked, stop. Start a new session, describe the problem fresh in a few sentences, and include the exact error. A fresh start is cheaper and often works better than a tenth attempt.
7. **Don't paste huge things.** Don't paste whole web pages or long documents into the chat unless you need them. Put content in a file in your folder and point Claude at it.
8. **Build once, reuse.** Get one page right, with placeholder text and images, then ask Claude to make the other pages from it. Never ask Claude to "redo the whole site" to fix one thing.
9. **Keep repeated content in a data file.** In session 5 you'll move lists (like case studies) into a data file. After that, adding one is a line you type yourself, which costs no usage at all.
10. **Check your usage now and then** at [claude.ai](https://claude.ai), **Settings → Usage**, especially the night before something is due.

## Figma credits

Figma Make credits and Claude's reads of your Figma files have their own limits. See [Connect Figma to Claude](../setup/figma.md#make-your-figma-credits-and-reads-last).

## If you hit the limit anyway

See [I used up my Claude usage and hit a wall](../troubleshooting/usage-limit-reached.md).

*Sources: [How usage and length limits work](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), [Usage limit best practices](https://support.claude.com/en/articles/9797557-usage-limit-best-practices). Last checked: December 2026.*
