import type { GenshinBoss } from '../../data'

export interface BossCardProps extends ReactProps {
  boss: GenshinBoss
  className?: string
  onClose?: () => void
}
