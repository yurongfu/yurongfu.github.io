export function Navigation() {
  return (
    <header className="masthead">
      <a className="masthead__sigil" href="#home" aria-label="Yurong's Archive home">
        Y
      </a>
      <div className="masthead__title">
        <p className="masthead__eyebrow">A personal corner of the strange web</p>
        <p className="masthead__wordmark">Yurong&apos;s Archive</p>
      </div>
      <div className="masthead__banner-slot">
        <span className="masthead__banner-label">Masthead illustration slot</span>
        <span className="masthead__updated">Last tended: [date placeholder]</span>
      </div>
      <span className="masthead__moon" aria-hidden="true">
        ☾
      </span>
    </header>
  )
}
