import { useTranslation } from 'react-i18next'
import { RATING_VALUES, type RatingValue } from '../../../data'
import { type BossData } from '../../../state/types'
import { useUserDataStore } from '../../../state/use-user-data'
import { useRankingLabels } from '../../../utils/use-ranking-labels'
import { useCardDraft } from '../../_shared/use-card-draft'
import { type UnsavedChange } from '../../unsaved-modal/unsaved-modal'
import { type BossCardProps } from '../_types'

export interface BossDraft {
  rating: RatingValue | null
  notes: string
}

export const useDraft = (props: BossCardProps) => {
  const { boss, onSave, opened, onClose } = props
  const { t } = useTranslation()
  const userPrefs = useUserDataStore((state) => state.userData?.preferences)
  const { formatRating } = useRankingLabels(userPrefs)

  const createDraft = (data: BossData): BossDraft => ({
    rating: RATING_VALUES.find((rating) => rating === data.rating) ?? null,
    notes: data.notes ?? '',
  })

  const buildUserData = (draft: BossDraft, data: BossData): BossData => ({
    ...data,
    rating: draft.rating ?? undefined,
    notes: draft.notes || undefined,
  })

  const formatChanges = (initial: BossDraft, updated: BossDraft) => {
    const changes: UnsavedChange[] = []
    const add = (label: string, oldValue: unknown, newValue: unknown) => changes.push({ label, oldValue, newValue })

    if (updated.rating !== undefined) {
      add(t('general.label.rating'), formatRating(initial?.rating), formatRating(updated.rating))
    }
    if (updated.notes !== undefined) {
      add(t('general.label.notes'), initial?.notes, updated.notes)
    }

    return changes
  }

  return useCardDraft({
    data: boss,
    resetKey: boss,
    opened,
    createDraft,
    buildUserData,
    formatChanges,
    onClose,
    onSave,
  })
}
