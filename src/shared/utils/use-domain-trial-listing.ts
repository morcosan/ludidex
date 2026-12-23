import { useMemo } from 'react'
import { type Filters } from '../components'
import { GENSHIN_DOMAIN_BY_TRIAL, GENSHIN_DOMAIN_TRIALS, type GenshinDomainTrial } from '../data'
import { type DomainTrialData } from '../state/types'
import { useUserDataStore } from '../state/use-user-data'
import { enemyHasAllElements, getTrialStatus, sortTrials, trialHasSearch } from './genshin-utils'
import { listHasValue } from './various'

export type DomainTrialHistory = {
  prev: DomainTrialData
  next: DomainTrialData
}

export interface UseDomainTrialListingProps {
  teamId: string
  filters: Filters
  ghostItems: Record<string, DomainTrialHistory>
}

export const useDomainTrialListing = (props: UseDomainTrialListingProps) => {
  const { teamId, filters, ghostItems } = props
  const userTrials = useUserDataStore((state) => state.userData?.genshin?.teams?.[teamId]?.domainTrials)
  const searchTerm = filters.search?.trim().toLocaleLowerCase()

  const allDomainTrials = useMemo((): DomainTrialData[] => {
    const trials = GENSHIN_DOMAIN_TRIALS.map((trial: GenshinDomainTrial): DomainTrialData => ({
      ...trial,
      domainId: GENSHIN_DOMAIN_BY_TRIAL[trial.id].id,
      time: userTrials?.[trial.id],
    }))
    return sortTrials(trials)
  }, [userTrials])

  const listedDomainTrials = useMemo(() => {
    const matchesFilters = (trial: DomainTrialData) => {
      const domain = GENSHIN_DOMAIN_BY_TRIAL[trial.id]
      return (
        listHasValue(filters.nations, domain?.nation) &&
        listHasValue(filters.trialStatuses, getTrialStatus(trial.time)) &&
        listHasValue(filters.domainTypes, domain?.type) &&
        enemyHasAllElements(trial.enemy, filters.elements ?? []) &&
        trialHasSearch(trial, searchTerm)
      )
    }
    return allDomainTrials.flatMap((trial) => {
      return matchesFilters(trial)
        ? [trial]
        : ghostItems[trial.id] && matchesFilters(ghostItems[trial.id].prev)
          ? [ghostItems[trial.id].next]
          : []
    })
  }, [
    allDomainTrials,
    filters.domainTypes,
    filters.elements,
    filters.nations,
    filters.trialStatuses,
    ghostItems,
    searchTerm,
  ])

  return { allDomainTrials, listedDomainTrials }
}
