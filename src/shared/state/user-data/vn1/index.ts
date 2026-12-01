import { z } from 'zod'
import { GENSHIN_CHARACTER_IDS } from '../../../data'
import {
  GenshinCharacterSchema_v0,
  GenshinDomainsSchema_v0,
  GenshinTeamSchema_v0,
  UserPreferencesSchema_v0,
} from '../v0'

const USER_DATA_VERSION_VN1 = 'v0.6'

const CHARACTER_ID_MIGRATIONS = {
  'hu-tao': 'hutao',
  'lan-yan': 'lanyan',
  'traveler-anemo': 'mcanemo',
  'traveler-cryo': 'mccryo',
  'traveler-dendro': 'mcdendro',
  'traveler-electro': 'mcelectro',
  'traveler-geo': 'mcgeo',
  'traveler-hydro': 'mchydro',
  'traveler-pyro': 'mcpyro',
  'yae-miko': 'yaemiko',
  'yun-jin': 'yunjin',
} as const

const NEW_TO_OLD_CHARACTER_IDS: Record<string, string> = Object.fromEntries(
  Object.entries(CHARACTER_ID_MIGRATIONS).map(([oldId, newId]) => [newId, oldId]),
)

const OLD_GENSHIN_CHARACTER_IDS = GENSHIN_CHARACTER_IDS.map((id) => NEW_TO_OLD_CHARACTER_IDS[id] ?? id)

const GenshinCharactersSchema_vn1 = z.partialRecord(z.enum(OLD_GENSHIN_CHARACTER_IDS), GenshinCharacterSchema_v0)

const unpackTeamId_vn1 = (id: string): string[] => id.split('_')

const refineTeam_vn1 = <T>(teams: Record<string, T>, ctx: z.core.$RefinementCtx<Record<string, T>>) => {
  for (const teamId of Object.keys(teams)) {
    const characterIds = unpackTeamId_vn1(teamId)
    if (characterIds.length < 1 || characterIds.length > 4) {
      ctx.addIssue({ code: 'custom', message: 'Teams must contain between one and four character IDs', path: [teamId] })
    }
    if (characterIds.some((id) => !OLD_GENSHIN_CHARACTER_IDS.includes(id))) {
      ctx.addIssue({ code: 'custom', message: 'Team keys must contain valid character IDs', path: [teamId] })
    }
    if (new Set(characterIds).size !== characterIds.length) {
      ctx.addIssue({ code: 'custom', message: 'Team character IDs must be unique', path: [teamId] })
    }
  }
}

const GenshinTeamsSchema_vn1 = z.record(z.string(), GenshinTeamSchema_v0).superRefine(refineTeam_vn1)

const UserDataSchema_vn1 = z.object({
  version: z.literal(USER_DATA_VERSION_VN1),
  genshin: z
    .object({
      characters: GenshinCharactersSchema_vn1.optional(),
      domains: GenshinDomainsSchema_v0.optional(),
      teams: GenshinTeamsSchema_vn1.optional(),
    })
    .optional(),
  preferences: UserPreferencesSchema_v0.optional(),
})

type UserData_vn1 = z.infer<typeof UserDataSchema_vn1>

export { CHARACTER_ID_MIGRATIONS, UserDataSchema_vn1, type UserData_vn1 }
