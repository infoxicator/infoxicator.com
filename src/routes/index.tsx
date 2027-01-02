import * as React from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { TakeawayTicket } from '~/components/TakeawayTicket'
import { getPostById, getRecentPosts } from '~/data/posts'
import { getAllProjects, getProjectById } from '~/data/projects'
import { getAllSpeakingItems, type SpeakingItem } from '~/data/speaking'
import { seo } from '~/utils/seo'
import { SITE_AUTHOR, SITE_NAME, SITE_SOCIALS, buildUrl } from '~/utils/site'
import { useTicket, type TicketItemKind } from '~/utils/ticketStore'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: (() => {
      const description =
        'Personal blog and portfolio of Ruben Casas — Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger building developer tooling, AI agents, and MCP apps.'
      return seo({
        title: 'Ruben Casas',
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
                'Personal blog and portfolio of Ruben Casas — Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger.',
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

function speakingPrimaryUrl(item: SpeakingItem): string {
  if (item.youtubeId) {
    return `https://www.youtube.com/watch?v=${item.youtubeId}`
  }
  return item.url ?? '/speaking'
}

function formatShortDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-GB', {
    timeZone: 'UTC',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

interface StampButtonProps {
  id: string
  postId: string
  postTitle: string
  url: string
  passage: string
  kind: TicketItemKind
  compact?: boolean
}

function StampButton({
  id,
  postId,
  postTitle,
  url,
  passage,
  kind,
  compact = false,
}: StampButtonProps) {
  const { hydrated, hasItem, toggleItem } = useTicket()
  const stamped = hydrated && hasItem(id)

  return (
    <button
      type="button"
      onClick={() =>
        toggleItem({
          id,
          postId,
          postTitle,
          url,
          passage,
          kind,
        })
      }
      aria-pressed={stamped}
      className={`ticket-mono inline-flex items-center gap-1.5 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94B38] ${
        compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-[11px]'
      } uppercase tracking-[0.08em] font-medium ${
        stamped
          ? 'border-[#D94B38] bg-[#D94B38] text-[#FAF3DE]'
          : 'border-[#0F2E26]/40 bg-[#FAF3DE] text-[#0F2E26] hover:border-[#0F2E26] hover:bg-[#F3D97D]'
      }`}
    >
      <span aria-hidden="true">{stamped ? '✓' : '+'}</span>
      <span>{stamped ? 'Stamped' : compact ? 'Stamp' : 'Stamp to ticket'}</span>
    </button>
  )
}

function Home() {
  const { count, hydrated } = useTicket()

  const recentPosts = getRecentPosts(10)
  const allSpeaking = getAllSpeakingItems()
  const allProjects = getAllProjects()

  const bestMcpPost =
    getPostById('tool-calling-was-just-the-warm-up-mcp-in-2027') ?? recentPosts[0]
  const mcpPart2 = getPostById('mcp-won-now-what-designing-mcp-servers-in-2026')
  const mcpPart1 = getPostById('mcp-isnt-dead-mcp-best-practices-are')

  const featuredTalk =
    allSpeaking.find((item) => item.id === 'youtube-ai-engineer-europe-generative-ui-2026') ??
    allSpeaking[0]

  const featuredProject =
    getProjectById('f1-race-engineer') ?? allProjects[0]

  const programTalks = allSpeaking.slice(0, 6)
  const programProjectIds = [
    'f1-race-engineer',
    'nb3-demos',
    'postman-mcp-events',
    'vercel-board-bots',
    'drawlings-3d',
    'doom-in-slack',
  ]
  const programProjects = programProjectIds
    .map((id) => getProjectById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* ====================================================================
          1. CULTURAL PASS HEADER BANNER
          ==================================================================== */}
      <section
        aria-label="Ruben Casas cultural pass header"
        className="ticket-home-nonprint-section border-2 border-[#0F2E26] bg-[#FAF3DE] shadow-[6px_6px_0_#0F2E26]"
      >
        {/* Top Ochre Ribbon */}
        <div className="border-b-2 border-[#0F2E26] bg-[#F3D97D] px-4 py-2.5 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-[11px] ticket-mono uppercase tracking-[0.14em] text-[#0F2E26]">
          <div className="flex items-center gap-2">
            <span aria-hidden="true">⊕</span>
            <span>LONDON, UK</span>
            <span aria-hidden="true">·</span>
            <span>EDITION 2027</span>
          </div>
          <div className="flex items-center gap-3 tabular-nums">
            <span>25 ESSAYS</span>
            <span aria-hidden="true">/</span>
            <span>29 TALKS</span>
            <span aria-hidden="true">/</span>
            <span>27 PROJECTS</span>
          </div>
        </div>

        {/* Main Identity Grid */}
        <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
          {/* Portrait Badge with Registration Marks */}
          <div className="relative shrink-0 self-start">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 border-2 border-[#0F2E26] bg-[#F3D97D] p-1">
              <img
                src="/profile.jpg"
                alt="Ruben Casas"
                width={96}
                height={96}
                className="w-full h-full object-cover grayscale contrast-110"
              />
              <span
                className="absolute -bottom-2 -right-2 border border-[#0F2E26] bg-[#D94B38] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#FAF3DE] ticket-mono"
                aria-hidden="true"
              >
                GDE
              </span>
            </div>
          </div>

          <div className="flex-1 min-w-0 space-y-3">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="ticket-display text-3xl sm:text-4xl tracking-tight text-[#0F2E26] leading-none">
                RUBEN CASAS
              </h1>
              <span className="ticket-mono text-xs uppercase tracking-[0.14em] text-[#D94B38] font-semibold">
                @Infoxicador
              </span>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#0F2E26]/90 max-w-2xl">
              Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger
              based in South East England / London, UK — building developer tooling, AI agents, and
              MCP apps.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-2.5 text-xs ticket-mono">
              <a
                href="#ticket"
                className="inline-flex items-center gap-2 border-2 border-[#0F2E26] bg-[#0F2E26] px-3 py-1.5 !text-[#FAF3DE] font-semibold uppercase tracking-[0.08em] hover:bg-[#D94B38] hover:border-[#D94B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94B38]"
              >
                <span>Take-Away Ticket</span>
                <span className="tabular-nums bg-[#F3D97D] text-[#0F2E26] px-1.5 py-0.5 text-[10px]">
                  {hydrated ? String(count).padStart(2, '0') : '00'}
                </span>
              </a>

              <Link
                to="/blog"
                className="inline-flex items-center gap-1 border border-[#0F2E26] bg-[#FAF3DE] px-3 py-1.5 !text-[#0F2E26] uppercase tracking-[0.08em] hover:bg-[#F3D97D]"
              >
                All Essays &rarr;
              </Link>

              <div className="flex flex-wrap items-center gap-3 pl-1 text-[11px] uppercase tracking-[0.1em]">
                <a
                  href={SITE_SOCIALS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!text-[#0F2E26]/75 hover:!text-[#D94B38] underline underline-offset-4"
                >
                  X
                </a>
                <a
                  href={SITE_SOCIALS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!text-[#0F2E26]/75 hover:!text-[#D94B38] underline underline-offset-4"
                >
                  GitHub
                </a>
                <a
                  href={SITE_SOCIALS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!text-[#0F2E26]/75 hover:!text-[#D94B38] underline underline-offset-4"
                >
                  YouTube
                </a>
                <a
                  href={SITE_SOCIALS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!text-[#0F2E26]/75 hover:!text-[#D94B38] underline underline-offset-4"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. HEADLINERS — 10-SECOND FINDABILITY (BEST MCP POST, TALK, PROJECT)
          ==================================================================== */}
      <section
        aria-labelledby="headliners-heading"
        className="ticket-home-nonprint-section space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#0F2E26] pb-2">
          <div className="flex items-center gap-2">
            <span className="ticket-mono text-xs text-[#D94B38] font-bold" aria-hidden="true">
              ⊕
            </span>
            <h2
              id="headliners-heading"
              className="ticket-display text-xl sm:text-2xl uppercase tracking-tight text-[#0F2E26]"
            >
              HEADLINERS · START HERE
            </h2>
          </div>
          <span className="ticket-mono text-[11px] uppercase tracking-[0.12em] text-[#0F2E26]/70">
            BEST MCP SERIES · FEATURED TALK · FEATURED PROJECT
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 01: Best MCP Post */}
          {bestMcpPost && (
            <article className="ticket-stock border-2 border-[#0F2E26] p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-[4px_4px_0_#0F2E26]">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px] ticket-mono uppercase tracking-[0.12em]">
                  <span className="bg-[#F3D97D] border border-[#0F2E26] px-1.5 py-0.5 font-semibold text-[#0F2E26]">
                    01 · BEST MCP POST
                  </span>
                  <span className="text-[#0F2E26]/70 tabular-nums">
                    {bestMcpPost.readingTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold leading-snug text-[#0F2E26]">
                  <Link
                    to="/$postId"
                    params={{ postId: bestMcpPost.id }}
                    className="!text-[#0F2E26] hover:!text-[#D94B38] underline decoration-[#0F2E26]/30 underline-offset-4 hover:decoration-[#D94B38]"
                  >
                    {bestMcpPost.title}
                  </Link>
                </h3>

                <p className="text-sm leading-relaxed text-[#0F2E26]/80">
                  {bestMcpPost.excerpt}
                </p>

                {/* Direct 1-click links to Part 1 & Part 2 */}
                <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] ticket-mono">
                  <span className="text-[#0F2E26]/60 uppercase">Series:</span>
                  {mcpPart1 && (
                    <Link
                      to="/$postId"
                      params={{ postId: mcpPart1.id }}
                      className="border border-[#0F2E26]/40 px-1.5 py-0.5 !text-[#0F2E26] hover:bg-[#F3D97D]"
                    >
                      Part 1
                    </Link>
                  )}
                  {mcpPart2 && (
                    <Link
                      to="/$postId"
                      params={{ postId: mcpPart2.id }}
                      className="border border-[#0F2E26]/40 px-1.5 py-0.5 !text-[#0F2E26] hover:bg-[#F3D97D]"
                    >
                      Part 2
                    </Link>
                  )}
                  <Link
                    to="/$postId"
                    params={{ postId: bestMcpPost.id }}
                    className="border border-[#0F2E26] bg-[#0F2E26] px-1.5 py-0.5 !text-[#FAF3DE]"
                  >
                    Part 3 &rarr;
                  </Link>
                </div>
              </div>

              <div className="pt-3 border-t border-dashed border-[#0F2E26]/35 flex items-center justify-between gap-2">
                <span className="ticket-mono text-[11px] text-[#0F2E26]/65 tabular-nums">
                  {formatShortDate(bestMcpPost.date)}
                </span>
                <StampButton
                  id={`article-${bestMcpPost.id}`}
                  postId={bestMcpPost.id}
                  postTitle={bestMcpPost.title}
                  url={`/${bestMcpPost.id}`}
                  passage={bestMcpPost.excerpt}
                  kind="article"
                />
              </div>
            </article>
          )}

          {/* Card 02: Featured Talk */}
          {featuredTalk && (
            <article className="ticket-stock border-2 border-[#0F2E26] p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-[4px_4px_0_#0F2E26]">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px] ticket-mono uppercase tracking-[0.12em]">
                  <span className="bg-[#F3D97D] border border-[#0F2E26] px-1.5 py-0.5 font-semibold text-[#0F2E26]">
                    02 · FEATURED TALK
                  </span>
                  <span className="text-[#0F2E26]/70">VIDEO</span>
                </div>

                <h3 className="text-lg font-bold leading-snug text-[#0F2E26]">
                  <a
                    href={speakingPrimaryUrl(featuredTalk)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="!text-[#0F2E26] hover:!text-[#D94B38] underline decoration-[#0F2E26]/30 underline-offset-4 hover:decoration-[#D94B38]"
                  >
                    {featuredTalk.title}
                  </a>
                </h3>

                <p className="ticket-mono text-xs text-[#D94B38] font-medium">
                  AI Engineer Europe 2026
                </p>

                <p className="text-sm leading-relaxed text-[#0F2E26]/80">
                  {featuredTalk.description}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] ticket-mono">
                  <a
                    href={speakingPrimaryUrl(featuredTalk)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[#0F2E26] bg-[#0F2E26] px-2 py-0.5 !text-[#FAF3DE] hover:bg-[#D94B38] hover:border-[#D94B38]"
                  >
                    Watch on YouTube &rarr;
                  </a>
                  <Link
                    to="/speaking"
                    className="border border-[#0F2E26]/40 px-2 py-0.5 !text-[#0F2E26] hover:bg-[#F3D97D]"
                  >
                    All 29 talks
                  </Link>
                </div>
              </div>

              <div className="pt-3 border-t border-dashed border-[#0F2E26]/35 flex items-center justify-between gap-2">
                <span className="ticket-mono text-[11px] text-[#0F2E26]/65 tabular-nums">
                  {formatShortDate(featuredTalk.date)}
                </span>
                <StampButton
                  id={`talk-${featuredTalk.id}`}
                  postId={featuredTalk.id}
                  postTitle={`${featuredTalk.title} (${featuredTalk.event})`}
                  url={speakingPrimaryUrl(featuredTalk)}
                  passage={featuredTalk.description}
                  kind="talk"
                />
              </div>
            </article>
          )}

          {/* Card 03: Featured Project */}
          {featuredProject && (
            <article className="ticket-stock border-2 border-[#0F2E26] p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-[4px_4px_0_#0F2E26]">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px] ticket-mono uppercase tracking-[0.12em]">
                  <span className="bg-[#F3D97D] border border-[#0F2E26] px-1.5 py-0.5 font-semibold text-[#0F2E26]">
                    03 · FEATURED PROJECT
                  </span>
                  <span className="text-[#0F2E26]/70 tabular-nums">{featuredProject.year}</span>
                </div>

                <h3 className="text-lg font-bold leading-snug text-[#0F2E26]">
                  <a
                    href={featuredProject.link ?? featuredProject.x ?? '/projects'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="!text-[#0F2E26] hover:!text-[#D94B38] underline decoration-[#0F2E26]/30 underline-offset-4 hover:decoration-[#D94B38]"
                  >
                    {featuredProject.title}
                  </a>
                </h3>

                <p className="text-sm leading-relaxed text-[#0F2E26]/80">
                  {featuredProject.description}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] ticket-mono">
                  {featuredProject.github && (
                    <a
                      href={featuredProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-[#0F2E26] bg-[#0F2E26] px-2 py-0.5 !text-[#FAF3DE] hover:bg-[#D94B38] hover:border-[#D94B38]"
                    >
                      GitHub Repo &rarr;
                    </a>
                  )}
                  <Link
                    to="/projects"
                    className="border border-[#0F2E26]/40 px-2 py-0.5 !text-[#0F2E26] hover:bg-[#F3D97D]"
                  >
                    All {allProjects.length} projects
                  </Link>
                </div>
              </div>

              <div className="pt-3 border-t border-dashed border-[#0F2E26]/35 flex items-center justify-between gap-2">
                <span className="ticket-mono text-[11px] text-[#0F2E26]/65">
                  {featuredProject.tech.slice(0, 2).join(' · ')}
                </span>
                <StampButton
                  id={`project-${featuredProject.id}`}
                  postId={featuredProject.id}
                  postTitle={featuredProject.title}
                  url={featuredProject.link ?? featuredProject.x ?? '/projects'}
                  passage={featuredProject.description}
                  kind="project"
                />
              </div>
            </article>
          )}
        </div>
      </section>

      {/* ====================================================================
          3. INTERACTIVE PRINTABLE TAKE-AWAY TICKET STUB + COLOPHON
          ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <TakeawayTicket />
        </div>

        <aside
          aria-label="How the Take-Away Ticket works"
          className="ticket-home-nonprint-section lg:col-span-4 border-2 border-[#0F2E26] bg-[#F5ECD0] p-5 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#0F2E26]/30 pb-2">
            <h2 className="ticket-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2E26]">
              ⊕ HOW THIS PASS WORKS
            </h2>
            <span className="ticket-mono text-[10px] uppercase tracking-[0.12em] text-[#D94B38] font-semibold">
              NO ACCOUNT
            </span>
          </div>

          <ol className="space-y-3 text-sm leading-relaxed text-[#0F2E26]/85">
            <li className="flex gap-2.5">
              <span className="ticket-mono text-xs font-bold text-[#D94B38] pt-0.5 tabular-nums">
                01
              </span>
              <span>
                <strong className="text-[#0F2E26]">Read without clutter.</strong> Every article page
                stays calm, single-column, and free of pop-ups.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="ticket-mono text-xs font-bold text-[#D94B38] pt-0.5 tabular-nums">
                02
              </span>
              <span>
                <strong className="text-[#0F2E26]">Stamp links or clip passages.</strong> Use{' '}
                <code className="ticket-mono text-xs bg-[#0F2E26]/10 px-1">+ Stamp</code> here or
                clip highlighted text inside any essay.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="ticket-mono text-xs font-bold text-[#D94B38] pt-0.5 tabular-nums">
                03
              </span>
              <span>
                <strong className="text-[#0F2E26]">Leave with a stub.</strong> Print a clean
                ticket-only sheet or copy Markdown for your notes.
              </span>
            </li>
          </ol>

          <noscript>
            <p className="border-t border-[#0F2E26]/25 pt-3 text-xs ticket-mono text-[#0F2E26]/80">
              JavaScript is off: every essay, talk, and project link below works normally without
              the interactive ticket stub.
            </p>
          </noscript>
        </aside>
      </div>

      {/* ====================================================================
          4. PROGRAM GUIDE — RECENT WRITING, TALKS & PROJECTS (100% REAL LINKS)
          ==================================================================== */}
      <section
        aria-labelledby="program-guide-heading"
        className="ticket-home-nonprint-section space-y-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#0F2E26] pb-3">
          <div className="flex items-center gap-2">
            <span className="ticket-mono text-xs text-[#D94B38] font-bold" aria-hidden="true">
              ⊕
            </span>
            <h2
              id="program-guide-heading"
              className="ticket-display text-xl sm:text-2xl uppercase tracking-tight text-[#0F2E26]"
            >
              PROGRAM GUIDE
            </h2>
          </div>

          <nav
            aria-label="Program Guide sections"
            className="flex flex-wrap items-center gap-2 text-[11px] ticket-mono uppercase tracking-[0.1em]"
          >
            <a
              href="#program-writing"
              className="border border-[#0F2E26] bg-[#FAF3DE] px-2.5 py-1 !text-[#0F2E26] hover:bg-[#F3D97D]"
            >
              A · Writing ({recentPosts.length})
            </a>
            <a
              href="#program-speaking"
              className="border border-[#0F2E26] bg-[#FAF3DE] px-2.5 py-1 !text-[#0F2E26] hover:bg-[#F3D97D]"
            >
              B · Speaking ({programTalks.length})
            </a>
            <a
              href="#program-projects"
              className="border border-[#0F2E26] bg-[#FAF3DE] px-2.5 py-1 !text-[#0F2E26] hover:bg-[#F3D97D]"
            >
              C · Projects ({programProjects.length})
            </a>
          </nav>
        </div>

        {/* Program A: Recent Essays */}
        <div id="program-writing" className="scroll-mt-6 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="ticket-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0F2E26]">
              STAGE A · RECENT WRITING
            </h3>
            <Link
              to="/blog"
              className="ticket-mono text-xs uppercase tracking-[0.1em] !text-[#0F2E26] hover:!text-[#D94B38] underline underline-offset-4"
            >
              View all 25 essays &rarr;
            </Link>
          </div>

          <div className="border-2 border-[#0F2E26] bg-[#FAF3DE] divide-y divide-[#0F2E26]/20">
            {recentPosts.map((post) => (
              <article
                key={post.id}
                className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F3D97D]/30 transition-colors"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] ticket-mono text-[#0F2E26]/65 tabular-nums">
                    <time dateTime={post.date}>{formatShortDate(post.date)}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingTime}</span>
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#0F2E26]/25 bg-[#F5ECD0] px-1.5 py-0.5 text-[10px] uppercase tracking-[0.08em] text-[#0F2E26]/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h4 className="text-base font-bold text-[#0F2E26] leading-snug">
                    <Link
                      to="/$postId"
                      params={{ postId: post.id }}
                      className="!text-[#0F2E26] hover:!text-[#D94B38]"
                    >
                      {post.title}
                    </Link>
                  </h4>
                  <p className="text-sm text-[#0F2E26]/75 line-clamp-2">{post.excerpt}</p>
                </div>

                <div className="shrink-0 flex items-center gap-2 self-start sm:self-center">
                  <StampButton
                    id={`article-${post.id}`}
                    postId={post.id}
                    postTitle={post.title}
                    url={`/${post.id}`}
                    passage={post.excerpt}
                    kind="article"
                    compact
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Program B & C side-by-side on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Program B: Talks & Podcasts */}
          <div id="program-speaking" className="scroll-mt-6 space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="ticket-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0F2E26]">
                STAGE B · TALKS &amp; PODCASTS
              </h3>
              <Link
                to="/speaking"
                className="ticket-mono text-xs uppercase tracking-[0.1em] !text-[#0F2E26] hover:!text-[#D94B38] underline underline-offset-4"
              >
                All {allSpeaking.length} appearances &rarr;
              </Link>
            </div>

            <div className="border-2 border-[#0F2E26] bg-[#FAF3DE] divide-y divide-[#0F2E26]/20">
              {programTalks.map((item) => {
                const href = speakingPrimaryUrl(item)
                const isExternal = href.startsWith('http')
                return (
                  <article
                    key={item.id}
                    className="p-4 flex items-start justify-between gap-3 hover:bg-[#F3D97D]/30 transition-colors"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] ticket-mono text-[#0F2E26]/65 tabular-nums">
                        <time dateTime={item.date}>{formatShortDate(item.date)}</time>
                        <span aria-hidden="true">·</span>
                        <span className="uppercase">{item.type}</span>
                        {item.location && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{item.location}</span>
                          </>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-[#0F2E26] leading-snug">
                        {isExternal ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="!text-[#0F2E26] hover:!text-[#D94B38]"
                          >
                            {item.title}
                          </a>
                        ) : (
                          <Link to="/speaking" className="!text-[#0F2E26] hover:!text-[#D94B38]">
                            {item.title}
                          </Link>
                        )}
                      </h4>
                      <p className="text-xs text-[#0F2E26]/75">{item.event}</p>
                    </div>
                    <div className="shrink-0">
                      <StampButton
                        id={`talk-${item.id}`}
                        postId={item.id}
                        postTitle={`${item.title} (${item.event})`}
                        url={href}
                        passage={item.description}
                        kind="talk"
                        compact
                      />
                    </div>
                  </article>
                )
              })}
            </div>
          </div>

          {/* Program C: Projects & Demos */}
          <div id="program-projects" className="scroll-mt-6 space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="ticket-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0F2E26]">
                STAGE C · PROJECTS &amp; DEMOS
              </h3>
              <Link
                to="/projects"
                className="ticket-mono text-xs uppercase tracking-[0.1em] !text-[#0F2E26] hover:!text-[#D94B38] underline underline-offset-4"
              >
                All {allProjects.length} projects &rarr;
              </Link>
            </div>

            <div className="border-2 border-[#0F2E26] bg-[#FAF3DE] divide-y divide-[#0F2E26]/20">
              {programProjects.map((project) => {
                const href = project.link ?? project.x ?? project.youtube ?? '/projects'
                const isExternal = href.startsWith('http')
                return (
                  <article
                    key={project.id}
                    className="p-4 flex items-start justify-between gap-3 hover:bg-[#F3D97D]/30 transition-colors"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] ticket-mono text-[#0F2E26]/65 tabular-nums">
                        <span>{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.tech.slice(0, 2).join(', ')}</span>
                      </div>
                      <h4 className="text-sm font-bold text-[#0F2E26] leading-snug">
                        {isExternal ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="!text-[#0F2E26] hover:!text-[#D94B38]"
                          >
                            {project.title}
                          </a>
                        ) : (
                          <Link to="/projects" className="!text-[#0F2E26] hover:!text-[#D94B38]">
                            {project.title}
                          </Link>
                        )}
                      </h4>
                      <p className="text-xs text-[#0F2E26]/75 line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <StampButton
                        id={`project-${project.id}`}
                        postId={project.id}
                        postTitle={project.title}
                        url={href}
                        passage={project.description}
                        kind="project"
                        compact
                      />
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
