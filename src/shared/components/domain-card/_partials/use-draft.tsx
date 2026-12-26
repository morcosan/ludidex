import { useTranslation } from 'react-i18next'
import { RATING_VALUES, type RatingValue } from '../../../data'
import { type DomainData } from '../../../state/types'
import { useUserDataStore } from '../../../state/use-user-data'
import { useRankingLabels } from '../../../utils/use-ranking-labels'
import { useCardDraft } from '../../_shared/use-card-draft'
import { type UnsavedChange } from '../../unsaved-modal/unsaved-modal'
import { type DomainCardProps } from '../_types'

export interface DomainDraft {
  rating: RatingValue | null
  notes: string
}

export const useDraft = (props: DomainCardProps) => {
  const { domain, onSave, opened, onClose } = props
  const { t } = useTranslation()
  const userPrefs = useUserDataStore((state) => state.userData?.preferences)
  const { formatRating } = useRankingLabels(userPrefs)

  const createDraft = (data: DomainData): DomainDraft => ({
    rating: RATING_VALUES.find((rating) => rating === data.rating) ?? null,
    notes: data.notes ?? '',
  })

  const buildUserData = (draft: DomainDraft, data: DomainData): DomainData => ({
    ...data,
    rating: draft.rating ?? undefined,
    notes: draft.notes || undefined,
  })

  const formatChanges = (initial: DomainDraft, updated: DomainDraft) => {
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
    data: domain,
    resetKey: domain,
    opened,
    createDraft,
    buildUserData,
    formatChanges,
    onClose,
    onSave,
  })
}
