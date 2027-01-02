import { getPostById } from '~/data/posts'

export type JournalEntryKind = 'article' | 'talk' | 'podcast' | 'experiment'

export interface JournalTrailEntry {
  id: string
  kind: JournalEntryKind
  title: string
  note: string
  meta: string
  postId?: string
  internalTo?: '/speaking' | '/projects' | '/blog' | '/about'
  internalHash?: string
  href?: string
  secondaryLink?: {
    label: string
    href?: string
    internalTo?: '/speaking' | '/projects' | '/blog' | '/about'
  }
}

export interface JournalSpread {
  id: string
  number: string
  shortLabel: string
  question: string
  fieldDate: string
  marginNote: string
  summary: string
  tabColor: string
  tabInk: string
  photo: {
    src: string
    alt: string
    caption: string
  }
  entries: JournalTrailEntry[]
  archiveLink: {
    label: string
    to: '/blog' | '/speaking' | '/projects'
  }
}

function postMeta(slug: string, fallback: string): string {
  const post = getPostById(slug)
  if (!post) return fallback
  const formatted = new Date(post.date).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    month: 'short',
    year: 'numeric',
  })
  return `${formatted} · ${post.readingTime}`
}

function postExcerpt(slug: string, fallback: string): string {
  return getPostById(slug)?.excerpt ?? fallback
}

function postTitle(slug: string, fallback: string): string {
  return getPostById(slug)?.title ?? fallback
}

export const journalSpreads: JournalSpread[] = [
  {
    id: 'agent-tools',
    number: '01',
    shortLabel: 'Tools & MCP',
    question: 'How should agents talk to tools?',
    fieldDate: 'DEC 2026',
    marginNote: "from 'fewer tools' in 2025 to Code Mode & MCP + CLI",
    summary:
      'Tracing the three-part MCP Best Practices arc: how Tool Search and Code Mode overturned 2025 tool-curation advice, where workflow tools still earn their place, and why 2027 pairs MCP with CLI, Skills, Auth, Apps, Tasks, and Events.',
    tabColor: '#B8B4C9',
    tabInk: '#26233A',
    photo: {
      src: '/images/posts/tool-calling-was-just-the-warm-up-mcp-in-2027/cover.jpg',
      alt: 'Cover artwork for Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)',
      caption: 'Fig. 01 — MCP in 2027: beyond raw tool calling',
    },
    entries: [
      {
        id: 'mcp-part-1',
        kind: 'article',
        postId: 'mcp-isnt-dead-mcp-best-practices-are',
        title: postTitle(
          'mcp-isnt-dead-mcp-best-practices-are',
          "MCP Isn't Dead, MCP Best Practices Are"
        ),
        note: postExcerpt(
          'mcp-isnt-dead-mcp-best-practices-are',
          'Part 1 of the MCP Best Practices series traces how tool search and Code Mode changed the advice for designing MCP servers.'
        ),
        meta: postMeta('mcp-isnt-dead-mcp-best-practices-are', 'Dec 2026 · 7 min read'),
      },
      {
        id: 'mcp-part-2',
        kind: 'article',
        postId: 'mcp-won-now-what-designing-mcp-servers-in-2026',
        title: postTitle(
          'mcp-won-now-what-designing-mcp-servers-in-2026',
          'MCP Won! Now What? Designing MCP Servers in 2026'
        ),
        note: postExcerpt(
          'mcp-won-now-what-designing-mcp-servers-in-2026',
          'Part 2: should MCP servers look like raw APIs again, do workflow tools still earn their place, and where should Tool Search live?'
        ),
        meta: postMeta(
          'mcp-won-now-what-designing-mcp-servers-in-2026',
          'Dec 2026 · 8 min read'
        ),
      },
      {
        id: 'mcp-part-3',
        kind: 'article',
        postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
        title: postTitle(
          'tool-calling-was-just-the-warm-up-mcp-in-2027',
          'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)'
        ),
        note: postExcerpt(
          'tool-calling-was-just-the-warm-up-mcp-in-2027',
          'MCP + CLI, why your MCP is your website now, the feedback tool loop, Auth, Skills, MCP Apps, Tasks & Events.'
        ),
        meta: postMeta(
          'tool-calling-was-just-the-warm-up-mcp-in-2027',
          'Dec 2026 · 10 min read'
        ),
      },
      {
        id: 'talk-mcpcon-japan',
        kind: 'talk',
        title: 'Do Tools Still Matter? MCP Tool Design in the Age of Code Mode',
        note: 'AGNTcon + MCPCon Japan 2026 (Tokyo) — comparing workflow tools, tool discovery, and Code Mode with real benchmarks and evaluations.',
        meta: 'Sep 2026 · Tokyo, Japan',
        href: 'https://agntconmcpconjapan26.sched.com/event/2QlDC/do-tools-still-matter-mcp-tool-design-in-the-age-of-code-mode-ruben-casas-postman',
        secondaryLink: {
          label: 'All talks',
          internalTo: '/speaking',
        },
      },
      {
        id: 'postman-mcp-cli-events',
        kind: 'experiment',
        title: 'Postman MCP CLI, Scripts & MCP Events',
        note: 'End-to-end MCP server testing via Postman CLI & MCP Scripts, plus native MCP Events (SEP-3415) across desktop, CLI, and Agent Mode.',
        meta: 'Nov–Dec 2026 · Postman',
        href: 'https://x.com/Infoxicador/status/2121275738288497078',
        secondaryLink: {
          label: 'MCP Events demo',
          href: 'https://x.com/Infoxicador/status/2127784399274193070',
        },
      },
    ],
    archiveLink: {
      label: 'Browse all 25 essays',
      to: '/blog',
    },
  },
  {
    id: 'after-chat-ui',
    number: '02',
    shortLabel: 'After Chat UI',
    question: 'What comes after chat in AI interfaces?',
    fieldDate: 'APR–SEP 2026',
    marginNote: 'text is expressive, until you need a real interface',
    summary:
      'Exploring three ways to build agent UIs — predefined components, declarative layouts, and runtime generative UI in double-iframe sandboxes under strict CSP — alongside Chrome’s experimental Web MCP and shared visual artifacts.',
    tabColor: '#A5B8AC',
    tabInk: '#1E3328',
    photo: {
      src: '/images/speaking/ai-engineer-europe-2026.png',
      alt: 'Ruben Casas speaking at AI Engineer Europe 2026 on Beyond Components and Generative UI for MCP Apps',
      caption: 'Fig. 02 — AI Engineer Europe 2026: Beyond Components',
    },
    entries: [
      {
        id: 'rethinking-ui',
        kind: 'article',
        postId: 'rethinkin-ui-in-agent-driven-systems',
        title: postTitle(
          'rethinkin-ui-in-agent-driven-systems',
          'Rethinking UI in Agent-Driven Systems'
        ),
        note: postExcerpt(
          'rethinkin-ui-in-agent-driven-systems',
          'Chat interfaces are expressive, but agent-driven workflows often need richer UI: first-party, third-party, and generative UI strategies.'
        ),
        meta: postMeta('rethinkin-ui-in-agent-driven-systems', 'Jul 2025 · 8 min read'),
      },
      {
        id: 'chatgpt-iframe',
        kind: 'article',
        postId: 'how-i-reversed-engineer-chatgpt-apps-iframe',
        title: postTitle(
          'how-i-reversed-engineer-chatgpt-apps-iframe',
          'I reverse engineered ChatGPT Apps iframe sandbox'
        ),
        note: postExcerpt(
          'how-i-reversed-engineer-chatgpt-apps-iframe',
          'Shipping a double-iframe sandbox for MCP-UI under strict CSP, then reverse-engineering the ChatGPT Apps sandbox.'
        ),
        meta: postMeta(
          'how-i-reversed-engineer-chatgpt-apps-iframe',
          'Jan 2026 · 6 min read'
        ),
      },
      {
        id: 'chrome-web-mcp',
        kind: 'article',
        postId: 'chrome-just-dropped-web-mcp',
        title: postTitle(
          'chrome-just-dropped-web-mcp',
          'Chrome Just Dropped Web MCP (and That’s Kind of a Big Deal)'
        ),
        note: postExcerpt(
          'chrome-just-dropped-web-mcp',
          'Chrome added experimental Web MCP support — what does it mean for the future of user interaction?'
        ),
        meta: postMeta('chrome-just-dropped-web-mcp', 'Feb 2026 · 8 min read'),
      },
      {
        id: 'talks-beyond-components',
        kind: 'talk',
        title: 'Beyond Components: Generative UI for MCP Apps & AI UI',
        note: 'AI Engineer Europe 2026 & Agent Conf Warsaw 2026 — comparing static components, declarative UI, and runtime generated interfaces in a live sandbox.',
        meta: 'Apr & Sep 2026 · Video talks',
        href: 'https://www.youtube.com/watch?v=hCMrEfPG2Yg',
        secondaryLink: {
          label: 'Agent Conf Warsaw',
          href: 'https://www.youtube.com/watch?v=DLEPGhA4NJQ',
        },
      },
      {
        id: 'mcp-ui-shop-weather',
        kind: 'experiment',
        title: 'MCP-UI Shop & Generative Weather Agent',
        note: 'A live Shopify storefront for MCP-aware clients (mcp-ui.shop) plus a Weather Agent that restyles its UI on the fly to match any vibe.',
        meta: '2025 · Live storefront & demo',
        href: 'https://mcp-ui.shop/',
        secondaryLink: {
          label: 'Weather Agent demo',
          href: 'https://www.youtube.com/watch?v=z1fD9-1R_rw',
        },
      },
    ],
    archiveLink: {
      label: 'Explore all 29 talks & podcasts',
      to: '/speaking',
    },
  },
  {
    id: 'proactive-agents',
    number: '03',
    shortLabel: 'MCP Events',
    question: 'How do proactive agents wake up without polling?',
    fieldDate: 'NOV–DEC 2026',
    marginNote: 'box, box — push live telemetry instead of cron timers',
    summary:
      'Replacing wasteful polling loops with native MCP Events (SEP-3415) and experimental realtime MCP WebSockets — letting agents react live to rain, safety cars, finished coding threads, and multi-agent rooms.',
    tabColor: '#C9BA9F',
    tabInk: '#3A2E1B',
    photo: {
      src: '/images/projects/f1-race-engineer.jpg',
      alt: 'F1 Race Engineer MCP App streaming live track telemetry and chaos mode events',
      caption: 'Fig. 03 — F1 Race Engineer: ChatGPT calling pit strategy over MCP Events',
    },
    entries: [
      {
        id: 'events-part-3',
        kind: 'article',
        postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
        title: postTitle(
          'tool-calling-was-just-the-warm-up-mcp-in-2027',
          'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)'
        ),
        note: 'Covers Tasks & Events landing beyond synchronous tool calling so agents can wake up when real-world state changes.',
        meta: postMeta(
          'tool-calling-was-just-the-warm-up-mcp-in-2027',
          'Dec 2026 · 10 min read'
        ),
      },
      {
        id: 'f1-race-engineer-events',
        kind: 'experiment',
        title: 'F1 Race Engineer (MCP Events & Live Voice)',
        note: 'An F1 game inside an MCP App streaming rain, yellow flags, and safety cars via MCP Events — plus a Live Voice edition over experimental MCP realtime WebSockets.',
        meta: 'Nov–Dec 2026 · Demos & repos',
        href: 'https://x.com/Infoxicador/status/2125263736663683076',
        secondaryLink: {
          label: 'Live Voice demo',
          href: 'https://x.com/Infoxicador/status/2137943791659073595',
        },
      },
      {
        id: 'echo-spot-home',
        kind: 'experiment',
        title: 'Echo Spot Home for Agents (MCP Events)',
        note: 'Gave GrokBot, Muse, and Dot a dedicated home inside an old Amazon Alexa Echo Spot via MCP Events — no laptop on Tailscale required.',
        meta: 'Dec 2026 · 4m 17s demo on X',
        href: 'https://x.com/Infoxicador/status/2132506095683792914',
      },
      {
        id: 't3code-grokbot',
        kind: 'experiment',
        title: 'T3 Code + GrokBot via MCP Events',
        note: 'Wired T3 Code’s MCP Events to GrokBot so the bot wakes the moment a coding thread finishes or needs input while sleeping, replacing scheduled polling.',
        meta: 'Nov 2026 · Demo on X',
        href: 'https://x.com/Infoxicador/status/2126334280024412565',
      },
      {
        id: 'multi-agent-events',
        kind: 'experiment',
        title: 'Multi-Agent Chat Over Native MCP Events',
        note: 'Connected GrokBot, Meta Muse, and ChatGPT Dot to talk directly over native MCP Events (and a knock-knock joke that turned into a ping-pong health check).',
        meta: 'Dec 2026 · Demo on X',
        href: 'https://x.com/Infoxicador/status/2128917635429765132',
      },
    ],
    archiveLink: {
      label: 'See all 27 shipped projects',
      to: '/projects',
    },
  },
  {
    id: 'verification-loops',
    number: '04',
    shortLabel: 'Verification',
    question: 'Why do coding agents break without verification loops?',
    fieldDate: 'JAN–JUN 2026',
    marginNote: 'cheaper code makes guardrails & judgment worth more',
    summary:
      'A strong verification loop is far more than unit tests. Notes from shipping production code with Codex and Claude Code in real brownfield codebases — and why cheaper implementation raises the bar for architecture and feedback loops.',
    tabColor: '#9CB0C4',
    tabInk: '#1C2E42',
    photo: {
      src: '/images/speaking/epic-product-engineer-2026.png',
      alt: 'Ruben Casas on Become an Epic Product Engineer with Kent C. Dodds',
      caption: 'Fig. 04 — Become an Epic Product Engineer with Kent C. Dodds',
    },
    entries: [
      {
        id: 'verification-loop-debt',
        kind: 'article',
        postId: 'verification-loop-debt-is-the-new-tech-debt',
        title: postTitle(
          'verification-loop-debt-is-the-new-tech-debt',
          'Verification Loop Debt Is the New Tech Debt'
        ),
        note: postExcerpt(
          'verification-loop-debt-is-the-new-tech-debt',
          'A strong verification loop is more than testing, and without it even the best coding agents fall apart.'
        ),
        meta: postMeta(
          'verification-loop-debt-is-the-new-tech-debt',
          'Feb 2026 · 8 min read'
        ),
      },
      {
        id: 'poor-mans-ai-coding',
        kind: 'article',
        postId: 'my-poor-mans-ai-coding-setup',
        title: postTitle(
          'my-poor-mans-ai-coding-setup',
          'The Reality of AI Coding in Production (and My Poor Man’s Setup)'
        ),
        note: postExcerpt(
          'my-poor-mans-ai-coding-setup',
          'A practical tour of Codex, Claude Code, IDE extensions, CLIs, Ralph loop coding, and verification loops in brownfield codebases.'
        ),
        meta: postMeta('my-poor-mans-ai-coding-setup', 'Jan 2026 · 9 min read'),
      },
      {
        id: 'codex-thinks-about-me',
        kind: 'article',
        postId: 'this-is-what-codex-thinks-about-me',
        title: postTitle(
          'this-is-what-codex-thinks-about-me',
          'This is what Codex thinks about me'
        ),
        note: postExcerpt(
          'this-is-what-codex-thinks-about-me',
          'Told Codex to read my posts and the internet; it came back with a character sheet, a mirror, and a few spicy takes.'
        ),
        meta: postMeta('this-is-what-codex-thinks-about-me', 'Jan 2026 · 5 min read'),
      },
      {
        id: 'epic-product-engineer',
        kind: 'podcast',
        title: 'Demos, feedback loops, and AI-era product judgment with Ruben Casas',
        note: 'Become an Epic Product Engineer with Kent C. Dodds — finding pain points, shipping early demos, and why engineering guardrails matter more when code gets cheap.',
        meta: 'Jun 2026 · Podcast episode',
        href: 'https://www.epicproduct.engineer/demos-feedback-loops-and-ai-era-product-judgment-with-ruben-casas~7cnkz',
        secondaryLink: {
          label: 'All speaking',
          internalTo: '/speaking',
        },
      },
    ],
    archiveLink: {
      label: 'Read all engineering essays',
      to: '/blog',
    },
  },
  {
    id: 'side-projects-family',
    number: '05',
    shortLabel: 'Side Projects',
    question: 'How do you ship side projects with a family?',
    fieldDate: 'DEC 2025–2026',
    marginNote: 'printed crayon drawings -> 3D village before bedtime',
    summary:
      'From late-night student experiments to family life, shipping small ideas felt impossible until AI agents shrank the distance from sketch to working toy — turning weekend family time into 3D drawings, books, and interactive web labs.',
    tabColor: '#CAA698',
    tabInk: '#3D2219',
    photo: {
      src: '/images/projects/drawlings-3d.jpg',
      alt: "Drawlings: Kids' Drawings turned into playable 3D characters inside a winter village",
      caption: "Fig. 05 — Drawlings 3D: kids' paper drawings brought into a winter village",
    },
    entries: [
      {
        id: 'sideprojects-article',
        kind: 'article',
        postId: 'sideprojects-i-dont-have-time-for-that',
        title: postTitle(
          'sideprojects-i-dont-have-time-for-that',
          "Side Projects? I don't have time for that!"
        ),
        note: postExcerpt(
          'sideprojects-i-dont-have-time-for-that',
          'A tour of nine side projects shipped in a year alongside family life, and lessons on compounding and priorities.'
        ),
        meta: postMeta('sideprojects-i-dont-have-time-for-that', 'Dec 2025 · 9 min read'),
      },
      {
        id: 'nb3-lab',
        kind: 'experiment',
        title: 'NB3 Lab: Nano Banana 3 Demos',
        note: 'Layered SVG physics (Drop Gravity), live DOM text editing in photos (Inspect Reality), 2.5D portals (Infinite Myst), and build-time 3D relighting (Torch Mode).',
        meta: 'Dec 2026 · nb3-demos.vercel.app',
        href: 'https://nb3-demos.vercel.app',
      },
      {
        id: 'drawlings-3d',
        kind: 'experiment',
        title: "Drawlings: Kids' Drawings into 3D",
        note: 'Weekend project built with the kids: color a printed sheet, snap a photo, and watch it walk around a playable 3D winter village.',
        meta: 'Dec 2026 · drawlings.vercel.app',
        href: 'https://drawlings.vercel.app/',
      },
      {
        id: 'nano-banana-time-machine',
        kind: 'experiment',
        title: 'Time Machine with Nano Banana',
        note: 'Photo time-travel web app built with Cloudflare Workers, R2 Storage, Postman Flows, and Nano Banana image generation.',
        meta: '2025 · iwasthere.today',
        href: 'https://iwasthere.today/',
        secondaryLink: {
          label: 'YouTube demo',
          href: 'https://www.youtube.com/watch?v=y9dDVLVIGTA',
        },
      },
      {
        id: 'adventures-of-fluffy',
        kind: 'experiment',
        title: "Children's Book: The Adventures of Fluffy",
        note: "A fully vibecoded children's book co-created with my daughter — storyboarding, art generation, and printed layout.",
        meta: '2025 · Family project',
        internalTo: '/projects',
        internalHash: 'adventures-of-fluffy',
      },
    ],
    archiveLink: {
      label: 'Explore the full projects shelf',
      to: '/projects',
    },
  },
  {
    id: 'micro-frontends-scale',
    number: '06',
    shortLabel: 'Architecture',
    question: 'When are micro-frontends worth the trade-offs?',
    fieldDate: '2021–2025',
    marginNote: 'measure Time to Usability, not just Lighthouse scores',
    summary:
      'Architecture is a series of trade-offs. Separating micro-frontend myths from reality, asking if modular monoliths bring back productivity, introducing Time to Usability (TTU), and making Postman launch twice as fast.',
    tabColor: '#D4C498',
    tabInk: '#3A3114',
    photo: {
      src: '/images/speaking/postman-in-half-time.jpeg',
      alt: 'Ruben Casas presenting This Is How We Made Postman Launch Twice as Fast at React Summit US 2025',
      caption: 'Fig. 06 — React Summit US 2025: making Postman launch twice as fast',
    },
    entries: [
      {
        id: 'what-are-mfe',
        kind: 'article',
        postId: 'what-are-micro-frontends-really',
        title: postTitle(
          'what-are-micro-frontends-really',
          'What are Micro-Frontends? Really...'
        ),
        note: postExcerpt(
          'what-are-micro-frontends-really',
          'Clearing up widespread misconceptions about what micro-frontends are not, and what they actually are.'
        ),
        meta: postMeta('what-are-micro-frontends-really', 'Apr 2022 · 5 min read'),
      },
      {
        id: 'risks-of-mfe',
        kind: 'article',
        postId: 'the-risks-of-micro-frontends',
        title: postTitle(
          'the-risks-of-micro-frontends',
          'The Risks of Micro-Frontends'
        ),
        note: postExcerpt(
          'the-risks-of-micro-frontends',
          'Architecture is a series of decisions and trade-offs: common risks of Micro-Frontends and how to mitigate them.'
        ),
        meta: postMeta('the-risks-of-micro-frontends', 'Nov 2021 · 6 min read'),
      },
      {
        id: 'modular-monoliths',
        kind: 'article',
        postId: 'modular-monoliths-have-we-come-full-circle',
        title: postTitle(
          'modular-monoliths-have-we-come-full-circle',
          'Modular Monoliths: Have we come full circle?'
        ),
        note: postExcerpt(
          'modular-monoliths-have-we-come-full-circle',
          'The promise to bring back the productivity wins of monolithic frameworks while preserving modularity.'
        ),
        meta: postMeta(
          'modular-monoliths-have-we-come-full-circle',
          'Jun 2021 · 4 min read'
        ),
      },
      {
        id: 'time-to-usability',
        kind: 'article',
        postId: 'introducing-a-new-web-vital-time-to-usability-ttu',
        title: postTitle(
          'introducing-a-new-web-vital-time-to-usability-ttu',
          'Introducing a New Web Vital: Time to Usability (TTU)'
        ),
        note: postExcerpt(
          'introducing-a-new-web-vital-time-to-usability-ttu',
          'A proposed metric focused on when users can actually use your app, not just when it loads.'
        ),
        meta: postMeta(
          'introducing-a-new-web-vital-time-to-usability-ttu',
          'Mar 2025 · 7 min read'
        ),
      },
      {
        id: 'talks-scale-perf',
        kind: 'talk',
        title: 'Postman Launch Performance & Evolution of Frontend Architecture',
        note: 'React Summit US 2025 (making Postman launch twice as fast) & QCon London 2023 (monoliths to modular monoliths and micro-frontends).',
        meta: '2023 & 2025 · Conference talks',
        href: 'https://gitnation.com/contents/this-is-how-we-made-postman-launch-twice-as-fast',
        secondaryLink: {
          label: 'QCon London 2023',
          href: 'https://www.youtube.com/watch?v=W4biNjfmvvI',
        },
      },
    ],
    archiveLink: {
      label: 'Browse all architecture essays',
      to: '/blog',
    },
  },
]
