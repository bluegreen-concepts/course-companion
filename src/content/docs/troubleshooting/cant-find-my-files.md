---
title: "I can't find the files Claude made"
---

## What you see

Claude says it created files such as `index.html`, but you can't find them, or you see a file called `index` with no `.html`.

## Why it happens

Claude makes files in whatever folder you opened in the **Code** tab. If that wasn't `my-site`, the files are somewhere else. On Windows, file extensions (the `.html` part) are hidden by default.

## Fix

1. Look at the folder control under Claude's prompt box. It shows which folder Claude is working in.
2. Ask Claude: *"What is the full path of the folder you're working in, and what files are in it?"*
3. If it's the wrong folder, click the folder control, choose **Open folder…**, and pick `my-site`.
4. Windows only: in File Explorer, open **View** and turn on **File name extensions**.

## Ask Claude

> Please open the folder you're working in, in Finder (or File Explorer), so I can see the files.
