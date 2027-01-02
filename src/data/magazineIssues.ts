import { getPostById, type BlogPost } from '~/data/posts'
import { getProjectById, type Project } from '~/data/projects'
import { speakingItems, type SpeakingItem } from '~/data/speaking'

export interface MagazineIssueConfig {
  id: string
  issueNumber: string
  volume: string
  editionLabel: string
  cityYear: string
  releaseDate: string
  shortRackTitle: string
  coverHeadline: string
  coverSubtitle: string
  starburstTop: string
  starburstBottom: string
  tickerText: string
  coverImage: string
  coverImageAlt: string
  issnCode: string
  editorNote: string
  slidesNote: string
  talkIds: string[]
  postIds: string[]
  projectIds: string[]
}

export interface MagazineIssue extends MagazineIssueConfig {
  talks: SpeakingItem[]
  posts: BlogPost[]
  projects: Project[]
}

const issueConfigs: MagazineIssueConfig[] = [
  {
    id: 'issue-06',
    issueNumber: '06',
    volume: 'VOL. 2026',
    editionLabel: 'KEYNOTE EDITION',
    cityYear: 'TOKYO / LONDON 2026',
    releaseDate: 'SEP–OCT 2026',
    shortRackTitle: 'MCP Tool Design',
    coverHeadline: 'DO TOOLS STILL MATTER?',
    coverSubtitle: 'MCP Tool Design in the Age of Code Mode',
    starburstTop: 'NEW ISSUE',
    starburstBottom: '3-PART MCP',
    tickerText: 'AGNTCON + MCPCON JAPAN • APIDAYS LONDON • MCP BEST PRACTICES PARTS 1–3',
    coverImage: '/images/speaking/mcp-con-japan-2026.png',
    coverImageAlt: 'Do Tools Still Matter? MCP Tool Design in the Age of Code Mode at AGNTcon + MCPCon Japan 2026',
    issnCode: '2026-0609',
    editorNote:
      'Comparing workflow-oriented tools, tool discovery, and Code Mode across real benchmarks—paired with the complete 3-part MCP Best Practices series and Postman MCP Events & CLI builds.',
    slidesNote:
      'Conference slide decks are not published separately; browse the official Tokyo & London session listings and the full written series below.',
    talkIds: [
      'talk-mcpcon-japan-tool-design-code-mode-2026',
      'talk-apidays-london-tool-design-code-mode-2026',
    ],
    postIds: [
      'tool-calling-was-just-the-warm-up-mcp-in-2027',
      'mcp-won-now-what-designing-mcp-servers-in-2026',
      'mcp-isnt-dead-mcp-best-practices-are',
    ],
    projectIds: ['postman-mcp-events', 'postman-mcp-cli-scripts'],
  },
  {
    id: 'issue-05',
    issueNumber: '05',
    volume: 'VOL. 2026',
    editionLabel: 'AI ENGINEER SPECIAL',
    cityYear: 'LONDON / EUROPE 2026',
    releaseDate: 'APR 2026',
    shortRackTitle: 'Generative UI',
    coverHeadline: 'BEYOND COMPONENTS',
    coverSubtitle: 'Designing Generative UI for MCP Apps',
    starburstTop: 'FULL VIDEO',
    starburstBottom: 'LIVE DEMO',
    tickerText: 'AI ENGINEER EUROPE 2026 • YOUTUBE RECORDING • MCP-UI SHOP & WEATHER AGENT',
    coverImage: '/images/speaking/ai-engineer-europe-2026.png',
    coverImageAlt: 'Beyond Components: Designing Generative UI for MCP Apps at AI Engineer Europe 2026',
    issnCode: '2026-0504',
    editorNote:
      'Three patterns for agent interfaces—predefined components, declarative layouts, and runtime model-generated UI—featuring the live Weather Agent demo and ChatGPT iframe sandbox teardown.',
    slidesNote:
      'Full talk recording is available on YouTube (AI Engineer Europe 2026); standalone slide deck is not hosted separately.',
    talkIds: [
      'youtube-ai-engineer-europe-generative-ui-2026',
      'talk-ai-engineer-europe-generative-ui-mcp-apps-2026',
    ],
    postIds: [
      'rethinkin-ui-in-agent-driven-systems',
      'how-i-reversed-engineer-chatgpt-apps-iframe',
    ],
    projectIds: ['mcp-ui-shop', 'weather-agent-mcp-ui'],
  },
  {
    id: 'issue-04',
    issueNumber: '04',
    volume: 'VOL. 2026',
    editionLabel: 'WARSAW DISPATCH',
    cityYear: 'WARSAW 2026',
    releaseDate: 'SEP 2026',
    shortRackTitle: 'Future of AI UI',
    coverHeadline: 'THE FUTURE OF AI UI',
    coverSubtitle: 'Beyond Components & Shared Visual Artifacts',
    starburstTop: 'AGENT CONF',
    starburstBottom: 'WATCH NOW',
    tickerText: 'AGENT CONF WARSAW 2026 • CHROME WEB MCP • OFFICIAL MCP APPS INTEGRATION',
    coverImage: '/images/speaking/cityjs-london-generative-ui-2026.png',
    coverImageAlt: 'Beyond Components: The Future of AI UI — Agent Conf Warsaw & CityJS London 2026',
    issnCode: '2026-0409',
    editorNote:
      'What comes after chat? Recorded in Warsaw, examining shared visual artifacts where people and agents inspect, edit, and collaborate together—paired with Chrome Web MCP and Postman MCP Apps.',
    slidesNote:
      'Full conference recording is available on YouTube; standalone slides are not published separately.',
    talkIds: [
      'youtube-agent-conf-future-of-ai-ui-2026',
      'talk-cityjs-london-react-beyond-components-2026',
    ],
    postIds: [
      'chrome-just-dropped-web-mcp',
      'rethinkin-ui-in-agent-driven-systems',
    ],
    projectIds: ['postman-mcp-apps-integration'],
  },
  {
    id: 'issue-03',
    issueNumber: '03',
    volume: 'VOL. 2026',
    editionLabel: 'PODCAST SPECIAL',
    cityYear: 'PODCAST SPECIAL 2026',
    releaseDate: 'JUN 2026',
    shortRackTitle: 'Product Judgment',
    coverHeadline: 'AI-ERA PRODUCT JUDGMENT',
    coverSubtitle: 'Demos, Feedback Loops & Shipping Fast',
    starburstTop: 'PODCAST',
    starburstBottom: 'W/ KENT C.',
    tickerText: 'EPIC PRODUCT ENGINEER • VERIFICATION LOOP DEBT • NB3 LAB & DRAWLINGS 3D',
    coverImage: '/images/speaking/epic-product-engineer-2026.png',
    coverImageAlt: 'Demos, feedback loops, and AI-era product judgment with Kent C. Dodds',
    issnCode: '2026-0306',
    editorNote:
      'In conversation with Kent C. Dodds on turning customer pain points into rapid demos, avoiding verification loop debt, and why cheaper implementation raises the bar for product judgment.',
    slidesNote:
      'Podcast interview special on Become an Epic Product Engineer—no slide deck applies.',
    talkIds: ['podcast-epic-product-engineer-demos-feedback-loops-2026'],
    postIds: [
      'verification-loop-debt-is-the-new-tech-debt',
      'my-poor-mans-ai-coding-setup',
      'sideprojects-i-dont-have-time-for-that',
    ],
    projectIds: ['nb3-demos', 'drawlings-3d'],
  },
  {
    id: 'issue-02',
    issueNumber: '02',
    volume: 'VOL. 2025',
    editionLabel: 'PERFORMANCE ISSUE',
    cityYear: 'US 2025',
    releaseDate: 'NOV 2025',
    shortRackTitle: '2x Faster Launch',
    coverHeadline: 'LAUNCH TWICE AS FAST',
    coverSubtitle: 'How We Made Postman Start in Half the Time',
    starburstTop: '2X FASTER',
    starburstBottom: 'ELECTRON',
    tickerText: 'REACT SUMMIT US 2025 • TIME TO USABILITY (TTU) • POSTMAN LAUNCH PERFORMANCE',
    coverImage: '/images/speaking/postman-in-half-time.jpeg',
    coverImageAlt: 'This Is How We Made Postman Launch Twice as Fast at React Summit US 2025',
    issnCode: '2025-0211',
    editorNote:
      'Five field-tested performance lessons from halving Postman Electron startup time—paired with Time to Usability (TTU) and a clear-eyed look at React’s trajectory.',
    slidesNote:
      'Full talk session is published on GitNation; standalone slide deck is not hosted separately.',
    talkIds: ['talk-react-summit-us-2025'],
    postIds: [
      'introducing-a-new-web-vital-time-to-usability-ttu',
      'is-react-going-anywhere',
    ],
    projectIds: ['postman-app-launch-performance'],
  },
  {
    id: 'issue-01',
    issueNumber: '01',
    volume: 'VOL. 2023',
    editionLabel: 'ARCHIVE EDITION',
    cityYear: 'LONDON ARCHIVE',
    releaseDate: '2021–2023',
    shortRackTitle: 'Micro-Frontends',
    coverHeadline: 'MICRO-FRONTENDS ARCHIVE',
    coverSubtitle: 'Evolution, Risks & Rules at Enterprise Scale',
    starburstTop: 'COLLECTOR',
    starburstBottom: 'ARCHIVE',
    tickerText: 'QCON LONDON • CITYJS • REACT ADVANCED • ONE APP MICRO-FRONTEND FRAMEWORK',
    coverImage: '/images/speaking/monolith-to-micro-frontends.png',
    coverImageAlt: 'Micro-Frontends: Evolution & Risks — QCon London, CityJS & React Advanced Archive',
    issnCode: '2023-0110',
    editorNote:
      'The complete London architecture trilogy—from monoliths and modular monoliths to micro-frontends—spanning QCon London, CityJS, React Advanced, four foundational essays, and One App.',
    slidesNote:
      'Full conference recordings are available via YouTube and GitNation; slide decks are not archived separately.',
    talkIds: [
      'talk-W4biNjfmvvI',
      'talk-R8dTiT9nKow',
      'talk-monolith-to-microfrontends',
    ],
    postIds: [
      'the-story-of-micro-frontends',
      'the-risks-of-micro-frontends',
      'rules-of-micro-frontends',
      'what-are-micro-frontends-really',
    ],
    projectIds: ['one-app-micro-frontend-framework'],
  },
]

function getSpeakingItemById(id: string): SpeakingItem | undefined {
  return speakingItems.find((item) => item.id === id)
}

export const magazineIssues: MagazineIssue[] = issueConfigs.map((config) => ({
  ...config,
  talks: config.talkIds
    .map((id) => getSpeakingItemById(id))
    .filter((item): item is SpeakingItem => Boolean(item)),
  posts: config.postIds
    .map((id) => getPostById(id))
    .filter((post): post is BlogPost => Boolean(post)),
  projects: config.projectIds
    .map((id) => getProjectById(id))
    .filter((project): project is Project => Boolean(project)),
}))

export function getSpeakingPrimaryUrl(item: SpeakingItem): string | undefined {
  if (item.youtubeId) {
    return `https://www.youtube.com/watch?v=${item.youtubeId}`
  }
  return item.url
}

export function getSpeakingActionLabel(item: SpeakingItem): string {
  if (item.youtubeId) {
    return 'Watch Recording (YouTube)'
  }
  if (item.type === 'podcast') {
    return 'Listen to Episode'
  }
  if (item.url?.includes('gitnation.com')) {
    return 'Watch Talk (GitNation)'
  }
  return 'Event Session Details'
}

export function getProjectPrimaryUrl(project: Project): string | undefined {
  return project.link || project.github || project.x || project.youtube
}
