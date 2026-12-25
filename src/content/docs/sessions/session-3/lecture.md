---
title: "Lecture notes for session 3"
---

Part of [Session 3: Local vs deployed: your site goes live](index.mdx).

## "Works on my computer" vs "deployed"

| Local | Deployed |
| --- | --- |
| Files on your computer | Files on someone else's computer, called a **server** |
| Only you can see it | Anyone with the address can see it |
| Changes show when you reload | Changes show after you push and the site rebuilds |

To **deploy** is to put your files where the internet can reach them.

## From web address to page

1. You type an address (a **URL**), such as `sam.github.io`. The name in it is the **domain**.
2. **DNS** looks up which computer that name belongs to, like a phone book.
3. Your browser asks that server for the files.
4. A **CDN** may answer instead, from a copy that's closer to you.
5. The browser draws the page.

## Free hosting

Your site is **static**: the same files go to everyone. GitHub Pages and Cloudflare Workers both host static sites for free, and both rebuild your site when you push.

On a free GitHub account, GitHub Pages needs your repo to be public. That's useful, because people can see your work.

You'll hear about other hosts, such as Vercel. They can also run back-end code, which your site doesn't need.

## What costs money

| Free | Costs money |
| --- | --- |
| Hosting a static site | Your own domain, which is optional |
| A GitHub account and public repos | Large file storage and heavy traffic |
| An address ending in `github.io` or `workers.dev` | Back ends, databases and logins |
| | Claude Pro |

Hosting is free, so your AI usage is the budget to manage. See [What this course costs](../../guides/what-it-costs.md).
