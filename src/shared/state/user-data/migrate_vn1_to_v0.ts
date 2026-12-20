import { USER_DATA_VERSION_V0, type UserData_v0 } from './v0'
import { type UserData_vn1 } from './vn1'

const migrate_vn1_to_v0 = (data: UserData_vn1): UserData_v0 => {
  return {
    version: USER_DATA_VERSION_V0,
    genshin: data.genshin
      ? {
          ...data.genshin,
          teams: data.genshin.teams
            ? Object.fromEntries(
                Object.entries(data.genshin.teams).map(([teamId, team]) => {
                  const { trials, ...rest } = team
                  const domainTrials =
                    trials &&
                    Object.fromEntries(
                      Object.entries(trials).map(([trialId, time]) => [
                        trialId,
                        time === undefined ? undefined : Math.max(time, 0),
                      ]),
                    )
                  return [teamId, { ...rest, domainTrials }]
                }),
              )
            : undefined,
        }
      : undefined,
    preferences: data.preferences,
  }
}

export { migrate_vn1_to_v0 }
