import type { GenshinTeamUserData, TeamData } from '../../state/types'

export interface TeamCardProps extends ReactProps<TeamCardHandle> {
  team: TeamData
  opened?: boolean
  mobile?: boolean
  editing?: boolean
  unsaved?: boolean
  onClose?: () => void
  onSave?: (team: TeamData) => void
  onDelete?: (team: TeamData) => void
}

export interface TeamCardHandle {
  attemptClose: () => boolean
}

export type GenshinTierLists = NonNullable<GenshinTeamUserData['tierLists']>
