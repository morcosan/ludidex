import {
  type GenshinCharacter_v0,
  type GenshinDomain_v0,
  type GenshinTeam_v0,
  USER_DATA_VERSION_V0,
  type UserData_v0,
} from './v0'
import {
  DOMAIN_ID_MIGRATIONS,
  type GenshinCharacter_vn1,
  TRIAL_ID_MIGRATIONS,
  type UserData_vn1,
} from './vn1'

const migrateDomainId = (domainId: string): string => {
  return (DOMAIN_ID_MIGRATIONS as Record<string, string>)[domainId] ?? domainId
}

const migrateTrialId = (trialId: string): string => {
  return TRIAL_ID_MIGRATIONS[trialId] ?? trialId
}

const migrateCharacter = (character: GenshinCharacter_vn1): GenshinCharacter_v0 => {
  const { talents, ...rest } = character
  if (!talents) return rest

  const { conLv, ...otherTalents } = talents
  return {
    ...rest,
    talents: {
      ...otherTalents,
      constLv: conLv,
    },
  }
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
                characterId,
                character ? migrateCharacter(character) : undefined,
              ],
            ),
          )
        : undefined,
      domains: data.genshin?.domains
        ? Object.fromEntries(
            Object.entries(data.genshin.domains).map(([domainId, domain]): [string, GenshinDomain_v0 | undefined] => [
              migrateDomainId(domainId),
              domain,
            ]),
          )
        : undefined,
      teams: data.genshin?.teams
        ? Object.fromEntries(
            Object.entries(data.genshin.teams).map(([teamId, team]): [string, GenshinTeam_v0] => [
              teamId,
              {
                ...team,
                trials: team.trials
                  ? Object.fromEntries(
                      Object.entries(team.trials).map(([trialId, value]): [string, number | undefined] => [
                        migrateTrialId(trialId),
                        value,
                      ]),
                    )
                  : undefined,
              },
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
