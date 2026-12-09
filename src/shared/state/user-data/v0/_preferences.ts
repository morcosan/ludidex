import { z } from 'zod'
import { RATING_VALUES, TAG_COLORS, TIER_LIST_VALUES } from '../../../data'

const UserPreferencesSchema_v0 = z.object({
  ratingLabels: z
    .object(Object.fromEntries(RATING_VALUES.map((key) => [key, z.string().optional()])))
    .optional(),
  tierListLabels: z
    .object(Object.fromEntries(TIER_LIST_VALUES.map((key) => [key, z.string().optional()])))
    .optional(),
  tagColors: z.record(z.string(), z.enum(TAG_COLORS)).optional(),
})

export { UserPreferencesSchema_v0 }
