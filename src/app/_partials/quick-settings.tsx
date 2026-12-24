import { Button, IconButton, Popover } from '@design-system'
import { faGear } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { ImageIcon, SettingsIcon } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

interface QuickSettingsProps {
  isBgLoading: boolean
  onNextBg: () => void
}

export const QuickSettings = (props: QuickSettingsProps) => {
  const { isBgLoading, onNextBg } = props
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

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
      <div className="py-xs-2 pl-button-px-sm flex items-center">
        <ImageIcon aria-hidden className="w-xs-9 h-xs-8 mr-xs-2" />
        <span className="text-size-sm flex-1">{t('general.label.background')}</span>
        <Button
          variant="secondary"
          size="xs"
          state={isBgLoading ? 'loading' : 'active'}
          onClick={onNextBg}
        >
          {t('general.action.next')}
        </Button>
      </div>

      <div className="border-color-border-subtle my-xs-2 border-t" />

      <Button
        linkHref="/settings"
        variant="menu-default"
        size="lg"
        className="w-full"
        onClick={() => setIsOpen(false)}
      >
        <FontAwesomeIcon icon={faGear} aria-hidden className="w-xs-9! mr-xs-2" />
        {t('general.label.settings')}
      </Button>
    </Popover>
  )
}