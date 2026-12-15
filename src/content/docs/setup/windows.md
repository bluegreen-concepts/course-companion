---
title: "Windows setup (session 1)"
sidebar:
  order: 3
---

We'll do this together in class. Go one step at a time and check the **You're done when** box before moving on. If a step doesn't match what you see, look in [Troubleshooting](../troubleshooting/index.md) or ask.

Before you start: you've done [Get ready for session 1](before-session-1.mdx), so you have a GitHub account and Claude Pro.

## 1. Install Git for Windows

Git is the tool that saves versions of your work (session 2 is all about it). Claude also uses it on Windows to run commands. Installing it first avoids problems later.

1. Go to [git-scm.com/downloads/win](https://git-scm.com/downloads/win) (check that the address bar starts with `https://git-scm.com/`, and see [Download and sign in only from official sites](../guides/download-safely.md)) and download the installer for your computer (most people want the **64-bit** "x64" version).
2. Run it. The installer asks a lot of questions; **the default answers are fine**. Keep clicking **Next**, then **Install**.

:::tip[You're done when]{icon="approve-check-circle"}
The installer says it has finished.
:::

## 2. Install the Claude Desktop app

### Download Claude Desktop only from Anthropic

Get Claude Desktop from Anthropic's own page: [claude.com/download](https://claude.com/download). **Do not search for "Claude download" and click a result.** Look-alike sites show up in search results and can offer a fake installer.

Before you click Download, look at the address bar. It should start with `https://claude.com/` or `https://claude.ai/`. If it says anything else, even something close (extra words, dashes, or a different ending like `.app` or `.net`), close the tab. The same rule applies to every tool in the course: [Download and sign in only from official sites](../guides/download-safely.md).

1. Open [claude.com/download](https://claude.com/download) and check the address bar.
2. Choose the **Windows** download. If the page offers a **Windows (arm64)** option, pick it only if your laptop has a Snapdragon / ARM processor. (Not sure? Open **Settings → System → About** and look at **System type**: "x64-based" means the normal download.)
3. Run the installer, **Claude Setup.exe** (about 8 MB). If Windows shows a blue **Windows protected your PC** box, check that the publisher is Anthropic, then choose **More info → Run anyway**. See [Windows protected your PC](../troubleshooting/windows-protected-your-pc.md).
4. Open **Claude** from the Start menu.
5. Sign in with the **same account you upgraded to Pro**.

:::tip[You're done when]{icon="approve-check-circle"}
The Claude app is open and signed in.
:::

To double-check it's the real app: open **Settings → Apps → Installed apps** and find **Claude**. It should list **Anthropic, PBC** as the publisher.

**If you already clicked a link that looked wrong:** see the steps in [Download and sign in only from official sites](../guides/download-safely.md).

## 3. Open the Code tab

1. Click the **Code** tab at the top of the sidebar. (If the sidebar shows only icons, hover over them to see their names.)
2. If you see a prompt to upgrade, your account isn't on Pro yet: see [The Code tab asks me to upgrade](../troubleshooting/code-tab-asks-to-upgrade.md).

:::tip[You're done when]{icon="approve-check-circle"}
You see a box for typing a request, with a row of small controls underneath it.
:::

## 4. Make a folder for your website

This folder will hold every file of your website for the whole course.

1. Open **File Explorer**.
2. Make a folder called `my-site`, all lowercase, with a dash and no spaces, somewhere **outside OneDrive**. A good place is your user folder: in the address bar type `%USERPROFILE%` and press **Enter**, then **New → Folder**.

:::note[Why not Documents?]
On many Windows computers, Documents is synced to OneDrive, which can lock or duplicate files while Claude is working on them. See [My project is inside OneDrive](../troubleshooting/project-inside-onedrive.md).
:::

:::note[Optional but helpful]
In File Explorer, open **View** and turn on **File name extensions**, so you can see that a file is called `index.html` and not just `index`.
:::

:::tip[You're done when]{icon="approve-check-circle"}
You can see a folder called `my-site` in your user folder (for example `C:\Users\YourName\my-site`).
:::

## 5. Point Claude at your folder

1. In the row under the prompt box, click the first control (the environment) and choose the top entry under **Local**. "Local" means "on this computer". (Ignore **WSL** if you see it; we don't use it in this course.)
2. Click the folder control next to it, choose **Open folder…**, and pick your `my-site` folder.
3. Find the **permission mode** in the same row and set it to **Manual** for now. Claude will then ask before it changes a file or runs a command, and you approve each step.

:::tip[You're done when]{icon="approve-check-circle"}
The folder control shows `my-site`.
:::

## 6. Paste the course setup prompt

1. Open the [course setup prompt](../prompts/setup-prompt.md), and copy the whole prompt block.
2. Paste it into Claude's prompt box and press **Enter**.
3. Follow along. Claude will check your computer, explain each thing it does, and ask before running anything. Approve the steps it asks about.

:::tip[You're done when]{icon="approve-check-circle"}
Claude says the setup check is complete and lists what it checked.
:::

## 7. Build your first page

Ask Claude, in your own words, something like:

> Make a one-page Hello World website in this folder, with my name as the heading. Then open it in my browser.

:::tip[You're done when]{icon="approve-check-circle"}
You can see **your page, in your browser, from your own computer**. That's the session 1 build.
:::

---

*Last checked: December 2026, against [Get started with the desktop app](https://code.claude.com/docs/en/desktop-quickstart) and [Claude Code on Windows](https://code.claude.com/docs/en/setup); download steps checked on a Windows 11 Home x64 laptop. Screens change; if something here doesn't match, tell the instructors.*
