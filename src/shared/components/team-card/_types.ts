import type { GenshinTeamUserData, TeamData } from '../../state/types'

export interface TeamCardProps extends ReactProps {
  team: TeamData
  opened?: boolean
  editing?: boolean
  unsaved?: boolean
  onClose?: () => void
  onSave?: (team: TeamData) => void
  onDelete?: (team: TeamData) => void
}

export type GenshinTierLists = NonNullable<GenshinTeamUserData['tierLists']>
