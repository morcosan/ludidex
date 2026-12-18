import { useMemo } from 'react'
import { type Filters } from '../components'
import { GENSHIN_BOSSES } from '../data'
import { type BossData } from '../state/types'
import { useUserDataStore } from '../state/use-user-data'
import { sortByName } from './various'

export const useBossListing = (filters: Filters) => {
  const userBosses = useUserDataStore((state) => state.userData?.genshin?.bosses)
  const elements = filters.elements ?? []
  const search = filters.search?.trim().toLocaleLowerCase()

  const sortBosses = (bosses: BossData[]) => [...bosses].sort(sortByName)

  const allBosses = useMemo((): BossData[] => {
    const bosses = GENSHIN_BOSSES.map((boss): BossData => ({ ...boss, ...userBosses?.[boss.id] }))
    return sortBosses(bosses)
  }, [userBosses])

  const filteredBosses = allBosses.filter((boss) => {
    const matchesSearch =
      !search ||
      boss.name.toLocaleLowerCase().includes(search) ||
      boss.fullNames.some((fullName) => fullName.toLocaleLowerCase().includes(search))
    const matchesElements = !elements.length || elements.every((element) => boss.damageTypes.includes(element))
    const matchesNations = !filters.nations?.length || filters.nations.includes(boss.nation)
    const matchesBossTypes = !filters.bossTypes?.length || filters.bossTypes.includes(boss.type)

    return matchesSearch && matchesElements && matchesNations && matchesBossTypes
  })

  const listedBosses = sortBosses(filteredBosses)

  return { allBosses, listedBosses, sortBosses }
}
