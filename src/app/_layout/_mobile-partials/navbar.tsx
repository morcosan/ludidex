import { Button } from '@design-system'
import { FunnelIcon, MenuIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface BottomBarProps extends ReactProps {
  isMenuOpen: boolean
  onClickMenu: () => void
}

export const Navbar = (props: BottomBarProps) => {
  const { isMenuOpen, className, onClickMenu } = props
  const { t } = useTranslation()

  const buttonClass = cx('gap-xs-2 flex-center! pt-xs-0 flex-col')
  const labelClass = cx('text-size-xxs w-full truncate')

  return (
    <div className={cx('px-xs-1 flex items-center', className)}>
      <Button
        variant="menu-default"
        size="xl"
        state={isMenuOpen ? 'selected' : 'active'}
        className="mr-auto rounded-md!"
        classNames={{ surface: 'rounded-md!', content: buttonClass }}
        data-nav-menu-button
        onClick={onClickMenu}
      >
        <MenuIcon aria-hidden className="size-xs-8" />
        <span className={labelClass}>{t('general.label.menu')}</span>
      </Button>

      <Button variant="menu-default" size="xl" className="ml-auto" classNames={{ content: buttonClass }}>
        <FunnelIcon aria-hidden className="size-xs-8" />
        <span className={labelClass}>{t('general.label.filters')}</span>
      </Button>
    </div>
  )
}
