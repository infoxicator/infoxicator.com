export type LabDiscipline = 'MCP & Events' | 'Agent UI' | 'AI Coding' | 'Weekend Builds'

export type LabStatus = 'SHIPPED' | 'PUBLIC DEMO' | 'SERIES' | 'TALK RECORDING'

export interface ExternalArtifactLink {
  label: string
  href: string
  meta?: string
}

export interface InternalPostRef {
  slug: string
  label: string
}

export interface LabLogEntry {
  id: string
  date: string
  discipline: LabDiscipline
  status: LabStatus
  title: string
  observation: string
  thumbnail?: {
    src: string
    alt: string
    figure: string
  }
  projectLinks: ExternalArtifactLink[]
  talkLink: ExternalArtifactLink
  postLinks: InternalPostRef[]
}

export const LAB_DISCIPLINES: readonly ('All' | LabDiscipline)[] = [
  'All',
  'MCP & Events',
  'Agent UI',
  'AI Coding',
  'Weekend Builds',
] as const

export const labLogEntries: LabLogEntry[] = [
  {
    id: 'LOG-012',
    date: '2027-01-02',
    discipline: 'MCP & Events',
    status: 'PUBLIC DEMO',
    title: 'Familiar UI for Proactive Bots on the Vercel Board',
    observation:
      'Built a familiar front-end interface for the Vercel Board with foxbot, foxdot, musebot, and t3code, dialing up proactiveness so the bots lean on each other’s strengths over MCP Events — extending the earlier Dec 2026 agent-to-agent board experiments.',
    thumbnail: {
      src: '/images/projects/vercel-board-bots.jpg',
      alt: 'AI Agents on the Vercel Board experiment',
      figure: 'FIG. 012',
    },
    projectLinks: [
      {
        label: 'Vercel Board Bots Demo (X)',
        href: 'https://x.com/Infoxicador/status/2139440068968529985',
        meta: 'Public post',
      },
      {
        label: 'Earlier Agent Board Thread (X)',
        href: 'https://x.com/Infoxicador/status/2130336211147387133',
      },
    ],
    talkLink: {
      label: 'Demos, feedback loops & AI-era product judgment',
      href: 'https://www.epicproduct.engineer/demos-feedback-loops-and-ai-era-product-judgment-with-ruben-casas~7cnkz',
      meta: 'Epic Product Engineer',
    },
    postLinks: [
      {
        slug: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
        label: 'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)',
      },
    ],
  },
  {
    id: 'LOG-011',
    date: '2026-12-30',
    discipline: 'MCP & Events',
    status: 'SERIES',
    title: 'MCP in 2027: CLI, Feedback Tools, Skills, Events & Realtime',
    observation:
      'Published Part 3 (finale) of the MCP Best Practices series, expanding the AGNTcon + MCPCon Japan talk into a 2027 field map: pairing MCP with CLI workflows, feedback tools, Skills over MCP, event-driven wakeups via MCP Events, and realtime multimodal sessions.',
    thumbnail: {
      src: '/images/posts/tool-calling-was-just-the-warm-up-mcp-in-2027/cover.jpg',
      alt: 'Cover artwork for Tool Calling Was Just the Warm-Up: MCP in 2027',
      figure: 'FIG. 011',
    },
    projectLinks: [
      {
        label: 'MCP Events in Postman (CLI & Agent Mode)',
        href: 'https://x.com/Infoxicador/status/2127784399274193070',
        meta: 'SEP-3415',
      },
      {
        label: 'Part 3 Launch Notes (X)',
        href: 'https://x.com/Infoxicador/status/2138340190435344752',
      },
    ],
    talkLink: {
      label: 'Do Tools Still Matter? MCP Tool Design in the Age of Code Mode',
      href: 'https://agntconmcpconjapan26.sched.com/event/2QlDC/do-tools-still-matter-mcp-tool-design-in-the-age-of-code-mode-ruben-casas-postman',
      meta: 'AGNTcon + MCPCon Japan',
    },
    postLinks: [
      {
        slug: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
        label: 'MCP in 2027 (Part 3)',
      },
      {
        slug: 'mcp-won-now-what-designing-mcp-servers-in-2026',
        label: 'Part 2: Designing MCP Servers',
      },
    ],
  },
  {
    id: 'LOG-010',
    date: '2026-12-29',
    discipline: 'MCP & Events',
    status: 'PUBLIC DEMO',
    title: 'F1 Race Engineer Live Voice over Realtime MCP WebSockets',
    observation:
      'Replaced webhook telemetry with live WebSockets in a 4m48s demo: ChatGPT Live Voice sees the race video, hears game audio, and receives live telemetry through an experimental MCP realtime extension (`mcp-ext-realtime`), calling pit strategy in real time.',
    thumbnail: {
      src: '/images/projects/f1-race-engineer.jpg',
      alt: 'F1 Race Engineer running inside an MCP App',
      figure: 'FIG. 010',
    },
    projectLinks: [
      {
        label: 'mcp-ext-realtime (GitHub)',
        href: 'https://github.com/infoxicator/mcp-ext-realtime',
        meta: 'Public repo',
      },
      {
        label: '4m48s Live Voice Demo (X)',
        href: 'https://x.com/Infoxicador/status/2137943791659073595',
      },
    ],
    talkLink: {
      label: 'The Future of MCP Apps',
      href: 'https://www.youtube.com/watch?v=-NjoTAB86ds',
      meta: 'Events by Apollo',
    },
    postLinks: [
      {
        slug: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
        label: 'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)',
      },
    ],
  },
  {
    id: 'LOG-009',
    date: '2026-12-14',
    discipline: 'Weekend Builds',
    status: 'PUBLIC DEMO',
    title: 'Giving Agents a Hardware Home on an Old Echo Spot via MCP Events',
    observation:
      'Moved GrokBot, Muse, and Dot into an old Amazon Alexa Echo Spot over MCP Events so they can run and talk to each other without keeping a laptop awake on Tailscale. Captured a 4m17s public demo of them reviewing their new home.',
    thumbnail: {
      src: '/images/projects/multi-agent-mcp-events.jpg',
      alt: 'Multi-Agent Chat Over Native MCP Events',
      figure: 'FIG. 009',
    },
    projectLinks: [
      {
        label: 'Echo Spot MCP Events Demo (X)',
        href: 'https://x.com/Infoxicador/status/2132506095683792914',
        meta: '4m17s video',
      },
      {
        label: 'Multi-Agent Native MCP Events (X)',
        href: 'https://x.com/Infoxicador/status/2128917635429765132',
      },
    ],
    talkLink: {
      label: 'Postman AI and the Rise of MCP Apps',
      href: 'https://www.youtube.com/watch?v=Fa75RtTIFHI',
      meta: 'The Flow Podcast',
    },
    postLinks: [
      {
        slug: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
        label: 'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)',
      },
    ],
  },
  {
    id: 'LOG-008',
    date: '2026-12-10',
    discipline: 'MCP & Events',
    status: 'SHIPPED',
    title: 'Skills over MCP at Postman & 2026 Server Design Playbook',
    observation:
      'Shipped Skills over MCP across Postman App, CLI, and Agent Mode — unlocking per-user personalized skill delivery based on login — alongside publishing Part 2 of the MCP series covering workflow consolidation and client vs. server Code Mode.',
    thumbnail: {
      src: '/images/posts/mcp-won-now-what-designing-mcp-servers-in-2026/cover.jpg',
      alt: 'Cover for MCP Won! Now What? Designing MCP Servers in 2026',
      figure: 'FIG. 008',
    },
    projectLinks: [
      {
        label: 'Skills over MCP at Postman (62s demo)',
        href: 'https://x.com/Infoxicador/status/2131043431178809741',
        meta: 'App · CLI · Agent Mode',
      },
      {
        label: 'Postman MCP CLI & MCP Scripts',
        href: 'https://x.com/Infoxicador/status/2121275738288497078',
      },
    ],
    talkLink: {
      label: 'Do Tools Still Matter? MCP Tool Design in the Age of Code Mode',
      href: 'https://www.apidays.global/events/london#agenda',
      meta: 'apidays London 2026',
    },
    postLinks: [
      {
        slug: 'mcp-won-now-what-designing-mcp-servers-in-2026',
        label: 'MCP Won! Now What? Designing MCP Servers in 2026 (Part 2)',
      },
    ],
  },
  {
    id: 'LOG-007',
    date: '2026-12-09',
    discipline: 'Weekend Builds',
    status: 'SHIPPED',
    title: 'NB3 Lab Interactive Demos & Drawlings 3D Family Build',
    observation:
      'Published NB3 Lab exploring Nano Banana 3 with layered SVG physics (Drop Gravity), live DOM text editing inside photos (Inspect Reality), 2.5D portal dioramas (Infinite Myst), and build-time 3D relighting (Torch Mode) — plus Drawlings, turning kids’ paper drawings into playable 3D characters.',
    thumbnail: {
      src: '/images/projects/nb3-demos.jpg',
      alt: 'NB3 Lab: Nano Banana 3 Demos showcase',
      figure: 'FIG. 007',
    },
    projectLinks: [
      {
        label: 'NB3 Lab (Live Demos)',
        href: 'https://nb3-demos.vercel.app',
        meta: 'Three.js · WebGL',
      },
      {
        label: 'Drawlings 3D (Live)',
        href: 'https://drawlings.vercel.app/',
      },
    ],
    talkLink: {
      label: 'Demos, feedback loops & AI-era product judgment',
      href: 'https://www.epicproduct.engineer/demos-feedback-loops-and-ai-era-product-judgment-with-ruben-casas~7cnkz',
      meta: 'w/ Kent C. Dodds',
    },
    postLinks: [
      {
        slug: 'sideprojects-i-dont-have-time-for-that',
        label: "Side Projects? I don't have time for that!",
      },
    ],
  },
  {
    id: 'LOG-006',
    date: '2026-12-08',
    discipline: 'MCP & Events',
    status: 'SERIES',
    title: "MCP Isn't Dead, MCP Best Practices Are (Part 1)",
    observation:
      'Kicked off the 3-part MCP Best Practices series by dissecting why naive 1:1 OpenAPI-to-MCP conversions bloat context windows, contrasting workflow-oriented tools, tool search, and Code Mode using real token and task-reliability benchmarks.',
    thumbnail: {
      src: '/images/posts/mcp-isnt-dead-mcp-best-practices-are/cover.jpg',
      alt: "Cover for MCP Isn't Dead, MCP Best Practices Are",
      figure: 'FIG. 006',
    },
    projectLinks: [
      {
        label: 'MCP Expansions Pack & 2nd Birthday',
        href: 'https://mcp-expansions.vercel.app',
        meta: 'Interactive web',
      },
    ],
    talkLink: {
      label: 'Do Tools Still Matter? MCP Tool Design in the Age of Code Mode',
      href: 'https://agntconmcpconjapan26.sched.com/event/2QlDC/do-tools-still-matter-mcp-tool-design-in-the-age-of-code-mode-ruben-casas-postman',
      meta: 'Tokyo, Japan',
    },
    postLinks: [
      {
        slug: 'mcp-isnt-dead-mcp-best-practices-are',
        label: "MCP Isn't Dead, MCP Best Practices Are (Part 1)",
      },
    ],
  },
  {
    id: 'LOG-005',
    date: '2026-11-24',
    discipline: 'Agent UI',
    status: 'PUBLIC DEMO',
    title: 'F1 Race Engineer: Proactive Pit Strategy via MCP Apps + Events',
    observation:
      'Built a 3D F1 game inside an MCP App that streams live telemetry and Chaos Mode events (rain, yellow flags, safety cars) over MCP Events. ChatGPT subscribes automatically and sends unprompted pit strategy calls straight through team radio via tool calls.',
    thumbnail: {
      src: '/images/projects/f1-race-engineer.jpg',
      alt: 'F1 Race Engineer with MCP Events',
      figure: 'FIG. 005',
    },
    projectLinks: [
      {
        label: 'mcp-events-grand-prix (GitHub)',
        href: 'https://github.com/infoxicator/mcp-events-grand-prix',
        meta: 'Open source',
      },
      {
        label: '69s Race Engineer Demo (X)',
        href: 'https://x.com/Infoxicador/status/2125263736663683076',
      },
    ],
    talkLink: {
      label: 'Beyond Components: Designing Generative UI for MCP Apps',
      href: 'https://www.youtube.com/watch?v=hCMrEfPG2Yg',
      meta: 'AI Engineer Europe 2026',
    },
    postLinks: [
      {
        slug: 'rethinkin-ui-in-agent-driven-systems',
        label: 'Rethinking UI in Agent-Driven Systems',
      },
    ],
  },
  {
    id: 'LOG-004',
    date: '2026-09-18',
    discipline: 'Agent UI',
    status: 'TALK RECORDING',
    title: 'Beyond Components: Generative UI & Sandboxed MCP Apps',
    observation:
      'Mapped the three-tier spectrum of agent UI — static components, declarative layouts, and runtime model-generated interfaces — across AI Engineer Europe, CityJS London, and Agent Conf Warsaw, backed by production MCP Apps and MCP-UI work at Postman.',
    thumbnail: {
      src: '/images/speaking/ai-engineer-europe-2026.png',
      alt: 'Beyond Components: Designing Generative UI for MCP Apps at AI Engineer Europe 2026',
      figure: 'FIG. 004',
    },
    projectLinks: [
      {
        label: 'Official MCP Apps Integration at Postman',
        href: 'https://www.linkedin.com/posts/ruben-casas-17100383_announcing-official-mcp-apps-support-in-postman-activity-7415408750137671680-vric',
        meta: 'MCP Inspector',
      },
      {
        label: 'Weather Agent MCP-UI Demo (YouTube)',
        href: 'https://www.youtube.com/watch?v=z1fD9-1R_rw',
      },
    ],
    talkLink: {
      label: 'Beyond Components: The Future of AI UI',
      href: 'https://www.youtube.com/watch?v=DLEPGhA4NJQ',
      meta: 'Agent Conf Warsaw 2026',
    },
    postLinks: [
      {
        slug: 'rethinkin-ui-in-agent-driven-systems',
        label: 'Rethinking UI in Agent-Driven Systems',
      },
      {
        slug: 'how-i-reversed-engineer-chatgpt-apps-iframe',
        label: 'I reverse engineered ChatGPT Apps iframe sandbox',
      },
    ],
  },
  {
    id: 'LOG-003',
    date: '2026-02-18',
    discipline: 'AI Coding',
    status: 'SHIPPED',
    title: 'Verification Loop Debt & Production AI Coding Guardrails',
    observation:
      'Documented how faster AI code generation shifts the real bottleneck onto review and verification loops — pairing architectural guardrails with my practical production AI setup, Postman MCP CLI E2E test suites, and event-driven T3 Code wakeups.',
    thumbnail: {
      src: '/images/posts/verification-loop-debt/verification-bottleneck.png',
      alt: 'Diagram illustrating the verification bottleneck in AI coding',
      figure: 'FIG. 003',
    },
    projectLinks: [
      {
        label: 'Postman MCP CLI & MCP Scripts (X)',
        href: 'https://x.com/Infoxicador/status/2121275738288497078',
        meta: 'E2E MCP testing',
      },
      {
        label: 'T3 Code + GrokBot via MCP Events (X)',
        href: 'https://x.com/Infoxicador/status/2126334280024412565',
      },
    ],
    talkLink: {
      label: 'Demos, feedback loops & AI-era product judgment',
      href: 'https://www.epicproduct.engineer/demos-feedback-loops-and-ai-era-product-judgment-with-ruben-casas~7cnkz',
      meta: 'Epic Product Engineer',
    },
    postLinks: [
      {
        slug: 'verification-loop-debt-is-the-new-tech-debt',
        label: 'Verification Loop Debt Is the New Tech Debt',
      },
      {
        slug: 'my-poor-mans-ai-coding-setup',
        label: 'The Reality of AI Coding in Production',
      },
    ],
  },
  {
    id: 'LOG-002',
    date: '2026-02-10',
    discipline: 'Agent UI',
    status: 'SHIPPED',
    title: 'Chrome Web MCP & ChatGPT Apps Double-Iframe Sandbox',
    observation:
      'Evaluated Chrome introducing native Web MCP support in the browser, connecting it with earlier reverse-engineering of the ChatGPT Apps double-iframe sandbox built to ship local ChatGPT App debugging inside Postman’s MCP Inspector.',
    thumbnail: {
      src: '/images/projects/chatgpt-apps-postman.png',
      alt: 'ChatGPT Apps Integration in Postman MCP Inspector',
      figure: 'FIG. 002',
    },
    projectLinks: [
      {
        label: 'ChatGPT Apps Integration at Postman',
        href: 'https://www.linkedin.com/posts/ruben-casas-17100383_this-is-what-the-developer-experience-for-activity-7395149320397672448-nHzh',
        meta: 'Double-iframe sandbox',
      },
      {
        label: 'Running Doom in Slack via MCP Apps (X)',
        href: 'https://x.com/Infoxicador/status/2119822765930791126',
      },
    ],
    talkLink: {
      label: 'Beyond Components: Generative UI in MCP',
      href: 'https://www.youtube.com/watch?v=-NseRIVgoFU',
      meta: 'MCP Connect Day Paris',
    },
    postLinks: [
      {
        slug: 'chrome-just-dropped-web-mcp',
        label: 'Chrome Just Dropped Web MCP',
      },
      {
        slug: 'how-i-reversed-engineer-chatgpt-apps-iframe',
        label: 'I reverse engineered ChatGPT Apps iframe sandbox',
      },
    ],
  },
  {
    id: 'LOG-001',
    date: '2025-12-31',
    discipline: 'Weekend Builds',
    status: 'SHIPPED',
    title: '2025 Weekend Build Log: MCP-UI.shop, City Quest & Time Machine',
    observation:
      'Closed out 2025 by documenting eight rapid builds shipped between travel and family life: an MCP-UI Shopify storefront (mcp-ui.shop), a ChatGPT adventure game (City Quest), a Nano Banana era-shift photo booth (iwasthere.today), and a generative weather agent.',
    thumbnail: {
      src: '/images/posts/side-projects-i-dont-have-time/mcp-ui-shop.jpeg',
      alt: 'Shopify Store MCP-UI.shop demo',
      figure: 'FIG. 001',
    },
    projectLinks: [
      {
        label: 'MCP-UI.shop',
        href: 'https://mcp-ui.shop/',
        meta: 'Shopify + MCP-UI',
      },
      {
        label: 'City Quest',
        href: 'https://city-quest.netlify.app',
      },
      {
        label: 'Time Machine',
        href: 'https://iwasthere.today/',
      },
    ],
    talkLink: {
      label: 'MCP-UI Launch at MCP Night SF',
      href: 'https://www.youtube.com/watch?v=qfBlnl89kVM',
      meta: 'Stage demo',
    },
    postLinks: [
      {
        slug: 'sideprojects-i-dont-have-time-for-that',
        label: "Side Projects? I don't have time for that!",
      },
    ],
  },
]
