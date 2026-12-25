---
title: "Mac asks to install \"command line developer tools\""
---

## What you see

A pop-up says the **git** command requires the **command line developer tools**, and asks if you'd like to install them.

## Why it happens

Macs don't come with [Git](../glossary.md#git) ready to use. Apple provides it in a free package called the command line developer tools. The first time anything uses Git, your Mac offers to install it.

## Fix

1. Click **Install** (not "Get Xcode"; you don't need the full Xcode app).
2. Accept the license and wait. It can take 5 to 20 minutes depending on your internet connection.
3. When it finishes, tell Claude "the developer tools are installed" so it can carry on.

If the pop-up never appeared or you closed it, ask Claude: *"Please check whether Git is installed, and if not, start the install of the Mac command line developer tools."*

:::caution[Not yet confirmed in a dry run]
This page is based on the tool's own documentation and hasn't been seen on a student's computer yet. If what you see is different, tell the instructors.
:::
