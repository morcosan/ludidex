import { type GenshinCharacter } from '@app-shared/data'
import { type CharacterLabel, type GenshinCharacterUserData } from '@app-shared/state/types'
import { type ViewType } from '@app-shared/utils/use-view-options'

type CharViewType = (typeof CHAR_VIEW_TYPES)[number]
type CharSortViewType = Extract<CharViewType, `sort-${string}`>
type CharTierViewType = Extract<CharViewType, `tier-${string}`>
type CharTierListKey = keyof NonNullable<GenshinCharacterUserData['tierLists']>
type CharStatKey = keyof NonNullable<GenshinCharacterUserData['stats']>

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
  return (_: GenshinCharacter, userData?: GenshinCharacterUserData) => userData?.stats?.[stat]
}

interface ViewConfig {
  step: number
  getValue: (character: GenshinCharacter, userData?: GenshinCharacterUserData) => number | undefined
  type: 'default' | 'percent'
  label?: CharacterLabel
}

const CHAR_VIEW_CONFIGS: Record<CharSortViewType, ViewConfig> = {
  'sort-level': { step: 5, getValue: getStatValueFn('level'), label: 'level', type: 'default' },
  'sort-hp': { step: 5000, getValue: getStatValueFn('hp'), label: 'hp', type: 'default' },
  'sort-atk': { step: 100, getValue: getStatValueFn('atk'), label: 'atk', type: 'default' },
  'sort-def': { step: 100, getValue: getStatValueFn('def'), label: 'def', type: 'default' },
  'sort-em': { step: 100, getValue: getStatValueFn('em'), label: 'em', type: 'default' },
  'sort-er': { step: 10, getValue: getStatValueFn('er'), type: 'percent', label: 'er' },
  'sort-crit-rate': { step: 10, getValue: getStatValueFn('critRate'), type: 'percent', label: 'critRate' },
  'sort-crit-dmg': { step: 10, getValue: getStatValueFn('critDmg'), type: 'percent', label: 'critDmg' },
  'sort-base-attack': { step: 10, getValue: (c: GenshinCharacter) => c.na1HitDmg[1] || undefined, type: 'percent' },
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
