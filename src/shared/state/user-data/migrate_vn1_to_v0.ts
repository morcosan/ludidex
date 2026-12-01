import {
  type GenshinCharacter_v0,
  type GenshinTeam_v0,
  packTeamId_v0,
  unpackTeamId_v0,
  USER_DATA_VERSION_V0,
  type UserData_v0,
} from './v0'
import { CHARACTER_ID_MIGRATIONS, type UserData_vn1 } from './vn1'

const migrateCharacterId = (characterId: string): string => {
  return (CHARACTER_ID_MIGRATIONS as Record<string, string>)[characterId] ?? characterId
}

const migrateTeamId = (teamId: string): string => {
  return packTeamId_v0(unpackTeamId_v0(teamId).map(migrateCharacterId))
}

const migrate_vn1_to_v0 = (data: UserData_vn1): UserData_v0 => {
  return {
    version: USER_DATA_VERSION_V0,
    genshin: {
      ...data.genshin,
      characters: data.genshin?.characters
        ? Object.fromEntries(
            Object.entries(data.genshin.characters).map(
              ([characterId, character]): [string, GenshinCharacter_v0 | undefined] => [
                migrateCharacterId(characterId),
                character,
              ],
            ),
          )
        : undefined,
      teams: data.genshin?.teams
        ? Object.fromEntries(
            Object.entries(data.genshin.teams).map(([teamId, team]): [string, GenshinTeam_v0] => [
              migrateTeamId(teamId),
              team,
            ]),
          )
        : undefined,
    },
    preferences: {
      ...data.preferences,
    },
  }
}

export { migrate_vn1_to_v0 }
