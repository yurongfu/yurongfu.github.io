import { DecorativeFrame } from './DecorativeFrame'
import { OrnamentalDivider } from './OrnamentalDivider'

export function Hero() {
  return (
    <section className="welcome" id="welcome" aria-labelledby="welcome-title">
      <div className="welcome__paper">
        <DecorativeFrame className="welcome__frame" />
        <p className="welcome__chapter">Chapter 01 <span>·</span> A small hello</p>
        <div className="welcome__portrait-wrap">
          <img
            className="welcome__portrait"
            src="/illustrations/commissioned-portrait.png"
            alt="Manga-style portrait of Yurong with purple roses, pearl chains, and a black ribbon, surrounded by an ornate black-and-white illustrated frame."
          />
          <span className="welcome__portrait-caption">
            keeper of this little archive
          </span>
        </div>
        <div className="welcome__copy">
          <h1 id="welcome-title">
            Dear
            <br />
            <span>visitor,</span>
          </h1>
          <OrnamentalDivider asset="rose" className="welcome__rule" />
          <p className="welcome__message">
            Welcome to my little corner of the internet! I&apos;m Yurong, a
            Computer Science student at UVA who loves building things, making
            music, and getting lost in stories.
          </p>
          <p className="welcome__message">
            Somewhere between code, theatre, philosophy, and a little bit of
            magic, this archive came to life. ♡
          </p>
          <p className="welcome__signature">Thank you for wandering in...</p>
          <a className="welcome__arcana" href="/arcana">
            Find your way to Projects / Arcana <span aria-hidden="true">→</span>
          </a>
        </div>
        <p className="welcome__margin-note" aria-hidden="true">
          filed under
          <br />
          dreams &amp; other things
        </p>
      </div>
    </section>
  )
}
