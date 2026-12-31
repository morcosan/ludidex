import { ReactPortal } from '@design-system'
import { type CSSProperties } from 'react'

export interface AppDrawerProps extends ReactProps {
  opened: boolean
  viewport: 'desktop' | 'mobile'
  position: 'left' | 'right'
}

export const AppDrawer = (props: AppDrawerProps) => {
  const { opened, viewport, position, children } = props

  const style = {
    '--drawer-margin':
      viewport === 'desktop'
        ? 'calc(var(--app-desktop-layout-m) + var(--ds-spacing-xs-2))'
        : 'calc(var(--app-mobile-layout-m) + var(--ds-spacing-xs-1))',
    maxWidth: 'calc(100% - var(--drawer-margin))',
  } as CSSProperties

  return (
    <ReactPortal>
      <div
        className={cx(
          'z-navbar fixed top-0',
          viewport === 'desktop' ? 'bottom-0' : 'bottom-(--app-mobile-drawer-mb)',
          // Use padding on same side to block click and avoid closing drawer by mistake
          // Use margin on opposite side to allow click
          'py-(--drawer-margin)',
          position === 'right'
            ? 'right-0 ml-(--drawer-margin) pr-(--drawer-margin)'
            : 'left-0 mr-(--drawer-margin) pl-(--drawer-margin)',
          'duration-md transition-transform ease-in-out',
          opened ? 'translate-x-0' : position === 'right' ? 'translate-x-[110%]' : 'translate-x-[-110%]',
        )}
        style={style}
        data-app-drawer
      >
        {children}
      </div>
    </ReactPortal>
  )
}
