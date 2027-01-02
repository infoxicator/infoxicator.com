import * as React from 'react'
import { Link } from '@tanstack/react-router'
import { useTicket, type TicketItem } from '~/utils/ticketStore'

// Deterministic risograph-style barcode bars derived from serial string
function TicketBarcode({ serial }: { serial: string }) {
  const bars = React.useMemo(() => {
    const result: { x: number; width: number }[] = []
    let cursor = 0
    const seed = `${serial}-INFOXICATOR-LDN`
    for (let i = 0; i < seed.length; i++) {
      const code = seed.charCodeAt(i)
      const w1 = (code % 3) + 1.5
      const g1 = ((code >> 2) % 2) + 1.5
      const w2 = ((code >> 3) % 2) + 1
      const g2 = ((code >> 4) % 3) + 1.5
      result.push({ x: cursor, width: w1 })
      cursor += w1 + g1
      result.push({ x: cursor, width: w2 })
      cursor += w2 + g2
    }
    return { bars: result, totalWidth: cursor }
  }, [serial])

  return (
    <svg
      viewBox={`0 0 ${bars.totalWidth} 36`}
      className="h-9 w-full max-w-[230px] text-[#0F2E26]"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {bars.bars.map((bar, idx) => (
        <rect
          key={idx}
          x={bar.x}
          y={0}
          width={bar.width}
          height={36}
          fill="currentColor"
        />
      ))}
    </svg>
  )
}

function kindLabel(kind?: TicketItem['kind']): string {
  switch (kind) {
    case 'passage':
      return 'PASSAGE'
    case 'talk':
      return 'TALK'
    case 'project':
      return 'PROJECT'
    case 'article':
    default:
      return 'ESSAY'
  }
}

function isInternalPath(url: string): boolean {
  return url.startsWith('/') && !url.startsWith('//')
}

function TicketItemLink({ item }: { item: TicketItem }) {
  const linkClass =
    '!text-[#0F2E26] underline decoration-[#0F2E26]/35 underline-offset-4 hover:!text-[#D94B38] hover:decoration-[#D94B38]'

  if (!isInternalPath(item.url)) {
    return (
      <a href={item.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {item.postTitle}
      </a>
    )
  }

  const normalized = item.url.replace(/\/$/, '') || '/'
  if (
    normalized === '/' ||
    normalized === '/blog' ||
    normalized === '/speaking' ||
    normalized === '/projects' ||
    normalized === '/about'
  ) {
    return (
      <Link to={normalized} className={linkClass}>
        {item.postTitle}
      </Link>
    )
  }

  return (
    <Link
      to="/$postId"
      params={{ postId: normalized.replace(/^\//, '') }}
      className={linkClass}
    >
      {item.postTitle}
    </Link>
  )
}

function formatSavedTime(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
  })
}

export function TakeawayTicket() {
  const {
    items,
    count,
    serial,
    hydrated,
    removeItem,
    clearAll,
    loadStarter,
    getMarkdown,
  } = useTicket()

  const [copyStatus, setCopyStatus] = React.useState<'idle' | 'copied' | 'error'>('idle')
  const [liveNotice, setLiveNotice] = React.useState('')

  const handleCopyMarkdown = async () => {
    const md = getMarkdown()
    try {
      await navigator.clipboard.writeText(md)
      setCopyStatus('copied')
      setLiveNotice('Copied take-away ticket as Markdown.')
      window.setTimeout(() => setCopyStatus('idle'), 2400)
    } catch {
      setCopyStatus('error')
      setLiveNotice('Could not access clipboard automatically.')
      window.setTimeout(() => setCopyStatus('idle'), 2400)
    }
  }

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print()
    }
  }

  const handleLoadStarter = () => {
    loadStarter()
    setLiveNotice('Loaded 3-item MCP starter stub into your local ticket.')
  }

  const handleClear = () => {
    clearAll()
    setLiveNotice('Cleared your local take-away ticket.')
  }

  const handleRemove = (item: TicketItem) => {
    removeItem(item.id)
    setLiveNotice(`Removed ${item.postTitle} from your ticket.`)
  }

  return (
    <section
      id="ticket"
      aria-labelledby="takeaway-ticket-heading"
      className="ticket-printable-sheet scroll-mt-6"
    >
      <div className="ticket-stock relative border-2 border-[#0F2E26] bg-[#FAF3DE] text-[#0F2E26] shadow-[6px_6px_0_#0F2E26]">
        {/* Top Ochre Ticket Header Band */}
        <div className="border-b-2 border-[#0F2E26] bg-[#F3D97D] px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F2E26]/80 ticket-mono">
                <span aria-hidden="true">⊕</span>
                <span>TAKE-AWAY READING STUB</span>
                <span aria-hidden="true">·</span>
                <span>ADMIT ONE</span>
              </div>
              <h2
                id="takeaway-ticket-heading"
                className="ticket-display text-2xl sm:text-3xl tracking-tight text-[#0F2E26] leading-none"
              >
                YOUR TAKE-AWAY TICKET
              </h2>
            </div>

            {/* Stamp-pad coral pass seal */}
            <div className="flex items-center gap-3">
              <div
                className="inline-flex flex-col items-center justify-center border-2 border-[#D94B38] px-2.5 py-1 text-[#D94B38] -rotate-2 ticket-stamp"
                aria-label={`London UK pass with ${count} saved ${count === 1 ? 'item' : 'items'}`}
              >
                <span className="ticket-mono text-[10px] font-semibold tracking-[0.18em] leading-tight">
                  LONDON · UK
                </span>
                <span className="ticket-mono text-xs font-bold tracking-[0.12em] tabular-nums leading-tight">
                  {hydrated ? `${String(count).padStart(2, '0')} STAMPED` : '00 STAMPED'}
                </span>
              </div>
            </div>
          </div>

          {/* Meta ticker row */}
          <div className="mt-3 pt-2.5 border-t border-[#0F2E26]/25 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] ticket-mono text-[#0F2E26]/85">
            <span className="tabular-nums">
              SERIAL <strong className="font-semibold text-[#0F2E26]">{serial}</strong>
            </span>
            <span>STORAGE: BROWSER LOCAL</span>
            <span>INFOXICATOR.COM</span>
          </div>
        </div>

        {/* Ticket Body: Collected Passages & Links */}
        <div className="px-4 py-5 sm:px-6 sm:py-6">
          {!hydrated || items.length === 0 ? (
            <div className="border border-dashed border-[#0F2E26]/35 bg-[#F5ECD0]/70 p-5 sm:p-6 space-y-4">
              <div className="space-y-1.5">
                <p className="ticket-mono text-xs uppercase tracking-[0.14em] text-[#D94B38] font-semibold">
                  ⊕ BLANK STUB · 00 ITEMS COLLECTED
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#0F2E26]/85">
                  Stamp any essay, talk, or project from this pass — or clip sentences quietly while
                  reading an article. Everything stays in your browser&apos;s{' '}
                  <code className="ticket-mono text-xs bg-[#0F2E26]/10 px-1 py-0.5">
                    localStorage
                  </code>{' '}
                  and prints cleanly as a souvenir take-away stub.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 no-print">
                <button
                  type="button"
                  onClick={handleLoadStarter}
                  className="ticket-btn-primary inline-flex items-center gap-2 border-2 border-[#0F2E26] bg-[#0F2E26] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF3DE] ticket-mono hover:bg-[#D94B38] hover:border-[#D94B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94B38] cursor-pointer"
                >
                  <span aria-hidden="true">+</span>
                  Load a 3-item MCP starter stub
                </button>
                <span className="text-xs text-[#0F2E26]/65 ticket-mono">
                  Instant preview · removable anytime
                </span>
              </div>
            </div>
          ) : (
            <ol className="divide-y divide-[#0F2E26]/20" aria-label="Collected passages and links">
              {items.map((item, idx) => (
                <li
                  key={item.id}
                  className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] ticket-mono text-[#0F2E26]/70">
                      <span className="font-semibold text-[#D94B38] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="border border-[#0F2E26]/30 bg-[#F3D97D]/45 px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#0F2E26]">
                        {kindLabel(item.kind)}
                      </span>
                      {item.savedAt && (
                        <span className="tabular-nums">{formatSavedTime(item.savedAt)}</span>
                      )}
                    </div>

                    <div className="text-[15px] font-bold leading-snug text-[#0F2E26]">
                      <TicketItemLink item={item} />
                    </div>

                    {item.passage && (
                      <blockquote className="border-l-2 border-[#D94B38] pl-3 text-sm leading-relaxed text-[#0F2E26]/85">
                        &ldquo;{item.passage}&rdquo;
                      </blockquote>
                    )}

                    <p className="ticket-mono text-[11px] text-[#0F2E26]/55 truncate print-url">
                      {isInternalPath(item.url) ? `infoxicator.com${item.url}` : item.url}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemove(item)}
                    className="no-print shrink-0 mt-0.5 inline-flex h-7 w-7 items-center justify-center border border-[#0F2E26]/30 text-[#0F2E26]/70 hover:border-[#D94B38] hover:bg-[#D94B38] hover:text-[#FAF3DE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94B38] ticket-mono text-sm cursor-pointer"
                    aria-label={`Remove "${item.postTitle}" from ticket`}
                    title="Remove from ticket"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ol>
          )}
        </div>

        {/* Perforated Tear-Edge Divider */}
        <div className="ticket-perforation relative my-1 flex items-center" aria-hidden="true">
          <span className="ticket-notch-left" />
          <div className="w-full border-t-2 border-dashed border-[#0F2E26]/45 mx-3" />
          <span className="ticket-notch-right" />
        </div>

        {/* Bottom Stub: Barcode + Print & Copy Actions */}
        <div className="px-4 py-4 sm:px-6 sm:py-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <TicketBarcode serial={serial} />
            <div className="flex items-center gap-2 text-[11px] ticket-mono tracking-[0.14em] text-[#0F2E26]/75 tabular-nums">
              <span>{serial}</span>
              <span aria-hidden="true">·</span>
              <span>RUBEN CASAS</span>
              <span aria-hidden="true">·</span>
              <span>KEEP STUB</span>
            </div>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 border-2 border-[#0F2E26] bg-[#0F2E26] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF3DE] ticket-mono hover:bg-[#D94B38] hover:border-[#D94B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94B38] cursor-pointer"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 0 1 1.913-.247m10.5 0a48.536 48.536 0 0 0-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5Z"
                />
              </svg>
              Print Ticket
            </button>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-2 border-2 border-[#0F2E26] bg-[#FAF3DE] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#0F2E26] ticket-mono hover:bg-[#F3D97D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94B38] cursor-pointer"
            >
              {copyStatus === 'copied'
                ? 'Copied Markdown ✓'
                : copyStatus === 'error'
                  ? 'Copy Failed'
                  : 'Copy Markdown'}
            </button>

            {hydrated && count > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center border border-[#0F2E26]/35 px-2.5 py-2 text-xs uppercase tracking-[0.08em] text-[#0F2E26]/70 ticket-mono hover:border-[#D94B38] hover:text-[#D94B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94B38] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Accessible screen-reader status updates */}
        <p className="sr-only" role="status" aria-live="polite">
          {liveNotice}
        </p>
      </div>
    </section>
  )
}
