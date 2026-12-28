---
title: "Homework for session 4"
---

Part of [Session 4: From idea to MVP](index.mdx).

Due before session 5.

## Your MVP, live

Finish the smallest useful version of your site and deploy it:

1. Everything on your MVP list works on your live site. Placeholder content is fine.
2. At least one interaction works: you click, and something happens. Try a button that shows and hides something, a menu that opens on small screens, or a light and dark mode switch.
3. **PLAN.md** and a short **CLAUDE.md** are in your repo. Add this line to CLAUDE.md: "Read PLAN.md before you plan or build a feature."
4. You've asked Claude to compare the site with PLAN.md, and written what it found in your build log.
5. You've asked Claude how you could work better together, and made one change.
6. Your build log is up to date, and says for at least one step whether you used small steps or one goal, and why.

Work on one step at a time, in a new session each time. Pages in your agreed scope that aren't in your MVP come later, in sessions 5 and 6.

**Extra credit:** make it look good on a phone.

## Build one step at a time

Do this for each step in your plan:

1. Start a new session and set the permission mode to **Plan**.
2. Ask for one step only. If you have a Figma frame for it, add the link.

   ```text
   Read PLAN.md. Plan step [NUMBER] only, using placeholders for anything I haven't given you. Tell me how I'll check it worked.
   ```

3. Read the plan and approve it. Then choose how to build it: **small steps** in **Manual**, or **one goal** with checks in **Auto**. See [Two ways to steer](lecture.md#two-ways-to-steer).
4. Look at the result yourself.
5. Check it against your goal:

   ```text
   Compare the site with PLAN.md. What's done? What's missing? What did we add that isn't in the plan?
   ```

6. Commit and push.

:::tip[You're done when]{icon="approve-check-circle"}
The step is on your live site, and you know what the next one is.
:::

## Ask Claude how to work better

Do this once you have built a few steps. Paste in your build log, or a list of what you've asked Claude for so far. Leave out anything private.

```text
Here's what I've asked you to do on this project: [PASTE]

What do I keep repeating, and where did we go back and forth? Suggest three ways to make this easier next time. Recommend one and say why. Don't change anything yet.
```

Pick **one** and set it up:

| If it's | Put it in |
| --- | --- |
| A rule for every session | **CLAUDE.md**, as one short line |
| Steps you repeat now and then | A prompt you save |
| A decision about this site | **PLAN.md** |

The same question works outside this course, for a weekly report or a job application.

*These prompts and the Plan mode steps are not yet confirmed in a dry run.*

## Hand in

1. Your live site address.
2. Your goal in one sentence, and the address of your PLAN.md on GitHub.
3. Which interaction works, and where to find it.
4. Your build log entries for this session.

:::tip[You're done when]{icon="approve-check-circle"}
Someone else can open your **live** site and do what your goal says, and at least one interaction works there.
:::
