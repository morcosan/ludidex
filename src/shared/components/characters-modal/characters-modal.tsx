import { Modal, ScrollArea } from '@design-system'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { type CharacterData } from '../../state/types'
import { useUserLocalPrefsStore } from '../../state/use-user-local-prefs'
import { useCharacterLabel } from '../../utils/use-character-label'
import { useCharacterListing } from '../../utils/use-character-listing'
import { countFilters } from '../../utils/various'
import { ModalTitle } from '../_shared/modal-title'
import { AppearanceSection } from '../appearance-section/appearance-section'
import { CharacterItem } from '../character-item/character-item'
import { FiltersSection, type Filters } from '../filters-section/filters-section'
import { ListHeader } from '../list-header/list-header'
import { SelectionSlots, type CharactersModalSelection } from './_partials/selection-slots'
import { SlotCorner } from './_partials/slot-corner'

export { type CharactersModalSelection }

export interface CharactersModalProps {
  opened: boolean
  title: string
  selection?: CharactersModalSelection
  className?: string
  onSelect?: (character: CharacterData | null, slotIndex?: number) => void
  onPickSlot?: (slotIndex: number) => void
  onSwapSlots?: (sourceIndex: number, targetIndex: number) => void
  onClose?: () => void
}

export const CharactersModal = (props: CharactersModalProps) => {
  const { opened, title, selection } = props
  const { onSelect, onPickSlot, onSwapSlots, onClose } = props
  const { t } = useTranslation()
  const userSettings = useUserLocalPrefsStore((state) => state.userSettings)
  const [filters, setFilters] = useState<Filters>({
    elements: [],
    nations: [],
    charStatuses: [],
    weaponTypes: [],
    tags: [],
    search: '',
  })
  const { computeLabel } = useCharacterLabel()
  const { listedCharacters } = useCharacterListing(filters)

  const getCharSlotIndex = (character: CharacterData) =>
    selection?.slots.findIndex((slot) => slot?.id === character.id) ?? -1

  const onClickCharacter = (character: CharacterData) => {
    if (!selection) {
      onSelect?.(character)
      return
    }

    const slotIndex = getCharSlotIndex(character)
    if (slotIndex > -1) {
      onSelect?.(null, slotIndex)
      onPickSlot?.(slotIndex)
    } else {
      onSelect?.(character, selection.index)
    }
  }

  return (
    <Modal
      opened={opened}
      title={
        <ModalTitle
          title={title}
          subtitle={t('genshin.label.teamMembers')}
          members={selection?.slots.flatMap((character) => character ?? [])}
          className="w-character-card"
        />
      }
      width="xl"
      height="full"
      noFooter
      classNames={{ body: 'gap-sm-0 flex h-full overflow-visible! pr-0!' }}
      data-characters-modal
      onClose={onClose}
    >
      {/* LEFT SIDE */}
      <div className="w-character-card gap-sm-0 flex min-h-0 flex-col">
        {selection && (
          <SelectionSlots
            selection={selection}
            onPickSlot={onPickSlot}
            onClearSlot={(slotIndex) => onSelect?.(null, slotIndex)}
            onSwapSlots={onSwapSlots}
          />
        )}

        <ScrollArea className="gap-sm-2 flex flex-1 flex-col">
          <FiltersSection type="character" filters={filters} surface="paper" onChange={setFilters} />
          <AppearanceSection type="character" className="pb-xs-9" />
        </ScrollArea>
      </div>

      {/* RIGHT SIDE */}
      <div className="relative flex-1">
        <ListHeader
          title={t('genshin.label.characters')}
          itemCount={listedCharacters.length}
          filterCount={countFilters(filters)}
          search={filters.search}
          surface="paper"
          className="-top-xs-4 absolute left-0 z-10 -translate-y-full"
        />

        <ScrollArea className="h-full">
          {listedCharacters.length === 0 ? (
            <p className="text-size-sm text-color-text-subtle">{t('genshin.notice.noCharacters')}</p>
          ) : (
            <ul className="gap-xs-3 py-xs-0 flex flex-wrap">
              {listedCharacters.map((character) => {
                const slotIndex = getCharSlotIndex(character)
                return (
                  <li key={character.id} className="relative">
                    <CharacterItem
                      character={character}
                      selected={slotIndex > -1}
                      size={userSettings.charItemSize}
                      topLabel={userSettings.charLabelTop && computeLabel(character, userSettings.charLabelTop)}
                      botLabel={userSettings.charLabelBottom && computeLabel(character, userSettings.charLabelBottom)}
                      onClick={onClickCharacter}
                    >
                      {slotIndex > -1 && <SlotCorner digit={String(slotIndex + 1)} selected />}
                    </CharacterItem>
                  </li>
                )
              })}
            </ul>
          )}
        </ScrollArea>
      </div>
    </Modal>
  )
}
