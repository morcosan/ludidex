import { AppDrawer } from '@app-shared/components'
import { CSS__GLASS_BG } from '@app-shared/utils/css-utils'

interface MobileDrawerProps extends ReactProps {
  opened: boolean
  position: 'left' | 'right'
}

export const MobileDrawer = (props: MobileDrawerProps) => {
  const { opened, position, children } = props

  return (
    <AppDrawer opened={opened} viewport="mobile" position={position}>
      <div className="w-character-card h-full max-w-full" css={CSS__GLASS_BG}>
        {children}
      </div>
    </AppDrawer>
  )
}
