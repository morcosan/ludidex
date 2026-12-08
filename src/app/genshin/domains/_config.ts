import { type ViewType } from '@app-shared/utils/use-view-options'

type DomainViewType = (typeof DOMAIN_VIEW_TYPES)[number]

const DOMAIN_VIEW_TYPES = [
  'default',
  'rating',
  'sort-team-success-full',
  'sort-team-success-partial',
  'sort-team-failure-partial',
] as const satisfies readonly ViewType[]

const SORT_VIEW_STEP = 10

export { DOMAIN_VIEW_TYPES, SORT_VIEW_STEP, type DomainViewType }
