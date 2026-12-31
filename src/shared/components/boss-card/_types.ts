import type { BossData } from '../../state/types'

export interface BossCardProps extends ReactProps<BossCardHandle> {
  boss: BossData
  opened?: boolean
  mobile?: boolean
  onClose?: () => void
  onSave?: (boss: BossData) => void
}

export interface BossCardHandle {
  attemptClose: () => boolean
}
