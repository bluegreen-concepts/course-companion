---
title: "Session 3 breakout: design a dance poster"
description: "The step-by-step guide to the session 3 poster breakout, with every prompt to paste."
---

Your group is making the web poster for a made-up Valentine's Day dance. Each of you designs your own version, and each version gets its own web address before anyone decides. Then you look at them side by side and pick one.

Keep this page open during class. The whole breakout is about 35 minutes. New word? Look it up in the [glossary](../glossary.md).

:::note
Not yet confirmed in a dry run: the prompts and the Cloudflare screens. If your screen doesn't match, call an instructor over.
:::

## Before you start

You're in a group of three or four. Pick a **poster owner**, who needs a free Cloudflare account and a GitHub account. Someone who chose Cloudflare in the first breakout is a good pick. If nobody has a Cloudflare account, make one at [dash.cloudflare.com](https://dash.cloudflare.com/).

## Step 1: Agree on the facts and set up

About 12 minutes. Two things happen at the same time.

**Everyone except the owner: write the facts.** Every poster uses the same words, so you compare the designs and not the details. Make them up, and don't use anyone's real contact details:

- the name of the dance
- the date, time and place
- the price, or "free"
- one line that makes people want to come, including people coming alone or with friends

Then each of you, on your own: **find one image** for your poster. Every poster needs at least one. Use a photo you took, or one whose licence says you can reuse it. If you can't see a licence, don't use it. Ask first if there's a person in it, because the poster will be public. Can't find one? Ask Claude to draw one and save it as an SVG file.

Last, give each person a **different direction**, such as "1950s school gym", "neon night" or "paper hearts and scissors". The owner gets one too.

**The poster owner: set up the project.**

1. On github.com, make a new **public** repo called `dance-poster`, with a README.
2. Open **Settings**, then **Collaborators**, then **Add people**, and add your group. Everyone else accepts the email invitation.
3. In the Claude Desktop app, open a new, empty folder in the **Code** tab. Paste this, with your repo's address:

    ````text
    Copy the GitHub repository at [REPO LINK] into this folder. Then add two files to it.

    1. public/index.html: a very plain page that says "Dance poster coming soon".
    2. wrangler.jsonc, in the main folder, with exactly this in it:

    {
      "name": "dance-poster",
      "compatibility_date": "2026-12-01",
      "workers_dev": true,
      "preview_urls": true,
      "previews": {},
      "assets": { "directory": "./public" }
    }

    Commit both to main and push. Then tell me in plain language what the second file does.
    ````

4. In the [Cloudflare dashboard](https://dash.cloudflare.com/), go to **Workers & Pages**, then **Create application**, then **GitHub**. If you're asked which repos Cloudflare can see, choose only `dance-poster`.
5. Pick `dance-poster`, leave the settings as they are, and choose **Save and Deploy**.
6. Open your new project's **Settings**, then **Build**, then **Branch control**. Check that **Enable Preview Builds** is on.

:::tip[You're done when]{icon="approve-check-circle"}
The owner's `workers.dev` address shows "Dance poster coming soon", everyone has accepted the invitation, and each of you has an image.
:::

## Step 2: Design your own version

About 10 minutes. **Everyone** does this, each on their own computer. **Branch:** [meaning](../glossary.md#branch "definition")

An image on a web page is a separate file, and the page only points to it. So your image has to go into the project, or nobody else will see it.

1. Open a new, empty folder in the **Code** tab (the owner keeps using theirs), and paste:

    ```text
    Work on the GitHub repository at [REPO LINK]. Copy it into this folder if it isn't here yet, and get the latest main.
    Start a new branch from main, called poster-[YOUR NAME].
    Make a folder called images inside the public folder, and tell me how to open it on my computer.
    ```

2. Copy your image into that **images** folder.
3. Then paste:

    ```text
    Turn public/index.html into a one-page poster for a dance, using exactly these facts: [PASTE THE FACTS].
    The style: [YOUR DIRECTION].
    It should be easy to read on a phone and on a laptop. Use the image in public/images. Make a smaller copy that loads fast, use that one, and don't leave the big original in the project. Write alt text that says what's in it.
    Don't link to images on other websites.
    Change only public/index.html and public/images. Open it in my browser when it's ready, and don't commit yet.
    ```

Look at it, and ask for one or two changes. Stop there: a rough version you can compare beats a perfect one nobody sees.

## Step 3: Open a pull request and get your preview

About 5 minutes. **Pull request:** [meaning](../glossary.md#pull-request "definition") **Preview:** [meaning](../glossary.md#preview "definition")

1. Tell Claude:

    ```text
    Commit this and push my branch to GitHub. Then give me the link to open a pull request into main.
    ```

2. Open the link. Say in one sentence what your design is going for, then click **Create pull request**. **Don't merge it.**
3. Wait a minute or two. Cloudflare adds a comment to your pull request with a **Preview** link.
4. Open the link and paste it in your group's chat.

:::tip[You're done when]{icon="approve-check-circle"}
Your group has one preview link for each person, **the image shows in every one**, and the main address still says "Dance poster coming soon".
:::

:::caution
A preview is public. Anyone with the link can open it.
:::

## Step 4: Compare, choose and ship

About 8 minutes. Decide what "better" means **before** you look, so you judge the poster and not the person.

1. **The five-second test.** Someone shares their screen and shows a poster for five seconds, then hides it. Everyone else writes down **what, when and where**. Do this for each one.
2. **Side by side.** Open two previews in two windows next to each other. Then open them on a phone.
3. **Pick one.** Which one did people remember? Say why in one sentence, and write that sentence as a comment on the winning pull request.
4. **Merge the winner** on github.com, then reload the main address after a minute.
5. **Close** the other pull requests without merging. That's normal. Trying ideas that don't ship is what previews are for.

:::tip[You're done when]{icon="approve-check-circle"}
The main address shows the winning poster, and you can say why it won.
:::

Did you like something from another version? Ask its designer to describe it, and add it to the winner in a new pull request.

## If you get stuck

| What's happening | Try this |
| --- | --- |
| No comment from Cloudflare on the pull request | Check that **Enable Preview Builds** is on (step 1), then ask Claude to make a small change and push again |
| The comment says the build failed | Open the build's details from the comment, copy the last lines, and paste them into Claude |
| My image shows on my computer but not in the preview | The page is pointing at a file that isn't online. Ask Claude to check that the image is committed and pushed, and that its name matches exactly, including capital letters |
| I can't push to the repo | Check that you accepted the invitation |
| GitHub says a second poster has conflicts | That's expected after you merge the winner, because every poster changed the same file. Close it |
| Previews aren't working and time is short | Each person shares their screen with the poster open on their own computer. Do the five-second test that way |

*Sources: [HTML images](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images), [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/), [Build branches](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/), [GitHub integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/), [Previews](https://developers.cloudflare.com/workers/previews/). Last checked: December 28, 2026.*
