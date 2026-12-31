import { NavButton } from '@app-shared/components'
import { MenuIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useNavbarContext } from '../navbar-provider'

interface BottomBarProps extends ReactProps {
  isMenuOpen: boolean
  onClickNavMenu: () => void
}

export const Navbar = (props: BottomBarProps) => {
  const { isMenuOpen, className, onClickNavMenu } = props
  const { t } = useTranslation()
  const { setNavbarRef } = useNavbarContext()

  return (
    <div className={cx('px-xs-1 flex items-center', className)}>
      <NavButton
        icon={<MenuIcon strokeWidth={2.5} aria-hidden className="size-xs-8" />}
        label={t('general.label.menu')}
        selected={isMenuOpen}
        className="mr-auto"
        data-nav-menu-button
        onClick={onClickNavMenu}
      />

      <div ref={setNavbarRef} className="ml-auto flex items-center" />
    </div>
  )
}
