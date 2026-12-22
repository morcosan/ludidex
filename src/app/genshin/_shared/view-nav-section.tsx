import { PageSection, RatingIcon, SearchField, StatusIcon, TierListIcon } from '@app-shared/components'
import { Button, TextHighlight } from '@design-system'
import { ArrowDownWideNarrowIcon, ChevronDownIcon, ChevronRightIcon, GripIcon, SwordsIcon } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useViewNavService } from './view-nav-service'
import { type ViewId, type ViewNavFolder, type ViewNavItem } from './view-nav-utils'

interface FolderData extends ViewNavFolder {
  listing: {
    items: ViewNavItem[]
    expanded: boolean
  }
  searching: {
    items: ViewNavItem[]
    expanded: boolean
  }
}

export const ViewNavSection = () => {
  const { viewId, viewItems, viewFolders } = useViewNavService()
  const { t } = useTranslation()
  const [search, setSearch] = useState('')
  const [folders, setFolders] = useState<FolderData[]>([])
  const searchTerm = search.toLocaleLowerCase()

  const currViewItems = useMemo(() => {
    return searchTerm
      ? viewItems.filter((item) => {
          return (
            item.name.toLocaleLowerCase().includes(searchTerm) ||
            item.names?.some((name) => name.toLocaleLowerCase().includes(searchTerm))
          )
        })
      : viewItems
  }, [viewItems, searchTerm])

  const itemsWithoutFolder = currViewItems.filter((item) => {
    return !item.folderId || !viewFolders.some((folder) => folder.id === item.folderId)
  })

  const handleSearchChange = (value: string) => {
    setSearch(value)
    const isNewSearch = !searchTerm && value
    if (isNewSearch) {
      setFolders((state) => state.map((folder) => ({ ...folder, searching: { ...folder.searching, expanded: true } })))
    }
  }

  useEffect(() => {
    setFolders((state) => {
      return viewFolders.map((folder) => {
        const existing = state.find(({ id }) => id === folder.id)
        const listingItems = viewItems.filter(({ folderId }) => folderId === folder.id)
        const hasActiveItem = listingItems.some(({ id }) => id === viewId)
        return {
          ...folder,
          listing: {
            items: listingItems,
            expanded: existing?.listing.expanded ?? (hasActiveItem || folder.expand),
          },
          searching: {
            items: currViewItems.filter(({ folderId }) => folderId === folder.id),
            expanded: existing?.searching.expanded ?? true,
          },
        }
      })
    })
  }, [currViewItems, viewFolders, viewId, viewItems])

  const renderViewIcon = (id: ViewId) => {
    if (id === 'default') return <GripIcon aria-hidden className="size-xs-8" />
    if (id === 'rating') return <RatingIcon value={10} />
    if (id === 'status') return <StatusIcon value="main" />
    if (id.startsWith('tier-')) return <TierListIcon value="S" />
    if (id.startsWith('sort-')) return <ArrowDownWideNarrowIcon strokeWidth={1.5} aria-hidden className="size-xs-9" />
    return <SwordsIcon strokeWidth={1.5} aria-hidden className="size-xs-8" />
  }

  const renderViewItem = (item: ViewNavItem) => (
    <Button
      key={item.id}
      linkHref={item.href}
      variant="menu-default"
      size="lg"
      state={viewId === item.id ? 'selected' : 'active'}
      className="w-full"
    >
      <span className="mr-xs-2 w-sm-0 flex-center flex">{renderViewIcon(item.id)}</span>
      <TextHighlight text={item.name} keyword={search} className="truncate" />
    </Button>
  )

  const renderViewFolder = (folder: ViewNavFolder, isExpanded: boolean) => (
    <Button
      variant="menu-default"
      size="lg"
      className="w-full"
      aria-expanded={isExpanded}
      onClick={() => {
        setFolders((current) => {
          return current.map((item) => {
            if (item.id !== folder.id) return item
            const mode = searchTerm ? 'searching' : 'listing'
            return { ...item, [mode]: { ...item[mode], expanded: !isExpanded } }
          })
        })
      }}
    >
      <span className="mr-xs-2 w-sm-0 flex-center flex">
        {isExpanded ? (
          <ChevronDownIcon aria-hidden className="size-xs-7" />
        ) : (
          <ChevronRightIcon aria-hidden className="size-xs-7" />
        )}
      </span>
      {folder.name}
    </Button>
  )

  return (
    <PageSection
      title={t('general.label.views')}
      actions={
        <SearchField
          id="views-search"
          value={search}
          label={t('general.action.searchViews')}
          size="xs"
          className="w-lg-0"
          onChange={handleSearchChange}
        />
      }
      classNames={{ body: 'gap-xs-0' }}
    >
      {currViewItems.length === 0 ? (
        <p className="py-xs-2 text-size-sm text-color-text-subtle">{t('general.notice.noViews')}</p>
      ) : (
        <>
          {itemsWithoutFolder.map(renderViewItem)}

          {folders.map((folder) => {
            const { items, expanded } = searchTerm ? folder.searching : folder.listing
            return items.length ? (
              <div key={folder.id} className="gap-xs-0 flex flex-col">
                {renderViewFolder(folder, expanded)}
                {expanded && (
                  <ul className="flex flex-col">
                    {items.map((item) => (
                      <li key={item.id} className="flex">
                        <div className="min-w-sm-0 mr-xs-2 border-color-border-subtle border-r" />
                        <div className="min-w-0 flex-1 py-px">{renderViewItem(item)}</div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : null
          })}
        </>
      )}
    </PageSection>
  )
}
