import { logError } from '@app-shared/state/utils'
import { create } from 'zustand'
import { type UserSettings } from './types'
import { UserSettingsSchema } from './user-settings'

const COOKIE_KEY = 'app-user-settings'
const DEV_PARSING_ERROR = `Failed parsing '${COOKIE_KEY}' from local storage`
const DEV_SAVING_ERROR = `Failed saving '${COOKIE_KEY}' to local storage`

interface UserSettingsStore {
  userSettings: UserSettings
  initUserSettings: () => void
  saveUserSettings: () => void
  updateUserSettings: (userSettings: Partial<UserSettings>) => void
}

const useUserSettingsStore = create<UserSettingsStore>((set, get) => ({
  userSettings: UserSettingsSchema.parse({}),

  initUserSettings() {
    try {
      const stored = localStorage.getItem(COOKIE_KEY)
      if (stored) set({ userSettings: UserSettingsSchema.parse(JSON.parse(stored)) })
    } catch (error) {
      logError(DEV_PARSING_ERROR, error)
    }

    // Sync state data between browser tabs
    window.addEventListener('storage', (event: StorageEvent) => {
      if (event.key !== COOKIE_KEY) return
      try {
        const stored = event.newValue
        set({ userSettings: UserSettingsSchema.parse(stored ? JSON.parse(stored) : {}) })
      } catch (error) {
        logError(DEV_PARSING_ERROR, error)
      }
    })
  },

  saveUserSettings() {
    try {
      const { userSettings } = get()
      localStorage.setItem(COOKIE_KEY, JSON.stringify(userSettings))
    } catch (error) {
      logError(DEV_SAVING_ERROR, error)
    }
  },

  updateUserSettings(userSettings: Partial<UserSettings>) {
    set((state) => ({ userSettings: UserSettingsSchema.parse({ ...state.userSettings, ...userSettings }) }))
    get().saveUserSettings()
  },
}))

export { useUserSettingsStore }
