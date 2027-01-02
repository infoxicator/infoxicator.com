import * as React from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { HouseCutawaySvg } from '~/components/house/HouseCutawaySvg'
import { HouseRoomInspector } from '~/components/house/HouseRoomInspector'
import { HOUSE_ROOMS, type HouseRoomId } from '~/data/houseRooms'
import { getRecentPosts, getAllPosts } from '~/data/posts'
import { projects } from '~/data/projects'
import { getAllSpeakingItems } from '~/data/speaking'
import { seo } from '~/utils/seo'
import { SITE_AUTHOR, SITE_NAME, SITE_SOCIALS, buildUrl } from '~/utils/site'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: (() => {
      const description =
        'House of Agents — Personal blog, talks, and interactive agent experiments by Ruben Casas (Staff Engineer at Postman, Google Dev Expert, conference speaker).'
      return seo({
        title: 'Ruben Casas — House of Agents',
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
                'Personal blog and portfolio of Ruben Casas - Staff Engineer at Postman, Google Dev Expert, Conference Speaker, Tech Blogger.',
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
  component: HouseOfAgentsHome,
})

function HouseOfAgentsHome() {
  const [activeRoomId, setActiveRoomId] = React.useState<HouseRoomId>('echo-spot')
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([])

  const activeRoom =
    HOUSE_ROOMS.find((room) => room.id === activeRoomId) ?? HOUSE_ROOMS[0]

  const allPosts = getAllPosts()
  const recentPosts = getRecentPosts(8)
  const speakingItems = getAllSpeakingItems()
  const featuredTalks = speakingItems.slice(0, 5)
  const featuredBuilds = projects.slice(0, 6)

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % HOUSE_ROOMS.length
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + HOUSE_ROOMS.length) % HOUSE_ROOMS.length
    } else if (e.key === 'Home') {
      nextIndex = 0
    } else if (e.key === 'End') {
      nextIndex = HOUSE_ROOMS.length - 1
    }

    if (nextIndex !== null) {
      e.preventDefault()
      setActiveRoomId(HOUSE_ROOMS[nextIndex].id)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <div className="house-gazette house-sans text-[#1E293B]">
      {/* ================================================================
          BAND 1: GAZETTE MASTHEAD & 10-SECOND FINDABILITY DIRECTORY BAR
         ================================================================ */}
      <section
        aria-labelledby="house-title"
        className="border-b border-[#1E293B]/20 bg-[#F6F1E7]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-8 sm:pt-10 sm:pb-10 space-y-7">
          {/* Gazette Editorial Intro Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex items-start gap-4 sm:gap-5 max-w-3xl">
              <div className="relative shrink-0">
                <img
                  src="/profile.jpg"
                  alt="Ruben Casas"
                  className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-sm border-2 border-[#1E293B] shadow-[3px_3px_0_#1E293B]"
                />
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 house-mono text-[11px] uppercase tracking-widest text-[#B45309]">
                  <span>Architectural Gazette · Plate III</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#576475]">London / South East England</span>
                </div>
                <h1
                  id="house-title"
                  className="house-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#1E293B]"
                >
                  House of Agents
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
                  <strong className="font-semibold text-[#1E293B]">Ruben Casas</strong> (@Infoxicador) — Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger building developer tooling, AI agents, and MCP apps.
                </p>
              </div>
            </div>

            {/* Compact Monograph Socials */}
            <div className="flex flex-wrap items-center gap-2 house-mono text-xs shrink-0">
              <a
                href="https://x.com/Infoxicador"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 bg-[#FBF8F1] border border-[#1E293B]/25 rounded-sm text-[#1E293B] hover:border-[#C2410C] hover:text-[#C2410C] transition-colors"
              >
                X ↗
              </a>
              <a
                href="https://github.com/infoxicator"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 bg-[#FBF8F1] border border-[#1E293B]/25 rounded-sm text-[#1E293B] hover:border-[#C2410C] hover:text-[#C2410C] transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.youtube.com/rubencasas"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 bg-[#FBF8F1] border border-[#1E293B]/25 rounded-sm text-[#1E293B] hover:border-[#C2410C] hover:text-[#C2410C] transition-colors"
              >
                YouTube ↗
              </a>
              <Link
                to="/about"
                className="px-2.5 py-1.5 bg-[#EDE4D3] border border-[#1E293B]/25 rounded-sm text-[#1E293B] hover:border-[#C2410C] hover:text-[#C2410C] transition-colors"
              >
                About →
              </Link>
            </div>
          </div>

          {/* 10-SECOND FINDABILITY: HOUSE DIRECTORY / QUICK START BAR */}
          <nav
            aria-label="House Directory — Quick Start"
            className="grid grid-cols-1 md:grid-cols-3 gap-3.5"
          >
            {/* 1. Best MCP Post + Series */}
            <div className="house-paper-card p-4 border-l-4 border-l-[#C2410C] flex flex-col justify-between gap-2.5">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2 house-mono text-[10.5px] uppercase tracking-wider">
                  <span className="font-semibold text-[#C2410C]">Start Reading · Best MCP Post</span>
                  <span className="text-[#576475]">10 min</span>
                </div>
                <Link
                  to="/$postId"
                  params={{ postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027' }}
                  className="block house-serif text-lg leading-snug font-semibold text-[#1E293B] hover:text-[#C2410C] transition-colors"
                >
                  Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3) →
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1.5 border-t border-[#1E293B]/10 house-mono text-[11px]">
                <span className="text-[#576475]">Series:</span>
                <Link
                  to="/$postId"
                  params={{ postId: 'mcp-isnt-dead-mcp-best-practices-are' }}
                  className="text-[#1E293B] underline decoration-[#1E293B]/30 underline-offset-2 hover:text-[#C2410C]"
                >
                  Part 1
                </Link>
                <span className="text-[#576475]" aria-hidden="true">·</span>
                <Link
                  to="/$postId"
                  params={{ postId: 'mcp-won-now-what-designing-mcp-servers-in-2026' }}
                  className="text-[#1E293B] underline decoration-[#1E293B]/30 underline-offset-2 hover:text-[#C2410C]"
                >
                  Part 2
                </Link>
                <span className="text-[#576475]" aria-hidden="true">·</span>
                <Link
                  to="/blog"
                  className="text-[#576475] hover:text-[#C2410C]"
                >
                  All {allPosts.length} posts
                </Link>
              </div>
            </div>

            {/* 2. Featured Talk */}
            <div className="house-paper-card p-4 border-l-4 border-l-[#3F6212] flex flex-col justify-between gap-2.5">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2 house-mono text-[10.5px] uppercase tracking-wider">
                  <span className="font-semibold text-[#3F6212]">Featured Talk · AI Engineer Europe</span>
                  <span className="text-[#576475]">2026</span>
                </div>
                <a
                  href="https://www.youtube.com/watch?v=hCMrEfPG2Yg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block house-serif text-lg leading-snug font-semibold text-[#1E293B] hover:text-[#3F6212] transition-colors"
                >
                  Beyond Components: Designing Generative UI for MCP Apps ↗
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-[#1E293B]/10 house-mono text-[11px]">
                <span className="text-[#576475]">Recorded live · YouTube</span>
                <Link
                  to="/speaking"
                  className="text-[#1E293B] font-medium hover:text-[#3F6212] transition-colors"
                >
                  All {speakingItems.length} talks →
                </Link>
              </div>
            </div>

            {/* 3. Projects Archive */}
            <div className="house-paper-card p-4 border-l-4 border-l-[#B45309] flex flex-col justify-between gap-2.5">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2 house-mono text-[10.5px] uppercase tracking-wider">
                  <span className="font-semibold text-[#B45309]">Projects · Interactive Builds</span>
                  <span className="text-[#576475]">{projects.length} items</span>
                </div>
                <Link
                  to="/projects"
                  className="block house-serif text-lg leading-snug font-semibold text-[#1E293B] hover:text-[#B45309] transition-colors"
                >
                  F1 Race Engineer, Vercel Board Bots &amp; Postman MCP Tooling →
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-[#1E293B]/10 house-mono text-[11px]">
                <span className="text-[#576475]">MCP Apps · Events · OSS</span>
                <Link
                  to="/projects"
                  className="text-[#1E293B] font-medium hover:text-[#B45309] transition-colors"
                >
                  Browse all projects →
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </section>

      {/* ================================================================
          BAND 2: ARCHITECTURAL CUTAWAY MAP + ROOM INSPECTOR PANEL
         ================================================================ */}
      <section
        aria-labelledby="cutaway-heading"
        className="border-b-2 border-[#1E293B] bg-[#EDE4D3]/65"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-11 space-y-5">
          {/* Section Header + Accessible Room Selector Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="house-mono text-[11px] uppercase tracking-widest text-[#576475]">
                Section Elevation A–A · Interactive Cutaway
              </p>
              <h2
                id="cutaway-heading"
                className="house-serif text-2xl sm:text-3xl font-semibold text-[#1E293B]"
              >
                Tour the Four Public Agent Rooms
              </h2>
            </div>

            {/* Accessible Keyboard-Friendly Room Tabs (paired 1:1 with SVG hotspots) */}
            <div
              role="tablist"
              aria-label="Select a room in the House of Agents"
              className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
            >
              {HOUSE_ROOMS.map((room, index) => {
                const isSelected = room.id === activeRoomId
                return (
                  <button
                    key={room.id}
                    ref={(el) => {
                      tabRefs.current[index] = el
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${room.id}`}
                    aria-selected={isSelected}
                    aria-controls="house-room-inspector"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveRoomId(room.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`house-room-tab px-3 py-2 rounded-sm text-left sm:text-center border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1E293B] text-[#FBF8F1] border-[#1E293B] shadow-[2px_2px_0_#B45309]'
                        : 'bg-[#FBF8F1] text-[#1E293B] border-[#1E293B]/25 hover:border-[#C2410C]'
                    }`}
                  >
                    <span
                      className={`house-mono text-[10.5px] mr-1.5 ${
                        isSelected ? 'text-[#FEF3C7]' : 'text-[#B45309]'
                      }`}
                    >
                      {room.plateNumber}
                    </span>
                    <span className="text-xs sm:text-sm font-medium">{room.shortLabel}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Main Architectural Spread: Cutaway SVG (7 cols) + Inspector Plate (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-3">
              <div className="house-paper-card p-2 sm:p-3 shadow-[4px_4px_0_rgba(30,41,59,0.14)]">
                <HouseCutawaySvg
                  activeRoom={activeRoomId}
                  onSelectRoom={setActiveRoomId}
                />
              </div>

              {/* Drafting Legend & No-JS Hint */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 house-mono text-[11px] text-[#576475]">
                <span>
                  Click any room inside the section drawing or switch tabs above to inspect demos &amp; reading.
                </span>
                <a
                  href="#floor-directory"
                  className="text-[#1E293B] underline decoration-[#1E293B]/30 underline-offset-2 hover:text-[#C2410C]"
                >
                  Plain floor list below ↓
                </a>
              </div>
              <noscript>
                <p className="house-mono text-xs p-3 bg-[#FBF8F1] border border-[#1E293B]/30 text-[#1E293B]">
                  JavaScript is disabled: Room 01 is shown in the inspector, and every room, post, talk, and project is linked in the{' '}
                  <a href="#floor-directory" className="underline text-[#C2410C]">
                    Complete Floor Directory
                  </a>{' '}
                  below.
                </p>
              </noscript>
            </div>

            <div className="lg:col-span-5">
              <HouseRoomInspector room={activeRoom} />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          BAND 3: PLAIN LIST / NO-JS FALLBACK — COMPLETE FLOOR DIRECTORY
         ================================================================ */}
      <section
        id="floor-directory"
        aria-labelledby="directory-heading"
        className="bg-[#F6F1E7] py-12 sm:py-16"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14">
          {/* 3A: All 4 Rooms — Scannable Semantic Floor Index */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#1E293B]/20 pb-3">
              <div>
                <p className="house-mono text-[11px] uppercase tracking-widest text-[#B45309]">
                  Floor Directory · Plain Index
                </p>
                <h2
                  id="directory-heading"
                  className="house-serif text-2xl sm:text-3xl font-semibold text-[#1E293B]"
                >
                  All Four Rooms at a Glance
                </h2>
              </div>
              <span className="house-mono text-xs text-[#576475]">
                No JavaScript required · Direct links to every public demo &amp; essay
              </span>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {HOUSE_ROOMS.map((room) => (
                <li
                  key={room.id}
                  className="house-paper-card p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 house-mono text-[11px]">
                      <span className="font-semibold text-[#B45309]">
                        ROOM {room.plateNumber} · {room.floorLabel}
                      </span>
                      <span className="text-[#576475]">{room.elevation}</span>
                    </div>
                    <h3 className="house-serif text-xl font-semibold text-[#1E293B]">
                      {room.title}
                    </h3>
                    {room.stagedDisclaimer && (
                      <p className="house-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#3F6212] bg-[#E9EFE0] px-2 py-1 inline-block rounded-sm">
                        {room.stagedDisclaimer}
                      </p>
                    )}
                    <p className="text-sm leading-relaxed text-[#334155]">
                      {room.summary}
                    </p>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-[#1E293B]/15 text-xs">
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                      {room.demoLinks.slice(0, 2).map((demo) => (
                        <a
                          key={demo.href}
                          href={demo.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#C2410C] hover:underline underline-offset-2"
                        >
                          {demo.label} ↗
                        </a>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <Link
                        to="/$postId"
                        params={{ postId: room.relatedReading[0].postId }}
                        className="text-[#1E293B] hover:text-[#C2410C] underline decoration-[#1E293B]/30 underline-offset-2"
                      >
                        Read: {room.relatedReading[0].title}
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveRoomId(room.id)
                          const reducedMotion = window.matchMedia(
                            '(prefers-reduced-motion: reduce)'
                          ).matches
                          document
                            .getElementById('cutaway-heading')
                            ?.scrollIntoView({
                              behavior: reducedMotion ? 'auto' : 'smooth',
                              block: 'start',
                            })
                        }}
                        className="house-mono text-[11px] text-[#576475] hover:text-[#1E293B] cursor-pointer"
                      >
                        Inspect on map ↑
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* 3B: Recent Writing (Left 7 cols) + Talks & Projects Index (Right 5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Recent Writing */}
            <section aria-labelledby="writing-heading" className="lg:col-span-7 space-y-5">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#1E293B]/20 pb-3">
                <div>
                  <p className="house-mono text-[11px] uppercase tracking-widest text-[#C2410C]">
                    Gazette Essays
                  </p>
                  <h2
                    id="writing-heading"
                    className="house-serif text-2xl font-semibold text-[#1E293B]"
                  >
                    Recent Writing
                  </h2>
                </div>
                <Link
                  to="/blog"
                  className="house-mono text-xs text-[#1E293B] hover:text-[#C2410C] transition-colors"
                >
                  All {allPosts.length} posts →
                </Link>
              </div>

              <ul className="divide-y divide-[#1E293B]/15">
                {recentPosts.map((post) => (
                  <li key={post.id} className="py-4 first:pt-1">
                    <Link
                      to="/$postId"
                      params={{ postId: post.id }}
                      className="group block space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center gap-2 house-mono text-[11px] text-[#576475]">
                        <time dateTime={post.date}>
                          {new Date(post.date).toLocaleDateString('en-US', {
                            timeZone: 'UTC',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </time>
                        <span aria-hidden="true">·</span>
                        <span>{post.readingTime}</span>
                      </div>
                      <h3 className="house-serif text-lg sm:text-xl font-semibold text-[#1E293B] group-hover:text-[#C2410C] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-[#334155] leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* Talks & Selected Projects */}
            <div className="lg:col-span-5 space-y-10">
              {/* Talks & Podcasts */}
              <section aria-labelledby="talks-heading" className="space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#1E293B]/20 pb-3">
                  <div>
                    <p className="house-mono text-[11px] uppercase tracking-widest text-[#3F6212]">
                      Stage &amp; Audio
                    </p>
                    <h2
                      id="talks-heading"
                      className="house-serif text-2xl font-semibold text-[#1E293B]"
                    >
                      Selected Talks
                    </h2>
                  </div>
                  <Link
                    to="/speaking"
                    className="house-mono text-xs text-[#1E293B] hover:text-[#3F6212] transition-colors"
                  >
                    All {speakingItems.length} →
                  </Link>
                </div>

                <ul className="space-y-3">
                  {featuredTalks.map((talk) => {
                    const talkHref = talk.youtubeId
                      ? `https://www.youtube.com/watch?v=${talk.youtubeId}`
                      : talk.url
                    return (
                      <li
                        key={talk.id}
                        className="house-paper-card p-3.5 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2 house-mono text-[10.5px] text-[#576475]">
                          <span className="uppercase text-[#3F6212] font-semibold">
                            {talk.event}
                          </span>
                          <time dateTime={talk.date}>
                            {new Date(talk.date).toLocaleDateString('en-US', {
                              timeZone: 'UTC',
                              year: 'numeric',
                              month: 'short',
                            })}
                          </time>
                        </div>
                        {talkHref ? (
                          <a
                            href={talkHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-sm font-semibold text-[#1E293B] hover:text-[#3F6212] transition-colors"
                          >
                            {talk.title} ↗
                          </a>
                        ) : (
                          <Link
                            to="/speaking"
                            className="block text-sm font-semibold text-[#1E293B] hover:text-[#3F6212] transition-colors"
                          >
                            {talk.title} →
                          </Link>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </section>

              {/* Selected Projects */}
              <section aria-labelledby="projects-heading" className="space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#1E293B]/20 pb-3">
                  <div>
                    <p className="house-mono text-[11px] uppercase tracking-widest text-[#B45309]">
                      Workshop Shelf
                    </p>
                    <h2
                      id="projects-heading"
                      className="house-serif text-2xl font-semibold text-[#1E293B]"
                    >
                      Recent Projects
                    </h2>
                  </div>
                  <Link
                    to="/projects"
                    className="house-mono text-xs text-[#1E293B] hover:text-[#B45309] transition-colors"
                  >
                    All {projects.length} →
                  </Link>
                </div>

                <ul className="space-y-2.5">
                  {featuredBuilds.map((project) => {
                    const href = project.link || project.x || project.github || project.youtube
                    return (
                      <li
                        key={project.id}
                        className="flex items-baseline justify-between gap-3 py-2 border-b border-[#1E293B]/10 last:border-b-0"
                      >
                        <div className="space-y-0.5">
                          {href ? (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm font-semibold text-[#1E293B] hover:text-[#C2410C] transition-colors"
                            >
                              {project.title} ↗
                            </a>
                          ) : (
                            <span className="text-sm font-semibold text-[#1E293B]">
                              {project.title}
                            </span>
                          )}
                          <p className="text-xs text-[#576475] line-clamp-1">
                            {project.tech.slice(0, 3).join(' · ')}
                          </p>
                        </div>
                        <span className="house-mono text-[11px] text-[#576475] shrink-0">
                          {project.year}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
