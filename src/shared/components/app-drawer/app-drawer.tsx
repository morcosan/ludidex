import { ReactPortal } from '@design-system'

export interface AppDrawerProps extends ReactProps {
  opened: boolean
  viewport: 'desktop' | 'mobile'
  position: 'left' | 'right'
}

export const AppDrawer = (props: AppDrawerProps) => {
  const { opened, viewport, position, children, className } = props

  return (
    <ReactPortal>
      <div
        className={cx(
          'z-navbar fixed top-0',
          viewport === 'desktop' ? 'bottom-0' : 'bottom-md-0',
          position === 'right' ? 'right-0 pl-0' : 'left-0 pr-0',
          'duration-md transition-transform ease-in-out',
          opened ? 'translate-x-0' : position === 'right' ? 'translate-x-[110%]' : 'translate-x-[-110%]',
          className,
        )}
        style={{ padding: viewport === 'desktop' ? 'var(--app-desktop-layout-m)' : 'var(--app-mobile-layout-m)' }}
        data-app-drawer
      >
        <div
          className={cx(
            'h-full',
            viewport === 'desktop' ? 'py-xs-2' : '',
            position === 'right' ? 'pr-xs-2' : 'pl-xs-2',
          )}
        >
          {children}
        </div>
      </div>
    </ReactPortal>
  )
}
