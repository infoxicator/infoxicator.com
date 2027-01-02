import * as React from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import {
  journalSpreads,
  type JournalEntryKind,
  type JournalTrailEntry,
} from '~/data/journalSpreads'
import { getAllPosts } from '~/data/posts'
import { getAllProjects } from '~/data/projects'
import { getAllSpeakingItems } from '~/data/speaking'
import { seo } from '~/utils/seo'
import { SITE_AUTHOR, SITE_NAME, SITE_SOCIALS, buildUrl } from '~/utils/site'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: (() => {
      const description =
        'Field Journal of Ruben Casas — Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger writing about AI agents, MCP, generative UI, and web architecture.'
      return seo({
        title: 'Ruben Casas · Field Journal',
        description,
        url: '/',
        image: '/profile.jpg',
        imageAlt: 'Ruben Casas profile photo',
      })
    })(),
    links: [{ rel: 'canonical', href: buildUrl('/') }],
    headScripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Person',
              name: SITE_AUTHOR,
              url: buildUrl('/'),
              sameAs: [
                SITE_SOCIALS.twitter,
                SITE_SOCIALS.github,
                SITE_SOCIALS.linkedin,
                SITE_SOCIALS.youtube,
              ],
            },
            {
              '@type': 'WebSite',
              name: SITE_NAME,
              url: buildUrl('/'),
              description:
                'Field Journal of Ruben Casas — Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger.',
              publisher: {
                '@type': 'Person',
                name: SITE_AUTHOR,
                url: buildUrl('/'),
              },
            },
          ],
        }),
      },
    ],
  }),
  component: FieldJournalHome,
})

const KIND_LABELS: Record<JournalEntryKind, string> = {
  article: 'Full Article',
  talk: 'Talk',
  podcast: 'Podcast',
  experiment: 'Experiment',
}

function formatSpreadIndex(index: number): string {
  return String(index + 1).padStart(2, '0')
}

function TrailEntryLink({
  entry,
  className,
}: {
  entry: JournalTrailEntry
  className?: string
}) {
  if (entry.postId) {
    return (
      <Link to="/$postId" params={{ postId: entry.postId }} className={className}>
        {entry.title}
      </Link>
    )
  }

  if (entry.internalTo) {
    return (
      <Link to={entry.internalTo} hash={entry.internalHash} className={className}>
        {entry.title}
      </Link>
    )
  }

  return (
    <a
      href={entry.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {entry.title}
    </a>
  )
}

function FieldJournalHome() {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const desktopTabRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const mobileTabRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const notebookRef = React.useRef<HTMLElement | null>(null)

  const totalSpreads = journalSpreads.length
  const activeSpread = journalSpreads[activeIndex] ?? journalSpreads[0]
  const leftPageNum = String(activeIndex * 2 + 1).padStart(2, '0')
  const rightPageNum = String(activeIndex * 2 + 2).padStart(2, '0')

  const postCount = getAllPosts().length
  const speakingCount = getAllSpeakingItems().length
  const projectCount = getAllProjects().length

  function selectSpread(nextIndex: number, focusTarget?: 'desktop' | 'mobile') {
    const normalized = (nextIndex + totalSpreads) % totalSpreads
    setActiveIndex(normalized)
    if (focusTarget === 'desktop') {
      desktopTabRefs.current[normalized]?.focus()
    } else if (focusTarget === 'mobile') {
      mobileTabRefs.current[normalized]?.focus()
    }
  }

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
    orientation: 'vertical' | 'horizontal'
  ) {
    const isNext =
      orientation === 'vertical'
        ? event.key === 'ArrowDown' || event.key === 'ArrowRight'
        : event.key === 'ArrowRight' || event.key === 'ArrowDown'
    const isPrev =
      orientation === 'vertical'
        ? event.key === 'ArrowUp' || event.key === 'ArrowLeft'
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'

    if (isNext) {
      event.preventDefault()
      selectSpread(index + 1, orientation === 'vertical' ? 'desktop' : 'mobile')
    } else if (isPrev) {
      event.preventDefault()
      selectSpread(index - 1, orientation === 'vertical' ? 'desktop' : 'mobile')
    } else if (event.key === 'Home') {
      event.preventDefault()
      selectSpread(0, orientation === 'vertical' ? 'desktop' : 'mobile')
    } else if (event.key === 'End') {
      event.preventDefault()
      selectSpread(
        totalSpreads - 1,
        orientation === 'vertical' ? 'desktop' : 'mobile'
      )
    }
  }

  function openSpreadFromIndex(index: number) {
    setActiveIndex(index)
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    notebookRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <div className="max-w-[74rem] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-16 sm:pb-24 space-y-10 sm:space-y-12">
      {/* Intro + 10-Second Findability Quick-Bookmark Strip */}
      <section aria-labelledby="journal-intro-heading" className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <img
              src="/profile.jpg"
              alt="Ruben Casas"
              width={56}
              height={56}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-[#FCF9F1] shadow-sm shrink-0"
            />
            <div className="space-y-1">
              <h1
                id="journal-intro-heading"
                className="font-journal-serif text-2xl sm:text-3xl font-semibold text-[#1D3A66] tracking-tight"
              >
                An engineering field journal, organized by real questions.
              </h1>
              <p className="text-sm sm:text-[0.95rem] text-[#334155] max-w-2xl leading-relaxed">
                Staff Engineer at Postman, Google Dev Expert, conference speaker,
                and tech blogger based in London, UK — building developer
                tooling, AI agents, and MCP apps.
              </p>
            </div>
          </div>

          <p className="font-journal-hand text-xl text-[#1D3A66]/80 md:text-right shrink-0">
            6 curated spreads &middot; 100% static notes
          </p>
        </div>

        {/* Subtle Quick-Bookmark Strip for 10-Second Findability */}
        <div
          aria-label="Quick bookmarks"
          className="grid grid-cols-1 md:grid-cols-3 gap-3"
        >
          {/* Bookmark 1: Best MCP Post */}
          <div className="journal-bookmark-slip rounded-lg px-4 py-3 flex items-start gap-3">
            <span
              className="mt-1 w-2.5 h-2.5 rounded-full shrink-0 border border-[#1D3A66]/20"
              style={{ backgroundColor: '#B8B4C9' }}
              aria-hidden="true"
            />
            <div className="min-w-0 space-y-0.5">
              <span className="block font-journal-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#5C6B7E]">
                Best MCP Post &middot; Part 3
              </span>
              <Link
                to="/$postId"
                params={{
                  postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
                }}
                className="block text-sm font-semibold text-[#1D3A66] hover:underline leading-snug"
              >
                Tool Calling Was Just the Warm-Up: MCP in 2027
              </Link>
            </div>
          </div>

          {/* Bookmark 2: Featured Talk */}
          <div className="journal-bookmark-slip rounded-lg px-4 py-3 flex items-start gap-3">
            <span
              className="mt-1 w-2.5 h-2.5 rounded-full shrink-0 border border-[#1D3A66]/20"
              style={{ backgroundColor: '#A5B8AC' }}
              aria-hidden="true"
            />
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-journal-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#5C6B7E]">
                  Featured Talk
                </span>
                <Link
                  to="/speaking"
                  className="font-journal-mono text-[0.68rem] text-[#1D3A66] hover:underline"
                >
                  all talks &rarr;
                </Link>
              </div>
              <a
                href="https://www.youtube.com/watch?v=hCMrEfPG2Yg"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm font-semibold text-[#1D3A66] hover:underline leading-snug"
              >
                Beyond Components: Designing Generative UI for MCP Apps
              </a>
            </div>
          </div>

          {/* Bookmark 3: Featured Project */}
          <div className="journal-bookmark-slip rounded-lg px-4 py-3 flex items-start gap-3">
            <span
              className="mt-1 w-2.5 h-2.5 rounded-full shrink-0 border border-[#1D3A66]/20"
              style={{ backgroundColor: '#C9BA9F' }}
              aria-hidden="true"
            />
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-journal-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#5C6B7E]">
                  Featured Project
                </span>
                <Link
                  to="/projects"
                  className="font-journal-mono text-[0.68rem] text-[#1D3A66] hover:underline"
                >
                  all projects &rarr;
                </Link>
              </div>
              <a
                href="https://x.com/Infoxicador/status/2125263736663683076"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm font-semibold text-[#1D3A66] hover:underline leading-snug"
              >
                F1 Race Engineer with MCP Events
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Open Tactile Field Notebook */}
      <section
        ref={notebookRef}
        aria-label="Open Field Journal spreads"
        className="scroll-mt-20 space-y-4"
        style={
          {
            '--tab-color': activeSpread.tabColor,
            '--tab-ink': activeSpread.tabInk,
          } as React.CSSProperties
        }
      >
        {/* Mobile / Tablet Horizontal Fabric Tab Strip */}
        <div
          role="tablist"
          aria-label="Field journal topics"
          aria-orientation="horizontal"
          className="flex lg:hidden items-end gap-1.5 overflow-x-auto pb-0 pt-2 px-1 -mb-4 relative z-10"
        >
          {journalSpreads.map((spread, index) => {
            const isSelected = index === activeIndex
            return (
              <button
                key={spread.id}
                ref={(el) => {
                  mobileTabRefs.current[index] = el
                }}
                id={`mobile-tab-${spread.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`spread-panel-${spread.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectSpread(index)}
                onKeyDown={(e) => handleTabKeyDown(e, index, 'horizontal')}
                style={
                  {
                    '--tab-color': spread.tabColor,
                    '--tab-ink': spread.tabInk,
                  } as React.CSSProperties
                }
                className="journal-cloth-tab journal-cloth-tab-mobile shrink-0 px-3 py-2 text-left cursor-pointer"
              >
                <span className="flex items-center gap-1.5 font-journal-mono text-[0.7rem] font-medium whitespace-nowrap">
                  <span className="opacity-75">{spread.number}</span>
                  <span>{spread.shortLabel}</span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Desktop Left Cloth Tabs + Bound Open Book */}
        <div className="relative flex items-stretch">
          {/* Desktop Left Fabric Index Tabs */}
          <div
            role="tablist"
            aria-label="Field journal topics"
            aria-orientation="vertical"
            className="hidden lg:flex flex-col justify-center gap-2 py-8 w-[8.75rem] xl:w-[9.5rem] shrink-0 -mr-1.5 z-10"
          >
            {journalSpreads.map((spread, index) => {
              const isSelected = index === activeIndex
              return (
                <button
                  key={spread.id}
                  ref={(el) => {
                    desktopTabRefs.current[index] = el
                  }}
                  id={`desktop-tab-${spread.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`spread-panel-${spread.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectSpread(index)}
                  onKeyDown={(e) => handleTabKeyDown(e, index, 'vertical')}
                  style={
                    {
                      '--tab-color': spread.tabColor,
                      '--tab-ink': spread.tabInk,
                    } as React.CSSProperties
                  }
                  className="journal-cloth-tab journal-cloth-tab-desktop px-3.5 py-3 text-left cursor-pointer"
                >
                  <span className="flex items-center justify-between gap-1 font-journal-mono text-[0.68rem] uppercase tracking-[0.1em] opacity-80">
                    <span>{spread.number}</span>
                    {isSelected && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#1D3A66]"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span className="block mt-0.5 text-[0.8rem] font-semibold leading-tight">
                    {spread.shortLabel}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Hardcover Notebook Shell */}
          <div className="journal-cover flex-1 min-w-0 p-1.5 sm:p-2.5 lg:p-3">
            {/* Bookmark Ribbon peeking from top of center spine (desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 w-5 h-7 z-20 rounded-b-sm shadow-sm"
              style={{
                backgroundColor: activeSpread.tabColor,
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%)',
              }}
            />

            {/* Open Two-Page Cream Spread */}
            <div
              id={`spread-panel-${activeSpread.id}`}
              role="tabpanel"
              aria-labelledby={`desktop-tab-${activeSpread.id} mobile-tab-${activeSpread.id}`}
              className="journal-spread grid grid-cols-1 lg:grid-cols-2 min-h-[36rem]"
            >
              {/* LEFT PAGE: Question, Handwritten Note, Summary & Washi-Taped Photograph */}
              <div className="journal-page-left flex flex-col justify-between p-6 sm:p-8 lg:p-10 gap-7">
                <div className="space-y-5">
                  {/* Top Folio Header */}
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-[rgba(29,58,102,0.12)]">
                    <span className="inline-flex items-center gap-2 font-journal-mono text-xs uppercase tracking-[0.14em] text-[#1D3A66]">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-[#1D3A66]/20"
                        style={{ backgroundColor: activeSpread.tabColor }}
                        aria-hidden="true"
                      />
                      Question {activeSpread.number}
                    </span>
                    <span className="font-journal-mono text-xs text-[#5C6B7E]">
                      {activeSpread.fieldDate}
                    </span>
                  </div>

                  {/* Editorial Question Heading */}
                  <h2 className="font-journal-serif text-2xl sm:text-[1.95rem] font-semibold text-[#1D3A66] leading-[1.18] tracking-tight">
                    &ldquo;{activeSpread.question}&rdquo;
                  </h2>

                  {/* Handwritten Margin Note */}
                  <p className="font-journal-hand text-[1.45rem] leading-snug text-[#1D3A66]/85 -rotate-1 inline-flex items-center gap-2">
                    <svg
                      className="w-5 h-5 shrink-0 text-[#1D3A66]/55"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 17c3.5-4.5 7.5-7 15-8m0 0-3.5-2.5M19 9l-2.5 3.5"
                      />
                    </svg>
                    <span>{activeSpread.marginNote}</span>
                  </p>

                  {/* Grounded Field Summary */}
                  <p className="text-[0.95rem] sm:text-base text-[#334155] leading-relaxed">
                    {activeSpread.summary}
                  </p>
                </div>

                {/* Archival Real Photo with Washi-Tape Corners */}
                <figure className="pt-2 space-y-2.5">
                  <div className="journal-photo-frame mx-auto max-w-md lg:max-w-none">
                    <span className="washi-tape washi-tape-tl" aria-hidden="true" />
                    <span className="washi-tape washi-tape-tr" aria-hidden="true" />
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECE6DA] rounded-[1px]">
                      <img
                        src={activeSpread.photo.src}
                        alt={activeSpread.photo.alt}
                        className="w-full h-full object-cover"
                        loading="eager"
                      />
                    </div>
                  </div>
                  <figcaption className="font-journal-hand text-lg text-[#5C6B7E] text-center">
                    {activeSpread.photo.caption}
                  </figcaption>
                </figure>

                {/* Left Page Folio Number */}
                <div className="hidden lg:flex items-center justify-between pt-2 border-t border-[rgba(29,58,102,0.1)] font-journal-mono text-[0.72rem] text-[#5C6B7E]">
                  <span>p. {leftPageNum}</span>
                  <span>field-notes/{activeSpread.id}</span>
                </div>
              </div>

              {/* RIGHT PAGE: Dotted Dashed Path Trail of Articles, Talks & Experiments */}
              <div className="journal-page-right flex flex-col justify-between p-6 sm:p-8 lg:p-10 gap-6 border-t lg:border-t-0 border-[rgba(29,58,102,0.12)]">
                <div className="space-y-5">
                  {/* Top Folio Header */}
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-[rgba(29,58,102,0.12)]">
                    <span className="font-journal-mono text-xs uppercase tracking-[0.14em] text-[#1D3A66]">
                      Field Trail &amp; Sources
                    </span>
                    <span className="font-journal-mono text-xs text-[#5C6B7E]">
                      {activeSpread.entries.length} linked entries
                    </span>
                  </div>

                  {/* Dotted Dashed Path Connector List */}
                  <ol className="journal-trail-list space-y-4">
                    {activeSpread.entries.map((entry, entryIdx) => (
                      <li
                        key={entry.id}
                        className="journal-trail-item relative pl-8"
                      >
                        {/* Waypoint Node on Dotted Trail */}
                        <span
                          aria-hidden="true"
                          className="journal-trail-node absolute left-[0.28rem] top-2.5 w-3.5 h-3.5 rounded-full"
                        />

                        <div className="rounded-lg px-3 py-2.5 -mx-2 hover:bg-[#F3EFE6]/70 transition-colors space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="inline-flex items-center px-2 py-0.5 rounded font-journal-mono text-[0.65rem] font-medium uppercase tracking-[0.08em]"
                              style={{
                                backgroundColor: `color-mix(in srgb, ${activeSpread.tabColor} 38%, #FCF9F1)`,
                                color: activeSpread.tabInk,
                              }}
                            >
                              {KIND_LABELS[entry.kind]}
                            </span>
                            <span className="font-journal-mono text-[0.72rem] text-[#5C6B7E]">
                              {entry.meta}
                            </span>
                            <span className="sr-only">
                              Step {entryIdx + 1} of {activeSpread.entries.length}
                            </span>
                          </div>

                          <h3 className="text-[0.98rem] font-semibold leading-snug text-[#1D3A66]">
                            <TrailEntryLink
                              entry={entry}
                              className="text-[#1D3A66] hover:text-[#2A528D] hover:underline inline-flex items-baseline gap-1.5"
                            />
                            {entry.href && (
                              <span
                                className="inline-block ml-1 text-xs text-[#5C6B7E]"
                                aria-hidden="true"
                              >
                                &#8599;
                              </span>
                            )}
                          </h3>

                          <p className="text-sm text-[#334155] leading-relaxed">
                            {entry.note}
                          </p>

                          {entry.secondaryLink && (
                            <div className="pt-0.5">
                              {entry.secondaryLink.internalTo ? (
                                <Link
                                  to={entry.secondaryLink.internalTo}
                                  className="inline-flex items-center gap-1 font-journal-mono text-xs text-[#1D3A66] hover:underline"
                                >
                                  <span>{entry.secondaryLink.label}</span>
                                  <span aria-hidden="true">&rarr;</span>
                                </Link>
                              ) : (
                                <a
                                  href={entry.secondaryLink.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-journal-mono text-xs text-[#1D3A66] hover:underline"
                                >
                                  <span>{entry.secondaryLink.label}</span>
                                  <span aria-hidden="true">&#8599;</span>
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Right Page Footer */}
                <div className="flex items-center justify-between gap-4 pt-3 border-t border-[rgba(29,58,102,0.1)] font-journal-mono text-[0.72rem] text-[#5C6B7E]">
                  <Link
                    to={activeSpread.archiveLink.to}
                    className="text-[#1D3A66] font-medium hover:underline"
                  >
                    {activeSpread.archiveLink.label} &rarr;
                  </Link>
                  <span>p. {rightPageNum}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Crisp Contents + 01 / 06 Pager Below Notebook */}
        <div className="lg:pl-[8.75rem] xl:pl-[9.5rem]">
          <div className="flex flex-wrap items-center justify-between gap-4 px-2 py-2">
            <a
              href="#journal-contents"
              className="inline-flex items-center gap-2 font-journal-mono text-xs uppercase tracking-[0.12em] text-[#1D3A66] hover:underline"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h10"
                />
              </svg>
              <span>Contents</span>
            </a>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => selectSpread(activeIndex - 1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[rgba(29,58,102,0.2)] bg-[#FCF9F1] text-xs font-journal-mono font-medium text-[#1D3A66] hover:border-[rgba(29,58,102,0.45)] transition-colors cursor-pointer"
                aria-label="Previous journal spread"
              >
                <span aria-hidden="true">&larr;</span>
                <span>Prev</span>
              </button>

              <span
                className="font-journal-mono text-xs sm:text-sm font-medium text-[#1D3A66] tabular-nums min-w-[4.5rem] text-center"
                aria-live="polite"
              >
                {`${formatSpreadIndex(activeIndex)} / ${String(totalSpreads).padStart(2, '0')}`}
              </span>

              <button
                type="button"
                onClick={() => selectSpread(activeIndex + 1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[rgba(29,58,102,0.2)] bg-[#FCF9F1] text-xs font-journal-mono font-medium text-[#1D3A66] hover:border-[rgba(29,58,102,0.45)] transition-colors cursor-pointer"
                aria-label="Next journal spread"
              >
                <span>Next</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>

            <span className="hidden sm:inline-flex items-center gap-2 font-journal-mono text-xs text-[#5C6B7E]">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: activeSpread.tabColor }}
                aria-hidden="true"
              />
              <span>
                {activeSpread.number} &middot; {activeSpread.shortLabel}
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* Complete Semantic Table of Contents / Plain-List No-JS Fallback */}
      <section
        id="journal-contents"
        aria-labelledby="journal-contents-heading"
        className="scroll-mt-20 pt-4"
      >
        <div className="journal-toc-sheet rounded-2xl p-6 sm:p-8 lg:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[rgba(29,58,102,0.14)]">
            <div className="space-y-1.5">
              <span className="font-journal-mono text-xs uppercase tracking-[0.14em] text-[#5C6B7E]">
                Plain-Text Index &middot; Complete Archive
              </span>
              <h2
                id="journal-contents-heading"
                className="font-journal-serif text-2xl sm:text-[1.75rem] font-semibold text-[#1D3A66] tracking-tight"
              >
                Journal Contents &amp; Complete Index
              </h2>
              <p className="text-sm text-[#334155] max-w-2xl">
                Every question spread and its linked essays, talks, podcasts, and
                shipped experiments in one flat, scannable directory.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 font-journal-mono text-xs">
              <Link
                to="/blog"
                className="px-3 py-1.5 rounded-full border border-[rgba(29,58,102,0.18)] bg-[#F3EFE6]/70 text-[#1D3A66] hover:border-[rgba(29,58,102,0.45)]"
              >
                {postCount} Blog Posts
              </Link>
              <Link
                to="/speaking"
                className="px-3 py-1.5 rounded-full border border-[rgba(29,58,102,0.18)] bg-[#F3EFE6]/70 text-[#1D3A66] hover:border-[rgba(29,58,102,0.45)]"
              >
                {speakingCount} Talks
              </Link>
              <Link
                to="/projects"
                className="px-3 py-1.5 rounded-full border border-[rgba(29,58,102,0.18)] bg-[#F3EFE6]/70 text-[#1D3A66] hover:border-[rgba(29,58,102,0.45)]"
              >
                {projectCount} Projects
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
            {journalSpreads.map((spread, index) => (
              <article
                key={spread.id}
                className="space-y-3 pb-6 border-b border-[rgba(29,58,102,0.1)] md:last:border-b-0 md:[&:nth-last-child(2)]:border-b-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-block w-3 h-3 rounded-sm border border-[#1D3A66]/20"
                        style={{ backgroundColor: spread.tabColor }}
                        aria-hidden="true"
                      />
                      <span className="font-journal-mono text-xs uppercase tracking-[0.12em] text-[#5C6B7E]">
                        Spread {spread.number} &middot; {spread.shortLabel}
                      </span>
                    </div>
                    <h3 className="font-journal-serif text-lg font-semibold text-[#1D3A66] leading-snug">
                      {spread.question}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => openSpreadFromIndex(index)}
                    className="shrink-0 font-journal-mono text-[0.7rem] px-2.5 py-1 rounded-full border border-[rgba(29,58,102,0.2)] text-[#1D3A66] hover:bg-[#F3EFE6] transition-colors cursor-pointer"
                  >
                    Open {spread.number}
                  </button>
                </div>

                <ul className="space-y-2 pl-0.5">
                  {spread.entries.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-baseline gap-2 text-sm leading-snug"
                    >
                      <span
                        className="font-journal-mono text-[0.65rem] uppercase tracking-[0.06em] text-[#5C6B7E] shrink-0 w-[4.8rem]"
                      >
                        {KIND_LABELS[entry.kind]}
                      </span>
                      <span className="min-w-0">
                        <TrailEntryLink
                          entry={entry}
                          className="text-[#1D3A66] hover:underline font-medium"
                        />
                        {entry.secondaryLink && (
                          <>
                            {' '}
                            <span className="text-[#5C6B7E]" aria-hidden="true">
                              &middot;
                            </span>{' '}
                            {entry.secondaryLink.internalTo ? (
                              <Link
                                to={entry.secondaryLink.internalTo}
                                className="font-journal-mono text-xs text-[#5C6B7E] hover:text-[#1D3A66] hover:underline"
                              >
                                {entry.secondaryLink.label}
                              </Link>
                            ) : (
                              <a
                                href={entry.secondaryLink.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-journal-mono text-xs text-[#5C6B7E] hover:text-[#1D3A66] hover:underline"
                              >
                                {entry.secondaryLink.label}
                              </a>
                            )}
                          </>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
