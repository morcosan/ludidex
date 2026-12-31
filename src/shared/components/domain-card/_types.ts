import type { DomainData } from '../../state/types'

export interface DomainCardProps extends ReactProps<DomainCardHandle> {
  domain: DomainData
  opened?: boolean
  mobile?: boolean
  onClose?: () => void
  onSave?: (domain: DomainData) => void
}

export interface DomainCardHandle {
  attemptClose: () => boolean
}
