import { getPostById, type BlogPost } from '~/data/posts'
import { getProjectById, type Project } from '~/data/projects'
import { speakingItems, type SpeakingItem } from '~/data/speaking'

export type StitchMotif = 'chevron' | 'frame' | 'satin' | 'loop' | 'running'

export interface ThreadDefinition {
  id: string
  number: string
  title: string
  shortTitle: string
  stitchMotif: StitchMotif
  stitchName: string
  color: string
  inkColor: string
  washColor: string
  summary: string
  postIds: string[]
  speakingIds: string[]
  projectIds: string[]
}

export interface ResolvedThread extends ThreadDefinition {
  posts: BlogPost[]
  talks: SpeakingItem[]
  projects: Project[]
  totalReadMinutes: number
}

export const threadDefinitions: ThreadDefinition[] = [
  {
    id: 'mcp-protocol-design',
    number: '01',
    title: 'MCP & Protocol Design',
    shortTitle: 'MCP & Protocols',
    stitchMotif: 'chevron',
    stitchName: 'Chevron Running Stitch',
    color: '#3B6FA8',
    inkColor: '#234973',
    washColor: 'rgba(59, 111, 168, 0.10)',
    summary:
      'From rethinking brittle MCP server habits to designing workflow-oriented tools, event-driven protocols, and browser-native Web MCP.',
    postIds: [
      'mcp-isnt-dead-mcp-best-practices-are',
      'mcp-won-now-what-designing-mcp-servers-in-2026',
      'tool-calling-was-just-the-warm-up-mcp-in-2027',
      'chrome-just-dropped-web-mcp',
    ],
    speakingIds: ['talk-mcpcon-japan-tool-design-code-mode-2026'],
    projectIds: ['postman-mcp-events'],
  },
  {
    id: 'generative-agent-ui',
    number: '02',
    title: 'Generative & Agent UI',
    shortTitle: 'Generative UI',
    stitchMotif: 'frame',
    stitchName: 'Boxed Frame Stitch',
    color: '#C84343',
    inkColor: '#962828',
    washColor: 'rgba(200, 67, 67, 0.10)',
    summary:
      'How interfaces move beyond static component trees into sandboxed double-iframe MCP Apps and model-authored visual artifacts.',
    postIds: [
      'rethinkin-ui-in-agent-driven-systems',
      'how-i-reversed-engineer-chatgpt-apps-iframe',
      'building-a-loading-component-using-chatgpt',
    ],
    speakingIds: [
      'youtube-ai-engineer-europe-generative-ui-2026',
      'youtube-agent-conf-future-of-ai-ui-2026',
    ],
    projectIds: ['mcp-ui-shop', 'weather-agent-mcp-ui'],
  },
  {
    id: 'ai-coding-verification-loops',
    number: '03',
    title: 'AI Coding & Verification Loops',
    shortTitle: 'Verification Loops',
    stitchMotif: 'satin',
    stitchName: 'Diagonal Satin Stitch',
    color: '#366A56',
    inkColor: '#224739',
    washColor: 'rgba(54, 106, 86, 0.10)',
    summary:
      'Pragmatic setups for shipping with coding agents in production, paying down verification loop debt, and sharpening product judgment.',
    postIds: [
      'my-poor-mans-ai-coding-setup',
      'verification-loop-debt-is-the-new-tech-debt',
      'this-is-what-codex-thinks-about-me',
    ],
    speakingIds: ['podcast-epic-product-engineer-demos-feedback-loops-2026'],
    projectIds: ['t3code-grokbot-mcp-events'],
  },
  {
    id: 'shipping-side-projects-demos',
    number: '04',
    title: 'Shipping Side Projects & Demos',
    shortTitle: 'Side Projects & Demos',
    stitchMotif: 'loop',
    stitchName: 'Looped Knot Stitch',
    color: '#B07818',
    inkColor: '#7A510B',
    washColor: 'rgba(176, 120, 24, 0.11)',
    summary:
      'Turning curiosity into weekend demos, 3D toys, live telemetry experiments, and small shipping loops that teach faster than theory.',
    postIds: [
      'sideprojects-i-dont-have-time-for-that',
      'dark-mode-is-dead-here-is-an-alternative',
      'how-i-translated-my-next-js-blog',
    ],
    speakingIds: [],
    projectIds: [
      'nb3-demos',
      'drawlings-3d',
      'f1-race-engineer',
      'nano-banana-time-machine',
    ],
  },
  {
    id: 'frontend-architecture-micro-frontends',
    number: '05',
    title: 'Frontend Architecture & Micro-Frontends',
    shortTitle: 'Frontend Architecture',
    stitchMotif: 'running',
    stitchName: 'Dotted Running Stitch',
    color: '#4C4F82',
    inkColor: '#32345C',
    washColor: 'rgba(76, 79, 130, 0.10)',
    summary:
      'The complete nine-part arc on scaling frontend teams: micro-frontends, modular monoliths, trade-offs, React longevity, and Time to Usability.',
    postIds: [
      'the-story-of-micro-frontends',
      'what-are-micro-frontends-really',
      'rules-of-micro-frontends',
      'the-case-against-dry-micro-frontends-edition',
      'modular-monoliths-have-we-come-full-circle',
      'the-risks-of-micro-frontends',
      'micro-frontends-faqs',
      'is-react-going-anywhere',
      'introducing-a-new-web-vital-time-to-usability-ttu',
    ],
    speakingIds: ['talk-react-summit-us-2025', 'talk-W4biNjfmvvI'],
    projectIds: ['one-app-micro-frontend-framework'],
  },
]

function parseReadMinutes(readingTime: string): number {
  const match = readingTime.match(/\d+/)
  return match ? Number(match[0]) : 5
}

function getSpeakingById(id: string): SpeakingItem | undefined {
  return speakingItems.find((item) => item.id === id)
}

export function getResolvedThreads(): ResolvedThread[] {
  return threadDefinitions.map((thread) => {
    const posts = thread.postIds
      .map((id) => getPostById(id))
      .filter((post): post is BlogPost => Boolean(post))

    const talks = thread.speakingIds
      .map((id) => getSpeakingById(id))
      .filter((talk): talk is SpeakingItem => Boolean(talk))

    const threadProjects = thread.projectIds
      .map((id) => getProjectById(id))
      .filter((project): project is Project => Boolean(project))

    const totalReadMinutes = posts.reduce(
      (sum, post) => sum + parseReadMinutes(post.readingTime),
      0
    )

    return {
      ...thread,
      posts,
      talks,
      projects: threadProjects,
      totalReadMinutes,
    }
  })
}

export function getThreadForPostId(postId: string): ThreadDefinition | undefined {
  return threadDefinitions.find((thread) => thread.postIds.includes(postId))
}
