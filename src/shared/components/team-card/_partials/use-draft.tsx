import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import {
  GENSHIN_CHARACTERS_BY_ID,
  MAX_TEAM_SIZE,
  RATING_VALUES,
  type RatingValue,
  type TierListValue,
} from '../../../data'
import { type TeamData } from '../../../state/types'
import { useUserDataStore } from '../../../state/use-user-data'
import { packTeamId } from '../../../state/utils'
import { useRankingLabels } from '../../../utils/use-ranking-labels'
import { useUserTags } from '../../../utils/use-user-tags'
import { parseUserInput } from '../../../utils/various'
import { useCardDraft } from '../../_shared/use-card-draft'
import { type UnsavedChange } from '../../unsaved-modal/unsaved-modal'
import { type GenshinTierLists, type TeamCardProps } from '../_types'

export interface TeamDraft {
  charIds: (string | null)[]
  name: string
  rating: RatingValue | null
  tags: string[]
  notes: string
  tierLists: Record<keyof GenshinTierLists, TierListValue | null>
}

export const useDraft = (props: TeamCardProps) => {
  const { team, editing, onSave, opened, onClose } = props

  const { t } = useTranslation()
  const { sortTags } = useUserTags()
  const userPrefs = useUserDataStore((state) => state.userData?.preferences)
  const { formatRating, formatTierList } = useRankingLabels(userPrefs)
  const tierListRows: { name: keyof GenshinTierLists; label: string }[] = useMemo(() => {
    return [
      { name: 'synergy', label: t('general.label.synergy') },
      { name: 'story', label: t('general.label.story') },
      { name: 'aesthetic', label: t('general.label.aesthetic') },
      { name: 'affinity', label: t('general.label.affinity') },
    ]
  }, [t])
  const TIER_LIST_FIELDS = [
    ...['synergy', 'story', 'aesthetic', 'affinity'],
  ] as const satisfies readonly (keyof GenshinTierLists)[]

  const buildTierLists = (tierLists: TeamDraft['tierLists']): GenshinTierLists => {
    const result: GenshinTierLists = {}
    for (const field of TIER_LIST_FIELDS) {
      const value = tierLists[field]
      if (value !== null) result[field] = value
    }
    return result
  }

  const createDraft = (data: TeamData): TeamDraft => {
    const tierLists = {} as TeamDraft['tierLists']
    for (const field of TIER_LIST_FIELDS) {
      tierLists[field] = data.tierLists?.[field] ?? null
    }
    return {
      tierLists,
      charIds: Array.from({ length: MAX_TEAM_SIZE }, (_, index) => data.charIds[index] ?? null),
      name: data.name,
      rating: RATING_VALUES.find((rating) => rating === data.rating) ?? null,
      tags: sortTags(data.tags ?? []),
      notes: data.notes ?? '',
    }
  }

  const buildUserData = (draft: TeamDraft, data: TeamData): TeamData => {
    const charIds = [...new Set(draft.charIds.filter((id): id is string => Boolean(id)))]
    const tags = [...new Set(draft.tags.filter(Boolean))]
    const tierLists = buildTierLists(draft.tierLists)
    return {
      id: packTeamId(charIds),
      charIds,
      name: parseUserInput(draft.name),
      ...(draft.rating === null ? {} : { rating: draft.rating }),
      ...(tags.length === 0 ? {} : { tags }),
      ...(draft.notes ? { notes: draft.notes } : {}),
      ...(Object.keys(tierLists).length === 0 ? {} : { tierLists }),
      ...(data.bossFights === undefined ? {} : { bossFights: data.bossFights }),
      ...(data.domainTrials === undefined ? {} : { domainTrials: data.domainTrials }),
    }
  }

  const resetKey = JSON.stringify([
    editing,
    team.id,
    team.name,
    team.rating,
    team.notes,
    team.charIds,
    team.tags,
    team.tierLists,
  ])

  const formatChanges = (initial: TeamDraft, updated: TeamDraft) => {
    const changes: UnsavedChange[] = []
    const add = (label: string, oldValue: unknown, newValue: unknown) => changes.push({ label, oldValue, newValue })

    if (updated.name !== undefined) {
      add(t('general.label.name'), initial?.name, updated.name)
    }
    if (updated.rating !== undefined) {
      add(t('general.label.rating'), formatRating(initial?.rating), formatRating(updated.rating))
    }
    if (updated.charIds !== undefined) {
      add(t('genshin.label.teamMembers'), formatMembers(initial?.charIds ?? []), formatMembers(updated.charIds))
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
    return changes
  }

  const formatMembers = (charIds: (string | null | undefined)[]) => {
    return charIds.filter((id): id is string => Boolean(id)).map((id) => GENSHIN_CHARACTERS_BY_ID[id]?.name ?? id)
  }

  return {
    ...useCardDraft({
      data: team,
      resetKey,
      opened,
      editing,
      createDraft,
      buildUserData,
      formatChanges,
      onClose,
      onSave,
    }),
    tierListRows,
  }
}
