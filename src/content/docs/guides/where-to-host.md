---
title: "Where to host your site: options and trade-offs"
---

**Hosting** means putting your site's files on a computer that's always online, so anyone with the address can visit it. In this course you'll publish to **GitHub Pages** or **Cloudflare Workers**, and the instructors can help with both. Other services, like Vercel and Netlify, work too. This page compares them so you can choose now, and come back to it later when you move or grow your site.

For a front-end site like the one you build in this course, every option below is **free**. The real differences are what happens when you go over a limit, and how easy it is to use your own address (a **custom domain**, like `yourname.com`).

## The options at a glance

| Host | Cost for a site like yours | Your own domain | Good to know | Help in class |
| --- | --- | --- | --- | --- |
| **GitHub Pages** | Free | Yes, from any domain seller | Your site is published straight from your GitHub repo. On a free GitHub account the repo must be **public**. Sites can be up to 1 GB. Not meant for running a business or an online shop. | Yes |
| **Cloudflare Workers** (static sites) | Free. Visits to your pages are free and unlimited. | Yes, but Cloudflare must manage the domain's settings (see below) | This is where Cloudflare's dashboard sends new sites today. It uses a few more technical words on screen. Your free address ends in `workers.dev`. | Yes |
| **Cloudflare Pages** | Free, up to 500 publishes a month | Yes. `www.yourname.com` works with any domain seller. Plain `yourname.com` needs Cloudflare to manage the domain. | Still works, but Cloudflare now recommends Workers for new sites, so its screens and guides point there first. The course uses Workers instead. | No |
| **Vercel** (free Hobby plan) | Free for **personal, non-commercial** sites | Yes, from any domain seller | A portfolio is fine. A site for a client or a business is not, on the free plan. If you go over a limit, Vercel can pause your account for 30 days or more. | No |
| **Netlify** (free plan) | Free, using 300 credits a month | Yes, from any domain seller | Each time you publish a new version costs 15 credits, so about 20 publishes a month. Visitors use credits too. When credits run out, your site pauses until next month. | No |

## Using your own domain

A custom domain costs around $15 a year from a domain seller (a **registrar**). Every option above can use one. What differs is the setup, which happens in **DNS**: the internet's address book, which tells browsers which computer holds your site.

- **GitHub Pages, Vercel and Netlify:** you add a few records in your domain seller's DNS settings. You don't move anything.
- **Cloudflare Workers:** Cloudflare has to manage the domain's DNS. If you bought the domain somewhere else, you change its **nameservers** (the setting that says who manages it) to Cloudflare's. This is free, takes a few steps, and can take up to a day to finish. If you buy the domain from Cloudflare, this is already done.
- **Cloudflare Pages:** `www.yourname.com` works like GitHub Pages (add a record at your seller). The plain `yourname.com` works like Workers.

Not yet confirmed in a dry run: the custom domain steps for each host. The course's optional walkthrough is in session 3.

## Our recommendation for this course

1. **GitHub Pages is the simplest place to start.** You already use GitHub for your repo, publishing is one setting, and your own domain works with any domain seller.
2. **Choose Cloudflare if** you plan to buy your domain from Cloudflare, or you want everything (domain, site, visitor stats) in one place.
3. **Vercel or Netlify are fine later**, if a job or a tool you use expects them. Watch the limits: Vercel's free plan is personal use only, and on Netlify's free plan, a busy week of small changes can use up your publishes.

**Why:** all of these are free for your site, so cost isn't the deciding factor. What matters is fewer steps, help being available in class, and no surprise pauses. Any of them can be changed later. Your site is just files in your repo, so moving it to another host means connecting the repo there and updating your domain's DNS.

## Ask Claude

When you're choosing between options you don't know well, ask Claude to lay out the choices for you. Paste this, and change the first line to fit your situation:

```text
I'm deciding where to host my personal portfolio website. It's a front-end-only site in a GitHub repo, and I want to use my own domain.
Give me the options with their trade-offs, especially cost and limits, your recommendation, and why.
Explain any technical words in plain language, and tell me which facts I should double-check on the official pricing pages, because they change.
```

*Sources: [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site), [Cloudflare Workers static asset billing](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations), [Workers Builds limits](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/), [Workers custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits), [Pages custom domains](https://developers.cloudflare.com/pages/platform/custom-domains/), [Migrating from Pages to Workers](https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/), [Vercel Hobby plan](https://vercel.com/docs/plans/hobby), [Vercel fair use](https://vercel.com/docs/limits/fair-use-guidelines), [Netlify credits](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/). Last checked: December 11, 2026.*
