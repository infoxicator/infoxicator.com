import { Link } from '@tanstack/react-router'
import type { HouseRoom } from '~/data/houseRooms'

interface HouseRoomInspectorProps {
  room: HouseRoom
}

const ACCENT_STYLES: Record<HouseRoom['accent'], { badge: string; rule: string; label: string }> = {
  ochre: {
    badge: 'bg-[#FEF3C7] text-[#92400E] border-[#B45309]/40',
    rule: 'border-t-[#B45309]',
    label: 'text-[#B45309]',
  },
  sage: {
    badge: 'bg-[#E9EFE0] text-[#3F6212] border-[#3F6212]/40',
    rule: 'border-t-[#3F6212]',
    label: 'text-[#3F6212]',
  },
  terracotta: {
    badge: 'bg-[#FFEDD5] text-[#9A3412] border-[#C2410C]/40',
    rule: 'border-t-[#C2410C]',
    label: 'text-[#C2410C]',
  },
  ink: {
    badge: 'bg-[#E2E8F0] text-[#1E293B] border-[#1E293B]/30',
    rule: 'border-t-[#1E293B]',
    label: 'text-[#1E293B]',
  },
}

export function HouseRoomInspector({ room }: HouseRoomInspectorProps) {
  const accent = ACCENT_STYLES[room.accent]

  return (
    <aside
      id="house-room-inspector"
      aria-live="polite"
      className={`house-paper-card border-t-4 ${accent.rule} flex flex-col justify-between`}
    >
      <div className="p-5 sm:p-6 space-y-5">
        {/* Plate Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E293B]/15 pb-3">
          <div className="flex items-center gap-2.5">
            <span className={`house-mono text-xs font-semibold px-2 py-0.5 rounded-sm border ${accent.badge}`}>
              ROOM {room.plateNumber}
            </span>
            <span className="house-mono text-xs text-[#576475] uppercase tracking-wider">
              {room.floorLabel}
            </span>
          </div>
          <span className="house-mono text-[11px] text-[#576475]">{room.elevation}</span>
        </div>

        {/* Title & Headline */}
        <div className="space-y-2">
          <h3 className="house-serif text-2xl sm:text-[1.65rem] leading-tight text-[#1E293B]">
            {room.title}
          </h3>
          <p className={`text-sm font-semibold leading-snug ${accent.label}`}>
            {room.headline}
          </p>
          <p className="text-sm leading-relaxed text-[#334155]">
            {room.summary}
          </p>
        </div>

        {/* Explicit Staged Public Example Notice for Room 02 (Agent Discussion Board) */}
        {room.stagedDisclaimer && (
          <div
            role="note"
            className="border border-[#3F6212]/40 bg-[#E9EFE0]/80 px-3.5 py-3 rounded-sm space-y-2.5"
          >
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block w-2 h-2 rounded-full bg-[#3F6212] shrink-0"
              />
              <p className="house-mono text-[11px] font-semibold uppercase tracking-wider text-[#3F6212]">
                {room.stagedDisclaimer}
              </p>
            </div>
            {room.stagedNotes && (
              <ul className="space-y-2 pt-1 border-t border-[#3F6212]/20">
                {room.stagedNotes.map((item) => (
                  <li key={item.sourceUrl} className="text-xs leading-relaxed text-[#1E293B]">
                    <div className="flex items-center justify-between gap-2 house-mono text-[10.5px] text-[#3F6212]">
                      <span className="font-semibold">{item.handle}</span>
                      <span>{item.date}</span>
                    </div>
                    <p className="text-[#334155] mt-0.5">{item.note}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Real Project Plate Image */}
        <figure className="space-y-2">
          <div className="overflow-hidden border border-[#1E293B]/20 bg-[#EDE4D3] rounded-sm aspect-video">
            <img
              src={room.image}
              alt={room.imageAlt}
              loading="lazy"
              className="w-full h-full object-cover block"
            />
          </div>
          <figcaption className="house-mono text-[11px] leading-relaxed text-[#576475]">
            Fig. {room.plateNumber} — {room.imageCaption}
          </figcaption>
        </figure>

        {/* Architectural Spec Table */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 border-y border-[#1E293B]/15 py-3.5">
          {room.facts.map((fact) => (
            <div key={fact.label} className="space-y-0.5">
              <dt className="house-mono text-[10px] uppercase tracking-wider text-[#576475]">
                {fact.label}
              </dt>
              <dd className="text-xs font-medium text-[#1E293B]">{fact.value}</dd>
            </div>
          ))}
        </dl>

        {/* Public Demos & Open Source Repos */}
        <div className="space-y-2">
          <h4 className="house-mono text-[11px] font-semibold uppercase tracking-wider text-[#576475]">
            Public Demos &amp; Source
          </h4>
          <div className="flex flex-wrap gap-2">
            {room.demoLinks.map((demo) => (
              <a
                key={demo.href}
                href={demo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="house-link-pill inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-sm border border-[#1E293B]/25 bg-[#F6F1E7] text-[#1E293B] hover:border-[#C2410C] hover:text-[#C2410C] transition-colors"
              >
                <span className="house-mono text-[10px] uppercase text-[#576475]">
                  {demo.kind === 'github' ? 'GH' : 'X'}
                </span>
                <span>{demo.label}</span>
                {demo.meta && (
                  <span className="house-mono text-[10px] text-[#B45309]">({demo.meta})</span>
                )}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>

        {/* Related Reading & Talks */}
        <div className="space-y-2.5 pt-1">
          <h4 className="house-mono text-[11px] font-semibold uppercase tracking-wider text-[#576475]">
            Related Reading &amp; Talk
          </h4>
          <ul className="space-y-1.5">
            {room.relatedReading.map((reading) => (
              <li key={reading.postId}>
                <Link
                  to="/$postId"
                  params={{ postId: reading.postId }}
                  className="group flex items-baseline justify-between gap-3 py-1 text-sm text-[#1E293B] hover:text-[#C2410C] transition-colors"
                >
                  <span className="font-medium underline decoration-[#1E293B]/25 underline-offset-4 group-hover:decoration-[#C2410C]">
                    {reading.title}
                  </span>
                  <span className="house-mono text-[11px] text-[#576475] shrink-0">
                    {reading.meta}
                  </span>
                </Link>
              </li>
            ))}
            <li className="pt-1 border-t border-dashed border-[#1E293B]/15">
              {room.relatedTalk.external ? (
                <a
                  href={room.relatedTalk.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline justify-between gap-3 py-1 text-sm text-[#1E293B] hover:text-[#3F6212] transition-colors"
                >
                  <span className="font-medium">
                    <span className="house-mono text-[10px] uppercase tracking-wider text-[#3F6212] mr-2">
                      Talk
                    </span>
                    {room.relatedTalk.title}
                  </span>
                  <span className="house-mono text-[11px] text-[#576475] shrink-0">
                    {room.relatedTalk.event} ↗
                  </span>
                </a>
              ) : (
                <Link
                  to="/speaking"
                  className="group flex items-baseline justify-between gap-3 py-1 text-sm text-[#1E293B] hover:text-[#3F6212] transition-colors"
                >
                  <span className="font-medium">
                    <span className="house-mono text-[10px] uppercase tracking-wider text-[#3F6212] mr-2">
                      Talk
                    </span>
                    {room.relatedTalk.title}
                  </span>
                  <span className="house-mono text-[11px] text-[#576475] shrink-0">
                    {room.relatedTalk.event} →
                  </span>
                </Link>
              )}
            </li>
          </ul>
        </div>
      </div>
    </aside>
  )
}
