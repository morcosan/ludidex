import { IconButton, Popover } from '@design-system'
import { SettingsIcon } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SettingsMenu } from '../_shared/settings-menu'

interface SettingsPopoverProps {
  isBgLoading: boolean
  isNavCollapsed: boolean
  onClickNextBg?: () => void
  onClickNavToggle?: () => void
}

export const SettingsPopover = (props: SettingsPopoverProps) => {
  const { isBgLoading, isNavCollapsed, onClickNextBg, onClickNavToggle } = props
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
      <SettingsMenu
        isBgLoading={isBgLoading}
        isNavCollapsed={isNavCollapsed}
        onClickNextBg={onClickNextBg}
        onClickNavToggle={onClickNavToggle}
        onClickSettings={() => setIsOpen(false)}
      />
    </Popover>
  )
}
