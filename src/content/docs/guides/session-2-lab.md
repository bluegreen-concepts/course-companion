---
title: "Session 2 lab: build a game together"
description: "The step-by-step guide to the session 2 paired lab, with every prompt to paste."
---

In this lab, you and a partner build one small browser game in one shared project. You'll land a simple version first, then expand it: six looks, one new feature, and one disagreement to settle.

Keep this page open during class. Seth will tell you when to start each step and when to stop and talk. New word? Look it up in the [glossary](../glossary.md), or see [Git and GitHub in plain words](git-in-plain-words.md).

:::note
Not yet confirmed in a dry run: the prompts and the first sign-in to GitHub from your computer. If your screen doesn't match, call an instructor over.
:::

## Before you start

- You can open the **Code** tab in the Claude Desktop app. If not, see [Mac setup](../setup/mac.md) or [Windows setup](../setup/windows.md).
- You're signed in to [github.com](https://github.com) in your browser.
- You know your partner's GitHub username.

Decide who is **Partner A** and who is **Partner B**. Partner A owns the shared project. Everything else is equal. In a group of three, two people can be Partner B.

## Step 1: Plan and divide the work

About 10 minutes. Talk first, no Claude yet.

1. Pick a **simple** game, such as tic-tac-toe, Snake or a memory game.
2. Answer together: **how will you make it yours?**
3. List **six themes**, three each. A theme is a look and a mood, like "deep sea" or "1980s arcade".
4. Pick **one new mechanic**, which is one thing the game doesn't do yet: keep score, reset the game, or a special action.
5. Decide who will polish the winning theme and who will build the mechanic.

:::tip[You're done when]{icon="approve-check-circle"}
You have one game, six themes and one mechanic written down, with a name beside each.
:::

## Step 2: Make the repo and connect Claude

About 20 minutes. **Repo:** [meaning](../glossary.md#repo "definition")

**Partner A, on github.com:**

1. At the top right of the page, open the menu for creating things and click **New repository**.
2. Name it after your game, all lowercase with dashes, like `reef-rumble`.
3. Choose **Public**, and turn on the option to add a README. (**README:** [meaning](../glossary.md#readme "definition"))
4. Click **Create repository**.
5. Open **Settings**, then **Collaborators**, then **Add people**. Find your partner's username and add them.

:::caution
**Public** means anyone can read it, including every old version. Don't put anything private in this folder.
:::

**Partner B:** open the invitation in your email and accept it. You can't send your work to the repo until you do.

**Both partners, in the Claude Desktop app:**

1. Make a new, empty folder for the game. Don't use `my-site`.
2. Open it in the **Code** tab.
3. Paste this, with your repo's address:

```text
Copy the GitHub repository at [REPO LINK] into this folder. Then tell me in plain language what's in it.
Before we start, check that you can send changes back to it from this computer. If I need to sign in to GitHub, walk me through it one step at a time.
```

Read what Claude asks to run before you approve it.

:::tip[You're done when]{icon="approve-check-circle"}
Both partners' Claude describes the same repo, and says it can send changes to it.
:::

## Step 3: Land the simple game

About 15 minutes. Partner A types. Partner B watches, asks questions and suggests.

```text
Build the simplest working version of [YOUR GAME] as a web page I can open in my browser.
Use plain HTML, CSS and JavaScript in three separate files: index.html, style.css and game.js.
No extra features: no score, no reset button, no sound.
When it's ready, open it in my browser. When I say it works, commit it to main and push it to GitHub.
```

Play it. If it works, say so. If not, describe exactly what you saw.

Then **Partner B** pastes:

```text
Get the latest version of main from GitHub, then open the game in my browser.
```

:::tip[You're done when]{icon="approve-check-circle"}
Both partners can play the same game, each on their own computer.
:::

### Running out of time? Start from a game that works

Stop and use a [starter game](https://github.com/bluegreen-concepts/session-2-starter-games). There's tic-tac-toe, Snake and memory match. You'll miss nothing: the rest of the lab is where the learning is. Partner A pastes this, with the game they want:

```text
Copy the files in the snake folder of https://github.com/bluegreen-concepts/session-2-starter-games into the main folder of my project.
If files with the same names are already there, tell me before you replace them.
Then open the game in my browser. When I say it works, commit it to main and push it to GitHub.
```

The folders are called `tic-tac-toe`, `snake` and `memory-match`.

## Step 4: Try six themes on six branches

About 15 minutes. **Branch:** [meaning](../glossary.md#branch "definition")

This is a good place to try [auto mode](../glossary.md#auto-mode), because your working game is saved on **main**:

1. Start a **new session** in your game folder.
2. Set the permission mode to **Auto**. Claude asks you less, and a second AI checks for risky actions.
3. If you'd rather keep approving each step, or you can't see **Auto**, stay on **Manual**. The lab works either way.

Each partner makes three:

```text
Make three themes for this game: [THEME 1], [THEME 2] and [THEME 3].
Put each one on its own branch, and start every branch from main.
In each theme, change the colours, the game's title and the message at the end of the game. Don't change how the game plays.
Commit and push each branch. Then tell me how to look at them one at a time.
```

To see one, ask Claude:

```text
Check out the [THEME] branch and open the game in my browser.
```

Show each other all six, then pick one together.

:::tip[You're done when]{icon="approve-check-circle"}
The branch menu on your repo's github.com page lists **main** and six themes, and you've agreed on a favourite.
:::

The Auto mode steps are not yet confirmed in a dry run.

## Step 5: Polish the theme and add the mechanic

About 15 minutes. You work **at the same time**, on different branches. Set the permission mode back to **Manual** first, because these are small changes you'll want to watch.

**One partner polishes the winning theme:**

```text
Get the [WINNING THEME] branch from GitHub and check it out.
Improve it: [ONE OR TWO THINGS YOU WANT BETTER].
Don't change how the game plays. When I say it looks right, commit and push the branch.
```

**The other partner builds the mechanic, starting from main and not from the theme:**

```text
Check out main, then start a new branch from it called new-mechanic.
Add one thing to the game: [YOUR MECHANIC]. Keep everything else the same.
Add the mechanic to the game's title on the page, like "Snake: now with a score".
When I say it works, commit and push the branch.
```

Keep the title change, even if it feels small. You'll need it in step 7.

:::tip[You're done when]{icon="approve-check-circle"}
Each branch works by itself: one looks great, the other does something new.
:::

## Step 6: Merge the theme, then the mechanic

About 10 minutes. Two words for this step:

- **Merge:** [meaning](../glossary.md#merge "definition")
- **Pull request:** [meaning](../glossary.md#pull-request "definition")

**The theme first, on github.com:**

1. Open your repo and choose the winning theme in the branch menu above the files.
2. Click **Compare & pull request**. If you don't see it, click **Pull requests**, then **New pull request**.
3. Check that **base** (where the changes go) is **main**, and **compare** (where they come from) is the winning theme.
4. Say in one sentence what changed, then click **Create pull request**.
5. Your partner opens it, looks at **Files changed**, and says yes or asks a question.
6. Click **Merge pull request** and confirm.

**Then the mechanic:** open a pull request the same way, but stop before merging.

:::tip[You're done when]{icon="approve-check-circle"}
The theme is in **main**, and GitHub won't let you merge the mechanic yet because the two branches conflict. That's supposed to happen.
:::

If GitHub says the mechanic can merge without conflicts, that's fine too. Ask Claude, "Why did these two branches not conflict?", then merge it and help another pair.

## Step 7: Talk about the conflict, then resolve it

About 10 minutes. **Merge conflict:** [meaning](../glossary.md#merge-conflict "definition")

**Talk first, without Claude:**

- What did each of you change, and why?
- What should the finished game be called?
- Which parts of both versions do you want to keep?

**Then the partner who built the mechanic pastes:**

```text
Bring the latest main into my new-mechanic branch.
If there's a merge conflict, stop. Don't fix anything yet.
Show me both versions of each conflict in plain language, and ask me which I want, or whether I want a bit of both.
```

Tell Claude what you decided. Play the game before you go on. Then:

```text
The game works. Commit this and push the branch.
```

Go back to the pull request on github.com and merge it. Both partners ask Claude to get the latest **main**.

:::tip[You're done when]{icon="approve-check-circle"}
**main** has your theme and your mechanic, and both partners can play the finished game.
:::

## If you get stuck

| What's happening | Try this |
| --- | --- |
| Partner B can't send changes to GitHub | Check that they accepted the invitation. Then ask Claude to check the GitHub sign-in |
| **Please tell me who you are** | See [Git says "Please tell me who you are"](../troubleshooting/git-please-tell-me-who-you-are.md) |
| My partner's changes aren't on my computer | They need to push first. Then ask Claude to get the latest version |
| The game looks like the wrong version | Ask Claude, "Which branch am I on?" Then reload the page |
| Claude resolved the conflict without asking | Ask it to show you what it chose. If you disagree, tell it what you wanted |
| Something else | See [Troubleshooting](../troubleshooting/index.md), or call an instructor over |

*Sources: [Inviting collaborators](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-access-to-your-personal-repositories/inviting-collaborators-to-a-personal-repository), [Creating a pull request](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request), [Merge conflicts](https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/about-merge-conflicts). Last checked: December 24, 2026.*
