import { Button } from '@design-system'
import { FunnelIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export const BottomBar = ({ className }: ReactProps) => {
  const { t } = useTranslation()

  return (
    <div className={cx('p-xs-1', className)}>
      <div className="flex items-center">
        <Button
          variant="menu-default"
          size="xl"
          className="ml-auto"
          classNames={{ content: cx('gap-xs-2 flex-center! pt-xs-0 flex-col', 'text-size-xxs text-center') }}
        >
          <FunnelIcon aria-hidden className="size-xs-8" />
          <span className="w-full truncate">{t('general.label.filters')}</span>
        </Button>
      </div>
    </div>
  )
}
