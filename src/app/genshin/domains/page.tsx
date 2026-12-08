import { DomainCard, type Filters } from '@app-shared/components'
import { DOMAIN_TYPES, GENSHIN_ELEMENTS, GENSHIN_NATIONS } from '@app-shared/data'
import { type DomainData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useClickOutside } from '@app-shared/utils/use-click-outside'
import { useDomainListing } from '@app-shared/utils/use-domain-listing'
import { useUrlFilters } from '@app-shared/utils/use-url-filters'
import { useViewOptions } from '@app-shared/utils/use-view-options'
import { countFilters } from '@app-shared/utils/various'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageTemplate } from '../_shared/page-template'
import { PreviewDrawer } from '../_shared/preview-drawer'
import { DOMAIN_VIEW_TYPES } from './_config'
import { DomainListing } from './_partials/domain-listing'

export default function Page() {
  const { t } = useTranslation()
  const setGenshinDomain = useUserDataStore((state) => state.setGenshinDomain)
  const [previewDomainId, setPreviewDomainId] = useState<string | undefined>(undefined)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [filters, setFilters] = useUrlFilters({
    elements: GENSHIN_ELEMENTS,
    nations: GENSHIN_NATIONS,
    domainTypes: DOMAIN_TYPES,
    search: '',
  })
  const { allDomains, listedDomains, sortDomains } = useDomainListing(filters)
  const { viewType, viewOptions, viewLabel, handleViewChange } = useViewOptions({
    viewTypes: DOMAIN_VIEW_TYPES,
    defaultView: 'default',
  })

  const previewDomain = allDomains.find((domain) => domain.id === previewDomainId)
  const filterCount = countFilters(filters)
  const topBarFilters: Filters = {
    elements: filters.elements,
    search: filters.search,
  }
  const sectionFilters: Filters = {
    nations: filters.nations,
    domainTypes: filters.domainTypes,
  }

  useClickOutside({
    enabled: isPreviewOpen,
    allowlist: ['[data-domain-item]', '[data-preview-drawer]'],
    callback: () => setIsPreviewOpen(false),
  })

  const handleClosePreview = () => setIsPreviewOpen(false)
  const handleChangeFilters = (newFilters: Filters) => setFilters({ ...filters, ...newFilters })

  const handleClickDomain = (domain: DomainData) => {
    if (isPreviewOpen && previewDomainId === domain.id) {
      setIsPreviewOpen(false)
      return
    }
    setPreviewDomainId(domain.id)
    setIsPreviewOpen(true)
  }

  const handleSaveDomain = (domain: DomainData) => {
    if (!previewDomainId) return
    setGenshinDomain(domain.id, domain)
  }

  return (
    <PageTemplate
      type="domains"
      title={t('general.label.domains')}
      itemCount={listedDomains.length}
      filterCount={filterCount}
      topBarFilters={topBarFilters}
      sectionFilters={sectionFilters}
      search={filters.search}
      viewLabel={viewLabel}
      viewType={viewType}
      viewOptions={viewOptions}
      leftSide={
        <DomainListing
          domains={listedDomains}
          domainsPool={allDomains}
          viewType={viewType}
          sortItems={sortDomains}
          selectedItemId={isPreviewOpen ? previewDomainId : undefined}
          search={filters.search}
          className={viewType === 'default' ? 'mt-xs-9' : 'mt-xs-7'}
          onClickItem={handleClickDomain}
        />
      }
      rightSide={
        <PreviewDrawer opened={isPreviewOpen}>
          {previewDomain && (
            <DomainCard
              domain={previewDomain}
              opened={isPreviewOpen}
              className="h-full"
              onSave={handleSaveDomain}
              onClose={handleClosePreview}
            />
          )}
        </PreviewDrawer>
      }
      onChangeFilters={handleChangeFilters}
      onChangeView={handleViewChange}
    />
  )
}
