import type { PieceKind } from '../components/ChessPiece'

export type ProjectLink = {
  label: string
  url: string
}

export type TarotProject = {
  id: string
  romanNumeral: string
  tarotTitle: string
  projectTitle: string
  category: string
  /** the chess piece that stands for this card on the board */
  piece: PieceKind
  keywords: string[]
  description: string
  technologies: string[]
  links: ProjectLink[]
}

export const projects: TarotProject[] = [
  {
    id: 'tower',
    piece: 'rook',
    romanNumeral: 'XVI',
    tarotTitle: 'The Tower',
    projectTitle: 'Apache HBase Reliability Research',
    category: 'Research / Open Source',
    keywords: ['Failure', 'Resilience', 'Repair'],
    description:
      'Investigated Apache HBase quota-accounting and table-state failures, reproduced bugs, and contributed fixes and regression tests upstream.',
    technologies: ['Java', 'Apache HBase', 'JUnit', 'Distributed Systems'],
    links: [
      {
        label: 'HBASE-30483 · Apache JIRA',
        url: 'https://issues.apache.org/jira/browse/HBASE-30483',
      },
      {
        label: 'HBASE-30484 · Apache JIRA',
        url: 'https://issues.apache.org/jira/browse/HBASE-30484',
      },
    ],
  },
  {
    id: 'magician',
    piece: 'bishop',
    romanNumeral: 'I',
    tarotTitle: 'The Magician',
    projectTitle: 'Intelligence Management System',
    category: 'Software Engineering',
    keywords: ['Knowledge', 'Order', 'Creation'],
    description:
      'Built a Java and SQLite intelligence-management application with authentication, a normalized relational schema, shared terminal/web control logic, and audit logging.',
    technologies: ['Java', 'SQLite', 'Gradle', 'MVC', 'HTTP'],
    links: [],
  },
  {
    id: 'chariot',
    piece: 'knight',
    romanNumeral: 'VII',
    tarotTitle: 'The Chariot',
    projectTitle: 'Ranked Matchmaking Service',
    category: 'Backend Engineering',
    keywords: ['Concurrency', 'Movement', 'Coordination'],
    description:
      'Developed a Go and Redis matchmaking prototype that ranks players with Sorted Sets and forms five-player rooms while simulating concurrent queue joins.',
    technologies: ['Go', 'Redis', 'Goroutines', 'WaitGroup'],
    links: [],
  },
  {
    id: 'moon',
    piece: 'queen',
    romanNumeral: 'XVIII',
    tarotTitle: 'The Moon',
    projectTitle: 'Umbra',
    category: 'Game Development',
    keywords: ['Dreams', 'Mystery', 'Storytelling'],
    description:
      'Led programming for a game-jam visual novel, developing state management and signal-based event logic for branching dialogue.',
    technologies: ['Godot', 'GDScript', 'JSON'],
    links: [{ label: 'Play Umbra · itch.io', url: 'https://ellaknee.itch.io/umbra' }],
  },
  {
    id: 'wheel-of-fortune',
    piece: 'pawn',
    romanNumeral: 'X',
    tarotTitle: 'Wheel of Fortune',
    projectTitle: 'Calendar Buddy',
    category: 'AI Application',
    keywords: ['Time', 'Discovery', 'Automation'],
    description:
      'Collaborated on an application that extracts event details from uploaded posters using a local LLM and generates calendar-compatible ICS files.',
    technologies: ['Python', 'Ollama', 'HTML', 'CSS'],
    links: [],
  },
  {
    id: 'judgement',
    piece: 'king',
    romanNumeral: 'XX',
    tarotTitle: 'Judgement',
    projectTitle: 'And Then There Were None — Sound Design',
    category: 'Creative / Audio',
    keywords: ['Sound', 'Memory', 'Revelation'],
    description:
      'Designed a theatrical surround-sound experience using Reaper and QLab, including a 13-cue sequence with spatial movement, fades, and flashback effects.',
    technologies: ['Reaper', 'QLab', 'Surround Mixing'],
    links: [],
  },
]
