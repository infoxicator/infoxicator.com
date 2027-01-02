import { Link, createFileRoute } from '@tanstack/react-router'
import { kaomojiPlates } from '~/data/kaomojiPlates'
import { getAllPosts, getPostById, type BlogPost } from '~/data/posts'
import { getAllProjects } from '~/data/projects'
import { getAllSpeakingItems, type SpeakingItem } from '~/data/speaking'
import { seo } from '~/utils/seo'
import { SITE_AUTHOR, SITE_NAME, SITE_SOCIALS, buildUrl } from '~/utils/site'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: (() => {
      const description =
        'Ruben Casas — Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger building developer tooling, AI agents, and MCP apps.'
      return seo({
        title: 'Ruben Casas — Monograph & Selected Works',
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
                'Ruben Casas — Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger building developer tooling, AI agents, and MCP apps.',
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

const MCP_SERIES_SLUGS = [
  'tool-calling-was-just-the-warm-up-mcp-in-2027',
  'mcp-won-now-what-designing-mcp-servers-in-2026',
  'mcp-isnt-dead-mcp-best-practices-are',
] as const

const FEATURED_SPEAKING_IDS = [
  'youtube-ai-engineer-europe-generative-ui-2026',
  'talk-mcpcon-japan-tool-design-code-mode-2026',
  'talk-apidays-london-tool-design-code-mode-2026',
  'youtube-agent-conf-future-of-ai-ui-2026',
  'podcast-epic-product-engineer-demos-feedback-loops-2026',
  'talk-cityjs-london-react-beyond-components-2026',
  'talk-the-future-of-mcp-apps-2026',
] as const

function formatShortDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function getSpeakingHref(item: SpeakingItem): string | undefined {
  if (item.youtubeId) {
    return `https://www.youtube.com/watch?v=${item.youtubeId}`
  }
  return item.url
}

function formatSpeakingType(type: SpeakingItem['type']): string {
  switch (type) {
    case 'youtube':
      return 'Recording'
    case 'podcast':
      return 'Podcast'
    case 'talk':
      return 'Talk'
    case 'meetup':
      return 'Meetup'
    case 'livestream':
      return 'Livestream'
  }
}

function Home() {
  const allPosts = getAllPosts()
  const allProjects = getAllProjects()
  const allSpeaking = getAllSpeakingItems()

  const mcpSeriesPosts = MCP_SERIES_SLUGS.map((slug) => getPostById(slug)).filter(
    (post): post is BlogPost => Boolean(post),
  )

  const recentOtherPosts = allPosts
    .filter((post) => !MCP_SERIES_SLUGS.includes(post.id as (typeof MCP_SERIES_SLUGS)[number]))
    .slice(0, 5)

  const speakingById = new Map(allSpeaking.map((item) => [item.id, item]))
  const selectedTalks = FEATURED_SPEAKING_IDS.map((id) => speakingById.get(id)).filter(
    (item): item is SpeakingItem => Boolean(item),
  )

  const featuredTalk = speakingById.get('youtube-ai-engineer-europe-generative-ui-2026')

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* 1. Gallery Title Plate */}
      <section aria-labelledby="monograph-title" className="space-y-10">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--mono-rule)] font-mono-plate text-[11px] uppercase tracking-[0.14em] text-[var(--mono-graphite)]">
            <span>Monograph No. 08 &middot; Selected Works &amp; Essays</span>
            <span>London, UK &middot; 2025–2027</span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-end pt-2">
            <div className="lg:col-span-7 space-y-3">
              <h1
                id="monograph-title"
                className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-[var(--mono-ink)]"
              >
                Ruben Casas
              </h1>
              <p className="font-mono-plate text-xs sm:text-[13px] tracking-[0.02em] text-[var(--mono-graphite)]">
                Staff Engineer at Postman &middot; Google Dev Expert &middot; Conference Speaker
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-[15px] leading-[1.65] text-[#2A2A27]">
                Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger
                based in South East England / London, UK — building developer tooling, AI agents,
                and MCP apps.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono-plate text-xs text-[var(--mono-graphite)]">
                <a
                  href="https://x.com/Infoxicador"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="monograph-link"
                >
                  @Infoxicador
                </a>
                <a
                  href="https://github.com/infoxicator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--mono-cobalt)]"
                >
                  GitHub
                </a>
                <a
                  href="https://www.youtube.com/rubencasas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--mono-cobalt)]"
                >
                  YouTube
                </a>
                <Link to="/about" className="hover:text-[var(--mono-cobalt)]">
                  About
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Exhibition Guide — 10-Second Findability Row */}
        <nav
          aria-label="Exhibition Guide"
          className="border-y border-[var(--mono-rule)] grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--mono-rule)]"
        >
          {/* Guide 01: Best MCP Post */}
          <div className="py-5 md:pr-6 space-y-2">
            <p className="font-mono-plate text-[11px] uppercase tracking-[0.14em] text-[var(--mono-graphite)]">
              01 &middot; Best MCP Post
            </p>
            <p className="text-[15px] font-medium leading-snug text-[var(--mono-ink)]">
              <Link
                to="/$postId"
                params={{ postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027' }}
                className="monograph-title-link"
              >
                Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)
              </Link>
            </p>
            <p className="font-mono-plate text-xs text-[var(--mono-graphite)] flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>Series:</span>
              <Link
                to="/$postId"
                params={{ postId: 'mcp-isnt-dead-mcp-best-practices-are' }}
                className="monograph-link"
              >
                Part 1
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                to="/$postId"
                params={{ postId: 'mcp-won-now-what-designing-mcp-servers-in-2026' }}
                className="monograph-link"
              >
                Part 2
              </Link>
              <span aria-hidden="true">/</span>
              <Link to="/blog" className="hover:text-[var(--mono-cobalt)]">
                All {allPosts.length} essays
              </Link>
            </p>
          </div>

          {/* Guide 02: Featured Talk */}
          <div className="py-5 md:px-6 space-y-2">
            <p className="font-mono-plate text-[11px] uppercase tracking-[0.14em] text-[var(--mono-graphite)]">
              02 &middot; Featured Talk
            </p>
            <p className="text-[15px] font-medium leading-snug text-[var(--mono-ink)]">
              <a
                href={
                  featuredTalk
                    ? getSpeakingHref(featuredTalk)
                    : 'https://www.youtube.com/watch?v=hCMrEfPG2Yg'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="monograph-title-link"
              >
                Beyond Components: Designing Generative UI for MCP Apps
              </a>
            </p>
            <p className="font-mono-plate text-xs text-[var(--mono-graphite)] flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>AI Engineer Europe 2026</span>
              <span aria-hidden="true">&middot;</span>
              <Link to="/speaking" className="monograph-link">
                All {allSpeaking.length} talks
              </Link>
            </p>
          </div>

          {/* Guide 03: Projects */}
          <div className="py-5 md:pl-6 space-y-2">
            <p className="font-mono-plate text-[11px] uppercase tracking-[0.14em] text-[var(--mono-graphite)]">
              03 &middot; Selected Works
            </p>
            <p className="text-[15px] font-medium leading-snug text-[var(--mono-ink)]">
              <a href="#plates" className="monograph-title-link">
                Plates I–VII: MCP Apps, Agents &amp; Visual Labs
              </a>
            </p>
            <p className="font-mono-plate text-xs text-[var(--mono-graphite)] flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>7 static text-art plates</span>
              <span aria-hidden="true">&middot;</span>
              <Link to="/projects" className="monograph-link">
                Full archive ({allProjects.length})
              </Link>
            </p>
          </div>
        </nav>
      </section>

      {/* 2. Original Static Text-Art & Kaomoji Plates */}
      <section id="plates" aria-labelledby="plates-heading" className="space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[var(--mono-rule)]">
          <div className="space-y-1">
            <p className="font-mono-plate text-[11px] uppercase tracking-[0.14em] text-[var(--mono-graphite)]">
              Catalogue of Works
            </p>
            <h2
              id="plates-heading"
              className="text-2xl sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--mono-ink)]"
            >
              Plates I–VII
            </h2>
          </div>

          {/* Pure HTML Anchor Index — works with zero JS */}
          <nav
            aria-label="Jump to plate"
            className="flex flex-wrap items-center gap-1.5 font-mono-plate text-xs"
          >
            <span className="text-[var(--mono-graphite)] mr-1">Index:</span>
            {kaomojiPlates.map((plate) => (
              <a
                key={plate.id}
                href={`#${plate.id}`}
                aria-label={`Plate ${plate.plateNumber}: ${plate.title}`}
                className="px-2 py-1 border border-[var(--mono-rule)] bg-[var(--mono-mat-inset)] text-[var(--mono-ink)] hover:border-[var(--mono-cobalt)] hover:text-[var(--mono-cobalt)]"
              >
                {plate.plateNumber}
              </a>
            ))}
          </nav>
        </div>

        <div className="divide-y divide-[var(--mono-rule)]">
          {kaomojiPlates.map((plate, index) => (
            <article
              key={plate.id}
              id={plate.id}
              className="py-10 sm:py-12 first:pt-2 scroll-mt-8 grid gap-8 lg:grid-cols-12 lg:items-center"
            >
              {/* Sculptural Static Text-Art Plate (purely decorative) */}
              <div
                className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                aria-hidden="true"
              >
                <div className="monograph-plate-frame">
                  <div className="px-4 py-2.5 flex items-center justify-between gap-3 font-mono-plate text-[10px] uppercase tracking-[0.14em] text-[var(--mono-graphite)]">
                    <span>
                      Plate {plate.romanNumeral} &middot; No. {plate.plateNumber}
                    </span>
                    <span className="truncate">{plate.medium}</span>
                  </div>
                  <div className="monograph-plate-well px-3.5 sm:px-6 py-6 sm:py-8 flex justify-center">
                    <pre className="scene-plate" aria-hidden="true">
                      {plate.art}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Museum Wall Label — accessible title link, metadata, tech & related links */}
              <div
                className={`lg:col-span-5 space-y-4 ${
                  index % 2 === 1 ? 'lg:order-1 lg:pr-4' : 'lg:pl-4'
                }`}
              >
                <div className="flex items-center justify-between gap-3 font-mono-plate text-[11px] uppercase tracking-[0.12em] text-[var(--mono-graphite)]">
                  <span>Plate {plate.plateNumber}</span>
                  <span>{plate.year}</span>
                </div>

                <h3 className="text-xl sm:text-[22px] font-semibold tracking-[-0.02em] leading-snug text-[var(--mono-ink)]">
                  <a
                    href={plate.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="monograph-title-link inline-flex items-baseline gap-1.5"
                  >
                    <span>{plate.title}</span>
                    <span
                      className="font-mono-plate text-sm text-[var(--mono-cobalt)]"
                      aria-hidden="true"
                    >
                      &#8599;
                    </span>
                  </a>
                </h3>

                <p className="text-[14.5px] leading-[1.68] text-[#333330]">{plate.description}</p>

                <ul
                  aria-label={`${plate.title} technologies`}
                  className="flex flex-wrap gap-1.5 pt-1"
                >
                  {plate.tech.map((item) => (
                    <li
                      key={item}
                      className="font-mono-plate text-[11px] px-2 py-0.5 border border-[var(--mono-rule)] bg-[var(--mono-mat-inset)] text-[var(--mono-graphite)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="pt-2 border-t border-[var(--mono-rule)] flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-plate text-xs">
                  {plate.relatedLinks.map((rel) =>
                    rel.internalPostId ? (
                      <Link
                        key={rel.label}
                        to="/$postId"
                        params={{ postId: rel.internalPostId }}
                        className="monograph-link"
                      >
                        {rel.label}
                      </Link>
                    ) : (
                      <a
                        key={rel.label}
                        href={rel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="monograph-link"
                      >
                        {rel.label}
                      </a>
                    ),
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="pt-4 border-t border-[var(--mono-rule)] flex items-center justify-between gap-4">
          <span className="font-mono-plate text-xs text-[var(--mono-graphite)]">
            Showing 7 featured plates from {allProjects.length} documented works
          </span>
          <Link to="/projects" className="font-mono-plate text-xs monograph-link">
            View full project archive &rarr;
          </Link>
        </div>
      </section>

      {/* 3. Writing & Talks Monograph Ledger */}
      <section aria-labelledby="ledger-heading" className="space-y-8">
        <div className="pb-4 border-b border-[var(--mono-rule)] flex flex-wrap items-baseline justify-between gap-2">
          <div className="space-y-1">
            <p className="font-mono-plate text-[11px] uppercase tracking-[0.14em] text-[var(--mono-graphite)]">
              Monograph Ledger
            </p>
            <h2
              id="ledger-heading"
              className="text-2xl sm:text-[26px] font-semibold tracking-[-0.02em] text-[var(--mono-ink)]"
            >
              Writing &amp; Talks
            </h2>
          </div>
          <span className="font-mono-plate text-xs text-[var(--mono-graphite)]">
            {allPosts.length} essays &middot; {allSpeaking.length} appearances
          </span>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
          {/* Left Column: Selected Writing */}
          <div className="space-y-6">
            <div className="flex items-baseline justify-between gap-3 pb-2.5 border-b border-[var(--mono-rule)]">
              <h3 className="font-mono-plate text-xs uppercase tracking-[0.14em] text-[var(--mono-ink)] font-medium">
                Selected Writing
              </h3>
              <Link to="/blog" className="font-mono-plate text-xs monograph-link">
                All {allPosts.length} essays &rarr;
              </Link>
            </div>

            {/* Highlighted 3-Part MCP Series */}
            <div className="p-4 sm:p-5 bg-[var(--mono-mat-inset)] border border-[var(--mono-rule)] space-y-3.5">
              <p className="font-mono-plate text-[11px] uppercase tracking-[0.14em] text-[var(--mono-cobalt)]">
                Featured Series &middot; MCP Best Practices (3 Parts)
              </p>
              <ol className="divide-y divide-[var(--mono-rule)]">
                {mcpSeriesPosts.map((post, idx) => (
                  <li key={post.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-center justify-between gap-2 font-mono-plate text-[11px] text-[var(--mono-graphite)]">
                      <span>Part {3 - idx}</span>
                      <span>
                        <time dateTime={post.date}>{formatShortDate(post.date)}</time> &middot;{' '}
                        {post.readingTime}
                      </span>
                    </div>
                    <Link
                      to="/$postId"
                      params={{ postId: post.id }}
                      className="block text-[15px] font-medium leading-snug monograph-title-link"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </div>

            {/* Recent Standalone Essays */}
            <ul className="divide-y divide-[var(--mono-rule)]">
              {recentOtherPosts.map((post) => (
                <li key={post.id} className="py-3.5 first:pt-0 space-y-1">
                  <div className="flex items-center justify-between gap-2 font-mono-plate text-[11px] text-[var(--mono-graphite)]">
                    <time dateTime={post.date}>{formatShortDate(post.date)}</time>
                    <span>{post.readingTime}</span>
                  </div>
                  <Link
                    to="/$postId"
                    params={{ postId: post.id }}
                    className="block text-[15px] font-medium leading-snug monograph-title-link"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Talks & Podcasts */}
          <div className="space-y-6">
            <div className="flex items-baseline justify-between gap-3 pb-2.5 border-b border-[var(--mono-rule)]">
              <h3 className="font-mono-plate text-xs uppercase tracking-[0.14em] text-[var(--mono-ink)] font-medium">
                Talks &amp; Conversations
              </h3>
              <Link to="/speaking" className="font-mono-plate text-xs monograph-link">
                All {allSpeaking.length} talks &rarr;
              </Link>
            </div>

            <ul className="divide-y divide-[var(--mono-rule)]">
              {selectedTalks.map((item) => {
                const href = getSpeakingHref(item)
                return (
                  <li key={item.id} className="py-3.5 first:pt-0 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-plate text-[11px] text-[var(--mono-graphite)]">
                      <span className="uppercase tracking-[0.08em]">
                        {formatSpeakingType(item.type)} &middot; {item.event}
                      </span>
                      <time dateTime={item.date}>{formatShortDate(item.date)}</time>
                    </div>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-[15px] font-medium leading-snug monograph-title-link"
                      >
                        {item.title}
                      </a>
                    ) : (
                      <p className="text-[15px] font-medium leading-snug text-[var(--mono-ink)]">
                        {item.title}
                      </p>
                    )}
                    {item.location && (
                      <p className="font-mono-plate text-[11px] text-[var(--mono-graphite)]">
                        {item.location}
                      </p>
                    )}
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
