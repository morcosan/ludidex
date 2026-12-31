import { ReactPortal } from '@design-system'

export interface AppDrawerProps extends ReactProps {
  opened: boolean
  viewport: 'desktop' | 'mobile'
  position: 'left' | 'right'
}

export const AppDrawer = (props: AppDrawerProps) => {
  const { opened, viewport, position, children } = props

  // 3 nested divs logic:
  // - 1st div computes max-width
  // - 2nd div adds layout margin
  // - 3rd div adds custom margin
  // Use padding instead of margin to block click and avoid closing the drawer

  return (
    <ReactPortal>
      <div
        className={cx(
          'z-navbar fixed top-0 max-w-full',
          viewport === 'desktop' ? 'bottom-0' : 'bottom-(--app-mobile-drawer-mb)',
          position === 'right' ? 'right-0' : 'left-0',
        )}
      >
        <div
          className={cx(
            'h-full',
            viewport === 'desktop'
              ? 'mx-(--app-desktop-layout-m) p-(--app-desktop-layout-m)'
              : 'mx-(--app-mobile-layout-m) p-(--app-mobile-layout-m)',
            position === 'right' ? 'mr-0 pl-0' : 'ml-0 pr-0',
            'duration-md transition-transform ease-in-out',
            opened ? 'translate-x-0' : position === 'right' ? 'translate-x-[110%]' : 'translate-x-[-110%]',
          )}
          data-app-drawer
        >
          <div
            className={cx(
              'h-full',
              viewport === 'desktop' ? 'p-xs-2 mx-xs-2' : 'p-xs-1 mx-xs-1',
              position === 'right' ? 'mr-0 pl-0' : 'ml-0 pr-0',
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </ReactPortal>
  )
}
