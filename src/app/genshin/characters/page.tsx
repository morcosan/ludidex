import { AppDrawer, CharacterCard, type CharacterCardHandle, type Filters } from '@app-shared/components'
import { CHARACTER_STATUSES, GENSHIN_ELEMENTS, GENSHIN_NATIONS, GENSHIN_WEAPON_TYPES } from '@app-shared/data'
import { type CharacterData } from '@app-shared/state/types'
import { useUserDataStore } from '@app-shared/state/use-user-data'
import { useCharacterListing } from '@app-shared/utils/use-character-listing'
import { useClickOutside } from '@app-shared/utils/use-click-outside'
import { useUrlFilters } from '@app-shared/utils/use-url-filters'
import { useUserTags } from '@app-shared/utils/use-user-tags'
import { countFilters } from '@app-shared/utils/various'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useOutletContext } from 'react-router'
import { PageTemplate } from '../_shared/page-template'
import { ViewNavProvider } from '../_shared/view-nav-provider'
import { PAGE_VIEW_IDS } from './_config'
import { CharacterListing } from './_partials/character-listing'

export default function Page() {
  const { t } = useTranslation()
  const { navbarRef } = useOutletContext<{ navbarRef: HTMLElement | null }>()
  const setGenshinCharacter = useUserDataStore((state) => state.setGenshinCharacter)
  const { tagOptions } = useUserTags()
  const [previewCharId, setPreviewCharId] = useState<string | undefined>(undefined)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [filters, setFilters] = useUrlFilters({
    elements: GENSHIN_ELEMENTS,
    nations: GENSHIN_NATIONS,
    charStatuses: CHARACTER_STATUSES,
    weaponTypes: GENSHIN_WEAPON_TYPES,
    tags: tagOptions,
    search: '',
  })
  const { allCharacters, listedCharacters, sortCharacters } = useCharacterListing(filters)
  const previewCharacter = allCharacters.find((character) => character.id === previewCharId)
  const cardRef = useRef<CharacterCardHandle>(null)
  const filterCount = countFilters(filters)
  const topBarFilters: Filters = {
    search: filters.search,
    elements: filters.elements,
  }
  const sectionFilters: Filters = {
    nations: filters.nations,
    charStatuses: filters.charStatuses,
    weaponTypes: filters.weaponTypes,
    tags: filters.tags,
  }

  useClickOutside({
    enabled: isPreviewOpen,
    insiders: ['[data-character-item]', '[data-app-drawer]'],
    callback: () => !cardRef.current?.attemptClose(),
  })

  const handleChangeFilters = (newFilters: Filters) => setFilters({ ...filters, ...newFilters })

  const handleClickCharacter = (character: CharacterData) => {
    if (isPreviewOpen) {
      const closed = cardRef.current?.attemptClose()
      if (previewCharId === character.id || closed === false) return
    }
    setPreviewCharId(character.id)
    setIsPreviewOpen(true)
  }

  const handleSaveCharacter = (character: CharacterData) => {
    if (!previewCharId) return
    setGenshinCharacter(character.id, character)
  }

  return (
    <ViewNavProvider viewIds={PAGE_VIEW_IDS}>
      <PageTemplate
        type="character"
        title={t('genshin.label.characters')}
        itemCount={listedCharacters.length}
        filterCount={filterCount}
        topBarFilters={topBarFilters}
        sectionFilters={sectionFilters}
        listing={
          <CharacterListing
            characters={listedCharacters}
            charactersPool={allCharacters}
            sortItems={sortCharacters}
            selectedItemId={isPreviewOpen ? previewCharId : undefined}
            search={filters.search}
            centered={Boolean(navbarRef)}
            onClickItem={handleClickCharacter}
          />
        }
        drawer={
          <AppDrawer opened={isPreviewOpen} viewport={navbarRef ? 'mobile' : 'desktop'} position="right">
            {previewCharacter && (
              <CharacterCard
                ref={cardRef}
                character={previewCharacter}
                opened={isPreviewOpen}
                mobile={Boolean(navbarRef)}
                className="h-full"
                onSave={handleSaveCharacter}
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
