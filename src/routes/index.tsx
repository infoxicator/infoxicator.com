import { Link, createFileRoute } from '@tanstack/react-router'
import {
  FrenchKnot,
  PlainArchiveLedger,
  StitchedThreadExplorer,
} from '~/components/StitchedSampler'
import { getAllPosts } from '~/data/posts'
import { getAllProjects, getProjectById } from '~/data/projects'
import { getAllSpeakingItems } from '~/data/speaking'
import { getResolvedThreads } from '~/data/threads'
import { seo } from '~/utils/seo'
import { SITE_AUTHOR, SITE_NAME, SITE_SOCIALS, buildUrl } from '~/utils/site'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: (() => {
      const description =
        'Personal blog and portfolio of Ruben Casas — Staff Engineer at Postman, Google Dev Expert, conference speaker, and tech blogger.'
      return seo({
        title: 'Ruben Casas — Stitched Ideas | infoxicator.com',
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

function Home() {
  const allPosts = getAllPosts()
  const allSpeaking = getAllSpeakingItems()
  const allProjects = getAllProjects()
  const threads = getResolvedThreads()

  const featuredMcpPost = allPosts.find(
    (p) => p.id === 'tool-calling-was-just-the-warm-up-mcp-in-2027'
  )
  const featuredTalk = allSpeaking.find(
    (item) => item.id === 'youtube-ai-engineer-europe-generative-ui-2026'
  )
  const featuredProject = getProjectById('f1-race-engineer')

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
      {/* 1. Tactile Stitched Masthead + 10-Second Findability ("First Stitch") */}
      <section aria-labelledby="masthead-heading" className="space-y-6">
        <div className="stitched-swatch rounded-2xl p-6 sm:p-8 relative overflow-hidden">
          {/* Cobalt embroidered running-stitch top hem */}
          <div
            className="stitch-rule-cobalt absolute top-0 left-0 right-0"
            aria-hidden="true"
          />

          <div className="flex flex-col md:flex-row md:items-center gap-6 sm:gap-8">
            {/* Embroidered Hoop Portrait */}
            <div className="shrink-0 relative w-24 h-24 sm:w-28 sm:h-28">
              <svg
                viewBox="0 0 120 120"
                className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] stitch-thread-svg"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="55"
                  stroke="#3B6FA8"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />
                <circle cx="99" cy="21" r="4" fill="#D64045" />
              </svg>
              <img
                src="/profile.jpg"
                alt="Ruben Casas"
                className="w-full h-full rounded-full object-cover border-2 border-[#FAF7F0] shadow-xs"
              />
            </div>

            {/* Bio & Identity */}
            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5 stitched-mono text-xs text-[#655D50]">
                <span className="inline-flex items-center gap-1.5 text-[#234973] font-medium uppercase tracking-[0.12em]">
                  <FrenchKnot color="#D64045" size={9} />
                  Sampler Edition
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>London, UK</span>
                <span aria-hidden="true">&middot;</span>
                <span>@Infoxicador</span>
              </div>

              <h1
                id="masthead-heading"
                className="text-3xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-tight leading-[1.1] text-[#23201B]"
              >
                Ruben Casas
              </h1>

              <p className="text-base sm:text-lg text-[#4B453B] leading-relaxed max-w-2xl">
                Staff Engineer at Postman, Google Dev Expert, conference speaker,
                and tech blogger — building developer tooling, AI agents, and MCP
                apps.
              </p>

              {/* Quick Catalog Counters & Socials */}
              <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 stitched-mono text-xs text-[#655D50]">
                <span>
                  <strong className="text-[#23201B] font-medium">
                    {allPosts.length}
                  </strong>{' '}
                  essays stitched into{' '}
                  <strong className="text-[#23201B] font-medium">5</strong>{' '}
                  threads
                </span>
                <span aria-hidden="true">&middot;</span>
                <Link
                  to="/about"
                  className="text-[#234973] hover:underline underline-offset-4"
                >
                  About Ruben &rarr;
                </Link>
                <a
                  href="https://x.com/Infoxicador"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#234973] hover:underline underline-offset-4"
                >
                  X ↗
                </a>
                <a
                  href="https://github.com/infoxicator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#234973] hover:underline underline-offset-4"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.youtube.com/rubencasas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#234973] hover:underline underline-offset-4"
                >
                  YouTube ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Immediate "First Stitch" 10-Second Findability Bar */}
        <div aria-labelledby="first-stitch-heading" className="space-y-3">
          <div className="flex items-center justify-between gap-2 px-1">
            <h2
              id="first-stitch-heading"
              className="stitched-mono text-xs uppercase tracking-[0.14em] text-[#655D50] flex items-center gap-2"
            >
              <FrenchKnot color="#3B6FA8" size={9} />
              First Stitch · Start Here
            </h2>
            <a
              href="#thread-sampler"
              className="stitched-mono text-xs text-[#234973] hover:underline underline-offset-4"
            >
              Jump to all 5 threads &darr;
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Quick Pick 1: Best MCP Post */}
            <article className="stitched-swatch rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3 border-t-2 border-t-[#3B6FA8]">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 stitched-mono text-[11px]">
                  <span className="uppercase tracking-wider font-medium text-[#234973] flex items-center gap-1.5">
                    <FrenchKnot color="#3B6FA8" size={9} />
                    Best MCP Essay
                  </span>
                  <span className="text-[#655D50]">
                    {featuredMcpPost?.readingTime ?? '10 min read'}
                  </span>
                </div>
                <h3 className="text-lg font-medium leading-snug text-[#23201B]">
                  <Link
                    to="/$postId"
                    params={{
                      postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
                    }}
                    className="hover:text-[#234973] hover:underline underline-offset-4"
                  >
                    {featuredMcpPost?.title ??
                      'Tool Calling Was Just the Warm-Up: MCP in 2027 (Part 3)'}
                  </Link>
                </h3>
                <p className="text-sm text-[#4B453B] line-clamp-2">
                  Part 3 of the MCP Best Practices series on MCP Apps, MCP
                  Events, and where the protocol goes next.
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-dashed border-[#DDD3C0] stitched-mono text-xs">
                <Link
                  to="/$postId"
                  params={{
                    postId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
                  }}
                  className="font-medium text-[#234973] hover:underline underline-offset-4"
                >
                  Read essay &rarr;
                </Link>
                <a
                  href="#thread-sampler"
                  className="text-[#655D50] hover:text-[#23201B]"
                >
                  Thread 01
                </a>
              </div>
            </article>

            {/* Quick Pick 2: Featured Talk */}
            <article className="stitched-swatch rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3 border-t-2 border-t-[#D64045]">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 stitched-mono text-[11px]">
                  <span className="uppercase tracking-wider font-medium text-[#A3262A] flex items-center gap-1.5">
                    <FrenchKnot color="#D64045" size={9} />
                    Featured Talk
                  </span>
                  <span className="text-[#655D50]">AI Engineer Europe</span>
                </div>
                <h3 className="text-lg font-medium leading-snug text-[#23201B]">
                  <a
                    href={
                      featuredTalk?.youtubeId
                        ? `https://www.youtube.com/watch?v=${featuredTalk.youtubeId}`
                        : '/speaking'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A3262A] hover:underline underline-offset-4"
                  >
                    {featuredTalk?.title ??
                      'Beyond Components: Designing Generative UI for MCP Apps'}
                  </a>
                </h3>
                <p className="text-sm text-[#4B453B] line-clamp-2">
                  Predefined components vs. declarative layouts vs. model-authored
                  generative UI inside sandboxed MCP Apps.
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-dashed border-[#DDD3C0] stitched-mono text-xs">
                <a
                  href={
                    featuredTalk?.youtubeId
                      ? `https://www.youtube.com/watch?v=${featuredTalk.youtubeId}`
                      : 'https://www.youtube.com/watch?v=hCMrEfPG2Yg'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#A3262A] hover:underline underline-offset-4"
                >
                  Watch talk ↗
                </a>
                <Link
                  to="/speaking"
                  className="text-[#655D50] hover:text-[#23201B] hover:underline underline-offset-4"
                >
                  All {allSpeaking.length} talks &rarr;
                </Link>
              </div>
            </article>

            {/* Quick Pick 3: Featured Project */}
            <article className="stitched-swatch rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3 border-t-2 border-t-[#B07818]">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 stitched-mono text-[11px]">
                  <span className="uppercase tracking-wider font-medium text-[#7A510B] flex items-center gap-1.5">
                    <FrenchKnot color="#B07818" size={9} />
                    Featured Project
                  </span>
                  <span className="text-[#655D50]">
                    {featuredProject?.year ?? 'Nov 2026'}
                  </span>
                </div>
                <h3 className="text-lg font-medium leading-snug text-[#23201B]">
                  <a
                    href={
                      featuredProject?.x ??
                      'https://x.com/Infoxicador/status/2125263736663683076'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#7A510B] hover:underline underline-offset-4"
                  >
                    {featuredProject?.title ?? 'F1 Race Engineer with MCP Events'}
                  </a>
                </h3>
                <p className="text-sm text-[#4B453B] line-clamp-2">
                  Live F1 telemetry and Chaos Mode events streamed via MCP Events
                  so ChatGPT proactively calls pit strategy over team radio.
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-dashed border-[#DDD3C0] stitched-mono text-xs">
                <a
                  href={
                    featuredProject?.x ??
                    'https://x.com/Infoxicador/status/2125263736663683076'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#7A510B] hover:underline underline-offset-4"
                >
                  Watch demo ↗
                </a>
                <Link
                  to="/projects"
                  className="text-[#655D50] hover:text-[#23201B] hover:underline underline-offset-4"
                >
                  All {allProjects.length} projects &rarr;
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 2 & 3. Interactive Embroidery Thread Map + Numbered Reading Order Panel */}
      <StitchedThreadExplorer threads={threads} />

      {/* 4. Plain List / No-JS Fallback: All 25 Posts & Full Archive */}
      <PlainArchiveLedger
        allPosts={allPosts}
        speakingCount={allSpeaking.length}
        projectCount={allProjects.length}
      />
    </div>
  )
}
