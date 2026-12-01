export type PieceKind = 'king' | 'queen' | 'rook' | 'bishop' | 'knight' | 'pawn'

/**
 * Flat, slightly angular chess-piece silhouettes, drawn around a base point
 * at (0, 0) and rising to about y = -100. Shared by the hero scene, the
 * tarot cards and the arcana board so every piece reads as one set.
 */
export const PIECE_PATHS: Record<PieceKind, string> = {
  pawn:
    'M-24 0H24L20-10H12L10-14L13-42H6C14-46 16-60 6-66C-4-72-18-62-12-50C-10-46-8-44-6-42H-13L-10-14L-12-10H-20Z',
  rook:
    'M-26 0H26L22-12H15L12-64H19V-84H10V-76H4V-84H-4V-76H-10V-84H-19V-64H-12L-15-12H-22Z',
  bishop:
    'M-24 0H24L20-11H12L9-46H14L16-52H6C18-62 16-78 2-90L-6-80L2-70L-6-74C-14-66-14-58-6-52H-16L-14-46H-9L-12-11H-20ZM0-92A5 5 0 1 1 0-102A5 5 0 1 1 0-92Z',
  knight:
    'M-26 0H26L22-12H15C18-30 22-52 12-72C6-84-4-92-14-96L-14-86C-24-80-32-68-34-56L-26-50L-16-58L-6-56C-12-46-16-30-14-12H-22Z',
  queen:
    'M-26 0H26L22-12H14L10-56H17L24-88L10-70L6-94L0-72L-6-94L-10-70L-24-88L-17-56H-10L-14-12H-22ZM0-98A4 4 0 1 1 0-106A4 4 0 1 1 0-98Z',
  king:
    'M-26 0H26L22-12H14L10-56H18C24-66 20-80 8-82V-88H14V-94H8V-100H-8V-94H-14V-88H-8V-82C-20-80-24-66-18-56H-10L-14-12H-22Z',
}
