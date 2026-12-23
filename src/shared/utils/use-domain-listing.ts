import { useMemo } from 'react'
import { type Filters } from '../components'
import { GENSHIN_DOMAINS } from '../data'
import { type DomainData } from '../state/types'
import { useUserDataStore } from '../state/use-user-data'
import { domainHasAllElements, domainHasSearch, sortDomains } from './genshin-utils'
import { listHasValue } from './various'

export const useDomainListing = (filters: Filters) => {
  const userDomains = useUserDataStore((state) => state.userData?.genshin?.domains)
  const searchTerm = filters.search?.trim().toLocaleLowerCase()

  const allDomains = useMemo((): DomainData[] => {
    const domains = GENSHIN_DOMAINS.map((domain): DomainData => ({ ...domain, ...userDomains?.[domain.id] }))
    return sortDomains(domains)
  }, [userDomains])

  const filteredDomains = useMemo(() => {
    return allDomains.filter((domain) => {
      return (
        listHasValue(filters.nations, domain.nation) &&
        listHasValue(filters.domainTypes, domain.type) &&
        domainHasAllElements(domain, filters.elements ?? []) &&
        domainHasSearch(domain, searchTerm)
      )
    })
  }, [allDomains, filters.domainTypes, filters.elements, filters.nations, searchTerm])

  const listedDomains = useMemo(() => sortDomains(filteredDomains), [filteredDomains])

  return { allDomains, listedDomains, sortDomains }
}
