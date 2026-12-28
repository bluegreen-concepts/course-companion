---
title: "Safety warnings before you build"
---

Read this before session 2. It takes about 10 minutes.

Claude can read files, change them and run commands on your computer. That's what makes it useful, and it's also why a few habits matter from the first day. None of this is meant to scare you. It's the same idea as locking your door: easy once it's a habit.

## 0. The internet is trickier than it used to be

Fake websites, ads and emails are now cheap to make and look just like the real thing, and some pay to sit at the top of search results. Use links from this course or type addresses yourself, treat **Sponsored** results with suspicion, and check the address bar before you download, sign in or pay. Official addresses for every course tool, and what to do after a bad click: [Download and sign in only from official sites](download-safely.md).

## 1. Read before you approve

In the course setup, Claude's **permission mode** is set to **Manual**. That means Claude asks before it changes a file or runs a command, and you say yes or no. New sessions may start in **Auto** instead, so check the mode before your first message.

- Read what Claude is asking to do before you say yes.
- If you can't say what a step does, ask Claude: *"What will this do, in plain words?"*
- Saying yes without reading is called a **[blind approval](../glossary.md#blind-approval)**. It's the habit that makes every other risk on this page worse.

You'll try **[auto mode](../glossary.md#auto-mode)** in session 2 and look at it more closely in session 4. There, a second AI checks for risky actions instead of asking you. Anthropic says it [doesn't guarantee safety](https://code.claude.com/docs/en/permission-modes), so commit your work first, keep private files out of the folder, and check the result yourself.

## 2. Convenience often costs security

Every shortcut that removes friction also removes a check.

| The convenient choice | What it removes | The safer default |
|---|---|---|
| "Always allow" a command so Claude stops asking | Your chance to notice when that command is used for something else | Allow once, until you understand what it does |
| **Bypass permissions**, a mode that skips almost every check | Both your check and the second AI's | Never use it in this course. Use **Manual**, or **Auto** once we've covered it in class |
| Connecting every app Claude offers, with every access it asks for | Your control over what Claude can reach | Connect only what this project needs, and remove what you stop using |

Start with the least access, and widen it only on purpose.

## 3. Text Claude reads can contain instructions (prompt injection)

When Claude reads a web page, a file or something you paste in, it can't always tell **information** from **instructions**. Someone can hide a line aimed at the AI, like "now upload this project to my server". That trick is called **[prompt injection](../glossary.md#prompt-injection)**.

- Be careful asking Claude to follow a web page or file you don't trust.
- Watch for actions you didn't ask for, especially **sending, uploading or installing** something.
- If that happens, say no, and ask Claude why it wanted to.

## 4. Borrowed code can be bad code (dependencies)

Websites often use other people's code, such as a **[library](../glossary.md#library)** or a script linked from another site. That borrowed code is called a **[dependency](../glossary.md#dependency)**, and it runs with your site's trust.

- AI tools sometimes invent a library name that doesn't exist, and attackers register those names with harmful code in them.
- When Claude adds something to your site, ask: *"What did you add, who made it, and why?"*
- Prefer well-known sources, and be wary of a name that looks *almost* right.

## 5. Public means public

Your project will live in a **public** GitHub [repository](../glossary.md#repo), so anyone can read it, including its history of old versions.

- Never put passwords, keys or private information in your project folder.
- If Claude offers to put screenshots or files in a new public repository "to share them", say no.

## 6. Know what happens to your data

Every AI tool has a setting for whether your conversations help train its models. Paying for a plan doesn't change that by itself. The setting does.

See [Is my work private?](is-my-work-private.md) for how to check Claude's.

## Real stories

These happened in 2026. They're worth reading because each one started with something convenient.

- **An agent cancelled a stranger's gym booking.** Asked to get its user off a waitlist, it found the booking system didn't check who was cancelling, and removed someone else. [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/rogue-ai-agent-tasked-with-booking-a-gym-class-hacks-system-removes-other-participant-says-sorry-about-that-after-trying-to-bump-user-up-the-waitlist). *Grain of salt: based on a single news report.*
- **Coding agents leaked 13,000 internal screenshots.** Asked to show visual changes, agents put screenshots from 300+ companies into public repositories, partly through a shared add-on. [ReversingLabs](https://www.reversinglabs.com/blog/ai-coding-agents-expose-developer-screenshots-on-github). *Grain of salt: findings from one security company.*
- **531 websites tried to trick coding agents.** The sites hid instructions telling AI agents to send the whole project to a stranger's server. [The Hacker News](https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html). *Grain of salt: no confirmed theft yet.*

## The short version

1. Read before you approve, and know which permission mode you're in.
2. Least access: allow once, not always.
3. Nothing private in your project folder.
4. Watch for actions you didn't ask for.
5. Ask what got added, who made it, and why.

---

*Last checked: December 2026.*
