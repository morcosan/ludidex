import { type ViewType } from '@app-shared/utils/use-view-options'

type BossViewType = (typeof BOSS_VIEW_TYPES)[number]

const BOSS_VIEW_TYPES = [
  'default',
  'rating',
  'sort-team-victory',
  'sort-team-defeat',
] as const satisfies readonly ViewType[]

const SORT_VIEW_STEP = 5

export { BOSS_VIEW_TYPES, SORT_VIEW_STEP, type BossViewType }
