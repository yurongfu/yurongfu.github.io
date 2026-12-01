import { useState, type CSSProperties } from 'react'
import { ArcaneEyeTransition } from './components/ArcaneEyeTransition'
import { PetalCursorTrail } from './components/PetalCursorTrail'
import { ProjectDetail } from './components/ProjectDetail'
import { SiteFooter, SiteHeader } from './components/SiteChrome'
import { TarotFace, type CardTone } from './components/TarotCard'
import { projects, type TarotProject } from './data/projects'
import { useArcaneEyeReveal } from './hooks/useArcaneEyeReveal'
import './App.css'

const tones: CardTone[] = ['ink', 'ivory', 'petrol', 'lilac', 'ivory', 'ink']
const tilts = [-2, 1.5, -1, 2, -1.5, 1]
const files = 'abcdefgh'

export function ArcanaPage() {
  const [selectedProject, setSelectedProject] = useState<TarotProject | null>(null)
  const { isRevealing, openWithReveal } = useArcaneEyeReveal()

  return (
    <>
      <div className="site-shell">
        <SiteHeader current="arcana" />

        <main className="arcana" id="arcana">
          <header className="arcana__heading">
            <a className="arcana__back" href="/">
              <span aria-hidden="true">←</span> Back to the board
            </a>
            <p className="eyebrow">A private collection · Six Major Arcana</p>
            <h1>
              The Personal <em>Arcana</em>
            </h1>
            <p className="arcana__intro">
              Every work is a card and every card is a piece. Choose one to
              turn it over and read its record.
            </p>
          </header>

          <section className="spread spread--arcana" aria-label="Project cards">
            <div className="spread__cloth" aria-hidden="true" />
            {/* the rest of the deck, face down, waiting to be drawn */}
            <span className="spread__deck" aria-hidden="true" />

            <ul className="spread__grid spread__grid--arcana">
              {projects.map((project, index) => (
                <li
                  key={project.id}
                  className={`tarot tarot--${tones[index]} tarot--draw`}
                  style={{ '--tilt': `${tilts[index]}deg` } as CSSProperties}
                >
                  <button
                    className="tarot__button"
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => openWithReveal(() => setSelectedProject(project))}
                  >
                    <TarotFace
                      numeral={project.romanNumeral}
                      arcana={project.tarotTitle}
                      piece={project.piece}
                      tone={tones[index]}
                      coord={`${files[index + 1]}${(index % 3) + 4}`}
                    />
                    <span className="tarot__reading">
                      <span className="tarot__kicker">{project.category}</span>
                      <span className="tarot__title">{project.projectTitle}</span>
                      <span className="tarot__keywords">{project.keywords.join(' · ')}</span>
                      <span className="tarot__link">
                        Turn the card <span aria-hidden="true">→</span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </main>

        <SiteFooter />
      </div>
      <ProjectDetail project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ArcaneEyeTransition active={isRevealing} />
      <PetalCursorTrail />
    </>
  )
}
