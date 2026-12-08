import { z } from 'zod'
import {
  RATING_LABELS,
  TIER_LIST_LABELS,
  type GenshinCharacter,
  type GenshinDomain,
  type GenshinDomainTrial,
  type TagColor,
} from '../data'
import { type UserAssets_v0, type UserAssetsGroup_v0 } from './user-assets/v0'
import { UserDataSchema_v0, type GenshinCharacter_v0, type GenshinDomain_v0, type GenshinTeam_v0 } from './user-data/v0'
import { CharacterLabelSchema, CharacterSortingSchema, ItemSizeSchema, UserSettingsSchema } from './user-settings'

type CharacterLabel = z.infer<typeof CharacterLabelSchema>
type CharacterSorting = z.infer<typeof CharacterSortingSchema>
type GenshinCharacterUserData = GenshinCharacter_v0
type GenshinDomainUserData = GenshinDomain_v0
type GenshinTeamUserData = GenshinTeam_v0
type ItemSize = z.infer<typeof ItemSizeSchema>
type RatingLabels = Record<keyof typeof RATING_LABELS, string>
type TagColors = Record<string, TagColor>
type TierListLabels = Record<keyof typeof TIER_LIST_LABELS, string>
type UserAssets = UserAssets_v0
type UserAssetsGroup = UserAssetsGroup_v0
type UserData = z.infer<typeof UserDataSchema_v0>
type UserSettings = z.infer<typeof UserSettingsSchema>

interface CharacterData extends GenshinCharacter, GenshinCharacterUserData {
  ghostly?: boolean
}
interface TeamData extends GenshinTeamUserData {
  id: string
  charIds: string[]
  ghostly?: boolean
}
interface DomainData extends GenshinDomain, GenshinDomainUserData {
  ghostly?: boolean
}
interface DomainTrialData extends GenshinDomainTrial {
  domainId: string
  time?: number
  ghostly?: boolean
}

export {
  type CharacterData,
  type CharacterLabel,
  type CharacterSorting,
  type DomainData,
  type DomainTrialData,
  type GenshinCharacterUserData,
  type GenshinDomainUserData,
  type GenshinTeamUserData,
  type ItemSize,
  type RatingLabels,
  type TagColors,
  type TeamData,
  type TierListLabels,
  type UserAssets,
  type UserAssetsGroup,
  type UserData,
  type UserSettings,
}
