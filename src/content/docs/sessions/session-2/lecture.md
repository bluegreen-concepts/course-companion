---
title: "Lecture notes for session 2"
---

Part of [Session 2: Iteration and collaboration](index.mdx).

## A website is just files

1. A **file** holds a page.
2. Your **browser** reads the file.
3. It draws the page.
4. The page can run code on your device.

Your portfolio is a folder of files, something like this:

```text
my-site/
├── index.html      the home page
├── about.html      another page
└── case-studies/   one page per project
```

A **path** is a file's address, like `my-site/index.html`. **Finder** (Mac) and **File Explorer** (Windows) show files as icons. The **terminal** shows them as text. Claude works on these same files.

## Git is a time machine for your files

**Git** remembers every version you save. It's worth learning because:

- it's the playground AI works within,
- AI changes many files quickly, and Git shows you exactly what changed,
- when a change goes wrong, you go back one step, not to the start,
- two people, or two AIs, can work at the same time.

You won't memorise commands. You'll know what to ask for.

**Git** is a tool on your computer that tracks your files' history. **GitHub** is a website that stores a copy of your project, so you can share it. Git is the camera, and GitHub is the photo album.

## You already do version control

If you've ever saved `draft4_final_final.doc`, you've tracked versions by hand. Git does it for a whole folder, with better words:

- A **commit** is a safe point: a saved snapshot of the whole project, with a note about what changed.
- A **branch** is a place to try things without risking the version that works.
- **Checkout** picks which version you see in your folder.
- A **merge** brings the work together. If two branches changed the same lines, Git asks you to choose.
- A **pull request** says "look first": someone reads the change before it counts.
- A **worktree** is a second desk: two branches open at once, each in its own folder.

[Git and GitHub in plain words](../../guides/git-in-plain-words.md) explains each one in more detail.

## Auto mode: Claude asks you less

- In **Manual**, Claude asks and you approve. That's what you've used so far.
- In **Auto**, a second AI checks for risky actions and blocks them, and you check the result.

You'll try **Auto** in the lab once your game is saved on main, so there's a safe version to go back to. It lowers the risk but doesn't remove it. New sessions may already start in **Auto**, so look at the mode before your first message. We compare the two properly in [session 4](../session-4/lecture.md#auto-mode-whos-checking).

## Public means public

Anyone can read a public repo, and its history keeps every old version, even after you delete a file. So no passwords and no personal details go in.
