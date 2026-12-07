import { CharacterCard, type Filters } from '@app-shared/components'
import { CHARACTER_STATUSES, GENSHIN_ELEMENTS, GENSHIN_NATIONS, GENSHIN_WEAPON_TYPES } from '@app-shared/data'
import { type CharacterData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useCharacterListing } from '@app-shared/utils/use-character-listing'
import { useClickOutside } from '@app-shared/utils/use-click-outside'
import { useUrlFilters } from '@app-shared/utils/use-url-filters'
import { useUserTags } from '@app-shared/utils/use-user-tags'
import { useViewOptions } from '@app-shared/utils/use-view-options'
import { countFilters } from '@app-shared/utils/various'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageTemplate } from '../_shared/page-template'
import { PreviewDrawer } from '../_shared/preview-drawer'
import { CHAR_VIEW_TYPES } from './_config'
import { CharacterListing } from './_partials/character-listing'

export default function Page() {
  const { t } = useTranslation()
  const setGenshinCharacter = useUserDataStore((state) => state.setGenshinCharacter)
  const { tagOptions } = useUserTags()
  const [previewCharId, setPreviewCharId] = useState<string | undefined>(undefined)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [filters, setFilters] = useUrlFilters({
    elements: GENSHIN_ELEMENTS,
    statuses: CHARACTER_STATUSES,
    nations: GENSHIN_NATIONS,
    weaponTypes: GENSHIN_WEAPON_TYPES,
    tags: tagOptions,
    search: '',
  })
  const { allCharacters, listedCharacters, sortCharacters } = useCharacterListing(filters)
  const { viewType, viewOptions, viewLabel, handleViewChange } = useViewOptions({
    viewTypes: CHAR_VIEW_TYPES,
    defaultView: 'default',
  })

  const previewCharacter = allCharacters.find((character) => character.id === previewCharId)
  const filterCount = countFilters(filters)
  const topBarFilters: Filters = {
    search: filters.search,
    elements: filters.elements,
  }
  const sectionFilters: Filters = {
    statuses: filters.statuses,
    nations: filters.nations,
    weaponTypes: filters.weaponTypes,
    tags: filters.tags,
  }

  useClickOutside({
    enabled: isPreviewOpen,
    allowlist: ['[data-character-item]', '[data-preview-drawer]'],
    callback: () => setIsPreviewOpen(false),
  })

  const handleClosePreview = () => setIsPreviewOpen(false)
  const handleChangeFilters = (newFilters: Filters) => setFilters({ ...filters, ...newFilters })

  const handleClickCharacter = (character: CharacterData) => {
    if (isPreviewOpen && previewCharId === character.id) {
      setIsPreviewOpen(false)
      return
    }
    setPreviewCharId(character.id)
    setIsPreviewOpen(true)
  }

  const handleSaveCharacter = (character: CharacterData) => {
    if (!previewCharId) return
    setGenshinCharacter(character.id, character)
  }

  return (
    <PageTemplate
      type="characters"
      title={t('general.label.characters')}
      itemCount={listedCharacters.length}
      filterCount={filterCount}
      topBarFilters={topBarFilters}
      sectionFilters={sectionFilters}
      search={filters.search}
      viewLabel={viewLabel}
      viewType={viewType}
      viewOptions={viewOptions}
      leftSide={
        <CharacterListing
          characters={listedCharacters}
          charactersPool={allCharacters}
          viewType={viewType}
          sortItems={sortCharacters}
          selectedItemId={isPreviewOpen ? previewCharId : undefined}
          search={filters.search}
          className={viewType === 'default' ? 'mt-xs-9' : 'mt-xs-7'}
          onClickItem={handleClickCharacter}
        />
      }
      rightSide={
        <PreviewDrawer opened={isPreviewOpen}>
          {previewCharacter && (
            <CharacterCard
              character={previewCharacter}
              opened={isPreviewOpen}
              className="h-full"
              onSave={handleSaveCharacter}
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
