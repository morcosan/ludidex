import type { CharacterData } from '../../state/types'

export interface CharacterCardProps extends ReactProps {
  character: CharacterData
  opened?: boolean
  className?: string
  onSave?: (character: CharacterData) => void
  onClose?: () => void
}

export type DataBasePath = 'stats' | 'talents'
export type DataFieldName = `stats.${keyof GenshinStats}` | `talents.${keyof GenshinTalents}`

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
  path?: DataBasePath
  mono?: boolean
}

export type GenshinStats = NonNullable<CharacterData['stats']>
export type GenshinTalents = NonNullable<CharacterData['talents']>
export type GenshinTierLists = NonNullable<CharacterData['tierLists']>
