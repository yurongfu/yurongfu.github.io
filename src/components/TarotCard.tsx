import type { CSSProperties, ReactNode } from 'react'
import { ChessPiece, type PieceKind } from './ChessPiece'

export type CardTone = 'ivory' | 'petrol' | 'ink' | 'lilac'

type TarotFaceProps = {
  numeral: string
  arcana: string
  piece: PieceKind
  tone?: CardTone
  coord?: string
}

/** The illustrated half of a card: numeral, a piece on its square, the arcana name. */
export function TarotFace({ numeral, arcana, piece, tone = 'ivory', coord }: TarotFaceProps) {
  return (
    <span className="tarot__face" aria-hidden="true">
      <span className="tarot__numeral">{numeral}</span>
      {coord && <span className="tarot__coord">{coord}</span>}
      <span className={`tarot__window tarot__window--${tone}`}>
        <span className="tarot__checks" />
        <ChessPiece kind={piece} className="tarot__piece" />
      </span>
      <span className="tarot__arcana">{arcana}</span>
    </span>
  )
}

type TarotCardProps = TarotFaceProps & {
  id?: string
  tilt?: number
  title: string
  kicker?: string
  children?: ReactNode
  className?: string
}

/** A card laid on the table, with its reading written underneath. */
export function TarotCard({
  id,
  tilt = 0,
  title,
  kicker,
  children,
  className = '',
  ...face
}: TarotCardProps) {
  const headingId = id ? `${id}-title` : undefined
  return (
    <article
      id={id}
      className={`tarot tarot--${face.tone ?? 'ivory'} ${className}`}
      style={{ '--tilt': `${tilt}deg` } as CSSProperties}
      aria-labelledby={headingId}
    >
      <TarotFace {...face} />
      <div className="tarot__reading">
        {kicker && <p className="tarot__kicker">{kicker}</p>}
        <h2 id={headingId} className="tarot__title">
          {title}
        </h2>
        {children}
      </div>
    </article>
  )
}
