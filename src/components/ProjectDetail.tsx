import { useEffect, useRef } from 'react'
import type { TarotProject } from '../data/projects'
import { ChessPiece } from './ChessPiece'

type ProjectDetailProps = {
  project: TarotProject | null
  onClose: () => void
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!project || !dialog || dialog.open) {
      return
    }

    dialog.showModal()
    closeButtonRef.current?.focus()
  }, [project])

  return (
    <dialog
      className="project-detail"
      ref={dialogRef}
      aria-labelledby="project-detail-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        dialogRef.current?.close()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          dialogRef.current?.close()
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dialogRef.current?.close()
        }
      }}
    >
      {project && (
        <article className="project-detail__paper">
          <button
            className="project-detail__close"
            type="button"
            ref={closeButtonRef}
            onClick={() => dialogRef.current?.close()}
            aria-label="Close project details"
          >
            Close <span aria-hidden="true">×</span>
          </button>
          <ChessPiece kind={project.piece} className="project-detail__piece" />
          <p className="project-detail__overline">
            {project.romanNumeral} · {project.tarotTitle}
          </p>
          <h2 id="project-detail-title">{project.projectTitle}</h2>
          <div className="project-detail__divider" aria-hidden="true" />
          <p className="project-detail__category">{project.category}</p>
          <p className="project-detail__description">{project.description}</p>

          <section aria-labelledby="project-keywords-title">
            <h3 id="project-keywords-title">Keywords</h3>
            <ul className="project-detail__keywords">
              {project.keywords.map((keyword) => (
                <li key={keyword}>{keyword}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="project-technologies-title">
            <h3 id="project-technologies-title">Technologies</h3>
            <ul className="project-detail__technologies">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </section>

          {project.links.length > 0 && (
            <section aria-labelledby="project-references-title">
              <h3 id="project-references-title">References</h3>
              <ul className="project-detail__links">
                {project.links.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      )}
    </dialog>
  )
}
