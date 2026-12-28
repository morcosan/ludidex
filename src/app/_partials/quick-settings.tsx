import { Button, IconButton, Popover } from '@design-system'
import { faGear } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { ImageIcon, PanelLeftCloseIcon, PanelLeftOpenIcon, SettingsIcon } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface QuickSettingsProps {
  isBgLoading: boolean
  isNavCollapsed: boolean
  onNextBg: () => void
  onToggleNav: () => void
}

export const QuickSettings = (props: QuickSettingsProps) => {
  const { isBgLoading, isNavCollapsed, onNextBg, onToggleNav } = props
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  const iconClass = cx('w-xs-9! mr-xs-2')
  const NavIcon = isNavCollapsed ? PanelLeftOpenIcon : PanelLeftCloseIcon

  return (
    <Popover
      opened={isOpen}
      position="right-end"
      className="min-w-lg-3"
      trigger={
        <IconButton
          tooltip={t('general.label.settings')}
          size="lg"
          floating
          className="mt-auto"
          onClick={() => setIsOpen((open) => !open)}
        >
          <SettingsIcon strokeWidth={1.5} aria-hidden className="h-sm-0 w-sm-0" />
        </IconButton>
      }
      hoverable
      onChange={setIsOpen}
    >
      <div className="gap-xs-2 flex flex-col">
        {/* BACKGROUND IMAGE */}
        <div className="py-xs-2 pl-button-px-sm flex items-center">
          <ImageIcon aria-hidden className={cx(iconClass, 'h-xs-8')} />
          <span className="text-size-sm flex-1">{t('general.label.background')}</span>
          <Button variant="secondary" size="xs" state={isBgLoading ? 'loading' : 'active'} onClick={onNextBg}>
            {t('general.action.next')}
          </Button>
        </div>

        {/* SIDEBAR EXPAND / COLLAPSE */}
        <Button variant="menu-default" size="lg" className="w-full" onClick={onToggleNav}>
          <NavIcon strokeWidth={2} aria-hidden className={cx(iconClass, 'h-xs-8')} />
          {isNavCollapsed ? t('general.action.expandSidebar') : t('general.action.collapseSidebar')}
        </Button>

        <div className="border-color-border-subtle border-t" />

        {/* SETTINGS PAGE */}
        <Button
          linkHref="/settings"
          variant="menu-default"
          size="lg"
          className="w-full"
          onClick={() => setIsOpen(false)}
        >
          <FontAwesomeIcon icon={faGear} aria-hidden className={iconClass} />
          {t('general.label.settings')}
        </Button>
      </div>
    </Popover>
  )
}
