import type { PieceKind } from '../components/pieces'
import { projects, type ProjectLink } from './projects'

/**
 * Everything on the homepage is a piece on one board.
 * Crimson pieces are projects (the Arcana); ivory pieces hold the rest
 * of the archive: who Yurong is, what's new, what's on repeat.
 */
export type BoardEntry = {
  id: string
  side: 'red' | 'ivory'
  piece: PieceKind
  /** board square, a1 (near left) to h8 (far right) */
  square: string
  numeral: string
  arcana: string
  title: string
  category: string
  body: string[]
  list?: { label: string; items: string[] }[]
  note?: string
  image?: { src: string; alt: string }
  links: ProjectLink[]
}

const projectSquares: Record<string, string> = {
  tower: 'a3',
  magician: 'c4',
  chariot: 'f3',
  moon: 'd2',
  'wheel-of-fortune': 'h4',
  judgement: 'e4',
}

const projectEntries: BoardEntry[] = projects.map((project) => ({
  id: project.id,
  side: 'red',
  piece: project.piece,
  square: projectSquares[project.id],
  numeral: project.romanNumeral,
  arcana: project.tarotTitle,
  title: project.projectTitle,
  category: project.category,
  body: [project.description],
  list: [
    { label: 'Keywords', items: project.keywords },
    { label: 'Technologies', items: project.technologies },
  ],
  links: project.links,
}))

const personalEntries: BoardEntry[] = [
  {
    id: 'about',
    side: 'ivory',
    piece: 'queen',
    square: 'd7',
    numeral: 'II',
    arcana: 'The High Priestess',
    title: 'A small hello',
    category: 'About the keeper · 0, The Keeper',
    image: {
      src: '/avatar/keeper-portrait.webp',
      alt: 'The keeper, drawn as an old storybook plate: a red-haired girl in a wine velvet gown lying on a checkered floor, gripping a giant red pawn, castles in the dark forest behind her.',
    },
    body: [
      "I'm Yurong, a Computer Science student at UVA who loves building things, making music, and getting lost in stories.",
      'Somewhere between code, theatre, philosophy, and a little bit of magic, this archive came to life. ♡',
    ],
    links: [],
  },
  {
    id: 'updates',
    side: 'ivory',
    piece: 'rook',
    square: 'a7',
    numeral: 'XVII',
    arcana: 'The Star',
    title: 'Latest Updates',
    category: 'Fresh ink · November 9, 2026',
    body: [],
    list: [
      {
        label: 'News',
        items: ['My little archive is finally online!', 'The Arcana collection is taking shape…'],
      },
    ],
    links: [],
  },
  {
    id: 'music',
    side: 'ivory',
    piece: 'bishop',
    square: 'g7',
    numeral: 'VI',
    arcana: 'The Lovers',
    title: 'On Repeat ♫',
    category: 'A small soundtrack',
    body: ['Somewhere between Showa nostalgia and modern chaos.'],
    list: [{ label: 'Artists', items: ['ATARASHII GAKKO!', 'Akina Nakamori', 'K-pop'] }],
    note: 'These are my music preferences, not real-time listening activity.',
    links: [],
  },
  {
    id: 'obsessions',
    side: 'ivory',
    piece: 'knight',
    square: 'b6',
    numeral: 'XVIII',
    arcana: 'The Moon',
    title: 'Current Obsessions ✧',
    category: 'On the mind',
    body: [
      'Code Geass: Lelouch of the Rebellion, currently watching with my boyfriend ♡',
      'Also into: vintage shoujo manga, gothic fantasy, and making little things on the internet.',
    ],
    links: [],
  },
  {
    id: 'notes',
    side: 'ivory',
    piece: 'pawn',
    square: 'f6',
    numeral: 'IX',
    arcana: 'The Hermit',
    title: 'Notes from the Keeper',
    category: 'A note from the keeper',
    body: [
      "Welcome to the first edition of Yurong's Archive! This little website is a growing collection of projects, stories, experiments, and things I love.",
      'There are still many squares to fill, so please come back and visit again. ♡',
    ],
    links: [],
  },
]

export const boardEntries: BoardEntry[] = [...projectEntries, ...personalEntries]
