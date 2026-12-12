import { BossCard, type Filters } from '@app-shared/components'
import { GENSHIN_ELEMENTS, GENSHIN_NATIONS, type GenshinBoss } from '@app-shared/data'
import { useBossListing } from '@app-shared/utils/use-boss-listing'
import { useClickOutside } from '@app-shared/utils/use-click-outside'
import { useUrlFilters } from '@app-shared/utils/use-url-filters'
import { useViewOptions } from '@app-shared/utils/use-view-options'
import { countFilters } from '@app-shared/utils/various'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageTemplate } from '../_shared/page-template'
import { PreviewDrawer } from '../_shared/preview-drawer'
import { BOSS_VIEW_TYPES } from './_config'
import { BossListing } from './_partials/boss-listing'

export default function Page() {
  const { t } = useTranslation()
  const [previewBossId, setPreviewBossId] = useState<string | undefined>(undefined)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [filters, setFilters] = useUrlFilters({
    elements: GENSHIN_ELEMENTS,
    nations: GENSHIN_NATIONS,
    search: '',
  })
  const { allBosses, listedBosses } = useBossListing(filters)
  const { viewType, viewOptions, viewLabel, handleViewChange } = useViewOptions({
    viewTypes: BOSS_VIEW_TYPES,
    defaultView: 'default',
  })

  const previewBoss = allBosses.find((boss) => boss.id === previewBossId)

  const filterCount = countFilters(filters)
  const topBarFilters: Filters = {
    elements: filters.elements,
    search: filters.search,
  }
  const sectionFilters: Filters = {
    nations: filters.nations,
  }

  useClickOutside({
    enabled: isPreviewOpen,
    allowlist: ['[data-boss-item]', '[data-preview-drawer]'],
    callback: () => setIsPreviewOpen(false),
  })

  const handleClosePreview = () => setIsPreviewOpen(false)
  const handleChangeFilters = (newFilters: Filters) => setFilters({ ...filters, ...newFilters })

  const handleClickBoss = (boss: GenshinBoss) => {
    if (isPreviewOpen && previewBossId === boss.id) {
      setIsPreviewOpen(false)
      return
    }
    setPreviewBossId(boss.id)
    setIsPreviewOpen(true)
  }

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
          selectedItemId={isPreviewOpen ? previewBossId : undefined}
          search={filters.search}
          className={viewType === 'default' ? 'mt-xs-9' : 'mt-xs-7'}
          onClickItem={handleClickBoss}
        />
      }
      rightSide={
        <PreviewDrawer opened={isPreviewOpen}>
          {previewBoss && <BossCard boss={previewBoss} className="h-full" onClose={handleClosePreview} />}
        </PreviewDrawer>
      }
      onChangeFilters={handleChangeFilters}
      onChangeView={handleViewChange}
    />
  )
}
