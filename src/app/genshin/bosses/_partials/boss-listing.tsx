import { BossItem, ItemList, type ItemListTokenKeys } from '@app-shared/components'
import { RATING_VALUES } from '@app-shared/data'
import { type BossData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { ScrollArea } from '@design-system'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { RankingView } from '../../_shared/ranking-view'
import { SortingView } from '../../_shared/sorting-view'
import { type ListingClassNames, type RankValue, type RenderCellProps } from '../../_shared/types'
import { useViewNavContext } from '../../_shared/view-nav-provider'
import { SORT_VIEW_STEP, type PageViewId } from '../_config'

interface BossListingProps {
  bosses: BossData[]
  bossesPool: BossData[]
  sortItems: (bosses: BossData[]) => BossData[]
  search?: string
  centered?: boolean
  selectedItemId?: string
  onClickItem?: (boss: BossData) => void
}

export const BossListing = (props: BossListingProps) => {
  const { bosses, bossesPool, sortItems, search, centered, selectedItemId, onClickItem } = props
  const { viewId } = useViewNavContext<PageViewId>()
  const { t } = useTranslation()
  const userTeams = useUserDataStore((state) => state.userData?.genshin?.teams)
  const setGenshinBoss = useUserDataStore((state) => state.setGenshinBoss)

  const isRankingView = viewId === 'rating'
  const isSortingView = viewId.startsWith('sort-')

  const tokenKeys: ItemListTokenKeys = { itemWidth: 'lg-1', minGap: 'xs-3', maxGap: 'xs-5' }
  const classNames: ListingClassNames = { list: 'p-xs-5', row: 'min-h-lg-0' }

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
    // eslint-disable-next-line react/preserve-manual-memoization
  }, [bossesPool, isSortingView, userTeams, viewId])

  const renderCell = (param: RenderCellProps<BossData>) => (
    <li key={param.item.id} className={cx('relative', param.cellClass)} style={param.cellStyle}>
      {param.cellChildren}
      <BossItem
        ref={param.ref}
        boss={param.item}
        sortLabel={
          isSortingView && teamCounts?.[param.item.id]
            ? t('genshin.format.teamCount', { count: teamCounts[param.item.id] })
            : undefined
        }
        search={search}
        selected={selectedItemId === param.item.id}
        className={param.itemClass}
        onClick={onClickItem}
      >
        {param.itemChildren}
      </BossItem>
    </li>
  )

  const handleDropItem = (boss: BossData, newValue: RankValue) => {
    if (viewId === 'rating') {
      const rating = RATING_VALUES.find((rating) => rating === newValue)
      setGenshinBoss(boss.id, { ...boss, rating })
    }
  }

  return (
    <ScrollArea className="flex h-full">
      {bosses.length === 0 ? (
        <p className="text-size-sm text-color-text-subtle">{t('genshin.notice.noBosses')}</p>
      ) : isRankingView ? (
        <RankingView
          items={bosses}
          viewId={viewId}
          getItemId={(boss) => boss.id}
          getItemValue={(boss) => boss.rating}
          canDragItem={() => true}
          renderCell={renderCell}
          sortItems={sortItems}
          tokenKeys={tokenKeys}
          classNames={classNames}
          onDropItem={handleDropItem}
        />
      ) : isSortingView ? (
        <SortingView
          type="default"
          items={bosses}
          itemsPool={bossesPool}
          valueStep={SORT_VIEW_STEP}
          getItemValue={(boss) => teamCounts?.[boss.id] || undefined}
          renderCell={renderCell}
          renderAxis={(value: number) => t('genshin.format.teamCount', { count: value })}
          tokenKeys={tokenKeys}
          classNames={classNames}
        />
      ) : (
        <ItemList
          tokenKeys={tokenKeys}
          renderCells={(cellStyle) => bosses.map((boss) => renderCell({ item: boss, cellStyle }))}
          centered={centered}
        />
      )}
    </ScrollArea>
  )
}
