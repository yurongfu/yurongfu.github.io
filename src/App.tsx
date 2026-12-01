import { ArcanaPage } from './ArcanaPage'
import { AvatarScene } from './components/AvatarScene'
import { IntroOverlay } from './components/IntroOverlay'
import { PetalCursorTrail } from './components/PetalCursorTrail'
import { CoffeeCup, SiteFooter, SiteHeader } from './components/SiteChrome'
import { TarotCard } from './components/TarotCard'
import { projects } from './data/projects'
import './App.css'

function App() {
  if (window.location.pathname === '/arcana') {
    return <ArcanaPage />
  }

  return (
    <>
      <div className="site-shell">
        <SiteHeader current="home" />

        <main>
          <section className="hero" aria-labelledby="hero-title">
            <figure className="hero__card">
              <span className="hero__card-numeral" aria-hidden="true">
                0
              </span>
              <div className="hero__scene">
                <AvatarScene />
              </div>
              <figcaption className="hero__card-name">
                The Keeper <span aria-hidden="true">·</span> Yurong
              </figcaption>
            </figure>

            <div className="hero__copy">
              <p className="eyebrow">A personal archive, laid out as a game</p>
              <h1 id="hero-title">
                Dear <em>visitor,</em>
              </h1>
              <p className="hero__lede">
                This archive is built around one idea: finding fantasy inside
                everyday reality. Projects, music, stories and small pieces of
                my life are laid out here like tarot cards on a chessboard, and
                you can read them in any order.
              </p>
              <p className="hero__hint">
                <span className="hero__hint-mark" aria-hidden="true">
                  ♘
                </span>
                The ivory pieces on my board are doors. Hover over one, or just
                follow the cards below.
              </p>
              <div className="hero__moves">
                <a className="button button--gold" href="/arcana">
                  Draw the Arcana <span aria-hidden="true">→</span>
                </a>
                <a className="button button--ghost" href="#spread">
                  Read the spread <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </section>

          <section className="spread" id="spread" aria-labelledby="spread-title">
            <div className="spread__cloth" aria-hidden="true" />
            <CoffeeCup className="spread__cup spread__cup--one" />
            <CoffeeCup className="spread__cup spread__cup--two" />

            <header className="spread__heading">
              <p className="eyebrow">Six cards, face up</p>
              <h2 id="spread-title">The Spread</h2>
              <p>
                Each card is one corner of the archive. Read them in whatever
                order you like; that is how a spread works.
              </p>
            </header>

            <div className="spread__grid">
              <TarotCard
                id="about"
                numeral="II"
                arcana="The High Priestess"
                piece="bishop"
                coord="c8"
                tone="petrol"
                tilt={-2}
                kicker="About the keeper"
                title="A small hello"
              >
                <p>
                  I&apos;m Yurong, a Computer Science student at UVA who loves
                  building things, making music, and getting lost in stories.
                </p>
                <p>
                  Somewhere between code, theatre, philosophy, and a little bit
                  of magic, this archive came to life. ♡
                </p>
              </TarotCard>

              <TarotCard
                id="projects"
                numeral="I"
                arcana="The Magician"
                piece="knight"
                coord="e8"
                tone="ink"
                tilt={1.5}
                kicker="Projects"
                title="The Personal Arcana"
                className="tarot--feature"
              >
                <p>
                  {projects.length} works kept as Major Arcana: research,
                  backend systems, a game, an AI tool, and sound design for the
                  stage.
                </p>
                <a className="tarot__link" href="/arcana">
                  Enter the Arcana <span aria-hidden="true">→</span>
                </a>
              </TarotCard>

              <TarotCard
                id="diary"
                numeral="XVII"
                arcana="The Star"
                piece="rook"
                coord="g8"
                tone="lilac"
                tilt={-1}
                kicker="Fresh ink · November 9, 2026"
                title="Latest Updates"
              >
                <ul className="tarot__list">
                  <li>My little archive is finally online!</li>
                  <li>The Arcana collection is taking shape…</li>
                </ul>
              </TarotCard>

              <TarotCard
                numeral="VI"
                arcana="The Lovers"
                piece="queen"
                tone="ivory"
                tilt={2}
                kicker="A small soundtrack"
                title="On Repeat ♫"
              >
                <ul className="tarot__list">
                  <li>ATARASHII GAKKO!</li>
                  <li>Akina Nakamori</li>
                  <li>K-pop</li>
                </ul>
                <p className="tarot__aside">
                  Somewhere between Showa nostalgia and modern chaos. These are
                  my music preferences, not real-time listening activity.
                </p>
              </TarotCard>

              <TarotCard
                numeral="XVIII"
                arcana="The Moon"
                piece="king"
                tone="petrol"
                tilt={-1.5}
                kicker="On the mind"
                title="Current Obsessions ✧"
              >
                <p className="tarot__featured">Code Geass: Lelouch of the Rebellion</p>
                <p>Currently watching with my boyfriend ♡</p>
                <p className="tarot__aside">
                  Also into: vintage shoujo manga, gothic fantasy, and making
                  little things on the internet.
                </p>
              </TarotCard>

              <TarotCard
                id="notes"
                numeral="IX"
                arcana="The Hermit"
                piece="pawn"
                tone="ivory"
                tilt={1}
                kicker="A note from the keeper"
                title="Notes from the Keeper"
              >
                <p>
                  Welcome to the first edition of Yurong&apos;s Archive! This
                  little website is a growing collection of projects, stories,
                  experiments, and things I love.
                </p>
                <p>
                  There are still many squares to fill, so please come back and
                  visit again. ♡
                </p>
              </TarotCard>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
      <PetalCursorTrail />
      <IntroOverlay />
    </>
  )
}

export default App
