import { type ViewType } from '@app-shared/utils/use-view-options'

type BossViewType = (typeof BOSS_VIEW_TYPES)[number]

const BOSS_VIEW_TYPES = ['default', 'rating'] as const satisfies readonly ViewType[]

export { BOSS_VIEW_TYPES, type BossViewType }
