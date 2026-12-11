import { USER_DATA_VERSION_V0, type GenshinCharacter_v0, type UserData_v0 } from './v0'
import { type GenshinCharacter_vn1, type UserData_vn1 } from './vn1'

const migrateCharacter = (character: GenshinCharacter_vn1): GenshinCharacter_v0 => {
  const { stats, talents, ...rest } = character
  return {
    ...rest,
    stats: stats || talents ? { ...stats, ...talents } : undefined,
  }
}

const migrate_vn1_to_v0 = (data: UserData_vn1): UserData_v0 => {
  const characters = data.genshin?.characters

  return {
    version: USER_DATA_VERSION_V0,
    genshin: {
      ...data.genshin,
      characters: characters
        ? Object.fromEntries(
            Object.entries(characters).map(([charId, char]): [string, GenshinCharacter_v0 | undefined] => [
              charId,
              char ? migrateCharacter(char) : undefined,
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
