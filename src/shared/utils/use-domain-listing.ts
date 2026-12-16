import { useMemo } from 'react'
import { type Filters } from '../components'
import { GENSHIN_DOMAINS, getTrialNames } from '../data'
import { type DomainData } from '../state/types'
import { useUserDataStore } from '../state/use-user-data'
import { sortByName } from './various'

export const useDomainListing = (filters: Filters) => {
  const userDomains = useUserDataStore((state) => state.userData?.genshin?.domains)
  const elements = filters.elements ?? []
  const search = filters.search?.trim().toLocaleLowerCase()

  const sortDomains = (domains: DomainData[]) => [...domains].sort(sortByName)

  const allDomains = useMemo((): DomainData[] => {
    const domains = GENSHIN_DOMAINS.map((domain): DomainData => ({ ...domain, ...userDomains?.[domain.id] }))
    return sortDomains(domains)
  }, [userDomains])

  const filteredDomains = allDomains.filter((domain) => {
    const matchesSearch =
      !search ||
      domain.name.toLocaleLowerCase().includes(search) ||
      domain.trials.some((trial) => getTrialNames(trial).some((name) => name.toLocaleLowerCase().includes(search)))
    const matchesElements =
      !elements.length ||
      elements.every((element) => domain.trials.some((trial) => trial.enemy.damageTypes.includes(element)))
    const matchesNations = !filters.nations?.length || filters.nations.includes(domain.nation)
    const matchesDomainTypes = !filters.domainTypes?.length || filters.domainTypes.includes(domain.type)

    return matchesSearch && matchesElements && matchesNations && matchesDomainTypes
  })

  const listedDomains = sortDomains(filteredDomains)

  return { allDomains, listedDomains, sortDomains }
}
