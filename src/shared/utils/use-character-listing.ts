import { useCallback, useMemo } from 'react'
import { type Filters } from '../components'
import { CHARACTER_STATUSES, GENSHIN_CHARACTERS } from '../data'
import { type CharacterData } from '../state/types'
import { useUserDataStore } from '../state/use-user-data'
import { useUserSettingsStore } from '../state/use-user-settings'
import { sortByName } from './various'

export const useCharacterListing = (filters: Filters) => {
  const userChars = useUserDataStore((state) => state.userData?.genshin?.characters)
  const charSorting = useUserSettingsStore((state) => state.userSettings.charSorting)

  const search = filters.search?.trim().toLocaleLowerCase()

  const sortCharacters = useCallback(
    (characters: CharacterData[]) => {
      const sortedCharacters = [...characters].sort(sortByName)
      if (charSorting === 'name') return sortedCharacters

      return sortedCharacters.sort((characterA, characterB) => {
        if (charSorting === 'level') return (characterB.stats?.level ?? 0) - (characterA.stats?.level ?? 0)
        if (charSorting === 'rating') return (characterB.rating ?? 0) - (characterA.rating ?? 0)

        const statusRankA = characterA.status
          ? CHARACTER_STATUSES.indexOf(characterA.status)
          : CHARACTER_STATUSES.length
        const statusRankB = characterB.status
          ? CHARACTER_STATUSES.indexOf(characterB.status)
          : CHARACTER_STATUSES.length
        return statusRankA - statusRankB
      })
    },
    [charSorting],
  )

  const allCharacters = useMemo((): CharacterData[] => {
    const characters = GENSHIN_CHARACTERS.map((character): CharacterData => ({
      ...character,
      ...userChars?.[character.id],
    }))
    return sortCharacters(characters)
  }, [userChars, sortCharacters])

  const filteredCharacters = allCharacters.filter((character) => {
    const matchesSearch = !search || character.fullName.toLocaleLowerCase().includes(search)
    return (
      matchesSearch &&
      (!filters.elements?.length || filters.elements.includes(character.element)) &&
      (!filters.statuses?.length || (character.status !== undefined && filters.statuses.includes(character.status))) &&
      (!filters.nations?.length || filters.nations.includes(character.nation)) &&
      (!filters.weaponTypes?.length || filters.weaponTypes.includes(character.weapon)) &&
      (!filters.tags?.length || filters.tags.every((tag) => character.tags?.includes(tag)))
    )
  })

  const listedCharacters = sortCharacters(filteredCharacters)

  return { allCharacters, listedCharacters, sortCharacters }
}
