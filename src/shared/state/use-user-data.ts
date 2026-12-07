import { z } from 'zod'
import { create } from 'zustand'
import { RATING_LABELS, TIER_LIST_LABELS } from '../data'
import {
  type GenshinCharacterUserData,
  type GenshinDomainUserData,
  type GenshinTeamUserData,
  type RatingLabels,
  type TagColors,
  type TierListLabels,
  type UserData,
} from './types'
import { getLabelOverrides, parseUserData } from './user-data/utils'
import { EMPTY_USER_DATA } from './utils'

const USER_DATA_COOKIE_KEY = 'app-user-data'

type ObjectsWithTags = Partial<Record<string, { tags?: string[] }>>

interface UserDataStore {
  userData: UserData | null
  loadUserData: () => void
  saveUserData: () => void
  replaceUserData: (userData: UserData) => void
  setRatingLabels: (ratingLabels: Partial<RatingLabels>) => void
  setTierListLabels: (tierListLabels: Partial<TierListLabels>) => void
  updateTags: (tagColors: TagColors, renamedTags: Record<string, string>) => void
  setGenshinCharacter: (characterId: string, data: GenshinCharacterUserData | null) => void
  setGenshinDomain: (domainId: string, data: GenshinDomainUserData | null) => void
  setGenshinTeam: (teamId: string, data: GenshinTeamUserData | null) => void
}

const useUserDataStore = create<UserDataStore>((set, get) => ({
  userData: null,

  loadUserData() {
    const stored = localStorage.getItem(USER_DATA_COOKIE_KEY)
    try {
      get().replaceUserData(stored ? parseUserData(JSON.parse(stored)) : EMPTY_USER_DATA)
    } catch (error) {
      console.error(
        `Failed parsing '${USER_DATA_COOKIE_KEY}' from local storage\n`,
        error instanceof z.ZodError ? z.prettifyError(error) : error,
      )
    }
  },

  saveUserData() {
    const { userData } = get()
    if (!userData) return
    localStorage.setItem(USER_DATA_COOKIE_KEY, JSON.stringify(userData))
  },

  replaceUserData(data: UserData) {
    const parsed = parseUserData(data)
    localStorage.setItem(USER_DATA_COOKIE_KEY, JSON.stringify(parsed))
    set({ userData: { ...parsed, genshin: { ...parsed.genshin, teams: parsed.genshin?.teams } } })
  },

  setRatingLabels(labels: Partial<RatingLabels>) {
    set((state) => {
      const userData = state.userData ?? EMPTY_USER_DATA
      return {
        userData: {
          ...userData,
          preferences: { ...userData.preferences, ratingLabels: getLabelOverrides(labels, RATING_LABELS) },
        },
      }
    })
    get().saveUserData()
  },

  setTierListLabels(labels: Partial<TierListLabels>) {
    set((state) => {
      const userData = state.userData ?? EMPTY_USER_DATA
      return {
        userData: {
          ...userData,
          preferences: { ...userData.preferences, tierListLabels: getLabelOverrides(labels, TIER_LIST_LABELS) },
        },
      }
    })
    get().saveUserData()
  },

  updateTags(tagColors: TagColors, tagLabels: Record<string, string>) {
    set((state) => {
      const userData = state.userData ?? EMPTY_USER_DATA
      const hasRenames = Object.keys(tagLabels).length > 0
      const replaceTags = (tags: string[]) => [...new Set(tags.map((tag) => tagLabels[tag] ?? tag).filter(Boolean))]
      const withNewTags = <T extends ObjectsWithTags>(items: T): T => {
        return Object.fromEntries(
          Object.entries(items).map(([id, item]) => [
            id,
            item ? { ...item, tags: item.tags ? replaceTags(item.tags) : undefined } : item,
          ]),
        ) as T
      }

      return {
        userData: {
          ...userData,
          preferences: { ...userData.preferences, tagColors },
          ...(hasRenames && {
            genshin: {
              ...userData.genshin,
              teams: withNewTags(userData.genshin?.teams ?? {}),
              characters: withNewTags(userData.genshin?.characters ?? {}),
            },
          }),
        },
      }
    })
    get().saveUserData()
  },

  setGenshinCharacter(characterId: string, data: GenshinCharacterUserData | null) {
    set((state) => {
      const userData = state.userData ?? EMPTY_USER_DATA
      const characters = { ...userData.genshin?.characters }
      const { rating, status, tierLists, stats, talents, tags, notes } = { ...data }
      const hasData = [rating, status, tierLists, stats, talents, tags, notes].some((value) => value !== undefined)

      if (hasData) {
        characters[characterId] = { rating, status, tierLists, stats, talents, tags, notes }
      } else {
        delete characters[characterId]
      }

      return { userData: { ...userData, genshin: { ...userData.genshin, characters } } }
    })
    get().saveUserData()
  },

  setGenshinDomain(domainId: string, data: GenshinDomainUserData | null) {
    set((state) => {
      const userData = state.userData ?? EMPTY_USER_DATA
      const domains = { ...userData.genshin?.domains }
      const { rating, notes } = { ...data }
      const hasData = [rating, notes].some((value) => value !== undefined)

      if (hasData) {
        domains[domainId] = { rating, notes }
      } else {
        delete domains[domainId]
      }

      return { userData: { ...userData, genshin: { ...userData.genshin, domains } } }
    })
    get().saveUserData()
  },

  setGenshinTeam(teamId: string, data: GenshinTeamUserData | null) {
    set((state) => {
      const userData = state.userData ?? EMPTY_USER_DATA
      const teams = { ...userData.genshin?.teams }
      const { name, rating, tags, notes, tierLists, trials } = { ...data }
      const hasData = [name, rating, tags, notes, tierLists, trials].some((value) => value !== undefined)

      if (hasData && name) {
        teams[teamId] = { name, rating, tags, notes, tierLists, trials }
      } else {
        delete teams[teamId]
      }

      return { userData: { ...userData, genshin: { ...userData.genshin, teams } } }
    })
    get().saveUserData()
  },
}))

export { parseUserData, USER_DATA_COOKIE_KEY, useUserDataStore }
