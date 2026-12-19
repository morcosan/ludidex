import { z } from 'zod'
import { GENSHIN_DOMAIN_TRIAL_IDS } from '../../../data'
import {
  GenshinBossesSchema_v0,
  GenshinCharactersSchema_v0,
  GenshinDomainsSchema_v0,
  GenshinTeamSchema_v0,
  UserPreferencesSchema_v0,
} from '../v0'

const USER_DATA_VERSION_VN1 = 'v0.10'

const GenshinTeamSchema_vn1 = GenshinTeamSchema_v0
  .omit({ domainTrials: true })
  .extend({
    trials: z.partialRecord(z.enum(GENSHIN_DOMAIN_TRIAL_IDS), z.number()).optional(),
  })

const GenshinTeamsSchema_vn1 = z.record(z.string(), GenshinTeamSchema_vn1)

const UserDataSchema_vn1 = z.object({
  version: z.literal(USER_DATA_VERSION_VN1),
  genshin: z
    .object({
      bosses: GenshinBossesSchema_v0.optional(),
      characters: GenshinCharactersSchema_v0.optional(),
      domains: GenshinDomainsSchema_v0.optional(),
      teams: GenshinTeamsSchema_vn1.optional(),
    })
    .optional(),
  preferences: UserPreferencesSchema_v0.optional(),
})

type UserData_vn1 = z.infer<typeof UserDataSchema_vn1>

export { UserDataSchema_vn1, type UserData_vn1 }
