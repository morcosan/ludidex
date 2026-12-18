import { BossItem } from '@app-shared/components'
import { RATING_VALUES } from '@app-shared/data'
import { type BossData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { ScrollArea } from '@design-system'
import { useTranslation } from 'react-i18next'
import { RankingView } from '../../_shared/ranking-view'
import { type ListingClassNames, type RankValue, type RenderItemParam } from '../../_shared/types'
import { type BossViewType } from '../_config'

interface BossListingProps extends ReactProps {
  bosses: BossData[]
  viewType: BossViewType
  sortItems: (bosses: BossData[]) => BossData[]
  search?: string
  selectedItemId?: string
  onClickItem?: (boss: BossData) => void
}

export const BossListing = (props: BossListingProps) => {
  const { bosses, viewType, sortItems, search, selectedItemId, className, onClickItem } = props
  const { t } = useTranslation()
  const setGenshinBoss = useUserDataStore((state) => state.setGenshinBoss)

  const classNames = { list: 'gap-xs-5 p-xs-5', row: 'min-h-lg-0' } satisfies ListingClassNames

  const renderItem = ({ item, ref, className, children }: RenderItemParam<BossData>) => (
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

  const handleDropItem = (boss: BossData, newValue: RankValue) => {
    if (viewType === 'rating') {
      const rating = RATING_VALUES.find((rating) => rating === newValue)
      setGenshinBoss(boss.id, { ...boss, rating })
    }
  }

  return (
    <ScrollArea className={cx('flex flex-1', className)}>
      {bosses.length === 0 ? (
        <p className="text-size-sm text-color-text-subtle">{t('genshin.notice.noBosses')}</p>
      ) : viewType === 'rating' ? (
        <RankingView
          items={bosses}
          viewType={viewType}
          getItemId={(boss) => boss.id}
          getItemValue={(boss) => boss.rating}
          canDragItem={() => true}
          renderItem={renderItem}
          sortItems={sortItems}
          classNames={classNames}
          onDropItem={handleDropItem}
        />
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
