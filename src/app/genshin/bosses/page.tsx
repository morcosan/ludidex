import { AppDrawer, BossCard, type BossCardHandle, type Filters } from '@app-shared/components'
import { GENSHIN_BOSS_TYPES, GENSHIN_ELEMENTS, GENSHIN_NATIONS } from '@app-shared/data'
import { type BossData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useBossListing } from '@app-shared/utils/use-boss-listing'
import { useClickOutside } from '@app-shared/utils/use-click-outside'
import { useUrlFilters } from '@app-shared/utils/use-url-filters'
import { countFilters } from '@app-shared/utils/various'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useOutletContext } from 'react-router'
import { PageTemplate } from '../_shared/page-template'
import { ViewNavProvider } from '../_shared/view-nav-provider'
import { PAGE_VIEW_IDS } from './_config'
import { BossListing } from './_partials/boss-listing'

export default function Page() {
  const { t } = useTranslation()
  const { navbarRef } = useOutletContext<{ navbarRef: HTMLElement | null }>()
  const setGenshinBoss = useUserDataStore((state) => state.setGenshinBoss)
  const [previewBossId, setPreviewBossId] = useState<string | undefined>(undefined)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [filters, setFilters] = useUrlFilters({
    elements: GENSHIN_ELEMENTS,
    bossTypes: GENSHIN_BOSS_TYPES,
    nations: GENSHIN_NATIONS,
    search: '',
  })
  const { allBosses, listedBosses, sortBosses } = useBossListing(filters)
  const previewBoss = allBosses.find((boss) => boss.id === previewBossId)
  const cardRef = useRef<BossCardHandle>(null)

  const filterCount = countFilters(filters)
  const topBarFilters: Filters = {
    elements: filters.elements,
    search: filters.search,
  }
  const sectionFilters: Filters = {
    bossTypes: filters.bossTypes,
    nations: filters.nations,
  }

  useClickOutside({
    enabled: isPreviewOpen,
    insiders: ['[data-boss-item]', '[data-app-drawer]'],
    callback: () => !cardRef.current?.attemptClose(),
  })

  const handleChangeFilters = (newFilters: Filters) => setFilters({ ...filters, ...newFilters })

  const handleClickBoss = (boss: BossData) => {
    if (isPreviewOpen) {
      const closed = cardRef.current?.attemptClose()
      if (previewBossId === boss.id || closed === false) return
    }
    setPreviewBossId(boss.id)
    setIsPreviewOpen(true)
  }

  const handleSaveBoss = (boss: BossData) => {
    if (!previewBossId) return
    setGenshinBoss(boss.id, boss)
  }

  return (
    <ViewNavProvider viewIds={PAGE_VIEW_IDS}>
      <PageTemplate
        type="boss"
        title={t('genshin.label.bosses')}
        itemCount={listedBosses.length}
        filterCount={filterCount}
        topBarFilters={topBarFilters}
        sectionFilters={sectionFilters}
        listing={
          <BossListing
            bosses={listedBosses}
            bossesPool={allBosses}
            sortItems={sortBosses}
            selectedItemId={isPreviewOpen ? previewBossId : undefined}
            search={filters.search}
            centered={Boolean(navbarRef)}
            onClickItem={handleClickBoss}
          />
        }
        drawer={
          <AppDrawer opened={isPreviewOpen} viewport={navbarRef ? 'mobile' : 'desktop'} position="right">
            {previewBoss && (
              <BossCard
                ref={cardRef}
                boss={previewBoss}
                opened={isPreviewOpen}
                mobile={Boolean(navbarRef)}
                className="h-full"
                onSave={handleSaveBoss}
                onClose={() => setIsPreviewOpen(false)}
              />
            )}
          </AppDrawer>
        }
        navbarRef={navbarRef}
        onChangeFilters={handleChangeFilters}
      />
    </ViewNavProvider>
  )
}
