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
            src="/illustrations/character.png"
            alt="Yurong in a richly detailed gothic dress, adorned with roses, lace, and crescent-moon jewelry."
          />
          <span className="welcome__portrait-caption">
            keeper of this little archive
          </span>
        </div>
        <div className="welcome__copy">
          <p className="welcome__overline">You have wandered into</p>
          <h1 id="welcome-title">
            Yurong&apos;s
            <br />
            <span>Archive</span>
          </h1>
          <OrnamentalDivider asset="rose" className="welcome__rule" />
          <p className="welcome__message">
            Welcome to my little corner of the web — a home for collected
            thoughts, creative work, and things I want to keep close.
          </p>
          <p className="welcome__signature">Please stay a little while.</p>
          <a className="welcome__arcana" href="#projects">
            Find your way to Projects / Arcana <span aria-hidden="true">→</span>
          </a>
        </div>
        <p className="welcome__margin-note" aria-hidden="true">
          filed under
          <br />
          dreams &amp; other things
        </p>
        <div className="welcome__lace-slot">
          [portrait lace-edge asset slot]
        </div>
      </div>
    </section>
  )
}
