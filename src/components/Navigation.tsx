import { DecorativeFrame } from './DecorativeFrame'
import { OrnamentalDivider } from './OrnamentalDivider'

const lastUpdated = 'November 9, 2026'

export function Navigation() {
  return (
    <header className="masthead">
      <DecorativeFrame className="masthead__frame" />
      <a className="masthead__sigil" href="/" aria-label="Yurong's Archive home">
        Y
      </a>
      <div className="masthead__title">
        <p className="masthead__eyebrow">A personal corner of the strange web</p>
        <div className="masthead__title-row">
          <OrnamentalDivider
            asset="moon-dragon"
            className="masthead__dragon masthead__dragon--left"
          />
          <p className="masthead__wordmark">Yurong&apos;s Archive</p>
          <OrnamentalDivider
            asset="moon-dragon"
            className="masthead__dragon masthead__dragon--right"
          />
        </div>
      </div>
      <div className="masthead__banner-slot">
        <span className="masthead__updated">Last updated: {lastUpdated}</span>
      </div>
      <span className="masthead__moon" aria-hidden="true">
        ☾
      </span>
    </header>
  )
}
