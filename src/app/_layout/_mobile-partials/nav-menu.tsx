import { AppDrawer } from '@app-shared/components'
import { Card } from '@design-system'

interface NavMenuProps {
  opened: boolean
}

export const NavMenu = ({ opened }: NavMenuProps) => {
  return (
    <AppDrawer opened={opened} viewport="mobile" position="left">
      <Card className="w-character-card h-full">
        <div />
      </Card>
    </AppDrawer>
  )
}
