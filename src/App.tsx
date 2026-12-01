import { ArcanaPage } from './ArcanaPage'
import { Hero } from './components/Hero'
import { Navigation } from './components/Navigation'
import { DecorativeFrame } from './components/DecorativeFrame'
import { OrnamentalDivider } from './components/OrnamentalDivider'
import { PetalCursorTrail } from './components/PetalCursorTrail'
import { IntroOverlay } from './components/IntroOverlay'
import './App.css'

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
              THE ARCHIVE
            </div>
            <div>
              <p className="eyebrow">A note from the keeper</p>
              <h2 id="news-title">Notes from the Keeper</h2>
              <p className="news-note__body">
                Welcome to the first edition of Yurong&apos;s Archive! This
                little website is a growing collection of projects, stories,
                experiments, and things I love.
              </p>
              <p className="news-note__body">
                There are still many pages to fill, so please come back and
                visit again. ♡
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
            <h2 id="updates-title">Latest Updates</h2>
            <p className="update-list__date">November 9, 2026</p>
            <ul className="update-list">
              <li>
                My little archive is finally online!
              </li>
              <li>
                The Arcana collection is taking shape...
              </li>
            </ul>
          </section>

          <section className="listening-note" aria-labelledby="listening-title">
            <DecorativeFrame className="listening-note__frame" />
            <span className="listening-note__ornament" aria-hidden="true">
              ♫
            </span>
            <p className="panel-kicker">A small soundtrack</p>
            <h2 id="listening-title">On Repeat ♫</h2>
            <ul className="listening-note__artists">
              <li>ATARASHII GAKKO!</li>
              <li>Akina Nakamori</li>
              <li>K-pop</li>
            </ul>
            <p className="listening-note__caption">
              Somewhere between Showa nostalgia and modern chaos.
            </p>
            <p className="listening-note__disclaimer">
              These are my music preferences, not real-time listening activity.
            </p>
          </section>

          <section className="interests-note" aria-labelledby="interests-title">
            <DecorativeFrame className="interests-note__frame" />
            <p className="panel-kicker">On the mind</p>
            <h2 id="interests-title">Current Obsessions ✧</h2>
            <p className="interests-note__featured">
              Code Geass: Lelouch of the Rebellion
            </p>
            <p className="interests-note__caption">
              Currently watching with my boyfriend ♡
            </p>
            <p className="interests-note__also">
              Also into: vintage shoujo manga, gothic fantasy, and making
              little things on the internet.
            </p>
            <img
              className="homepage-gif interests-note__roses"
              src="/assets/roses.gif"
              alt=""
            />
            <div className="interests-note__scribble" aria-hidden="true">
              ✧ · · · ✧
            </div>
          </section>

        </aside>
      </div>

        <footer className="site-footer">
          <OrnamentalDivider asset="rose" className="site-footer__divider" />
          <p>Hand-kept on the little web · Yurong&apos;s Archive</p>
        </footer>
      </div>
      <PetalCursorTrail />
      <IntroOverlay />
    </>
  )
}

export default App
