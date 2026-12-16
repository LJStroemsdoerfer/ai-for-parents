---
title: Build your own website with AI
description: How this website was made. Step by step from the idea through the code to free publishing on GitHub Pages, built with Claude.
pubDate: 2026-12-16
translationKey: build-website-with-ai
age: "10+ (or parents on their own)"
duration: "1 evening for the first version"
difficulty: medium
materials:
  - Laptop with a browser
  - Access to Claude with Claude Code (claude.ai/code)
  - A free GitHub account
  - Optionally your own domain
tags: [Website, Claude Code, GitHub Pages]
---

This website was built in one afternoon, in conversation with Claude. I described what I wanted, Claude wrote the code,
and I gave feedback. This guide walks you through it so you can build your own site: a family blog,
a page for the sports club or a portfolio of your kids' projects.

## Step 1: Decide what the site should do

Write down in a few sentences what you want. For this site it was roughly:

```text
I want to build a website "AI for Parents". It should be bilingual
(German as default, plus English). Three sections: articles on parenting
in the age of AI, guides for AI projects with kids, and learning games.
Please build a scaffold we can develop further together.
```

That's all you need to start. Details come later.

## Step 2: Create a repository on GitHub

A repository is a folder for your code that keeps every change. That way you can always go back to an older version.

1. Create a free account on [github.com](https://github.com).
2. Create a new, empty repository, e.g. `my-website`.
3. Connect the repository in [Claude Code](https://claude.ai/code). Claude can then write code, test it and push it to the repository.

## Step 3: Let Claude build the scaffold

Give Claude your description from step 1. For this site Claude chose [Astro](https://astro.build), a tool for fast static websites:

- **Static** means the site consists only of finished HTML files. There is no server or database to maintain.
- **Content as Markdown:** Every article and guide is a simple text file. Adding content is as easy as writing a note.
- **Two languages:** German pages live under `/`, English ones under `/en/`. A button at the top right switches to the translation of the same page.

Ask Claude to explain where things are. A good question is: "How do I add a new article?"

## Step 4: Look, give feedback, repeat

Claude can build the site itself and take screenshots to check that everything works. You give feedback in plain language:

- "The colours should be warmer and friendlier."
- "Add a first small learning game."
- "Embed my game from this artifact."

Every change is saved as its own step in the repository. If you don't like something, it can be undone.

## Step 5: Publish for free with GitHub Pages

GitHub Pages publishes static websites for free, straight from the repository.

1. Ask Claude: "Set up deployment via GitHub Pages." Claude adds a workflow (a file under `.github/workflows/`) that builds and publishes the site on every change.
2. In the repository, go to **Settings → Pages → Build and deployment** and choose **GitHub Actions** as the "Source". You need to do this step yourself.
3. After a minute or two the site is live at `https://<your-name>.github.io/<repository>/`.

From now on, every change Claude writes to the main branch (`main`) goes live shortly afterwards.

For your own domain, enter it under **Settings → Pages → Custom domain** and set the DNS records GitHub shows at your domain provider.

## Step 6: Legal pages

In Germany (and many other countries) a public website usually needs an **imprint** and a **privacy policy**, even for private individuals,
as soon as the site isn't purely for family and friends. Claude can draft both once you provide your details.
Less technology also means less privacy work: this site uses no cookies, no tracking and no Google fonts, so it needs no cookie banner.
If in doubt, have someone with a legal background take a look.

## What you learn along the way

- **Describing is a skill:** The clearer you are, the better the result.
- **Checking is still your job:** Click through everything, read the texts and ask questions. AI is fast but makes mistakes.
- **You stay in control:** The code lives in your own repository. You are not locked into a platform.

## Conversation starter

> If an AI can build a website in an hour, what makes a website good? The technology or what's in it?
