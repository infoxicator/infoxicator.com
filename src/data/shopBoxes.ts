import { getProjectById, type Project } from './projects'

export type BoxMotif =
  | 'nb3-lab'
  | 'f1-race-engineer'
  | 'drawlings-3d'
  | 'mcp-ui-shop'
  | 'mcp-expansions'
  | 'time-machine'
  | 'city-quest'
  | 'postman-mcp-events'

export interface ShopBoxEdition {
  projectId: string
  project: Project
  modelNo: string
  shortTitle: string
  subtitle: string
  platformMark: string
  editionTag: string
  motif: BoxMotif
  pigment: string
  spineColor: string
  inkColor: '#FFFEFA' | '#161616'
  accentColor: string
  hasPaperclip?: boolean
  insertLabel?: string
  whatsInside: string
  howItWorks: string
  primaryActionLabel: string
  relatedPostId: string
  relatedPostNote: string
}

function requireProject(id: string): Project {
  const project = getProjectById(id)
  if (!project) {
    throw new Error(`Missing project in src/data/projects.ts: ${id}`)
  }
  return project
}

export const shopBoxEditions: ShopBoxEdition[] = [
  {
    projectId: 'nb3-demos',
    project: requireProject('nb3-demos'),
    modelNo: 'RC-01',
    shortTitle: 'NB3 Lab',
    subtitle: 'Four interactive Nano Banana 3 experiments',
    platformMark: 'WEBGL · THREE.JS',
    editionTag: 'LAB EDITION',
    motif: 'nb3-lab',
    pigment: '#E8542E',
    spineColor: '#B83D1D',
    inkColor: '#FFFEFA',
    accentColor: '#FFE5B4',
    hasPaperclip: true,
    insertLabel: '4 DEMOS',
    whatsInside:
      'Four playable Nano Banana 3 experiments in one studio anthology: Drop Gravity (layered SVG physics), Inspect Reality (live DOM text editing inside photos), Infinite Myst (2.5D portal dioramas), and Torch Mode (build-time 3D relighting).',
    howItWorks:
      'Pairs Nano Banana 3 image generation with Three.js, WebGL shaders, and Matter.js physics so generated scenes respond dynamically to lighting, gravity, and direct DOM inspection in the browser.',
    primaryActionLabel: 'Try NB3 Lab',
    relatedPostId: 'sideprojects-i-dont-have-time-for-that',
    relatedPostNote: 'On shipping focused weekend experiments rapidly',
  },
  {
    projectId: 'f1-race-engineer',
    project: requireProject('f1-race-engineer'),
    modelNo: 'RC-02',
    shortTitle: 'F1 Race Engineer',
    subtitle: 'Proactive pit strategy via MCP Events',
    platformMark: 'MCP APPS · EVENTS',
    editionTag: 'PIT RADIO',
    motif: 'f1-race-engineer',
    pigment: '#2347E0',
    spineColor: '#1935AB',
    inkColor: '#FFFEFA',
    accentColor: '#F2C93B',
    insertLabel: 'CHAOS MODE',
    whatsInside:
      'A 3D F1 racing game embedded inside an MCP App where ChatGPT acts as your live race engineer—reacting over team radio when rain, yellow flags, or safety cars trigger in Chaos Mode.',
    howItWorks:
      'Streams live race telemetry and track-condition incidents out of the MCP App via MCP Events so the agent pushes proactive pit-wall calls without waiting for manual user prompts. Open-source repository included.',
    primaryActionLabel: 'Watch Demo on X',
    relatedPostId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
    relatedPostNote: 'Part 3: Event-driven MCP & what comes after tool calling',
  },
  {
    projectId: 'drawlings-3d',
    project: requireProject('drawlings-3d'),
    modelNo: 'RC-03',
    shortTitle: 'Drawlings 3D',
    subtitle: "Kids' paper drawings to playable 3D",
    platformMark: '3D · WEBGL',
    editionTag: 'FAMILY BUILD',
    motif: 'drawlings-3d',
    pigment: '#F2C93B',
    spineColor: '#CCA41F',
    inkColor: '#161616',
    accentColor: '#E8542E',
    hasPaperclip: true,
    insertLabel: 'PRINT SHEET',
    whatsInside:
      "A weekend family build that converts hand-colored paper drawings into playable 3D characters roaming inside an interactive winter village right in the browser.",
    howItWorks:
      'Print a character sheet, color it on real paper, snap a photo, and let the AI generation pipeline convert the drawing into a rigged 3D WebGL character deployed on Vercel.',
    primaryActionLabel: 'Try Drawlings 3D',
    relatedPostId: 'sideprojects-i-dont-have-time-for-that',
    relatedPostNote: 'How small creative builds happen between work and family',
  },
  {
    projectId: 'mcp-ui-shop',
    project: requireProject('mcp-ui-shop'),
    modelNo: 'RC-04',
    shortTitle: 'MCP-UI Shop',
    subtitle: 'Shopify storefront for MCP-aware clients',
    platformMark: 'SHOPIFY · MCP-UI',
    editionTag: 'STOREFRONT',
    motif: 'mcp-ui-shop',
    pigment: '#1A1A1C',
    spineColor: '#0D0D0F',
    inkColor: '#FFFEFA',
    accentColor: '#E8542E',
    insertLabel: 'LIVE STORE',
    whatsInside:
      'A real Shopify storefront wired for MCP-UI so developers can browse merchandise and complete shirt purchases directly inside MCP-aware clients like Goose and agent apps.',
    howItWorks:
      'Exposes the Shopify catalog and checkout flow through an MCP Storefront server returning interactive MCP-UI surfaces that render inside supporting AI hosts.',
    primaryActionLabel: 'Visit MCP-UI.shop',
    relatedPostId: 'rethinkin-ui-in-agent-driven-systems',
    relatedPostNote: 'Why agent-driven apps need interactive UI beyond text chat',
  },
  {
    projectId: 'mcp-expansions-birthday',
    project: requireProject('mcp-expansions-birthday'),
    modelNo: 'RC-05',
    shortTitle: 'MCP Expansions',
    subtitle: 'Pack showcase & 2nd birthday tribute',
    platformMark: 'MCP · INTERACTIVE',
    editionTag: '2ND EDITION',
    motif: 'mcp-expansions',
    pigment: '#1D6B4A',
    spineColor: '#134E35',
    inkColor: '#FFFEFA',
    accentColor: '#F2C93B',
    insertLabel: 'YEAR 02',
    whatsInside:
      'An interactive web showcase for the MCP Expansions Pack paired with an anniversary tribute video celebrating two years of the Model Context Protocol ecosystem.',
    howItWorks:
      'Built as a crisp interactive web exhibit hosted on Vercel, presenting protocol expansion modules alongside the anniversary film in one collectible package.',
    primaryActionLabel: 'Open MCP Expansions',
    relatedPostId: 'mcp-won-now-what-designing-mcp-servers-in-2026',
    relatedPostNote: 'Part 2: Designing maintainable MCP servers in 2026',
  },
  {
    projectId: 'nano-banana-time-machine',
    project: requireProject('nano-banana-time-machine'),
    modelNo: 'RC-06',
    shortTitle: 'Time Machine',
    subtitle: 'Photo era-travel with Nano Banana',
    platformMark: 'CF WORKERS · R2',
    editionTag: 'IWASTHERE',
    motif: 'time-machine',
    pigment: '#6D28D9',
    spineColor: '#4E1AA3',
    inkColor: '#FFFEFA',
    accentColor: '#F2C93B',
    hasPaperclip: true,
    insertLabel: 'ERA SLIP',
    whatsInside:
      'A web photo time machine at iwasthere.today that takes any uploaded photo and restyles the scene into another historical era.',
    howItWorks:
      'Combines a React + TypeScript frontend with Cloudflare Workers, R2 object storage, Postman Flows orchestration, and Nano Banana image generation for a fast upload-to-transform pipeline.',
    primaryActionLabel: 'Try Time Machine',
    relatedPostId: 'sideprojects-i-dont-have-time-for-that',
    relatedPostNote: 'Full behind-the-scenes build notes for Time Machine',
  },
  {
    projectId: 'city-quest',
    project: requireProject('city-quest'),
    modelNo: 'RC-07',
    shortTitle: 'City Quest',
    subtitle: 'ChatGPT adventure game & recap video',
    platformMark: 'CHATGPT APPS SDK',
    editionTag: 'QUEST MAP',
    motif: 'city-quest',
    pigment: '#BE185D',
    spineColor: '#8F0F44',
    inkColor: '#FFFEFA',
    accentColor: '#FFE5B4',
    insertLabel: 'ROUTE CARD',
    whatsInside:
      'A ChatGPT-powered city exploration game that guides players through interactive urban quests and compiles a shareable recap video at the end of the run.',
    howItWorks:
      'Runs on TanStack Start and Convex paired with the ChatGPT Apps SDK and Nano Banana to coordinate quest state inside ChatGPT and generate the souvenir recap.',
    primaryActionLabel: 'Play City Quest',
    relatedPostId: 'how-i-reversed-engineer-chatgpt-apps-iframe',
    relatedPostNote: 'How the ChatGPT Apps double-iframe sandbox works under the hood',
  },
  {
    projectId: 'postman-mcp-events',
    project: requireProject('postman-mcp-events'),
    modelNo: 'RC-08',
    shortTitle: 'Postman MCP Events',
    subtitle: 'SEP-3415 across App, CLI & Agent Mode',
    platformMark: 'POSTMAN · SEP-3415',
    editionTag: 'DEV TOOLS',
    motif: 'postman-mcp-events',
    pigment: '#334155',
    spineColor: '#1E293B',
    inkColor: '#FFFEFA',
    accentColor: '#E8542E',
    insertLabel: 'SPEC SHEET',
    whatsInside:
      'Official MCP Events (SEP-3415) support shipped inside Postman across the desktop client, Postman CLI, and Agent Mode—complete with push, poll, and a built-in free HTTPS webhook.',
    howItWorks:
      'Lets both human developers and autonomous coding agents subscribe to, inspect, and debug event-driven MCP servers locally without standing up external tunnel infrastructure.',
    primaryActionLabel: 'Watch Demo on X',
    relatedPostId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
    relatedPostNote: 'Part 3: Why MCP Events unlock asynchronous agent workflows',
  },
]
