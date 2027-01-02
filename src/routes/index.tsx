import * as React from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import {
  LAB_DISCIPLINES,
  labLogEntries,
  type LabDiscipline,
  type LabStatus,
} from '~/data/labLog'
import { getAllPosts } from '~/data/posts'
import { getAllProjects } from '~/data/projects'
import { getAllSpeakingItems } from '~/data/speaking'
import { seo } from '~/utils/seo'
import { SITE_AUTHOR, SITE_NAME, SITE_SOCIALS, buildUrl } from '~/utils/site'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: (() => {
      const description =
        'Living Lab Notebook of Ruben Casas — Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger logging public MCP, AI agent, and developer tooling experiments.'
      return seo({
        title: 'Ruben Casas — Living Lab Notebook',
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
              jobTitle: 'Staff Engineer at Postman',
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
                'Public R&D lab notebook, technical essays, conference talks, and builds by Ruben Casas.',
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
  component: LivingLabNotebookHome,
})

const STATUS_CLASS: Record<LabStatus, string> = {
  SHIPPED: 'lab-stamp-shipped',
  'PUBLIC DEMO': 'lab-stamp-demo',
  SERIES: 'lab-stamp-series',
  'TALK RECORDING': 'lab-stamp-talk',
}

function LivingLabNotebookHome() {
  const [activeDiscipline, setActiveDiscipline] = React.useState<'All' | LabDiscipline>('All')

  const totalPosts = getAllPosts().length
  const totalSpeaking = getAllSpeakingItems().length
  const totalProjects = getAllProjects().length

  const disciplineCounts = React.useMemo(() => {
    const counts: Record<'All' | LabDiscipline, number> = {
      All: labLogEntries.length,
      'MCP & Events': 0,
      'Agent UI': 0,
      'AI Coding': 0,
      'Weekend Builds': 0,
    }
    for (const entry of labLogEntries) {
      counts[entry.discipline] += 1
    }
    return counts
  }, [])

  const filteredEntries =
    activeDiscipline === 'All'
      ? labLogEntries
      : labLogEntries.filter((entry) => entry.discipline === activeDiscipline)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-10">
      {/* 1. Archival Lab Masthead */}
      <section aria-labelledby="lab-masthead-heading" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 lab-mono text-[11px] uppercase tracking-[0.12em] text-[#556275]">
          <span className="inline-flex items-center gap-2">
            <span
              className="inline-block w-2 h-2 rounded-full bg-[#0F766E]"
              aria-hidden="true"
            />
            PUBLIC R&amp;D LEDGER · VOL. 2025–2027
          </span>
          <span>LONDON, UK · SPECIMENS {labLogEntries.length}</span>
        </div>

        <div className="lab-sheet lab-corner-ticks p-5 sm:p-7 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-6 lg:gap-8 items-start">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="lab-mono text-xs font-medium uppercase tracking-[0.1em] text-[#0F766E]">
                  Ruben Casas // @Infoxicador
                </span>
                <span className="lab-mono text-[11px] px-2 py-0.5 border border-[#D5DDD4] bg-[#F7F8F5] text-[#334155]">
                  Staff Engineer · Postman
                </span>
                <span className="lab-mono text-[11px] px-2 py-0.5 border border-[#D5DDD4] bg-[#F7F8F5] text-[#334155]">
                  Google Dev Expert
                </span>
              </div>

              <h1
                id="lab-masthead-heading"
                className="lab-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0F172A] leading-[1.08]"
              >
                Living Lab Notebook
              </h1>

              <p className="text-[0.975rem] sm:text-base text-[#334155] leading-relaxed max-w-2xl">
                Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger
                based in London, UK — building developer tooling, AI agents, and MCP apps. Every
                dated entry below links the working demo, stage talk, and written teardown behind
                each public experiment.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2 lab-mono text-xs">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0F172A] text-white! hover:bg-[#0F766E] transition-colors font-medium"
                >
                  About Ruben
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <a
                  href="https://x.com/Infoxicador"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lab-link-slate"
                >
                  X (@Infoxicador) &#8599;
                </a>
                <a
                  href="https://github.com/infoxicator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lab-link-slate"
                >
                  GitHub &#8599;
                </a>
                <a
                  href="https://www.youtube.com/rubencasas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lab-link-slate"
                >
                  YouTube &#8599;
                </a>
                <a
                  href="https://www.linkedin.com/in/ruben-casas-17100383/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lab-link-slate"
                >
                  LinkedIn &#8599;
                </a>
              </div>
            </div>

            {/* Bench Specimen Portrait + Live Counts */}
            <aside
              aria-label="Author bench specimen and archive counts"
              className="border border-[#D5DDD4] bg-[#F7F8F5] p-3 flex sm:flex-row lg:flex-col items-center sm:items-stretch gap-3.5"
            >
              <div className="flex items-center gap-3">
                <img
                  src="/profile.jpg"
                  alt="Ruben Casas"
                  width={64}
                  height={64}
                  className="w-16 h-16 object-cover border border-[#9AA7B2] shrink-0"
                />
                <div className="min-w-0">
                  <div className="lab-mono text-[10px] uppercase tracking-[0.12em] text-[#556275]">
                    BENCH LEAD
                  </div>
                  <div className="lab-display font-bold text-sm text-[#0F172A] truncate">
                    Ruben Casas
                  </div>
                  <div className="lab-mono text-[11px] text-[#0F766E]">
                    London, UK
                  </div>
                </div>
              </div>

              <dl className="grid grid-cols-3 gap-1.5 pt-2.5 sm:pt-0 lg:pt-2.5 sm:border-l lg:border-l-0 lg:border-t sm:pl-3.5 lg:pl-0 border-[#D5DDD4] flex-1">
                <div className="bg-white border border-[#D5DDD4] px-2 py-1.5 text-center">
                  <dt className="lab-mono text-[10px] uppercase text-[#556275]">Posts</dt>
                  <dd className="lab-mono text-sm font-semibold text-[#0F172A]">{totalPosts}</dd>
                </div>
                <div className="bg-white border border-[#D5DDD4] px-2 py-1.5 text-center">
                  <dt className="lab-mono text-[10px] uppercase text-[#556275]">Talks</dt>
                  <dd className="lab-mono text-sm font-semibold text-[#0F172A]">{totalSpeaking}</dd>
                </div>
                <div className="bg-white border border-[#D5DDD4] px-2 py-1.5 text-center">
                  <dt className="lab-mono text-[10px] uppercase text-[#556275]">Builds</dt>
                  <dd className="lab-mono text-sm font-semibold text-[#0F172A]">{totalProjects}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Pinned on the Bench — 10-Second Findability 3-Column Specimen Bar */}
      <section aria-labelledby="pinned-bench-heading" className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="pinned-bench-heading"
            className="lab-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0F172A]"
          >
            Pinned on the Bench
          </h2>
          <span className="lab-mono text-[11px] text-[#556275]">
            START HERE // BEST MCP POST · FEATURED TALK · FEATURED PROJECT
          </span>
        </div>

        <div className="lab-sheet grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D5DDD4]">
          {/* Specimen 01: Best MCP Post */}
          <article className="p-4 sm:p-5 flex flex-col justify-between gap-3 border-t-[3px] border-t-[#0F766E]">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="lab-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0F766E]">
                  01 // Best MCP Post
                </span>
                <span className="lab-mono text-[10px] text-[#556275]">2026-12-30 · 10 min</span>
              </div>
              <h3 className="lab-display text-base sm:text-[1.05rem] font-bold text-[#0F172A] leading-snug">
                <Link
                  to="/$postId"
                  params={{ postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027' }}
                  className="hover:text-[#0F766E] transition-colors"
                >
                  Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)
                </Link>
              </h3>
              <p className="text-xs sm:text-[0.8125rem] text-[#334155] leading-relaxed">
                Finale of the 3-part MCP Best Practices series covering MCP + CLI, Skills over MCP,
                MCP Events, and realtime multimodal agents.
              </p>
            </div>
            <div className="pt-2 border-t border-[#E6ECE5] flex flex-wrap items-center gap-x-3 gap-y-1 lab-mono text-[11px]">
              <Link
                to="/$postId"
                params={{ postId: 'mcp-isnt-dead-mcp-best-practices-are' }}
                className="lab-link-teal"
              >
                Part 1
              </Link>
              <Link
                to="/$postId"
                params={{ postId: 'mcp-won-now-what-designing-mcp-servers-in-2026' }}
                className="lab-link-teal"
              >
                Part 2
              </Link>
              <Link to="/blog" className="lab-link-slate ml-auto">
                All {totalPosts} posts &rarr;
              </Link>
            </div>
          </article>

          {/* Specimen 02: Featured Talk */}
          <article className="p-4 sm:p-5 flex flex-col justify-between gap-3 border-t-[3px] border-t-[#C2410C]">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="lab-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C2410C]">
                  02 // Featured Talk
                </span>
                <span className="lab-mono text-[10px] text-[#556275]">AI Engineer Europe</span>
              </div>
              <h3 className="lab-display text-base sm:text-[1.05rem] font-bold text-[#0F172A] leading-snug">
                <a
                  href="https://www.youtube.com/watch?v=hCMrEfPG2Yg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C2410C] transition-colors"
                >
                  Beyond Components: Designing Generative UI for MCP Apps &#8599;
                </a>
              </h3>
              <p className="text-xs sm:text-[0.8125rem] text-[#334155] leading-relaxed">
                Three ways to build agent UIs — static components, declarative layouts, and runtime
                model-authored interfaces inside sandboxed MCP Apps.
              </p>
            </div>
            <div className="pt-2 border-t border-[#E6ECE5] flex flex-wrap items-center gap-x-3 gap-y-1 lab-mono text-[11px]">
              <a
                href="https://agntconmcpconjapan26.sched.com/event/2QlDC/do-tools-still-matter-mcp-tool-design-in-the-age-of-code-mode-ruben-casas-postman"
                target="_blank"
                rel="noopener noreferrer"
                className="lab-link-copper"
              >
                MCPCon Japan &#8599;
              </a>
              <Link to="/speaking" className="lab-link-slate ml-auto">
                All {totalSpeaking} talks &rarr;
              </Link>
            </div>
          </article>

          {/* Specimen 03: Featured Project */}
          <article className="p-4 sm:p-5 flex flex-col justify-between gap-3 border-t-[3px] border-t-[#0F172A]">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="lab-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0F172A]">
                  03 // Featured Project
                </span>
                <span className="lab-mono text-[10px] text-[#556275]">MCP Events · WebGL</span>
              </div>
              <h3 className="lab-display text-base sm:text-[1.05rem] font-bold text-[#0F172A] leading-snug">
                <a
                  href="https://github.com/infoxicator/mcp-events-grand-prix"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0F766E] transition-colors"
                >
                  F1 Race Engineer (MCP Events) &#8599;
                </a>
              </h3>
              <p className="text-xs sm:text-[0.8125rem] text-[#334155] leading-relaxed">
                ChatGPT acts as a proactive Formula 1 pit-wall engineer over live telemetry events,
                paired with WebGL &amp; 3D relighting demos in{' '}
                <a
                  href="https://nb3-demos.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lab-link-teal font-medium"
                >
                  NB3 Lab
                </a>
                .
              </p>
            </div>
            <div className="pt-2 border-t border-[#E6ECE5] flex flex-wrap items-center gap-x-3 gap-y-1 lab-mono text-[11px]">
              <a
                href="https://nb3-demos.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="lab-link-teal"
              >
                NB3 Lab &#8599;
              </a>
              <a
                href="https://x.com/Infoxicador/status/2137943791659073595"
                target="_blank"
                rel="noopener noreferrer"
                className="lab-link-copper"
              >
                Live Voice &#8599;
              </a>
              <Link to="/projects" className="lab-link-slate ml-auto">
                All {totalProjects} builds &rarr;
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Chronological Dated Public R&D Log (12 Real Entries, LOG-012 -> LOG-001) */}
      <section aria-labelledby="rd-ledger-heading" className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="lab-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E] font-semibold">
              Chronological Bench Log · Reverse Order
            </div>
            <h2
              id="rd-ledger-heading"
              className="lab-display text-2xl sm:text-3xl font-bold text-[#0F172A]"
            >
              Public R&amp;D Ledger
            </h2>
            <p className="text-sm text-[#334155]">
              Twelve dated experiments linking each shipped project or public demo to the talk and
              essay behind it.
            </p>
          </div>

          <p
            aria-live="polite"
            className="lab-mono text-xs text-[#556275] bg-white border border-[#D5DDD4] px-3 py-1.5 self-start md:self-auto"
          >
            SHOWING <strong className="text-[#0F172A]">{filteredEntries.length}</strong> /{' '}
            {labLogEntries.length} SPECIMENS
          </p>
        </div>

        {/* Discipline Filter Controls */}
        <div
          role="group"
          aria-label="Filter lab log entries by discipline"
          className="flex flex-wrap items-center gap-2"
        >
          {LAB_DISCIPLINES.map((discipline) => {
            const isActive = activeDiscipline === discipline
            return (
              <button
                key={discipline}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveDiscipline(discipline)}
                className={`lab-mono text-xs px-3 py-2 border transition-colors inline-flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-white text-[#334155] border-[#D5DDD4] hover:border-[#0F766E] hover:text-[#0F766E]'
                }`}
              >
                <span>{discipline}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 ${
                    isActive
                      ? 'bg-[#0F766E] text-white'
                      : 'bg-[#F0F3EC] text-[#556275]'
                  }`}
                >
                  {disciplineCounts[discipline]}
                </span>
              </button>
            )
          })}
        </div>

        {/* Ledger Sheet */}
        <div className="lab-sheet overflow-hidden">
          {/* Desktop Column Calibration Header */}
          <div
            aria-hidden="true"
            className="hidden md:grid md:grid-cols-[196px_1fr] lg:grid-cols-[216px_1fr] border-b border-[#D5DDD4] bg-[#F0F3EC] lab-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#556275]"
          >
            <div className="px-5 py-2.5 border-r border-[#D5DDD4]">
              ISO Date / Specimen ID
            </div>
            <div className="px-6 py-2.5 flex items-center justify-between">
              <span>Observation &amp; Connected Triad (Project · Talk · Essay)</span>
              <span>Proof Plate</span>
            </div>
          </div>

          <ol className="divide-y divide-[#D5DDD4]">
            {filteredEntries.map((entry, index) => (
              <li
                key={entry.id}
                className="grid grid-cols-1 md:grid-cols-[196px_1fr] lg:grid-cols-[216px_1fr]"
              >
                {/* Left Margin Rail */}
                <div className="bg-[#F7F8F5]/80 md:border-r border-b md:border-b-0 border-[#D5DDD4] px-4 py-3.5 sm:px-5 md:py-5 flex flex-row md:flex-col flex-wrap md:flex-nowrap items-center md:items-start justify-between md:justify-start gap-2.5">
                  <div className="flex items-center md:flex-col md:items-start gap-2.5 md:gap-1">
                    <time
                      dateTime={entry.date}
                      className="lab-mono text-sm font-semibold text-[#0F172A] tracking-tight"
                    >
                      {entry.date}
                    </time>
                    <span className="lab-mono text-[11px] font-medium text-[#556275] px-1.5 py-0.5 bg-white border border-[#D5DDD4]">
                      {entry.id}
                    </span>
                  </div>

                  <div className="flex items-center md:flex-col md:items-start gap-2 md:pt-1">
                    <span className={`lab-stamp ${STATUS_CLASS[entry.status]}`}>
                      {entry.status}
                    </span>
                    <span className="lab-mono text-[11px] text-[#556275]">
                      {entry.discipline}
                    </span>
                  </div>
                </div>

                {/* Observation Body + Proof Thumbnail + Connected Triad */}
                <div className="p-4 sm:p-5 lg:p-6 flex flex-col gap-4 min-w-0">
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
                    <div className="flex-1 min-w-0 space-y-2">
                      <h3 className="lab-display text-lg sm:text-[1.2rem] font-bold text-[#0F172A] leading-snug">
                        {entry.title}
                      </h3>
                      <p className="text-sm sm:text-[0.9375rem] text-[#334155] leading-relaxed">
                        {entry.observation}
                      </p>
                    </div>

                    {entry.thumbnail && (
                      <figure className="w-full sm:w-40 lg:w-44 shrink-0 border border-[#D5DDD4] bg-[#F7F8F5] p-1">
                        <div className="aspect-[16/10] overflow-hidden bg-[#E9EEE7]">
                          <img
                            src={entry.thumbnail.src}
                            alt={entry.thumbnail.alt}
                            loading={index < 2 ? 'eager' : 'lazy'}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <figcaption className="lab-mono text-[10px] text-[#556275] pt-1 px-0.5 flex items-center justify-between">
                          <span>{entry.thumbnail.figure}</span>
                          <span>REF</span>
                        </figcaption>
                      </figure>
                    )}
                  </div>

                  {/* Connected Triad Strip */}
                  <div
                    aria-label={`Connected project, talk, and blog post for ${entry.id}`}
                    className="grid grid-cols-1 lg:grid-cols-3 border border-[#D5DDD4] bg-[#F7F8F5]/75 divide-y lg:divide-y-0 lg:divide-x divide-[#D5DDD4]"
                  >
                    {/* Triad 1: Project / Demo */}
                    <div className="p-3 space-y-1.5">
                      <div className="lab-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C2410C] flex items-center gap-1.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#C2410C]"
                          aria-hidden="true"
                        />
                        Project / Demo
                      </div>
                      <ul className="space-y-1">
                        {entry.projectLinks.map((item) => (
                          <li key={item.href} className="text-xs leading-snug">
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="lab-link-slate font-medium"
                            >
                              {item.label} <span aria-hidden="true">&#8599;</span>
                            </a>
                            {item.meta && (
                              <span className="lab-mono text-[10px] text-[#556275] ml-1.5">
                                ({item.meta})
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Triad 2: Talk / Podcast */}
                    <div className="p-3 space-y-1.5">
                      <div className="lab-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#334155] flex items-center gap-1.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#334155]"
                          aria-hidden="true"
                        />
                        Talk / Podcast
                      </div>
                      <div className="text-xs leading-snug">
                        <a
                          href={entry.talkLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="lab-link-slate font-medium"
                        >
                          {entry.talkLink.label} <span aria-hidden="true">&#8599;</span>
                        </a>
                        {entry.talkLink.meta && (
                          <div className="lab-mono text-[10px] text-[#556275] mt-0.5">
                            {entry.talkLink.meta}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Triad 3: Blog Post(s) */}
                    <div className="p-3 space-y-1.5">
                      <div className="lab-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0F766E] flex items-center gap-1.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#0F766E]"
                          aria-hidden="true"
                        />
                        Blog Post
                      </div>
                      <ul className="space-y-1">
                        {entry.postLinks.map((post) => (
                          <li key={post.slug} className="text-xs leading-snug">
                            <Link
                              to="/$postId"
                              params={{ postId: post.slug }}
                              className="lab-link-teal font-medium"
                            >
                              {post.label} <span aria-hidden="true">&rarr;</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Archive Footer Index */}
      <section aria-labelledby="archive-index-heading" className="space-y-2.5 pt-2">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="archive-index-heading"
            className="lab-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0F172A]"
          >
            Complete Archive Index
          </h2>
          <span className="lab-mono text-[11px] text-[#556275]">
            DIRECT ACCESS TO FULL CATALOGUES
          </span>
        </div>

        <nav
          aria-label="Full archive directory"
          className="lab-sheet grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        >
          <Link
            to="/blog"
            className="group p-4 sm:p-5 hover:bg-[#F7F8F5] transition-colors flex flex-col justify-between gap-2"
          >
            <span className="lab-mono text-[10px] uppercase tracking-[0.12em] text-[#0F766E]">
              01 // /blog
            </span>
            <div>
              <div className="lab-display text-base font-bold text-[#0F172A] group-hover:text-[#0F766E] transition-colors">
                All {totalPosts} Essays &rarr;
              </div>
              <p className="text-xs text-[#556275] mt-1">
                MCP architecture, AI coding, micro-frontends &amp; React engineering notes.
              </p>
            </div>
          </Link>

          <Link
            to="/speaking"
            className="group p-4 sm:p-5 hover:bg-[#F7F8F5] transition-colors flex flex-col justify-between gap-2 border-t sm:border-t-0 sm:border-l border-[#D5DDD4]"
          >
            <span className="lab-mono text-[10px] uppercase tracking-[0.12em] text-[#C2410C]">
              02 // /speaking
            </span>
            <div>
              <div className="lab-display text-base font-bold text-[#0F172A] group-hover:text-[#C2410C] transition-colors">
                All {totalSpeaking} Talks &amp; Podcasts &rarr;
              </div>
              <p className="text-xs text-[#556275] mt-1">
                Keynotes, conference recordings, meetups &amp; podcast conversations.
              </p>
            </div>
          </Link>

          <Link
            to="/projects"
            className="group p-4 sm:p-5 hover:bg-[#F7F8F5] transition-colors flex flex-col justify-between gap-2 border-t lg:border-t-0 lg:border-l border-[#D5DDD4]"
          >
            <span className="lab-mono text-[10px] uppercase tracking-[0.12em] text-[#0F172A]">
              03 // /projects
            </span>
            <div>
              <div className="lab-display text-base font-bold text-[#0F172A] group-hover:text-[#0F766E] transition-colors">
                All {totalProjects} Builds &rarr;
              </div>
              <p className="text-xs text-[#556275] mt-1">
                Postman MCP work, interactive demos, open source &amp; weekend experiments.
              </p>
            </div>
          </Link>

          <a
            href="/rss.xml"
            className="group p-4 sm:p-5 hover:bg-[#F7F8F5] transition-colors flex flex-col justify-between gap-2 border-t sm:border-l lg:border-t-0 border-[#D5DDD4]"
          >
            <span className="lab-mono text-[10px] uppercase tracking-[0.12em] text-[#C2410C]">
              04 // /rss.xml
            </span>
            <div>
              <div className="lab-display text-base font-bold text-[#0F172A] group-hover:text-[#C2410C] transition-colors">
                RSS Feed &#8599;
              </div>
              <p className="text-xs text-[#556275] mt-1">
                Subscribe directly in your feed reader for new lab notes and essays.
              </p>
            </div>
          </a>
        </nav>
      </section>
    </div>
  )
}
