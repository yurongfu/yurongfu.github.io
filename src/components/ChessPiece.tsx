import { PIECE_PATHS, type PieceKind } from './pieces'

export type { PieceKind }

type ChessPieceProps = {
  kind: PieceKind
  className?: string
  title?: string
}

/** A standalone piece glyph, for cards and labels. */
export function ChessPiece({ kind, className, title }: ChessPieceProps) {
  return (
    <svg
      className={className}
      viewBox="-36 -112 72 118"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <path d={PIECE_PATHS[kind]} />
    </svg>
  )
}
