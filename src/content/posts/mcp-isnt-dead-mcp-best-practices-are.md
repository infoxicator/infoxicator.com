---
title: "MCP Isn't Dead, MCP Best Practices Are"
excerpt: "Part 1 of the MCP Best Practices series traces how tool search and Code Mode changed the advice for designing MCP servers."
date: "2026-12-08"
tags:
  - AI
  - Agents
  - MCP
  - Tool-Design
readingTime: "7 min read"
coverImage: "/images/posts/mcp-isnt-dead-mcp-best-practices-are/cover.jpg"
---

<blockquote>This is post series is an adaptation of my "AgntCon + MCP Japan talk on MCP tool design in the Codemode Era"</blockquote>

<h2>Welcome to 2025! </h2>

<p>the advice for building an MCP server sounded very convincing: expose fewer tools, curate aggressively, and give the agent complete workflows instead of too many tools... but then tool search and Code Mode era arrived and those best practices became obsolete? or did they? </p>

<p>In this post series, I am going to explore how MCP Best practices evolved from "MCP is dead in 2025!" to "the agents will figure it out, just give them the tools in 2026"... to what's next in 2027.</p>

<p>Let's do it! 💪</p>

<h3>Early 2025... Everyone gets an MCP server!</h3>

<p>The first wave of MCP felt like a race, everyone and their grandmother built and deployed their MCP servers to prod, in part thanks to the The <a href="https://modelcontextprotocol.io/specification/2025-03-26/changelog">March 2025 specification revision</a> that introduced Streamable HTTP and an authorization. MCP's popularity was at it's highest and every product team on earth came to the same conclusion: make an MCP server for your product or be left behind.</p>

<figure>
  <a href="/images/posts/mcp-isnt-dead-mcp-best-practices-are/everyone-gets-an-mcp-server.png" target="_blank"><img src="/images/posts/mcp-isnt-dead-mcp-best-practices-are/everyone-gets-an-mcp-server.png" width="620" height="465" alt="Oprah Winfrey gesturing to her audience in the “Everyone gets an MCP server” meme." loading="lazy"></a>
  <figcaption>Everyone gets an MCP server. </figcaption>
</figure>

<p>But developers didn't know how to build proper servers so they leaned on "generators" to get their servers built quickly and satisfy their company's "AI strategy" and feel relevant. </p>

<p>Already have a REST API? Great. Convert every endpoint into a tool!</p>

<p>Already have an OpenAPI spec? Cool, Generate the whole thing in one click:</p>

<figure>
  <a href="/images/posts/mcp-isnt-dead-mcp-best-practices-are/fastmcp-openapi-converter.jpg" target="_blank"><img src="/images/posts/mcp-isnt-dead-mcp-best-practices-are/fastmcp-openapi-converter.jpg" width="1552" height="958" alt="FastMCP documentation for generating an MCP server from an OpenAPI specification." loading="lazy"></a>
  <figcaption>FastMCP's OpenAPI converter, shown in the talk as an example of generating MCP tools from an existing API. To be Fair I was also guilty of publishing one of these generators at Postman, but like these there were 100s others</figcaption>
</figure>

<p>From the MCP builders perspective, this was great!  and a large catalog of tools was rewarded because it showcased that all your product capabilities were now available to agents.</p>

<p>Tick the box. AI strategy is sorted! ✔️</p>

<p>But then the agent connected to those servers... 💥</p>

<h3>The context bill arrives before the work starts</h3>

<p>Every tool's name, description, and input schema got into the model's working context before it has even seen the user's prompt. Your agent became dumber, or wouldn't even start.</p>

<figure>
  <a href="/images/posts/mcp-isnt-dead-mcp-best-practices-are/mcp-context-window.jpg" target="_blank"><img src="/images/posts/mcp-isnt-dead-mcp-best-practices-are/mcp-context-window.jpg" width="1999" height="488" alt="Anthropic illustration of MCP tool definitions taking up the context window before a task begins." loading="lazy"></a>
  <figcaption>Anthropic's showcase of how MCP servers context window is filled by just connecting one server </figcaption>
</figure>

<p>In <a href="https://www.anthropic.com/engineering/advanced-tool-use">Anthropic's advanced tool use example</a>, five servers exposed 58 tools with approximately 55,000 tokens of definitions. That was one illustrative setup, rather than an average for every MCP server, but it makes the cost visible.</p>

<blockquote>We quickly learned as an industry that More tools !== better MCP Servers</blockquote>

<p>And the problem goes beyond how many tokens you can fit in the context window.</p>

<p>The model became a tool orchestrator and every call and result had to traverse the context window, making this problem even worse... </p>

<figure>
  <a href="/images/posts/mcp-isnt-dead-mcp-best-practices-are/mario-zechner-blog-post.jpg" target="_blank"><img src="/images/posts/mcp-isnt-dead-mcp-best-practices-are/mario-zechner-blog-post.jpg" width="1464" height="706" alt="Screenshot of Mario Zechner’s blog post about whether you need MCP." loading="lazy"></a>
  <figcaption>blog post from Mario Zechner</figcaption>
</figure>

<p>This is also where all the "<strong>MCP is dead, just give the agent a CLI</strong>" takes started showing up on X. Theo, Peter Steinberger, Armin and Mario from Pi (<a href="https://mariozechner.at/posts/2025-11-02-what-if-you-dont-need-mcp/?googsrc=ai-uk">fire started with this blog post from Mario</a>) all raised their concerns about MCP.  And they weren't wrong about the pain, burning half your context window before the agent even reads the prompt <strong><em>did</em></strong><strong> suck</strong>. They just blamed the protocol instead of how we were designing tools, so enter:</p>

<h3>The first correction of late 2025: design for the agent</h3>

<p>I had the privilege to watch Jeremiah Lowin live at AI Engineer Code summit in NYC where he made his argument: <a href="https://jlowin.dev/blog/stop-converting-rest-apis-to-mcp">Stop Converting Your REST APIs to MCP</a>.</p>

<p>Funny detail is that Jeremiah built FastMCP's OpenAPI converter. This criticism came from someone who understood why this was an "anti-pattern"</p>

<figure>
  <a href="/images/posts/mcp-isnt-dead-mcp-best-practices-are/jeremiah-lowin-talk.png" target="_blank"><img src="/images/posts/mcp-isnt-dead-mcp-best-practices-are/jeremiah-lowin-talk.png" width="515" height="388" alt="Slide from Jeremiah Lowin’s talk, Your MCP Server Is Bad." loading="lazy"></a>
  <figcaption>Jeremiah Lowin's talk, Your MCP Server Is Bad, which helped frame the first correction in MCP tool design.</figcaption>
</figure>

<p>His talk leads to a useful design lens: <strong>an MCP server is an interface for an agent.</strong></p>

<p>We already care about user experience. We should care about the experience of a consumer that can misunderstand instructions and has a limited working context too.</p>

<p>The practical rules that shaped the best practices of the first correction in <a href="https://ai.engineer/talks/96G7FLab8xc-your-mcp-server-is-bad-you-should">Jeremiah's talk</a> were:</p>

<ul>
  <li><strong>Outcomes over operations.</strong> Give common tasks a clear entry point.</li>
  <li><strong>Flatten arguments.</strong> Keep the input the agent must construct easy to understand.</li>
  <li><strong>Treat instructions and errors as context.</strong> Explain how to use the tool and how to recover.</li>
  <li><strong>Respect the token budget.</strong> Return the information the task needs.</li>
  <li><strong>Curate ruthlessly.</strong> Every visible tool should earn its place.</li>
</ul>

<p>Small catalogs, often around five to fifteen tools, became a useful starting point. Rough warnings about fifty visible tools also circulated. Those were recommendations for the clients of the time, rather than strictly enforced budgets.</p>

<p>One response was to offer different toolsets so users could choose a smaller surface for a particular task.</p>

<figure>
  <a href="/images/posts/mcp-isnt-dead-mcp-best-practices-are/postman-toolsets.jpg" target="_blank"><img src="/images/posts/mcp-isnt-dead-mcp-best-practices-are/postman-toolsets.jpg" width="2044" height="1342" alt="Diagram showing Postman’s Minimal, Code, Full, and Learn toolsets." loading="lazy"></a>
  <figcaption>Postman toolsets from the deck: Minimal, Code, Full, and Learn offer different surfaces for different tasks.</figcaption>
</figure>

<p><br></p>

<h3>Workflow tools are a good idea too!</h3>

<p>This let to the raise of "Workflow tools" that helped with number of tool reductions and it also helped with the number of decisions the agent had to prevent any intermediate steps entering the context window.</p>

<p>Here's a concrete example of a workflow tool in this <a href="https://reshapr.io/blog/reshapr-vs-official-github-mcp/">reShapr's comparison with the official GitHub MCP server</a>.</p>

<p>Going the primitive route took one list call plus three follow-up calls per pull request. That is 31 agent-facing calls in total. A purpose-built workflow tool exposed that exact same task as one action.</p>

<figure>
  <a href="/images/posts/mcp-isnt-dead-mcp-best-practices-are/workflow-tools-comparison.jpg" target="_blank"><img src="/images/posts/mcp-isnt-dead-mcp-best-practices-are/workflow-tools-comparison.jpg" width="1980" height="1276" alt="reShapr comparison showing 31 GitHub MCP tool calls versus one workflow tool call." loading="lazy"></a>
  <figcaption>reShapr's comparison: a GitHub workflow with 31 agent-facing tool calls becomes one action.</figcaption>
</figure>

<p><br></p>

<blockquote>These best practices carried an assumption: an eager client! so <strong>the server was compensating for the client, and the cost was making your servers dumb! </strong></blockquote>

<h2><strong>Then Code Mode and Tool Search Appeared!</strong></h2>

<figure>
  <a href="/images/posts/mcp-isnt-dead-mcp-best-practices-are/wild-code-mode.png" target="_blank"><img src="/images/posts/mcp-isnt-dead-mcp-best-practices-are/wild-code-mode.png" width="511" height="500" alt="Pokémon-style “Wild Code Mode appeared!” meme." loading="lazy"></a>
  <figcaption>Wild Code Mode appeared! </figcaption>
</figure>

<h3>Tool search changed discovery</h3>

<p>Tool search lets the client retrieve relevant tool definitions on demand. The full catalog can remain available while the model initially sees a much smaller working set.</p>

<p>Anthropic reported an 85% reduction in token usage in its <a href="https://www.anthropic.com/engineering/advanced-tool-use">Tool Search Tool comparison</a>.</p>

<figure>
  <a href="/images/posts/mcp-isnt-dead-mcp-best-practices-are/tool-search-context.jpg" target="_blank"><img src="/images/posts/mcp-isnt-dead-mcp-best-practices-are/tool-search-context.jpg" width="1999" height="1125" alt="Anthropic comparison of token use with and without the Tool Search Tool." loading="lazy"></a>
  <figcaption>Anthropic's context comparison for traditional tool loading and tool search. The figures describe its example setup.</figcaption>
</figure>

<p>There is still a cost: search adds a step, and the quality of the results matters. A small set of frequently used tools may need very little discovery machinery.</p>

<p>But a catalog with hundreds of capabilities no longer has to mean hundreds of definitions in the initial prompt and blowing the context window upfront. That weakens the argument for shrinking a product's entire capability surface to fit an eager client.</p>

<h3>Code Mode changed iteration</h3>

<p>Introduced by Cloudflare in this goated blogpost from Sunil and Kenton: <a href="https://blog.cloudflare.com/code-mode/">Code Mode: the better way to use MCP</a>. Code Mode addresses what happens after the agent finds the operations it needs.</p>

<p>Instead of the agent calling tools one by one and stuffing every raw response back into its context window, the model writes a small program that calls the tools for it. An execution environment handles the loops, conditions, and data transformations, and only hands back the final result the model actually needs.</p>

<p>Think about asking an agent to fetch hundreds of issues and count their labels. A script can paginate, crunch the numbers, and return a tiny table. The model just needs the table to answer the question, not how it was created, and keeping intermediate results out of the context window.</p>

<figure>
  <a href="/images/posts/mcp-isnt-dead-mcp-best-practices-are/code-mode-execution.jpg" target="_blank"><img src="/images/posts/mcp-isnt-dead-mcp-best-practices-are/code-mode-execution.jpg" width="1430" height="1406" alt="Diagram comparing direct model tool calls with execution inside Code Mode." loading="lazy"></a>
  <figcaption>Direct tool calling versus Code Mode: intermediate calls and results stay in the execution environment, and the model receives the computed output. Diagram source: Cloudflare's Code Mode article.</figcaption>
</figure>

<p>Anthropic also showcased the power of codemode combined with toolsearch in this <a href="https://www.anthropic.com/engineering/code-execution-with-mcp">Google Drive and Salesforce example</a>, discovering tools as code and executing the workflow reduced token usage from 150,000 to 2,000. The article reports a 98.7% reduction for that example.</p>

<p>Later, Matt Carey took it a step further by publishing Cloudflare's <a href="https://blog.cloudflare.com/code-mode-mcp/">server-side implementation</a> that exposes over 2,500 API endpoints through two tools, search and execute, with an initial tool surface of roughly 1,000 tokens. So and "Server Side Code Mode" was born.</p>

<p>We went from debating whether 15 tools was already pushing your luck, to exposing 2,500 endpoints behind <strong><em>two</em></strong> <strong>tools</strong> and letting the agent rip code against them. </p>

<figure>
  <a href="/images/posts/mcp-isnt-dead-mcp-best-practices-are/cloudflare-token-comparison.jpg" target="_blank"><img src="/images/posts/mcp-isnt-dead-mcp-best-practices-are/cloudflare-token-comparison.jpg" width="1430" height="358" alt="Cloudflare comparison of API and MCP schema sizes with the Code Mode tool surface." loading="lazy"></a>
  <figcaption>Cloudflare's comparison of API and MCP schema sizes with the approximately 1,000-token Code Mode surface.</figcaption>
</figure>

<p>Another cool example I found from <a href="https://sam-morrow.com/blog/progressive-discovery-in-mcp-part-4">Sam Morrow's progressive discovery series</a>: nine paginated calls collected 876 GitHub issues inside the sandbox. Roughly 5 MB of input became about 1 KB of label-distribution output.</p>

<figure>
  <a href="/images/posts/mcp-isnt-dead-mcp-best-practices-are/github-label-distribution.jpg" target="_blank"><img src="/images/posts/mcp-isnt-dead-mcp-best-practices-are/github-label-distribution.jpg" width="1199" height="490" alt="Compact label distribution for a set of GitHub issues." loading="lazy"></a>
  <figcaption>The compact label distribution from Sam Morrow's GitHub issue reduction example.</figcaption>
</figure>

<h3>Conclusion: Advice has an expiry date!</h3>

<p>Tool Search solves the discovery cost and Code Mode solves the iteration and intermediate context cost, Together, they break the core assumptions of that late 2025's MCP playbook: keeping your tool count tiny and hand crafting workflows for every task isn't a hard requirement that will make your server bad if you don't do it.</p>

<p>so is the advice and best practices of late 2025 still valid?</p>

<p>Does that mean we throw out everything we learned and go straight back to one-click OpenAPI-to-MCP dumps?</p>

<p>Maybe, maybe not. Some of that 2025 advice really did expire... and some of it matters <strong><em>more</em></strong> than ever in a Code Mode world.</p>

<p>So which best practices are dead, which ones survived, and how are people building MCP servers in 2026?</p>

<p>See you in Part 2: <a href="/just-give-them-the-tools-designing-mcp-servers-in-2026">"Just Give Them the Tools": Designing MCP Servers in 2026</a> 👋</p>
