---
title: "Connect Figma to Claude"
---

You already design in Figma. This guide connects Figma to Claude, so Claude can read a frame you've designed and build it as a web page. Do it on your own any time after session 1. You'll need it by **session 4**, when you start building your capstone and can point Claude at a Figma frame.

It takes about 10 minutes.

Before you start, you need:

- Claude set up on your computer (the [Mac](mac.md) or [Windows](windows.md) guide).
- A Figma account on the **Education plan** (everyone in this course has one).

Open Figma at `https://www.figma.com/` and sign in only there. Claude's Figma sign-in sends you to Figma's own page; check the address bar before typing your password. See [Download and sign in only from official sites](../guides/download-safely.md).

## 1. Keep your course files in your Education team

Figma decides how much Claude can read based on **the team that owns the file**, not on you. Files in your Education team get plenty: about 200 reads a day. Files in a free **Starter** team, or in drafts that belong to one, get only 20 reads **a month**, which you'd use up in one evening.

1. Open Figma and look at the team name in the left sidebar.
2. Make sure your capstone file is inside your **Education** team. If it's somewhere else, move it there (right-click the file, then **Move to project**).

:::tip[You're done when]{icon="approve-check-circle"}
Your capstone file sits inside a project in your Education team.
:::

## 2. Add the Figma plugin in Claude

A **plugin** is an add-on that gives Claude new abilities. Figma's plugin does two things at once: it lets Claude read your Figma files, and it teaches Claude Figma's own steps for turning a design into a page. (Curious how plugins, skills and MCP differ? Anthropic explains it well in [Extend Claude Code](https://code.claude.com/docs/en/features-overview).)

1. Open the Claude Desktop app.
2. Find **Plugins** in the left sidebar. (In some versions it's under **Customize**, then the **Plugins** tab.)
3. Search for **Figma**, select it, and click **Add**.
4. When asked, sign in to Figma in your browser and click **Allow access**.

Plugins you add here also show up in the **Code** tab, where you build your site.

:::tip[You're done when]{icon="approve-check-circle"}
Figma shows as added on the Plugins page.
:::

> Screens change often. If yours doesn't match, see Claude's help page [Use plugins in Claude](https://support.claude.com/en/articles/13837440-use-plugins-in-claude), or Figma's own guide, [Guide to the Figma MCP server](https://help.figma.com/hc/en-us/articles/32132100833559).

## 3. Check that Claude can see your design

1. In Figma, right-click the frame you want to build, then choose **Copy/Paste as**, then **Copy link to selection**.
2. In Claude's **Code** tab, with your `my-site` folder open, paste:

   > Using Figma, describe this frame in a few sentences: its sections, colours and fonts. Don't change any files yet. [paste the link here]

3. Claude may ask permission to use Figma. Read what it's asking, then approve.

:::tip[You're done when]{icon="approve-check-circle"}
Claude describes your frame correctly, in plain words.
:::

## Make your Figma credits and reads last

Two separate allowances run out if you iterate carelessly. In past classes, students ran out halfway through a project.

| Allowance | What uses it | Refills |
|---|---|---|
| **Figma Make credits** | Prompts in Figma Make, and Figma's other AI features | Once a month. Education plans can't buy more. |
| **Claude reading your Figma files** | Each time Claude looks at a frame | About 200 a day, and no more than 10 a minute |
| **Your Claude Pro usage** | Everything you and Claude say, plus the files it reads | Every five hours. See [Make your Claude usage last](../guides/make-your-usage-last.md) |

Check your Figma balance in a Figma file: open the **main menu**, then **AI balance**. It shows what's left and when it resets.

Habits that help:

1. **Decide before you prompt.** Sketch or mock up the page in Figma by hand first. Moving boxes around yourself costs nothing.
2. **Give Claude one frame at a time.** Paste the link to a single frame, not the whole file, and ask for one change.
3. **Ask for a plan first** on anything big, and fix the plan before Claude writes code.
4. **Three tries, then stop.** If three attempts haven't worked, rethink what you're asking. Rephrasing the same prompt over and over is the most expensive loop there is.
5. **Write your design rules down once.** In session 5, Claude will record your colours, fonts and spacing in your project's `CLAUDE.md`, so it doesn't re-read your design every time.

## Stay safe

Only connect Claude to Figma files you're comfortable with Claude reading. If Claude ever offers to post screenshots or design files somewhere public, say no and ask why.

---

*Not yet confirmed in a dry run. Last checked: December 2026. Sources: [Figma: Install the remote MCP server](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation), [Figma: MCP rate limits and access](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/), [Figma: AI credits on the Education plan](https://help.figma.com/hc/en-us/articles/37611757713431), [Claude: Use plugins in Claude](https://support.claude.com/en/articles/13837440-use-plugins-in-claude).*
