---
title: "2026, Framed: Excited, Worried, Still Building"
description: "Looking back at 2026: I stopped writing code, the bottleneck moved, and what worries and excites me about what comes next."
date: 2026-12-28
tags: ["ai", "engineering"]
---

> **Author's note:** This article reflects my own experiences and opinions. AI helped me edit and organize the writing.

At the start of this year, I read a lot of articles saying generative AI was about to slow down. It didn’t. The pace went up. Back then, Opus 4.5 was the best model out there, and it had already changed how I write code and how I think about code. Then came releases like Opus 4.8, and somewhere along the way, I stopped writing code altogether.

Honestly, that was a sad moment for me, and I didn’t even notice it happening. I only realized when I needed to override an environment variable, opened Cursor, and found the agent view as the main screen, not the IDE. I thought, when did this even happen? Apparently weeks ago, and I never noticed. I love the craft as much as I love shipping products, and I wish I had honored that moment and saved it somewhere to cherish. And yet I’m having as much fun building software and releasing features as I’ve ever had. If anything, I find it harder than ever to disconnect.

## Current state

### I’m not the bottleneck anymore

For most of the year, the complaint I kept hearing was that humans in the loop slow everything down. Until around August or September, I felt that too. Lately it’s flipped. I’m not the bottleneck now. The machines are, and the environments around them: slow local setups, slow verification, infrastructure that wasn’t built for this pace.

My own work shows it. I used to work on one or two projects at a time. I started the year with Superpowers and a big, sophisticated CLAUDE.md full of rules. That’s not the meta anymore. Now I run several factories in parallel, each adapted to its kind of work, across platform work, feature development and cross-team changes. I started as a mobile-focused engineer, and today I work across most of the stack. Fwiw, it’s not that my limits disappeared. I just feel they moved a lot further out and I can touch areas I never thought I would, like [image processing](/blog/making-image-processing-faster/).

### Rethinking code review

The way we write and review software wasn’t built for ten, fifty or a hundred times the output. The number of PRs I write keeps climbing, and so does the number from the best engineers I know. As [models handle longer stretches of work with less interference](https://metr.org/time-horizons/), that will only grow. METR’s [latest report](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) puts the best models at tasks that take a skilled human about 40 hours, finished half the time, up from about 7 minutes for GPT-4o in May 2024, and doubling roughly every 3.6 months. Their error bars are huge, so I read it as a direction, not a number. At some point, PR review becomes the blocker.

![Line chart on a log scale of the longest task an AI can finish half the time, rising from 7 minutes for GPT-4o in May 2024 to 40 hours for GPT-6 Astra in September 2026](./metr-time-horizon.png)

*METR, Q4 2026 capability update, 50% time horizon by model, Nov 20 2026*

I’m not suggesting a fix here, and I know some friction is healthy. I just don’t know if how we review today is how we should keep doing it. In my experience, the code agents write is now often better than what most people would write, though an average hides the rare bad PR, and that’s the one review used to catch. Maybe the focus shifts. Less nitpicking over style. More attention to whether we’re solving the right problem, whether the architecture is sound, and whether the thing works and has been tested thoroughly.

On the web, where rolling out a fix is cheap, being meticulous about every line matters even less. Mobile is different, since updates are harder to ship without over-the-air updates, and store review times are still long. I hope Apple and Google can keep up with the number of apps and updates now being released. But cheap rollout only works if undoing and observing are cheap too: feature flags, fast rollbacks, good monitoring, solid tests. The safety net moves from human eyes on diffs to automated checks and quick recovery.

I also wonder where code itself is going. New languages are appearing that are designed for machines to write, not for humans to read. I don’t think humans will stop governing the code, and I don’t think we’re there yet. But what we govern may not be the raw code. There may be another layer of abstraction, built for our limited attention, that shows how a system is structured and what it does.

### Hot take: Impressive doesn’t impress anymore

I built a lot this year. But I think impressive output has lost some of its weight. When anyone can build a big project over a weekend, shipping something big doesn’t say much anymore. It’s also harder to tell how much human effort went into anything. I’m still figuring out what I think about that.

### Trying other ways to give input

I’m also experimenting with how I give input. I use voice more than I ever have, with local models running on my machine that run pretty fast. Typing is just another option now, a slow one... I still do it though, nostalgia... maybe. Let’s see how that moves.

## What worries me

### Security

Do you remember early 2000s, when you could search for vulnerable PHP scripts and exploit them with almost no skill. It’s kind of the same these days, anyone can point a model at a codebase or a website and find security issues. You don’t need to be an expert to run a sophisticated attack anymore. Remember October 🥵 two critical PHP flaws in a language used by an estimated 70 percent of websites, a serious Node.js one, and more, with AI helping find many of them. Google’s threat intelligence team now tracks [attackers moving from prompting to autonomous agents](https://cloud.google.com/blog/topics/threat-intelligence/from-prompting-to-autonomy-the-evolution-of-adversarial-ai). Their [LLM maturity timeline](https://storage.googleapis.com/gweb-cloudblog-publish/images/Figure_2_LLM_maturity_timeline.max-2000x2000.jpg) puts us at stage five of seven, and projects fully autonomous attacks within three to six months.

![Evolution of threat actor use of LLMs, Google's seven-stage timeline](./llm-threat-timeline.jpg)

*Source: Google Threat Intelligence*

My real worry is the wrong people getting access to data. Not every company can afford top-notch security or keep up with the latest trends. Even getting access to the top tier models can mean applying for it, like with Anthropic’s [Mythos program](https://www.anthropic.com/news/cyber-verification-program), so I think a lot of companies will be vulnerable for a while, and so will their data. And I think anything that isn’t encrypted to the new post-quantum standards will be exposed at some point. Right now, I feel the pace of evolution isn’t catching up with security practices. I think it’s just a matter of time before exposed data starts showing up for sale on the dark web.

### Open source feels shaky

This one is hard for me to write, and I don’t say it lightly. I joined Artsy partly because it’s an open source company, and I believe in it. But a lot of open source exists to save others the time of building what you’ve already built, and machines are about to do that for everyone. I’m not sure that’s reason enough anymore, and it makes me sad to say it. It might be even be opening doors for security problems, and competitors and their agents can see and copy what you’re building. So we need to be deliberate about what we open, and why. I honestly don’t know how open source evolves from here, at least for projects.

### Habit is hard to change

I also worry about people who hold on to the way they’ve always worked. Habit is powerful, and a change this big asks a lot of anyone. Some will resist it, and some may get left behind. I understand why, since it’s hard to let go of something you’re good at. I don’t know how this plays out for all of us. I just know it’s moving fast.

## The part that excites me most

A few weeks ago, I had coffee with a friend who drives a van around Berlin swapping batteries on electric bikes. He had never written a line of code. He hated the company’s app so much that he reverse engineered it, improved it, added features, and shared it with his colleagues. The engineers at his company said that would take months. He built it anyway.

I don’t know how that story ends. His company’s engineers didn’t fix it, and the story is still open. But I know it wouldn’t have started a year ago. I’m all about software written by the people who actually need it. If you’re an engineer who feels threatened by that, I get it. But I think it might be time to catch up.

This is amazing, and I’m so looking forward to seeing more people build solutions for their own problems, like my friend did. I see a lot of software being written right now, but very little of it released. Maybe that’s fine. Maybe that’s how it should be: software that’s more customized, made by people for themselves, and not for the general public.

## Looking ahead

I’m excited, and I honestly don’t know what the landscape will look like six months from now. I think the pace is only going up. GitHub says it will keep up, but so far it doesn’t look like it. It already breaks too often, and I wonder how its infrastructure will handle so many more engineers shipping so much more.

I also look forward to cheaper and open models catching up to the frontier, safely, so that access doesn’t depend on a handful of companies and the limits they decide to put in place.
