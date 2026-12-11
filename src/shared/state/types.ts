import { z } from 'zod'
import {
  type GenshinCharacter,
  type GenshinDomain,
  type GenshinDomainTrial,
  type RatingValue,
  type TagColor,
  type TierListValue,
} from '../data'
import { type UserAssets_v0, type UserAssetsGroup_v0 } from './user-assets/v0'
import { UserDataSchema_v0, type GenshinCharacter_v0, type GenshinDomain_v0, type GenshinTeam_v0 } from './user-data/v0'
import {
  CharacterLabelKeySchema,
  CharacterSortingSchema,
  ItemSizeSchema,
  UserLocalPrefsSchema,
} from './user-local-prefs'

type CharacterLabelKey = z.infer<typeof CharacterLabelKeySchema>
type CharacterSorting = z.infer<typeof CharacterSortingSchema>
type GenshinCharacterUserData = GenshinCharacter_v0
type GenshinDomainUserData = GenshinDomain_v0
type GenshinTeamUserData = GenshinTeam_v0
type ItemSize = z.infer<typeof ItemSizeSchema>
type RatingLabels = Record<RatingValue, string>
type TagColors = Record<string, TagColor>
type TierListLabels = Record<TierListValue, string>
type UserAssets = UserAssets_v0
type UserAssetsGroup = UserAssetsGroup_v0
type UserData = z.infer<typeof UserDataSchema_v0>
type UserLocalPrefs = z.infer<typeof UserLocalPrefsSchema>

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
  type CharacterLabelKey,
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
  type UserLocalPrefs,
}
