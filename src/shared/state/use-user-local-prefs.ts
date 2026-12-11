import { logError } from '@app-shared/state/utils'
import { create } from 'zustand'
import { type UserLocalPrefs } from './types'
import { UserLocalPrefsSchema } from './user-local-prefs'

const COOKIE_KEY = 'app-user-local-prefs'
const DEV_PARSING_ERROR = `Failed parsing '${COOKIE_KEY}' from local storage`
const DEV_SAVING_ERROR = `Failed saving '${COOKIE_KEY}' to local storage`

interface UserLocalPrefsStore {
  userSettings: UserLocalPrefs
  initUserSettings: () => void
  saveUserSettings: () => void
  updateUserSettings: (userSettings: Partial<UserLocalPrefs>) => void
}

const useUserLocalPrefsStore = create<UserLocalPrefsStore>((set, get) => ({
  userSettings: UserLocalPrefsSchema.parse({}),

  initUserSettings() {
    try {
      const stored = localStorage.getItem(COOKIE_KEY)
      if (stored) set({ userSettings: UserLocalPrefsSchema.parse(JSON.parse(stored)) })
    } catch (error) {
      logError(DEV_PARSING_ERROR, error)
    }

    // Sync state data between browser tabs
    window.addEventListener('storage', (event: StorageEvent) => {
      if (event.key !== COOKIE_KEY) return
      try {
        const stored = event.newValue
        set({ userSettings: UserLocalPrefsSchema.parse(stored ? JSON.parse(stored) : {}) })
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

  updateUserSettings(userSettings: Partial<UserLocalPrefs>) {
    set((state) => ({ userSettings: UserLocalPrefsSchema.parse({ ...state.userSettings, ...userSettings }) }))
    get().saveUserSettings()
  },
}))

export { useUserLocalPrefsStore }
