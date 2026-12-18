import {
  GENSHIN_ELEMENT_TYPES,
  GENSHIN_NATIONS,
  GENSHIN_WEAPON_TYPES,
  type GenshinElementType,
  type GenshinNation,
  type GenshinWeaponType,
} from '../../data'
import { type UserAssets, type UserAssetsGroup } from '../types'

const zipAssetSrcs = (hosts: string[], paths: (string | string[])[]): string[] => {
  return hosts.flatMap((host, index) => {
    return paths[index]
      ? (Array.isArray(paths[index]) ? paths[index] : [paths[index]]).map((path) => `${host}${path}`)
      : []
  })
}

const getAssetSrcs = (group: UserAssetsGroup | undefined, key: string): string[] => {
  return zipAssetSrcs(group?.hosts || [], group?.paths[key] || [])
}

const getGameBanners = (userAssets?: UserAssets | null): string[] => {
  return getAssetSrcs(userAssets?.genshin?.game?.banners, 'default')
}

const getGameIcons = (userAssets?: UserAssets | null): string[] => {
  return getAssetSrcs(userAssets?.genshin?.game?.icons, 'default')
}

const getGameBackgrounds = (userAssets?: UserAssets | null): string[] => {
  return getAssetSrcs(userAssets?.genshin?.game?.backgrounds, 'default')
}

const getElementIcons = (userAssets?: UserAssets | null): Record<GenshinElementType, string[]> => {
  const group = userAssets?.genshin?.elements
  return Object.fromEntries(
    GENSHIN_ELEMENT_TYPES.map((element) => [element, getAssetSrcs(group, element)]), //
  ) as Record<GenshinElementType, string[]>
}

const getWeaponIcons = (userAssets?: UserAssets | null): Record<GenshinWeaponType, string[]> => {
  const group = userAssets?.genshin?.weapons
  return Object.fromEntries(
    GENSHIN_WEAPON_TYPES.map((weapon) => [weapon, getAssetSrcs(group, weapon)]), //
  ) as Record<GenshinWeaponType, string[]>
}

const getNationIcons = (userAssets?: UserAssets | null): Record<GenshinNation, string[]> => {
  const group = userAssets?.genshin?.nations
  return Object.fromEntries(
    GENSHIN_NATIONS.map((nation) => [nation, getAssetSrcs(group, nation)]), //
  ) as Record<GenshinNation, string[]>
}

const getCharacterIcons = (characterId: string, userAssets?: UserAssets | null): string[] => {
  return getAssetSrcs(userAssets?.genshin?.characters?.icons, characterId)
}

const getCharacterBanners = (characterId: string, userAssets?: UserAssets | null): string[] => {
  return getAssetSrcs(userAssets?.genshin?.characters?.banners, characterId)
}

const getDomainImages = (domainId: string, userAssets?: UserAssets | null): string[] => {
  return getAssetSrcs(userAssets?.genshin?.domains, domainId)
}

const getBossImages = (bossId: string, userAssets?: UserAssets | null): string[] => {
  return getAssetSrcs(userAssets?.genshin?.bosses, bossId)
}

export {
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
}
