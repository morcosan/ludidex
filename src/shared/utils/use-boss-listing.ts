import { useMemo } from 'react'
import { type Filters } from '../components'
import { GENSHIN_BOSSES, type GenshinBoss } from '../data'
import { sortByName } from './various'

export const useBossListing = (filters: Filters) => {
  const elements = filters.elements ?? []
  const search = filters.search?.trim().toLocaleLowerCase()

  const sortBosses = (bosses: GenshinBoss[]) => [...bosses].sort(sortByName)

  const allBosses = useMemo((): GenshinBoss[] => {
    return sortBosses(GENSHIN_BOSSES)
  }, [])

  const filteredBosses = allBosses.filter((boss) => {
    const matchesSearch =
      !search ||
      boss.name.toLocaleLowerCase().includes(search) ||
      boss.fullName.toLocaleLowerCase().includes(search)
    const matchesElements = !elements.length || elements.every((element) => boss.dmgTypes.includes(element))
    const matchesNations = !filters.nations?.length || filters.nations.includes(boss.nation)

    return matchesSearch && matchesElements && matchesNations
  })

  const listedBosses = sortBosses(filteredBosses)

  return { allBosses, listedBosses, sortBosses }
}
