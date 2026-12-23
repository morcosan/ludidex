import { DomainCard, type Filters } from '@app-shared/components'
import { GENSHIN_DOMAIN_TYPES, GENSHIN_ELEMENTS, GENSHIN_NATIONS } from '@app-shared/data'
import { type DomainData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useClickOutside } from '@app-shared/utils/use-click-outside'
import { useDomainListing } from '@app-shared/utils/use-domain-listing'
import { useUrlFilters } from '@app-shared/utils/use-url-filters'
import { countFilters } from '@app-shared/utils/various'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageTemplate } from '../_shared/page-template'
import { PreviewDrawer } from '../_shared/preview-drawer'
import { ViewNavProvider } from '../_shared/view-nav-provider'
import { PAGE_VIEW_IDS } from './_config'
import { DomainListing } from './_partials/domain-listing'

export default function Page() {
  const { t } = useTranslation()
  const setGenshinDomain = useUserDataStore((state) => state.setGenshinDomain)
  const [previewDomainId, setPreviewDomainId] = useState<string | undefined>(undefined)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [filters, setFilters] = useUrlFilters({
    elements: GENSHIN_ELEMENTS,
    nations: GENSHIN_NATIONS,
    domainTypes: GENSHIN_DOMAIN_TYPES,
    search: '',
  })
  const { allDomains, listedDomains, sortDomains } = useDomainListing(filters)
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
    <ViewNavProvider viewIds={PAGE_VIEW_IDS}>
      <PageTemplate
        type="domain"
        title={t('genshin.label.domains')}
        itemCount={listedDomains.length}
        filterCount={filterCount}
        topBarFilters={topBarFilters}
        sectionFilters={sectionFilters}
        childrenLeft={
          <DomainListing
            domains={listedDomains}
            domainsPool={allDomains}
            sortItems={sortDomains}
            selectedItemId={isPreviewOpen ? previewDomainId : undefined}
            search={filters.search}
            onClickItem={handleClickDomain}
          />
        }
        childrenRight={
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
      />
    </ViewNavProvider>
  )
}
