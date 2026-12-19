import { z } from 'zod'
import {
  GenshinBossesSchema_v0,
  GenshinCharactersSchema_v0,
  GenshinDomainsSchema_v0,
  GenshinTeamsSchema_v0,
  UserPreferencesSchema_v0,
} from '../v0'

const USER_DATA_VERSION_VN1 = 'v0.10'

const UserDataSchema_vn1 = z.object({
  version: z.literal(USER_DATA_VERSION_VN1),
  genshin: z
    .object({
      bosses: GenshinBossesSchema_v0.optional(),
      characters: GenshinCharactersSchema_v0.optional(),
      domains: GenshinDomainsSchema_v0.optional(),
      teams: GenshinTeamsSchema_v0.optional(),
    })
    .optional(),
  preferences: UserPreferencesSchema_v0.optional(),
})

type UserData_vn1 = z.infer<typeof UserDataSchema_vn1>

export { UserDataSchema_vn1, type UserData_vn1 }
