import { BossItem } from '@app-shared/components'
import { type GenshinBoss } from '@app-shared/data'
import { ScrollArea } from '@design-system'
import { useTranslation } from 'react-i18next'
import { type ListingClassNames, type RenderItemParam } from '../../_shared/types'

interface BossListingProps extends ReactProps {
  bosses: GenshinBoss[]
  search?: string
  selectedItemId?: string
  onClickItem?: (boss: GenshinBoss) => void
}

export const BossListing = (props: BossListingProps) => {
  const { bosses, search, selectedItemId, className, onClickItem } = props
  const { t } = useTranslation()

  const classNames = { list: 'gap-xs-5 p-xs-5', row: 'min-h-md-6' } satisfies ListingClassNames

  const renderItem = ({ item, ref, className, children }: RenderItemParam<GenshinBoss>) => (
    <BossItem
      ref={ref}
      boss={item}
      search={search}
      selected={selectedItemId === item.id}
      className={className}
      onClick={onClickItem}
    >
      {children}
    </BossItem>
  )

  return (
    <ScrollArea className={cx('flex flex-1', className)}>
      {bosses.length === 0 ? (
        <p className="text-size-sm text-color-text-subtle">{t('general.notice.noBosses')}</p>
      ) : (
        <ul className={cx('flex h-fit flex-1 flex-wrap p-0!', classNames.list)}>
          {bosses.map((boss) => (
            <li key={boss.id}>{renderItem({ item: boss })}</li>
          ))}
        </ul>
      )}
    </ScrollArea>
  )
}
