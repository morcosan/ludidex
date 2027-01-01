import {
  AppearanceSection,
  FiltersBar,
  FiltersSection,
  ListHeader,
  MobileDrawer,
  NavButton,
  type Filters,
} from '@app-shared/components'
import { useClickOutside } from '@app-shared/utils/use-click-outside'
import { Button, useViewportService } from '@design-system'
import { FunnelIcon, GripIcon } from 'lucide-react'
import { memo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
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
  listing: ReactNode
  drawer: ReactNode
  navbarRef: HTMLElement | null
  getTabItems?: (viewId: ViewId) => TabNavItem[] | undefined
  onChangeFilters?: (filters: Filters) => void
}

export const PageTemplate = (props: PageTemplateProps) => {
  const {
    drawer,
    filterCount,
    getTabItems,
    itemCount,
    listing,
    navbarRef,
    sectionFilters,
    title,
    topBarFilters,
    type,
    onChangeFilters,
  } = props
  const { t } = useTranslation()
  const { isViewportMaxXS, isViewportMaxLG, isViewportMaxXL } = useViewportService()
  const { viewId, viewName, tabParam, handleTabChange } = useViewNavContext()
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false)
  const [isViewMenuOpen, setIsViewMenuOpen] = useState(false)

  const tabItems = getTabItems?.(viewId)
  const activeTab = tabItems?.some(({ id }) => id === tabParam) ? tabParam : tabItems?.[0]?.id
  const currSectionFilters = isViewportMaxXL ? { ...sectionFilters, ...topBarFilters } : sectionFilters
  const panelClass = cx('px-xs-8 pt-xs-4 pb-xs-6 gap-y-sm-5 flex h-full flex-col overflow-y-auto')

  const bcConfig = isViewportMaxXS
    ? { filterCount: 0, search: '' } // No filters, no search
    : isViewportMaxLG
      ? { filterCount: filterCount + (topBarFilters.search ? 1 : 0), search: '' } // Filters, but no search
      : { filterCount: filterCount, search: topBarFilters.search } // Both filters and search

  useClickOutside({
    enabled: isViewMenuOpen,
    insiders: ['[data-app-drawer]', '[data-view-menu-button]'],
    callback: () => setIsViewMenuOpen(false),
  })
  useClickOutside({
    enabled: isFilterMenuOpen,
    insiders: ['[data-app-drawer]', '[data-filter-menu-button]'],
    callback: () => setIsFilterMenuOpen(false),
  })

  return (
    <div className="flex h-full">
      <div className={cx('relative flex h-full min-w-0 flex-1 flex-col', navbarRef && 'p-xs-3')}>
        {/* FILTERS BAR */}
        {!isViewportMaxXL && (
          <FiltersBar
            type={type}
            filters={topBarFilters}
            className="mb-xs-5 justify-between"
            onChange={onChangeFilters}
          />
        )}

        {/* BREADCRUMBS */}
        <ListHeader
          title={title}
          itemCount={itemCount}
          viewName={viewName}
          filterCount={bcConfig.filterCount}
          search={bcConfig.search}
        />

        {/* TABS */}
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

        <div className={cx('min-h-0 flex-1', navbarRef ? 'mt-xs-3 -mr-xs-3' : 'mt-xs-6')}>{listing}</div>
      </div>

      {navbarRef ? (
        <>
          {/* MOBILE NAV */}
          {createPortal(
            <>
              <NavButton
                icon={<GripIcon aria-hidden className="size-xs-8" />}
                label={t('general.label.views')}
                selected={isViewMenuOpen}
                data-view-menu-button
                onClick={() => setIsViewMenuOpen((open) => !open)}
              />
              <div className="relative">
                <NavButton
                  icon={<FunnelIcon aria-hidden className="size-xs-8" />}
                  label={t('general.label.filters')}
                  selected={isFilterMenuOpen}
                  data-filter-menu-button
                  onClick={() => setIsFilterMenuOpen((open) => !open)}
                />
                {(filterCount > 0 || topBarFilters.search) && (
                  <span
                    className={cx(
                      'h-xs-7 min-w-xs-7 right-xs-3 -top-xs-0 absolute',
                      'bg-color-text-selection flex-center rounded-max px-xs-0 flex',
                      'text-color-text-inverse text-size-xxs font-weight-xs leading-1',
                    )}
                  >
                    {filterCount + (topBarFilters.search ? 1 : 0)}
                  </span>
                )}
              </div>
            </>,
            navbarRef,
          )}

          {/* MOBILE VIEWS */}
          <MobileDrawer opened={isViewMenuOpen} position="right">
            <div className={panelClass}>
              <ViewNavSectionMemo />
              <AppearanceSection type={type} />
            </div>
          </MobileDrawer>

          {/* MOBILE FILTERS */}
          <MobileDrawer opened={isFilterMenuOpen} position="right">
            <div className={panelClass}>
              <FiltersSection
                type={type}
                filters={currSectionFilters}
                otherFilters={topBarFilters}
                onChange={onChangeFilters}
              />
            </div>
          </MobileDrawer>
        </>
      ) : (
        // SIDE PANEL
        <div className="min-w-character-card w-character-card mx-xs-3 relative h-full">
          <div className={cx(panelClass, '-mr-xs-3 pr-xs-3')}>
            <FiltersSection
              type={type}
              filters={currSectionFilters}
              otherFilters={topBarFilters}
              onChange={onChangeFilters}
            />
            <ViewNavSectionMemo />
            <AppearanceSection type={type} className={type === 'character' ? 'pb-sm-9' : 'min-h-md-5'} />
          </div>
        </div>
      )}

      {/* CARD DRAWER */}
      {drawer}
    </div>
  )
}

// MEMO =======================================================================

const ViewNavSectionMemo = memo(() => <ViewNavSection />)
