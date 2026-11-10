import { Navigation } from './components/Navigation'
import { OrnamentalDivider } from './components/OrnamentalDivider'
import { PetalCursorTrail } from './components/PetalCursorTrail'
import { TarotDeck } from './components/TarotDeck'

export function ArcanaPage() {
  return (
    <>
      <div className="site-shell">
        <Navigation />
        <div className="arcana-return-link">
          <a href="/">← Return to Yurong&apos;s Archive</a>
        </div>
        <TarotDeck />
        <footer className="site-footer">
          <OrnamentalDivider asset="rose" className="site-footer__divider" />
          <p>Hand-kept on the little web · Yurong&apos;s Archive</p>
          <span aria-hidden="true" />
        </footer>
      </div>
      <PetalCursorTrail />
    </>
  )
}
