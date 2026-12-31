import { AppDrawer } from '@app-shared/components'
import { CSS__GLASS_BG } from '@app-shared/utils/css-utils'

interface FilterMenuProps {
  opened: boolean
}

export const FilterMenu = ({ opened }: FilterMenuProps) => {
  return (
    <AppDrawer opened={opened} viewport="mobile" position="right">
      <div className="w-character-card h-full max-w-full" css={CSS__GLASS_BG}></div>
    </AppDrawer>
  )
}
