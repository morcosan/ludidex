import {
  AppearanceSection,
  FiltersBar,
  FiltersSection,
  ListHeader,
  NavButton,
  type Filters,
} from '@app-shared/components'
import { useClickOutside } from '@app-shared/utils/use-click-outside'
import { Button, useViewportService } from '@design-system'
import { FunnelIcon } from 'lucide-react'
import { memo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { useNavbarContext } from '../../_layout/_mobile-partials/navbar-provider'
import { FilterMenu } from './filter-menu'
import { useViewNavContext } from './view-nav-provider'
import { ViewNavSection } from './view-nav-section'
import { type ViewId } from './view-nav-utils'

export interface TabNavItem {
  id: string
  name: string
}

export interface PageTemplateProps {
  type: 'character' | 'team' | 'boss' | 'domain'
  title: string
  itemCount: number
  filterCount: number
  topBarFilters: Filters
  sectionFilters: Filters
  childrenLeft: ReactNode
  childrenRight: ReactNode
  getTabItems?: (viewId: ViewId) => TabNavItem[] | undefined
  onChangeFilters?: (filters: Filters) => void
}

export const PageTemplate = (props: PageTemplateProps) => {
  const {
    filterCount,
    itemCount,
    childrenLeft,
    childrenRight,
    sectionFilters,
    title,
    topBarFilters,
    type,
    getTabItems,
    onChangeFilters,
  } = props
  const { t } = useTranslation()
  const { isViewportMaxXL } = useViewportService()
  const { viewId, viewName, tabParam, handleTabChange } = useViewNavContext()
  const { navbarRef } = useNavbarContext()
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false)

  const tabItems = getTabItems?.(viewId)
  const activeTab = tabItems?.some(({ id }) => id === tabParam) ? tabParam : tabItems?.[0]?.id
  const currSectionFilters = isViewportMaxXL ? { ...sectionFilters, ...topBarFilters } : sectionFilters

  useClickOutside({
    enabled: isFilterMenuOpen,
    insiders: ['[data-app-drawer]', '[data-filter-menu-button]'],
    callback: () => setIsFilterMenuOpen(false),
  })

  return (
    <div className="flex h-full">
      <div className="relative flex h-full min-w-0 flex-1 flex-col">
        {!isViewportMaxXL && (
          <FiltersBar
            type={type}
            filters={topBarFilters}
            className="mb-xs-5 justify-between"
            onChange={onChangeFilters}
          />
        )}

        <ListHeader
          title={title}
          itemCount={itemCount}
          viewName={viewName}
          filterCount={filterCount}
          search={topBarFilters.search}
        />

        {tabItems && tabItems.length > 0 && (
          <div className="gap-xs-2 mb-xs-4 mt-sm-0 flex flex-wrap">
            {tabItems.map((option) => (
              <Button
                key={option.id}
                size="sm"
                state={activeTab === option.id ? 'selected' : 'active'}
                onClick={() => handleTabChange(option.id)}
              >
                {option.name}
              </Button>
            ))}
          </div>
        )}

        <div className={cx('min-h-0 flex-1', viewId === 'default' ? 'mt-xs-8' : 'mt-xs-6')}>{childrenLeft}</div>
      </div>

      <div className="min-w-character-card w-character-card mx-xs-3 relative h-full">
        <div className="px-xs-8 py-xs-4 gap-y-sm-5 -mr-xs-3 pr-xs-3 flex h-full flex-col overflow-y-auto">
          <FiltersSection
            type={type}
            filters={currSectionFilters}
            otherFilters={topBarFilters}
            onChange={onChangeFilters}
          />
          <ViewNavSectionMemo />
          <AppearanceSection type={type} className={type === 'character' ? 'pb-sm-9' : 'min-h-md-5'} />
        </div>

        {childrenRight}
      </div>

      {navbarRef &&
        createPortal(
          <NavButton
            icon={<FunnelIcon aria-hidden className="size-xs-8" />}
            label={t('general.label.filters')}
            selected={isFilterMenuOpen}
            className="ml-auto"
            data-filter-menu-button
            onClick={() => setIsFilterMenuOpen((open) => !open)}
          />,
          navbarRef,
        )}

      <FilterMenu opened={isFilterMenuOpen} />
    </div>
  )
}

// MEMO =======================================================================

const ViewNavSectionMemo = memo(() => <ViewNavSection />)
