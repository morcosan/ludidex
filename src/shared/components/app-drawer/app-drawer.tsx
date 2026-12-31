import { DESKTOP_LAYOUT_MARGIN, MOBILE_LAYOUT_MARGIN, MOBILE_NAVBAR_HEIGHT } from '@app-shared/utils/css-utils'
import { ReactPortal } from '@design-system'
import { type CSSProperties } from 'react'

export interface AppDrawerProps extends ReactProps {
  opened: boolean
  viewport: 'desktop' | 'mobile'
  position: 'left' | 'right'
}

export const AppDrawer = (props: AppDrawerProps) => {
  const { opened, viewport, position, className, children } = props

  const drawerMargin =
    viewport === 'desktop'
      ? `calc(${DESKTOP_LAYOUT_MARGIN} + var(--ds-spacing-xs-2))`
      : `calc(${MOBILE_LAYOUT_MARGIN} + var(--ds-spacing-xs-1))`

  const style = {
    '--drawer-margin': drawerMargin,
    bottom: viewport === 'desktop' ? 0 : `calc(${MOBILE_LAYOUT_MARGIN} + ${MOBILE_NAVBAR_HEIGHT})`,
    maxWidth: 'calc(100% - var(--drawer-margin))',
  } as CSSProperties

  return (
    <ReactPortal>
      <div
        className={cx(
          'z-navbar fixed top-0',
          // Use padding on same side to block click and avoid closing drawer by mistake
          // Use margin on opposite side to allow click
          'py-(--drawer-margin)',
          position === 'right'
            ? 'right-0 ml-(--drawer-margin) pr-(--drawer-margin)'
            : 'left-0 mr-(--drawer-margin) pl-(--drawer-margin)',
          'duration-md transition-transform ease-in-out',
          opened ? 'translate-x-0' : position === 'right' ? 'translate-x-[110%]' : 'translate-x-[-110%]',
          className,
        )}
        style={style}
        data-app-drawer
      >
        {children}
      </div>
    </ReactPortal>
  )
}
