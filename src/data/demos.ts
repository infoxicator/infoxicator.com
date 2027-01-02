export type DemoSource = 'x' | 'youtube' | 'local'
export type DemoCategory = 'mcp-agents' | 'generative-ui' | 'talks-broll'

export interface DemoReelItem {
  id: string
  reelNumber: string
  frameCode: string
  title: string
  shortTitle: string
  tagline: string
  howItWorks: string
  source: DemoSource
  category: DemoCategory
  categoryLabel: string
  dateLabel: string
  duration: string
  poster: string
  posterAlt: string
  orientation?: 'landscape' | 'portrait'
  /** Direct MP4 replay URL for X or local clips (mounted only on explicit user action) */
  videoUrl?: string
  /** Original X post or YouTube watch URL */
  watchUrl?: string
  watchLabel: string
  /** YouTube video ID for privacy-enhanced youtube-nocookie.com click-to-load embed */
  youtubeId?: string
  /** Public GitHub repository */
  codeUrl?: string
  codeLabel?: string
  /** Live interactive demo URL */
  tryUrl?: string
  tryLabel?: string
  /** Related internal blog post slug */
  relatedPostId?: string
  relatedPostTitle?: string
  /** Optional secondary internal route */
  relatedRoute?: {
    to: '/speaking' | '/projects' | '/about' | '/blog'
    label: string
  }
  stack: string[]
  featured?: boolean
}

export const DEMO_REELS: DemoReelItem[] = [
  {
    id: 'f1-race-engineer-mcp-events',
    reelNumber: 'REEL 01',
    frameCode: '01A',
    title: 'F1 Race Engineer with MCP Events',
    shortTitle: 'F1 Race Engineer (MCP Events)',
    tagline:
      'ChatGPT subscribes to live race telemetry and calls pit strategy over team radio without prompting.',
    howItWorks:
      'The F1 game runs inside an MCP App and streams live race telemetry plus "Chaos Mode" events (rain, yellow flags, safety cars) via MCP Events. ChatGPT subscribes to the event feed, wakes proactively without user prompts, decides strategy on its own, and calls back via tool call straight through team radio.',
    source: 'x',
    category: 'mcp-agents',
    categoryLabel: 'MCP Events',
    dateLabel: 'NOV 24, 2026',
    duration: '01:09',
    poster: '/images/projects/f1-race-engineer.jpg',
    posterAlt: 'F1 Race Engineer running inside an MCP App with ChatGPT calling pit strategy',
    orientation: 'landscape',
    videoUrl:
      'https://video.twimg.com/amplify_video/2125263553296838657/vid/avc1/1920x1080/DvhpY55O-RQ3X6UI.mp4?tag=29',
    watchUrl: 'https://x.com/Infoxicador/status/2125263736663683076',
    watchLabel: 'Watch original on X',
    codeUrl: 'https://github.com/infoxicator/mcp-events-grand-prix',
    codeLabel: 'infoxicator/mcp-events-grand-prix',
    relatedPostId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
    relatedPostTitle: 'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)',
    stack: ['MCP Apps', 'MCP Events (SEP-3415)', 'ChatGPT', '3D'],
    featured: true,
  },
  {
    id: 'f1-race-engineer-live-voice',
    reelNumber: 'REEL 02',
    frameCode: '02A',
    title: 'F1 Race Engineer: ChatGPT Live Voice & Realtime MCP',
    shortTitle: 'F1 Live Voice (Realtime MCP)',
    tagline:
      'ChatGPT Live Voice sees the race, hears game audio, and receives continuous telemetry over WebSockets.',
    howItWorks:
      'Upgrades the F1 Race Engineer from discrete webhook events to a continuous real-time stream. Live game video, audio, and telemetry pipe over WebSockets straight into ChatGPT Live Voice via Ruben’s experimental MCP realtime extension (mcp-ext-realtime), letting a natively multimodal model see and hear the race.',
    source: 'x',
    category: 'mcp-agents',
    categoryLabel: 'Realtime MCP',
    dateLabel: 'DEC 29, 2026',
    duration: '04:48',
    poster: '/images/demos/2-demo2.jpg',
    posterAlt: 'ChatGPT Live Voice connected over WebSockets to the Las Vegas Grand Prix MCP App',
    orientation: 'landscape',
    videoUrl:
      'https://video.twimg.com/amplify_video/2137942071650471936/vid/avc1/1780x1080/cQ5tP-WqRUvzwyEp.mp4?tag=29',
    watchUrl: 'https://x.com/Infoxicador/status/2137943791659073595',
    watchLabel: 'Watch original on X',
    codeUrl: 'https://github.com/infoxicator/mcp-ext-realtime',
    codeLabel: 'infoxicator/mcp-ext-realtime',
    relatedPostId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
    relatedPostTitle: 'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)',
    stack: ['MCP Realtime Ext', 'WebSockets', 'ChatGPT Live Voice', 'MCP Apps'],
    featured: true,
  },
  {
    id: 'echo-spot-agent-home',
    reelNumber: 'REEL 03',
    frameCode: '03A',
    title: 'Echo Spot Home for GrokBot, Muse & Dot',
    shortTitle: 'Echo Spot Agent Home',
    tagline:
      'Repurposed an old Amazon Alexa Echo Spot into a dedicated home for autonomous agents over MCP Events.',
    howItWorks:
      'Gives GrokBot, Meta Muse, and ChatGPT Dot a physical home inside an old Amazon Alexa Echo Spot—wired entirely over MCP Events so no laptop needs to stay running on Tailscale. In the demo, Ruben asks them to discuss their new home on the Vercel Board, where they conclude "rent is suspiciously cheap."',
    source: 'x',
    category: 'mcp-agents',
    categoryLabel: 'MCP Events',
    dateLabel: 'DEC 14, 2026',
    duration: '04:17',
    poster: '/images/demos/2-demo3.jpg',
    posterAlt: 'Amazon Alexa Echo Spot on Ruben’s desk running GrokBot, Muse, and Dot via MCP Events',
    orientation: 'portrait',
    videoUrl:
      'https://video.twimg.com/amplify_video/2132505685208322048/vid/avc1/1080x1920/zJpWs47jH04d3Kz8.mp4?tag=29',
    watchUrl: 'https://x.com/Infoxicador/status/2132506095683792914',
    watchLabel: 'Watch original on X',
    relatedPostId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
    relatedPostTitle: 'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)',
    relatedRoute: {
      to: '/projects',
      label: 'See Vercel Board & Multi-Agent projects',
    },
    stack: ['MCP Events', 'Echo Spot', 'GrokBot', 'Muse', 'Dot'],
    featured: true,
  },
  {
    id: 'skills-over-mcp-postman',
    reelNumber: 'REEL 04',
    frameCode: '04A',
    title: 'Skills over MCP at Postman',
    shortTitle: 'Skills over MCP (Postman)',
    tagline:
      'Delivering live, personalized SKILL.md playbooks per user login across Postman App, CLI, and Agent Mode.',
    howItWorks:
      'Shipped Skills over MCP (SEP-2640) at Postman across the desktop App, CLI, and Agent Mode. Instead of hardcoding brittle workflow tools, MCP servers ship playbooks and supporting docs alongside clean primitives—unlocking personalized skill delivery tailored to each user’s login.',
    source: 'x',
    category: 'mcp-agents',
    categoryLabel: 'Skills over MCP',
    dateLabel: 'DEC 10, 2026',
    duration: '01:02',
    poster: '/images/projects/postman-mcp-events.jpg',
    posterAlt: 'Postman MCP demo showcasing Skills over MCP across App, CLI, and Agent Mode',
    orientation: 'landscape',
    videoUrl:
      'https://video.twimg.com/amplify_video/2131042823294091264/vid/avc1/1920x1080/PlGnSoeebPK6xwov.mp4?tag=29',
    watchUrl: 'https://x.com/Infoxicador/status/2131043431178809741',
    watchLabel: 'Watch original on X',
    relatedPostId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
    relatedPostTitle: 'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)',
    relatedRoute: {
      to: '/projects',
      label: 'Browse Postman MCP projects',
    },
    stack: ['Skills over MCP', 'SEP-2640', 'Postman App', 'CLI', 'Agent Mode'],
  },
  {
    id: 'ai-engineer-europe-beyond-components',
    reelNumber: 'REEL 05',
    frameCode: '05A',
    title: 'Beyond Components: Designing Generative UI for MCP Apps',
    shortTitle: 'Beyond Components (AIE Europe ’26)',
    tagline:
      'Featured conference talk comparing predefined components, declarative layouts, and runtime generative UI in MCP Apps.',
    howItWorks:
      'Recorded live at AI Engineer Europe 2026. Breaks down three strategies for building agent interfaces—predefined components, declarative layouts, and model-authored UI at runtime—complete with a live weather-agent demo showing sandboxed HTML, CSS, and JavaScript delivered through MCP Apps.',
    source: 'youtube',
    category: 'talks-broll',
    categoryLabel: 'Conference Talk',
    dateLabel: 'APR 10, 2026',
    duration: 'AIE EU ’26',
    poster: '/images/speaking/ai-engineer-europe-2026.png',
    posterAlt: 'Ruben Casas speaking at AI Engineer Europe 2026 on Designing Generative UI for MCP Apps',
    orientation: 'landscape',
    youtubeId: 'hCMrEfPG2Yg',
    watchUrl: 'https://www.youtube.com/watch?v=hCMrEfPG2Yg',
    watchLabel: 'Watch on YouTube',
    relatedPostId: 'rethinkin-ui-in-agent-driven-systems',
    relatedPostTitle: 'Rethinking UI in Agent-Driven Systems',
    relatedRoute: {
      to: '/speaking',
      label: 'All 29 talks & podcasts',
    },
    stack: ['MCP Apps', 'Generative UI', 'Sandboxed Iframe', 'AI Engineer Europe'],
  },
  {
    id: 'weather-agent-mcp-ui',
    reelNumber: 'REEL 06',
    frameCode: '06A',
    title: 'Weather Agent with MCP-UI',
    shortTitle: 'Weather Agent (MCP-UI)',
    tagline:
      'A generative UI weather agent that fetches live temperatures and restyles itself on the fly—including Windows 95 retro.',
    howItWorks:
      'Built with Postman Flows, MCP-UI, and a Weather API. Fetches the current temperature and generates a live styled UI resource matching whatever aesthetic vibe the user requests inside an MCP-UI host.',
    source: 'youtube',
    category: 'generative-ui',
    categoryLabel: 'Generative UI',
    dateLabel: '2025',
    duration: 'YT DEMO',
    poster: '/images/posts/side-projects-i-dont-have-time/weather-agent.jpeg',
    posterAlt: 'Weather Agent rendered in a retro UI style via MCP-UI',
    orientation: 'landscape',
    youtubeId: 'z1fD9-1R_rw',
    watchUrl: 'https://www.youtube.com/watch?v=z1fD9-1R_rw',
    watchLabel: 'Watch on YouTube',
    relatedPostId: 'sideprojects-i-dont-have-time-for-that',
    relatedPostTitle: "Side Projects? I don't have time for that!",
    stack: ['Postman Flows', 'MCP-UI', 'Weather API'],
  },
  {
    id: 'nano-banana-time-machine',
    reelNumber: 'REEL 07',
    frameCode: '07A',
    title: 'Nano Banana Time Machine',
    shortTitle: 'Nano Banana Time Machine',
    tagline:
      'Upload a photo and transport yourself into another historical era using Gemini Flash Image 2.5 (Nano Banana).',
    howItWorks:
      'A React + TypeScript web app wired to Cloudflare Workers, R2 Storage, Postman Flows, and Nano Banana (Gemini Flash Image 2.5) to run a fast photo upload and era-transformation pipeline.',
    source: 'youtube',
    category: 'generative-ui',
    categoryLabel: 'Side Project',
    dateLabel: '2025',
    duration: 'YT DEMO',
    poster: '/images/posts/side-projects-i-dont-have-time/nano-banana-time-machine.jpeg',
    posterAlt: 'Nano Banana Time Machine web app transforming an uploaded portrait into another era',
    orientation: 'landscape',
    youtubeId: 'y9dDVLVIGTA',
    watchUrl: 'https://www.youtube.com/watch?v=y9dDVLVIGTA',
    watchLabel: 'Watch on YouTube',
    tryUrl: 'https://iwasthere.today/',
    tryLabel: 'Try iwasthere.today',
    relatedPostId: 'sideprojects-i-dont-have-time-for-that',
    relatedPostTitle: "Side Projects? I don't have time for that!",
    stack: ['React', 'Cloudflare Workers', 'R2 Storage', 'Postman Flows', 'Nano Banana'],
  },
  {
    id: 'mcp-ui-shop',
    reelNumber: 'REEL 08',
    frameCode: '08A',
    title: 'Shopify Store MCP-UI.shop',
    shortTitle: 'MCP-UI.shop Storefront',
    tagline:
      'A live Shopify e-commerce store where shoppers browse and purchase t-shirts inside MCP-UI-capable clients.',
    howItWorks:
      'Connects a real Shopify storefront to an MCP Storefront server returning interactive MCP-UI resources, letting users browse and complete purchases inside clients like Goose and Postman’s MCP Inspector.',
    source: 'youtube',
    category: 'generative-ui',
    categoryLabel: 'MCP-UI',
    dateLabel: '2025',
    duration: 'YT DEMO',
    poster: '/images/posts/side-projects-i-dont-have-time/mcp-ui-shop.jpeg',
    posterAlt: 'MCP-UI.shop Shopify storefront t-shirt demo',
    orientation: 'landscape',
    youtubeId: 'cM6nYANYxFc',
    watchUrl: 'https://www.youtube.com/watch?v=cM6nYANYxFc',
    watchLabel: 'Watch on YouTube',
    tryUrl: 'https://mcp-ui.shop/',
    tryLabel: 'Visit mcp-ui.shop',
    relatedPostId: 'sideprojects-i-dont-have-time-for-that',
    relatedPostTitle: "Side Projects? I don't have time for that!",
    stack: ['Shopify', 'MCP Storefront', 'MCP-UI', 'Goose'],
  },
  {
    id: 'city-quest',
    reelNumber: 'REEL 09',
    frameCode: '09A',
    title: 'City Quest: ChatGPT Adventure Game',
    shortTitle: 'City Quest (ChatGPT App)',
    tagline:
      'A ChatGPT-powered city exploration game built for the TanStack Start Hackathon with shareable recap videos.',
    howItWorks:
      'Built with TanStack Start, ChatGPT Apps SDK, Convex, and Nano Banana. ChatGPT acts as a real-world exploration companion as players complete city quests and generate a personalized recap video at the end.',
    source: 'youtube',
    category: 'generative-ui',
    categoryLabel: 'ChatGPT App',
    dateLabel: '2025',
    duration: 'YT DEMO',
    poster: '/images/posts/side-projects-i-dont-have-time/city-quest-thumb.png',
    posterAlt: 'City Quest ChatGPT adventure game interface',
    orientation: 'landscape',
    youtubeId: 'MJ5RtWxOiZc',
    watchUrl: 'https://www.youtube.com/watch?v=MJ5RtWxOiZc&t=30s',
    watchLabel: 'Watch on YouTube',
    tryUrl: 'https://city-quest.netlify.app',
    tryLabel: 'Try city-quest.netlify.app',
    relatedPostId: 'sideprojects-i-dont-have-time-for-that',
    relatedPostTitle: "Side Projects? I don't have time for that!",
    stack: ['TanStack Start', 'ChatGPT Apps SDK', 'Convex', 'Nano Banana'],
  },
  {
    id: 'wing-foil-broll',
    reelNumber: 'REEL 10',
    frameCode: '10B',
    title: 'Bonus B-Roll: Wingfoiling on the South Coast',
    shortTitle: 'Wingfoiling (Bonus B-Roll)',
    tagline:
      'Wind + water + board. Sounds made up, actually real—the human side quest outside the IDE.',
    howItWorks:
      'Native local MP4 clip from Ruben’s wingfoiling sessions, paired with his About page character sheet alongside cold-water swimming, paddleboarding, music (4 instruments), and a former life as a London tour guide.',
    source: 'local',
    category: 'talks-broll',
    categoryLabel: 'Bonus B-Roll',
    dateLabel: 'OFF-CLOCK',
    duration: 'LOCAL MP4',
    poster: '/images/posts/what-codex-thinks-about-me/wing-what.jpeg',
    posterAlt: 'Ruben Casas wingfoiling on the water',
    orientation: 'landscape',
    videoUrl: '/videos/wing-foil.mp4',
    watchLabel: 'Native MP4 in Screening Bay',
    relatedPostId: 'this-is-what-codex-thinks-about-me',
    relatedPostTitle: 'This is what Codex thinks about me',
    relatedRoute: {
      to: '/about',
      label: 'Read the full About page',
    },
    stack: ['Local MP4', 'Side Quest', 'South East England'],
  },
]

export const DEMO_CATEGORIES: { id: 'all' | DemoCategory; label: string }[] = [
  { id: 'all', label: 'All Reels' },
  { id: 'mcp-agents', label: 'MCP & Agents' },
  { id: 'generative-ui', label: 'Generative UI & Apps' },
  { id: 'talks-broll', label: 'Talks & B-Roll' },
]
