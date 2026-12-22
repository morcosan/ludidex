import { type CharacterData } from '@app-shared/state/types'
import { type BaseViewId } from '../_shared/view-nav-utils'

type PageViewId = (typeof PAGE_VIEW_IDS)[number]
type SortPageViewId = Extract<PageViewId, `sort-${string}`>
type TierPageViewId = Extract<PageViewId, `tier-${string}`>
type CharTierListKey = keyof NonNullable<CharacterData['tierLists']>
type CharStatKey = keyof NonNullable<CharacterData['stats']>

const PAGE_VIEW_IDS = [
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
  'sort-stats-level',
  'sort-stats-consts',
  'sort-stats-talents',
  'sort-stats-hp',
  'sort-stats-atk',
  'sort-stats-def',
  'sort-stats-em',
  'sort-stats-er',
  'sort-stats-crit-rate',
  'sort-stats-crit-dmg',
  'sort-stats-base-attack',
] as const satisfies BaseViewId[]

const getStatValueFn = (stat: CharStatKey) => {
  return (character: CharacterData) => character.stats?.[stat]
}

const getTalentsValue = (character: CharacterData) => {
  const { attackLv = 0, skillLv = 0, burstLv = 0 } = character.stats ?? {}
  return attackLv + skillLv + burstLv || undefined
}

interface PageViewConfig {
  step: number
  getValue: (character: CharacterData) => number | undefined
  type?: 'default' | 'percent'
  maxValue?: number
}

const PAGE_VIEW_CONFIGS: Record<SortPageViewId, PageViewConfig> = {
  'sort-stats-level': { step: 5, getValue: getStatValueFn('level') },
  'sort-stats-consts': { step: 1, getValue: (char: CharacterData) => char.stats?.constLv, maxValue: 6 },
  'sort-stats-talents': { step: 3, getValue: getTalentsValue },
  'sort-stats-hp': { step: 5000, getValue: getStatValueFn('hp') },
  'sort-stats-atk': { step: 100, getValue: getStatValueFn('atk') },
  'sort-stats-def': { step: 100, getValue: getStatValueFn('def') },
  'sort-stats-em': { step: 100, getValue: getStatValueFn('em') },
  'sort-stats-er': { step: 10, getValue: getStatValueFn('er'), type: 'percent' },
  'sort-stats-crit-rate': { step: 10, getValue: getStatValueFn('critRate'), type: 'percent' },
  'sort-stats-crit-dmg': { step: 10, getValue: getStatValueFn('critDmg'), type: 'percent' },
  'sort-stats-base-attack': {
    step: 10,
    getValue: (char: CharacterData) => char.na1HitDmg[1] || undefined,
    type: 'percent',
  },
}

const TIER_KEYS_BY_PAGE_VIEW = {
  'tier-main-dps': 'mainDps',
  'tier-sub-dps': 'subDps',
  'tier-support': 'support',
  'tier-exploration': 'exploration',
  'tier-story': 'story',
  'tier-aesthetic': 'aesthetic',
  'tier-personality': 'personality',
} as const satisfies Record<TierPageViewId, CharTierListKey>

export {
  PAGE_VIEW_CONFIGS,
  PAGE_VIEW_IDS,
  TIER_KEYS_BY_PAGE_VIEW,
  type PageViewId,
  type SortPageViewId,
  type TierPageViewId,
}
