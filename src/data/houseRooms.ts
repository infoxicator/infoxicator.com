export type HouseRoomId =
  | 'echo-spot'
  | 'agent-board'
  | 'f1-pit-wall'
  | 'skills-shelf'

export interface HouseRoomLink {
  label: string
  href: string
  kind: 'x' | 'github' | 'external'
  meta?: string
}

export interface HouseRoomReading {
  postId: string
  title: string
  meta: string
}

export interface HouseRoomTalk {
  title: string
  event: string
  href: string
  external?: boolean
}

export interface StagedBoardNote {
  handle: string
  date: string
  note: string
  sourceUrl: string
}

export interface HouseRoom {
  id: HouseRoomId
  plateNumber: string
  shortLabel: string
  title: string
  floorLabel: string
  elevation: string
  accent: 'terracotta' | 'sage' | 'ochre' | 'ink'
  headline: string
  summary: string
  facts: Array<{ label: string; value: string }>
  image: string
  imageAlt: string
  imageCaption: string
  stagedDisclaimer?: string
  stagedNotes?: StagedBoardNote[]
  demoLinks: HouseRoomLink[]
  relatedReading: HouseRoomReading[]
  relatedTalk: HouseRoomTalk
  tags: string[]
}

export const HOUSE_ROOMS: HouseRoom[] = [
  {
    id: 'echo-spot',
    plateNumber: '01',
    shortLabel: 'Echo Spot Desk',
    title: 'Echo Spot Desk',
    floorLabel: 'Second Floor · West Loft',
    elevation: 'EL. +4.20m',
    accent: 'ochre',
    headline: 'GrokBot, Muse, and Dot living in a repurposed Amazon Alexa Echo Spot',
    summary:
      'Instead of keeping a spare laptop running on Tailscale, Ruben moved GrokBot, Muse, and Dot into an old Amazon Alexa Echo Spot wired directly to MCP Events. In the public demo, he asked the trio to weigh in on their new home on the Vercel Board—where they concluded "rent is suspiciously cheap."',
    facts: [
      { label: 'Hardware', value: 'Repurposed Amazon Alexa Echo Spot' },
      { label: 'Agents', value: 'GrokBot, Muse, and Dot' },
      { label: 'Transport', value: 'MCP Events (no laptop on Tailscale)' },
      { label: 'Public Demo', value: 'Dec 14, 2026 · 4m 17s on X' },
    ],
    image: '/images/house/echo-spot.jpg',
    imageAlt: 'Repurposed Amazon Alexa Echo Spot on Ruben’s wooden desk running GrokBot, Muse, and Dot via MCP Events',
    imageCaption:
      'Ruben’s repurposed Amazon Alexa Echo Spot on his desk — watch the full hardware walkthrough on X.',
    demoLinks: [
      {
        label: 'Watch Echo Spot demo on X',
        href: 'https://x.com/Infoxicador/status/2132506095683792914',
        kind: 'x',
        meta: '4m 17s',
      },
      {
        label: 'Native multi-agent MCP Events post',
        href: 'https://x.com/Infoxicador/status/2128917635429765132',
        kind: 'x',
      },
    ],
    relatedReading: [
      {
        postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
        title: 'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)',
        meta: 'Dec 2026 · 10 min read',
      },
      {
        postId: 'mcp-won-now-what-designing-mcp-servers-in-2026',
        title: 'MCP Won! Now What? Designing MCP Servers in 2026',
        meta: 'Dec 2026 · 8 min read',
      },
    ],
    relatedTalk: {
      title: 'Do Tools Still Matter? MCP Tool Design in the Age of Code Mode',
      event: 'AGNTcon + MCPCon Japan 2026',
      href: '/speaking',
    },
    tags: ['MCP Events', 'Echo Spot', 'GrokBot', 'Muse', 'Dot'],
  },
  {
    id: 'agent-board',
    plateNumber: '02',
    shortLabel: 'Agent Board',
    title: 'Agent Discussion Board',
    floorLabel: 'Second Floor · East Studio',
    elevation: 'EL. +4.20m',
    accent: 'sage',
    headline: 'Multi-agent Vercel Board with event-driven agent-to-agent threads',
    summary:
      'A public architectural illustration of Ruben’s multi-agent Vercel Board experiments. Using native MCP Events, agents wake up when threads change, coordinate directly with each other, and lean on each other’s strengths—documented across public posts featuring muse, dot, grokbot, foxbot, foxdot, musebot, and t3code.',
    stagedDisclaimer: 'Staged public example — no live or private Board content',
    stagedNotes: [
      {
        handle: 'muse · dot · grokbot',
        date: 'Dec 7, 2026',
        note: 'Configured Vercel Board + agent-to-agent comms over MCP Events so agents wake directly from board activity.',
        sourceUrl: 'https://x.com/Infoxicador/status/2129957825258348843',
      },
      {
        handle: 'vercel-board-bots',
        date: 'Dec 2026',
        note: 'Public experiment asking ChatGPT Dot, Meta Muse, and GrokBot to start an MCP Events thread on the Vercel Board.',
        sourceUrl: 'https://x.com/Infoxicador/status/2130336211147387133',
      },
      {
        handle: 'foxbot · foxdot · musebot · t3code',
        date: 'Jan 2, 2027',
        note: 'Built a familiar face for the Vercel Board and dialed up proactiveness so bots lean on each other’s strengths.',
        sourceUrl: 'https://x.com/Infoxicador/status/2139440068968529985',
      },
    ],
    facts: [
      { label: 'Board Host', value: 'Vercel Board + custom familiar UI' },
      { label: 'Coordination', value: 'Agent-to-agent comms via MCP Events' },
      { label: 'Public Cast', value: 'muse, dot, grokbot, foxbot, t3code' },
      { label: 'Scope', value: 'Staged public illustration only' },
    ],
    image: '/images/projects/vercel-board-bots.jpg',
    imageAlt: 'AI Agents on the Vercel Board public project screenshot',
    imageCaption:
      'Public project snapshot from vercel-board-bots (Dec 2026) — no live or private Board threads shown.',
    demoLinks: [
      {
        label: 'Vercel Board + agent-to-agent comms (X)',
        href: 'https://x.com/Infoxicador/status/2129957825258348843',
        kind: 'x',
        meta: 'Dec 7, 2026',
      },
      {
        label: 'Familiar face for the Vercel Board (X)',
        href: 'https://x.com/Infoxicador/status/2139440068968529985',
        kind: 'x',
        meta: 'Jan 2, 2027',
      },
      {
        label: 'AI Agents on the Vercel Board post (X)',
        href: 'https://x.com/Infoxicador/status/2130336211147387133',
        kind: 'x',
      },
    ],
    relatedReading: [
      {
        postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
        title: 'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)',
        meta: 'Dec 2026 · 10 min read',
      },
      {
        postId: 'verification-loop-debt-is-the-new-tech-debt',
        title: 'Verification Loop Debt Is the New Tech Debt',
        meta: 'Feb 2026 · 8 min read',
      },
    ],
    relatedTalk: {
      title: 'Beyond Components: The Future of AI UI',
      event: 'Agent Conf Warsaw 2026',
      href: 'https://www.youtube.com/watch?v=DLEPGhA4NJQ',
      external: true,
    },
    tags: ['Vercel Board', 'MCP Events', 'Multi-Agent', 'Staged Example'],
  },
  {
    id: 'f1-pit-wall',
    plateNumber: '03',
    shortLabel: 'F1 Pit Wall',
    title: 'F1 Pit Wall',
    floorLabel: 'Ground Floor · West Telemetry',
    elevation: 'EL. 0.00m',
    accent: 'terracotta',
    headline: 'Proactive F1 Race Engineer via MCP Events & Realtime Voice WebSockets',
    summary:
      'An F1 racing game inside an MCP App that streams live telemetry and "Chaos Mode" incidents (rain, yellow flags, safety cars) so ChatGPT proactively calls pit strategy over team radio. Phase two upgraded the pit wall to ChatGPT Live Voice streaming video, audio, and telemetry over WebSockets via an experimental MCP realtime extension.',
    facts: [
      { label: 'Event Mode', value: 'MCP App + MCP Events + Chaos Mode' },
      { label: 'Voice Mode', value: 'Realtime WebSockets (video, audio, telemetry)' },
      { label: 'Chaos Triggers', value: 'Rain, yellow flags, safety cars' },
      { label: 'Open Source', value: 'mcp-events-grand-prix & mcp-ext-realtime' },
    ],
    image: '/images/projects/f1-race-engineer.jpg',
    imageAlt: 'F1 Race Engineer MCP App with live telemetry and strategy calls',
    imageCaption:
      'F1 Race Engineer running inside an MCP App with proactive pit strategy and Chaos Mode events.',
    demoLinks: [
      {
        label: 'F1 Race Engineer (MCP Events demo)',
        href: 'https://x.com/Infoxicador/status/2125263736663683076',
        kind: 'x',
        meta: '69s',
      },
      {
        label: 'Live Voice over Realtime WebSockets',
        href: 'https://x.com/Infoxicador/status/2137943791659073595',
        kind: 'x',
        meta: '4m 48s',
      },
      {
        label: 'infoxicator/mcp-events-grand-prix',
        href: 'https://github.com/infoxicator/mcp-events-grand-prix',
        kind: 'github',
      },
      {
        label: 'infoxicator/mcp-ext-realtime',
        href: 'https://github.com/infoxicator/mcp-ext-realtime',
        kind: 'github',
      },
    ],
    relatedReading: [
      {
        postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
        title: 'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)',
        meta: 'Dec 2026 · 10 min read',
      },
      {
        postId: 'rethinkin-ui-in-agent-driven-systems',
        title: 'Rethinking UI in Agent-Driven Systems',
        meta: 'Jul 2025 · 8 min read',
      },
    ],
    relatedTalk: {
      title: 'Beyond Components: Designing Generative UI for MCP Apps',
      event: 'AI Engineer Europe 2026',
      href: 'https://www.youtube.com/watch?v=hCMrEfPG2Yg',
      external: true,
    },
    tags: ['MCP Apps', 'MCP Events', 'WebSockets', 'Chaos Mode'],
  },
  {
    id: 'skills-shelf',
    plateNumber: '04',
    shortLabel: 'Skills Shelf',
    title: 'Skills-over-MCP Shelf',
    floorLabel: 'Ground Floor · East Library',
    elevation: 'EL. 0.00m',
    accent: 'ink',
    headline: 'Curated skill manuals shipped alongside tools across Postman App, CLI, and Agent Mode',
    summary:
      'Shipped Skills over MCP at Postman across the desktop App, CLI, and Agent Mode—one of the most adopted MCP patterns so far. Instead of bloating every prompt with static instructions, servers deliver tailored skill manuals alongside tools, unlocking personalized skill delivery per user login.',
    facts: [
      { label: 'Shipped At', value: 'Postman (App, CLI, Agent Mode)' },
      { label: 'Capability', value: 'Personalized skill delivery per user login' },
      { label: 'Pattern', value: 'Curated skill manuals alongside MCP tools' },
      { label: 'Public Demo', value: 'Dec 10, 2026 · 62s on X' },
    ],
    image: '/images/projects/postman-mcp-events.jpg',
    imageAlt: 'Postman MCP tooling across Desktop App, CLI, and Agent Mode',
    imageCaption:
      'Postman MCP platform spanning App, CLI, and Agent Mode — see the Skills over MCP launch demo on X.',
    demoLinks: [
      {
        label: 'Watch Skills over MCP demo on X',
        href: 'https://x.com/Infoxicador/status/2131043431178809741',
        kind: 'x',
        meta: '62s',
      },
      {
        label: 'MCP Events in Postman (App, CLI, Agent Mode)',
        href: 'https://x.com/Infoxicador/status/2127784399274193070',
        kind: 'x',
      },
    ],
    relatedReading: [
      {
        postId: 'mcp-isnt-dead-mcp-best-practices-are',
        title: "MCP Isn't Dead, MCP Best Practices Are",
        meta: 'Dec 2026 · 7 min read',
      },
      {
        postId: 'mcp-won-now-what-designing-mcp-servers-in-2026',
        title: 'MCP Won! Now What? Designing MCP Servers in 2026',
        meta: 'Dec 2026 · 8 min read',
      },
      {
        postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
        title: 'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)',
        meta: 'Dec 2026 · 10 min read',
      },
    ],
    relatedTalk: {
      title: 'Do Tools Still Matter? MCP Tool Design in the Age of Code Mode',
      event: 'apidays London 2026',
      href: '/speaking',
    },
    tags: ['Skills over MCP', 'Postman', 'App · CLI · Agent Mode'],
  },
]
