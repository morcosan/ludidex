import { z } from 'zod'
import { GENSHIN_CHARACTER_IDS } from '../../../data'
import {
  GenshinCharacterSchema_v0,
  GenshinDomainsSchema_v0,
  GenshinTeamsSchema_v0,
  UserPreferencesSchema_v0,
} from '../v0'

const USER_DATA_VERSION_VN1 = 'v0.9'

const GenshinStatsSchema_vn1 = z.object({
  level: z.number().optional(),
  hp: z.number().optional(),
  atk: z.number().optional(),
  def: z.number().optional(),
  critDmg: z.number().optional(),
  critRate: z.number().optional(),
  elemDmg: z.number().optional(),
  em: z.number().optional(),
  er: z.number().optional(),
})

const GenshinTalentsSchema_vn1 = z.object({
  constLv: z.number().optional(),
  attackLv: z.number().optional(),
  skillLv: z.number().optional(),
  burstLv: z.number().optional(),
})

const GenshinCharacterSchema_vn1 = GenshinCharacterSchema_v0.extend({
  stats: GenshinStatsSchema_vn1.optional(),
  talents: GenshinTalentsSchema_vn1.optional(),
})
const GenshinCharactersSchema_vn1 = z.partialRecord(z.enum(GENSHIN_CHARACTER_IDS), GenshinCharacterSchema_vn1)

const UserDataSchema_vn1 = z.object({
  version: z.literal(USER_DATA_VERSION_VN1),
  genshin: z
    .object({
      characters: GenshinCharactersSchema_vn1.optional(),
      domains: GenshinDomainsSchema_v0.optional(),
      teams: GenshinTeamsSchema_v0.optional(),
    })
    .optional(),
  preferences: UserPreferencesSchema_v0.optional(),
})

type GenshinCharacter_vn1 = z.infer<typeof GenshinCharacterSchema_vn1>
type UserData_vn1 = z.infer<typeof UserDataSchema_vn1>

export { UserDataSchema_vn1, type GenshinCharacter_vn1, type UserData_vn1 }
