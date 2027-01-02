import { type BlogPost, getAllPosts, getPostById } from '~/data/posts'
import {
  type Project,
  getAllProjects,
  getProjectById,
  getProjectPrimaryUrl,
} from '~/data/projects'
import { type SpeakingItem, getAllSpeakingItems } from '~/data/speaking'
import { buildUrl } from '~/utils/site'

export type SwitchboardTopicId =
  | 'mcp-architecture'
  | 'generative-ui'
  | 'ai-coding'
  | 'frontend-scale'
  | 'side-projects'

export interface TopicSwitch {
  id: SwitchboardTopicId
  code: string
  label: string
  summary: string
  postIds: string[]
  talkIds: string[]
  projectIds: string[]
}

export interface AssembledReadingList {
  topic: TopicSwitch
  posts: BlogPost[]
  talks: SpeakingItem[]
  projects: Project[]
  rpcRequest: {
    jsonrpc: '2.0'
    id: string
    method: 'tools/call'
    params: {
      name: 'assemble_reading_list'
      arguments: {
        topic: SwitchboardTopicId
      }
    }
  }
}

export interface SwitchboardResource {
  uri: string
  kind: 'posts' | 'talks' | 'projects'
  title: string
  description: string
  mimeType: string
  dateLabel: string
  href: string
  internalPath?: string
  external?: boolean
  meta: string
}

export interface PromptStep {
  order: string
  kind: 'post' | 'talk' | 'project'
  title: string
  note: string
  uri: string
  href: string
  internalPostId?: string
  external?: boolean
  meta: string
}

export interface GuidedPrompt {
  id: string
  name: string
  title: string
  code: string
  description: string
  steps: PromptStep[]
}

export interface ReleaseEvent {
  id: string
  eventType: 'post.published' | 'talk.recorded' | 'talk.scheduled' | 'podcast.released' | 'meetup.hosted' | 'livestream.aired'
  date: string
  title: string
  source: string
  uri: string
  href: string
  internalPostId?: string
  external?: boolean
}

export const TOPIC_SWITCHES: TopicSwitch[] = [
  {
    id: 'mcp-architecture',
    code: 'SW-01',
    label: 'MCP Architecture & Events',
    summary:
      'Tool design vs. Code Mode, SEP-3415 event-driven servers, Web MCP, and the 3-part MCP Best Practices series.',
    postIds: [
      'tool-calling-was-just-the-warm-up-mcp-in-2027',
      'mcp-won-now-what-designing-mcp-servers-in-2026',
      'mcp-isnt-dead-mcp-best-practices-are',
      'chrome-just-dropped-web-mcp',
    ],
    talkIds: [
      'talk-mcpcon-japan-tool-design-code-mode-2026',
      'talk-apidays-london-tool-design-code-mode-2026',
      'livestream-8IDGOU02u4g',
    ],
    projectIds: [
      'postman-mcp-events',
      'f1-race-engineer',
      'multi-agent-mcp-events',
      't3code-grokbot-mcp-events',
      'postman-mcp-cli-scripts',
    ],
  },
  {
    id: 'generative-ui',
    code: 'SW-02',
    label: 'Generative UI & MCP Apps',
    summary:
      'Static templates vs. declarative layouts vs. runtime-generated UI, double-iframe sandboxes, and production MCP Apps.',
    postIds: [
      'rethinkin-ui-in-agent-driven-systems',
      'how-i-reversed-engineer-chatgpt-apps-iframe',
      'chrome-just-dropped-web-mcp',
      'tool-calling-was-just-the-warm-up-mcp-in-2027',
    ],
    talkIds: [
      'youtube-ai-engineer-europe-generative-ui-2026',
      'youtube-agent-conf-future-of-ai-ui-2026',
      'talk-cityjs-london-react-beyond-components-2026',
      'talk-the-future-of-mcp-apps-2026',
      'talk-mcp-connect-day-paris-2026',
    ],
    projectIds: [
      'postman-mcp-apps-integration',
      'postman-mcp-ui',
      'doom-in-slack',
      'pong-luna-vs-jev',
      'weather-agent-mcp-ui',
      'mcp-ui-shop',
    ],
  },
  {
    id: 'ai-coding',
    code: 'SW-03',
    label: 'AI Coding & Verification',
    summary:
      'Verification loop debt, practical production setups, automated MCP E2E testing, and agent feedback loops.',
    postIds: [
      'verification-loop-debt-is-the-new-tech-debt',
      'my-poor-mans-ai-coding-setup',
      'this-is-what-codex-thinks-about-me',
      'building-a-loading-component-using-chatgpt',
    ],
    talkIds: [
      'podcast-epic-product-engineer-demos-feedback-loops-2026',
      'pomerium-livestream-chatgpt-apps',
      'podcast-the-flow-postman-ai-mcp-apps-2026',
    ],
    projectIds: [
      'postman-mcp-cli-scripts',
      't3code-grokbot-mcp-events',
      'vercel-board-bots',
      'postman-chatgpt-apps-integration',
    ],
  },
  {
    id: 'frontend-scale',
    code: 'SW-04',
    label: 'Frontend Architecture & Scale',
    summary:
      'Time to Usability (TTU), Electron launch performance, large-scale migrations, and pragmatic micro-frontends.',
    postIds: [
      'introducing-a-new-web-vital-time-to-usability-ttu',
      'what-are-micro-frontends-really',
      'the-risks-of-micro-frontends',
      'modular-monoliths-have-we-come-full-circle',
      'rules-of-micro-frontends',
    ],
    talkIds: [
      'talk-react-summit-us-2025',
      'podcast-podrocket-migrations',
      'talk-W4biNjfmvvI',
      'talk-R8dTiT9nKow',
      'talk-monolith-to-microfrontends',
    ],
    projectIds: [
      'postman-app-launch-performance',
      'postman-vscode-extension',
      'one-app-micro-frontend-framework',
    ],
  },
  {
    id: 'side-projects',
    code: 'SW-05',
    label: 'Side Projects & Demos',
    summary:
      'Weekend builds, interactive WebGL/3D demos, kids’ drawings in 3D, and shipping fast prototypes to learn in public.',
    postIds: [
      'sideprojects-i-dont-have-time-for-that',
      'my-experience-at-react-summit-amsterdam',
      'dark-mode-is-dead-here-is-an-alternative',
    ],
    talkIds: [
      'podcast-epic-product-engineer-demos-feedback-loops-2026',
      'meetup-postman-agents-and-apis-london-2026',
      'podcast-compressed-fm',
    ],
    projectIds: [
      'nb3-demos',
      'drawlings-3d',
      'f1-race-engineer',
      'city-quest',
      'nano-banana-time-machine',
      'mcp-expansions-birthday',
    ],
  },
]

export function getSpeakingUrl(item: SpeakingItem): string {
  if (item.youtubeId) {
    return `https://www.youtube.com/watch?v=${item.youtubeId}`
  }
  if (item.url) {
    return item.url
  }
  return '/speaking'
}

export function isExternalHref(href: string): boolean {
  return href.startsWith('http://') || href.startsWith('https://')
}

export function assembleReadingList(topicId: SwitchboardTopicId): AssembledReadingList {
  const topic = TOPIC_SWITCHES.find((t) => t.id === topicId) ?? TOPIC_SWITCHES[0]
  const allSpeaking = getAllSpeakingItems()

  const posts = topic.postIds
    .map((id) => getPostById(id))
    .filter((p): p is BlogPost => Boolean(p))

  const talks = topic.talkIds
    .map((id) => allSpeaking.find((item) => item.id === id))
    .filter((t): t is SpeakingItem => Boolean(t))

  const projects = topic.projectIds
    .map((id) => getProjectById(id))
    .filter((p): p is Project => Boolean(p))

  return {
    topic,
    posts,
    talks,
    projects,
    rpcRequest: {
      jsonrpc: '2.0',
      id: `call-${topic.code.toLowerCase()}`,
      method: 'tools/call',
      params: {
        name: 'assemble_reading_list',
        arguments: {
          topic: topic.id,
        },
      },
    },
  }
}

export function getResourceCatalogue(): SwitchboardResource[] {
  const posts = getAllPosts().map((post): SwitchboardResource => ({
    uri: `infoxicator://posts/${post.id}`,
    kind: 'posts',
    title: post.title,
    description: post.excerpt,
    mimeType: 'text/markdown',
    dateLabel: post.date,
    href: `/${post.id}`,
    internalPath: post.id,
    external: false,
    meta: post.readingTime,
  }))

  const talks = getAllSpeakingItems().map((item): SwitchboardResource => {
    const href = getSpeakingUrl(item)
    return {
      uri: `infoxicator://talks/${item.id}`,
      kind: 'talks',
      title: item.title,
      description: item.description,
      mimeType: item.youtubeId ? 'video/youtube' : 'text/html',
      dateLabel: item.date,
      href,
      external: isExternalHref(href),
      meta: item.event,
    }
  })

  const projects = getAllProjects().map((project): SwitchboardResource => {
    const primaryUrl = getProjectPrimaryUrl(project)
    const href = primaryUrl ?? '/projects'
    return {
      uri: `infoxicator://projects/${project.id}`,
      kind: 'projects',
      title: project.title,
      description: project.description,
      mimeType: 'application/x-project',
      dateLabel: project.year,
      href,
      external: isExternalHref(href),
      meta: project.tech.slice(0, 3).join(' · '),
    }
  })

  return [...posts, ...talks, ...projects]
}

export function getGuidedPrompts(): GuidedPrompt[] {
  const allSpeaking = getAllSpeakingItems()
  const postStep = (order: string, postId: string, note: string): PromptStep | null => {
    const post = getPostById(postId)
    if (!post) return null
    return {
      order,
      kind: 'post',
      title: post.title,
      note,
      uri: `infoxicator://posts/${post.id}`,
      href: `/${post.id}`,
      internalPostId: post.id,
      external: false,
      meta: `${post.date} · ${post.readingTime}`,
    }
  }

  const talkStep = (order: string, talkId: string, note: string): PromptStep | null => {
    const talk = allSpeaking.find((s) => s.id === talkId)
    if (!talk) return null
    const href = getSpeakingUrl(talk)
    return {
      order,
      kind: 'talk',
      title: talk.title,
      note,
      uri: `infoxicator://talks/${talk.id}`,
      href,
      external: isExternalHref(href),
      meta: `${talk.event} · ${talk.date}`,
    }
  }

  const projectStep = (order: string, projectId: string, note: string): PromptStep | null => {
    const project = getProjectById(projectId)
    if (!project) return null
    const href = getProjectPrimaryUrl(project) ?? '/projects'
    return {
      order,
      kind: 'project',
      title: project.title,
      note,
      uri: `infoxicator://projects/${project.id}`,
      href,
      external: isExternalHref(href),
      meta: `${project.year} · ${project.tech.slice(0, 2).join(', ')}`,
    }
  }

  const compact = (items: Array<PromptStep | null>): PromptStep[] =>
    items.filter((item): item is PromptStep => Boolean(item))

  return [
    {
      id: 'explain-mcp-events',
      name: 'explain_mcp_events',
      code: 'PR-01',
      title: 'Explain MCP Events to me',
      description:
        'Start with why request-response tool calling hits a wall, then inspect live push/poll SEP-3415 implementations and multi-agent demos.',
      steps: compact([
        postStep(
          '01',
          'tool-calling-was-just-the-warm-up-mcp-in-2027',
          'Read Part 3 of the MCP series on why event-driven servers replace polling loops.'
        ),
        projectStep(
          '02',
          'postman-mcp-events',
          'See how SEP-3415 push, poll, and webhook testing shipped in Postman CLI & Agent Mode.'
        ),
        projectStep(
          '03',
          'f1-race-engineer',
          'Watch telemetry & chaos-mode events trigger proactive ChatGPT pit-wall radio calls.'
        ),
        projectStep(
          '04',
          'multi-agent-mcp-events',
          'Inspect native agent-to-agent coordination across GrokBot, Meta Muse, and ChatGPT Dot.'
        ),
      ]),
    },
    {
      id: 'mcp-tool-design',
      name: 'mcp_tool_design_101',
      code: 'PR-02',
      title: 'Start from scratch on MCP tool design',
      description:
        'An opinionated sequence from broken 1:1 REST-to-MCP wrappers to workflow-oriented tools, Code Mode trade-offs, and E2E verification.',
      steps: compact([
        postStep(
          '01',
          'mcp-isnt-dead-mcp-best-practices-are',
          'Part 1: Why naive tool catalogues bloat context and stall real-world agents.'
        ),
        postStep(
          '02',
          'mcp-won-now-what-designing-mcp-servers-in-2026',
          'Part 2: Concrete patterns for consolidating tools, shaping errors, and managing state.'
        ),
        talkStep(
          '03',
          'talk-mcpcon-japan-tool-design-code-mode-2026',
          'Benchmarks comparing workflow tools, tool discovery, and Code Mode.'
        ),
        projectStep(
          '04',
          'postman-mcp-cli-scripts',
          'Assert on tool calls and resources in CI with Postman MCP CLI & MCP Scripts.'
        ),
      ]),
    },
    {
      id: 'generative-ui-mcp-apps',
      name: 'generative_ui_mcp_apps',
      code: 'PR-03',
      title: 'How does Generative UI work in MCP Apps?',
      description:
        'Trace the spectrum from predefined components to sandboxed model-authored HTML/JS interfaces in production hosts.',
      steps: compact([
        postStep(
          '01',
          'rethinkin-ui-in-agent-driven-systems',
          'Foundational framing on why interfaces shift when an agent sits between user and state.'
        ),
        postStep(
          '02',
          'how-i-reversed-engineer-chatgpt-apps-iframe',
          'Deep dive into the double-iframe security boundary protecting host apps from injected UI.'
        ),
        talkStep(
          '03',
          'youtube-ai-engineer-europe-generative-ui-2026',
          'Watch the AI Engineer Europe 2026 recording comparing static, declarative, and generated UI.'
        ),
        projectStep(
          '04',
          'postman-mcp-apps-integration',
          'Production MCP Apps integration built with Anthropic, the MCP Apps WG, and MCP-UI.'
        ),
        projectStep(
          '05',
          'doom-in-slack',
          'Stress-test proof: playable WebAssembly Doom inside Slack via MCP Apps.'
        ),
      ]),
    },
    {
      id: 'micro-frontends-reality',
      name: 'micro_frontends_reality',
      code: 'PR-04',
      title: 'Micro-frontends without the myths',
      description:
        'Clear-eyed lessons from American Express and Postman on when micro-frontends help, when they hurt, and how modular monoliths compare.',
      steps: compact([
        postStep(
          '01',
          'what-are-micro-frontends-really',
          'Strip away buzzwords and define the actual architectural boundary.'
        ),
        postStep(
          '02',
          'the-risks-of-micro-frontends',
          'Every organizational and runtime trade-off to weigh before adopting.'
        ),
        talkStep(
          '03',
          'talk-W4biNjfmvvI',
          'QCon London talk walking from monoliths to modular monoliths, monorepos, and micro-frontends.'
        ),
        projectStep(
          '04',
          'one-app-micro-frontend-framework',
          'Open-source React micro-frontend meta-framework from American Express.'
        ),
      ]),
    },
  ]
}

export function getEventStream(limit = 14): ReleaseEvent[] {
  const postEvents: ReleaseEvent[] = getAllPosts().map((post) => ({
    id: `ev-post-${post.id}`,
    eventType: 'post.published',
    date: post.date,
    title: post.title,
    source: `Blog · ${post.readingTime}`,
    uri: `infoxicator://posts/${post.id}`,
    href: `/${post.id}`,
    internalPostId: post.id,
    external: false,
  }))

  const speakingEvents: ReleaseEvent[] = getAllSpeakingItems().map((item) => {
    const href = getSpeakingUrl(item)
    const eventType: ReleaseEvent['eventType'] =
      item.type === 'podcast'
        ? 'podcast.released'
        : item.type === 'meetup'
          ? 'meetup.hosted'
          : item.type === 'livestream'
            ? 'livestream.aired'
            : item.youtubeId
              ? 'talk.recorded'
              : 'talk.scheduled'
    return {
      id: `ev-talk-${item.id}`,
      eventType,
      date: item.date,
      title: item.title,
      source: item.event,
      uri: `infoxicator://talks/${item.id}`,
      href,
      external: isExternalHref(href),
    }
  })

  return [...postEvents, ...speakingEvents]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit)
}

export type ManifestMethod =
  | 'tools/list'
  | 'resources/list'
  | 'prompts/list'
  | 'events/catalog'

export function getStaticMcpManifest(): Record<ManifestMethod, object> {
  const posts = getAllPosts()
  const talks = getAllSpeakingItems()
  const projects = getAllProjects()
  const prompts = getGuidedPrompts()

  return {
    'tools/list': {
      jsonrpc: '2.0',
      id: 'manifest-tools',
      _notice: 'Static read-only catalogue (mock endpoint — no live MCP server)',
      result: {
        tools: [
          {
            name: 'assemble_reading_list',
            description:
              'Assemble a curated reading, watching, and demo list from Ruben Casas’s real posts, conference talks, and projects.',
            readOnlyHint: true,
            inputSchema: {
              type: 'object',
              properties: {
                topic: {
                  type: 'string',
                  enum: TOPIC_SWITCHES.map((t) => t.id),
                },
              },
              required: ['topic'],
            },
          },
          {
            name: 'list_mcp_series',
            description:
              'Return the ordered 3-part MCP Best Practices series (Parts 1–3) with canonical URLs.',
            readOnlyHint: true,
            inputSchema: {
              type: 'object',
              properties: {},
            },
          },
        ],
      },
    },
    'resources/list': {
      jsonrpc: '2.0',
      id: 'manifest-resources',
      _notice: 'Static read-only catalogue (mock endpoint — no live MCP server)',
      result: {
        totals: {
          posts: posts.length,
          talks: talks.length,
          projects: projects.length,
        },
        resourceTemplates: [
          {
            uriTemplate: 'infoxicator://posts/{slug}',
            name: 'Blog Posts',
            mimeType: 'text/markdown',
          },
          {
            uriTemplate: 'infoxicator://talks/{id}',
            name: 'Talks, Podcasts & Recordings',
            mimeType: 'text/html',
          },
          {
            uriTemplate: 'infoxicator://projects/{id}',
            name: 'Projects & MCP Demos',
            mimeType: 'application/x-project',
          },
        ],
        resources: [
          ...posts.slice(0, 3).map((post) => ({
            uri: `infoxicator://posts/${post.id}`,
            name: post.title,
            mimeType: 'text/markdown',
            url: buildUrl(`/${post.id}/`),
          })),
          ...talks.slice(0, 2).map((talk) => ({
            uri: `infoxicator://talks/${talk.id}`,
            name: talk.title,
            mimeType: talk.youtubeId ? 'video/youtube' : 'text/html',
            url: getSpeakingUrl(talk),
          })),
          ...projects.slice(0, 2).map((project) => ({
            uri: `infoxicator://projects/${project.id}`,
            name: project.title,
            mimeType: 'application/x-project',
            url: getProjectPrimaryUrl(project) ?? buildUrl('/projects/'),
          })),
        ],
      },
    },
    'prompts/list': {
      jsonrpc: '2.0',
      id: 'manifest-prompts',
      _notice: 'Static read-only catalogue (mock endpoint — no live MCP server)',
      result: {
        prompts: prompts.map((p) => ({
          name: p.name,
          title: p.title,
          description: p.description,
          steps: p.steps.map((s) => s.uri),
        })),
      },
    },
    'events/catalog': {
      jsonrpc: '2.0',
      id: 'manifest-events',
      _notice: 'Static read-only catalogue (mock endpoint — no live MCP server)',
      result: {
        transport: 'rss-2.0 (live static feed) | sep-3415 (catalogue preview only)',
        rssFeed: buildUrl('/rss.xml'),
        eventTypes: [
          {
            type: 'post.published',
            description: 'Emitted when a new technical article is published on infoxicator.com.',
            delivery: 'RSS /rss.xml',
          },
          {
            type: 'talk.recorded',
            description: 'Conference talk video or livestream recording added to /speaking.',
            delivery: 'Static index',
          },
          {
            type: 'podcast.released',
            description: 'Guest podcast episode published.',
            delivery: 'Static index',
          },
        ],
      },
    },
  }
}

export function formatIsoDate(dateStr: string): string {
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) return dateStr
  return parsed.toLocaleDateString('en-GB', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  })
}
