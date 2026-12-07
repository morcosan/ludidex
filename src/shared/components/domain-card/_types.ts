import type { DomainData } from '../../state/types'

export interface DomainCardProps extends ReactProps {
  domain: DomainData
  opened?: boolean
  className?: string
  onSave?: (domain: DomainData) => void
  onClose?: () => void
}
