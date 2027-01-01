import { type ReactNode } from 'react'

export type ModalWidth = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'full'
export type ModalHeight = 'fit' | 'full'

export interface ModalProps extends HtmlDataProps {
  /**
   * Slots
   */
  /** Content to be rendered as title for modal */
  title: ReactNode
  /** Content to be rendered inside the modal */
  children: ReactNode
  /** Content to be rendered in footer, on the bottom-right corner, as action button */
  actions?: ReactNode
  /** Content to be rendered in footer, on the bottom-left corner */
  footer?: ReactNode
  /** Content to be rendered inside the button that opens the bottom sheet */
  sheetLabel?: ReactNode
  /** Content to be rendered inside the bottom sheet that slides up */
  sheetBody?: ReactNode

  /**
   * Props
   */
  /** Flag for displaying the modal */
  opened: boolean
  /** Property that determines width and max-width for modal */
  width?: ModalWidth
  /** Property that determines height and max-height for modal */
  height?: ModalHeight
  /** Base z-index for the modal */
  zIndex?: string | number
  /** */
  editable?: boolean
  /** */
  editing?: boolean
  /**
   - Flag for disabling the overlay click and `Escape` key
   - It also increases the background contrast
   */
  noDismiss?: boolean
  /** Flag for hiding all close buttons */
  noClose?: boolean
  /** Flag for hiding the footer */
  noFooter?: boolean
  /** CSS class attributes for specific inner elements */
  classNames?: { body?: string }

  /**
   * Events
   */
  /** Event emitted when modal is opened (after the transition animation) */
  onOpened?: () => void
  /** Event emitted when any close button is clicked or when `Escape` key is pressed */
  onClose?: () => void
  /** Event emitted when modal is closed (after the transition animation) */
  onClosed?: () => void
  /** */
  onEdit?: () => void
  /** */
  onSave?: () => void
  /** */
  onDiscard?: () => void
}

export const ANIM_TIME = {
  SHOW: 300, // ms
  HIDE: 150, // ms
}
