import { DomainItem } from '@app-shared/components'
import { RATING_VALUES } from '@app-shared/data'
import { type DomainData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { ScrollArea } from '@design-system'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { RankingView } from '../../_shared/ranking-view'
import { SortingView } from '../../_shared/sorting-view'
import { type ListingClassNames, type RankValue, type RenderItemParam } from '../../_shared/types'
import { useViewNavService } from '../../_shared/view-nav-service'
import { SORT_VIEW_STEP, type PageViewId } from '../_config'

interface DomainListingProps {
  domains: DomainData[]
  domainsPool: DomainData[]
  sortItems: (domains: DomainData[]) => DomainData[]
  selectedItemId?: string
  search?: string
  onClickItem: (domain: DomainData) => void
}

export const DomainListing = (props: DomainListingProps) => {
  const { domains, domainsPool, sortItems, selectedItemId, search, onClickItem } = props
  const { viewId } = useViewNavService<PageViewId>()
  const { t } = useTranslation()
  const userTeams = useUserDataStore((state) => state.userData?.genshin?.teams)
  const setGenshinDomain = useUserDataStore((state) => state.setGenshinDomain)

  const classNames = { list: 'gap-xs-5 p-xs-5', row: 'min-h-md-6' } satisfies ListingClassNames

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

  const renderItem = ({ item, ref, className, children }: RenderItemParam<DomainData>) => (
    <DomainItem
      ref={ref}
      domain={item}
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
    </DomainItem>
  )

  return (
    <ScrollArea className={cx('flex flex-1', viewId === 'default' ? 'mt-xs-9' : 'mt-xs-7')}>
      {domains.length === 0 ? (
        <p className="text-size-sm text-color-text-subtle">{t('genshin.notice.noDomains')}</p>
      ) : isRankingView ? (
        <RankingView
          items={domains}
          viewId={viewId}
          getItemId={(domain) => domain.id}
          getItemValue={getItemValue}
          canDragItem={() => true}
          renderItem={renderItem}
          sortItems={sortItems}
          classNames={classNames}
          onDropItem={handleDropItem}
        />
      ) : isSortingView ? (
        <SortingView
          type="default"
          items={domains}
          itemsPool={domainsPool}
          valueStep={SORT_VIEW_STEP}
          getItemId={(domain) => domain.id}
          getItemValue={(domain) => teamCounts?.[domain.id] || undefined}
          renderItem={(domain) => renderItem({ item: domain })}
          renderAxis={(value: number) => t('genshin.format.teamCount', { count: value })}
          classNames={classNames}
        />
      ) : (
        <ul className={cx('flex h-fit flex-1 flex-wrap p-0!', classNames.list)}>
          {domains.map((domain) => (
            <li key={domain.id}>{renderItem({ item: domain })}</li>
          ))}
        </ul>
      )}
    </ScrollArea>
  )
}
