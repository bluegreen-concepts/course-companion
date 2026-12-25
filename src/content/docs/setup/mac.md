---
title: "Mac setup"
sidebar:
  order: 2
---

**Do step 1 before session 1, and the rest as homework after it.** If an install doesn't work, bring it to session 1 and we'll help you at the end of class.

Go one step at a time and check the **You're done when** box before moving on. If a step doesn't match what you see, look in [Troubleshooting](../troubleshooting/index.md) or ask.

Before you start: you have a [GitHub](../glossary.md#github) account and Claude Pro, from [Get ready for session 1](before-session-1.mdx).

## 1. Install the Claude Desktop app

1. Download the Mac app from Anthropic's own page: [claude.com/download](https://claude.com/download). **Don't search for "Claude download" and click a result**: look-alike sites appear in search results and can offer a fake installer. Before you click Download, check that the address bar starts with `https://claude.com/` or `https://claude.ai/`. If it says anything else, close the tab. The same rule applies to every tool in the course: [Download and sign in only from official sites](../guides/download-safely.md).
2. Open the downloaded file and drag **Claude** into your **Applications** folder.
3. Open **Claude** from Applications. If your Mac asks whether you're sure you want to open an app downloaded from the internet, choose **Open**.
4. Sign in with the **same account you upgraded to Pro**.

:::tip[You're done when]{icon="approve-check-circle"}
The Claude app is open and signed in.
:::

:::note[Stop here until after session 1]
The next steps let Claude work on your files. In session 1 we cover how to do that safely. Then read [Safety warnings before you build](../guides/safety-warnings.md) and carry on.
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

1. In the row under the prompt box, click the first control (the environment) and choose the top entry under **Local**. "[Local](../glossary.md#local)" means "on this computer".
2. Click the folder control next to it, choose **Open folder…**, and pick `Documents/my-site`.
3. Find the **permission mode** in the same row and set it to **Manual** for now. Claude will then ask before it changes a file or runs a command, and you approve each step. That's how you'll learn what it's doing.

:::tip[You're done when]{icon="approve-check-circle"}
The folder control shows `my-site`.
:::

## 5. Paste the course setup prompt

1. Open the [course setup prompt](../prompts/setup-prompt.md), and copy the whole [prompt](../glossary.md#prompt) block.
2. Paste it into Claude's prompt box and press **Enter**.
3. Follow along. Claude will check your computer, explain each thing it does, and ask before running anything. Approve the steps it asks about.

On a Mac, the first time Claude uses [Git](../glossary.md#git) you may see a pop-up asking to install **command line developer tools**. Click **Install** and wait; it can take several minutes. See [Mac asks to install developer tools](../troubleshooting/mac-developer-tools-popup.md).

:::tip[You're done when]{icon="approve-check-circle"}
Claude says the setup check is complete and lists what it checked.
:::

## 6. Build your portfolio

This is the session 1 homework.

1. Choose whether your chats can be used to train AI models: see [Is my work private?](../guides/is-my-work-private.md)
2. Open the [portfolio prompts](../prompts/portfolio-prompt.md) and copy the **homework** prompt.
3. Paste it into Claude's prompt box and press **Enter**. Read each thing Claude asks to do before you approve it.
4. Then make the two changes listed on that page, one prompt each.

:::tip[You're done when]{icon="approve-check-circle"}
You can see **your portfolio, in your browser, from your own computer**, with at least two case studies.
:::

---

*Last checked: December 2026, against [Get started with the desktop app](https://code.claude.com/docs/en/desktop-quickstart). Screens change; if something here doesn't match, tell the instructors.*
