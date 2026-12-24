---
title: "Git and GitHub in plain words"
description: "What commits, branches, pull requests and the rest are for, and when you'd use each one."
---

These words describe how people, and AI, change the same project without losing work. You don't need to memorise commands. You need to know **what each thing is for**, so you can ask Claude for it and check what it did.

## The short version

| Word | What it is | What it does for you |
| --- | --- | --- |
| **Git** | A tool on your computer that remembers every saved version of a project | You can always go back |
| **GitHub** | A website that keeps a copy of your project | You can share it, work with others, and publish it |
| **Repo** (repository) | A project folder that Git keeps the history of | Everything about the project lives in one place |
| **Commit** | A saved snapshot, with a note about what changed | A safe point to return to |
| **main** | The branch that holds the version everyone agrees on | You always know which version is the real one |
| **Branch** | A separate line of work that starts from a snapshot | You can try an idea without risking what works |
| **Checkout** | Switching your folder to a branch or an older snapshot | You can look at, or work on, a different version |
| **Push** | Sending your commits up to GitHub | Your partner can get them, and you have a backup |
| **Pull** | Bringing the latest commits down to your computer | You work from the current version, not an old one |
| **Pull request** (PR) | A request to bring one branch into another | Someone can look before it counts |
| **Merge** | Combining the changes from two branches | Separate work becomes one version |
| **Merge conflict** | Two branches changed the same lines | You decide, instead of a tool guessing |
| **Worktree** | A second folder showing another branch of the same project | Two pieces of work can happen side by side |

## What each one is for

### Commit: a safe point

You know `draft4_final_final.doc`. Each copy is an attempt to save a safe point, but the names don't say what changed. A commit does the same job with a note, a date and an author.

**Use it when** something works. Commit, then try the next thing. If the next thing goes wrong, you lose one step and not the whole evening.

> Commit this with a message that says what changed.

### Branch: a place to try things

Think of duplicating a page in Figma to try a different layout. The original stays as it was. If the idea is good, you bring it back. If it isn't, you leave it.

**Use it when** you're not sure an idea will work, or when two people are working at once.

> Start a new branch from main called darker-theme, and make the change there.

### Checkout: which version am I looking at?

Your folder shows one branch at a time. Checking out a branch changes the files in your folder to match it. Your other branches are still saved.

**Use it when** you want to see your partner's version, or go back to yours.

> Which branch am I on? Check out main.

### Pull request: please look before this counts

It's like sending a draft with "any comments before I send this?" It shows exactly what would change, line by line, and has a place to discuss it.

**Use it when** the change affects someone else, or when an AI made it and you want to read it properly.

> Open a pull request from this branch into main, and explain the change in plain language.

### Merge: bring the work together

Merging takes the changes from one branch and adds them to another. If the two branches changed different places, Git combines them for you.

**Use it when** the work on a branch is finished and checked.

> Merge this branch into main, then tell me what changed.

### Merge conflict: a decision for a person

Two people edited the same sentence in different ways. Git can't know which you meant, so it stops and asks. It isn't an error, and nothing is lost.

**What to do:** talk to the other person, decide, then tell Claude. The answer is often a bit of both.

> Show me both versions in plain language and ask me which I want. Don't choose for me.

### Worktree: two desks, one project

A checkout changes what's in your one folder. A worktree gives you a second folder, so two branches can be open at the same time. It's useful when several AI sessions work on one project, because they don't get in each other's way.

**You won't need it in this course.** The Claude Desktop app has a **Worktree** switch, which is off unless you turn it on.

## How they fit together

1. Start from **main**, the version that works.
2. Make a **branch** for one idea.
3. **Commit** each step that works.
4. **Push** the branch to GitHub.
5. Open a **pull request** so someone can look.
6. Settle any **conflicts**, then **merge**.
7. **Pull** the new main, and start the next idea.

You'll do all of this in the [session 2 lab](session-2-lab.md).

*Sources: [GitHub glossary](https://docs.github.com/en/get-started/learning-about-github/github-glossary), [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow), [Claude Code desktop app](https://code.claude.com/docs/en/desktop). Last checked: December 24, 2026.*
