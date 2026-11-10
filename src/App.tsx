import { ArcanaPage } from './ArcanaPage'
import { Hero } from './components/Hero'
import { Navigation } from './components/Navigation'
import { DecorativeFrame } from './components/DecorativeFrame'
import { OrnamentalDivider } from './components/OrnamentalDivider'
import { PetalCursorTrail } from './components/PetalCursorTrail'
import './App.css'

function AssetSlot({ label }: { label: string }) {
  return (
    <span className="asset-slot">
      <span aria-hidden="true">✧</span> {label}
    </span>
  )
}

function App() {
  if (window.location.pathname === '/arcana') {
    return <ArcanaPage />
  }

  return (
    <>
      <div className="site-shell" id="home">
        <Navigation />

      <div className="site-layout">
        <aside className="sidebar" aria-label="Site sidebar">
          <DecorativeFrame className="sidebar__frame" />
          <div className="sidebar__seal" aria-hidden="true">
            Y
          </div>
          <p className="sidebar__label">The little index</p>
          <nav className="sidebar-nav" aria-label="Main navigation">
            <a className="sidebar-nav__link sidebar-nav__link--current" href="#home">
              <span>01</span> Home
            </a>
            <a className="sidebar-nav__link" href="#welcome">
              <span>02</span> About
            </a>
            <a className="sidebar-nav__link sidebar-nav__link--arcana" href="/arcana">
              <span>✦</span> Projects / Arcana
            </a>
            <a className="sidebar-nav__link" href="#updates">
              <span>03</span> Diary
            </a>
            <a className="sidebar-nav__link" href="#news">
              <span>04</span> Fragments
            </a>
          </nav>

          <div className="sidebar__divider" aria-hidden="true">
            <OrnamentalDivider asset="rose-vine" className="sidebar__rose-divider" />
          </div>

          <p className="sidebar__label">Web decorations</p>
          <div className="sidebar__decorations">
            <img
              className="homepage-gif sidebar__bats"
              src="/assets/bats_gif.gif"
              alt=""
            />
          </div>
          <AssetSlot label="vintage star graphic" />

          <p className="sidebar__small-note">
            A personal corner
            <br />
            of the old web.
          </p>
        </aside>

        <main className="page-content">
          <Hero />

          <section className="news-note" id="news" aria-labelledby="news-title">
            <DecorativeFrame className="news-note__frame" />
            <div className="news-note__stamp" aria-hidden="true">
              NEWS
              <br />
              FROM
              <br />
              THE WEB
            </div>
            <div>
              <p className="eyebrow">A note from the keeper</p>
              <h2 id="news-title">Site news</h2>
              <p>
                <span className="placeholder-copy">[Placeholder: add a site update here.]</span>
              </p>
            </div>
            <OrnamentalDivider asset="moon-roses" className="news-note__ornament" />
          </section>

          <a className="arcana-link" href="/arcana" id="projects">
            <DecorativeFrame className="arcana-link__frame" />
            <span className="arcana-link__index">✦ A door to the collection ✦</span>
            <OrnamentalDivider asset="sword" className="arcana-link__sword" />
            <span className="arcana-link__title">Enter Projects / Arcana</span>
            <span className="arcana-link__arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </main>

        <aside className="right-rail" aria-label="Personal notes">
          <section className="update-panel" id="updates" aria-labelledby="updates-title">
            <DecorativeFrame className="update-panel__frame" />
            <p className="panel-kicker">Fresh ink · 01</p>
            <h2 id="updates-title">Latest updates</h2>
            <ul className="update-list">
              <li>
                <span className="update-list__date">— / — / —</span>
                <span className="placeholder-copy">[Placeholder update]</span>
              </li>
              <li>
                <span className="update-list__date">— / — / —</span>
                <span className="placeholder-copy">[Placeholder update]</span>
              </li>
              <li>
                <span className="update-list__date">— / — / —</span>
                <span className="placeholder-copy">[Placeholder update]</span>
              </li>
            </ul>
          </section>

          <section className="listening-note" aria-labelledby="listening-title">
            <DecorativeFrame className="listening-note__frame" />
            <span className="listening-note__ornament" aria-hidden="true">
              ♫
            </span>
            <p className="panel-kicker">A small soundtrack</p>
            <h2 id="listening-title">Currently listening</h2>
            <p className="placeholder-copy">[Placeholder: track / artist]</p>
            <AssetSlot label="music player badge" />
          </section>

          <section className="interests-note" aria-labelledby="interests-title">
            <DecorativeFrame className="interests-note__frame" />
            <p className="panel-kicker">On the mind</p>
            <h2 id="interests-title">Current interests</h2>
            <p className="placeholder-copy">[Placeholder: add current interests.]</p>
            <img
              className="homepage-gif interests-note__roses"
              src="/assets/roses.gif"
              alt=""
            />
            <div className="interests-note__scribble" aria-hidden="true">
              ✧ · · · ✧
            </div>
          </section>

          <div className="asset-well">
            <AssetSlot label="repeating lace / damask tile" />
            <AssetSlot label="gold filigree border" />
            <AssetSlot label="twinkling star GIF" />
          </div>
        </aside>
      </div>

        <footer className="site-footer">
          <OrnamentalDivider asset="rose" className="site-footer__divider" />
          <p>Hand-kept on the little web · Yurong&apos;s Archive</p>
          <p className="site-footer__counter">VISITORS: [counter asset slot]</p>
        </footer>
      </div>
      <PetalCursorTrail />
    </>
  )
}

export default App
