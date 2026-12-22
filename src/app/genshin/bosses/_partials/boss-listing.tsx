import { BossItem } from '@app-shared/components'
import { RATING_VALUES } from '@app-shared/data'
import { type BossData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { ScrollArea } from '@design-system'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { RankingView } from '../../_shared/ranking-view'
import { SortingView } from '../../_shared/sorting-view'
import { type ListingClassNames, type RankValue, type RenderItemParam } from '../../_shared/types'
import { useViewNavService } from '../../_shared/view-nav-service'
import { SORT_VIEW_STEP, type PageViewId } from '../_config'

interface BossListingProps {
  bosses: BossData[]
  bossesPool: BossData[]
  sortItems: (bosses: BossData[]) => BossData[]
  search?: string
  selectedItemId?: string
  onClickItem?: (boss: BossData) => void
}

export const BossListing = (props: BossListingProps) => {
  const { bosses, bossesPool, sortItems, search, selectedItemId, onClickItem } = props
  const { viewId } = useViewNavService<PageViewId>()
  const { t } = useTranslation()
  const userTeams = useUserDataStore((state) => state.userData?.genshin?.teams)
  const setGenshinBoss = useUserDataStore((state) => state.setGenshinBoss)

  const classNames = { list: 'gap-xs-5 p-xs-5', row: 'min-h-lg-0' } satisfies ListingClassNames
  const isSortingView = viewId.startsWith('sort-')

  const teamCounts = useMemo(() => {
    if (!isSortingView) return undefined
    return Object.fromEntries(
      bossesPool.map((boss: BossData) => {
        const count = Object.values(userTeams ?? {}).filter((team) => {
          const time = team.bossFights?.[boss.id]
          return time === undefined ? false : viewId === 'sort-team-defeat' ? time === 0 : time > 0
        }).length
        return [boss.id, count]
      }),
    )
  }, [bossesPool, isSortingView, userTeams, viewId])

  const renderItem = ({ item, ref, className, children }: RenderItemParam<BossData>) => (
    <BossItem
      ref={ref}
      boss={item}
      sortLabel={
        isSortingView && teamCounts?.[item.id]
          ? t('genshin.format.teamCount', { count: teamCounts[item.id] })
          : undefined
      }
      search={search}
      selected={selectedItemId === item.id}
      className={className}
      onClick={onClickItem}
    >
      {children}
    </BossItem>
  )

  const handleDropItem = (boss: BossData, newValue: RankValue) => {
    if (viewId === 'rating') {
      const rating = RATING_VALUES.find((rating) => rating === newValue)
      setGenshinBoss(boss.id, { ...boss, rating })
    }
  }

  return (
    <ScrollArea className={cx('flex flex-1', viewId === 'default' ? 'mt-xs-9' : 'mt-xs-7')}>
      {bosses.length === 0 ? (
        <p className="text-size-sm text-color-text-subtle">{t('genshin.notice.noBosses')}</p>
      ) : viewId === 'rating' ? (
        <RankingView
          items={bosses}
          viewId={viewId}
          getItemId={(boss) => boss.id}
          getItemValue={(boss) => boss.rating}
          canDragItem={() => true}
          renderItem={renderItem}
          sortItems={sortItems}
          classNames={classNames}
          onDropItem={handleDropItem}
        />
      ) : isSortingView ? (
        <SortingView
          type="default"
          items={bosses}
          itemsPool={bossesPool}
          valueStep={SORT_VIEW_STEP}
          getItemId={(boss) => boss.id}
          getItemValue={(boss) => teamCounts?.[boss.id] || undefined}
          renderItem={(boss) => renderItem({ item: boss })}
          renderAxis={(value: number) => t('genshin.format.teamCount', { count: value })}
          classNames={classNames}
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
