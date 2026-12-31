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
          'z-navbar fixed top-0 max-w-full',
          viewport === 'desktop'
            ? 'bottom-0 mx-(--app-desktop-layout-m) p-(--app-desktop-layout-m)'
            : 'bottom-(--app-mobile-drawer-m) mx-(--app-mobile-layout-m) p-(--app-mobile-layout-m)',
          position === 'right' ? 'right-0 mr-0 pl-0' : 'left-0 ml-0 pr-0',
          'duration-md transition-transform ease-in-out',
          opened ? 'translate-x-0' : position === 'right' ? 'translate-x-[110%]' : 'translate-x-[-110%]',
          className,
        )}
        data-app-drawer
      >
        <div
          className={cx('h-full', viewport === 'desktop' ? 'p-xs-2' : 'p-xs-1', position === 'right' ? 'pl-0' : 'pr-0')}
        >
          {children}
        </div>
      </div>
    </ReactPortal>
  )
}
