// Course content model. Content is data: each module is one file in
// src/course/modules, built from opened online sources and checked by you.

import type { FloorOptions } from '../floor/engine'

export type RegionId = 'fundamentals' | 'biomechanics' | 'learning' | 'offense' | 'defense' | 'drills' | 'craft'
export type Tier = 'basics' | 'building' | 'complex'
/** rule = rulebook / officiating; convention = coaching practice; research = studies; contested = good sources disagree */
export type Label = 'rule' | 'convention' | 'research' | 'contested'

export interface Source {
  id: string
  /** APA-style author: "Huber, J." or an organisation. */
  author: string
  year: string // "2026", "n.d."
  title: string
  publisher?: string
  url: string
  /** Date the page was opened when the module was written. */
  opened: string
  /** What kind of source it is; shown as a tag. Defaults to article. */
  kind?: SourceKind
}

export type SourceKind = 'article' | 'research' | 'rules' | 'federation' | 'clinic' | 'book' | 'video' | 'film' | 'playbook' | 'data'

export const KIND_NAME: Record<SourceKind, string> = {
  article: 'Article',
  research: 'Research',
  rules: 'Rule book',
  federation: 'Federation manual',
  clinic: 'Coach clinic notes',
  book: 'Book',
  video: 'Video',
  film: 'Film breakdown',
  playbook: 'Pro / college playbook',
  data: 'Stats / tracking data',
}

export interface Idea {
  text: string
  label: Label
  sources: string[]
}

/** A view of The Floor: an offensive set (built in or defined by the lesson), a defense, a starting beat. */
export type FloorRef = Pick<FloorOptions, 'set' | 'scheme' | 'coverage' | 'beat' | 'sets'>

export interface Scene {
  title: string
  caption: string
  floor: FloorRef
}

interface QBase {
  id: string
  /** Lesson the question tests (for the results screen). */
  lesson: number
  prompt: string
  explain: string
  sources?: string[]
  /** Optional board shown with the question (scenario questions). Not used by place questions, which carry their own. */
  floor?: FloorRef
}
export interface MCQuestion extends QBase {
  kind: 'mc'
  options: string[]
  answer: number
}
/** Self-marked against a model answer (Claude marks these once the tutor exists). */
export interface ShortQuestion extends QBase {
  kind: 'short'
  answer: string
}
/** Tap the court where a player belongs. Scored by distance in metres. */
export interface PlaceQuestion extends QBase {
  kind: 'place'
  floor: FloorRef
  /** Which defender (X1 = 0) is hidden and must be placed. The answer is the Floor's solved spot. */
  hide: number
  /** Metres counted as correct. */
  tolerance: number
}
export type Question = MCQuestion | ShortQuestion | PlaceQuestion

/**
 * "By the numbers": a table of figures with where they came from.
 * measured = counted or tracked data; study = a controlled study or meta-analysis;
 * lore = a figure coaches repeat that no source here has measured; derived = our arithmetic from sourced numbers; rule = rule book.
 */
export type DataKind = 'measured' | 'study' | 'lore' | 'derived' | 'rule'
export interface DataBlock {
  title: string
  kind: DataKind
  /** Who, when, how many: the sample the numbers come from. */
  sample: string
  columns: string[]
  rows: (string | number)[][]
  /** What a coach should take from it. Mark inferences in the text. */
  takeaways: string[]
  /** Limits of the data. */
  caveat?: string
  sources: string[]
}

export interface Lesson {
  title: string
  objective: string
  read: { source: string; note?: string }[]
  ideas: Idea[]
  scenes?: Scene[]
  check: Question[]
  coachIt?: string
  /** Optional correction or caveat callout. */
  note?: string
  /** Data tables shown after the key ideas. */
  data?: DataBlock[]
}

export interface Module {
  id: string
  number: number
  title: string
  region: RegionId
  tier: Tier
  goal: string
  minutes: number
  prereqs: string[]
  sources: Source[]
  lessons: Lesson[]
  /** Test question pool. Each attempt draws testSize of them, at least one per lesson. */
  test: Question[]
  /** How many pool questions one attempt uses. Default 12. */
  testSize?: number
  /** Unscored scenario and application questions: practise as often as you like. */
  practice?: Question[]
  /** Share of points needed to pass, 0 to 1. */
  passMark: number
}

export const REGION_NAME: Record<RegionId, string> = {
  fundamentals: 'Fundamentals',
  biomechanics: 'Biomechanics',
  learning: 'Learning science',
  offense: 'Offense',
  defense: 'Defense',
  drills: 'Drills and practice design',
  craft: 'Coaching craft',
}

export const DATA_KIND_NAME: Record<DataKind, string> = {
  measured: 'Measured data',
  study: 'Study result',
  lore: 'Coaching lore (unmeasured)',
  derived: 'Our arithmetic',
  rule: 'Rule book',
}

export const LABEL_NAME: Record<Label, string> = {
  rule: 'Rule',
  convention: 'Coaching convention',
  research: 'Research',
  contested: 'Contested',
}
