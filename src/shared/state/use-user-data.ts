import { create } from 'zustand'
import { getDateAsYYYYMMDD, getTimeAsHHMMSS } from '../utils/various'
import {
  type GenshinBossUserData,
  type GenshinCharacterUserData,
  type GenshinDomainUserData,
  type GenshinTeamUserData,
  type RatingLabels,
  type TagColors,
  type TierListLabels,
  type UserData,
} from './types'
import { parseUserData } from './user-data/utils'
import { EMPTY_USER_DATA, logError } from './utils'

const USER_DATA_COOKIE_KEY = 'app-user-data'
const DEV_PARSING_ERROR = `Failed parsing '${USER_DATA_COOKIE_KEY}' from local storage`
const DEV_SAVING_ERROR = `Failed saving '${USER_DATA_COOKIE_KEY}' to local storage`
const DEV_BACKUP_ERROR = `Failed saving failed '${USER_DATA_COOKIE_KEY}' to local storage`

type ObjectsWithTags = Partial<Record<string, { tags?: string[] }>>

interface UserDataStore {
  userData: UserData | null
  initUserData: () => void
  saveUserData: () => void
  replaceUserData: (userData: UserData) => void
  setRatingLabels: (ratingLabels: Partial<RatingLabels>) => void
  setTierListLabels: (tierListLabels: Partial<TierListLabels>) => void
  updateTags: (tagColors: TagColors, renamedTags: Record<string, string>) => void
  setGenshinCharacter: (characterId: string, data: GenshinCharacterUserData | null) => void
  setGenshinTeam: (teamId: string, data: GenshinTeamUserData | null) => void
  setGenshinBoss: (bossId: string, data: GenshinBossUserData | null) => void
  setGenshinDomain: (domainId: string, data: GenshinDomainUserData | null) => void
}

const useUserDataStore = create<UserDataStore>((set, get) => ({
  userData: null,

  initUserData() {
    // Load, parse and write back
    try {
      const stored = localStorage.getItem(USER_DATA_COOKIE_KEY)
      get().replaceUserData(stored ? parseUserData(JSON.parse(stored)) : EMPTY_USER_DATA)
    } catch (error) {
      logError(DEV_PARSING_ERROR, error)
      try {
        const stored = localStorage.getItem(USER_DATA_COOKIE_KEY)
        const now = new Date()
        const key = `${USER_DATA_COOKIE_KEY}--${getDateAsYYYYMMDD(now)}--${getTimeAsHHMMSS(now)}`
        if (stored) localStorage.setItem(key, stored)
      } catch (error2) {
        logError(DEV_BACKUP_ERROR, error2)
      }
    }

    // Sync state data between browser tabs
    window.addEventListener('storage', (event: StorageEvent) => {
      if (event.key !== USER_DATA_COOKIE_KEY) return
      try {
        const stored = event.newValue
        set({ userData: stored ? parseUserData(JSON.parse(stored)) : EMPTY_USER_DATA })
      } catch (error) {
        logError(DEV_PARSING_ERROR, error)
      }
    })
  },

  saveUserData() {
    try {
      const { userData } = get()
      if (userData) localStorage.setItem(USER_DATA_COOKIE_KEY, JSON.stringify(userData))
    } catch (error) {
      logError(DEV_SAVING_ERROR, error)
    }
  },

  replaceUserData(data: UserData) {
    try {
      const parsed = parseUserData(data)
      localStorage.setItem(USER_DATA_COOKIE_KEY, JSON.stringify(parsed))
      set({ userData: parsed })
    } catch (error) {
      logError(DEV_SAVING_ERROR, error)
    }
  },

  setRatingLabels(labels: Partial<RatingLabels>) {
    set((state) => {
      const userData = state.userData ?? EMPTY_USER_DATA
      return {
        userData: {
          ...userData,
          preferences: { ...userData.preferences, ratingLabels: labels },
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
          preferences: { ...userData.preferences, tierListLabels: labels },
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
      const { rating, status, tierLists, stats, tags, notes } = { ...data }
      const hasData = [rating, status, tierLists, stats, tags, notes].some((value) => value !== undefined)

      if (hasData) {
        characters[characterId] = { rating, status, tierLists, stats, tags, notes }
      } else {
        delete characters[characterId]
      }

      return { userData: { ...userData, genshin: { ...userData.genshin, characters } } }
    })
    get().saveUserData()
  },

  setGenshinTeam(teamId: string, data: GenshinTeamUserData | null) {
    set((state) => {
      const userData = state.userData ?? EMPTY_USER_DATA
      const teams = { ...userData.genshin?.teams }
      const { name, rating, tags, notes, tierLists, domainTrials } = { ...data }
      const hasData = [name, rating, tags, notes, tierLists, domainTrials].some((value) => value !== undefined)

      if (hasData && name) {
        teams[teamId] = { name, rating, tags, notes, tierLists, domainTrials }
      } else {
        delete teams[teamId]
      }

      return { userData: { ...userData, genshin: { ...userData.genshin, teams } } }
    })
    get().saveUserData()
  },

  setGenshinBoss(bossId: string, data: GenshinBossUserData | null) {
    set((state) => {
      const userData = state.userData ?? EMPTY_USER_DATA
      const bosses = { ...userData.genshin?.bosses }
      const { rating, notes } = { ...data }
      const hasData = [rating, notes].some((value) => value !== undefined)

      if (hasData) {
        bosses[bossId] = { rating, notes }
      } else {
        delete bosses[bossId]
      }

      return { userData: { ...userData, genshin: { ...userData.genshin, bosses } } }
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
}))

export { parseUserData, USER_DATA_COOKIE_KEY, useUserDataStore }
