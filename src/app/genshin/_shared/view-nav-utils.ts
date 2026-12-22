import { GENSHIN_BOSS_IDS, GENSHIN_DOMAIN_IDS } from '@app-shared/data'

type GenshinDomainId = (typeof GENSHIN_DOMAIN_IDS)[number]
type GenshinBossId = (typeof GENSHIN_BOSS_IDS)[number]

const VIEW_URL_KEY = 'view'
const VIEW_TAB_URL_KEY = 'tab'
const VIEW_IDS = [
  'default',
  'rating',
  'status',
  'tier-main-dps',
  'tier-sub-dps',
  'tier-support',
  'tier-exploration',
  'tier-story',
  'tier-personality',
  'tier-synergy',
  'tier-aesthetic',
  'tier-affinity',
  'sort-boss-fight-victory',
  'sort-boss-fight-defeat',
  'sort-domain-trial-victory',
  'sort-domain-trial-defeat',
  'sort-team-defeat',
  'sort-team-defeat-partial',
  'sort-team-victory',
  'sort-team-victory-full',
  'sort-team-victory-partial',
  'sort-stats-level',
  'sort-stats-consts',
  'sort-stats-talents',
  'sort-stats-hp',
  'sort-stats-atk',
  'sort-stats-def',
  'sort-stats-em',
  'sort-stats-er',
  'sort-stats-crit-rate',
  'sort-stats-crit-dmg',
  'sort-stats-base-attack',
] as const

const BOSS_ID_PREFIX = 'boss-'
const DOMAIN_ID_PREFIX = 'domain-'

type BaseViewId = (typeof VIEW_IDS)[number]
type DomainViewId = `${typeof DOMAIN_ID_PREFIX}${GenshinDomainId}`
type BossViewId = `${typeof BOSS_ID_PREFIX}${GenshinBossId}`
type ViewId = BaseViewId | BossViewId | DomainViewId

type ViewNavFolderId = 'tierlists' | 'stats' | 'domains' | 'bosses'

interface ViewNavFolder {
  id: ViewNavFolderId
  name: string
  expand: boolean
}
interface ViewNavItem<T extends ViewId = ViewId> {
  id: T
  name: string
  names?: string[]
  href?: string
  folderId?: ViewNavFolderId
}

const packBossViewId = (id: GenshinBossId): BossViewId => `${BOSS_ID_PREFIX}${id}`
const unpackBossViewId = (id: string): GenshinBossId | undefined => {
  return id.startsWith(BOSS_ID_PREFIX) ? id.slice(BOSS_ID_PREFIX.length) : undefined
}

const packDomainViewId = (id: GenshinDomainId): DomainViewId => `${DOMAIN_ID_PREFIX}${id}`
const unpackDomainViewId = (id: string): GenshinDomainId | undefined => {
  return id.startsWith(DOMAIN_ID_PREFIX) ? id.slice(DOMAIN_ID_PREFIX.length) : undefined
}

const getViewHref = (id: ViewId, pathname: string, searchParams: URLSearchParams) => {
  const params = new URLSearchParams(searchParams)
  if (!id.startsWith(DOMAIN_ID_PREFIX)) params.delete(VIEW_TAB_URL_KEY)
  params.set(VIEW_URL_KEY, id)
  return `${pathname}?${params}`
}

export {
  getViewHref,
  packBossViewId,
  packDomainViewId,
  unpackBossViewId,
  unpackDomainViewId,
  VIEW_IDS,
  VIEW_TAB_URL_KEY,
  VIEW_URL_KEY,
  type BaseViewId,
  type BossViewId,
  type DomainViewId,
  type ViewId,
  type ViewNavFolder,
  type ViewNavFolderId,
  type ViewNavItem,
}
