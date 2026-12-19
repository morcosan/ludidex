import { useCallback, useMemo } from 'react'
import { type Filters } from '../components'
import {
  GENSHIN_DOMAIN_BY_TRIAL,
  GENSHIN_DOMAIN_TRIALS,
  getTrialName,
  getTrialNames,
  type DomainType,
  type GenshinDomainTrial,
  type GenshinElementType,
  type GenshinNation,
  type TrialState,
} from '../data'
import { type DomainTrialData } from '../state/types'
import { useUserDataStore } from '../state/use-user-data'
import { isTimerFailed } from './various'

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

  const matchesSearch = useCallback(
    (trialNames: string[], domainName?: string) => {
      const search = filters.search?.trim().toLocaleLowerCase()
      return (
        !search ||
        trialNames.some((name) => name.toLocaleLowerCase().includes(search)) ||
        Boolean(domainName?.toLocaleLowerCase().includes(search))
      )
    },
    [filters.search],
  )
  const matchesNation = useCallback(
    (nation?: GenshinNation) => !filters.nations?.length || Boolean(nation && filters.nations.includes(nation)),
    [filters.nations],
  )
  const matchesTrialState = useCallback(
    (time?: number) => {
      const trialState: TrialState = time === undefined ? 'pending' : isTimerFailed(time) ? 'failed' : 'completed'
      return !filters.trialStates?.length || filters.trialStates.includes(trialState)
    },
    [filters.trialStates],
  )
  const matchesDomainType = useCallback(
    (domainType?: DomainType) => {
      return !filters.domainTypes?.length || Boolean(domainType && filters.domainTypes.includes(domainType))
    },
    [filters.domainTypes],
  )
  const matchesElements = useCallback(
    (dmgTypes: GenshinElementType[]) => {
      return !filters.elements?.length || filters.elements.every((element) => dmgTypes.includes(element))
    },
    [filters.elements],
  )
  const matchesFilters = useCallback(
    (trial: DomainTrialData) => {
      const domain = GENSHIN_DOMAIN_BY_TRIAL[trial.id]
      return (
        matchesSearch(getTrialNames(trial), domain?.name) &&
        matchesElements(trial.enemy.damageTypes) &&
        matchesNation(domain?.nation) &&
        matchesTrialState(trial.time) &&
        matchesDomainType(domain?.type)
      )
    },
    [matchesDomainType, matchesElements, matchesNation, matchesSearch, matchesTrialState],
  )

  const allDomainTrials = useMemo(() => {
    return [...GENSHIN_DOMAIN_TRIALS]
      .sort((trialA, trialB) => getTrialName(trialA).localeCompare(getTrialName(trialB)))
      .map((trial: GenshinDomainTrial): DomainTrialData => ({
        ...trial,
        domainId: GENSHIN_DOMAIN_BY_TRIAL[trial.id].id,
        time: userTrials?.[trial.id],
      }))
  }, [userTrials])

  const listedDomainTrials = useMemo(() => {
    return allDomainTrials.flatMap((trial) => {
      return matchesFilters(trial)
        ? [trial]
        : ghostItems[trial.id] && matchesFilters(ghostItems[trial.id].prev)
          ? [ghostItems[trial.id].next]
          : []
    })
  }, [allDomainTrials, ghostItems, matchesFilters])

  return { allDomainTrials, listedDomainTrials }
}
