import { type CharacterData, type CharacterLabel } from '@app-shared/state/types'
import { type ViewType } from '@app-shared/utils/use-view-options'

type CharViewType = (typeof CHAR_VIEW_TYPES)[number]
type CharSortViewType = Extract<CharViewType, `sort-${string}`>
type CharTierViewType = Extract<CharViewType, `tier-${string}`>
type CharTierListKey = keyof NonNullable<CharacterData['tierLists']>
type CharStatKey = keyof NonNullable<CharacterData['stats']>

const CHAR_VIEW_TYPES = [
  'default',
  'rating',
  'status',
  'tier-main-dps',
  'tier-sub-dps',
  'tier-support',
  'tier-exploration',
  'tier-story',
  'tier-aesthetic',
  'tier-personality',
  'sort-level',
  'sort-consts',
  'sort-talents',
  'sort-hp',
  'sort-atk',
  'sort-def',
  'sort-em',
  'sort-er',
  'sort-crit-rate',
  'sort-crit-dmg',
  'sort-base-attack',
] as const satisfies readonly ViewType[]

const getStatValueFn = (stat: CharStatKey) => {
  return (character: CharacterData) => character.stats?.[stat]
}

const getTalentsValue = (character: CharacterData) => {
  const { attackLv = 0, skillLv = 0, burstLv = 0 } = character.talents ?? {}
  return attackLv + skillLv + burstLv || undefined
}

interface ViewConfig {
  step: number
  getValue: (character: CharacterData) => number | undefined
  type: 'default' | 'percent'
  label?: CharacterLabel
  maxValue?: number
}

const CHAR_VIEW_CONFIGS: Record<CharSortViewType, ViewConfig> = {
  'sort-level': { step: 5, getValue: getStatValueFn('level'), label: 'level', type: 'default' },
  'sort-consts': { step: 1, getValue: (char: CharacterData) => char.talents?.constLv, type: 'default', maxValue: 6 },
  'sort-talents': { step: 3, getValue: getTalentsValue, type: 'default' },
  'sort-hp': { step: 5000, getValue: getStatValueFn('hp'), label: 'hp', type: 'default' },
  'sort-atk': { step: 100, getValue: getStatValueFn('atk'), label: 'atk', type: 'default' },
  'sort-def': { step: 100, getValue: getStatValueFn('def'), label: 'def', type: 'default' },
  'sort-em': { step: 100, getValue: getStatValueFn('em'), label: 'em', type: 'default' },
  'sort-er': { step: 10, getValue: getStatValueFn('er'), type: 'percent', label: 'er' },
  'sort-crit-rate': { step: 10, getValue: getStatValueFn('critRate'), type: 'percent', label: 'critRate' },
  'sort-crit-dmg': { step: 10, getValue: getStatValueFn('critDmg'), type: 'percent', label: 'critDmg' },
  'sort-base-attack': { step: 10, getValue: (char: CharacterData) => char.na1HitDmg[1] || undefined, type: 'percent' },
}

const CHAR_TIER_KEYS_BY_VIEW = {
  'tier-main-dps': 'mainDps',
  'tier-sub-dps': 'subDps',
  'tier-support': 'support',
  'tier-exploration': 'exploration',
  'tier-story': 'story',
  'tier-aesthetic': 'aesthetic',
  'tier-personality': 'personality',
} as const satisfies Record<CharTierViewType, CharTierListKey>

export {
  CHAR_TIER_KEYS_BY_VIEW,
  CHAR_VIEW_CONFIGS,
  CHAR_VIEW_TYPES,
  type CharSortViewType,
  type CharTierViewType,
  type CharViewType,
}
