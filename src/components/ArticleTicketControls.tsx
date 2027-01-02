import * as React from 'react'
import { Link } from '@tanstack/react-router'
import { useTicket } from '~/utils/ticketStore'

interface ArticleTicketProps {
  postId: string
  postTitle: string
  postExcerpt: string
}

function getSelectedPageText(): string {
  if (typeof window === 'undefined') return ''
  const selection = window.getSelection()
  if (!selection) return ''
  return selection.toString().replace(/\s+/g, ' ').trim()
}

/**
 * Quiet, unobtrusive inline action bar right beneath the article header metadata.
 * Zero pop-ups, zero floating tooltips, zero motion.
 */
export function ArticleTicketHeaderBar({
  postId,
  postTitle,
  postExcerpt,
}: ArticleTicketProps) {
  const { count, hydrated, hasItem, addItem, toggleItem } = useTicket()
  const bookmarkId = `article-${postId}`
  const isBookmarked = hydrated && hasItem(bookmarkId)
  const [statusMessage, setStatusMessage] = React.useState('')

  const handleToggleArticle = () => {
    const selected = getSelectedPageText()
    if (selected.length >= 12) {
      addItem({
        postId,
        postTitle,
        url: `/${postId}`,
        passage: selected.slice(0, 420),
        kind: 'passage',
      })
      setStatusMessage('Highlighted passage saved to your Take-Away Ticket.')
      return
    }

    const result = toggleItem({
      id: bookmarkId,
      postId,
      postTitle,
      url: `/${postId}`,
      passage: postExcerpt,
      kind: 'article',
    })
    setStatusMessage(
      result.added
        ? 'Article saved to your Take-Away Ticket.'
        : 'Removed article bookmark from your Take-Away Ticket.',
    )
  }

  const handleClipSelection = () => {
    const selected = getSelectedPageText()
    if (!selected) {
      setStatusMessage('Highlight any sentence in the article first, then click Clip selection.')
      return
    }
    addItem({
      postId,
      postTitle,
      url: `/${postId}`,
      passage: selected.slice(0, 420),
      kind: 'passage',
    })
    setStatusMessage('Clipped highlighted passage to your Take-Away Ticket.')
  }

  return (
    <div
      className="pt-3 border-t border-theme flex flex-col gap-2"
      aria-label="Take-Away Ticket actions"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={handleToggleArticle}
            aria-pressed={isBookmarked}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-theme bg-secondary text-primary hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] cursor-pointer"
          >
            <span aria-hidden="true">{isBookmarked ? '✓' : '+'}</span>
            <span>{isBookmarked ? 'Saved to Take-Away Ticket' : 'Save to Take-Away Ticket'}</span>
          </button>

          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={handleClipSelection}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-theme text-muted hover:text-primary hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] cursor-pointer"
          >
            Clip highlighted text
          </button>
        </div>

        <Link
          to="/"
          hash="ticket"
          className="text-muted hover:text-accent underline decoration-dotted underline-offset-4"
        >
          View Take-Away Ticket{hydrated ? ` (${count})` : ''} &rarr;
        </Link>
      </div>

      {statusMessage && (
        <p className="text-xs text-muted" role="status" aria-live="polite">
          {statusMessage}
        </p>
      )}
    </div>
  )
}

/**
 * Calm collapsible <details> clipper at the bottom of the article.
 * Degrades cleanly without JS; stores passages locally in localStorage.
 */
export function ArticlePassageClipper({
  postId,
  postTitle,
}: Omit<ArticleTicketProps, 'postExcerpt'>) {
  const { items, count, hydrated, addItem, removeItem } = useTicket()
  const [draft, setDraft] = React.useState('')
  const [feedback, setFeedback] = React.useState('')

  const postItems = React.useMemo(
    () => (hydrated ? items.filter((item) => item.postId === postId) : []),
    [hydrated, items, postId],
  )

  const handlePullSelection = () => {
    const selected = getSelectedPageText()
    if (!selected) {
      setFeedback('No text currently highlighted — paste or type a passage below.')
      return
    }
    setDraft(selected.slice(0, 500))
    setFeedback('Pulled highlighted text into the box below.')
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const clean = draft.replace(/\s+/g, ' ').trim()
    if (!clean) {
      setFeedback('Add a short passage or takeaway note before saving.')
      return
    }
    addItem({
      postId,
      postTitle,
      url: `/${postId}`,
      passage: clean.slice(0, 500),
      kind: 'passage',
    })
    setDraft('')
    setFeedback('Saved passage to your Take-Away Ticket.')
  }

  return (
    <section
      aria-label="Clip a passage to your Take-Away Ticket"
      className="pt-6 border-t border-theme"
    >
      <details className="rounded border border-theme bg-secondary">
        <summary className="px-4 py-3 text-sm font-medium text-primary cursor-pointer flex items-center justify-between gap-3 select-none">
          <span>Clip a passage to your Take-Away Ticket</span>
          <span className="text-xs text-muted font-normal">
            {hydrated
              ? `${postItems.length} from this post · ${count} total`
              : 'Local browser stub'}
          </span>
        </summary>

        <div className="px-4 pb-4 pt-3 border-t border-theme space-y-4">
          <p className="text-xs text-muted leading-relaxed">
            Keep a quote or takeaway note from this essay on your printable Take-Away Ticket. Stored
            locally in your browser only.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <label htmlFor={`ticket-passage-${postId}`} className="sr-only">
              Passage or takeaway note
            </label>
            <textarea
              id={`ticket-passage-${postId}`}
              rows={3}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Paste a passage, highlight text in the essay and click Pull selection, or jot a takeaway note…"
              className="w-full rounded border border-theme bg-primary px-3 py-2 text-sm text-primary placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded border border-theme bg-primary text-xs font-medium text-primary hover:border-[var(--accent)] cursor-pointer"
                >
                  Save passage
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handlePullSelection}
                  className="px-3 py-1.5 rounded border border-theme text-xs text-muted hover:text-primary hover:border-[var(--accent)] cursor-pointer"
                >
                  Pull current selection
                </button>
              </div>

              <Link
                to="/"
                hash="ticket"
                className="text-xs text-accent hover:underline"
              >
                Open Take-Away Ticket{hydrated ? ` (${count})` : ''} &rarr;
              </Link>
            </div>

            {feedback && (
              <p className="text-xs text-muted" role="status" aria-live="polite">
                {feedback}
              </p>
            )}
          </form>

          {postItems.length > 0 && (
            <div className="pt-3 border-t border-theme space-y-2">
              <p className="text-xs font-medium text-muted">Saved from this article:</p>
              <ul className="space-y-2">
                {postItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-3 text-xs text-secondary bg-primary border border-theme rounded px-3 py-2"
                  >
                    <span className="leading-relaxed">&ldquo;{item.passage}&rdquo;</span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="shrink-0 text-muted hover:text-primary cursor-pointer"
                      aria-label="Remove saved passage"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </details>
    </section>
  )
}
