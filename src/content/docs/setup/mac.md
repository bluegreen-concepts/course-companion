---
title: "Mac setup (session 1)"
sidebar:
  order: 2
---

We'll do this together in class. Go one step at a time and check the **You're done when** box before moving on. If a step doesn't match what you see, look in [Troubleshooting](../troubleshooting/index.md) or ask.

Before you start: you've done [Get ready for session 1](before-session-1.mdx), so you have a GitHub account and Claude Pro.

## 1. Install the Claude Desktop app

1. Download the Mac app from Anthropic's own page: [claude.com/download](https://claude.com/download). **Don't search for "Claude download" and click a result**: look-alike sites appear in search results and can offer a fake installer. Before you click Download, check that the address bar starts with `https://claude.com/` or `https://claude.ai/`. If it says anything else, close the tab. The same rule applies to every tool in the course: [Download and sign in only from official sites](../guides/download-safely.md).
2. Open the downloaded file and drag **Claude** into your **Applications** folder.
3. Open **Claude** from Applications. If your Mac asks whether you're sure you want to open an app downloaded from the internet, choose **Open**.
4. Sign in with the **same account you upgraded to Pro**.

:::tip[You're done when]{icon="approve-check-circle"}
The Claude app is open and signed in.
:::

## 2. Open the Code tab

1. Click the **Code** tab at the top of the sidebar. (If the sidebar shows only icons, hover over them to see their names.)
2. If you see a prompt to upgrade, your account isn't on Pro yet: see [The Code tab asks me to upgrade](../troubleshooting/code-tab-asks-to-upgrade.md).

:::tip[You're done when]{icon="approve-check-circle"}
You see a box for typing a request, with a row of small controls underneath it.
:::

## 3. Make a folder for your website

This folder will hold every file of your website for the whole course.

1. Open **Finder** and go to your **Documents** folder.
2. Make a new folder (**File → New Folder**) and name it `my-site`, all lowercase, with a dash and no spaces.

:::tip[You're done when]{icon="approve-check-circle"}
You can see a folder called `my-site` inside Documents.
:::

:::note
Avoid putting it in iCloud Drive's "Desktop & Documents" sync if you can choose; syncing can occasionally confuse tools that watch files. Documents is fine for most people.
:::

## 4. Point Claude at your folder

1. In the row under the prompt box, click the first control (the environment) and choose the top entry under **Local**. "Local" means "on this computer".
2. Click the folder control next to it, choose **Open folder…**, and pick `Documents/my-site`.
3. Find the **permission mode** in the same row and set it to **Manual** for now. Claude will then ask before it changes a file or runs a command, and you approve each step. That's how you'll learn what it's doing.

:::tip[You're done when]{icon="approve-check-circle"}
The folder control shows `my-site`.
:::

## 5. Paste the course setup prompt

1. Open the [course setup prompt](../prompts/setup-prompt.md), and copy the whole prompt block.
2. Paste it into Claude's prompt box and press **Enter**.
3. Follow along. Claude will check your computer, explain each thing it does, and ask before running anything. Approve the steps it asks about.

On a Mac, the first time Claude uses Git you may see a pop-up asking to install **command line developer tools**. Click **Install** and wait; it can take several minutes. See [Mac asks to install developer tools](../troubleshooting/mac-developer-tools-popup.md).

:::tip[You're done when]{icon="approve-check-circle"}
Claude says the setup check is complete and lists what it checked.
:::

## 6. Build your first page

Ask Claude, in your own words, something like:

> Make a one-page Hello World website in this folder, with my name as the heading. Then open it in my browser.

:::tip[You're done when]{icon="approve-check-circle"}
You can see **your page, in your browser, from your own computer**. That's the session 1 build.
:::

---

*Last checked: December 2026, against [Get started with the desktop app](https://code.claude.com/docs/en/desktop-quickstart). Screens change; if something here doesn't match, tell the instructors.*
