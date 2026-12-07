import { RATING_VALUES, type RatingValue } from '../../../data'
import { type DomainData } from '../../../state/types'

// In react-hook-form, undefined = default value, null = empty value
export interface DomainDraft {
  rating: RatingValue | null
  notes: string
}

export const useDraftUtils = () => {
  const createDraft = (domain: DomainData): DomainDraft => ({
    rating: RATING_VALUES.find((rating) => rating === domain.rating) ?? null,
    notes: domain.notes ?? '',
  })

  const buildDomain = (draft: DomainDraft, domain: DomainData): DomainData => ({
    ...domain,
    rating: draft.rating ?? undefined,
    notes: draft.notes || undefined,
  })

  return { createDraft, buildDomain }
}
