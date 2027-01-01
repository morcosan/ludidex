import { DomainItem, ItemList, type ItemListTokenKeys } from '@app-shared/components'
import { RATING_VALUES } from '@app-shared/data'
import { type DomainData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { ScrollArea } from '@design-system'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { RankingView } from '../../_shared/ranking-view'
import { SortingView } from '../../_shared/sorting-view'
import { type ListingClassNames, type RankValue, type RenderCellProps } from '../../_shared/types'
import { useViewNavContext } from '../../_shared/view-nav-provider'
import { SORT_VIEW_STEP, type PageViewId } from '../_config'

interface DomainListingProps {
  domains: DomainData[]
  domainsPool: DomainData[]
  sortItems: (domains: DomainData[]) => DomainData[]
  selectedItemId?: string
  search?: string
  centered?: boolean
  onClickItem: (domain: DomainData) => void
}

export const DomainListing = (props: DomainListingProps) => {
  const { domains, domainsPool, sortItems, selectedItemId, search, centered, onClickItem } = props
  const { viewId } = useViewNavContext<PageViewId>()
  const { t } = useTranslation()
  const userTeams = useUserDataStore((state) => state.userData?.genshin?.teams)
  const setGenshinDomain = useUserDataStore((state) => state.setGenshinDomain)

  const tokenKeys: ItemListTokenKeys = { itemWidth: 'lg-2', minGap: 'xs-3', maxGap: 'xs-5' }
  const classNames: ListingClassNames = { list: 'p-xs-5', row: 'min-h-md-6' }

  const isRankingView = viewId === 'rating' || viewId.startsWith('tier-')
  const isSortingView = viewId.startsWith('sort-')

  const teamCounts = useMemo(() => {
    if (!isSortingView) return undefined
    return Object.fromEntries(
      domainsPool.map((domain: DomainData) => {
        const count = Object.values(userTeams ?? {}).filter((team) => {
          return viewId === 'sort-team-victory-full'
            ? domain.trials.every(({ id }) => {
                const time = team.domainTrials?.[id]
                return time !== undefined && time > 0
              })
            : domain.trials.some(({ id }) => {
                const time = team.domainTrials?.[id]
                return time === undefined ? false : viewId === 'sort-team-defeat-partial' ? time === 0 : time > 0
              })
        }).length
        return [domain.id, count]
      }),
    )
  }, [domainsPool, isSortingView, userTeams, viewId])

  const getItemValue = (domain: DomainData) => {
    if (viewId === 'rating') return domain.rating
    return undefined
  }

  const handleDropItem = (domain: DomainData, newValue: RankValue) => {
    if (viewId === 'rating') {
      const rating = RATING_VALUES.find((rating) => rating === newValue)
      setGenshinDomain(domain.id, { ...domain, rating })
    }
  }

  const renderCell = (param: RenderCellProps<DomainData>) => (
    <li key={param.item.id} className={cx('relative', param.cellClass)} style={param.cellStyle}>
      {param.cellChildren}
      <DomainItem
        ref={param.ref}
        domain={param.item}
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
      </DomainItem>
    </li>
  )

  return (
    <ScrollArea className="flex h-full">
      {domains.length === 0 ? (
        <p className="text-size-sm text-color-text-subtle">{t('genshin.notice.noDomains')}</p>
      ) : isRankingView ? (
        <RankingView
          items={domains}
          viewId={viewId}
          getItemId={(domain) => domain.id}
          getItemValue={getItemValue}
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
          items={domains}
          itemsPool={domainsPool}
          valueStep={SORT_VIEW_STEP}
          getItemValue={(domain) => teamCounts?.[domain.id] || undefined}
          renderCell={renderCell}
          renderAxis={(value: number) => t('genshin.format.teamCount', { count: value })}
          tokenKeys={tokenKeys}
          classNames={classNames}
        />
      ) : (
        <ItemList
          tokenKeys={tokenKeys}
          renderCells={(cellStyle) => domains.map((domain) => renderCell({ item: domain, cellStyle }))}
          centered={centered}
        />
      )}
    </ScrollArea>
  )
}
