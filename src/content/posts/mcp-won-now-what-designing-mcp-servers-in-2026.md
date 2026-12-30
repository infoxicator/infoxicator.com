---
title: "MCP Won! Now What? Designing MCP Servers in 2026"
excerpt: "Part 2 of the MCP Best Practices series: should MCP servers look like raw APIs again, do workflow tools still earn their place, and should Tool Search and Code Mode live in the client or the server?"
date: "2026-12-10"
tags:
  - AI
  - Agents
  - MCP
  - Tool-Design
readingTime: "8 min read"
coverImage: "/images/posts/mcp-won-now-what-designing-mcp-servers-in-2026/cover.jpg"
---

> This is Part 2 of the MCP Best Practices series based on my "AgntCon + MCP Japan talk on MCP tool design in the Code mode Era" Missed Part 1? Read ["MCP Isn't Dead, MCP Best Practices Are"](/mcp-isnt-dead-mcp-best-practices-are) first.

Welcome to 2026! In my previous post, we saw how throughout 2025 MCP best practices had to evolve to adapt to the limitations of clients. That's why Code Mode and Tool Search became such huge unlocks for MCP and helped put the "MCP is dead" debate to rest.

Now the big questions in 2026 have shifted: should MCP servers just look like raw APIs again, or do workflow tools still earn their place? And should Tool Search and Code Mode be solved by the client... or by the server?

Let's dive in! 🤿

## First: "MCP isn't dead"!

Oh boy... _how_ fast the narrative flipped, because it wasn't just one thing. It was a complete shift in both **sentiment** and **numbers!**

![Call an ambulance! but not for me!](/images/posts/mcp-won-now-what-designing-mcp-servers-in-2026/call-an-ambulance.png)

On the sentiment side, even some of MCP's loudest 2025 skeptics changed their minds once Tool Search and Code Mode landed.

Mario [@badlogicgames](https://x.com/badlogicgames) and Armin [@mitsuhiko](https://x.com/mitsuhiko) from Pi, their site literally used to have a proud declaration that Pi did _not_ support MCP. Then in September 2026, Earendil published ["You Said No MCP!"](https://earendil.com/posts/you-said-no-mcp/), explaining why they brought MCP straight into Pi's core. With deferred tool loading and a JavaScript Code Mode sandbox, the context-bloat problems they hated in 2025 were no longer dealbreakers.

And late 2026 someone nominated Peter Steinberger [@steipete](https://x.com/steipete) as the "MCP hater" for a debate and, he shut it down himself:

{% twitter 2127518999961559512 %}

By the way, this wasn't just Twitter vibes flipping. All throughout 2026, real production adoption charts started going vertical across companies like [@resend](https://x.com/resend), [@vercel](https://x.com/vercel), [@NotionHQ](https://x.com/NotionHQ), and plenty of others, culminating in MCP co-creator David Soria Parra [@dsp_](https://x.com/dsp_) from [@AnthropicAI](https://x.com/AnthropicAI) dropping this milestone:

{% twitter 2128564366324691392 %}

Five billion tool calls. In a _single week_. Not exactly the vital signs of a dead protocol!

Okay... so MCP is very much alive. Now comes the harder question: even the Pi team pointed out that many servers out there are _still_ built for 2025's eager harnesses, trying to squeeze text blobs into a tiny context window, when modern MCP should look _"much closer to an OpenAPI spec with intelligent tool discovery"_ and return structured data.

Which brings us straight to the first big debate of 2026...

## So should MCP servers look more like APIs again?

Thanks to tool search, MCP server authors don't have to worry about the number of tools their servers expose. Clients can search, compose, and write code against them. So wouldn't it make sense to expose all your APIs over MCP again? Are we right back to converting OpenAPI specs into MCP?

![(Somewhere, Jeremiah Lowin just felt a disturbance in the Force 😂)](/images/posts/mcp-won-now-what-designing-mcp-servers-in-2026/openapi-to-mcp-again.png)

Max Stoiber [@mxstbr](https://x.com/mxstbr) from [@OpenAI](https://x.com/OpenAI) makes the case for that direction:

{% twitter 2092630315831541817 %}

And here's his concrete example: one `overdue_invoices_workflow` tool vs. raw billing and user APIs:

{% twitter 2092631190134247917 %}

**"Agents will figure it out!"** ... famous last words 😅

Jokes aside, he has a real point. Good primitives can serve tasks nobody anticipated when building the server. The agent can combine billing data and customer info differently for different requests without you shipping a new workflow tool for every variation. When the work is exploratory, freezing one process into a tool removes the exact flexibility the user needs.

**But composition and company knowledge are different problems!**

An agent can figure out how to fetch overdue invoices. Your team's policy for contacting customers still has to come from somewhere. Which accounts require review? What actually counts as overdue? Is drafting an email enough, or does sending it need approval?

Code Mode makes a chain cheaper to run. It doesn't establish the business rules for that chain. **Tools ≠ policy.**

I had a similar thought way back in 2025 after codemode was released, so I knew this debate was comming and I had things to say:

{% twitter 1998772219883762108 %}

So I actually pushed back on Max in the replies on this exact point: sure, Code Mode is way more token-efficient than chaining individual tool calls, _but_ a workflow tool is still a single call where the model doesn't have to figure out each step or guess which API to hit.

To his credit, Max agreed, if a workflow already exists as a tool, it's probably more efficient to run it that way. His counter is the real catch: no MCP server will ever encode every workflow users end up wanting, so exposing clean entities and resources gives agents the flexibility to cover the long tail.

Where I still lean toward workflows is **tracing, auditing, and determinism**. When business logic _has_ to happen in an exact sequence: think finance, compliance, or high-stakes ops, you don't want an agent hitting random endpoints until something works.

**So is exposing your REST APIs over MCP not an anti-pattern anymore?**

Exposing granular primitives isn't the anti-pattern anymore. Exposing them with zero thought for **Agent Experience** still is. Most devs aren't great at designing tools yet, and whether you ship raw primitives, workflow tools, or both, good descriptions, predictable parameters, and clear schemas still decide whether the agent succeeds or goes on a random walk.

I still see room for both workflow tools and granular tools. It depends on the task and the knowledge the system needs to hold onto + tool descriptions and parameters tweaked for the models to be more efficient could also win.

## Only Two Tools? Search and Execute!

Now this is where the debate gets spicy. After Matt Carey [@mattzcarey](https://x.com/mattzcarey) from [@Cloudflare](https://x.com/Cloudflare) released his implementation of Code Mode, he showcased a server exposing just two tools: _search and execute_, one to find operations backed by the OpenAPI spec, and another to write code and make the call. And just like that, **"Server-Side Code Mode"** was born.

A few companies started copying the pattern, so Max from OpenAI stepped in (again 😅) to question whether this should be the default:

{% twitter 2093003978833277344 %}

The real debate here is **Client-Side Code Mode** where harnesses like Claude or Codex run their own native search and execute over granular tools. Versus **Server-Side Code Mode**, where servers like Cloudflare or Atlassian hide everything behind their own two tools.

The problem, as Max puts it, is forcing the model through _"two routers, one of which is not fine-tuned to how the models behave."_ Taken to the extreme, the model ends up using its own search tool to find your server's search tool, and its own execute tool to call your server's execute tool. Code Mode inception!

![using the client's search tool to find the servers search tool = inception](/images/posts/mcp-won-now-what-designing-mcp-servers-in-2026/code-mode-inception.png)

Also, a capable client can give you one discovery layer across _all_ connected servers, plus one place for inspection and approval controls. And real tasks rarely stay inside one product. Try pulling an issue from Sentry and updating a Worker in Cloudflare when each server traps execution inside its own isolated execute tool.

[Sam Morrow's client experiments](https://sam-morrow.com/blog/progressive-discovery-in-mcp-part-1) point in this same direction: routing different discovery and execution strategies through one shared harness so the client stays in control.

![client side code mode vs server side codemode](/images/posts/mcp-won-now-what-designing-mcp-servers-in-2026/client-vs-server-code-mode.jpg)

In theory, client-side ownership wins. In practice... welcome to 2026 MCP clients:

{% twitter 2093039271708090750 %}

Pretty strong words from David [@zeeg](https://x.com/zeeg), but he's been doing this for a while and knows what he's talking about: the Sentry MCP is easily one of the best out there!

And it's not just vibes. Kaspars Dancis [@KasparsDancis](https://x.com/KasparsDancis), founder of Whimsical, ran actual evals comparing his server-side Code Mode against the native implementations in Claude Code and Codex:

{% twitter 2127629587957911673 %}

That's the real tension for server authors right now. You can't fix every host, and if your product has hundreds of operations, you still need it to work on weaker clients today. Server-side search and execute protects those clients, and gives you control over ranking and product-specific steering; while keeping a few high-frequency tools directly visible can bridge the gap.

**My take:** treat server-side search and execute as a **compatibility mode** for clients that need it, not the one true default. Where the host already does good discovery and composition, expose clean tools and let the host **"figure it out."**

Hopefully we won't have to juggle these workarounds forever: there's already an MCP SEP charter led by the [Progressive Disclosure Working Group](https://modelcontextprotocol.io/community/working-groups/progressive-disclosure.md) to standardise progressive discovery and annotations in the protocol itself. Stay tuned for when that lands in the next spec.

### Conclusion: The 2026 Playbook (For Now)

Across 2025 and 2026, MCP server authors have had to keep adapting mostly compensate for the discrepancies and lack of reliable support from clients. But... Certain patterns and constraints remain, regardless of if we move this to the client or the server. And as always it depends:

- **For known, repeatable, or policy-heavy workflows:** Still ship a workflow tool or pair your granular tools with **Skills over MCP** to teach the agent your business rules without freezing every variation in code (more of that in part 3 😉)
- **For open-ended, exploratory tasks:** Stop artificially shrinking your surface area. Give the agent clean, well-designed primitives and let it figure it out.
- **For patchy or unpredictable clients:** Offer a **compatibility mode** (like a compact core + a server-side search/execute fallback behind a query param or endpoint) while we wait for proper progressive discovery to land in the protocol itself.

![the 2026 design playbook](/images/posts/mcp-won-now-what-designing-mcp-servers-in-2026/2026-mcp-design-playbook.jpg)

Who knows which of this advice will even survive another few months.

See you in Part 3: [**"Tool Calling Was Just the Warm-Up: MCP in 2027"**](/tool-calling-was-just-the-warm-up-mcp-in-2027) 👋

Find me on X at [@Infoxicador](https://x.com/Infoxicador).
