import { type ViewId } from '../_shared/view-nav-utils'

type PageViewId = (typeof PAGE_VIEW_IDS)[number]

const PAGE_VIEW_IDS = [
  'default',
  'rating',
  'sort-team-victory-full',
  'sort-team-victory-partial',
  'sort-team-defeat-partial',
] as const satisfies ViewId[]

const SORT_VIEW_STEP = 10

export { PAGE_VIEW_IDS, SORT_VIEW_STEP, type PageViewId }
