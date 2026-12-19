import { DomainItem } from '@app-shared/components'
import { RATING_VALUES } from '@app-shared/data'
import { type DomainData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { isTimerFailed } from '@app-shared/utils/various'
import { ScrollArea } from '@design-system'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { RankingView } from '../../_shared/ranking-view'
import { SortingView } from '../../_shared/sorting-view'
import { type ListingClassNames, type RankValue, type RenderItemParam } from '../../_shared/types'
import { SORT_VIEW_STEP, type DomainViewType } from '../_config'

interface DomainListingProps extends ReactProps {
  domains: DomainData[]
  domainsPool: DomainData[]
  viewType: DomainViewType
  sortItems: (domains: DomainData[]) => DomainData[]
  selectedItemId?: string
  search?: string
  onClickItem: (domain: DomainData) => void
}

export const DomainListing = (props: DomainListingProps) => {
  const { domains, domainsPool, viewType, sortItems, selectedItemId, search, className, onClickItem } = props
  const { t } = useTranslation()
  const userTeams = useUserDataStore((state) => state.userData?.genshin?.teams)
  const setGenshinDomain = useUserDataStore((state) => state.setGenshinDomain)

  const classNames = { list: 'gap-xs-5 p-xs-5', row: 'min-h-md-6' } satisfies ListingClassNames

  const isRankingView = viewType === 'rating' || viewType.startsWith('tier-')
  const isSortingView = viewType.startsWith('sort-')

  const teamCounts = useMemo(() => {
    const isFailed = viewType === 'sort-team-failure-partial'
    const isFullSuccess = viewType === 'sort-team-success-full'
    return isSortingView
      ? Object.fromEntries(
          domainsPool.map((domain: DomainData) => {
            const count = Object.values(userTeams ?? {}).filter((team) => {
              return isFullSuccess
                ? domain.trials.every(({ id }) => {
                    const time = team.domainTrials?.[id]
                    return time !== undefined && !isTimerFailed(time)
                  })
                : domain.trials.some(({ id }) => {
                    const time = team.domainTrials?.[id]
                    return time !== undefined && isTimerFailed(time) === isFailed
                  })
            }).length
            return [domain.id, count]
          }),
        )
      : undefined
  }, [domainsPool, isSortingView, userTeams, viewType])

  const getItemValue = (domain: DomainData) => {
    if (viewType === 'rating') return domain.rating
    return undefined
  }

  const handleDropItem = (domain: DomainData, newValue: RankValue) => {
    if (viewType === 'rating') {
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
    <ScrollArea className={cx('flex flex-1', className)}>
      {domains.length === 0 ? (
        <p className="text-size-sm text-color-text-subtle">{t('genshin.notice.noDomains')}</p>
      ) : isRankingView ? (
        <RankingView
          items={domains}
          viewType={viewType}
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
