import { useCallback, useEffect, useRef, useState } from 'react'
import { ChessPiece } from './components/ChessPiece'
import { IntroOverlay } from './components/IntroOverlay'
import { boardEntries, type BoardEntry } from './data/board'
import type { ChessWorld } from './scene/ChessWorld'
import './BoardPage.css'

const byId = new Map(boardEntries.map((entry) => [entry.id, entry]))
const redEntries = boardEntries.filter((entry) => entry.side === 'red')
const ivoryEntries = boardEntries.filter((entry) => entry.side === 'ivory')

function idFromHash() {
  const id = decodeURIComponent(window.location.hash.slice(1))
  return byId.has(id) ? id : null
}

export function BoardPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const worldRef = useRef<ChessWorld | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(idFromHash)
  const [sceneState, setSceneState] = useState<'loading' | 'ready' | 'fallback'>('loading')
  const [indexOpen, setIndexOpen] = useState(false)

  const select = useCallback((id: string | null) => {
    if (id && document.activeElement instanceof HTMLElement) {
      returnFocusRef.current = document.activeElement
    }
    setSelected(id)
    setIndexOpen(false)
  }, [])

  // build the 3D board (loaded lazily so the intro can start at once)
  useEffect(() => {
    let cancelled = false
    import('./scene/ChessWorld')
      .then(({ ChessWorld }) => {
        if (cancelled || !canvasRef.current) return
        try {
          worldRef.current = new ChessWorld(canvasRef.current, boardEntries, {
            onHover: setHovered,
            onSelect: (id) => select(id),
          })
          setSceneState('ready')
        } catch {
          setSceneState('fallback')
        }
      })
      .catch(() => !cancelled && setSceneState('fallback'))
    return () => {
      cancelled = true
      worldRef.current?.dispose()
      worldRef.current = null
    }
  }, [select])

  // camera follows the selection; the URL remembers it
  useEffect(() => {
    if (sceneState === 'ready') worldRef.current?.focus(selected)
    const hash = selected ? `#${selected}` : ''
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`)
    }
    if (selected) {
      closeRef.current?.focus()
    } else if (returnFocusRef.current) {
      returnFocusRef.current.focus()
      returnFocusRef.current = null
    }
  }, [selected, sceneState])

  useEffect(() => {
    const onHash = () => setSelected(idFromHash())
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null)
        setIndexOpen(false)
      }
    }
    window.addEventListener('hashchange', onHash)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const entry = selected ? byId.get(selected) : undefined
  const hoverEntry = hovered ? byId.get(hovered) : undefined

  const step = (direction: 1 | -1) => {
    if (!entry) return
    const index = boardEntries.indexOf(entry)
    const next = boardEntries[(index + direction + boardEntries.length) % boardEntries.length]
    setSelected(next.id)
  }

  const preview = (id: string | null) => {
    if (!selected) worldRef.current?.highlight(id)
  }

  return (
    <div className={`board-page board-page--${sceneState}${entry ? ' board-page--reading' : ''}`}>
      <canvas ref={canvasRef} className="board-page__canvas" aria-hidden="true" />
      <div className="board-page__shade" aria-hidden="true" />

      <header className="board-top">
        <a className="board-top__mark" href="/" onClick={(event) => { event.preventDefault(); select(null) }}>
          <ChessPiece kind="queen" className="board-top__seal" />
          Yurong&apos;s <em>Archive</em>
        </a>
        <nav className="board-top__nav" aria-label="Main">
          <button type="button" className="glass-pill" onClick={() => select('about')}>
            About
          </button>
          <button type="button" className="glass-pill" onClick={() => select('updates')}>
            Diary
          </button>
          <a className="glass-pill" href="/arcana">
            All cards
          </a>
          <button
            type="button"
            className="glass-pill glass-pill--solid board-top__index-toggle"
            aria-expanded={indexOpen}
            aria-controls="board-index"
            onClick={() => setIndexOpen((open) => !open)}
          >
            Pieces
          </button>
        </nav>
      </header>

      <section className="board-hero" aria-labelledby="board-title">
        <p className="board-hero__eyebrow">A personal archive · played on one board</p>
        <h1 id="board-title">
          Fantasy,
          <br />
          one move
          <br />
          <em>at a time</em>
        </h1>
        <p className="board-hero__lede">
          I&apos;m Yurong. Every piece on this board holds something of mine:
          the <span className="board-hero__red">purple lacquer</span> pieces are my
          projects, and the <span className="board-hero__ivory">ivory</span>{' '}
          pieces are the rest of me.
        </p>
      </section>

      <aside id="board-index" className={`board-index${indexOpen ? ' board-index--open' : ''}`} aria-label="Every piece on the board">
        <IndexGroup title="The Arcana · projects" entries={redEntries} hovered={hovered} selected={selected} onPreview={preview} onSelect={select} />
        <IndexGroup title="The Keeper · about me" entries={ivoryEntries} hovered={hovered} selected={selected} onPreview={preview} onSelect={select} />
      </aside>

      <p className="board-hint" aria-live="polite">
        {hoverEntry ? (
          <>
            <span className="board-hint__numeral">{hoverEntry.numeral}</span> {hoverEntry.arcana} ·{' '}
            <strong>{hoverEntry.title}</strong> <span aria-hidden="true">— click to reveal</span>
          </>
        ) : sceneState === 'fallback' ? (
          'The 3D board needs WebGL. Every piece is listed here instead.'
        ) : sceneState === 'loading' ? (
          'Setting up the board…'
        ) : (
          window.matchMedia('(pointer: coarse)').matches
            ? 'Tap a piece to reveal what it holds.'
            : 'Hover a piece. Click it to reveal what it holds.'
        )}
      </p>

      {entry && (
        <article className={`reading reading--${entry.side}`} aria-labelledby="reading-title" role="dialog" aria-modal="false">
          <header className="reading__head">
            <span className="reading__numeral">{entry.numeral}</span>
            <span className="reading__arcana">{entry.arcana}</span>
            <span className="reading__square">{entry.square}</span>
            <button ref={closeRef} type="button" className="reading__close" onClick={() => select(null)} aria-label="Put the piece back">
              ×
            </button>
          </header>
          {entry.image ? (
            <img className="reading__image" src={entry.image.src} alt={entry.image.alt} />
          ) : (
            <ChessPiece kind={entry.piece} className="reading__piece" />
          )}
          <p className="reading__category">{entry.category}</p>
          <h2 id="reading-title">{entry.title}</h2>
          {entry.body.map((paragraph) => (
            <p key={paragraph} className="reading__body">
              {paragraph}
            </p>
          ))}
          {entry.list?.map((group) => (
            <section key={group.label} className="reading__group">
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
          {entry.note && <p className="reading__note">{entry.note}</p>}
          {entry.links.length > 0 && (
            <ul className="reading__links">
              {entry.links.map((link) => (
                <li key={link.url}>
                  <a href={link.url} target="_blank" rel="noreferrer">
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <footer className="reading__nav">
            <button type="button" onClick={() => step(-1)}>
              <span aria-hidden="true">←</span> Previous piece
            </button>
            <button type="button" onClick={() => step(1)}>
              Next piece <span aria-hidden="true">→</span>
            </button>
          </footer>
        </article>
      )}

      <p className="board-foot">Hand-kept on the little web · Last move December 1, 2026</p>
      <IntroOverlay />
    </div>
  )
}

type IndexGroupProps = {
  title: string
  entries: BoardEntry[]
  hovered: string | null
  selected: string | null
  onPreview: (id: string | null) => void
  onSelect: (id: string) => void
}

function IndexGroup({ title, entries, hovered, selected, onPreview, onSelect }: IndexGroupProps) {
  return (
    <div className="board-index__group">
      <h2>{title}</h2>
      <ul>
        {entries.map((entry) => (
          <li key={entry.id}>
            <button
              type="button"
              className={`board-index__item board-index__item--${entry.side}${hovered === entry.id || selected === entry.id ? ' is-active' : ''}`}
              aria-current={selected === entry.id ? 'true' : undefined}
              onMouseEnter={() => onPreview(entry.id)}
              onMouseLeave={() => onPreview(null)}
              onFocus={() => onPreview(entry.id)}
              onBlur={() => onPreview(null)}
              onClick={() => onSelect(entry.id)}
            >
              <ChessPiece kind={entry.piece} className="board-index__piece" />
              <span className="board-index__numeral">{entry.numeral}</span>
              <span className="board-index__title">{entry.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
