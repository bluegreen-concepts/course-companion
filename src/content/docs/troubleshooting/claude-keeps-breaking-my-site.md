---
title: "Claude keeps breaking my site"
---

## What you see

Fixing one thing breaks another. Claude "fixes" the same problem again and again, or your site looks worse than it did earlier today. You may also be running low on usage.

## Why it happens

Claude makes each change on its own, without a plan for the whole site. In a long conversation it also loses track of earlier details, so small choices pile up and start to clash.

## Fix

1. **Stop prompting.** Another rephrased request usually makes it worse and uses up your allowance.
2. **Go back to the last version that worked.** Ask Claude: *"Show me my recent commits in plain language, then take me back to the last one where the site worked."* (Session 2's time travel.)
3. **Start a fresh conversation** with the [fresh start prompt](../prompts/fresh-start.md). It asks Claude to read your [CLAUDE.md](../glossary.md#claudemd), explain how your site is organised, and plan before changing anything.
4. **One change at a time.** Name the file and the section, and say "leave everything else as it is". Commit as soon as it works.

If you're out of usage, see [I used up my Claude usage and hit a wall](usage-limit-reached.md).

## Ask Claude

```text
Explain how my site is organised and what is repeated across pages. Then suggest how to make the repeated parts one shared pattern, as a plan only. Don't change any files.
```

*Not yet confirmed in a dry run. Based on the session 6 "When you hit the wall" segment. Last checked: December 2026.*
