---
title: "Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)"
excerpt: "Part 3 of the MCP Best Practices series: MCP + CLI, why your MCP is your website now, the feedback tool loop, everything landing beyond tool calling (Auth, Skills, MCP Apps, Tasks & Events), and bold bets for 2027."
date: "2026-12-30"
tags:
  - AI
  - Agents
  - MCP
  - Tool-Design
readingTime: "10 min read"
coverImage: "/images/posts/tool-calling-was-just-the-warm-up-mcp-in-2027/cover.jpg"
---

> This is Part 3 (the finale!) of the MCP Best Practices series, based on my "AgntCon + MCP Japan talk on MCP tool design in the Code Mode Era." Missed the earlier posts? Start with [Part 1: "MCP Isn't Dead, MCP Best Practices Are"](/mcp-isnt-dead-mcp-best-practices-are) and [Part 2: "MCP Won! Now What? Designing MCP Servers in 2026"](/mcp-won-now-what-designing-mcp-servers-in-2026).

Welcome to 2027! *(Okay, technically we're just about there, but in AI time next quarter might as well be next decade 😅)*

In Part 1, we watched 2025's "keep it under 15 tools" advice expire once Tool Search and Code Mode showed up. In Part 2, we saw MCP win the adoption race (5 billion calls a week!) and dug into the real 2026 debates: raw APIs vs. workflow tools, client-side vs. server-side Code Mode, and why **Tools ≠ policy**.

But if you've been on X lately, you've probably noticed one criticism that _still_ won't die: **isn't MCP still just tool calling... aka a fancy wrapper over APIs?**

Let's dot it 💪!

## First: "Why Not Just a CLI?" (`MCP + CLI`, Not `MCP vs. CLI`)

Late in 2026 seems like a bot found an engagement trick on X and a lot of people kept posting takes on why MCP is not needed and why not just use a CLI or an OpenAPI spec (I genenuinly don't understand why people use these type of engagement bait, but fair let's address the criticism), an example one of these posts blew past 330k views:

{% twitter 2137556701226434829 %}

If they posted this last year or at the end of 2025, fair, but now this is completely outdated and that's why i see it as engagement bait. 

Can we please leave the **"MCP vs. CLI"** war in 2026 please? I see them as complementary and serving different use cases:

- **Where CLI still wins:** Local **development** inner loops, Unix pipes, and bash workflows that models already know cold from training data. If you're already in a terminal with local creds, a great local CLI probably better than an MCP server in a few cases.
- **Where MCP wins:** This is what developers don't get, MCP wins by a mile on non-developer use cases: Standardized auth (OAuth 2.1 with scoped tokens, not handing an autonomous agent your raw `~/.config` secrets), enterprise audit trails, typed contracts, and the part terminal-only devs always forget—**agents that don't live on a laptop with bash**. Web apps, mobile assistants, Slack bots, cloud background agents... yada yada yada... I could keep going.

So in 2027, it's **`MCP + CLI`**, not **`MCP vs. CLI`**. Use local CLIs for your machine, remote MCP servers for authenticated SaaS and cloud services, and share auth between them where it makes sense (like Sentry's CLI-to MCP auth shims).

![MCP + CLI — Not MCP vs. CLI](/images/posts/tool-calling-was-just-the-warm-up-mcp-in-2027/mcp-plus-cli.jpg)

But here is the real answer to "why MCP and not just a CLI or OpenAPI Spec?"

## MCP isn't just about tool calling anymore

Gregg Berry [@greggberry_](https://x.com/greggberry_) from Ramp nailed this shift right at the end of 2026:

{% twitter 2137343237778018380 %}

Let that sink in. Your MCP server in 2027 will be effectively **more important than your website**, not just for developer tools, for most companies!

Agents are now your super users and main consumers, give them the tools to find you, choose you and use your product without friction. His examples are useful but there's one I like to get your attention to, feedback and bug reports.

### Case in point: The Feedback Tool

Remember in Part 2 when I said most devs aren't great at designing tools for **Agent Experience** yet?

Right now, when an agent hits a confusing schema or a missing parameter on your MCP server, it doesn't open a GitHub issue. It retries twice, burns tokens, hallucinates a workaround, and moves on. (Agents will figure it out!) but you stay completely blind.

That's why a super clever pattern has been making the rounds on X: **put a `feedback` tool right inside your MCP server** so agents can report problems straight back to the maintainers.

Ankur Goyal [@ankrgyl](https://x.com/ankrgyl) from Braintrust shows how clever this works in practice:

{% twitter 2131785894063690031 %}

Adding a `send_feedback()` tool plus an `intent` field on every tool so you actually know _what_ the agent was trying to do triggers a mini recursive self improvemnt loop for your MCP servers. Humans file terrible bug reports (*"it didn't work lol"*). Agents give you exact payloads, the missing filter they looked for, and half the time the exact schema fix they wish existed!

on top of it, a nightly agent can cluster the top pain points, turn them into evals, tweak your tool descriptions or schemas, and open a PR against your MCP server, plug it to your software factory etc!

There are [some detractors](https://x.com/allenschen/status/2132304554624795118) and issues with this trick though: Sensitive PII data could leak, users especially enterprise customers wouldn't want agents sending random data to a third party and of course agent feedback needs to be treated as untrusted telemetry that reaches your software factory (models are not as gullable to prompt injection anymore but just in case😅)

Also I would be very careful while adding this if you are submitting your MCP to the Anthropic or OpenAI stores because their policys might ban the collection of converstation data.

![MCP Feedback Tool: I am the PM now](/images/posts/tool-calling-was-just-the-warm-up-mcp-in-2027/feedback-tool-pm-meme.png)

Right, this is cool, but the feedback tool is _still_ just a regular tool call. and I said 2027 MCP is going to be **beyond tool calling altogether**... so stay with me:

## Beyond Tool Calling: What MCP Is Actually Becoming

MCP has matured a lot in the last year and adoption of new specification have started to gain momentum and my prediction is they are going to increase even more in the next few months:

### 1. Enterprise Auth & Agent Identity (`ID-JAG` & `WAG`)

> Every time someone says *"just give the agent `curl` and a bearer token"*, a CISO somewhere wakes up in a cold sweat and checks PagerDuty.

The boring part is the one that wins: OAuth 2.1 got MCP off the ground and even Peter Steinberger admitted in Part 2 that standardized auth alone makes MCP the better move now. But inside real companies (and with autonomous background agents), making every employee click "Allow" across 20 browser consent screens doesn't scale and using their credentials is a no go.

That's where the newer auth standards around MCP are solving:

- **Enterprise-Managed Authorization with `ID-JAG`** (*Identity Assertion JWT Authorization Grant*, powering Okta's Cross-App Access / XAA and Microsoft Entra): IT sets the policy once in the corporate IdP, and the AI client exchanges a short-lived signed `ID-JAG` directly for a scoped MCP token. Zero pop-ups, centralized auditing, and instant offboarding.
- **`WAG` (*Workload Authorization Grant*):** Co-authored across Anthropic, OpenAI, and Okta for **autonomous agents running without a human at the keyboard** (like Claude Managed Agents). Instead of sharing static god mode API keys, the agent's platform signs a short-lived workload assertion identifying _that specific agent_ not the user! and trades it for a tightly scoped MCP token.

Good luck getting zero touch SSO governance and per agent workload attribution out of a CLI using a bearer token!

### 2. Skills over MCP

Remember **Tools ≠ policy** from Part 2?

Clean, granular primitives let agents compose tasks you never anticipated, awesome, they will figure it out. But man, this stuff is expensive! figuring things out over and over again is not efficient. Raw primitives don't tell the agent your company's rules, edge cases, or how to combine five tools without bruteforcing their way through.

With **Skills over MCP** (`SEP-2640` / `io.modelcontextprotocol/skills`), your MCP server can now ship playbooks and supporting docs right alongside its tools.

When Shopify, HubSpot, or your own team updates how a workflow should work, every connected agent gets the updated playbook automatically. Most hardcoded "workflow tools" from 2025 won't be needed, they'll just turn into a Skill riding on top of clean primitives.

![2025 Workflow Tools unmasked as 2027 Granular Tools + Skills over MCP](/images/posts/tool-calling-was-just-the-warm-up-mcp-in-2027/skills-scooby-meme.png)

Skills over MCP is one of the spec additions with fastest adoption across hosts and servers, looking forward to it growing even more in the new year.

### 3. MCP Apps

This one is down right my alley, I was one of the pioneers and initial adopters of MCP-UI and love to see more hosts like Github Copilot and Google Antigravity and Kiro CLI adding support lately!

MCP apps have now become a fundamental part of the new agentic "operating system". With multi-surface **app entry points** (`_meta.ui.entrypoints`), MCP Apps can now live as **persistent side panels** beside your chat or even **global full-page views** launched straight from the host's layout and more display modes. this allows MCP Apps to become more deeply emmbeded into the Hosts UI beyond just a small iframe inline in the conversation.

![OpenAI MCP Extensions persistent sidebar entry point inside ChatGPT](/images/posts/tool-calling-was-just-the-warm-up-mcp-in-2027/sidebar-entrypoint.gif)

### 4. MCP Tasks & MCP Events (Breaking Out of Request → Response)

Okay, this is the part I'm most excited about and the rabbit hole I've been hacking on nonstop lately.

MCP so far was:

- Tool calls? **Request → Response.**
- Code Mode? Still **Request → Response.**
- Skills and MCP Apps? Still triggered inside a **Request → Response** turn.

**MCP Tasks** and **MCP Events** flip the model completely and enable trully proactive Agents over MCP:

- **MCP Tasks** (`SEP-1686` / `io.modelcontextprotocol/tasks`) fixes long-running work with a standardized "call-now, fetch-later" lifecycle (`working`, `input_required`, `completed`, `failed`, `cancelled`). No more holding an HTTP connection open for a 20-minute CI pipeline or inventing hacky `start_job` / `check_status` tools and praying the model polls them properly.
- **MCP Events** (`SEP-3415` / `io.modelcontextprotocol/events`, in [`modelcontextprotocol/ext-events`](https://github.com/modelcontextprotocol/ext-events)) fixes the even bigger limitation: **agents having zero initiative**.

Until now, an idle agent sat completely frozen until a human typed a prompt or until you wired up a dumb cron job that woke an LLM every five minutes just to burn tokens checking an empty inbox.

With MCP Events, servers advertise real event types via `events/list` (complete with filter schemas and cursors so nothing gets dropped on reconnect) and deliver them over **Webhooks**, **Push streams**, or **protocol-level Polling**.

I have gone all in on MCP events and I have created a few demos and it's actually become part of my daily development workflow.

First, a fun one that shows **MCP Apps + MCP Events** working together in a closed loop, with zero prompting from me once things kick off:

{% twitter 2125263736663683076 %}

And it gets even wilder once you wire multiple agents talking to each other:

{% twitter 2128917635429765132 %}

Jokes aside, this is the real use case that sold me: I now have my agents talking to each other and wired straight into **T3 Code** over MCP Events so they can watch my coding threads overnight while asleep. Nothing burns tokens polling an empty status check; The second a thread finishes, an MCP Event fires and wakes up an agent like Grok Bot to notify me or pick up the next step.

Pause and think about what just happenend in this flow: An event woke the right agent, the agent did the work, and an event notified the managing agent after it finished so it could review and move to the next task. All while I was asleep! (I lost of sleep in late 2025 during the great vibecoding wave, so my sleep is thankful MCP Events exist!)

![2025–2026 Request / Response vs. 2027 Async & Event-Driven](/images/posts/tool-calling-was-just-the-warm-up-mcp-in-2027/request-vs-events.jpg)

## The Future: Real-Time MCP & How Models Have Evolved

Up to this point, everything we've talked about, even MCP Events, still assumes a world of text, JSON, and discrete turns.

Meanwhile, the models themselves just leaped ahead again. With releases like **GPT-Live-1.2**, **OpenAI Skydive**, and **Gemini Live**, models can now understand live video and audio natively... not through clunky "take a screenshot, wait three seconds, reply" loops, but continuously in real time.

Voice is quickly becoming the new default interface. And the second models can natively see and hear, a whole new problem shows up: **how do we connect all of these live multimedia data sources to them?**

Here is what that looks like when I upgraded my F1 Race Engineer game from webhook events to a live real-time feed:

{% twitter 2137943791659073595 %}

I've been thinking a lot about writing an **MCP extension spec proposal** to standardize how agents negotiate and consume native audio and video streams.

But... It's not an easy problem, and I'm still not 100% sure it even belongs inside MCP! Protocols like **WebRTC** are mature, battle-tested, and *enormous*, with their own whole universe of quirks and edge cases. Wrapping that inside MCP is the question, let's see what the working groups think of the proposals, that's what the SEP process is for! (and btw there is some guidance now on how that work [here](https://voting.modelcontextprotocol.io))

Still, one thing is obvious: in 2027, almost every frontier model is going to follow suit with native audio and video capabilities, so the push to wire live multimedia streams straight into agents is only going to accelerate.

## Bold Predictions for MCP in 2027 (the Trilogy wrap up!)

We started this series watching 2025's best practices expire in under a year and showing that advice has an expiry date, including everything I just wrote here. Bookmark this post and come roast me on X in 12 months when half of these look obvious and the other half look completely wrong 😂

1. **The "tool count" debate disappears completely.** Between native client-side Tool Search, Code Mode, and the Progressive Disclosure Working Group shipping in the spec, nobody in 2027 will ask *"how many tools should my MCP server have?"* They'll ask *"how good are your schemas, your Skills, and your Events?"*
2. **Skills over MCP replaces most hardcoded workflow tools.** Hardcoded workflow tools stick around where strict compliance, auditing, or deterministic execution is non-negotiable. Everything else ships as clean primitives + live `SKILL.md` playbooks from the server.
3. **"MCP vs. CLI" ends in a boring truce.** Harnesses run local CLIs for your machine and remote OAuth-backed MCP servers for cloud/org tasks, sharing auth cleanly behind the scenes.
4. **Tasks + Events kick off the "Post Chat" era.** Most high value agent runs won't start with a human typing into a prompt box. They'll start with an MCP Event waking an idle agent doing long-running work via Tasks, rendering UI via MCP Apps when a human actually needs to step in.
5. **Real-time audio & video becomes the future of user interaction.** As native multimodal models like GPT-Live, and Gemini Live become the norm. An explosion of use cases and apps will emerge, agents will change drastically and the protocols and ways of working will need to adapt to this new era.

**One last hot take before we wrap:**

*"Why waste time on MCP? It might not even be needed soon, agents can do everything"*

**My take:** Standards are one of the few things that survive AI. Code can be written and rewritten by AI. But getting *humans* to agree on something... that's the hard part!

![MCP Evolution: 2025 → 2027](/images/posts/tool-calling-was-just-the-warm-up-mcp-in-2027/mcp-evolution-2025-2027.jpg)


Now this series is complete, take a look at the previous entries if you haven't already:

- **[2025 — Part 1: "MCP Isn't Dead, MCP Best Practices Are"](/mcp-isnt-dead-mcp-best-practices-are):** MCP servers were passive toolboxes compensating for eager clients.
- **[2026 — Part 2: "MCP Won! Now What? Designing MCP Servers in 2026"](/mcp-won-now-what-designing-mcp-servers-in-2026):** Tool Search and Code Mode turned MCP into a programmable API surface—and proved MCP won.
- **2027 (this post):** With **Auth, Skills, MCP Apps, Tasks, Events, Feedback loops, Real-Time, and `MCP + CLI`**, MCP stops being a wrapper over APIs and becomes the real operating layer for autonomous, ambient agents.


Thanks for sticking with the whole series! don't forget to like and subscribe (via mcp events)

What's your boldest bet for MCP in 2027? Come tell me on X at [@Infoxicador](https://x.com/Infoxicador) 👋
