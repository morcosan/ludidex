import { useCallback, useMemo } from 'react'
import { type Filters } from '../components'
import { CHARACTER_STATUSES, GENSHIN_CHARACTERS } from '../data'
import { type CharacterData } from '../state/types'
import { useUserDataStore } from '../state/use-user-data'
import { useUserLocalPrefsStore } from '../state/use-user-local-prefs'
import { sortByName } from './various'

export const useCharacterListing = (filters: Filters) => {
  const userChars = useUserDataStore((state) => state.userData?.genshin?.characters)
  const charSorting = useUserLocalPrefsStore((state) => state.userSettings.charSorting)

  const search = filters.search?.trim().toLocaleLowerCase()

  const sortCharacters = useCallback(
    (characters: CharacterData[]) => {
      const sortedCharacters = [...characters].sort(sortByName)
      if (charSorting === 'name') return sortedCharacters

      return sortedCharacters.sort((charA, charB) => {
        if (charSorting === 'level') return (charB.stats?.level ?? 0) - (charA.stats?.level ?? 0)
        if (charSorting === 'const') return (charB.stats?.constLv ?? -1) - (charA.stats?.constLv ?? -1)
        if (charSorting === 'rating') return (charB.rating ?? 0) - (charA.rating ?? 0)
        const statusRankA = charA.status ? CHARACTER_STATUSES.indexOf(charA.status) : CHARACTER_STATUSES.length
        const statusRankB = charB.status ? CHARACTER_STATUSES.indexOf(charB.status) : CHARACTER_STATUSES.length
        return statusRankA - statusRankB
      })
    },
    [charSorting],
  )

  const allCharacters = useMemo((): CharacterData[] => {
    const characters = GENSHIN_CHARACTERS.map((char): CharacterData => ({ ...char, ...userChars?.[char.id] }))
    return sortCharacters(characters)
  }, [userChars, sortCharacters])

  const filteredCharacters = allCharacters.filter((char) => {
    const matchesSearch = !search || char.fullName.toLocaleLowerCase().includes(search)
    return (
      matchesSearch &&
      (!filters.elements?.length || filters.elements.includes(char.element)) &&
      (!filters.charStatuses?.length || (char.status !== undefined && filters.charStatuses.includes(char.status))) &&
      (!filters.nations?.length || filters.nations.includes(char.nation)) &&
      (!filters.weaponTypes?.length || filters.weaponTypes.includes(char.weapon)) &&
      (!filters.tags?.length || filters.tags.every((tag) => char.tags?.includes(tag)))
    )
  })

  const listedCharacters = sortCharacters(filteredCharacters)

  return { allCharacters, listedCharacters, sortCharacters }
}
