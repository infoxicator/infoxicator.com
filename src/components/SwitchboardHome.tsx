import { Link } from '@tanstack/react-router'
import * as React from 'react'
import { getAllPosts, getPostById } from '~/data/posts'
import { getAllProjects, getProjectPrimaryUrl } from '~/data/projects'
import { getAllSpeakingItems } from '~/data/speaking'
import {
  type ManifestMethod,
  type SwitchboardTopicId,
  TOPIC_SWITCHES,
  assembleReadingList,
  formatIsoDate,
  getEventStream,
  getGuidedPrompts,
  getResourceCatalogue,
  getSpeakingUrl,
  getStaticMcpManifest,
  isExternalHref,
} from '~/data/switchboard'
import { SITE_SOCIALS, buildUrl } from '~/utils/site'

type ChannelId = 'tools' | 'resources' | 'prompts' | 'events'

const CHANNELS: {
  id: ChannelId
  code: string
  label: string
  spec: string
  accent: 'orange' | 'cobalt' | 'graphite' | 'emerald'
}[] = [
  { id: 'tools', code: 'CH 01', label: 'Tools', spec: 'assemble_reading_list()', accent: 'orange' },
  { id: 'resources', code: 'CH 02', label: 'Resources', spec: 'infoxicator://*', accent: 'cobalt' },
  { id: 'prompts', code: 'CH 03', label: 'Prompts', spec: '4 guided paths', accent: 'graphite' },
  { id: 'events', code: 'CH 04', label: 'Events', spec: 'RSS + release log', accent: 'emerald' },
]

const MANIFEST_METHODS: ManifestMethod[] = [
  'tools/list',
  'resources/list',
  'prompts/list',
  'events/catalog',
]

function PatchJack({
  tone = 'orange',
  active = true,
}: {
  tone?: 'orange' | 'cobalt' | 'emerald' | 'graphite'
  active?: boolean
}) {
  const fill =
    !active
      ? '#C9C4B8'
      : tone === 'orange'
        ? '#E65100'
        : tone === 'cobalt'
          ? '#1D4ED8'
          : tone === 'emerald'
            ? '#059669'
            : '#141518'

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="10" cy="10" r="9" stroke="#141518" strokeWidth="1.2" fill="#FDFCFA" />
      <circle cx="10" cy="10" r="5.5" stroke="#B8B3A7" strokeWidth="1" fill="#EFEDE7" />
      <circle cx="10" cy="10" r="3" fill={fill} />
    </svg>
  )
}

export function SwitchboardHome() {
  const [activeChannel, setActiveChannel] = React.useState<ChannelId>('tools')
  const [selectedTopic, setSelectedTopic] = React.useState<SwitchboardTopicId>('mcp-architecture')
  const [resourceFilter, setResourceFilter] = React.useState<'all' | 'posts' | 'talks' | 'projects'>('all')
  const [resourceQuery, setResourceQuery] = React.useState('')
  const [showAllResources, setShowAllResources] = React.useState(false)
  const [selectedPromptId, setSelectedPromptId] = React.useState<string>('explain-mcp-events')
  const [activeManifest, setActiveManifest] = React.useState<ManifestMethod>('tools/list')
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null)

  const channelTabRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const manifestTabRefs = React.useRef<Array<HTMLButtonElement | null>>([])

  const readingList = React.useMemo(() => assembleReadingList(selectedTopic), [selectedTopic])
  const allResources = React.useMemo(() => getResourceCatalogue(), [])
  const guidedPrompts = React.useMemo(() => getGuidedPrompts(), [])
  const releaseEvents = React.useMemo(() => getEventStream(14), [])
  const staticManifest = React.useMemo(() => getStaticMcpManifest(), [])

  const allPosts = React.useMemo(() => getAllPosts(), [])
  const allSpeaking = React.useMemo(() => getAllSpeakingItems(), [])
  const allProjects = React.useMemo(() => getAllProjects(), [])

  const bestMcpPost = getPostById('tool-calling-was-just-the-warm-up-mcp-in-2027')
  const mcpPart2 = getPostById('mcp-won-now-what-designing-mcp-servers-in-2026')
  const mcpPart1 = getPostById('mcp-isnt-dead-mcp-best-practices-are')
  const featuredTalk =
    allSpeaking.find((item) => item.id === 'youtube-ai-engineer-europe-generative-ui-2026') ??
    allSpeaking[0]
  const featuredProject =
    allProjects.find((item) => item.id === 'f1-race-engineer') ?? allProjects[0]

  const activePrompt =
    guidedPrompts.find((p) => p.id === selectedPromptId) ?? guidedPrompts[0]

  const filteredResources = React.useMemo(() => {
    const q = resourceQuery.trim().toLowerCase()
    return allResources.filter((res) => {
      if (resourceFilter !== 'all' && res.kind !== resourceFilter) return false
      if (!q) return true
      return (
        res.uri.toLowerCase().includes(q) ||
        res.title.toLowerCase().includes(q) ||
        res.meta.toLowerCase().includes(q)
      )
    })
  }, [allResources, resourceFilter, resourceQuery])

  const visibleResources = showAllResources
    ? filteredResources
    : filteredResources.slice(0, 12)

  const rssUrl = buildUrl('/rss.xml')

  const handleCopy = React.useCallback((key: string, text: string) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopiedKey(key)
        window.setTimeout(() => {
          setCopiedKey((current) => (current === key ? null : current))
        }, 2000)
      })
      .catch(() => {
        // Clipboard permission denied; silently ignore.
      })
  }, [])

  const handleTabKeyDown = <T extends string>(
    event: React.KeyboardEvent,
    items: readonly T[],
    currentIndex: number,
    onSelect: (id: T) => void,
    refs: React.MutableRefObject<Array<HTMLButtonElement | null>>
  ) => {
    let nextIndex = currentIndex
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % items.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + items.length) % items.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = items.length - 1
    } else {
      return
    }
    event.preventDefault()
    onSelect(items[nextIndex])
    refs.current[nextIndex]?.focus()
  }

  return (
    <div className="sb-root space-y-10 sm:space-y-12">
      {/* Live region for clipboard feedback */}
      <span className="sr-only" role="status" aria-live="polite">
        {copiedKey ? 'Copied to clipboard.' : ''}
      </span>

      {/* Top Hardware Identification Rail */}
      <div className="sb-rail flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--sb-line-strong)]">
        <div className="flex flex-wrap items-center gap-3 text-xs sb-mono">
          <span className="font-semibold tracking-wider text-[var(--sb-ink)]">
            INFX-01 // MCP SWITCHBOARD
          </span>
          <span className="hidden sm:inline text-[var(--sb-line)]" aria-hidden="true">
            |
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--sb-muted)]">
            <span className="sb-led sb-led-emerald" aria-hidden="true" />
            <span>READY · {allPosts.length} POSTS · {allSpeaking.length} TALKS · {allProjects.length} PROJECTS</span>
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs sb-mono">
          <a
            href="#plain-index"
            className="text-[var(--sb-muted)] hover:text-[var(--sb-ink)] underline decoration-[var(--sb-line)] underline-offset-4"
          >
            Plain Index &darr;
          </a>
          <a
            href="/rss.xml"
            className="inline-flex items-center gap-1.5 text-[var(--sb-emerald)] hover:text-[var(--sb-ink)] font-medium"
          >
            <span className="sb-led sb-led-emerald" aria-hidden="true" />
            RSS
          </a>
        </div>
      </div>

      {/* SECTION 1: 10-SECOND QUICK PATCH HEADER */}
      <section aria-labelledby="quick-patch-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Identity Module */}
        <div className="lg:col-span-5 sb-panel p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="relative shrink-0">
                <img
                  src="/profile.jpg"
                  alt="Ruben Casas"
                  width={72}
                  height={72}
                  className="w-[72px] h-[72px] object-cover border border-[var(--sb-ink)] bg-[var(--sb-recess)]"
                />
                <span
                  className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-[var(--sb-emerald)] border-2 border-[var(--sb-surface)]"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0 space-y-1">
                <p className="sb-mono text-[11px] uppercase tracking-widest text-[var(--sb-muted)]">
                  OPERATOR · LONDON, UK
                </p>
                <h1
                  id="quick-patch-heading"
                  className="sb-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--sb-ink)] leading-tight"
                >
                  Ruben Casas
                </h1>
                <p className="sb-mono text-xs text-[var(--sb-muted)]">@Infoxicador</p>
              </div>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--sb-ink-soft)]">
              Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger
              based in London, UK — building developer tooling, AI agents, and MCP apps.
            </p>
          </div>

          {/* Direct social + bio keys */}
          <div className="pt-4 border-t border-[var(--sb-line)] flex flex-wrap items-center gap-2">
            <Link to="/about" className="sb-key sb-key-strong">
              About &rarr;
            </Link>
            <a
              href={SITE_SOCIALS.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="sb-key"
            >
              X / Twitter
            </a>
            <a
              href={SITE_SOCIALS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="sb-key"
            >
              GitHub
            </a>
            <a
              href={SITE_SOCIALS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="sb-key"
            >
              YouTube
            </a>
            <a
              href={SITE_SOCIALS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="sb-key"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* 3 Instant Patch Bays (10-Second Findability) */}
        <div className="lg:col-span-7 sb-panel p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--sb-line)]">
            <div className="flex items-center gap-2">
              <span className="sb-badge sb-badge-orange">QUICK PATCH</span>
              <h2 className="sb-display text-sm font-semibold uppercase tracking-wider text-[var(--sb-ink)]">
                Start Here — 3 Instant Routes
              </h2>
            </div>
            <span className="sb-mono text-[11px] text-[var(--sb-muted)]">
              POST · TALK · PROJECT
            </span>
          </div>

          <div className="divide-y divide-[var(--sb-line)]">
            {/* P-01: Best MCP Post */}
            <div className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-start gap-3">
              <div className="flex items-center gap-2.5 sm:w-40 shrink-0 pt-0.5">
                <PatchJack tone="orange" active />
                <div>
                  <span className="sb-mono text-[11px] font-semibold text-[var(--sb-orange)] block leading-none">
                    P-01 · MCP POST
                  </span>
                  <span className="sb-mono text-[10px] text-[var(--sb-muted)]">
                    PART 3 OF 3
                  </span>
                </div>
              </div>
              <div className="flex-1 min-w-0 space-y-1.5">
                <Link
                  to="/$postId"
                  params={{ postId: bestMcpPost?.id ?? 'tool-calling-was-just-the-warm-up-mcp-in-2027' }}
                  className="sb-display text-base font-semibold text-[var(--sb-ink)] hover:text-[var(--sb-orange)] leading-snug block"
                >
                  {bestMcpPost?.title ?? 'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)'}
                </Link>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sb-mono text-[var(--sb-muted)]">
                  <span>{bestMcpPost ? `${bestMcpPost.date} · ${bestMcpPost.readingTime}` : '2026-12-30 · 10 min read'}</span>
                  {mcpPart1 && (
                    <Link
                      to="/$postId"
                      params={{ postId: mcpPart1.id }}
                      className="text-[var(--sb-cobalt)] hover:underline"
                    >
                      Part 1
                    </Link>
                  )}
                  {mcpPart2 && (
                    <Link
                      to="/$postId"
                      params={{ postId: mcpPart2.id }}
                      className="text-[var(--sb-cobalt)] hover:underline"
                    >
                      Part 2
                    </Link>
                  )}
                </div>
              </div>
              <Link
                to="/$postId"
                params={{ postId: bestMcpPost?.id ?? 'tool-calling-was-just-the-warm-up-mcp-in-2027' }}
                className="sb-key sb-key-orange shrink-0 self-start"
              >
                Read &rarr;
              </Link>
            </div>

            {/* P-02: Featured Talk */}
            <div className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-start gap-3">
              <div className="flex items-center gap-2.5 sm:w-40 shrink-0 pt-0.5">
                <PatchJack tone="cobalt" active />
                <div>
                  <span className="sb-mono text-[11px] font-semibold text-[var(--sb-cobalt)] block leading-none">
                    P-02 · TALK
                  </span>
                  <span className="sb-mono text-[10px] text-[var(--sb-muted)]">
                    AI ENGINEER EU
                  </span>
                </div>
              </div>
              <div className="flex-1 min-w-0 space-y-1.5">
                <a
                  href={getSpeakingUrl(featuredTalk)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sb-display text-base font-semibold text-[var(--sb-ink)] hover:text-[var(--sb-cobalt)] leading-snug block"
                >
                  {featuredTalk.title}
                </a>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sb-mono text-[var(--sb-muted)]">
                  <span>{featuredTalk.event} · {featuredTalk.date}</span>
                  <Link to="/speaking" className="text-[var(--sb-cobalt)] hover:underline">
                    All {allSpeaking.length} talks &rarr;
                  </Link>
                </div>
              </div>
              <Link to="/speaking" className="sb-key shrink-0 self-start">
                Speaking &rarr;
              </Link>
            </div>

            {/* P-03: Featured Project */}
            <div className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-start gap-3">
              <div className="flex items-center gap-2.5 sm:w-40 shrink-0 pt-0.5">
                <PatchJack tone="emerald" active />
                <div>
                  <span className="sb-mono text-[11px] font-semibold text-[var(--sb-emerald)] block leading-none">
                    P-03 · PROJECT
                  </span>
                  <span className="sb-mono text-[10px] text-[var(--sb-muted)]">
                    MCP EVENTS DEMO
                  </span>
                </div>
              </div>
              <div className="flex-1 min-w-0 space-y-1.5">
                <a
                  href={getProjectPrimaryUrl(featuredProject) ?? '/projects'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sb-display text-base font-semibold text-[var(--sb-ink)] hover:text-[var(--sb-emerald)] leading-snug block"
                >
                  {featuredProject.title}
                </a>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sb-mono text-[var(--sb-muted)]">
                  <span>{featuredProject.year} · MCP Apps + Chaos Mode telemetry</span>
                  {featuredProject.github && (
                    <a
                      href={featuredProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--sb-cobalt)] hover:underline"
                    >
                      GitHub repo ↗
                    </a>
                  )}
                </div>
              </div>
              <Link to="/projects" className="sb-key shrink-0 self-start">
                Projects &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* No-JS guidance */}
      <noscript>
        <div className="sb-panel p-4 border-l-4 border-l-[var(--sb-orange)] text-sm text-[var(--sb-ink)]">
          JavaScript is disabled. The interactive switchboard tabs below require JS — jump straight
          to the <a href="#plain-index" className="underline font-semibold text-[var(--sb-cobalt)]">Plain Index</a> below for direct links to all featured posts, talks, projects, and RSS.
        </div>
      </noscript>

      {/* SECTION 2: INTERACTIVE 4-CHANNEL MCP SWITCHBOARD */}
      <section aria-labelledby="switchboard-heading" className="sb-chassis">
        {/* Chassis Header + 4-Channel Switch Rail */}
        <div className="p-5 sm:p-6 border-b border-[var(--sb-line)] bg-[var(--sb-panel)] space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="sb-mono text-[11px] uppercase tracking-widest text-[var(--sb-muted)]">
                MODEL CONTEXT PROTOCOL · INTERACTIVE PATCHBAY
              </p>
              <h2
                id="switchboard-heading"
                className="sb-display text-xl sm:text-2xl font-bold text-[var(--sb-ink)] tracking-tight"
              >
                4-Channel Switchboard
              </h2>
            </div>
            <p className="sb-mono text-xs text-[var(--sb-muted)]">
              Select a primitive to route Tools, Resources, Prompts, or Events
            </p>
          </div>

          {/* Accessible 4-Channel Tablist */}
          <div
            role="tablist"
            aria-label="MCP Switchboard channels"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5"
          >
            {CHANNELS.map((channel, index) => {
              const isSelected = activeChannel === channel.id
              return (
                <button
                  key={channel.id}
                  ref={(el) => {
                    channelTabRefs.current[index] = el
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${channel.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${channel.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveChannel(channel.id)}
                  onKeyDown={(e) =>
                    handleTabKeyDown(
                      e,
                      CHANNELS.map((c) => c.id),
                      index,
                      setActiveChannel,
                      channelTabRefs
                    )
                  }
                  className={`sb-channel-tab text-left p-3.5 transition-colors ${
                    isSelected ? 'sb-channel-tab-active' : ''
                  }`}
                  data-accent={channel.accent}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="sb-mono text-[11px] font-semibold tracking-wider text-[var(--sb-muted)]">
                      {channel.code}
                    </span>
                    <span
                      className={`sb-led ${
                        isSelected
                          ? channel.accent === 'orange'
                            ? 'sb-led-orange'
                            : channel.accent === 'cobalt'
                              ? 'sb-led-cobalt'
                              : channel.accent === 'emerald'
                                ? 'sb-led-emerald'
                                : 'sb-led-graphite'
                          : 'sb-led-off'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="sb-display text-base font-bold text-[var(--sb-ink)]">
                    {channel.label}
                  </div>
                  <div className="sb-mono text-[11px] text-[var(--sb-muted)] truncate mt-0.5">
                    {channel.spec}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* CHANNEL 01: TOOLS */}
        <div
          role="tabpanel"
          id="panel-tools"
          aria-labelledby="tab-tools"
          hidden={activeChannel !== 'tools'}
          className="p-5 sm:p-6 space-y-6 bg-[var(--sb-surface)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--sb-line)]">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="sb-badge sb-badge-orange">tools/call</span>
                <code className="sb-mono text-sm font-semibold text-[var(--sb-ink)]">
                  assemble_reading_list(&#123; topic &#125;)
                </code>
              </div>
              <p className="text-sm text-[var(--sb-muted)]">
                Flip an interest switch to assemble a deterministic, client-side reading list from
                Ruben’s actual posts, talks, and demos.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                handleCopy('tool-call', JSON.stringify(readingList.rpcRequest, null, 2))
              }
              className="sb-key"
            >
              {copiedKey === 'tool-call' ? 'Copied JSON ✓' : 'Copy JSON-RPC call'}
            </button>
          </div>

          {/* 5 Topic Hardware Switches */}
          <div
            role="radiogroup"
            aria-label="Select a topic to run assemble_reading_list"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5"
          >
            {TOPIC_SWITCHES.map((topic) => {
              const isSelected = topic.id === selectedTopic
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedTopic(topic.id)}
                  className={`sb-switch text-left p-3 flex flex-col justify-between gap-2 ${
                    isSelected ? 'sb-switch-on' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="sb-mono text-[10px] tracking-wider text-[var(--sb-muted)]">
                      {topic.code}
                    </span>
                    <span
                      className={`sb-led ${isSelected ? 'sb-led-orange' : 'sb-led-off'}`}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="sb-display text-sm font-semibold leading-snug text-[var(--sb-ink)]">
                    {topic.label}
                  </span>
                  <span className="sb-mono text-[10px] text-[var(--sb-muted)]">
                    {topic.postIds.length}P · {topic.talkIds.length}T · {topic.projectIds.length}D
                  </span>
                </button>
              )
            })}
          </div>

          {/* Invocation Readout Strip */}
          <div className="sb-recess p-3 sm:px-4 flex flex-wrap items-center justify-between gap-2 sb-mono text-xs">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="text-[var(--sb-orange)] font-semibold">PATCHED &rarr;</span>
              <span className="text-[var(--sb-ink)] truncate">
                assemble_reading_list(&#123; topic: &quot;{readingList.topic.id}&quot; &#125;)
              </span>
            </div>
            <span className="text-[var(--sb-muted)]">
              {readingList.posts.length} posts · {readingList.talks.length} talks ·{' '}
              {readingList.projects.length} projects
            </span>
          </div>

          <p className="text-sm text-[var(--sb-ink-soft)] leading-relaxed">
            {readingList.topic.summary}
          </p>

          {/* Assembled 3-Column Output */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Posts Column */}
            <div className="sb-subpanel p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--sb-line)] pb-2">
                <h3 className="sb-mono text-xs font-semibold uppercase tracking-wider text-[var(--sb-ink)]">
                  01 · Posts ({readingList.posts.length})
                </h3>
                <Link to="/blog" className="sb-mono text-[11px] text-[var(--sb-cobalt)] hover:underline">
                  /blog
                </Link>
              </div>
              <ul className="space-y-3">
                {readingList.posts.map((post) => (
                  <li key={post.id} className="pb-3 last:pb-0 border-b last:border-b-0 border-[var(--sb-line)]">
                    <Link
                      to="/$postId"
                      params={{ postId: post.id }}
                      className="block group space-y-1"
                    >
                      <span className="sb-mono text-[11px] text-[var(--sb-muted)] block">
                        {post.date} · {post.readingTime}
                      </span>
                      <span className="sb-display text-sm font-semibold text-[var(--sb-ink)] group-hover:text-[var(--sb-orange)] leading-snug block">
                        {post.title}
                      </span>
                      <span className="text-xs text-[var(--sb-muted)] line-clamp-2 block">
                        {post.excerpt}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Talks Column */}
            <div className="sb-subpanel p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--sb-line)] pb-2">
                <h3 className="sb-mono text-xs font-semibold uppercase tracking-wider text-[var(--sb-ink)]">
                  02 · Talks & Podcasts ({readingList.talks.length})
                </h3>
                <Link to="/speaking" className="sb-mono text-[11px] text-[var(--sb-cobalt)] hover:underline">
                  /speaking
                </Link>
              </div>
              <ul className="space-y-3">
                {readingList.talks.map((talk) => {
                  const href = getSpeakingUrl(talk)
                  const external = isExternalHref(href)
                  return (
                    <li key={talk.id} className="pb-3 last:pb-0 border-b last:border-b-0 border-[var(--sb-line)]">
                      {external ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block group space-y-1"
                        >
                          <span className="sb-mono text-[11px] text-[var(--sb-muted)] block">
                            {talk.event} · {talk.date}
                          </span>
                          <span className="sb-display text-sm font-semibold text-[var(--sb-ink)] group-hover:text-[var(--sb-cobalt)] leading-snug block">
                            {talk.title} <span aria-hidden="true">↗</span>
                          </span>
                          <span className="text-xs text-[var(--sb-muted)] line-clamp-2 block">
                            {talk.description}
                          </span>
                        </a>
                      ) : (
                        <Link to="/speaking" className="block group space-y-1">
                          <span className="sb-mono text-[11px] text-[var(--sb-muted)] block">
                            {talk.event} · {talk.date}
                          </span>
                          <span className="sb-display text-sm font-semibold text-[var(--sb-ink)] group-hover:text-[var(--sb-cobalt)] leading-snug block">
                            {talk.title}
                          </span>
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Projects Column */}
            <div className="sb-subpanel p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--sb-line)] pb-2">
                <h3 className="sb-mono text-xs font-semibold uppercase tracking-wider text-[var(--sb-ink)]">
                  03 · Projects & Demos ({readingList.projects.length})
                </h3>
                <Link to="/projects" className="sb-mono text-[11px] text-[var(--sb-cobalt)] hover:underline">
                  /projects
                </Link>
              </div>
              <ul className="space-y-3">
                {readingList.projects.map((project) => {
                  const href = getProjectPrimaryUrl(project) ?? '/projects'
                  const external = isExternalHref(href)
                  return (
                    <li key={project.id} className="pb-3 last:pb-0 border-b last:border-b-0 border-[var(--sb-line)]">
                      {external ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block group space-y-1"
                        >
                          <span className="sb-mono text-[11px] text-[var(--sb-muted)] block">
                            {project.year} · {project.tech.slice(0, 2).join(', ')}
                          </span>
                          <span className="sb-display text-sm font-semibold text-[var(--sb-ink)] group-hover:text-[var(--sb-emerald)] leading-snug block">
                            {project.title} <span aria-hidden="true">↗</span>
                          </span>
                          <span className="text-xs text-[var(--sb-muted)] line-clamp-2 block">
                            {project.description}
                          </span>
                        </a>
                      ) : (
                        <Link to="/projects" className="block group space-y-1">
                          <span className="sb-mono text-[11px] text-[var(--sb-muted)] block">
                            {project.year}
                          </span>
                          <span className="sb-display text-sm font-semibold text-[var(--sb-ink)] leading-snug block">
                            {project.title}
                          </span>
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* CHANNEL 02: RESOURCES */}
        <div
          role="tabpanel"
          id="panel-resources"
          aria-labelledby="tab-resources"
          hidden={activeChannel !== 'resources'}
          className="p-5 sm:p-6 space-y-5 bg-[var(--sb-surface)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--sb-line)]">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="sb-badge sb-badge-cobalt">resources/list</span>
                <code className="sb-mono text-sm font-semibold text-[var(--sb-cobalt)]">
                  infoxicator://&#123;posts|talks|projects&#125;/*
                </code>
              </div>
              <p className="text-sm text-[var(--sb-muted)]">
                URI-indexed catalogue of all {allResources.length} published posts, speaking
                appearances, and projects — every entry links directly to its real route or URL.
              </p>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter resource prefix">
              {(
                [
                  { id: 'all', label: `ALL (${allResources.length})` },
                  { id: 'posts', label: `infoxicator://posts/ (${allPosts.length})` },
                  { id: 'talks', label: `infoxicator://talks/ (${allSpeaking.length})` },
                  { id: 'projects', label: `infoxicator://projects/ (${allProjects.length})` },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={resourceFilter === option.id}
                  onClick={() => {
                    setResourceFilter(option.id)
                    setShowAllResources(false)
                  }}
                  className={`sb-key sb-mono text-xs ${
                    resourceFilter === option.id ? 'sb-key-cobalt' : ''
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <label className="relative flex-1 sm:max-w-xs">
              <span className="sr-only">Filter resources by URI or title</span>
              <input
                type="search"
                value={resourceQuery}
                onChange={(e) => setResourceQuery(e.target.value)}
                placeholder="Filter URI or title..."
                className="w-full px-3 py-1.5 text-xs sb-mono bg-[var(--sb-bg)] border border-[var(--sb-line)] text-[var(--sb-ink)] placeholder:text-[var(--sb-muted)] focus:border-[var(--sb-cobalt)]"
              />
            </label>
          </div>

          {/* Resource Ledger */}
          <div className="border border-[var(--sb-line)] divide-y divide-[var(--sb-line)] bg-[var(--sb-bg)]">
            {visibleResources.length === 0 ? (
              <div className="p-6 text-center text-sm sb-mono text-[var(--sb-muted)]">
                No resources match &quot;{resourceQuery}&quot;.
              </div>
            ) : (
              visibleResources.map((res) => (
                <div
                  key={res.uri}
                  className="p-3.5 sm:px-4 flex flex-col md:flex-row md:items-center justify-between gap-2.5 hover:bg-[var(--sb-surface)] transition-colors"
                >
                  <div className="min-w-0 space-y-1 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <code className="sb-mono text-xs font-medium text-[var(--sb-cobalt)] break-all">
                        {res.uri}
                      </code>
                      <span className="sb-mono text-[10px] px-1.5 py-0.5 bg-[var(--sb-panel)] border border-[var(--sb-line)] text-[var(--sb-muted)]">
                        {res.mimeType}
                      </span>
                    </div>
                    <div className="sb-display text-sm font-semibold text-[var(--sb-ink)] leading-snug">
                      {res.internalPath ? (
                        <Link
                          to="/$postId"
                          params={{ postId: res.internalPath }}
                          className="text-inherit hover:text-[var(--sb-cobalt)]"
                        >
                          {res.title}
                        </Link>
                      ) : res.external ? (
                        <a
                          href={res.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-inherit hover:text-[var(--sb-cobalt)]"
                        >
                          {res.title}
                        </a>
                      ) : (
                        <Link to={res.href as '/speaking' | '/projects'} className="text-inherit hover:text-[var(--sb-cobalt)]">
                          {res.title}
                        </Link>
                      )}
                    </div>
                    <div className="sb-mono text-[11px] text-[var(--sb-muted)]">
                      {res.dateLabel} · {res.meta}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(res.uri, res.uri)}
                      className="sb-key text-[11px]"
                      aria-label={`Copy URI ${res.uri}`}
                    >
                      {copiedKey === res.uri ? 'Copied ✓' : 'Copy URI'}
                    </button>
                    {res.internalPath ? (
                      <Link
                        to="/$postId"
                        params={{ postId: res.internalPath }}
                        className="sb-key sb-key-strong text-[11px]"
                      >
                        Open &rarr;
                      </Link>
                    ) : res.external ? (
                      <a
                        href={res.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sb-key sb-key-strong text-[11px]"
                      >
                        Open ↗
                      </a>
                    ) : (
                      <Link
                        to={res.href as '/speaking' | '/projects'}
                        className="sb-key sb-key-strong text-[11px]"
                      >
                        Open &rarr;
                      </Link>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {filteredResources.length > 12 && (
            <div className="flex items-center justify-between">
              <span className="sb-mono text-xs text-[var(--sb-muted)]">
                Showing {visibleResources.length} of {filteredResources.length} resources
              </span>
              <button
                type="button"
                onClick={() => setShowAllResources((prev) => !prev)}
                className="sb-key sb-key-strong"
              >
                {showAllResources
                  ? 'Collapse list'
                  : `Show all ${filteredResources.length} resources`}
              </button>
            </div>
          )}
        </div>

        {/* CHANNEL 03: PROMPTS */}
        <div
          role="tabpanel"
          id="panel-prompts"
          aria-labelledby="tab-prompts"
          hidden={activeChannel !== 'prompts'}
          className="p-5 sm:p-6 space-y-6 bg-[var(--sb-surface)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--sb-line)]">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="sb-badge sb-badge-graphite">prompts/get</span>
                <code className="sb-mono text-sm font-semibold text-[var(--sb-ink)]">
                  Guided Reading Paths
                </code>
              </div>
              <p className="text-sm text-[var(--sb-muted)]">
                Pick a question to follow an ordered sequence of real articles, talks, and demos.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Prompt Selector List */}
            <div
              role="radiogroup"
              aria-label="Select a guided prompt path"
              className="lg:col-span-5 space-y-2.5"
            >
              {guidedPrompts.map((prompt) => {
                const isSelected = prompt.id === activePrompt.id
                return (
                  <button
                    key={prompt.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedPromptId(prompt.id)}
                    className={`w-full text-left p-4 sb-switch space-y-1.5 ${
                      isSelected ? 'sb-switch-on' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="sb-mono text-[11px] text-[var(--sb-muted)]">
                        {prompt.code} · {prompt.name}
                      </span>
                      <span
                        className={`sb-led ${isSelected ? 'sb-led-orange' : 'sb-led-off'}`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="sb-display text-base font-semibold text-[var(--sb-ink)]">
                      &ldquo;{prompt.title}&rdquo;
                    </div>
                    <p className="text-xs text-[var(--sb-muted)] leading-relaxed">
                      {prompt.description}
                    </p>
                  </button>
                )
              })}
            </div>

            {/* Ordered Sequence Path */}
            <div className="lg:col-span-7 sb-subpanel p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--sb-line)]">
                <div>
                  <span className="sb-mono text-[11px] uppercase tracking-wider text-[var(--sb-orange)] font-semibold">
                    SEQUENCE · {activePrompt.steps.length} STEPS
                  </span>
                  <h3 className="sb-display text-lg font-bold text-[var(--sb-ink)]">
                    &ldquo;{activePrompt.title}&rdquo;
                  </h3>
                </div>
                <code className="sb-mono text-[11px] px-2 py-1 bg-[var(--sb-panel)] border border-[var(--sb-line)] text-[var(--sb-muted)]">
                  {activePrompt.name}
                </code>
              </div>

              <ol className="space-y-4">
                {activePrompt.steps.map((step, idx) => (
                  <li key={step.uri} className="relative flex gap-3.5">
                    <div className="flex flex-col items-center shrink-0">
                      <span className="w-7 h-7 sb-mono text-xs font-semibold flex items-center justify-center border border-[var(--sb-ink)] bg-[var(--sb-surface)] text-[var(--sb-ink)]">
                        {step.order}
                      </span>
                      {idx < activePrompt.steps.length - 1 && (
                        <span
                          className="w-px flex-1 bg-[var(--sb-orange)] my-1 opacity-60"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="flex-1 pb-2 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="sb-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-[var(--sb-panel)] border border-[var(--sb-line)] text-[var(--sb-ink)]">
                          {step.kind}
                        </span>
                        <span className="sb-mono text-[11px] text-[var(--sb-cobalt)] break-all">
                          {step.uri}
                        </span>
                      </div>
                      {step.internalPostId ? (
                        <Link
                          to="/$postId"
                          params={{ postId: step.internalPostId }}
                          className="sb-display text-base font-semibold text-[var(--sb-ink)] hover:text-[var(--sb-orange)] block"
                        >
                          {step.title} &rarr;
                        </Link>
                      ) : step.external ? (
                        <a
                          href={step.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sb-display text-base font-semibold text-[var(--sb-ink)] hover:text-[var(--sb-cobalt)] block"
                        >
                          {step.title} ↗
                        </a>
                      ) : (
                        <Link
                          to={step.href as '/speaking' | '/projects'}
                          className="sb-display text-base font-semibold text-[var(--sb-ink)] hover:text-[var(--sb-orange)] block"
                        >
                          {step.title} &rarr;
                        </Link>
                      )}
                      <p className="text-xs sm:text-sm text-[var(--sb-muted)] leading-relaxed">
                        {step.note}
                      </p>
                      <p className="sb-mono text-[11px] text-[var(--sb-muted)]">{step.meta}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* CHANNEL 04: EVENTS */}
        <div
          role="tabpanel"
          id="panel-events"
          aria-labelledby="tab-events"
          hidden={activeChannel !== 'events'}
          className="p-5 sm:p-6 space-y-6 bg-[var(--sb-surface)]"
        >
          {/* Real RSS Subscription Bar */}
          <div className="sb-subpanel p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-l-4 border-l-[var(--sb-emerald)]">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="sb-badge sb-badge-emerald">LIVE FEED · RSS 2.0</span>
                <span className="sb-mono text-xs text-[var(--sb-muted)]">
                  Real static subscription endpoint
                </span>
              </div>
              <h3 className="sb-display text-base font-bold text-[var(--sb-ink)]">
                Subscribe to new posts via RSS
              </h3>
              <p className="text-xs sm:text-sm text-[var(--sb-muted)]">
                No newsletter gate or pop-ups. Add <code className="sb-mono text-[var(--sb-ink)]">/rss.xml</code> to
                your feed reader or agent poller. (Live SEP-3415 push webhooks are not active on
                this static site.)
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <code className="sb-mono text-xs px-2.5 py-2 bg-[var(--sb-bg)] border border-[var(--sb-line)] text-[var(--sb-ink)]">
                {rssUrl}
              </code>
              <button
                type="button"
                onClick={() => handleCopy('rss-url', rssUrl)}
                className="sb-key"
              >
                {copiedKey === 'rss-url' ? 'Copied ✓' : 'Copy URL'}
              </button>
              <a href="/rss.xml" className="sb-key sb-key-emerald">
                Open /rss.xml &rarr;
              </a>
            </div>
          </div>

          {/* Dated Release Stream */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="sb-mono text-xs font-semibold uppercase tracking-wider text-[var(--sb-ink)]">
                Recent Release Stream (Real Dated Posts & Speaking)
              </h3>
              <span className="sb-mono text-[11px] text-[var(--sb-muted)]">
                Latest {releaseEvents.length} events
              </span>
            </div>

            <div className="border border-[var(--sb-line)] divide-y divide-[var(--sb-line)] bg-[var(--sb-bg)]">
              {releaseEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="p-3 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[var(--sb-surface)] transition-colors"
                >
                  <div className="flex flex-wrap sm:flex-nowrap items-baseline gap-2.5 min-w-0">
                    <time
                      dateTime={ev.date}
                      className="sb-mono text-xs text-[var(--sb-muted)] shrink-0 w-24"
                    >
                      {formatIsoDate(ev.date)}
                    </time>
                    <span
                      className={`sb-mono text-[10px] px-1.5 py-0.5 shrink-0 border ${
                        ev.eventType === 'post.published'
                          ? 'border-[var(--sb-orange)] text-[var(--sb-orange)] bg-[var(--sb-surface)]'
                          : 'border-[var(--sb-emerald)] text-[var(--sb-emerald)] bg-[var(--sb-surface)]'
                      }`}
                    >
                      {ev.eventType}
                    </span>
                    <div className="min-w-0">
                      {ev.internalPostId ? (
                        <Link
                          to="/$postId"
                          params={{ postId: ev.internalPostId }}
                          className="sb-display text-sm font-semibold text-[var(--sb-ink)] hover:text-[var(--sb-orange)]"
                        >
                          {ev.title}
                        </Link>
                      ) : ev.external ? (
                        <a
                          href={ev.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sb-display text-sm font-semibold text-[var(--sb-ink)] hover:text-[var(--sb-cobalt)]"
                        >
                          {ev.title} ↗
                        </a>
                      ) : (
                        <Link
                          to="/speaking"
                          className="sb-display text-sm font-semibold text-[var(--sb-ink)] hover:text-[var(--sb-cobalt)]"
                        >
                          {ev.title}
                        </Link>
                      )}
                    </div>
                  </div>
                  <span className="sb-mono text-[11px] text-[var(--sb-muted)] shrink-0 sm:text-right">
                    {ev.source}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: READ-ONLY MCP SERVER CATALOGUE PANEL */}
      <section aria-labelledby="manifest-heading" className="sb-panel overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-[var(--sb-line)] bg-[var(--sb-panel)] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="sb-badge sb-badge-mock">
                  Static read-only catalogue (mock endpoint — no live MCP server)
                </span>
              </div>
              <h2
                id="manifest-heading"
                className="sb-display text-lg sm:text-xl font-bold text-[var(--sb-ink)]"
              >
                Read-Only MCP Server Manifest
              </h2>
            </div>
            <div className="sb-mono text-xs text-[var(--sb-muted)] bg-[var(--sb-surface)] px-3 py-1.5 border border-[var(--sb-line)]">
              POST https://infoxicator.com/mcp · JSON-RPC 2.0
            </div>
          </div>
          <p className="text-sm text-[var(--sb-muted)] max-w-3xl">
            Preview of the exact read-only schema an AI agent would discover from a personal MCP
            server fronting this site. All entries below are generated from real local content; no
            live remote endpoint is running yet.
          </p>

          {/* Manifest Method Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div
              role="tablist"
              aria-label="Static MCP JSON-RPC manifest methods"
              className="flex flex-wrap gap-1.5"
            >
              {MANIFEST_METHODS.map((method, index) => {
                const isSelected = activeManifest === method
                return (
                  <button
                    key={method}
                    ref={(el) => {
                      manifestTabRefs.current[index] = el
                    }}
                    type="button"
                    role="tab"
                    id={`manifest-tab-${method.replace('/', '-')}`}
                    aria-selected={isSelected}
                    aria-controls={`manifest-panel-${method.replace('/', '-')}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveManifest(method)}
                    onKeyDown={(e) =>
                      handleTabKeyDown(
                        e,
                        MANIFEST_METHODS,
                        index,
                        setActiveManifest,
                        manifestTabRefs
                      )
                    }
                    className={`sb-key sb-mono text-xs ${isSelected ? 'sb-key-orange' : ''}`}
                  >
                    {method}
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              onClick={() =>
                handleCopy(
                  `manifest-${activeManifest}`,
                  JSON.stringify(staticManifest[activeManifest], null, 2)
                )
              }
              className="sb-key"
            >
              {copiedKey === `manifest-${activeManifest}` ? 'Copied manifest ✓' : 'Copy JSON'}
            </button>
          </div>
        </div>

        <div
          role="tabpanel"
          id={`manifest-panel-${activeManifest.replace('/', '-')}`}
          aria-labelledby={`manifest-tab-${activeManifest.replace('/', '-')}`}
          className="p-4 sm:p-5 bg-[var(--sb-recess)] overflow-x-auto"
        >
          <pre className="sb-mono text-xs leading-relaxed text-[var(--sb-ink)]">
            <code>{JSON.stringify(staticManifest[activeManifest], null, 2)}</code>
          </pre>
        </div>
      </section>

      {/* SECTION 4: PLAIN INDEX / PRERENDERED NO-JS ARCHIVE */}
      <section
        id="plain-index"
        aria-labelledby="plain-index-heading"
        className="pt-8 border-t-2 border-[var(--sb-ink)] space-y-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="space-y-1">
            <p className="sb-mono text-[11px] uppercase tracking-widest text-[var(--sb-muted)]">
              DIRECT HTML INDEX · NO-JS FALLBACK
            </p>
            <h2
              id="plain-index-heading"
              className="sb-display text-xl font-bold text-[var(--sb-ink)]"
            >
              Plain Index
            </h2>
          </div>
          <nav aria-label="Full archive routes" className="flex flex-wrap gap-3 sb-mono text-xs">
            <Link to="/blog" className="text-[var(--sb-cobalt)] hover:underline font-medium">
              All {allPosts.length} Posts (/blog) &rarr;
            </Link>
            <Link to="/speaking" className="text-[var(--sb-cobalt)] hover:underline font-medium">
              All {allSpeaking.length} Talks (/speaking) &rarr;
            </Link>
            <Link to="/projects" className="text-[var(--sb-cobalt)] hover:underline font-medium">
              All {allProjects.length} Projects (/projects) &rarr;
            </Link>
            <a href="/rss.xml" className="text-[var(--sb-emerald)] hover:underline font-medium">
              RSS (/rss.xml)
            </a>
          </nav>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Plain List: Recent & MCP Series Posts */}
          <div className="space-y-3">
            <h3 className="sb-mono text-xs font-semibold uppercase tracking-wider text-[var(--sb-ink)] pb-2 border-b border-[var(--sb-line)]">
              Recent Writing & MCP Series
            </h3>
            <ul className="space-y-2.5 text-sm">
              {allPosts.slice(0, 8).map((post) => (
                <li key={post.id} className="leading-snug">
                  <Link
                    to="/$postId"
                    params={{ postId: post.id }}
                    className="text-[var(--sb-ink)] hover:text-[var(--sb-orange)] font-medium"
                  >
                    {post.title}
                  </Link>
                  <span className="sb-mono text-[11px] text-[var(--sb-muted)] block">
                    {post.date} · {post.readingTime}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Plain List: Selected Talks */}
          <div className="space-y-3">
            <h3 className="sb-mono text-xs font-semibold uppercase tracking-wider text-[var(--sb-ink)] pb-2 border-b border-[var(--sb-line)]">
              Recent Talks & Podcasts
            </h3>
            <ul className="space-y-2.5 text-sm">
              {allSpeaking.slice(0, 7).map((talk) => {
                const href = getSpeakingUrl(talk)
                const external = isExternalHref(href)
                return (
                  <li key={talk.id} className="leading-snug">
                    {external ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--sb-ink)] hover:text-[var(--sb-cobalt)] font-medium"
                      >
                        {talk.title} ↗
                      </a>
                    ) : (
                      <Link
                        to="/speaking"
                        className="text-[var(--sb-ink)] hover:text-[var(--sb-cobalt)] font-medium"
                      >
                        {talk.title}
                      </Link>
                    )}
                    <span className="sb-mono text-[11px] text-[var(--sb-muted)] block">
                      {talk.event} · {talk.date}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Plain List: Featured Projects */}
          <div className="space-y-3">
            <h3 className="sb-mono text-xs font-semibold uppercase tracking-wider text-[var(--sb-ink)] pb-2 border-b border-[var(--sb-line)]">
              Recent Projects & MCP Demos
            </h3>
            <ul className="space-y-2.5 text-sm">
              {allProjects.slice(0, 8).map((project) => {
                const href = getProjectPrimaryUrl(project) ?? '/projects'
                const external = isExternalHref(href)
                return (
                  <li key={project.id} className="leading-snug">
                    {external ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--sb-ink)] hover:text-[var(--sb-emerald)] font-medium"
                      >
                        {project.title} ↗
                      </a>
                    ) : (
                      <Link
                        to="/projects"
                        className="text-[var(--sb-ink)] hover:text-[var(--sb-emerald)] font-medium"
                      >
                        {project.title}
                      </Link>
                    )}
                    <span className="sb-mono text-[11px] text-[var(--sb-muted)] block">
                      {project.year} · {project.tech.slice(0, 3).join(', ')}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
