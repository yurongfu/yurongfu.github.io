import type { TarotProject } from '../data/projects'
import { DecorativeFrame } from './DecorativeFrame'
import { OrnamentalDivider } from './OrnamentalDivider'
import { TarotEmblem } from './TarotEmblem'

type TarotCardProps = {
  project: TarotProject
  index: number
  onOpen: (project: TarotProject) => void
}

export function TarotCard({ project, index, onOpen }: TarotCardProps) {
  const projectDescription = `${project.romanNumeral}, ${project.tarotTitle}: ${project.projectTitle}. ${project.category}. Open project details.`

  return (
    <article className={`tarot-card tarot-card--${project.id}`}>
      <button
        className="tarot-card__button"
        type="button"
        aria-label={projectDescription}
        aria-haspopup="dialog"
        onClick={() => onOpen(project)}
      >
        <DecorativeFrame className="tarot-card__frame" />
        <span className="tarot-card__number tarot-card__content">{project.romanNumeral}</span>
        <span className="tarot-card__index tarot-card__content">
          ARCANA · {String(index + 1).padStart(2, '0')}
        </span>
        <span className="tarot-card__content tarot-card__illustration">
          <TarotEmblem projectId={project.id} />
        </span>
        <OrnamentalDivider
          asset={index % 2 === 0 ? 'rose' : 'rose-vine'}
          className="tarot-card__divider tarot-card__content"
        />
        <span className="tarot-card__title tarot-card__content">{project.tarotTitle}</span>
        <span className="tarot-card__project tarot-card__content">{project.projectTitle}</span>
        <span className="tarot-card__category tarot-card__content">{project.category}</span>
      </button>
    </article>
  )
}
