import * as React from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import {
  OpticalDiscBadge,
  PaperclipMark,
  SoftwareBoxArtwork,
} from '~/components/SoftwareBoxArtwork'
import { getAllPosts, getPostById, getRecentPosts } from '~/data/posts'
import { projects } from '~/data/projects'
import { shopBoxEditions, type ShopBoxEdition } from '~/data/shopBoxes'
import { getAllSpeakingItems, type SpeakingItem } from '~/data/speaking'
import { seo } from '~/utils/seo'
import { SITE_AUTHOR, SITE_NAME, SITE_SOCIALS, buildUrl } from '~/utils/site'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: (() => {
      const description =
        'Small tools, MCP apps, talks, and writing by Ruben Casas — Staff Engineer at Postman, Google Dev Expert, and conference speaker.'
      return seo({
        title: 'Ruben Casas — Software Shop',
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
  component: SoftwareShopHome,
})

function getPrimaryDemoUrl(edition: ShopBoxEdition): string {
  return (
    edition.project.link ||
    edition.project.x ||
    edition.project.youtube ||
    edition.project.github ||
    '/projects'
  )
}

function getSpeakingHref(item: SpeakingItem): string | undefined {
  if (item.youtubeId) {
    return `https://www.youtube.com/watch?v=${item.youtubeId}`
  }
  return item.url
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function SoftwareShopHome() {
  const [selectedId, setSelectedId] = React.useState<string>(shopBoxEditions[0].projectId)
  const manualRef = React.useRef<HTMLElement | null>(null)

  const selectedIndex = Math.max(
    0,
    shopBoxEditions.findIndex((item) => item.projectId === selectedId)
  )
  const activeEdition = shopBoxEditions[selectedIndex] ?? shopBoxEditions[0]
  const relatedPost = getPostById(activeEdition.relatedPostId)

  const recentPosts = getRecentPosts(8)
  const totalPostsCount = getAllPosts().length
  const allSpeaking = getAllSpeakingItems()
  const recentSpeaking = allSpeaking.slice(0, 5)
  const featuredTalk =
    allSpeaking.find((item) => item.id === 'youtube-ai-engineer-europe-generative-ui-2026') ??
    allSpeaking[0]

  const bestMcpPart3 = getPostById('tool-calling-was-just-the-warm-up-mcp-in-2027')
  const bestMcpPart2 = getPostById('mcp-won-now-what-designing-mcp-servers-in-2026')
  const bestMcpPart1 = getPostById('mcp-isnt-dead-mcp-best-practices-are')

  function handleSelectBox(projectId: string, scrollOnSmallViewport = false) {
    setSelectedId(projectId)
    if (scrollOnSmallViewport && typeof window !== 'undefined' && window.innerWidth < 768) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      manualRef.current?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      })
    }
  }

  function handleStep(delta: number) {
    const nextIndex = (selectedIndex + delta + shopBoxEditions.length) % shopBoxEditions.length
    setSelectedId(shopBoxEditions[nextIndex].projectId)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14 sm:space-y-16">
      {/* =====================================================================
          1. SHOP COUNTER HEADER + 10-SECOND FINDABILITY ("COUNTER PICKS")
          ===================================================================== */}
      <section aria-labelledby="shop-heading" className="space-y-8">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-end border-b border-[#161616] pb-8">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 shop-font-mono text-[11px] uppercase tracking-[0.14em] px-2 py-0.5 bg-[#161616] text-[#FFFEFA]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E8542E]" aria-hidden="true" />
                OPEN COUNTER
              </span>
              <span className="shop-font-mono text-[11px] uppercase tracking-[0.14em] text-[#6C6960]">
                LONDON, UK · @INFOXICADOR
              </span>
            </div>

            <h1
              id="shop-heading"
              className="shop-font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#161616] leading-[1.06]"
            >
              Small tools, MCP apps, and experiments{' '}
              <span className="shop-font-hand font-semibold text-[#E8542E] text-4xl sm:text-6xl inline-block -rotate-1">
                by Ruben Casas.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#4A4842] max-w-2xl leading-relaxed">
              Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger —
              building developer tooling, AI agents, and interactive MCP apps. Pick a box off the
              shelf below to unfold its manual.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="flex items-center gap-3.5 bg-[#FFFEFA] border border-[#DDD9CE] p-3 w-full sm:w-auto">
              <img
                src="/profile.jpg"
                alt="Ruben Casas"
                width={56}
                height={56}
                className="w-14 h-14 object-cover border border-[#161616]/15 shrink-0"
              />
              <div className="min-w-0">
                <p className="shop-font-display font-bold text-sm text-[#161616] leading-tight">
                  Ruben Casas
                </p>
                <p className="shop-font-mono text-[11px] text-[#6C6960] mt-0.5">
                  Staff Engineer · Postman
                </p>
                <div className="flex items-center gap-3 mt-1.5 shop-font-mono text-[11px]">
                  <Link
                    to="/about"
                    className="underline decoration-[#E8542E] underline-offset-4 hover:text-[#E8542E]"
                  >
                    About
                  </Link>
                  <a
                    href="https://x.com/Infoxicador"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#6C6960] hover:text-[#161616]"
                  >
                    X
                  </a>
                  <a
                    href="https://github.com/infoxicator"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#6C6960] hover:text-[#161616]"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Counter Picks — 10-Second Findability Strip */}
        <div aria-label="Counter Picks — Quick Highlights">
          <div className="flex items-center justify-between mb-3">
            <p className="shop-font-mono text-[11px] uppercase tracking-[0.16em] text-[#6C6960]">
              COUNTER PICKS · START HERE
            </p>
            <a
              href="#catalogue-slip"
              className="shop-font-mono text-[11px] uppercase tracking-[0.1em] text-[#4A4842] hover:text-[#E8542E] underline underline-offset-4"
            >
              Skip to plain index &darr;
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {/* Pick 01: Best MCP Post + Series */}
            <article className="bg-[#FFFEFA] border border-[#DDD9CE] hover:border-[#161616] transition-colors p-4 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="shop-font-mono text-[10px] uppercase tracking-[0.14em] px-1.5 py-0.5 bg-[#E8542E] text-[#FFFEFA]">
                    01 · BEST MCP ESSAY
                  </span>
                  <span className="shop-font-mono text-[11px] text-[#6C6960]">
                    {bestMcpPart3?.readingTime ?? '10 min read'}
                  </span>
                </div>
                <h2 className="shop-font-display text-base font-bold leading-snug text-[#161616]">
                  <Link
                    to="/$postId"
                    params={{ postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027' }}
                    className="hover:text-[#E8542E] transition-colors"
                  >
                    {bestMcpPart3?.title ?? 'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)'}
                  </Link>
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 border-t border-[#EFECE3] shop-font-mono text-[11px]">
                <Link
                  to="/$postId"
                  params={{ postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027' }}
                  className="font-semibold text-[#E8542E] hover:underline"
                >
                  Read Part 3 &rarr;
                </Link>
                {bestMcpPart1 && (
                  <Link
                    to="/$postId"
                    params={{ postId: bestMcpPart1.id }}
                    className="text-[#6C6960] hover:text-[#161616] underline decoration-[#DDD9CE] underline-offset-2"
                  >
                    Part 1
                  </Link>
                )}
                {bestMcpPart2 && (
                  <Link
                    to="/$postId"
                    params={{ postId: bestMcpPart2.id }}
                    className="text-[#6C6960] hover:text-[#161616] underline decoration-[#DDD9CE] underline-offset-2"
                  >
                    Part 2
                  </Link>
                )}
              </div>
            </article>

            {/* Pick 02: Featured Talk */}
            <article className="bg-[#FFFEFA] border border-[#DDD9CE] hover:border-[#161616] transition-colors p-4 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="shop-font-mono text-[10px] uppercase tracking-[0.14em] px-1.5 py-0.5 bg-[#2347E0] text-[#FFFEFA]">
                    02 · FEATURED TALK
                  </span>
                  <span className="shop-font-mono text-[11px] text-[#6C6960]">
                    AI Engineer EU &rsquo;26
                  </span>
                </div>
                <h2 className="shop-font-display text-base font-bold leading-snug text-[#161616]">
                  <a
                    href={
                      featuredTalk?.youtubeId
                        ? `https://www.youtube.com/watch?v=${featuredTalk.youtubeId}`
                        : '/speaking'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2347E0] transition-colors"
                  >
                    {featuredTalk?.title ??
                      'Beyond Components: Designing Generative UI for MCP Apps'}
                  </a>
                </h2>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EFECE3] shop-font-mono text-[11px]">
                <a
                  href={`https://www.youtube.com/watch?v=${featuredTalk?.youtubeId ?? 'hCMrEfPG2Yg'}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#2347E0] hover:underline"
                >
                  Watch recording &nearr;
                </a>
                <Link
                  to="/speaking"
                  className="text-[#6C6960] hover:text-[#161616] underline decoration-[#DDD9CE] underline-offset-2"
                >
                  All {allSpeaking.length} talks &rarr;
                </Link>
              </div>
            </article>

            {/* Pick 03: Full Inventory */}
            <article className="bg-[#FFFEFA] border border-[#DDD9CE] hover:border-[#161616] transition-colors p-4 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="shop-font-mono text-[10px] uppercase tracking-[0.14em] px-1.5 py-0.5 bg-[#161616] text-[#FFFEFA]">
                    03 · FULL INVENTORY
                  </span>
                  <span className="shop-font-mono text-[11px] text-[#6C6960]">
                    {projects.length} shipped
                  </span>
                </div>
                <h2 className="shop-font-display text-base font-bold leading-snug text-[#161616]">
                  <Link to="/projects" className="hover:text-[#E8542E] transition-colors">
                    8 Boxed Editions on the Shelf &amp; {projects.length} Total Builds
                  </Link>
                </h2>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EFECE3] shop-font-mono text-[11px]">
                <a
                  href="#software-shelf"
                  className="font-semibold text-[#161616] hover:text-[#E8542E] hover:underline"
                >
                  Inspect boxes &darr;
                </a>
                <Link
                  to="/projects"
                  className="text-[#6C6960] hover:text-[#161616] underline decoration-[#DDD9CE] underline-offset-2"
                >
                  Full inventory &rarr;
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. THE BOXED SOFTWARE SHELF (8 PHYSICAL STANDING BOXES)
          ===================================================================== */}
      <section id="software-shelf" aria-labelledby="shelf-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="shop-font-mono text-[11px] uppercase tracking-[0.16em] text-[#6C6960]">
              DISPLAY SHELF · EDITION 01–08
            </p>
            <h2
              id="shelf-heading"
              className="shop-font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#161616]"
            >
              Boxed Software Collection
            </h2>
          </div>
          <p className="shop-font-mono text-xs text-[#6C6960]">
            Select any box to open its one-page manual on the counter below.
          </p>
        </div>

        <noscript>
          <p className="bg-[#FFFEFA] border border-[#161616] px-4 py-3 text-sm text-[#161616]">
            JavaScript is disabled. Every boxed project link and related essay is listed directly in
            the{' '}
            <a href="#catalogue-slip" className="underline font-semibold text-[#E8542E]">
              Catalogue &amp; Writing Slip
            </a>{' '}
            below.
          </p>
        </noscript>

        {/* Tactile studio shelf container */}
        <div className="shop-shelf-surface p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
            {shopBoxEditions.map((edition) => {
              const isSelected = edition.projectId === activeEdition.projectId
              return (
                <div key={edition.projectId} className="relative max-w-[260px] mx-auto w-full min-[440px]:max-w-none">
                  <button
                    type="button"
                    data-selected={isSelected ? 'true' : 'false'}
                    aria-pressed={isSelected}
                    aria-controls="unboxed-counter"
                    onClick={() => handleSelectBox(edition.projectId, true)}
                    className="shop-box-button group"
                    style={
                      {
                        '--box-pigment': edition.pigment,
                        '--box-spine': edition.spineColor,
                        '--box-ink': edition.inkColor,
                      } as React.CSSProperties
                    }
                  >
                    {/* Peeking paper insert */}
                    {edition.insertLabel && (
                      <span className="shop-box-insert" aria-hidden="true">
                        <span className="shop-font-mono text-[8.5px] tracking-[0.12em] text-[#6C6960] uppercase">
                          {edition.insertLabel}
                        </span>
                        <span className="shop-font-mono text-[8.5px] text-[#161616] font-semibold">
                          {edition.modelNo}
                        </span>
                      </span>
                    )}

                    {/* Optional bent-wire paperclip */}
                    {edition.hasPaperclip && (
                      <span className="shop-box-paperclip">
                        <PaperclipMark />
                      </span>
                    )}

                    {/* Standing 3D cardboard box front + right spine */}
                    <span className="shop-box-body">
                      {/* 3D Side Spine */}
                      <span className="shop-box-spine" aria-hidden="true">
                        <span className="shop-box-spine-label">
                          {edition.modelNo} · {edition.project.year}
                        </span>
                      </span>

                      {/* Box Top Header Strip */}
                      <span className="flex items-center justify-between gap-2 border-b border-current/20 pb-1.5">
                        <span className="shop-font-mono text-[10px] font-semibold tracking-[0.14em] uppercase opacity-90">
                          {edition.modelNo}
                        </span>
                        <span className="shop-font-mono text-[9.5px] tracking-[0.12em] uppercase opacity-80">
                          {edition.project.year}
                        </span>
                      </span>

                      {/* Bauhaus / Op-Art Cover Artwork */}
                      <span className="my-2 block aspect-[3/2] w-full">
                        <SoftwareBoxArtwork
                          motif={edition.motif}
                          inkColor={edition.inkColor}
                          accentColor={edition.accentColor}
                        />
                      </span>

                      {/* Box Title + Platform Mark */}
                      <span className="space-y-1.5 block">
                        <span className="block shop-font-display text-lg font-extrabold leading-tight tracking-tight">
                          {edition.shortTitle}
                        </span>
                        <span className="block text-[11.5px] leading-snug opacity-85 line-clamp-2">
                          {edition.subtitle}
                        </span>
                        <span className="flex items-center justify-between gap-2 pt-2 border-t border-current/20">
                          <span className="shop-font-mono text-[9px] uppercase tracking-[0.11em] opacity-85 truncate">
                            {edition.platformMark}
                          </span>
                          <span
                            className="shop-font-mono text-[9px] uppercase tracking-[0.1em] px-1.5 py-0.5 shrink-0"
                            style={{
                              backgroundColor: isSelected ? edition.inkColor : 'transparent',
                              color: isSelected ? edition.pigment : edition.inkColor,
                              border: `1px solid ${edition.inkColor}`,
                            }}
                          >
                            {isSelected ? 'OPEN' : 'UNBOX'}
                          </span>
                        </span>
                      </span>
                    </span>

                    {/* Tabletop contact shadow */}
                    <span className="shop-box-shadow" aria-hidden="true" />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. INLINE UNBOXING & ONE-PAGE PAPER MANUAL
          ===================================================================== */}
      <section
        id="unboxed-counter"
        ref={manualRef}
        aria-labelledby="manual-title"
        aria-live="polite"
        className="space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="w-3 h-3 inline-block shrink-0"
              style={{ backgroundColor: activeEdition.pigment }}
              aria-hidden="true"
            />
            <p className="shop-font-mono text-[11px] uppercase tracking-[0.16em] text-[#161616] font-semibold">
              UNBOXED ON THE COUNTER · {activeEdition.modelNo} OF 08
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              className="shop-font-mono text-xs px-3 py-1.5 bg-[#FFFEFA] border border-[#DDD9CE] hover:border-[#161616] text-[#161616] transition-colors cursor-pointer"
              aria-label="Open previous software box"
            >
              &larr; Prev
            </button>
            <span className="shop-font-mono text-xs text-[#6C6960] px-1 tabular-nums">
              {String(selectedIndex + 1).padStart(2, '0')} / {String(shopBoxEditions.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => handleStep(1)}
              className="shop-font-mono text-xs px-3 py-1.5 bg-[#FFFEFA] border border-[#DDD9CE] hover:border-[#161616] text-[#161616] transition-colors cursor-pointer"
              aria-label="Open next software box"
            >
              Next &rarr;
            </button>
          </div>
        </div>

        {/* Folded One-Page Paper Manual */}
        <article className="shop-manual-sheet p-5 sm:p-8 lg:p-10">
          {/* Top Manual Header Strip + Optical Disc */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-6 border-b border-[#161616]">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 shop-font-mono text-[11px] uppercase tracking-[0.14em]">
                <span
                  className="px-2 py-0.5 font-semibold"
                  style={{
                    backgroundColor: activeEdition.pigment,
                    color: activeEdition.inkColor,
                  }}
                >
                  MODEL {activeEdition.modelNo}
                </span>
                <span className="text-[#6C6960]">{activeEdition.editionTag}</span>
                <span aria-hidden="true" className="text-[#BDB8AA]">
                  /
                </span>
                <span className="text-[#6C6960]">{activeEdition.project.year}</span>
              </div>

              <h3
                id="manual-title"
                className="shop-font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#161616]"
              >
                {activeEdition.project.title}
              </h3>

              <p className="shop-font-mono text-xs text-[#6C6960]">
                OPERATING MANUAL &amp; TECHNICAL SHEET · RUBEN CASAS STUDIO
              </p>
            </div>

            {/* Optical Disc Badge (rotates gently on hover when motion is allowed) */}
            <div className="shop-manual-disc-trigger flex items-center gap-3 self-start sm:self-center bg-[#F7F6F1] border border-[#DDD9CE] px-3 py-2">
              <OpticalDiscBadge
                modelNo={activeEdition.modelNo}
                shortTitle={activeEdition.shortTitle}
                pigment={activeEdition.pigment}
                accentColor={activeEdition.accentColor}
              />
              <div className="shop-font-mono text-[10px] uppercase tracking-[0.12em] text-[#6C6960] space-y-1">
                <p className="text-[#161616] font-semibold">DISC {activeEdition.modelNo}</p>
                <p>{activeEdition.platformMark}</p>
                <p className="text-[9px] text-[#6C6960]">HOVER TO INSPECT</p>
              </div>
            </div>
          </div>

          {/* Two-Column Unfolded Spread */}
          <div className="relative z-10 grid lg:grid-cols-12 gap-8 pt-6 sm:pt-8">
            {/* Left Fold: Real Screenshot Plate + Direct Action Buttons + Related Essay */}
            <div className="lg:col-span-5 space-y-5">
              {activeEdition.project.image && (
                <figure className="space-y-2">
                  <div className="relative border border-[#161616]/20 bg-[#EFECE3] p-1.5">
                    <div className="aspect-video overflow-hidden bg-[#161616]">
                      <img
                        src={activeEdition.project.image}
                        alt={`Screenshot of ${activeEdition.project.title}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <figcaption className="flex items-center justify-between shop-font-mono text-[10px] uppercase tracking-[0.12em] text-[#6C6960]">
                    <span>FIG. {activeEdition.modelNo} — LIVE CAPTURE</span>
                    <span>{activeEdition.project.year}</span>
                  </figcaption>
                </figure>
              )}

              {/* Working Try / Demo / Source Links */}
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={getPrimaryDemoUrl(activeEdition)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 shop-font-mono text-xs uppercase tracking-[0.1em] font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: activeEdition.pigment,
                    color: activeEdition.inkColor,
                  }}
                >
                  {activeEdition.primaryActionLabel}
                  <span aria-hidden="true">&nearr;</span>
                </a>

                {activeEdition.project.github && (
                  <a
                    href={activeEdition.project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 shop-font-mono text-xs uppercase tracking-[0.08em] border border-[#161616] text-[#161616] bg-[#FFFEFA] hover:bg-[#161616] hover:text-[#FFFEFA] transition-colors"
                  >
                    GitHub Repo &nearr;
                  </a>
                )}

                {activeEdition.project.youtube && (
                  <a
                    href={activeEdition.project.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 shop-font-mono text-xs uppercase tracking-[0.08em] border border-[#DDD9CE] text-[#161616] bg-[#F7F6F1] hover:border-[#161616] transition-colors"
                  >
                    YouTube Demo &nearr;
                  </a>
                )}

                {activeEdition.project.x &&
                  activeEdition.project.x !== getPrimaryDemoUrl(activeEdition) && (
                    <a
                      href={activeEdition.project.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 shop-font-mono text-xs uppercase tracking-[0.08em] border border-[#DDD9CE] text-[#161616] bg-[#F7F6F1] hover:border-[#161616] transition-colors"
                    >
                      Demo Post on X &nearr;
                    </a>
                  )}
              </div>

              {/* Related Post Paper Slip */}
              {relatedPost && (
                <div className="bg-[#F7F6F1] border border-dashed border-[#B7B2A3] p-4 space-y-1.5">
                  <p className="shop-font-mono text-[10px] uppercase tracking-[0.14em] text-[#6C6960]">
                    COMPANION ESSAY · READ THE WRITE-UP
                  </p>
                  <Link
                    to="/$postId"
                    params={{ postId: relatedPost.id }}
                    className="block shop-font-display font-bold text-base text-[#161616] hover:text-[#E8542E] transition-colors leading-snug"
                  >
                    {relatedPost.title} &rarr;
                  </Link>
                  <p className="text-xs text-[#4A4842]">{activeEdition.relatedPostNote}</p>
                  <p className="shop-font-mono text-[10.5px] text-[#6C6960] pt-1">
                    {formatDate(relatedPost.date)} · {relatedPost.readingTime}
                  </p>
                </div>
              )}
            </div>

            {/* Right Fold: Concise One-Page Manual Sections */}
            <div className="lg:col-span-7 lg:pl-6 space-y-6">
              <div className="space-y-2">
                <h4 className="shop-font-mono text-xs uppercase tracking-[0.15em] text-[#161616] font-semibold flex items-center gap-2">
                  <span className="text-[#E8542E]">01</span>
                  <span>WHAT&rsquo;S INSIDE</span>
                </h4>
                <p className="text-[15px] leading-relaxed text-[#2C2B27]">
                  {activeEdition.whatsInside}
                </p>
              </div>

              <div className="space-y-2 pt-5 border-t border-[#EFECE3]">
                <h4 className="shop-font-mono text-xs uppercase tracking-[0.15em] text-[#161616] font-semibold flex items-center gap-2">
                  <span className="text-[#E8542E]">02</span>
                  <span>HOW IT WORKS</span>
                </h4>
                <p className="text-[15px] leading-relaxed text-[#2C2B27]">
                  {activeEdition.howItWorks}
                </p>
              </div>

              <div className="space-y-3 pt-5 border-t border-[#EFECE3]">
                <h4 className="shop-font-mono text-xs uppercase tracking-[0.15em] text-[#161616] font-semibold flex items-center gap-2">
                  <span className="text-[#E8542E]">03</span>
                  <span>TECH SPECS</span>
                </h4>

                <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm bg-[#F7F6F1] border border-[#E5E1D6] p-4">
                  <div>
                    <dt className="shop-font-mono text-[10px] uppercase tracking-[0.12em] text-[#6C6960]">
                      Model / Release
                    </dt>
                    <dd className="shop-font-mono text-xs text-[#161616] font-medium mt-0.5">
                      {activeEdition.modelNo} · {activeEdition.project.year}
                    </dd>
                  </div>
                  <div>
                    <dt className="shop-font-mono text-[10px] uppercase tracking-[0.12em] text-[#6C6960]">
                      Format
                    </dt>
                    <dd className="shop-font-mono text-xs text-[#161616] font-medium mt-0.5">
                      {activeEdition.platformMark}
                    </dd>
                  </div>
                  <div className="sm:col-span-2 pt-2 border-t border-[#E5E1D6]">
                    <dt className="shop-font-mono text-[10px] uppercase tracking-[0.12em] text-[#6C6960] mb-2">
                      Stack Components
                    </dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {activeEdition.project.tech.map((techItem) => (
                        <span
                          key={techItem}
                          className="shop-font-mono text-[11px] px-2 py-0.5 bg-[#FFFEFA] border border-[#D6D1C4] text-[#161616]"
                        >
                          {techItem}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* =====================================================================
          4. PLAIN LIST / NO-JS FALLBACK: "CATALOGUE & WRITING SLIP"
          ===================================================================== */}
      <section
        id="catalogue-slip"
        aria-labelledby="catalogue-heading"
        className="bg-[#FFFEFA] border border-[#DDD9CE] p-5 sm:p-8 lg:p-10 space-y-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b-2 border-[#161616]">
          <div>
            <p className="shop-font-mono text-[11px] uppercase tracking-[0.16em] text-[#6C6960]">
              PLAIN INDEX · COMPLETE LINKS
            </p>
            <h2
              id="catalogue-heading"
              className="shop-font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#161616]"
            >
              Catalogue &amp; Writing Slip
            </h2>
          </div>
          <p className="shop-font-mono text-xs text-[#6C6960]">
            Direct accessible links to essays, talks, and every boxed project.
          </p>
        </div>

        {/* Writing + Speaking Two-Column Ledger */}
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Recent Writing */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between border-b border-[#DDD9CE] pb-2">
              <h3 className="shop-font-mono text-xs uppercase tracking-[0.14em] font-semibold text-[#161616]">
                Recent Writing ({totalPostsCount} Essays)
              </h3>
              <Link
                to="/blog"
                className="shop-font-mono text-xs text-[#E8542E] hover:underline"
              >
                All posts &rarr;
              </Link>
            </div>

            <ol className="divide-y divide-[#EFECE3]">
              {recentPosts.map((post, idx) => (
                <li key={post.id} className="py-3 first:pt-1">
                  <Link
                    to="/$postId"
                    params={{ postId: post.id }}
                    className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="shop-font-mono text-[11px] text-[#6C6960] shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-medium text-[#161616] group-hover:text-[#E8542E] transition-colors leading-snug">
                        {post.title}
                      </span>
                    </div>
                    <span className="shop-font-mono text-[11px] text-[#6C6960] shrink-0 pl-7 sm:pl-0">
                      <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>

          {/* Talks & Podcasts */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#DDD9CE] pb-2">
              <h3 className="shop-font-mono text-xs uppercase tracking-[0.14em] font-semibold text-[#161616]">
                Talks &amp; Podcasts ({allSpeaking.length})
              </h3>
              <Link
                to="/speaking"
                className="shop-font-mono text-xs text-[#2347E0] hover:underline"
              >
                All speaking &rarr;
              </Link>
            </div>

            <ul className="divide-y divide-[#EFECE3]">
              {recentSpeaking.map((item) => {
                const href = getSpeakingHref(item)
                return (
                  <li key={item.id} className="py-3 first:pt-1 space-y-1">
                    <div className="flex items-center justify-between gap-2 shop-font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#6C6960]">
                      <span>{item.event}</span>
                      <time dateTime={item.date}>{formatDate(item.date)}</time>
                    </div>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block font-medium text-sm text-[#161616] hover:text-[#2347E0] transition-colors leading-snug"
                      >
                        {item.title} &nearr;
                      </a>
                    ) : (
                      <Link
                        to="/speaking"
                        className="block font-medium text-sm text-[#161616] hover:text-[#2347E0] transition-colors leading-snug"
                      >
                        {item.title}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        {/* Complete Plain-Link Boxed Software Index (No-JS & Screen-Reader Friendly) */}
        <div className="space-y-4 pt-4 border-t border-[#DDD9CE]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="shop-font-mono text-xs uppercase tracking-[0.14em] font-semibold text-[#161616]">
              Shelf Manifest — All 8 Boxed Editions
            </h3>
            <Link
              to="/projects"
              className="shop-font-mono text-xs text-[#161616] underline decoration-[#E8542E] underline-offset-4 hover:text-[#E8542E]"
            >
              Browse full {projects.length}-project inventory &rarr;
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#161616] shop-font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6C6960]">
                  <th className="py-2 pr-3 font-medium">Model</th>
                  <th className="py-2 pr-4 font-medium">Edition</th>
                  <th className="py-2 pr-4 font-medium hidden md:table-cell">Stack</th>
                  <th className="py-2 font-medium text-right">Links</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE3] text-sm">
                {shopBoxEditions.map((edition) => {
                  const demoUrl = getPrimaryDemoUrl(edition)
                  return (
                    <tr key={edition.projectId} className="hover:bg-[#F7F6F1]/70">
                      <td className="py-3 pr-3 shop-font-mono text-xs text-[#6C6960] whitespace-nowrap">
                        <span
                          className="inline-block w-2 h-2 mr-2 align-middle"
                          style={{ backgroundColor: edition.pigment }}
                          aria-hidden="true"
                        />
                        {edition.modelNo}
                      </td>
                      <td className="py-3 pr-4">
                        <a
                          href={demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#161616] hover:text-[#E8542E] transition-colors"
                        >
                          {edition.shortTitle}
                        </a>
                        <span className="block text-xs text-[#6C6960]">{edition.subtitle}</span>
                      </td>
                      <td className="py-3 pr-4 hidden md:table-cell shop-font-mono text-xs text-[#4A4842]">
                        {edition.project.tech.join(' · ')}
                      </td>
                      <td className="py-3 text-right whitespace-nowrap shop-font-mono text-xs space-x-3">
                        <a
                          href={demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#161616] hover:text-[#E8542E] underline underline-offset-4"
                        >
                          Try &nearr;
                        </a>
                        {edition.project.github && (
                          <a
                            href={edition.project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#6C6960] hover:text-[#161616]"
                          >
                            Code
                          </a>
                        )}
                        <Link
                          to="/$postId"
                          params={{ postId: edition.relatedPostId }}
                          className="text-[#6C6960] hover:text-[#E8542E]"
                        >
                          Essay
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}
