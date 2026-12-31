import { MobileDrawer } from '@app-shared/components'

interface NavMenuProps {
  opened: boolean
}

export const NavMenu = ({ opened }: NavMenuProps) => {
  return <MobileDrawer opened={opened} position="left"></MobileDrawer>
}
