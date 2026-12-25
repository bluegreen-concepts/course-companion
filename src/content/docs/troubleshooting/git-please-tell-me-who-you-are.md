---
title: "Git says \"Please tell me who you are\""
---

## What you see

An error that starts with **Author identity unknown** and **Please tell me who you are**, usually when Claude tries to save ([commit](../glossary.md#commit)) your work.

## Why it happens

Every saved version in [Git](../glossary.md#git) records who made it. Git doesn't know your name and email yet.

## Fix: ask Claude

> Git says it doesn't know who I am. Please set my Git name to "Your Name" and my email to the email address I used for GitHub, then try again.

Use the name you want shown on your work and the email address of your GitHub account. The [course setup prompt](../prompts/setup-prompt.md) does this for you too.
