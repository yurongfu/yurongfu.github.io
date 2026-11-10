import { useState } from 'react'
import { projects, type TarotProject } from '../data/projects'
import { useArcaneEyeReveal } from '../hooks/useArcaneEyeReveal'
import { ArcaneEyeTransition } from './ArcaneEyeTransition'
import { OrnamentalDivider } from './OrnamentalDivider'
import { ProjectDetail } from './ProjectDetail'
import { TarotCard } from './TarotCard'
import './TarotDeck.css'

export function TarotDeck() {
  const [selectedProject, setSelectedProject] = useState<TarotProject | null>(
    null,
  )
  const { isRevealing, openWithReveal } = useArcaneEyeReveal()

  const openProject = (project: TarotProject) => {
    openWithReveal(() => setSelectedProject(project))
  }

  return (
    <>
      <main className="arcana-page" id="arcana">
        <header className="arcana-heading">
          <p className="arcana-heading__kicker">A private collection · Six Major Arcana</p>
          <h1>The Personal Arcana</h1>
          <p className="arcana-heading__intro">
            Six works kept like cards in an old illustrated book. Choose an
            image to open its record.
          </p>
          <OrnamentalDivider
            asset="moon-dragon"
            className="arcana-heading__dragon"
          />
          <OrnamentalDivider
            asset="sword"
            className="arcana-heading__divider"
          />
        </header>

        <section className="tarot-deck" aria-label="Project tarot cards">
          {projects.map((project, index) => (
            <TarotCard
              key={project.id}
              project={project}
              index={index}
              onOpen={openProject}
            />
          ))}
        </section>

        <p className="arcana-page__marginalia">
          Six emblems gathered from the working archive.
        </p>
      </main>
      <ProjectDetail
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ArcaneEyeTransition active={isRevealing} />
    </>
  )
}
