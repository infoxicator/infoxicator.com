import * as React from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { ScreeningBay } from '~/components/ScreeningBay'
import { DEMO_CATEGORIES, DEMO_REELS, type DemoCategory } from '~/data/demos'
import { getAllPosts, getRecentPosts } from '~/data/posts'
import { projects } from '~/data/projects'
import { getAllSpeakingItems } from '~/data/speaking'
import { seo } from '~/utils/seo'
import { SITE_AUTHOR, SITE_NAME, SITE_SOCIALS, buildUrl } from '~/utils/site'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: (() => {
      const description =
        'Demo Reel & Screening Room of Ruben Casas — Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger building MCP apps, AI agents, and developer tooling.'
      return seo({
        title: 'Ruben Casas — Demo Reel & Writing',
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
                'Personal blog, demo reel, and portfolio of Ruben Casas — Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger.',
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
  component: Home,
})

function formatShortDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function Home() {
  const [selectedReelId, setSelectedReelId] = React.useState<string>(DEMO_REELS[0].id)
  const [activeCategory, setActiveCategory] = React.useState<'all' | DemoCategory>('all')

  const recentPosts = getRecentPosts(8)
  const totalPosts = getAllPosts().length
  const allSpeaking = getAllSpeakingItems()
  const recentSpeaking = allSpeaking.slice(0, 6)

  const selectedIndex = Math.max(
    0,
    DEMO_REELS.findIndex((item) => item.id === selectedReelId),
  )
  const selectedReel = DEMO_REELS[selectedIndex] ?? DEMO_REELS[0]

  const filteredReels =
    activeCategory === 'all'
      ? DEMO_REELS
      : DEMO_REELS.filter((item) => item.category === activeCategory)

  const selectReelAndFocusBay = React.useCallback((id: string) => {
    setSelectedReelId(id)
    if (typeof window !== 'undefined') {
      const bay = document.getElementById('screening-bay')
      if (bay) {
        const rect = bay.getBoundingClientRect()
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (rect.top < 0 || rect.top > window.innerHeight * 0.55) {
          bay.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
        }
      }
    }
  }, [])

  const handlePrevReel = React.useCallback(() => {
    const prevIdx = (selectedIndex - 1 + DEMO_REELS.length) % DEMO_REELS.length
    setSelectedReelId(DEMO_REELS[prevIdx].id)
  }, [selectedIndex])

  const handleNextReel = React.useCallback(() => {
    const nextIdx = (selectedIndex + 1) % DEMO_REELS.length
    setSelectedReelId(DEMO_REELS[nextIdx].id)
  }, [selectedIndex])

  return (
    <div className="w-full">
      {/* =====================================================================
          1. EDITORIAL MASTHEAD + 10-SECOND FINDABILITY PROGRAM NOTES
         ===================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-10 space-y-8">
        {/* Masthead */}
        <section
          aria-labelledby="masthead-title"
          className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-end"
        >
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3 sr-mono text-xs uppercase tracking-[0.18em] text-[#a6a095]">
              <span className="inline-flex items-center gap-2 text-[#f4efe6]">
                <span className="w-2 h-2 rounded-full bg-[#dc2626]" aria-hidden="true" />
                SCREENING ROOM 02
              </span>
              <span className="text-[#3a3a43]" aria-hidden="true">
                /
              </span>
              <span className="text-[#f59e0b]">{DEMO_REELS.length} REAL DEMOS</span>
              <span className="hidden sm:inline text-[#3a3a43]" aria-hidden="true">
                /
              </span>
              <span className="hidden sm:inline">ZERO AUTOPLAY</span>
            </div>

            <h1
              id="masthead-title"
              className="sr-serif text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.01] tracking-[-0.01em] text-[#f5efe6]"
            >
              Software built in the open,{' '}
              <span className="italic text-[#f59e0b]">screened frame by frame.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#cbc5ba] max-w-2xl leading-relaxed">
              Ruben Casas — Staff Engineer at Postman, Google Dev Expert, conference speaker, and
              tech blogger based in South East England / London, UK — building developer tooling,
              AI agents, and MCP apps.
            </p>
          </div>

          {/* Author Slate */}
          <aside
            aria-label="About Ruben Casas"
            className="lg:col-span-4 rounded-xl border border-[#2a2a31] bg-[#18181d] p-4 sm:p-5 flex items-center gap-4"
          >
            <img
              src="/profile.jpg"
              alt="Ruben Casas"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover border border-[#32323b] shrink-0"
              loading="eager"
              fetchPriority="high"
            />
            <div className="min-w-0 space-y-1.5">
              <div>
                <p className="sr-serif text-2xl leading-tight text-[#f5efe6]">Ruben Casas</p>
                <p className="sr-mono text-xs text-[#f59e0b]">@Infoxicador · London, UK</p>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 sr-mono text-[11px] text-[#b7b1a6]">
                <a
                  href={SITE_SOCIALS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f59e0b] underline underline-offset-4"
                >
                  X
                </a>
                <a
                  href={SITE_SOCIALS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f59e0b] underline underline-offset-4"
                >
                  GitHub
                </a>
                <a
                  href={SITE_SOCIALS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f59e0b] underline underline-offset-4"
                >
                  YouTube
                </a>
                <Link
                  to="/about"
                  className="hover:text-[#f59e0b] underline underline-offset-4"
                >
                  About
                </Link>
              </div>
            </div>
          </aside>
        </section>

        {/* ===================================================================
            PROGRAM NOTES STRIP — 10-Second Findability (Warm Tungsten Paper)
           =================================================================== */}
        <section
          aria-labelledby="program-notes-heading"
          className="sr-paper-sheet rounded-xl overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-2.5 bg-[#ece3d5] border-b border-[#d7cbb8]">
            <h2
              id="program-notes-heading"
              className="sr-mono text-[11px] uppercase tracking-[0.18em] font-semibold text-[#171513] flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-[#dc2626]" aria-hidden="true" />
              Program Notes · Start Here
            </h2>
            <span className="sr-mono text-[11px] text-[#655e54]">
              Best MCP essay · Featured talk · Shipped projects
            </span>
          </div>

          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#d7cbb8]">
            {/* 01: Best MCP Post */}
            <div className="p-4 sm:p-5 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <p className="sr-mono text-[11px] uppercase tracking-wider text-[#b45309] font-semibold">
                  01 · Best MCP Post (3-Part Series)
                </p>
                <h3 className="sr-serif text-2xl leading-snug text-[#171513]">
                  <Link
                    to="/$postId"
                    params={{ postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027' }}
                    className="hover:text-[#b45309] underline-offset-4 hover:underline"
                  >
                    Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)
                  </Link>
                </h3>
                <p className="text-xs text-[#544d44] leading-relaxed">
                  MCP + CLI, feedback loops, Skills over MCP, MCP Apps, Tasks &amp; Events, and
                  real-time multimodal agents.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sr-mono text-[11px] pt-1">
                <Link
                  to="/$postId"
                  params={{ postId: 'mcp-isnt-dead-mcp-best-practices-are' }}
                  className="text-[#9a3412] hover:text-[#dc2626] underline underline-offset-4"
                >
                  Part 1
                </Link>
                <Link
                  to="/$postId"
                  params={{ postId: 'mcp-won-now-what-designing-mcp-servers-in-2026' }}
                  className="text-[#9a3412] hover:text-[#dc2626] underline underline-offset-4"
                >
                  Part 2
                </Link>
                <Link
                  to="/blog"
                  className="text-[#3f3a33] hover:text-[#171513] underline underline-offset-4"
                >
                  All {totalPosts} posts &rarr;
                </Link>
              </div>
            </div>

            {/* 02: Featured Talk */}
            <div className="p-4 sm:p-5 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <p className="sr-mono text-[11px] uppercase tracking-wider text-[#b45309] font-semibold">
                  02 · Featured Conference Talk
                </p>
                <h3 className="sr-serif text-2xl leading-snug text-[#171513]">
                  <a
                    href="https://www.youtube.com/watch?v=hCMrEfPG2Yg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#b45309] underline-offset-4 hover:underline"
                  >
                    Beyond Components: Designing Generative UI for MCP Apps
                  </a>
                </h3>
                <p className="text-xs text-[#544d44] leading-relaxed">
                  AI Engineer Europe 2026 recording — plus{' '}
                  <span className="font-medium text-[#171513]">Do Tools Still Matter?</span> at
                  AGNTcon + MCPCon Japan 2026.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sr-mono text-[11px] pt-1">
                <button
                  type="button"
                  onClick={() => selectReelAndFocusBay('ai-engineer-europe-beyond-components')}
                  className="text-[#9a3412] hover:text-[#dc2626] underline underline-offset-4 cursor-pointer"
                >
                  Cue Reel 05
                </button>
                <Link
                  to="/speaking"
                  className="text-[#3f3a33] hover:text-[#171513] underline underline-offset-4"
                >
                  All {allSpeaking.length} talks &amp; podcasts &rarr;
                </Link>
              </div>
            </div>

            {/* 03: Featured Project */}
            <div className="p-4 sm:p-5 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <p className="sr-mono text-[11px] uppercase tracking-wider text-[#b45309] font-semibold">
                  03 · Featured Shipped Projects
                </p>
                <h3 className="sr-serif text-2xl leading-snug text-[#171513]">
                  <Link
                    to="/projects"
                    className="hover:text-[#b45309] underline-offset-4 hover:underline"
                  >
                    F1 Race Engineer &amp; NB3 Lab
                  </Link>
                </h3>
                <p className="text-xs text-[#544d44] leading-relaxed">
                  Proactive ChatGPT pit-wall telemetry over MCP Events, realtime WebSocket voice,
                  and interactive Nano Banana 3 demos.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sr-mono text-[11px] pt-1">
                <a
                  href="https://github.com/infoxicator/mcp-events-grand-prix"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9a3412] hover:text-[#dc2626] underline underline-offset-4"
                >
                  F1 Repo &nearr;
                </a>
                <a
                  href="https://nb3-demos.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9a3412] hover:text-[#dc2626] underline underline-offset-4"
                >
                  NB3 Lab &nearr;
                </a>
                <Link
                  to="/projects"
                  className="text-[#3f3a33] hover:text-[#171513] underline underline-offset-4"
                >
                  All {projects.length} projects &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            2. INLINE SCREENING BAY (Click-to-Play, Zero Autoplay)
           =================================================================== */}
        <ScreeningBay
          reel={selectedReel}
          reelIndex={selectedIndex}
          totalReels={DEMO_REELS.length}
          onPrev={handlePrevReel}
          onNext={handleNextReel}
        />

        {/* ===================================================================
            3. DIRECTOR'S CONTACT SHEET (35mm Filmstrip Grid)
           =================================================================== */}
        <section aria-labelledby="contact-sheet-heading" className="pt-4 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#26262c] pb-5">
            <div className="space-y-1.5">
              <p className="sr-mono text-xs uppercase tracking-[0.18em] text-[#f59e0b]">
                35mm Contact Sheet · Select Any Frame to Cue Screening Bay
              </p>
              <h2
                id="contact-sheet-heading"
                className="sr-serif text-3xl sm:text-4xl text-[#f5efe6]"
              >
                Director&apos;s Reel Archive
              </h2>
            </div>

            {/* Category filter bar */}
            <div
              role="group"
              aria-label="Filter demo reels by category"
              className="flex flex-wrap gap-2"
            >
              {DEMO_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id
                const count =
                  cat.id === 'all'
                    ? DEMO_REELS.length
                    : DEMO_REELS.filter((r) => r.category === cat.id).length
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`sr-mono text-xs px-3 py-1.5 rounded-md border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#f5efe6] text-[#171513] border-[#f5efe6] font-semibold'
                        : 'bg-[#18181d] text-[#c5bfb4] border-[#2d2d35] hover:border-[#d97706] hover:text-white'
                    }`}
                  >
                    {cat.label} ({count})
                  </button>
                )
              })}
            </div>
          </div>

          {/* 35mm Contact Sheet Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredReels.map((reel) => {
              const isSelected = reel.id === selectedReel.id
              const isPortrait = reel.orientation === 'portrait'

              return (
                <article
                  key={reel.id}
                  className={`rounded-xl overflow-hidden border transition-colors flex flex-col bg-[#16161a] ${
                    isSelected
                      ? 'border-[#f59e0b] ring-1 ring-[#f59e0b]/40'
                      : 'border-[#27272e] hover:border-[#52525c]'
                  }`}
                >
                  {/* Filmstrip frame top rail */}
                  <div className="px-3.5 py-2 bg-[#0d0d10] border-b border-[#24242b] flex items-center justify-between gap-2 sr-mono text-[11px]">
                    <span className="inline-flex items-center gap-2 text-[#d3cdc2]">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isSelected ? 'bg-[#dc2626]' : 'bg-[#3f3f48]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{reel.reelNumber}</span>
                      <span className="text-[#6f6a61]">FR {reel.frameCode}</span>
                    </span>
                    <span className="text-[#f59e0b] font-medium">{reel.duration}</span>
                  </div>

                  {/* Interactive Cue Button (never autoplays) */}
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-controls="screening-bay"
                    onClick={() => selectReelAndFocusBay(reel.id)}
                    className="text-left group flex-1 flex flex-col cursor-pointer"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#09090b] border-b border-[#24242b]">
                      <img
                        src={reel.poster}
                        alt={reel.posterAlt}
                        loading="lazy"
                        className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                          isPortrait ? 'object-contain bg-[#0c0c10]' : 'object-cover'
                        }`}
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="sr-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-black/75 text-[#f4efe6] border border-white/15">
                          {reel.categoryLabel}
                        </span>
                        <span className="sr-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#f5efe6] text-[#171513] font-semibold">
                          {isSelected ? 'In Bay' : 'Cue Reel'}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 space-y-2 flex-1">
                      <h3 className="sr-serif text-2xl leading-snug text-[#f5efe6] group-hover:text-[#f59e0b] transition-colors">
                        {reel.shortTitle}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#b8b2a7] leading-relaxed">
                        {reel.tagline}
                      </p>
                    </div>
                  </button>

                  {/* Always-accessible direct HTML links (works without JS) */}
                  <div className="px-4 py-3 border-t border-[#24242b] bg-[#121215] flex flex-wrap items-center gap-x-3 gap-y-1.5 sr-mono text-[11px]">
                    {reel.watchUrl && (
                      <a
                        href={reel.watchUrl}
                        target={reel.source === 'local' ? undefined : '_blank'}
                        rel={reel.source === 'local' ? undefined : 'noopener noreferrer'}
                        className="text-[#f59e0b] hover:text-[#fbbf24] underline underline-offset-4"
                      >
                        {reel.source === 'x'
                          ? 'X post ↗'
                          : reel.source === 'youtube'
                            ? 'YouTube ↗'
                            : 'MP4 ↗'}
                      </a>
                    )}
                    {reel.codeUrl && (
                      <a
                        href={reel.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#d3cdc2] hover:text-white underline underline-offset-4"
                      >
                        GitHub ↗
                      </a>
                    )}
                    {reel.tryUrl && (
                      <a
                        href={reel.tryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#d3cdc2] hover:text-white underline underline-offset-4"
                      >
                        Try live ↗
                      </a>
                    )}
                    {reel.relatedPostId && (
                      <Link
                        to="/$postId"
                        params={{ postId: reel.relatedPostId }}
                        className="text-[#a6a095] hover:text-[#f5efe6] underline underline-offset-4 ml-auto"
                      >
                        Write-up &rarr;
                      </Link>
                    )}
                  </div>
                </article>
              )
            })}
          </div>

          {/* =================================================================
              PLAIN-HTML / NO-JS COMPLETE REEL INDEX (<details>)
             ================================================================= */}
          <details className="rounded-xl border border-[#2a2a31] bg-[#16161a] text-[#d3cdc2]">
            <summary className="px-4 sm:px-6 py-3.5 cursor-pointer sr-mono text-xs uppercase tracking-wider text-[#f4efe6] flex items-center justify-between gap-4 hover:text-[#f59e0b] transition-colors">
              <span>Plain Reel Index &amp; Direct Links (All {DEMO_REELS.length} Demos · No-JS / Screen-Reader Directory)</span>
              <span className="text-[#f59e0b]" aria-hidden="true">
                +
              </span>
            </summary>
            <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-[#25252b]">
              <ol className="divide-y divide-[#25252b]">
                {DEMO_REELS.map((reel) => (
                  <li key={reel.id} className="py-3.5 space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-semibold text-sm text-[#f5efe6]">
                        <span className="sr-mono text-xs text-[#f59e0b] mr-2">
                          {reel.reelNumber}
                        </span>
                        {reel.title}
                      </span>
                      <span className="sr-mono text-[11px] text-[#9d978c]">
                        {reel.dateLabel} · {reel.duration}
                      </span>
                    </div>
                    <p className="text-xs text-[#b8b2a7] leading-relaxed">{reel.howItWorks}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 sr-mono text-[11px]">
                      {reel.watchUrl && (
                        <a
                          href={reel.watchUrl}
                          target={reel.source === 'local' ? undefined : '_blank'}
                          rel={reel.source === 'local' ? undefined : 'noopener noreferrer'}
                          className="text-[#f59e0b] hover:underline"
                        >
                          {reel.watchLabel} &nearr;
                        </a>
                      )}
                      {reel.codeUrl && (
                        <a
                          href={reel.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#e6dfd3] hover:underline"
                        >
                          Code: {reel.codeLabel ?? 'GitHub'} &nearr;
                        </a>
                      )}
                      {reel.tryUrl && (
                        <a
                          href={reel.tryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#e6dfd3] hover:underline"
                        >
                          {reel.tryLabel ?? 'Live demo'} &nearr;
                        </a>
                      )}
                      {reel.relatedPostId && reel.relatedPostTitle && (
                        <Link
                          to="/$postId"
                          params={{ postId: reel.relatedPostId }}
                          className="text-[#c5bfb4] hover:text-white underline underline-offset-4"
                        >
                          Post: {reel.relatedPostTitle} &rarr;
                        </Link>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </details>
        </section>
      </div>

      {/* =====================================================================
          4. CHRONOLOGICAL ARCHIVE: RECENT POSTS & TALKS (Warm Tungsten Paper)
         ===================================================================== */}
      <div className="w-full bg-[#f5efe6] text-[#171513] border-t border-[#d7cbb8] mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left 7 cols: Chronological Recent Posts */}
            <section aria-labelledby="recent-posts-heading" className="lg:col-span-7 space-y-6">
              <div className="flex items-end justify-between gap-4 pb-3 border-b border-[#d7cbb8]">
                <div>
                  <p className="sr-mono text-[11px] uppercase tracking-[0.18em] text-[#b45309] font-semibold">
                    Field Notes &amp; Essays
                  </p>
                  <h2 id="recent-posts-heading" className="sr-serif text-3xl sm:text-4xl text-[#171513]">
                    Recent Writing
                  </h2>
                </div>
                <Link
                  to="/blog"
                  className="sr-mono text-xs text-[#9a3412] hover:text-[#dc2626] underline underline-offset-4 shrink-0"
                >
                  All {totalPosts} posts &rarr;
                </Link>
              </div>

              <ol className="divide-y divide-[#d7cbb8]">
                {recentPosts.map((post) => (
                  <li key={post.id} className="py-4 first:pt-1">
                    <Link
                      to="/$postId"
                      params={{ postId: post.id }}
                      className="group block space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center gap-2 sr-mono text-[11px] text-[#655e54]">
                        <time dateTime={post.date}>{formatShortDate(post.date)}</time>
                        <span aria-hidden="true">&middot;</span>
                        <span>{post.readingTime}</span>
                      </div>
                      <h3 className="sr-serif text-2xl leading-snug text-[#171513] group-hover:text-[#b45309] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-[#4a443c] line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>

            {/* Right 5 cols: Recent Talks & Live Experiments */}
            <div className="lg:col-span-5 space-y-10">
              {/* Recent Talks & Podcasts */}
              <section aria-labelledby="recent-talks-heading" className="space-y-6">
                <div className="flex items-end justify-between gap-4 pb-3 border-b border-[#d7cbb8]">
                  <div>
                    <p className="sr-mono text-[11px] uppercase tracking-[0.18em] text-[#b45309] font-semibold">
                      Stage &amp; Podcasts
                    </p>
                    <h2 id="recent-talks-heading" className="sr-serif text-3xl sm:text-4xl text-[#171513]">
                      Recent Talks
                    </h2>
                  </div>
                  <Link
                    to="/speaking"
                    className="sr-mono text-xs text-[#9a3412] hover:text-[#dc2626] underline underline-offset-4 shrink-0"
                  >
                    All {allSpeaking.length} &rarr;
                  </Link>
                </div>

                <ul className="divide-y divide-[#d7cbb8]">
                  {recentSpeaking.map((item) => {
                    const href = item.youtubeId
                      ? `https://www.youtube.com/watch?v=${item.youtubeId}`
                      : item.url
                    return (
                      <li key={item.id} className="py-3.5 first:pt-1 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2 sr-mono text-[11px] text-[#655e54]">
                          <span className="uppercase tracking-wider text-[#b45309] font-medium">
                            {item.event}
                          </span>
                          <time dateTime={item.date}>{formatShortDate(item.date)}</time>
                        </div>
                        <h3 className="text-base font-semibold text-[#171513] leading-snug">
                          {href ? (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-[#b45309] underline-offset-4 hover:underline"
                            >
                              {item.title} <span aria-hidden="true">&nearr;</span>
                            </a>
                          ) : (
                            item.title
                          )}
                        </h3>
                      </li>
                    )
                  })}
                </ul>
              </section>

              {/* Live Try-It Directory */}
              <section
                aria-labelledby="live-labs-heading"
                className="rounded-xl bg-[#ece3d5] border border-[#d7cbb8] p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2
                    id="live-labs-heading"
                    className="sr-mono text-xs uppercase tracking-[0.16em] font-semibold text-[#171513]"
                  >
                    Try Live Demos &amp; Code
                  </h2>
                  <Link
                    to="/projects"
                    className="sr-mono text-[11px] text-[#9a3412] hover:text-[#dc2626] underline underline-offset-4"
                  >
                    All {projects.length} projects &rarr;
                  </Link>
                </div>

                <ul className="space-y-2.5 text-sm">
                  <li className="flex items-baseline justify-between gap-2">
                    <a
                      href="https://nb3-demos.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#171513] hover:text-[#b45309] underline underline-offset-4"
                    >
                      NB3 Lab: Nano Banana 3 Demos &nearr;
                    </a>
                    <span className="sr-mono text-[11px] text-[#655e54]">nb3-demos.vercel.app</span>
                  </li>
                  <li className="flex items-baseline justify-between gap-2">
                    <a
                      href="https://mcp-ui.shop/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#171513] hover:text-[#b45309] underline underline-offset-4"
                    >
                      MCP-UI.shop Storefront &nearr;
                    </a>
                    <span className="sr-mono text-[11px] text-[#655e54]">mcp-ui.shop</span>
                  </li>
                  <li className="flex items-baseline justify-between gap-2">
                    <a
                      href="https://iwasthere.today/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#171513] hover:text-[#b45309] underline underline-offset-4"
                    >
                      Nano Banana Time Machine &nearr;
                    </a>
                    <span className="sr-mono text-[11px] text-[#655e54]">iwasthere.today</span>
                  </li>
                  <li className="flex items-baseline justify-between gap-2">
                    <a
                      href="https://city-quest.netlify.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#171513] hover:text-[#b45309] underline underline-offset-4"
                    >
                      City Quest (ChatGPT Game) &nearr;
                    </a>
                    <span className="sr-mono text-[11px] text-[#655e54]">city-quest.netlify.app</span>
                  </li>
                  <li className="flex items-baseline justify-between gap-2">
                    <a
                      href="https://github.com/infoxicator/mcp-events-grand-prix"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#171513] hover:text-[#b45309] underline underline-offset-4"
                    >
                      F1 Grand Prix MCP Events Repo &nearr;
                    </a>
                    <span className="sr-mono text-[11px] text-[#655e54]">GitHub</span>
                  </li>
                  <li className="flex items-baseline justify-between gap-2">
                    <a
                      href="https://github.com/infoxicator/mcp-ext-realtime"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#171513] hover:text-[#b45309] underline underline-offset-4"
                    >
                      MCP Realtime Extension Repo &nearr;
                    </a>
                    <span className="sr-mono text-[11px] text-[#655e54]">GitHub</span>
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
