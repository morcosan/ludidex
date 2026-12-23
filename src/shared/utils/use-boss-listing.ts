import { useMemo } from 'react'
import { type Filters } from '../components'
import { GENSHIN_BOSSES } from '../data'
import { type BossData } from '../state/types'
import { useUserDataStore } from '../state/use-user-data'
import { bossHasSearch, enemyHasAllElements, sortBosses } from './genshin-utils'
import { listHasValue } from './various'

export const useBossListing = (filters: Filters) => {
  const userBosses = useUserDataStore((state) => state.userData?.genshin?.bosses)
  const searchTerm = filters.search?.trim().toLocaleLowerCase()

  const allBosses = useMemo((): BossData[] => {
    const bosses = GENSHIN_BOSSES.map((boss): BossData => ({ ...boss, ...userBosses?.[boss.id] }))
    return sortBosses(bosses)
  }, [userBosses])

  const filteredBosses = useMemo(() => {
    return allBosses.filter((boss) => {
      return (
        listHasValue(filters.nations, boss.nation) &&
        listHasValue(filters.bossTypes, boss.type) &&
        enemyHasAllElements(boss, filters.elements ?? []) &&
        bossHasSearch(boss, searchTerm)
      )
    })
  }, [allBosses, filters.bossTypes, filters.elements, filters.nations, searchTerm])

  const listedBosses = useMemo(() => sortBosses(filteredBosses), [filteredBosses])

  return { allBosses, listedBosses, sortBosses }
}
