import { z } from 'zod'
import { type UserData } from './types'
import { packTeamId_v0, unpackTeamId_v0, USER_DATA_VERSION_V0 } from './user-data/v0'

const EMPTY_USER_DATA: UserData = { version: USER_DATA_VERSION_V0 }

const packTeamId = packTeamId_v0
const unpackTeamId = unpackTeamId_v0

const isDefined = (value: unknown) => value !== undefined

const logError = (message: string, error: unknown) => {
  console.error(message, '\n', error instanceof z.ZodError ? z.prettifyError(error) : error)
}

export { EMPTY_USER_DATA, isDefined, logError, packTeamId, unpackTeamId }
