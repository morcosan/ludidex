type TagStyle = {
  bg: string
  text: string
  border: string
}
type Game = (typeof GAMES)[number]
type GameId = Game['id']
type RatingValue = (typeof RATING_VALUES)[number]
type TierListValue = (typeof TIER_LIST_VALUES)[number]
type CharacterStatus = (typeof CHARACTER_STATUSES)[number]
type TagColor = (typeof TAG_COLORS)[number]
type TeamSize = (typeof TEAM_SIZES)[number]
type TrialStatus = (typeof TRIAL_STATUSES)[number]
type TrialType = 'domain' | 'boss'

const GAMES = [
  {
    id: 'genshin',
    nameKey: 'genshin.label.genshin',
  },
] as const

const RATING_VALUES = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1] as const
const RATING_COLORS: Record<RatingValue, string> = {
  10: '#F2456B',
  9: '#E5484D',
  8: '#D23A3A',
  7: '#B82E2E',
  6: '#9C2424',
  5: '#801C1C',
  4: '#651515',
  3: '#4C0F0F',
  2: '#360A0A',
  1: '#220606',
} as const

const TIER_LIST_VALUES = ['SS', 'S', 'A', 'B', 'C', 'D', 'E', 'F'] as const
const TIER_LIST_COLORS: Record<TierListValue, string> = {
  SS: '#F0478F',
  S: '#E5484D',
  A: '#FF9A1F',
  B: '#D4C81E',
  C: '#6FC93A',
  D: '#1DB88A',
  E: '#5B93BD',
  F: '#9CA3AF',
} as const

const BACKGROUND_SWAP_INTERVAL = 15_000
const BACKGROUND_SWAP_DURATION = 3_000

const CHARACTER_STATUSES = ['maxed', 'main', 'building', 'benched', 'unused', 'pulling', 'missing', 'ignored'] as const
const CHARACTER_STATUS_COLORS: Record<CharacterStatus, string> = {
  maxed: '#F0478F',
  main: '#3DBE5C',
  building: '#2BA8E0',
  benched: '#8B7CF6',
  unused: '#A8754F',
  pulling: '#FF9A1F',
  missing: '#E5484D',
  ignored: '#7C8494',
} as const

const MAX_TEAM_SIZE = 4

const TAG_COLORS = ['red', 'orange', 'yellow', 'lime', 'green', 'cyan', 'blue', 'purple', 'pink'] as const
const TAG_STYLES: Record<TagColor, TagStyle> = {
  red: { bg: '#FEE2E2', text: '#991B1B', border: '#EF4444' },
  orange: { bg: '#FFEDD5', text: '#9A3412', border: '#FB923C' },
  yellow: { bg: '#FEF9C3', text: '#854D0E', border: '#FACC15' },
  lime: { bg: '#ECFCCB', text: '#3F6212', border: '#A3E635' },
  green: { bg: '#DAF5D3', text: '#1B5E20', border: '#5CCB4A' },
  cyan: { bg: '#CFFAFE', text: '#155E75', border: '#22D3EE' },
  blue: { bg: '#DBEAFE', text: '#1E40AF', border: '#60A5FA' },
  purple: { bg: '#EDE9FE', text: '#5B21B6', border: '#A78BFA' },
  pink: { bg: '#FBE4F6', text: '#9D174D', border: '#F062D8' },
}

const TEAM_SIZES = ['solo', 'duo', 'trio', 'quad'] as const

const TRIAL_STATUSES = ['victory', 'defeat', 'pending'] as const

export * from './genshin/_artifacts'
export * from './genshin/_bosses'
export * from './genshin/_characters'
export * from './genshin/_core'
export * from './genshin/_domains'
export * from './genshin/_enemy'
export * from './genshin/_weapons'
export {
  BACKGROUND_SWAP_DURATION,
  BACKGROUND_SWAP_INTERVAL,
  CHARACTER_STATUSES,
  CHARACTER_STATUS_COLORS,
  GAMES,
  MAX_TEAM_SIZE,
  RATING_COLORS,
  RATING_VALUES,
  TAG_COLORS,
  TAG_STYLES,
  TEAM_SIZES,
  TIER_LIST_COLORS,
  TIER_LIST_VALUES,
  TRIAL_STATUSES,
  type CharacterStatus,
  type Game,
  type GameId,
  type RatingValue,
  type TagColor,
  type TagStyle,
  type TeamSize,
  type TierListValue,
  type TrialStatus,
  type TrialType,
}
