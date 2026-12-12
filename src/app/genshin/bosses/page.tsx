import { type Filters } from '@app-shared/components'
import { GENSHIN_ELEMENTS, GENSHIN_NATIONS } from '@app-shared/data'
import { useBossListing } from '@app-shared/utils/use-boss-listing'
import { useUrlFilters } from '@app-shared/utils/use-url-filters'
import { useViewOptions } from '@app-shared/utils/use-view-options'
import { countFilters } from '@app-shared/utils/various'
import { useTranslation } from 'react-i18next'
import { PageTemplate } from '../_shared/page-template'
import { BOSS_VIEW_TYPES } from './_config'
import { BossListing } from './_partials/boss-listing'

export default function Page() {
  const { t } = useTranslation()
  const [filters, setFilters] = useUrlFilters({
    elements: GENSHIN_ELEMENTS,
    nations: GENSHIN_NATIONS,
    search: '',
  })
  const { listedBosses } = useBossListing(filters)
  const { viewType, viewOptions, viewLabel, handleViewChange } = useViewOptions({
    viewTypes: BOSS_VIEW_TYPES,
    defaultView: 'default',
  })

  const filterCount = countFilters(filters)
  const topBarFilters: Filters = {
    elements: filters.elements,
    search: filters.search,
  }
  const sectionFilters: Filters = {
    nations: filters.nations,
  }

  const handleChangeFilters = (newFilters: Filters) => setFilters({ ...filters, ...newFilters })

  return (
    <PageTemplate
      type="bosses"
      title={t('genshin.label.bosses')}
      itemCount={listedBosses.length}
      filterCount={filterCount}
      topBarFilters={topBarFilters}
      sectionFilters={sectionFilters}
      search={filters.search}
      viewLabel={viewLabel}
      viewType={viewType}
      viewOptions={viewOptions}
      leftSide={
        <BossListing
          bosses={listedBosses}
          search={filters.search}
          className={viewType === 'default' ? 'mt-xs-9' : 'mt-xs-7'}
        />
      }
      rightSide={null}
      onChangeFilters={handleChangeFilters}
      onChangeView={handleViewChange}
    />
  )
}
