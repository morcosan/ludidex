import { useTranslation } from 'react-i18next'
import { RATING_VALUES, type CharacterStatus, type RatingValue, type TierListValue } from '../../../data'
import { type CharacterData } from '../../../state/types'
import { useUserDataStore } from '../../../state/use-user-data'
import { useRankingLabels } from '../../../utils/use-ranking-labels'
import { useUserTags } from '../../../utils/use-user-tags'
import { toNumber } from '../../../utils/various'
import { useCardDraft } from '../../_shared/use-card-draft'
import { type UnsavedChange } from '../../unsaved-modal/unsaved-modal'
import { type CharacterCardProps, type GenshinStats, type GenshinTierLists } from '../_types'
import { useDataRows } from './use-data-rows'

const TIER_LIST_FIELDS = [
  'mainDps',
  'subDps',
  'support',
  'exploration',
  'story',
  'aesthetic',
  'personality',
] as const satisfies readonly (keyof GenshinTierLists)[]

const STAT_FIELDS = [
  'level',
  'constLv',
  'attackLv',
  'skillLv',
  'burstLv',
  'hp',
  'atk',
  'def',
  'critDmg',
  'critRate',
  'elemDmg',
  'em',
  'er',
] as const satisfies readonly (keyof GenshinStats)[]

export interface CharacterDraft {
  rating: RatingValue | null
  status: CharacterStatus | null
  tags: string[]
  notes: string
  tierLists: Record<keyof GenshinTierLists, TierListValue | null>
  stats: Record<keyof GenshinStats, string>
}

export const useDraft = (props: CharacterCardProps) => {
  const { character, onSave, opened, onClose } = props
  const { t } = useTranslation()
  const { sortTags } = useUserTags()
  const userPrefs = useUserDataStore((state) => state.userData?.preferences)
  const { formatRating, formatTierList } = useRankingLabels(userPrefs)
  const { dataSections, allStatRows, tierListRows } = useDataRows(props)

  const createDraft = (data: CharacterData): CharacterDraft => {
    const tierLists = {} as CharacterDraft['tierLists']
    for (const field of TIER_LIST_FIELDS) {
      tierLists[field] = data.tierLists?.[field] ?? null
    }
    return {
      tierLists,
      rating: RATING_VALUES.find((rating) => rating === data.rating) ?? null,
      status: data.status ?? null,
      tags: sortTags(data.tags ?? []),
      notes: data.notes ?? '',
      stats: createNumberDraft(STAT_FIELDS, data.stats),
    }
  }

  const buildUserData = (draft: CharacterDraft, data: CharacterData): CharacterData => {
    const tags = [...new Set(draft.tags.filter(Boolean))]
    const tierLists = buildTierLists(draft.tierLists)
    const stats = buildNumberRecord(STAT_FIELDS, draft.stats)
    return {
      ...data,
      rating: draft.rating ?? undefined,
      status: draft.status ?? undefined,
      tags: tags.length ? tags : undefined,
      notes: draft.notes || undefined,
      tierLists: Object.keys(tierLists).length ? tierLists : undefined,
      stats: Object.keys(stats).length ? stats : undefined,
    }
  }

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

  const formatChanges = (initial: CharacterDraft, updated: CharacterDraft) => {
    const changes: UnsavedChange[] = []
    const add = (label: string, oldValue: unknown, newValue: unknown) => changes.push({ label, oldValue, newValue })

    if (updated.rating !== undefined) {
      add(t('general.label.rating'), formatRating(initial?.rating), formatRating(updated.rating))
    }
    if (updated.status !== undefined) {
      add(
        t('general.label.status'),
        initial?.status && t(`genshin.status.${initial.status}`),
        updated.status && t(`genshin.status.${updated.status}`),
      )
    }
    if (updated.tags !== undefined) {
      add(t('general.label.tags'), initial?.tags, updated.tags)
    }
    if (updated.notes !== undefined) {
      add(t('general.label.notes'), initial?.notes, updated.notes)
    }
    for (const { name, label } of tierListRows) {
      if (updated.tierLists?.[name] !== undefined) {
        add(label, formatTierList(initial?.tierLists?.[name]), formatTierList(updated.tierLists[name]))
      }
    }
    for (const { name, label, format, percent } of allStatRows) {
      if (updated.stats?.[name] !== undefined) {
        add(
          label,
          formatStat(initial?.stats?.[name] ?? '', format, percent),
          formatStat(updated.stats[name], format, percent),
        )
      }
    }

    return changes
  }

  const formatStat = (value: string, format?: (value: string) => string, percent?: boolean) => {
    if (!value.trim()) return '--'
    const formatted = format ? format(value) : value
    return percent ? `${formatted}%` : formatted
  }

  return {
    ...useCardDraft({
      data: character,
      resetKey: character,
      opened,
      createDraft,
      buildUserData,
      formatChanges,
      onClose,
      onSave,
    }),
    dataSections,
    tierListRows,
  }
}
