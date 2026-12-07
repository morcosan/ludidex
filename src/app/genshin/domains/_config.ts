import { type ViewType } from '@app-shared/utils/use-view-options'

type DomainViewType = (typeof DOMAIN_VIEW_TYPES)[number]

const DOMAIN_VIEW_TYPES = ['default', 'rating'] as const satisfies readonly ViewType[]

export { DOMAIN_VIEW_TYPES, type DomainViewType }
