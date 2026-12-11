import type { CharacterData } from '../../state/types'

export interface CharacterCardProps extends ReactProps {
  character: CharacterData
  opened?: boolean
  className?: string
  onSave?: (character: CharacterData) => void
  onClose?: () => void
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
