import * as React from 'react'
import { Link } from '@tanstack/react-router'
import type { BlogPost } from '~/data/posts'
import type { Project } from '~/data/projects'
import type { SpeakingItem } from '~/data/speaking'
import {
  getThreadForPostId,
  type ResolvedThread,
  type StitchMotif,
} from '~/data/threads'

function formatUtcDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/** Tactile crimson or thread-colored French knot anchor dot */
export function FrenchKnot({
  color = '#D64045',
  size = 12,
  className = '',
}: {
  color?: string
  size?: number
  className?: string
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 stitch-thread-svg ${className}`}
    >
      <circle cx="8" cy="8" r="5.5" fill={color} />
      <circle
        cx="8"
        cy="8"
        r="5.5"
        stroke="rgba(35, 24, 14, 0.25)"
        strokeWidth="0.9"
      />
      <path
        d="M5.4 6.7C6.4 5.2 9.4 5.1 10.5 6.8"
        stroke="rgba(255, 250, 240, 0.58)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M5.9 9.7C7.1 10.6 9.3 10.5 10.2 9.2"
        stroke="rgba(25, 12, 10, 0.28)"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Bespoke geometric embroidery stitch swatch SVG for each of the 5 threads */
export function StitchMotifSvg({
  motif,
  color,
  width = 180,
  height = 24,
  active = false,
  className = '',
}: {
  motif: StitchMotif
  color: string
  width?: number
  height?: number
  active?: boolean
  className?: string
}) {
  const animClass = active ? 'stitch-animate-trace' : ''

  return (
    <svg
      viewBox="0 0 180 24"
      width={width}
      height={height}
      fill="none"
      aria-hidden="true"
      className={`stitch-thread-svg ${className}`}
      preserveAspectRatio="none"
    >
      {motif === 'chevron' && (
        <>
          <path
            d="M4 17 L16 7 L28 17 L40 7 L52 17 L64 7 L76 17 L88 7 L100 17 L112 7 L124 17 L136 7 L148 17 L160 7 L172 17"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="6 3.5"
            className={animClass}
          />
          <circle cx="16" cy="7" r="2" fill={active ? '#D64045' : color} />
          <circle cx="64" cy="7" r="2" fill={active ? '#D64045' : color} />
          <circle cx="112" cy="7" r="2" fill={active ? '#D64045' : color} />
          <circle cx="160" cy="7" r="2" fill={active ? '#D64045' : color} />
        </>
      )}

      {motif === 'frame' && (
        <>
          <path
            d="M4 17 H20 V7 H40 V17 H60 V7 H80 V17 H100 V7 H120 V17 H140 V7 H160 V17 H176"
            stroke={color}
            strokeWidth="2.05"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="5 3"
            className={animClass}
          />
          <rect
            x="27"
            y="10.5"
            width="6"
            height="3.5"
            rx="0.7"
            fill={active ? '#D64045' : color}
            opacity="0.85"
          />
          <rect
            x="87"
            y="10.5"
            width="6"
            height="3.5"
            rx="0.7"
            fill={active ? '#D64045' : color}
            opacity="0.85"
          />
          <rect
            x="147"
            y="10.5"
            width="6"
            height="3.5"
            rx="0.7"
            fill={active ? '#D64045' : color}
            opacity="0.85"
          />
        </>
      )}

      {motif === 'satin' && (
        <>
          <path
            d="M6 12 H174"
            stroke={color}
            strokeWidth="1.2"
            strokeDasharray="4 4"
            opacity="0.55"
          />
          <path
            d="M10 18 L18 6 M22 18 L30 6 M34 18 L42 6 M52 18 L60 6 M64 18 L72 6 M76 18 L84 6 M94 18 L102 6 M106 18 L114 6 M118 18 L126 6 M136 18 L144 6 M148 18 L156 6 M160 18 L168 6"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="16"
            className={animClass}
          />
          <circle cx="46" cy="12" r="2.2" fill={active ? '#D64045' : color} />
          <circle cx="88" cy="12" r="2.2" fill={active ? '#D64045' : color} />
          <circle cx="130" cy="12" r="2.2" fill={active ? '#D64045' : color} />
        </>
      )}

      {motif === 'loop' && (
        <>
          <path
            d="M4 14 C14 4, 26 4, 34 14 C42 22, 54 22, 62 14 C70 4, 82 4, 90 14 C98 22, 110 22, 118 14 C126 4, 138 4, 146 14 C154 22, 166 22, 176 14"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeDasharray="7 3.5"
            className={animClass}
          />
          <circle cx="34" cy="14" r="2.4" fill={active ? '#D64045' : color} />
          <circle cx="90" cy="14" r="2.4" fill={active ? '#D64045' : color} />
          <circle cx="146" cy="14" r="2.4" fill={active ? '#D64045' : color} />
        </>
      )}

      {motif === 'running' && (
        <>
          <path
            d="M6 8 H174"
            stroke={color}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeDasharray="9 6"
            className={animClass}
          />
          <path
            d="M14 16 H166"
            stroke={color}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeDasharray="9 6"
            opacity="0.72"
            className={animClass}
          />
          <circle cx="30" cy="12" r="2" fill={active ? '#D64045' : color} />
          <circle cx="66" cy="12" r="2" fill={active ? '#D64045' : color} />
          <circle cx="102" cy="12" r="2" fill={active ? '#D64045' : color} />
          <circle cx="138" cy="12" r="2" fill={active ? '#D64045' : color} />
        </>
      )}
    </svg>
  )
}

/** Full-width decorative-plus-interactive sampler loom tracing all 5 threads */
function EmbroideryLoomCanvas({
  threads,
  activeThreadId,
  hoveredThreadId,
  onSelectThread,
}: {
  threads: ResolvedThread[]
  activeThreadId: string
  hoveredThreadId: string | null
  onSelectThread: (id: string) => void
}) {
  const highlightedId = hoveredThreadId ?? activeThreadId

  return (
    <div
      className="stitched-swatch-recessed rounded-xl px-4 py-4 sm:px-6 sm:py-5 overflow-hidden"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-2 pb-3 mb-2 border-b border-dashed border-[#CBBFA8]">
        <span className="stitched-mono text-[11px] uppercase tracking-[0.14em] text-[#655D50]">
          Loom Sampler · 5 Stitched Tracks
        </span>
        <span className="stitched-mono text-[11px] text-[#655D50]">
          Click any thread below to trace its reading order
        </span>
      </div>

      <div className="space-y-2.5">
        {threads.map((thread) => {
          const isActive = thread.id === activeThreadId
          const isHighlighted = thread.id === highlightedId
          const nodeCount = thread.posts.length

          return (
            <div
              key={thread.id}
              onClick={() => onSelectThread(thread.id)}
              className="group flex items-center gap-3 cursor-pointer py-1 rounded transition-opacity"
              style={{ opacity: isHighlighted ? 1 : 0.45 }}
            >
              <span
                className="stitched-mono text-[11px] font-medium w-6 shrink-0"
                style={{ color: thread.inkColor }}
              >
                {thread.number}
              </span>

              <div className="relative flex-1 h-7 flex items-center">
                <StitchMotifSvg
                  motif={thread.stitchMotif}
                  color={thread.color}
                  width={680}
                  height={24}
                  active={isActive}
                  className="w-full h-6"
                />
                {/* Essay stitch beads evenly positioned along the thread */}
                <div className="pointer-events-none absolute inset-x-3 inset-y-0 flex items-center justify-between">
                  {thread.posts.map((post, idx) => (
                    <span
                      key={post.id}
                      title={`${idx + 1}. ${post.title}`}
                      className="inline-flex items-center justify-center rounded-full border border-[#FAF7F0] shadow-xs"
                      style={{
                        width: isActive ? 11 : 8,
                        height: isActive ? 11 : 8,
                        backgroundColor: isActive
                          ? idx === 0
                            ? '#D64045'
                            : thread.color
                          : thread.color,
                      }}
                    />
                  ))}
                </div>
              </div>

              <span className="hidden sm:inline-block stitched-mono text-[11px] text-[#655D50] w-28 text-right shrink-0 truncate">
                {nodeCount} {nodeCount === 1 ? 'essay' : 'essays'}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function getSpeakingHref(item: SpeakingItem): string | undefined {
  if (item.youtubeId) {
    return `https://www.youtube.com/watch?v=${item.youtubeId}`
  }
  return item.url
}

function getProjectHref(project: Project): string | undefined {
  return project.link || project.x || project.youtube || project.github
}

export function StitchedThreadExplorer({
  threads,
}: {
  threads: ResolvedThread[]
}) {
  const [activeThreadId, setActiveThreadId] = React.useState<string>(
    threads[0]?.id ?? 'mcp-protocol-design'
  )
  const [hoveredThreadId, setHoveredThreadId] = React.useState<string | null>(
    null
  )
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([])

  const activeThread =
    threads.find((thread) => thread.id === activeThreadId) ?? threads[0]

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % threads.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + threads.length) % threads.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = threads.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const nextThread = threads[nextIndex]
      if (nextThread) {
        setActiveThreadId(nextThread.id)
        tabRefs.current[nextIndex]?.focus()
      }
    }
  }

  if (!activeThread) return null

  return (
    <section
      id="thread-sampler"
      aria-labelledby="thread-sampler-heading"
      className="space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <FrenchKnot color="#D64045" size={11} />
            <span className="stitched-mono text-xs uppercase tracking-[0.14em] text-[#655D50]">
              Curated Reading Sampler
            </span>
          </div>
          <h2
            id="thread-sampler-heading"
            className="text-2xl sm:text-3xl font-medium tracking-tight text-[#23201B]"
          >
            Five Stitched Threads
          </h2>
          <p className="text-base text-[#4B453B] max-w-2xl">
            Essays, conference talks, and live demos threaded together by craft.
            Pick a thread to follow its numbered reading order.
          </p>
        </div>
        <span className="stitched-mono text-xs text-[#655D50] shrink-0">
          Thread {activeThread.number} of 05 active
        </span>
      </div>

      {/* Visual Embroidered Overview Loom */}
      <EmbroideryLoomCanvas
        threads={threads}
        activeThreadId={activeThread.id}
        hoveredThreadId={hoveredThreadId}
        onSelectThread={setActiveThreadId}
      />

      {/* Interactive 5-Thread Swatch Tablist */}
      <div
        role="tablist"
        aria-label="Curated topic threads"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
      >
        {threads.map((thread, index) => {
          const isSelected = thread.id === activeThread.id
          const companionCount = thread.talks.length + thread.projects.length
          return (
            <button
              key={thread.id}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              type="button"
              role="tab"
              id={`thread-tab-${thread.id}`}
              aria-selected={isSelected}
              aria-controls={`thread-panel-${thread.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveThreadId(thread.id)}
              onMouseEnter={() => setHoveredThreadId(thread.id)}
              onMouseLeave={() => setHoveredThreadId(null)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="text-left rounded-xl p-3.5 transition-all cursor-pointer flex flex-col justify-between gap-2.5"
              style={{
                backgroundColor: isSelected ? '#FAF7F0' : '#F3EDE0',
                border: isSelected
                  ? `1.5px dashed ${thread.color}`
                  : '1px solid #D8CEBC',
                boxShadow: isSelected
                  ? `0 4px 14px rgba(56, 44, 24, 0.08), inset 0 0 0 3px ${thread.washColor}`
                  : 'none',
              }}
            >
              <div className="space-y-2 w-full">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="stitched-mono text-[11px] font-medium uppercase tracking-wider px-1.5 py-0.5 rounded"
                    style={{
                      color: thread.inkColor,
                      backgroundColor: thread.washColor,
                    }}
                  >
                    Thread {thread.number}
                  </span>
                  {isSelected ? (
                    <FrenchKnot color="#D64045" size={11} />
                  ) : (
                    <span
                      className="w-2.5 h-2.5 rounded-full opacity-75"
                      style={{ backgroundColor: thread.color }}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <StitchMotifSvg
                  motif={thread.stitchMotif}
                  color={thread.color}
                  width={180}
                  height={20}
                  active={isSelected}
                  className="w-full h-5"
                />

                <div className="text-[1.05rem] leading-snug font-medium text-[#23201B]">
                  {thread.shortTitle}
                </div>
              </div>

              <div className="stitched-mono text-[11px] text-[#655D50] pt-1 border-t border-dashed border-[#DDD3C0] flex items-center justify-between">
                <span>{thread.posts.length} essays</span>
                <span>{companionCount} stitched</span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Reading Order Panel */}
      <div
        role="tabpanel"
        id={`thread-panel-${activeThread.id}`}
        aria-labelledby={`thread-tab-${activeThread.id}`}
        className="stitched-swatch rounded-2xl p-5 sm:p-8 space-y-8 relative overflow-hidden"
        style={{
          borderColor: activeThread.color,
          borderStyle: 'dashed',
          borderWidth: '1.5px',
        }}
      >
        {/* Subtle corner stitch accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-1.5"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, ${activeThread.color} 0px, ${activeThread.color} 10px, transparent 10px, transparent 16px)`,
            opacity: 0.45,
          }}
        />

        {/* Panel Header */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 border-b border-dashed border-[#D6CCBA]">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="stitched-mono text-xs font-medium uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                style={{
                  color: activeThread.inkColor,
                  backgroundColor: activeThread.washColor,
                }}
              >
                Thread {activeThread.number} · {activeThread.stitchName}
              </span>
              <span className="stitched-mono text-xs text-[#655D50]">
                {activeThread.posts.length} steps · ~{activeThread.totalReadMinutes}{' '}
                min read
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-medium text-[#23201B]">
              {activeThread.title}
            </h3>
            <p className="text-base text-[#4B453B] leading-relaxed">
              {activeThread.summary}
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-start lg:items-end gap-2">
            <StitchMotifSvg
              motif={activeThread.stitchMotif}
              color={activeThread.color}
              width={176}
              height={24}
              active
            />
            <span className="stitched-mono text-[11px] uppercase tracking-[0.12em] text-[#655D50]">
              Numbered Reading Order
            </span>
          </div>
        </div>

        {/* Vertical Stitched Timeline */}
        <div className="relative">
          {/* Continuous vertical embroidered stitch spine */}
          <div
            aria-hidden="true"
            className="absolute left-[19px] top-6 bottom-6 w-[2px]"
            style={{
              backgroundImage: `repeating-linear-gradient(180deg, ${activeThread.color} 0px, ${activeThread.color} 8px, transparent 8px, transparent 14px)`,
              opacity: 0.72,
            }}
          />

          <ol className="space-y-5 relative">
            {activeThread.posts.map((post, index) => {
              const stepNum = String(index + 1).padStart(2, '0')
              const isFirst = index === 0
              const isLast = index === activeThread.posts.length - 1

              return (
                <li key={post.id} className="relative pl-12 sm:pl-14">
                  {/* Crimson French-Knot Numbered Medallion */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-4 w-10 h-10 rounded-full flex items-center justify-center stitched-mono text-xs font-semibold shadow-xs border-2 border-[#FAF7F0]"
                    style={{
                      backgroundColor: isFirst ? '#D64045' : activeThread.color,
                      color: '#FAF7F0',
                    }}
                  >
                    {stepNum}
                  </div>

                  <Link
                    to="/$postId"
                    params={{ postId: post.id }}
                    className="group block rounded-xl p-4 sm:p-5 bg-[#F5F0E4]/75 hover:bg-[#F5F0E4] border border-[#DDD3C1] hover:border-[#B9AC96] transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <div className="flex flex-wrap items-center gap-2 stitched-mono text-xs text-[#655D50]">
                        <span
                          className="font-medium uppercase tracking-wider"
                          style={{
                            color: isFirst ? '#A3262A' : activeThread.inkColor,
                          }}
                        >
                          {isFirst
                            ? `Step ${stepNum} · Start Here`
                            : isLast
                              ? `Step ${stepNum} · Finale`
                              : `Step ${stepNum}`}
                        </span>
                        <span aria-hidden="true">&middot;</span>
                        <time dateTime={post.date}>{formatUtcDate(post.date)}</time>
                        <span aria-hidden="true">&middot;</span>
                        <span>{post.readingTime}</span>
                      </div>
                      <span
                        className="stitched-mono text-xs font-medium group-hover:translate-x-0.5 transition-transform"
                        style={{ color: activeThread.inkColor }}
                      >
                        Read essay &rarr;
                      </span>
                    </div>

                    <h4 className="text-lg sm:text-xl font-medium text-[#23201B] group-hover:underline decoration-1 underline-offset-4">
                      {post.title}
                    </h4>

                    <p className="mt-1.5 text-[0.98rem] text-[#4B453B] leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>

                    {post.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="stitched-mono text-[11px] px-2 py-0.5 rounded bg-[#EDE6D6] text-[#5C5447] border border-[#DDD3C1]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </Link>
                </li>
              )
            })}
          </ol>
        </div>

        {/* Stitched Companions: Real Paired Talks & Projects */}
        {(activeThread.talks.length > 0 || activeThread.projects.length > 0) && (
          <div className="pt-6 border-t border-dashed border-[#D6CCBA] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FrenchKnot color={activeThread.color} size={11} />
                <h4 className="stitched-mono text-xs uppercase tracking-[0.14em] text-[#4B453B] font-medium">
                  Stitched Companions · Talks &amp; Builds on This Thread
                </h4>
              </div>
              <div className="flex items-center gap-4 stitched-mono text-xs">
                <Link
                  to="/speaking"
                  className="text-[#234973] hover:underline underline-offset-4"
                >
                  All speaking &rarr;
                </Link>
                <Link
                  to="/projects"
                  className="text-[#234973] hover:underline underline-offset-4"
                >
                  All projects &rarr;
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeThread.talks.map((talk) => {
                const href = getSpeakingHref(talk)
                const kindLabel =
                  talk.type === 'podcast'
                    ? 'Paired Podcast'
                    : talk.type === 'youtube'
                      ? 'Paired Talk Recording'
                      : 'Paired Conference Talk'

                return (
                  <article
                    key={talk.id}
                    className="rounded-xl p-4 bg-[#F5F0E4]/85 border border-[#D8CEBC] flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 stitched-mono text-[11px]">
                        <span className="uppercase tracking-wider font-medium text-[#A3262A]">
                          {kindLabel}
                        </span>
                        <time dateTime={talk.date} className="text-[#655D50]">
                          {formatUtcDate(talk.date)}
                        </time>
                      </div>
                      <h5 className="text-base sm:text-lg font-medium text-[#23201B] leading-snug">
                        {href ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline underline-offset-4"
                          >
                            {talk.title}
                          </a>
                        ) : (
                          talk.title
                        )}
                      </h5>
                      <p className="stitched-mono text-xs text-[#655D50]">
                        {talk.event}
                        {talk.location ? ` · ${talk.location}` : ''}
                      </p>
                      <p className="text-sm text-[#4B453B] line-clamp-2">
                        {talk.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-2 border-t border-dashed border-[#DDD3C0] stitched-mono text-xs">
                      {href && (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#234973] hover:underline underline-offset-4"
                        >
                          {talk.youtubeId
                            ? 'Watch on YouTube ↗'
                            : talk.type === 'podcast'
                              ? 'Listen to episode ↗'
                              : 'Session details ↗'}
                        </a>
                      )}
                      <Link
                        to="/speaking"
                        className="text-[#655D50] hover:text-[#23201B] hover:underline underline-offset-4"
                      >
                        See in /speaking
                      </Link>
                    </div>
                  </article>
                )
              })}

              {activeThread.projects.map((project) => {
                const href = getProjectHref(project)
                return (
                  <article
                    key={project.id}
                    className="rounded-xl p-4 bg-[#F5F0E4]/85 border border-[#D8CEBC] flex flex-col justify-between gap-3"
                  >
                    <div className="flex gap-3.5 items-start">
                      {project.image && (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="w-20 h-14 rounded-lg object-cover shrink-0 border border-[#D8CEBC] bg-[#EDE6D6]"
                        />
                      )}
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 stitched-mono text-[11px]">
                          <span className="uppercase tracking-wider font-medium text-[#7A510B]">
                            Paired Project
                          </span>
                          <span className="text-[#655D50]">{project.year}</span>
                        </div>
                        <h5 className="text-base sm:text-lg font-medium text-[#23201B] leading-snug">
                          {href ? (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline underline-offset-4"
                            >
                              {project.title}
                            </a>
                          ) : (
                            project.title
                          )}
                        </h5>
                        <p className="text-sm text-[#4B453B] line-clamp-2">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-dashed border-[#DDD3C0] stitched-mono text-xs">
                      <div className="flex flex-wrap items-center gap-3">
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#234973] hover:underline underline-offset-4"
                          >
                            Live demo ↗
                          </a>
                        )}
                        {project.x && (
                          <a
                            href={project.x}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#234973] hover:underline underline-offset-4"
                          >
                            Demo on X ↗
                          </a>
                        )}
                        {project.youtube && (
                          <a
                            href={project.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#234973] hover:underline underline-offset-4"
                          >
                            YouTube ↗
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#234973] hover:underline underline-offset-4"
                          >
                            GitHub ↗
                          </a>
                        )}
                      </div>
                      <Link
                        to="/projects"
                        className="text-[#655D50] hover:text-[#23201B] hover:underline underline-offset-4"
                      >
                        See in /projects
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/** Plain List / No-JS Fallback: Every single post, talk directory, and project directory reachable with zero JS */
export function PlainArchiveLedger({
  allPosts,
  speakingCount,
  projectCount,
}: {
  allPosts: BlogPost[]
  speakingCount: number
  projectCount: number
}) {
  return (
    <section
      id="full-archive"
      aria-labelledby="full-archive-heading"
      className="space-y-4"
    >
      <div className="stitch-rule-subtle" aria-hidden="true" />

      <details className="stitched-archive-details stitched-swatch rounded-2xl overflow-hidden">
        <summary className="cursor-pointer list-none px-5 py-4 sm:px-6 sm:py-5 flex flex-wrap items-center justify-between gap-3 hover:bg-[#F3EDE0]/70 transition-colors">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <FrenchKnot color="#3B6FA8" size={10} />
              <h2
                id="full-archive-heading"
                className="text-lg sm:text-xl font-medium text-[#23201B]"
              >
                All {allPosts.length} Posts &amp; Full Archive
              </h2>
            </div>
            <p className="stitched-mono text-xs text-[#655D50]">
              Plain chronological list · works without JavaScript · {allPosts.length}{' '}
              essays, {speakingCount} talks &amp; {projectCount} projects
            </p>
          </div>
          <span className="inline-flex items-center gap-2 stitched-mono text-xs font-medium text-[#234973] px-3 py-1.5 rounded-full bg-[#EDE6D6] border border-[#D8CEBC]">
            <span>Toggle index</span>
            <svg
              className="w-3.5 h-3.5 stitched-archive-chevron transition-transform"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m19.5 8.25-7.5 7.5-7.5-7.5"
              />
            </svg>
          </span>
        </summary>

        <div className="px-5 pb-6 pt-3 sm:px-6 border-t border-dashed border-[#D8CEBC] space-y-6">
          {/* Quick Directory Links */}
          <nav
            aria-label="Full site sections"
            className="flex flex-wrap items-center gap-2.5 stitched-mono text-xs"
          >
            <Link
              to="/blog"
              className="px-3 py-1.5 rounded-lg bg-[#EDE6D6] border border-[#D8CEBC] text-[#23201B] hover:border-[#3B6FA8]"
            >
              All {allPosts.length} Blog Posts (/blog)
            </Link>
            <Link
              to="/speaking"
              className="px-3 py-1.5 rounded-lg bg-[#EDE6D6] border border-[#D8CEBC] text-[#23201B] hover:border-[#C84343]"
            >
              All {speakingCount} Talks &amp; Podcasts (/speaking)
            </Link>
            <Link
              to="/projects"
              className="px-3 py-1.5 rounded-lg bg-[#EDE6D6] border border-[#D8CEBC] text-[#23201B] hover:border-[#B07818]"
            >
              All {projectCount} Projects (/projects)
            </Link>
            <Link
              to="/about"
              className="px-3 py-1.5 rounded-lg bg-[#EDE6D6] border border-[#D8CEBC] text-[#23201B] hover:border-[#366A56]"
            >
              About Ruben (/about)
            </Link>
            <a
              href="/rss.xml"
              className="px-3 py-1.5 rounded-lg bg-[#EDE6D6] border border-[#D8CEBC] text-[#23201B] hover:border-[#4C4F82]"
            >
              RSS Feed (/rss.xml)
            </a>
          </nav>

          {/* Complete 25-Post Chronological List */}
          <ol className="divide-y divide-dashed divide-[#DDD3C1]">
            {allPosts.map((post, idx) => {
              const thread = getThreadForPostId(post.id)
              return (
                <li key={post.id} className="py-2.5">
                  <Link
                    to="/$postId"
                    params={{ postId: post.id }}
                    className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  >
                    <div className="flex items-baseline gap-2.5 min-w-0">
                      <span className="stitched-mono text-[11px] text-[#655D50] w-5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className="w-2 h-2 rounded-full shrink-0 translate-y-[-1px]"
                        style={{
                          backgroundColor: thread ? thread.color : '#8C8170',
                        }}
                        title={thread ? `Thread ${thread.number}: ${thread.title}` : 'Standalone essay'}
                        aria-hidden="true"
                      />
                      <span className="text-base text-[#23201B] group-hover:text-[#234973] group-hover:underline underline-offset-4 truncate">
                        {post.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 pl-7 sm:pl-0 stitched-mono text-[11px] text-[#655D50] shrink-0">
                      <span>
                        {thread ? `Thread ${thread.number}` : 'Standalone'}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <time dateTime={post.date}>{formatUtcDate(post.date)}</time>
                      <span aria-hidden="true">&middot;</span>
                      <span>{post.readingTime}</span>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ol>
        </div>
      </details>

      <noscript>
        <p className="stitched-mono text-xs text-[#655D50] px-1">
          JavaScript is disabled. Open &ldquo;All {allPosts.length} Posts &amp; Full
          Archive&rdquo; above or visit{' '}
          <a href="/blog" className="underline">
            /blog
          </a>
          ,{' '}
          <a href="/speaking" className="underline">
            /speaking
          </a>
          , and{' '}
          <a href="/projects" className="underline">
            /projects
          </a>
          .
        </p>
      </noscript>
    </section>
  )
}
