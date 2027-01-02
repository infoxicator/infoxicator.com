import * as React from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import {
  getProjectPrimaryUrl,
  getSpeakingActionLabel,
  getSpeakingPrimaryUrl,
  magazineIssues,
  type MagazineIssue,
} from '~/data/magazineIssues'
import { getRecentPosts } from '~/data/posts'
import { seo } from '~/utils/seo'
import { SITE_AUTHOR, SITE_NAME, SITE_SOCIALS, buildUrl } from '~/utils/site'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: (() => {
      const description =
        'Conference Magazine edition of infoxicator.com — Ruben Casas, Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger.'
      return seo({
        title: 'Ruben Casas — Infoxicator Conference Edition',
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
                'Personal blog and portfolio of Ruben Casas - Software Engineer, Conference Speaker, Tech Blogger.',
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

function formatShortDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function StarburstBadge({ top, bottom }: { top: string; bottom: string }) {
  return (
    <div
      className="relative inline-flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 -rotate-6 select-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.38)]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full text-[#A3E635]"
        fill="currentColor"
      >
        <polygon
          points="60,2 70,18 89,9 90,28 110,30 101,47 118,59 101,71 110,89 90,91 89,110 70,101 60,118 50,101 31,110 30,91 10,89 19,71 2,59 19,47 10,30 30,28 31,9 50,18"
          stroke="#111111"
          strokeWidth="2.5"
          strokeLinejoin="miter"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2 text-[#111111] leading-none">
        <span className="mag-display text-sm sm:text-base tracking-wide">{top}</span>
        <span className="mag-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-tight mt-0.5">
          {bottom}
        </span>
      </div>
    </div>
  )
}

function PrintBarcode({ issn }: { issn: string }) {
  const bars = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2]
  return (
    <div
      className="bg-[#FAF7F0] border border-[#111111] px-2 py-1.5 inline-flex flex-col items-center shrink-0"
      aria-hidden="true"
    >
      <div className="flex items-stretch h-7 gap-[1.5px]">
        {bars.map((w, idx) => (
          <span
            key={idx}
            className="bg-[#111111] block"
            style={{ width: `${w * 1.5}px` }}
          />
        ))}
      </div>
      <span className="mag-mono text-[8px] font-semibold tracking-[0.14em] text-[#111111] mt-1">
        ISSN {issn}
      </span>
    </div>
  )
}

function Home() {
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const recentPosts = getRecentPosts(10)

  const activeIssue: MagazineIssue = magazineIssues[selectedIndex] ?? magazineIssues[0]

  const selectIssue = (index: number, focusTab = false) => {
    const normalized = (index + magazineIssues.length) % magazineIssues.length
    setSelectedIndex(normalized)
    if (focusTab) {
      tabRefs.current[normalized]?.focus()
    }
  }

  const handleRackKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      selectIssue(index + 1, true)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      selectIssue(index - 1, true)
    } else if (event.key === 'Home') {
      event.preventDefault()
      selectIssue(0, true)
    } else if (event.key === 'End') {
      event.preventDefault()
      selectIssue(magazineIssues.length - 1, true)
    }
  }

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* 1. Newsstand Masthead & 10-Second Findability ("Quick Issue Picks") */}
      <section aria-labelledby="newsstand-heading" className="space-y-4">
        <div className="mag-paper mag-paper-shadow border-2 border-[#111111]">
          {/* Top Author Masthead Bar */}
          <div className="px-4 sm:px-6 py-4 border-b-2 border-[#111111] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <Link
                to="/about"
                className="shrink-0 block border-2 border-[#111111] bg-[#111111] overflow-hidden w-14 h-14 sm:w-16 sm:h-16"
              >
                <img
                  src="/profile.jpg"
                  alt="Ruben Casas"
                  className="w-full h-full object-cover"
                />
              </Link>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mag-mono text-[11px] font-semibold uppercase tracking-[0.14em] bg-[#D92B2B] text-white px-2 py-0.5">
                    EDITOR-IN-CHIEF
                  </span>
                  <span className="mag-mono text-[11px] uppercase tracking-[0.1em] text-[#4A433C]">
                    @INFOXICADOR &bull; LONDON, UK
                  </span>
                </div>
                <h1
                  id="newsstand-heading"
                  className="mag-display text-2xl sm:text-3xl leading-none text-[#111111]"
                >
                  RUBEN CASAS &mdash; CONFERENCE NEWSSTAND
                </h1>
                <p className="mag-serif text-sm text-[#35302B] leading-snug max-w-2xl">
                  Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech
                  blogger based in London, UK — building developer tooling, AI agents, and MCP
                  apps.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href="#back-issues-index"
                className="mag-mono text-[11px] font-semibold uppercase tracking-wider px-3 py-2 border border-[#111111] bg-[#FAF7F0] text-[#111111] hover:bg-[#111111] hover:text-[#FAF7F0] transition-colors"
              >
                Plain Index &darr;
              </a>
              <Link
                to="/about"
                className="mag-mono text-[11px] font-semibold uppercase tracking-wider px-3 py-2 border border-[#111111] bg-[#111111] text-[#FAF7F0] hover:bg-[#D92B2B] hover:border-[#D92B2B] transition-colors"
              >
                About Ruben
              </Link>
            </div>
          </div>

          {/* 10-Second Findability: Quick Issue Picks Strip */}
          <div className="bg-[#F2ECE0]">
            <div className="bg-[#FACC15] border-b-2 border-[#111111] px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2">
              <span className="mag-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111111]">
                ★ QUICK ISSUE PICKS &mdash; START HERE IN 10 SECONDS
              </span>
              <span className="mag-mono text-[10px] uppercase tracking-[0.12em] text-[#111111]">
                BEST ESSAY &bull; FEATURED TALK &bull; FEATURED PROJECT
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y-2 md:divide-y-0 md:divide-x-2 divide-[#111111]">
              {/* Pick 1: Best MCP Post */}
              <div className="p-4 sm:p-5 flex flex-col justify-between gap-2.5 bg-[#FAF7F0]">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mag-mono text-[10px] font-semibold uppercase tracking-[0.14em] bg-[#111111] text-[#A3E635] px-1.5 py-0.5">
                      BEST MCP SERIES
                    </span>
                    <span className="mag-mono text-[10px] text-[#4A433C]">10 MIN READ</span>
                  </div>
                  <h2 className="mag-serif text-base font-bold leading-snug text-[#111111]">
                    <Link
                      to="/$postId"
                      params={{ postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027' }}
                      className="hover:text-[#D92B2B] underline decoration-[#111111]/30 underline-offset-4 hover:decoration-[#D92B2B]"
                    >
                      Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)
                    </Link>
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 border-t border-[#111111]/15 mag-mono text-[11px]">
                  <Link
                    to="/$postId"
                    params={{ postId: 'mcp-isnt-dead-mcp-best-practices-are' }}
                    className="font-medium text-[#111111] hover:text-[#D92B2B] underline underline-offset-2"
                  >
                    Part 1
                  </Link>
                  <Link
                    to="/$postId"
                    params={{ postId: 'mcp-won-now-what-designing-mcp-servers-in-2026' }}
                    className="font-medium text-[#111111] hover:text-[#D92B2B] underline underline-offset-2"
                  >
                    Part 2
                  </Link>
                  <Link
                    to="/blog"
                    className="ml-auto font-semibold text-[#D92B2B] hover:underline"
                  >
                    All 25 posts &rarr;
                  </Link>
                </div>
              </div>

              {/* Pick 2: Featured Talk */}
              <div className="p-4 sm:p-5 flex flex-col justify-between gap-2.5 bg-[#FAF7F0]">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mag-mono text-[10px] font-semibold uppercase tracking-[0.14em] bg-[#D92B2B] text-white px-1.5 py-0.5">
                      FEATURED TALK
                    </span>
                    <span className="mag-mono text-[10px] text-[#4A433C]">AI ENGINEER EUROPE</span>
                  </div>
                  <h2 className="mag-serif text-base font-bold leading-snug text-[#111111]">
                    <a
                      href="https://www.youtube.com/watch?v=hCMrEfPG2Yg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#D92B2B] underline decoration-[#111111]/30 underline-offset-4 hover:decoration-[#D92B2B]"
                    >
                      Beyond Components: Designing Generative UI for MCP Apps
                    </a>
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 border-t border-[#111111]/15 mag-mono text-[11px]">
                  <a
                    href="https://www.youtube.com/watch?v=hCMrEfPG2Yg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#111111] hover:text-[#D92B2B] underline underline-offset-2"
                  >
                    Watch on YouTube &#8599;
                  </a>
                  <Link
                    to="/speaking"
                    className="ml-auto font-semibold text-[#D92B2B] hover:underline"
                  >
                    All 29 talks &rarr;
                  </Link>
                </div>
              </div>

              {/* Pick 3: Featured Project */}
              <div className="p-4 sm:p-5 flex flex-col justify-between gap-2.5 bg-[#FAF7F0]">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mag-mono text-[10px] font-semibold uppercase tracking-[0.14em] bg-[#A3E635] text-[#111111] border border-[#111111] px-1.5 py-0.5">
                      FEATURED BUILD
                    </span>
                    <span className="mag-mono text-[10px] text-[#4A433C]">MCP EVENTS + 3D</span>
                  </div>
                  <h2 className="mag-serif text-base font-bold leading-snug text-[#111111]">
                    <a
                      href="https://x.com/Infoxicador/status/2125263736663683076"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#D92B2B] underline decoration-[#111111]/30 underline-offset-4 hover:decoration-[#D92B2B]"
                    >
                      F1 Race Engineer with MCP Events
                    </a>
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 border-t border-[#111111]/15 mag-mono text-[11px]">
                  <a
                    href="https://github.com/infoxicator/mcp-events-grand-prix"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#111111] hover:text-[#D92B2B] underline underline-offset-2"
                  >
                    GitHub Repo &#8599;
                  </a>
                  <Link
                    to="/projects"
                    className="ml-auto font-semibold text-[#D92B2B] hover:underline"
                  >
                    All 27 projects &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Curated 6-Issue Newsstand Rack (Accessible Tablist) */}
      <section aria-labelledby="issue-rack-heading" className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="mag-mono text-[11px] uppercase tracking-[0.16em] text-[#FACC15]">
              ONE GLOSSY ISSUE PER MAJOR TALK
            </p>
            <h2
              id="issue-rack-heading"
              className="mag-display text-2xl sm:text-3xl text-[#FAF7F0] tracking-wide"
            >
              SELECT A CONFERENCE ISSUE
            </h2>
          </div>
          <p className="mag-mono text-[11px] text-[#C9BEB2]">
            Use arrow keys or click any issue &bull; Articles open cleanly in single-column view
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Conference Magazine Issues"
          className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0"
        >
          {magazineIssues.map((issue, idx) => {
            const isSelected = idx === selectedIndex
            return (
              <button
                key={issue.id}
                ref={(el) => {
                  tabRefs.current[idx] = el
                }}
                id={`tab-${issue.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`panel-${issue.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectIssue(idx)}
                onKeyDown={(e) => handleRackKeyDown(e, idx)}
                className={`mag-issue-tab snap-start shrink-0 w-44 sm:w-48 lg:w-auto text-left border-2 transition-all cursor-pointer flex flex-col overflow-hidden ${
                  isSelected
                    ? 'border-[#FACC15] bg-[#FAF7F0] text-[#111111] shadow-[0_12px_24px_rgba(0,0,0,0.45)] ring-2 ring-[#FACC15]/40'
                    : 'border-[#4A392E] bg-[#2D221B] text-[#FAF7F0] hover:border-[#FAF7F0]/70'
                }`}
              >
                {/* Mini Masthead Bar */}
                <div
                  className={`px-2.5 py-1 flex items-center justify-between mag-mono text-[10px] font-semibold uppercase tracking-wider ${
                    isSelected
                      ? 'bg-[#D92B2B] text-white'
                      : 'bg-[#1A130F] text-[#FACC15]'
                  }`}
                >
                  <span>NO. {issue.issueNumber}</span>
                  <span>{issue.releaseDate}</span>
                </div>

                {/* Mini Cover Thumbnail */}
                <div className="relative h-20 w-full bg-[#111111] overflow-hidden border-b border-black/20">
                  <img
                    src={issue.coverImage}
                    alt=""
                    aria-hidden="true"
                    className={`w-full h-full object-cover ${
                      isSelected ? 'opacity-100' : 'opacity-75'
                    }`}
                  />
                  {isSelected && (
                    <span className="absolute bottom-1 right-1 bg-[#A3E635] text-[#111111] border border-[#111111] mag-mono text-[9px] font-semibold uppercase px-1.5 py-0.5 leading-none">
                      OPEN
                    </span>
                  )}
                </div>

                {/* Rack Label */}
                <div className="p-2.5 flex-1 flex flex-col justify-between gap-1">
                  <span className="mag-display text-sm leading-tight tracking-wide">
                    {issue.shortRackTitle}
                  </span>
                  <span
                    className={`mag-mono text-[10px] uppercase tracking-wide ${
                      isSelected ? 'text-[#4A433C]' : 'text-[#C9BEB2]'
                    }`}
                  >
                    {issue.cityYear}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* 3. Static Glossy Magazine Cover + "Inside This Issue" Open Spread */}
      <section
        id={`panel-${activeIssue.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeIssue.id}`}
        className="mag-paper mag-paper-shadow mag-spread-spine border-2 border-[#111111] overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT PAGE: Tactile Glossy Front Cover */}
          <div className="lg:col-span-5 bg-[#FAF7F0] border-b-2 lg:border-b-0 lg:border-r-2 border-[#111111] flex flex-col relative">
            {/* Iconic Editorial Red Masthead Block */}
            <div className="bg-[#D92B2B] text-white px-5 pt-4 pb-3 border-b-2 border-[#111111]">
              <div className="flex items-center justify-between mag-mono text-[10px] uppercase tracking-[0.16em] text-white/95 border-b border-white/30 pb-1.5 mb-2">
                <span>
                  {activeIssue.volume} &bull; ISSUE NO. {activeIssue.issueNumber}
                </span>
                <span>{activeIssue.cityYear}</span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="mag-display text-5xl sm:text-6xl leading-[0.88] tracking-tight text-white">
                  INFOXICATOR
                </p>
              </div>
              <div className="mt-2 flex items-center justify-between mag-mono text-[10px] font-semibold uppercase tracking-[0.18em]">
                <span className="bg-[#111111] text-[#FACC15] px-2 py-0.5">
                  CONFERENCE EDITION
                </span>
                <span className="text-white">{activeIssue.editionLabel}</span>
              </div>
            </div>

            {/* Cover Visual + Starburst Callout + Headline */}
            <div className="p-5 flex-1 flex flex-col justify-between gap-5 relative">
              {/* Cover Image Frame */}
              <div className="relative border-2 border-[#111111] bg-[#111111]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={activeIssue.coverImage}
                    alt={activeIssue.coverImageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="mag-cover-gloss absolute inset-0 pointer-events-none"
                  aria-hidden="true"
                />
                {/* Acid-Lime Starburst Callout Badge */}
                <div className="absolute -top-6 -right-3 sm:-right-4 z-10">
                  <StarburstBadge
                    top={activeIssue.starburstTop}
                    bottom={activeIssue.starburstBottom}
                  />
                </div>
              </div>

              {/* Condensed Cover Story Headline */}
              <div className="space-y-2.5">
                <p className="mag-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D92B2B]">
                  COVER FEATURE &bull; {activeIssue.releaseDate}
                </p>
                <h3 className="mag-display text-4xl sm:text-5xl leading-[0.94] text-[#111111]">
                  {activeIssue.coverHeadline}
                </h3>
                <p className="mag-serif text-lg sm:text-xl italic font-medium text-[#2A241E] leading-snug">
                  {activeIssue.coverSubtitle}
                </p>
                <p className="mag-serif text-sm text-[#4A433C] leading-relaxed">
                  {activeIssue.editorNote}
                </p>
              </div>

              {/* Cover Footer Metadata + Decorative Barcode */}
              <div className="pt-3 border-t-2 border-[#111111] flex items-end justify-between gap-4">
                <div className="space-y-1 mag-mono text-[11px] text-[#111111]">
                  <p className="font-semibold uppercase tracking-wider">INSIDE THIS ISSUE:</p>
                  <p className="text-[#4A433C]">
                    {activeIssue.talks.length}{' '}
                    {activeIssue.talks.length === 1 ? 'Talk / Session' : 'Talks & Sessions'} &bull;{' '}
                    {activeIssue.posts.length} Essays &bull; {activeIssue.projects.length}{' '}
                    {activeIssue.projects.length === 1 ? 'Build' : 'Builds'}
                  </p>
                </div>
                <PrintBarcode issn={activeIssue.issnCode} />
              </div>
            </div>

            {/* Bold Yellow Newsstand Ticker Strip */}
            <div className="bg-[#FACC15] border-t-2 border-[#111111] px-4 py-2">
              <p className="mag-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#111111] leading-snug">
                {activeIssue.tickerText}
              </p>
            </div>
          </div>

          {/* RIGHT PAGE: "INSIDE THIS ISSUE" Editorial Table of Contents */}
          <div className="lg:col-span-7 bg-[#FAF7F0] p-5 sm:p-7 lg:pl-9 flex flex-col justify-between gap-7">
            <div className="space-y-7">
              {/* Page Folio Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[#111111]">
                <div className="flex items-center gap-2.5">
                  <span className="mag-mono text-xs font-semibold uppercase tracking-[0.14em] bg-[#111111] text-[#FAF7F0] px-2 py-0.5">
                    CONTENTS
                  </span>
                  <span className="mag-display text-2xl text-[#111111] leading-none">
                    INSIDE ISSUE NO. {activeIssue.issueNumber}
                  </span>
                </div>
                <span className="mag-mono text-[11px] uppercase tracking-wider text-[#4A433C]">
                  {activeIssue.volume} &bull; {activeIssue.cityYear}
                </span>
              </div>

              {/* SECTION 01: FEATURED TALK / RECORDING */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#111111] pb-1.5">
                  <h4 className="mag-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#D92B2B]">
                    01 / FEATURED TALK &amp; RECORDING
                  </h4>
                  <Link
                    to="/speaking"
                    className="mag-mono text-[11px] font-semibold text-[#111111] hover:text-[#D92B2B] underline underline-offset-2"
                  >
                    All Speaking &rarr;
                  </Link>
                </div>

                <div className="space-y-3">
                  {activeIssue.talks.map((talk) => {
                    const talkUrl = getSpeakingPrimaryUrl(talk)
                    return (
                      <div
                        key={talk.id}
                        className="p-4 border border-[#111111] bg-[#F2ECE0] space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mag-mono text-[11px] text-[#4A433C]">
                          <span className="font-semibold uppercase text-[#111111]">
                            {talk.event}
                            {talk.location ? ` • ${talk.location}` : ''}
                          </span>
                          <time dateTime={talk.date}>{formatShortDate(talk.date)}</time>
                        </div>
                        <h5 className="mag-serif text-base sm:text-lg font-bold text-[#111111] leading-snug">
                          {talk.title}
                        </h5>
                        <p className="mag-serif text-sm text-[#35302B] leading-relaxed">
                          {talk.description}
                        </p>
                        <div className="pt-1 flex flex-wrap items-center gap-3">
                          {talkUrl && (
                            <a
                              href={talkUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 mag-mono text-xs font-semibold uppercase tracking-wider bg-[#D92B2B] text-white px-3 py-1.5 border border-[#111111] hover:bg-[#111111] transition-colors"
                            >
                              {getSpeakingActionLabel(talk)} <span aria-hidden="true">&#8599;</span>
                            </a>
                          )}
                          <span className="mag-mono text-[10px] uppercase tracking-wider px-2 py-1 border border-[#111111]/30 bg-[#FAF7F0] text-[#4A433C]">
                            {talk.type}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <p className="mag-mono text-[11px] text-[#4A433C] leading-relaxed bg-[#FAF7F0] border-l-4 border-[#FACC15] pl-3 py-1">
                  <strong className="text-[#111111]">SLIDES &amp; NOTES:</strong>{' '}
                  {activeIssue.slidesNote}
                </p>
              </div>

              {/* SECTION 02: COMPANION ESSAYS (Calm single-column articles) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#111111] pb-1.5">
                  <h4 className="mag-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#D92B2B]">
                    02 / COMPANION ESSAYS
                  </h4>
                  <span className="mag-mono text-[10px] uppercase tracking-wider text-[#4A433C]">
                    CALM SINGLE-COLUMN READER
                  </span>
                </div>

                <ol className="divide-y divide-[#111111]/20 border-b border-[#111111]/20">
                  {activeIssue.posts.map((post, idx) => (
                    <li key={post.id} className="py-3 first:pt-1">
                      <Link
                        to="/$postId"
                        params={{ postId: post.id }}
                        className="group grid grid-cols-[2.25rem_1fr] gap-3 items-start"
                      >
                        <span className="mag-mono text-xs font-semibold text-[#D92B2B] pt-0.5">
                          P. {String((idx + 1) * 6).padStart(2, '0')}
                        </span>
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="mag-serif text-base font-bold text-[#111111] group-hover:text-[#D92B2B] underline decoration-transparent group-hover:decoration-[#D92B2B] underline-offset-4 transition-colors">
                              {post.title}
                            </span>
                          </div>
                          <p className="mag-serif text-sm text-[#4A433C] line-clamp-2 leading-snug">
                            {post.excerpt}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 mag-mono text-[11px] text-[#4A433C] pt-0.5">
                            <time dateTime={post.date}>{formatShortDate(post.date)}</time>
                            <span aria-hidden="true">&bull;</span>
                            <span>{post.readingTime}</span>
                            <span className="ml-auto font-semibold text-[#111111] group-hover:text-[#D92B2B]">
                              Read essay &rarr;
                            </span>
                          </div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>

              {/* SECTION 03: FEATURED BUILDS & DEMOS */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#111111] pb-1.5">
                  <h4 className="mag-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#D92B2B]">
                    03 / FEATURED BUILDS &amp; DEMOS
                  </h4>
                  <Link
                    to="/projects"
                    className="mag-mono text-[11px] font-semibold text-[#111111] hover:text-[#D92B2B] underline underline-offset-2"
                  >
                    All Projects &rarr;
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeIssue.projects.map((project) => {
                    const projectUrl = getProjectPrimaryUrl(project)
                    return (
                      <article
                        key={project.id}
                        className="border border-[#111111] bg-[#FAF7F0] flex flex-col justify-between overflow-hidden"
                      >
                        <div>
                          {project.image && (
                            <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#111111] bg-[#111111]">
                              <img
                                src={project.image}
                                alt={project.title}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <div className="p-3 space-y-1.5">
                            <div className="flex items-center justify-between gap-2 mag-mono text-[10px] text-[#4A433C]">
                              <span>{project.year}</span>
                              <span>{project.tech.slice(0, 2).join(' / ')}</span>
                            </div>
                            <h5 className="mag-serif text-sm font-bold text-[#111111] leading-snug">
                              {projectUrl ? (
                                <a
                                  href={projectUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="hover:text-[#D92B2B] underline decoration-[#111111]/30 underline-offset-2"
                                >
                                  {project.title} &#8599;
                                </a>
                              ) : (
                                project.title
                              )}
                            </h5>
                            <p className="mag-serif text-xs text-[#4A433C] line-clamp-3 leading-relaxed">
                              {project.description}
                            </p>
                          </div>
                        </div>

                        <div className="px-3 py-2 border-t border-[#111111]/15 bg-[#F2ECE0] flex flex-wrap items-center gap-3 mag-mono text-[10px] font-semibold uppercase tracking-wider">
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#111111] hover:text-[#D92B2B]"
                            >
                              Live &#8599;
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#111111] hover:text-[#D92B2B]"
                            >
                              GitHub &#8599;
                            </a>
                          )}
                          {project.x && (
                            <a
                              href={project.x}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#111111] hover:text-[#D92B2B]"
                            >
                              Demo on X &#8599;
                            </a>
                          )}
                          {project.youtube && (
                            <a
                              href={project.youtube}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#111111] hover:text-[#D92B2B]"
                            >
                              YouTube &#8599;
                            </a>
                          )}
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Issue Navigation Bar (Static swap — no flip animation) */}
            <div className="pt-4 border-t-2 border-[#111111] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => selectIssue(selectedIndex + 1)}
                className="mag-mono text-xs font-semibold uppercase tracking-wider px-3.5 py-2 border-2 border-[#111111] bg-[#FAF7F0] text-[#111111] hover:bg-[#111111] hover:text-[#FAF7F0] transition-colors cursor-pointer"
              >
                &larr; Older Issue
              </button>
              <span className="mag-mono text-[11px] uppercase tracking-widest text-[#4A433C]">
                ISSUE {activeIssue.issueNumber} OF 06
              </span>
              <button
                type="button"
                onClick={() => selectIssue(selectedIndex - 1)}
                className="mag-mono text-xs font-semibold uppercase tracking-wider px-3.5 py-2 border-2 border-[#111111] bg-[#A3E635] text-[#111111] hover:bg-[#111111] hover:text-[#A3E635] transition-colors cursor-pointer"
              >
                Newer Issue &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Plain List / No-JS Back-Issue Index & Recent Articles Directory */}
      <section
        id="back-issues-index"
        aria-labelledby="directory-heading"
        className="mag-paper mag-paper-shadow border-2 border-[#111111]"
      >
        <div className="bg-[#111111] text-[#FAF7F0] px-5 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="mag-mono text-[10px] uppercase tracking-[0.18em] text-[#A3E635]">
              COMPLETE PRINT DIRECTORY &bull; WORKS WITHOUT JAVASCRIPT
            </p>
            <h2
              id="directory-heading"
              className="mag-display text-2xl sm:text-3xl leading-tight tracking-wide text-white"
            >
              BACK ISSUES &amp; RECENT ARTICLES INDEX
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 mag-mono text-[11px] uppercase tracking-wider">
            <Link to="/blog" className="text-[#FACC15] hover:underline">
              All 25 Articles
            </Link>
            <Link to="/speaking" className="text-[#FACC15] hover:underline">
              All 29 Talks
            </Link>
            <Link to="/projects" className="text-[#FACC15] hover:underline">
              All 27 Projects
            </Link>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-8">
          {/* Complete Back-Issue Plain Directory (All 6 issues rendered as real HTML links) */}
          <div className="space-y-4">
            <h3 className="mag-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#D92B2B] border-b-2 border-[#111111] pb-1.5">
              ALL 6 CONFERENCE ISSUES (COMPLETE CATALOGUE)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {magazineIssues.map((issue, idx) => (
                <article
                  key={issue.id}
                  className="border border-[#111111] bg-[#F2ECE0] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 mag-mono text-[11px]">
                      <span className="bg-[#D92B2B] text-white px-2 py-0.5 font-semibold uppercase">
                        ISSUE NO. {issue.issueNumber}
                      </span>
                      <span className="text-[#4A433C] uppercase">{issue.cityYear}</span>
                    </div>

                    <h4 className="mag-serif text-base font-bold text-[#111111] leading-snug">
                      {issue.coverHeadline} &mdash; {issue.coverSubtitle}
                    </h4>

                    <div className="space-y-1.5 pt-1 text-xs">
                      <div>
                        <span className="mag-mono font-semibold uppercase text-[#4A433C] mr-1.5">
                          Talks:
                        </span>
                        <span className="inline-flex flex-wrap gap-x-2.5 gap-y-1">
                          {issue.talks.map((talk) => {
                            const url = getSpeakingPrimaryUrl(talk)
                            return url ? (
                              <a
                                key={talk.id}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mag-serif font-medium text-[#111111] underline decoration-[#111111]/40 underline-offset-2 hover:text-[#D92B2B]"
                              >
                                {talk.event} &#8599;
                              </a>
                            ) : (
                              <Link
                                key={talk.id}
                                to="/speaking"
                                className="mag-serif font-medium text-[#111111] underline decoration-[#111111]/40 underline-offset-2 hover:text-[#D92B2B]"
                              >
                                {talk.event}
                              </Link>
                            )
                          })}
                        </span>
                      </div>

                      <div>
                        <span className="mag-mono font-semibold uppercase text-[#4A433C] mr-1.5">
                          Essays:
                        </span>
                        <ul className="mt-1 space-y-1 pl-3 list-disc marker:text-[#D92B2B]">
                          {issue.posts.map((post) => (
                            <li key={post.id}>
                              <Link
                                to="/$postId"
                                params={{ postId: post.id }}
                                className="mag-serif text-[#111111] hover:text-[#D92B2B] underline decoration-[#111111]/30 underline-offset-2"
                              >
                                {post.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span className="mag-mono font-semibold uppercase text-[#4A433C] mr-1.5">
                          Builds:
                        </span>
                        <span className="inline-flex flex-wrap gap-x-2.5 gap-y-1">
                          {issue.projects.map((project) => {
                            const url = getProjectPrimaryUrl(project)
                            return url ? (
                              <a
                                key={project.id}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mag-serif font-medium text-[#111111] underline decoration-[#111111]/40 underline-offset-2 hover:text-[#D92B2B]"
                              >
                                {project.title} &#8599;
                              </a>
                            ) : (
                              <Link
                                key={project.id}
                                to="/projects"
                                className="mag-serif font-medium text-[#111111] underline decoration-[#111111]/40 underline-offset-2 hover:text-[#D92B2B]"
                              >
                                {project.title}
                              </Link>
                            )
                          })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#111111]/20 flex items-center justify-between">
                    <span className="mag-mono text-[10px] uppercase text-[#4A433C]">
                      {issue.volume} &bull; {issue.releaseDate}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        selectIssue(idx)
                        const el = document.getElementById('issue-rack-heading')
                        el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }}
                      className="mag-mono text-[11px] font-semibold uppercase text-[#D92B2B] hover:underline cursor-pointer"
                    >
                      Open Cover Spread &uarr;
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Latest Dispatches (Recent 10 Blog Posts) */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#111111] pb-1.5">
              <h3 className="mag-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#D92B2B]">
                RECENT DISPATCHES (LATEST 10 ARTICLES)
              </h3>
              <Link
                to="/blog"
                className="mag-mono text-xs font-semibold uppercase text-[#111111] hover:text-[#D92B2B] underline underline-offset-2"
              >
                Browse Full Archive &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 divide-y divide-[#111111]/15 md:divide-y-0">
              {recentPosts.map((post) => (
                <article
                  key={post.id}
                  className="py-3 border-b border-[#111111]/15 flex flex-col justify-between gap-1.5"
                >
                  <div className="flex items-center gap-2 mag-mono text-[11px] text-[#4A433C]">
                    <time dateTime={post.date}>{formatShortDate(post.date)}</time>
                    <span aria-hidden="true">&bull;</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h4 className="mag-serif text-base font-bold text-[#111111] leading-snug">
                    <Link
                      to="/$postId"
                      params={{ postId: post.id }}
                      className="hover:text-[#D92B2B] underline decoration-transparent hover:decoration-[#D92B2B] underline-offset-4 transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h4>
                  <p className="mag-serif text-xs text-[#4A433C] line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
