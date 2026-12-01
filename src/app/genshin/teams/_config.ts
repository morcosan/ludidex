import { GENSHIN_DOMAINS } from '@app-shared/data'
import { type GenshinTeam } from '@app-shared/state/types'
import { type DomainViewType, type ViewType } from '@app-shared/utils/use-view-options'

export type TeamViewType = (typeof TEAM_BASE_VIEW_TYPES)[number] | DomainViewType

export const TEAM_BASE_VIEW_TYPES = [
  'default',
  'rating',
  'tier-synergy',
  'tier-story',
  'tier-aesthetic',
  'tier-affinity',
  'sort-trials-done',
  'sort-trials-failed',
] as const satisfies readonly ViewType[]

export const DOMAIN_VIEW_STEP = 10 // seconds
export const TRIALS_VIEW_STEP = 10

export const getTeamViewTypes = (teams: GenshinTeam[]): TeamViewType[] => {
  const domainIdsWithTrials = GENSHIN_DOMAINS.filter(({ trials }) => {
    return trials.some(({ id }) => teams.some((team) => team.trials?.[id] !== undefined))
  })
    .sort((domainA, domainB) => domainA.name.localeCompare(domainB.name))
    .map(({ id }) => id)

  return [...TEAM_BASE_VIEW_TYPES, ...domainIdsWithTrials]
}
