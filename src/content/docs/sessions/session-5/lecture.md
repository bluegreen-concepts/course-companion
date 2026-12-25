---
title: "Lecture notes for session 5"
---

Part of [Session 5: Content, data, and what a front end can't do](index.mdx).

## Where files belong

| What | Where it lives | Why |
| --- | --- | --- |
| Code (HTML, CSS, JavaScript) | Your repo | Small, changes often, needs a history |
| Small images | Your repo | Fine for a portfolio |
| Big videos and large PDFs | Separate file storage | Big files make repos slow |

Size matters. A single phone photo can be several megabytes, and slow pages lose visitors. Ask Claude to resize and compress your images. For video, embed it from YouTube or Vimeo instead of storing it yourself.

## Data files: stop copying and pasting

Instead of copying the same block for each project, keep the list in one file:

```json
[
  { "title": "Survey redesign", "year": 2025, "image": "survey.jpg" },
  { "title": "Museum app study", "year": 2026, "image": "museum.jpg" }
]
```

This format is called **JSON**, and it's just text. The page reads the file and draws a card for each entry. To add a project, you add a line, and editing it yourself uses none of your Claude plan.

**Mock data** is the same trick for prototypes: a made-up file that stands in for a real service until that service exists.

## Safety check: borrowed code

Sites often use someone else's code, called a **library** or a **dependency**. It runs with your site's trust. AI tools sometimes invent a library name, and attackers register those names with harmful code. Ask Claude what it added, who made it, and why.

## What a front end can't do

Think of a restaurant:

| Where | Front end | Back end | Database |
| --- | --- | --- | --- |
| In a restaurant | Dining room, menu, waiter | Kitchen | Pantry and recipe book |
| On the web | What you see in the browser | Code on a server | Where data is stored |

Your site is all dining room. A feature needs a **back end** if it remembers things for many people, keeps secrets, or logs people in.

Logging in has two parts. **Authentication** asks "who are you?" **Authorization** asks "what are you allowed to do?" Getting them wrong is how data leaks happen, which is why logins are out of scope in this course.

## What your browser remembers

**Cookies** are small notes a site leaves in your browser and gets back on every visit. **Local storage** holds notes that stay in your browser. A front-end site can use local storage, for example to remember dark mode.
