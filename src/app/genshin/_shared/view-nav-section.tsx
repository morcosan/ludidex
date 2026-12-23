import { PageSection, RatingIcon, SearchField, StatusIcon, TierListIcon } from '@app-shared/components'
import { Button, TextHighlight } from '@design-system'
import { ArrowDownWideNarrowIcon, ChevronDownIcon, ChevronRightIcon, GripIcon, SwordsIcon } from 'lucide-react'
import { memo, useCallback, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useViewNavContext } from './view-nav-provider'
import { type ViewId, type ViewNavFolder, type ViewNavFolderId, type ViewNavItem } from './view-nav-utils'

type FolderToggles = Partial<Record<ViewNavFolderId, boolean>> // true = opened, false = closed

export const ViewNavSection = () => {
  const { viewId, viewItems, viewFolders, getViewHref } = useViewNavContext()
  const { t } = useTranslation()
  const [search, setSearch] = useState('')
  const [browseToggles, setBrowseToggles] = useState<FolderToggles>({})
  const [searchToggles, setSearchToggles] = useState<FolderToggles>({})
  const searchTerm = search.toLocaleLowerCase()
  const isSearching = searchTerm !== ''

  const visibleItems = useMemo(() => {
    return searchTerm
      ? viewItems.filter((item) => {
          return [item.name, ...(item.names ?? [])].some((name) => name.toLocaleLowerCase().includes(searchTerm))
        })
      : viewItems
  }, [viewItems, searchTerm])

  const rootItems = useMemo(
    () => visibleItems.filter((item) => !viewFolders.some(({ id }) => id === item.folderId)),
    [viewFolders, visibleItems],
  )

  const itemsByFolder = useMemo(() => {
    const items = {} as Record<ViewNavFolderId, ViewNavItem[]>
    viewFolders.forEach(({ id }) => {
      items[id] = visibleItems.filter((item) => item.folderId === id)
    })
    return items
  }, [viewFolders, visibleItems])

  const isExpanded = (folder: ViewNavFolder) => {
    if (isSearching) return searchToggles[folder.id] ?? true
    const hasSelectedView = itemsByFolder[folder.id].some((item) => item.id === viewId)
    return browseToggles[folder.id] ?? (hasSelectedView || folder.expand)
  }

  const handleChangeSearch = (value: string) => {
    const isNewSearch = !isSearching && value !== ''
    if (isNewSearch) setSearchToggles({})
    setSearch(value)
  }

  const handleToggleFolder = useCallback(
    (folderId: ViewNavFolderId, expanded: boolean) => {
      const setToggles = isSearching ? setSearchToggles : setBrowseToggles
      setToggles((toggles) => ({ ...toggles, [folderId]: !expanded }))
    },
    [isSearching],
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
          onChange={handleChangeSearch}
        />
      }
      classNames={{ body: 'gap-xs-0' }}
    >
      {visibleItems.length === 0 ? (
        <p className="py-xs-2 text-size-sm text-color-text-subtle">{t('general.notice.noViews')}</p>
      ) : (
        <>
          {rootItems.map((item) => (
            <ViewItemMemo
              key={item.id}
              item={item}
              href={getViewHref(item.id)}
              selected={viewId === item.id}
              search={search}
            />
          ))}

          {viewFolders.map((folder) => (
            <ViewFolderMemo
              key={folder.id}
              folder={folder}
              expanded={isExpanded(folder)}
              items={itemsByFolder[folder.id]}
              viewId={viewId}
              search={search}
              getViewHref={getViewHref}
              onToggle={handleToggleFolder}
            />
          ))}
        </>
      )}
    </PageSection>
  )
}

// MEMO =======================================================================

interface ViewFolderMemoProps {
  folder: ViewNavFolder
  expanded: boolean
  items: ViewNavItem[]
  viewId: ViewId
  search: string
  getViewHref: (id: ViewId) => string
  onToggle: (id: ViewNavFolderId, expanded: boolean) => void
}
const ViewFolderMemo = memo((props: ViewFolderMemoProps) => {
  const { folder, expanded, items, viewId, search, getViewHref, onToggle } = props

  const renderFolderItem = () => {
    const Icon = expanded ? ChevronDownIcon : ChevronRightIcon
    const onClick = () => onToggle(folder.id, expanded)
    return (
      <Button variant="menu-default" size="lg" aria-expanded={expanded} className="w-full" onClick={onClick}>
        <span className="mr-xs-2 w-sm-0 flex-center flex">
          <Icon aria-hidden className="size-xs-7" />
        </span>
        {folder.name}
      </Button>
    )
  }

  if (!items.length) return null
  return (
    <div className="gap-xs-0 flex flex-col">
      {renderFolderItem()}
      {expanded && (
        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={item.id} className="flex">
              <div className="min-w-sm-0 mr-xs-2 border-color-border-subtle border-r" />
              <div className="min-w-0 flex-1 py-px">
                <ViewItemMemo item={item} href={getViewHref(item.id)} selected={viewId === item.id} search={search} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
})

interface ViewItemMemoProps {
  item: ViewNavItem
  href: string
  selected: boolean
  search: string
}
const ViewItemMemo = memo((props: ViewItemMemoProps) => {
  const { item, href, selected, search } = props

  const renderIcon = (id: ViewId) => {
    if (id === 'default') return <GripIcon aria-hidden className="size-xs-8" />
    if (id === 'rating') return <RatingIcon value={10} />
    if (id === 'status') return <StatusIcon value="main" />
    if (id.startsWith('tier-')) return <TierListIcon value="S" />
    if (id.startsWith('sort-')) return <ArrowDownWideNarrowIcon strokeWidth={1.5} aria-hidden className="size-xs-9" />
    return <SwordsIcon strokeWidth={1.5} aria-hidden className="size-xs-8" />
  }

  return (
    <Button
      linkHref={href}
      variant="menu-default"
      size="lg"
      state={selected ? 'selected' : 'active'}
      className="w-full"
    >
      <span className="mr-xs-2 w-sm-0 flex-center flex">{renderIcon(item.id)}</span>
      <TextHighlight text={item.name} keyword={search} className="truncate" />
    </Button>
  )
})
