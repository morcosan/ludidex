import { DomainItem } from '@app-shared/components'
import { RATING_VALUES } from '@app-shared/data'
import { type DomainData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { ScrollArea } from '@design-system'
import { useTranslation } from 'react-i18next'
import { RankingView } from '../../_shared/ranking-view'
import { type ListingClassNames, type RankValue, type RenderItemParam } from '../../_shared/types'
import { type DomainViewType } from '../_config'

interface DomainListingProps extends ReactProps {
  domains: DomainData[]
  viewType: DomainViewType
  sortItems: (domains: DomainData[]) => DomainData[]
  selectedItemId?: string
  search?: string
  onClickItem: (domain: DomainData) => void
}

export const DomainListing = (props: DomainListingProps) => {
  const { domains, viewType, sortItems, selectedItemId, search, className, onClickItem } = props
  const { t } = useTranslation()
  const setGenshinDomain = useUserDataStore((state) => state.setGenshinDomain)

  const classNames = { list: 'gap-xs-5 p-xs-5', row: 'min-h-md-6' } satisfies ListingClassNames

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
        <p className="text-size-sm text-color-text-subtle">{t('general.notice.noDomains')}</p>
      ) : viewType === 'rating' ? (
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
