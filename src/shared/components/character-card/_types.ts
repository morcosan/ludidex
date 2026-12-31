import type { CharacterData } from '../../state/types'

export interface CharacterCardProps extends ReactProps<CharacterCardHandle> {
  character: CharacterData
  opened?: boolean
  mobile?: boolean
  onClose?: () => void
  onSave?: (character: CharacterData) => void
}

export interface CharacterCardHandle {
  attemptClose: () => boolean
}

export interface DataRow<T = string> {
  name: T
  label: string
  value?: string
  percent?: boolean
  format?: (value: string) => string
}

export interface DataSection {
  label: string
  rows: DataRow[]
  path?: 'stats'
  mono?: boolean
}

export type DataFieldName = `stats.${keyof GenshinStats}`

export type GenshinStats = NonNullable<CharacterData['stats']>
export type GenshinTierLists = NonNullable<CharacterData['tierLists']>
