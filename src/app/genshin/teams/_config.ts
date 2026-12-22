import { type GenshinTeamUserData } from '@app-shared/state/types'
import { type BossViewId, type DomainViewId, type ViewId } from '../_shared/view-nav-utils'

type PageViewId = PageBaseViewId | DomainViewId | BossViewId
type PageBaseViewId = (typeof PAGE_BASE_VIEW_IDS)[number]
type TierPageViewId = Extract<PageBaseViewId, `tier-${string}`>
type TeamTierListKey = keyof NonNullable<GenshinTeamUserData['tierLists']>

const PAGE_BASE_VIEW_IDS = [
  'default',
  'rating',
  'tier-synergy',
  'tier-story',
  'tier-aesthetic',
  'tier-affinity',
  'sort-boss-fight-victory',
  'sort-boss-fight-defeat',
  'sort-domain-trial-victory',
  'sort-domain-trial-defeat',
] as const satisfies ViewId[]

const TIER_KEYS_BY_PAGE_VIEW = {
  'tier-synergy': 'synergy',
  'tier-story': 'story',
  'tier-aesthetic': 'aesthetic',
  'tier-affinity': 'affinity',
} as const satisfies Record<TierPageViewId, TeamTierListKey>

const BOSS_VIEW_STEP = 10 // seconds
const DOMAIN_VIEW_STEP = 10 // seconds
const TRIALS_VIEW_STEP = 10

export {
  BOSS_VIEW_STEP,
  DOMAIN_VIEW_STEP,
  PAGE_BASE_VIEW_IDS,
  TIER_KEYS_BY_PAGE_VIEW,
  TRIALS_VIEW_STEP,
  type PageViewId,
  type TierPageViewId,
}
