---
title: "Windows setup (session 1)"
sidebar:
  order: 3
---

We'll do this together in class. Go one step at a time and check the **You're done when** box before moving on. If a step doesn't match what you see, look in [Troubleshooting](../troubleshooting/index.md) or ask.

Before you start: you've done [Get ready for session 1](before-session-1.mdx), so you have a GitHub account and Claude Pro.

## 1. Install Git for Windows

Git is the tool that saves versions of your work (session 2 is all about it). Claude also uses it on Windows to run commands. Installing it first avoids problems later.

1. Go to [git-scm.com/downloads/win](https://git-scm.com/downloads/win) and download the installer for your computer (most people want the **64-bit** "x64" version).
2. Run it. The installer asks a lot of questions; **the default answers are fine**. Keep clicking **Next**, then **Install**.

:::tip[You're done when]{icon="approve-check-circle"}
The installer says it has finished.
:::

## 2. Install the Claude Desktop app

1. Download the Windows app from the official page: [Get started with the desktop app](https://code.claude.com/docs/en/desktop-quickstart) (choose **Download for Windows**).
2. Run the installer. If Windows shows a blue **Windows protected your PC** box, check that the publisher is Anthropic, then choose **More info → Run anyway**. See [Windows protected your PC](../troubleshooting/windows-protected-your-pc.md).
3. Open **Claude** from the Start menu.
4. Sign in with the **same account you upgraded to Pro**.

:::tip[You're done when]{icon="approve-check-circle"}
The Claude app is open and signed in.
:::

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

*Last checked: December 2026, against [Get started with the desktop app](https://code.claude.com/docs/en/desktop-quickstart) and [Claude Code on Windows](https://code.claude.com/docs/en/setup). Screens change; if something here doesn't match, tell the instructors.*
