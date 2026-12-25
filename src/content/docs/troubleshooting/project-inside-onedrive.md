---
title: "My project is inside OneDrive (or iCloud Drive)"
---

## What you see

Your `my-site` folder [path](../glossary.md#path) includes **OneDrive** (Windows) or is in iCloud Drive's synced Desktop or Documents (Mac). You may notice files that seem locked, changes that don't stick, or duplicate files with your computer's name added.

## Why it happens

Cloud sync apps copy files the moment they change. When Claude edits several files quickly, the sync can get in the way.

## Fix

Move the folder somewhere that isn't synced:

- **Windows:** in File Explorer, go to `%USERPROFILE%` (type it in the address bar and press **Enter**). Move `my-site` there, so its path is like `C:\Users\YourName\my-site`.
- **Mac:** if Documents is synced to iCloud, make a folder in your home folder instead (in Finder, **Go → Home**) and move `my-site` there.

Then in Claude's **Code** tab, use **Open folder…** again and pick the folder in its new place.

Your work is still backed up once you put it on GitHub in session 2, so you don't lose anything by leaving cloud sync.

:::caution[Not yet confirmed in a dry run]
This page is based on the tool's own documentation and hasn't been seen on a student's computer yet. If what you see is different, tell the instructors.
:::
