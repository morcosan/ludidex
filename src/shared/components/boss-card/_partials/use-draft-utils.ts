import { RATING_VALUES, type RatingValue } from '../../../data'
import { type BossData } from '../../../state/types'

// In react-hook-form, undefined = default value, null = empty value
export interface BossDraft {
  rating: RatingValue | null
  notes: string
}

export const useDraftUtils = () => {
  const createDraft = (boss: BossData): BossDraft => ({
    rating: RATING_VALUES.find((rating) => rating === boss.rating) ?? null,
    notes: boss.notes ?? '',
  })

  const buildBoss = (draft: BossDraft, boss: BossData): BossData => ({
    ...boss,
    rating: draft.rating ?? undefined,
    notes: draft.notes || undefined,
  })

  return { createDraft, buildBoss }
}
