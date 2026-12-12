import { logError } from '@app-shared/state/utils'
import { create } from 'zustand'
import { type GenshinElementType, type GenshinNation, type GenshinWeaponType } from '../data'
import { type UserAssets } from './types'
import { USER_ASSETS } from './user-assets/assets'
import {
  getBossImages,
  getCharacterBanners,
  getCharacterIcons,
  getDomainImages,
  getElementIcons,
  getGameBackgrounds,
  getGameBanners,
  getGameIcons,
  getNationIcons,
  getWeaponIcons,
} from './user-assets/utils'
import { UserAssetsSchema_v0 } from './user-assets/v0'

const DEV_PARSING_ERROR = `Failed parsing user assets`

interface UserAssetsStore {
  userAssets?: UserAssets | null
  initUserAssets: () => void
  getGameBanners: () => string[]
  getGameIcons: () => string[]
  getGameBackgrounds: () => string[]
  getElementIcons: () => Record<GenshinElementType, string[]>
  getWeaponIcons: () => Record<GenshinWeaponType, string[]>
  getNationIcons: () => Record<GenshinNation, string[]>
  getCharacterIcons: (characterId: string) => string[]
  getCharacterBanners: (characterId: string) => string[]
  getDomainImages: (domainId: string) => string[]
  getBossImages: (bossId: string) => string[]
}

const useUserAssetsStore = create<UserAssetsStore>((set, get) => ({
  userAssets: null,

  initUserAssets() {
    try {
      const stored = USER_ASSETS
      if (!stored) return
      set({ userAssets: UserAssetsSchema_v0.parse(stored) })
    } catch (error) {
      logError(DEV_PARSING_ERROR, error)
    }
  },

  getGameBanners: () => getGameBanners(get().userAssets),
  getGameIcons: () => getGameIcons(get().userAssets),
  getGameBackgrounds: () => getGameBackgrounds(get().userAssets),
  getElementIcons: () => getElementIcons(get().userAssets),
  getWeaponIcons: () => getWeaponIcons(get().userAssets),
  getNationIcons: () => getNationIcons(get().userAssets),
  getCharacterIcons: (charId) => getCharacterIcons(charId, get().userAssets),
  getCharacterBanners: (charId) => getCharacterBanners(charId, get().userAssets),
  getDomainImages: (domainId) => getDomainImages(domainId, get().userAssets),
  getBossImages: (bossId) => getBossImages(bossId, get().userAssets),
}))

export { useUserAssetsStore }
