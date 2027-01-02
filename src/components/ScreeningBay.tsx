import * as React from 'react'
import { Link } from '@tanstack/react-router'
import type { DemoReelItem } from '~/data/demos'

interface ScreeningBayProps {
  reel: DemoReelItem
  reelIndex: number
  totalReels: number
  onPrev: () => void
  onNext: () => void
}

export function ScreeningBay({
  reel,
  reelIndex,
  totalReels,
  onPrev,
  onNext,
}: ScreeningBayProps) {
  const [playerActive, setPlayerActive] = React.useState(false)
  const [videoError, setVideoError] = React.useState(false)

  // Reset mounted player state whenever the user switches reels so NOTHING autoplays.
  React.useEffect(() => {
    setPlayerActive(false)
    setVideoError(false)
  }, [reel.id])

  const sourceBadge =
    reel.source === 'x'
      ? 'X REPLAY'
      : reel.source === 'youtube'
        ? 'YOUTUBE'
        : 'LOCAL MP4'

  const isPortrait = reel.orientation === 'portrait'

  return (
    <section
      id="screening-bay"
      aria-labelledby="screening-bay-heading"
      className="rounded-xl border border-[#2a2a31] bg-[#0b0b0d] overflow-hidden shadow-2xl"
    >
      {/* Top 35mm projection slate bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[#25252b] bg-[#16161a]">
        <div className="flex flex-wrap items-center gap-3 sr-mono text-xs tracking-wider">
          <span className="inline-flex items-center gap-2 text-[#f4efe6] font-semibold">
            <span
              className="w-2.5 h-2.5 rounded-full bg-[#dc2626] shrink-0"
              aria-hidden="true"
            />
            {reel.reelNumber}
            <span className="text-[#78736a]">
              / {String(totalReels).padStart(2, '0')}
            </span>
          </span>
          <span className="text-[#3a3a43]" aria-hidden="true">
            |
          </span>
          <span className="text-[#f59e0b] font-medium">
            TC {reel.duration}
          </span>
          <span className="hidden sm:inline text-[#3a3a43]" aria-hidden="true">
            |
          </span>
          <span className="hidden sm:inline px-2 py-0.5 rounded bg-[#232329] text-[#d3cdc2] border border-[#32323b]">
            {sourceBadge}
          </span>
          <span className="hidden md:inline text-[#8d877d]">
            FRAME {reel.frameCode} · {reel.dateLabel}
          </span>
        </div>

        {/* Prev / Next Reel Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrev}
            className="sr-mono text-xs px-3 py-1.5 rounded border border-[#32323b] bg-[#1c1c21] text-[#ece6dc] hover:border-[#d97706] hover:text-white transition-colors cursor-pointer"
            aria-label="Previous reel"
          >
            &larr; Prev
          </button>
          <button
            type="button"
            onClick={onNext}
            className="sr-mono text-xs px-3 py-1.5 rounded border border-[#32323b] bg-[#1c1c21] text-[#ece6dc] hover:border-[#d97706] hover:text-white transition-colors cursor-pointer"
            aria-label="Next reel"
          >
            Next &rarr;
          </button>
        </div>
      </div>

      {/* Main Screening Bay: 60% Projection Viewport + 40% Tungsten Screening Sheet */}
      <div className="grid lg:grid-cols-12">
        {/* Projection Gate */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-[#08080a] p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#25252b]">
          <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-[#2a2a31] bg-[#050507] flex items-center justify-center">
            {reel.source === 'local' && reel.videoUrl ? (
              /* Native local MP4: preload="none", zero autoplay */
              <video
                key={reel.id}
                controls
                preload="none"
                playsInline
                poster={reel.poster}
                className="w-full h-full object-contain bg-black"
                aria-label={reel.title}
              >
                <source src={reel.videoUrl} type="video/mp4" />
                Your browser does not support embedded MP4 playback.
              </video>
            ) : reel.source === 'x' && playerActive ? (
              videoError ? (
                <div className="p-6 text-center space-y-4 max-w-md">
                  <p className="sr-mono text-xs uppercase tracking-widest text-[#f59e0b]">
                    Replay Stream Unavailable
                  </p>
                  <p className="text-sm text-[#d3cdc2] leading-relaxed">
                    Your browser or network blocked the direct X video stream. You can watch the
                    original demo directly on X.
                  </p>
                  {reel.watchUrl && (
                    <a
                      href={reel.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#f5efe6] text-[#171513] font-semibold text-sm hover:bg-[#ffffff] transition-colors"
                    >
                      {reel.watchLabel}
                      <span aria-hidden="true">&nearr;</span>
                    </a>
                  )}
                </div>
              ) : (
                /* X demo click-to-play replay: preload="metadata", NEVER autoPlay */
                <video
                  key={reel.id}
                  controls
                  preload="metadata"
                  playsInline
                  poster={reel.poster}
                  onError={() => setVideoError(true)}
                  className="w-full h-full object-contain bg-black"
                  aria-label={`${reel.title} video replay`}
                >
                  {reel.videoUrl && <source src={reel.videoUrl} type="video/mp4" />}
                  Your browser cannot play this replay.{' '}
                  {reel.watchUrl && (
                    <a
                      href={reel.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-[#f59e0b]"
                    >
                      {reel.watchLabel}
                    </a>
                  )}
                </video>
              )
            ) : reel.source === 'youtube' && playerActive && reel.youtubeId ? (
              /* YouTube privacy-friendly click-to-load embed: NEVER autoplay */
              <iframe
                key={reel.id}
                src={`https://www.youtube-nocookie.com/embed/${reel.youtubeId}?rel=0`}
                title={reel.title}
                className="w-full h-full border-0"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              /* Static Local Poster Gate with Explicit Click-to-Play Button */
              <>
                <img
                  src={reel.poster}
                  alt={reel.posterAlt}
                  className={`w-full h-full ${isPortrait ? 'object-contain bg-[#0c0c10]' : 'object-cover'}`}
                  loading={reelIndex === 0 ? 'eager' : 'lazy'}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/25"
                  aria-hidden="true"
                />

                {/* 35mm Viewfinder Corner Brackets */}
                <span
                  className="sr-viewfinder-corner top-3 left-3 border-t-2 border-l-2"
                  aria-hidden="true"
                />
                <span
                  className="sr-viewfinder-corner top-3 right-3 border-t-2 border-r-2"
                  aria-hidden="true"
                />
                <span
                  className="sr-viewfinder-corner bottom-3 left-3 border-b-2 border-l-2"
                  aria-hidden="true"
                />
                <span
                  className="sr-viewfinder-corner bottom-3 right-3 border-b-2 border-r-2"
                  aria-hidden="true"
                />

                {/* Explicit Click-to-Load / Play Replay CTA */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPlayerActive(true)}
                    className="group inline-flex items-center gap-3 px-5 py-3 rounded-full bg-[#f5efe6] text-[#171513] font-semibold text-sm sm:text-base shadow-xl border border-[#d7cbb8] hover:bg-white transition-colors cursor-pointer"
                  >
                    <span
                      className="w-8 h-8 rounded-full bg-[#dc2626] text-white flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <svg className="w-3.5 h-3.5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    <span>
                      {reel.source === 'youtube' ? 'Load YouTube Player' : 'Play Replay'}
                    </span>
                    <span className="sr-mono text-xs text-[#655e54] pl-1 border-l border-[#d7cbb8]">
                      {reel.duration}
                    </span>
                  </button>
                  <p className="sr-mono text-[11px] text-[#e7e0d4]/90 bg-black/60 px-2.5 py-1 rounded">
                    {reel.source === 'youtube'
                      ? 'Privacy-enhanced youtube-nocookie.com · Click to load, never autoplays'
                      : 'Loads HTML5 player controls on click · Zero autoplay'}
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Below-gate transport & direct watch bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 sr-mono text-[#a6a095]">
              <span className="text-[#f59e0b]">●</span>
              <span>
                {playerActive
                  ? reel.source === 'youtube'
                    ? 'YouTube player loaded — press play inside player'
                    : 'Replay controls mounted — press play to start'
                  : reel.source === 'local'
                    ? 'Local MP4 ready (preload="none") — press play to stream'
                    : 'Standby — zero autoplay until you trigger playback'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {playerActive && (
                <button
                  type="button"
                  onClick={() => {
                    setPlayerActive(false)
                    setVideoError(false)
                  }}
                  className="sr-mono text-xs text-[#a6a095] hover:text-[#f4efe6] underline underline-offset-4 cursor-pointer"
                >
                  Return to poster
                </button>
              )}
              {reel.watchUrl && (
                <a
                  href={reel.watchUrl}
                  target={reel.source === 'local' ? undefined : '_blank'}
                  rel={reel.source === 'local' ? undefined : 'noopener noreferrer'}
                  className="sr-mono text-xs text-[#f59e0b] hover:text-[#fbbf24] font-medium inline-flex items-center gap-1"
                >
                  {reel.watchLabel}
                  <span aria-hidden="true">&nearr;</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Warm Tungsten Paper Screening Sheet */}
        <div
          className="lg:col-span-5 sr-paper-sheet border-0 rounded-none p-5 sm:p-7 flex flex-col justify-between gap-6"
          aria-live="polite"
        >
          <div className="space-y-4">
            {/* Sheet header metadata */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#d7cbb8] sr-mono text-[11px] uppercase tracking-widest text-[#655e54]">
              <span>
                {reel.reelNumber} · {reel.categoryLabel}
              </span>
              <span className="text-[#b45309] font-semibold">{reel.dateLabel}</span>
            </div>

            {/* Title & Tagline */}
            <div className="space-y-2">
              <h2
                id="screening-bay-heading"
                className="sr-serif text-3xl sm:text-[2.15rem] leading-[1.08] text-[#171513]"
              >
                {reel.title}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#3f3a33] font-medium leading-relaxed">
                {reel.tagline}
              </p>
            </div>

            {/* How It Works */}
            <div className="rounded-lg bg-[#ece3d5]/80 border border-[#d7cbb8] p-4 space-y-2">
              <h3 className="sr-mono text-[11px] uppercase tracking-widest text-[#b45309] font-semibold">
                How It Works
              </h3>
              <p className="text-sm text-[#2d2924] leading-relaxed">{reel.howItWorks}</p>
            </div>

            {/* Stack chips */}
            <div className="flex flex-wrap gap-1.5">
              {reel.stack.map((item) => (
                <span
                  key={item}
                  className="sr-mono text-[11px] px-2.5 py-1 rounded bg-[#ece3d5] border border-[#d7cbb8] text-[#3f3a33]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Watch / Try It & Code / Write-up Links */}
          <div className="pt-4 border-t border-[#d7cbb8] space-y-3">
            <p className="sr-mono text-[11px] uppercase tracking-widest text-[#655e54]">
              Watch, Try &amp; Read
            </p>
            <div className="flex flex-wrap gap-2">
              {reel.tryUrl && (
                <a
                  href={reel.tryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#171513] text-[#f5efe6] text-xs font-semibold hover:bg-[#2c2824] transition-colors"
                >
                  <span>{reel.tryLabel ?? 'Try it live'}</span>
                  <span aria-hidden="true">&nearr;</span>
                </a>
              )}
              {reel.watchUrl && (
                <a
                  href={reel.watchUrl}
                  target={reel.source === 'local' ? undefined : '_blank'}
                  rel={reel.source === 'local' ? undefined : 'noopener noreferrer'}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors ${
                    reel.tryUrl
                      ? 'bg-[#ece3d5] text-[#171513] border border-[#c7b9a3] hover:bg-[#e2d5c1]'
                      : 'bg-[#171513] text-[#f5efe6] hover:bg-[#2c2824]'
                  }`}
                >
                  <span>{reel.watchLabel}</span>
                  <span aria-hidden="true">&nearr;</span>
                </a>
              )}
              {reel.codeUrl && (
                <a
                  href={reel.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#ece3d5] text-[#171513] border border-[#c7b9a3] text-xs font-semibold hover:bg-[#e2d5c1] transition-colors"
                >
                  <span>GitHub Code</span>
                  <span aria-hidden="true">&nearr;</span>
                </a>
              )}
            </div>

            {/* Related Write-up & Route */}
            <div className="space-y-1.5 pt-1 text-xs">
              {reel.relatedPostId && reel.relatedPostTitle && (
                <div className="flex items-baseline gap-2">
                  <span className="sr-mono uppercase text-[10px] tracking-wider text-[#655e54] shrink-0">
                    Write-up:
                  </span>
                  <Link
                    to="/$postId"
                    params={{ postId: reel.relatedPostId }}
                    className="font-semibold text-[#9a3412] hover:text-[#dc2626] underline underline-offset-4"
                  >
                    {reel.relatedPostTitle} &rarr;
                  </Link>
                </div>
              )}
              {reel.relatedRoute && (
                <div className="flex items-baseline gap-2">
                  <span className="sr-mono uppercase text-[10px] tracking-wider text-[#655e54] shrink-0">
                    Index:
                  </span>
                  <Link
                    to={reel.relatedRoute.to}
                    className="font-medium text-[#3f3a33] hover:text-[#171513] underline underline-offset-4"
                  >
                    {reel.relatedRoute.label} &rarr;
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
