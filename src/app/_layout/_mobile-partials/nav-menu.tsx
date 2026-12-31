import { AppDrawer } from '@app-shared/components'
import { CSS__GLASS_BG } from '@app-shared/utils/css-utils'

interface NavMenuProps {
  opened: boolean
}

export const NavMenu = ({ opened }: NavMenuProps) => {
  return (
    <AppDrawer opened={opened} viewport="mobile" position="left">
      <div className="w-character-card h-full max-w-full" css={CSS__GLASS_BG}></div>
    </AppDrawer>
  )
}
