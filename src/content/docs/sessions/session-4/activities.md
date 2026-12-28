---
title: "Activities for session 4"
---

Part of [Session 4: From idea to MVP](index.mdx).

Your proposal comes back at the start of class. The scope we agree on is what's graded, and anything beyond it is a personal goal. Tonight you'll find the smallest version of it that's useful.

## Cut it down

About 10 minutes, in pairs. Take 5 minutes each.

1. Say your **goal** in one sentence: who it's for, and what they can do.
2. List what your site has or needs.
3. For each thing, your partner asks: "Does the goal still work without it?"

Come back with your goal, and three things or fewer for your MVP.

## Build it, borrow it, or skip it?

About 20 minutes, in groups of three. Someone may have already made what you need. A ready-made option is called [off the shelf](../../glossary.md#off-the-shelf).

| | You get | You give up |
| --- | --- | --- |
| **Build it** with Claude | Exactly what you want | Your time and usage, and you look after it |
| **Borrow code**, such as a template or a [library](../../glossary.md#library) | A head start | You run a stranger's code |
| **Use a service**, such as a form or a calendar | Someone else looks after it | Their rules, their price, and your visitors' data |
| **Skip it** | Time | Maybe nothing |

1. Pick one need: a contact form, a photo gallery, a booking calendar or a portfolio template.
2. Paste this into Claude chat, not the **Code** tab, with your need in the square brackets:

   ```text
   I'm making a portfolio website with no back end, hosted on GitHub Pages. I need [A CONTACT FORM].

   Search the web for ready-made options: services, templates and libraries. Compare the best three with building it ourselves. For each, tell me what it costs, how much work it is to set up, what it learns about my visitors, and how hard it would be to remove later. Link each one's official page. Then recommend one and say why.
   ```

3. Each person opens one option's **official page** and checks what Claude said. Search results are often a competitor's page or an ad, so look at the address.
4. Decide together: build, borrow, use a service or skip.

:::caution
Don't sign up, install or pay for anything during this activity. You're only choosing.
:::

:::tip[You're done when]{icon="approve-check-circle"}
Your group can say what you chose, what you're giving up, and one thing the official page told you that Claude didn't.
:::

## Get interviewed, get a plan

About 20 minutes, in the **Code** tab, with your project folder open and the permission mode set to **Manual**. Fill in the square brackets:

```text
Look at my site as it is now. My goal: [ONE SENTENCE]. My MVP: [YOUR THREE THINGS].

Do a blind spot pass, then interview me one question at a time, eight questions at most. Then write PLAN.md in plain words: the goal, what's in the MVP, what's not now, what we'll borrow, how we'll check it's done, and the build steps, smallest first.

Don't change the site yet.
```

If you can't answer a question, ask for the options, the trade-offs, a recommendation and why. See [Decide with trade-offs](../../prompts/decide-with-trade-offs.md).

Your repo is public, so leave anything private out of your answers.

:::tip[You're done when]{icon="approve-check-circle"}
Your folder has a **PLAN.md** that fits on one page, and you can explain every line of it. If you can't, ask about that line or cut it.
:::

Finish by sharing in the chat: which question had you not thought of?

## Two ways to build the same page

About 30 minutes, in pairs. You both make the same practice page: six made-up student projects as cards, with buttons to filter them by type, and a count of how many are showing. One of you steers in **small steps**. The other gives Claude **one goal**.

The page is done when it passes these four checks:

1. Each filter button shows only its own projects, and **All** shows six.
2. The count always matches the number of projects showing.
3. At phone width, nothing scrolls sideways.
4. Every button works with the keyboard alone.

### Set up

Each of you makes a **new, empty folder** and opens it in the **Code** tab. Don't use your portfolio folder.

### Partner A: small steps

1. Set the permission mode to **Manual**.
2. Paste this:

   ```text
   Make projects.html, a page that shows six made-up student projects as cards. Use plain HTML, CSS and JavaScript.
   ```

3. Look at the page, then ask for **one** change at a time until it passes all four checks. Count your prompts.

### Partner B: one goal

1. Set the permission mode to **Auto**.
2. Paste this, all at once:

   ```text
   /goal projects.html shows six made-up student projects as cards, with buttons to filter them by type and a count of how many are showing. It uses plain HTML, CSS and JavaScript. It is done when you have opened the page in a browser, tested each of these, and shown me the result of each test:
   1. Each filter button shows only its own projects, and All shows six.
   2. The count always matches the number of projects showing.
   3. At 375 pixels wide, nothing scrolls sideways.
   4. Every button works with the keyboard alone.
   Only create or change files in this folder. Don't publish or send anything. Stop after 8 turns even if it isn't finished.
   ```

3. Watch what Claude tests, and write down anything it does that you didn't ask for.

`/goal` keeps Claude working until a separate check agrees the goal is met. If the app doesn't recognise it, delete the word `/goal` and send the rest.

Stop after 12 minutes, finished or not.

### Swap and test

Test your partner's page by hand, whatever Claude said about it:

1. Click every filter and count the cards.
2. Make the window as narrow as it goes, and see if anything scrolls sideways.
3. Use only the keyboard: **Tab** to move, **Enter** or **Space** to press.

:::tip[You're done when]{icon="approve-check-circle"}
You can fill in this table for both pages.
:::

| | Small steps | One goal |
| --- | --- | --- |
| Prompts typed | | |
| Checks passed when your partner tested | | |
| Things you didn't ask for | | |
| Could you explain how it works? | | |

Then decide: when would you use each one on your own site?

*These prompts and steps are not yet confirmed in a dry run.*
