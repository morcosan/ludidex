import { createPortal } from 'react-dom'

export interface AppDrawerProps extends ReactProps {
  opened: boolean
  type: 'desktop' | 'mobile'
  position: 'left' | 'right'
}

export const AppDrawer = (props: AppDrawerProps) => {
  const { opened, type, position, children, className } = props

  log(opened, type, position)

  return createPortal(
    <div
      className={cx(
        'z-navbar py-xs-7 fixed top-0',
        'duration-md transition-transform ease-in-out',
        type === 'desktop' ? 'bottom-0' : 'bottom-md-0',
        position === 'right' ? 'pr-xs-7 right-0' : 'pl-xs-7 left-0',
        opened ? 'translate-x-0' : position === 'right' ? 'translate-x-[110%]' : 'translate-x-[-110%]',
        className,
      )}
      data-app-drawer
    >
      {children}
    </div>,
    document.body,
  )
}
