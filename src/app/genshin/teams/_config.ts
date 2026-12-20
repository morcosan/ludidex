import { GENSHIN_DOMAINS } from '@app-shared/data'
import { type GenshinTeamUserData, type TeamData } from '@app-shared/state/types'
import { type DomainViewType, type ViewType } from '@app-shared/utils/use-view-options'

type TeamViewType = TeamBaseViewType | DomainViewType
type TeamBaseViewType = (typeof TEAM_BASE_VIEW_TYPES)[number]
type TeamTierViewType = Extract<TeamBaseViewType, `tier-${string}`>
type TeamTierListKey = keyof NonNullable<GenshinTeamUserData['tierLists']>

const TEAM_BASE_VIEW_TYPES = [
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
] as const satisfies readonly ViewType[]

const TEAM_TIER_KEYS_BY_VIEW = {
  'tier-synergy': 'synergy',
  'tier-story': 'story',
  'tier-aesthetic': 'aesthetic',
  'tier-affinity': 'affinity',
} as const satisfies Record<TeamTierViewType, TeamTierListKey>

const DOMAIN_VIEW_STEP = 10 // seconds
const TRIALS_VIEW_STEP = 10

const getTeamViewTypes = (teams: TeamData[]): TeamViewType[] => {
  const domainIdsWithTrials = GENSHIN_DOMAINS.filter(({ trials }) => {
    return trials.some(({ id }) => teams.some((team) => team.domainTrials?.[id] !== undefined))
  })
    .sort((domainA, domainB) => domainA.name.localeCompare(domainB.name))
    .map(({ id }) => id)

  return [...TEAM_BASE_VIEW_TYPES, ...domainIdsWithTrials]
}

export {
  DOMAIN_VIEW_STEP,
  getTeamViewTypes,
  TEAM_BASE_VIEW_TYPES,
  TEAM_TIER_KEYS_BY_VIEW,
  TRIALS_VIEW_STEP,
  type TeamTierViewType,
  type TeamViewType,
}
