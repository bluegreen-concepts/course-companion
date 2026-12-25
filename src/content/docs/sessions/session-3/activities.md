---
title: "Activities for session 3"
---

Part of [Session 3: Local vs deployed: your site goes live](index.mdx).

## Is your site live?

Paste your address in the chat. If it loads, you're a helper. If it doesn't, you're first in line for help.

## Get everyone live

About 30 minutes. If you haven't chosen a host, ask Claude:

```text
Compare GitHub Pages and Cloudflare Workers for my site: the options, the trade-offs (cost, effort, what I can change later), your recommendation, and why.
```

Then, for GitHub Pages:

```text
My site is in a GitHub repo. Help me publish it with GitHub Pages and tell me the public URL.
```

Or for Cloudflare Workers:

```text
Help me connect this GitHub repo to Cloudflare Workers and tell me the URL.
```

:::tip[You're done when]{icon="approve-check-circle"}
Your address opens your site **on your phone**.
:::

That's the hardest part of the course. You've done it.

## Push a change and watch it go live

About 20 minutes.

1. Make a small change you can see.
2. Commit it and push it.
3. Watch it deploy: the **Actions** tab on GitHub, or **Deployments** on Cloudflare.
4. Reload your live address.

How long did it take? What happened in between?

## Compare two live versions

About 15 minutes, on Cloudflare Workers. If you use GitHub Pages, pair up with someone who doesn't.

1. Make a branch and change something on it.
2. Push the branch.
3. Find its **preview**, a test copy with its own address.
4. Compare it with your main site.

This is how teams look at a change before it ships.

## What is actually being sent?

Open your live site and look at its source. Is it the same as your `index.html`? Which files does the browser download?

*The publishing steps are not yet confirmed in a dry run.*
