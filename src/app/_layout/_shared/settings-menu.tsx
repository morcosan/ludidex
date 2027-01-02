import { Button } from '@design-system'
import { faGear } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { ImageIcon, PanelLeftCloseIcon, PanelLeftOpenIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface SettingsMenuProps extends ReactProps {
  isBgLoading: boolean
  isNavCollapsed: boolean
  onClickNextBg?: () => void
  onClickNavToggle?: () => void
  onClickSettings?: () => void
}

export const SettingsMenu = (props: SettingsMenuProps) => {
  const { isBgLoading, isNavCollapsed, onClickNextBg, onClickNavToggle, onClickSettings, className } = props
  const { t } = useTranslation()

  const iconClass = cx('w-xs-9! mr-xs-2')
  const NavIcon = isNavCollapsed ? PanelLeftOpenIcon : PanelLeftCloseIcon

  return (
    <div className={cx('gap-xs-2 flex flex-col', className)}>
      {/* BACKGROUND IMAGE */}
      <div className="py-xs-2 pl-button-px-sm flex items-center">
        <ImageIcon aria-hidden className={cx(iconClass, 'h-xs-8')} />
        <span className="text-size-sm flex-1">{t('general.label.background')}</span>
        <Button variant="secondary" size="xs" state={isBgLoading ? 'loading' : 'active'} onClick={onClickNextBg}>
          {t('general.action.next')}
        </Button>
      </div>

      {/* SIDEBAR EXPAND / COLLAPSE */}
      {onClickNavToggle && (
        <Button variant="menu-default" size="lg" className="w-full" onClick={onClickNavToggle}>
          <NavIcon strokeWidth={2} aria-hidden className={cx(iconClass, 'h-xs-8')} />
          {isNavCollapsed ? t('general.action.expandSidebar') : t('general.action.collapseSidebar')}
        </Button>
      )}

      <div className="border-color-border-subtle border-t" />

      {/* SETTINGS PAGE */}
      <Button linkHref="/settings" variant="menu-default" size="lg" className="w-full" onClick={onClickSettings}>
        <FontAwesomeIcon icon={faGear} aria-hidden className={iconClass} />
        {t('general.label.settings')}
      </Button>
    </div>
  )
}
