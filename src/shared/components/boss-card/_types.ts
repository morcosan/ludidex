import type { BossData } from '../../state/types'

export interface BossCardProps extends ReactProps {
  boss: BossData
  opened?: boolean
  onSave?: (boss: BossData) => void
  onClose?: () => void
}
