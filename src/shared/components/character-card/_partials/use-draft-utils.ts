import { RATING_VALUES, type CharacterStatus, type RatingValue, type TierListValue } from '../../../data'
import { type CharacterData } from '../../../state/types'
import { useUserTags } from '../../../utils/use-user-tags'
import { toNumber } from '../../../utils/various'
import { type GenshinStats, type GenshinTalents, type GenshinTierLists } from '../_types'

const TIER_LIST_FIELDS = [
  ...['mainDps', 'subDps', 'support', 'exploration', 'story', 'aesthetic', 'personality'],
] as const satisfies readonly (keyof GenshinTierLists)[]

const STAT_FIELDS = [
  ...['level', 'hp', 'atk', 'def', 'critDmg', 'critRate', 'elemDmg', 'em', 'er'],
] as const satisfies readonly (keyof GenshinStats)[]

const TALENT_FIELDS = ['constLv', 'attackLv', 'skillLv', 'burstLv'] as const satisfies readonly (keyof GenshinTalents)[]

// In react-hook-form, undefined = default value, null = empty value
export interface CharacterDraft {
  rating: RatingValue | null
  status: CharacterStatus | null
  tags: string[]
  notes: string
  tierLists: Record<keyof GenshinTierLists, TierListValue | null>
  stats: Record<keyof GenshinStats, string>
  talents: Record<keyof GenshinTalents, string>
}

export const useDraftUtils = () => {
  const { sortTags } = useUserTags()

  const toDraftValue = (value?: number) => (value === undefined ? '' : String(value))

  const createNumberDraft = <K extends string>(
    fields: readonly K[],
    values?: Partial<Record<K, number>>,
  ): Record<K, string> => {
    const draft = {} as Record<K, string>
    for (const field of fields) {
      draft[field] = toDraftValue(values?.[field])
    }
    return draft
  }

  const buildNumberRecord = <K extends string>(
    fields: readonly K[],
    values: Record<K, string>,
  ): Partial<Record<K, number>> => {
    const result: Partial<Record<K, number>> = {}
    for (const field of fields) {
      const value = toNumber(values[field])
      if (value !== undefined) result[field] = value
    }
    return result
  }

  const buildTierLists = (tierLists: CharacterDraft['tierLists']): GenshinTierLists => {
    const result: GenshinTierLists = {}
    for (const field of TIER_LIST_FIELDS) {
      const value = tierLists[field]
      if (value !== null) result[field] = value
    }
    return result
  }

  const createDraft = (character: CharacterData): CharacterDraft => {
    const tierLists = {} as CharacterDraft['tierLists']
    for (const field of TIER_LIST_FIELDS) {
      tierLists[field] = character.tierLists?.[field] ?? null
    }

    return {
      tierLists,
      rating: RATING_VALUES.find((rating) => rating === character.rating) ?? null,
      status: character.status ?? null,
      tags: sortTags(character.tags ?? []),
      notes: character.notes ?? '',
      stats: createNumberDraft(STAT_FIELDS, character.stats),
      talents: createNumberDraft(TALENT_FIELDS, character.talents),
    }
  }

  const buildCharacter = (draft: CharacterDraft, character: CharacterData): CharacterData => {
    const tags = [...new Set(draft.tags.filter(Boolean))]
    const tierLists = buildTierLists(draft.tierLists)
    const stats = buildNumberRecord(STAT_FIELDS, draft.stats)
    const talents = buildNumberRecord(TALENT_FIELDS, draft.talents)

    return {
      ...character,
      rating: draft.rating ?? undefined,
      status: draft.status ?? undefined,
      tags: tags.length ? tags : undefined,
      notes: draft.notes || undefined,
      tierLists: Object.keys(tierLists).length ? tierLists : undefined,
      stats: Object.keys(stats).length ? stats : undefined,
      talents: Object.keys(talents).length ? talents : undefined,
    }
  }

  return { createDraft, buildCharacter }
}
