import { ChessPiece, type PieceKind } from './ChessPiece'

const lastUpdated = 'December 1, 2026'

type NavItem = {
  square: string
  label: string
  href: string
  piece: PieceKind
}

const navItems: NavItem[] = [
  { square: 'a8', label: 'The Board', href: '/#spread', piece: 'pawn' },
  { square: 'c8', label: 'About', href: '/#about', piece: 'bishop' },
  { square: 'e8', label: 'Arcana', href: '/arcana', piece: 'knight' },
  { square: 'g8', label: 'Diary', href: '/#diary', piece: 'rook' },
]

export function SiteHeader({ current }: { current: 'home' | 'arcana' }) {
  return (
    <header className="site-header">
      <a className="site-header__mark" href="/" aria-label="Yurong's Archive, home">
        <span className="site-header__seal" aria-hidden="true">
          <ChessPiece kind="queen" />
        </span>
        <span className="site-header__name">
          Yurong&apos;s <em>Archive</em>
        </span>
      </a>
      <nav className="site-nav" aria-label="Main">
        {navItems.map((item) => {
          const isCurrent =
            (current === 'arcana' && item.href === '/arcana') ||
            (current === 'home' && item.href === '/#spread')
          return (
            <a
              key={item.square}
              className="site-nav__square"
              href={item.href}
              aria-current={isCurrent ? 'page' : undefined}
            >
              <ChessPiece kind={item.piece} className="site-nav__piece" />
              <span className="site-nav__label">{item.label}</span>
              <span className="site-nav__coord" aria-hidden="true">
                {item.square}
              </span>
            </a>
          )
        })}
      </nav>
      <p className="site-header__updated">Last move · {lastUpdated}</p>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__strip" aria-hidden="true" />
      <p>Hand-kept on the little web · Yurong&apos;s Archive</p>
      <p className="site-footer__aside">Every square a story, every card a door.</p>
    </footer>
  )
}

/** A cup seen from above, after the coffee cups left beside a painted board. */
export function CoffeeCup({ className = '' }: { className?: string }) {
  return (
    <svg className={`coffee-cup ${className}`} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <circle cx="60" cy="60" r="54" fill="#f1e6d0" stroke="#171316" strokeWidth="2" />
      <circle cx="60" cy="60" r="42" fill="none" stroke="#b9a67b" strokeWidth="1.5" strokeDasharray="2 5" />
      <path d="M92 52h14a8 8 0 0 1 0 16H92" fill="none" stroke="#171316" strokeWidth="5" />
      <circle cx="60" cy="60" r="32" fill="#f1e6d0" stroke="#171316" strokeWidth="3" />
      <circle cx="60" cy="60" r="25" fill="#5a3b2c" />
      <ellipse cx="54" cy="53" rx="8" ry="4" fill="#b9a67b" opacity=".5" />
    </svg>
  )
}
