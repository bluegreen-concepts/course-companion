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

## Your name and your host are separate things

- Your **domain** is the name people type. You rent one by the year, or use a free one that comes with your host.
- **DNS** matches that name to a computer.
- Your **host** is that computer, with your files on it.

So you can change your host and keep your name. You only update DNS. The change can take a while to reach everyone, because computers along the way remember the old answer for a time.

## Free hosting

Your site is **static**: the same files go to everyone. GitHub Pages and Cloudflare Workers both host static sites for free, and both rebuild your site when you push.

On a free GitHub account, GitHub Pages needs your repo to be public. That's useful, because people can see your work.

You'll hear about other hosts, such as Vercel and Netlify. They can also run back-end code, which your site doesn't need. In the first breakout you'll compare all four, then choose for your own site.

## What costs money

| Free | Costs money |
| --- | --- |
| Hosting a static site | Your own domain, which is optional |
| A GitHub account and public repos | Large file storage and heavy traffic |
| An address ending in `github.io` or `workers.dev` | Back ends, databases and logins |
| | Claude Pro |

Hosting is free, so your AI usage is the budget to manage. See [What this course costs](../../guides/what-it-costs.md).

## Images are separate files

In a document, a picture sits inside the file. On a web page it doesn't. The page holds the image's address, and your browser makes a separate trip to fetch it. A broken image means the file isn't where the page says it is.

| The page points to | What happens |
| --- | --- |
| Your project folder | It works, because your host serves the image along with the page |
| Your own computer | You see it, and nobody else does |
| Someone else's site | It can vanish or change, and they pay to deliver it. Don't do this without permission |

When you choose an image:

- **Use one you're allowed to use:** a photo you took, or one whose licence allows it. If you can't see a licence, assume you can't use it.
- **Pick the right kind of file:** JPEG or WebP for photos, SVG for drawings and logos, PNG for screenshots.
- **Make it smaller.** Photos from a phone are much bigger than a web page needs. Ask Claude to shrink them.
- **Write alt text,** a short description for people who can't see the image. Screen readers say it aloud.

## Compare versions before they ship

A picture of a design can't show you how it feels on a phone. A **preview** can: it's a test copy of your site at its own address.

1. Each idea goes on its own **branch**.
2. You open a **pull request**, which asks to bring that branch into the main version.
3. The host builds a preview and puts the link on the pull request.
4. People open the previews, compare them, and choose.
5. You merge the one you want, and only then does the live site change.

Cloudflare Workers, Vercel and Netlify can make previews. GitHub Pages doesn't do it by itself: you'd need an extra tool.

Previews are public unless you lock them, so don't put anything private in one.
